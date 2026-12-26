var $c=0,yl=1,Kc=2;var vr=1,Qc=2,Ds=3,Bi=0,mn=1,Fn=2,bi=0,Ns=1,ki=2,Ml=3,bl=4,jc=5;var es=100,th=101,eh=102,nh=103,ih=104,sh=200,rh=201,oh=202,ah=203,Sl=204,wl=205,lh=206,ch=207,hh=208,uh=209,fh=210,dh=211,ph=212,mh=213,gh=214,mo=0,go=1,xo=2,Ts=3,_o=4,vo=5,yo=6,Mo=7,Tl=0,xh=1,_h=2,On=0,El=1,Al=2,Rl=3,Cl=4,Pl=5,Il=6,Ll=7;var Ul=300,Si=301,zi=302,yr=303,Mr=304,Ki=1e3,ni=1001,bo=1002,Fe=1003,Wo=1004;var Dl=1005;var tn=1006,vh=1007;var Zn=1008;var Rn=1009,Nl=1010,Fl=1011,Fs=1012,Xo=1013,Yn=1014,Bn=1015,We=1016,qo=1017,Zo=1018,ns=1020,Ol=35902,Bl=35899,kl=1021,zl=1022,Jn=1023,si=1026,ai=1027,Gl=1028,Yo=1029,Gi=1030,Jo=1031;var $o=1033,br=33776,Sr=33777,wr=33778,Tr=33779,Ko=35840,Qo=35841,jo=35842,ta=35843,ea=36196,na=37492,ia=37496,sa=37488,ra=37489,Er=37490,oa=37491,Os=37808,aa=37809,la=37810,ca=37811,ha=37812,ua=37813,fa=37814,da=37815,pa=37816,ma=37817,ga=37818,xa=37819,_a=37820,va=37821,ya=36492,Ma=36494,ba=36495,Sa=36283,wa=36284,Ar=36285,Ta=36286;var js=2300,So=2301,fo=2302,fl=2303,dl=2400,pl=2401,ml=2402;var yh=3200;var Hl=0,Mh=1,wi="",cn="srgb",Qi="srgb-linear",tr="linear",Me="srgb";var po=7680;var bh=519,Sh=512,wh=513,Th=514,Vl=515,Eh=516,Ah=517,Wl=518,Xl=519,Rh=35044;var ql="300 es",Nn=2e3,er=2001;function Eu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Au={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Au.Float16Array=Float16Array);function Ru(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ch(){let i=nr("canvas");return i.style.display="block",i}var bc={},Es=null;function Zl(...i){let t="THREE."+i.shift();Es?Es("log",t,...i):console.log(t,...i)}function Ph(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=Ph(i);let t="THREE."+i.shift();if(Es)Es("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=Ph(i);let t="THREE."+i.shift();if(Es)Es("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ii(...i){let t=i.join(" ");t in bc||(bc[t]=!0,jt(...i))}function Ih(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Lh={[mo]:mo,[xo]:yo,[_o]:_o,[Ts]:vo,[go]:go,[yo]:xo,[Mo]:Mo,[vo]:Ts},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Va=Math.PI/180,wo=180/Math.PI;function Rr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function Cu(i,t){return(i%t+t)%t}function Wa(i,t,e){return(1-e)*i+e*t}function Ea(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Yl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Yl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Iu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Yl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],f=r[o+0],g=r[o+1],x=r[o+2],M=r[o+3];if(m!==M||l!==f||c!==g||h!==x){let p=l*f+c*g+h*x+m*M;p<0&&(f=-f,g=-g,x=-x,M=-M,p=-p);let d=1-a;if(p<.9995){let E=Math.acos(p),I=Math.sin(E);d=Math.sin(d*E)/I,a=Math.sin(a*E)/I,l=l*d+f*a,c=c*d+g*a,h=h*d+x*a,m=m*d+M*a}else{l=l*d+f*a,c=c*d+g*a,h=h*d+x*a,m=m*d+M*a;let E=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=E,c*=E,h*=E,m*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],m=r[o],f=r[o+1],g=r[o+2],x=r[o+3];return t[e]=a*x+h*m+l*g-c*f,t[e+1]=l*x+h*f+c*m-a*g,t[e+2]=c*x+h*g+a*f-l*m,t[e+3]=h*x-a*m-l*f-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),m=a(r/2),f=l(n/2),g=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*h*m+c*g*x,this._y=c*g*m-f*h*x,this._z=c*h*x+f*g*m,this._w=c*h*m-f*g*x;break;case"YXZ":this._x=f*h*m+c*g*x,this._y=c*g*m-f*h*x,this._z=c*h*x-f*g*m,this._w=c*h*m+f*g*x;break;case"ZXY":this._x=f*h*m-c*g*x,this._y=c*g*m+f*h*x,this._z=c*h*x+f*g*m,this._w=c*h*m-f*g*x;break;case"ZYX":this._x=f*h*m-c*g*x,this._y=c*g*m+f*h*x,this._z=c*h*x-f*g*m,this._w=c*h*m+f*g*x;break;case"YZX":this._x=f*h*m+c*g*x,this._y=c*g*m+f*h*x,this._z=c*h*x-f*g*m,this._w=c*h*m-f*g*x;break;case"XZY":this._x=f*h*m-c*g*x,this._y=c*g*m-f*h*x,this._z=c*h*x+f*g*m,this._w=c*h*m+f*g*x;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],m=e[10],f=n+a+m;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>m){let g=2*Math.sqrt(1+n-a-m);this._w=(h-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>m){let g=2*Math.sqrt(1+a-n-m);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+m-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+l*c+o*m-a*h,this.y=n+l*h+a*c-r*m,this.z=s+l*m+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xa.copy(this).projectOnVector(t),this.sub(Xa)}reflect(t){return this.sub(Xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xa=new V,Sc=new oi,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],m=n[7],f=n[2],g=n[5],x=n[8],M=s[0],p=s[3],d=s[6],E=s[1],I=s[4],A=s[7],P=s[2],w=s[5],u=s[8];return r[0]=o*M+a*E+l*P,r[3]=o*p+a*I+l*w,r[6]=o*d+a*A+l*u,r[1]=c*M+h*E+m*P,r[4]=c*p+h*I+m*w,r[7]=c*d+h*A+m*u,r[2]=f*M+g*E+x*P,r[5]=f*p+g*I+x*w,r[8]=f*d+g*A+x*u,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],m=h*o-a*c,f=a*l-h*r,g=c*r-o*l,x=e*m+n*f+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=m*M,t[1]=(s*c-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=f*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=g*M,t[7]=(n*l-c*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qa.makeScale(t,e)),this}rotate(t){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qa.makeRotation(-t)),this}translate(t,e){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qa=new te,wc=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tc=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lu(){let i={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qi]:{primaries:t,whitePoint:n,transfer:tr,toXYZ:wc,fromXYZ:Tc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:wc,fromXYZ:Tc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var fe=Lu();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var us,To=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{us===void 0&&(us=nr("canvas")),us.width=t.width,us.height=t.height;let s=us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Uu=0,As=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=Rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Za(s[o].image)):r.push(Za(s[o]))}else r=Za(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Za(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?To.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Du=0,Ya=new V,pn=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ni,s=ni,r=tn,o=Zn,a=Jn,l=Rn,c=i.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Rr(),this.name="",this.source=new As(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ya).x}get height(){return this.source.getSize(Ya).y}get depth(){return this.source.getSize(Ya).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ul)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ki:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ki:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Ul;pn.DEFAULT_ANISOTROPY=1;var Pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],m=l[8],f=l[1],g=l[5],x=l[9],M=l[2],p=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(m-M)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(m+M)<.1&&Math.abs(x+p)<.1&&Math.abs(c+g+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,A=(g+1)/2,P=(d+1)/2,w=(h+f)/4,u=(m+M)/4,b=(x+p)/4;return I>A&&I>P?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=w/n,r=u/n):A>P?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=w/s,r=b/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=u/r,s=b/r),this.set(n,s,r,e),this}let E=Math.sqrt((p-x)*(p-x)+(m-M)*(m-M)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(p-x)/E,this.y=(m-M)/E,this.z=(f-h)/E,this.w=Math.acos((c+g+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eo=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new As(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends Eo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ir=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ao=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Re=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,m,f,g,x,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,m,f,g,x,M,p)}set(t,e,n,s,r,o,a,l,c,h,m,f,g,x,M,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=m,d[14]=f,d[3]=g,d[7]=x,d[11]=M,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),o=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let f=o*h,g=o*m,x=a*h,M=a*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=g+x*c,e[5]=f-M*c,e[9]=-a*l,e[2]=M-f*c,e[6]=x+g*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,g=l*m,x=c*h,M=c*m;e[0]=f+M*a,e[4]=x*a-g,e[8]=o*c,e[1]=o*m,e[5]=o*h,e[9]=-a,e[2]=g*a-x,e[6]=M+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,g=l*m,x=c*h,M=c*m;e[0]=f-M*a,e[4]=-o*m,e[8]=x+g*a,e[1]=g+x*a,e[5]=o*h,e[9]=M-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,g=o*m,x=a*h,M=a*m;e[0]=l*h,e[4]=x*c-g,e[8]=f*c+M,e[1]=l*m,e[5]=M*c+f,e[9]=g*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,g=o*c,x=a*l,M=a*c;e[0]=l*h,e[4]=M-f*m,e[8]=x*m+g,e[1]=m,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=g*m+x,e[10]=f-M*m}else if(t.order==="XZY"){let f=o*l,g=o*c,x=a*l,M=a*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=f*m+M,e[5]=o*h,e[9]=g*m-x,e[2]=x*m-g,e[6]=a*h,e[10]=M*m+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nu,t,Fu)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ei.crossVectors(n,Tn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ei.crossVectors(n,Tn)),Ei.normalize(),kr.crossVectors(Tn,Ei),s[0]=Ei.x,s[4]=kr.x,s[8]=Tn.x,s[1]=Ei.y,s[5]=kr.y,s[9]=Tn.y,s[2]=Ei.z,s[6]=kr.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],m=n[5],f=n[9],g=n[13],x=n[2],M=n[6],p=n[10],d=n[14],E=n[3],I=n[7],A=n[11],P=n[15],w=s[0],u=s[4],b=s[8],B=s[12],U=s[1],z=s[5],Y=s[9],F=s[13],W=s[2],J=s[6],et=s[10],X=s[14],it=s[3],K=s[7],rt=s[11],Et=s[15];return r[0]=o*w+a*U+l*W+c*it,r[4]=o*u+a*z+l*J+c*K,r[8]=o*b+a*Y+l*et+c*rt,r[12]=o*B+a*F+l*X+c*Et,r[1]=h*w+m*U+f*W+g*it,r[5]=h*u+m*z+f*J+g*K,r[9]=h*b+m*Y+f*et+g*rt,r[13]=h*B+m*F+f*X+g*Et,r[2]=x*w+M*U+p*W+d*it,r[6]=x*u+M*z+p*J+d*K,r[10]=x*b+M*Y+p*et+d*rt,r[14]=x*B+M*F+p*X+d*Et,r[3]=E*w+I*U+A*W+P*it,r[7]=E*u+I*z+A*J+P*K,r[11]=E*b+I*Y+A*et+P*rt,r[15]=E*B+I*F+A*X+P*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],m=t[6],f=t[10],g=t[14],x=t[3],M=t[7],p=t[11],d=t[15],E=l*g-c*f,I=a*g-c*m,A=a*f-l*m,P=o*g-c*h,w=o*f-l*h,u=o*m-a*h;return e*(M*E-p*I+d*A)-n*(x*E-p*P+d*w)+s*(x*I-M*P+d*u)-r*(x*A-M*w+p*u)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],m=t[9],f=t[10],g=t[11],x=t[12],M=t[13],p=t[14],d=t[15],E=e*a-n*o,I=e*l-s*o,A=e*c-r*o,P=n*l-s*a,w=n*c-r*a,u=s*c-r*l,b=h*M-m*x,B=h*p-f*x,U=h*d-g*x,z=m*p-f*M,Y=m*d-g*M,F=f*d-g*p,W=E*F-I*Y+A*z+P*U-w*B+u*b;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/W;return t[0]=(a*F-l*Y+c*z)*J,t[1]=(s*Y-n*F-r*z)*J,t[2]=(M*u-p*w+d*P)*J,t[3]=(f*w-m*u-g*P)*J,t[4]=(l*U-o*F-c*B)*J,t[5]=(e*F-s*U+r*B)*J,t[6]=(p*A-x*u-d*I)*J,t[7]=(h*u-f*A+g*I)*J,t[8]=(o*Y-a*U+c*b)*J,t[9]=(n*U-e*Y-r*b)*J,t[10]=(x*w-M*A+d*E)*J,t[11]=(m*A-h*w-g*E)*J,t[12]=(a*B-o*z-l*b)*J,t[13]=(e*z-n*B+s*b)*J,t[14]=(M*I-x*P-p*E)*J,t[15]=(h*P-m*I+f*E)*J,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,m=a+a,f=r*c,g=r*h,x=r*m,M=o*h,p=o*m,d=a*m,E=l*c,I=l*h,A=l*m,P=n.x,w=n.y,u=n.z;return s[0]=(1-(M+d))*P,s[1]=(g+A)*P,s[2]=(x-I)*P,s[3]=0,s[4]=(g-A)*w,s[5]=(1-(f+d))*w,s[6]=(p+E)*w,s[7]=0,s[8]=(x+I)*u,s[9]=(p-E)*u,s[10]=(1-(f+M))*u,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=fs.set(s[0],s[1],s[2]).length(),a=fs.set(s[4],s[5],s[6]).length(),l=fs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gn.copy(this);let c=1/o,h=1/a,m=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=m,Gn.elements[9]*=m,Gn.elements[10]*=m,e.setFromRotationMatrix(Gn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Nn,l=!1){let c=this.elements,h=2*r/(e-t),m=2*r/(n-s),f=(e+t)/(e-t),g=(n+s)/(n-s),x,M;if(l)x=r/(o-r),M=o*r/(o-r);else if(a===Nn)x=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===er)x=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=m,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Nn,l=!1){let c=this.elements,h=2/(e-t),m=2/(n-s),f=-(e+t)/(e-t),g=-(n+s)/(n-s),x,M;if(l)x=1/(o-r),M=o/(o-r);else if(a===Nn)x=-2/(o-r),M=-(o+r)/(o-r);else if(a===er)x=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=m,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},fs=new V,Gn=new Re,Nu=new V(0,0,0),Fu=new V(1,1,1),Ei=new V,kr=new V,Tn=new V,Ec=new Re,Ac=new oi,Pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],m=s[2],f=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ec.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ec,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ac.setFromEuler(this),this.setFromQuaternion(Ac,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var Rs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ou=0,Rc=new V,ds=new oi,pi=new Re,zr=new V,Js=new V,Bu=new V,ku=new oi,Cc=new V(1,0,0),Pc=new V(0,1,0),Ic=new V(0,0,1),Lc={type:"added"},zu={type:"removed"},ps={type:"childadded",child:null},Ja={type:"childremoved",child:null},$a=!0,Ka=!0,qn=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new Pi,n=new oi,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new te}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=$a,this.matrixWorldAutoUpdate=Ka,this.matrixWorldNeedsUpdate=!1,this.layers=new Rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(Cc,t)}rotateY(t){return this.rotateOnAxis(Pc,t)}rotateZ(t){return this.rotateOnAxis(Ic,t)}translateOnAxis(t,e){return Rc.copy(t).applyQuaternion(this.quaternion),this.position.add(Rc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cc,t)}translateY(t){return this.translateOnAxis(Pc,t)}translateZ(t){return this.translateOnAxis(Ic,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zr.copy(t):zr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Js,zr,this.up):pi.lookAt(zr,Js,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(pi),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lc),ps.child=t,this.dispatchEvent(ps),ps.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zu),Ja.child=t,this.dispatchEvent(Ja),Ja.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lc),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,t,Bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,ku,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),m=o(t.shapes),f=o(t.skeletons),g=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$a}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$a=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ka}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ka=t}};qn.DEFAULT_UP=new V(0,1,0);var vi=class extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gu={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),d=this._getHandJoint(c,M);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],f=h.position.distanceTo(m.position),g=.02,x=.005;c.inputState.pinching&&f>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gu)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new vi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},qi={h:0,s:0,l:0};function Qa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=Cu(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Qa(o,r,t+1/3),this.g=Qa(o,r,t),this.b=Qa(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let n=Uh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return fe.workingToColorSpace(ln.copy(this),t),Math.round(de(ln.r*255,0,255))*65536+Math.round(de(ln.g*255,0,255))*256+Math.round(de(ln.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(ln.copy(this),e);let n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=h<=.5?m/(o+a):m/(2-o-a),o){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=cn){fe.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,s=ln.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(qi),Hn.s===0&&(Hn.h=qi.h),qi.s===0&&(qi.h=Hn.h);let n=Wa(Hn.h,qi.h,e),s=Wa(Hn.s,qi.s,e),r=Wa(Hn.l,qi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new ne;ne.NAMES=Uh;var sr=class extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vn=new V,mi=new V,ja=new V,gi=new V,ms=new V,gs=new V,Uc=new V,tl=new V,el=new V,nl=new V,il=new Pe,sl=new Pe,rl=new Pe,rr=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),mi.subVectors(n,e),ja.subVectors(t,e);let o=Vn.dot(Vn),a=Vn.dot(mi),l=Vn.dot(ja),c=mi.dot(mi),h=mi.dot(ja),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;let f=1/m,g=(c*l-a*h)*f,x=(o*h-a*l)*f;return r.set(1-g-x,x,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(o,gi.y),l.addScaledVector(a,gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return il.setScalar(0),sl.setScalar(0),rl.setScalar(0),il.fromBufferAttribute(t,e),sl.fromBufferAttribute(t,n),rl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(il,r.x),o.addScaledVector(sl,r.y),o.addScaledVector(rl,r.z),o}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),mi.subVectors(t,e),Vn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Vn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ms.subVectors(s,n),gs.subVectors(r,n),tl.subVectors(t,n);let l=ms.dot(tl),c=gs.dot(tl);if(l<=0&&c<=0)return e.copy(n);el.subVectors(t,s);let h=ms.dot(el),m=gs.dot(el);if(h>=0&&m<=h)return e.copy(s);let f=l*m-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ms,o);nl.subVectors(t,r);let g=ms.dot(nl),x=gs.dot(nl);if(x>=0&&g<=x)return e.copy(r);let M=g*c-l*x;if(M<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(gs,a);let p=h*x-g*m;if(p<=0&&m-h>=0&&g-x>=0)return Uc.subVectors(r,s),a=(m-h)/(m-h+(g-x)),e.copy(s).addScaledVector(Uc,a);let d=1/(p+M+f);return o=M*d,a=f*d,e.copy(n).addScaledVector(ms,o).addScaledVector(gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter($s),Hr.subVectors(this.max,$s),xs.subVectors(t.a,$s),_s.subVectors(t.b,$s),vs.subVectors(t.c,$s),!ol(Hu,xs,_s,vs,Hr)))return!1;Ai.subVectors(_s,xs),Ri.subVectors(vs,_s),Zi.subVectors(xs,vs);let e=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Zi.z,Zi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Zi.z,0,-Zi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Zi.y,Zi.x,0];return ol(e,xs,_s,vs,Hr)?(Vr.crossVectors(Ai,Ri),e=[Vr.x,Vr.y,Vr.z],ol(e,xs,_s,vs,Hr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xi=[new V,new V,new V,new V,new V,new V,new V,new V],Wn=new V,Gr=new Ii,xs=new V,_s=new V,vs=new V,Ai=new V,Ri=new V,Zi=new V,$s=new V,Hr=new V,Vr=new V,Yi=new V,Hu=[1,0,0,0,1,0,0,0,1];function ol(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Yi.fromArray(i,r);let a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=t.dot(Yi),c=e.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ze=new V,Wr=new Zt,Vu=0,Mn=class extends ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rh,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=t!==void 0?Yl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Iu(t,this.array)}};var or=class extends Mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ar=class extends Mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ve=class extends Mn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wu=new Ii,Ks=new V,al=new V,ji=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);let e=Ks.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ks,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(al.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(al)),this.expandByPoint(Ks.copy(t.center).sub(al))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xu=0,Dn=new Re,ll=new qn,ys=new V,En=new Ii,Qs=new Ii,ti=new V,Xr=new V,qr=new V,nn=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Eu(t)?ar:or)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return ll.lookAt(t),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Xr.addVectors(this.boundingBox.min,En.min),qr.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Xr),this.boundingBox.expandByPoint(qr)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(Xr.addVectors(En.min,Qs.min),qr.addVectors(En.max,Qs.max),En.expandByPoint(Xr),En.expandByPoint(qr)):(En.expandByPoint(Qs.min),En.expandByPoint(Qs.max))}En.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ti.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ti));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ti.fromBufferAttribute(a,c),l&&(ys.fromBufferAttribute(t,c),ti.add(ys)),s=Math.max(s,n.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let B=0;B<n.count;B++)a[B]=new V,l[B]=new V;let h=new V,m=new V,f=new V,g=new Zt,x=new Zt,M=new Zt,p=new V,d=new V;function E(B,U,z){c[B]=c[U]=c[z]=1,h.fromBufferAttribute(n,B),m.fromBufferAttribute(n,U),f.fromBufferAttribute(n,z),g.fromBufferAttribute(r,B),x.fromBufferAttribute(r,U),M.fromBufferAttribute(r,z),m.sub(h),f.sub(h),x.sub(g),M.sub(g);let Y=1/(x.x*M.y-M.x*x.y);isFinite(Y)&&(p.copy(m).multiplyScalar(M.y).addScaledVector(f,-x.y).multiplyScalar(Y),d.copy(f).multiplyScalar(x.x).addScaledVector(m,-M.x).multiplyScalar(Y),a[B].add(p),a[U].add(p),a[z].add(p),l[B].add(d),l[U].add(d),l[z].add(d))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let B=0,U=I.length;B<U;++B){let z=I[B],Y=z.start,F=z.count;for(let W=Y,J=Math.min(t.count,Y+F);W<J;W+=3)E(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let A=new V,P=new V,w=new V,u=new V;function b(B){w.fromBufferAttribute(s,B),u.copy(w);let U=a[B];A.copy(U),A.sub(w.multiplyScalar(w.dot(U))).normalize(),A.lengthSq()===0&&(Math.abs(u.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(u,A).normalize()),P.crossVectors(u,U);let Y=P.dot(l[B])<0?-1:1;o.setXYZW(B,A.x,A.y,A.z,Y)}for(let B=0,U=n.count;B<U;++B)c[B]&&b(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,m=new V;if(t)for(let f=0,g=t.count;f<g;f+=3){let x=t.getX(f+0),M=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,p),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,g=e.count;f<g;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ti.fromBufferAttribute(t,e),ti.normalize(),t.setXYZ(e,ti.x,ti.y,ti.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,m=a.normalized,f=new c.constructor(l.length*h),g=0,x=0;for(let M=0,p=l.length;M<p;M++){a.isInterleavedBufferAttribute?g=l[M]*a.data.stride+a.offset:g=l[M]*h;for(let d=0;d<h;d++)f[x++]=c[g++]}return new Mn(f,h,m)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,m=c.length;h<m;h++){let f=c[h],g=t(f,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,f=c.length;m<f;m++){let g=c[m];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],m=r[c];for(let f=0,g=m.length;f<g;f++)h.push(m[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var cl=new V,qu=new V,Zu=new te,Xn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cl.subVectors(n,e).cross(qu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(cl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zu.getNormalMatrix(t),s=this.coplanarPoint(cl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Yu=0,Li=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Rr(),this.name="",this.type="Material",this.blending=Ns,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sl,this.blendDst=wl,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var _i=new V,hl=new V,Zr=new V,Yr=new V,Ps=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hl.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),Yr.copy(this.origin).sub(hl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Zr),a=Yr.dot(this.direction),l=-Yr.dot(Zr),c=Yr.lengthSq(),h=Math.abs(1-o*o),m,f,g,x;if(h>0)if(m=o*l-a,f=o*a-l,x=r*h,m>=0)if(f>=-x)if(f<=x){let M=1/h;m*=M,f*=M,g=m*(m+o*f+2*a)+f*(o*m+f+2*l)+c}else f=r,m=Math.max(0,-(o*f+a)),g=-m*m+f*(f+2*l)+c;else f=-r,m=Math.max(0,-(o*f+a)),g=-m*m+f*(f+2*l)+c;else f<=-x?(m=Math.max(0,-(-o*r+a)),f=m>0?-r:Math.min(Math.max(-r,-l),r),g=-m*m+f*(f+2*l)+c):f<=x?(m=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(m=Math.max(0,-(o*r+a)),f=m>0?r:Math.min(Math.max(-r,-l),r),g=-m*m+f*(f+2*l)+c);else f=o>0?-r:r,m=Math.max(0,-(o*f+a)),g=-m*m+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(hl).addScaledVector(Zr,f),g}intersectSphere(t,e){if(t.radius<0)return null;_i.subVectors(t.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-f.z)*m,l=(t.max.z-f.z)*m):(a=(t.max.z-f.z)*m,l=(t.min.z-f.z)*m),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,m=t.x-o.x,f=t.y-o.y,g=t.z-o.z,x=e.x-o.x,M=e.y-o.y,p=e.z-o.z,d=n.x-o.x,E=n.y-o.y,I=n.z-o.z,A=Math.abs(l),P=Math.abs(c),w=Math.abs(h),u,b,B,U,z,Y,F,W,J,et,X,it;if(A>=P&&A>=w?(B=l,Y=m,J=x,it=d,l>=0?(u=c,b=h,U=f,z=g,F=M,W=p,et=E,X=I):(u=h,b=c,U=g,z=f,F=p,W=M,et=I,X=E)):P>=w?(B=c,Y=f,J=M,it=E,c>=0?(u=h,b=l,U=g,z=m,F=p,W=x,et=I,X=d):(u=l,b=h,U=m,z=g,F=x,W=p,et=d,X=I)):(B=h,Y=g,J=p,it=I,h>=0?(u=l,b=c,U=m,z=f,F=x,W=M,et=d,X=E):(u=c,b=l,U=f,z=m,F=M,W=x,et=E,X=d)),B===0)return null;let K=u/B,rt=b/B,Et=1/B,bt=U-K*Y,ie=z-rt*Y,L=F-K*J,ot=W-rt*J,wt=et-K*it,Ct=X-rt*it,mt=wt*ot-Ct*L,Ht=bt*Ct-ie*wt,re=L*ie-ot*bt;if(s){if(mt<0||Ht<0||re<0)return null}else if((mt<0||Ht<0||re<0)&&(mt>0||Ht>0||re>0))return null;let Ot=mt+Ht+re;if(Ot===0)return null;let Kt=Et*(mt*Y+Ht*J+re*it);return(Ot>0?Kt<0:Kt>0)?null:this.at(Kt/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Is=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dc=new Re,Ji=new Ps,Jr=new ji,Nc=new V,$r=new V,Kr=new V,Qr=new V,Fc=new V,Oc=new V,Bc=new V,jr=new Zt,to=new Zt,eo=new Zt,ul=new Pe,no=new Pe,kc=new V,io=new V,sn=class extends qn{constructor(t=new nn,e=new Is){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){no.setScalar(0);for(let c=0,h=o.length;c<h;c++){let m=l[c];m!==0&&(ul.fromBufferAttribute(o[c],e),a?no.addScaledVector(ul,m):no.addScaledVector(ul.sub(n),m))}n.add(no)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(Jr.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Jr,Nc)===null||Ji.origin.distanceToSquared(Nc)>(t.far-t.near)**2))&&(Dc.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(Dc),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,f=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,M=f.length;x<M;x++){let p=f[x],d=o[p.materialIndex],E=Math.max(p.start,g.start),I=Math.min(a.count,Math.min(p.start+p.count,g.start+g.count));for(let A=E,P=I;A<P;A+=3){let w=a.getX(A),u=a.getX(A+1),b=a.getX(A+2);s=so(this,d,t,n,c,h,m,w,u,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),M=Math.min(a.count,g.start+g.count);for(let p=x,d=M;p<d;p+=3){let E=a.getX(p),I=a.getX(p+1),A=a.getX(p+2);s=so(this,o,t,n,c,h,m,E,I,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,M=f.length;x<M;x++){let p=f[x],d=o[p.materialIndex],E=Math.max(p.start,g.start),I=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let A=E,P=I;A<P;A+=3){let w=A,u=A+1,b=A+2;s=so(this,d,t,n,c,h,m,w,u,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),M=Math.min(l.count,g.start+g.count);for(let p=x,d=M;p<d;p+=3){let E=p,I=p+1,A=p+2;s=so(this,o,t,n,c,h,m,E,I,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Ju(i,t,e,n,s,r,o,a){let l;if(t.side===mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Bi,a),l===null)return null;io.copy(a),io.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(io);return c<e.near||c>e.far?null:{distance:c,point:io.clone(),object:i}}function so(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,$r),i.getVertexAttribute("position",l,Kr),i.getVertexAttribute("position",c,Qr);let h=Ju(i,t,e,n,$r,Kr,Qr,kc);if(h){let m=new V;rr.getBarycoord(kc,$r,Kr,Qr,m),s&&(i.getVertexAttribute("uv",a,jr),i.getVertexAttribute("uv",l,to),i.getVertexAttribute("uv",c,eo),h.uv=new Zt().addScaledVector(jr,m.x).addScaledVector(to,m.y).addScaledVector(eo,m.z)),r&&(i.getVertexAttribute("uv1",a,jr),i.getVertexAttribute("uv1",l,to),i.getVertexAttribute("uv1",c,eo),h.uv1=new Zt().addScaledVector(jr,m.x).addScaledVector(to,m.y).addScaledVector(eo,m.z)),o&&(i.getVertexAttribute("normal",a,Fc),i.getVertexAttribute("normal",l,Oc),i.getVertexAttribute("normal",c,Bc),h.normal=new V().addScaledVector(Fc,m.x).addScaledVector(Oc,m.y).addScaledVector(Bc,m.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new V,materialIndex:0};rr.getNormal($r,Kr,Qr,f.normal),h.face=f,h.barycoord=m}return h}var Ui=class extends pn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Fe,h=Fe,m,f){super(null,o,a,l,c,h,s,r,m,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $i=new ji,$u=new Zt(.5,.5),ro=new V,ts=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],m=r[5],f=r[6],g=r[7],x=r[8],M=r[9],p=r[10],d=r[11],E=r[12],I=r[13],A=r[14],P=r[15];if(s[0].setComponents(c-o,g-h,d-x,P-E).normalize(),s[1].setComponents(c+o,g+h,d+x,P+E).normalize(),s[2].setComponents(c+a,g+m,d+M,P+I).normalize(),s[3].setComponents(c-a,g-m,d-M,P-I).normalize(),n)s[4].setComponents(l,f,p,A).normalize(),s[5].setComponents(c-l,g-f,d-p,P-A).normalize();else if(s[4].setComponents(c-l,g-f,d-p,P-A).normalize(),e===Nn)s[5].setComponents(c+l,g+f,d+p,P+A).normalize();else if(e===er)s[5].setComponents(l,f,p,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){$i.center.set(0,0,0);let e=$u.distanceTo(t.center);return $i.radius=.7071067811865476+e,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ro.x=s.normal.x>0?t.max.x:t.min.x,ro.y=s.normal.y>0?t.max.y:t.min.y,ro.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zc=new Re,Ro=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];zc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ts),n[s].setFromProjectionMatrix(zc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ts),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Co=class extends Li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gc=new Re,gl=new Ps,oo=new ji,ao=new V,lr=class extends qn{constructor(t=new nn,e=new Co){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(s),oo.radius+=r,t.ray.intersectsSphere(oo)===!1)return;Gc.copy(s).invert(),gl.copy(t.ray).applyMatrix4(Gc);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,m=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let x=f,M=g;x<M;x++){let p=c.getX(x);ao.fromBufferAttribute(m,p),Hc(ao,p,l,s,t,e,this)}}else{let f=Math.max(0,o.start),g=Math.min(m.count,o.start+o.count);for(let x=f,M=g;x<M;x++)ao.fromBufferAttribute(m,x),Hc(ao,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hc(i,t,e,n,s,r,o){let a=gl.distanceSqToPoint(i);if(a<e){let l=new V;gl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var cr=class extends pn{constructor(t=[],e,n,s,r,o,a,l,c,h,m,f){super(null,o,a,l,c,h,s,r,m,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}};var hr=class extends pn{constructor(t=[],e=Si,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Mi=class extends pn{constructor(t,e,n=Yn,s,r,o,a=Fe,l=Fe,c,h=si,m=1){if(h!==si&&h!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:m};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new As(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ur=class extends Mi{constructor(t,e=Yn,n=Si,s,r,o=Fe,a=Fe,l,c=si){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fr=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ls=class i extends nn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],m=[],f=0,g=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(m,2));function x(M,p,d,E,I,A,P,w,u,b,B){let U=A/u,z=P/b,Y=A/2,F=P/2,W=w/2,J=u+1,et=b+1,X=0,it=0,K=new V;for(let rt=0;rt<et;rt++){let Et=rt*z-F;for(let bt=0;bt<J;bt++){let ie=bt*U-Y;K[M]=ie*E,K[p]=Et*I,K[d]=W,c.push(K.x,K.y,K.z),K[M]=0,K[p]=0,K[d]=w>0?1:-1,h.push(K.x,K.y,K.z),m.push(bt/u),m.push(1-rt/b),X+=1}}for(let rt=0;rt<b;rt++)for(let Et=0;Et<u;Et++){let bt=f+Et+J*rt,ie=f+Et+J*(rt+1),L=f+(Et+1)+J*(rt+1),ot=f+(Et+1)+J*rt;l.push(bt,ie,ot),l.push(ie,L,ot),it+=6}a.addGroup(g,it,B),g+=it,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var dr=class i extends nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,m=t/a,f=e/l,g=[],x=[],M=[],p=[];for(let d=0;d<h;d++){let E=d*f-o;for(let I=0;I<c;I++){let A=I*m-r;x.push(A,-E,0),M.push(0,0,1),p.push(I/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<a;E++){let I=E+c*d,A=E+c*(d+1),P=E+1+c*(d+1),w=E+1+c*d;g.push(I,A,w),g.push(A,P,w)}this.setIndex(g),this.setAttribute("position",new Ve(x,3)),this.setAttribute("normal",new Ve(M,3)),this.setAttribute("uv",new Ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},pr=class i extends nn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],m=t,f=(e-t)/s,g=new V,x=new Zt;for(let M=0;M<=s;M++){for(let p=0;p<=n;p++){let d=r+p/n*o;g.x=m*Math.cos(d),g.y=m*Math.sin(d),l.push(g.x,g.y,g.z),c.push(0,0,1),x.x=(g.x/e+1)/2,x.y=(g.y/e+1)/2,h.push(x.x,x.y)}m+=f}for(let M=0;M<s;M++){let p=M*(n+1);for(let d=0;d<n;d++){let E=d+p,I=E,A=E+n+1,P=E+n+2,w=E+1;a.push(I,A,w),a.push(A,P,w)}}this.setIndex(a),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};function is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Vc(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Vc(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=is(i[e]);for(let s in n)t[s]=n[s]}return t}function Vc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ku(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var ss={clone:is,merge:un},Qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ju=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qu,this.fragmentShader=ju,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=Ku(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Po=class extends Oe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Io=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lo=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ms(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function lo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Di=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uo=class extends Di{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dl,endingEnd:dl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case pl:r=t,a=2*e-n;break;case ml:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pl:o=t,l=2*n-e;break;case ml:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,g=this._weightNext,x=(n-e)/(s-e),M=x*x,p=M*x,d=-f*p+2*f*M-f*x,E=(1+f)*p+(-1.5-2*f)*M+(-.5+f)*x+1,I=(-1-g)*p+(1.5+g)*M+.5*x,A=g*p-g*M;for(let P=0;P!==a;++P)r[P]=d*o[h+P]+E*o[c+P]+I*o[l+P]+A*o[m+P];return r}},Do=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),m=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*m+o[l+f]*h;return r}},No=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fo=class extends Di{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,m=this.outTangents;if(!h||!m){let x=(n-e)/(s-e),M=1-x;for(let p=0;p!==a;++p)r[p]=o[c+p]*M+o[l+p]*x;return r}let f=a*2,g=t-1;for(let x=0;x!==a;++x){let M=o[c+x],p=o[l+x],d=g*f+x*2,E=m[d],I=m[d+1],A=t*f+x*2,P=h[A],w=h[A+1],u=ef(n,e,E,P,s);r[x]=Dh(u,M,I,w,p)}return r}};function Dh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function tf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ef(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Dh(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=tf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ms(e,this.TimeBufferType),this.values=Ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ms(t.times,Array),values:Ms(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),lo(t.settings)&&(n.settings={inTangents:Ms(t.settings.inTangents,Array),outTangents:Ms(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case js:e=this.InterpolantFactoryMethodDiscrete;break;case So:e=this.InterpolantFactoryMethodLinear;break;case fo:e=this.InterpolantFactoryMethodSmooth;break;case fl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return fo;case this.InterpolantFactoryMethodBezier:return fl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;lo(this.settings)&&(Wc(this.settings.inTangents,t),Wc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;lo(this.settings)&&(Xc(this.settings.inTangents,t),Xc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$t("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ru(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let m=a*n,f=m-n,g=m+n;for(let x=0;x!==n;++x){let M=e[m+x];if(M!==e[f+x]||M!==e[g+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let m=a*n,f=o*n;for(let g=0;g!==n;++g)e[f+g]=e[m+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Xc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=So;var Ni=class extends An{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=js;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Oo.prototype.ValueTypeName="color";var Bo=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Bo.prototype.ValueTypeName="number";var ko=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)oi.slerpFlat(r,0,o,c-a,o,c,l);return r}},mr=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}};mr.prototype.ValueTypeName="quaternion";mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends An{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=js;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};zo.prototype.ValueTypeName="vector";var Go=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,f=c.length;m<f;m+=2){let g=c[m],x=c[m+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nh=new Go,Ho=class{constructor(t){this.manager=t!==void 0?t:Nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var co=new V,ho=new oi,ei=new V,gr=class extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(co,ho,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,ho,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(co,ho,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,ho,ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ci=new V,qc=new Zt,Zc=new Zt,hn=class extends gr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,qc,Zc),e.subVectors(Zc,qc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Va*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Us=class extends gr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var bs=-90,Ss=1,Oi=class extends qn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(bs,Ss,t,e);s.layers=this.layers,this.add(s);let r=new hn(bs,Ss,t,e);r.layers=this.layers,this.add(r);let o=new hn(bs,Ss,t,e);o.layers=this.layers,this.add(o);let a=new hn(bs,Ss,t,e);a.layers=this.layers,this.add(a);let l=new hn(bs,Ss,t,e);l.layers=this.layers,this.add(l);let c=new hn(bs,Ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,m=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,f,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Vo=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},xr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=nf.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function nf(){this._document.hidden===!1&&this.reset()}var $l="\\[\\]\\.:\\/",sf=new RegExp("["+$l+"]","g"),Kl="[^"+$l+"]",rf="[^"+$l.replace("\\.","")+"]",of=/((?:WC+[\/:])*)/.source.replace("WC",Kl),af=/(WCOD+)?/.source.replace("WCOD",rf),lf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),cf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),hf=new RegExp("^"+of+af+lf+cf+"$"),uf=["material","materials","bones","map"],uo=["__proto__","constructor","prototype"],xl=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sf,"")}static parseTrackName(t){let e=hf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(uo.includes(n)||uo.includes(e.objectIndex)||uo.includes(s)||uo.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=xl;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o1=new Float32Array(1);var Yc=new Re,_r=class{constructor(t,e,n=0,s=1/0){this.ray=new Ps(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Rs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yc),this}intersectObject(t,e=!0,n=[]){return _l(t,this,n,e),n.sort(Jc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)_l(t[s],this,n,e);return n.sort(Jc),n}};function Jc(i,t){return i.distance-t.distance}function _l(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)_l(r[o],t,e,!0)}}var vl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ql(i,t,e,n){let s=ff(n);switch(e){case kl:return i*t;case Gl:return i*t/s.components*s.byteLength;case Yo:return i*t/s.components*s.byteLength;case Gi:return i*t*2/s.components*s.byteLength;case Jo:return i*t*2/s.components*s.byteLength;case zl:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case $o:return i*t*4/s.components*s.byteLength;case br:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wr:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:case ta:return Math.max(i,16)*Math.max(t,8)/4;case Ko:case jo:return Math.max(i,8)*Math.max(t,8)/2;case ea:case na:case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ia:case Er:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Os:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case aa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case la:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _a:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case va:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ya:case Ma:case ba:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sa:case wa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ar:case Ta:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ff(i){switch(i){case Rn:case Nl:return{byteLength:1,components:1};case Fs:case Fl:case We:return{byteLength:2,components:1};case qo:case Zo:return{byteLength:2,components:4};case Yn:case Xo:case Bn:return{byteLength:4,components:1};case Ol:case Bl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function iu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function pf(i){let t=new WeakMap;function e(l,c){let h=l.array,m=l.usage,f=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,m),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let m=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,m);else{f.sort(s);let g=0;for(let x=1;x<f.length;x++){let M=f[g],p=f[x];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++g,f[g]=p)}f.length=g+1;for(let x=0,M=f.length;x<M;x++){let p=f[x];i.bufferSubData(h,p.start*m.BYTES_PER_ELEMENT,m,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var mf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gf=`#ifdef USE_ALPHAHASH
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
#endif`,xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mf=`#ifdef USE_AOMAP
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
#endif`,bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sf=`#ifdef USE_BATCHING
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
#endif`,wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Af=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rf=`#ifdef USE_IRIDESCENCE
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
#endif`,Cf=`#ifdef USE_BUMPMAP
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
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bf=`#define PI 3.141592653589793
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
} // validated`,kf=`vec3 transformedNormal = objectNormal;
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
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,td=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ed=`#ifdef USE_GRADIENTMAP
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
}`,nd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,id=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,od=`#ifdef USE_ANISOTROPY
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
#endif`,ad=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ud=`PhysicalMaterial material;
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
#endif`,fd=`uniform sampler2D dfgLUT;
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
}`,dd=`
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
#endif`,pd=`#if defined( RE_IndirectDiffuse )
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
#endif`,md=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_d=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Md=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wd=`#if defined( USE_POINTS_UV )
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
#endif`,Td=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ed=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ad=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pd=`#ifdef USE_MORPHTARGETS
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
#endif`,Id=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ld=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ud=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Od=`#ifdef USE_NORMALMAP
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
#endif`,Bd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$d=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jd=`float getShadowMask() {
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
}`,tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ip=`#ifdef USE_SKINNING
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
#endif`,sp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,op=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ap=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lp=`#ifdef USE_TRANSMISSION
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
#endif`,cp=`#ifdef USE_TRANSMISSION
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mp=`uniform sampler2D t2D;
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`uniform float backgroundBlurriness;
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`#include <common>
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
}`,Mp=`#if DEPTH_PACKING == 3200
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
}`,bp=`#define DISTANCE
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
}`,Sp=`#define DISTANCE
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ep=`uniform float scale;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Rp=`#include <common>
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Pp=`#define LAMBERT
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
}`,Ip=`#define LAMBERT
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
}`,Lp=`#define MATCAP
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
}`,Up=`#define MATCAP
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
}`,Dp=`#define NORMAL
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
}`,Np=`#define NORMAL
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
}`,Fp=`#define PHONG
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
}`,Op=`#define PHONG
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
}`,Bp=`#define STANDARD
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
}`,kp=`#define STANDARD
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
}`,zp=`#define TOON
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
}`,Gp=`#define TOON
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
}`,Hp=`uniform float size;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Wp=`#include <common>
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
}`,Xp=`uniform vec3 color;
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
}`,qp=`uniform float rotation;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:mf,alphahash_pars_fragment:gf,alphamap_fragment:xf,alphamap_pars_fragment:_f,alphatest_fragment:vf,alphatest_pars_fragment:yf,aomap_fragment:Mf,aomap_pars_fragment:bf,batching_pars_vertex:Sf,batching_vertex:wf,begin_vertex:Tf,beginnormal_vertex:Ef,bsdfs:Af,iridescence_fragment:Rf,bumpmap_pars_fragment:Cf,clipping_planes_fragment:Pf,clipping_planes_pars_fragment:If,clipping_planes_pars_vertex:Lf,clipping_planes_vertex:Uf,color_fragment:Df,color_pars_fragment:Nf,color_pars_vertex:Ff,color_vertex:Of,common:Bf,defaultnormal_vertex:kf,displacementmap_pars_vertex:zf,displacementmap_vertex:Gf,emissivemap_fragment:Hf,emissivemap_pars_fragment:Vf,colorspace_fragment:Wf,colorspace_pars_fragment:Xf,envmap_fragment:qf,envmap_common_pars_fragment:Zf,envmap_pars_fragment:Yf,envmap_pars_vertex:Jf,envmap_physical_pars_fragment:od,envmap_vertex:$f,fog_vertex:Kf,fog_pars_vertex:Qf,fog_fragment:jf,fog_pars_fragment:td,gradientmap_pars_fragment:ed,lightmap_pars_fragment:nd,lights_lambert_fragment:id,lights_lambert_pars_fragment:sd,lights_pars_begin:rd,lights_toon_fragment:ad,lights_toon_pars_fragment:ld,lights_phong_fragment:cd,lights_phong_pars_fragment:hd,lights_physical_fragment:ud,lights_physical_pars_fragment:fd,lights_fragment_begin:dd,lights_fragment_maps:pd,lights_fragment_end:md,lightprobes_pars_fragment:gd,logdepthbuf_fragment:xd,logdepthbuf_pars_fragment:_d,logdepthbuf_pars_vertex:vd,logdepthbuf_vertex:yd,map_fragment:Md,map_pars_fragment:bd,map_particle_fragment:Sd,map_particle_pars_fragment:wd,metalnessmap_fragment:Td,metalnessmap_pars_fragment:Ed,morphinstance_vertex:Ad,morphcolor_vertex:Rd,morphnormal_vertex:Cd,morphtarget_pars_vertex:Pd,morphtarget_vertex:Id,normal_fragment_begin:Ld,normal_fragment_maps:Ud,normal_pars_fragment:Dd,normal_pars_vertex:Nd,normal_vertex:Fd,normalmap_pars_fragment:Od,clearcoat_normal_fragment_begin:Bd,clearcoat_normal_fragment_maps:kd,clearcoat_pars_fragment:zd,iridescence_pars_fragment:Gd,opaque_fragment:Hd,packing:Vd,premultiplied_alpha_fragment:Wd,project_vertex:Xd,dithering_fragment:qd,dithering_pars_fragment:Zd,roughnessmap_fragment:Yd,roughnessmap_pars_fragment:Jd,shadowmap_pars_fragment:$d,shadowmap_pars_vertex:Kd,shadowmap_vertex:Qd,shadowmask_pars_fragment:jd,skinbase_vertex:tp,skinning_pars_vertex:ep,skinning_vertex:np,skinnormal_vertex:ip,specularmap_fragment:sp,specularmap_pars_fragment:rp,tonemapping_fragment:op,tonemapping_pars_fragment:ap,transmission_fragment:lp,transmission_pars_fragment:cp,uv_pars_fragment:hp,uv_pars_vertex:up,uv_vertex:fp,worldpos_vertex:dp,background_vert:pp,background_frag:mp,backgroundCube_vert:gp,backgroundCube_frag:xp,cube_vert:_p,cube_frag:vp,depth_vert:yp,depth_frag:Mp,distance_vert:bp,distance_frag:Sp,equirect_vert:wp,equirect_frag:Tp,linedashed_vert:Ep,linedashed_frag:Ap,meshbasic_vert:Rp,meshbasic_frag:Cp,meshlambert_vert:Pp,meshlambert_frag:Ip,meshmatcap_vert:Lp,meshmatcap_frag:Up,meshnormal_vert:Dp,meshnormal_frag:Np,meshphong_vert:Fp,meshphong_frag:Op,meshphysical_vert:Bp,meshphysical_frag:kp,meshtoon_vert:zp,meshtoon_frag:Gp,points_vert:Hp,points_frag:Vp,shadow_vert:Wp,shadow_frag:Xp,sprite_vert:qp,sprite_frag:Zp},rs=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new hr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ls(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:bi});r.uniforms.tEquirect.value=e;let o=new sn(s,r),a=e.minFilter;return e.minFilter===Zn&&(e.minFilter=tn),new Oi(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ca=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Oi(1,10,null),this._boxMesh=new sn(new Ls(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Si||t.mapping===zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Pa(i,t,e){return new rs(i,{minFilter:Zn,generateMipmaps:t,type:We,colorSpace:Qi,depthBuffer:e})}function ks(i,t,e){return new Oe({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:mn,blending:bi,depthTest:!1,depthWrite:!1})}function Fh(i){return ks(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Oh(i){return ks(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Yp=256,Bh=256,Jp=512,ec=class{constructor(t){this._cubeMapGenerator=new Ca(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ea(6/r),16),Yp),a=Math.min(2*o,Bh),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Pa(o,!1,!1),n.texture.minFilter=tn);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$p());let f=this._blurMaterial.uniforms;return f.envMap.value=m.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(m.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Si||t.mapping===zi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ea(s),Bh),Jp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pa(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $p(){return ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},ci={basic:{uniforms:un([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:un([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:un([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:un([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:un([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new ne(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:un([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:un([Pt.points,Pt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:un([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:un([Pt.common,Pt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:un([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:un([Pt.sprite,Pt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:un([Pt.common,Pt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:un([Pt.lights,Pt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};ci.physical={uniforms:un([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Aa={r:0,b:0,g:0},Kp=new Re,su=new te;su.set(-1,0,0,0,1,0,0,0,1);function Qp(i,t,e,n,s,r){let o=new ne(0),a=s===!0?0:1,l,c,h=null,m=0,f=null,g=new WeakMap,x=null;function M(P){let w=P.isScene===!0?P.background:null;if(w&&w.isTexture){let u=w.mapping;(u===Si||u===zi||u===yr||u===Mr)&&P.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(P):w=t.get(w)}return w}function p(P){let w=P.background,u=g.get(P);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},g.set(P,u));let b=P.backgroundBlurriness;if(u.texture!==w||u.version!==w.pmremVersion||u.blurriness!==b){let B=w.image;if(!(B&&(w.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;x===null&&(x=new ec(i)),u.renderTarget=x.fromTexture(w,b,u.renderTarget),u.texture!==w&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),w.addEventListener("dispose",u.onTextureDispose),u.texture=w),u.version=w.pmremVersion,u.blurriness=b}return u.renderTarget.texture}function d(P){let w=!1,u=M(P);u===null?I(o,a):u&&u.isColor&&(I(u,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(P,w){let u=M(w);u&&u.isCubeTexture?(c===void 0&&(c=new sn(new Ls(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:is(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,B,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=u,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(w.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(su),c.material.toneMapped=fe.getTransfer(u.colorSpace)!==Me,(h!==u||m!==u.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=u,m=u.version,f=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):u&&u.isTexture&&(l===void 0&&(l=new sn(new dr(2,2),new Oe({name:"BackgroundMaterial",uniforms:is(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=u,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=fe.getTransfer(u.colorSpace)!==Me,u.matrixAutoUpdate===!0&&u.updateMatrix(),l.material.uniforms.uvTransform.value.copy(u.matrix),(h!==u||m!==u.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=u,m=u.version,f=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function I(P,w){P.getRGB(Aa,Jl(i)),e.buffers.color.setClear(Aa.r,Aa.g,Aa.b,w,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(P,w=1){o.set(P),a=w,I(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(P){a=P,I(o,a)},render:d,addToRenderList:E,dispose:A}}function jp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(z,Y,F,W,J){let et=!1,X=m(z,W,F,Y);r!==X&&(r=X,c(r.object)),et=g(z,W,F,J),et&&x(z,W,F,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,A(z,Y,F,W),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function h(z){return i.deleteVertexArray(z)}function m(z,Y,F,W){let J=W.wireframe===!0,et=n[Y.id];et===void 0&&(et={},n[Y.id]=et);let X=z.isInstancedMesh===!0?z.id:0,it=et[X];it===void 0&&(it={},et[X]=it);let K=it[F.id];K===void 0&&(K={},it[F.id]=K);let rt=K[J];return rt===void 0&&(rt=f(l()),K[J]=rt),rt}function f(z){let Y=[],F=[],W=[];for(let J=0;J<e;J++)Y[J]=0,F[J]=0,W[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:F,attributeDivisors:W,object:z,attributes:{},index:null}}function g(z,Y,F,W){let J=r.attributes,et=Y.attributes,X=0,it=F.getAttributes();for(let K in it)if(it[K].location>=0){let Et=J[K],bt=et[K];if(bt===void 0&&(K==="instanceMatrix"&&z.instanceMatrix&&(bt=z.instanceMatrix),K==="instanceColor"&&z.instanceColor&&(bt=z.instanceColor)),Et===void 0||Et.attribute!==bt||bt&&Et.data!==bt.data)return!0;X++}return r.attributesNum!==X||r.index!==W}function x(z,Y,F,W){let J={},et=Y.attributes,X=0,it=F.getAttributes();for(let K in it)if(it[K].location>=0){let Et=et[K];Et===void 0&&(K==="instanceMatrix"&&z.instanceMatrix&&(Et=z.instanceMatrix),K==="instanceColor"&&z.instanceColor&&(Et=z.instanceColor));let bt={};bt.attribute=Et,Et&&Et.data&&(bt.data=Et.data),J[K]=bt,X++}r.attributes=J,r.attributesNum=X,r.index=W}function M(){let z=r.newAttributes;for(let Y=0,F=z.length;Y<F;Y++)z[Y]=0}function p(z){d(z,0)}function d(z,Y){let F=r.newAttributes,W=r.enabledAttributes,J=r.attributeDivisors;F[z]=1,W[z]===0&&(i.enableVertexAttribArray(z),W[z]=1),J[z]!==Y&&(i.vertexAttribDivisor(z,Y),J[z]=Y)}function E(){let z=r.newAttributes,Y=r.enabledAttributes;for(let F=0,W=Y.length;F<W;F++)Y[F]!==z[F]&&(i.disableVertexAttribArray(F),Y[F]=0)}function I(z,Y,F,W,J,et,X){X===!0?i.vertexAttribIPointer(z,Y,F,J,et):i.vertexAttribPointer(z,Y,F,W,J,et)}function A(z,Y,F,W){M();let J=W.attributes,et=F.getAttributes(),X=Y.defaultAttributeValues;for(let it in et){let K=et[it];if(K.location>=0){let rt=J[it];if(rt===void 0&&(it==="instanceMatrix"&&z.instanceMatrix&&(rt=z.instanceMatrix),it==="instanceColor"&&z.instanceColor&&(rt=z.instanceColor)),rt!==void 0){let Et=rt.normalized,bt=rt.itemSize,ie=t.get(rt);if(ie===void 0)continue;let L=ie.buffer,ot=ie.type,wt=ie.bytesPerElement,Ct=ot===i.INT||ot===i.UNSIGNED_INT||rt.gpuType===Xo;if(rt.isInterleavedBufferAttribute){let mt=rt.data,Ht=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,re=rt.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Ot=0;Ot<K.locationSize;Ot++)d(K.location+Ot,mt.meshPerAttribute);z.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Ot=0;Ot<K.locationSize;Ot++)p(K.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,L);for(let Ot=0;Ot<K.locationSize;Ot++)I(K.location+Ot,bt/K.locationSize,ot,Et,Ht*wt,(re+bt/K.locationSize*Ot)*wt,Ct)}else{if(rt.isInstancedBufferAttribute){for(let mt=0;mt<K.locationSize;mt++)d(K.location+mt,rt.meshPerAttribute);z.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let mt=0;mt<K.locationSize;mt++)p(K.location+mt);i.bindBuffer(i.ARRAY_BUFFER,L);for(let mt=0;mt<K.locationSize;mt++)I(K.location+mt,bt/K.locationSize,ot,Et,bt*wt,bt/K.locationSize*mt*wt,Ct)}}else if(X!==void 0){let Et=X[it];if(Et!==void 0)switch(Et.length){case 2:i.vertexAttrib2fv(K.location,Et);break;case 3:i.vertexAttrib3fv(K.location,Et);break;case 4:i.vertexAttrib4fv(K.location,Et);break;default:i.vertexAttrib1fv(K.location,Et)}}}}E()}function P(){B();for(let z in n){let Y=n[z];for(let F in Y){let W=Y[F];for(let J in W){let et=W[J];for(let X in et)h(et[X].object),delete et[X];delete W[J]}}delete n[z]}}function w(z){if(n[z.id]===void 0)return;let Y=n[z.id];for(let F in Y){let W=Y[F];for(let J in W){let et=W[J];for(let X in et)h(et[X].object),delete et[X];delete W[J]}}delete n[z.id]}function u(z){for(let Y in n){let F=n[Y];for(let W in F){let J=F[W];if(J[z.id]===void 0)continue;let et=J[z.id];for(let X in et)h(et[X].object),delete et[X];delete J[z.id]}}}function b(z){for(let Y in n){let F=n[Y],W=z.isInstancedMesh===!0?z.id:0,J=F[W];if(J!==void 0){for(let et in J){let X=J[et];for(let it in X)h(X[it].object),delete X[it];delete J[et]}delete F[W],Object.keys(F).length===0&&delete n[Y]}}}function B(){U(),o=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:U,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:u,initAttributes:M,enableAttribute:p,disableUnusedAttributes:E}}function t0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let g=0;g<h;g++)f+=c[g];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function e0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(u){return!(u!==Jn&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(u){let b=u===We&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==Rn&&u!==Bn&&!b&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:E,maxVaryings:I,maxFragmentUniforms:A,maxSamples:P,samples:w}}function n0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Xn,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let g=m.length!==0||f||n!==0||s;return s=f,n=m.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){e=h(m,f,0)},this.setState=function(m,f,g){let x=m.clippingPlanes,M=m.clipIntersection,p=m.clipShadows,d=i.get(m);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let E=r?0:n,I=E*4,A=d.clippingState||null;l.value=A,A=h(x,f,I,g);for(let P=0;P!==I;++P)A[P]=e[P];d.clippingState=A,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,f,g,x){let M=m!==null?m.length:0,p=null;if(M!==0){if(p=l.value,x!==!0||p===null){let d=g+M*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<d)&&(p=new Float32Array(d));for(let I=0,A=g;I!==M;++I,A+=4)o.copy(m[I]).applyMatrix4(E,a),o.normal.toArray(p,A),p[A+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var kh=256,i0=3,s0=20,ru=256,ou=16,r0=3,o0=new V,a0=new ne,Ia=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ca(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=o0}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(a0));let p=new Oi(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=m,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=x,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(kh,Ea(t))}_fromTexture(t,e){t.mapping===Si||t.mapping===zi?this._setSize(t.image.length===0?kh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Pa(t,!1,!1),n=Math.log2(t)-i0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pa(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=l0(),this._integrationMaterial=c0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ou);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-r0)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(ru*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=h0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function l0(){return ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ru}u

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
	`)}function c0(){return ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ou}},`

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
	`)}function h0(){return ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s0}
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
	`)}function u0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,g=!1){return f==null?null:g?o(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===yr||g===Mr)if(t.has(f)){let x=t.get(f).texture;return a(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let M=new rs(x.height);return M.fromEquirectangularTexture(i,f),t.set(f,M),f.addEventListener("dispose",c),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,x=g===yr||g===Mr,M=g===Si||g===zi;if(x||M){let p=e.get(f),d=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return n===null&&(n=new Ia(i)),p=x?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let E=f.image;return x&&E&&E.height>0||M&&E&&l(E)?(n===null&&(n=new Ia(i)),p=x?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,g){return g===yr?f.mapping=Si:g===Mr&&(f.mapping=zi),f}function l(f){let g=0,x=6;for(let M=0;M<x;M++)f[M]!==void 0&&g++;return g===x}function c(f){let g=f.target;g.removeEventListener("dispose",c);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function h(f){let g=f.target;g.removeEventListener("dispose",h);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function f0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ii("WebGLRenderer: "+n+" extension not supported."),s}}}function d0(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let M=r.get(x);M&&(t.remove(M),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function h(x){let M=x.attributes;for(let p in M)t.update(M[p],i.ARRAY_BUFFER)}function m(x){let M=x.index,p=x.attributes.position,d=0;if(p===void 0)return;let E=M!==null?M.count:p.count-1,I=p.count>=65535?ar:or,A=new I(Math.ceil(E/3)*6,1),P=A.array;if(M!==null){let u=M.array;d=M.version;for(let b=0,B=0;b<E;b+=3){let U=u[b+0],z=u[b+1],Y=u[b+2];P[B++]=U,P[B++]=z,P[B++]=z,P[B++]=Y,P[B++]=Y,P[B++]=U}}else{d=p.version;for(let u=0,b=0;u<E;u+=3){let B=u+0,U=u+1,z=u+2;P[b++]=B,P[b++]=U,P[b++]=U,P[b++]=z,P[b++]=z,P[b++]=B}}A.version=d;let w=r.get(x);w&&t.remove(w),r.set(x,A)}function f(x){let M=r.get(x);if(M){let p=x.index;p!==null&&M.version<p.version&&m(x)}else m(x);return r.get(x)}function g(){for(let x in s){let M=s[x].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:f,dispose:g}}function p0(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,f){i.drawElements(n,f,r,m*o),e.update(f,n,1)}function c(m,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,m*o,g),e.update(f,n,g))}function h(m,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,g);let M=0;for(let p=0;p<g;p++)M+=f[p];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function m0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function g0(i,t,e){let n=new WeakMap,s=new Pe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==m){let B=function(){u.dispose(),n.delete(a),a.removeEventListener("dispose",B)};f!==void 0&&f.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],I=0;g===!0&&(I=1),x===!0&&(I=2),M===!0&&(I=3);let A=a.attributes.position.count*I,P=1;A>t.maxTextureSize&&(P=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let w=new Float32Array(A*P*4*m),u=new ir(w,A,P,m);u.type=Bn,u.needsUpdate=!0;let b=I*4;for(let U=0;U<m;U++){let z=p[U],Y=d[U],F=E[U],W=A*P*4*U;for(let J=0;J<z.count;J++){let et=J*b;g===!0&&(s.fromBufferAttribute(z,J),w[W+et+0]=s.x,w[W+et+1]=s.y,w[W+et+2]=s.z,w[W+et+3]=0),x===!0&&(s.fromBufferAttribute(Y,J),w[W+et+4]=s.x,w[W+et+5]=s.y,w[W+et+6]=s.z,w[W+et+7]=0),M===!0&&(s.fromBufferAttribute(F,J),w[W+et+8]=s.x,w[W+et+9]=s.y,w[W+et+10]=s.z,w[W+et+11]=F.itemSize===4?s.w:1)}}f={count:m,texture:u,size:new Zt(A,P)},n.set(a,f),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let M=0;M<c.length;M++)g+=c[M];let x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function x0(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,m=c.geometry,f=t.get(c,m);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var _0={[El]:"LINEAR_TONE_MAPPING",[Al]:"REINHARD_TONE_MAPPING",[Rl]:"CINEON_TONE_MAPPING",[Cl]:"ACES_FILMIC_TONE_MAPPING",[Il]:"AGX_TONE_MAPPING",[Ll]:"NEUTRAL_TONE_MAPPING",[Pl]:"CUSTOM_TONE_MAPPING"};function v0(i,t,e,n,s,r){let o=new Ge(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new nn;h.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let m=new Po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new sn(h,m),g=new Us(-1,1,1,-1,0,1),x=null,M=null,p=!1,d,E=null,I=[],A=!1,P=performance.now();this.setSize=function(w,u){o.setSize(w,u),a!==null&&a.setSize(w,u),l!==null&&l.setSize(w,u);for(let b=0;b<I.length;b++){let B=I[b];B.setSize&&B.setSize(w,u)}},this.setEffects=function(w){I=w,A=I.length>0&&I[0].isRenderPass===!0;let u=o.width,b=o.height;I.length>0&&a===null&&(a=new Ge(u,b,{type:We,depthBuffer:!1,stencilBuffer:!1}),l=new Ge(u,b,{type:We,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&I.some(U=>U.needsDepthTexture===!0);B!==(o.depthTexture!==null)&&(B===!0&&c===null&&(c=new Mi(u,b),r===!0&&(c.format=ai,c.type=ns)),o.dispose(),o.depthTexture=B?c:null,o.resolveDepthBuffer=B,o.storeMultisampledDepthBuffer=B);for(let U=0;U<I.length;U++){let z=I[U];z.setSize&&z.setSize(u,b),B&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(w,u){if(p||w.toneMapping===On&&I.length===0)return!1;if(E=u,u!==null){let b=u.width,B=u.height;(o.width!==b||o.height!==B)&&this.setSize(b,B)}return A===!1&&w.setRenderTarget(o),d=w.toneMapping,w.toneMapping=On,!0},this.hasRenderPass=function(){return A},this.end=function(w){w.toneMapping=d,p=!0;let u=performance.now(),b=(u-P)/1e3;P=u;let B=o,U=a;for(let z=0;z<I.length;z++){let Y=I[z];Y.enabled!==!1&&(Y.render(w,U,B,b),Y.needsSwap!==!1&&(B=U,U=U===a?l:a))}if(x!==w.outputColorSpace||M!==w.toneMapping){x=w.outputColorSpace,M=w.toneMapping,m.defines={},fe.getTransfer(x)===Me&&(m.defines.SRGB_TRANSFER="");let z=_0[M];z&&(m.defines[z]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=B.texture,w.setRenderTarget(E),w.render(f,g),E=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var au=new pn,lu=new Mi(1,1),cu=new ur(1),hu=new ir,uu=new Ao,fu=new hr,zh=[],Gh=[],Hh=new Float32Array(16),Vh=new Float32Array(9),Wh=new Float32Array(4);function zs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zh[s];if(r===void 0&&(r=new Float32Array(s),zh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ua(i,t){let e=Gh[t];e===void 0&&(e=new Int32Array(t),Gh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function y0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function M0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function b0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function S0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function w0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;Wh.set(n),i.uniformMatrix2fv(this.addr,!1,Wh),$e(e,n)}}function T0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;Vh.set(n),i.uniformMatrix3fv(this.addr,!1,Vh),$e(e,n)}}function E0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;Hh.set(n),i.uniformMatrix4fv(this.addr,!1,Hh),$e(e,n)}}function A0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function R0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function I0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function L0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function Da(i){return i.version===0&&(i.compareFunction=Xl,i.needsUpdate=!0),i}function N0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Da(lu):r=au,e.setTexture2D(t||r,s)}function F0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uu,s)}function O0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Da(cu):r=fu,e.setTextureCube(t||r,s)}function B0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hu,s)}function k0(i){switch(i){case 5126:return y0;case 35664:return M0;case 35665:return b0;case 35666:return S0;case 35674:return w0;case 35675:return T0;case 35676:return E0;case 5124:case 35670:return A0;case 35667:case 35671:return R0;case 35668:case 35672:return C0;case 35669:case 35673:return P0;case 5125:return I0;case 36294:return L0;case 36295:return U0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return B0}}function z0(i,t){i.uniform1fv(this.addr,t)}function G0(i,t){let e=zs(t,this.size,2);i.uniform2fv(this.addr,e)}function H0(i,t){let e=zs(t,this.size,3);i.uniform3fv(this.addr,e)}function V0(i,t){let e=zs(t,this.size,4);i.uniform4fv(this.addr,e)}function W0(i,t){let e=zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X0(i,t){let e=zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q0(i,t){let e=zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Z0(i,t){i.uniform1iv(this.addr,t)}function Y0(i,t){i.uniform2iv(this.addr,t)}function J0(i,t){i.uniform3iv(this.addr,t)}function $0(i,t){i.uniform4iv(this.addr,t)}function K0(i,t){i.uniform1uiv(this.addr,t)}function Q0(i,t){i.uniform2uiv(this.addr,t)}function j0(i,t){i.uniform3uiv(this.addr,t)}function tm(i,t){i.uniform4uiv(this.addr,t)}function em(i,t,e){let n=this.cache,s=t.length,r=Ua(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Da(lu):o=au;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function nm(i,t,e){let n=this.cache,s=t.length,r=Ua(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||uu,r[o])}function im(i,t,e){let n=this.cache,s=t.length,r=Ua(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Da(cu):o=fu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function sm(i,t,e){let n=this.cache,s=t.length,r=Ua(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hu,r[o])}function rm(i){switch(i){case 5126:return z0;case 35664:return G0;case 35665:return H0;case 35666:return V0;case 35674:return W0;case 35675:return X0;case 35676:return q0;case 5124:case 35670:return Z0;case 35667:case 35671:return Y0;case 35668:case 35672:return J0;case 35669:case 35673:return $0;case 5125:return K0;case 36294:return Q0;case 36295:return j0;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return sm}}var nc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k0(e.type)}},ic=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rm(e.type)}},sc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},jl=/(\w+)(\])?(\[|\.)?/g;function Xh(i,t){i.seq.push(t),i.map[t.id]=t}function om(i,t,e){let n=i.name,s=n.length;for(jl.lastIndex=0;;){let r=jl.exec(n),o=jl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Xh(e,c===void 0?new nc(a,i,t):new ic(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new sc(a),Xh(e,m)),e=m}}}var Bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);om(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function qh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var am=37297,lm=0;function cm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Zh=new te;function hm(i){fe._getMatrix(Zh,fe.workingColorSpace,i);let t=`mat3( ${Zh.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case tr:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+cm(i.getShaderSource(t),a)}else return r}function um(i,t){let e=hm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fm={[El]:"Linear",[Al]:"Reinhard",[Rl]:"Cineon",[Cl]:"ACESFilmic",[Il]:"AgX",[Ll]:"Neutral",[Pl]:"Custom"};function dm(i,t){let e=fm[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ra=new V;function pm(){fe.getLuminanceCoefficients(Ra);let i=Ra.x.toFixed(4),t=Ra.y.toFixed(4),e=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function gm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Pr(i){return i!==""}function Jh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $h(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _m=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(i){return i.replace(_m,vm)}function vm(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rc(e)}var ym=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(i){return i.replace(ym,Mm)}function Mm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var bm={[vr]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function Sm(i){return bm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wm={[zi]:"ENVMAP_MODE_REFRACTION"};function Tm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Em={[Tl]:"ENVMAP_BLENDING_MULTIPLY",[xh]:"ENVMAP_BLENDING_MIX",[_h]:"ENVMAP_BLENDING_ADD"};function Am(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Em[i.combine]||"ENVMAP_BLENDING_NONE"}function Rm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Sm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Tm(e),m=Am(e),f=mm(e),g=gm(r),x=s.createProgram(),M,p,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pr).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pr).join(`
`),p.length>0&&(p+=`
`)):(M=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),p=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?le.tonemapping_pars_fragment:"",e.toneMapping!==On?dm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,um("linearToOutputTexel",e.outputColorSpace),pm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pr).join(`
`)),o=rc(o),o=Jh(o,e),o=$h(o,e),a=rc(a),a=Jh(a,e),a=$h(a,e),o=Kh(o),a=Kh(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=d+M+o,I=d+p+a,A=qh(s,s.VERTEX_SHADER,E),P=qh(s,s.FRAGMENT_SHADER,I);s.attachShader(x,A),s.attachShader(x,P),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(U){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",Y=s.getShaderInfoLog(A)||"",F=s.getShaderInfoLog(P)||"",W=z.trim(),J=Y.trim(),et=F.trim(),X=!0,it=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,P);else{let K=Yh(s,A,"vertex"),rt=Yh(s,P,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+W+`
`+K+`
`+rt)}else W!==""?jt("WebGLProgram: Program Info Log:",W):(J===""||et==="")&&(it=!1);it&&(U.diagnostics={runnable:X,programLog:W,vertexShader:{log:J,prefix:M},fragmentShader:{log:et,prefix:p}})}s.deleteShader(A),s.deleteShader(P),u=new Bs(s,x),b=xm(s,x)}let u;this.getUniforms=function(){return u===void 0&&w(this),u};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(x,am)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=P,this}var Cm=0,oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ac(t),e.set(t,n)),n}},ac=class{constructor(t){this.id=Cm++,this.code=t,this.usedTimes=0}};function Pm(i){return i===Gi||i===Er||i===Ar}function Im(i,t,e,n,s,r){let o=new Rs,a=new oc,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(u){return l.add(u),u===0?"uv":`uv${u}`}function x(u,b,B,U,z,Y){let F=U.fog,W=z.geometry,J=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?U.environment:null,et=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,X=t.get(u.envMap||J,et),it=f[u.type],K=n.precision;u.precision!==null&&(K=n.getMaxPrecision(u.precision),K!==u.precision&&jt("WebGLProgram.getParameters:",u.precision,"not supported, using",K,"instead."));let rt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Et=rt!==void 0?rt.length:0,bt=0;W.morphAttributes.position!==void 0&&(bt=1),W.morphAttributes.normal!==void 0&&(bt=2),W.morphAttributes.color!==void 0&&(bt=3);let ie,L,ot,wt;if(it){let Tt=ci[it];ie=Tt.vertexShader,L=Tt.fragmentShader}else{ie=u.vertexShader,L=u.fragmentShader;let Tt=a.getVertexShaderStage(u),ee=a.getFragmentShaderStage(u);a.update(u,Tt,ee),ot=Tt.id,wt=ee.id}let Ct=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Ht=z.isInstancedMesh===!0,re=z.isBatchedMesh===!0,Ot=!!u.map,Kt=!!u.matcap,ve=!!X,se=ve&&X.isPMREMTexture===!0,Ie=!!u.aoMap,we=!!u.lightMap,Ee=!!u.bumpMap&&u.wireframe===!1,ce=!!u.normalMap,Ke=!!u.displacementMap,Le=!!u.emissiveMap,fn=!!u.metalnessMap,rn=!!u.roughnessMap,on=u.anisotropy>0,N=u.clearcoat>0,gn=u.diffuseRoughness>0,me=u.dispersion>0,Ae=u.retroreflectivity>0,_t=u.iridescence>0,Ue=u.sheen>0,Wt=u.transmission>0,Qt=on&&!!u.anisotropyMap,T=N&&!!u.clearcoatMap,_=N&&!!u.clearcoatNormalMap,S=N&&!!u.clearcoatRoughnessMap,ct=gn&&!!u.diffuseRoughnessMap,tt=_t&&!!u.iridescenceMap,gt=_t&&!!u.iridescenceThicknessMap,xt=Ue&&!!u.sheenColorMap,Q=Ue&&!!u.sheenRoughnessMap,j=!!u.specularMap,pt=!!u.specularColorMap,Dt=!!u.specularIntensityMap,R=Wt&&!!u.transmissionMap,$=Wt&&!!u.thicknessMap,lt=!!u.gradientMap,dt=!!u.alphaMap,Mt=u.alphaTest>0,St=!!u.alphaHash,Nt=!!u.extensions,at=On;u.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(at=i.toneMapping);let Vt=se?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Bt={shaderID:it,shaderType:u.type,shaderName:u.name,vertexShader:ie,fragmentShader:L,defines:u.defines,customVertexShaderID:ot,customFragmentShaderID:wt,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:K,batching:re,batchingColor:re&&z._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&z.instanceColor!==null,instancingMorph:Ht&&z.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:Ot,matcap:Kt,envMap:ve,envMapMode:ve&&X.mapping,envMapPMREM:se,envMapMaxLod:se?Vt.length-1:null,envMapSize:se?Vt[0].width:null,aoMap:Ie,lightMap:we,bumpMap:Ee,normalMap:ce,displacementMap:Ke,emissiveMap:Le,normalMapObjectSpace:ce&&u.normalMapType===Mh,normalMapTangentSpace:ce&&u.normalMapType===Hl,packedNormalMap:ce&&u.normalMapType===Hl&&Pm(u.normalMap.format),metalnessMap:fn,roughnessMap:rn,anisotropy:on,anisotropyMap:Qt,clearcoat:N,clearcoatMap:T,clearcoatNormalMap:_,clearcoatRoughnessMap:S,diffuseRoughness:gn,diffuseRoughnessMap:ct,dispersion:me,retroreflection:Ae,iridescence:_t,iridescenceMap:tt,iridescenceThicknessMap:gt,sheen:Ue,sheenColorMap:xt,sheenRoughnessMap:Q,specularMap:j,specularColorMap:pt,specularIntensityMap:Dt,transmission:Wt,transmissionMap:R,thicknessMap:$,gradientMap:lt,opaque:u.transparent===!1&&u.blending===Ns&&u.alphaToCoverage===!1,alphaMap:dt,alphaTest:Mt,alphaHash:St,combine:u.combine,mapUv:Ot&&g(u.map.channel),aoMapUv:Ie&&g(u.aoMap.channel),lightMapUv:we&&g(u.lightMap.channel),bumpMapUv:Ee&&g(u.bumpMap.channel),normalMapUv:ce&&g(u.normalMap.channel),displacementMapUv:Ke&&g(u.displacementMap.channel),emissiveMapUv:Le&&g(u.emissiveMap.channel),metalnessMapUv:fn&&g(u.metalnessMap.channel),roughnessMapUv:rn&&g(u.roughnessMap.channel),anisotropyMapUv:Qt&&g(u.anisotropyMap.channel),clearcoatMapUv:T&&g(u.clearcoatMap.channel),clearcoatNormalMapUv:_&&g(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:S&&g(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&g(u.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&g(u.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&g(u.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&g(u.sheenColorMap.channel),sheenRoughnessMapUv:Q&&g(u.sheenRoughnessMap.channel),specularMapUv:j&&g(u.specularMap.channel),specularColorMapUv:pt&&g(u.specularColorMap.channel),specularIntensityMapUv:Dt&&g(u.specularIntensityMap.channel),transmissionMapUv:R&&g(u.transmissionMap.channel),thicknessMapUv:$&&g(u.thicknessMap.channel),alphaMapUv:dt&&g(u.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ce||on),vertexNormals:!!W.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!W.attributes.uv&&(Ot||dt),fog:!!F,useFog:u.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||W.attributes.normal===void 0&&ce===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:mt,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:bt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Ot&&u.map.isVideoTexture===!0&&fe.getTransfer(u.map.colorSpace)===Me,decodeVideoTextureEmissive:Le&&u.emissiveMap.isVideoTexture===!0&&fe.getTransfer(u.emissiveMap.colorSpace)===Me,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===Fn,flipSided:u.side===mn,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:Nt&&u.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&u.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function M(u){let b=[];if(u.shaderID?b.push(u.shaderID):(b.push(u.customVertexShaderID),b.push(u.customFragmentShaderID)),u.defines!==void 0)for(let B in u.defines)b.push(B),b.push(u.defines[B]);return u.isRawShaderMaterial===!1&&(p(b,u),d(b,u)),b.push(u.customProgramCacheKey),b.join()}function p(u,b){u.push(b.precision),u.push(b.outputColorSpace),u.push(b.envMapMode),u.push(b.envMapPMREM),u.push(b.envMapMaxLod),u.push(b.envMapSize),u.push(b.mapUv),u.push(b.alphaMapUv),u.push(b.lightMapUv),u.push(b.aoMapUv),u.push(b.bumpMapUv),u.push(b.normalMapUv),u.push(b.displacementMapUv),u.push(b.emissiveMapUv),u.push(b.metalnessMapUv),u.push(b.roughnessMapUv),u.push(b.anisotropyMapUv),u.push(b.clearcoatMapUv),u.push(b.clearcoatNormalMapUv),u.push(b.clearcoatRoughnessMapUv),u.push(b.diffuseRoughnessMapUv),u.push(b.iridescenceMapUv),u.push(b.iridescenceThicknessMapUv),u.push(b.sheenColorMapUv),u.push(b.sheenRoughnessMapUv),u.push(b.specularMapUv),u.push(b.specularColorMapUv),u.push(b.specularIntensityMapUv),u.push(b.transmissionMapUv),u.push(b.thicknessMapUv),u.push(b.combine),u.push(b.fogExp2),u.push(b.sizeAttenuation),u.push(b.morphTargetsCount),u.push(b.numSunLights),u.push(b.numDirLights),u.push(b.numPointLights),u.push(b.numSpotLights),u.push(b.numSpotLightMaps),u.push(b.numHemiLights),u.push(b.numRectAreaLights),u.push(b.numSunLightShadows),u.push(b.numDirLightShadows),u.push(b.numPointLightShadows),u.push(b.numSpotLightShadows),u.push(b.numSpotLightShadowsWithMaps),u.push(b.numLightProbeGrids),u.push(b.shadowMapType),u.push(b.toneMapping),u.push(b.numClippingPlanes),u.push(b.numClipIntersection),u.push(b.depthPacking)}function d(u,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),u.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),u.push(o.mask)}function E(u){let b=f[u.type],B;if(b){let U=ci[b];B=ss.clone(U.uniforms)}else B=u.uniforms;return B}function I(u,b){let B=h.get(b);return B!==void 0?++B.usedTimes:(B=new Rm(i,b,u,s),c.push(B),h.set(b,B)),B}function A(u){if(--u.usedTimes===0){let b=c.indexOf(u);c[b]=c[c.length-1],c.pop(),h.delete(u.cacheKey),u.destroy()}}function P(u){a.remove(u)}function w(){a.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:E,acquireProgram:I,releaseProgram:A,releaseShaderCache:P,programs:c,dispose:w}}function Lm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Um(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function a(f,g,x,M,p,d){let E=i[t];return E===void 0?(E={id:f.id,object:f,geometry:g,material:x,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:p,group:d},i[t]=E):(E.id=f.id,E.object=f,E.geometry=g,E.material=x,E.materialVariant=o(f),E.groupOrder=M,E.renderOrder=f.renderOrder,E.z=p,E.group=d),t++,E}function l(f,g,x,M,p,d,E){E.reversedDepth===!0&&(p=-p);let I=a(f,g,x,M,p,d);x.transmission>0?n.push(I):x.transparent===!0?s.push(I):e.push(I)}function c(f,g,x,M,p,d){let E=a(f,g,x,M,p,d);x.transmission>0?n.unshift(E):x.transparent===!0?s.unshift(E):e.unshift(E)}function h(f,g){e.length>1&&e.sort(f||Um),n.length>1&&n.sort(g||jh),s.length>1&&s.sort(g||jh)}function m(){for(let f=t,g=i.length;f<g;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function Dm(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new tu,i.set(n,[o])):s>=r.length?(o=new tu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new ne};break;case"SpotLight":e={position:new V,direction:new V,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Fm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Om=0;function Bm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function km(i){let t=new Nm,e=Fm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Re,o=new Re;function a(c){let h=0,m=0,f=0,g=0,x=0,M=0,p=0,d=0,E=0,I=0,A=0,P=0,w=0,u=0,b=0,B=0;c.sort(Bm);for(let z=0,Y=c.length;z<Y;z++){let F=c[z],W=F.color,J=F.intensity,et=F.distance,X=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Gi?X=F.shadow.map.texture:X=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=W.r*J,m+=W.g*J,f+=W.b*J;else if(F.isSunLight){let it=t.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let K=F.shadow,rt=e.get(F);rt.shadowIntensity=K.intensity,rt.shadowBias=K.bias,rt.shadowNormalBias=K.normalBias,rt.shadowRadius=K.radius,rt.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[x]=rt,n.sunShadowMap[x]=X;let Et=K.getViewportCount();for(let bt=0;bt<Et;bt++)n.sunShadowMatrix[M+bt]=K.getMatrix(bt),n.sunShadowCascade[M+bt]=K._cascadeData[bt];M+=Et,x++}n.sun[g]=it,g++}else if(F.isDirectionalLight){let it=t.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let K=F.shadow,rt=e.get(F);rt.shadowIntensity=K.intensity,rt.shadowBias=K.bias,rt.shadowNormalBias=K.normalBias,rt.shadowRadius=K.radius,rt.shadowMapSize=K.mapSize,n.directionalShadow[p]=rt,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=F.shadow.matrix,P++}n.directional[p]=it,p++}else if(F.isSpotLight){let it=t.get(F);it.position.setFromMatrixPosition(F.matrixWorld),it.color.copy(W).multiplyScalar(J),it.distance=et,it.coneCos=Math.cos(F.angle),it.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),it.decay=F.decay,n.spot[E]=it;let K=F.shadow;if(F.map&&(n.spotLightMap[b]=F.map,b++,K.updateMatrices(F),F.castShadow&&B++),n.spotLightMatrix[E]=K.matrix,F.castShadow){let rt=e.get(F);rt.shadowIntensity=K.intensity,rt.shadowBias=K.bias,rt.shadowNormalBias=K.normalBias,rt.shadowRadius=K.radius,rt.shadowMapSize=K.mapSize,n.spotShadow[E]=rt,n.spotShadowMap[E]=X,u++}E++}else if(F.isRectAreaLight){let it=t.get(F);it.color.copy(W).multiplyScalar(J),it.halfWidth.set(F.width*.5,0,0),it.halfHeight.set(0,F.height*.5,0),n.rectArea[I]=it,I++}else if(F.isPointLight){let it=t.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity),it.distance=F.distance,it.decay=F.decay,F.castShadow){let K=F.shadow,rt=e.get(F);rt.shadowIntensity=K.intensity,rt.shadowBias=K.bias,rt.shadowNormalBias=K.normalBias,rt.shadowRadius=K.radius,rt.shadowMapSize=K.mapSize,rt.shadowCameraNear=K.camera.near,rt.shadowCameraFar=K.camera.far,n.pointShadow[d]=rt,n.pointShadowMap[d]=X,n.pointShadowMatrix[d]=F.shadow.matrix,w++}n.point[d]=it,d++}else if(F.isHemisphereLight){let it=t.get(F);it.skyColor.copy(F.color).multiplyScalar(J),it.groundColor.copy(F.groundColor).multiplyScalar(J),n.hemi[A]=it,A++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=f;let U=n.hash;(U.sunLength!==g||U.directionalLength!==p||U.pointLength!==d||U.spotLength!==E||U.rectAreaLength!==I||U.hemiLength!==A||U.numSunShadows!==x||U.numDirectionalShadows!==P||U.numPointShadows!==w||U.numSpotShadows!==u||U.numSpotMaps!==b)&&(n.sun.length=g,n.directional.length=p,n.spot.length=E,n.rectArea.length=I,n.point.length=d,n.hemi.length=A,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+b-B,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=B,U.sunLength=g,U.directionalLength=p,U.pointLength=d,U.spotLength=E,U.rectAreaLength=I,U.hemiLength=A,U.numSunShadows=x,U.numDirectionalShadows=P,U.numPointShadows=w,U.numSpotShadows=u,U.numSpotMaps=b,n.version=Om++)}function l(c,h){let m=0,f=0,g=0,x=0,M=0,p=0,d=h.matrixWorldInverse;for(let E=0,I=c.length;E<I;E++){let A=c[E];if(A.isSunLight){let P=n.sun[m];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(d),m++}else if(A.isDirectionalLight){let P=n.directional[f];P.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(d),f++}else if(A.isSpotLight){let P=n.spot[x];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(d),P.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(d),x++}else if(A.isRectAreaLight){let P=n.rectArea[M];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(d),o.identity(),r.copy(A.matrixWorld),r.premultiply(d),o.extractRotation(r),P.halfWidth.set(A.width*.5,0,0),P.halfHeight.set(0,A.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),M++}else if(A.isPointLight){let P=n.point[g];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(d),g++}else if(A.isHemisphereLight){let P=n.hemi[p];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(d),p++}}}return{setup:a,setupView:l,state:n}}function eu(i){let t=new km(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):e.push(m)}function a(m){n.push(m)}function l(){t.setup(e),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function zm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new eu(i),t.set(s,[a])):r>=o.length?(a=new eu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hm=`uniform sampler2D shadow_pass;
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
}`,Vm=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Wm=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],nu=new Re,Cr=new V,tc=new V;function Xm(i,t,e){let n=new ts,s=new Zt,r=new Zt,o=new Pe,a=new Io,l=new Lo,c={},h=e.maxTextureSize,m={[Bi]:mn,[mn]:Bi,[Fn]:Fn},f=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:Gm,fragmentShader:Hm}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let x=new nn;x.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new sn(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let d=this.type;this.render=function(w,u,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Qc&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vr);let B=i.getRenderTarget(),U=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(bi),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let F=d!==this.type;F&&u.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(J=>J.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,J=w.length;W<J;W++){let et=w[W],X=et.shadow;if(X===void 0){jt("WebGLShadowMap:",et,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let it=X.getFrameExtents();s.multiply(it),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,X.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=K,X.map===null||F===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Ds){if(et.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Ge(s.x,s.y,{format:Gi,type:We,minFilter:tn,magFilter:tn,generateMipmaps:!1}),X.map.texture.name=et.name+".shadowMap",X.map.depthTexture=new Mi(s.x,s.y,Bn),X.map.depthTexture.name=et.name+".shadowMapDepth",X.map.depthTexture.format=si,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Fe,X.map.depthTexture.magFilter=Fe}else et.isPointLight?(X.map=new rs(s.x),X.map.depthTexture=new ur(s.x,Yn)):(X.map=new Ge(s.x,s.y),X.map.depthTexture=new Mi(s.x,s.y,Yn)),X.map.depthTexture.name=et.name+".shadowMap",X.map.depthTexture.format=si,this.type===vr?(X.map.depthTexture.compareFunction=K?Wl:Vl,X.map.depthTexture.minFilter=tn,X.map.depthTexture.magFilter=tn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Fe,X.map.depthTexture.magFilter=Fe);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let rt=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();et.isPointLight!==!0&&X.updateMatrices(et,b);let Et=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let bt=0;bt<rt;bt++){let ie=X.getCamera(bt);if(et.isPointLight){let L=X.camera,ot=X.matrix,wt=et.distance||L.far;wt!==L.far&&(L.far=wt,L.updateProjectionMatrix()),Cr.setFromMatrixPosition(et.matrixWorld),L.position.copy(Cr),tc.copy(L.position),tc.add(Vm[bt]),L.up.copy(Wm[bt]),L.lookAt(tc),L.updateMatrixWorld(),ot.makeTranslation(-Cr.x,-Cr.y,-Cr.z),nu.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),X._frustum.setFromProjectionMatrix(nu,L.coordinateSystem,L.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(X.map),i.clear());let L=X.getViewport(bt);o.set(r.x*L.x,r.y*L.y,r.x*L.z,r.y*L.w),Y.viewport(o)}n=X.getFrustum(bt),A(u,b,ie,et,Et,this.type)}X.isPointLightShadow!==!0&&this.type===Ds&&E(X,b),X.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(B,U,z)};function E(w,u){let b=t.update(M);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ge(s.x,s.y,{format:Gi,type:We}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(u,null,b,f,M,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(u,null,b,g,M,null)}function I(w,u,b,B){let U=null,z=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(z!==void 0)U=z;else if(U=b.isPointLight===!0?l:a,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let Y=U.uuid,F=u.uuid,W=c[Y];W===void 0&&(W={},c[Y]=W);let J=W[F];J===void 0&&(J=U.clone(),W[F]=J,u.addEventListener("dispose",P)),U=J}if(U.visible=u.visible,U.wireframe=u.wireframe,B===Ds?U.side=u.shadowSide!==null?u.shadowSide:u.side:U.side=u.shadowSide!==null?u.shadowSide:m[u.side],U.alphaMap=u.alphaMap,U.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,U.map=u.map,U.clipShadows=u.clipShadows,U.clippingPlanes=u.clippingPlanes,U.clipIntersection=u.clipIntersection,U.displacementMap=u.displacementMap,U.displacementScale=u.displacementScale,U.displacementBias=u.displacementBias,U.wireframeLinewidth=u.wireframeLinewidth,U.linewidth=u.linewidth,b.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let Y=i.properties.get(U);Y.light=b}return U}function A(w,u,b,B,U,z){if(w.visible===!1)return;if(w.layers.test(U)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&z===Ds)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let W=t.update(w),J=w.material;if(Array.isArray(J)){let et=W.groups;for(let X=0,it=et.length;X<it;X++){let K=et[X],rt=J[K.materialIndex];if(rt&&rt.visible){let Et=I(w,rt,B,z);w.onBeforeShadow(i,w,u,b,W,Et,K),i.renderBufferDirect(b,null,W,Et,w,K),w.onAfterShadow(i,w,u,b,W,Et,K)}}}else if(J.visible){let et=I(w,J,B,z);w.onBeforeShadow(i,w,u,b,W,et,null),i.renderBufferDirect(b,null,W,et,w,null),w.onAfterShadow(i,w,u,b,W,et,null)}}let F=w.children;for(let W=0,J=F.length;W<J;W++)A(F[W],u,b,B,U,z)}function P(w){w.target.removeEventListener("dispose",P);for(let b in c){let B=c[b],U=w.target.uuid;U in B&&(B[U].dispose(),delete B[U])}}}function qm(i,t){function e(){let R=!1,$=new Pe,lt=null,dt=new Pe(0,0,0,0);return{setMask:function(Mt){lt!==Mt&&!R&&(i.colorMask(Mt,Mt,Mt,Mt),lt=Mt)},setLocked:function(Mt){R=Mt},setClear:function(Mt,St,Nt,at,Vt){Vt===!0&&(Mt*=at,St*=at,Nt*=at),$.set(Mt,St,Nt,at),dt.equals($)===!1&&(i.clearColor(Mt,St,Nt,at),dt.copy($))},reset:function(){R=!1,lt=null,dt.set(-1,0,0,0)}}}function n(){let R=!1,$=!1,lt=null,dt=null,Mt=null;return{setReversed:function(St){if($!==St){let Nt=t.get("EXT_clip_control");St?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),$=St;let at=Mt;Mt=null,this.setClear(at)}},getReversed:function(){return $},setTest:function(St){St?mt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(St){lt!==St&&!R&&(i.depthMask(St),lt=St)},setFunc:function(St){if($&&(St=Lh[St]),dt!==St){switch(St){case mo:i.depthFunc(i.NEVER);break;case go:i.depthFunc(i.ALWAYS);break;case xo:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case _o:i.depthFunc(i.EQUAL);break;case vo:i.depthFunc(i.GEQUAL);break;case yo:i.depthFunc(i.GREATER);break;case Mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=St}},setLocked:function(St){R=St},setClear:function(St){Mt!==St&&(Mt=St,$&&(St=1-St),i.clearDepth(St))},reset:function(){R=!1,lt=null,dt=null,Mt=null,$=!1}}}function s(){let R=!1,$=null,lt=null,dt=null,Mt=null,St=null,Nt=null,at=null,Vt=null;return{setTest:function(Bt){R||(Bt?mt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(Bt){$!==Bt&&!R&&(i.stencilMask(Bt),$=Bt)},setFunc:function(Bt,Tt,ee){(lt!==Bt||dt!==Tt||Mt!==ee)&&(i.stencilFunc(Bt,Tt,ee),lt=Bt,dt=Tt,Mt=ee)},setOp:function(Bt,Tt,ee){(St!==Bt||Nt!==Tt||at!==ee)&&(i.stencilOp(Bt,Tt,ee),St=Bt,Nt=Tt,at=ee)},setLocked:function(Bt){R=Bt},setClear:function(Bt){Vt!==Bt&&(i.clearStencil(Bt),Vt=Bt)},reset:function(){R=!1,$=null,lt=null,dt=null,Mt=null,St=null,Nt=null,at=null,Vt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},m={},f={},g=new WeakMap,x=[],M=null,p=!1,d=null,E=null,I=null,A=null,P=null,w=null,u=null,b=new ne(0,0,0),B=0,U=!1,z=null,Y=null,F=null,W=null,J=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,it=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(K)[1]),X=it>=1):K.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),X=it>=2);let rt=null,Et={},bt=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),L=new Pe().fromArray(bt),ot=new Pe().fromArray(ie);function wt(R,$,lt,dt){let Mt=new Uint8Array(4),St=i.createTexture();i.bindTexture(R,St),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<lt;Nt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D($+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return St}let Ct={};Ct[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(i.DEPTH_TEST),o.setFunc(Ts),ce(!1),Ke(yl),mt(i.CULL_FACE),we(bi);function mt(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function Ht(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function re(R,$){return R===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===$&&f[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),f[i.DRAW_FRAMEBUFFER]=$,f[i.READ_FRAMEBUFFER]=$,!0):f[R]===$?!1:(i.bindFramebuffer(R,$),f[R]=$,!0)}function Ot(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),f[R]||null}function Kt(R,$){let lt=x,dt=!1;if(R){lt=g.get($),lt===void 0&&(lt=[],g.set($,lt));let Mt=R.textures;if(lt.length!==Mt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Nt=Mt.length;St<Nt;St++)lt[St]=i.COLOR_ATTACHMENT0+St;lt.length=Mt.length,dt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,dt=!0);dt&&i.drawBuffers(lt)}function ve(R){return M!==R?(i.useProgram(R),M=R,!0):!1}let se={[es]:i.FUNC_ADD,[th]:i.FUNC_SUBTRACT,[eh]:i.FUNC_REVERSE_SUBTRACT};se[nh]=i.MIN,se[ih]=i.MAX;let Ie={[sh]:i.ZERO,[rh]:i.ONE,[oh]:i.SRC_COLOR,[Sl]:i.SRC_ALPHA,[fh]:i.SRC_ALPHA_SATURATE,[hh]:i.DST_COLOR,[lh]:i.DST_ALPHA,[ah]:i.ONE_MINUS_SRC_COLOR,[wl]:i.ONE_MINUS_SRC_ALPHA,[uh]:i.ONE_MINUS_DST_COLOR,[ch]:i.ONE_MINUS_DST_ALPHA,[dh]:i.CONSTANT_COLOR,[ph]:i.ONE_MINUS_CONSTANT_COLOR,[mh]:i.CONSTANT_ALPHA,[gh]:i.ONE_MINUS_CONSTANT_ALPHA};function we(R,$,lt,dt,Mt,St,Nt,at,Vt,Bt){if(R===bi){p===!0&&(Ht(i.BLEND),p=!1);return}if(p===!1&&(mt(i.BLEND),p=!0),R!==jc){if(R!==d||Bt!==U){if((E!==es||P!==es)&&(i.blendEquation(i.FUNC_ADD),E=es,P=es),Bt)switch(R){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFunc(i.ONE,i.ONE);break;case Ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",R);break}else switch(R){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ml:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bl:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",R);break}I=null,A=null,w=null,u=null,b.set(0,0,0),B=0,d=R,U=Bt}return}Mt=Mt||$,St=St||lt,Nt=Nt||dt,($!==E||Mt!==P)&&(i.blendEquationSeparate(se[$],se[Mt]),E=$,P=Mt),(lt!==I||dt!==A||St!==w||Nt!==u)&&(i.blendFuncSeparate(Ie[lt],Ie[dt],Ie[St],Ie[Nt]),I=lt,A=dt,w=St,u=Nt),(at.equals(b)===!1||Vt!==B)&&(i.blendColor(at.r,at.g,at.b,Vt),b.copy(at),B=Vt),d=R,U=!1}function Ee(R,$){R.side===Fn?Ht(i.CULL_FACE):mt(i.CULL_FACE);let lt=R.side===mn;$&&(lt=!lt),ce(lt),R.blending===Ns&&R.transparent===!1?we(bi):we(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let dt=R.stencilWrite;a.setTest(dt),dt&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),fn(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(R){z!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),z=R)}function Ke(R){R!==$c?(mt(i.CULL_FACE),R!==Y&&(R===yl?i.cullFace(i.BACK):R===Kc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),Y=R}function Le(R){R!==F&&(X&&i.lineWidth(R),F=R)}function fn(R,$,lt){R?(mt(i.POLYGON_OFFSET_FILL),(W!==$||J!==lt)&&(W=$,J=lt,o.getReversed()&&($=-$,lt=-lt),i.polygonOffset($,lt))):Ht(i.POLYGON_OFFSET_FILL)}function rn(R){R?mt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function on(R){R===void 0&&(R=i.TEXTURE0+et-1),rt!==R&&(i.activeTexture(R),rt=R)}function N(R,$,lt){lt===void 0&&(rt===null?lt=i.TEXTURE0+et-1:lt=rt);let dt=Et[lt];dt===void 0&&(dt={type:void 0,texture:void 0},Et[lt]=dt),(dt.type!==R||dt.texture!==$)&&(rt!==lt&&(i.activeTexture(lt),rt=lt),i.bindTexture(R,$||Ct[R]),dt.type=R,dt.texture=$)}function gn(){let R=Et[rt];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch(R){$t("WebGLState:",R)}}function Ae(){try{i.compressedTexImage3D(...arguments)}catch(R){$t("WebGLState:",R)}}function _t(){try{i.texSubImage2D(...arguments)}catch(R){$t("WebGLState:",R)}}function Ue(){try{i.texSubImage3D(...arguments)}catch(R){$t("WebGLState:",R)}}function Wt(){try{i.compressedTexSubImage2D(...arguments)}catch(R){$t("WebGLState:",R)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(R){$t("WebGLState:",R)}}function T(){try{i.texStorage2D(...arguments)}catch(R){$t("WebGLState:",R)}}function _(){try{i.texStorage3D(...arguments)}catch(R){$t("WebGLState:",R)}}function S(){try{i.texImage2D(...arguments)}catch(R){$t("WebGLState:",R)}}function ct(){try{i.texImage3D(...arguments)}catch(R){$t("WebGLState:",R)}}function tt(R){return m[R]!==void 0?m[R]:i.getParameter(R)}function gt(R,$){m[R]!==$&&(i.pixelStorei(R,$),m[R]=$)}function xt(R){L.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),L.copy(R))}function Q(R){ot.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),ot.copy(R))}function j(R,$){let lt=c.get($);lt===void 0&&(lt=new WeakMap,c.set($,lt));let dt=lt.get(R);dt===void 0&&(dt=i.getUniformBlockIndex($,R.name),i.uniformBlockBinding($,dt,dt),lt.set(R,dt))}function pt(R,$,lt){let Mt=c.get($).get(R);l[Mt]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,lt),l[Mt]=lt)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},rt=null,Et={},f={},l={},g=new WeakMap,x=[],M=null,p=!1,d=null,E=null,I=null,A=null,P=null,w=null,u=null,b=new ne(0,0,0),B=0,U=!1,z=null,Y=null,F=null,W=null,J=null,L.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Ht,bindFramebuffer:re,getBoundFramebuffer:Ot,drawBuffers:Kt,useProgram:ve,setBlending:we,setMaterial:Ee,setFlipSided:ce,setCullFace:Ke,setLineWidth:Le,setPolygonOffset:fn,setScissorTest:rn,activeTexture:on,bindTexture:N,unbindTexture:gn,compressedTexImage2D:me,compressedTexImage3D:Ae,texImage2D:S,texImage3D:ct,pixelStorei:gt,getParameter:tt,updateUBOMapping:j,uniformBlockBinding:pt,texStorage2D:T,texStorage3D:_,texSubImage2D:_t,texSubImage3D:Ue,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Qt,scissor:xt,viewport:Q,reset:Dt}}function Zm(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Zt,h=new WeakMap,m=new Set,f,g=new WeakMap,x=new Set,M=new FinalizationRegistry(T=>x.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(T,_){return p?new OffscreenCanvas(T,_):nr("canvas")}function E(T,_,S){let ct=1,tt=Qt(T);if((tt.width>S||tt.height>S)&&(ct=S/Math.max(tt.width,tt.height)),ct<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let gt=Math.floor(ct*tt.width),xt=Math.floor(ct*tt.height);f===void 0&&(f=d(gt,xt));let Q=_?d(gt,xt):f;return Q.width=gt,Q.height=xt,Q.getContext("2d").drawImage(T,0,0,gt,xt),jt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+gt+"x"+xt+")."),Q}else return"data"in T&&jt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),T;return T}function I(T){return T.type===Bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function A(T){i.generateMipmap(T)}function P(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,_,S,ct,tt,gt=!1){if(T!==null){if(i[T]!==void 0)return i[T];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let xt;ct&&(xt=t.get("EXT_texture_norm16"),xt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=_;if(_===i.RED&&(S===i.FLOAT&&(Q=i.R32F),S===i.HALF_FLOAT&&(Q=i.R16F),S===i.UNSIGNED_BYTE&&(Q=i.R8),S===i.UNSIGNED_SHORT&&xt&&(Q=xt.R16_EXT),S===i.SHORT&&xt&&(Q=xt.R16_SNORM_EXT)),_===i.RED_INTEGER&&(S===i.UNSIGNED_BYTE&&(Q=i.R8UI),S===i.UNSIGNED_SHORT&&(Q=i.R16UI),S===i.UNSIGNED_INT&&(Q=i.R32UI),S===i.BYTE&&(Q=i.R8I),S===i.SHORT&&(Q=i.R16I),S===i.INT&&(Q=i.R32I)),_===i.RG&&(S===i.FLOAT&&(Q=i.RG32F),S===i.HALF_FLOAT&&(Q=i.RG16F),S===i.UNSIGNED_BYTE&&(Q=i.RG8),S===i.UNSIGNED_SHORT&&xt&&(Q=xt.RG16_EXT),S===i.SHORT&&xt&&(Q=xt.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(S===i.UNSIGNED_BYTE&&(Q=i.RG8UI),S===i.UNSIGNED_SHORT&&(Q=i.RG16UI),S===i.UNSIGNED_INT&&(Q=i.RG32UI),S===i.BYTE&&(Q=i.RG8I),S===i.SHORT&&(Q=i.RG16I),S===i.INT&&(Q=i.RG32I)),_===i.RGB_INTEGER&&(S===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),S===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),S===i.UNSIGNED_INT&&(Q=i.RGB32UI),S===i.BYTE&&(Q=i.RGB8I),S===i.SHORT&&(Q=i.RGB16I),S===i.INT&&(Q=i.RGB32I)),_===i.RGBA_INTEGER&&(S===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),S===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),S===i.UNSIGNED_INT&&(Q=i.RGBA32UI),S===i.BYTE&&(Q=i.RGBA8I),S===i.SHORT&&(Q=i.RGBA16I),S===i.INT&&(Q=i.RGBA32I)),_===i.RGB&&(S===i.UNSIGNED_SHORT&&xt&&(Q=xt.RGB16_EXT),S===i.SHORT&&xt&&(Q=xt.RGB16_SNORM_EXT),S===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),S===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),_===i.RGBA){let j=gt?tr:fe.getTransfer(tt);S===i.FLOAT&&(Q=i.RGBA32F),S===i.HALF_FLOAT&&(Q=i.RGBA16F),S===i.UNSIGNED_BYTE&&(Q=j===Me?i.SRGB8_ALPHA8:i.RGBA8),S===i.UNSIGNED_SHORT&&xt&&(Q=xt.RGBA16_EXT),S===i.SHORT&&xt&&(Q=xt.RGBA16_SNORM_EXT),S===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),S===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function u(T,_){let S;return T?_===null||_===Yn||_===ns?S=i.DEPTH24_STENCIL8:_===Bn?S=i.DEPTH32F_STENCIL8:_===Fs&&(S=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Yn||_===ns?S=i.DEPTH_COMPONENT24:_===Bn?S=i.DEPTH_COMPONENT32F:_===Fs&&(S=i.DEPTH_COMPONENT16),S}function b(T,_){return I(T)===!0||T.isFramebufferTexture&&T.minFilter!==Fe&&T.minFilter!==tn?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function B(T){let _=new WeakRef(T);n.get(T).__ref=_,x.add(_),M.register(T,_,_)}function U(T){let _=n.get(T).__ref;_!==void 0&&(x.delete(_),M.unregister(_))}function z(T){F(T.target)}function Y(T){W(T.target)}function F(T){T.removeEventListener("dispose",z),U(T),et(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&m.delete(T)}function W(T){T.removeEventListener("dispose",Y),U(T),it(T)}function J(){for(let T of x){let _=T.deref();_!==void 0&&(_.isRenderTarget===!0?W(_):F(_))}x.clear(),m.clear()}function et(T){let _=n.get(T);if(_.__webglInit===void 0)return;let S=T.source,ct=g.get(S);if(ct){let tt=ct[_.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&X(T),Object.keys(ct).length===0&&g.delete(S)}n.remove(T)}function X(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let S=T.source,ct=g.get(S);delete ct[_.__cacheKey],o.memory.textures--}function it(T){let _=n.get(T);_.__depthDisposeCallback&&_.__depthDisposeCallback();let S=T.depthTexture;if(S&&S.renderTarget===T&&F(S),T.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(_.__webglFramebuffer[tt]))for(let gt=0;gt<_.__webglFramebuffer[tt].length;gt++)i.deleteFramebuffer(_.__webglFramebuffer[tt][gt]);else i.deleteFramebuffer(_.__webglFramebuffer[tt]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[tt])}else{if(Array.isArray(_.__webglFramebuffer))for(let tt=0;tt<_.__webglFramebuffer.length;tt++)i.deleteFramebuffer(_.__webglFramebuffer[tt]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let tt=0;tt<_.__webglColorRenderbuffer.length;tt++)_.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[tt]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ct=T.textures;for(let tt=0,gt=ct.length;tt<gt;tt++){let xt=n.get(ct[tt]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(ct[tt])}n.remove(T)}let K=0;function rt(){K=0}function Et(){return K}function bt(T){K=T}function ie(){let T=K;return T>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,T}function L(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.mipmapsAutoUpdate),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function ot(T,_){let S=n.get(T);if(T.isVideoTexture&&Ue(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&S.__version!==T.version){let ct=T.image;if(ct===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(S,T,_);return}}else T.isExternalTexture&&(S.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,S.__webglTexture,i.TEXTURE0+_)}function wt(T,_){let S=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&S.__version!==T.version){we(S,T,_);return}else T.isExternalTexture&&(S.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,S.__webglTexture,i.TEXTURE0+_)}function Ct(T,_){let S=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&S.__version!==T.version){we(S,T,_);return}e.bindTexture(i.TEXTURE_3D,S.__webglTexture,i.TEXTURE0+_)}function mt(T,_){let S=n.get(T);if(T.version>0&&S.__version!==T.version){Ee(S,T,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+_)}let Ht={[Ki]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[bo]:i.MIRRORED_REPEAT},re={[Fe]:i.NEAREST,[Wo]:i.NEAREST_MIPMAP_NEAREST,[Dl]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[vh]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},Ot={[Sh]:i.NEVER,[Xl]:i.ALWAYS,[wh]:i.LESS,[Vl]:i.LEQUAL,[Th]:i.EQUAL,[Wl]:i.GEQUAL,[Eh]:i.GREATER,[Ah]:i.NOTEQUAL};function Kt(T,_){let S=_.magFilter,ct=_.minFilter;if(_.type===Bn&&_.format!==si&&_.format!==ai&&t.has("OES_texture_float_linear")===!1&&((S!==Fe||ct!==Fe&&ct!==Wo)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),S=Fe,ct=ct!==Fe&&ct!==tn&&_.mipmaps.length>0?Wo:Fe),i.texParameteri(T,i.TEXTURE_WRAP_S,Ht[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Ht[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Ht[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,re[S]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,re[ct]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ot[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Fe||_.minFilter!==Dl&&_.minFilter!==Zn||_.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ve(T,_){let S=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",z),B(_));let ct=_.source,tt=g.get(ct);tt===void 0&&(tt={},g.set(ct,tt));let gt=L(_);if(gt!==T.__cacheKey){tt[gt]===void 0&&(tt[gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,S=!0),tt[gt].usedTimes++;let xt=tt[T.__cacheKey];xt!==void 0&&(tt[T.__cacheKey].usedTimes--,xt.usedTimes===0&&X(_)),T.__cacheKey=gt,T.__webglTexture=tt[gt].texture}return S}function se(T,_,S){return Math.floor(Math.floor(T/S)/_)}function Ie(T,_,S,ct){let gt=T.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,S,ct,_.data);else{gt.sort((Dt,R)=>Dt.start-R.start);let xt=0;for(let Dt=1;Dt<gt.length;Dt++){let R=gt[xt],$=gt[Dt],lt=R.start+R.count,dt=se($.start,_.width,4),Mt=se(R.start,_.width,4);$.start<=lt+1&&dt===Mt&&se($.start+$.count-1,_.width,4)===dt?R.count=Math.max(R.count,$.start+$.count-R.start):(++xt,gt[xt]=$)}gt.length=xt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Dt=0,R=gt.length;Dt<R;Dt++){let $=gt[Dt],lt=Math.floor($.start/4),dt=Math.ceil($.count/4),Mt=lt%_.width,St=Math.floor(lt/_.width),Nt=dt,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,Mt,St,Nt,at,S,ct,_.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function we(T,_,S){let ct=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ct=i.TEXTURE_3D);let tt=ve(T,_),gt=_.source;e.bindTexture(ct,T.__webglTexture,i.TEXTURE0+S);let xt=n.get(gt);if(gt.version!==xt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+S),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let at=fe.getPrimaries(fe.workingColorSpace),Vt=_.colorSpace===wi?null:fe.getPrimaries(_.colorSpace),Bt=_.colorSpace===wi||at===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let j=E(_.image,!1,s.maxTextureSize);j=Wt(_,j);let pt=r.convert(_.format,_.colorSpace),Dt=r.convert(_.type),R=w(_.internalFormat,pt,Dt,_.normalized,_.colorSpace,_.isVideoTexture);Kt(ct,_);let $,lt=_.mipmaps,dt=_.isVideoTexture!==!0,Mt=xt.__version===void 0||tt===!0,St=gt.dataReady,Nt=b(_,j);if(_.isDepthTexture)R=u(_.format===ai,_.type),Mt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,R,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,R,j.width,j.height,0,pt,Dt,null));else if(_.isDataTexture)if(lt.length>0){dt&&Mt&&e.texStorage2D(i.TEXTURE_2D,Nt,R,lt[0].width,lt[0].height);for(let at=0,Vt=lt.length;at<Vt;at++)$=lt[at],dt?St&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,$.width,$.height,pt,Dt,$.data):e.texImage2D(i.TEXTURE_2D,at,R,$.width,$.height,0,pt,Dt,$.data);_.generateMipmaps=!1}else dt?(Mt&&e.texStorage2D(i.TEXTURE_2D,Nt,R,j.width,j.height),St&&Ie(_,j,pt,Dt)):e.texImage2D(i.TEXTURE_2D,0,R,j.width,j.height,0,pt,Dt,j.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){dt&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,R,lt[0].width,lt[0].height,j.depth);for(let at=0,Vt=lt.length;at<Vt;at++)if($=lt[at],_.format!==Jn)if(pt!==null)if(dt){if(St)if(_.layerUpdates.size>0){let Bt=Ql($.width,$.height,_.format,_.type);for(let Tt of _.layerUpdates){let ee=$.data.subarray(Tt*Bt/$.data.BYTES_PER_ELEMENT,(Tt+1)*Bt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Tt,$.width,$.height,1,pt,ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,j.depth,pt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,R,$.width,$.height,j.depth,0,$.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,j.depth,pt,Dt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,R,$.width,$.height,j.depth,0,pt,Dt,$.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{dt&&Mt&&e.texStorage2D(i.TEXTURE_2D,Nt,R,lt[0].width,lt[0].height);for(let at=0,Vt=lt.length;at<Vt;at++)$=lt[at],_.format!==Jn?pt!==null?dt?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,$.width,$.height,pt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,at,R,$.width,$.height,0,$.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?St&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,$.width,$.height,pt,Dt,$.data):e.texImage2D(i.TEXTURE_2D,at,R,$.width,$.height,0,pt,Dt,$.data)}else if(_.isDataArrayTexture)if(dt){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,R,j.width,j.height,j.depth),St)if(_.layerUpdates.size>0){let at=Ql(j.width,j.height,_.format,_.type);for(let Vt of _.layerUpdates){let Bt=j.data.subarray(Vt*at/j.data.BYTES_PER_ELEMENT,(Vt+1)*at/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,j.width,j.height,1,pt,Dt,Bt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,pt,Dt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,R,j.width,j.height,j.depth,0,pt,Dt,j.data);else if(_.isData3DTexture)dt?(Mt&&e.texStorage3D(i.TEXTURE_3D,Nt,R,j.width,j.height,j.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,pt,Dt,j.data)):e.texImage3D(i.TEXTURE_3D,0,R,j.width,j.height,j.depth,0,pt,Dt,j.data);else if(_.isFramebufferTexture){if(Mt)if(dt)e.texStorage2D(i.TEXTURE_2D,Nt,R,j.width,j.height);else{let at=j.width,Vt=j.height;for(let Bt=0;Bt<Nt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,R,at,Vt,0,pt,Dt,null),at>>=1,Vt>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==at){at.appendChild(j),m.add(_),at.onpaint=ee=>{let De=ee.changedElements;for(let xn of m)De.includes(xn.image)&&(xn.needsUpdate=!0)},at.requestPaint();return}let Vt;try{Vt=at.getElementImageDefaultSize(j)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;at.requestPaint();return}let Bt=Math.ceil(Vt.width),Tt=Math.ceil(Vt.height);if(Bt===0||Tt===0)return;(Mt||T.__width!==Bt||T.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Bt,T.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Bt,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(dt&&Mt){let at=Qt(lt[0]);e.texStorage2D(i.TEXTURE_2D,Nt,R,at.width,at.height)}for(let at=0,Vt=lt.length;at<Vt;at++)$=lt[at],dt?St&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,pt,Dt,$):e.texImage2D(i.TEXTURE_2D,at,R,pt,Dt,$);_.generateMipmaps=!1}else if(dt){if(Mt){let at=Qt(j);e.texStorage2D(i.TEXTURE_2D,Nt,R,at.width,at.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Dt,j)}else e.texImage2D(i.TEXTURE_2D,0,R,pt,Dt,j);I(_)&&_.mipmapsAutoUpdate===!0&&A(ct),xt.__version=gt.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Ee(T,_,S){if(_.image.length!==6)return;let ct=ve(T,_),tt=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+S);let gt=n.get(tt);if(tt.version!==gt.__version||ct===!0){e.activeTexture(i.TEXTURE0+S);let xt=fe.getPrimaries(fe.workingColorSpace),Q=_.colorSpace===wi?null:fe.getPrimaries(_.colorSpace),j=_.colorSpace===wi||xt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let pt=_.isCompressedTexture||_.image[0].isCompressedTexture,Dt=_.image[0]&&_.image[0].isDataTexture,R=[];for(let Tt=0;Tt<6;Tt++)!pt&&!Dt?R[Tt]=E(_.image[Tt],!0,s.maxCubemapSize):R[Tt]=Dt?_.image[Tt].image:_.image[Tt],R[Tt]=Wt(_,R[Tt]);let $=R[0],lt=r.convert(_.format,_.colorSpace),dt=r.convert(_.type),Mt=w(_.internalFormat,lt,dt,_.normalized,_.colorSpace),St=_.isVideoTexture!==!0,Nt=gt.__version===void 0||ct===!0,at=tt.dataReady,Vt=b(_,$);Kt(i.TEXTURE_CUBE_MAP,_);let Bt;if(_.isDepthTexture){if(Mt=u(_.format===ai,_.type),Nt)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,$.width,$.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,$.width,$.height,0,lt,dt,null)}else if(pt){St&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,Mt,$.width,$.height);for(let Tt=0;Tt<6;Tt++){Bt=R[Tt].mipmaps;for(let ee=0;ee<Bt.length;ee++){let De=Bt[ee];_.format!==Jn?lt!==null?St?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ee,0,0,De.width,De.height,lt,De.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ee,Mt,De.width,De.height,0,De.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ee,0,0,De.width,De.height,lt,dt,De.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ee,Mt,De.width,De.height,0,lt,dt,De.data)}}}else{if(Bt=_.mipmaps,St&&Nt){Bt.length>0&&Vt++;let Tt=Qt(R[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,Mt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Dt){St?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,R[Tt].width,R[Tt].height,lt,dt,R[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,R[Tt].width,R[Tt].height,0,lt,dt,R[Tt].data);for(let ee=0;ee<Bt.length;ee++){let xn=Bt[ee].image[Tt].image;St?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ee+1,0,0,xn.width,xn.height,lt,dt,xn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ee+1,Mt,xn.width,xn.height,0,lt,dt,xn.data)}}else{St?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,lt,dt,R[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,lt,dt,R[Tt]);for(let ee=0;ee<Bt.length;ee++){let De=Bt[ee];St?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ee+1,0,0,lt,dt,De.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ee+1,Mt,lt,dt,De.image[Tt])}}}I(_)&&_.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),gt.__version=tt.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function ce(T,_,S,ct,tt,gt){let xt=r.convert(S.format,S.colorSpace),Q=r.convert(S.type),j=w(S.internalFormat,xt,Q,S.normalized,S.colorSpace),pt=n.get(_),Dt=n.get(S);if(Dt.__renderTarget=_,!pt.__hasExternalTextures){let R=Math.max(1,_.width>>gt),$=Math.max(1,_.height>>gt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,gt,j,R,$,_.depth,0,xt,Q,null):e.texImage2D(tt,gt,j,R,$,0,xt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),_t(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,tt,Dt.__webglTexture,0,Ae(_)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,tt,Dt.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(T,_,S){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){let ct=_.depthTexture,tt=ct&&ct.isDepthTexture?ct.type:null,gt=u(_.stencilBuffer,tt),xt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(_),gt,_.width,_.height):S?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(_),gt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,gt,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,T)}else{let ct=_.textures;for(let tt=0;tt<ct.length;tt++){let gt=ct[tt],xt=r.convert(gt.format,gt.colorSpace),Q=r.convert(gt.type),j=w(gt.internalFormat,xt,Q,gt.normalized,gt.colorSpace);_t(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(_),j,_.width,_.height):S?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(_),j,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,j,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(T,_,S){let ct=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(_.depthTexture);tt.__renderTarget=_;let gt=ct?_.depthTexture.image[0]:_.depthTexture.image;(!tt.__webglTexture||gt.width!==_.width||gt.height!==_.height)&&(gt.width=_.width,gt.height=_.height,_.depthTexture.needsUpdate=!0),ct?mt(_.depthTexture,0):ot(_.depthTexture,0);let xt=tt.__webglTexture,Q=Ae(_),j=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+S:i.TEXTURE_2D,pt=_.depthTexture.format===ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===si)_t(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,j,xt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,pt,j,xt,0);else if(_.depthTexture.format===ai)_t(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,j,xt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,pt,j,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fn(T){let _=n.get(T),S=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let ct=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ct){let tt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ct.removeEventListener("dispose",tt)};ct.addEventListener("dispose",tt),_.__depthDisposeCallback=tt}_.__boundDepthTexture=ct}if(T.depthTexture&&!_.__autoAllocateDepthBuffer)if(S)for(let ct=0;ct<6;ct++)Le(_.__webglFramebuffer[ct],T,ct);else T.texture.mipmaps.length>0?Le(_.__webglFramebuffer[0],T,0):Le(_.__webglFramebuffer,T,0);else if(S){_.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ct]),_.__webglDepthbuffer[ct]===void 0)_.__webglDepthbuffer[ct]=i.createRenderbuffer(),Ke(_.__webglDepthbuffer[ct],T,!1);else{let tt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=_.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,gt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ke(_.__webglDepthbuffer,T,!1);else{let tt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(T,_,S){let ct=n.get(T);_!==void 0&&ce(ct.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),S!==void 0&&fn(T)}function on(T){let _=T.texture,S=n.get(T),ct=n.get(_);T.addEventListener("dispose",Y),B(T);let tt=T.textures,gt=T.isWebGLCubeRenderTarget===!0,xt=tt.length>1;if(xt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=_.version,o.memory.textures++),gt){S.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(_.mipmaps.length>0){S.__webglFramebuffer[Q]=[];for(let j=0;j<_.mipmaps.length;j++)S.__webglFramebuffer[Q][j]=i.createFramebuffer()}else S.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(_.mipmaps.length>0){S.__webglFramebuffer=[];for(let Q=0;Q<_.mipmaps.length;Q++)S.__webglFramebuffer[Q]=i.createFramebuffer()}else S.__webglFramebuffer=i.createFramebuffer();if(xt)for(let Q=0,j=tt.length;Q<j;Q++){let pt=n.get(tt[Q]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&_t(T)===!1){S.__webglMultisampledFramebuffer=i.createFramebuffer(),S.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,S.__webglMultisampledFramebuffer);for(let Q=0;Q<tt.length;Q++){let j=tt[Q];S.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,S.__webglColorRenderbuffer[Q]);let pt=r.convert(j.format,j.colorSpace),Dt=r.convert(j.type),R=w(j.internalFormat,pt,Dt,j.normalized,j.colorSpace,T.isXRRenderTarget===!0),$=Ae(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,R,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,S.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(S.__webglDepthRenderbuffer=i.createRenderbuffer(),Ke(S.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,_);for(let Q=0;Q<6;Q++)if(_.mipmaps.length>0)for(let j=0;j<_.mipmaps.length;j++)ce(S.__webglFramebuffer[Q][j],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else ce(S.__webglFramebuffer[Q],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);I(_)?A(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let Q=0,j=tt.length;Q<j;Q++){let pt=tt[Q],Dt=n.get(pt),R=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(R=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(R,Dt.__webglTexture),Kt(R,pt),ce(S.__webglFramebuffer,T,pt,i.COLOR_ATTACHMENT0+Q,R,0),I(pt)&&A(R)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Q=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,ct.__webglTexture),Kt(Q,_),_.mipmaps.length>0)for(let j=0;j<_.mipmaps.length;j++)ce(S.__webglFramebuffer[j],T,_,i.COLOR_ATTACHMENT0,Q,j);else ce(S.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,Q,0);I(_)?A(Q):_.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&fn(T)}function N(T){let _=T.textures;for(let S=0,ct=_.length;S<ct;S++){let tt=_[S];if(I(tt)&&tt.mipmapsAutoUpdate===!0){let gt=P(T),xt=n.get(tt).__webglTexture;e.bindTexture(gt,xt),A(gt),e.unbindTexture()}}}let gn=[];function me(T){if(T.samples>0){if(_t(T)===!1){let _=T.textures,S=T.width,ct=T.height,tt=i.COLOR_BUFFER_BIT,gt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(T),Q=_.length>1;if(Q)for(let pt=0;pt<_.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let pt=0;pt<_.length;pt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);let Dt=n.get(_[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,S,ct,0,0,S,ct,tt,i.NEAREST),l===!0&&(gn.length=0,gn.push(i.COLOR_ATTACHMENT0+pt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&gn.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let pt=0;pt<_.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);let Dt=n.get(_[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Ae(T){return Math.min(s.maxSamples,T.samples)}function _t(T){let _=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ue(T){let _=o.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function Wt(T,_){let S=T.colorSpace,ct=T.format,tt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||S!==Qi&&S!==wi&&(fe.getTransfer(S)===Me?(ct!==Jn||tt!==Rn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",S)),_}function Qt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=ie,this.resetTextureUnits=rt,this.getTextureUnits=Et,this.setTextureUnits=bt,this.setTexture2D=ot,this.setTexture2DArray=wt,this.setTexture3D=Ct,this.setTextureCube=mt,this.rebindTextures=rn,this.setupRenderTarget=on,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=fn,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=_t,this.dispose=J}function Ym(i,t){function e(n,s=wi){let r,o=fe.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ol)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nl)return i.BYTE;if(n===Fl)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===Xo)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===We)return i.HALF_FLOAT;if(n===kl)return i.ALPHA;if(n===zl)return i.RGB;if(n===Jn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===ai)return i.DEPTH_STENCIL;if(n===Gl)return i.RED;if(n===Yo)return i.RED_INTEGER;if(n===Gi)return i.RG;if(n===Jo)return i.RG_INTEGER;if(n===$o)return i.RGBA_INTEGER;if(n===br||n===Sr||n===wr||n===Tr)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ko||n===Qo||n===jo||n===ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ea||n===na||n===ia||n===sa||n===ra||n===Er||n===oa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ea||n===na)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ia)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sa)return r.COMPRESSED_R11_EAC;if(n===ra)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Er)return r.COMPRESSED_RG11_EAC;if(n===oa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Os||n===aa||n===la||n===ca||n===ha||n===ua||n===fa||n===da||n===pa||n===ma||n===ga||n===xa||n===_a||n===va)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Os)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===aa)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===la)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ca)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ha)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ua)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fa)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===da)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pa)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ma)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ga)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xa)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_a)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===va)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ya||n===Ma||n===ba)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ya)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ma)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ba)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sa||n===wa||n===Ar||n===Ta)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ar)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ta)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Jm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$m=`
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

}`,lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Oe({vertexShader:Jm,fragmentShader:$m,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new sn(new dr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cc=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,m=null,f=null,g=null,x=null,M=typeof XRWebGLBinding<"u",p=new lc,d={},E=e.getContextAttributes(),I=null,A=null,P=[],w=[],u=new Zt,b=null,B=null,U=new hn;U.viewport=new Pe;let z=new hn;z.viewport=new Pe;let Y=[U,z],F=new Vo,W=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let ot=P[L];return ot===void 0&&(ot=new Cs,P[L]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(L){let ot=P[L];return ot===void 0&&(ot=new Cs,P[L]=ot),ot.getGripSpace()},this.getHand=function(L){let ot=P[L];return ot===void 0&&(ot=new Cs,P[L]=ot),ot.getHandSpace()};function et(L){let ot=w.indexOf(L.inputSource);if(ot===-1)return;let wt=P[ot];wt!==void 0&&(wt.update(L.inputSource,L.frame,c||o),wt.dispatchEvent({type:L.type,data:L.inputSource}))}function X(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",it);for(let L=0;L<P.length;L++){let ot=w[L];ot!==null&&(w[L]=null,P[L].disconnect(ot))}W=null,J=null,p.reset();for(let L in d)delete d[L];if(t.setRenderTarget(I),g=null,f=null,m=null,s=null,A=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(u.width,u.height,!1),B!==null){let L=B.camera;L.fov=B.fov,L.zoom=B.zoom,L.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",X),s.addEventListener("inputsourceschange",it),E.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(u),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Ct=null,mt=null;E.depth&&(mt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=E.stencil?ai:si,Ct=E.stencil?ns:Yn);let Ht={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(Ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new Ge(f.textureWidth,f.textureHeight,{format:Jn,type:Rn,depthTexture:new Mi(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),A=new Ge(g.framebufferWidth,g.framebufferHeight,{format:Jn,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function it(L){for(let ot=0;ot<L.removed.length;ot++){let wt=L.removed[ot],Ct=w.indexOf(wt);Ct>=0&&(w[Ct]=null,P[Ct].disconnect(wt))}for(let ot=0;ot<L.added.length;ot++){let wt=L.added[ot],Ct=w.indexOf(wt);if(Ct===-1){for(let Ht=0;Ht<P.length;Ht++)if(Ht>=w.length){w.push(wt),Ct=Ht;break}else if(w[Ht]===null){w[Ht]=wt,Ct=Ht;break}if(Ct===-1)break}let mt=P[Ct];mt&&mt.connect(wt)}}function K(L,ot){ot===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(ot.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let ot=L.near,wt=L.far;p.texture!==null&&(p.depthNear>0&&(ot=p.depthNear),p.depthFar>0&&(wt=p.depthFar)),F.near=z.near=U.near=ot,F.far=z.far=U.far=wt,(W!==F.near||J!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),W=F.near,J=F.far),F.layers.mask=L.layers.mask|6,U.layers.mask=F.layers.mask&-5,z.layers.mask=F.layers.mask&-3;let Ct=L.parent,mt=F.cameras;K(F,Ct);for(let Ht=0;Ht<mt.length;Ht++)K(mt[Ht],Ct);F.projectionMatrix.copy(U.projectionMatrix),F.projectionMatrixInverse.copy(U.projectionMatrixInverse),B===null&&L.isPerspectiveCamera&&(B={camera:L,fov:L.fov,zoom:L.zoom}),rt(L,F,Ct)};function rt(L,ot,wt){wt===null?L.matrix.copy(ot.matrixWorld):(L.matrix.copy(wt.matrixWorld),L.matrix.invert(),L.matrix.multiply(ot.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(ot.projectionMatrix),L.projectionMatrixInverse.copy(ot.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=wo*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(L){l=L,f!==null&&(f.fixedFoveation=L),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=L)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(L){return d[L]};let Et=null;function bt(L,ot){if(h=ot.getViewerPose(c||o),x=ot,h!==null){let wt=h.views;g!==null&&(t.setRenderTargetFramebuffer(A,g.framebuffer),t.setRenderTarget(A));let Ct=!1;wt.length!==F.cameras.length&&(F.cameras.length=0,Ct=!0);for(let Ot=0;Ot<wt.length;Ot++){let Kt=wt[Ot],ve=null;if(g!==null)ve=g.getViewport(Kt);else{let Ie=m.getViewSubImage(f,Kt);ve=Ie.viewport,Ot===0&&(t.setRenderTargetTextures(A,Ie.colorTexture,Ie.depthStencilTexture),t.setRenderTarget(A))}let se=Y[Ot];se===void 0&&(se=new hn,se.layers.enable(Ot),se.viewport=new Pe,Y[Ot]=se),se.matrix.fromArray(Kt.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Kt.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(ve.x,ve.y,ve.width,ve.height),Ot===0&&(F.matrix.copy(se.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ct===!0&&F.cameras.push(se)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){m=n.getBinding();let Ot=m.getDepthInformation(wt[0]);Ot&&Ot.isValid&&Ot.texture&&p.init(Ot,s.renderState)}if(mt&&mt.includes("camera-access")&&M){t.state.unbindTexture(),m=n.getBinding();for(let Ot=0;Ot<wt.length;Ot++){let Kt=wt[Ot].camera;if(Kt){let ve=d[Kt];ve||(ve=new fr,d[Kt]=ve);let se=m.getCameraImage(Kt);ve.sourceTexture=se}}}}for(let wt=0;wt<P.length;wt++){let Ct=w[wt],mt=P[wt];Ct!==null&&mt!==void 0&&mt.update(Ct,ot,c||o)}Et&&Et(L,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),x=null}let ie=new iu;ie.setAnimationLoop(bt),this.setAnimationLoop=function(L){Et=L},this.dispose=function(){}}},Km=new Re,du=new te;du.set(-1,0,0,0,1,0,0,0,1);function Qm(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Jl(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,E,I,A){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),m(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&g(p,d,A)):d.isMeshMatcapMaterial?(r(p,d),x(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),M(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,E,I):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===mn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===mn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let E=t.get(d),I=E.envMap,A=E.envMapRotation;I&&(p.envMap.value=I,p.envMapRotation.value.setFromMatrix4(Km.makeRotationFromEuler(A)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(du),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,E,I){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*E,p.scale.value=I*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function m(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function g(p,d,E){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===mn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,d){d.matcap&&(p.matcap.value=d.matcap)}function M(p,d){let E=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jm(i,t,e,n){let s={},r={};function o(E,I){let A=I.program;n.uniformBlockBinding(E,A,s[E.id])}function a(E,I){let A=s[E.id];A===void 0&&(x(E),A=l(E),s[E.id]=A,E.addEventListener("dispose",p));let P=I.program;n.updateUBOMapping(E,P);let w=t.render.frame;r[E.id]!==w&&(c(E),r[E.id]=w)}function l(E){let I=i.createBuffer(),A=E.__size,P=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,A,P),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(E){let I=s[E.id],A=E.uniforms,P=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let w=0,u=A.length;w<u;w++){let b=A[w];if(Array.isArray(b))for(let B=0,U=b.length;B<U;B++)h(b[B],w,B,P);else h(b,w,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,I,A,P){if(f(E,I,A,P)===!0){let w=E.__offset,u=E.value;if(Array.isArray(u)){let b=0;for(let B=0;B<u.length;B++){let U=u[B],z=M(U,!0);m(U,E.__data,b),b+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else m(u,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,E.__data)}}function m(E,I,A){typeof E=="number"||typeof E=="boolean"?I[A]=E:E.isMatrix3?(I[A]=E.elements[0],I[A+1]=E.elements[1],I[A+2]=E.elements[2],I[A+3]=0,I[A+4]=E.elements[3],I[A+5]=E.elements[4],I[A+6]=E.elements[5],I[A+7]=0,I[A+8]=E.elements[6],I[A+9]=E.elements[7],I[A+10]=E.elements[8],I[A+11]=0):ArrayBuffer.isView(E)?I.set(E.subarray(0,I.length-A),A):E.toArray(I,A)}function f(E,I,A,P){let w=E.value,u=I+"_"+A;if(Array.isArray(w)){P[u]===void 0&&(P[u]=[]);let b=P[u],B=!1;for(let U=0;U<w.length;U++)g(w[U],b,U)===!0&&(B=!0);return B}return g(w,P,u)}function g(E,I,A){if(I[A]===void 0)return typeof E=="number"||typeof E=="boolean"?I[A]=E:ArrayBuffer.isView(E)?I[A]=E.slice():I[A]=E.clone(),!0;{let P=I[A];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return I[A]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(P.equals(E)===!1)return P.copy(E),!0}}return!1}function x(E){let I=E.uniforms,A=0,P=16;for(let u=0,b=I.length;u<b;u++){let B=Array.isArray(I[u])?I[u]:[I[u]];for(let U=0,z=B.length;U<z;U++){let Y=B[U],F=Array.isArray(Y.value)?Y.value:[Y.value],W=Array.isArray(I[u])||Array.isArray(Y.value),J=A;for(let X=0,it=F.length;X<it;X++){let K=F[X],rt=M(K,W),Et=A%P,bt=Et%rt.boundary,ie=Et+bt;A+=bt,ie!==0&&P-ie<rt.storage&&(A+=P-ie),X===0&&(J=A),A+=rt.storage}let et=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new et((A-J)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=J}}let w=A%P;return w>0&&(A+=P-w),E.__size=A,E.__cache={},this}function M(E,I){let A={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(A.boundary=4,A.storage=4):E.isVector2?(A.boundary=8,A.storage=8):E.isVector3||E.isColor?(A.boundary=16,A.storage=12):E.isVector4?(A.boundary=16,A.storage=16):E.isMatrix3?(A.boundary=16,A.storage=48):E.isMatrix4?(A.boundary=16,A.storage=64):E.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(A.boundary=16,A.storage=E.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",E),I===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function p(E){let I=E.target;I.removeEventListener("dispose",p),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function d(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:o,update:a,dispose:d}}var t1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function e1(){return li===null&&(li=new Ui(t1,16,16,Gi,We),li.name="DFG_LUT",li.minFilter=tn,li.magFilter=tn,li.wrapS=ni,li.wrapT=ni,li.generateMipmaps=!1,li.needsUpdate=!0),li}var La=class{constructor(t={}){let{canvas:e=Ch(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:g=Rn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let M=g,p=new Set([$o,Jo,Yo]),d=new Set([Rn,Yn,Fs,ns,qo,Zo]),E=new Uint32Array(4),I=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,w=null,u=[],b=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,z=!1,Y=null,F=null,W=null,J=null;this._outputColorSpace=cn;let et=0,X=0,it=null,K=-1,rt=null,Et=new Pe,bt=new Pe,ie=null,L=new ne(0),ot=0,wt=e.width,Ct=e.height,mt=1,Ht=null,re=null,Ot=new Pe(0,0,wt,Ct),Kt=new Pe(0,0,wt,Ct),ve=!1,se=new ts,Ie=new Ro,we=!1,Ee=!1,ce=new Re,Ke=new V,Le=new Pe,fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function on(){return it===null?mt:1}let N=n;function gn(y,D){return e.getContext(y,D)}let me,Ae,_t,Ue,Wt,Qt,T,_,S,ct,tt,gt,xt,Q,j,pt,Dt,R,$,lt,dt,Mt,St;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),N===null){let D="webgl2";if(N=gn(D,y),N===null)throw gn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(y){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),$t("WebGLRenderer: "+y.message),y}function Nt(){me=new f0(N),me.init(),dt=new Ym(N,me),Ae=new e0(N,me,t,dt),_t=new qm(N,me),Ae.reversedDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),F=N.createFramebuffer(),W=N.createFramebuffer(),J=N.createFramebuffer(),Ue=new m0(N),Wt=new Lm,Qt=new Zm(N,me,_t,Wt,Ae,dt,Ue),T=new u0(U),_=new pf(N),Mt=new jp(N,_),S=new d0(N,_,Ue,Mt),ct=new x0(N,S,_,Mt,Ue),R=new g0(N,Ae,Qt),j=new n0(Wt),tt=new Im(U,T,me,Ae,Mt,j),gt=new Qm(U,Wt),xt=new Dm,Q=new zm(me),Dt=new Qp(U,T,_t,ct,x,l),pt=new Xm(U,ct,Ae),St=new jm(N,Ue,Ae,_t),$=new t0(N,me,Ue),lt=new p0(N,me,Ue),Ue.programs=tt.programs,U.capabilities=Ae,U.extensions=me,U.properties=Wt,U.renderLists=xt,U.shadowMap=pt,U.state=_t,U.info=Ue}M!==Rn&&(B=new v0(M,e.width,e.height,a,s,r));let at=new cc(U,N);this.xr=at,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=me.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=me.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(y){y===void 0||y===mt||(mt=y,this.setSize(wt,Ct,!1))},this.getSize=function(y){return y.set(wt,Ct)},this.setSize=function(y,D,q=!0){if(at.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=y,Ct=D,e.width=Math.floor(y*mt),e.height=Math.floor(D*mt),q===!0&&(e.style.width=y+"px",e.style.height=D+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(wt*mt,Ct*mt).floor()},this.setDrawingBufferSize=function(y,D,q){wt=y,Ct=D,mt=q,e.width=Math.floor(y*q),e.height=Math.floor(D*q),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(M===Rn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(Et)},this.getViewport=function(y){return y.copy(Ot)},this.setViewport=function(y,D,q,G){y.isVector4?Ot.set(y.x,y.y,y.z,y.w):Ot.set(y,D,q,G),_t.viewport(Et.copy(Ot).multiplyScalar(on()).round())},this.getScissor=function(y){return y.copy(Kt)},this.setScissor=function(y,D,q,G){y.isVector4?Kt.set(y.x,y.y,y.z,y.w):Kt.set(y,D,q,G),_t.scissor(bt.copy(Kt).multiplyScalar(on()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(y){_t.setScissorTest(ve=y)},this.setOpaqueSort=function(y){Ht=y},this.setTransparentSort=function(y){re=y},this.getClearColor=function(y){return y.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,q=!0){let G=0;if(y){let H=!1;if(it!==null){let vt=it.texture.format;H=p.has(vt)}if(H){let vt=it.texture.type,Ut=d.has(vt),yt=Dt.getClearColor(),Rt=Dt.getClearAlpha(),zt=yt.r,qt=yt.g,ae=yt.b;Ut?(E[0]=zt,E[1]=qt,E[2]=ae,E[3]=Rt,N.clearBufferuiv(N.COLOR,0,E)):(I[0]=zt,I[1]=qt,I[2]=ae,I[3]=Rt,N.clearBufferiv(N.COLOR,0,I))}else G|=N.COLOR_BUFFER_BIT}D&&(G|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&N.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),Y=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),B!==null&&B.dispose(),Dt.dispose(),xt.dispose(),Q.dispose(),Qt.dispose(),Wt.dispose(),T.dispose(),ct.dispose(),S.dispose(),Mt.dispose(),St.dispose(),tt.dispose(),at.dispose(),at.removeEventListener("sessionstart",Xs),at.removeEventListener("sessionend",Sn),Qe.stop()};function Vt(y){y.preventDefault(),Zl("WebGLRenderer: Context Lost."),z=!0}function Bt(){Zl("WebGLRenderer: Context Restored."),z=!1;let y=Ue.autoReset,D=pt.enabled,q=pt.autoUpdate,G=pt.needsUpdate,H=pt.type;Nt(),Ue.autoReset=y,pt.enabled=D,pt.autoUpdate=q,pt.needsUpdate=G,pt.type=H}function Tt(y){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ee(y){let D=y.target;D.removeEventListener("dispose",ee),De(D)}function De(y){xn(y),Wt.remove(y)}function xn(y){let D=Wt.get(y).programs;D!==void 0&&(D.forEach(function(q){tt.releaseProgram(q)}),(y.isShaderMaterial||y.isNodeMaterial)&&tt.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,q,G,H,vt){D===null&&(D=fn);let Ut=H.isMesh&&H.matrixWorld.determinantAffine()<0,yt=_n(y,D,q,G,H);_t.setMaterial(G,Ut);let Rt=q.index,zt=1;if(G.wireframe===!0){if(Rt=S.getWireframeAttribute(q),Rt===void 0)return;zt=2}let qt=q.drawRange,ae=q.attributes.position,kt=qt.start*zt,It=(qt.start+qt.count)*zt;vt!==null&&(kt=Math.max(kt,vt.start*zt),It=Math.min(It,(vt.start+vt.count)*zt)),Rt!==null?(kt=Math.max(kt,0),It=Math.min(It,Rt.count)):ae!=null&&(kt=Math.max(kt,0),It=Math.min(It,ae.count));let ye=It-kt;if(ye<0||ye===1/0)return;Mt.setup(H,G,yt,q,Rt);let ge,pe=$;if(Rt!==null&&(ge=_.get(Rt),pe=lt,pe.setIndex(ge)),H.isMesh)G.wireframe===!0?(_t.setLineWidth(G.wireframeLinewidth*on()),pe.setMode(N.LINES)):pe.setMode(N.TRIANGLES);else if(H.isLine){let Xe=G.linewidth;Xe===void 0&&(Xe=1),_t.setLineWidth(Xe*on()),H.isLineSegments?pe.setMode(N.LINES):H.isLineLoop?pe.setMode(N.LINE_LOOP):pe.setMode(N.LINE_STRIP)}else H.isPoints?pe.setMode(N.POINTS):H.isSprite&&pe.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(me.get("WEBGL_multi_draw"))pe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Xe=H._multiDrawStarts,Ft=H._multiDrawCounts,je=H._multiDrawCount,he=Rt?_.get(Rt).bytesPerElement:1,di=Wt.get(G).currentProgram.getUniforms();for(let Ne=0;Ne<je;Ne++)di.setValue(N,"_gl_DrawID",Ne),pe.render(Xe[Ne]/he,Ft[Ne])}else if(H.isInstancedMesh)pe.renderInstances(kt,ye,H.count);else if(q.isInstancedBufferGeometry){let Xe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ft=Math.min(q.instanceCount,Xe);pe.renderInstances(kt,ye,Ft)}else pe.render(kt,ye)};function bn(y,D,q,G){Y!==null&&y.isNodeMaterial&&Y.setObject(G,y),we===!0&&j.setState(y,q,!1),y.transparent===!0&&y.side===Fn&&y.forceSinglePass===!1?(y.side=mn,y.needsUpdate=!0,In(y,D,G),y.side=Bi,y.needsUpdate=!0,In(y,D,G),y.side=Fn):In(y,D,G)}this.compile=function(y,D,q=null){q===null&&(q=y),Y!==null&&Y.renderStart(y,D,q),w=Q.get(q),w.init(D),b.push(w),q.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),y!==q&&y.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),Y!==null&&Y.updateLights(w.state.lightsArray),Ee=this.localClippingEnabled,we=j.init(this.clippingPlanes,Ee),we===!0&&j.setGlobalState(this.clippingPlanes,D),Y!==null&&pt.render(w.state.shadowsArray,q,D);let G=new Set;return y.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let vt=H.material;if(vt)if(Array.isArray(vt))for(let Ut=0;Ut<vt.length;Ut++){let yt=vt[Ut];bn(yt,q,D,H),G.add(yt)}else bn(vt,q,D,H),G.add(vt)}),w=b.pop(),Y!==null&&Y.renderEnd(),G},this.compileAsync=function(y,D,q=null){let G=this.compile(y,D,q);return new Promise(H=>{function vt(){if(G.forEach(function(Ut){let Rt=Wt.get(Ut).currentProgram;(Rt===void 0||Rt.isReady())&&G.delete(Ut)}),G.size===0){H(y);return}setTimeout(vt,10)}me.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let os=null;function Pn(y){os&&os(y)}function Xs(){Qe.stop()}function Sn(){Qe.start()}let Qe=new iu;Qe.setAnimationLoop(Pn),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(y){os=y,at.setAnimationLoop(y),y===null?Qe.stop():Qe.start()},at.addEventListener("sessionstart",Xs),at.addEventListener("sessionend",Sn),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;Y!==null&&Y.renderStart(y,D);let q=at.enabled===!0&&at.isPresenting===!0,G=B!==null&&(it===null||q)&&B.begin(U,it);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(D),D=at.getCamera()),y.isScene===!0&&y.onBeforeRender(U,y,D,it),w=Q.get(y,b.length),w.init(D),w.state.textureUnits=Qt.getTextureUnits(),b.push(w),ce.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ie.setFromArrayCamera(D):se.setFromProjectionMatrix(ce,Nn,D.reversedDepth),Ee=this.localClippingEnabled,we=j.init(this.clippingPlanes,Ee),P=xt.get(y,u.length),P.init(),u.push(P),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Ut=U.xr.getDepthSensingMesh();Ut!==null&&qs(Ut,D,-1/0,U.sortObjects)}qs(y,D,0,U.sortObjects),P.finish(),Y!==null&&Y.updateLights(w.state.lightsArray),U.sortObjects===!0&&P.sort(Ht,re),rn=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,rn&&Dt.addToRenderList(P,y),this.info.autoReset===!0&&this.info.reset(),we===!0&&j.beginShadows();let H=w.state.shadowsArray;if(pt.render(H,y,D),we===!0&&j.endShadows(),(G&&B.hasRenderPass())===!1){let Ut=P.opaque,yt=P.transmissive;if(w.setupLights(),D.isArrayCamera){let Rt=D.cameras;if(yt.length>0)for(let zt=0,qt=Rt.length;zt<qt;zt++){let ae=Rt[zt];ui(Ut,yt,y,ae)}rn&&Dt.render(y);for(let zt=0,qt=Rt.length;zt<qt;zt++){let ae=Rt[zt];as(P,y,ae,ae.viewport)}}else yt.length>0&&ui(Ut,yt,y,D),rn&&Dt.render(y),as(P,y,D)}it!==null&&X===0&&(Qt.updateMultisampleRenderTarget(it),Qt.updateRenderTargetMipmap(it)),G&&B.end(U),y.isScene===!0&&y.onAfterRender(U,y,D),Mt.resetDefaultState(),K=-1,rt=null,b.pop(),b.length>0?(w=b[b.length-1],Qt.setTextureUnits(w.state.textureUnits),we===!0&&j.setGlobalState(U.clippingPlanes,w.state.camera)):w=null,u.pop(),u.length>0?P=u[u.length-1]:P=null,Y!==null&&Y.renderEnd()};function qs(y,D,q,G){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)q=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){let Ut=D.isArrayCamera?Ie:se;if(!y.frustumCulled||y.intersectsFrustum(Ut)){G&&Le.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ce);let yt=ct.update(y),Rt=y.material;Rt.visible&&P.push(y,yt,Rt,q,Le.z,null,D)}}else if(y.isMesh||y.isLine||y.isPoints){let Ut=D.isArrayCamera?Ie:se;if(!y.frustumCulled||y.intersectsFrustum(Ut)){let yt=ct.update(y),Rt=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Le.copy(y.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Le.copy(yt.boundingSphere.center)),Le.applyMatrix4(y.matrixWorld).applyMatrix4(ce)),Array.isArray(Rt)){let zt=yt.groups;for(let qt=0,ae=zt.length;qt<ae;qt++){let kt=zt[qt],It=Rt[kt.materialIndex];It&&It.visible&&P.push(y,yt,It,q,Le.z,kt,D)}}else Rt.visible&&P.push(y,yt,Rt,q,Le.z,null,D)}}}let vt=y.children;for(let Ut=0,yt=vt.length;Ut<yt;Ut++)qs(vt[Ut],D,q,G)}function as(y,D,q,G){let{opaque:H,transmissive:vt,transparent:Ut}=y;w.setupLightsView(q),we===!0&&j.setGlobalState(U.clippingPlanes,q),G&&_t.viewport(Et.copy(G)),H.length>0&&kn(H,D,q),vt.length>0&&kn(vt,D,q),Ut.length>0&&kn(Ut,D,q),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function ui(y,D,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){let kt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new Ge(1,1,{generateMipmaps:!0,type:kt?We:Rn,minFilter:Zn,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let vt=w.state.transmissionRenderTarget[G.id],Ut=G.viewport||Et;vt.setSize(Ut.z*U.transmissionResolutionScale,Ut.w*U.transmissionResolutionScale);let yt=U.getRenderTarget(),Rt=U.getActiveCubeFace(),zt=U.getActiveMipmapLevel();U.setRenderTarget(vt),U.getClearColor(L),ot=U.getClearAlpha(),ot<1&&U.setClearColor(16777215,.5),U.clear(),rn&&Dt.render(q);let qt=U.toneMapping;U.toneMapping=On;let ae=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),we===!0&&j.setGlobalState(U.clippingPlanes,G),kn(y,q,G),Qt.updateMultisampleRenderTarget(vt),Qt.updateRenderTargetMipmap(vt),me.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let It=0,ye=D.length;It<ye;It++){let ge=D[It],{object:pe,geometry:Xe,material:Ft,group:je}=ge;if(Ft.side===Fn&&pe.layers.test(G.layers)){let he=Ft.side;Ft.side=mn,Ft.needsUpdate=!0,fi(pe,q,G,Xe,Ft,je),Ft.side=he,Ft.needsUpdate=!0,kt=!0}}kt===!0&&(Qt.updateMultisampleRenderTarget(vt),Qt.updateRenderTargetMipmap(vt))}U.setRenderTarget(yt,Rt,zt),U.setClearColor(L,ot),ae!==void 0&&(G.viewport=ae),U.toneMapping=qt}function kn(y,D,q){let G=D.isScene===!0?D.overrideMaterial:null;for(let H=0,vt=y.length;H<vt;H++){let Ut=y[H],{object:yt,geometry:Rt,group:zt}=Ut,qt=Ut.material;qt.allowOverride===!0&&G!==null&&(qt=G),yt.layers.test(q.layers)&&fi(yt,D,q,Rt,qt,zt)}}function fi(y,D,q,G,H,vt){Y!==null&&H.isNodeMaterial&&Y.setObject(y,H),y.onBeforeRender(U,D,q,G,H,vt),y.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),H.onBeforeRender(U,D,q,G,y,vt),H.transparent===!0&&H.side===Fn&&H.forceSinglePass===!1?(H.side=mn,H.needsUpdate=!0,U.renderBufferDirect(q,D,G,H,y,vt),H.side=Bi,H.needsUpdate=!0,U.renderBufferDirect(q,D,G,H,y,vt),H.side=Fn):U.renderBufferDirect(q,D,G,H,y,vt),y.onAfterRender(U,D,q,G,H,vt)}function ls(y){let D=0;for(let q of y)q.texture!==null&&D++;return D}function In(y,D,q){D.isScene!==!0&&(D=fn);let G=Wt.get(y),H=w.state.lights,vt=w.state.shadowsArray,Ut=H.state.version,yt=tt.getParameters(y,H.state,vt,D,q,w.state.lightProbeGridArray),Rt=tt.getProgramCacheKey(yt),zt=G.programs;G.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;let qt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;G.envMap=T.get(y.envMap||G.environment,qt),G.envMapRotation=G.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,zt===void 0&&(y.addEventListener("dispose",ee),zt=new Map,G.programs=zt,G.programVariants=new Map);let ae=zt.get(Rt);if(ae!==void 0){if(G.currentProgram===ae&&G.lightsStateVersion===Ut)return oe(y,yt),ae}else yt.uniforms=tt.getUniforms(y),Y!==null&&y.isNodeMaterial&&Y.build(y,q,yt),y.onBeforeCompile(yt,U),ae=tt.acquireProgram(yt,Rt),zt.set(Rt,ae),G.uniforms=yt.uniforms;let kt=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(kt.clippingPlanes=j.uniform),oe(y,yt),G.needsLights=cs(y),G.lightsStateVersion=Ut,G.needsLights&&(kt.ambientLightColor.value=H.state.ambient,kt.sunLights.value=H.state.sun,kt.sunLightShadows.value=H.state.sunShadow,kt.directionalLights.value=H.state.directional,kt.directionalLightShadows.value=H.state.directionalShadow,kt.spotLights.value=H.state.spot,kt.spotLightShadows.value=H.state.spotShadow,kt.rectAreaLights.value=H.state.rectArea,kt.ltc_1.value=H.state.rectAreaLTC1,kt.ltc_2.value=H.state.rectAreaLTC2,kt.pointLights.value=H.state.point,kt.pointLightShadows.value=H.state.pointShadow,kt.hemisphereLights.value=H.state.hemi,kt.sunShadowMatrix.value=H.state.sunShadowMatrix,kt.sunShadowCascade.value=H.state.sunShadowCascade,kt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,kt.spotLightMatrix.value=H.state.spotLightMatrix,kt.spotLightMap.value=H.state.spotLightMap,kt.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=ls(w.state.lightProbeGridArray),G.currentProgram=ae,G.uniformsList=null,ae}function za(y,D,q,G,H){let vt=Wt.get(y),Ut=vt.currentProgram.id+","+G+","+H,yt=vt.programVariants.get(Ut);return yt===void 0?(yt=In(y,D,q),vt.programVariants.set(Ut,yt)):(vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=G,vt.toneMapping=H),yt}function Ur(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=Bs.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function oe(y,D){let q=Wt.get(y);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function _n(y,D,q,G,H){D.isScene!==!0&&(D=fn),Qt.resetTextureUnits();let vt=D.fog,Ut=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,yt=it===null?U.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:fe.workingColorSpace,Rt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,zt=T.get(G.envMap||Ut,Rt),qt=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ae=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),kt=!!q.morphAttributes.position,It=!!q.morphAttributes.normal,ye=!!q.morphAttributes.color,ge=On;G.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ge=U.toneMapping);let pe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Xe=pe!==void 0?pe.length:0,Ft=Wt.get(G),je=w.state.lights;if(we===!0&&(Ee===!0||y!==rt)){let be=y===rt&&G.id===K;j.setState(G,y,be)}let he=!1,di=!1;G.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==je.state.version||H.isBatchedMesh&&Ft.batching===!1||!H.isBatchedMesh&&Ft.batching===!0||H.isBatchedMesh&&Ft.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ft.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ft.instancing===!1||!H.isInstancedMesh&&Ft.instancing===!0||H.isSkinnedMesh&&Ft.skinning===!1||!H.isSkinnedMesh&&Ft.skinning===!0||H.isInstancedMesh&&Ft.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ft.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ft.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ft.instancingMorph===!1&&H.morphTexture!==null||Ft.envMap!==zt||G.fog===!0&&Ft.fog!==vt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==j.numPlanes||Ft.numIntersection!==j.numIntersection)||Ft.vertexAlphas!==qt||Ft.vertexTangents!==ae||Ft.morphTargets!==kt||Ft.morphNormals!==It||Ft.morphColors!==ye||Ft.morphTargetsCount!==Xe||Ft.numLightProbeGrids!==ls(w.state.lightProbeGridArray)?he=!0:(Ft.outputColorSpace!==yt||Ft.toneMapping!==ge)&&(di=!0):(he=!0,Ft.__version=G.version);let Ne=Ft.currentProgram;(he===!0||di===!0)&&(Ne=di===!0?za(G,D,H,yt,ge):In(G,D,H),Y&&G.isNodeMaterial&&Y.onUpdateProgram(G,Ne,Ft));let Wi=!1,zn=!1,wn=!1,Gt=Ne.getUniforms(),Be=Ft.uniforms;if(_t.useProgram(Ne.program)&&(Wi=!0,zn=!0,wn=!0),G.id!==K&&(K=G.id,zn=!0),Wi||rt!==y){_t.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Gt.setValue(N,"projectionMatrix",y.projectionMatrix),Gt.setValue(N,"viewMatrix",y.matrixWorldInverse);let ke=Gt.map.cameraPosition;ke!==void 0&&ke.setValue(N,Ke.setFromMatrixPosition(y.matrixWorld)),Ae.logarithmicDepthBuffer&&Gt.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Gt.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),rt!==y&&(rt=y,zn=!0,wn=!0)}if(Ft.needsLights&&(je.state.sunShadowMap.length>0&&Gt.setValue(N,"sunShadowMap",je.state.sunShadowMap,Qt),je.state.directionalShadowMap.length>0&&Gt.setValue(N,"directionalShadowMap",je.state.directionalShadowMap,Qt),je.state.spotShadowMap.length>0&&Gt.setValue(N,"spotShadowMap",je.state.spotShadowMap,Qt),je.state.pointShadowMap.length>0&&Gt.setValue(N,"pointShadowMap",je.state.pointShadowMap,Qt)),H.isSkinnedMesh){Gt.setOptional(N,H,"bindMatrix"),Gt.setOptional(N,H,"bindMatrixInverse");let be=H.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),Gt.setValue(N,"boneTexture",be.boneTexture,Qt))}H.isBatchedMesh&&(Gt.setOptional(N,H,"batchingTexture"),Gt.setValue(N,"batchingTexture",H._matricesTexture,Qt),Gt.setOptional(N,H,"batchingIdTexture"),Gt.setValue(N,"batchingIdTexture",H._indirectTexture,Qt),Gt.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&Gt.setValue(N,"batchingColorTexture",H._colorsTexture,Qt));let dn=q.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&R.update(H,q,Ne),(zn||Ft.receiveShadow!==H.receiveShadow)&&(Ft.receiveShadow=H.receiveShadow,Gt.setValue(N,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null&&(Be.envMapIntensity.value=D.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=e1()),zn){if(Gt.setValue(N,"toneMappingExposure",U.toneMappingExposure),Ft.needsLights&&Kn(Be,wn),vt&&G.fog===!0&&gt.refreshFogUniforms(Be,vt),gt.refreshMaterialUniforms(Be,G,mt,Ct,w.state.transmissionRenderTarget[y.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let be=A,ke=0;for(let vn of w.state.lightProbeGridArray)vn.texture!==null&&(be.textures[ke]=vn.texture,be.min[ke]=vn.boundingBox.min,be.max[ke]=vn.boundingBox.max,be.resolution[ke]=vn.resolution,be.intensity[ke]=vn.intensity,ke++);for(let vn in be)be[vn].length=ke;Be.probesSH.value=be.textures,Be.probesMin.value=be.min,Be.probesMax.value=be.max,Be.probesResolution.value=be.resolution,Be.probesIntensity.value=be.intensity}Bs.upload(N,Ur(Ft),Be,Qt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Bs.upload(N,Ur(Ft),Be,Qt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Gt.setValue(N,"center",H.center),Gt.setValue(N,"modelViewMatrix",H.modelViewMatrix),Gt.setValue(N,"normalMatrix",H.normalMatrix),Gt.setValue(N,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let be=G.uniformsGroups;for(let ke=0,vn=be.length;ke<vn;ke++){let qe=be[ke];St.update(qe,Ne),St.bind(qe,Ne)}}return Ne}function Kn(y,D){y.ambientLightColor.needsUpdate=D,y.sunLights.needsUpdate=D,y.sunLightShadows.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function cs(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(y,D,q){let G=Wt.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Wt.get(y.texture).__webglTexture=D,Wt.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let q=Wt.get(y);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,q=0){it=y,et=D,X=q;let G=null,H=!1,vt=!1;if(y){let yt=Wt.get(y);if(yt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(N.FRAMEBUFFER,yt.__webglFramebuffer),Et.copy(y.viewport),bt.copy(y.scissor),ie=y.scissorTest,_t.viewport(Et),_t.scissor(bt),_t.setScissorTest(ie),K=-1;return}else if(yt.__webglFramebuffer===void 0)Qt.setupRenderTarget(y);else if(yt.__hasExternalTextures)Qt.rebindTextures(y,Wt.get(y.texture).__webglTexture,Wt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let qt=y.depthTexture;if(yt.__boundDepthTexture!==qt){if(qt!==null&&Wt.has(qt)&&(y.width!==qt.image.width||y.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(y)}}let Rt=y.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(vt=!0);let zt=Wt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(zt[D])?G=zt[D][q]:G=zt[D],H=!0):y.samples>0&&Qt.useMultisampledRTT(y)===!1?G=Wt.get(y).__webglMultisampledFramebuffer:Array.isArray(zt)?G=zt[q]:G=zt,Et.copy(y.viewport),bt.copy(y.scissor),ie=y.scissorTest}else Et.copy(Ot).multiplyScalar(mt).round(),bt.copy(Kt).multiplyScalar(mt).round(),ie=ve;if(q!==0&&(G=F),_t.bindFramebuffer(N.FRAMEBUFFER,G)&&_t.drawBuffers(y,G),_t.viewport(Et),_t.scissor(bt),_t.setScissorTest(ie),H){let yt=Wt.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,yt.__webglTexture,q)}else if(vt){let yt=D;for(let Rt=0;Rt<y.textures.length;Rt++){let zt=Wt.get(y.textures[Rt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Rt,zt.__webglTexture,q,yt)}}else if(y!==null&&q!==0){let yt=Wt.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yt.__webglTexture,q)}K=-1};function Ln(y){let D=Wt.get(y);return(D.__readFormat!==y.format||D.__readType!==y.type)&&(D.__readFormat=y.format,D.__readType=y.type,D.__formatReadable=Ae.textureFormatReadable(y.format),D.__typeReadable=Ae.textureTypeReadable(y.type)),D}this.readRenderTargetPixels=function(y,D,q,G,H,vt,Ut,yt=0){if(!(y&&y.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Wt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ut!==void 0&&(Rt=Rt[Ut]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let zt=_t.getBoundFramebuffer(N.READ_FRAMEBUFFER);_t.bindFramebuffer(N.READ_FRAMEBUFFER,Rt);try{let qt=y.textures[yt],ae=qt.format,kt=qt.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt);let It=Ln(qt);if(It.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-G&&q>=0&&q<=y.height-H&&N.readPixels(D,q,G,H,dt.convert(ae),dt.convert(kt),vt)}finally{_t.bindFramebuffer(N.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(y,D,q,G,H,vt,Ut,yt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Wt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ut!==void 0&&(Rt=Rt[Ut]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(D>=0&&D<=y.width-G&&q>=0&&q<=y.height-H){let zt=_t.getBoundFramebuffer(N.READ_FRAMEBUFFER);_t.bindFramebuffer(N.READ_FRAMEBUFFER,Rt);let qt=y.textures[yt],ae=qt.format,kt=qt.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt);let It=Ln(qt);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ye),N.bufferData(N.PIXEL_PACK_BUFFER,vt.byteLength,N.STREAM_READ),N.readPixels(D,q,G,H,dt.convert(ae),dt.convert(kt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(N.READ_FRAMEBUFFER,zt);let ge=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ih(N,ge,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ye),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,vt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(ye),N.deleteSync(ge),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,q=0){let G=Math.pow(2,-q),H=Math.floor(y.image.width*G),vt=Math.floor(y.image.height*G),Ut=D!==null?D.x:0,yt=D!==null?D.y:0;Qt.setTexture2D(y,0),_t.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,Ut,yt,H,vt),_t.unbindTexture()},this.copyTextureToTexture=function(y,D,q=null,G=null,H=0,vt=0){let Ut,yt,Rt,zt,qt,ae,kt,It,ye,ge=y.isCompressedTexture?y.mipmaps[vt]:y.image;if(q!==null)Ut=q.max.x-q.min.x,yt=q.max.y-q.min.y,Rt=q.isBox3?q.max.z-q.min.z:1,zt=q.min.x,qt=q.min.y,ae=q.isBox3?q.min.z:0;else{let Gt=Math.pow(2,-H);Ut=Math.floor(y.width*Gt),yt=Math.floor(y.height*Gt),y.isDataArrayTexture?Rt=ge.depth:y.isData3DTexture?Rt=Math.floor(ge.depth*Gt):Rt=1,zt=0,qt=0,ae=0}G!==null?(kt=G.x,It=G.y,ye=G.z):(kt=0,It=0,ye=0);let pe=dt.convert(D.format),Xe=dt.convert(D.type),Ft;D.isData3DTexture?(Qt.setTexture3D(D,0),Ft=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Qt.setTexture2DArray(D,0),Ft=N.TEXTURE_2D_ARRAY):(Qt.setTexture2D(D,0),Ft=N.TEXTURE_2D),_t.activeTexture(N.TEXTURE0),_t.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),_t.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),_t.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let je=_t.getParameter(N.UNPACK_ROW_LENGTH),he=_t.getParameter(N.UNPACK_IMAGE_HEIGHT),di=_t.getParameter(N.UNPACK_SKIP_PIXELS),Ne=_t.getParameter(N.UNPACK_SKIP_ROWS),Wi=_t.getParameter(N.UNPACK_SKIP_IMAGES);_t.pixelStorei(N.UNPACK_ROW_LENGTH,ge.width),_t.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ge.height),_t.pixelStorei(N.UNPACK_SKIP_PIXELS,zt),_t.pixelStorei(N.UNPACK_SKIP_ROWS,qt),_t.pixelStorei(N.UNPACK_SKIP_IMAGES,ae);let zn=y.isDataArrayTexture||y.isData3DTexture,wn=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let Gt=Wt.get(y),Be=Wt.get(D),dn=Wt.get(Gt.__renderTarget),be=Wt.get(Be.__renderTarget);_t.bindFramebuffer(N.READ_FRAMEBUFFER,dn.__webglFramebuffer),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ke=0;ke<Rt;ke++)zn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Wt.get(y).__webglTexture,H,ae+ke),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Wt.get(D).__webglTexture,vt,ye+ke)),N.blitFramebuffer(zt,qt,zt+Ut,qt+yt,kt,It,kt+Ut,It+yt,N.DEPTH_BUFFER_BIT,N.NEAREST);_t.bindFramebuffer(N.READ_FRAMEBUFFER,null),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||y.isRenderTargetTexture||Wt.has(y)){let Gt=Wt.get(y),Be=Wt.get(D);_t.bindFramebuffer(N.READ_FRAMEBUFFER,W),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,J);for(let dn=0;dn<Rt;dn++)zn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gt.__webglTexture,H,ae+dn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Gt.__webglTexture,H),wn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Be.__webglTexture,vt,ye+dn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Be.__webglTexture,vt),H!==0?N.blitFramebuffer(zt,qt,zt+Ut,qt+yt,kt,It,kt+Ut,It+yt,N.COLOR_BUFFER_BIT,N.NEAREST):wn?N.copyTexSubImage3D(Ft,vt,kt,It,ye+dn,zt,qt,Ut,yt):N.copyTexSubImage2D(Ft,vt,kt,It,zt,qt,Ut,yt);_t.bindFramebuffer(N.READ_FRAMEBUFFER,null),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else wn?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(Ft,vt,kt,It,ye,Ut,yt,Rt,pe,Xe,ge.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(Ft,vt,kt,It,ye,ge.width,ge.height,Rt,pe,ge.data):N.texSubImage3D(Ft,vt,kt,It,ye,Ut,yt,Rt,pe,Xe,ge):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,vt,kt,It,Ut,yt,pe,Xe,ge.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,vt,kt,It,ge.width,ge.height,pe,ge.data):N.texSubImage2D(N.TEXTURE_2D,vt,kt,It,Ut,yt,pe,Xe,ge);_t.pixelStorei(N.UNPACK_ROW_LENGTH,je),_t.pixelStorei(N.UNPACK_IMAGE_HEIGHT,he),_t.pixelStorei(N.UNPACK_SKIP_PIXELS,di),_t.pixelStorei(N.UNPACK_SKIP_ROWS,Ne),_t.pixelStorei(N.UNPACK_SKIP_IMAGES,Wi),vt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&N.generateMipmap(Ft),_t.unbindTexture()},this.initRenderTarget=function(y){Wt.get(y).__webglFramebuffer===void 0&&Qt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Qt.setTextureCube(y,0):y.isData3DTexture?Qt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Qt.setTexture2DArray(y,0):Qt.setTexture2D(y,0),_t.unbindTexture()},this.resetState=function(){et=0,X=0,it=null,_t.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var Gs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var $n=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},i1=new Us(-1,1,1,-1,0,1),hc=class extends nn{constructor(){super(),this.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ve([0,2,0,0,2,0],2))}},s1=new hc,Hs=class{constructor(t){this._mesh=new sn(s1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,i1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Vs=class extends $n{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Oe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ss.clone(t.uniforms),this.material=new Oe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Hs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ir=class extends $n{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Na=class extends $n{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Fa=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Zt);this._width=n.width,this._height=n.height,e=new Ge(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:We}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vs(Gs),this.copyPass.material.blending=bi,this.timer=new xr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ir!==void 0&&(o instanceof Ir?n=!0:o instanceof Na&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Zt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Oa=class extends $n{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ne}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var pu={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ne(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ws=class i extends $n{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Zt(t.x,t.y):new Zt(256,256),this.clearColor=new ne(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ge(r,o,{type:We,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let m=new Ge(r,o,{type:We,depthBuffer:!1});m.texture.name="UnrealBloomPass.h"+h,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);let f=new Ge(r,o,{type:We,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=pu;this.highPassUniforms=ss.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Oe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Zt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ss.clone(Gs.uniforms),this.blendMaterial=new Oe({uniforms:this.copyUniforms,vertexShader:Gs.vertexShader,fragmentShader:Gs.fragmentShader,premultipliedAlpha:!0,blending:ki,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ne,this._oldClearAlpha=1,this._basic=new Is,this._fsQuad=new Hs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Zt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Oe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Zt(.5,.5)},direction:{value:new Zt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};Ws.BlurDirectionX=new Zt(1,0);Ws.BlurDirectionY=new Zt(0,1);var mu={gridRW:{s:.5,b:.2},atrW:{s:.5},atrB:{s:[.36,1],b:.2},roseG:{s:1,e:1.25,b:0},doorN:{s:1,r:.5,b:.4},woodB:{s:.9,r:.5,b:.3},lunW:{s:1,b:.4},friN:{s:[.42,1],b:.2},bndO:{s:1,b:.2},blueN:{s:1,b:.3},soffE:{s:1},lidO:{s:1,b:.4},lidL:{s:1,b:.4},lidR:{s:1,b:.4},lidA:{s:1,b:.4},lidM:{s:1,b:.4},jcStone:{s:1,b:.4},jcPlate:{s:1,r:.95,b:.02},plL:{s:1,r:.95,b:.02},plR:{s:1,r:.95,b:.02},plA:{s:1,r:.95,b:.02},plM:{s:1,r:.95,b:.02},copp:{s:1,r:.35,b:.2},urnF:{s:1,r:.35,b:.3},frS:{s:1,b:.3},nmA:{s:1,b:.3},nmB:{s:1,b:.3},nmC:{s:1,b:.3},nmD:{s:1,b:.3},borM:{s:1,b:.2},borR:{s:1,b:.2},pewW:{s:.9,r:.45,b:.25},floorO:{s:.42,r:.26,f:.4,b:.2},dadoNi:{s:.9,b:.2},dadoJo:{s:.98,b:.35},habit:{s:1.4,b:.6},parch:{s:1,b:.2},lampA:{s:1,e:.55},vase:{s:1,r:.25,b:.2},rustR:{s:.46,b:2.6},vaultC:{s:.46,b:2.1},corR:{s:.8,r:.6,b:.5},cove:{s:1,e:3.2},rockB:{s:1,b:2},salm:{s:.55,r:.26,f:.36,b:.15},carp:{s:1,b:.8},clothG:{s:1,b:.4},floorT:{s:.4,r:.3,f:.34,b:.4},drapeU:{s:1,b:.5},podU:{s:1},entU:{s:1,b:.5},colT:{s:1},ribS:{s:[.6,1]},soffU:{s:1},bandV:{s:[.55,1]},sawU:{s:[1.1,1]},ringU:{s:[1.1,1]},friezeU:{s:[.3,1]},lostU:{s:.3,b:.6},floorN:{s:.5,r:.24,f:.3,b:.2},floorP:{s:1,r:.24,f:.26,b:.2},twist:{s:[.8,.8],b:.8},redU:{s:.6},vest:{s:1,r:.12,b:.1},rope:{s:2},ribF1:{s:[.42,1]},ribF2:{s:[.42,1]},ribF3:{s:[.42,1]},archF:{s:[.45,1]},stoneN:{s:.42,b:1.2},plasterN:{s:.4,b:.7},cantP:{s:[.6,.62],r:.45,b:.4},starD:{s:.45,r:.42,b:.4},bandM:{s:[1.6,2],r:.6},bandB:{s:.7},floorK:{s:.4,r:.28,f:.4,b:.25},dadoK:{s:[.42,.57],r:.4,b:.4},scal:{s:[.9,1]},checkB:{s:[.8,1.66]},checkS:{s:.6,r:.42,b:.4},porph:{s:1.2,r:.5,b:.3},frameM:{s:[1,.6]},terra:{s:.8,b:.4},cantF:{s:1,r:.45,b:.5},altA:{s:1,r:.4,b:.5},choirD:{s:1,r:.5},vstripe:{s:[.75,1],b:1.1},lace:{s:1},honey:{s:.8,r:.5},floorM:{s:.4,r:.3,f:.4,b:.3},lampB:{s:1,e:1.7},lampG:{s:2,e:.7},lampR:{s:1,e:1.2},grate:{s:2,r:.5},rock:{s:1.4,b:2.4},bouq:{s:1},stoneR:{s:.42,b:1.5},brickV:{s:.46,b:1.5},pinkM:{s:.7,r:.4,b:.3},greyM:{s:.7,r:.45,b:.3},ochre:{s:.6},stall:{s:1,r:.5,b:.6},shell:{s:1,r:.5},altF:{s:1,r:.4,b:.4},altB:{s:1,r:.4,b:.4},riser:{s:[1.55,5.9],r:.4},tond:{s:1},blueF:{s:1},floorG:{s:.32,r:.24,f:.42,b:.2},starU:{s:.42},starL:{s:.42},goldU:{s:.5},ribU:{s:[.5,1]},ribL:{s:[.42,1]},plaster:{s:.62},plasterL:{s:.62},drape:{s:.95},cornice:{s:[.55,1.4]},vouss:{s:.5,b:1.4},floorU:{s:.3,r:.22,f:.5,b:.25},floorL:{s:.34,r:.4,f:.3,b:.4},floorC:{s:.36,r:.28,f:.42,b:.4},stoneC:{s:.42,b:1.2},stoneP:{s:.55,b:.8},stoneW:{s:.6,b:.3,r:.6},tomb:{s:.7,b:2},wood:{s:.9,r:.5,b:.3},woodD:{s:.9,r:.55,b:.3},iron:{s:2,r:.45},brass:{s:2,r:.25,m:1},marble:{s:.6,r:.25},cosmati:{s:1.3,r:.4},cloth:{s:1},red:{s:1},leaf:{s:1},lily:{s:1},candle:{s:1,e:.5},flame:{s:1,e:16},lamp:{s:1,e:4},door:{s:1,r:.7,b:.5},sky:{s:1,e:6},glass:{s:1,e:3.4},img:{s:1,b:.35}};var Te=(i,t,e,n)=>["leg"+i,{t:`${i}. ${t}`,d:n,s:`\u300C\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC0DD\uC560\u300D 28\uC7A5\uBA74 \xB7 \uBCF4\uB098\uBCA4\uD22C\uB77C \u300C\uB300\uC804\uAE30\u300D ${e}`,img:"leg"+String(i).padStart(2,"0")}],Hi=Object.fromEntries([Te(1,"\uB2E8\uC21C\uD55C \uC0AC\uB78C\uC758 \uC874\uACBD","1,1","\uC544\uC2DC\uC2DC\uC758 \uD55C \uC18C\uBC15\uD55C \uC0AC\uB78C\uC740 \uAE38\uC5D0\uC11C \uC80A\uC740 \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uB9CC\uB0A0 \uB54C\uB9C8\uB2E4 \uAC89\uC637\uC744 \uBC97\uC5B4 \uBC1C\uC544\uB798 \uAE54\uC558\uC2B5\uB2C8\uB2E4. \uBA38\uC9C0\uC54A\uC544 \uD070\uC77C\uC744 \uD558\uC5EC \uC628 \uC138\uC0C1 \uC2E0\uC790\uB4E4\uC758 \uC874\uACBD\uC744 \uBC1B\uC744 \uC0AC\uB78C\uC774\uB77C\uB294 \uAC83\uC785\uB2C8\uB2E4. \uB4A4\uC758 \uC2E0\uC804\uC740 \uC9C0\uAE08\uB3C4 \uC544\uC2DC\uC2DC \uAD11\uC7A5\uC5D0 \uC11C \uC788\uB294 \uBBF8\uB124\uB974\uBC14 \uC2E0\uC804\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uAE30\uB465\uC740 \uC5EC\uC12F\uC778\uB370 \uADF8\uB9BC\uC5D0\uB294 \uB2E4\uC12F\uB9CC \uC788\uC2B5\uB2C8\uB2E4."),Te(2,"\uAC00\uB09C\uD55C \uAE30\uC0AC\uC5D0\uAC8C \uB9DD\uD1A0\uB97C \uC8FC\uB2E4","1,2","\uC624\uB798 \uC553\uACE0 \uC77C\uC5B4\uB09C \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC88B\uC740 \uC637\uC744 \uCC28\uB824\uC785\uACE0 \uB098\uC130\uB2E4\uAC00, \uADC0\uC871\uC774\uC9C0\uB9CC \uBAB9\uC2DC \uAC00\uB09C\uD574\uC9C4 \uAE30\uC0AC\uB97C \uB9CC\uB098 \uC785\uB358 \uC637\uC744 \uBC97\uC5B4 \uC90D\uB2C8\uB2E4. \uBCF4\uB098\uBCA4\uD22C\uB77C\uB294 \uC774 \uD55C \uBC88\uC758 \uD589\uB3D9\uC774 \uAC00\uB09C\uD55C \uC774\uB97C \uB3D5\uACE0 \uADC0\uC871\uC758 \uBD80\uB044\uB7EC\uC6C0\uB3C4 \uB35C\uC5B4 \uC8FC\uC5C8\uB2E4\uACE0 \uD480\uC774\uD569\uB2C8\uB2E4. \uB450 \uC0B0\uBE44\uD0C8\uC774 \uB9CC\uB098\uB294 \uACF3\uC5D0 \uC131\uC778\uC758 \uBA38\uB9AC\uAC00 \uB193\uC5EC \uB208\uAE38\uC774 \uADF8\uB9AC\uB85C \uBAA8\uC785\uB2C8\uB2E4."),Te(3,"\uAD81\uC804\uC758 \uAFC8","1,3",'\uC637\uC744 \uC900 \uADF8\uB0A0 \uBC24, \uC2ED\uC790\uAC00\uB97C \uC0C8\uAE34 \uBB34\uAE30\uAC00 \uAC00\uB4DD\uD55C \uAD81\uC804\uC744 \uAFC8\uC5D0\uC11C \uBD05\uB2C8\uB2E4. \uBAA8\uB450 \uB108\uC640 \uB124 \uAE30\uC0AC\uB4E4\uC758 \uAC83\uC774\uB77C\uB294 \uB9D0\uC744 \uB4E3\uACE0, \uADF8\uB294 \uAE30\uC0AC\uB85C \uC131\uACF5\uD55C\uB2E4\uB294 \uB73B\uC73C\uB85C \uC5EC\uACA8 \uB0A8\uCABD \uC544\uD480\uB9AC\uC544\uB85C \uB5A0\uB0A9\uB2C8\uB2E4. \uADF8\uB7EC\uB098 \uC2A4\uD3F4\uB808\uD1A0\uC5D0\uC11C "\uC8FC\uC778\uACFC \uC885 \uAC00\uC6B4\uB370 \uB204\uAC00 \uB354 \uD070 \uAC83\uC744 \uC904 \uC218 \uC788\uB290\uB0D0"\uB294 \uBB3C\uC74C\uC744 \uB4E3\uACE0 \uC544\uC2DC\uC2DC\uB85C \uB3CC\uC544\uC635\uB2C8\uB2E4.'),Te(4,"\uC0B0 \uB2E4\uBBF8\uC544\uB178 \uC2ED\uC790\uAC00\uC758 \uB9D0\uC500","2,1","\uD5C8\uBB3C\uC5B4\uC838 \uAC00\uB358 \uC0B0 \uB2E4\uBBF8\uC544\uB178 \uC131\uB2F9\uC5D0 \uB4E4\uC5B4\uAC00 \uC2ED\uC790\uAC00 \uC55E\uC5D0\uC11C \uAE30\uB3C4\uD558\uB2E4\uAC00, \uAC00\uC11C \uB2F9\uC2E0\uC758 \uC9D1\uC744 \uACE0\uCE58\uB77C\uB294 \uB9D0\uC500\uC744 \uC138 \uBC88 \uB4E3\uC2B5\uB2C8\uB2E4. \uD654\uAC00\uB294 \uC9C0\uBD95\uACFC \uBCBD\uC774 \uBB34\uB108\uC9C4 \uC131\uB2F9\uC744 \uC798\uB77C \uBCF4\uC774\uB4EF \uADF8\uB824 \uC548\uC758 \uC2ED\uC790\uAC00\uC640 \uAE30\uB3C4\uD558\uB294 \uC131\uC778\uC774 \uD568\uAED8 \uBCF4\uC785\uB2C8\uB2E4. \uADF8 \uC2ED\uC790\uAC00\uB294 \uC9C0\uAE08 \uC544\uC2DC\uC2DC\uC758 \uC131\uB140 \uD074\uB77C\uB77C \uB300\uC131\uB2F9\uC5D0 \uC788\uC2B5\uB2C8\uB2E4."),Te(5,"\uC7AC\uC0B0\uC744 \uD3EC\uAE30\uD558\uB2E4","2,4",'\uC544\uBC84\uC9C0\uB294 \uB3C8\uC744 \uB418\uCC3E\uC740 \uB4A4 \uC544\uB4E4\uC744 \uC8FC\uAD50 \uC55E\uC73C\uB85C \uB370\uB824\uAC00 \uC0C1\uC18D\uB3C4 \uD3EC\uAE30\uD558\uAC8C \uD569\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC785\uC740 \uC637\uAE4C\uC9C0 \uBAA8\uB450 \uBC97\uC5B4 \uB3CC\uB824\uC8FC\uACE0, \uC774\uC81C\uBD80\uD130\uB294 "\uD558\uB298\uC5D0 \uACC4\uC2E0 \uC6B0\uB9AC \uC544\uBC84\uC9C0"\uB77C\uACE0 \uB9C8\uC74C \uB193\uACE0 \uBD80\uB97C \uC218 \uC788\uB2E4\uACE0 \uB9D0\uD569\uB2C8\uB2E4. \uC8FC\uAD50\uB294 \uC790\uAE30 \uB9DD\uD1A0\uB85C \uADF8\uB97C \uAC10\uC309\uB2C8\uB2E4. \uD654\uB09C \uC544\uBC84\uC9C0\uC758 \uBB34\uB9AC\uC640 \uC8FC\uAD50\uC758 \uBB34\uB9AC \uC0AC\uC774\uAC00 \uBE44\uC5B4 \uC788\uACE0, \uC704\uC5D0\uB294 \uD558\uB290\uB2D8\uC758 \uC190\uC774 \uBCF4\uC785\uB2C8\uB2E4.'),Te(6,"\uC778\uB178\uCCB8\uC2DC\uC624 3\uC138\uC758 \uAFC8","3,10","\uC0DD\uD65C\uC591\uC2DD\uC744 \uC778\uC900\uD574 \uB2EC\uB77C\uB294 \uCCAD\uC744 \uBC1B\uC740 \uAD50\uD669\uC740 \uB9DD\uC124\uC600\uC2B5\uB2C8\uB2E4. \uB108\uBB34 \uC0C8\uB86D\uACE0 \uC0AC\uB78C\uC774 \uC9C0\uD0A4\uAE30 \uC5B4\uB835\uB2E4\uACE0 \uBCF4\uB294 \uCD94\uAE30\uACBD\uB4E4\uC774 \uC788\uC5C8\uAE30 \uB54C\uBB38\uC785\uB2C8\uB2E4. \uAD50\uD669\uC740 \uC4F0\uB7EC\uC9C0\uB824\uB294 \uB77C\uD14C\uB77C\uB178 \uB300\uC131\uC804\uC744 \uD55C \uAC00\uB09C\uD55C \uC0AC\uB78C\uC774 \uB5A0\uBC1B\uCE58\uB294 \uAFC8\uC744 \uB5A0\uC62C\uB9AC\uACE0, \uADF8\uAC00 \uBC14\uB85C \uC774 \uC0AC\uB78C\uC774\uB77C\uACE0 \uB9D0\uD569\uB2C8\uB2E4. \uC67C\uCABD\uC758 \uC131\uC778\uC740 \uD55C \uC190\uC744 \uD5C8\uB9AC\uC5D0 \uC5B9\uACE0 \uC5B4\uAE68\uB85C \uC131\uB2F9\uC744 \uBC1B\uCE69\uB2C8\uB2E4."),Te(7,"\uC0DD\uD65C\uC591\uC2DD\uC758 \uC778\uC900","3,10","\uAFC8\uC758 \uB73B\uC744 \uAE68\uB2EC\uC740 \uAD50\uD669\uC774 \uD504\uB780\uCE58\uC2A4\uCF54\uC640 \uD615\uC81C\uB4E4\uC758 \uC0DD\uD65C\uC591\uC2DD\uC744 \uC778\uC900\uD558\uACE0, \uD68C\uAC1C\uB97C \uC124\uAD50\uD560 \uC0AC\uBA85\uC744 \uC90D\uB2C8\uB2E4. 1209\uB144 \uBB34\uB835\uC758 \uC77C\uC785\uB2C8\uB2E4. \uBB34\uB98E \uAFC7\uC740 \uD615\uC81C\uB4E4\uACFC \uAD50\uD669 \uCABD \uC0AC\uB78C\uB4E4\uC774 \uB9C8\uC8FC \uBCF4\uACE0, \uAD50\uD669\uC774 \uAC74\uB124\uB294 \uBB38\uC11C\uAC00 \uADF8 \uD55C\uAC00\uC6B4\uB370\uC5D0 \uC788\uC2B5\uB2C8\uB2E4. 1223\uB144\uC5D0 \uD638\uB178\uB9AC\uC624 3\uC138\uAC00 \uC778\uC900\uD55C \uD68C\uCE59\uACFC\uB294 \uB2E4\uB978 \uB54C\uC758 \uC77C\uC785\uB2C8\uB2E4."),Te(8,"\uBD88\uC218\uB808\uC758 \uD658\uC2DC","4,4","\uD615\uC81C\uB4E4\uC774 \uB9AC\uBCF4\uD1A0\uB974\uD1A0\uC758 \uC6C0\uB9C9\uC5D0 \uC0B4 \uB54C, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC8FC\uC77C \uC124\uAD50\uB97C \uD558\uB7EC \uC544\uC2DC\uC2DC\uC5D0 \uAC00 \uC788\uC5C8\uC2B5\uB2C8\uB2E4. \uD55C\uBC24\uC911\uC5D0 \uBE5B\uB098\uB294 \uBD88\uC218\uB808\uAC00 \uC6C0\uB9C9\uC5D0 \uB4E4\uC5B4\uC640 \uC138 \uBC88 \uB3CC\uC558\uACE0, \uD615\uC81C\uB4E4\uC740 \uB5A8\uC5B4\uC838 \uC788\uB294 \uC0AC\uBD80\uAC00 \uB9C8\uC74C\uC73C\uB85C \uD568\uAED8 \uC788\uC74C\uC744 \uAE68\uB2EC\uC558\uC2B5\uB2C8\uB2E4. \uC790\uB294 \uD615\uC81C\uC640 \uB180\uB77C \uAC00\uB9AC\uD0A4\uB294 \uD615\uC81C\uAC00 \uD568\uAED8 \uADF8\uB824\uC838 \uC788\uC2B5\uB2C8\uB2E4."),Te(9,"\uD558\uB298 \uC625\uC88C\uC758 \uD658\uC2DC","6,6","\uBC84\uB824\uC9C4 \uC131\uB2F9\uC5D0\uC11C \uD568\uAED8 \uAE30\uB3C4\uD558\uB358 \uD615\uC81C\uAC00 \uD558\uB298\uC5D0 \uB193\uC778 \uC5EC\uB7EC \uC625\uC88C\uB97C \uBD05\uB2C8\uB2E4. \uAC00\uC7A5 \uBE5B\uB098\uB294 \uC790\uB9AC\uB294 \uD0C0\uB77D\uD55C \uCC9C\uC0AC\uC758 \uAC83\uC774\uC5C8\uB294\uB370, \uC774\uC81C \uACB8\uC190\uD55C \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uC704\uD574 \uBE44\uC6CC \uB450\uC5C8\uB2E4\uB294 \uB9D0\uC744 \uB4E3\uC2B5\uB2C8\uB2E4. \uC548\uB0B4\uC11C\uB294 \uC774 \uD615\uC81C\uB97C \uD30C\uCE58\uD53C\uCF54\uB77C\uACE0 \uC801\uC2B5\uB2C8\uB2E4. \uB098\uC911\uC5D0 \uC790\uC2E0\uC744 \uC5B4\uB5BB\uAC8C \uC0DD\uAC01\uD558\uB290\uB0D0\uACE0 \uBB3B\uC790, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC8C4\uC778 \uAC00\uC6B4\uB370 \uAC00\uC7A5 \uD070 \uC8C4\uC778\uC774\uB77C\uACE0 \uB2F5\uD569\uB2C8\uB2E4."),Te(10,"\uC544\uB808\uCD08\uC5D0\uC11C \uB9C8\uADC0\uB4E4\uC744 \uCAD3\uC544\uB0B4\uB2E4","6,9","\uC544\uB808\uCD08\uAC00 \uD3B8\uC744 \uAC08\uB77C \uC2F8\uC6CC \uBB34\uB108\uC9C8 \uC9C0\uACBD\uC774\uC5C8\uC2B5\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC21C\uBC15\uD55C \uC2E4\uBCA0\uC2A4\uD2B8\uB85C \uD615\uC81C\uB97C \uC131\uBB38\uC73C\uB85C \uBCF4\uB0B4 \uD558\uB290\uB2D8\uC758 \uC774\uB984\uC73C\uB85C \uB9C8\uADC0\uB4E4\uC5D0\uAC8C \uB5A0\uB098\uB77C\uACE0 \uC678\uCE58\uAC8C \uD558\uACE0, \uB3C4\uC2DC\uB294 \uD3C9\uD654\uB97C \uB418\uCC3E\uC2B5\uB2C8\uB2E4. \uC2E4\uBCA0\uC2A4\uD2B8\uB85C\uAC00 \uC190\uC744 \uB4E4\uC5B4 \uBA85\uB839\uD558\uACE0, \uB4A4\uC5D0\uC11C \uC131\uC778\uC774 \uBB34\uB98E \uAFC7\uACE0 \uAE30\uB3C4\uD569\uB2C8\uB2E4. \uB9C8\uADC0\uB4E4\uC740 \uBC15\uC950 \uB0A0\uAC1C\uB97C \uB2EC\uACE0 \uC9C0\uBD95 \uC704\uB85C \uB2EC\uC544\uB0A9\uB2C8\uB2E4."),Te(11,"\uC220\uD0C4 \uC55E\uC5D0\uC11C","9,8","\uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC77C\uB8E8\uBBF8\uB098\uD1A0 \uD615\uC81C\uC640 \uD568\uAED8 \uC774\uC9D1\uD2B8\uC758 \uC220\uD0C4\uC744 \uCC3E\uC544\uAC00 \uC2E0\uC559\uC744 \uC804\uD569\uB2C8\uB2E4. \uC5B4\uB290 \uC2E0\uC559\uC774 \uCC38\uB41C\uC9C0 \uBCF4\uC774\uB3C4\uB85D \uBD88 \uC18D\uC5D0 \uB4E4\uC5B4\uAC00\uACA0\uB2E4\uACE0 \uD558\uC9C0\uB9CC, \uC220\uD0C4\uC740 \uBC31\uC131\uC758 \uBC18\uBC1C\uC744 \uAC71\uC815\uD574 \uBC1B\uC544\uB4E4\uC774\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC220\uD0C4\uC740 \uADF8\uC758 \uB9D0\uC744 \uADC0 \uAE30\uC6B8\uC5EC \uB4E3\uACE0 \uC120\uBB3C\uB3C4 \uC8FC\uC5C8\uC73C\uB098, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uBC1B\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uC67C\uCABD\uC5D0\uC11C\uB294 \uC220\uD0C4\uC758 \uC885\uAD50 \uC9C0\uB3C4\uC790\uB4E4\uC774 \uC790\uB9AC\uB97C \uD53C\uD569\uB2C8\uB2E4."),Te(12,"\uD0C8\uD63C","10,4","\uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC0AC\uB78C \uC5C6\uB294 \uACF3\uC5D0\uC11C \uBC24\uB2A6\uB3C4\uB85D \uAE30\uB3C4\uD588\uC2B5\uB2C8\uB2E4. \uD615\uC81C\uB4E4\uC740 \uADF8\uAC00 \uD314\uC744 \uC2ED\uC790\uAC00\uCC98\uB7FC \uBC8C\uB9B0 \uCC44 \uB545\uC5D0\uC11C \uB4E4\uB824 \uC62C\uB77C\uAC00 \uBE5B\uB098\uB294 \uAD6C\uB984\uC5D0 \uC2F8\uC778 \uBAA8\uC2B5\uC744 \uBCF4\uC558\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uC624\uB978\uCABD \uC704\uC5D0\uC11C \uADF8\uB9AC\uC2A4\uB3C4\uAED8\uC11C \uBAB8\uC744 \uAD7D\uD600 \uADF8\uB97C \uCD95\uBCF5\uD558\uC2ED\uB2C8\uB2E4. \uD615\uC81C\uB4E4\uC5D0\uAC8C \uB3CC\uC544\uC62C \uB54C\uBA74 \uADF8\uB294 \uAE30\uB3C4 \uC911\uC5D0 \uBC1B\uC740 \uC740\uCD1D\uC774 \uB4DC\uB7EC\uB098\uC9C0 \uC54A\uB3C4\uB85D \uC870\uC2EC\uD588\uC2B5\uB2C8\uB2E4."),Te(13,"\uADF8\uB808\uCD08\uC758 \uC131\uD0C4","10,7","\uC138\uC0C1\uC744 \uB5A0\uB098\uAE30 \uC138 \uD574 \uC804\uC778 1223\uB144, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uADF8\uB808\uCD08\uC5D0\uC11C \uC9DA\uC744 \uAE50 \uAD6C\uC720\uC5D0 \uC18C\uC640 \uB098\uADC0\uB97C \uB370\uB824\uC640 \uC131\uD0C4 \uBC24\uC744 \uC9C0\uB0C5\uB2C8\uB2E4. \uBD80\uC81C\uC600\uB358 \uADF8\uB294 \uBCF5\uC74C\uC744 \uB178\uB798\uD558\uACE0 \uC124\uAD50\uD588\uC2B5\uB2C8\uB2E4. \uC694\uD55C\uC774\uB77C\uB294 \uAE30\uC0AC\uB294 \uC131\uC778\uC774 \uC7A0\uB4E0 \uC544\uAE30\uB97C \uC548\uC544 \uAE68\uC6B0\uB294 \uAC83\uC744 \uBCF4\uC558\uB2E4\uACE0 \uC804\uD569\uB2C8\uB2E4. \uD654\uAC00\uB294 \uC7A5\uBA74\uC744 \uC131\uB2F9 \uC548\uC73C\uB85C \uC62E\uACA8, \uB4A4\uC5D0\uC11C \uBCF8 \uC2ED\uC790\uAC00\uC640 \uB3C5\uC11C\uB300, \uBB38\uAC04\uC5D0 \uBAA8\uC778 \uC5EC\uC778\uB4E4\uAE4C\uC9C0 \uADF8\uB838\uC2B5\uB2C8\uB2E4."),Te(14,"\uC0D8\uC758 \uAE30\uC801","7,12","\uBAB8\uC774 \uC57D\uD574\uC9C4 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uD55C \uB18D\uBD80\uC758 \uB098\uADC0\uB97C \uD0C0\uACE0 \uB77C \uBCA0\uB974\uB098\uB85C \uC624\uB974\uB358 \uC5EC\uB984\uB0A0, \uB18D\uBD80\uAC00 \uBAA9\uB9D0\uB77C \uC8FD\uACA0\uB2E4\uACE0 \uC678\uCE69\uB2C8\uB2E4. \uC131\uC778\uC774 \uB098\uADC0\uC5D0\uC11C \uB0B4\uB824 \uBB34\uB98E \uAFC7\uACE0 \uAE30\uB3C4\uD558\uC790 \uBC14\uC704\uC5D0\uC11C \uBB3C\uC774 \uD758\uB7EC\uB098\uC635\uB2C8\uB2E4. \uB545\uC5D0 \uC5CE\uB4DC\uB824 \uBB3C\uC744 \uB9C8\uC2DC\uB294 \uB18D\uBD80\uC758 \uBAA8\uC2B5\uC774 \uC0DD\uC0DD\uD569\uB2C8\uB2E4. \uC774 \uADF8\uB9BC\uC740 \uBB38 \uC606, \uC0C8\uB4E4\uC5D0\uAC8C \uC124\uAD50\uD558\uB294 \uC7A5\uBA74\uACFC \uC9DD\uC744 \uC774\uB8F9\uB2C8\uB2E4."),Te(15,"\uC0C8\uB4E4\uC5D0\uAC8C \uC124\uAD50\uD558\uB2E4","12,3","\uBCA0\uBC14\uB0D0 \uADFC\uCC98\uC5D0\uC11C \uC0C8 \uB5BC\uB97C \uB9CC\uB09C \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uD558\uB4EF \uC778\uC0AC\uD558\uACE0, \uAE43\uD138\uACFC \uB0A0\uAC1C\uC640 \uB9D1\uC740 \uACF5\uAE30\uB97C \uC8FC\uC2E0 \uCC3D\uC870\uC8FC\uB97C \uCC2C\uBBF8\uD558\uB77C\uACE0 \uB9D0\uD569\uB2C8\uB2E4. \uC0C8\uB4E4\uC740 \uADF8\uAC00 \uC2ED\uC790\uAC00\uB97C \uAE0B\uACE0 \uBCF4\uB0B4 \uC904 \uB54C\uAE4C\uC9C0 \uB5A0\uB098\uC9C0 \uC54A\uC558\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uBAB8\uC744 \uC219\uC778 \uC131\uC778\uACFC \uB180\uB780 \uB3D9\uB8CC, \uD070 \uB098\uBB34\uB9CC\uC73C\uB85C \uC774\uB8E8\uC5B4\uC9C4 \uACE0\uC694\uD55C \uADF8\uB9BC\uC785\uB2C8\uB2E4. \uC131\uB2F9\uC744 \uB098\uAC08 \uB54C \uB9C8\uC9C0\uB9C9\uC73C\uB85C \uB9CC\uB098\uB294 \uC790\uB9AC\uC5D0 \uC788\uC2B5\uB2C8\uB2E4."),Te(16,"\uCCBC\uB77C\uB178 \uAE30\uC0AC\uC758 \uC8FD\uC74C","11,4","\uCCBC\uB77C\uB178\uC758 \uD55C \uAE30\uC0AC\uAC00 \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uC2DD\uC0AC\uC5D0 \uCD08\uB300\uD569\uB2C8\uB2E4. \uC131\uC778\uC740 \uC870\uC6A9\uD788 \uADF8\uB97C \uBD88\uB7EC, \uC624\uB298 \uB2E4\uB978 \uC138\uC0C1\uC5D0\uC11C \uC2DD\uC0AC\uD558\uAC8C \uB420 \uD14C\uB2C8 \uBAA8\uB4E0 \uC8C4\uB97C \uACE0\uBC31\uD558\uB77C\uACE0 \uAD8C\uD569\uB2C8\uB2E4. \uAE30\uC0AC\uB294 \uACE0\uD574\uD558\uACE0 \uC9D1\uC548\uC77C\uC744 \uC815\uB9AC\uD55C \uB4A4, \uC2DD\uC0AC\uAC00 \uC2DC\uC791\uB420 \uB54C \uC228\uC744 \uAC70\uB461\uB2C8\uB2E4. \uC2DD\uD0C1\uC5D0\uC11C \uC77C\uC5B4\uC120 \uC131\uC778\uACFC \uC4F0\uB7EC\uC9C4 \uAE30\uC0AC\uC5D0\uAC8C \uBAB0\uB824\uB4DC\uB294 \uAC00\uC871\uC758 \uC2AC\uD514\uC774 \uB300\uBE44\uB429\uB2C8\uB2E4."),Te(17,"\uD638\uB178\uB9AC\uC624 3\uC138 \uC55E\uC5D0\uC11C\uC758 \uC124\uAD50","12,7","\uAD50\uD669\uACFC \uCD94\uAE30\uACBD\uB4E4 \uC55E\uC5D0 \uC120 \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC678\uC6CC \uB454 \uC124\uAD50\uB97C \uD55C\uB9C8\uB514\uB3C4 \uB5A0\uC62C\uB9AC\uC9C0 \uBABB\uD569\uB2C8\uB2E4. \uADF8 \uC77C\uC744 \uC194\uC9C1\uD788 \uB9D0\uD558\uACE0 \uC131\uB839\uAED8 \uB3C4\uC6C0\uC744 \uCCAD\uD558\uC790 \uB9D0\uC774 \uD130\uC838 \uB098\uC640 \uB4E3\uB294 \uC774\uB4E4\uC758 \uB9C8\uC74C\uC744 \uC6C0\uC9C1\uC600\uC2B5\uB2C8\uB2E4. \uD131\uC744 \uAD38 \uAD50\uD669\uACFC \uC800\uB9C8\uB2E4 \uB2E4\uB978 \uC790\uC138\uB85C \uB4E3\uB294 \uCD94\uAE30\uACBD\uB4E4\uC758 \uD45C\uC815\uC744 \uC0B4\uD3B4\uBCF4\uC138\uC694. \uB465\uADFC \uCC9C\uC7A5\uC774 \uC788\uB294 \uBC29\uC758 \uAE4A\uC774\uB3C4 \uC798 \uB098\uD0C0\uB098 \uC788\uC2B5\uB2C8\uB2E4."),Te(18,"\uC544\uB97C \uD68C\uC758\uC5D0 \uB098\uD0C0\uB098\uB2E4","4,10",'\uC544\uB97C\uC5D0\uC11C \uC5F4\uB9B0 \uD615\uC81C\uB4E4\uC758 \uD68C\uC758\uC5D0\uC11C \uC548\uD1A0\uB2C8\uC624\uAC00 \uC2ED\uC790\uAC00 \uC704\uC5D0 \uC801\uD78C "\uC720\uB2E4\uC778\uC758 \uC655 \uB098\uC790\uB81B \uC608\uC218"\uB97C \uC8FC\uC81C\uB85C \uC124\uAD50\uD569\uB2C8\uB2E4. \uADF8\uB54C \uBAA8\uB0A0\uB3C4 \uD615\uC81C\uAC00 \uBB38 \uCABD\uC5D0\uC11C, \uBA40\uB9AC \uC788\uC5B4\uC57C \uD560 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uD314\uC744 \uC2ED\uC790\uAC00\uCC98\uB7FC \uBC8C\uB9AC\uACE0 \uD615\uC81C\uB4E4\uC744 \uCD95\uBCF5\uD558\uB294 \uBAA8\uC2B5\uC744 \uBD05\uB2C8\uB2E4. \uC67C\uCABD\uC5D0 \uC120 \uC774\uAC00 \uC548\uD1A0\uB2C8\uC624\uC774\uACE0, \uAC00\uC6B4\uB370 \uBB38\uC5D0 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC788\uC2B5\uB2C8\uB2E4.'),Te(19,"\uC624\uC0C1\uC744 \uBC1B\uB2E4","13,3","1224\uB144 \uC131 \uC2ED\uC790\uAC00 \uD604\uC591 \uCD95\uC77C \uBB34\uB835, \uB77C \uBCA0\uB974\uB098\uC0B0\uC5D0\uC11C \uAE30\uB3C4\uD558\uB358 \uD504\uB780\uCE58\uC2A4\uCF54\uC5D0\uAC8C \uC5EC\uC12F \uB0A0\uAC1C\uC758 \uC138\uB77C\uD54C\uC774 \uB0B4\uB824\uC635\uB2C8\uB2E4. \uADF8 \uB0A0\uAC1C \uC0AC\uC774\uC5D0 \uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2E0 \uBD84\uC774 \uACC4\uC168\uC2B5\uB2C8\uB2E4. \uAE30\uC068\uACFC \uC2AC\uD514\uC774 \uD568\uAED8 \uCC28\uC624\uB978 \uD658\uC2DC\uAC00 \uC0AC\uB77C\uC9C4 \uB4A4, \uADF8\uC758 \uC190\uACFC \uBC1C\uACFC \uC606\uAD6C\uB9AC\uC5D0 \uC0C1\uCC98\uAC00 \uB0A8\uC558\uC2B5\uB2C8\uB2E4. \uC624\uB978\uCABD \uC544\uB798\uC758 \uD615\uC81C\uB294 \uCC45\uC744 \uC77D\uB290\uB77C \uC774 \uC77C\uC744 \uC54C\uC544\uCC28\uB9AC\uC9C0 \uBABB\uD569\uB2C8\uB2E4."),Te(20,"\uC8FD\uC74C\uACFC \uC2B9\uCC9C","14,6","1226\uB144 10\uC6D4 3\uC77C \uC800\uB141, \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uD615\uC81C\uB4E4 \uACC1\uC5D0\uC11C \uC138\uC0C1\uC744 \uB5A0\uB0A9\uB2C8\uB2E4. \uD55C \uD615\uC81C\uB294 \uADF8\uC758 \uC601\uD63C\uC774 \uBE5B\uB098\uB294 \uBCC4\uCC98\uB7FC \uD770 \uAD6C\uB984\uC5D0 \uC2E4\uB824 \uD558\uB298\uB85C \uC624\uB974\uB294 \uAC83\uC744 \uBCF4\uC558\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uADF8\uB9BC\uC740 \uC138 \uCE35\uC785\uB2C8\uB2E4. \uC544\uB798\uC5D0 \uBAB8\uC744 \uB458\uB7EC\uC2FC \uD615\uC81C\uB4E4, \uAC00\uC6B4\uB370\uC5D0 \uC7A5\uB840\uB97C \uC9C0\uB0B4\uB294 \uC774\uB4E4, \uC704\uC5D0 \uC131\uC778\uC744 \uBAA8\uC2DC\uACE0 \uC624\uB974\uB294 \uCC9C\uC0AC\uB4E4\uC774 \uC788\uC2B5\uB2C8\uB2E4."),Te(21,"\uC544\uC6B0\uAD6C\uC2A4\uD2F0\uB178 \uD615\uC81C\uC640 \uC8FC\uAD50\uC5D0\uAC8C \uB098\uD0C0\uB098\uB2E4","14,6",'\uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uB5A0\uB098\uB358 \uB54C, \uBA3C \uB0A8\uCABD\uC5D0\uC11C \uC784\uC885\uC744 \uC55E\uB450\uACE0 \uB9D0\uB3C4 \uBABB \uD558\uB358 \uC544\uC6B0\uAD6C\uC2A4\uD2F0\uB178 \uD615\uC81C\uAC00 \uAC11\uC790\uAE30 "\uC0AC\uBD80\uB2D8, \uAE30\uB2E4\uB824 \uC8FC\uC2ED\uC2DC\uC624. \uC800\uB3C4 \uD568\uAED8 \uAC00\uACA0\uC2B5\uB2C8\uB2E4" \uD558\uACE0 \uC678\uCE5C \uB4A4 \uC228\uC744 \uAC70\uB461\uB2C8\uB2E4. \uC21C\uB840 \uC911\uC774\uB358 \uC544\uC2DC\uC2DC\uC758 \uC8FC\uAD50\uB3C4 \uAC19\uC740 \uBC24 \uC131\uC778\uC744 \uBCF4\uC558\uACE0, \uB3CC\uC544\uC640 \uB54C\uB97C \uB9DE\uCD94\uC5B4 \uBCF4\uB2C8 \uC77C\uCE58\uD588\uC2B5\uB2C8\uB2E4. \uADF8\uB9BC\uC5D0\uB294 \uB450 \uC0AC\uB78C\uC774 \uD55C \uD654\uBA74\uC5D0 \uB098\uB780\uD788 \uC788\uC2B5\uB2C8\uB2E4.'),Te(22,"\uC624\uC0C1\uC744 \uD655\uC778\uD558\uB2E4","15,4","\uC131\uC778\uC758 \uBAB8\uC744 \uBCF4\uB7EC \uC628 \uC0AC\uB78C\uB4E4 \uAC00\uC6B4\uB370 \uC608\uB85C\uB2C8\uBAA8\uB77C\uB294 \uD559\uC2DD \uC788\uB294 \uAE30\uC0AC\uAC00 \uC788\uC5C8\uC2B5\uB2C8\uB2E4. \uD1A0\uB9C8\uC2A4 \uC0AC\uB3C4\uCC98\uB7FC \uC758\uC2EC\uD558\uB358 \uADF8\uB294 \uD615\uC81C\uB4E4 \uC55E\uC5D0\uC11C \uC190\uACFC \uC606\uAD6C\uB9AC\uC758 \uC0C1\uCC98\uB97C \uC9C1\uC811 \uB9CC\uC838 \uBCF4\uACE0 \uBBFF\uAC8C \uB418\uC5C8\uACE0, \uB4A4\uC5D0 \uBCF5\uC74C\uC11C\uC5D0 \uC190\uC744 \uC5B9\uACE0 \uC99D\uC5B8\uD588\uC2B5\uB2C8\uB2E4. \uC704\uCABD \uB4E4\uBCF4\uC5D0\uB294 \uC131\uBAA8\uC790\uC640 \uC2ED\uC790\uAC00\uC640 \uB300\uCC9C\uC0AC\uC758 \uADF8\uB9BC\uC774 \uAC78\uB824 \uC788\uC5B4, \uB2F9\uC2DC \uC131\uB2F9 \uC548\uC774 \uC5B4\uB5A0\uD588\uB294\uC9C0 \uBCF4\uC5EC \uC90D\uB2C8\uB2E4."),Te(23,"\uD074\uB77C\uB77C\uC640 \uC790\uB9E4\uB4E4\uC758 \uC560\uB3C4","15,5","\uC131\uC778\uC758 \uBAB8\uC744 \uC544\uC2DC\uC2DC\uB85C \uC62E\uAE30\uB358 \uD589\uB82C\uC774 \uC0B0 \uB2E4\uBBF8\uC544\uB178\uC5D0 \uBA48\uCDA5\uB2C8\uB2E4. \uD074\uB77C\uB77C\uC640 \uC790\uB9E4\uB4E4\uC740 \uC624\uC0C1\uC774 \uC0C8\uACA8\uC9C4 \uBAB8\uC744 \uBCF4\uACE0 \uC785\uC744 \uB9DE\uCD94\uBA70 \uC791\uBCC4\uD569\uB2C8\uB2E4. \uC0AC\uB78C\uB4E4\uC740 \uB098\uBB47\uAC00\uC9C0\uC640 \uCD1B\uBD88\uC744 \uB4E4\uACE0 \uB178\uB798\uD588\uC2B5\uB2C8\uB2E4. \uC18C\uBC15\uD588\uB358 \uC0B0 \uB2E4\uBBF8\uC544\uB178\uAC00 \uADF8\uB9BC\uC5D0\uC11C\uB294 \uD654\uB824\uD55C \uB300\uB9AC\uC11D \uC131\uB2F9\uC73C\uB85C \uBC14\uB00C\uC5B4 \uC788\uACE0, \uB4A4\uC5D0\uC11C\uB294 \uD55C \uC544\uC774\uAC00 \uAC00\uC9C0\uB97C \uAEBE\uC73C\uB7EC \uB098\uBB34\uC5D0 \uC624\uB985\uB2C8\uB2E4."),Te(24,"\uC2DC\uC131","15,7","\uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uC798 \uC54C\uB358 \uADF8\uB808\uACE0\uB9AC\uC624 9\uC138 \uAD50\uD669\uC740 \uADF8\uC758 \uAE30\uC801\uB4E4\uC744 \uAE00\uB85C \uC801\uACE0 \uC99D\uC778\uC744 \uD1B5\uD574 \uC0B4\uD53C\uAC8C \uD569\uB2C8\uB2E4. \uCD94\uAE30\uACBD\uB4E4\uC774 \uBAA8\uB450 \uB3D9\uC758\uD558\uC790 1228\uB144 7\uC6D4 16\uC77C, \uC131\uC778\uC774 \uCC98\uC74C \uBB3B\uD614\uB358 \uC544\uC2DC\uC2DC\uC758 \uC131 \uC870\uB974\uC870 \uC131\uB2F9\uC5D0\uC11C \uADF8\uB97C \uC131\uC778\uC73C\uB85C \uC120\uD3EC\uD569\uB2C8\uB2E4. \uBCBD\uD654\uAC00 \uB9CE\uC774 \uB5A8\uC5B4\uC838 \uB098\uAC14\uC9C0\uB9CC, \uBAA8\uC5EC\uB4E0 \uC0AC\uB78C\uB4E4\uACFC \uC8FC\uAD50\uB4E4\uC758 \uBAA8\uC2B5\uC740 \uC544\uC9C1 \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4."),Te(25,"\uADF8\uB808\uACE0\uB9AC\uC624 9\uC138\uC758 \uAFC8","\uAE30\uC801 \uBAA8\uC74C 1,2","\uC2DC\uC131\uD558\uAE30 \uC804, \uAD50\uD669\uC758 \uB9C8\uC74C\uC5D0\uB294 \uC606\uAD6C\uB9AC \uC0C1\uCC98\uC5D0 \uB300\uD55C \uC758\uC2EC\uC774 \uC788\uC5C8\uC2B5\uB2C8\uB2E4. \uC5B4\uB290 \uB0A0 \uBC24 \uAFC8\uC5D0 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uB098\uD0C0\uB098 \uC624\uB978\uD314\uC744 \uB4E4\uC5B4 \uC0C1\uCC98\uB97C \uBCF4\uC774\uACE0, \uD750\uB974\uB294 \uD53C\uB97C \uC720\uB9AC\uADF8\uB987\uC5D0 \uBC1B\uAC8C \uD569\uB2C8\uB2E4. \uADF8 \uB4A4 \uAD50\uD669\uC740 \uC624\uC0C1\uC744 \uAD73\uAC8C \uBBFF\uACE0, \uC758\uC2EC\uD558\uB294 \uC774\uB4E4\uC744 \uB098\uBB34\uB790\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uCE68\uB300 \uACC1\uC5D0\uB294 \uC9C0\uD0A4\uB358 \uC774\uB4E4\uC774 \uC549\uC544 \uC788\uC2B5\uB2C8\uB2E4."),Te(26,"\uB808\uB9AC\uB2E4 \uC0AC\uB78C\uC744 \uACE0\uCE58\uB2E4","\uAE30\uC801 \uBAA8\uC74C 1,5","\uCE74\uD0C8\uB8E8\uB0D0\uC758 \uB808\uB9AC\uB2E4 \uADFC\uCC98\uC5D0 \uC0B4\uB358 \uC694\uD55C\uC740 \uB2E4\uB978 \uC0AC\uB78C\uC73C\uB85C \uC798\uBABB \uBCF4\uC5EC \uCE7C\uC5D0 \uCC14\uB9BD\uB2C8\uB2E4. \uC758\uC0AC\uB4E4\uB3C4 \uD3EC\uAE30\uD588\uC9C0\uB9CC \uADF8\uB294 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC774\uB984\uC744 \uACC4\uC18D \uBD88\uB800\uC2B5\uB2C8\uB2E4. \uC131\uC778\uC774 \uB098\uD0C0\uB098 \uBD95\uB300\uB97C \uD480\uACE0 \uC0C1\uCC98\uC5D0 \uC190\uC744 \uB300\uC790 \uC544\uD514\uC774 \uC0AC\uB77C\uC9D1\uB2C8\uB2E4. \uC774 \uC7A5\uBA74\uBD80\uD130 \uB05D\uAE4C\uC9C0\uB294 \uD754\uD788 \u300C\uC131\uB140 \uCCB4\uCE60\uB9AC\uC544\uC758 \uD654\uAC00\u300D \uC791\uD488\uC73C\uB85C \uBD05\uB2C8\uB2E4. \uC548\uB0B4\uC11C\uB294 \uB9C8\uC9C0\uB9C9 \uB2E4\uC12F \uC7A5\uBA74\uC744 \uADF8\uC758 \uAC83\uC73C\uB85C \uC801\uC2B5\uB2C8\uB2E4."),Te(27,"\uB418\uC0B4\uC544\uB098 \uACE0\uD574\uD55C \uC5EC\uC778","\uAE30\uC801 \uBAA8\uC74C 2,1","\uBCA0\uB124\uBCA4\uD1A0 \uADFC\uCC98\uC5D0\uC11C \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uACF5\uACBD\uD558\uB358 \uD55C \uC5EC\uC778\uC774 \uC8FD\uC2B5\uB2C8\uB2E4. \uC7A5\uB840 \uAE30\uB3C4\uB97C \uB4DC\uB9AC\uB294 \uB3D9\uC548 \uADF8\uAC00 \uC77C\uC5B4\uB098 \uC549\uC544 \uC0AC\uC81C\uC778 \uC0BC\uCD0C\uC744 \uBD80\uB974\uACE0, \uC228\uACA8 \uB454 \uC8C4\uB97C \uACE0\uBC31\uD55C \uB4A4 \uD3C9\uD654\uB86D\uAC8C \uB2E4\uC2DC \uB208\uC744 \uAC10\uC2B5\uB2C8\uB2E4. \uC131\uC778\uC758 \uAE30\uB3C4\uB85C \uB3CC\uC544\uC62C \uC218 \uC788\uC5C8\uB2E4\uB294 \uC774\uC57C\uAE30\uC785\uB2C8\uB2E4. \uC67C\uCABD \uC704\uC5D0\uC11C \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uADF8\uB9AC\uC2A4\uB3C4\uAED8 \uCCAD\uD558\uACE0, \uB9C8\uADC0\uB294 \uBE48\uC190\uC73C\uB85C \uCAD3\uACA8\uB0A9\uB2C8\uB2E4."),Te(28,"\uAC07\uD78C \uC774\uB97C \uD480\uC5B4 \uC8FC\uB2E4","\uAE30\uC801 \uBAA8\uC74C 5,4","\uC774\uB2E8\uC73C\uB85C \uACE0\uBC1C\uB418\uC5B4 \uD2F0\uBCFC\uB9AC \uC8FC\uAD50\uC758 \uC9C0\uD558 \uAC10\uC625\uC5D0 \uC1E0\uC0AC\uC2AC\uB85C \uBB36\uC778 \uC54C\uB9AC\uD398\uC758 \uBCA0\uB4DC\uB85C\uAC00, \uC131 \uD504\uB780\uCE58\uC2A4\uCF54 \uCD95\uC77C \uC804\uB0A0 \uADF8\uB987\uB41C \uBBFF\uC74C\uC744 \uBC84\uB9AC\uACE0 \uB3C4\uC6C0\uC744 \uCCAD\uD569\uB2C8\uB2E4. \uCD95\uC77C \uC800\uB141 \uC131\uC778\uC774 \uB4E4\uC5B4\uC640 \uC774\uB984\uC744 \uBD80\uB974\uC790 \uC0AC\uC2AC\uC774 \uBD80\uC11C\uC9D1\uB2C8\uB2E4. \uC8FC\uAD50\uB294 \uBB34\uB98E\uC744 \uAFC7\uACE0 \uD558\uB290\uB2D8\uC744 \uCC2C\uBBF8\uD569\uB2C8\uB2E4. \uC131\uC778\uC740 \uC704\uB85C \uB0A0\uC544\uC624\uB974\uACE0, \uB4A4\uC5D0\uB294 \uB85C\uB9C8\uC758 \uAE30\uB150 \uAE30\uB465\uC744 \uB2EE\uC740 \uD0D1\uC774 \uC11C \uC788\uC2B5\uB2C8\uB2E4."),["ot0",{t:"\uAD6C\uC57D\uC131\uACBD: \uCC3D\uC870",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC624\uB978\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 1\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uC138\uC0C1 \uCC3D\uC870\u300D\uC640 \u300C\uC544\uB2F4\uC758 \uCC3D\uC870\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uBC29\uC8FC\uB97C \uC9D3\uB294 \uB178\uC544\u300D\uC640 \u300C\uBC29\uC8FC\uC5D0 \uB4DC\uB294 \uB3D9\uBB3C\uB4E4\u300D\uC785\uB2C8\uB2E4. \uC57C\uCF54\uD3EC \uD1A0\uB9AC\uD2F0\uC640 \uADF8 \uC791\uC5C5\uC7A5\uC774 \uADF8\uB838\uC2B5\uB2C8\uB2E4. \u300C\uC544\uB2F4\uC758 \uCC3D\uC870\u300D\uC640 \u300C\uBC29\uC8FC\uC5D0 \uB4DC\uB294 \uB3D9\uBB3C\uB4E4\u300D\uC740 \uC4F8 \uC218 \uC788\uB294 \uC0AC\uC9C4\uC774 \uC5C6\uC5B4 \uBCBD\uB9CC \uB450\uC5C8\uC2B5\uB2C8\uB2E4.",img:"creation"}],["ot1",{t:"\uAD6C\uC57D\uC131\uACBD: \uD558\uC640\uC640 \uC544\uBE0C\uB77C\uD568",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC624\uB978\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 2\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uD558\uC640\uC758 \uCC3D\uC870\u300D\uC640 \u300C\uC6D0\uC8C4\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uC774\uC0AC\uC545\uC758 \uC81C\uC0AC\u300D\uC640 \u300C\uC544\uBE0C\uB77C\uD568\uC744 \uCC3E\uC740 \uCC9C\uC0AC\uB4E4\u300D\uC785\uB2C8\uB2E4. \u300C\uC6D0\uC8C4\u300D\uC640 \u300C\uC774\uC0AC\uC545\uC758 \uC81C\uC0AC\u300D\uB294 \uC61B \uD751\uBC31 \uC0AC\uC9C4\uC5D0 \uC0C9\uC870\uB97C \uC785\uD78C \uAC83\uC774\uB77C \uC0C9\uC740 \uC9D0\uC791\uC785\uB2C8\uB2E4. \u300C\uCC9C\uC0AC\uB4E4\u300D \uC790\uB9AC\uB294 \uBCBD\uB9CC \uB450\uC5C8\uC2B5\uB2C8\uB2E4.",img:"eve"}],["ot2",{t:"\uAD6C\uC57D\uC131\uACBD: \uB099\uC6D0 \uCD94\uBC29\uACFC \uC774\uC0AC\uC545",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC624\uB978\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 3\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uB099\uC6D0 \uCD94\uBC29\u300D\uACFC \u300C\uC544\uB2F4\uACFC \uD558\uC640\uC758 \uB178\uB3D9\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uC57C\uACF1\uC744 \uCD95\uBCF5\uD558\uB294 \uC774\uC0AC\uC545\u300D\uACFC \u300C\uC774\uC0AC\uC545 \uC55E\uC758 \uC5D0\uC0AC\uC6B0\u300D\uC785\uB2C8\uB2E4. \uC544\uB7AB\uB2E8\uC758 \uB450 \uC7A5\uBA74\uC740 \u300C\uC774\uC0AC\uC545\uC758 \uD654\uAC00\u300D\uAC00 \uADF8\uB838\uACE0, \uC785\uCCB4\uAC10\uACFC \uC0AC\uC2E4\uAC10\uC73C\uB85C \uC0C8\uB85C\uC6B4 \uC774\uD0C8\uB9AC\uC544 \uD68C\uD654\uC758 \uC2DC\uC791\uC744 \uC54C\uB9B0 \uC791\uD488\uC73C\uB85C \uAF3D\uD799\uB2C8\uB2E4.",img:"isaac2"}],["ot3",{t:"\uAD6C\uC57D\uC131\uACBD: \uCE74\uC778\uACFC \uC694\uC149",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC624\uB978\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 4\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uCE74\uC778\uACFC \uC544\uBCA8\uC758 \uC81C\uBB3C\u300D\uACFC \u300C\uC544\uBCA8\uC758 \uC8FD\uC74C\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uAD6C\uB369\uC774\uC5D0 \uB358\uC838\uC9C4 \uC694\uC149\u300D\uACFC \u300C\uC774\uC9D1\uD2B8\uC5D0\uC11C \uD615\uC81C\uB4E4\uC744 \uB9CC\uB09C \uC694\uC149\u300D\uC785\uB2C8\uB2E4. \uB5A8\uC5B4\uC838 \uB098\uAC04 \uACF3\uC774 \uB9CE\uC2B5\uB2C8\uB2E4. \uD751\uBC31 \uC0AC\uC9C4\uC5D0 \uC0C9\uC870\uB97C \uC785\uD78C \uAC83\uC774\uB77C \uC0C9\uC740 \uC9D0\uC791\uC785\uB2C8\uB2E4.",img:"upJos"}],["nt0",{t:"\uC2E0\uC57D\uC131\uACBD: \uCE74\uB098\uC758 \uD63C\uC778",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC67C\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 1\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uC8FC\uB2D8 \uD0C4\uC0DD \uC608\uACE0\u300D\uC640 \u300C\uB9C8\uB9AC\uC544\uC758 \uC5D8\uB9AC\uC0AC\uBCB3 \uBC29\uBB38\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uCE74\uB098\uC758 \uD63C\uC778 \uC794\uCE58\u300D\uC640 \u300C\uB77C\uC790\uB85C\uC758 \uBD80\uD65C\u300D\uC785\uB2C8\uB2E4. \u300C\uCE74\uB098\uC758 \uD63C\uC778 \uC794\uCE58\u300D \uB9D0\uACE0\uB294 \uC4F8 \uC218 \uC788\uB294 \uC0AC\uC9C4\uC774 \uC5C6\uC5B4 \uBCBD\uB9CC \uB450\uC5C8\uC2B5\uB2C8\uB2E4.",img:"cana"}],["nt1",{t:"\uC2E0\uC57D\uC131\uACBD: \uD0C4\uC0DD\uACFC \uC7A1\uD788\uC2EC",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC67C\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 2\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uC608\uC218\uB2D8\uC758 \uD0C4\uC0DD\u300D\uACFC \u300C\uB3D9\uBC29 \uBC15\uC0AC\uB4E4\uC758 \uACBD\uBC30\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uC7A1\uD788\uC2DC\uB294 \uC608\uC218\uB2D8\u300D\uACFC \u300C\uBE4C\uB77C\uB3C4 \uC55E\uC758 \uC608\uC218\uB2D8\u300D\uC785\uB2C8\uB2E4. \u300C\uC7A1\uD788\uC2DC\uB294 \uC608\uC218\uB2D8\u300D\uC744 \uADF8\uB9B0, \uC774\uB984\uC774 \uC804\uD574\uC9C0\uC9C0 \uC54A\uB294 \uD654\uAC00\uB97C \uC774 \uADF8\uB9BC\uC5D0\uC11C \uB530 \u300C\uC7A1\uD788\uC2EC\uC758 \uD654\uAC00\u300D\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4.",img:"upNat"}],["nt2",{t:"\uC2E0\uC57D\uC131\uACBD: \uC218\uB09C",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC67C\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 3\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uC131\uC804 \uBD09\uD5CC\u300D\uACFC \u300C\uC774\uC9D1\uD2B8 \uD53C\uC2E0\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uAC08\uBC14\uB9AC\uC544\uB85C \uAC00\uB294 \uAE38\u300D\uACFC \u300C\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2EC\u300D\uC785\uB2C8\uB2E4. \u300C\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2EC\u300D\uC740 \uC61B \uD751\uBC31 \uC0AC\uC9C4\uC5D0 \uC0C9\uC870\uB97C \uC785\uD78C \uAC83\uC774\uACE0, \uB098\uBA38\uC9C0\uB294 \uBCBD\uB9CC \uB450\uC5C8\uC2B5\uB2C8\uB2E4.",img:"upCru"}],["nt3",{t:"\uC2E0\uC57D\uC131\uACBD: \uC560\uB3C4\uC640 \uBD80\uD65C",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC67C\uCABD \uBCBD \uCC3D \uC591\uC606, \uC81C\uB300 \uCABD\uC5D0\uC11C 4\uBC88\uC9F8 \uCE78",d:"\uC717\uB2E8\uC740 \u300C\uC131\uC804\uC5D0\uC11C \uD559\uC790\uB4E4\uACFC \uD1A0\uB860\uD558\uC2DC\uB294 \uC608\uC218\uB2D8\u300D\uACFC \u300C\uC138\uB840\u300D, \uC544\uB7AB\uB2E8\uC740 \u300C\uC560\uB3C4\u300D\uC640 \u300C\uBB34\uB364\uC744 \uCC3E\uC740 \uC5EC\uC778\uB4E4\u300D\uC785\uB2C8\uB2E4. \u300C\uC560\uB3C4\u300D\uB294 \uC80A\uC740 \uC870\uD1A0\uC758 \uC19C\uC528\uB85C \uBCF4\uB294 \uC774\uAC00 \uB9CE\uC2B5\uB2C8\uB2E4. \uD751\uBC31 \uC0AC\uC9C4\uC5D0\uC11C \uC628 \uC7A5\uBA74\uC758 \uC0C9\uC740 \uC9D0\uC791\uC785\uB2C8\uB2E4.",img:"lament"}],["rose",{t:"\uC7A5\uBBF8\uCC3D\uACFC \uC815\uBA74 \uC548\uCABD \uBCBD",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC785\uAD6C \uC704",d:"\uC7A5\uBBF8\uCC3D \uC67C\uCABD\uC5D0 \u300C\uC131\uB839 \uAC15\uB9BC\u300D\uACFC \uBC14\uC624\uB85C \uC0AC\uB3C4, \uC624\uB978\uCABD\uC5D0 \u300C\uC8FC\uB2D8 \uC2B9\uCC9C\u300D\uACFC \uBCA0\uB4DC\uB85C \uC0AC\uB3C4\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uBB38 \uC704\uC5D0\uB294 \uC544\uAE30\uB97C \uC548\uACE0 \uC6C3\uC73C\uC2DC\uB294 \uC131\uBAA8 \uB9C8\uB9AC\uC544\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uC131\uBAA8 \uC591\uC606\uC758 \uC791\uC740 \uC6D0 \uC548\uC5D0\uB294 \uCC9C\uC0AC\uAC00 \uD55C \uBD84\uC529 \uC788\uC2B5\uB2C8\uB2E4. \uC7A5\uBBF8\uCC3D\uC740 \uAC00\uC6B4\uB370 \uC5F4\uB450 \uC78E, \uBCC4 \uBAA8\uC591 \uC5F4\uB124 \uAC1C, \uBC14\uAE65\uC758 \uAE34 \uC0B4\uB85C \uC774\uB8E8\uC5B4\uC838 \uC788\uACE0, \uC5EC\uAE30\uC11C\uB294 \uC0AC\uC9C4\uC744 \uBCF4\uACE0 \uC0C8\uB85C \uADF8\uB838\uC2B5\uB2C8\uB2E4.",img:"tMad"}],["evang",{t:"\uB124 \uBCF5\uC74C\uC0AC\uAC00\uC758 \uCC9C\uC7A5",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC911\uC559 \uC81C\uB300 \uC704",d:"\uCE58\uB9C8\uBD80\uC5D0\uAC00 \uADF8\uB9B0 \uB124 \uBCF5\uC74C\uC0AC\uAC00\uC785\uB2C8\uB2E4. 1997\uB144 9\uC6D4 26\uC77C \uC9C0\uC9C4 \uB54C \uB9C8\uD0DC\uC624 \uBD80\uBD84\uC774 \uBB34\uB108\uC838 \uB0B4\uB838\uACE0, \uC218\uB9CE\uC740 \uC870\uAC01\uC744 \uB9DE\uCD94\uB294 \uBCF5\uC6D0 \uC791\uC5C5\uC774 \uC774\uC5B4\uC84C\uC2B5\uB2C8\uB2E4.",img:"vEvang"}],["cimcru",{t:"\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2EC",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uC548\uB8CC\uC758 \uD770\uC0C9 \uB0A9\uC774 \uC0B0\uD654\uD574 \uBC1D\uC740 \uACF3\uC774 \uAC80\uAC8C \uBC14\uB00C\uC5B4, \uC9C0\uAE08\uC740 \uC0AC\uC9C4\uC758 \uC74C\uD654\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4. \uC2ED\uC790\uAC00 \uC544\uB798\uC5D0 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC5CE\uB4DC\uB824 \uC788\uC2B5\uB2C8\uB2E4.",img:"cimcru"}],["patmos",{t:"\uD30C\uD2B8\uBAA8\uC2A4\uC758 \uC694\uD55C",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uC694\uD55C \uBB35\uC2DC\uB85D \uC5F0\uC791\uC758 \uD55C \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC12C\uC5D0 \uC549\uC740 \uC694\uD55C\uC5D0\uAC8C \uCC9C\uC0AC\uAC00 \uD658\uC2DC\uB97C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4.",img:"patmos"}],["altU",{t:"\uC0C1\uBD80\uC131\uB2F9 \uC81C\uB300",s:"1253\uB144 \uCD95\uC131",d:"\uC778\uB178\uCCB8\uC2DC\uC624 4\uC138\uAC00 \uCD95\uC131\uD558\uC5EC \uC131\uBAA8 \uB9C8\uB9AC\uC544\uAED8 \uBD09\uD5CC\uD55C \uC81C\uB300\uC785\uB2C8\uB2E4. \uC2E0\uC790\uC11D \uCABD\uACFC \uC81C\uB300 \uB4A4\uCABD \uBAA8\uB450\uC5D0\uC11C \uBBF8\uC0AC\uB97C \uB4DC\uB9B4 \uC218 \uC788\uB294 \uAD50\uD669 \uC81C\uB300\uC774\uBA70, 1898\uB144\uC5D0 \uC9C0\uAE08 \uC790\uB9AC\uB85C \uC55E\uB2F9\uACA8\uC84C\uC2B5\uB2C8\uB2E4. \uC55E\uB4A4\uAC00 \uC0C9 \uB3CC\uC744 \uC9DC \uB9DE\uCD98 \uCF54\uC2A4\uB9C8\uD2F0 \uC7A5\uC2DD\uC73C\uB85C \uB36E\uC5EC \uC788\uC2B5\uB2C8\uB2E4."}],["cathedra",{t:"\uAD50\uD669\uC88C",s:"\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC81C\uB300 \uB4A4\uCABD \uD55C\uAC00\uC6B4\uB370",d:"\uBD89\uC740 \uB300\uB9AC\uC11D \uAE30\uB465 \uB450 \uAC1C\uAC00 \uC0BC\uAC01 \uC9C0\uBD95\uC744 \uBC1B\uCE69\uB2C8\uB2E4. \uD314\uAC78\uC774\uC5D0\uB294 \uC0AC\uC790\uAC00, \uBC1B\uCE68\uC5D0\uB294 \uC2DC\uD3B8 91\uD3B8\uC758 \uB3C5\uC0AC\uC640 \uC0AC\uC790\uC640 \uC6A9\uC774 \uC0C8\uACA8\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC591\uC606 \uC704\uC758 \uB450 \uC6D0\uC5D0\uB294 \uAC70\uB8E9\uD55C \uAD50\uD669\uB4E4\uC774 \uADF8\uB824\uC838 \uC788\uB294\uB370, \uC5EC\uAE30\uC11C\uB294 \uC5BC\uAD74\uC744 \uBE44\uC6CC \uB450\uC5C8\uC2B5\uB2C8\uB2E4."}],["coro",{t:"\uB098\uBB34 \uC131\uAC00\uB300\uC11D",s:"\uB3C4\uBA54\uB2C8\uCF54 \uC778\uB514\uBE44\uB2C8 \xB7 1501\uB144 \uC644\uC131",d:"\uC81C\uB300 \uB4A4\uCABD\uACFC \uC591\uCABD \uB0A0\uAC1C\uB97C \uB450\uB974\uB294 \uBC31\uC5EC \uC11D\uC758 \uD638\uB450\uB098\uBB34 \uC131\uAC00\uB300\uC11D\uC785\uB2C8\uB2E4. \uC0C9\uC774 \uB2E4\uB978 \uB098\uBB34\uB97C \uC9DC \uB9DE\uCD98 \uC0C1\uAC10\uC73C\uB85C \uD504\uB780\uCE58\uC2A4\uCE78 \uC778\uBB3C\uB4E4\uACFC \uBB38\uC774 \uC5F4\uB9B0 \uCC45\uC7A5 \uB4F1\uC744 \uC0C8\uACBC\uC2B5\uB2C8\uB2E4. \uC5EC\uAE30\uC11C\uB294 \uBAA8\uC591\uC744 \uB2E8\uC21C\uD558\uAC8C \uC62E\uACBC\uC2B5\uB2C8\uB2E4."}],["apTransito",{t:"\uC131\uBAA8\uC640 \uC0AC\uB3C4\uB4E4\uC758 \uC791\uBCC4",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC81C\uB300 \uB4A4\uCABD",d:"\uCE68\uC0C1\uC5D0 \uB204\uC6B0\uC2E0 \uC131\uBAA8 \uB9C8\uB9AC\uC544 \uACC1\uC5D0 \uC0AC\uB3C4\uB4E4\uC774 \uBAA8\uC5EC \uC791\uBCC4\uD569\uB2C8\uB2E4. \uBB3C\uAC10\uC774 \uBC14\uB798\uACE0 \uB5A8\uC5B4\uC838 \uC724\uACFD\uB9CC \uB0A8\uC740 \uACF3\uC774 \uB9CE\uC2B5\uB2C8\uB2E4.",img:"apTransito"}],["apDormitio",{t:"\uC131\uBAA8\uC758 \uC784\uC885",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC81C\uB300 \uB4A4\uCABD, \uAD50\uD669\uC88C \uC67C\uCABD",d:"\uADF8\uB9AC\uC2A4\uB3C4\uAED8\uC11C \uC131\uBAA8\uC758 \uC601\uD63C\uC744 \uBC1B\uC73C\uB7EC \uC624\uC2ED\uB2C8\uB2E4. \uB458\uB808\uC5D0 \uCC9C\uC0AC\uC640 \uC131\uC778\uB4E4\uC774 \uB298\uC5B4\uC11C \uC788\uC2B5\uB2C8\uB2E4.",img:"apDormitio"}],["apAssunta",{t:"\uC131\uBAA8 \uC2B9\uCC9C",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC81C\uB300 \uB4A4\uCABD, \uAD50\uD669\uC88C \uC624\uB978\uCABD",d:"\uCC9C\uC0AC\uB4E4\uC774 \uBC1B\uB4DC\uB294 \uBE5B \uBB34\uB9AC \uC548\uC5D0\uC11C \uC131\uBAA8\uAED8\uC11C \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uC5B4\uAE68\uC5D0 \uBA38\uB9AC\uB97C \uAE30\uB300\uC2ED\uB2C8\uB2E4.",img:"apAssunta"}],["apGloria",{t:"\uADF8\uB9AC\uC2A4\uB3C4\uC640 \uC131\uBAA8\uC758 \uC601\uAD11",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC81C\uB300 \uB4A4\uCABD",d:"\uADF8\uB9AC\uC2A4\uB3C4\uC640 \uB098\uB780\uD788 \uC625\uC88C\uC5D0 \uC549\uC73C\uC2E0 \uC131\uBAA8\uAED8\uC11C \uC67C\uCABD\uC758 \uC791\uC740 \uD615\uC81C\uB4E4\uC744 \uADF8\uB9AC\uC2A4\uB3C4\uAED8 \uB9E1\uAE30\uC2ED\uB2C8\uB2E4.",img:"apGloria"}],["trTro",{t:"\uC625\uC88C\uC758 \uD658\uC2DC",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uC694\uD55C \uBB35\uC2DC\uB85D\uC758 \uCCAB \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC77C\uACF1 \uBD09\uC778\uC758 \uCC45\uC774 \uB193\uC778 \uC625\uC88C\uB97C \uD0C0\uC6D0 \uBE5B\uC774 \uAC10\uC2F8\uACE0, \uCC9C\uC0AC\uC640 \uC131\uC778\uB4E4\uC774 \uADF8 \uB458\uB808\uB97C \uAC00\uB4DD \uBA54\uC6C1\uB2C8\uB2E4.",img:"trTro"}],["trAng",{t:"\uB124 \uBAA8\uD241\uC774\uC758 \uCC9C\uC0AC\uB4E4",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uC694\uD55C \uBB35\uC2DC\uB85D 7\uC7A5\uC758 \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uB124 \uCC9C\uC0AC\uAC00 \uB545\uC758 \uB124 \uBAA8\uD241\uC774\uC5D0 \uC11C\uC11C \uBC14\uB78C\uC744 \uBD99\uC7A1\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uB05D\uBCBD \uC138 \uC7A5\uBA74 \uAC00\uC6B4\uB370 \uD55C\uAC00\uC6B4\uB370\uC5D0 \uC788\uC2B5\uB2C8\uB2E4.",img:"trAngeli"}],["trCri",{t:"\uBB35\uC2DC\uB85D\uC758 \uADF8\uB9AC\uC2A4\uB3C4",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uC704\uCABD \uD0C0\uC6D0 \uBE5B \uC548\uC5D0 \uADF8\uB9AC\uC2A4\uB3C4\uAC00 \uC549\uC544 \uC788\uACE0, \uC67C\uCABD\uC758 \uCC9C\uC0AC\uB4E4\uC774 \uB098\uD314\uC744 \uBD91\uB2C8\uB2E4. \uADF8 \uC544\uB798 \uC81C\uB300 \uC55E\uC5D0 \uCC9C\uC0AC\uAC00 \uC788\uACE0, \uC0AC\uB78C\uB4E4\uC774 \uBB34\uB9AC \uC9C0\uC5B4 \uC6B0\uB7EC\uB7EC\uBD05\uB2C8\uB2E4.",img:"trCri"}],["trBab",{t:"\uBC14\uBE4C\uB860\uC758 \uBA78\uB9DD",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uAD50\uB9CC\uD55C \uB3C4\uC2DC\uAC00 \uBB34\uB108\uC838 \uB0B4\uB9BD\uB2C8\uB2E4. \uAE30\uC6B8\uC5B4\uC9C4 \uC9D1\uB4E4\uACFC \uC5F4\uB9B0 \uC131\uBB38, \uADF8 \uC55E\uC5D0 \uB098\uC628 \uC9D0\uC2B9\uB4E4\uC774 \uBCF4\uC785\uB2C8\uB2E4. \uAC00\uC6B4\uB370\uC758 \uD770 \uBD80\uBD84\uC740 \uADF8\uB9BC\uC774 \uB5A8\uC5B4\uC838 \uB098\uAC00 \uBCBD\uB3CC\uC774 \uB4DC\uB7EC\uB09C \uC790\uB9AC\uC785\uB2C8\uB2E4.",img:"trBab"}],["trPie",{t:"\uBCA0\uB4DC\uB85C\uAC00 \uB2E4\uB9AC \uC800\uB294 \uC774\uB97C \uACE0\uCE58\uB2E4",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uC131\uC804 \uBB38 \uC55E\uC5D0\uC11C \uAD6C\uAC78\uD558\uB358 \uC774\uB97C \uBCA0\uB4DC\uB85C\uAC00 \uC190\uC7A1\uC544 \uC77C\uC73C\uD0B5\uB2C8\uB2E4. \uC0AC\uB3C4\uD589\uC804 3\uC7A5\uC758 \uC774\uC57C\uAE30\uC785\uB2C8\uB2E4. \uB4A4\uC5D0\uB294 \uB465\uADFC \uC9C0\uBD95\uC758 \uC131\uC804\uC774 \uC11C \uC788\uC2B5\uB2C8\uB2E4.",img:"trPsto"}],["trMir",{t:"\uBCA0\uB4DC\uB85C\uAC00 \uBCD1\uB4E0 \uC774\uB4E4\uC744 \uACE0\uCE58\uB2E4",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uBCA0\uB4DC\uB85C\uAC00 \uBCD1\uC790\uC640 \uB9C8\uADC0 \uB4E4\uB9B0 \uC774\uB4E4\uC5D0\uAC8C \uC190\uC744 \uBED7\uC2B5\uB2C8\uB2E4. \uAE30\uB465\uC774 \uBE44\uD2C0\uB9B0 \uB2EB\uC9D1 \uC606\uC73C\uB85C \uCAD3\uACA8\uB09C \uB9C8\uADC0\uB4E4\uC774 \uB0A0\uC544\uAC11\uB2C8\uB2E4.",img:"trPmir"}],["trSim",{t:"\uC2DC\uBAAC \uB9C8\uAD6C\uC2A4\uC758 \uCD94\uB77D",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uD558\uB298\uC744 \uB0A0\uC544 \uBCF4\uC774\uB824\uACE0 \uB098\uBB34 \uD0D1\uC5D0\uC11C \uB6F0\uC5B4\uC624\uB978 \uB9C8\uC220\uC0AC \uC2DC\uBAAC\uC744 \uB9C8\uADC0\uB4E4\uC774 \uB5A0\uBC1B\uCE69\uB2C8\uB2E4. \uC544\uB798\uC5D0\uC11C \uBCA0\uB4DC\uB85C\uAC00 \uC190\uC744 \uB4E4\uC5B4 \uAE30\uB3C4\uD558\uACE0, \uACC1\uC5D0 \uBC14\uC624\uB85C\uAC00 \uBB34\uB98E\uC744 \uAFC7\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uC131\uACBD\uC5D0 \uC5C6\uB294 \uC61B \uC804\uC2B9\uC785\uB2C8\uB2E4.",img:"trSim"}],["trPau",{t:"\uBC14\uC624\uB85C\uC758 \uC21C\uAD50",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uC0B0\uACFC \uC0B0 \uC0AC\uC774\uC5D0\uC11C \uBCD1\uC0AC\uB4E4\uC774 \uBC14\uC624\uB85C\uB97C \uCC98\uD615\uD558\uB294 \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC544\uB798\uCABD\uC740 \uBB3C\uAC10\uC774 \uB9CE\uC774 \uB5A8\uC5B4\uC838 \uB098\uAC14\uC2B5\uB2C8\uB2E4.",img:"trPau"}],["cruR",{t:"\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2EC",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uB9DE\uC740\uD3B8 \uC67C\uCABD \uB0A0\uAC1C\uC758 \uC2ED\uC790\uAC00\uD615\uACFC \uC9DD\uC744 \uC774\uB8F9\uB2C8\uB2E4. \uB450 \uADF8\uB9BC\uC740 \uC800\uB9C8\uB2E4 \uC791\uC740 \uC81C\uB300 \uB4A4 \uBCBD\uC744 \uAC00\uB4DD \uCC44\uC6C1\uB2C8\uB2E4. \uC2AC\uD37C\uD558\uB294 \uCC9C\uC0AC\uB4E4\uC774 \uD558\uB298\uC744 \uB0A0\uACE0, \uC2ED\uC790\uAC00 \uC544\uB798\uC5D0\uB294 \uCC3D\uACFC \uAC08\uB300\uB97C \uB4E0 \uC774\uB4E4\uC774 \uC11C \uC788\uC2B5\uB2C8\uB2E4.",img:"crcR"}],["logN",{t:"\uC0AC\uB3C4\uB4E4\uC758 \uD68C\uB791",s:"\uC54C\uD504\uC2A4 \uBD81\uCABD\uC5D0\uC11C \uC628 \uD654\uAC00 \xB7 1260\uB144\uB300 \uD6C4\uBC18 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uBCBD \uB450\uAED8 \uC548\uC5D0 \uB0B8 \uC881\uC740 \uD1B5\uB85C\uC5D0 \uC138 \uC78E \uC544\uCE58 \uC5EC\uC12F \uCE78\uC774 \uC788\uACE0, \uC548\uCABD \uBCBD\uC5D0 \uC0AC\uB3C4\uB4E4\uC774 \uC591\uCABD\uC5D0 \uC5EC\uC12F\uC529 \uADF8\uB824\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC704\uCABD\uC758 \uBFB0\uC871\uD55C \uBC15\uACF5\uACFC \uC6D0 \uC548\uC758 \uCC9C\uC0AC\uAE4C\uC9C0 \uD504\uB791\uC2A4 \uACE0\uB515 \uAC74\uCD95\uC744 \uBD93\uC73C\uB85C \uD749\uB0B4 \uB0C8\uC2B5\uB2C8\uB2E4. \uC0C1\uBD80\uC131\uB2F9\uC758 \uBCBD\uD654\uB294 \uC5EC\uAE30\uC11C \uC2DC\uC791\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uADF8 \uC704\uB85C \uBB3C\uB7EC\uB09C \uBCBD\uC5D0\uB294 \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uBCC0\uBAA8\uC640 \uC625\uC88C\uC758 \uADF8\uB9AC\uC2A4\uB3C4\uAC00 \uC870\uAC01\uC870\uAC01 \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4."}],["logS",{t:"\uCC9C\uC0AC\uB4E4\uC758 \uD68C\uB791",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C",d:"\uC2ED\uC790\uAC00 \uBAA8\uC591 \uAC74\uBB3C\uC758 \uC67C\uCABD \uD314\uC778 \uC774\uACF3\uC740 \uCC9C\uC0AC\uB4E4\uC5D0\uAC8C \uBC14\uCE5C \uACF5\uAC04\uC785\uB2C8\uB2E4. \uD68C\uB791 \uC548\uC5D0\uB294 \uB0A0\uAC1C\uB97C \uC811\uC740 \uCC9C\uC0AC\uB4E4\uC774 \uC11C \uC788\uACE0, \uC81C\uB300 \uCABD \uBCBD\uC5D0\uB294 \uADF8\uB824\uC9C4 \uC544\uCE58\uB9C8\uB2E4 \uBC18\uC2E0\uC758 \uCC9C\uC0AC\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uADF8 \uC704 \uBCBD\uC5D0\uB294 \uBBF8\uCE74\uC5D8 \uB300\uCC9C\uC0AC\uAC00 \uC6A9\uACFC \uC2F8\uC6B0\uB294 \uC7A5\uBA74\uC774 \uD76C\uBBF8\uD558\uAC8C \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4."}],["coroF",{t:"\uC131\uAC00\uB300\uC11D\uC758 \uC778\uBB3C \uC0C1\uAC10",s:"\uB3C4\uBA54\uB2C8\uCF54 \uC778\uB514\uBE44\uB2C8 \xB7 1501\uB144 \uC644\uC131",d:"\uC81C\uB300 \uCABD \uC790\uB9AC\uC758 \uB4F1\uD310\uC5D0\uB294 \uC0C9\uC774 \uB2E4\uB978 \uB098\uBB34\uB97C \uC9DC \uB9DE\uCD94\uC5B4 \uD504\uB780\uCE58\uC2A4\uCE78 \uC778\uBB3C\uB4E4\uC744 \uC0C8\uACBC\uC2B5\uB2C8\uB2E4. \uB05D\uBCBD \uC790\uB9AC\uC758 \uB4F1\uD310\uC740 \uBB34\uB2AC\uC640 \uBB38\uC0B4\uC785\uB2C8\uB2E4. \uC5EC\uAE30 \uBCF4\uC774\uB294 \uC5EC\uC12F \uC778\uBB3C\uC740 \uBD84\uC704\uAE30\uB9CC \uC62E\uAE34 \uAC83\uC73C\uB85C, \uC2E4\uC81C \uC5B4\uB290 \uBD84\uC758 \uCD08\uC0C1\uC740 \uC544\uB2D9\uB2C8\uB2E4."}],["trCro",{t:"\uBCA0\uB4DC\uB85C \uC0AC\uB3C4\uC758 \uC21C\uAD50",s:"\uCE58\uB9C8\uBD80\uC5D0 \xB7 \uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C",d:"\uBCA0\uB4DC\uB85C\uAC00 \uAC70\uAFB8\uB85C \uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD799\uB2C8\uB2E4. \uC591\uC606\uC758 \uBFB0\uC871\uD55C \uAC74\uBB3C\uC740 \uB85C\uB9C8\uB97C \uB098\uD0C0\uB0C5\uB2C8\uB2E4.",img:"trPcro"}],["altL",{t:"\uD558\uBD80\uC131\uB2F9 \uC911\uC559 \uC81C\uB300",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364 \uBC14\uB85C \uC704 \xB7 1253\uB144 \uCD95\uC131",d:"\uC791\uC740 \uAE30\uB465\uC774 \uBC1B\uCE58\uB294 \uC138\uC78E \uC544\uCE58\uAC00 \uC18D\uC758 \uB124\uBAA8\uB09C \uB3CC\uC744 \uB450\uB985\uB2C8\uB2E4. \uC544\uCE58 \uC704\uB294 \uCF54\uC2A4\uB9C8\uD2F0 \uBAA8\uC790\uC774\uD06C\uB85C \uAFB8\uBA84\uACE0, \uC544\uCE58\uB9C8\uB2E4 \uD478\uB978 \uC720\uB9AC \uB4F1\uC774 \uAC78\uB824 \uC788\uC2B5\uB2C8\uB2E4. \uC81C\uB300 \uB2E8 \uC55E\uC758 \uC791\uC740 \uCC3D\uC0B4\uC740 \uC608\uBD80\uD130 \uBB34\uB364\uC5D0 \uB4F1\uBD88\uC744 \uBC1D\uD788\uB358 \uAD6C\uBA4D\uC785\uB2C8\uB2E4."}],["sermei",{t:"\uCD5C\uD6C4\uC758 \uC2EC\uD310",s:"\uCCB4\uC0AC\uB808 \uC138\uB974\uBA54\uC774 \xB7 1623\uB144",d:"\uD558\uBD80\uC131\uB2F9 \uC81C\uB300 \uB4A4\uCABD\uC758 \uB465\uADFC \uCC9C\uC7A5\uC744 \uB36E\uC740 \uBCBD\uD654\uC785\uB2C8\uB2E4. \uBBF8\uC644\uC131\uC73C\uB85C \uB0A8\uC544 \uC788\uB358 14\uC138\uAE30 \uCD08\uC758 \uBCBD\uD654 \uC790\uB9AC\uC5D0 \uC0C8\uB85C \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uBD80\uD65C\uD558\uC2E0 \uADF8\uB9AC\uC2A4\uB3C4 \uC544\uB798\uB85C \uB098\uD314 \uBD80\uB294 \uCC9C\uC0AC\uB4E4\uC774 \uC788\uACE0, \uC67C\uCABD\uC5D0\uB294 \uAD6C\uC6D0\uBC1B\uC740 \uC774\uB4E4\uC774, \uC624\uB978\uCABD\uC5D0\uB294 \uBC8C\uBC1B\uB294 \uC774\uB4E4\uC774 \uBCF4\uC785\uB2C8\uB2E4.",img:"sermei"}],["coroL",{t:"\uD558\uBD80\uC131\uB2F9 \uC131\uAC00\uB300\uC11D",s:"1471\uB144",d:"\uC81C\uB300 \uB4A4\uB97C \uBC18\uC6D0\uC73C\uB85C \uB450\uB978 \uB098\uBB34 \uC131\uAC00\uB300\uC11D\uC785\uB2C8\uB2E4. \uC790\uB9AC\uB9C8\uB2E4 \uC78E \uBB34\uB2AC\uB97C \uC0C8\uAE34 \uB124\uBAA8 \uD310\uC774 \uBD99\uC5B4 \uC788\uACE0, \uC591 \uB05D \uD310\uC5D0\uB294 \uAF43\uBCD1\uACFC \uC7A5\uBBF8\uCC3D \uBB34\uB2AC\uAC00 \uC788\uC2B5\uB2C8\uB2E4."}],["crossL",{t:"\uCC44\uC0C9 \uC2ED\uC790\uAC00",s:"\uD558\uBD80\uC131\uB2F9 \uC81C\uB300 \uC704",d:"\uC81C\uB300 \uB4A4 \uC544\uCE58\uC5D0 \uB9E4\uB2EC\uB9B0 \uCC44\uC0C9 \uB098\uBB34 \uC2ED\uC790\uAC00\uC785\uB2C8\uB2E4. \uB9CC\uB4E0 \uC774\uC640 \uC2DC\uAE30\uB294 \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4."}],["vele",{t:"\uB124 \uD3ED\uC758 \uCC9C\uC7A5\uD654",s:"\uC21C\uB840\uC790\uC758 \uC774\uC57C\uAE30 \xB7 \uD558\uBD80\uC131\uB2F9 \uC911\uC559 \uC81C\uB300 \uC704",d:`\uCCAD\uBE48, \uC815\uACB0, \uC21C\uBA85\uC758 \uC6B0\uC758\uD654\uC640 \u300C\uC601\uAD11\uC758 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\u300D\uC785\uB2C8\uB2E4. \uC870\uD1A0 \uACF5\uBC29\uACFC \uADF8 \uC8FC\uBCC0 \uD654\uAC00\uC758 \uC791\uD488\uC73C\uB85C \uBD05\uB2C8\uB2E4. \uC138 \uD3ED\uC740 \uC800\uB9C8\uB2E4 \uAC00\uC6B4\uB370\uC5D0 \uB355\uC744 \uB450\uACE0, \uD55C\uCABD\uC5D0\uB294 \uADF8 \uB355\uC744 \uB530\uB974\uB294 \uC774\uB4E4\uC744, \uB2E4\uB978 \uCABD\uC5D0\uB294 \uBB3C\uB7EC\uB098\uB294 \uC545\uC2B5\uC744 \uADF8\uB838\uC2B5\uB2C8\uB2E4.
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

\uC815\uBB38\uC73C\uB85C \uB4E4\uC5B4\uC640 \uCC98\uC74C \uB9CC\uB098\uB294, \uBCBD\uC5D0 \uC595\uAC8C \uD310 \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uC790\uC138\uD55C \uBAA8\uC2B5\uC740 \uD655\uC778\uD558\uC9C0 \uBABB\uD574 \uC790\uB9AC\uB9CC \uB098\uD0C0\uB0C8\uC2B5\uB2C8\uB2E4.`}],["door",{t:"\uD558\uBD80\uC131\uB2F9 \uC815\uBB38",s:"\uC544\uB798 \uAD11\uC7A5 \uCABD \uC785\uAD6C",d:"\uC21C\uB840\uC790\uB4E4\uC774 \uD558\uBD80\uC131\uB2F9\uC73C\uB85C \uB4E4\uC5B4\uC624\uB294 \uC30D\uBB38\uC785\uB2C8\uB2E4. \uC5B4\uB461\uACE0 \uB0AE\uC740 \uC544\uB798\uCE35\uC740 \uD68C\uAC1C\uD558\uB294 \uC0B6\uC744, \uBC1D\uACE0 \uB192\uC740 \uC704\uCE35\uC740 \uC601\uAD11\uC744 \uB098\uD0C0\uB0B8\uB2E4\uACE0 \uD480\uC774\uD569\uB2C8\uB2E4. \uC774 \uD504\uB85C\uADF8\uB7A8\uC5D0\uC11C\uB294 \uC131\uB2F9 \uC548\uB9CC \uB458\uB7EC\uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4."}],["down",{t:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364\uC73C\uB85C \uB0B4\uB824\uAC00\uB294 \uACC4\uB2E8",s:"\uD558\uBD80\uC131\uB2F9 \uC2E0\uC790\uC11D \uC911\uAC04",d:"\uC55E\uC73C\uB85C \uAC78\uC5B4\uAC00\uBA74 \uC9C0\uD558 \uBB34\uB364\uC73C\uB85C \uB0B4\uB824\uAC11\uB2C8\uB2E4."}],["up",{t:"\uC0C1\uBD80\uC131\uB2F9\uC73C\uB85C \uC62C\uB77C\uAC00\uB294 \uACC4\uB2E8",s:"\uD558\uBD80\uC131\uB2F9 \uC591\uCABD \uB0A0\uAC1C",d:"\uC81C\uB300 \uC606\uC5D0\uC11C \uBC14\uAE65\uCABD\uC73C\uB85C \uC624\uB974\uB294 \uB3CC\uACC4\uB2E8\uC785\uB2C8\uB2E4. \uB09C\uAC04\uC758 \uB3CC\uD310\uC5D0\uB294 \uBA38\uB9AC\uAC00 \uB465\uADFC \uAD6C\uBA4D\uC774 \uC904\uC9C0\uC5B4 \uB6AB\uB824 \uC788\uC2B5\uB2C8\uB2E4. \uCE35\uACC4\uCC38\uC758 \uBB38\uC73C\uB85C \uB4E4\uC5B4\uAC00 \uACC4\uC18D \uC62C\uB77C\uAC00\uBA74 \uC0C1\uBD80\uC131\uB2F9\uC758 \uB0A0\uAC1C\uC5D0 \uB2FF\uC2B5\uB2C8\uB2E4."}],["downU",{t:"\uD558\uBD80\uC131\uB2F9\uC73C\uB85C \uB0B4\uB824\uAC00\uB294 \uACC4\uB2E8",s:"\uC0C1\uBD80\uC131\uB2F9 \uC591\uCABD \uB0A0\uAC1C",d:"\uBB38\uC73C\uB85C \uB4E4\uC5B4\uAC00 \uB0B4\uB824\uAC00\uB2E4 \uCE35\uACC4\uCC38\uC5D0\uC11C \uBC14\uAE65\uCABD\uC73C\uB85C \uB3CC\uC544 \uB05D\uAE4C\uC9C0 \uB0B4\uB824\uAC00\uBA74, \uD558\uBD80\uC131\uB2F9 \uB0A0\uAC1C\uC758 \uB3CC\uACC4\uB2E8 \uC704\uB85C \uB098\uC635\uB2C8\uB2E4."}],["tomb",{t:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364",s:"\uD558\uBD80\uC131\uB2F9 \uC911\uC559 \uC81C\uB300 \uBC14\uB85C \uC544\uB798",d:"1230\uB144 5\uC6D4 \uC131\uC778\uC758 \uC720\uD574\uB97C \uC131 \uC870\uB974\uC870 \uC131\uB2F9\uC5D0\uC11C \uC774\uACF3\uC73C\uB85C \uC62E\uACBC\uC2B5\uB2C8\uB2E4. \uB3C4\uB09C\uC744 \uC5FC\uB824\uD55C \uC5D8\uB9AC\uC544 \uD615\uC81C\uAC00 \uAE4A\uC774 \uAC10\uCD94\uC5B4 \uBB3B\uC740 \uB4A4\uB85C \uC790\uB9AC\uAC00 \uCC28\uCE30 \uC78A\uD614\uACE0, 1818\uB144 12\uC6D4\uC5D0 52\uC77C \uB3D9\uC548 \uB545\uC744 \uD310 \uB05D\uC5D0 \uC1E0\uCC3D\uC0B4\uC5D0 \uC2F8\uC778 \uB3CC\uAD00\uC744 \uCC3E\uC558\uC2B5\uB2C8\uB2E4. 1820\uB144 \uBE44\uC624 7\uC138 \uAD50\uD669\uC774 \uC131\uC778\uC758 \uC720\uD574\uC784\uC744 \uD655\uC778\uD588\uC2B5\uB2C8\uB2E4. \uAC00\uC6B4\uB370 \uB3CC\uAE30\uB465\uC740 \uBC14\uC704\uB97C \uB2E4\uB4EC\uC740 \uAC83\uC73C\uB85C, 13\uC138\uAE30\uC758 \uC1E0\uB9C9\uB300\uAC00 \uAC10\uC2FC \uB3CC\uAD00\uC744 \uADF8\uB300\uB85C \uBC1B\uCE58\uACE0 \uC788\uC2B5\uB2C8\uB2E4. 1978\uB144\uC5D0 \uC720\uD574\uB97C \uB2E4\uC2DC \uC0B4\uD53C\uACE0 \uBCF4\uC874 \uCC98\uB9AC\uB97C \uD55C \uB4A4 \uB3CC\uAD00\uC5D0 \uB3C4\uB85C \uBAA8\uC168\uC2B5\uB2C8\uB2E4. \uC7A0\uC2DC \uBA38\uBB3C\uB7EC \uAE30\uB3C4\uD574 \uBCF4\uC138\uC694."}],["cript",{t:"\uBB34\uB364 \uACBD\uB2F9",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364 \xB7 \uC6B0\uACE0 \uD0C0\uB974\uD0A4 \xB7 1925~1932\uB144",d:"\uCC98\uC74C\uC5D0\uB294 \uC21C\uB840\uC790\uAC00 \uB0B4\uB824\uC62C \uC218 \uC788\uB294 \uACBD\uB2F9\uC774 \uC5C6\uC5C8\uC2B5\uB2C8\uB2E4. \uBB34\uB364\uC744 \uCC3E\uC740 \uB4A4 \uD30C\uC2A4\uCFE0\uC54C\uB808 \uBCA8\uB9AC\uAC00 \uC2E0\uACE0\uC804 \uC591\uC2DD\uC73C\uB85C \uC9C0\uD558 \uACBD\uB2F9\uC744 \uC9C0\uC5B4 1824\uB144\uC5D0 \uB9C8\uCCE4\uC9C0\uB9CC, \uC131\uB2F9\uACFC \uC5B4\uC6B8\uB9AC\uC9C0 \uC54A\uB294\uB2E4\uB294 \uB9D0\uC774 \uC774\uC5B4\uC84C\uC2B5\uB2C8\uB2E4. \uADF8\uB798\uC11C \uD0C0\uB974\uD0A4\uAC00 \uAFB8\uBC08\uC744 \uAC77\uC5B4 \uB0B4\uACE0 \uAC70\uCE5C \uB3CC\uB9CC \uB0A8\uAE34 \uC9C0\uAE08\uC758 \uBAA8\uC2B5\uC73C\uB85C \uACE0\uCCE4\uC2B5\uB2C8\uB2E4. \uAC00\uC6B4\uB370 \uC131\uC778\uC758 \uBB34\uB364\uC774 \uC788\uACE0, \uB124 \uBAA8\uD241\uC774\uC5D0\uB294 \uCCAB \uB3D9\uB8CC \uB124 \uC0AC\uB78C\uC774, \uACC4\uB2E8\uC774 \uB9CC\uB098\uB294 \uB9DE\uC740\uD3B8\uC5D0\uB294 \uC57C\uACE0\uBC14 \uBD80\uC778\uC774 \uC7A0\uB4E4\uC5B4 \uC788\uC2B5\uB2C8\uB2E4."}],["criptB",{t:"\uBB34\uB364 \uB4A4\uCABD",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364 \xB7 \uC81C\uB300 \uB4A4",d:"\uC21C\uB840\uC790\uB4E4\uC740 \uC81C\uB300 \uC55E\uC5D0\uC11C \uAE30\uB3C4\uD55C \uB4A4 \uB3CC\uAE30\uB465\uC744 \uD55C \uBC14\uD034 \uB3CC\uBA70, \uB4A4\uCABD\uC758 \uB0AE\uC740 \uB2E8\uC5D0 \uBB34\uB98E\uC744 \uAFC7\uAE30\uB3C4 \uD569\uB2C8\uB2E4. \uC591\uCABD \uBAA8\uD241\uC774\uC758 \uCC3D\uC0B4 \uC548\uC5D0 \uB9DB\uC138\uC624 \uD615\uC81C\uC640 \uC548\uC824\uB85C \uD615\uC81C\uAC00 \uC7A0\uB4E4\uC5B4 \uC788\uC2B5\uB2C8\uB2E4. \uBB38 \uB108\uBA38\uC758 \uC791\uC740 \uBC29\uC740 \uD3C9\uBA74\uB3C4\uC5D0\uC11C\uB9CC \uD655\uC778\uD574 \uB2EB\uC544 \uB450\uC5C8\uC2B5\uB2C8\uB2E4."}],["votive",{t:"\uC774\uD0C8\uB9AC\uC544 \uAD6D\uBBFC\uC758 \uB4F1",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364",d:"\uD574\uB9C8\uB2E4 10\uC6D4 4\uC77C \uCD95\uC77C\uC774\uBA74 \uC774\uD0C8\uB9AC\uC544\uC758 \uD55C \uC9C0\uBC29\uC774 \uCC28\uB840\uB85C \uB3CC\uC544\uAC00\uBA70 \uC774 \uB4F1\uC5D0 \uAE30\uB984\uC744 \uBC14\uCE69\uB2C8\uB2E4. \uB4F1\uC5D0\uB294 \uB2E8\uD14C\uC758 \u300C\uC2E0\uACE1\u300D \uCC9C\uAD6D\uD3B8 26\uACE1\uC5D0\uC11C \uB530\uC628 \uAE00\uC774 \uC788\uB294\uB370, \uC790\uC2E0\uC758 \uBE5B\uC740 \uADF8\uBD84 \uBE5B\uC758 \uD55C \uC904\uAE30\uC77C \uBFD0\uC774\uB77C\uB294 \uB73B\uC785\uB2C8\uB2E4."}],["leone",{t:"\uB808\uC624 \uD615\uC81C\uC758 \uBB34\uB364",s:"\uCCAB \uB3D9\uB8CC \xB7 1271\uB144 \uC120\uC885 \xB7 \uC81C\uB300\uB97C \uBC14\uB77C\uBCFC \uB54C \uC55E \uC67C\uCABD",d:"\uC131\uC778\uC758 \uACE0\uD574 \uC0AC\uC81C\uC774\uC790 \uBE44\uC11C\uC600\uB358 \uD615\uC81C\uC785\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uADF8\uC758 \uB9D1\uC740 \uB9C8\uC74C\uC744 \uC544\uAEF4 \u300C\uD558\uB290\uB2D8\uC758 \uC5B4\uB9B0\uC591\u300D\uC774\uB77C\uACE0 \uBD88\uB800\uC2B5\uB2C8\uB2E4. 1224\uB144 \uB77C \uBCA0\uB974\uB098\uC0B0\uC5D0\uC11C \uD568\uAED8 \uC9C0\uB0C8\uACE0, \uB9C8\uC74C\uC774 \uD798\uB4E4\uB358 \uB54C\uC5D0 \uC131\uC778\uC774 \uC190\uC218 \uC368 \uC900 \uAC15\uBCF5 \uCABD\uC9C0\uB97C \uD3C9\uC0DD \uD488\uACE0 \uB2E4\uB154\uC2B5\uB2C8\uB2E4. \uADF8 \uCABD\uC9C0\uAC00 \uC9C0\uAE08\uB3C4 \uC774 \uB300\uC131\uB2F9\uC5D0 \uC788\uC2B5\uB2C8\uB2E4."}],["rufino",{t:"\uB8E8\uD53C\uB178 \uD615\uC81C\uC758 \uBB34\uB364",s:"\uCCAB \uB3D9\uB8CC \xB7 1270\uB144 \uC120\uC885 \xB7 \uC81C\uB300\uB97C \uBC14\uB77C\uBCFC \uB54C \uC55E \uC624\uB978\uCABD",d:"\uC544\uC2DC\uC2DC\uC758 \uADC0\uC871\uC73C\uB85C \uC131\uB140 \uD074\uB77C\uB77C\uC758 \uC0AC\uCD0C\uC785\uB2C8\uB2E4. \uB9D0\uC218\uAC00 \uC801\uACE0 \uB298 \uAE30\uB3C4\uC5D0 \uC7A0\uACA8 \uC788\uB358 \uD615\uC81C\uB85C, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uADF8\uB97C \uB450\uACE0 \uC0B4\uC544 \uC788\uC744 \uB54C \uC774\uBBF8 \uD558\uB298\uC5D0\uC11C \uC131\uC778\uC774 \uB41C \uC0AC\uB78C\uC774\uB77C\uACE0 \uD588\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uB808\uC624, \uC548\uC824\uB85C \uD615\uC81C\uC640 \uD568\uAED8 \uC2A4\uC2B9\uC5D0 \uB300\uD55C \uAE30\uC5B5\uC744 \uBAA8\uC544 \uC804\uD588\uC2B5\uB2C8\uB2E4. \uCC3D\uC0B4\uC758 \uBA85\uD328\uC5D0\uB294 \uC120\uC885\uD55C \uD574\uAC00 1249\uB144\uC73C\uB85C \uBCF4\uC774\uB294\uB370, \uC21C\uB840 \uC548\uB0B4\uC11C\uB294 1270\uB144\uC73C\uB85C \uC801\uACE0 \uC788\uC2B5\uB2C8\uB2E4."}],["angelo",{t:"\uC548\uC824\uB85C \uD615\uC81C\uC758 \uBB34\uB364",s:"\uCCAB \uB3D9\uB8CC \xB7 1258\uB144 \uC120\uC885 \xB7 \uC81C\uB300\uB97C \uBC14\uB77C\uBCFC \uB54C \uB4A4 \uC624\uB978\uCABD",d:"\uC548\uC824\uB85C \uD0C4\uD06C\uB808\uB514\uB294 \uAE30\uC0AC \uCD9C\uC2E0\uC73C\uB85C \uCCAB \uB3D9\uB8CC\uAC00 \uB41C \uC0AC\uB78C\uC785\uB2C8\uB2E4. \uD615\uC81C\uB4E4\uC740 \uADF8\uC758 \uC608\uC758 \uBC14\uB984\uACFC \uB2E4\uC815\uD568\uC744 \uBCF8\uBC1B\uC744 \uC810\uC73C\uB85C \uAF3D\uC558\uC2B5\uB2C8\uB2E4. \uC131\uC778\uC774 \uC228\uC744 \uAC70\uB450\uAE30 \uC804 \uB808\uC624 \uD615\uC81C\uC640 \uD568\uAED8 \u300C\uD0DC\uC591\uC758 \uCC2C\uAC00\u300D\uB97C \uBD88\uB7EC \uB4DC\uB838\uB2E4\uACE0 \uD569\uB2C8\uB2E4."}],["masseo",{t:"\uB9DB\uC138\uC624 \uD615\uC81C\uC758 \uBB34\uB364",s:"\uCCAB \uB3D9\uB8CC \xB7 1280\uB144 \uC120\uC885 \xB7 \uC81C\uB300\uB97C \uBC14\uB77C\uBCFC \uB54C \uB4A4 \uC67C\uCABD",d:"\uD0A4\uAC00 \uD06C\uACE0 \uB9D0\uC19C\uC528\uAC00 \uC88B\uC558\uB358 \uB9C8\uB9AC\uB0D0\uB178\uC758 \uB9DB\uC138\uC624\uC785\uB2C8\uB2E4. \u300C\uC65C \uC628 \uC138\uC0C1\uC774 \uB2F9\uC2E0\uC744 \uB530\uB985\uB2C8\uAE4C\u300D \uD558\uACE0 \uBB3B\uC790, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uD558\uB290\uB2D8\uAED8\uC11C \uC790\uAE30\uBCF4\uB2E4 \uB354 \uBABB\uB09C \uC0AC\uB78C\uC744 \uCC3E\uC9C0 \uBABB\uD558\uC168\uAE30 \uB54C\uBB38\uC774\uB77C\uACE0 \uB2F5\uD588\uB2E4\uACE0 \u300C\uC794\uAF43\uC1A1\uC774\u300D\uB294 \uC804\uD569\uB2C8\uB2E4. \uB124 \uC0AC\uB78C \uAC00\uC6B4\uB370 \uAC00\uC7A5 \uC624\uB798 \uC0B4\uC558\uC2B5\uB2C8\uB2E4."}],["jacopa",{t:"\uC57C\uACE0\uBC14 \uBD80\uC778\uC758 \uBB34\uB364",s:"\uC57C\uCF54\uD30C \uB370\uC774 \uC138\uD14C\uC194\uB9AC \xB7 1239\uB144 \uC120\uC885 \xB7 \uACC4\uB2E8\uC774 \uB9CC\uB098\uB294 \uACF3",d:"\uB85C\uB9C8\uC758 \uADC0\uBD80\uC778\uC785\uB2C8\uB2E4. \uD68C\uADDC \uC778\uC900\uC744 \uCCAD\uD558\uB7EC \uB85C\uB9C8\uC5D0 \uC628 \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uB3C4\uC6B4 \uB4A4\uB85C \uBC97\uC774 \uB418\uC5C8\uACE0, \uC131\uC778\uC740 \uBD80\uC778\uC744 \u300C\uC57C\uACE0\uBC14 \uD615\uC81C\u300D\uB77C\uACE0 \uBD88\uB800\uC2B5\uB2C8\uB2E4. \uC784\uC885 \uB54C \uC218\uC758\uB85C \uC4F8 \uCC9C\uACFC \uCD08\uB97C \uAC00\uC9C0\uACE0 \uC640 \uACC1\uC744 \uC9C0\uCF30\uC2B5\uB2C8\uB2E4. \uCC3D\uC0B4\uC758 \uBA85\uD328\uC5D0\uB294 \u300C\uB85C\uB9C8\uC758 \uADC0\uBD80\uC778, \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uC9C0\uADF9\uD788 \uACF5\uACBD\uD55C \uC774\u300D\uB77C\uACE0 \uC801\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uCC3D\uC0B4 \uB108\uBA38 \uB3CC\uC5D0\uB294 \u300C\uAC70\uB8E9\uD558\uACE0 \uACE0\uADC0\uD55C \uB85C\uB9C8 \uC5EC\uC778 \uC57C\uACE0\uBC14\uAC00 \uC5EC\uAE30 \uC7A0\uB4E4\uB2E4\u300D\uB77C\uB294 \uB77C\uD2F4\uC5B4 \uAE00\uC774 \uC788\uACE0, \uADF8 \uC704 \uAD6C\uB9AC \uD568\uC5D0 \uC720\uACE8\uC774 \uBAA8\uC154\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uD558\uBD80\uC131\uB2F9 \uC67C\uCABD\uC5D0 \uC788\uB358 \uBB34\uB364\uC744 1932\uB144\uC5D0 \uC774\uACF3\uC73C\uB85C \uC62E\uACBC\uC2B5\uB2C8\uB2E4."}]]);function gu({cam:i,canvas:t,poi:e,me:n,INFO:s,cur:r,pick:o,gw:a=1}){let l=document.querySelector("#marks"),c=document.querySelector("#hud"),h=6,m=[],f=document.querySelector("#card"),g=!0,x=[0,0,1,1],M=null,p=0,d=new Map,E=220,I=260;for(let w=0;w<h;w++){let u=document.createElement("button");u.className="mk",u.tabIndex=-1,u.innerHTML="<i></i><span></span>",u.hidden=!0,u.onclick=b=>{b.stopPropagation(),u._q&&o(u._q),u.blur()},l.append(u),m.push({b:u,k:null})}let A=()=>{let w=t.getBoundingClientRect(),u=c.getBoundingClientRect();x=[w.left-u.left,w.top-u.top,w.width,w.height,u.width,u.height];let b=f.getBoundingClientRect();M=b.width?[b.left-u.left,b.top-u.top,b.right-u.left,b.bottom-u.top]:null};addEventListener("resize",()=>{p=0});function P(){if(!g||c.hidden)return;p++%12===0&&A();let w=performance.now(),u=Math.min(devicePixelRatio||1,3),b=L=>(Math.round(L*u)/u).toFixed(2),B=i.matrixWorldInverse.elements,U=i.projectionMatrix.elements,[z,Y,F,W,J,et]=x,X=Math.min(J,et)<520,it=[],K=i.position.x,rt=i.position.y,Et=i.position.z;for(let L of e){let ot=L.p[0]-K,wt=L.p[1]-rt,Ct=L.p[2]-Et,mt=Math.hypot(ot,Ct),Ht=(L.r||12)*1.2,re=d.get(L),Ot=re?1.08:1;if(mt>Ht*Ot||Math.abs(wt)>(L.up?16:4.5)*Ot||L.n[1]===0&&ot*L.n[0]+Ct*L.n[2]>(re?.25:0))continue;let[Kt,ve,se]=L.p,Ie=B[0]*Kt+B[4]*ve+B[8]*se+B[12],we=B[1]*Kt+B[5]*ve+B[9]*se+B[13],Ee=B[2]*Kt+B[6]*ve+B[10]*se+B[14];if(Ee>-.4)continue;let ce=U[0]*Ie/-Ee,Ke=U[5]*we/-Ee;if(Math.abs(ce)>(re?1:.95)||Math.abs(Ke)>(re?.99:.94))continue;let Le=L.k===r();it.push({q:L,x:z+(ce+1)/2*F,y:Y+(1-Ke)/2*W,h:mt,near:mt<Ht/1.2*(re&&re.l?1.08:1),a:Le,o:re,s:(Le?-9:0)-(re?.55:0)-(L.gate?.7:0)+Math.hypot(ce,Ke)+mt/Ht*.7})}it.sort((L,ot)=>L.s-ot.s);let bt=[];for(let L of it){if(bt.length>=(X?4:h))break;let ot=L.o?6:16,wt=L.o?2:14;if(M&&L.x>M[0]-ot&&L.x<M[2]+ot&&L.y>M[1]-ot&&L.y<M[3]+ot||L.x<wt||L.y<wt||L.x>J-wt||L.y>et-wt||bt.some(Kt=>Kt.q.k===L.q.k||Math.hypot(Kt.x-L.x,Kt.y-L.y)<(L.q.gate||Kt.q.gate?30:44)-(L.o&&Kt.o?10:0)))continue;let Ct=s[L.q.k]?L.q.gate?L.q.name.length*18*a+38:Math.max(L.q.story?120*a:0,s[L.q.k].t.length*15*a+34):0;if(!Ct)continue;L.lx=Ct+12>J?J/2:Math.max(Ct/2+6,Math.min(J-Ct/2-6,L.x));let mt=L.o&&L.o.l,Ht=mt?-4:6,re=!!((L.near||L.a||L.q.gate||!bt.length||mt&&bt.length<2)&&!(M&&L.lx+Ct/2+Ht>M[0]&&L.lx-Ct/2-Ht<M[2]&&L.y+48+Ht>M[1]&&L.y+24-Ht<M[3])&&!bt.some(Kt=>Kt.l&&Math.abs(Kt.y-L.y)<(Kt.q.story||L.q.story?52:34)+Ht&&Math.abs(Kt.lx-L.lx)<(Kt.w+Ct)/2+Ht));L.w=Ct;let Ot=L.o||{l:re,t:w,since:w};re===Ot.l?Ot.t=w:w-Ot.t>(re?I:E)&&(Ot.l=re,Ot.t=w),L.l=Ot.l,L.st=Ot,bt.push(L)}d.clear();for(let L of bt)d.set(L.q,L.st);let ie=[];for(let L of m){let ot=bt.find(wt=>wt.q===L.b._q&&!wt.e);ot?ot.e=L:ie.push(L)}for(let L of bt)L.e||(L.e=ie.pop());for(let L of ie)L.k!==null&&(L.k=null,L.b.hidden=!0,L.b._q=null);for(let L of bt){let{b:ot}=L.e;ot._q!==L.q&&(L.e.k=L.q.k,ot._g=!!L.q.gate,ot.classList.toggle("gate",ot._g),ot.classList.toggle("story",!!L.q.story),ot.querySelector("span").dataset.c=L.q.story||"",ot.querySelector("span").textContent=L.q.name||s[L.q.k].t,ot.setAttribute("aria-label",s[L.q.k].t+" \uD574\uC124 \uBCF4\uAE30")),ot._q=L.q,ot.hidden=!1,ot.classList.toggle("on",L.a),ot.classList.toggle("name",L.l);let wt=`translate3d(${b(L.x)}px,${b(L.y)}px,0)`,Ct=`translate3d(calc(-50% + ${b(L.lx-L.x)}px),0,0)`;ot._T!==wt&&(ot.style.transform=ot._T=wt),ot._D!==Ct&&(ot.lastChild.style.transform=ot._D=Ct)}}return{draw:P,toggle(){return g=!g,l.hidden=!g,g}}}function xu(i,t,e,n=3){let s=(p,d,E,I)=>{let A=i.createBiquadFilter();return A.type=p,A.frequency.value=d,E&&(A.gain.value=E),I&&(A.Q.value=I),A},r=p=>{let d=i.createGain();return d.gain.value=p,d},o=[s("highpass",130,0,.6),s("peaking",320,-2,.9),s("peaking",2700,-7,.8),s("highshelf",4200,-9),s("lowpass",5200,0,.5)],a=t;for(let p of o)a.connect(p),a=p;let l=i.sampleRate,c=4.6,h=Math.round(l*c),m=i.createBuffer(2,h,l);for(let p=0;p<2;p++){let d=m.getChannelData(p),E=0;for(let I=0;I<h;I++){let A=I/l,P=Math.min(1,.42*Math.exp(-A*.9)+.05);E+=(Math.random()*2-1-E)*P,d[I]=E*Math.exp(-6.9*A/c)*Math.min(1,A/.05)*(1+.9*A)}}let f=i.createDelay(.2),g=i.createConvolver(),x=r(.5),M=r(.62);f.delayTime.value=.045,g.buffer=m,n&1&&a.connect(x),x.connect(e),n&2&&a.connect(f),f.connect(g),g.connect(M),M.connect(e)}function _u({btn:i,load:t,label:e}){let n=!0,s=null,r,o,a=null,l=null,c=null,h=0,m=!1;try{n=localStorage.getItem("music")!=="off"}catch{}let f=()=>{i.setAttribute("aria-pressed",n),e(i,n)};function g(){if(clearTimeout(h),!n||!a||l)return;if(c){try{c.stop()}catch{}c=null}let d=l=s.createBufferSource();d.buffer=a,d.connect(o),d.onended=()=>{l===d&&(l=null,h=setTimeout(g,12*1e3))},d.start()}let x=(d,E)=>{let I=r.gain,A=s.currentTime;I.cancelScheduledValues(A),I.setValueAtTime(I.value,A),I.linearRampToValueAtTime(d,A+E)};async function M(d){if(s=s||d,!(!s||!n||m)){if(r||(r=s.createGain(),r.gain.value=0,r.connect(s.destination),o=s.createGain(),xu(s,o,r)),!a){m=!0;try{a=await s.decodeAudioData(await t())}catch{}m=!1}a&&n&&(g(),x(.105,4))}}function p(d){n=!n;try{localStorage.setItem("music",n?"on":"off")}catch{}if(f(),n)M(d);else if(r){clearTimeout(h),x(0,1.2);let E=l;l=null,E&&(c=E,E.stop(s.currentTime+1.3))}}return f(),{start:M,toggle:p,chapel:xu,VOL:.105,get buf(){return a},get state(){return{on:n,playing:!!l,gain:r?r.gain.value:0,len:a?a.duration:0,ctx:s?s.state:null}}}}var hi=(i,t,e,n,s,r,o)=>({k:i,name:t,lv:"L",box:e,chapel:1,gate:{k:i,name:t,p:n,n:s,r,gate:1,to:o}}),Ba=(i,t,e,n)=>[t>0?7.35:-n,t>0?n:-7.35,e-3.5,e+3.5],fc=[hi("nicola","\uC131 \uB2C8\uCF5C\uB77C\uC624 \uACBD\uB2F9",[14.9,22,-3.3,3.3],[15,3.35,0],[-1,0,0],11,[16.7,0,21,2.4,0]),hi("sgiov","\uC138\uB840\uC790 \uC131 \uC694\uD55C \uACBD\uB2F9",[-22,-14.9,-3.3,3.3],[-15,3.35,0],[1,0,0],11,[-16.9,0,-21,2.4,0]),hi("ch_madd","\uB9C8\uB9AC\uC544 \uB9C9\uB2EC\uB808\uB098 \uACBD\uB2F9",Ba("",1,12,14.8),[7,3.3,12],[-1,0,0],21,[9.2,12,14.6,2.6,12]),hi("ch_anto","\uD30C\uB3C4\uBC14\uC758 \uC131 \uC548\uD1A0\uB2C8\uC624 \uACBD\uB2F9",Ba("",1,23,14.8),[7,3.3,23],[-1,0,0],21,[9.2,23,14.6,2.6,23]),hi("ch_ludo","\uC131 \uB8E8\uB3C4\uBE44\uCF54 \uACBD\uB2F9",Ba("",1,34,14.8),[7,3.3,34],[-1,0,0],21,[9.2,34,14.6,2.6,34]),hi("martin","\uC131 \uB9C8\uB974\uD2F0\uB178 \uACBD\uB2F9",Ba("",-1,34,15.5),[-7,3.3,34],[1,0,0],21,[-9.6,34,-14.6,2.8,34]),hi("ch_x","\uC131 \uBCA0\uB4DC\uB85C \uB370 \uC54C\uCE78\uD0C0\uB77C \uACBD\uB2F9",[-12.5,-7.35,20.5,25.4],[-7,3.3,23],[1,0,0],21,[-9,23,-12,2.4,23]),hi("cath","\uC131\uB140 \uCE74\uD0C0\uB9AC\uB098 \uACBD\uB2F9",[18.95,27,41.7,48.3],[19,3.4,45],[-1,0,0],17,[20.4,45,26,2.4,45]),hi("abate","\uC131 \uC548\uD1A0\uB2C8\uC624 \uC544\uBE60\uC2A4 \uACBD\uB2F9",[9.8,16.2,50.45,58],[13,3.4,50.5],[0,0,-1],12,[13,52,13,2.4,57]),hi("sebast","\uC131 \uC138\uBC14\uC2A4\uD2F0\uC544\uB178 \uACBD\uB2F9",[-12.2,-9.2,39.4,41.6],[-10.7,3.2,39.5],[0,0,1],8,[-10.7,41.2,-10.7,2,39.4]),{k:"p_link",name:"\uACBD\uB2F9\uC744 \uC787\uB294 \uD1B5\uB85C",lv:"L",box:[7.5,15,6.9,31]},{k:"p_tR",name:"\uC624\uB978\uCABD \uB0A0\uAC1C",lv:"L",box:[7,15,-6.6,6.9]},{k:"p_tL",name:"\uC67C\uCABD \uB0A0\uAC1C",lv:"L",box:[-15,-7,-6.6,6.9]},{k:"p_cross",name:"\uC911\uC559 \uC81C\uB300",lv:"L",box:[-7,7,-6.2,6.5]},{k:"p_apse",name:"\uC131\uAC00\uB300\uC11D",lv:"L",box:[-7,7,-16,-6.2]},{k:"p_nave",name:"\uC2E0\uC790\uC11D",lv:"L",box:[-7,7,6.5,39.5]},{k:"p_nar",name:"\uC785\uAD6C \uCABD \uB113\uC740 \uBC29",lv:"L",box:[-19,19,39.5,50.6]},{k:"p_uapse",name:"\uC81C\uB300 \uB4A4\uCABD",lv:"U",box:[-7,7,-16,-6.2]},{k:"p_ucross",name:"\uC911\uC559 \uC81C\uB300",lv:"U",box:[-7,7,-6.2,6.5]},{k:"p_utR",name:"\uC624\uB978\uCABD \uB0A0\uAC1C",lv:"U",box:[7,16,-6.6,6.6]},{k:"p_utL",name:"\uC67C\uCABD \uB0A0\uAC1C",lv:"U",box:[-16,-7,-6.6,6.6]},{k:"p_unave",name:"\uC2E0\uC790\uC11D",lv:"U",box:[-7,7,6.5,51]}],uc={p_nar:["\uC785\uAD6C \uCABD \uB113\uC740 \uBC29","\uC544\uB798 \uAD11\uC7A5\uC758 \uC815\uBB38\uC73C\uB85C \uB4E4\uC5B4\uC624\uBA74 \uCC98\uC74C \uB9CC\uB098\uB294 \uACF3\uC785\uB2C8\uB2E4. \uC2E0\uC790\uC11D\uC774 \uC788\uB294 \uAE34 \uACF5\uAC04\uACFC \uC9C1\uAC01\uC73C\uB85C \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4. \uC815\uBB38 \uB9DE\uC740\uD3B8 \uB05D\uC5D0\uB294 \uC131\uB140 \uCE74\uD0C0\uB9AC\uB098 \uACBD\uB2F9\uC774, \uADF8 \uC624\uB978\uD3B8\uC5D0\uB294 \uC131 \uC548\uD1A0\uB2C8\uC624 \uC544\uBE60\uC2A4 \uACBD\uB2F9\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uBCBD\uC744 \uB530\uB77C \uCCB4\uB974\uD0A4 \uAC00\uBB38\uC758 \uBB34\uB364, \uB124\uD53C\uC2A4 \uBC1C\uCF54\uB2C8, \uBE0C\uB9AC\uC5D4\uC758 \uC694\uD55C\uC73C\uB85C \uC804\uD558\uB294 \uBB34\uB364\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4."],p_nave:["\uD558\uBD80\uC131\uB2F9 \uC2E0\uC790\uC11D","\uC81C\uB300\uB85C \uC774\uC5B4\uC9C0\uB294 \uAE34 \uBC29\uC785\uB2C8\uB2E4. \uB0AE\uACE0 \uAD75\uC740 \uC544\uCE58\uAC00 \uC774\uC5B4\uC838 \uC5B4\uB461\uACE0 \uACE0\uC694\uD569\uB2C8\uB2E4. \uC591\uC606 \uBCBD\uC5D0\uB294 \uC774 \uB300\uC131\uB2F9\uC5D0\uC11C \uAC00\uC7A5 \uC624\uB798\uB41C \uBCBD\uD654\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uD55C\uCABD\uC740 \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uC218\uB09C, \uB9DE\uC740\uCABD\uC740 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC0DD\uC560\uC785\uB2C8\uB2E4. \uB098\uC911\uC5D0 \uBCBD\uC744 \uB6AB\uC5B4 \uACBD\uB2F9\uC744 \uB0B4\uBA74\uC11C \uADF8\uB9BC\uC774 \uC798\uB824 \uB098\uAC00 \uC77C\uBD80\uB9CC \uB0A8\uC558\uC2B5\uB2C8\uB2E4. \uC81C\uB300\uB97C \uBC14\uB77C\uBCFC \uB54C \uC624\uB978\uCABD\uC5D0 \uACBD\uB2F9\uC774 \uC14B, \uC67C\uCABD\uC5D0 \uB458 \uC788\uC2B5\uB2C8\uB2E4. \uC2E0\uC790\uB4E4\uC774 \uC549\uB294 \uC774 \uAE34 \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC2E0\uB791(\u8EAB\u5ECA)\uC774\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."],p_link:["\uACBD\uB2F9\uC744 \uC787\uB294 \uD1B5\uB85C","\uC624\uB978\uCABD \uC138 \uACBD\uB2F9\uC740 \uBCBD\uC5D0 \uB6AB\uB9B0 \uB0AE\uC740 \uD1B5\uB85C\uB85C \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uC2E0\uC790\uC11D\uC73C\uB85C \uB098\uAC00\uC9C0 \uC54A\uACE0\uB3C4 \uACBD\uB2F9\uC5D0\uC11C \uACBD\uB2F9\uC73C\uB85C, \uB2E4\uC2DC \uC624\uB978\uCABD \uB0A0\uAC1C\uB85C \uAC08 \uC218 \uC788\uC2B5\uB2C8\uB2E4."],p_cross:["\uD558\uBD80\uC131\uB2F9 \uC911\uC559 \uC81C\uB300","\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364 \uBC14\uB85C \uC704\uC5D0 \uB193\uC778 \uC81C\uB300\uB85C, 1253\uB144\uC5D0 \uCD95\uC131\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uACE0\uAC1C\uB97C \uB4E4\uBA74 \uCC9C\uC7A5\uC5D0 \uB124 \uD3ED\uC758 \uADF8\uB9BC\uC774 \uBCF4\uC785\uB2C8\uB2E4. \uCCAD\uBE48\uACFC \uC815\uACB0\uACFC \uC21C\uBA85, \uADF8\uB9AC\uACE0 \uC601\uAD11 \uC18D\uC758 \uD504\uB780\uCE58\uC2A4\uCF54\uC785\uB2C8\uB2E4. \uC591\uC606\uC740 \uB450 \uB0A0\uAC1C\uB85C \uC774\uC5B4\uC9D1\uB2C8\uB2E4."],p_apse:["\uD558\uBD80\uC131\uB2F9 \uC131\uAC00\uB300\uC11D","1471\uB144\uC5D0 \uB9CC\uB4E0 \uB098\uBB34 \uC131\uAC00\uB300\uC11D\uC774 \uB465\uADFC \uBCBD\uC744 \uB530\uB77C \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4. \uADF8 \uC704\uC758 \u300C\uCD5C\uD6C4\uC758 \uC2EC\uD310\u300D\uC740 1623\uB144 \uCCB4\uC0AC\uB808 \uC138\uB974\uBA54\uC774\uAC00 \uADF8\uB838\uC2B5\uB2C8\uB2E4."],p_tR:["\uD558\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C","\uC870\uD1A0\uC640 \uC81C\uC790\uB4E4\uC774 \uC608\uC218\uB2D8\uC758 \uC5B4\uB9B0 \uC2DC\uC808\uACFC \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uAE30\uC801\uC744 \uADF8\uB9B0 \uACF3\uC785\uB2C8\uB2E4. \uBCBD \uC544\uB798\uCABD\uC5D0\uB294 \uCE58\uB9C8\uBD80\uC5D0\uAC00 \uADF8\uB9B0 \uC131\uBAA8\uC790\uC640 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC788\uACE0, \uADF8 \uC544\uB798\uC5D0 \uCD08\uAE30 \uB3D9\uB8CC \uB2E4\uC12F \uBD84\uC774 \uBB3B\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uB05D\uC5D0\uB294 \uC131 \uB2C8\uCF5C\uB77C\uC624 \uACBD\uB2F9\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uB3CC\uACC4\uB2E8\uC740 \uC0C1\uBD80\uC131\uB2F9\uC73C\uB85C \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uC2ED\uC790\uAC00 \uBAA8\uC591 \uAC74\uBB3C\uC758 \uD314\uC5D0 \uD574\uB2F9\uD558\uB294 \uC774 \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC218\uB791(\u8896\u5ECA)\uC774\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."],p_tL:["\uD558\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C","\uD53C\uC5D0\uD2B8\uB85C \uB85C\uB80C\uCCB4\uD2F0\uAC00 \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uC218\uB09C\uC744 \uADF8\uB9B0 \uACF3\uC785\uB2C8\uB2E4. \uAC00\uC7A5 \uD070 \uADF8\uB9BC\uC740 \u300C\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2EC\u300D\uC774\uACE0, \uADF8 \uC544\uB798\uCABD\uC5D0\uB294 \uC131\uBAA8\uC790\uC640 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54, \uC131 \uC694\uD55C\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uB05D\uC5D0\uB294 \uC138\uB840\uC790 \uC131 \uC694\uD55C \uACBD\uB2F9\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC2ED\uC790\uAC00 \uBAA8\uC591 \uAC74\uBB3C\uC758 \uD314\uC5D0 \uD574\uB2F9\uD558\uB294 \uC774 \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC218\uB791(\u8896\u5ECA)\uC774\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."],p_unave:["\uC0C1\uBD80\uC131\uB2F9 \uC2E0\uC790\uC11D","\uB192\uC740 \uCC3D\uC73C\uB85C \uBE5B\uC774 \uC3DF\uC544\uC9C0\uB294 \uBC1D\uC740 \uBC29\uC785\uB2C8\uB2E4. \uBCBD \uC544\uB798\uCABD\uC5D0\uB294 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC0DD\uC560 \uC2A4\uBB3C\uC5EC\uB35F \uC7A5\uBA74\uC774 \uC785\uAD6C \uCABD\uC73C\uB85C \uAC14\uB2E4\uAC00 \uB418\uB3CC\uC544\uC624\uBA70 \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uADF8 \uC704 \uCC3D \uC591\uC606\uC5D0\uB294 \uAD6C\uC57D\uACFC \uC2E0\uC57D \uC774\uC57C\uAE30\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uC2E0\uC790\uB4E4\uC774 \uC549\uB294 \uC774 \uAE34 \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC2E0\uB791(\u8EAB\u5ECA)\uC774\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."],p_ucross:["\uC0C1\uBD80\uC131\uB2F9 \uC911\uC559 \uC81C\uB300","\uC2E0\uC790\uC11D\uACFC \uB450 \uB0A0\uAC1C\uAC00 \uB9CC\uB098\uB294 \uC790\uB9AC\uC785\uB2C8\uB2E4. \uCC9C\uC7A5\uC5D0\uB294 \uB124 \uBCF5\uC74C\uC0AC\uAC00\uAC00 \uADF8\uB824\uC838 \uC788\uC2B5\uB2C8\uB2E4. 1997\uB144 \uC9C0\uC9C4 \uB54C \uCC9C\uC7A5 \uC77C\uBD80\uAC00 \uBB34\uB108\uC84C\uB2E4\uAC00 \uBCF5\uC6D0\uB418\uC5C8\uC2B5\uB2C8\uB2E4."],p_uapse:["\uC0C1\uBD80\uC131\uB2F9 \uC81C\uB300 \uB4A4\uCABD","\uAC00\uC6B4\uB370\uC5D0 \uAD50\uD669\uC88C\uAC00 \uC788\uACE0, \uC591\uC606\uC73C\uB85C \uB098\uBB34 \uC131\uAC00\uB300\uC11D\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uBCBD\uC5D0\uB294 \uCE58\uB9C8\uBD80\uC5D0\uAC00 \uADF8\uB9B0 \uC131\uBAA8\uB2D8\uC758 \uB9C8\uC9C0\uB9C9 \uB0A0\uB4E4\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uBB3C\uAC10 \uC18D\uC758 \uB0A9\uC774 \uAC80\uAC8C \uBCC0\uD574 \uBC1D\uACE0 \uC5B4\uB450\uC6B4 \uACF3\uC774 \uB4A4\uBC14\uB010 \uB4EF \uBCF4\uC785\uB2C8\uB2E4. \uC81C\uB300 \uB4A4\uC758 \uC774 \uB465\uADFC \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC571\uC2A4\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."],p_utR:["\uC0C1\uBD80\uC131\uB2F9 \uC624\uB978\uCABD \uB0A0\uAC1C","\uBCA0\uB4DC\uB85C\uC640 \uBC14\uC624\uB85C \uC0AC\uB3C4\uC758 \uC774\uC57C\uAE30\uAC00 \uADF8\uB824\uC9C4 \uACF3\uC785\uB2C8\uB2E4. \uADF8\uB9BC\uC774 \uB9CE\uC774 \uBC14\uB798\uACE0 \uB5A8\uC5B4\uC838 \uB098\uAC14\uB294\uB370, \uC774\uAC83\uC774 \uC9C0\uAE08\uC758 \uC2E4\uC81C \uBAA8\uC2B5\uC785\uB2C8\uB2E4. \uC704\uCABD\uC5D0\uB294 \uC0AC\uB3C4\uB4E4\uC774 \uC11C \uC788\uB294 \uD68C\uB791\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC2ED\uC790\uAC00 \uBAA8\uC591 \uAC74\uBB3C\uC758 \uD314\uC5D0 \uD574\uB2F9\uD558\uB294 \uC774 \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC218\uB791(\u8896\u5ECA)\uC774\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."],p_utL:["\uC0C1\uBD80\uC131\uB2F9 \uC67C\uCABD \uB0A0\uAC1C","\uCE58\uB9C8\uBD80\uC5D0\uAC00 \uADF8\uB9B0 \uBB35\uC2DC\uB85D \uC7A5\uBA74\uB4E4\uACFC \u300C\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2EC\u300D\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uBB3C\uAC10\uC774 \uBCC0\uD574 \uD751\uBC31 \uC0AC\uC9C4\uC758 \uC6D0\uD310\uCC98\uB7FC \uBCF4\uC785\uB2C8\uB2E4. \uC704\uCABD\uC5D0\uB294 \uCC9C\uC0AC\uB4E4\uC774 \uC11C \uC788\uB294 \uD68C\uB791\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC2ED\uC790\uAC00 \uBAA8\uC591 \uAC74\uBB3C\uC758 \uD314\uC5D0 \uD574\uB2F9\uD558\uB294 \uC774 \uACF5\uAC04\uC744 \uAC74\uCD95\uC5D0\uC11C\uB294 \uC218\uB791(\u8896\u5ECA)\uC774\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4."]};for(let i of fc)uc[i.k]&&(Hi[i.k]={t:uc[i.k][0],s:i.lv==="U"?"\uC0C1\uBD80\uC131\uB2F9":"\uD558\uBD80\uC131\uB2F9",d:uc[i.k][1]});var vu=fc.filter(i=>i.gate).map(i=>i.gate),r1=(i,t,e)=>{let n=Math.abs(t-11)<.8?"U":t>-.4&&t<3.2?"L":null;return n&&fc.find(s=>s.lv===n&&i>=s.box[0]&&i<=s.box[1]&&e>=s.box[2]&&e<=s.box[3])||null};function yu({me:i,NAME:t,zone:e,show:n,hold:s,busy:r,compact:o,pinned:a}){let l=document.querySelector("#where"),c=l.querySelector("b"),h=l.querySelector("i"),m=new Set,f,g=null,x=0,M=0;return l.onclick=()=>{g&&(n(g.k,!0),s(15e3),M=a())},()=>{let p=e(),d=p==="U"||p==="L"||p==="S"?r1(i.x,i.y,i.z):null,E=p+(d?d.k:""),I=performance.now();E!==f&&(f=E,g=d,x=I,M&&a()===M&&s(0),M=0,c.textContent=d&&d.chapel?d.name:t[p][0],h.textContent=d?(d.chapel?t[d.lv][0]:d.name)+" \xB7 \uC124\uBA85 \uBCF4\uAE30":t[p][1],l.classList.toggle("has",!!d)),g&&!m.has(g.k)&&I-x>700&&!r()&&(m.add(g.k),n(g.k,!!g.chapel&&!o),s(g.chapel?o?8e3:15e3:5e3),M=a())}}var Vi="\uC21C\uB840\uC790\uC758 \uC774\uC57C\uAE30",dc="\uBA38\uBB3C\uB7EC \uC0DD\uAC01\uD558\uAE30",Mu=[["st_hill",Vi,"\uC9C0\uC625\uC758 \uC5B8\uB355, \uB099\uC6D0\uC758 \uC5B8\uB355","\uD558\uBD80\uC131\uB2F9 \uC815\uBB38",[-18.85,3.1,46.2],[1,0,0],7,"\uC774 \uC131\uB2F9\uC774 \uC120 \uC790\uB9AC\uB294 \uBCF8\uB798 \uC131 \uBC16\uC758 \uCC98\uD615\uC7A5\uC774\uC5C8\uC2B5\uB2C8\uB2E4. \uC0AC\uB78C\uB4E4\uC740 \u300C\uC9C0\uC625\uC758 \uC5B8\uB355\u300D\uC774\uB77C\uACE0 \uBD88\uB800\uC2B5\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC131\uC778\uC774 \uB41C \uB2E4\uC74C \uB0A0\uC778 1228\uB144 7\uC6D4 17\uC77C, \uADF8\uB808\uACE0\uB9AC\uC624 9\uC138 \uAD50\uD669\uC774 \uC774\uACF3\uC5D0 \uCCAB \uB3CC\uC744 \uB193\uACE0 \u300C\uB099\uC6D0\uC758 \uC5B8\uB355\u300D\uC774\uB77C\uACE0 \uBD88\uB800\uC2B5\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC774\uACF3\uC774 \uC5B8\uC820\uAC00 \uCC9C\uAD6D\uC758 \uBB38\uC774\uB77C \uBD88\uB9B4 \uAC83\uC774\uB77C\uACE0 \uBBF8\uB9AC \uB9D0\uD588\uB2E4\uB294 \uC774\uC57C\uAE30\uB3C4 14\uC138\uAE30 \uCC45\uC5D0 \uC804\uD569\uB2C8\uB2E4. \uC0AC\uB78C\uB4E4\uC774 \uAC00\uC7A5 \uAEBC\uB9AC\uB358 \uB545\uC774 \uC21C\uB840\uC790\uAC00 \uAC00\uC7A5 \uADF8\uB9AC\uC6CC\uD558\uB294 \uACF3\uC774 \uB418\uC5C8\uC2B5\uB2C8\uB2E4."],["st_doors",Vi,"\uB098\uBB34 \uBB38\uC5D0 \uC0C8\uAE34 \uB124 \uC131\uC778","\uD558\uBD80\uC131\uB2F9 \uC815\uBB38",[-18.85,.7,43.8],[1,0,0],7,"\uC815\uBB38\uC758 \uB098\uBB34 \uBB38\uC9DD\uC5D0\uB294 \uB124 \uC131\uC778\uC758 \uC0B6\uC774 \uC0C8\uACA8\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uD55C\uCABD \uBB38\uC740 \uD504\uB780\uCE58\uC2A4\uCF54\uC640 \uD074\uB77C\uB77C\uB85C, 1564\uB144\uC5D0 \uAD6C\uBE44\uC624\uC758 \uC6B0\uACE8\uB9AC\uB178\uAC00 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uB978 \uCABD \uBB38\uC740 \uD30C\uB3C4\uBC14\uC758 \uC548\uD1A0\uB2C8\uC624\uC640 \uD234\uB8E8\uC988\uC758 \uB8E8\uB3C4\uBE44\uCF54\uB85C, 1573\uB144\uC5D0 \uD3FC\uD398\uC624\uAC00 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uBC14\uAE65 \uAD11\uC7A5\uC758 \uD68C\uB791 \uBCBD\uC5D0\uB294 \uC21C\uB840\uC790\uB4E4\uC774 \uB9D0\uC744 \uB9E4\uC5B4 \uB450\uB358 \uACE0\uB9AC\uAC00 \uC544\uC9C1 \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4. \uC5EC\uAE30\uC11C\uB294 \uBB38\uC5D0 \uC0C8\uAE34 \uBAA8\uC2B5\uC744 \uC62E\uAE30\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4."],["st_head",Vi,"\uC628 \uD615\uC81C\uD68C\uC758 \uBA38\uB9AC\uC694 \uC5B4\uBA38\uB2C8","\uBB34\uB364 \uACBD\uB2F9",[4.3,-3.7,14.6],[-1,0,0],5.4,"1230\uB144 4\uC6D4, \uADF8\uB808\uACE0\uB9AC\uC624 9\uC138 \uAD50\uD669\uC740 \uC774 \uC131\uB2F9\uC744 \uC791\uC740 \uD615\uC81C\uD68C \uC804\uCCB4\uC758 \u300C\uBA38\uB9AC\uC694 \uC5B4\uBA38\uB2C8\u300D\uB85C \uC120\uC5B8\uD588\uC2B5\uB2C8\uB2E4. \uD55C \uB2EC \uB4A4 \uC131\uC778\uC758 \uC720\uD574\uB97C \uC62E\uAE30\uB294 \uB0A0\uC5D0\uB294 \uC5EC\uB7EC \uB098\uB77C\uC5D0\uC11C \uC628 \uD615\uC81C \uC774\uCC9C\uC5EC \uBA85\uC774 \uD589\uB82C\uC5D0 \uD568\uAED8\uD588\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uC138\uACC4 \uC5B4\uB514\uC5D0 \uC788\uB4E0, \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uAE38\uC744 \uAC77\uB294 \uC774\uB4E4\uC5D0\uAC8C \uC774\uACF3\uC740 \uC5B4\uBA38\uB2C8\uC758 \uC9D1\uC785\uB2C8\uB2E4."],["st_test",Vi,"\uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uB0A8\uAE34 \uB9D0","\uBB34\uB364 \uB4A4\uCABD",[0,-3.5,-1.95],[0,0,-1],5,`\uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC720\uC5B8\uC758 \uCCAB\uBA38\uB9AC\uC5D0\uC11C \uB098\uBCD1 \uD658\uC790\uB4E4\uC744 \uB5A0\uC62C\uB9BD\uB2C8\uB2E4. \uBCF4\uAE30\uC870\uCC28 \uC5ED\uACB9\uB358 \uADF8\uB4E4\uC5D0\uAC8C \uC8FC\uB2D8\uAED8\uC11C \uC790\uC2E0\uC744 \uB370\uB824\uAC00\uC168\uACE0, \uADF8\uB4E4\uACFC \uD568\uAED8 \uC9C0\uB0B4\uACE0 \uB098\uB2C8 \uC5ED\uACB9\uB358 \uAC83\uC774 \uBAB8\uACFC \uB9C8\uC74C\uC758 \uB2E8\uB9DB\uC73C\uB85C \uBC14\uB00C\uC5C8\uB2E4\uACE0 \uD588\uC2B5\uB2C8\uB2E4. \uADF8\uC758 \uD68C\uAC1C\uB294 \uAC70\uAE30\uC11C \uC2DC\uC791\uB418\uC5C8\uC2B5\uB2C8\uB2E4.
\uC2DC\uC5D0\uB098\uC5D0\uC11C \uBCD1\uC774 \uAE4A\uC5B4 \uB9D0\uD560 \uD798\uC870\uCC28 \uC5C6\uC744 \uB54C\uC5D0\uB294 \uD615\uC81C\uB4E4\uC5D0\uAC8C \uC138 \uAC00\uC9C0\uB9CC \uBD80\uD0C1\uD588\uC2B5\uB2C8\uB2E4. \uC11C\uB85C \uC0AC\uB791\uD560 \uAC83, \uAC70\uB8E9\uD55C \uAC00\uB09C\uC744 \uC0AC\uB791\uD558\uACE0 \uC9C0\uD0AC \uAC83, \uC5B4\uBA38\uB2C8\uC778 \uAD50\uD68C\uC5D0 \uCDA9\uC2E4\uD560 \uAC83\uC785\uB2C8\uB2E4.`],["st_elia",Vi,"\uC5D8\uB9AC\uC544 \uD615\uC81C\uC758 \uD3B8\uC9C0","\uC0C1\uBD80\uC131\uB2F9 \xB7 \u300C\uC8FD\uC74C\uACFC \uC2B9\uCC9C\u300D \uC544\uB798",[-6.45,12.95,37],[1,0,0],7,"\uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC138\uC0C1\uC744 \uB5A0\uB098\uC790 \uC5D8\uB9AC\uC544 \uD615\uC81C\uAC00 \uC628 \uD615\uC81C\uD68C\uC5D0 \uC54C\uB838\uB2E4\uACE0 \uC804\uD558\uB294 \uD3B8\uC9C0\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uADF8\uB294 \uC774\uC81C \uC6B0\uB9AC\uAC00 \u300C\uC6B0\uB9AC \uB208\uC758 \uBE5B\u300D\uC744 \uC783\uACE0 \uACE0\uC544\uAC00 \uB418\uC5C8\uB2E4\uBA70, \uD568\uAED8 \uC6B8\uC5B4 \uB2EC\uB77C\uACE0 \uC501\uB2C8\uB2E4. \uADF8\uB7EC\uBA74\uC11C\uB3C4 \uD070 \uAE30\uC068\uC744 \uD558\uB098 \uC804\uD569\uB2C8\uB2E4. \uC131\uC778\uC758 \uBAB8\uC5D0 \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uB2E4\uC12F \uC0C1\uCC98\uAC00 \uC788\uC5C8\uB2E4\uB294 \uC18C\uC2DD\uC785\uB2C8\uB2E4. \uBCD1\uC73C\uB85C \uAD73\uC5B4 \uC788\uB358 \uBAB8\uC740 \uC138\uC0C1\uC744 \uB5A0\uB09C \uB4A4 \uC5B4\uB9B0\uC544\uC774\uCC98\uB7FC \uBD80\uB4DC\uB7EC\uC6CC\uC84C\uACE0, \uC5BC\uAD74\uC740 \uBE5B\uB0AC\uB2E4\uACE0 \uC801\uC5C8\uC2B5\uB2C8\uB2E4."],["st_cross",Vi,"\uC0AC\uB77C\uC9C4 \uC2ED\uC790\uAC00","\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC2E0\uC790\uC11D\uACFC \uC81C\uB300 \uC0AC\uC774\uC758 \uB192\uC740 \uACF3",[0,18,7.2],[0,0,1],24,"\uC608\uC804\uC5D0\uB294 \uC774 \uB192\uC740 \uACF3\uC5D0 \uB4E4\uBCF4\uAC00 \uAC00\uB85C\uB193\uC774\uACE0, \uADF8 \uC704\uC5D0 \uD070 \uCC44\uC0C9 \uC2ED\uC790\uAC00\uAC00 \uC11C \uC788\uC5C8\uC2B5\uB2C8\uB2E4. 1236\uB144\uC5D0 \uC5D8\uB9AC\uC544 \uD615\uC81C\uC758 \uBD80\uD0C1\uC73C\uB85C \uC900\uD0C0 \uD53C\uC0AC\uB178\uAC00 \uADF8\uB838\uACE0, \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uBC1C\uCE58\uC5D0\uB294 \uBB34\uB98E \uAFC7\uACE0 \uAE30\uB3C4\uD558\uB294 \uC5D8\uB9AC\uC544\uAC00 \uC788\uC5C8\uC2B5\uB2C8\uB2E4. \uC2ED\uC790\uAC00\uB294 17\uC138\uAE30 \uBB34\uB835\uAE4C\uC9C0 \uC774\uACF3\uC5D0 \uC788\uB2E4\uAC00 \uC0AC\uB77C\uC84C\uC2B5\uB2C8\uB2E4. \uBCBD\uD654 \u300C\uC624\uC0C1\uC744 \uD655\uC778\uD558\uB2E4\u300D\uC5D0 \uB4E4\uBCF4 \uC704\uC758 \uC2ED\uC790\uAC00\uAC00 \uADF8\uB824\uC838 \uC788\uC5B4, \uC61B \uBAA8\uC2B5\uC744 \uC9D0\uC791\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",1],["st_glass",Vi,"\uBE5B\uC73C\uB85C \uC77D\uB294 \uC131\uACBD","\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC81C\uB300 \uB4A4\uCABD \uC0C9\uC720\uB9AC \uCC3D",[0,21.6,-11.4],[0,0,1],19,"\uC81C\uB300 \uB4A4\uCABD\uC758 \uC138 \uCC3D\uC5D0\uB294 \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uC5B4\uB9B0 \uC2DC\uC808\uACFC \uD65C\uB3D9, \uC218\uB09C\uC774 \uADF8\uC640 \uC9DD\uC744 \uC774\uB8E8\uB294 \uAD6C\uC57D \uC774\uC57C\uAE30\uC640 \uB098\uB780\uD788 \uC788\uC2B5\uB2C8\uB2E4. \uC774\uD0C8\uB9AC\uC544\uC5D0\uC11C \uAC00\uC7A5 \uBA3C\uC800 \uB9CC\uB4E0 \uADF8\uB9BC \uC0C9\uC720\uB9AC \uCC3D\uC73C\uB85C, 13\uC138\uAE30 \uC911\uC5FD \uC54C\uD504\uC2A4 \uBD81\uCABD\uC5D0\uC11C \uC628 \uC7A5\uC778\uB4E4\uC758 \uC19C\uC528\uC785\uB2C8\uB2E4. \uC21C\uB840 \uC548\uB0B4\uC11C\uB294 \uD504\uB791\uC2A4 \uD654\uD30C\uB85C \uC801\uC5C8\uC9C0\uB9CC, \uBBF8\uC220\uC0AC \uCC45\uC740 \uC774 \uCC3D\uC744 \uB3C5\uC77C \uCABD \uC7A5\uC778\uC758 \uAC83\uC73C\uB85C, \uC2E0\uC790\uC11D\uC758 \uC77C\uBD80 \uCC3D\uC744 \uD504\uB791\uC2A4 \uC7A5\uC778\uC758 \uAC83\uC73C\uB85C \uBD05\uB2C8\uB2E4. \uAE00\uC744 \uC77D\uC9C0 \uBABB\uD558\uB358 \uC774\uB4E4\uB3C4 \uBE5B \uC18D\uC5D0\uC11C \uC131\uACBD\uC744 \uC77D\uC5C8\uC2B5\uB2C8\uB2E4. \uC5EC\uAE30\uC11C\uB294 \uCC3D\uC758 \uADF8\uB9BC\uC744 \uB2E8\uC21C\uD558\uAC8C \uB098\uD0C0\uB0C8\uC2B5\uB2C8\uB2E4.",1],["st_pass",Vi,"\uB9C9\uD600 \uBC84\uB9B0 \uBE44\uBC00 \uD1B5\uB85C","\uD558\uBD80\uC131\uB2F9 \xB7 \uC81C\uB300 \uB4A4 \uC131\uAC00\uB300\uC11D",[2.7,1.1,-7.6],[0,0,-1],5.5,"\uD55C\uB54C \uC774 \uC131\uAC00\uB300\uC11D\uC5D0\uC11C \uC81C\uB300 \uC544\uB798\uC758 \uBB34\uB364\uAE4C\uC9C0 \uC774\uC5B4\uC9C0\uB294 \uBE44\uBC00 \uD1B5\uB85C\uAC00 \uC788\uC5C8\uC2B5\uB2C8\uB2E4. 1442\uB144\uC5D0 \uC774\uC6C3 \uB3C4\uC2DC \uD398\uB8E8\uC790\uAC00 \uC131\uC778\uC758 \uC720\uD574\uB97C \uB2EC\uB77C\uACE0 \uD588\uC9C0\uB9CC \uAD50\uD669\uC740 \uAC70\uC808\uD588\uACE0, 1476\uB144\uC5D0\uB294 \uC2DD\uC2A4\uD1A0 4\uC138 \uAD50\uD669\uC758 \uBA85\uC73C\uB85C \uD1B5\uB85C\uAC00 \uB9C9\uD614\uC2B5\uB2C8\uB2E4. \uADF8 \uB4A4\uB85C \uBB34\uB364\uC758 \uC815\uD655\uD55C \uC790\uB9AC\uB294 \uC78A\uD614\uACE0, \uC5EC\uB7EC \uBC88 \uCC3E\uC740 \uB05D\uC5D0 1818\uB144\uC5D0\uC57C \uB2E4\uC2DC \uB4DC\uB7EC\uB0AC\uC2B5\uB2C8\uB2E4."],["md_tomb",dc,"\uBB34\uB364 \uC55E\uC5D0\uC11C","\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364",[0,-3.6,2],[0,0,1],7,`\uADF8\uB294 \uAC00\uC9C4 \uAC83\uC744 \uBAA8\uB450 \uB0B4\uB824\uB193\uACE0 \uC774 \uB3CC \uC18D\uC5D0 \uB204\uC6E0\uC2B5\uB2C8\uB2E4.
\uB098\uB294 \uC9C0\uAE08 \uBB34\uC5C7\uC744 \uC950\uACE0 \uC774 \uC55E\uC5D0 \uC11C \uC788\uC2B5\uB2C8\uAE4C? \uC774 \uC0AC\uB78C\uC744 \uC6B0\uB9AC\uC5D0\uAC8C \uBCF4\uB0B4 \uC8FC\uC2E0 \uBD84\uAED8 \uACE0\uB9D9\uB2E4\uB294 \uB9D0 \uD55C\uB9C8\uB514\uB97C \uB4DC\uB824 \uBCF4\uC138\uC694.`],["md_low",dc,"\uB0AE\uACE0 \uC5B4\uB450\uC6B4 \uACF3\uC5D0\uC11C","\uD558\uBD80\uC131\uB2F9 \xB7 \uC2E0\uC790\uC11D",[-3.4,1.25,15.5],[1,0,0],6,`\uC774 \uC544\uB798\uCE35\uC758 \uC5B4\uB460\uC740 \uD68C\uAC1C\uD558\uB294 \uC0B6\uC744 \uB2EE\uC558\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uC5B4\uB460\uC5D0 \uB208\uC774 \uC775\uC73C\uBA74 \uAE08\uBE5B\uC774 \uC870\uAE08\uC529 \uBCF4\uC774\uAE30 \uC2DC\uC791\uD569\uB2C8\uB2E4.
\uB0B4 \uC548\uC5D0\uC11C \uC544\uC9C1 \uBE5B\uC744 \uAE30\uB2E4\uB9AC\uB294 \uACF3\uC740 \uC5B4\uB514\uC785\uB2C8\uAE4C?`],["md_up",dc,"\uB192\uACE0 \uBC1D\uC740 \uACF3\uC5D0\uC11C","\uC0C1\uBD80\uC131\uB2F9 \xB7 \uC2E0\uC790\uC11D",[-3.4,12.2,15.5],[1,0,0],6,`\uC704\uCE35\uC758 \uBE5B\uC740 \uD558\uB290\uB2D8 \uC548\uC5D0\uC11C \uB204\uB9AC\uB294 \uC601\uAD11\uC744 \uB5A0\uC62C\uB9AC\uAC8C \uD569\uB2C8\uB2E4. \uADF8\uB7F0\uB370 \uC774 \uC131\uB2F9\uC740 \uC5B4\uB450\uC6B4 \uC544\uB798\uCE35\uC744 \uB51B\uACE0 \uC11C \uC788\uC2B5\uB2C8\uB2E4.
\uBCBD\uC744 \uB530\uB77C \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC0B6\uC744 \uAC78\uC73C\uBA70, \uB0B4 \uB9C8\uC74C\uC5D0 \uAC00\uC7A5 \uC624\uB798 \uB0A8\uB294 \uC7A5\uBA74\uC740 \uBB34\uC5C7\uC785\uB2C8\uAE4C?`]];for(let[i,t,e,n,,,,s]of Mu)Hi[i]={t:e,s:t+" \xB7 "+n,d:s};var bu=Mu.map(([i,t,,,e,n,s,,r])=>({k:i,p:e,n,r:s,story:t,...r?{up:1}:{}}));var ht=i=>document.querySelector(i);var ka=i=>{ht("#status").textContent=i};addEventListener("error",i=>{i.error&&ka("\uBB38\uC81C\uAC00 \uC0DD\uACBC\uC2B5\uB2C8\uB2E4: "+i.message)});ht("#view").addEventListener("webglcontextlost",i=>{i.preventDefault(),ht("#load").hidden=!1,ht("#load span").textContent="\uD654\uBA74\uC744 \uB2E4\uC2DC \uC5EC\uB294 \uC911\uC785\uB2C8\uB2E4",setTimeout(()=>location.reload(),800)});(async()=>{ka("\uC131\uB2F9 \uBB38\uC744 \uC5EC\uB294 \uC911");let i=await(await fetch("data/meta.json",{cache:"no-cache"})).json(),t=v=>v+"?"+i.files[v],e=v=>t("img/"+v+".jpg"),n=ht("#view"),s=new La({canvas:n,antialias:!1,powerPreference:"high-performance",stencil:!1});s.toneMapping=On,s.outputColorSpace=Qi;let r=Math.min(devicePixelRatio,2),o=new sr;o.background=new ne(131586);let a=new hn(64,1,.06,160);a.rotation.order="YXZ";let l={uEye:{value:new V},uRefl:{value:null},uReflM:{value:new Re},uReflY:{value:-99},uReflOn:{value:0},uClip:{value:-99},uTime:{value:0},uHaze:{value:new ne},uHz:{value:0}},c=`attribute vec3 aL; attribute vec3 aD; varying vec3 vE,vDr,vN,vW; varying vec2 vUv; uniform vec2 uS; uniform mat4 uReflM; varying vec4 vR;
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
 float hz=1.-exp(-dist*uHz); col=mix(col,uHaze,hz); gl_FragColor=vec4(col,1.);} `,m={},f=[],g=Math.min(screen.width,screen.height)<700,x=s.extensions.has("WEBGL_compressed_texture_astc"),M={},p=[],d=navigator.hardwareConcurrency>2?3:2,E=6,I=new Map,A=()=>{let v=new Worker(t("enc.js"));v.busy=null,v.onmessage=C=>it(v,C.data),p.push(v)},P=null,w=["U","S"],u=[],b=[],B=[],U=0,z=0,Y=v=>v.startsWith("img:")?"img/"+v.slice(4)+".jpg":"tex/"+v.replace(":","_")+".webp",F=null,W=async v=>{if(!v.ok)throw new Error("\uC790\uB8CC "+v.status);return new Response(v.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()},J=fetch(t("data/th.bin")).then(W).then(v=>{F=new Uint8Array(v)}).catch(()=>{});function et(v){if(M[v])return M[v];let C=i.avg[v]||[150,128,100],O=F?i.th.indexOf(v):-1,k=O<0?new Uint8Array([...C,255]):new Uint8Array(576).map((nt,ut)=>ut%4===3?255:F[O*432+(ut>>2)*3+ut%4]),Z=new Ui(k,O<0?1:12,O<0?1:12);return O>=0&&(Z.wrapS=Z.wrapT=Ki,Z.minFilter=Z.magFilter=tn),Z.colorSpace=cn,Z.needsUpdate=!0,M[v]={k:v,ph:Z,map:null,st:0,use:[],lv:new Set,bytes:0}}function X(v,C){v.st=0,v.fail=(v.fail||0)+1,v.err=C,v.fail<3?setTimeout(()=>ot([v]),500*v.fail):(v.st=3,v.ft=performance.now(),z++)}function it(v,C){let O=v.busy;v.busy=null,C.err?X(O,C.err):B.push([O,C]),bt()}let K=new V,rt=(v,C)=>Math.min(...v.use.map(O=>O.geometry.boundingSphere.center.distanceTo(C)-O.geometry.boundingSphere.radius*.8)),Et=v=>{let C=P?P.lv:w;return([...v.lv].some(O=>C.includes(O))?0:1e3)+rt(v,P?P.p:a.position)};function bt(){if(u.length&&I.size<E&&I.size+b.length<14){let v=new Map(u.map(C=>[C,Et(C)]));for(u.sort((C,O)=>v.get(C)-v.get(O));u.length&&I.size<E&&I.size+b.length<14;){let C=u.shift(),O=new AbortController;I.set(C,O),fetch(t(Y(C.k)),{signal:O.signal}).then(k=>{if(!k.ok)throw new Error(C.k+" "+k.status);return k.blob()}).then(k=>{I.get(C)===O&&(I.delete(C),b.push([C,k]))},k=>{I.get(C)===O&&(I.delete(C),X(C,String(k.message||k)))}).then(bt)}}if(!(B.length>4||!b.length)){for(;b.length&&p.length<d&&p.every(v=>v.busy);)A();for(let v of p)if(!v.busy&&b.length){let C=0;for(let Z=1;Z<b.length;Z++)Et(b[Z][0])<Et(b[C][0])&&(C=Z);let[O,k]=b.splice(C,1)[0];v.busy=O,v.postMessage({id:O.k,blob:k,astc:x})}b.length&&p.length<d&&bt()}}function ie(v){let C=O=>![...O.lv].some(k=>v.includes(k));u=u.filter(O=>C(O)?(O.st=0,!1):!0),b=b.filter(([O])=>C(O)?(O.st=0,!1):!0);for(let[O,k]of[...I])C(O)&&(I.delete(O),O.st=0,k.abort());for(let O in mt)v.includes(O)||(mt[O].abort(),delete mt[O],delete Ct[O])}let L=()=>!!(P||u.length||I.size);function ot(v){for(let C of v)C.st===0&&(C.st=1,u.push(C));bt()}function wt(v=1){for(;v-- >0&&B.length;){let[C,O]=B.shift();if(C.st!==1)continue;let k=O.lv,Z=O.astc?new cr(k,k[0].width,k[0].height,Os):new Ui(k[0].data,k[0].width,k[0].height);O.astc||(Z.mipmaps=k),Z.colorSpace=cn,Z.wrapS=Z.wrapT=Ki,Z.minFilter=Zn,Z.magFilter=tn,Z.generateMipmaps=!1,Z.anisotropy=16,Z.needsUpdate=!0,C.bytes=k.reduce((nt,ut)=>nt+ut.data.byteLength,0),s.initTexture(Z);for(let nt of k)nt.data=null;O.astc||(Z.image={width:k[0].width,height:k[0].height,data:null}),C.map=Z,C.st=2,z++;for(let nt of C.use)nt.material.uniforms.map.value=Z}bt()}let Ct={},mt={};function Ht(v){if(Ct[v])return Ct[v];let C=mt[v]=new AbortController,O=Ct[v]=(async()=>{let k=await fetch(t("data/"+v+".bin"),{signal:C.signal}).then(W);if(await J,C.signal.aborted)throw new Error("\uBA48\uCDA4");delete mt[v];let Z=0,nt=(ft,st)=>{let Lt=new ft(k,Z,st).slice();return Z+=Lt.byteLength,Lt},ut=function(){this.array=null};for(let[ft,st,Lt]of i.lv[v]){let At=ft.split(":")[0],Yt=mu[At]||{},Se=[].concat(Yt.s||1),xe=new nn,ze=(_e,Xt,He,yn)=>xe.setAttribute(_e,new Mn(Xt,He,yn));ze("position",nt(Float32Array,st*3),3),ze("uv",nt(Float32Array,st*2),2);let jn=nt(Uint32Array,Lt);ze("normal",nt(Int16Array,st*4),4,!0),ze("aL",nt(Uint16Array,st*4),4,!0),ze("aD",nt(Int8Array,st*4),4,!0),xe.setIndex(new Mn(jn,1)),xe.computeBoundingSphere();for(let _e of["uv","normal","aL","aD"])xe.attributes[_e].onUpload(ut);let en=new nn;en.setAttribute("position",xe.attributes.position),en.setIndex(xe.index),en.boundingSphere=xe.boundingSphere;let Ti=et(ft),ue=new Oe({vertexShader:c,fragmentShader:h,uniforms:{...l,map:{value:Ti.map||Ti.ph},uS:{value:new Zt(Se[0],Se[1]??Se[0])},uEnv:{value:m[v]||null},uEnvOn:{value:m[v]?1:0},uR:{value:Yt.r??.8},uF:{value:Yt.f||0},uB:{value:Yt.b??.6},uEm:{value:Yt.e||0},uM:{value:Yt.m||0},uFl:{value:At==="flame"?1:0}}}),Jt=new sn(xe,ue);Jt.matrixAutoUpdate=!1,Jt.userData.level=v,Jt.userData.key=ft,Jt.visible=!1,Jt.raycast=function(_e,Xt){this.geometry=en,sn.prototype.raycast.call(this,_e,Xt),this.geometry=xe},Ti.use.push(Jt),Ti.lv.add(v),o.add(Jt),f.push(Jt)}return!0})();return O.catch(()=>{Ct[v]===O&&(delete Ct[v],delete mt[v])}),O}let re=v=>Object.values(M).filter(C=>C.lv.has(v)),Ot=v=>Ct[v]&&re(v).length>0&&re(v).every(C=>C.st>=2),Kt={};async function ve(v){for(let C of Object.values(M))C.st===3&&performance.now()-C.ft>1e4&&(C.st=C.fail=0);await Promise.all(v.map(Ht));for(let C of v)ot(re(C))}let se=v=>{let C=v.flatMap(re);return C.length?C.filter(O=>O.st>=2).length/C.length:0},Ie={};function we(v,C){if(u.length||I.size||b.length||B.length||p.some(O=>O.busy))we.t=C;else if(C-(we.t||0)>3e3)for(;p.length;)p.pop().terminate();for(let O of["U","L","C","S"])(v.includes(O)||!Ie[O])&&(Ie[O]=C);for(let O of Object.values(M))if(O.st===2&&[...O.lv].every(k=>C-Ie[k]>(g?6e3:2e4))){for(let k of O.use)k.material.uniforms.map.value=O.ph;O.map.dispose(),O.map=null,O.st=0,O.bytes=0}u=u.filter(O=>{let k=[...O.lv].some(Z=>v.includes(Z));return k||(O.st=0),k})}let Ee=new vi;{let v=new Oe({transparent:!0,depthWrite:!1,blending:ki,side:Fn,uniforms:{uTime:l.uTime},vertexShader:"varying vec2 v;varying vec3 w;void main(){v=uv;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;varying vec3 w;uniform float uTime;void main(){float a=smoothstep(0.,.25,v.x)*smoothstep(1.,.75,v.x)*pow(max(1.-v.y,0.),1.5)*smoothstep(0.,.04,v.y);a*=.7+.3*sin(w.y*1.3+w.z*2.+uTime*.12);gl_FragColor=vec4(vec3(1.,.88,.68)*a*.075,1.);}"}),C=[],O=[],k=[];for(let ut of[12,23,34,45])for(let ft=0;ft<4;ft++){let st=C.length/3,Lt=6.4,At=-1.1+ft*.7;C.push(-Lt,11+8.3+ft*.2,ut+At,-Lt,11+13.6,ut+At+.6,4.6,11+.1,ut+At+3.2,4.6,11+4.4,ut+At+3.8),O.push(0,0,1,0,0,1,1,1),k.push(st,st+1,st+2,st+1,st+3,st+2)}let Z=new nn;Z.setAttribute("position",new Ve(C,3)),Z.setAttribute("uv",new Ve(O,2)),Z.setIndex(k);let nt=new sn(Z,v);nt.renderOrder=9,Ee.add(nt),o.add(Ee)}let ce=new lr(new nn,new Oe({transparent:!0,depthWrite:!1,blending:ki,uniforms:{uTime:l.uTime,uEye:l.uEye},vertexShader:"uniform float uTime;uniform vec3 uEye;varying float a;void main(){vec3 p=position*10.;p+=vec3(sin(uTime*.1+p.y),uTime*.05,cos(uTime*.08+p.x))*.7;p=mod(p-uEye,10.)-5.+uEye;vec4 m=viewMatrix*vec4(p,1.);float d=-m.z;a=smoothstep(5.,2.,d)*smoothstep(.4,1.2,d)*.35;gl_PointSize=clamp(5./d,1.,4.);gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.85,.6)*a*smoothstep(.5,.1,d)*.4,1.);}"}));{let v=new Float32Array(2700).map(()=>Math.random());ce.geometry.setAttribute("position",new Mn(v,3)),ce.frustumCulled=!1,o.add(ce)}let Ke=v=>{for(let C of f)C.visible=v.includes(C.userData.level)},Le={U:[0,16,16],L:[0,3,8],C:[0,-5.5+2,8],S:[12,10.6,-11.5]};function fn(v){if(Kt[v])return;Kt[v]=!0;let C=Ee.visible,O=ce.visible,k=l.uEye.value.clone(),Z=l.uReflOn.value;Ee.visible=ce.visible=!1,l.uReflOn.value=0;let nt=new rs(128,{type:We,generateMipmaps:!0,minFilter:Zn}),ut=new Oi(.1,120,nt);ut.position.set(...Le[v]),l.uEye.value.set(...Le[v]),Ke([v]),ut.update(s,o),m[v]=nt.texture;for(let ft of f)ft.userData.level===v&&(ft.material.uniforms.uEnv.value=nt.texture,ft.material.uniforms.uEnvOn.value=1);l.uEye.value.copy(k),l.uReflOn.value=Z,Ee.visible=C,ce.visible=O}let rn=new Ge(512,512,{type:We,generateMipmaps:!0,minFilter:Zn}),on=new Ui(new Uint8Array([0,0,0,255]),1,1);on.needsUpdate=!0,l.uRefl.value=on;let N=new hn;function gn(v){let C=new V,O=new V,k=new V(0,1,0).applyQuaternion(a.quaternion);a.getWorldPosition(C),a.getWorldDirection(O),N.position.set(C.x,2*v-C.y,C.z),O.y*=-1,k.y*=-1,N.up.copy(k),N.lookAt(N.position.clone().add(O)),N.fov=a.fov,N.aspect=a.aspect,N.near=.06,N.far=70,N.updateProjectionMatrix(),N.updateMatrixWorld(),N.matrixWorldInverse.copy(N.matrixWorld).invert(),l.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(N.projectionMatrix).multiply(N.matrixWorldInverse),l.uReflY.value=v,l.uClip.value=v+.004,l.uReflOn.value=0;let Z=Ee.visible;Ee.visible=ce.visible=!1,l.uRefl.value=on,s.setRenderTarget(rn),s.clear(),s.render(o,N),s.setRenderTarget(null),Ee.visible=Z,ce.visible=!0,l.uClip.value=-99,l.uRefl.value=rn.texture,l.uReflOn.value=1}let me=new Fa(s,new Ge(4,4,{type:We,samples:4}));me.addPass(new Oa(o,a));let Ae=new Ws(new Zt(256,256),.32,.75,1.1);me.addPass(Ae);let _t=new Vs({uniforms:{tDiffuse:{value:null},uEx:{value:1},uT:{value:0},uFade:{value:1},uPx:{value:new Zt}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float uEx,uT,uFade;uniform vec2 uPx;varying vec2 v;
 vec3 aces(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777);const mat3 b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
 void main(){vec3 c=texture2D(tDiffuse,v).rgb*uEx;vec2 q=v-.5;c*=1.-dot(q,q)*.75;c=aces(c);c=mix(12.92*c,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));float g=fract(sin(dot(v*vec2(913.,711.)+uT,vec2(12.9898,78.233)))*43758.5453)-.5;gl_FragColor=vec4((c+g*.014)*uFade,1.);}`});me.addPass(_t);let Ue=62,Wt=1,Qt=g;function T(){let v=n.clientWidth||innerWidth,C=n.clientHeight||innerHeight;s.setPixelRatio(r),s.setSize(v,C,!1),me.setPixelRatio(r),me.setSize(v,C),a.aspect=v/C,Ue=v<C?74:62,a.fov=Ue/Wt,a.updateProjectionMatrix();let O=Math.min(1.3,(Qt?700:1100)/Math.max(v,C));rn.setSize(Math.round(v*O),Math.round(C*O))}new ResizeObserver(()=>T()).observe(n),T();let _=.27,S={x:0,z:46.5,y:11,eye:11+1.62,yaw:0,pitch:.06,v:0,sv:0,w:0,bob:0},ct=(v,C,O)=>C>=v.x0&&C<=v.x1&&O>=v.z0&&O<=v.z1&&(!v.circle||Math.hypot(C-v.circle[0],O-v.circle[1])<=v.circle[2]),tt=(v,C,O)=>{if(v.ax&&(C=O),!v.ramp)return v.y;let[k,Z,nt,ut]=v.ramp;return Z+(ut-Z)*Math.max(0,Math.min(1,(C-k)/(nt-k)))};function gt(v,C,O){let k=null,Z=.75;for(let nt of i.walk)if(ct(nt,v,C)){let ut=tt(nt,C,v),ft=Math.abs(ut-O)-(nt.ramp?.6:0);Math.abs(ut-O)<.85&&ft<Z&&(Z=ft,k=ut)}return k}function xt(v,C,O){let k=gt(v,C,O);if(k===null)return null;for(let Z=0;Z<8;Z++){let nt=Z*Math.PI/4;if(gt(v+Math.cos(nt)*_,C+Math.sin(nt)*_,k)===null)return null}for(let Z of i.solid)if(Math.abs(Z.y-k)<.3&&v>Z.x0-_&&v<Z.x1+_&&C>Z.z0-_&&C<Z.z1+_)return null;return k}function Q(v,C){let O=Math.max(1,Math.ceil(Math.hypot(v,C)/.08)),k=0;for(let Z=0;Z<O;Z++){let nt=S.x+v/O,ut=S.z+C/O,ft=xt(nt,ut,S.y);if(ft!==null){S.x=nt,S.z=ut,S.y=ft,k++;continue}if(ft=xt(nt,S.z,S.y),ft!==null&&Math.abs(v)>1e-5){S.x=nt,S.y=ft,k+=.6;continue}ft=xt(S.x,ut,S.y),ft!==null&&Math.abs(C)>1e-5&&(S.z=ut,S.y=ft,k+=.6)}return k/O}let j={U:{x:0,z:47.5,y:11,yaw:0,pitch:.1},L:{x:0,z:45.5,y:0,yaw:0,pitch:.05},C:{x:0,z:14.9,y:-5.5,yaw:0,pitch:.05}},pt=0,Dt=null;function R(v,C){Dt=typeof v=="string"?j[v]:v,C&&(Object.assign(S,Dt),S.eye=S.y+1.62,S.v=S.w=S.sv=0,Dt=null,pt=0)}let $=()=>S.y>9?"U":S.y>-1.2&&S.y<4&&S.z>-6.7&&Math.abs(S.x)<15.2?"L":S.y<-1.2?"C":S.z<-6.7&&Math.abs(S.x)>8.5||S.y>.5?"S":"L",lt={U:["\uC0C1\uBD80\uC131\uB2F9","Basilica superiore"],L:["\uD558\uBD80\uC131\uB2F9","Basilica inferiore"],C:["\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uBB34\uB364","Tomba di San Francesco"],S:["\uB450 \uC131\uB2F9\uC744 \uC787\uB294 \uACC4\uB2E8","Scala"]},dt={U:1.5,L:1.7,C:.88,S:1.1},Mt={U:[.0035,[.3,.24,.18]],L:[.003,[.05,.04,.03]],C:[.003,[.1,.06,.03]],S:[.001,[.2,.2,.2]]},St=1.15,Nt={},at={ArrowUp:"f",KeyW:"f",ArrowDown:"b",KeyS:"b",ArrowLeft:"sl",ArrowRight:"sr",KeyA:"sl",KeyD:"sr",KeyQ:"l",KeyE:"r",PageUp:"pu",KeyR:"pu",PageDown:"pd",KeyF:"pd",ShiftLeft:"run",ShiftRight:"run"},Vt=!1;addEventListener("keydown",v=>{if(v.metaKey||v.ctrlKey||v.altKey)return;let C=document.querySelector(".sheet:not([hidden])");if(C){["Escape","Enter","Space"].includes(v.code)&&(C.hidden=!0,v.preventDefault());return}if(!ht("#zoom").hidden){["Escape","Enter","Space"].includes(v.code)&&(ke(),v.preventDefault());return}if(!Vt){v.code==="Escape"&&qt&&ae();return}if(at[v.code]){Nt[at[v.code]]=1,v.preventDefault();return}v.code==="Digit1"&&R("U"),v.code==="Digit2"&&R("L"),v.code==="Digit3"&&R("C"),v.code==="KeyM"&&(ht("#map").hidden=!ht("#map").hidden),v.code==="KeyN"&&je(),v.code==="KeyB"&&ht("#bgm").click(),v.code==="Enter"&&(v.preventDefault(),ht("#card").classList.contains("open")?be():Ne&&ht("#card").classList.add("open")),v.code==="KeyT"&&ht("#mkBtn").click(),(v.code==="Escape"||v.code==="KeyH")&&kt()}),addEventListener("keyup",v=>{at[v.code]&&(Nt[at[v.code]]=0)}),addEventListener("blur",()=>{for(let v in Nt)Nt[v]=0});let Bt=0,Tt=!1,ee=0;function De(){let v=ht("#guide");v.hidden||v.classList.contains("out")||(clearTimeout(ee),v.classList.add("out"),ee=setTimeout(()=>{v.hidden=!0},700))}function xn(){let v=ht("#guide");clearTimeout(ee),Bt=0,Tt=!0,v.classList.remove("out"),v.hidden=!1,ee=setTimeout(De,8e3)}let bn=null,os=0,Pn=new Map,Xs=0,Sn=null,Qe=1;n.addEventListener("pointerdown",v=>{if(n.setPointerCapture(v.pointerId),Pn.set(v.pointerId,[v.clientX,v.clientY]),Pn.size===1)bn=[v.clientX,v.clientY],Sn=[v.clientX,v.clientY,performance.now()];else{Sn=null;let[C,O]=[...Pn.values()];Xs=Math.hypot(C[0]-O[0],C[1]-O[1])/Qe}}),n.addEventListener("pointermove",v=>{if(!Pn.has(v.pointerId)||!Vt)return;if(Pn.set(v.pointerId,[v.clientX,v.clientY]),Sn&&Math.hypot(v.clientX-Sn[0],v.clientY-Sn[1])>9&&(Sn=null),Pn.size>1){let[O,k]=[...Pn.values()];Qe=Math.max(1,Math.min(4.5,Math.hypot(O[0]-k[0],O[1]-k[1])/Xs)),bn=null;return}if(!bn)return;let C=.0046/Wt*(g?1.4:1.1);Sn||(Bt+=Math.hypot(v.clientX-bn[0],v.clientY-bn[1]),Bt>70&&De(),S.yaw+=(v.clientX-bn[0])*C,S.pitch=Math.max(-1.2,Math.min(1.45,S.pitch+(v.clientY-bn[1])*C)),os=performance.now(),oe&&(oe.face=null,oe.free=!0)),bn=[v.clientX,v.clientY]});let qs=v=>{Pn.delete(v.pointerId),v.type==="pointerup"&&Sn&&performance.now()-Sn[2]<450&&Vt&&q(v.clientX,v.clientY),Sn=null,bn=Pn.size===1?[...Pn.values()][0]:null};for(let v of["pointerup","pointercancel"])n.addEventListener(v,qs);n.addEventListener("wheel",v=>{v.preventDefault(),Qe=Math.max(1,Math.min(4.5,Qe*Math.exp(-v.deltaY*.0015)))},{passive:!1});for(let v of["gesturestart","gesturechange","dblclick"])addEventListener(v,C=>C.preventDefault());let as={x:0,y:0};{let v=ht("#stick"),C=as,O=v.querySelector("i"),k=null,Z=nt=>{let ut=v.getBoundingClientRect(),ft=ut.width/2,st=(nt.clientX-ut.left-ft)/ft,Lt=(nt.clientY-ut.top-ft)/ft,At=Math.hypot(st,Lt);At>1&&(st/=At,Lt/=At),C.x=Math.abs(st)<.16?0:st,C.y=Math.abs(Lt)<.16?0:Lt,O.style.transform=`translate(${st*ft*.5}px,${Lt*ft*.5}px)`,Kn(),Qe=1};v.addEventListener("pointerdown",nt=>{k=nt.pointerId,v.setPointerCapture(k),Z(nt)}),v.addEventListener("pointermove",nt=>{nt.pointerId===k&&Z(nt)});for(let nt of["pointerup","pointercancel"])v.addEventListener(nt,ut=>{ut.pointerId===k&&(k=null,C.x=C.y=0,O.style.transform="")})}for(let v of[n,ht("#stick"),ht("#zoom")])for(let C of["touchstart","touchmove"])v.addEventListener(C,O=>{O.cancelable&&O.target.id!=="zx"&&O.preventDefault()},{passive:!1});let ui=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,kn=()=>matchMedia("(display-mode: standalone),(display-mode: fullscreen)").matches||navigator.standalone===!0,fi=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),ls=300;function In(){let v=document.documentElement,C=innerHeight>innerWidth,O=(C?Math.max:Math.min)(screen.width,screen.height),k=Math.min(200,O-innerHeight),Z=kn(),nt=ui&&(k>4||fi());if(v.classList.toggle("under",nt),v.style.setProperty("--ih",innerHeight+(Z?k:0)+"px"),nt){let ut=Z?8:g&&C?72:k+8,ft=Z?k+8:g?k:24;for(let st of[n,ht("#shade")])st.style.top=ls-ut+"px",st.style.height=innerHeight+ut+ft+"px";scrollTo(0,ls)}else n.style.top=n.style.height="",scrollTo(0,0)}addEventListener("resize",In),addEventListener("scroll",()=>{let v=document.documentElement.classList.contains("under")?ls:0;Math.abs(scrollY-v)>1&&scrollTo(0,v)}),In(),setTimeout(In,400);let za=ht("#fsT").textContent,Ur=ht("#fsWhy").textContent;{let v=document.documentElement,C=v.requestFullscreen||v.webkitRequestFullscreen,O=document.exitFullscreen||document.webkitExitFullscreen,k=[...document.querySelectorAll(".full")],Z=k.map(st=>st.textContent),nt=0,ut=!1;for(let st of["touchmove","touchend","touchcancel"])for(let Lt of[n,ht("#stick")])Lt.addEventListener(st,()=>{nt=performance.now()},{passive:!0});let ft=st=>{v.classList.toggle("fs",ui&&fi()),st&&!fi()&&ui&&!ut&&performance.now()-nt<1500&&(ut=!0,ht("#fsT").textContent="\uC804\uCCB4 \uD654\uBA74\uC774 \uD480\uB838\uC2B5\uB2C8\uB2E4",ht("#fsWhy").textContent="\uC544\uC774\uD328\uB4DC\uC758 \uC0AC\uD30C\uB9AC\uB294 \uD654\uBA74\uC744 \uC544\uB798\uB85C \uB04C\uBA74 \uC804\uCCB4 \uD654\uBA74\uC744 \uB05D\uB0C5\uB2C8\uB2E4. \uD648 \uD654\uBA74\uC5D0 \uCD94\uAC00\uD574\uC11C \uC5F4\uBA74 \uB04C\uC5B4\uB3C4 \uD480\uB9AC\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",ht("#fsHelp ol").hidden=!1,ht("#fsMore").hidden=!0,ht("#fsAgain").hidden=!1,ht("#fsHelp").hidden=!1),k.forEach((Lt,At)=>{Lt.textContent=fi()?"\uC804\uCCB4 \uD654\uBA74 \uB05D\uB0B4\uAE30":Z[At],Lt.hidden=kn()&&!fi()}),In(),setTimeout(In,350)};for(let st of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(st,ft);ft(),k.forEach(st=>st.onclick=()=>{if(fi()){O.call(document);return}if(!C){ht("#fsT").textContent=za,ht("#fsWhy").textContent=Ur,ht("#fsHelp ol").hidden=!1,ht("#fsMore").hidden=!0,ht("#fsHelp").hidden=!1;return}let Lt=C.call(v);Lt&&Lt.catch&&Lt.catch(()=>{ht("#fsHelp").hidden=!1})})}ht("#fsAgain").onclick=()=>{ht("#fsHelp").hidden=!0,document.querySelector("#top .full").click()},document.querySelectorAll("[data-close]").forEach(v=>v.onclick=()=>{v.closest(".sheet").hidden=!0}),ht("#helpBtn").onclick=()=>xn(),ht("#infoBtn").onclick=()=>{ht("#info").hidden=!1,ht("#info").scrollTop=0},ht("#moreBtn").onclick=()=>{ht("#moreBtn").setAttribute("aria-expanded",ht("#tools").classList.toggle("on"))},ht("#tools").addEventListener("click",()=>{ht("#tools").classList.remove("on"),ht("#moreBtn").setAttribute("aria-expanded",!1)});let oe=null,_n=0,Kn=()=>{oe=null,Ln.visible=!1},cs=new _r,Ln=new sn(new pr(.2,.27,40).rotateX(-Math.PI/2),new Oe({transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.4,1.,.45,.85);}"}));Ln.visible=!1,Ln.renderOrder=8,o.add(Ln);function y(v,C,O=S.y){let Z=(ue,Jt,_e)=>ue+","+Jt+","+Math.round(_e*2),nt=(ue,Jt)=>Math.hypot(S.x+ue*.3-v,S.z+Jt*.3-C),ut={i:0,j:0,y:S.y,c:0,h:nt(0,0)},ft=new Map([[Z(0,0,S.y),ut]]),st=[ut],Lt=ut,At=(ue,Jt)=>ue.c+ue.h*1.35<Jt.c+Jt.h*1.35,Yt=ue=>{let Jt=st.push(ue)-1;for(;Jt;){let _e=Jt-1>>1;if(!At(st[Jt],st[_e]))break;[st[Jt],st[_e]]=[st[_e],st[Jt]],Jt=_e}},Se=()=>{let ue=st[0],Jt=st.pop();if(st.length){st[0]=Jt;let _e=0;for(;;){let Xt=_e*2+1;if(Xt>=st.length||(Xt+1<st.length&&At(st[Xt+1],st[Xt])&&Xt++,!At(st[Xt],st[_e])))break;[st[_e],st[Xt]]=[st[Xt],st[_e]],_e=Xt}}return ue};for(let ue=0;st.length&&ue<9e3;ue++){let Jt=Se();if(!Jt.z){if(Jt.z=1,Math.abs(Jt.y-O)<1.6&&((Jt.h<Lt.h||Math.abs(Lt.y-O)>=1.6)&&(Lt=Jt),Jt.h<.22))break;for(let[_e,Xt]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let He=Jt.i+_e,yn=Jt.j+Xt,Br=S.x+He*.3,Ha=S.z+yn*.3,Ye=Jt.y;{let hs=ft.get(Z(He,yn,Ye));if(hs&&(hs.z||hs.c<=Jt.c+Math.hypot(_e,Xt)*.3))continue}for(let hs of[.34,.67,1])if(Ye=xt(Br-_e*.3*(1-hs),Ha-Xt*.3*(1-hs),Ye),Ye===null)break;if(Ye===null)continue;let Un=Jt.c+Math.hypot(_e,Xt)*.3,vc=Z(He,yn,Ye),yc=ft.get(vc);if(yc&&yc.c<=Un)continue;let Mc={i:He,j:yn,y:Ye,c:Un,h:nt(He,yn),p:Jt};ft.set(vc,Mc),Yt(Mc)}}}let xe=[];for(let ue=Lt;ue.p;ue=ue.p)xe.unshift([S.x+ue.i*.3,S.z+ue.j*.3,ue.y]);if(!xe.length)return null;let ze=[],jn=[S.x,S.z,S.y],en=0,Ti=(ue,Jt)=>{let _e=Math.ceil(Math.hypot(Jt[0]-ue[0],Jt[1]-ue[1])/.1),Xt=ue[2];for(let He=1;He<=_e;He++)if(Xt=xt(ue[0]+(Jt[0]-ue[0])*He/_e,ue[1]+(Jt[1]-ue[1])*He/_e,Xt),Xt===null)return!1;return Math.abs(Xt-Jt[2])<.3};for(;en<xe.length;){let ue=en;for(let Jt=Math.min(xe.length-1,en+48);Jt>en;Jt-=Jt-en>12?5:1)if(Ti(jn,xe[Jt])){ue=Jt;break}ze.push(xe[ue]),jn=xe[ue],en=ue+1}return ze}function D(v,C,O,k){let Z=y(v,C,k);if(!Z){oe=O?{P:[],face:O}:null;return}oe={P:Z,face:O,t:0};let nt=Z[Z.length-1];Ln.position.set(nt[0],nt[2]+.02,nt[1]),Ln.visible=!0}function q(v,C){let O=n.getBoundingClientRect();cs.setFromCamera(new Zt((v-O.left)/O.width*2-1,1-(C-O.top)/O.height*2),a);let k=cs.intersectObjects(f.filter(At=>At.visible),!1)[0];if(!k)return;let Z=k.face.normal,nt=k.point;if(i.seats.some(At=>nt.x>At.x0-.05&&nt.x<At.x1+.05&&nt.z>At.z0-.05&&nt.z<At.z1+.05&&nt.y>At.y+.03&&nt.y<At.y+1.2)){let At=gt(nt.x,nt.z,S.y);if(At!==null){_n=0,D(nt.x,nt.z,null,At);return}}if(Z.y>.6){let At=gt(nt.x,nt.z,nt.y);if(At!==null&&Math.abs(At-nt.y)<.5){_n=0,D(nt.x,nt.z,null,nt.y);return}}let ut=null,ft=1,st=cs.ray.origin,Lt=cs.ray.direction;for(let At of i.poi){let Yt=[At.p[0]-st.x,At.p[1]-st.y,At.p[2]-st.z],Se=Yt[0]*Lt.x+Yt[1]*Lt.y+Yt[2]*Lt.z;if(Se<.3||Se>k.distance+(At.up?4:1.2)||!At.up&&Math.abs(At.n[1])<.5&&Lt.x*At.n[0]+Lt.z*At.n[2]>.05)continue;let xe=Math.sqrt(Math.max(0,Yt[0]**2+Yt[1]**2+Yt[2]**2-Se*Se)),ze=Math.hypot(At.p[0]-nt.x,(At.p[1]-nt.y)*.8,At.p[2]-nt.z),jn=k.object.userData.key.startsWith("img:"),en=Math.min(xe/(At.up?3.2:Math.min(1.5,.75+Se*.03)),ze/(At.up?4.8:jn?2.3:1.7));en<ft&&(ft=en,ut=At)}ut?G(ut):(_n=0,D(nt.x+Z.x*1.3,nt.z+Z.z*1.3))}function G(v){if(v.gate){wn(v.k,!0),_n=performance.now()+2e4;let[nt,ut,ft,st,Lt]=v.to;D(nt,ut,[ft,st,Lt]);return}wn(v.k,!0),_n=performance.now()+(v.story?2e4:6e3);let C=v.up?5.2:Math.min(3.1,(v.r||3)*.85),O=v.p[0]+v.n[0]*C,k=v.p[2]+v.n[2]*C,Z=Math.hypot(v.p[0]-S.x,v.p[2]-S.z);v.up||Z<C+.6?oe={P:[],face:v.p}:D(O,k,v.p)}let H=v=>Math.atan2(Math.sin(v),Math.cos(v));function vt(v){if(!oe)return;let C=oe.P[0];if(C){let O=C[0]-S.x,k=C[1]-S.z,Z=Math.hypot(O,k);if(Z<.06){oe.P.shift();return}let nt=Math.atan2(-O,-k),ut=H(nt-S.yaw);(!oe.free||performance.now()-os>2500)&&(S.yaw+=Math.sign(ut)*Math.min(Math.abs(ut),Math.min(2.4,Math.abs(ut)*3.2+.05)*v)),oe.v=Qn(oe.v||0,oe.free?2.3:2.5*Math.max(.12,Math.cos(Math.min(1.45,Math.abs(ut)))),1-Math.exp(-v*6));let ft=Math.min(Z,oe.v*v),st=S.x,Lt=S.z;Q(O/Z*ft,k/Z*ft);let At=Math.hypot(S.x-st,S.z-Lt),Yt=S.bob;if(S.bob+=At*1.38,Math.floor(Yt)!==Math.floor(S.bob)&&Ft(),At<ft*.2){if(oe.stuck=(oe.stuck||0)+v,oe.stuck>.2){let Se=oe.P[oe.P.length-1],xe=(oe.re=(oe.re||0)+1)<6&&y(Se[0],Se[1],Se[2]);oe.stuck=0,xe?oe.P=xe:oe.face?oe.P=[]:Kn()}}else oe.stuck=0;oe&&!oe.free&&(S.pitch=Qn(S.pitch,.06,v*1.5))}else if(oe.face){let O=oe.face,k=O[0]-S.x,Z=O[2]-S.z,nt=Math.max(.6,Math.hypot(k,Z)),ut=H(Math.atan2(-k,-Z)-S.yaw),ft=Math.max(-.6,Math.min(1.15,Math.atan2(O[1]-S.eye,nt))),st=1-Math.exp(-v*4);Ln.visible=!1,S.yaw+=ut*st,S.pitch+=(ft-S.pitch)*st,Math.abs(ut)<.01&&Math.abs(ft-S.pitch)<.01&&Kn()}else Kn()}document.querySelectorAll("[data-go]").forEach(v=>v.onclick=()=>{_n=0,wn(null),Rt(v.dataset.go),v.blur()}),ht("#menuBtn").onclick=()=>kt(),ht("#sndBtn").onclick=()=>je(),ht("#card").onclick=v=>{if(v.target.closest("#big"))be();else{let C=ht("#card").classList;C.contains("mini")?(C.remove("mini"),C.add("open"),Kn()):C.toggle("open"),Ga=0,ht("#card").scrollTop=0}},ht("#mapBtn").onclick=()=>ht("#map").hidden=!ht("#map").hidden;let Ut=0,yt={U:26,L:24,C:99};async function Rt(v){let C=++Ut,O=v==="U"?["U","S"]:v==="L"?["L","S"]:["C","L"],k=v==="C"?["C"]:[v],Z=j[v],nt=(Lt,At)=>{ht("#load i").style.width=Lt+"%",ht("#load span").textContent=At};Kn(),Qe=1,zt=O,P={lv:k,p:new V(Z.x,Z.y+1.62,Z.z)},ie(k);let ut=setTimeout(()=>{C===Ut&&P&&(nt(0,lt[v][0]+" \uBB38\uC744 \uC5EC\uB294 \uC911"),ht("#load").hidden=!1)},120);for(;;)try{await Promise.all(k.map(Ht));break}catch{if(C!==Ut||(nt(0,navigator.onLine?"\uB2E4\uC2DC \uBC1B\uB294 \uC911\uC785\uB2C8\uB2E4":"\uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uAE30\uB2E4\uB9AC\uB294 \uC911\uC785\uB2C8\uB2E4"),await new Promise(At=>setTimeout(At,1500)),C!==Ut))return clearTimeout(ut)}if(C!==Ut)return clearTimeout(ut);let ft=re(k[0]);for(let Lt of ft)Lt.st===3&&(Lt.st=Lt.fail=0);ot(ft);let st=ft.filter(Lt=>rt(Lt,P.p)<yt[v]);window.__need=st.length+"/"+ft.length;for(let Lt;(Lt=st.filter(At=>At.st>=2).length)<st.length;){let At=(Lt/st.length*100).toFixed(0);if(nt(At,lt[v][0]+" \uBCBD\uD654\uB97C \uD3BC\uCE58\uB294 \uC911 "+At+"%"),wt(4),await new Promise(Yt=>setTimeout(Yt,30)),C!==Ut)return clearTimeout(ut)}clearTimeout(ut),ht("#load").hidden=!0,P=null,w=k,R(v,!Vt),ae(),setTimeout(()=>{C===Ut&&(zt=[])},3e3)}let zt=[],qt=!1;function ae(){Vt=qt=!0,ht("#title").hidden=!0,ht("#hud").hidden=!1,n.focus({preventScroll:!0}),Tt||xn(),he.start(It)}function kt(){Vt=!1,Kn();for(let v in Nt)Nt[v]=0;ht("#title").hidden=!1,ht("#hud").hidden=!0,ht("#title").classList.add("again")}let It=null,ye,ge,pe=!0;function Xe(){if(It)return;try{It=new AudioContext}catch{return}ye=It.createGain(),ye.gain.value=pe?.5:0,ye.connect(It.destination),ge=It.createConvolver();let v=It.sampleRate*4,C=It.createBuffer(2,v,It.sampleRate);for(let st=0;st<2;st++){let Lt=C.getChannelData(st);for(let At=0;At<v;At++)Lt[At]=(Math.random()*2-1)*Math.pow(1-At/v,3.6)}ge.buffer=C;let O=It.createGain();O.gain.value=.5,ge.connect(O),O.connect(ye);let k=It.createBuffer(1,It.sampleRate*6,It.sampleRate),Z=k.getChannelData(0),nt=0;for(let st=0;st<Z.length;st++)nt=nt*.995+(Math.random()*2-1)*.005,Z[st]=nt*Math.min(1,st/9e3,(Z.length-st)/9e3);let ut=It.createBufferSource();ut.buffer=k,ut.loop=!0;let ft=It.createGain();ft.gain.value=.55,ut.connect(ft),ft.connect(ye),ut.start()}function Ft(){if(!It||!pe)return;let v=It.currentTime,C=It.sampleRate*.09|0,O=It.createBuffer(1,C,It.sampleRate),k=O.getChannelData(0);for(let st=0;st<C;st++)k[st]=(Math.random()*2-1)*Math.pow(1-st/C,5);let Z=It.createBufferSource();Z.buffer=O;let nt=It.createBiquadFilter();nt.type="bandpass",nt.frequency.value=260+Math.random()*160,nt.Q.value=.8;let ut=It.createGain();ut.gain.value=.3,Z.connect(nt),nt.connect(ut),ut.connect(ye);let ft=It.createGain();ft.gain.value={U:.8,L:.55,C:.3,S:.5}[$()],ut.connect(ft),ft.connect(ge),Z.start(v)}function je(){pe=!pe,ht("#sndBtn").textContent=pe?"\uD6A8\uACFC\uC74C \uCF2C":"\uD6A8\uACFC\uC74C \uB054",It?ye.gain.value=pe?.5:0:Xe()}let he=_u({btn:ht("#bgm"),load:async()=>(await fetch(t("snd/salve.mp3"))).arrayBuffer(),label:(v,C)=>{v.setAttribute("aria-label",C?"\uBC30\uACBD\uC74C\uC545 \uB044\uAE30":"\uBC30\uACBD\uC74C\uC545 \uCF1C\uAE30")}});ht("#bgm").onclick=()=>{Xe(),he.toggle(It),ht("#bgm").blur()};let di=v=>{Xe(),It&&(It.state!=="running"&&It.resume(),!(v.target.closest&&v.target.closest("#bgm"))&&Vt&&!he.state.len&&he.start(It))};for(let v of["click","touchend","keydown"])addEventListener(v,di,{passive:!0});document.addEventListener("visibilitychange",()=>{It&&(document.hidden?It.suspend():It.resume())});let Ne=null,Wi=gu({cam:a,canvas:n,poi:[...i.poi,...vu,...bu],me:S,INFO:Hi,cur:()=>Ne,gw:.84,pick:v=>G(v)});ht("#mkBtn").onclick=()=>{ht("#mkBtn").textContent=Wi.toggle()?"\uD45C\uC2DC \uCF2C":"\uD45C\uC2DC \uB054"};function zn(){if(performance.now()<_n)return;let v=[-Math.sin(S.yaw)*Math.cos(S.pitch),Math.sin(S.pitch),-Math.cos(S.yaw)*Math.cos(S.pitch)],C=null,O=.62;for(let k of i.poi){let Z=[k.p[0]-S.x,k.p[1]-S.eye,k.p[2]-S.z],nt=Math.hypot(...Z),ut=Math.hypot(Z[0],Z[2]);if(Math.abs(Z[1])>(k.up?16:4.5))continue;let ft=k.r||12;if(ut>ft||k.up&&S.pitch<.32||k.n[1]===0&&Z[0]*k.n[0]+Z[2]*k.n[2]>0)continue;let st=(Z[0]*v[0]+Z[1]*v[1]+Z[2]*v[2])/nt,Lt=st-ut/ft*.12+(k.up?.05:0);Lt>O&&(O=Lt,C=k)}wn(C&&C.k,!1)}function wn(v,C){if(v===Ne){C&&ht("#card").classList.add("open");return}Ne=v;let O=ht("#card"),k=Hi[v];if(!k){O.classList.remove("on","open");return}ht("#card h2").textContent=k.t,ht("#card .s").textContent=k.s,ht("#card p").textContent=k.d,ht("#big").hidden=!k.img,O.classList.toggle("open",!!C),O.classList.add("on"),O.scrollTop=0}let Gt={k:1,x:0,y:0},Be=ht("#zoom img"),dn=()=>{Be.style.transform=`translate(${Gt.x}px,${Gt.y}px) scale(${Gt.k})`};function be(){let v=Hi[Ne];if(!(!v||!v.img)){Be.src=e(v.img),Be.alt=v.t,ht("#zoom figcaption").textContent=v.t+" \xB7 "+v.s,Gt.k=1,Gt.x=Gt.y=0,dn(),ht("#zoom").hidden=!1;for(let C in Nt)Nt[C]=0}}function ke(){ht("#zoom").hidden=!0}{let v=ht("#zoom"),C=new Map,O=0,k=1,Z=0;v.addEventListener("pointerdown",ut=>{if(ut.target.id!=="zx"&&(v.setPointerCapture(ut.pointerId),C.set(ut.pointerId,[ut.clientX,ut.clientY]),Z=0,C.size===2)){let[ft,st]=[...C.values()];O=Math.hypot(ft[0]-st[0],ft[1]-st[1]),k=Gt.k}}),v.addEventListener("pointermove",ut=>{let ft=C.get(ut.pointerId);if(!ft)return;let st=ut.clientX-ft[0],Lt=ut.clientY-ft[1];if(Z+=Math.abs(st)+Math.abs(Lt),C.set(ut.pointerId,[ut.clientX,ut.clientY]),C.size===1)Gt.k>1&&(Gt.x+=st,Gt.y+=Lt);else{let[At,Yt]=[...C.values()],Se=Math.max(1,Math.min(6,k*Math.hypot(At[0]-Yt[0],At[1]-Yt[1])/O)),xe=(At[0]+Yt[0])/2-innerWidth/2,ze=(At[1]+Yt[1])/2-innerHeight/2;Gt.x=xe-(xe-Gt.x)*Se/Gt.k,Gt.y=ze-(ze-Gt.y)*Se/Gt.k,Gt.k=Se}Gt.k===1&&(Gt.x=Gt.y=0),dn()});let nt=0;for(let ut of["pointerup","pointercancel"])v.addEventListener(ut,ft=>{if(C.delete(ft.pointerId),ut==="pointerup"&&Z<8){let st=performance.now();st-nt<320?(Gt.k=Gt.k>1?1:2.6,Gt.x=Gt.y=0,dn(),nt=0):nt=st}});ht("#zx").onclick=ke}let vn=ht("#map canvas"),qe=vn.getContext("2d"),pc="",Dr=document.createElement("canvas"),Xi=2.35,Nr=v=>75+v*Xi,Fr=v=>52+v*Xi;Dr.width=vn.width=300,Dr.height=vn.height=350;function Su(v){if(v!==pc){pc=v;let C=Dr.getContext("2d");C.setTransform(2,0,0,2,0,0),C.clearRect(0,0,150,175);let O=v==="U"?11:v==="C"?-5.5:0;C.fillStyle="#b99b6f";for(let k of i.walk)(k.ramp?!(v==="S"||v==="C"&&k.ramp[1]===-5.5||v==="L"&&Math.max(k.ramp[1],k.ramp[3])<7||v==="U"&&k.ramp[3]===11):v==="S"?Math.abs(k.x0)<8&&Math.abs(k.x1)<8:Math.abs(k.y-O)>.1&&!(v==="L"&&k.y>2&&k.y<5))||(C.globalAlpha=k.ramp?.5:.95,k.circle?(C.beginPath(),C.arc(Nr(0),Fr(0),k.circle[2]*Xi,Math.PI,0),C.fill()):C.fillRect(Nr(k.x0),Fr(k.z0),(k.x1-k.x0)*Xi,(k.z1-k.z0)*Xi));C.globalAlpha=1,C.fillStyle="#4a3323";for(let k of i.solid)!k.hole&&k.y===O&&v!=="S"&&C.fillRect(Nr(k.x0),Fr(k.z0),(k.x1-k.x0)*Xi,(k.z1-k.z0)*Xi)}qe.setTransform(1,0,0,1,0,0),qe.clearRect(0,0,300,350),qe.drawImage(Dr,0,0),qe.setTransform(2,0,0,2,0,0),qe.translate(Nr(S.x),Fr(S.z)),qe.rotate(-S.yaw),qe.fillStyle="rgba(255,240,200,.35)",qe.beginPath(),qe.moveTo(0,0),qe.arc(0,0,16,-Math.PI/2-.5,-Math.PI/2+.5),qe.fill(),qe.fillStyle="#fff",qe.beginPath(),qe.moveTo(0,-5),qe.lineTo(3.6,4),qe.lineTo(-3.6,4),qe.fill()}let Ga=0;function wu(v){let C=ht("#card").classList,O=Math.hypot(S.v,S.sv)>.35,k=oe&&oe.P.length;O||k?(Ga=v+500,C.add("mini"),(O||!oe.face)&&C.remove("open")):v>Ga&&(C.remove("mini"),C.contains("open")&&(_n=Math.max(_n,v+400)))}let mc="",gc=performance.now(),Zs=0,Ys=0,Qn=(v,C,O)=>v+(C-v)*O;function xc(v){let C=1-Math.exp(-v*9),O=Nt.run?5.2:2.5,k=((Nt.f?1:0)-(Nt.b?.8:0)-as.y)*O,Z=((Nt.sr?1:0)-(Nt.sl?1:0)+as.x)*O*.7,nt=((Nt.l?1:0)-(Nt.r?1:0))*1.45;(k||Z||nt)&&Kn(),vt(v),S.v=Qn(S.v,k,C),S.sv=Qn(S.sv,Z,C),S.w=Qn(S.w,nt,1-Math.exp(-v*11)),S.yaw+=S.w*v,S.pitch=Math.max(-1.2,Math.min(1.45,S.pitch+((Nt.pu?1:0)-(Nt.pd?1:0))*v*.9)),!Nt.pu&&!Nt.pd&&!bn&&!oe&&Math.abs(S.v)>1&&S.pitch>.5&&(S.pitch=Qn(S.pitch,.12,v*1.2));let ut=Math.sin(S.yaw),ft=Math.cos(S.yaw),st=(-ut*S.v+ft*S.sv)*v,Lt=(-ft*S.v-ut*S.sv)*v,At=S.x,Yt=S.z;Math.hypot(st,Lt)>1e-5&&Q(st,Lt);let Se=Math.hypot(S.x-At,S.z-Yt),xe=S.bob;S.bob+=Se*1.38,Math.floor(xe)!==Math.floor(S.bob)&&Ft(),S.eye=Qn(S.eye,S.y+1.62,1-Math.exp(-v*11))}function Or(v){let C=performance.now(),O=Math.min(.12,(C-gc)/1e3);gc=C,v&&(O=0),l.uTime.value=C/1e3%1e3;let k=$();Vt&&ht("#zoom").hidden?xc(O):qt||(S.yaw=Math.sin(C/9e3)*.16),Dt?(pt-=O*2.6,(pt<=0||v)&&R(Dt,!0)):pt=v?1:Math.min(1,pt+O*1.4);let Z=$();Z!==mc&&(mc=Z,document.querySelectorAll("#hud [data-go]").forEach(st=>st.setAttribute("aria-pressed",st.dataset.go===Z)));let nt={U:["U","S"],L:["L","S","C"],C:["C","L"],S:["S","U","L"]}[Z];if(wt(1),P||(w=[Z]),Ys%30===0&&!P){let st=[...nt,...zt];Z==="U"&&Math.abs(S.x)>8.5&&st.push("L"),Z==="L"&&Math.abs(S.x)>8.5&&S.z<0&&st.push("U"),Z==="L"&&!st.includes("C")&&st.push("C"),Z==="U"&&Math.abs(S.x)<=8.5&&st.splice(0,99,"U","S",...zt),ve([...new Set(st)]).catch(()=>{}),we(st,C);for(let Lt of nt)if(Ot(Lt)&&!Kt[Lt]){fn(Lt);break}}Ke(nt.filter(st=>Ct[st])),Ee.visible=Z==="U"||Z==="S"&&S.y>7,St=v?dt[Z]:Qn(St,dt[Z],1-Math.exp(-O*1.6)),_t.uniforms.uEx.value=St,_t.uniforms.uT.value=C%977/977,_t.uniforms.uFade.value=Math.max(0,pt)*(qt||Vt?1:.8),l.uHz.value=Mt[Z][0],l.uHaze.value.setRGB(...Mt[Z][1]);let ut=S.bob*Math.PI;a.position.set(S.x+Math.cos(ut)*.012*Math.min(1,Math.abs(S.v)),S.eye+Math.abs(Math.sin(ut))*.028*Math.min(1,Math.abs(S.v)),S.z),a.rotation.set(S.pitch,S.yaw,0),(!ht("#zoom").hidden||S.v>.5||oe&&oe.P.length)&&(Qe=Qn(Qe,1,1-Math.exp(-O*4))),Math.abs(Wt-Qe)>.001&&(Wt=Qn(Wt,Qe,1-Math.exp(-O*12)),a.fov=Ue/Wt,a.updateProjectionMatrix()),Ln.visible&&Ln.scale.setScalar(1+.12*Math.sin(C/180)),a.updateMatrixWorld(),l.uEye.value.copy(a.position);let ft=Z==="U"?11:Z==="L"?0:Z==="C"?-5.5:null;ft!==null&&Math.abs(S.y-ft)<.05?gn(ft):(l.uReflOn.value=0,l.uReflY.value=-99),!ht("#map").hidden&&Vt&&Su(Z==="S"?S.y>5.6?"U":"L":Z),Vt&&(Tu(),wu(C)),Vt&&Ys%6===0&&zn(),Vt&&Wi.draw(),Ys++,me.render(O),v||(Zs=Zs*.97+Math.min(200,C-(Or.p||C))*.03,Or.p=C,Ys>240&&Ys%90===0&&Zs>38&&Vt&&ht("#load").hidden&&!u.length&&document.visibilityState==="visible"&&(document.documentElement.classList.contains("plain")?Qt?r>Math.min(devicePixelRatio,1.5)&&(r-=.25,T()):(Qt=!0,T()):document.documentElement.classList.add("plain"),Zs=20))}let Tu=yu({me:S,NAME:lt,zone:$,show:wn,hold:v=>{_n=performance.now()+v},pinned:()=>_n,busy:()=>!Vt||!ht("#guide").hidden||performance.now()<_n,compact:!0});window.__t={bgm:he,tap:q,walkTo:D,route:y,enter:Rt,size:T,get pr(){return r},get auto(){return oe},get slow(){return Zs},ASTC:x,TEX:M,prog:se,full:Ot,mem:()=>{let v={};for(let C of["U","L","C","S"])v[C]=+(re(C).reduce((O,k)=>O+k.bytes,0)/1e6).toFixed(1);return v.all=+(Object.values(M).reduce((C,O)=>C+O.bytes,0)/1e6).toFixed(1),v.raw=Object.values(M).filter(C=>C.map&&!C.map.isCompressedTexture).map(C=>C.k),v},me:S,go:R,frame:Or,begin:ae,keys:Nt,tick:xc,free:xt,step:Q,zone:$,scn:i,START:j,look:zn,openZoom:be,get cur(){return Ne}};let _c=()=>{Or(),requestAnimationFrame(_c)};g||(ht("#map").hidden=!1),"serviceWorker"in navigator&&isSecureContext&&(navigator.serviceWorker.register("sw.js").catch(()=>{}),(async()=>{let v=["./","data/meta.json","manifest.webmanifest","icon-180.png","icon-192.png"],C=/KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\//i.test(navigator.userAgent),O=[...new Set([...Object.keys(i.files).map(Xt=>t(Xt)),...[...document.querySelectorAll("script[src]")].map(Xt=>Xt.src)].map(Xt=>new URL(Xt,location.href).href))],k=new Set(O),Z=await caches.open("assisi");for(let Xt of await Z.keys())/\?[0-9a-f]{8}$/.test(Xt.url)&&!k.has(Xt.url)&&Z.delete(Xt);let nt=async()=>new Set((await Z.keys()).map(Xt=>Xt.url)),ut=async()=>{let Xt=await nt();return O.every(He=>Xt.has(He))&&v.every(He=>Xt.has(new URL(He,location.href).href))},ft=ht("#offBtn"),st=ht("#save"),Lt=Xt=>{ht("#offMsg").textContent=Xt,ht("#saveMsg").textContent=Xt},At="\uC57D "+i.mb+"MB",Yt=await ut()?"done":kn()&&localStorage.getItem("nosave")?"paused":"idle",Se=!1,xe=!1,ze=()=>{let Xt=kn(),He=!!window.__inst,yn=!Xt&&(ui||C);ft.hidden=Yt==="done"&&(Xt||!(He||yn)),st.hidden=!(Yt==="run"||Yt==="paused"||Yt==="bad"),ht("#saveBtn").textContent=ft.textContent=Yt==="run"?"\uBA48\uCD94\uAE30":"\uC774\uC5B4\uC11C \uC800\uC7A5",Yt!=="run"&&(Yt==="done"?(Lt(Xt||!yn?"\uC804\uCCB4\uAC00 \uC800\uC7A5\uB418\uC5B4 \uC788\uC5B4 \uC778\uD130\uB137 \uC5C6\uC774\uB3C4 \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.":"\uD648 \uD654\uBA74\uC5D0 \uCD94\uAC00\uD558\uBA74 \uC571\uCC98\uB7FC \uC5F4\uB9BD\uB2C8\uB2E4."),ft.textContent="\uD648 \uD654\uBA74\uC5D0 \uC124\uCE58\uD558\uAE30"):Yt==="bad"?Lt("\uB2E4 \uBC1B\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uBC1B\uC740 \uB370\uAE4C\uC9C0\uB294 \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4."):Yt==="paused"?Lt(xe?"\uC9C0\uAE08\uC740 \uD734\uB300\uD3F0 \uB370\uC774\uD130\uB77C \uC804\uCCB4 \uC800\uC7A5("+At+")\uC744 \uBBF8\uB8E8\uC5C8\uC2B5\uB2C8\uB2E4.":"\uC804\uCCB4 \uC800\uC7A5\uC744 \uBA48\uCD94\uC5C8\uC2B5\uB2C8\uB2E4. "+At+", \uC640\uC774\uD30C\uC774\uC5D0\uC11C \uAD8C\uD569\uB2C8\uB2E4."):yn?(ft.textContent="\uD648 \uD654\uBA74\uC5D0 \uC124\uCE58\uD558\uAE30",Lt("\uD648 \uD654\uBA74\uC5D0\uC11C \uCC98\uC74C \uC5F4\uBA74 \uC804\uCCB4("+At+")\uAC00 \uC800\uC808\uB85C \uC800\uC7A5\uB429\uB2C8\uB2E4. \uC640\uC774\uD30C\uC774\uC5D0\uC11C \uAD8C\uD569\uB2C8\uB2E4.")):(ft.textContent=He&&!Xt?"\uD648 \uD654\uBA74\uC5D0 \uC124\uCE58\uD558\uACE0 \uC804\uCCB4 \uC800\uC7A5":"\uC778\uD130\uB137 \uC5C6\uC774 \uBCF4\uB3C4\uB85D \uC804\uCCB4 \uC800\uC7A5",Lt(At+", \uC640\uC774\uD30C\uC774\uC5D0\uC11C \uAD8C\uD569\uB2C8\uB2E4.")))},jn=async()=>{if(Yt==="run"||Yt==="done")return;Yt="run",Se=xe=!1,localStorage.removeItem("nosave"),Lt("\uC804\uCCB4\uB97C \uC800\uC7A5\uD558\uB294 \uC911 0%"),ze(),navigator.storage?.persist?.().catch(()=>{});let Xt=0;await Promise.all(v.map(async Ye=>{try{let Un=await fetch(Ye,{cache:"reload"});if(!Un.ok)throw 0;await Z.put(Ye,Un)}catch{Xt++}}));let He=await nt(),yn=O.filter(Ye=>!He.has(Ye)),Br=async()=>{let Ye=await nt();Yt==="run"&&!Se&&Lt("\uC804\uCCB4\uB97C \uC800\uC7A5\uD558\uB294 \uC911 "+Math.floor(O.filter(Un=>Ye.has(Un)).length/O.length*100)+"% \xB7 \uB05D\uB0A0 \uB54C\uAE4C\uC9C0 \uCF1C \uB450\uC138\uC694")},Ha=setInterval(Br,700);Br(),await Promise.all([0,1,2,3].map(async()=>{for(;yn.length&&!Se&&Xt<8;){for(;L()&&!Se;)await new Promise(Un=>setTimeout(Un,250));if(Se)break;let Ye=yn.shift();if(!Ye)break;try{if(await Z.match(Ye))continue;let Un=await fetch(Ye);if(!Un.ok)throw 0;await Z.put(Ye,Un)}catch{Xt++}}})),clearInterval(Ha),Yt=await ut()?"done":Se?"paused":"bad",Yt==="done"&&localStorage.setItem("saved","1"),ze()},en=()=>{Se=!0,localStorage.setItem("nosave","1")},Ti=async()=>{let Xt=window.__inst;window.__inst=null,Xt.prompt(),await Xt.userChoice.catch(()=>{}),ze()};ht("#saveBtn").onclick=()=>Yt==="run"?en():jn(),ft.onclick=()=>{if(Yt==="run")return en();if(!kn()&&(ui||C)&&Yt!=="paused"&&Yt!=="bad")return ue();window.__inst&&Ti(),jn()};let ue=()=>{ht("#info").hidden=!0,ht("#fsAgain").hidden=!0,ht("#fsT").textContent="\uD648 \uD654\uBA74\uC5D0 \uC124\uCE58\uD558\uAE30";let Xt=ht("#fsHelp ol");Xt.hidden=C,ht("#fsMore").hidden=C,ht("#fsWhy").textContent=C?"\uC9C0\uAE08\uC740 \uB2E4\uB978 \uC571 \uC548\uC5D0\uC11C \uC5F4\uB824 \uC788\uC5B4 \uC124\uCE58\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uD654\uBA74\uC758 \uBA54\uB274\uC5D0\uC11C \u300C\uB2E4\uB978 \uBE0C\uB77C\uC6B0\uC800\uB85C \uC5F4\uAE30\u300D\uB97C \uACE8\uB77C "+(ui?"\uC0AC\uD30C\uB9AC":"\uD06C\uB86C")+"\uC5D0\uC11C \uC5F0 \uB2E4\uC74C, \uB2E4\uC2DC \uC774 \uB2E8\uCD94\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694.":(Jt?"\uC544\uC774\uD328\uB4DC":"\uC544\uC774\uD3F0")+"\uC5D0\uC11C\uB294 \uC544\uB798 \uC21C\uC11C\uB300\uB85C \uC9C1\uC811 \uCD94\uAC00\uD574 \uC8FC\uC154\uC57C \uD569\uB2C8\uB2E4.",ht("#fsMore").textContent="\uCC98\uC74C \uC5F4\uBA74 \uC804\uCCB4("+At+")\uAC00 \uC800\uC808\uB85C \uC800\uC7A5\uB418\uACE0, \uADF8 \uB4A4\uB85C\uB294 \uC778\uD130\uB137 \uC5C6\uC774\uB3C4 \uC5F4\uB9BD\uB2C8\uB2E4. \uC640\uC774\uD30C\uC774\uC5D0\uC11C \uC5EC\uC2DC\uAE30\uB97C \uAD8C\uD569\uB2C8\uB2E4.",ht("#fsHelp").hidden=!1,ht("#fsHelp").scrollTop=0},Jt=!/iPhone|iPod/.test(navigator.userAgent),_e=()=>{if(!(Yt==="done"||Yt==="run"||!navigator.onLine||localStorage.getItem("nosave")||!(kn()||localStorage.getItem("saved")))){if(navigator.connection?.type==="cellular"){Yt="paused",xe=!0,ze();return}jn()}};addEventListener("caninstall",ze),addEventListener("appinstalled",()=>{window.__inst=null,ze()}),addEventListener("online",_e),document.addEventListener("visibilitychange",()=>{!document.hidden&&Yt==="bad"&&_e()}),ze(),_e(),window.__save={get state(){return Yt},all:O,paint:ze}})().catch(v=>console.warn(v))),ht("#title").classList.add("ready"),In(),ka(""),_c()})().catch(i=>{console.error(i),ka(navigator.onLine?"\uC2DC\uC791\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4: "+i.message:"\uC778\uD130\uB137\uC5D0 \uC5F0\uACB0\uB418\uC5B4 \uC788\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uCC98\uC74C \uD55C \uBC88\uC740 \uC5F0\uACB0\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.")});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
