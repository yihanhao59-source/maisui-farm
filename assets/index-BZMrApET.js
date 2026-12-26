(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const DA="187",vu=0,Ml=1,xu=2,rr=1,wu=2,$s=3,Yi=0,gn=1,Ai=2,Ms=0,ar=1,El=2,Pl=3,Cl=4,Mu=5,gs=100,Eu=101,Pu=102,Cu=103,_u=104,Bu=200,Su=201,bu=202,yu=203,Zc=204,$c=205,Du=206,Tu=207,Ru=208,Lu=209,Iu=210,Uu=211,Fu=212,Qu=213,Nu=214,yo=0,Do=1,To=2,hr=3,Ro=4,Lo=5,Io=6,Uo=7,ef=0,zu=1,Hu=2,ui=0,tf=1,nf=2,sf=3,rf=4,af=5,of=6,Af=7,lf=300,bs=301,dr=302,Qa=303,Na=304,Fo=1e3,ci=1001,Qo=1002,Jt=1003,Ou=1004,Lr=1005,hn=1006,za=1007,Ci=1008,En=1009,cf=1010,ff=1011,pr=1012,TA=1013,qn=1014,Qn=1015,jn=1016,RA=1017,LA=1018,ys=1020,uf=35902,hf=35899,df=1021,pf=1022,Wn=1023,bi=1026,_i=1027,IA=1028,UA=1029,Ki=1030,FA=1031,QA=1033,Aa=33776,la=33777,ca=33778,fa=33779,No=35840,zo=35841,Ho=35842,Oo=35843,Go=36196,ko=37492,Vo=37496,Xo=37488,Wo=37489,xa=37490,Yo=37491,Ko=37808,Jo=37809,qo=37810,jo=37811,Zo=37812,$o=37813,eA=37814,tA=37815,nA=37816,iA=37817,sA=37818,rA=37819,aA=37820,oA=37821,AA=36492,lA=36494,cA=36495,fA=36283,uA=36284,wa=36285,hA=36286,Gu=3200,dA=0,ku=1,Pi="",Mn="srgb",Ma="srgb-linear",Ea="linear",Et="srgb",Ha=7680,Vu=519,Xu=512,Wu=513,Yu=514,gf=515,Ku=516,Ju=517,mf=518,vf=519,qu=35044,_l="300 es",Nn=2e3,gr=2001;function ju(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zu(){const i=Pa("canvas");return i.style.display="block",i}const Bl={};function Sl(...i){const e="THREE."+i.shift();console.log(e,...i)}function xf(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=xf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function pt(...i){i=xf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ua(...i){const e=i.join(" ");e in Bl||(Bl[e]=!0,Ge(...i))}function $u(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const eh={[yo]:yo,[To]:Io,[Ro]:Ro,[hr]:Lo,[Do]:Do,[Io]:To,[Uo]:Uo,[Lo]:hr};class ji{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Oa=Math.PI/180,pA=180/Math.PI;function Qs(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function th(i,e){return(i%e+e)%e}function Ga(i,e,t){return(1-t)*i+t*e}function nh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function NA(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ih(i,e){if(e.constructor===Float32Array)return i;const t=NA(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function sh(i,e){if(e.constructor===Float32Array)return i;const t=NA(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const al=class al{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};al.prototype.isVector2=!0;let Me=al;class Ns{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,A){let l=n[s+0],o=n[s+1],c=n[s+2],h=n[s+3],f=r[a+0],u=r[a+1],g=r[a+2],m=r[a+3];if(h!==m||l!==f||o!==u||c!==g){let d=l*f+o*u+c*g+h*m;d<0&&(f=-f,u=-u,g=-g,m=-m,d=-d);let p=1-A;if(d<.9995){const x=Math.acos(d),P=Math.sin(x);p=Math.sin(p*x)/P,A=Math.sin(A*x)/P,l=l*p+f*A,o=o*p+u*A,c=c*p+g*A,h=h*p+m*A}else{l=l*p+f*A,o=o*p+u*A,c=c*p+g*A,h=h*p+m*A;const x=1/Math.sqrt(l*l+o*o+c*c+h*h);l*=x,o*=x,c*=x,h*=x}}e[t]=l,e[t+1]=o,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const A=n[s],l=n[s+1],o=n[s+2],c=n[s+3],h=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return e[t]=A*g+c*h+l*u-o*f,e[t+1]=l*g+c*f+o*h-A*u,e[t+2]=o*g+c*u+A*f-l*h,e[t+3]=c*g-A*h-l*f-o*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,A=Math.cos,l=Math.sin,o=A(n/2),c=A(s/2),h=A(r/2),f=l(n/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*c*h+o*u*g,this._y=o*u*h-f*c*g,this._z=o*c*g+f*u*h,this._w=o*c*h-f*u*g;break;case"YXZ":this._x=f*c*h+o*u*g,this._y=o*u*h-f*c*g,this._z=o*c*g-f*u*h,this._w=o*c*h+f*u*g;break;case"ZXY":this._x=f*c*h-o*u*g,this._y=o*u*h+f*c*g,this._z=o*c*g+f*u*h,this._w=o*c*h-f*u*g;break;case"ZYX":this._x=f*c*h-o*u*g,this._y=o*u*h+f*c*g,this._z=o*c*g-f*u*h,this._w=o*c*h+f*u*g;break;case"YZX":this._x=f*c*h+o*u*g,this._y=o*u*h+f*c*g,this._z=o*c*g-f*u*h,this._w=o*c*h-f*u*g;break;case"XZY":this._x=f*c*h-o*u*g,this._y=o*u*h-f*c*g,this._z=o*c*g+f*u*h,this._w=o*c*h+f*u*g;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],A=t[5],l=t[9],o=t[2],c=t[6],h=t[10],f=n+A+h;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(c-l)*u,this._y=(r-o)*u,this._z=(a-s)*u}else if(n>A&&n>h){const u=2*Math.sqrt(1+n-A-h);this._w=(c-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+o)/u}else if(A>h){const u=2*Math.sqrt(1+A-n-h);this._w=(r-o)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+c)/u}else{const u=2*Math.sqrt(1+h-n-A);this._w=(a-s)/u,this._x=(r+o)/u,this._y=(l+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,A=t._x,l=t._y,o=t._z,c=t._w;return this._x=n*c+a*A+s*o-r*l,this._y=s*c+a*l+r*A-n*o,this._z=r*c+a*o+n*l-s*A,this._w=a*c-n*A-s*l-r*o,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,A=this.dot(e);A<0&&(n=-n,s=-s,r=-r,a=-a,A=-A);let l=1-t;if(A<.9995){const o=Math.acos(A),c=Math.sin(o);l=Math.sin(l*o)/c,t=Math.sin(t*o)/c,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ol=class ol{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,A=e.z,l=e.w,o=2*(a*s-A*n),c=2*(A*t-r*s),h=2*(r*n-a*t);return this.x=t+l*o+a*h-A*c,this.y=n+l*c+A*o-r*h,this.z=s+l*h+r*c-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,A=t.y,l=t.z;return this.x=s*l-r*A,this.y=r*a-n*l,this.z=n*A-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ka.copy(this).projectOnVector(e),this.sub(ka)}reflect(e){return this.sub(ka.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ol.prototype.isVector3=!0;let F=ol;const ka=new F,bl=new Ns,Al=class Al{constructor(e,t,n,s,r,a,A,l,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,A,l,o)}set(e,t,n,s,r,a,A,l,o){const c=this.elements;return c[0]=e,c[1]=s,c[2]=A,c[3]=t,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],A=n[3],l=n[6],o=n[1],c=n[4],h=n[7],f=n[2],u=n[5],g=n[8],m=s[0],d=s[3],p=s[6],x=s[1],P=s[4],M=s[7],_=s[2],S=s[5],v=s[8];return r[0]=a*m+A*x+l*_,r[3]=a*d+A*P+l*S,r[6]=a*p+A*M+l*v,r[1]=o*m+c*x+h*_,r[4]=o*d+c*P+h*S,r[7]=o*p+c*M+h*v,r[2]=f*m+u*x+g*_,r[5]=f*d+u*P+g*S,r[8]=f*p+u*M+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],A=e[5],l=e[6],o=e[7],c=e[8];return t*a*c-t*A*o-n*r*c+n*A*l+s*r*o-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],A=e[5],l=e[6],o=e[7],c=e[8],h=c*a-A*o,f=A*l-c*r,u=o*r-a*l,g=t*h+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/g;return e[0]=h*m,e[1]=(s*o-c*n)*m,e[2]=(A*n-s*a)*m,e[3]=f*m,e[4]=(c*t-s*l)*m,e[5]=(s*r-A*t)*m,e[6]=u*m,e[7]=(n*l-o*t)*m,e[8]=(a*t-n*r)*m,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,A){const l=Math.cos(r),o=Math.sin(r);return this.set(n*l,n*o,-n*(l*a+o*A)+a+e,-s*o,s*l,-s*(-o*a+l*A)+A+t,0,0,1),this}scale(e,t){return ua("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Va.makeScale(e,t)),this}rotate(e){return ua("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Va.makeRotation(-e)),this}translate(e,t){return ua("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Va.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Al.prototype.isMatrix3=!0;let ke=Al;const Va=new ke,yl=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dl=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rh(){const i={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?Ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ma]:{primaries:e,whitePoint:n,transfer:Ea,toXYZ:yl,fromXYZ:Dl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:yl,fromXYZ:Dl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}const ct=rh();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let es;class ah{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{es===void 0&&(es=Pa("canvas")),es.width=e.width,es.height=e.height;const s=es.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Pa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hi(t[n]/255)*255):t[n]=hi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let oh=0;class zA{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=Qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,A=s.length;a<A;a++)s[a].isDataTexture?r.push(Xa(s[a].image)):r.push(Xa(s[a]))}else r=Xa(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ah.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let Ah=0;const Wa=new F;class rn extends ji{constructor(e=rn.DEFAULT_IMAGE,t=rn.DEFAULT_MAPPING,n=ci,s=ci,r=hn,a=Ci,A=Wn,l=En,o=rn.DEFAULT_ANISOTROPY,c=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=Qs(),this.name="",this.source=new zA(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=A,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wa).x}get height(){return this.source.getSize(Wa).y}get depth(){return this.source.getSize(Wa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fo:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case Qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fo:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case Qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=lf;rn.DEFAULT_ANISOTROPY=1;const ll=class ll{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,o=l[0],c=l[4],h=l[8],f=l[1],u=l[5],g=l[9],m=l[2],d=l[6],p=l[10];if(Math.abs(c-f)<.01&&Math.abs(h-m)<.01&&Math.abs(g-d)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+m)<.1&&Math.abs(g+d)<.1&&Math.abs(o+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(o+1)/2,M=(u+1)/2,_=(p+1)/2,S=(c+f)/4,v=(h+m)/4,C=(g+d)/4;return P>M&&P>_?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=S/n,r=v/n):M>_?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=C/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=v/r,s=C/r),this.set(n,s,r,t),this}let x=Math.sqrt((d-g)*(d-g)+(h-m)*(h-m)+(f-c)*(f-c));return Math.abs(x)<.001&&(x=1),this.x=(d-g)/x,this.y=(h-m)/x,this.z=(f-c)/x,this.w=Math.acos((o+u+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ll.prototype.isVector4=!0;let Dt=ll;class lh extends ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new zA(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends lh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class wf extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ch extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Da=class Da{constructor(e,t,n,s,r,a,A,l,o,c,h,f,u,g,m,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,A,l,o,c,h,f,u,g,m,d)}set(e,t,n,s,r,a,A,l,o,c,h,f,u,g,m,d){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=A,p[13]=l,p[2]=o,p[6]=c,p[10]=h,p[14]=f,p[3]=u,p[7]=g,p[11]=m,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Da().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ts.setFromMatrixColumn(e,0).length(),r=1/ts.setFromMatrixColumn(e,1).length(),a=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),A=Math.sin(n),l=Math.cos(s),o=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=a*c,u=a*h,g=A*c,m=A*h;t[0]=l*c,t[4]=-l*h,t[8]=o,t[1]=u+g*o,t[5]=f-m*o,t[9]=-A*l,t[2]=m-f*o,t[6]=g+u*o,t[10]=a*l}else if(e.order==="YXZ"){const f=l*c,u=l*h,g=o*c,m=o*h;t[0]=f+m*A,t[4]=g*A-u,t[8]=a*o,t[1]=a*h,t[5]=a*c,t[9]=-A,t[2]=u*A-g,t[6]=m+f*A,t[10]=a*l}else if(e.order==="ZXY"){const f=l*c,u=l*h,g=o*c,m=o*h;t[0]=f-m*A,t[4]=-a*h,t[8]=g+u*A,t[1]=u+g*A,t[5]=a*c,t[9]=m-f*A,t[2]=-a*o,t[6]=A,t[10]=a*l}else if(e.order==="ZYX"){const f=a*c,u=a*h,g=A*c,m=A*h;t[0]=l*c,t[4]=g*o-u,t[8]=f*o+m,t[1]=l*h,t[5]=m*o+f,t[9]=u*o-g,t[2]=-o,t[6]=A*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,u=a*o,g=A*l,m=A*o;t[0]=l*c,t[4]=m-f*h,t[8]=g*h+u,t[1]=h,t[5]=a*c,t[9]=-A*c,t[2]=-o*c,t[6]=u*h+g,t[10]=f-m*h}else if(e.order==="XZY"){const f=a*l,u=a*o,g=A*l,m=A*o;t[0]=l*c,t[4]=-h,t[8]=o*c,t[1]=f*h+m,t[5]=a*c,t[9]=u*h-g,t[2]=g*h-u,t[6]=A*c,t[10]=m*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fh,e,uh)}lookAt(e,t,n){const s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),gi.crossVectors(n,xn),gi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),gi.crossVectors(n,xn)),gi.normalize(),Ir.crossVectors(xn,gi),s[0]=gi.x,s[4]=Ir.x,s[8]=xn.x,s[1]=gi.y,s[5]=Ir.y,s[9]=xn.y,s[2]=gi.z,s[6]=Ir.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],A=n[4],l=n[8],o=n[12],c=n[1],h=n[5],f=n[9],u=n[13],g=n[2],m=n[6],d=n[10],p=n[14],x=n[3],P=n[7],M=n[11],_=n[15],S=s[0],v=s[4],C=s[8],Q=s[12],T=s[1],R=s[5],O=s[9],W=s[13],y=s[2],I=s[6],K=s[10],b=s[14],z=s[3],N=s[7],X=s[11],J=s[15];return r[0]=a*S+A*T+l*y+o*z,r[4]=a*v+A*R+l*I+o*N,r[8]=a*C+A*O+l*K+o*X,r[12]=a*Q+A*W+l*b+o*J,r[1]=c*S+h*T+f*y+u*z,r[5]=c*v+h*R+f*I+u*N,r[9]=c*C+h*O+f*K+u*X,r[13]=c*Q+h*W+f*b+u*J,r[2]=g*S+m*T+d*y+p*z,r[6]=g*v+m*R+d*I+p*N,r[10]=g*C+m*O+d*K+p*X,r[14]=g*Q+m*W+d*b+p*J,r[3]=x*S+P*T+M*y+_*z,r[7]=x*v+P*R+M*I+_*N,r[11]=x*C+P*O+M*K+_*X,r[15]=x*Q+P*W+M*b+_*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],A=e[5],l=e[9],o=e[13],c=e[2],h=e[6],f=e[10],u=e[14],g=e[3],m=e[7],d=e[11],p=e[15],x=l*u-o*f,P=A*u-o*h,M=A*f-l*h,_=a*u-o*c,S=a*f-l*c,v=a*h-A*c;return t*(m*x-d*P+p*M)-n*(g*x-d*_+p*S)+s*(g*P-m*_+p*v)-r*(g*M-m*S+d*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],A=e[9],l=e[2],o=e[6],c=e[10];return t*(a*c-A*o)-n*(r*c-A*l)+s*(r*o-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],A=e[5],l=e[6],o=e[7],c=e[8],h=e[9],f=e[10],u=e[11],g=e[12],m=e[13],d=e[14],p=e[15],x=t*A-n*a,P=t*l-s*a,M=t*o-r*a,_=n*l-s*A,S=n*o-r*A,v=s*o-r*l,C=c*m-h*g,Q=c*d-f*g,T=c*p-u*g,R=h*d-f*m,O=h*p-u*m,W=f*p-u*d,y=x*W-P*O+M*R+_*T-S*Q+v*C;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/y;return e[0]=(A*W-l*O+o*R)*I,e[1]=(s*O-n*W-r*R)*I,e[2]=(m*v-d*S+p*_)*I,e[3]=(f*S-h*v-u*_)*I,e[4]=(l*T-a*W-o*Q)*I,e[5]=(t*W-s*T+r*Q)*I,e[6]=(d*M-g*v-p*P)*I,e[7]=(c*v-f*M+u*P)*I,e[8]=(a*O-A*T+o*C)*I,e[9]=(n*T-t*O-r*C)*I,e[10]=(g*S-m*M+p*x)*I,e[11]=(h*M-c*S-u*x)*I,e[12]=(A*Q-a*R-l*C)*I,e[13]=(t*R-n*Q+s*C)*I,e[14]=(m*P-g*_-d*x)*I,e[15]=(c*_-h*P+f*x)*I,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,A=e.y,l=e.z,o=r*a,c=r*A;return this.set(o*a+n,o*A-s*l,o*l+s*A,0,o*A+s*l,c*A+n,c*l-s*a,0,o*l-s*A,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,A=t._z,l=t._w,o=r+r,c=a+a,h=A+A,f=r*o,u=r*c,g=r*h,m=a*c,d=a*h,p=A*h,x=l*o,P=l*c,M=l*h,_=n.x,S=n.y,v=n.z;return s[0]=(1-(m+p))*_,s[1]=(u+M)*_,s[2]=(g-P)*_,s[3]=0,s[4]=(u-M)*S,s[5]=(1-(f+p))*S,s[6]=(d+x)*S,s[7]=0,s[8]=(g+P)*v,s[9]=(d-x)*v,s[10]=(1-(f+m))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ts.set(s[0],s[1],s[2]).length();const A=ts.set(s[4],s[5],s[6]).length(),l=ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Rn.copy(this);const o=1/a,c=1/A,h=1/l;return Rn.elements[0]*=o,Rn.elements[1]*=o,Rn.elements[2]*=o,Rn.elements[4]*=c,Rn.elements[5]*=c,Rn.elements[6]*=c,Rn.elements[8]*=h,Rn.elements[9]*=h,Rn.elements[10]*=h,t.setFromRotationMatrix(Rn),n.x=a,n.y=A,n.z=l,this}makePerspective(e,t,n,s,r,a,A=Nn,l=!1){const o=this.elements,c=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s);let g,m;if(l)g=r/(a-r),m=a*r/(a-r);else if(A===Nn)g=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(A===gr)g=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+A);return o[0]=c,o[4]=0,o[8]=f,o[12]=0,o[1]=0,o[5]=h,o[9]=u,o[13]=0,o[2]=0,o[6]=0,o[10]=g,o[14]=m,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,s,r,a,A=Nn,l=!1){const o=this.elements,c=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),u=-(n+s)/(n-s);let g,m;if(l)g=1/(a-r),m=a/(a-r);else if(A===Nn)g=-2/(a-r),m=-(a+r)/(a-r);else if(A===gr)g=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+A);return o[0]=c,o[4]=0,o[8]=0,o[12]=f,o[1]=0,o[5]=h,o[9]=0,o[13]=u,o[2]=0,o[6]=0,o[10]=g,o[14]=m,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Da.prototype.isMatrix4=!0;let xt=Da;const ts=new F,Rn=new xt,fh=new F(0,0,0),uh=new F(1,1,1),gi=new F,Ir=new F,xn=new F,Tl=new xt,Rl=new Ns;class yi{constructor(e=0,t=0,n=0,s=yi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],A=s[8],l=s[1],o=s[5],c=s[9],h=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(st(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,o),this._z=0);break;case"YXZ":this._x=Math.asin(-st(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(A,u),this._z=Math.atan2(l,o)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,o),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(A,u));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,o),this._y=Math.atan2(A,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rl.setFromEuler(this),this.setFromQuaternion(Rl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yi.DEFAULT_ORDER="XYZ";class HA{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hh=0;const Ll=new F,ns=new Ns,ei=new xt,Ur=new F,Gs=new F,dh=new F,ph=new Ns,Il=new F(1,0,0),Ul=new F(0,1,0),Fl=new F(0,0,1),Ql={type:"added"},gh={type:"removed"},is={type:"childadded",child:null},Ya={type:"childremoved",child:null};class Yt extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yt.DEFAULT_UP.clone();const e=new F,t=new yi,n=new Ns,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new ke}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new HA,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(Il,e)}rotateY(e){return this.rotateOnAxis(Ul,e)}rotateZ(e){return this.rotateOnAxis(Fl,e)}translateOnAxis(e,t){return Ll.copy(e).applyQuaternion(this.quaternion),this.position.add(Ll.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Il,e)}translateY(e){return this.translateOnAxis(Ul,e)}translateZ(e){return this.translateOnAxis(Fl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ur.copy(e):Ur.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Gs,Ur,this.up):ei.lookAt(Ur,Gs,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(ei),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ql),is.child=e,this.dispatchEvent(is),is.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gh),Ya.child=e,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ql),is.child=e,this.dispatchEvent(is),is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,e,dh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,ph,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,A=r.length;a<A;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(A=>({...A,boundingBox:A.boundingBox?A.boundingBox.toJSON():void 0,boundingSphere:A.boundingSphere?A.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(A=>({...A})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(A,l){return A[l.uuid]===void 0&&(A[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const A=this.geometry.parameters;if(A!==void 0&&A.shapes!==void 0){const l=A.shapes;if(Array.isArray(l))for(let o=0,c=l.length;o<c;o++){const h=l[o];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const A=[];for(let l=0,o=this.material.length;l<o;l++)A.push(r(e.materials,this.material[l]));s.material=A}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let A=0;A<this.children.length;A++)s.children.push(this.children[A].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let A=0;A<this.animations.length;A++){const l=this.animations[A];s.animations.push(r(e.animations,l))}}if(t){const A=a(e.geometries),l=a(e.materials),o=a(e.textures),c=a(e.images),h=a(e.shapes),f=a(e.skeletons),u=a(e.animations),g=a(e.nodes);A.length>0&&(n.geometries=A),l.length>0&&(n.materials=l),o.length>0&&(n.textures=o),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(A){const l=[];for(const o in A){const c=A[o];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Yt.DEFAULT_UP=new F(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class dn extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mh={type:"move"};class Ka{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const A=this._targetRay,l=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(const m of e.hand.values()){const d=t.getJointPose(m,n),p=this._getHandJoint(o,m);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}const c=o.joints["index-finger-tip"],h=o.joints["thumb-tip"],f=c.position.distanceTo(h.position),u=.02,g=.005;o.inputState.pinching&&f>u+g?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&f<=u-g&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));A!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(A.matrix.fromArray(s.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,s.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(s.linearVelocity)):A.hasLinearVelocity=!1,s.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(s.angularVelocity)):A.hasAngularVelocity=!1,this.dispatchEvent(mh)))}return A!==null&&(A.visible=s!==null),l!==null&&(l.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function Ja(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ft{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=th(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ja(a,r,e+1/3),this.g=Ja(a,r,e),this.b=Ja(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],A=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(A))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(A))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(A))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){const n=Mf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return ct.workingToColorSpace(nn.copy(this),e),Math.round(st(nn.r*255,0,255))*65536+Math.round(st(nn.g*255,0,255))*256+Math.round(st(nn.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(nn.copy(this),t);const n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),A=Math.min(n,s,r);let l,o;const c=(A+a)/2;if(A===a)l=0,o=0;else{const h=a-A;switch(o=c<=.5?h/(a+A):h/(2-a-A),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=o,e.l=c,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Mn){ct.workingToColorSpace(nn.copy(this),e);const t=nn.r,n=nn.g,s=nn.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Fr);const n=Ga(mi.h,Fr.h,t),s=Ga(mi.s,Fr.s,t),r=Ga(mi.l,Fr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new ft;ft.NAMES=Mf;class vh extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ln=new F,ti=new F,qa=new F,ni=new F,ss=new F,rs=new F,Nl=new F,ja=new F,Za=new F,$a=new F,eo=new Dt,to=new Dt,no=new Dt;class Un{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ln.subVectors(e,t),s.cross(Ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ln.subVectors(s,t),ti.subVectors(n,t),qa.subVectors(e,t);const a=Ln.dot(Ln),A=Ln.dot(ti),l=Ln.dot(qa),o=ti.dot(ti),c=ti.dot(qa),h=a*o-A*A;if(h===0)return r.set(0,0,0),null;const f=1/h,u=(o*l-A*c)*f,g=(a*c-A*l)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,n,s,r,a,A,l){return this.getBarycoord(e,t,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(a,ni.y),l.addScaledVector(A,ni.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return eo.setScalar(0),to.setScalar(0),no.setScalar(0),eo.fromBufferAttribute(e,t),to.fromBufferAttribute(e,n),no.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(eo,r.x),a.addScaledVector(to,r.y),a.addScaledVector(no,r.z),a}static isFrontFacing(e,t,n,s){return Ln.subVectors(n,t),ti.subVectors(e,t),Ln.cross(ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Ln.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Un.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,A;ss.subVectors(s,n),rs.subVectors(r,n),ja.subVectors(e,n);const l=ss.dot(ja),o=rs.dot(ja);if(l<=0&&o<=0)return t.copy(n);Za.subVectors(e,s);const c=ss.dot(Za),h=rs.dot(Za);if(c>=0&&h<=c)return t.copy(s);const f=l*h-c*o;if(f<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),t.copy(n).addScaledVector(ss,a);$a.subVectors(e,r);const u=ss.dot($a),g=rs.dot($a);if(g>=0&&u<=g)return t.copy(r);const m=u*o-l*g;if(m<=0&&o>=0&&g<=0)return A=o/(o-g),t.copy(n).addScaledVector(rs,A);const d=c*g-u*h;if(d<=0&&h-c>=0&&u-g>=0)return Nl.subVectors(r,s),A=(h-c)/(h-c+(u-g)),t.copy(s).addScaledVector(Nl,A);const p=1/(d+m+f);return a=m*p,A=f*p,t.copy(n).addScaledVector(ss,a).addScaledVector(rs,A)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Zi{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,A=r.count;a<A;a++)e.isMesh===!0?e.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(e.matrixWorld),this.union(Qr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ks),Nr.subVectors(this.max,ks),as.subVectors(e.a,ks),os.subVectors(e.b,ks),As.subVectors(e.c,ks),vi.subVectors(os,as),xi.subVectors(As,os),Ui.subVectors(as,As);let t=[0,-vi.z,vi.y,0,-xi.z,xi.y,0,-Ui.z,Ui.y,vi.z,0,-vi.x,xi.z,0,-xi.x,Ui.z,0,-Ui.x,-vi.y,vi.x,0,-xi.y,xi.x,0,-Ui.y,Ui.x,0];return!io(t,as,os,As,Nr)||(t=[1,0,0,0,1,0,0,0,1],!io(t,as,os,As,Nr))?!1:(zr.crossVectors(vi,xi),t=[zr.x,zr.y,zr.z],io(t,as,os,As,Nr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ii=[new F,new F,new F,new F,new F,new F,new F,new F],In=new F,Qr=new Zi,as=new F,os=new F,As=new F,vi=new F,xi=new F,Ui=new F,ks=new F,Nr=new F,zr=new F,Fi=new F;function io(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fi.fromArray(i,r);const A=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),l=e.dot(Fi),o=t.dot(Fi),c=n.dot(Fi);if(Math.max(-Math.max(l,o,c),Math.min(l,o,c))>A)return!1}return!0}const Nt=new F,Hr=new Me;let xh=0;class Kn extends ji{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qu,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?NA(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hr.fromBufferAttribute(this,t),Hr.applyMatrix3(e),this.setXY(t,Hr.x,Hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ih(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):sh(e,this.array)}}class Ef extends Kn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Pf extends Kn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class St extends Kn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const wh=new Zi,Vs=new F,so=new F;class zs{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):wh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vs.subVectors(e,this.center);const t=Vs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vs.copy(e.center).add(so)),this.expandByPoint(Vs.copy(e.center).sub(so))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Mh=0;const _n=new xt,ro=new Yt,ls=new F,wn=new Zi,Xs=new Zi,Xt=new F;class mn extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ju(e)?Pf:Ef)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return ro.lookAt(e),ro.updateMatrix(),this.applyMatrix4(ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const A=t[r];Xs.setFromBufferAttribute(A),this.morphTargetsRelative?(Xt.addVectors(wn.min,Xs.min),wn.expandByPoint(Xt),Xt.addVectors(wn.max,Xs.max),wn.expandByPoint(Xt)):(wn.expandByPoint(Xs.min),wn.expandByPoint(Xs.max))}wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){const A=t[r],l=this.morphTargetsRelative;for(let o=0,c=A.count;o<c;o++)Xt.fromBufferAttribute(A,o),l&&(ls.fromBufferAttribute(e,o),Xt.add(ls)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Kn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const A=[],l=[],o=new Uint8Array(n.count);for(let Q=0;Q<n.count;Q++)A[Q]=new F,l[Q]=new F;const c=new F,h=new F,f=new F,u=new Me,g=new Me,m=new Me,d=new F,p=new F;function x(Q,T,R){o[Q]=o[T]=o[R]=1,c.fromBufferAttribute(n,Q),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,R),u.fromBufferAttribute(r,Q),g.fromBufferAttribute(r,T),m.fromBufferAttribute(r,R),h.sub(c),f.sub(c),g.sub(u),m.sub(u);const O=1/(g.x*m.y-m.x*g.y);isFinite(O)&&(d.copy(h).multiplyScalar(m.y).addScaledVector(f,-g.y).multiplyScalar(O),p.copy(f).multiplyScalar(g.x).addScaledVector(h,-m.x).multiplyScalar(O),A[Q].add(d),A[T].add(d),A[R].add(d),l[Q].add(p),l[T].add(p),l[R].add(p))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let Q=0,T=P.length;Q<T;++Q){const R=P[Q],O=R.start,W=R.count;for(let y=O,I=O+W;y<I;y+=3)x(e.getX(y+0),e.getX(y+1),e.getX(y+2))}const M=new F,_=new F,S=new F,v=new F;function C(Q){S.fromBufferAttribute(s,Q),v.copy(S);const T=A[Q];M.copy(T),M.sub(S.multiplyScalar(S.dot(T))).normalize(),_.crossVectors(v,T);const O=_.dot(l[Q])<0?-1:1;a.setXYZW(Q,M.x,M.y,M.z,O)}for(let Q=0,T=n.count;Q<T;++Q)o[Q]&&C(Q);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Kn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new F,r=new F,a=new F,A=new F,l=new F,o=new F,c=new F,h=new F;if(e)for(let f=0,u=e.count;f<u;f+=3){const g=e.getX(f+0),m=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,d),c.subVectors(a,r),h.subVectors(s,r),c.cross(h),A.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),o.fromBufferAttribute(n,d),A.add(c),l.add(c),o.add(c),n.setXYZ(g,A.x,A.y,A.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(d,o.x,o.y,o.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),c.subVectors(a,r),h.subVectors(s,r),c.cross(h),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(A,l){const o=A.array,c=A.itemSize,h=A.normalized,f=new o.constructor(l.length*c);let u=0,g=0;for(let m=0,d=l.length;m<d;m++){A.isInterleavedBufferAttribute?u=l[m]*A.data.stride+A.offset:u=l[m]*c;for(let p=0;p<c;p++)f[g++]=o[u++]}return new Kn(f,c,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new mn,n=this.index.array,s=this.attributes;for(const A in s){const l=s[A],o=e(l,n);t.setAttribute(A,o)}const r=this.morphAttributes;for(const A in r){const l=[],o=r[A];for(let c=0,h=o.length;c<h;c++){const f=o[c],u=e(f,n);l.push(u)}t.morphAttributes[A]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let A=0,l=a.length;A<l;A++){const o=a[A];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const o in l)l[o]!==void 0&&(e[o]=l[o]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const o=n[l];e.data.attributes[l]=o.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const o=this.morphAttributes[l],c=[];for(let h=0,f=o.length;h<f;h++){const u=o[h];c.push(u.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const A=this.boundingSphere;return A!==null&&(e.data.boundingSphere=A.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const o in s){const c=s[o];this.setAttribute(o,c.clone(t))}const r=e.morphAttributes;for(const o in r){const c=[],h=r[o];for(let f=0,u=h.length;f<u;f++)c.push(h[f].clone(t));this.morphAttributes[o]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let o=0,c=a.length;o<c;o++){const h=a[o];this.addGroup(h.start,h.count,h.materialIndex)}const A=e.boundingBox;A!==null&&(this.boundingBox=A.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ao=new F,Eh=new F,Ph=new ke;class oi{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ao.subVectors(n,t).cross(Eh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(ao),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ph.getNormalMatrix(e),s=this.coplanarPoint(ao).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Ch=0;class Cr extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=ar,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=$c,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const A in r){const l=r[A];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new oi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const si=new F,oo=new F,Or=new F,Gr=new F;class Cf{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){oo.copy(e).add(t).multiplyScalar(.5),Or.copy(t).sub(e).normalize(),Gr.copy(this.origin).sub(oo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Or),A=Gr.dot(this.direction),l=-Gr.dot(Or),o=Gr.lengthSq(),c=Math.abs(1-a*a);let h,f,u,g;if(c>0)if(h=a*l-A,f=a*A-l,g=r*c,h>=0)if(f>=-g)if(f<=g){const m=1/c;h*=m,f*=m,u=h*(h+a*f+2*A)+f*(a*h+f+2*l)+o}else f=r,h=Math.max(0,-(a*f+A)),u=-h*h+f*(f+2*l)+o;else f=-r,h=Math.max(0,-(a*f+A)),u=-h*h+f*(f+2*l)+o;else f<=-g?(h=Math.max(0,-(-a*r+A)),f=h>0?-r:Math.min(Math.max(-r,-l),r),u=-h*h+f*(f+2*l)+o):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+o):(h=Math.max(0,-(a*r+A)),f=h>0?r:Math.min(Math.max(-r,-l),r),u=-h*h+f*(f+2*l)+o);else f=a>0?-r:r,h=Math.max(0,-(a*f+A)),u=-h*h+f*(f+2*l)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(oo).addScaledVector(Or,f),u}intersectSphere(e,t){if(e.radius<0)return null;si.subVectors(e.center,this.origin);const n=si.dot(this.direction),s=si.dot(si)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),A=n-a,l=n+a;return l<0?null:A<0?this.at(l,t):this.at(A,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,A,l;const o=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return o>=0?(n=(e.min.x-f.x)*o,s=(e.max.x-f.x)*o):(n=(e.max.x-f.x)*o,s=(e.min.x-f.x)*o),c>=0?(r=(e.min.y-f.y)*c,a=(e.max.y-f.y)*c):(r=(e.max.y-f.y)*c,a=(e.min.y-f.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(A=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(A=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||A>s)||((A>n||n!==n)&&(n=A),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,A=this.direction,l=A.x,o=A.y,c=A.z,h=e.x-a.x,f=e.y-a.y,u=e.z-a.z,g=t.x-a.x,m=t.y-a.y,d=t.z-a.z,p=n.x-a.x,x=n.y-a.y,P=n.z-a.z,M=Math.abs(l),_=Math.abs(o),S=Math.abs(c);let v,C,Q,T,R,O,W,y,I,K,b,z;if(M>=_&&M>=S?(Q=l,O=h,I=g,z=p,l>=0?(v=o,C=c,T=f,R=u,W=m,y=d,K=x,b=P):(v=c,C=o,T=u,R=f,W=d,y=m,K=P,b=x)):_>=S?(Q=o,O=f,I=m,z=x,o>=0?(v=c,C=l,T=u,R=h,W=d,y=g,K=P,b=p):(v=l,C=c,T=h,R=u,W=g,y=d,K=p,b=P)):(Q=c,O=u,I=d,z=P,c>=0?(v=l,C=o,T=h,R=f,W=g,y=m,K=p,b=x):(v=o,C=l,T=f,R=h,W=m,y=g,K=x,b=p)),Q===0)return null;const N=v/Q,X=C/Q,J=1/Q,Ae=T-N*O,Re=R-X*O,H=W-N*I,ie=y-X*I,ue=K-N*z,be=b-X*z,ae=ue*ie-be*H,_e=Ae*be-Re*ue,wt=H*Re-ie*Ae;if(s){if(ae<0||_e<0||wt<0)return null}else if((ae<0||_e<0||wt<0)&&(ae>0||_e>0||wt>0))return null;const Ue=ae+_e+wt;if(Ue===0)return null;const Je=J*(ae*O+_e*I+wt*z);return(Ue>0?Je<0:Je>0)?null:this.at(Je/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _r extends Cr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const zl=new xt,Qi=new Cf,kr=new zs,Hl=new F,Vr=new F,Xr=new F,Wr=new F,Ao=new F,Yr=new F,Ol=new F,Kr=new F;class Ut extends Yt{constructor(e=new mn,t=new _r){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const A=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[A]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const A=this.morphTargetInfluences;if(r&&A){Yr.set(0,0,0);for(let l=0,o=r.length;l<o;l++){const c=A[l],h=r[l];c!==0&&(Ao.fromBufferAttribute(h,e),a?Yr.addScaledVector(Ao,c):Yr.addScaledVector(Ao.sub(t),c))}t.add(Yr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(kr.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(kr,Hl)===null||Qi.origin.distanceToSquared(Hl)>(e.far-e.near)**2))&&(zl.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(zl),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,A=r.index,l=r.attributes.position,o=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,f=r.groups,u=r.drawRange;if(A!==null)if(Array.isArray(a))for(let g=0,m=f.length;g<m;g++){const d=f[g],p=a[d.materialIndex],x=Math.max(d.start,u.start),P=Math.min(A.count,Math.min(d.start+d.count,u.start+u.count));for(let M=x,_=P;M<_;M+=3){const S=A.getX(M),v=A.getX(M+1),C=A.getX(M+2);s=Jr(this,p,e,n,o,c,h,S,v,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const g=Math.max(0,u.start),m=Math.min(A.count,u.start+u.count);for(let d=g,p=m;d<p;d+=3){const x=A.getX(d),P=A.getX(d+1),M=A.getX(d+2);s=Jr(this,a,e,n,o,c,h,x,P,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,m=f.length;g<m;g++){const d=f[g],p=a[d.materialIndex],x=Math.max(d.start,u.start),P=Math.min(l.count,Math.min(d.start+d.count,u.start+u.count));for(let M=x,_=P;M<_;M+=3){const S=M,v=M+1,C=M+2;s=Jr(this,p,e,n,o,c,h,S,v,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const g=Math.max(0,u.start),m=Math.min(l.count,u.start+u.count);for(let d=g,p=m;d<p;d+=3){const x=d,P=d+1,M=d+2;s=Jr(this,a,e,n,o,c,h,x,P,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}}function _h(i,e,t,n,s,r,a,A){let l;if(e.side===gn?l=n.intersectTriangle(a,r,s,!0,A):l=n.intersectTriangle(s,r,a,e.side===Yi,A),l===null)return null;Kr.copy(A),Kr.applyMatrix4(i.matrixWorld);const o=t.ray.origin.distanceTo(Kr);return o<t.near||o>t.far?null:{distance:o,point:Kr.clone(),object:i}}function Jr(i,e,t,n,s,r,a,A,l,o){i.getVertexPosition(A,Vr),i.getVertexPosition(l,Xr),i.getVertexPosition(o,Wr);const c=_h(i,e,t,n,Vr,Xr,Wr,Ol);if(c){const h=new F;Un.getBarycoord(Ol,Vr,Xr,Wr,h),s&&(c.uv=Un.getInterpolatedAttribute(s,A,l,o,h,new Me)),r&&(c.uv1=Un.getInterpolatedAttribute(r,A,l,o,h,new Me)),a&&(c.normal=Un.getInterpolatedAttribute(a,A,l,o,h,new F),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const f={a:A,b:l,c:o,normal:new F,materialIndex:0};Un.getNormal(Vr,Xr,Wr,f.normal),c.face=f,c.barycoord=h}return c}class _f extends rn{constructor(e=null,t=1,n=1,s,r,a,A,l,o=Jt,c=Jt,h,f){super(null,a,A,l,o,c,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gl extends Kn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const cs=new xt,kl=new xt,qr=[],Vl=new Zi,Bh=new xt,Ws=new Ut,Ys=new zs;class Sh extends Ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),Vl.copy(e.boundingBox).applyMatrix4(cs),this.boundingBox.union(Vl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),Ys.copy(e.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(Ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let A=0;A<n.length;A++)n[A]=s[a+A]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),e.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cs),kl.multiplyMatrices(n,cs),Ws.matrixWorld=kl,Ws.raycast(e,qr);for(let a=0,A=qr.length;a<A;a++){const l=qr[a];l.instanceId=r,l.object=this,t.push(l)}qr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Gl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _f(new Float32Array(s*this.count),s,this.count,IA,Qn));const r=this.morphTexture.source.data.data;let a=0;for(let o=0;o<n.length;o++)a+=n[o];const A=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=A,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ni=new zs,bh=new Me(.5,.5),jr=new F;class Ds{constructor(e=new oi,t=new oi,n=new oi,s=new oi,r=new oi,a=new oi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const A=this.planes;return A[0].copy(e),A[1].copy(t),A[2].copy(n),A[3].copy(s),A[4].copy(r),A[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){const s=this.planes,r=e.elements,a=r[0],A=r[1],l=r[2],o=r[3],c=r[4],h=r[5],f=r[6],u=r[7],g=r[8],m=r[9],d=r[10],p=r[11],x=r[12],P=r[13],M=r[14],_=r[15];if(s[0].setComponents(o-a,u-c,p-g,_-x).normalize(),s[1].setComponents(o+a,u+c,p+g,_+x).normalize(),s[2].setComponents(o+A,u+h,p+m,_+P).normalize(),s[3].setComponents(o-A,u-h,p-m,_-P).normalize(),n)s[4].setComponents(l,f,d,M).normalize(),s[5].setComponents(o-l,u-f,p-d,_-M).normalize();else if(s[4].setComponents(o-l,u-f,p-d,_-M).normalize(),t===Nn)s[5].setComponents(o+l,u+f,p+d,_+M).normalize();else if(t===gr)s[5].setComponents(l,f,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(e){Ni.center.set(0,0,0);const t=bh.distanceTo(e.center);return Ni.radius=.7071067811865476+t,Ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(jr.x=s.normal.x>0?e.max.x:e.min.x,jr.y=s.normal.y>0?e.max.y:e.min.y,jr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Xl=new xt;class OA{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Xl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ds),n[s].setFromProjectionMatrix(Xl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ds),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new OA().copy(this)}}class Bf extends rn{constructor(e=[],t=bs,n,s,r,a,A,l,o,c){super(e,t,n,s,r,a,A,l,o,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class yh extends rn{constructor(e,t,n,s,r,a,A,l,o){super(e,t,n,s,r,a,A,l,o),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ts extends rn{constructor(e,t,n=qn,s,r,a,A=Jt,l=Jt,o,c=bi,h=1){if(c!==bi&&c!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,a,A,l,c,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zA(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Sf extends Ts{constructor(e,t=qn,n=bs,s,r,a=Jt,A=Jt,l,o=bi){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,s,r,a,A,l,o),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class bf extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $i extends mn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const A=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],o=[],c=[],h=[];let f=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(h,2));function g(m,d,p,x,P,M,_,S,v,C,Q){const T=M/v,R=_/C,O=M/2,W=_/2,y=S/2,I=v+1,K=C+1;let b=0,z=0;const N=new F;for(let X=0;X<K;X++){const J=X*R-W;for(let Ae=0;Ae<I;Ae++){const Re=Ae*T-O;N[m]=Re*x,N[d]=J*P,N[p]=y,o.push(N.x,N.y,N.z),N[m]=0,N[d]=0,N[p]=S>0?1:-1,c.push(N.x,N.y,N.z),h.push(Ae/v),h.push(1-X/C),b+=1}}for(let X=0;X<C;X++)for(let J=0;J<v;J++){const Ae=f+J+I*X,Re=f+J+I*(X+1),H=f+(J+1)+I*(X+1),ie=f+(J+1)+I*X;l.push(Ae,Re,ie),l.push(Re,H,ie),z+=6}A.addGroup(u,z,Q),u+=z,f+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class GA extends mn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,A=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:A,thetaLength:l};const o=this;s=Math.floor(s),r=Math.floor(r);const c=[],h=[],f=[],u=[];let g=0;const m=[],d=n/2;let p=0;x(),a===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(c),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(u,2));function x(){const M=new F,_=new F;let S=0;const v=(t-e)/n;for(let C=0;C<=r;C++){const Q=[],T=C/r,R=T*(t-e)+e;for(let O=0;O<=s;O++){const W=O/s,y=W*l+A,I=Math.sin(y),K=Math.cos(y);_.x=R*I,_.y=-T*n+d,_.z=R*K,h.push(_.x,_.y,_.z),M.set(I,v,K).normalize(),f.push(M.x,M.y,M.z),u.push(W,1-T),Q.push(g++)}m.push(Q)}for(let C=0;C<s;C++)for(let Q=0;Q<r;Q++){const T=m[Q][C],R=m[Q+1][C],O=m[Q+1][C+1],W=m[Q][C+1];(e>0||Q!==0)&&(c.push(T,R,W),S+=3),(t>0||Q!==r-1)&&(c.push(R,O,W),S+=3)}o.addGroup(p,S,0),p+=S}function P(M){const _=g,S=new Me,v=new F;let C=0;const Q=M===!0?e:t,T=M===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,d*T,0),f.push(0,T,0),u.push(.5,.5),g++;const R=g;for(let O=0;O<=s;O++){const y=O/s*l+A,I=Math.cos(y),K=Math.sin(y);v.x=Q*K,v.y=d*T,v.z=Q*I,h.push(v.x,v.y,v.z),f.push(0,T,0),S.x=I*.5+.5,S.y=K*.5*T+.5,u.push(S.x,S.y),g++}for(let O=0;O<s;O++){const W=_+O,y=R+O;M===!0?c.push(y,y+1,W):c.push(y+1,y,W),C+=3}o.addGroup(p,C,M===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new GA(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let A=0,l=r-1,o;for(;A<=l;)if(s=Math.floor(A+(l-A)/2),o=n[s]-a,o<0)A=s+1;else if(o>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const c=n[s],f=n[s+1]-c,u=(a-c)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),A=this.getPoint(r),l=t||(a.isVector2?new Me:new F);return l.copy(A).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new F,s=[],r=[],a=[],A=new F,l=new xt;for(let u=0;u<=e;u++){const g=u/e;s[u]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let o=Number.MAX_VALUE;const c=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=o&&(o=c,n.set(1,0,0)),h<=o&&(o=h,n.set(0,1,0)),f<=o&&n.set(0,0,1),A.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],A),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),A.crossVectors(s[u-1],s[u]),A.length()>Number.EPSILON){A.normalize();const g=Math.acos(st(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(A,g))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(st(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(A.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class kA extends Zn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,A=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=A,this.aRotation=l}getPoint(e,t=new Me){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const A=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(A),o=this.aY+this.yRadius*Math.sin(A);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,u=o-this.aY;l=f*c-u*h+this.aX,o=f*h+u*c+this.aY}return n.set(l,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Dh extends kA{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function VA(){let i=0,e=0,t=0,n=0;function s(r,a,A,l){i=r,e=A,t=-3*r+3*a-2*A-l,n=2*r-2*a+A+l}return{initCatmullRom:function(r,a,A,l,o){s(a,A,o*(A-r),o*(l-a))},initNonuniformCatmullRom:function(r,a,A,l,o,c,h){let f=(a-r)/o-(A-r)/(o+c)+(A-a)/c,u=(A-a)/c-(l-a)/(c+h)+(l-A)/h;f*=c,u*=c,s(a,A,f,u)},calc:function(r){const a=r*r,A=a*r;return i+e*r+t*a+n*A}}}const Wl=new F,Yl=new F,lo=new VA,co=new VA,fo=new VA;class yf extends Zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let A=Math.floor(a),l=a-A;this.closed?A+=A>0?0:(Math.floor(Math.abs(A)/r)+1)*r:l===0&&A===r-1&&(A=r-2,l=1);let o,c;this.closed||A>0?o=s[(A-1)%r]:(Yl.subVectors(s[0],s[1]).add(s[0]),o=Yl);const h=s[A%r],f=s[(A+1)%r];if(this.closed||A+2<r?c=s[(A+2)%r]:(Wl.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Wl),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(o.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(f),u),d=Math.pow(f.distanceToSquared(c),u);m<1e-4&&(m=1),g<1e-4&&(g=m),d<1e-4&&(d=m),lo.initNonuniformCatmullRom(o.x,h.x,f.x,c.x,g,m,d),co.initNonuniformCatmullRom(o.y,h.y,f.y,c.y,g,m,d),fo.initNonuniformCatmullRom(o.z,h.z,f.z,c.z,g,m,d)}else this.curveType==="catmullrom"&&(lo.initCatmullRom(o.x,h.x,f.x,c.x,this.tension),co.initCatmullRom(o.y,h.y,f.y,c.y,this.tension),fo.initCatmullRom(o.z,h.z,f.z,c.z,this.tension));return n.set(lo.calc(l),co.calc(l),fo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Kl(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,A=i*i,l=i*A;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*A+r*i+t}function Th(i,e){const t=1-i;return t*t*e}function Rh(i,e){return 2*(1-i)*i*e}function Lh(i,e){return i*i*e}function or(i,e,t,n){return Th(i,e)+Rh(i,t)+Lh(i,n)}function Ih(i,e){const t=1-i;return t*t*t*e}function Uh(i,e){const t=1-i;return 3*t*t*i*e}function Fh(i,e){return 3*(1-i)*i*i*e}function Qh(i,e){return i*i*i*e}function Ar(i,e,t,n,s){return Ih(i,e)+Uh(i,t)+Fh(i,n)+Qh(i,s)}class Df extends Zn{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){const n=t,s=this.v0,r=this.v1,a=this.v2,A=this.v3;return n.set(Ar(e,s.x,r.x,a.x,A.x),Ar(e,s.y,r.y,a.y,A.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Nh extends Zn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,a=this.v2,A=this.v3;return n.set(Ar(e,s.x,r.x,a.x,A.x),Ar(e,s.y,r.y,a.y,A.y),Ar(e,s.z,r.z,a.z,A.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Tf extends Zn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zh extends Zn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rf extends Zn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(or(e,s.x,r.x,a.x),or(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Lf extends Zn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(or(e,s.x,r.x,a.x),or(e,s.y,r.y,a.y),or(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class If extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),A=r-a,l=s[a===0?a:a-1],o=s[a],c=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Kl(A,l.x,o.x,c.x,h.x),Kl(A,l.y,o.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Me().fromArray(s))}return this}}var Ca=Object.freeze({__proto__:null,ArcCurve:Dh,CatmullRomCurve3:yf,CubicBezierCurve:Df,CubicBezierCurve3:Nh,EllipseCurve:kA,LineCurve:Tf,LineCurve3:zh,QuadraticBezierCurve:Rf,QuadraticBezierCurve3:Lf,SplineCurve:If});class Hh extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ca[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,A=this.curves[r],l=A.getLength(),o=l===0?0:1-a/l;return A.getPointAt(o,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],A=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(A);for(let o=0;o<l.length;o++){const c=l[o];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Ca[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Jl extends Hh{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Tf(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Rf(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const A=new Df(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,a));return this.curves.push(A),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new If(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const A=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+A,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,A,l){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+o,t+c,n,s,r,a,A,l),this}absellipse(e,t,n,s,r,a,A,l){const o=new kA(e,t,n,s,r,a,A,l);if(this.curves.length>0){const h=o.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(o);const c=o.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Uf extends Jl{constructor(e){super(e),this.uuid=Qs(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Jl().fromJSON(s))}return this}}function Oh(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Ff(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let A,l,o;if(n&&(r=Wh(i,e,r,t)),i.length>80*t){A=i[0],l=i[1];let c=A,h=l;for(let f=t;f<s;f+=t){const u=i[f],g=i[f+1];u<A&&(A=u),g<l&&(l=g),u>c&&(c=u),g>h&&(h=g)}o=Math.max(c-A,h-l),o=o!==0?32767/o:0}return mr(r,a,t,A,l,o,0),a}function Ff(i,e,t,n,s){let r;if(s===id(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=ql(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=ql(a/n|0,i[a],i[a+1],r);return r&&Rs(r,r.next)&&(xr(r),r=r.next),r}function Ji(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Rs(t,t.next)||Tt(t.prev,t,t.next)===0)){if(xr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function mr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&jh(i,n,s,r);let A=i;for(;i.prev!==i.next;){const l=i.prev,o=i.next;if(r?kh(i,n,s,r):Gh(i)){e.push(l.i,i.i,o.i),xr(i),i=o.next,A=o.next;continue}if(i=o,i===A){a?a===1?(i=Vh(Ji(i),e),mr(i,e,t,n,s,r,2)):a===2&&Xh(i,e,t,n,s,r):mr(Ji(i),e,t,n,s,r,1);break}}}function Gh(i){const e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,A=e.y,l=t.y,o=n.y,c=Math.min(s,r,a),h=Math.min(A,l,o),f=Math.max(s,r,a),u=Math.max(A,l,o);let g=n.next;for(;g!==e;){if(g.x>=c&&g.x<=f&&g.y>=h&&g.y<=u&&er(s,A,r,l,a,o,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function kh(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Tt(s,r,a)>=0)return!1;const A=s.x,l=r.x,o=a.x,c=s.y,h=r.y,f=a.y,u=Math.min(A,l,o),g=Math.min(c,h,f),m=Math.max(A,l,o),d=Math.max(c,h,f),p=gA(u,g,e,t,n),x=gA(m,d,e,t,n);let P=i.prevZ,M=i.nextZ;for(;P&&P.z>=p&&M&&M.z<=x;){if(P.x>=u&&P.x<=m&&P.y>=g&&P.y<=d&&P!==s&&P!==a&&er(A,c,l,h,o,f,P.x,P.y)&&Tt(P.prev,P,P.next)>=0||(P=P.prevZ,M.x>=u&&M.x<=m&&M.y>=g&&M.y<=d&&M!==s&&M!==a&&er(A,c,l,h,o,f,M.x,M.y)&&Tt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;P&&P.z>=p;){if(P.x>=u&&P.x<=m&&P.y>=g&&P.y<=d&&P!==s&&P!==a&&er(A,c,l,h,o,f,P.x,P.y)&&Tt(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;M&&M.z<=x;){if(M.x>=u&&M.x<=m&&M.y>=g&&M.y<=d&&M!==s&&M!==a&&er(A,c,l,h,o,f,M.x,M.y)&&Tt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Vh(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Rs(n,s)&&Nf(n,t,t.next,s)&&vr(n,s)&&vr(s,n)&&(e.push(n.i,t.i,s.i),xr(t),xr(t.next),t=i=s),t=t.next}while(t!==i);return Ji(t)}function Xh(i,e,t,n,s,r){let a=i;do{let A=a.next.next;for(;A!==a.prev;){if(a.i!==A.i&&ed(a,A)){let l=zf(a,A);a=Ji(a,a.next),l=Ji(l,l.next),mr(a,e,t,n,s,r,0),mr(l,e,t,n,s,r,0);return}A=A.next}a=a.next}while(a!==i)}function Wh(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const A=e[r]*n,l=r<a-1?e[r+1]*n:i.length,o=Ff(i,A,l,n,!1);o===o.next&&(o.steiner=!0),s.push($h(o))}s.sort(Yh);for(let r=0;r<s.length;r++)t=Kh(s[r],t);return t}function Yh(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Kh(i,e){const t=Jh(i,e);if(!t)return e;const n=zf(t,i);return Ji(n,n.next),Ji(t,t.next)}function Jh(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Rs(i,t))return t;do{if(Rs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const A=a,l=a.x,o=a.y;let c=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Qf(s<o?n:r,s,l,o,s<o?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);vr(t,i)&&(h<c||h===c&&(t.x>a.x||t.x===a.x&&qh(a,t)))&&(a=t,c=h)}t=t.next}while(t!==A);return a}function qh(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function jh(i,e,t,n){let s=i;do s.z===0&&(s.z=gA(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Zh(s)}function Zh(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,A=0;for(let o=0;o<t&&(A++,a=a.nextZ,!!a);o++);let l=t;for(;A>0||l>0&&a;)A!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,A--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function gA(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function $h(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qf(i,e,t,n,s,r,a,A){return(s-a)*(e-A)>=(i-a)*(r-A)&&(i-a)*(n-A)>=(t-a)*(e-A)&&(t-a)*(r-A)>=(s-a)*(n-A)}function er(i,e,t,n,s,r,a,A){return!(i===a&&e===A)&&Qf(i,e,t,n,s,r,a,A)}function ed(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!td(i,e)&&(vr(i,e)&&vr(e,i)&&nd(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||Rs(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Rs(i,e){return i.x===e.x&&i.y===e.y}function Nf(i,e,t,n){const s=$r(Tt(i,e,t)),r=$r(Tt(i,e,n)),a=$r(Tt(t,n,i)),A=$r(Tt(t,n,e));return!!(s!==r&&a!==A||s===0&&Zr(i,t,e)||r===0&&Zr(i,n,e)||a===0&&Zr(t,i,n)||A===0&&Zr(t,e,n))}function Zr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $r(i){return i>0?1:i<0?-1:0}function td(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Nf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function vr(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function nd(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zf(i,e){const t=mA(i.i,i.x,i.y),n=mA(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ql(i,e,t,n){const s=mA(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mA(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function id(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class sd{static triangulate(e,t,n=2){return Oh(e,t,n)}}class xs{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return xs.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];jl(e),Zl(n,e);let a=e.length;t.forEach(jl);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Zl(n,t[l]);const A=sd.triangulate(n,s);for(let l=0;l<A.length;l+=3)r.push(A.slice(l,l+3));return r}}function jl(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Zl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class XA extends mn{constructor(e=new Uf([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let A=0,l=e.length;A<l;A++){const o=e[A];a(o)}this.setAttribute("position",new St(s,3)),this.setAttribute("uv",new St(r,2)),this.computeVertexNormals();function a(A){const l=[],o=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:rd;let P,M=!1,_,S,v,C;if(p){P=p.getSpacedPoints(c),M=!0,f=!1;const ne=p.isCatmullRomCurve3?p.closed:!1;_=p.computeFrenetFrames(c,ne),S=new F,v=new F,C=new F}f||(d=0,u=0,g=0,m=0);const Q=A.extractPoints(o);let T=Q.shape;const R=Q.holes;if(!xs.isClockWise(T)){T=T.reverse();for(let ne=0,he=R.length;ne<he;ne++){const le=R[ne];xs.isClockWise(le)&&(R[ne]=le.reverse())}}function W(ne){const le=10000000000000001e-36;let Be=ne[0];for(let we=1;we<=ne.length;we++){const Ke=we%ne.length,Fe=ne[Ke],it=Fe.x-Be.x,rt=Fe.y-Be.y,gt=it*it+rt*rt,U=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(Be.x),Math.abs(Be.y)),Ft=le*U*U;if(gt<=Ft){ne.splice(Ke,1),we--;continue}Be=Fe}}W(T),R.forEach(W);const y=R.length,I=T;for(let ne=0;ne<y;ne++){const he=R[ne];T=T.concat(he)}function K(ne,he,le){return he||pt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(he,le)}const b=T.length;function z(ne,he,le){let Be,we,Ke;const Fe=ne.x-he.x,it=ne.y-he.y,rt=le.x-ne.x,gt=le.y-ne.y,U=Fe*Fe+it*it,Ft=Fe*gt-it*rt;if(Math.abs(Ft)>Number.EPSILON){const tt=Math.sqrt(U),Pt=Math.sqrt(rt*rt+gt*gt),me=he.x-it/tt,Rt=he.y+Fe/tt,ze=le.x-gt/Pt,Oe=le.y+rt/Pt,B=((ze-me)*gt-(Oe-Rt)*rt)/(Fe*gt-it*rt);Be=me+Fe*B-ne.x,we=Rt+it*B-ne.y;const w=Be*Be+we*we;if(w<=2)return new Me(Be,we);Ke=Math.sqrt(w/2)}else{let tt=!1;Fe>Number.EPSILON?rt>Number.EPSILON&&(tt=!0):Fe<-Number.EPSILON?rt<-Number.EPSILON&&(tt=!0):Math.sign(it)===Math.sign(gt)&&(tt=!0),tt?(Be=-it,we=Fe,Ke=Math.sqrt(U)):(Be=Fe,we=it,Ke=Math.sqrt(U/2))}return new Me(Be/Ke,we/Ke)}const N=[];for(let ne=0,he=I.length,le=he-1,Be=ne+1;ne<he;ne++,le++,Be++)le===he&&(le=0),Be===he&&(Be=0),N[ne]=z(I[ne],I[le],I[Be]);const X=[];let J,Ae=N.concat();for(let ne=0,he=y;ne<he;ne++){const le=R[ne];J=[];for(let Be=0,we=le.length,Ke=we-1,Fe=Be+1;Be<we;Be++,Ke++,Fe++)Ke===we&&(Ke=0),Fe===we&&(Fe=0),J[Be]=z(le[Be],le[Ke],le[Fe]);X.push(J),Ae=Ae.concat(J)}let Re;if(d===0)Re=xs.triangulateShape(I,R);else{const ne=[],he=[];for(let le=0;le<d;le++){const Be=le/d,we=u*Math.cos(Be*Math.PI/2),Ke=g*Math.sin(Be*Math.PI/2)+m;for(let Fe=0,it=I.length;Fe<it;Fe++){const rt=K(I[Fe],N[Fe],Ke);_e(rt.x,rt.y,-we),Be===0&&ne.push(rt)}for(let Fe=0,it=y;Fe<it;Fe++){const rt=R[Fe];J=X[Fe];const gt=[];for(let U=0,Ft=rt.length;U<Ft;U++){const tt=K(rt[U],J[U],Ke);_e(tt.x,tt.y,-we),Be===0&&gt.push(tt)}Be===0&&he.push(gt)}}Re=xs.triangulateShape(ne,he)}const H=Re.length,ie=g+m;for(let ne=0;ne<b;ne++){const he=f?K(T[ne],Ae[ne],ie):T[ne];M?(v.copy(_.normals[0]).multiplyScalar(he.x),S.copy(_.binormals[0]).multiplyScalar(he.y),C.copy(P[0]).add(v).add(S),_e(C.x,C.y,C.z)):_e(he.x,he.y,0)}for(let ne=1;ne<=c;ne++)for(let he=0;he<b;he++){const le=f?K(T[he],Ae[he],ie):T[he];M?(v.copy(_.normals[ne]).multiplyScalar(le.x),S.copy(_.binormals[ne]).multiplyScalar(le.y),C.copy(P[ne]).add(v).add(S),_e(C.x,C.y,C.z)):_e(le.x,le.y,h/c*ne)}for(let ne=d-1;ne>=0;ne--){const he=ne/d,le=u*Math.cos(he*Math.PI/2),Be=g*Math.sin(he*Math.PI/2)+m;for(let we=0,Ke=I.length;we<Ke;we++){const Fe=K(I[we],N[we],Be);_e(Fe.x,Fe.y,h+le)}for(let we=0,Ke=R.length;we<Ke;we++){const Fe=R[we];J=X[we];for(let it=0,rt=Fe.length;it<rt;it++){const gt=K(Fe[it],J[it],Be);M?_e(gt.x,gt.y+P[c-1].y,P[c-1].x+le):_e(gt.x,gt.y,h+le)}}}ue(),be();function ue(){const ne=s.length/3;if(f){let he=0,le=b*he;for(let Be=0;Be<H;Be++){const we=Re[Be];wt(we[2]+le,we[1]+le,we[0]+le)}he=c+d*2,le=b*he;for(let Be=0;Be<H;Be++){const we=Re[Be];wt(we[0]+le,we[1]+le,we[2]+le)}}else{for(let he=0;he<H;he++){const le=Re[he];wt(le[2],le[1],le[0])}for(let he=0;he<H;he++){const le=Re[he];wt(le[0]+b*c,le[1]+b*c,le[2]+b*c)}}n.addGroup(ne,s.length/3-ne,0)}function be(){const ne=s.length/3;let he=0;ae(I,he),he+=I.length;for(let le=0,Be=R.length;le<Be;le++){const we=R[le];ae(we,he),he+=we.length}n.addGroup(ne,s.length/3-ne,1)}function ae(ne,he){let le=ne.length;for(;--le>=0;){const Be=le;let we=le-1;we<0&&(we=ne.length-1);for(let Ke=0,Fe=c+d*2;Ke<Fe;Ke++){const it=b*Ke,rt=b*(Ke+1),gt=he+Be+it,U=he+we+it,Ft=he+we+rt,tt=he+Be+rt;Ue(gt,U,Ft,tt)}}}function _e(ne,he,le){l.push(ne),l.push(he),l.push(le)}function wt(ne,he,le){Je(ne),Je(he),Je(le);const Be=s.length/3,we=x.generateTopUV(n,s,Be-3,Be-2,Be-1);nt(we[0]),nt(we[1]),nt(we[2])}function Ue(ne,he,le,Be){Je(ne),Je(he),Je(Be),Je(he),Je(le),Je(Be);const we=s.length/3,Ke=x.generateSideWallUV(n,s,we-6,we-3,we-2,we-1);nt(Ke[0]),nt(Ke[1]),nt(Ke[3]),nt(Ke[1]),nt(Ke[2]),nt(Ke[3])}function Je(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function nt(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ad(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const A=t[e.shapes[r]];n.push(A)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ca[s.type]().fromJSON(s)),new XA(n,e.options)}}const rd={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],A=e[n*3],l=e[n*3+1],o=e[s*3],c=e[s*3+1];return[new Me(r,a),new Me(A,l),new Me(o,c)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],A=e[t*3+1],l=e[t*3+2],o=e[n*3],c=e[n*3+1],h=e[n*3+2],f=e[s*3],u=e[s*3+1],g=e[s*3+2],m=e[r*3],d=e[r*3+1],p=e[r*3+2];return Math.abs(A-c)<Math.abs(a-o)?[new Me(a,1-l),new Me(o,1-h),new Me(f,1-g),new Me(m,1-p)]:[new Me(A,1-l),new Me(c,1-h),new Me(u,1-g),new Me(d,1-p)]}};function ad(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ti extends mn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,A=Math.floor(n),l=Math.floor(s),o=A+1,c=l+1,h=e/A,f=t/l,u=[],g=[],m=[],d=[];for(let p=0;p<c;p++){const x=p*f-a;for(let P=0;P<o;P++){const M=P*h-r;g.push(M,-x,0),m.push(0,0,1),d.push(P/A),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<A;x++){const P=x+o*p,M=x+o*(p+1),_=x+1+o*(p+1),S=x+1+o*p;u.push(P,M,S),u.push(M,_,S)}this.setIndex(u),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(m,3)),this.setAttribute("uv",new St(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ti(e.width,e.height,e.widthSegments,e.heightSegments)}}class WA extends mn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const A=[],l=[],o=[],c=[];let h=e;const f=(t-e)/s,u=new F,g=new Me;for(let m=0;m<=s;m++){for(let d=0;d<=n;d++){const p=r+d/n*a;u.x=h*Math.cos(p),u.y=h*Math.sin(p),l.push(u.x,u.y,u.z),o.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,c.push(g.x,g.y)}h+=f}for(let m=0;m<s;m++){const d=m*(n+1);for(let p=0;p<n;p++){const x=p+d,P=x,M=x+n+1,_=x+n+2,S=x+1;A.push(P,M,S),A.push(M,_,S)}}this.setIndex(A),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(o,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new WA(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class YA extends mn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,A=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:A},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+A,Math.PI);let o=0;const c=[],h=new F,f=new F,u=[],g=[],m=[],d=[];for(let p=0;p<=n;p++){const x=[],P=p/n,M=a+P*A,_=e*Math.cos(M),S=Math.sqrt(e*e-_*_);let v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){const Q=C/t,T=s+Q*r;h.x=-S*Math.cos(T),h.y=_,h.z=S*Math.sin(T),g.push(h.x,h.y,h.z),f.copy(h).normalize(),m.push(f.x,f.y,f.z),d.push(Q+v,1-P),x.push(o++)}c.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const P=c[p][x+1],M=c[p][x],_=c[p+1][x],S=c[p+1][x+1];(p!==0||a>0)&&u.push(P,M,S),(p!==n-1||l<Math.PI)&&u.push(M,_,S)}this.setIndex(u),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(m,3)),this.setAttribute("uv",new St(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new YA(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ta extends mn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,A=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:A},n=Math.floor(n),s=Math.floor(s);const l=[],o=[],c=[],h=[],f=new F,u=new F,g=new F;for(let m=0;m<=n;m++){const d=a+m/n*A;for(let p=0;p<=s;p++){const x=p/s*r;u.x=(e+t*Math.cos(d))*Math.cos(x),u.y=(e+t*Math.cos(d))*Math.sin(x),u.z=t*Math.sin(d),o.push(u.x,u.y,u.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),g.subVectors(u,f).normalize(),c.push(g.x,g.y,g.z),h.push(p/s),h.push(m/n)}}for(let m=1;m<=n;m++)for(let d=1;d<=s;d++){const p=(s+1)*m+d-1,x=(s+1)*(m-1)+d-1,P=(s+1)*(m-1)+d,M=(s+1)*m+d;l.push(p,x,M),l.push(x,P,M)}this.setIndex(l),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ta(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class KA extends mn{constructor(e=new Lf(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const A=new F,l=new F,o=new Me;let c=new F;const h=[],f=[],u=[],g=[];m(),this.setIndex(g),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(u,2));function m(){for(let P=0;P<t;P++)d(P);d(r===!1?t:0),x(),p()}function d(P){c=e.getPointAt(P/t,c);const M=a.normals[P],_=a.binormals[P];for(let S=0;S<=s;S++){const v=S/s*Math.PI*2,C=Math.sin(v),Q=-Math.cos(v);l.x=Q*M.x+C*_.x,l.y=Q*M.y+C*_.y,l.z=Q*M.z+C*_.z,l.normalize(),f.push(l.x,l.y,l.z),A.x=c.x+n*l.x,A.y=c.y+n*l.y,A.z=c.z+n*l.z,h.push(A.x,A.y,A.z)}}function p(){for(let P=1;P<=t;P++)for(let M=1;M<=s;M++){const _=(s+1)*(P-1)+(M-1),S=(s+1)*P+(M-1),v=(s+1)*P+M,C=(s+1)*(P-1)+M;g.push(_,S,C),g.push(S,v,C)}}function x(){for(let P=0;P<=t;P++)for(let M=0;M<=s;M++)o.x=P/t,o.y=M/s,u.push(o.x,o.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new KA(new Ca[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ls(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if($l(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if($l(s[0])){const r=[];for(let a=0,A=s.length;a<A;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){const e={};for(let t=0;t<i.length;t++){const n=Ls(i[t]);for(const s in n)e[s]=n[s]}return e}function $l(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function od(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const Ad={clone:Ls,merge:on};var ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qi extends Cr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ld,this.fragmentShader=cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=od(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class fd extends qi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Br extends Cr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dA,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ud extends Cr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hd extends Cr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Of extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class dd extends Of{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const uo=new xt,ec=new F,tc=new F;class pd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;ec.setFromMatrixPosition(e.matrixWorld),t.position.copy(ec),tc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){uo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(uo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,A=s?s.w/r.y:1,l=s?s.x/r.x:0,o=s?s.y/r.y:0;e.coordinateSystem===gr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*A,0,.5*A+o,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*A,0,.5*A+o,0,0,.5,.5,0,0,0,1),t.multiply(uo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ea=new F,ta=new Ns,Hn=new F;class Gf extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ea,ta,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,Hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ea,ta,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,Hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const wi=new F,nc=new Me,ic=new Me;class kn extends Gf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=pA*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Oa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pA*2*Math.atan(Math.tan(Oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,nc,ic),t.subVectors(ic,nc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Oa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/o,s*=a.width/l,n*=a.height/o}const A=this.filmOffset;A!==0&&(r+=e*A/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class JA extends Gf{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,A=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const o=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,A-=c*this.view.offsetY,l=A-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,A,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class gd extends pd{constructor(){super(new JA(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class md extends Of{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new gd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const fs=-90,us=1;class vA extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new kn(fs,us,e,t);s.layers=this.layers,this.add(s);const r=new kn(fs,us,e,t);r.layers=this.layers,this.add(r);const a=new kn(fs,us,e,t);a.layers=this.layers,this.add(a);const A=new kn(fs,us,e,t);A.layers=this.layers,this.add(A);const l=new kn(fs,us,e,t);l.layers=this.layers,this.add(l);const o=new kn(fs,us,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,A,l]=t;for(const o of t)this.remove(o);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),A.up.set(0,1,0),A.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),A.up.set(0,-1,0),A.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,A,l,o,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,A),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class vd extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const sc=new xt;class xd{constructor(e,t,n=0,s=1/0){this.ray=new Cf(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new HA,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sc),this}intersectObject(e,t=!0,n=[]){return xA(e,this,n,t),n.sort(rc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)xA(e[s],this,n,t);return n.sort(rc),n}}function rc(i,e){return i.distance-e.distance}function xA(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,A=r.length;a<A;a++)xA(r[a],e,t,!0)}}function ac(i,e,t,n){const s=wd(n);switch(t){case df:return i*e;case IA:return i*e/s.components*s.byteLength;case UA:return i*e/s.components*s.byteLength;case Ki:return i*e*2/s.components*s.byteLength;case FA:return i*e*2/s.components*s.byteLength;case pf:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case QA:return i*e*4/s.components*s.byteLength;case Aa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ca:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zo:case Oo:return Math.max(i,16)*Math.max(e,8)/4;case No:case Ho:return Math.max(i,8)*Math.max(e,8)/2;case Go:case ko:case Xo:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vo:case xa:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case eA:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tA:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nA:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case iA:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sA:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rA:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case aA:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oA:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case AA:case lA:case cA:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fA:case uA:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wa:case hA:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wd(i){switch(i){case En:case cf:return{byteLength:1,components:1};case pr:case ff:case jn:return{byteLength:2,components:1};case RA:case LA:return{byteLength:2,components:4};case qn:case TA:case Qn:return{byteLength:4,components:1};case uf:case hf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:DA}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=DA);function kf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Md(i){const e=new WeakMap;function t(A,l){const o=A.array,c=A.usage,h=o.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,o,c),A.onUploadCallback();let u;if(o instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=i.HALF_FLOAT;else if(o instanceof Uint16Array)A.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:f,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:A.version,size:h}}function n(A,l,o){const c=l.array,h=l.updateRanges;if(i.bindBuffer(o,A),h.length===0)i.bufferSubData(o,0,c);else{h.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<h.length;u++){const g=h[f],m=h[u];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++f,h[f]=m)}h.length=f+1;for(let u=0,g=h.length;u<g;u++){const m=h[u];i.bufferSubData(o,m.start*c.BYTES_PER_ELEMENT,c,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(A){return A.isInterleavedBufferAttribute&&(A=A.data),e.get(A)}function r(A){A.isInterleavedBufferAttribute&&(A=A.data);const l=e.get(A);l&&(i.deleteBuffer(l.buffer),e.delete(A))}function a(A,l){if(A.isInterleavedBufferAttribute&&(A=A.data),A.isGLBufferAttribute){const c=e.get(A);(!c||c.version<A.version)&&e.set(A,{buffer:A.buffer,type:A.type,bytesPerElement:A.elementSize,version:A.version});return}const o=e.get(A);if(o===void 0)e.set(A,t(A,l));else if(o.version<A.version){if(o.size!==A.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(o.buffer,A,l),o.version=A.version}}return{get:s,remove:r,update:a}}var Ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pd=`#ifdef USE_ALPHAHASH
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
#endif`,Cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bd=`#ifdef USE_AOMAP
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
#endif`,yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dd=`#ifdef USE_BATCHING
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
#endif`,Td=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ld=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Id=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ud=`#ifdef USE_IRIDESCENCE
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
#endif`,Fd=`#ifdef USE_BUMPMAP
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
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Od=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xd=`#define PI 3.141592653589793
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
} // validated`,Wd=`vec3 transformedNormal = objectNormal;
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
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$d=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_GRADIENTMAP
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
}`,lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,up=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hp=`#ifdef USE_ENVMAP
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
#endif`,dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pp=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#endif`,xp=`uniform sampler2D dfgLUT;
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
}`,wp=`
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tp=`#if defined( USE_POINTS_UV )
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
#endif`,Rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ip=`#ifdef USE_INSTANCING_MORPH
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
#endif`,Qp=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,Hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vp=`#ifdef USE_NORMALMAP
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
#endif`,Wp=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,Jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,Zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a0=`float getShadowMask() {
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
}`,o0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const M0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E0=`uniform sampler2D t2D;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform float backgroundBlurriness;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,b0=`#if DEPTH_PACKING == 3200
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
}`,y0=`#define DISTANCE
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
}`,D0=`#define DISTANCE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`uniform float scale;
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
}`,I0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,F0=`uniform vec3 diffuse;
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
}`,Q0=`#define LAMBERT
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
}`,N0=`#define LAMBERT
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
}`,z0=`#define MATCAP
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
}`,H0=`#define MATCAP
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
}`,O0=`#define NORMAL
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
}`,G0=`#define NORMAL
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
}`,k0=`#define PHONG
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
}`,V0=`#define PHONG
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
}`,X0=`#define STANDARD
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
}`,W0=`#define STANDARD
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
}`,Y0=`#define TOON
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
}`,K0=`#define TOON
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
}`,J0=`uniform float size;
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
}`,q0=`uniform vec3 diffuse;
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
}`,j0=`#include <common>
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
}`,Z0=`uniform vec3 color;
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
}`,$0=`uniform float rotation;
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
}`,eg=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Ed,alphahash_pars_fragment:Pd,alphamap_fragment:Cd,alphamap_pars_fragment:_d,alphatest_fragment:Bd,alphatest_pars_fragment:Sd,aomap_fragment:bd,aomap_pars_fragment:yd,batching_pars_vertex:Dd,batching_vertex:Td,begin_vertex:Rd,beginnormal_vertex:Ld,bsdfs:Id,iridescence_fragment:Ud,bumpmap_pars_fragment:Fd,clipping_planes_fragment:Qd,clipping_planes_pars_fragment:Nd,clipping_planes_pars_vertex:zd,clipping_planes_vertex:Hd,color_fragment:Od,color_pars_fragment:Gd,color_pars_vertex:kd,color_vertex:Vd,common:Xd,defaultnormal_vertex:Wd,displacementmap_pars_vertex:Yd,displacementmap_vertex:Kd,emissivemap_fragment:Jd,emissivemap_pars_fragment:qd,colorspace_fragment:jd,colorspace_pars_fragment:Zd,envmap_fragment:$d,envmap_common_pars_fragment:ep,envmap_pars_fragment:tp,envmap_pars_vertex:np,envmap_physical_pars_fragment:hp,envmap_vertex:ip,fog_vertex:sp,fog_pars_vertex:rp,fog_fragment:ap,fog_pars_fragment:op,gradientmap_pars_fragment:Ap,lightmap_pars_fragment:lp,lights_lambert_fragment:cp,lights_lambert_pars_fragment:fp,lights_pars_begin:up,lights_toon_fragment:dp,lights_toon_pars_fragment:pp,lights_phong_fragment:gp,lights_phong_pars_fragment:mp,lights_physical_fragment:vp,lights_physical_pars_fragment:xp,lights_fragment_begin:wp,lights_fragment_maps:Mp,lights_fragment_end:Ep,lightprobes_pars_fragment:Pp,logdepthbuf_fragment:Cp,logdepthbuf_pars_fragment:_p,logdepthbuf_pars_vertex:Bp,logdepthbuf_vertex:Sp,map_fragment:bp,map_pars_fragment:yp,map_particle_fragment:Dp,map_particle_pars_fragment:Tp,metalnessmap_fragment:Rp,metalnessmap_pars_fragment:Lp,morphinstance_vertex:Ip,morphcolor_vertex:Up,morphnormal_vertex:Fp,morphtarget_pars_vertex:Qp,morphtarget_vertex:Np,normal_fragment_begin:zp,normal_fragment_maps:Hp,normal_pars_fragment:Op,normal_pars_vertex:Gp,normal_vertex:kp,normalmap_pars_fragment:Vp,clearcoat_normal_fragment_begin:Xp,clearcoat_normal_fragment_maps:Wp,clearcoat_pars_fragment:Yp,iridescence_pars_fragment:Kp,opaque_fragment:Jp,packing:qp,premultiplied_alpha_fragment:jp,project_vertex:Zp,dithering_fragment:$p,dithering_pars_fragment:e0,roughnessmap_fragment:t0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:s0,shadowmap_vertex:r0,shadowmask_pars_fragment:a0,skinbase_vertex:o0,skinning_pars_vertex:A0,skinning_vertex:l0,skinnormal_vertex:c0,specularmap_fragment:f0,specularmap_pars_fragment:u0,tonemapping_fragment:h0,tonemapping_pars_fragment:d0,transmission_fragment:p0,transmission_pars_fragment:g0,uv_pars_fragment:m0,uv_pars_vertex:v0,uv_vertex:x0,worldpos_vertex:w0,background_vert:M0,background_frag:E0,backgroundCube_vert:P0,backgroundCube_frag:C0,cube_vert:_0,cube_frag:B0,depth_vert:S0,depth_frag:b0,distance_vert:y0,distance_frag:D0,equirect_vert:T0,equirect_frag:R0,linedashed_vert:L0,linedashed_frag:I0,meshbasic_vert:U0,meshbasic_frag:F0,meshlambert_vert:Q0,meshlambert_frag:N0,meshmatcap_vert:z0,meshmatcap_frag:H0,meshnormal_vert:O0,meshnormal_frag:G0,meshphong_vert:k0,meshphong_frag:V0,meshphysical_vert:X0,meshphysical_frag:W0,meshtoon_vert:Y0,meshtoon_frag:K0,points_vert:J0,points_frag:q0,shadow_vert:j0,shadow_frag:Z0,sprite_vert:$0,sprite_frag:eg},Pe={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Vn={basic:{uniforms:on([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:on([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:on([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:on([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:on([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new ft(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:on([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:on([Pe.points,Pe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:on([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:on([Pe.common,Pe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:on([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:on([Pe.sprite,Pe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:on([Pe.common,Pe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:on([Pe.lights,Pe.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Vn.physical={uniforms:on([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const na={r:0,b:0,g:0},tg=new xt,Vf=new ke;Vf.set(-1,0,0,0,1,0,0,0,1);function ng(i,e,t,n,s,r){const a=new ft(0);let A=s===!0?0:1,l,o,c=null,h=0,f=null;function u(x){let P=x.isScene===!0?x.background:null;if(P&&P.isTexture){const M=x.backgroundBlurriness>0;P=e.get(P,M)}return P}function g(x){let P=!1;const M=u(x);M===null?d(a,A):M&&M.isColor&&(d(M,1),P=!0);const _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||P)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,P){const M=u(P);M&&M.isCubeTexture?(o===void 0&&(o=new Ut(new $i(1,1,1),new qi({name:"BackgroundCubeMaterial",uniforms:Ls(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(_,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=M,o.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(P.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Vf),o.material.toneMapped=ct.getTransfer(M.colorSpace)!==Et,(c!==M||h!==M.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,c=M,h=M.version,f=i.toneMapping),o.layers.enableAll(),x.unshift(o,o.geometry,o.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ut(new Ti(2,2),new qi({name:"BackgroundMaterial",uniforms:Ls(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=ct.getTransfer(M.colorSpace)!==Et,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||h!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,c=M,h=M.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,P){x.getRGB(na,Hf(i)),t.buffers.color.setClear(na.r,na.g,na.b,P,r)}function p(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,P=1){a.set(x),A=P,d(a,A)},getClearAlpha:function(){return A},setClearAlpha:function(x){A=x,d(a,A)},render:g,addToRenderList:m,dispose:p}}function ig(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function A(R,O,W,y,I){let K=!1;const b=h(R,y,W,O);r!==b&&(r=b,o(r.object)),K=u(R,y,W,I),K&&g(R,y,W,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,M(R,O,W,y),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function o(R){return i.bindVertexArray(R)}function c(R){return i.deleteVertexArray(R)}function h(R,O,W,y){const I=y.wireframe===!0;let K=n[O.id];K===void 0&&(K={},n[O.id]=K);const b=R.isInstancedMesh===!0?R.id:0;let z=K[b];z===void 0&&(z={},K[b]=z);let N=z[W.id];N===void 0&&(N={},z[W.id]=N);let X=N[I];return X===void 0&&(X=f(l()),N[I]=X),X}function f(R){const O=[],W=[],y=[];for(let I=0;I<t;I++)O[I]=0,W[I]=0,y[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:W,attributeDivisors:y,object:R,attributes:{},index:null}}function u(R,O,W,y){const I=r.attributes,K=O.attributes;let b=0;const z=W.getAttributes();for(const N in z)if(z[N].location>=0){const J=I[N];let Ae=K[N];if(Ae===void 0&&(N==="instanceMatrix"&&R.instanceMatrix&&(Ae=R.instanceMatrix),N==="instanceColor"&&R.instanceColor&&(Ae=R.instanceColor)),J===void 0||J.attribute!==Ae||Ae&&J.data!==Ae.data)return!0;b++}return r.attributesNum!==b||r.index!==y}function g(R,O,W,y){const I={},K=O.attributes;let b=0;const z=W.getAttributes();for(const N in z)if(z[N].location>=0){let J=K[N];J===void 0&&(N==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),N==="instanceColor"&&R.instanceColor&&(J=R.instanceColor));const Ae={};Ae.attribute=J,J&&J.data&&(Ae.data=J.data),I[N]=Ae,b++}r.attributes=I,r.attributesNum=b,r.index=y}function m(){const R=r.newAttributes;for(let O=0,W=R.length;O<W;O++)R[O]=0}function d(R){p(R,0)}function p(R,O){const W=r.newAttributes,y=r.enabledAttributes,I=r.attributeDivisors;W[R]=1,y[R]===0&&(i.enableVertexAttribArray(R),y[R]=1),I[R]!==O&&(i.vertexAttribDivisor(R,O),I[R]=O)}function x(){const R=r.newAttributes,O=r.enabledAttributes;for(let W=0,y=O.length;W<y;W++)O[W]!==R[W]&&(i.disableVertexAttribArray(W),O[W]=0)}function P(R,O,W,y,I,K,b){b===!0?i.vertexAttribIPointer(R,O,W,I,K):i.vertexAttribPointer(R,O,W,y,I,K)}function M(R,O,W,y){m();const I=y.attributes,K=W.getAttributes(),b=O.defaultAttributeValues;for(const z in K){const N=K[z];if(N.location>=0){let X=I[z];if(X===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(X=R.instanceColor)),X!==void 0){const J=X.normalized,Ae=X.itemSize,Re=e.get(X);if(Re===void 0)continue;const H=Re.buffer,ie=Re.type,ue=Re.bytesPerElement,be=ie===i.INT||ie===i.UNSIGNED_INT||X.gpuType===TA;if(X.isInterleavedBufferAttribute){const ae=X.data,_e=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,wt=X.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Ue=0;Ue<N.locationSize;Ue++)p(N.location+Ue,ae.meshPerAttribute);R.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ue=0;Ue<N.locationSize;Ue++)d(N.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Ue=0;Ue<N.locationSize;Ue++)P(N.location+Ue,Ae/N.locationSize,ie,J,_e*ue,(wt+Ae/N.locationSize*Ue)*ue,be)}else{if(X.isInstancedBufferAttribute){for(let ae=0;ae<N.locationSize;ae++)p(N.location+ae,X.meshPerAttribute);R.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ae=0;ae<N.locationSize;ae++)d(N.location+ae);i.bindBuffer(i.ARRAY_BUFFER,H);for(let ae=0;ae<N.locationSize;ae++)P(N.location+ae,Ae/N.locationSize,ie,J,Ae*ue,Ae/N.locationSize*ae*ue,be)}}else if(b!==void 0){const J=b[z];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(N.location,J);break;case 3:i.vertexAttrib3fv(N.location,J);break;case 4:i.vertexAttrib4fv(N.location,J);break;default:i.vertexAttrib1fv(N.location,J)}}}}x()}function _(){Q();for(const R in n){const O=n[R];for(const W in O){const y=O[W];for(const I in y){const K=y[I];for(const b in K)c(K[b].object),delete K[b];delete y[I]}}delete n[R]}}function S(R){if(n[R.id]===void 0)return;const O=n[R.id];for(const W in O){const y=O[W];for(const I in y){const K=y[I];for(const b in K)c(K[b].object),delete K[b];delete y[I]}}delete n[R.id]}function v(R){for(const O in n){const W=n[O];for(const y in W){const I=W[y];if(I[R.id]===void 0)continue;const K=I[R.id];for(const b in K)c(K[b].object),delete K[b];delete I[R.id]}}}function C(R){for(const O in n){const W=n[O],y=R.isInstancedMesh===!0?R.id:0,I=W[y];if(I!==void 0){for(const K in I){const b=I[K];for(const z in b)c(b[z].object),delete b[z];delete I[K]}delete W[y],Object.keys(W).length===0&&delete n[O]}}}function Q(){T(),a=!0,r!==s&&(r=s,o(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:A,reset:Q,resetDefaultState:T,dispose:_,releaseStatesOfGeometry:S,releaseStatesOfObject:C,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:d,disableUnusedAttributes:x}}function sg(i,e,t){let n;function s(l){n=l}function r(l,o){i.drawArrays(n,l,o),t.update(o,n,1)}function a(l,o,c){c!==0&&(i.drawArraysInstanced(n,l,o,c),t.update(o,n,c))}function A(l,o,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,o,0,c);let f=0;for(let u=0;u<c;u++)f+=o[u];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=A}function rg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Wn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function A(v){const C=v===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==En&&v!==Qn&&!C&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp";const c=l(o);c!==o&&(Ge("WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:A,precision:o,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:x,maxVaryings:P,maxFragmentUniforms:M,maxSamples:_,samples:S}}function ag(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new oi,A=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const u=h.length!==0||f||n!==0||s;return s=f,n=h.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=c(h,f,0)},this.setState=function(h,f,u){const g=h.clippingPlanes,m=h.clipIntersection,d=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!d)r?c(null):o();else{const x=r?0:n,P=x*4;let M=p.clippingState||null;l.value=M,M=c(g,f,P,u);for(let _=0;_!==P;++_)M[_]=t[_];p.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function o(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(h,f,u,g){const m=h!==null?h.length:0;let d=null;if(m!==0){if(d=l.value,g!==!0||d===null){const p=u+m*4,x=f.matrixWorldInverse;A.getNormalMatrix(x),(d===null||d.length<p)&&(d=new Float32Array(p));for(let P=0,M=u;P!==m;++P,M+=4)a.copy(h[P]).applyMatrix4(x,A),a.normal.toArray(d,M),d[M+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,d}}class qA extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Bf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $i(5,5,5),r=new qi({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Ms});r.uniforms.tEquirect.value=t;const a=new Ut(s,r),A=t.minFilter;return t.minFilter===Ci&&(t.minFilter=hn),new vA(1,10,this).update(e,a),t.minFilter=A,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const oc=256,og=3,Ag=20,Xf=256,Wf=16,lg=3,cg=new F,fg=new ft;class _a{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vA(1,10,null),this._boxMesh=new Ut(new $i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:A=cg}=r,l=this._renderer;this._setSize(a);const o=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,m=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(e.background=l.getClearColor(fg));const d=new vA(n,s,c);return d.position.copy(A),d.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=g,e.background=m,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(oc,nh(e))}_fromTexture(e,t){e.mapping===bs||e.mapping===dr?this._setSize(e.image.length===0?oc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Ac(e,!1,!1),n=Math.log2(e)-og;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ac(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===bs||e.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=cc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ug(),this._integrationMaterial=hg());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wf);for(let a=0;a<=n;a++){const A=_a.lodToRoughness(a,n);if(a>n-lg)r.roughness.value=A,this._renderCube(e,a,this._integrationMaterial);else{const l=A>0?Math.log2(t)+.5*Math.log2(6/(Xf*Math.pow(A,4)))+.5:0;s.roughness.value=A,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dg());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Ac(i,e,t){return new qA(i,{minFilter:Ci,generateMipmaps:e,type:jn,colorSpace:Ma,depthBuffer:t})}function Sr(i,e,t){return new qi({name:i,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:gn,blending:Ms,depthTest:!1,depthWrite:!1})}function ug(){return Sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xf}u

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
	`)}function hg(){return Sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wf}},`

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
	`)}function dg(){return Sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ag}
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
	`)}function lc(){return Sr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cc(){return Sr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function pg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){const u=f.mapping;if(u===Qa||u===Na)if(e.has(f)){const g=e.get(f).texture;return A(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const m=new qA(g.height);return m.fromEquirectangularTexture(i,f),e.set(f,m),f.addEventListener("dispose",o),A(m.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const u=f.mapping,g=u===Qa||u===Na,m=u===bs||u===dr;if(g||m){let d=t.get(f);const p=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new _a(i)),d=g?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),d.texture;if(d!==void 0)return d.texture;{const x=f.image;return g&&x&&x.height>0||m&&x&&l(x)?(n===null&&(n=new _a(i)),d=g?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),f.addEventListener("dispose",c),d.texture):null}}}return f}function A(f,u){return u===Qa?f.mapping=bs:u===Na&&(f.mapping=dr),f}function l(f){let u=0;const g=6;for(let m=0;m<g;m++)f[m]!==void 0&&u++;return u===g}function o(f){const u=f.target;u.removeEventListener("dispose",o);const g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function c(f){const u=f.target;u.removeEventListener("dispose",c);const g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function gg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ua("WebGLRenderer: "+n+" extension not supported."),s}}}function mg(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function A(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const d in g.attributes)e.remove(g.attributes[d]);g.removeEventListener("dispose",A),delete s[g.id],a.unregister(g);const m=r.get(g);m&&(e.remove(m),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function o(g,m){return s[m.id]!==void 0||(m.addEventListener("dispose",A),s[m.id]=new WeakRef(m),a.register(m,m.id,m),t.memory.geometries++),m}function c(g){const m=g.attributes;for(const d in m)e.update(m[d],i.ARRAY_BUFFER)}function h(g){const m=g.index,d=g.attributes.position;let p=0;if(d===void 0)return;const x=m!==null?m.array.length:d.array.length/3-1,P=d.count>=65535?Pf:Ef,M=new P(Math.ceil(x/3)*6,1),_=M.array;if(m!==null){const v=m.array;p=m.version;for(let C=0,Q=0;C<x;C+=3){const T=v[C+0],R=v[C+1],O=v[C+2];_[Q++]=T,_[Q++]=R,_[Q++]=R,_[Q++]=O,_[Q++]=O,_[Q++]=T}}else{p=d.version;for(let v=0,C=0;v<x;v+=3){const Q=v+0,T=v+1,R=v+2;_[C++]=Q,_[C++]=T,_[C++]=T,_[C++]=R,_[C++]=R,_[C++]=Q}}M.version=p;const S=r.get(g);S&&e.remove(S),r.set(g,M)}function f(g){const m=r.get(g);if(m){const d=g.index;d!==null&&m.version<d.version&&h(g)}else h(g);return r.get(g)}function u(){for(const g in s){const m=s[g].deref();m!==void 0&&l(m)}}return{get:o,update:c,getWireframeAttribute:f,dispose:u}}function vg(i,e,t){let n;function s(h){n=h}let r,a;function A(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function o(h,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,h*a,u),t.update(f,n,u))}function c(h,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,u);let m=0;for(let d=0;d<u;d++)m+=f[d];t.update(m,n,1)}this.setMode=s,this.setIndex=A,this.render=l,this.renderInstances=o,this.renderMultiDraw=c}function xg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,A){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=A*(r/3);break;case i.LINES:t.lines+=A*(r/2);break;case i.LINE_STRIP:t.lines+=A*(r-1);break;case i.LINE_LOOP:t.lines+=A*r;break;case i.POINTS:t.points+=A*r;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function wg(i,e,t){const n=new WeakMap,s=new Dt;function r(a,A,l){const o=a.morphTargetInfluences,c=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,h=c!==void 0?c.length:0;let f=n.get(A);if(f===void 0||f.count!==h){let T=function(){C.dispose(),n.delete(A),A.removeEventListener("dispose",T)};var u=T;f!==void 0&&f.texture.dispose();const g=A.morphAttributes.position!==void 0,m=A.morphAttributes.normal!==void 0,d=A.morphAttributes.color!==void 0,p=A.morphAttributes.position||[],x=A.morphAttributes.normal||[],P=A.morphAttributes.color||[];let M=0;g===!0&&(M=1),m===!0&&(M=2),d===!0&&(M=3);let _=A.attributes.position.count*M,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const v=new Float32Array(_*S*4*h),C=new wf(v,_,S,h);C.type=Qn,C.needsUpdate=!0;const Q=M*4;for(let R=0;R<h;R++){const O=p[R],W=x[R],y=P[R],I=_*S*4*R;for(let K=0;K<O.count;K++){const b=K*Q;g===!0&&(s.fromBufferAttribute(O,K),v[I+b+0]=s.x,v[I+b+1]=s.y,v[I+b+2]=s.z,v[I+b+3]=0),m===!0&&(s.fromBufferAttribute(W,K),v[I+b+4]=s.x,v[I+b+5]=s.y,v[I+b+6]=s.z,v[I+b+7]=0),d===!0&&(s.fromBufferAttribute(y,K),v[I+b+8]=s.x,v[I+b+9]=s.y,v[I+b+10]=s.z,v[I+b+11]=y.itemSize===4?s.w:1)}}f={count:h,texture:C,size:new Me(_,S)},n.set(A,f),A.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let d=0;d<o.length;d++)g+=o[d];const m=A.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",o)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Mg(i,e,t,n,s){let r=new WeakMap;function a(o){const c=s.render.frame,h=o.geometry,f=e.get(o,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),o.isInstancedMesh&&(o.hasEventListener("dispose",l)===!1&&o.addEventListener("dispose",l),r.get(o)!==c&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,c))),o.isSkinnedMesh){const u=o.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return f}function A(){r=new WeakMap}function l(o){const c=o.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:A}}const Eg={[tf]:"LINEAR_TONE_MAPPING",[nf]:"REINHARD_TONE_MAPPING",[sf]:"CINEON_TONE_MAPPING",[rf]:"ACES_FILMIC_TONE_MAPPING",[of]:"AGX_TONE_MAPPING",[Af]:"NEUTRAL_TONE_MAPPING",[af]:"CUSTOM_TONE_MAPPING"};function Pg(i,e,t,n,s,r){const a=new Yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let A=null,l=null,o=null;const c=new mn;c.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new St([0,2,0,0,2,0],2));const h=new fd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ut(c,h),u=new JA(-1,1,1,-1,0,1);let g=null,m=null,d=!1,p,x=null,P=[],M=!1;this.setSize=function(_,S){a.setSize(_,S),A!==null&&A.setSize(_,S),l!==null&&l.setSize(_,S);for(let v=0;v<P.length;v++){const C=P[v];C.setSize&&C.setSize(_,S)}},this.setEffects=function(_){P=_,M=P.length>0&&P[0].isRenderPass===!0;const S=a.width,v=a.height;P.length>0&&A===null&&(A=new Yn(S,v,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new Yn(S,v,{type:jn,depthBuffer:!1,stencilBuffer:!1}));const C=s===!0&&P.some(Q=>Q.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&o===null&&(o=new Ts(S,v),r===!0&&(o.format=_i,o.type=ys)),a.dispose(),a.depthTexture=C?o:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let Q=0;Q<P.length;Q++){const T=P[Q];T.setSize&&T.setSize(S,v),C&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(o)}},this.begin=function(_,S){if(d||_.toneMapping===ui&&P.length===0)return!1;if(x=S,S!==null){const v=S.width,C=S.height;(a.width!==v||a.height!==C)&&this.setSize(v,C)}return M===!1&&_.setRenderTarget(a),p=_.toneMapping,_.toneMapping=ui,!0},this.hasRenderPass=function(){return M},this.end=function(_,S){_.toneMapping=p,d=!0;let v=a,C=A;for(let Q=0;Q<P.length;Q++){const T=P[Q];T.enabled!==!1&&(T.render(_,C,v,S),T.needsSwap!==!1&&(v=C,C=C===A?l:A))}if(g!==_.outputColorSpace||m!==_.toneMapping){g=_.outputColorSpace,m=_.toneMapping,h.defines={},ct.getTransfer(g)===Et&&(h.defines.SRGB_TRANSFER="");const Q=Eg[m];Q&&(h.defines[Q]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,_.setRenderTarget(x),_.render(f,u),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),A!==null&&A.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const Yf=new rn,Kf=new Ts(1,1),Jf=new Sf(1),qf=new wf,jf=new ch,Zf=new Bf,fc=[],uc=[],hc=new Float32Array(16),dc=new Float32Array(9),pc=new Float32Array(4);function Hs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=fc[s];if(r===void 0&&(r=new Float32Array(s),fc[s]=r),e!==0){n.toArray(r,0);for(let a=1,A=0;a!==e;++a)A+=t,i[a].toArray(r,A)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ra(i,e){let t=uc[e];t===void 0&&(t=new Int32Array(e),uc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _g(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function Bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function Sg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function bg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ot(t,n))return;pc.set(n),i.uniformMatrix2fv(this.addr,!1,pc),Gt(t,n)}}function yg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ot(t,n))return;dc.set(n),i.uniformMatrix3fv(this.addr,!1,dc),Gt(t,n)}}function Dg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ot(t,n))return;hc.set(n),i.uniformMatrix4fv(this.addr,!1,hc),Gt(t,n)}}function Tg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function Lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function Ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function Ug(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function Qg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function Ng(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function La(i){return i.version===0&&(i.compareFunction=vf,i.needsUpdate=!0),i}function zg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=La(Kf):r=Yf,t.setTexture2D(e||r,s)}function Hg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jf,s)}function Og(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=La(Jf):r=Zf,t.setTextureCube(e||r,s)}function Gg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||qf,s)}function kg(i){switch(i){case 5126:return Cg;case 35664:return _g;case 35665:return Bg;case 35666:return Sg;case 35674:return bg;case 35675:return yg;case 35676:return Dg;case 5124:case 35670:return Tg;case 35667:case 35671:return Rg;case 35668:case 35672:return Lg;case 35669:case 35673:return Ig;case 5125:return Ug;case 36294:return Fg;case 36295:return Qg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Gg}}function Vg(i,e){i.uniform1fv(this.addr,e)}function Xg(i,e){const t=Hs(e,this.size,2);i.uniform2fv(this.addr,t)}function Wg(i,e){const t=Hs(e,this.size,3);i.uniform3fv(this.addr,t)}function Yg(i,e){const t=Hs(e,this.size,4);i.uniform4fv(this.addr,t)}function Kg(i,e){const t=Hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jg(i,e){const t=Hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qg(i,e){const t=Hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jg(i,e){i.uniform1iv(this.addr,e)}function Zg(i,e){i.uniform2iv(this.addr,e)}function $g(i,e){i.uniform3iv(this.addr,e)}function em(i,e){i.uniform4iv(this.addr,e)}function tm(i,e){i.uniform1uiv(this.addr,e)}function nm(i,e){i.uniform2uiv(this.addr,e)}function im(i,e){i.uniform3uiv(this.addr,e)}function sm(i,e){i.uniform4uiv(this.addr,e)}function rm(i,e,t){const n=this.cache,s=e.length,r=Ra(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=La(Kf):a=Yf;for(let A=0;A!==s;++A)t.setTexture2D(e[A]||a,r[A])}function am(i,e,t){const n=this.cache,s=e.length,r=Ra(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jf,r[a])}function om(i,e,t){const n=this.cache,s=e.length,r=Ra(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=La(Jf):a=Zf;for(let A=0;A!==s;++A)t.setTextureCube(e[A]||a,r[A])}function Am(i,e,t){const n=this.cache,s=e.length,r=Ra(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qf,r[a])}function lm(i){switch(i){case 5126:return Vg;case 35664:return Xg;case 35665:return Wg;case 35666:return Yg;case 35674:return Kg;case 35675:return Jg;case 35676:return qg;case 5124:case 35670:return jg;case 35667:case 35671:return Zg;case 35668:case 35672:return $g;case 35669:case 35673:return em;case 5125:return tm;case 36294:return nm;case 36295:return im;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return am;case 35680:case 36300:case 36308:case 36293:return om;case 36289:case 36303:case 36311:case 36292:return Am}}class cm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kg(t.type)}}class fm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lm(t.type)}}class um{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const A=s[r];A.setValue(e,t[A.id],n)}}}const ho=/(\w+)(\])?(\[|\.)?/g;function gc(i,e){i.seq.push(e),i.map[e.id]=e}function hm(i,e,t){const n=i.name,s=n.length;for(ho.lastIndex=0;;){const r=ho.exec(n),a=ho.lastIndex;let A=r[1];const l=r[2]==="]",o=r[3];if(l&&(A=A|0),o===void 0||o==="["&&a+2===s){gc(t,o===void 0?new cm(A,i,e):new fm(A,i,e));break}else{let h=t.map[A];h===void 0&&(h=new um(A),gc(t,h)),t=h}}}class ha{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const A=e.getActiveUniform(t,a),l=e.getUniformLocation(t,A.name);hm(A,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const A=t[r],l=n[A.id];l.needsUpdate!==!1&&A.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function mc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const dm=37297;let pm=0;function gm(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const A=a+1;n.push(`${A===e?">":" "} ${A}: ${t[a]}`)}return n.join(`
`)}const vc=new ke;function mm(i){ct._getMatrix(vc,ct.workingColorSpace,i);const e=`mat3( ${vc.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Ea:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const A=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+gm(i.getShaderSource(e),A)}else return r}function vm(i,e){const t=mm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const xm={[tf]:"Linear",[nf]:"Reinhard",[sf]:"Cineon",[rf]:"ACESFilmic",[of]:"AgX",[Af]:"Neutral",[af]:"Custom"};function wm(i,e){const t=xm[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ia=new F;function Mm(){ct.getLuminanceCoefficients(ia);const i=ia.x.toFixed(4),e=ia.y.toFixed(4),t=ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Em(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function Pm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let A=1;r.type===i.FLOAT_MAT2&&(A=2),r.type===i.FLOAT_MAT3&&(A=3),r.type===i.FLOAT_MAT4&&(A=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:A}}return t}function tr(i){return i!==""}function wc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _m=/^[ \t]*#include +<([\w\d./]+)>/gm;function wA(i){return i.replace(_m,Bm)}function Bm(i,e){const t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wA(t)}const Sm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ec(i){return i.replace(Sm,bm)}function bm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const ym={[rr]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function Dm(i){return ym[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Tm={[dr]:"ENVMAP_MODE_REFRACTION"};function Rm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Lm={[ef]:"ENVMAP_BLENDING_MULTIPLY",[zu]:"ENVMAP_BLENDING_MIX",[Hu]:"ENVMAP_BLENDING_ADD"};function Im(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Lm[i.combine]||"ENVMAP_BLENDING_NONE"}function Um(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,A=t.fragmentShader;const l=Dm(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Rm(t),h=Im(t),f=Em(t),u=Pm(r),g=s.createProgram();let m,d,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(tr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(tr).join(`
`),d.length>0&&(d+=`
`)):(m=[Pc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),d=[Pc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?$e.tonemapping_pars_fragment:"",t.toneMapping!==ui?wm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,vm("linearToOutputTexel",t.outputColorSpace),Mm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tr).join(`
`)),a=wA(a),a=wc(a,t),a=Mc(a,t),A=wA(A),A=wc(A,t),A=Mc(A,t),a=Ec(a),A=Ec(A),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===_l?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=p+m+a,P=p+d+A,M=mc(s,s.VERTEX_SHADER,x),_=mc(s,s.FRAGMENT_SHADER,P);s.attachShader(g,M),s.attachShader(g,_),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(T){if(i.debug.checkShaderErrors){const R=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(M)||"",W=s.getShaderInfoLog(_)||"",y=R.trim(),I=O.trim(),K=W.trim();let b=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(b=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,_);else{const N=xc(s,M,"vertex"),X=xc(s,_,"fragment");pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+y+`
`+N+`
`+X)}else y!==""?Ge("WebGLProgram: Program Info Log:",y):(I===""||K==="")&&(z=!1);z&&(T.diagnostics={runnable:b,programLog:y,vertexShader:{log:I,prefix:m},fragmentShader:{log:K,prefix:d}})}s.deleteShader(M),s.deleteShader(_),v=new ha(s,g),C=Cm(s,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let C;this.getAttributes=function(){return C===void 0&&S(this),C};let Q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=s.getProgramParameter(g,dm)),Q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pm++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=_,this}let Fm=0;class Qm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Nm(e),t.set(e,n)),n}}class Nm{constructor(e){this.id=Fm++,this.code=e,this.usedTimes=0}}function zm(i){return i===Ki||i===xa||i===wa}function Hm(i,e,t,n,s,r){const a=new HA,A=new Qm,l=new Set,o=[],c=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,C,Q,T,R,O){const W=T.fog,y=R.geometry,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,b=e.get(v.envMap||I,K),z=f[v.type];let N=n.precision;v.precision!==null&&(N=n.getMaxPrecision(v.precision),N!==v.precision&&Ge("WebGLProgram.getParameters:",v.precision,"not supported, using",N,"instead."));const X=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,J=X!==void 0?X.length:0;let Ae=0;y.morphAttributes.position!==void 0&&(Ae=1),y.morphAttributes.normal!==void 0&&(Ae=2),y.morphAttributes.color!==void 0&&(Ae=3);let Re,H,ie,ue;if(z){const Ee=Vn[z];Re=Ee.vertexShader,H=Ee.fragmentShader}else{Re=v.vertexShader,H=v.fragmentShader;const Ee=A.getVertexShaderStage(v),Mt=A.getFragmentShaderStage(v);A.update(v,Ee,Mt),ie=Ee.id,ue=Mt.id}const be=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),_e=R.isInstancedMesh===!0,wt=R.isBatchedMesh===!0,Ue=!!v.map,Je=!!v.matcap,nt=!!b,ne=nt&&b.isPMREMTexture===!0,he=!!v.aoMap,le=!!v.lightMap,Be=!!v.bumpMap&&v.wireframe===!1,we=!!v.normalMap,Ke=!!v.displacementMap,Fe=!!v.emissiveMap,it=!!v.metalnessMap,rt=!!v.roughnessMap,gt=v.anisotropy>0,U=v.clearcoat>0,Ft=v.diffuseRoughness>0,tt=v.dispersion>0,Pt=v.retroreflectivity>0,me=v.iridescence>0,Rt=v.sheen>0,ze=v.transmission>0,Oe=gt&&!!v.anisotropyMap,B=U&&!!v.clearcoatMap,w=U&&!!v.clearcoatNormalMap,k=U&&!!v.clearcoatRoughnessMap,se=Ft&&!!v.diffuseRoughnessMap,te=me&&!!v.iridescenceMap,ce=me&&!!v.iridescenceThicknessMap,ve=Rt&&!!v.sheenColorMap,Z=Rt&&!!v.sheenRoughnessMap,$=!!v.specularMap,de=!!v.specularColorMap,D=!!v.specularIntensityMap,ee=ze&&!!v.transmissionMap,q=ze&&!!v.thicknessMap,pe=!!v.gradientMap,oe=!!v.alphaMap,fe=v.alphaTest>0,Qe=!!v.alphaHash,Ze=!!v.extensions;let re=ui;v.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(re=i.toneMapping);const Ne=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,qe={shaderID:z,shaderType:v.type,shaderName:v.name,vertexShader:Re,fragmentShader:H,defines:v.defines,customVertexShaderID:ie,customFragmentShaderID:ue,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:N,batching:wt,batchingColor:wt&&R._colorsTexture!==null,instancing:_e,instancingColor:_e&&R.instanceColor!==null,instancingMorph:_e&&R.morphTexture!==null,outputColorSpace:be===null?i.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ue,matcap:Je,envMap:nt,envMapMode:nt&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?Ne.length-1:null,envMapSize:ne?Ne[0].width:null,aoMap:he,lightMap:le,bumpMap:Be,normalMap:we,displacementMap:Ke,emissiveMap:Fe,normalMapObjectSpace:we&&v.normalMapType===ku,normalMapTangentSpace:we&&v.normalMapType===dA,packedNormalMap:we&&v.normalMapType===dA&&zm(v.normalMap.format),metalnessMap:it,roughnessMap:rt,anisotropy:gt,anisotropyMap:Oe,clearcoat:U,clearcoatMap:B,clearcoatNormalMap:w,clearcoatRoughnessMap:k,diffuseRoughness:Ft,diffuseRoughnessMap:se,dispersion:tt,retroreflection:Pt,iridescence:me,iridescenceMap:te,iridescenceThicknessMap:ce,sheen:Rt,sheenColorMap:ve,sheenRoughnessMap:Z,specularMap:$,specularColorMap:de,specularIntensityMap:D,transmission:ze,transmissionMap:ee,thicknessMap:q,gradientMap:pe,opaque:v.transparent===!1&&v.blending===ar&&v.alphaToCoverage===!1,alphaMap:oe,alphaTest:fe,alphaHash:Qe,combine:v.combine,mapUv:Ue&&u(v.map.channel),aoMapUv:he&&u(v.aoMap.channel),lightMapUv:le&&u(v.lightMap.channel),bumpMapUv:Be&&u(v.bumpMap.channel),normalMapUv:we&&u(v.normalMap.channel),displacementMapUv:Ke&&u(v.displacementMap.channel),emissiveMapUv:Fe&&u(v.emissiveMap.channel),metalnessMapUv:it&&u(v.metalnessMap.channel),roughnessMapUv:rt&&u(v.roughnessMap.channel),anisotropyMapUv:Oe&&u(v.anisotropyMap.channel),clearcoatMapUv:B&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&u(v.sheenRoughnessMap.channel),specularMapUv:$&&u(v.specularMap.channel),specularColorMapUv:de&&u(v.specularColorMap.channel),specularIntensityMapUv:D&&u(v.specularIntensityMap.channel),transmissionMapUv:ee&&u(v.transmissionMap.channel),thicknessMapUv:q&&u(v.thicknessMap.channel),alphaMapUv:oe&&u(v.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(we||gt),vertexNormals:!!y.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!y.attributes.uv&&(Ue||oe),fog:!!W,useFog:v.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||y.attributes.normal===void 0&&we===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:Ae,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:O.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&Q.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Ue&&v.map.isVideoTexture===!0&&ct.getTransfer(v.map.colorSpace)===Et,decodeVideoTextureEmissive:Fe&&v.emissiveMap.isVideoTexture===!0&&ct.getTransfer(v.emissiveMap.colorSpace)===Et,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ai,flipSided:v.side===gn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ze&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&v.extensions.multiDraw===!0||wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function m(v){const C=[];if(v.shaderID?C.push(v.shaderID):(C.push(v.customVertexShaderID),C.push(v.customFragmentShaderID)),v.defines!==void 0)for(const Q in v.defines)C.push(Q),C.push(v.defines[Q]);return v.isRawShaderMaterial===!1&&(d(C,v),p(C,v),C.push(i.outputColorSpace)),C.push(v.customProgramCacheKey),C.join()}function d(v,C){v.push(C.precision),v.push(C.outputColorSpace),v.push(C.envMapMode),v.push(C.envMapPMREM),v.push(C.envMapMaxLod),v.push(C.envMapSize),v.push(C.mapUv),v.push(C.alphaMapUv),v.push(C.lightMapUv),v.push(C.aoMapUv),v.push(C.bumpMapUv),v.push(C.normalMapUv),v.push(C.displacementMapUv),v.push(C.emissiveMapUv),v.push(C.metalnessMapUv),v.push(C.roughnessMapUv),v.push(C.anisotropyMapUv),v.push(C.clearcoatMapUv),v.push(C.clearcoatNormalMapUv),v.push(C.clearcoatRoughnessMapUv),v.push(C.diffuseRoughnessMapUv),v.push(C.iridescenceMapUv),v.push(C.iridescenceThicknessMapUv),v.push(C.sheenColorMapUv),v.push(C.sheenRoughnessMapUv),v.push(C.specularMapUv),v.push(C.specularColorMapUv),v.push(C.specularIntensityMapUv),v.push(C.transmissionMapUv),v.push(C.thicknessMapUv),v.push(C.combine),v.push(C.fogExp2),v.push(C.sizeAttenuation),v.push(C.morphTargetsCount),v.push(C.numSunLights),v.push(C.numDirLights),v.push(C.numPointLights),v.push(C.numSpotLights),v.push(C.numSpotLightMaps),v.push(C.numHemiLights),v.push(C.numRectAreaLights),v.push(C.numSunLightShadows),v.push(C.numDirLightShadows),v.push(C.numPointLightShadows),v.push(C.numSpotLightShadows),v.push(C.numSpotLightShadowsWithMaps),v.push(C.numLightProbes),v.push(C.numLightProbeGrids),v.push(C.shadowMapType),v.push(C.toneMapping),v.push(C.numClippingPlanes),v.push(C.numClipIntersection),v.push(C.depthPacking)}function p(v,C){a.disableAll(),C.instancing&&a.enable(0),C.instancingColor&&a.enable(1),C.instancingMorph&&a.enable(2),C.matcap&&a.enable(3),C.envMap&&a.enable(4),C.normalMapObjectSpace&&a.enable(5),C.normalMapTangentSpace&&a.enable(6),C.clearcoat&&a.enable(7),C.iridescence&&a.enable(8),C.alphaTest&&a.enable(9),C.vertexColors&&a.enable(10),C.vertexAlphas&&a.enable(11),C.vertexUv1s&&a.enable(12),C.vertexUv2s&&a.enable(13),C.vertexUv3s&&a.enable(14),C.vertexTangents&&a.enable(15),C.anisotropy&&a.enable(16),C.alphaHash&&a.enable(17),C.batching&&a.enable(18),C.dispersion&&a.enable(19),C.retroreflection&&a.enable(24),C.diffuseRoughness&&a.enable(25),C.batchingColor&&a.enable(20),C.gradientMap&&a.enable(21),C.packedNormalMap&&a.enable(22),C.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reversedDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),C.numLightProbeGrids>0&&a.enable(22),C.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){const C=f[v.type];let Q;if(C){const T=Vn[C];Q=Ad.clone(T.uniforms)}else Q=v.uniforms;return Q}function P(v,C){let Q=c.get(C);return Q!==void 0?++Q.usedTimes:(Q=new Um(i,C,v,s),o.push(Q),c.set(C,Q)),Q}function M(v){if(--v.usedTimes===0){const C=o.indexOf(v);o[C]=o[o.length-1],o.pop(),c.delete(v.cacheKey),v.destroy()}}function _(v){A.remove(v)}function S(){A.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:P,releaseProgram:M,releaseShaderCache:_,programs:o,dispose:S}}function Om(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let A=i.get(a);return A===void 0&&(A={},i.set(a,A)),A}function n(a){i.delete(a)}function s(a,A,l){i.get(a)[A]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Cc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _c(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function A(f,u,g,m,d,p){let x=i[e];return x===void 0?(x={id:f.id,object:f,geometry:u,material:g,materialVariant:a(f),groupOrder:m,renderOrder:f.renderOrder,z:d,group:p},i[e]=x):(x.id=f.id,x.object=f,x.geometry=u,x.material=g,x.materialVariant=a(f),x.groupOrder=m,x.renderOrder=f.renderOrder,x.z=d,x.group=p),e++,x}function l(f,u,g,m,d,p,x){x.reversedDepth===!0&&(d=-d);const P=A(f,u,g,m,d,p);g.transmission>0?n.push(P):g.transparent===!0?s.push(P):t.push(P)}function o(f,u,g,m,d,p){const x=A(f,u,g,m,d,p);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function c(f,u){t.length>1&&t.sort(f||Gm),n.length>1&&n.sort(u||Cc),s.length>1&&s.sort(u||Cc)}function h(){for(let f=e,u=i.length;f<u;f++){const g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:o,finish:h,sort:c}}function km(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new _c,i.set(n,[a])):s>=r.length?(a=new _c,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Vm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new ft};break;case"SpotLight":t={position:new F,direction:new F,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Xm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Wm=0;function Ym(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Km(i){const e=new Vm,t=Xm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new F);const s=new F,r=new xt,a=new xt;function A(o){let c=0,h=0,f=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let u=0,g=0,m=0,d=0,p=0,x=0,P=0,M=0,_=0,S=0,v=0,C=0,Q=0,T=0;o.sort(Ym);for(let O=0,W=o.length;O<W;O++){const y=o[O],I=y.color,K=y.intensity,b=y.distance;let z=null;if(y.shadow&&y.shadow.map&&(y.shadow.map.texture.format===Ki?z=y.shadow.map.texture:z=y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)c+=I.r*K,h+=I.g*K,f+=I.b*K;else if(y.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(y.sh.coefficients[N],K);T++}else if(y.isSunLight){const N=e.get(y);if(N.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const X=y.shadow,J=t.get(y);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=z;const Ae=X.getViewportCount();for(let Re=0;Re<Ae;Re++)n.sunShadowMatrix[m+Re]=X.getMatrix(Re),n.sunShadowCascade[m+Re]=X._cascadeData[Re];m+=Ae,g++}n.sun[u]=N,u++}else if(y.isDirectionalLight){const N=e.get(y);if(N.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const X=y.shadow,J=t.get(y);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=y.shadow.matrix,_++}n.directional[d]=N,d++}else if(y.isSpotLight){const N=e.get(y);N.position.setFromMatrixPosition(y.matrixWorld),N.color.copy(I).multiplyScalar(K),N.distance=b,N.coneCos=Math.cos(y.angle),N.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),N.decay=y.decay,n.spot[x]=N;const X=y.shadow;if(y.map&&(n.spotLightMap[C]=y.map,C++,X.updateMatrices(y),y.castShadow&&Q++),n.spotLightMatrix[x]=X.matrix,y.castShadow){const J=t.get(y);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=z,v++}x++}else if(y.isRectAreaLight){const N=e.get(y);N.color.copy(I).multiplyScalar(K),N.halfWidth.set(y.width*.5,0,0),N.halfHeight.set(0,y.height*.5,0),n.rectArea[P]=N,P++}else if(y.isPointLight){const N=e.get(y);if(N.color.copy(y.color).multiplyScalar(y.intensity),N.distance=y.distance,N.decay=y.decay,y.castShadow){const X=y.shadow,J=t.get(y);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,J.shadowCameraNear=X.camera.near,J.shadowCameraFar=X.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=y.shadow.matrix,S++}n.point[p]=N,p++}else if(y.isHemisphereLight){const N=e.get(y);N.skyColor.copy(y.color).multiplyScalar(K),N.groundColor.copy(y.groundColor).multiplyScalar(K),n.hemi[M]=N,M++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=f;const R=n.hash;(R.sunLength!==u||R.directionalLength!==d||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==P||R.hemiLength!==M||R.numSunShadows!==g||R.numDirectionalShadows!==_||R.numPointShadows!==S||R.numSpotShadows!==v||R.numSpotMaps!==C||R.numLightProbes!==T)&&(n.sun.length=u,n.directional.length=d,n.spot.length=x,n.rectArea.length=P,n.point.length=p,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+C-Q,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=Q,n.numLightProbes=T,R.sunLength=u,R.directionalLength=d,R.pointLength=p,R.spotLength=x,R.rectAreaLength=P,R.hemiLength=M,R.numSunShadows=g,R.numDirectionalShadows=_,R.numPointShadows=S,R.numSpotShadows=v,R.numSpotMaps=C,R.numLightProbes=T,n.version=Wm++)}function l(o,c){let h=0,f=0,u=0,g=0,m=0,d=0;const p=c.matrixWorldInverse;for(let x=0,P=o.length;x<P;x++){const M=o[x];if(M.isSunLight){const _=n.sun[h];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),h++}else if(M.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(M.isSpotLight){const _=n.spot[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),g++}else if(M.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),u++}else if(M.isHemisphereLight){const _=n.hemi[d];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),d++}}}return{setup:A,setupView:l,state:n}}function Bc(i){const e=new Km(i),t=[],n=[],s=[];function r(h){c.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function A(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function o(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:o,pushLight:a,pushShadow:A}}function Jm(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let A;return a===void 0?(A=new Bc(i),e.set(s,[A])):r>=a.length?(A=new Bc(i),a.push(A)):A=a[r],A}function n(){e=new WeakMap}return{get:t,dispose:n}}const qm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jm=`uniform sampler2D shadow_pass;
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
}`,Zm=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],$m=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Sc=new xt,Ks=new F,po=new F;function ev(i,e,t){let n=new Ds;const s=new Me,r=new Me,a=new Dt,A=new ud,l=new hd,o={},c=t.maxTextureSize,h={[Yi]:gn,[gn]:Yi,[Ai]:Ai},f=new qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:qm,fragmentShader:jm}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const g=new mn;g.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new Ut(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let p=this.type;this.render=function(S,v,C){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===wu&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);const Q=i.getRenderTarget(),T=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ms),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const W=p!==this.type;W&&v.traverse(function(y){y.material&&(Array.isArray(y.material)?y.material.forEach(I=>I.needsUpdate=!0):y.material.needsUpdate=!0)});for(let y=0,I=S.length;y<I;y++){const K=S[y],b=K.shadow;if(b===void 0){Ge("WebGLShadowMap:",K,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;s.copy(b.mapSize);const z=b.getFrameExtents();s.multiply(z),r.copy(b.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/z.x),s.x=r.x*z.x,b.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/z.y),s.y=r.y*z.y,b.mapSize.y=r.y));const N=i.state.buffers.depth.getReversed();if(b.camera._reversedDepth=N,b.map===null||W===!0){if(b.map!==null&&(b.map.depthTexture!==null&&(b.map.depthTexture.dispose(),b.map.depthTexture=null),b.map.dispose()),this.type===$s){if(K.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}b.map=new Yn(s.x,s.y,{format:Ki,type:jn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),b.map.texture.name=K.name+".shadowMap",b.map.depthTexture=new Ts(s.x,s.y,Qn),b.map.depthTexture.name=K.name+".shadowMapDepth",b.map.depthTexture.format=bi,b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=Jt,b.map.depthTexture.magFilter=Jt}else K.isPointLight?(b.map=new qA(s.x),b.map.depthTexture=new Sf(s.x,qn)):(b.map=new Yn(s.x,s.y),b.map.depthTexture=new Ts(s.x,s.y,qn)),b.map.depthTexture.name=K.name+".shadowMap",b.map.depthTexture.format=bi,this.type===rr?(b.map.depthTexture.compareFunction=N?mf:gf,b.map.depthTexture.minFilter=hn,b.map.depthTexture.magFilter=hn):(b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=Jt,b.map.depthTexture.magFilter=Jt);b.camera.updateProjectionMatrix()}b.map.isWebGLCubeRenderTarget!==!0&&(b.map.width!==s.x||b.map.height!==s.y)&&b.map.setSize(s.x,s.y);const X=b.map.isWebGLCubeRenderTarget?6:b.getViewportCount();K.isPointLight!==!0&&b.updateMatrices(K,C);const J=(b.camera.layers.mask&4294967294)!==0?b.camera.layers:C.layers;for(let Ae=0;Ae<X;Ae++){const Re=b.getCamera(Ae);if(K.isPointLight){const H=b.camera,ie=b.matrix,ue=K.distance||H.far;ue!==H.far&&(H.far=ue,H.updateProjectionMatrix()),Ks.setFromMatrixPosition(K.matrixWorld),H.position.copy(Ks),po.copy(H.position),po.add(Zm[Ae]),H.up.copy($m[Ae]),H.lookAt(po),H.updateMatrixWorld(),ie.makeTranslation(-Ks.x,-Ks.y,-Ks.z),Sc.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),b._frustum.setFromProjectionMatrix(Sc,H.coordinateSystem,H.reversedDepth)}if(b.map.isWebGLCubeRenderTarget)i.setRenderTarget(b.map,Ae),i.clear();else{Ae===0&&(i.setRenderTarget(b.map),i.clear());const H=b.getViewport(Ae);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),O.viewport(a)}n=b.getFrustum(Ae),M(v,C,Re,K,J,this.type)}b.isPointLightShadow!==!0&&this.type===$s&&x(b,C),b.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(Q,T,R)};function x(S,v){const C=e.update(m);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new Yn(s.x,s.y,{format:Ki,type:jn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,C,f,m,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,C,u,m,null)}function P(S,v,C,Q){let T=null;const R=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)T=R;else if(T=C.isPointLight===!0?l:A,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const O=T.uuid,W=v.uuid;let y=o[O];y===void 0&&(y={},o[O]=y);let I=y[W];I===void 0&&(I=T.clone(),y[W]=I,v.addEventListener("dispose",_)),T=I}if(T.visible=v.visible,T.wireframe=v.wireframe,Q===$s?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:h[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,C.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const O=i.properties.get(T);O.light=C}return T}function M(S,v,C,Q,T,R){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===$s)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);const y=e.update(S),I=S.material;if(Array.isArray(I)){const K=y.groups;for(let b=0,z=K.length;b<z;b++){const N=K[b],X=I[N.materialIndex];if(X&&X.visible){const J=P(S,X,Q,R);S.onBeforeShadow(i,S,v,C,y,J,N),i.renderBufferDirect(C,null,y,J,S,N),S.onAfterShadow(i,S,v,C,y,J,N)}}}else if(I.visible){const K=P(S,I,Q,R);S.onBeforeShadow(i,S,v,C,y,K,null),i.renderBufferDirect(C,null,y,K,S,null),S.onAfterShadow(i,S,v,C,y,K,null)}}const W=S.children;for(let y=0,I=W.length;y<I;y++)M(W[y],v,C,Q,T,R)}function _(S){S.target.removeEventListener("dispose",_);for(const C in o){const Q=o[C],T=S.target.uuid;T in Q&&(Q[T].dispose(),delete Q[T])}}}function tv(i,e){function t(){let D=!1;const ee=new Dt;let q=null;const pe=new Dt(0,0,0,0);return{setMask:function(oe){q!==oe&&!D&&(i.colorMask(oe,oe,oe,oe),q=oe)},setLocked:function(oe){D=oe},setClear:function(oe,fe,Qe,Ze,re){re===!0&&(oe*=Ze,fe*=Ze,Qe*=Ze),ee.set(oe,fe,Qe,Ze),pe.equals(ee)===!1&&(i.clearColor(oe,fe,Qe,Ze),pe.copy(ee))},reset:function(){D=!1,q=null,pe.set(-1,0,0,0)}}}function n(){let D=!1,ee=!1,q=null,pe=null,oe=null;return{setReversed:function(fe){if(ee!==fe){const Qe=e.get("EXT_clip_control");fe?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),ee=fe;const Ze=oe;oe=null,this.setClear(Ze)}},getReversed:function(){return ee},setTest:function(fe){fe?ae(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(fe){q!==fe&&!D&&(i.depthMask(fe),q=fe)},setFunc:function(fe){if(ee&&(fe=eh[fe]),pe!==fe){switch(fe){case yo:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case Ro:i.depthFunc(i.EQUAL);break;case Lo:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=fe}},setLocked:function(fe){D=fe},setClear:function(fe){oe!==fe&&(oe=fe,ee&&(fe=1-fe),i.clearDepth(fe))},reset:function(){D=!1,q=null,pe=null,oe=null,ee=!1}}}function s(){let D=!1,ee=null,q=null,pe=null,oe=null,fe=null,Qe=null,Ze=null,re=null;return{setTest:function(Ne){D||(Ne?ae(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(Ne){ee!==Ne&&!D&&(i.stencilMask(Ne),ee=Ne)},setFunc:function(Ne,qe,Ee){(q!==Ne||pe!==qe||oe!==Ee)&&(i.stencilFunc(Ne,qe,Ee),q=Ne,pe=qe,oe=Ee)},setOp:function(Ne,qe,Ee){(fe!==Ne||Qe!==qe||Ze!==Ee)&&(i.stencilOp(Ne,qe,Ee),fe=Ne,Qe=qe,Ze=Ee)},setLocked:function(Ne){D=Ne},setClear:function(Ne){re!==Ne&&(i.clearStencil(Ne),re=Ne)},reset:function(){D=!1,ee=null,q=null,pe=null,oe=null,fe=null,Qe=null,Ze=null,re=null}}}const r=new t,a=new n,A=new s;let l={};const o=new WeakMap;let c={},h={},f={},u=new WeakMap,g=[],m=null,d=!1,p=null,x=null,P=null,M=null,_=null,S=null,v=null,C=new ft(0,0,0),Q=0,T=!1,R=null,O=null,W=null,y=null,I=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let b=!1,z=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(N)[1]),b=z>=1):N.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),b=z>=2);let X=null,J={};const Ae=i.getParameter(i.SCISSOR_BOX),Re=i.getParameter(i.VIEWPORT),H=new Dt().fromArray(Ae),ie=new Dt().fromArray(Re);function ue(D,ee,q,pe){const oe=new Uint8Array(4),fe=i.createTexture();i.bindTexture(D,fe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<q;Qe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(ee+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return fe}const be={};be[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),A.setClear(0),ae(i.DEPTH_TEST),a.setFunc(hr),Be(!1),we(Ml),ae(i.CULL_FACE),he(Ms);function ae(D){c[D]!==!0&&(i.enable(D),c[D]=!0)}function _e(D){c[D]!==!1&&(i.disable(D),c[D]=!1)}function wt(D,ee){return f[D]!==ee?(i.bindFramebuffer(D,ee),f[D]=ee,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ee),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function Ue(D,ee){let q=g,pe=!1;if(D){q=u.get(ee),q===void 0&&(q=[],u.set(ee,q));const oe=D.textures;if(q.length!==oe.length||q[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Qe=oe.length;fe<Qe;fe++)q[fe]=i.COLOR_ATTACHMENT0+fe;q.length=oe.length,pe=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,pe=!0);pe&&i.drawBuffers(q)}function Je(D){return m!==D?(i.useProgram(D),m=D,!0):!1}const nt={[gs]:i.FUNC_ADD,[Eu]:i.FUNC_SUBTRACT,[Pu]:i.FUNC_REVERSE_SUBTRACT};nt[Cu]=i.MIN,nt[_u]=i.MAX;const ne={[Bu]:i.ZERO,[Su]:i.ONE,[bu]:i.SRC_COLOR,[Zc]:i.SRC_ALPHA,[Iu]:i.SRC_ALPHA_SATURATE,[Ru]:i.DST_COLOR,[Du]:i.DST_ALPHA,[yu]:i.ONE_MINUS_SRC_COLOR,[$c]:i.ONE_MINUS_SRC_ALPHA,[Lu]:i.ONE_MINUS_DST_COLOR,[Tu]:i.ONE_MINUS_DST_ALPHA,[Uu]:i.CONSTANT_COLOR,[Fu]:i.ONE_MINUS_CONSTANT_COLOR,[Qu]:i.CONSTANT_ALPHA,[Nu]:i.ONE_MINUS_CONSTANT_ALPHA};function he(D,ee,q,pe,oe,fe,Qe,Ze,re,Ne){if(D===Ms){d===!0&&(_e(i.BLEND),d=!1);return}if(d===!1&&(ae(i.BLEND),d=!0),D!==Mu){if(D!==p||Ne!==T){if((x!==gs||_!==gs)&&(i.blendEquation(i.FUNC_ADD),x=gs,_=gs),Ne)switch(D){case ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case El:i.blendFunc(i.ONE,i.ONE);break;case Pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pt("WebGLState: Invalid blending: ",D);break}else switch(D){case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case El:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pl:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cl:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",D);break}P=null,M=null,S=null,v=null,C.set(0,0,0),Q=0,p=D,T=Ne}return}oe=oe||ee,fe=fe||q,Qe=Qe||pe,(ee!==x||oe!==_)&&(i.blendEquationSeparate(nt[ee],nt[oe]),x=ee,_=oe),(q!==P||pe!==M||fe!==S||Qe!==v)&&(i.blendFuncSeparate(ne[q],ne[pe],ne[fe],ne[Qe]),P=q,M=pe,S=fe,v=Qe),(Ze.equals(C)===!1||re!==Q)&&(i.blendColor(Ze.r,Ze.g,Ze.b,re),C.copy(Ze),Q=re),p=D,T=!1}function le(D,ee){D.side===Ai?_e(i.CULL_FACE):ae(i.CULL_FACE);let q=D.side===gn;ee&&(q=!q),Be(q),D.blending===ar&&D.transparent===!1?he(Ms):he(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const pe=D.stencilWrite;A.setTest(pe),pe&&(A.setMask(D.stencilWriteMask),A.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),A.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Fe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(D){R!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),R=D)}function we(D){D!==vu?(ae(i.CULL_FACE),D!==O&&(D===Ml?i.cullFace(i.BACK):D===xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),O=D}function Ke(D){D!==W&&(b&&i.lineWidth(D),W=D)}function Fe(D,ee,q){D?(ae(i.POLYGON_OFFSET_FILL),(y!==ee||I!==q)&&(y=ee,I=q,a.getReversed()&&(ee=-ee,q=-q),i.polygonOffset(ee,q))):_e(i.POLYGON_OFFSET_FILL)}function it(D){D?ae(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function rt(D){D===void 0&&(D=i.TEXTURE0+K-1),X!==D&&(i.activeTexture(D),X=D)}function gt(D,ee,q){q===void 0&&(X===null?q=i.TEXTURE0+K-1:q=X);let pe=J[q];pe===void 0&&(pe={type:void 0,texture:void 0},J[q]=pe),(pe.type!==D||pe.texture!==ee)&&(X!==q&&(i.activeTexture(q),X=q),i.bindTexture(D,ee||be[D]),pe.type=D,pe.texture=ee)}function U(){const D=J[X];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ft(){try{i.compressedTexImage2D(...arguments)}catch(D){pt("WebGLState:",D)}}function tt(){try{i.compressedTexImage3D(...arguments)}catch(D){pt("WebGLState:",D)}}function Pt(){try{i.texSubImage2D(...arguments)}catch(D){pt("WebGLState:",D)}}function me(){try{i.texSubImage3D(...arguments)}catch(D){pt("WebGLState:",D)}}function Rt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){pt("WebGLState:",D)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(D){pt("WebGLState:",D)}}function Oe(){try{i.texStorage2D(...arguments)}catch(D){pt("WebGLState:",D)}}function B(){try{i.texStorage3D(...arguments)}catch(D){pt("WebGLState:",D)}}function w(){try{i.texImage2D(...arguments)}catch(D){pt("WebGLState:",D)}}function k(){try{i.texImage3D(...arguments)}catch(D){pt("WebGLState:",D)}}function se(D){return h[D]!==void 0?h[D]:i.getParameter(D)}function te(D,ee){h[D]!==ee&&(i.pixelStorei(D,ee),h[D]=ee)}function ce(D){H.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),H.copy(D))}function ve(D){ie.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ie.copy(D))}function Z(D,ee){let q=o.get(ee);q===void 0&&(q=new WeakMap,o.set(ee,q));let pe=q.get(D);pe===void 0&&(pe=i.getUniformBlockIndex(ee,D.name),i.uniformBlockBinding(ee,pe,pe),q.set(D,pe))}function $(D,ee,q){const oe=o.get(ee).get(D);l[oe]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,oe,q),l[oe]=q)}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},h={},X=null,J={},f={},l={},u=new WeakMap,g=[],m=null,d=!1,p=null,x=null,P=null,M=null,_=null,S=null,v=null,C=new ft(0,0,0),Q=0,T=!1,R=null,O=null,W=null,y=null,I=null,H.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),A.reset()}return{buffers:{color:r,depth:a,stencil:A},enable:ae,disable:_e,bindFramebuffer:wt,drawBuffers:Ue,useProgram:Je,setBlending:he,setMaterial:le,setFlipSided:Be,setCullFace:we,setLineWidth:Ke,setPolygonOffset:Fe,setScissorTest:it,activeTexture:rt,bindTexture:gt,unbindTexture:U,compressedTexImage2D:Ft,compressedTexImage3D:tt,texImage2D:w,texImage3D:k,pixelStorei:te,getParameter:se,updateUBOMapping:Z,uniformBlockBinding:$,texStorage2D:Oe,texStorage3D:B,texSubImage2D:Pt,texSubImage3D:me,compressedTexSubImage2D:Rt,compressedTexSubImage3D:ze,scissor:ce,viewport:ve,reset:de}}function nv(i,e,t,n,s,r,a){const A=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new Me,c=new WeakMap,h=new Set;let f;const u=new WeakMap,g=new Set,m=new FinalizationRegistry(B=>g.delete(B));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(B,w){return d?new OffscreenCanvas(B,w):Pa("canvas")}function x(B,w,k){let se=1;const te=Oe(B);if((te.width>k||te.height>k)&&(se=k/Math.max(te.width,te.height)),se<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){const ce=Math.floor(se*te.width),ve=Math.floor(se*te.height);f===void 0&&(f=p(ce,ve));const Z=w?p(ce,ve):f;return Z.width=ce,Z.height=ve,Z.getContext("2d").drawImage(B,0,0,ce,ve),Ge("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ce+"x"+ve+")."),Z}else return"data"in B&&Ge("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),B;return B}function P(B){return B.generateMipmaps}function M(B){i.generateMipmap(B)}function _(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(B,w,k,se,te,ce=!1){if(B!==null){if(i[B]!==void 0)return i[B];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ve;se&&(ve=e.get("EXT_texture_norm16"),ve||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=w;if(w===i.RED&&(k===i.FLOAT&&(Z=i.R32F),k===i.HALF_FLOAT&&(Z=i.R16F),k===i.UNSIGNED_BYTE&&(Z=i.R8),k===i.UNSIGNED_SHORT&&ve&&(Z=ve.R16_EXT),k===i.SHORT&&ve&&(Z=ve.R16_SNORM_EXT)),w===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.R8UI),k===i.UNSIGNED_SHORT&&(Z=i.R16UI),k===i.UNSIGNED_INT&&(Z=i.R32UI),k===i.BYTE&&(Z=i.R8I),k===i.SHORT&&(Z=i.R16I),k===i.INT&&(Z=i.R32I)),w===i.RG&&(k===i.FLOAT&&(Z=i.RG32F),k===i.HALF_FLOAT&&(Z=i.RG16F),k===i.UNSIGNED_BYTE&&(Z=i.RG8),k===i.UNSIGNED_SHORT&&ve&&(Z=ve.RG16_EXT),k===i.SHORT&&ve&&(Z=ve.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RG8UI),k===i.UNSIGNED_SHORT&&(Z=i.RG16UI),k===i.UNSIGNED_INT&&(Z=i.RG32UI),k===i.BYTE&&(Z=i.RG8I),k===i.SHORT&&(Z=i.RG16I),k===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),k===i.UNSIGNED_INT&&(Z=i.RGB32UI),k===i.BYTE&&(Z=i.RGB8I),k===i.SHORT&&(Z=i.RGB16I),k===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),k===i.UNSIGNED_INT&&(Z=i.RGBA32UI),k===i.BYTE&&(Z=i.RGBA8I),k===i.SHORT&&(Z=i.RGBA16I),k===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&(k===i.UNSIGNED_SHORT&&ve&&(Z=ve.RGB16_EXT),k===i.SHORT&&ve&&(Z=ve.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),w===i.RGBA){const $=ce?Ea:ct.getTransfer(te);k===i.FLOAT&&(Z=i.RGBA32F),k===i.HALF_FLOAT&&(Z=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Z=$===Et?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ve&&(Z=ve.RGBA16_EXT),k===i.SHORT&&ve&&(Z=ve.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(B,w){let k;return B?w===null||w===qn||w===ys?k=i.DEPTH24_STENCIL8:w===Qn?k=i.DEPTH32F_STENCIL8:w===pr&&(k=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===qn||w===ys?k=i.DEPTH_COMPONENT24:w===Qn?k=i.DEPTH_COMPONENT32F:w===pr&&(k=i.DEPTH_COMPONENT16),k}function C(B,w){return P(B)===!0||B.isFramebufferTexture&&B.minFilter!==Jt&&B.minFilter!==hn?Math.log2(Math.max(w.width,w.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?w.mipmaps.length:1}function Q(B){const w=new WeakRef(B);n.get(B).__ref=w,g.add(w),m.register(B,w,w)}function T(B){const w=n.get(B).__ref;w!==void 0&&(g.delete(w),m.unregister(w))}function R(B){W(B.target)}function O(B){y(B.target)}function W(B){B.removeEventListener("dispose",R),T(B),K(B),B.isVideoTexture&&c.delete(B),B.isHTMLTexture&&h.delete(B)}function y(B){B.removeEventListener("dispose",O),T(B),z(B)}function I(){for(const B of g){const w=B.deref();w!==void 0&&(w.isRenderTarget===!0?y(w):W(w))}g.clear(),h.clear()}function K(B){const w=n.get(B);if(w.__webglInit===void 0)return;const k=B.source,se=u.get(k);if(se){const te=se[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&b(B),Object.keys(se).length===0&&u.delete(k)}n.remove(B)}function b(B){const w=n.get(B);i.deleteTexture(w.__webglTexture);const k=B.source,se=u.get(k);delete se[w.__cacheKey],a.memory.textures--}function z(B){const w=n.get(B);w.__depthDisposeCallback&&w.__depthDisposeCallback();const k=B.depthTexture;if(k&&k.renderTarget===B&&W(k),B.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let ce=0;ce<w.__webglFramebuffer[te].length;ce++)i.deleteFramebuffer(w.__webglFramebuffer[te][ce]);else i.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)i.deleteFramebuffer(w.__webglFramebuffer[te]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const se=B.textures;for(let te=0,ce=se.length;te<ce;te++){const ve=n.get(se[te]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(se[te])}n.remove(B)}let N=0;function X(){N=0}function J(){return N}function Ae(B){N=B}function Re(){const B=N;return B>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,B}function H(B){const w=[];return w.push(B.wrapS),w.push(B.wrapT),w.push(B.wrapR||0),w.push(B.magFilter),w.push(B.minFilter),w.push(B.anisotropy),w.push(B.internalFormat),w.push(B.format),w.push(B.type),w.push(B.generateMipmaps),w.push(B.mipmapsAutoUpdate),w.push(B.premultiplyAlpha),w.push(B.flipY),w.push(B.unpackAlignment),w.push(B.colorSpace),w.join()}function ie(B,w){const k=n.get(B);if(B.isVideoTexture&&Rt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&k.__version!==B.version){const se=B.image;if(se===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{le(k,B,w);return}}else B.isExternalTexture&&(k.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+w)}function ue(B,w){const k=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&k.__version!==B.version){le(k,B,w);return}else B.isExternalTexture&&(k.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+w)}function be(B,w){const k=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&k.__version!==B.version){le(k,B,w);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+w)}function ae(B,w){const k=n.get(B);if(B.version>0&&k.__version!==B.version){Be(k,B,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+w)}const _e={[Fo]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[Qo]:i.MIRRORED_REPEAT},wt={[Jt]:i.NEAREST,[Ou]:i.NEAREST_MIPMAP_NEAREST,[Lr]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[za]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},Ue={[Xu]:i.NEVER,[vf]:i.ALWAYS,[Wu]:i.LESS,[gf]:i.LEQUAL,[Yu]:i.EQUAL,[mf]:i.GEQUAL,[Ku]:i.GREATER,[Ju]:i.NOTEQUAL};function Je(B,w){if(w.type===Qn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===hn||w.magFilter===za||w.magFilter===Lr||w.magFilter===Ci||w.minFilter===hn||w.minFilter===za||w.minFilter===Lr||w.minFilter===Ci)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,_e[w.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,_e[w.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,_e[w.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,wt[w.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,wt[w.minFilter]),w.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,Ue[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Jt||w.minFilter!==Lr&&w.minFilter!==Ci||w.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function nt(B,w){let k=!1;B.__webglInit===void 0&&(B.__webglInit=!0,w.addEventListener("dispose",R),Q(w));const se=w.source;let te=u.get(se);te===void 0&&(te={},u.set(se,te));const ce=H(w);if(ce!==B.__cacheKey){te[ce]===void 0&&(te[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),te[ce].usedTimes++;const ve=te[B.__cacheKey];ve!==void 0&&(te[B.__cacheKey].usedTimes--,ve.usedTimes===0&&b(w)),B.__cacheKey=ce,B.__webglTexture=te[ce].texture}return k}function ne(B,w,k){return Math.floor(Math.floor(B/k)/w)}function he(B,w,k,se){const ce=B.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,k,se,w.data);else{ce.sort((D,ee)=>D.start-ee.start);let ve=0;for(let D=1;D<ce.length;D++){const ee=ce[ve],q=ce[D],pe=ee.start+ee.count,oe=ne(q.start,w.width,4),fe=ne(ee.start,w.width,4);q.start<=pe+1&&oe===fe&&ne(q.start+q.count-1,w.width,4)===oe?ee.count=Math.max(ee.count,q.start+q.count-ee.start):(++ve,ce[ve]=q)}ce.length=ve+1;const Z=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let D=0,ee=ce.length;D<ee;D++){const q=ce[D],pe=Math.floor(q.start/4),oe=Math.ceil(q.count/4),fe=pe%w.width,Qe=Math.floor(pe/w.width),Ze=oe,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Qe),t.texSubImage2D(i.TEXTURE_2D,0,fe,Qe,Ze,re,k,se,w.data)}B.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function le(B,w,k){let se=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(se=i.TEXTURE_3D);const te=nt(B,w),ce=w.source;t.bindTexture(se,B.__webglTexture,i.TEXTURE0+k);const ve=n.get(ce);if(ce.version!==ve.__version||te===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const re=ct.getPrimaries(ct.workingColorSpace),Ne=w.colorSpace===Pi?null:ct.getPrimaries(w.colorSpace),qe=w.colorSpace===Pi||re===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let $=x(w.image,!1,s.maxTextureSize);$=ze(w,$);const de=r.convert(w.format,w.colorSpace),D=r.convert(w.type);let ee=S(w.internalFormat,de,D,w.normalized,w.colorSpace,w.isVideoTexture);Je(se,w);let q;const pe=w.mipmaps,oe=w.isVideoTexture!==!0,fe=ve.__version===void 0||te===!0,Qe=ce.dataReady,Ze=C(w,$);if(w.isDepthTexture)ee=v(w.format===_i,w.type),fe&&(oe?t.texStorage2D(i.TEXTURE_2D,1,ee,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,ee,$.width,$.height,0,de,D,null));else if(w.isDataTexture)if(pe.length>0){oe&&fe&&t.texStorage2D(i.TEXTURE_2D,Ze,ee,pe[0].width,pe[0].height);for(let re=0,Ne=pe.length;re<Ne;re++)q=pe[re],oe?Qe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,q.width,q.height,de,D,q.data):t.texImage2D(i.TEXTURE_2D,re,ee,q.width,q.height,0,de,D,q.data);w.generateMipmaps=!1}else oe?(fe&&t.texStorage2D(i.TEXTURE_2D,Ze,ee,$.width,$.height),Qe&&he(w,$,de,D)):t.texImage2D(i.TEXTURE_2D,0,ee,$.width,$.height,0,de,D,$.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){oe&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,ee,pe[0].width,pe[0].height,$.depth);for(let re=0,Ne=pe.length;re<Ne;re++)if(q=pe[re],w.format!==Wn)if(de!==null)if(oe){if(Qe)if(w.layerUpdates.size>0){const qe=ac(q.width,q.height,w.format,w.type);for(const Ee of w.layerUpdates){const Mt=q.data.subarray(Ee*qe/q.data.BYTES_PER_ELEMENT,(Ee+1)*qe/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Ee,q.width,q.height,1,de,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,q.width,q.height,$.depth,de,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,ee,q.width,q.height,$.depth,0,q.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Qe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,q.width,q.height,$.depth,de,D,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,ee,q.width,q.height,$.depth,0,de,D,q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{oe&&fe&&t.texStorage2D(i.TEXTURE_2D,Ze,ee,pe[0].width,pe[0].height);for(let re=0,Ne=pe.length;re<Ne;re++)q=pe[re],w.format!==Wn?de!==null?oe?Qe&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,q.width,q.height,de,q.data):t.compressedTexImage2D(i.TEXTURE_2D,re,ee,q.width,q.height,0,q.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Qe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,q.width,q.height,de,D,q.data):t.texImage2D(i.TEXTURE_2D,re,ee,q.width,q.height,0,de,D,q.data)}else if(w.isDataArrayTexture)if(oe){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,ee,$.width,$.height,$.depth),Qe)if(w.layerUpdates.size>0){const re=ac($.width,$.height,w.format,w.type);for(const Ne of w.layerUpdates){const qe=$.data.subarray(Ne*re/$.data.BYTES_PER_ELEMENT,(Ne+1)*re/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ne,$.width,$.height,1,de,D,qe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,de,D,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,$.width,$.height,$.depth,0,de,D,$.data);else if(w.isData3DTexture)oe?(fe&&t.texStorage3D(i.TEXTURE_3D,Ze,ee,$.width,$.height,$.depth),Qe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,de,D,$.data)):t.texImage3D(i.TEXTURE_3D,0,ee,$.width,$.height,$.depth,0,de,D,$.data);else if(w.isFramebufferTexture){if(fe)if(oe)t.texStorage2D(i.TEXTURE_2D,Ze,ee,$.width,$.height);else{let re=$.width,Ne=$.height;for(let qe=0;qe<Ze;qe++)t.texImage2D(i.TEXTURE_2D,qe,ee,re,Ne,0,de,D,null),re>>=1,Ne>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){const re=i.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),$.parentNode!==re){re.appendChild($),h.add(w),re.onpaint=Ne=>{const qe=Ne.changedElements;for(const Ee of h)qe.includes(Ee.image)&&(Ee.needsUpdate=!0)},re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{const qe=i.RGBA,Ee=i.RGBA,Mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qe,Ee,Mt,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pe.length>0){if(oe&&fe){const re=Oe(pe[0]);t.texStorage2D(i.TEXTURE_2D,Ze,ee,re.width,re.height)}for(let re=0,Ne=pe.length;re<Ne;re++)q=pe[re],oe?Qe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,de,D,q):t.texImage2D(i.TEXTURE_2D,re,ee,de,D,q);w.generateMipmaps=!1}else if(oe){if(fe){const re=Oe($);t.texStorage2D(i.TEXTURE_2D,Ze,ee,re.width,re.height)}Qe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,D,$)}else t.texImage2D(i.TEXTURE_2D,0,ee,de,D,$);P(w)&&w.mipmapsAutoUpdate===!0&&M(se),ve.__version=ce.version,w.onUpdate&&w.onUpdate(w)}B.__version=w.version}function Be(B,w,k){if(w.image.length!==6)return;const se=nt(B,w),te=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+k);const ce=n.get(te);if(te.version!==ce.__version||se===!0){t.activeTexture(i.TEXTURE0+k);const ve=ct.getPrimaries(ct.workingColorSpace),Z=w.colorSpace===Pi?null:ct.getPrimaries(w.colorSpace),$=w.colorSpace===Pi||ve===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const de=w.isCompressedTexture||w.image[0].isCompressedTexture,D=w.image[0]&&w.image[0].isDataTexture,ee=[];for(let Ee=0;Ee<6;Ee++)!de&&!D?ee[Ee]=x(w.image[Ee],!0,s.maxCubemapSize):ee[Ee]=D?w.image[Ee].image:w.image[Ee],ee[Ee]=ze(w,ee[Ee]);const q=ee[0],pe=r.convert(w.format,w.colorSpace),oe=r.convert(w.type);let fe=S(w.internalFormat,pe,oe,w.normalized,w.colorSpace);const Qe=w.isVideoTexture!==!0,Ze=ce.__version===void 0||se===!0,re=te.dataReady;let Ne=C(w,q);Je(i.TEXTURE_CUBE_MAP,w);let qe;if(w.isDepthTexture){if(fe=v(w.format===_i,w.type),Ze)if(Qe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,q.width,q.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,fe,q.width,q.height,0,pe,oe,null)}else if(de){Qe&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,fe,q.width,q.height);for(let Ee=0;Ee<6;Ee++){qe=ee[Ee].mipmaps;for(let Mt=0;Mt<qe.length;Mt++){const kt=qe[Mt];w.format!==Wn?pe!==null?Qe?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt,0,0,kt.width,kt.height,pe,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt,fe,kt.width,kt.height,0,kt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt,0,0,kt.width,kt.height,pe,oe,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt,fe,kt.width,kt.height,0,pe,oe,kt.data)}}}else{if(qe=w.mipmaps,Qe&&Ze){qe.length>0&&Ne++;const Ee=Oe(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,fe,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(D){Qe?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ee[Ee].width,ee[Ee].height,pe,oe,ee[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,fe,ee[Ee].width,ee[Ee].height,0,pe,oe,ee[Ee].data);for(let Mt=0;Mt<qe.length;Mt++){const di=qe[Mt].image[Ee].image;Qe?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt+1,0,0,di.width,di.height,pe,oe,di.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt+1,fe,di.width,di.height,0,pe,oe,di.data)}}else{Qe?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,pe,oe,ee[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,fe,pe,oe,ee[Ee]);for(let Mt=0;Mt<qe.length;Mt++){const kt=qe[Mt];Qe?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt+1,0,0,pe,oe,kt.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt+1,fe,pe,oe,kt.image[Ee])}}}P(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ce.__version=te.version,w.onUpdate&&w.onUpdate(w)}B.__version=w.version}function we(B,w,k,se,te,ce){const ve=r.convert(k.format,k.colorSpace),Z=r.convert(k.type),$=S(k.internalFormat,ve,Z,k.normalized,k.colorSpace),de=n.get(w),D=n.get(k);if(D.__renderTarget=w,!de.__hasExternalTextures){const ee=Math.max(1,w.width>>ce),q=Math.max(1,w.height>>ce);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,ce,$,ee,q,w.depth,0,ve,Z,null):t.texImage2D(te,ce,$,ee,q,0,ve,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),me(w)?A.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,te,D.__webglTexture,0,Pt(w)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,te,D.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(B,w,k){if(i.bindRenderbuffer(i.RENDERBUFFER,B),w.depthBuffer){const se=w.depthTexture,te=se&&se.isDepthTexture?se.type:null,ce=v(w.stencilBuffer,te),ve=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(w)?A.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(w),ce,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(w),ce,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ce,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,B)}else{const se=w.textures;for(let te=0;te<se.length;te++){const ce=se[te],ve=r.convert(ce.format,ce.colorSpace),Z=r.convert(ce.type),$=S(ce.internalFormat,ve,Z,ce.normalized,ce.colorSpace);me(w)?A.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(w),$,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(w),$,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,$,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(B,w,k){const se=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=n.get(w.depthTexture);te.__renderTarget=w;const ce=se?w.depthTexture.image[0]:w.depthTexture.image;(!te.__webglTexture||ce.width!==w.width||ce.height!==w.height)&&(ce.width=w.width,ce.height=w.height,w.depthTexture.needsUpdate=!0),se?ae(w.depthTexture,0):ie(w.depthTexture,0);const ve=te.__webglTexture,Z=Pt(w),$=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,de=w.depthTexture.format===_i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===bi)me(w)?A.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,$,ve,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,de,$,ve,0);else if(w.depthTexture.format===_i)me(w)?A.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,$,ve,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,de,$,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(B){const w=n.get(B),k=B.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==B.depthTexture){const se=B.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),se){const te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,se.removeEventListener("dispose",te)};se.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=se}if(B.depthTexture&&!w.__autoAllocateDepthBuffer)if(k)for(let se=0;se<6;se++)Fe(w.__webglFramebuffer[se],B,se);else B.texture.mipmaps.length>0?Fe(w.__webglFramebuffer[0],B,0):Fe(w.__webglFramebuffer,B,0);else if(k){w.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[se]),w.__webglDepthbuffer[se]===void 0)w.__webglDepthbuffer[se]=i.createRenderbuffer(),Ke(w.__webglDepthbuffer[se],B,!1);else{const te=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ce)}}else if(B.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ke(w.__webglDepthbuffer,B,!1);else{const te=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(B,w,k){const se=n.get(B);w!==void 0&&we(se.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&it(B)}function gt(B){const w=B.texture,k=n.get(B),se=n.get(w);B.addEventListener("dispose",O),Q(B);const te=B.textures,ce=B.isWebGLCubeRenderTarget===!0,ve=te.length>1;if(ve||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=w.version,a.memory.textures++),ce){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let $=0;$<w.mipmaps.length;$++)k.__webglFramebuffer[Z][$]=i.createFramebuffer()}else k.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(w.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<w.mipmaps.length;Z++)k.__webglFramebuffer[Z]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ve)for(let Z=0,$=te.length;Z<$;Z++){const de=n.get(te[Z]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),a.memory.textures++)}if(B.samples>0&&me(B)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<te.length;Z++){const $=te[Z];k.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);const de=r.convert($.format,$.colorSpace),D=r.convert($.type),ee=S($.internalFormat,de,D,$.normalized,$.colorSpace,B.isXRRenderTarget===!0),q=Pt(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,ee,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Ke(k.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),Je(i.TEXTURE_CUBE_MAP,w);for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)we(k.__webglFramebuffer[Z][$],B,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else we(k.__webglFramebuffer[Z],B,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);P(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let Z=0,$=te.length;Z<$;Z++){const de=te[Z],D=n.get(de);let ee=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ee=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,D.__webglTexture),Je(ee,de),we(k.__webglFramebuffer,B,de,i.COLOR_ATTACHMENT0+Z,ee,0),P(de)&&M(ee)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Z=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,se.__webglTexture),Je(Z,w),w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)we(k.__webglFramebuffer[$],B,w,i.COLOR_ATTACHMENT0,Z,$);else we(k.__webglFramebuffer,B,w,i.COLOR_ATTACHMENT0,Z,0);P(w)?M(Z):w.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}B.depthBuffer&&it(B)}function U(B){const w=B.textures;for(let k=0,se=w.length;k<se;k++){const te=w[k];if(P(te)&&te.mipmapsAutoUpdate===!0){const ce=_(B),ve=n.get(te).__webglTexture;t.bindTexture(ce,ve),M(ce),t.unbindTexture()}}}const Ft=[];function tt(B){if(B.samples>0){if(me(B)===!1){const w=B.textures,k=B.width,se=B.height;let te=i.COLOR_BUFFER_BIT;const ce=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(B),Z=w.length>1;if(Z)for(let de=0;de<w.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let de=0;de<w.length;de++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[de]);const D=n.get(w[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,k,se,0,0,k,se,te,i.NEAREST),l===!0&&(Ft.length=0,Ft.push(i.COLOR_ATTACHMENT0+de),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Ft.push(ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let de=0;de<w.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,ve.__webglColorRenderbuffer[de]);const D=n.get(w[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){const w=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Pt(B){return Math.min(s.maxSamples,B.samples)}function me(B){const w=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Rt(B){const w=a.render.frame;c.get(B)!==w&&(c.set(B,w),B.update())}function ze(B,w){const k=B.colorSpace,se=B.format,te=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||k!==Ma&&k!==Pi&&(ct.getTransfer(k)===Et?(se!==Wn||te!==En)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",k)),w}function Oe(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(o.width=B.naturalWidth||B.width,o.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(o.width=B.displayWidth,o.height=B.displayHeight):(o.width=B.width,o.height=B.height),o}this.allocateTextureUnit=Re,this.resetTextureUnits=X,this.getTextureUnits=J,this.setTextureUnits=Ae,this.setTexture2D=ie,this.setTexture2DArray=ue,this.setTexture3D=be,this.setTextureCube=ae,this.rebindTextures=rt,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=we,this.useMultisampledRTT=me,this.dispose=I}function iv(i,e){function t(n,s=Pi){let r;const a=ct.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===RA)return i.UNSIGNED_SHORT_4_4_4_4;if(n===LA)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cf)return i.BYTE;if(n===ff)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===TA)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===df)return i.ALPHA;if(n===pf)return i.RGB;if(n===Wn)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===_i)return i.DEPTH_STENCIL;if(n===IA)return i.RED;if(n===UA)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===FA)return i.RG_INTEGER;if(n===QA)return i.RGBA_INTEGER;if(n===Aa||n===la||n===ca||n===fa)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===No||n===zo||n===Ho||n===Oo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===No)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Go||n===ko||n===Vo||n===Xo||n===Wo||n===xa||n===Yo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Go||n===ko)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xo)return r.COMPRESSED_R11_EAC;if(n===Wo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xa)return r.COMPRESSED_RG11_EAC;if(n===Yo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ko||n===Jo||n===qo||n===jo||n===Zo||n===$o||n===eA||n===tA||n===nA||n===iA||n===sA||n===rA||n===aA||n===oA)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ko)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$o)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eA)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tA)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nA)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===iA)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sA)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rA)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===aA)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oA)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===AA||n===lA||n===cA)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===AA)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lA)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cA)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fA||n===uA||n===wa||n===hA)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fA)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uA)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hA)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rv=`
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

}`;class av{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new bf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new qi({vertexShader:sv,fragmentShader:rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new Ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ov extends ji{constructor(e,t){super();const n=this;let s=null,r=1,a=null,A="local-floor",l=1,o=null,c=null,h=null,f=null,u=null,g=null;const m=typeof XRWebGLBinding<"u",d=new av,p={},x=t.getContextAttributes();let P=null,M=null;const _=[],S=[],v=new Me;let C=null,Q=null;const T=new kn;T.viewport=new Dt;const R=new kn;R.viewport=new Dt;const O=[T,R],W=new vd;let y=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ie=_[H];return ie===void 0&&(ie=new Ka,_[H]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(H){let ie=_[H];return ie===void 0&&(ie=new Ka,_[H]=ie),ie.getGripSpace()},this.getHand=function(H){let ie=_[H];return ie===void 0&&(ie=new Ka,_[H]=ie),ie.getHandSpace()};function K(H){const ie=S.indexOf(H.inputSource);if(ie===-1)return;const ue=_[ie];ue!==void 0&&(ue.update(H.inputSource,H.frame,o||a),ue.dispatchEvent({type:H.type,data:H.inputSource}))}function b(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",b),s.removeEventListener("inputsourceschange",z);for(let H=0;H<_.length;H++){const ie=S[H];ie!==null&&(S[H]=null,_[H].disconnect(ie))}y=null,I=null,d.reset();for(const H in p)delete p[H];if(e.setRenderTarget(P),u=null,f=null,h=null,s=null,M=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(v.width,v.height,!1),Q!==null){const H=Q.camera;H.fov=Q.fov,H.zoom=Q.zoom,H.updateProjectionMatrix(),Q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){A=H,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(H){o=H},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",b),s.addEventListener("inputsourceschange",z),x.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,be=null,ae=null;x.depth&&(ae=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=x.stencil?_i:bi,be=x.stencil?ys:qn);const _e={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(_e),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Yn(f.textureWidth,f.textureHeight,{format:Wn,type:En,depthTexture:new Ts(f.textureWidth,f.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ue={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Yn(u.framebufferWidth,u.framebufferHeight,{format:Wn,type:En,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),o=null,a=await s.requestReferenceSpace(A),Re.setContext(s),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function z(H){for(let ie=0;ie<H.removed.length;ie++){const ue=H.removed[ie],be=S.indexOf(ue);be>=0&&(S[be]=null,_[be].disconnect(ue))}for(let ie=0;ie<H.added.length;ie++){const ue=H.added[ie];let be=S.indexOf(ue);if(be===-1){for(let _e=0;_e<_.length;_e++)if(_e>=S.length){S.push(ue),be=_e;break}else if(S[_e]===null){S[_e]=ue,be=_e;break}if(be===-1)break}const ae=_[be];ae&&ae.connect(ue)}}function N(H,ie){ie===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ie.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let ie=H.near,ue=H.far;d.texture!==null&&(d.depthNear>0&&(ie=d.depthNear),d.depthFar>0&&(ue=d.depthFar)),W.near=R.near=T.near=ie,W.far=R.far=T.far=ue,(y!==W.near||I!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),y=W.near,I=W.far),W.layers.mask=H.layers.mask|6,T.layers.mask=W.layers.mask&-5,R.layers.mask=W.layers.mask&-3;const be=H.parent,ae=W.cameras;N(W,be);for(let _e=0;_e<ae.length;_e++)N(ae[_e],be);W.projectionMatrix.copy(T.projectionMatrix),W.projectionMatrixInverse.copy(T.projectionMatrixInverse),Q===null&&H.isPerspectiveCamera&&(Q={camera:H,fov:H.fov,zoom:H.zoom}),X(H,W,be)};function X(H,ie,ue){ue===null?H.matrix.copy(ie.matrixWorld):(H.matrix.copy(ue.matrixWorld),H.matrix.invert(),H.matrix.multiply(ie.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ie.projectionMatrix),H.projectionMatrixInverse.copy(ie.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=pA*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=H)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(W)},this.getCameraTexture=function(H){return p[H]};let J=null;function Ae(H,ie){if(c=ie.getViewerPose(o||a),g=ie,c!==null){const ue=c.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let be=!1;ue.length!==W.cameras.length&&(W.cameras.length=0,be=!0);for(let Ue=0;Ue<ue.length;Ue++){const Je=ue[Ue];let nt=null;if(u!==null)nt=u.getViewport(Je);else{const he=h.getViewSubImage(f,Je);nt=he.viewport,Ue===0&&(e.setRenderTargetTextures(M,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(M))}let ne=O[Ue];ne===void 0&&(ne=new kn,ne.layers.enable(Ue),ne.viewport=new Dt,O[Ue]=ne),ne.matrix.fromArray(Je.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Je.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(nt.x,nt.y,nt.width,nt.height),Ue===0&&(W.matrix.copy(ne.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),be===!0&&W.cameras.push(ne)}const ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=n.getBinding();const Ue=h.getDepthInformation(ue[0]);Ue&&Ue.isValid&&Ue.texture&&d.init(Ue,s.renderState)}if(ae&&ae.includes("camera-access")&&m){e.state.unbindTexture(),h=n.getBinding();for(let Ue=0;Ue<ue.length;Ue++){const Je=ue[Ue].camera;if(Je){let nt=p[Je];nt||(nt=new bf,p[Je]=nt);const ne=h.getCameraImage(Je);nt.sourceTexture=ne}}}}for(let ue=0;ue<_.length;ue++){const be=S[ue],ae=_[ue];be!==null&&ae!==void 0&&ae.update(be,ie,o||a)}J&&J(H,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const Re=new kf;Re.setAnimationLoop(Ae),this.setAnimationLoop=function(H){J=H},this.dispose=function(){}}}const Av=new xt,$f=new ke;$f.set(-1,0,0,0,1,0,0,0,1);function lv(i,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,Hf(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,x,P,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),h(d,p)):p.isMeshPhongMaterial?(r(d,p),c(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),f(d,p),p.isMeshPhysicalMaterial&&u(d,p,M)):p.isMeshMatcapMaterial?(r(d,p),g(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),m(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&A(d,p)):p.isPointsMaterial?l(d,p,x,P):p.isSpriteMaterial?o(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===gn&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===gn&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);const x=e.get(p),P=x.envMap,M=x.envMapRotation;P&&(d.envMap.value=P,d.envMapRotation.value.setFromMatrix4(Av.makeRotationFromEuler(M)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply($f),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function A(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,x,P){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*x,d.scale.value=P*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function o(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function h(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function f(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function u(d,p,x){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,p){p.matcap&&(d.matcap.value=p.matcap)}function m(d,p){const x=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cv(i,e,t,n){let s={},r={};function a(x,P){const M=P.program;n.uniformBlockBinding(x,M,s[x.id])}function A(x,P){let M=s[x.id];M===void 0&&(g(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",d));const _=P.program;n.updateUBOMapping(x,_);const S=e.render.frame;r[x.id]!==S&&(o(x),r[x.id]=S)}function l(x){const P=i.createBuffer(),M=x.__size,_=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,M,_),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function o(x){const P=s[x.id],M=x.uniforms,_=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let S=0,v=M.length;S<v;S++){const C=M[S];if(Array.isArray(C))for(let Q=0,T=C.length;Q<T;Q++)c(C[Q],S,Q,_);else c(C,S,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(x,P,M,_){if(f(x,P,M,_)===!0){const S=x.__offset,v=x.value;if(Array.isArray(v)){let C=0;for(let Q=0;Q<v.length;Q++){const T=v[Q],R=m(T,!0);h(T,x.__data,C),C+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function h(x,P,M){typeof x=="number"||typeof x=="boolean"?P[M]=x:x.isMatrix3?(P[M]=x.elements[0],P[M+1]=x.elements[1],P[M+2]=x.elements[2],P[M+3]=0,P[M+4]=x.elements[3],P[M+5]=x.elements[4],P[M+6]=x.elements[5],P[M+7]=0,P[M+8]=x.elements[6],P[M+9]=x.elements[7],P[M+10]=x.elements[8],P[M+11]=0):ArrayBuffer.isView(x)?P.set(x.subarray(0,P.length-M),M):x.toArray(P,M)}function f(x,P,M,_){const S=x.value,v=P+"_"+M;if(Array.isArray(S)){_[v]===void 0&&(_[v]=[]);const C=_[v];let Q=!1;for(let T=0;T<S.length;T++)u(S[T],C,T)===!0&&(Q=!0);return Q}return u(S,_,v)}function u(x,P,M){if(P[M]===void 0)return typeof x=="number"||typeof x=="boolean"?P[M]=x:ArrayBuffer.isView(x)?P[M]=x.slice():P[M]=x.clone(),!0;{const _=P[M];if(typeof x=="number"||typeof x=="boolean"){if(_!==x)return P[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(_.equals(x)===!1)return _.copy(x),!0}}return!1}function g(x){const P=x.uniforms;let M=0;const _=16;for(let v=0,C=P.length;v<C;v++){const Q=Array.isArray(P[v])?P[v]:[P[v]];for(let T=0,R=Q.length;T<R;T++){const O=Q[T],W=Array.isArray(O.value)?O.value:[O.value],y=Array.isArray(P[v])||Array.isArray(O.value);let I=M;for(let b=0,z=W.length;b<z;b++){const N=W[b],X=m(N,y),J=M%_,Ae=J%X.boundary,Re=J+Ae;M+=Ae,Re!==0&&_-Re<X.storage&&(M+=_-Re),b===0&&(I=M),M+=X.storage}const K=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new K((M-I)/Float32Array.BYTES_PER_ELEMENT),O.__offset=I}}const S=M%_;return S>0&&(M+=_-S),x.__size=M,x.__cache={},this}function m(x,P){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",x),P===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(x){const P=x.target;P.removeEventListener("dispose",d),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:A,dispose:p}}const fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let On=null;function uv(){return On===null&&(On=new _f(fv,16,16,Ki,jn),On.name="DFG_LUT",On.minFilter=hn,On.magFilter=hn,On.wrapS=ci,On.wrapT=ci,On.generateMipmaps=!1,On.needsUpdate=!0),On}class hv{constructor(e={}){const{canvas:t=Zu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:A=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:o=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:u=En}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const m=u,d=new Set([QA,FA,UA]),p=new Set([En,qn,pr,ys,RA,LA]),x=new Uint32Array(4),P=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let _=null,S=null;const v=[],C=[];let Q=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let R=!1,O=null,W=null,y=null,I=null;this._outputColorSpace=Mn;let K=0,b=0,z=null,N=-1,X=null;const J=new Dt,Ae=new Dt;let Re=null;const H=new ft(0);let ie=0,ue=t.width,be=t.height,ae=1,_e=null,wt=null;const Ue=new Dt(0,0,ue,be),Je=new Dt(0,0,ue,be);let nt=!1;const ne=new Ds,he=new OA;let le=!1,Be=!1;const we=new xt,Ke=new F,Fe=new Dt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function gt(){return z===null?ae:1}let U=n;function Ft(E,L){return t.getContext(E,L)}let tt,Pt,me,Rt,ze,Oe,B,w,k,se,te,ce,ve,Z,$,de,D,ee,q,pe,oe,fe,Qe;try{const E={alpha:!0,depth:s,stencil:r,antialias:A,premultipliedAlpha:l,preserveDrawingBuffer:o,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${DA}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),U===null){const L="webgl2";if(U=Ft(L,E),U===null)throw Ft(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(E){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),pt("WebGLRenderer: "+E.message),E}function Ze(){tt=new gg(U),tt.init(),oe=new iv(U,tt),Pt=new rg(U,tt,e,oe),me=new tv(U,tt),Pt.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),W=U.createFramebuffer(),y=U.createFramebuffer(),I=U.createFramebuffer(),Rt=new xg(U),ze=new Om,Oe=new nv(U,tt,me,ze,Pt,oe,Rt),B=new pg(T),w=new Md(U),fe=new ig(U,w),k=new mg(U,w,Rt,fe),se=new Mg(U,k,w,fe,Rt),ee=new wg(U,Pt,Oe),$=new ag(ze),te=new Hm(T,B,tt,Pt,fe,$),ce=new lv(T,ze),ve=new km,Z=new Jm(tt),D=new ng(T,B,me,se,g,l),de=new ev(T,se,Pt),Qe=new cv(U,Rt,Pt,me),q=new sg(U,tt,Rt),pe=new vg(U,tt,Rt),Rt.programs=te.programs,T.capabilities=Pt,T.extensions=tt,T.properties=ze,T.renderLists=ve,T.shadowMap=de,T.state=me,T.info=Rt}m!==En&&(Q=new Pg(m,t.width,t.height,A,s,r));const re=new ov(T,U);this.xr=re,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(E){E!==void 0&&(ae=E,this.setSize(ue,be,!1))},this.getSize=function(E){return E.set(ue,be)},this.setSize=function(E,L,Y=!0){if(re.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=E,be=L,t.width=Math.floor(E*ae),t.height=Math.floor(L*ae),Y===!0&&(t.style.width=E+"px",t.style.height=L+"px"),Q!==null&&Q.setSize(t.width,t.height),this.setViewport(0,0,E,L)},this.getDrawingBufferSize=function(E){return E.set(ue*ae,be*ae).floor()},this.setDrawingBufferSize=function(E,L,Y){ue=E,be=L,ae=Y,t.width=Math.floor(E*Y),t.height=Math.floor(L*Y),this.setViewport(0,0,E,L)},this.setEffects=function(E){if(m===En){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let L=0;L<E.length;L++)if(E[L].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Q.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(J)},this.getViewport=function(E){return E.copy(Ue)},this.setViewport=function(E,L,Y,G){E.isVector4?Ue.set(E.x,E.y,E.z,E.w):Ue.set(E,L,Y,G),me.viewport(J.copy(Ue).multiplyScalar(gt()).round())},this.getScissor=function(E){return E.copy(Je)},this.setScissor=function(E,L,Y,G){E.isVector4?Je.set(E.x,E.y,E.z,E.w):Je.set(E,L,Y,G),me.scissor(Ae.copy(Je).multiplyScalar(gt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(E){me.setScissorTest(nt=E)},this.setOpaqueSort=function(E){_e=E},this.setTransparentSort=function(E){wt=E},this.getClearColor=function(E){return E.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(E=!0,L=!0,Y=!0){let G=0;if(E){let V=!1;if(z!==null){const xe=z.texture.format;V=d.has(xe)}if(V){const xe=z.texture.type,ye=p.has(xe),ge=D.getClearColor(),Ce=D.getClearAlpha(),Ie=ge.r,Xe=ge.g,at=ge.b;ye?(x[0]=Ie,x[1]=Xe,x[2]=at,x[3]=Ce,U.clearBufferuiv(U.COLOR,0,x)):(P[0]=Ie,P[1]=Xe,P[2]=at,P[3]=Ce,U.clearBufferiv(U.COLOR,0,P))}else G|=U.COLOR_BUFFER_BIT}L&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),D.dispose(),ve.dispose(),Z.dispose(),Oe.dispose(),ze.dispose(),B.dispose(),se.dispose(),k.dispose(),fe.dispose(),Qe.dispose(),te.dispose(),re.dispose(),re.removeEventListener("sessionstart",fl),re.removeEventListener("sessionend",ul),Ri.stop()};function Ne(E){E.preventDefault(),Sl("WebGLRenderer: Context Lost."),R=!0}function qe(){Sl("WebGLRenderer: Context Restored."),R=!1;const E=Rt.autoReset,L=de.enabled,Y=de.autoUpdate,G=de.needsUpdate,V=de.type;Ze(),Rt.autoReset=E,de.enabled=L,de.autoUpdate=Y,de.needsUpdate=G,de.type=V}function Ee(E){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Mt(E){const L=E.target;L.removeEventListener("dispose",Mt),kt(L)}function kt(E){di(E),ze.remove(E)}function di(E){const L=ze.get(E).programs;L!==void 0&&(L.forEach(function(Y){te.releaseProgram(Y)}),E.isShaderMaterial&&te.releaseShaderCache(E))}this.renderBufferDirect=function(E,L,Y,G,V,xe){L===null&&(L=it);const ye=V.isMesh&&V.matrixWorld.determinantAffine()<0,ge=pu(E,L,Y,G,V);me.setMaterial(G,ye);let Ce=Y.index,Ie=1;if(G.wireframe===!0){if(Ce=k.getWireframeAttribute(Y),Ce===void 0)return;Ie=2}const Xe=Y.drawRange,at=Y.attributes.position;let De=Xe.start*Ie,ot=(Xe.start+Xe.count)*Ie;xe!==null&&(De=Math.max(De,xe.start*Ie),ot=Math.min(ot,(xe.start+xe.count)*Ie)),Ce!==null?(De=Math.max(De,0),ot=Math.min(ot,Ce.count)):at!=null&&(De=Math.max(De,0),ot=Math.min(ot,at.count));const Qt=ot-De;if(Qt<0||Qt===1/0)return;fe.setup(V,G,ge,Y,Ce);let _t,Ct=q;if(Ce!==null&&(_t=w.get(Ce),Ct=pe,Ct.setIndex(_t)),V.isMesh)G.wireframe===!0?(me.setLineWidth(G.wireframeLinewidth*gt()),Ct.setMode(U.LINES)):Ct.setMode(U.TRIANGLES);else if(V.isLine){let $t=G.linewidth;$t===void 0&&($t=1),me.setLineWidth($t*gt()),V.isLineSegments?Ct.setMode(U.LINES):V.isLineLoop?Ct.setMode(U.LINE_LOOP):Ct.setMode(U.LINE_STRIP)}else V.isPoints?Ct.setMode(U.POINTS):V.isSprite&&Ct.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const $t=V._multiDrawStarts,Te=V._multiDrawCounts,an=V._multiDrawCount,mt=Ce?w.get(Ce).bytesPerElement:1,Li=ze.get(G).currentProgram.getUniforms();for(let en=0;en<an;en++)Li.setValue(U,"_gl_DrawID",en),Ct.render($t[en]/mt,Te[en])}else if(V.isInstancedMesh)Ct.renderInstances(De,Qt,V.count);else if(Y.isInstancedBufferGeometry){const $t=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Te=Math.min(Y.instanceCount,$t);Ct.renderInstances(De,Qt,Te)}else Ct.render(De,Qt)};function cl(E,L,Y,G){O!==null&&E.isNodeMaterial&&O.setObject(G,E),le===!0&&$.setState(E,Y,!1),E.transparent===!0&&E.side===Ai&&E.forceSinglePass===!1?(E.side=gn,E.needsUpdate=!0,Os(E,L,G),E.side=Yi,E.needsUpdate=!0,Os(E,L,G),E.side=Ai):Os(E,L,G)}this.compile=function(E,L,Y=null){Y===null&&(Y=E),O!==null&&O.renderStart(E,L,Y),S=Z.get(Y),S.init(L),C.push(S),Y.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),E!==Y&&E.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Be=this.localClippingEnabled,le=$.init(this.clippingPlanes,Be),le===!0&&$.setGlobalState(this.clippingPlanes,L),O!==null&&de.render(S.state.shadowsArray,Y,L);const G=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const xe=V.material;if(xe)if(Array.isArray(xe))for(let ye=0;ye<xe.length;ye++){const ge=xe[ye];cl(ge,Y,L,V),G.add(ge)}else cl(xe,Y,L,V),G.add(xe)}),S=C.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(E,L,Y=null){const G=this.compile(E,L,Y);return new Promise(V=>{function xe(){if(G.forEach(function(ye){const Ce=ze.get(ye).currentProgram;(Ce===void 0||Ce.isReady())&&G.delete(ye)}),G.size===0){V(E);return}setTimeout(xe,10)}tt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Ua=null;function hu(E){Ua&&Ua(E)}function fl(){Ri.stop()}function ul(){Ri.start()}const Ri=new kf;Ri.setAnimationLoop(hu),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(E){Ua=E,re.setAnimationLoop(E),E===null?Ri.stop():Ri.start()},re.addEventListener("sessionstart",fl),re.addEventListener("sessionend",ul),this.render=function(E,L){if(L!==void 0&&L.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;O!==null&&O.renderStart(E,L);const Y=re.enabled===!0&&re.isPresenting===!0,G=Q!==null&&(z===null||Y)&&Q.begin(T,z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(Q===null||Q.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(L),L=re.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,L,z),S=Z.get(E,C.length),S.init(L),S.state.textureUnits=Oe.getTextureUnits(),C.push(S),we.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?he.setFromArrayCamera(L):ne.setFromProjectionMatrix(we,Nn,L.reversedDepth),Be=this.localClippingEnabled,le=$.init(this.clippingPlanes,Be),_=ve.get(E,v.length),_.init(),v.push(_),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){const ye=T.xr.getDepthSensingMesh();ye!==null&&Fa(ye,L,-1/0,T.sortObjects)}Fa(E,L,0,T.sortObjects),_.finish(),O!==null&&O.updateLights(S.state.lightsArray),T.sortObjects===!0&&_.sort(_e,wt),rt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,rt&&D.addToRenderList(_,E),this.info.autoReset===!0&&this.info.reset(),le===!0&&$.beginShadows();const V=S.state.shadowsArray;if(de.render(V,E,L),le===!0&&$.endShadows(),(G&&Q.hasRenderPass())===!1){const ye=_.opaque,ge=_.transmissive;if(S.setupLights(),L.isArrayCamera){const Ce=L.cameras;if(ge.length>0)for(let Ie=0,Xe=Ce.length;Ie<Xe;Ie++){const at=Ce[Ie];dl(ye,ge,E,at)}rt&&D.render(E);for(let Ie=0,Xe=Ce.length;Ie<Xe;Ie++){const at=Ce[Ie];hl(_,E,at,at.viewport)}}else ge.length>0&&dl(ye,ge,E,L),rt&&D.render(E),hl(_,E,L)}z!==null&&b===0&&(Oe.updateMultisampleRenderTarget(z),Oe.updateRenderTargetMipmap(z)),G&&Q.end(T),E.isScene===!0&&E.onAfterRender(T,E,L),fe.resetDefaultState(),N=-1,X=null,C.pop(),C.length>0?(S=C[C.length-1],Oe.setTextureUnits(S.state.textureUnits),le===!0&&$.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?_=v[v.length-1]:_=null,O!==null&&O.renderEnd()};function Fa(E,L,Y,G){if(E.visible===!1)return;if(E.layers.test(L.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(L);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){const ye=L.isArrayCamera?he:ne;if(!E.frustumCulled||E.intersectsFrustum(ye)){G&&Fe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(we);const ge=se.update(E),Ce=E.material;Ce.visible&&_.push(E,ge,Ce,Y,Fe.z,null,L)}}else if(E.isMesh||E.isLine||E.isPoints){const ye=L.isArrayCamera?he:ne;if(!E.frustumCulled||E.intersectsFrustum(ye)){const ge=se.update(E),Ce=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Fe.copy(E.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Fe.copy(ge.boundingSphere.center)),Fe.applyMatrix4(E.matrixWorld).applyMatrix4(we)),Array.isArray(Ce)){const Ie=ge.groups;for(let Xe=0,at=Ie.length;Xe<at;Xe++){const De=Ie[Xe],ot=Ce[De.materialIndex];ot&&ot.visible&&_.push(E,ge,ot,Y,Fe.z,De,L)}}else Ce.visible&&_.push(E,ge,Ce,Y,Fe.z,null,L)}}}const xe=E.children;for(let ye=0,ge=xe.length;ye<ge;ye++)Fa(xe[ye],L,Y,G)}function hl(E,L,Y,G){const{opaque:V,transmissive:xe,transparent:ye}=E;S.setupLightsView(Y),le===!0&&$.setGlobalState(T.clippingPlanes,Y),G&&me.viewport(J.copy(G)),V.length>0&&Tr(V,L,Y),xe.length>0&&Tr(xe,L,Y),ye.length>0&&Tr(ye,L,Y),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function dl(E,L,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){const De=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new Yn(1,1,{generateMipmaps:!0,type:De?jn:En,minFilter:Ci,samples:Math.max(4,Pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const xe=S.state.transmissionRenderTarget[G.id],ye=G.viewport||J;xe.setSize(ye.z*T.transmissionResolutionScale,ye.w*T.transmissionResolutionScale);const ge=T.getRenderTarget(),Ce=T.getActiveCubeFace(),Ie=T.getActiveMipmapLevel();T.setRenderTarget(xe),T.getClearColor(H),ie=T.getClearAlpha(),ie<1&&T.setClearColor(16777215,.5),T.clear(),rt&&D.render(Y);const Xe=T.toneMapping;T.toneMapping=ui;const at=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),le===!0&&$.setGlobalState(T.clippingPlanes,G),Tr(E,Y,G),Oe.updateMultisampleRenderTarget(xe),Oe.updateRenderTargetMipmap(xe),tt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let ot=0,Qt=L.length;ot<Qt;ot++){const _t=L[ot],{object:Ct,geometry:$t,material:Te,group:an}=_t;if(Te.side===Ai&&Ct.layers.test(G.layers)){const mt=Te.side;Te.side=gn,Te.needsUpdate=!0,pl(Ct,Y,G,$t,Te,an),Te.side=mt,Te.needsUpdate=!0,De=!0}}De===!0&&(Oe.updateMultisampleRenderTarget(xe),Oe.updateRenderTargetMipmap(xe))}T.setRenderTarget(ge,Ce,Ie),T.setClearColor(H,ie),at!==void 0&&(G.viewport=at),T.toneMapping=Xe}function Tr(E,L,Y){const G=L.isScene===!0?L.overrideMaterial:null;for(let V=0,xe=E.length;V<xe;V++){const ye=E[V],{object:ge,geometry:Ce,group:Ie}=ye;let Xe=ye.material;Xe.allowOverride===!0&&G!==null&&(Xe=G),ge.layers.test(Y.layers)&&pl(ge,L,Y,Ce,Xe,Ie)}}function pl(E,L,Y,G,V,xe){O!==null&&V.isNodeMaterial&&O.setObject(E,V),E.onBeforeRender(T,L,Y,G,V,xe),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(T,L,Y,G,E,xe),V.transparent===!0&&V.side===Ai&&V.forceSinglePass===!1?(V.side=gn,V.needsUpdate=!0,T.renderBufferDirect(Y,L,G,V,E,xe),V.side=Yi,V.needsUpdate=!0,T.renderBufferDirect(Y,L,G,V,E,xe),V.side=Ai):T.renderBufferDirect(Y,L,G,V,E,xe),E.onAfterRender(T,L,Y,G,V,xe)}function gl(E){let L=0;for(const Y of E)Y.texture!==null&&L++;return L}function Os(E,L,Y){L.isScene!==!0&&(L=it);const G=ze.get(E),V=S.state.lights,xe=S.state.shadowsArray,ye=V.state.version,ge=te.getParameters(E,V.state,xe,L,Y,S.state.lightProbeGridArray),Ce=te.getProgramCacheKey(ge);let Ie=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?L.environment:null,G.fog=L.fog;const Xe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=B.get(E.envMap||G.environment,Xe),G.envMapRotation=G.environment!==null&&E.envMap===null?L.environmentRotation:E.envMapRotation,Ie===void 0&&(E.addEventListener("dispose",Mt),Ie=new Map,G.programs=Ie,G.programVariants=new Map);let at=Ie.get(Ce);if(at!==void 0){if(G.currentProgram===at&&G.lightsStateVersion===ye)return vl(E,ge),at}else ge.uniforms=te.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,Y,ge),E.onBeforeCompile(ge,T),at=te.acquireProgram(ge,Ce),Ie.set(Ce,at),G.uniforms=ge.uniforms;const De=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(De.clippingPlanes=$.uniform),vl(E,ge),G.needsLights=mu(E),G.lightsStateVersion=ye,G.needsLights&&(De.ambientLightColor.value=V.state.ambient,De.lightProbe.value=V.state.probe,De.sunLights.value=V.state.sun,De.sunLightShadows.value=V.state.sunShadow,De.directionalLights.value=V.state.directional,De.directionalLightShadows.value=V.state.directionalShadow,De.spotLights.value=V.state.spot,De.spotLightShadows.value=V.state.spotShadow,De.rectAreaLights.value=V.state.rectArea,De.ltc_1.value=V.state.rectAreaLTC1,De.ltc_2.value=V.state.rectAreaLTC2,De.pointLights.value=V.state.point,De.pointLightShadows.value=V.state.pointShadow,De.hemisphereLights.value=V.state.hemi,De.sunShadowMatrix.value=V.state.sunShadowMatrix,De.sunShadowCascade.value=V.state.sunShadowCascade,De.directionalShadowMatrix.value=V.state.directionalShadowMatrix,De.spotLightMatrix.value=V.state.spotLightMatrix,De.spotLightMap.value=V.state.spotLightMap,De.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=gl(S.state.lightProbeGridArray),G.currentProgram=at,G.uniformsList=null,at}function du(E,L,Y,G,V){const xe=ze.get(E),ye=xe.currentProgram.id+","+G+","+V;let ge=xe.programVariants.get(ye);return ge===void 0?(ge=Os(E,L,Y),xe.programVariants.set(ye,ge)):(xe.currentProgram=ge,xe.uniformsList=null,xe.outputColorSpace=G,xe.toneMapping=V),ge}function ml(E){if(E.uniformsList===null){const L=E.currentProgram.getUniforms();E.uniformsList=ha.seqWithValue(L.seq,E.uniforms)}return E.uniformsList}function vl(E,L){const Y=ze.get(E);Y.outputColorSpace=L.outputColorSpace,Y.batching=L.batching,Y.batchingColor=L.batchingColor,Y.instancing=L.instancing,Y.instancingColor=L.instancingColor,Y.instancingMorph=L.instancingMorph,Y.skinning=L.skinning,Y.morphTargets=L.morphTargets,Y.morphNormals=L.morphNormals,Y.morphColors=L.morphColors,Y.morphTargetsCount=L.morphTargetsCount,Y.numClippingPlanes=L.numClippingPlanes,Y.numIntersection=L.numClipIntersection,Y.vertexAlphas=L.vertexAlphas,Y.vertexTangents=L.vertexTangents,Y.toneMapping=L.toneMapping}function pu(E,L,Y,G,V){L.isScene!==!0&&(L=it),Oe.resetTextureUnits();const xe=L.fog,ye=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?L.environment:null,ge=z===null?T.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ct.workingColorSpace,Ce=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ie=B.get(G.envMap||ye,Ce),Xe=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,at=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),De=!!Y.morphAttributes.position,ot=!!Y.morphAttributes.normal,Qt=!!Y.morphAttributes.color;let _t=ui;G.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(_t=T.toneMapping);const Ct=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,$t=Ct!==void 0?Ct.length:0,Te=ze.get(G),an=S.state.lights;if(le===!0&&(Be===!0||E!==X)){const bt=E===X&&G.id===N;$.setState(G,E,bt)}let mt=!1,Li=!1;G.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==an.state.version||V.isBatchedMesh&&Te.batching===!1||!V.isBatchedMesh&&Te.batching===!0||V.isBatchedMesh&&Te.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Te.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Te.instancing===!1||!V.isInstancedMesh&&Te.instancing===!0||V.isSkinnedMesh&&Te.skinning===!1||!V.isSkinnedMesh&&Te.skinning===!0||V.isInstancedMesh&&Te.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Te.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Te.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Te.instancingMorph===!1&&V.morphTexture!==null||Te.envMap!==Ie||G.fog===!0&&Te.fog!==xe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==$.numPlanes||Te.numIntersection!==$.numIntersection)||Te.vertexAlphas!==Xe||Te.vertexTangents!==at||Te.morphTargets!==De||Te.morphNormals!==ot||Te.morphColors!==Qt||Te.morphTargetsCount!==$t||Te.numLightProbeGrids!==gl(S.state.lightProbeGridArray)?mt=!0:(Te.outputColorSpace!==ge||Te.toneMapping!==_t)&&(Li=!0):(mt=!0,Te.__version=G.version);let en=Te.currentProgram;(mt===!0||Li===!0)&&(en=Li===!0?du(G,L,V,ge,_t):Os(G,L,V),O&&G.isNodeMaterial&&O.onUpdateProgram(G,en,Te));let Rr=!1,pi=!1,Ii=!1;const ht=en.getUniforms(),Kt=Te.uniforms;if(me.useProgram(en.program)&&(Rr=!0,pi=!0,Ii=!0),G.id!==N&&(N=G.id,pi=!0),Rr||X!==E){me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ht.setValue(U,"projectionMatrix",E.projectionMatrix),ht.setValue(U,"viewMatrix",E.matrixWorldInverse);const Vt=ht.map.cameraPosition;Vt!==void 0&&Vt.setValue(U,Ke.setFromMatrixPosition(E.matrixWorld)),Pt.logarithmicDepthBuffer&&ht.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ht.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),X!==E&&(X=E,pi=!0,Ii=!0)}if(Te.needsLights&&(an.state.sunShadowMap.length>0&&ht.setValue(U,"sunShadowMap",an.state.sunShadowMap,Oe),an.state.directionalShadowMap.length>0&&ht.setValue(U,"directionalShadowMap",an.state.directionalShadowMap,Oe),an.state.spotShadowMap.length>0&&ht.setValue(U,"spotShadowMap",an.state.spotShadowMap,Oe),an.state.pointShadowMap.length>0&&ht.setValue(U,"pointShadowMap",an.state.pointShadowMap,Oe)),V.isSkinnedMesh){ht.setOptional(U,V,"bindMatrix"),ht.setOptional(U,V,"bindMatrixInverse");const bt=V.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),ht.setValue(U,"boneTexture",bt.boneTexture,Oe))}V.isBatchedMesh&&(ht.setOptional(U,V,"batchingTexture"),ht.setValue(U,"batchingTexture",V._matricesTexture,Oe),ht.setOptional(U,V,"batchingIdTexture"),ht.setValue(U,"batchingIdTexture",V._indirectTexture,Oe),ht.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&ht.setValue(U,"batchingColorTexture",V._colorsTexture,Oe));const Tn=Y.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&ee.update(V,Y,en),(pi||Te.receiveShadow!==V.receiveShadow)&&(Te.receiveShadow=V.receiveShadow,ht.setValue(U,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&L.environment!==null&&(Kt.envMapIntensity.value=L.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=uv()),pi){if(ht.setValue(U,"toneMappingExposure",T.toneMappingExposure),Te.needsLights&&gu(Kt,Ii),xe&&G.fog===!0&&ce.refreshFogUniforms(Kt,xe),ce.refreshMaterialUniforms(Kt,G,ae,be,S.state.transmissionRenderTarget[E.id]),Te.needsLights&&Te.numLightProbeGrids>0){const bt=M;let Vt=0;for(const $n of S.state.lightProbeGridArray)$n.texture!==null&&(bt.textures[Vt]=$n.texture,bt.min[Vt]=$n.boundingBox.min,bt.max[Vt]=$n.boundingBox.max,bt.resolution[Vt]=$n.resolution,Vt++);for(const $n in bt)bt[$n].length=Vt;Kt.probesSH.value=bt.textures,Kt.probesMin.value=bt.min,Kt.probesMax.value=bt.max,Kt.probesResolution.value=bt.resolution}ha.upload(U,ml(Te),Kt,Oe)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ha.upload(U,ml(Te),Kt,Oe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ht.setValue(U,"center",V.center),ht.setValue(U,"modelViewMatrix",V.modelViewMatrix),ht.setValue(U,"normalMatrix",V.normalMatrix),ht.setValue(U,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){const bt=G.uniformsGroups;for(let Vt=0,$n=bt.length;Vt<$n;Vt++){const wl=bt[Vt];Qe.update(wl,en),Qe.bind(wl,en)}}return en}function gu(E,L){E.ambientLightColor.needsUpdate=L,E.lightProbe.needsUpdate=L,E.sunLights.needsUpdate=L,E.sunLightShadows.needsUpdate=L,E.directionalLights.needsUpdate=L,E.directionalLightShadows.needsUpdate=L,E.pointLights.needsUpdate=L,E.pointLightShadows.needsUpdate=L,E.spotLights.needsUpdate=L,E.spotLightShadows.needsUpdate=L,E.rectAreaLights.needsUpdate=L,E.hemisphereLights.needsUpdate=L}function mu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(E,L,Y){const G=ze.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ze.get(E.texture).__webglTexture=L,ze.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,L){const Y=ze.get(E);Y.__webglFramebuffer=L,Y.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(E,L=0,Y=0){z=E,K=L,b=Y;let G=null,V=!1,xe=!1;if(E){const ge=ze.get(E);if(ge.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(U.FRAMEBUFFER,ge.__webglFramebuffer),J.copy(E.viewport),Ae.copy(E.scissor),Re=E.scissorTest,me.viewport(J),me.scissor(Ae),me.setScissorTest(Re),N=-1;return}else if(ge.__webglFramebuffer===void 0)Oe.setupRenderTarget(E);else if(ge.__hasExternalTextures)Oe.rebindTextures(E,ze.get(E.texture).__webglTexture,ze.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Xe=E.depthTexture;if(ge.__boundDepthTexture!==Xe){if(Xe!==null&&ze.has(Xe)&&(E.width!==Xe.image.width||E.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(E)}}const Ce=E.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(xe=!0);const Ie=ze.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ie[L])?G=Ie[L][Y]:G=Ie[L],V=!0):E.samples>0&&Oe.useMultisampledRTT(E)===!1?G=ze.get(E).__webglMultisampledFramebuffer:Array.isArray(Ie)?G=Ie[Y]:G=Ie,J.copy(E.viewport),Ae.copy(E.scissor),Re=E.scissorTest}else J.copy(Ue).multiplyScalar(ae).floor(),Ae.copy(Je).multiplyScalar(ae).floor(),Re=nt;if(Y!==0&&(G=W),me.bindFramebuffer(U.FRAMEBUFFER,G)&&me.drawBuffers(E,G),me.viewport(J),me.scissor(Ae),me.setScissorTest(Re),V){const ge=ze.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,ge.__webglTexture,Y)}else if(xe){const ge=L;for(let Ce=0;Ce<E.textures.length;Ce++){const Ie=ze.get(E.textures[Ce]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ce,Ie.__webglTexture,Y,ge)}}else if(E!==null&&Y!==0){const ge=ze.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ge.__webglTexture,Y)}N=-1};function xl(E){const L=ze.get(E);return(L.__readFormat!==E.format||L.__readType!==E.type)&&(L.__readFormat=E.format,L.__readType=E.type,L.__formatReadable=Pt.textureFormatReadable(E.format),L.__typeReadable=Pt.textureTypeReadable(E.type)),L}this.readRenderTargetPixels=function(E,L,Y,G,V,xe,ye,ge=0){if(!(E&&E.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ye!==void 0&&(Ce=Ce[ye],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){me.bindFramebuffer(U.FRAMEBUFFER,Ce);try{const Ie=E.textures[ge],Xe=Ie.format,at=Ie.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ge);const De=xl(Ie);if(De.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=E.width-G&&Y>=0&&Y<=E.height-V&&U.readPixels(L,Y,G,V,oe.convert(Xe),oe.convert(at),xe)}finally{const Ie=z!==null?ze.get(z).__webglFramebuffer:null;me.bindFramebuffer(U.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(E,L,Y,G,V,xe,ye,ge=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ye!==void 0&&(Ce=Ce[ye],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(L>=0&&L<=E.width-G&&Y>=0&&Y<=E.height-V){me.bindFramebuffer(U.FRAMEBUFFER,Ce);const Ie=E.textures[ge],Xe=Ie.format,at=Ie.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ge);const De=xl(Ie);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ot),U.bufferData(U.PIXEL_PACK_BUFFER,xe.byteLength,U.STREAM_READ),U.readPixels(L,Y,G,V,oe.convert(Xe),oe.convert(at),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const Qt=z!==null?ze.get(z).__webglFramebuffer:null;me.bindFramebuffer(U.FRAMEBUFFER,Qt);const _t=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await $u(U,_t,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ot),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ot),U.deleteSync(_t),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,L=null,Y=0){const G=Math.pow(2,-Y),V=Math.floor(E.image.width*G),xe=Math.floor(E.image.height*G),ye=L!==null?L.x:0,ge=L!==null?L.y:0;Oe.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,ye,ge,V,xe),me.unbindTexture()},this.copyTextureToTexture=function(E,L,Y=null,G=null,V=0,xe=0){let ye,ge,Ce,Ie,Xe,at,De,ot,Qt;const _t=E.isCompressedTexture?E.mipmaps[xe]:E.image;if(Y!==null)ye=Y.max.x-Y.min.x,ge=Y.max.y-Y.min.y,Ce=Y.isBox3?Y.max.z-Y.min.z:1,Ie=Y.min.x,Xe=Y.min.y,at=Y.isBox3?Y.min.z:0;else{const ht=Math.pow(2,-V);ye=Math.floor(_t.width*ht),ge=Math.floor(_t.height*ht),E.isDataArrayTexture?Ce=_t.depth:E.isData3DTexture?Ce=Math.floor(_t.depth*ht):Ce=1,Ie=0,Xe=0,at=0}G!==null?(De=G.x,ot=G.y,Qt=G.z):(De=0,ot=0,Qt=0);const Ct=oe.convert(L.format),$t=oe.convert(L.type);let Te;L.isData3DTexture?(Oe.setTexture3D(L,0),Te=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Oe.setTexture2DArray(L,0),Te=U.TEXTURE_2D_ARRAY):(Oe.setTexture2D(L,0),Te=U.TEXTURE_2D),me.activeTexture(U.TEXTURE0),me.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),me.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),me.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);const an=me.getParameter(U.UNPACK_ROW_LENGTH),mt=me.getParameter(U.UNPACK_IMAGE_HEIGHT),Li=me.getParameter(U.UNPACK_SKIP_PIXELS),en=me.getParameter(U.UNPACK_SKIP_ROWS),Rr=me.getParameter(U.UNPACK_SKIP_IMAGES);me.pixelStorei(U.UNPACK_ROW_LENGTH,_t.width),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_t.height),me.pixelStorei(U.UNPACK_SKIP_PIXELS,Ie),me.pixelStorei(U.UNPACK_SKIP_ROWS,Xe),me.pixelStorei(U.UNPACK_SKIP_IMAGES,at);const pi=E.isDataArrayTexture||E.isData3DTexture,Ii=L.isDataArrayTexture||L.isData3DTexture;if(E.isDepthTexture){const ht=ze.get(E),Kt=ze.get(L),Tn=ze.get(ht.__renderTarget),bt=ze.get(Kt.__renderTarget);me.bindFramebuffer(U.READ_FRAMEBUFFER,Tn.__webglFramebuffer),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Vt=0;Vt<Ce;Vt++)pi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ze.get(E).__webglTexture,V,at+Vt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ze.get(L).__webglTexture,xe,Qt+Vt)),U.blitFramebuffer(Ie,Xe,Ie+ye,Xe+ge,De,ot,De+ye,ot+ge,U.DEPTH_BUFFER_BIT,U.NEAREST);me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||ze.has(E)){const ht=ze.get(E),Kt=ze.get(L);me.bindFramebuffer(U.READ_FRAMEBUFFER,y),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,I);for(let Tn=0;Tn<Ce;Tn++)pi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ht.__webglTexture,V,at+Tn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ht.__webglTexture,V),Ii?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Kt.__webglTexture,xe,Qt+Tn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Kt.__webglTexture,xe),V!==0?U.blitFramebuffer(Ie,Xe,Ie+ye,Xe+ge,De,ot,De+ye,ot+ge,U.COLOR_BUFFER_BIT,U.NEAREST):Ii?U.copyTexSubImage3D(Te,xe,De,ot,Qt+Tn,Ie,Xe,ye,ge):U.copyTexSubImage2D(Te,xe,De,ot,Ie,Xe,ye,ge);me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ii?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Te,xe,De,ot,Qt,ye,ge,Ce,Ct,$t,_t.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(Te,xe,De,ot,Qt,ye,ge,Ce,Ct,_t.data):U.texSubImage3D(Te,xe,De,ot,Qt,ye,ge,Ce,Ct,$t,_t):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,xe,De,ot,ye,ge,Ct,$t,_t.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,xe,De,ot,_t.width,_t.height,Ct,_t.data):U.texSubImage2D(U.TEXTURE_2D,xe,De,ot,ye,ge,Ct,$t,_t);me.pixelStorei(U.UNPACK_ROW_LENGTH,an),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,mt),me.pixelStorei(U.UNPACK_SKIP_PIXELS,Li),me.pixelStorei(U.UNPACK_SKIP_ROWS,en),me.pixelStorei(U.UNPACK_SKIP_IMAGES,Rr),xe===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&U.generateMipmap(Te),me.unbindTexture()},this.initRenderTarget=function(E){ze.get(E).__webglFramebuffer===void 0&&Oe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Oe.setTextureCube(E,0):E.isData3DTexture?Oe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Oe.setTexture2DArray(E,0):Oe.setTexture2D(E,0),me.unbindTexture()},this.resetState=function(){K=0,b=0,z=null,me.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}const Js=new F;function Bn(i,e,t,n,s,r){const a=2*Math.PI*s/4,A=Math.max(r-2*s,0),l=Math.PI/4;Js.copy(e),Js[n]=0,Js.normalize();const o=.5*a/(a+A),c=1-Js.angleTo(i)/l;return Math.sign(Js[t])===1?c*o:A/(a+A)+o+o*(1-c)}class jA extends $i{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const A=this.toNonIndexed();this.index=null,this.attributes.position=A.attributes.position,this.attributes.normal=A.attributes.normal,this.attributes.uv=A.attributes.uv;const l=new F,o=new F,c=new F(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=h.length/6,m=new F,d=.5/a;for(let p=0,x=0;p<h.length;p+=3,x+=2)switch(l.fromArray(h,p),o.copy(l),o.x-=Math.sign(o.x)*d,o.y-=Math.sign(o.y)*d,o.z-=Math.sign(o.z)*d,o.normalize(),h[p+0]=c.x*Math.sign(l.x)+o.x*r,h[p+1]=c.y*Math.sign(l.y)+o.y*r,h[p+2]=c.z*Math.sign(l.z)+o.z*r,f[p+0]=o.x,f[p+1]=o.y,f[p+2]=o.z,Math.floor(p/g)){case 0:m.set(1,0,0),u[x+0]=Bn(m,o,"z","y",r,n),u[x+1]=1-Bn(m,o,"y","z",r,t);break;case 1:m.set(-1,0,0),u[x+0]=1-Bn(m,o,"z","y",r,n),u[x+1]=1-Bn(m,o,"y","z",r,t);break;case 2:m.set(0,1,0),u[x+0]=1-Bn(m,o,"x","z",r,e),u[x+1]=Bn(m,o,"z","x",r,n);break;case 3:m.set(0,-1,0),u[x+0]=1-Bn(m,o,"x","z",r,e),u[x+1]=1-Bn(m,o,"z","x",r,n);break;case 4:m.set(0,0,1),u[x+0]=1-Bn(m,o,"x","y",r,e),u[x+1]=1-Bn(m,o,"y","x",r,t);break;case 5:m.set(0,0,-1),u[x+0]=Bn(m,o,"x","y",r,e),u[x+1]=1-Bn(m,o,"y","x",r,t);break}}static fromJSON(e){return new jA(e.width,e.height,e.depth,e.segments,e.radius)}}function dv(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},A=i[0].morphTargetsRelative,l=new mn;l.morphTargetsRelative=A;let o=0;for(let c=0;c<i.length;++c){const h=i[c];let f=0,u=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(A!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(o,g,c),o+=g}}if(t){let c=0;const h=[];for(let f=0;f<i.length;++f){const u=i[f].index;for(let g=0;g<u.count;++g)h.push(u.getX(g)+c);c+=i[f].attributes.position.count}l.setIndex(h)}for(const c in r){const h=bc(r[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in a){const h=a[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<h;++f){const u=[];for(let m=0;m<a[c].length;++m)u.push(a[c][m][f]);const g=bc(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}}return l}function bc(i){let e,t,n,s=-1,r=0;for(let o=0;o<i.length;++o){const c=i[o];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}const a=new e(r),A=new Kn(a,t,n);let l=0;for(let o=0;o<i.length;++o){const c=i[o];if(c.isInterleavedBufferAttribute){const h=l/t;for(let f=0,u=c.count;f<u;f++)for(let g=0;g<t;g++){const m=c.getComponent(f,g);A.setComponent(f+h,g,m)}}else a.set(c.array,l);l+=c.count*t}return s!==void 0&&(A.gpuType=s),A}const je=Math.PI,{sin:Ye,cos:Ht,hypot:pv}=Math,un=(i,e,t)=>Math.max(e,Math.min(t,i));function eu(i){return()=>(i=Math.imul(i,1664525)+1013904223|0,(i>>>0)/4294967296)}function It(i,e){return pv(i.x-e.x,i.z-e.z)}function wr(i,e,t,n){return{x:i.x+t*Ht(e)+n*Ye(e),z:i.z+n*Ht(e)-t*Ye(e)}}const zi={x:-12,z:-16.2,a:.18},ai={x:9,z:-23.9,a:-.12},Hi={x:-8.25,z:-3.1,a:.36},Is={x:-2.98,z:-12.92},Us=[{x:12.75,z:.76,a:0,w:20.3,d:31.2,nx:32,nz:50},{x:-11.72,z:9.24,a:0,w:9.4,d:10.32,nx:15,nz:16},{x:36,z:-3,a:0,w:15.5,d:36,nx:24,nz:55}],pn=Us.flatMap((i,e)=>Array.from({length:i.nx*i.nz},(t,n)=>({...wr(i,i.a,((n%i.nx+.5)/i.nx-.5)*i.w,((Math.floor(n/i.nx)+.5)/i.nz-.5)*i.d),field:e,ready:0,rare:e>0&&n%33===5}))),bn={perBundle:4,regrowSeconds:75,tripSize:9};function tu(i,e,t){i.ready=e+bn.regrowSeconds+Ye((i.z+i.x)*31.83)*4;const n=t.loose+(i.rare?5:1);return t.loose=n%bn.perBundle,Math.floor(n/bn.perBundle)}const Jn={coop:150,hub:300,bake:400,expand:800,land:5e3},Ps={helper:{name:"收割员",cost:500,site:"hub",color:"#50ac28"},feeder:{name:"喂麦员",cost:600,site:"coop",color:"#178bea"},eggRunner:{name:"收蛋员",cost:500,site:"coop",color:"#ffad1c"},baker:{name:"配料员",cost:900,site:"bake",color:"#a05aed"},pieRunner:{name:"收派员",cost:750,site:"bake",color:"#ed5654"}},nu=Object.keys(Ps),An={coopPlus:{name:"扩鸡舍",site:"coop",cost:[800,1800,3500,7e3],units:[4,6,8,12,16],rate:[70,105,140,210,280]},bakePlus:{name:"扩烤坊",site:"bake",cost:[1200,2500,5e3,1e4],units:[1,2,3,4,6],rate:[26,39,52,78,104]}},da={speed:{name:"移动速度",cost:[150,400,900,1800,3500],factor:[1,1.2,1.4,1.65,1.9,2.2]},tool:{name:"收割宽度",cost:[200,600,1500,3500,8e3],factor:[1,1.3,1.7,2.2,3,5]}},MA=["普通镰刀","铁制镰刀","黄金镰刀","双持镰刀","电动割麦机","联合收割机"],lt=["grain","egg","pie"],Ba={x:-5.45,z:2.65},sn={x:26.33,z:-17.6},Sa={x:19.2,z:-20.54},Fn=lt.map((i,e)=>({x:Ba.x+(e-1)*1.72,z:Ba.z})),cn={grain:{x:-5.32,z:-11.14},egg:{x:-2.98,z:-11.14},pie:{x:-.64,z:-11.14}},Mr={stock:"grain",stockEgg:"egg",stockPie:"pie"},go=Object.keys(Mr),EA={storeGrain:"grain",storeEgg:"egg",storePie:"pie"},pa={takeGrain:"grain",takeEgg:"egg",takePie:"pie"};function mo(i,e){return{x:Fn[i].x,z:.13,style:"sale",glyph:lt[i],name:e,w:1.63,d:1.8}}function hs(i,e,t){return{x:cn[i].x,z:t==="store"?-9.53:-7.31,style:t,glyph:i,name:e,w:2.1,d:1.94}}function Sn(i,e,t,n){return{x:i,z:e,style:"buy",glyph:t,name:n,w:2.12}}const et={stock:mo(0,"补麦"),stockEgg:mo(1,"补蛋"),stockPie:mo(2,"补派"),cash:{x:-2.02,z:.13,style:"cash",glyph:"coin",name:"收钱",w:1.54,d:1.8},ship:{x:23.58,z:sn.z,style:"store",glyph:"ship",name:"装船",w:2.15,d:2.04},portCash:{x:21.1,z:sn.z,style:"cash",glyph:"coin",name:"船款",w:2.15,d:2.04},coop:Sn(-12,-12,"egg","鸡舍"),bake:Sn(9,-20,"pie","烘焙坊"),hub:Sn(-2.98,-8.5,"hub","中转站"),helper:Sn(Is.x,-3.21,"helper","收割员"),feeder:Sn(-14.92,-9.15,"grain","喂麦员"),eggRunner:Sn(-9.32,-9.15,"egg","收蛋员"),coopPlus:Sn(-12.12,-9.15,"hammer","扩鸡舍"),baker:Sn(6.25,-17.42,"mix","配料员"),pieRunner:Sn(11.75,-17.42,"pie","收派员"),bakePlus:Sn(9,-17.42,"hammer","扩烤坊"),storeGrain:hs("grain","存麦","store"),storeEgg:hs("egg","存蛋","store"),storePie:hs("pie","存派","store"),takeGrain:hs("grain","取麦","take"),takeEgg:hs("egg","取蛋","take"),takePie:hs("pie","取派","take"),expand:Sn(-9,3.8,"grain","南坡麦田"),land:Sn(24.14,.15,"map","河东农场"),feed:{x:-13.61,z:-12.04,style:"in",glyph:"grain",name:"喂麦"},eggs:{x:-10.24,z:-12.04,style:"out",glyph:"egg",name:"取蛋"},flour:{x:6.25,z:-19.8,style:"in",glyph:"grain",name:"投麦"},mix:{x:9,z:-19.8,style:"in",glyph:"egg",name:"放蛋"},pies:{x:11.75,z:-19.8,style:"out",glyph:"pie",name:"取派"},wheat:{x:.38,z:-4.48,style:"out",glyph:"grain",name:"割麦"}},Er=Object.keys(et);function PA(i,e,t=0){return Math.abs(i.x-e.x)<(e.w??1.94)/2+t&&Math.abs(i.z-e.z)<(e.d??1.93)/2+t}function Ei(i,e,t,n,s=0){return{x:i,z:e,w:t,d:n,c:Ht(s),s:Ye(s)}}const ZA=Ei(Sa.x,Sa.z,1.13,1.12),iu=[ZA,Ei(Ba.x,Ba.z,2.91,.85),Ei(9.8,-22.91,5.59,.78),Ei(-12.28,-17.24,4.2,1.03),Ei(Is.x,Is.z,3.55,1.28),...[zi,ai,Hi].map(i=>Ei(i.x,i.z,2.26,1.84,i.a)),Ei(26.32,21.18,1.42,20),Ei(26.32,-21.18,1.42,20)];function su(i,e,t){return i<-17||i>(t?44:24.84)||e<-26.4||e>16.8}function gv(i,e,t){if(su(i,e,t))return!0;for(const n of iu){if(n===ZA&&!t)continue;const s=i-n.x,r=e-n.z;if(Math.abs(s*n.c-r*n.s)<n.w&&Math.abs(r*n.c+s*n.s)<n.d)return!0}return!1}function Xn(i,e,t){if(su(e.x,e.z,t))return!1;const n=(e.x-i.x)*.5,s=(e.z-i.z)*.5,r=i.x+n,a=i.z+s;for(const A of iu){if(A===ZA&&!t)continue;const l=r-A.x,o=a-A.z,c=Math.abs(n*A.c-s*A.s),h=Math.abs(s*A.c+n*A.s);if(!(Math.abs(l*A.c-o*A.s)>=A.w+c||Math.abs(o*A.c+l*A.s)>=A.d+h)&&(!c&&!h||Math.abs(l*s-o*n)<A.w*h+A.d*c))return!1}return!0}function CA(i,e,t){if(Xn(i,e,t))return[e];const n=g=>({x:(g%160-48)/2,z:(Math.floor(g/160)-64)/2});let s=-1,r=1/0;const a=new Map,A=[];function l(g,m){a.set(g,m),A.push(g)}const o=(Math.round(i.z*2)+64)*160+Math.round(i.x*2)+48,c=[1,-1,160,-160,159,-159,161,-161];for(const g of[0,...c])Xn(i,n(o+g),t)&&l(o+g,-1);for(let g=0;g<A.length;g++){const m=A[g],d=n(m),p=It(d,e);if(p<r&&(s=m,r=p,p<.36&&Xn(d,e,t)))break;for(const x of c){const P=m+x;if(a.has(P))continue;const M=n(P);Xn(d,M,t)&&l(P,m)}}const h=[];for(let g=s;g!==-1;g=a.get(g))h.push(n(g));const f=[];let u=i;for(;h.length;){let g=0;for(;g<h.length-1&&!Xn(u,h[g],t);)g++;f.push(u=h[g]),h.length=g}return Xn(u,e,t)&&f.push(e),f}const Ve=new vh,vo=new Map,xo=new Map;function br(i){return vo.has(i)||vo.set(i,new Br({color:i,roughness:.84})),vo.get(i)}function ba(i,e){return xo.has(i)||xo.set(i,e()),xo.get(i)}function vn(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}function He(i,e=0,t=0,n=0,s=0){const r=vn(i,new dn,e,t,n);return r.rotation.y=s,r}function $A(i,e,t,n,s,r,a,A,l){const o=vn(i,new Ut(e,br(t)),n,s,r);return o.scale.set(a,A,l),o.castShadow=o.receiveShadow=!0,o}function j(i,e,t,n,s,r,a,A,l=0){const o=l?ba([r,a,A,l].join(","),()=>new jA(r,a,A,1,l)):ba("b",()=>new $i);return $A(i,o,e,t,n,s,l?1:r,l?1:a,l?1:A)}function Se(i,e,t,n,s,r,a=r,A=r,l=10){return $A(i,ba("s"+l,()=>new YA(.5,l,Math.max(5,Math.floor(l*.67)))),e,t,n,s,r,a,A)}function Le(i,e,t,n,s,r,a,A=r,l=12){return $A(i,ba("c"+l+"/"+A/r,()=>new GA(A/r,1,1,l)),e,t,n,s,r,a,r)}function yn(i,e,t,n,s,r,a,A,l,o=l){const c=new F(r-t,a-n,A-s),h=j(i,e,(t+r)/2,(n+a)/2,(s+A)/2,l,c.length(),o);return h.quaternion.setFromUnitVectors(new F(0,1,0),c.normalize()),h}const mv=new Br({vertexColors:!0,roughness:.86});function ut(i){i.updateWorldMatrix(!0,!0);const e=i.matrixWorld.clone().invert(),t=[];i.traverse(s=>{if(!(s instanceof Ut))return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(new xt().multiplyMatrices(e,s.matrixWorld));for(const a in r.attributes)["position","normal","color"].includes(a)||r.deleteAttribute(a);if(!r.attributes.color){const a=new Float32Array(r.attributes.position.count*3),A=s.material.color;for(let l=0;l<a.length;l+=3)a[l]=A.r,a[l+1]=A.g,a[l+2]=A.b;r.setAttribute("color",new Kn(a,3))}t.push(r)});const n=new Ut(dv(t),mv);return n.castShadow=n.receiveShadow=!0,i.clear(),i.add(n),n}function Pn(i,e,t=!0,n=Ve){const s=vn(n,new Sh(i.geometry,i.material,e));return s.castShadow=t,s.receiveShadow=!0,s.frustumCulled=!1,s.count=0,s}const qs=new Yt;function Cn(i,e,t,n,s=1,r=0,a=s,A=0){qs.position.set(e,t,n),qs.scale.set(s,a,s),qs.rotation.set(0,r,A,"YXZ"),qs.updateMatrix(),i.setMatrixAt(i.count++,qs.matrix),i.instanceMatrix.needsUpdate=!0}function Ia(i,e){const t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);const n=new yh(t);return n.colorSpace=Mn,n}const vv=new _r({map:Ia(64,(i,e)=>{const t=i.createRadialGradient(32,32,1,32,32,32);t.addColorStop(0,"#5020169c"),t.addColorStop(.65,"#50201652"),t.addColorStop(1,"#50201600"),i.fillStyle=t,i.fillRect(0,0,e,e)}),transparent:!0,depthWrite:!1}),xv=new Ti;function fi(i,e,t,n,s=n,r=.032){const a=vn(i,new Ut(xv,vv),e,r,t);return a.rotation.x=-je/2,a.scale.set(n,s,1),a}const Bt="#a75726",qt="#f3aa54",Dn="#753a26",vt="#fff3cd",yt="#eb4935",wv="#589b25";function yc(i,e,t,n,s,r){for(let a=0;a<6;a++)Se(i,r,e+Ye(a*je/3)*s,t,n+Ht(a*je/3)*s,s*1.45,s*.8,s*1.45,6);Se(i,"#ffac13",e,t+.035,n,s*1.38,s*1.25,s*1.38,6)}const ga={ship:'<path fill="#fa6e43" d="M38 6h10v22H38z"/><path fill="#fffef0" d="M13 33v-14h38v15zm6-14V9h14v10Z"/><path fill="#2796af" d="M20 24h7v6h-7zm15 0h8v6h-8z"/><path fill="#eb5338" d="M6 34h52L47 51H17Z"/><path d="M10 40h44" stroke="#ffdc79"/><path fill="#38d2e6" d="M3 48q7 6 15 0 7 6 14 0 7 6 14 0 7 6 15 0v8q-8 6-15 0-7 6-14 0-7 6-14 0-8 6-15 0Z"/><circle fill="#fff1bd" cx="36" cy="38" r="7"/><circle fill="#f15535" stroke="none" cx="36" cy="38" r="3"/>',mill:`<path fill="#fff4c5" d="m16 55 6-30h20l6 30Z"/><path fill="#df5a2f" d="m15 29 17-19 17 19Z"/><path fill="#a86037" d="M26 56V44q6-6 12 0v12Z"/><path fill="#89cf44" d="M3 56q9-6 17-1 12-3 23 0 10-5 18 1v4H3Z"/>${[0,90,180,270].map(i=>'<path transform="rotate('+i+' 32 26)" fill="#ffbd38" d="m32 26 11-22 9 7Z"/>').join("")}<circle fill="#fff5c7" cx="32" cy="26" r="5"/>`,gull:'<path fill="#ffc43a" d="M42 22q13-5 18 5l-16 4Z"/><path fill="#fffdec" d="M5 27q13 9 23 0 6-21 20-11 5 4 1 13-3 18-23 18Q11 44 5 27Z"/><path fill="#c6e6e7" d="M34 34Q23 43 15 30L9 9q12 2 25 25Z"/><circle fill="#56341a" cx="43" cy="20" r="2"/><path stroke="#37bad8" stroke-width="5" fill="none" d="M7 52q6 5 12 0 6 5 12 0 6 5 12 0 6 5 12 0"/>',beacon:'<path fill="#fff6db" d="M17 56l7-32h16l7 32Z"/><path fill="#f74d39" d="m20 39 21-9 2 9-25 9Z"/><path fill="#ffcd36" d="M22 14h20v13H22Z"/><path fill="#ed5237" d="m18 14 14-11 14 11Z"/><path stroke="#ffe246" stroke-width="5" d="m6 14 8 5M5 28l8-3m45-11-8 5m9 9-8-3"/><path fill="#51c3de" d="M5 54q9-3 14 0 6-3 13 0 6-3 13 0 8-3 14 0v6H5Z"/><path d="M18 27h28"/>',save:'<path fill="#fff3bb" d="M9 6h36l11 11v37q0 4-4 4H12q-5 0-5-5V10q0-4 2-4Z"/><path fill="#42b3c6" d="M17 6h24v17H17z"/><path stroke="#fff" d="M34 11v7"/><path fill="#fffdf2" d="M16 58V34q0-3 4-3h23q4 0 4 3v24Z"/><path stroke="#5ba322" stroke-width="5" fill="none" d="m23 44 6 6 11-12"/>',hub:'<path fill="#b4632e" d="M8 25h48v31H8z"/><path fill="#ffde79" d="M12 30h40v26H12z"/><path fill="#30c5aa" d="M2 24 32 5l30 19-4 6L32 15 6 30Z"/><path fill="#196067" d="M17 34h30v22H17z"/><path fill="#ee9332" d="M21 40h22v17H21z"/><path stroke="#ffe592" d="M32 41v7"/>',sickle:'<path d="M41 6Q63 16 54 38Q48 55 25 47L21 35Q36 42 44 32Q52 22 41 6Z" fill="#c6e8ed"/><path fill="#b96423" d="M29 41L14 59Q10 63 5 56L20 34Z"/><path fill="#ffb91f" d="M15 39 21 32 31 40 25 47Z"/><path fill="#fffcb4" d="m19 4 3 9 9 3-9 3-3 10-3-10-10-3 10-3Z"/>',coin:'<g transform="rotate(-10 32 32)"><path fill="#22862c" d="M4 19h56v32H4z"/><path fill="#95dc2d" d="M4 14h56v29H4z"/><path fill="#258a35" stroke="none" d="M10 21h44v16H10z"/><ellipse cx="32" cy="29" rx="10" ry="11" stroke="#bfff74" fill="#51b830"/><path stroke="#fff48c" d="M32 22v14m4-11h-6q-5 3 2 4t2 5h-6"/><path stroke="#99f458" d="M10 47h44"/></g>',compass:'<path fill="#fff3b1" d="m5 15 19-7 16 7 19-7v40l-19 8-16-7-19 7Z"/><path stroke="none" fill="#87c838" d="m9 19 13-5v19l-13 8Zm18 6 10-5v30l-10-5Zm16 12 12-13v21l-12 5Z"/><path fill="#ed4934" d="M43 37S30 24 30 16a13 13 0 1 1 26 0q0 8-13 21Z"/><circle cx="43" cy="16" r="5" fill="white"/>',grain:`<g transform="rotate(34 32 32)"><path d="M30 26v33h5V26" fill="#f19816"/><path fill="#79bb21" d="M31 54Q9 51 10 35q18 3 21 19Zm4-5q2-14 19-19-4 17-19 19Z"/><g fill="#ffc020"><path d="M32 3q14 11 0 21-12-9 0-21Z"/>${[0,11,22].map(i=>`<path transform="translate(0 ${i})" d="M31 28Q14 27 16 11q16 5 15 17Zm3 0q17-1 15-17-16 5-15 17Z"/>`).join("")}</g><path stroke="#fff58f" fill="none" d="m21 18 4 5m-4 6 4 5m-4 6 4 5M32 10v5"/></g>`,egg:`<path fill="#f3af58" d="M4 36 12 25h42l6 10-7 18H13Z"/><g fill="#fff5d9">${[18,45,31].map((i,e)=>`<g transform="translate(${i} ${e===2?34:24})"><path d="M-12 4Q-11-14 0-16 11-15 12 4C13 22-13 22-12 4Z"/><path stroke="none" fill="#edc690" d="M-10 8Q4 12 8-6 15 13 1 15q-8 0-11-7"/><path stroke="white" d="m-6-2 3-5"/></g>`).join("")}</g><path fill="#62bbcf" d="M4 37q8 0 12 5l6-4q10 12 21 0l5 4 12-6-4 16q-23 11-48 0Z"/><path d="m13 45 3 6m14-3v5m18-6-1 4" stroke="#bcfefa"/>`,pie:'<path fill="#a5cde1" d="M4 33q6 26 28 24 22 1 28-24"/><path fill="#db641d" d="M3 30C3 6 59 4 61 30q-1 5-5 5 0 6-8 5-4 6-10 3-7 6-14 0-6 3-10-3-7 0-7-5-4 0-4-5Z"/><ellipse fill="#ffad32" cx="32" cy="26" rx="26" ry="15"/><path stroke="#ad4213" stroke-width="4" d="m17 29 16-15m-6 23 20-20M38 36l14-11m-38-5 22 17M25 15l23 17"/><path stroke="#ffda57" stroke-width="5" d="m13 31 17-17m-7 23 21-20M28 15l22 14M15 21l21 16"/>',star:'<path fill="#f88609" d="M27 9q5-9 10 0l7 13 14 3q7 1 2 8L49 43l1 14q0 6-7 3l-11-7-13 7q-6 3-6-4l2-14L4 31q-4-5 2-7l14-2Z"/><path fill="#ffdb31" stroke="#ffeda0" stroke-width="2" d="m32 8 10 15 16 4-12 12 1 16-15-8-15 8 1-16L6 27l17-4Z"/>',hammer:'<g transform="rotate(37 32 32)"><rect x="26" y="16" width="13" height="48" rx="5" fill="#c4662b"/><path stroke="#ffb756" d="M31 37v20"/><path fill="#90bacf" d="M10 9h10l4 3h13Q49 9 57 27q-13-7-19-1H24l-4 3H10Z"/><path stroke="#fff" d="M14 14v10m12-8h11"/></g><path fill="#ffef60" stroke-width="2" d="m46 37 3 8 8 3-8 3-3 9-3-9-8-3 8-3Z"/>',bolt:'<path d="M32 3h22L39 25h14L20 62l6-26H11Z" fill="#ff9515"/><path d="M33 5h17L33 28h14L23 54l7-21H15Z" fill="#ffea4c" stroke="#fffac0" stroke-width="2"/>',map:'<g transform="rotate(-10 32 32)"><rect x="10" y="9" width="44" height="52" rx="6" fill="#c9762e"/><rect x="15" y="15" width="34" height="40" rx="3" fill="#fff7cd" stroke-width="2"/><rect x="22" y="5" width="20" height="13" rx="5" fill="#ffb619"/><path stroke="#62a724" fill="none" stroke-width="6" d="m21 34 7 7 14-16"/><path d="M23 48h17" stroke="#e3b670"/></g>',cart:'<path fill="#dda152" d="M8 23h48l-4 32H12Z"/><path fill="#663119" d="M17 28h30v21H17Z"/><path fill="#ff4e32" d="M4 24 12 8h40l8 16q0 10-11 4-6 6-12 0-6 6-11 0-6 6-12 0Q4 34 4 24Z"/><path stroke="none" fill="#fff4cd" d="m16 24 6-14h6l-2 15q-6 7-10 0m22 0-2-15h6l6 14q-5 8-10 1"/><path fill="#ffbc37" d="M9 42h46v8H9Z"/>',speaker:'<path fill="#fffbee" d="M7 24h10l15-13v42L17 40H7Z"/><path fill="none" stroke="#fffbee" stroke-width="6" d="M41 23q9 9 0 18m8-27q18 18 0 36"/>',mute:'<path fill="#fffbee" d="M7 24h10l15-13v42L17 40H7Z"/><path stroke="#fffbee" stroke-width="6" d="m41 24 15 16m0-16L41 40"/>',pause:'<rect x="13" y="10" width="14" height="44" rx="5" fill="#fff9e3"/><rect x="37" y="10" width="14" height="44" rx="5" fill="#fff9e3"/>',arrow:'<path fill="#88ed3b" stroke-width="4" d="M19 4h26v24h14L32 59 5 28h14Z"/><path stroke="#deff70" stroke-width="5" d="M25 11v22h-7"/>',boots:'<path fill="#c57734" d="M8 8h30l-4 25q28-2 25 20H9L7 39l5-7Z"/><path stroke="#ffda82" d="M13 15h20M13 48h39"/>',motor:'<path d="M10 44V19h22l5 13h17v14Z" fill="#f5532a"/><path fill="#93ebff" d="M14 9h17v20H14Z"/><circle fill="#475463" cx="17" cy="43" r="14"/><circle fill="#475463" cx="48" cy="46" r="10"/><circle fill="#ffcd27" cx="17" cy="43" r="7"/><circle fill="#ffcd27" cx="48" cy="46" r="5"/>',helper:'<path fill="#ffca36" d="M13 34q0-29 19-29t19 29Z"/><path fill="#eb4935" d="M12 23h40v11H12Z"/><ellipse fill="#ffbf18" cx="32" cy="36" rx="30" ry="10"/><path fill="#ffe39a" stroke="#7fa722" d="M36 19q-2-15 20-15-4 17-20 15Z"/>'};ga.mix='<g transform="translate(-4 3) scale(.8)">'+ga.grain+'</g><g transform="translate(25 20) scale(.63)">'+ga.egg+"</g>";function dt(i){return`<svg class="icon" aria-hidden="true" viewBox="0 0 64 64"><g stroke="#76380f" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.1">${ga[i]}</g></svg>`}const Mv={sale:["#fffde4","#925329"],cash:["#7aff91","#0b673a"],out:["#ffed52","#ac6311"],in:["#61eafa","#0560a4"],buy:["#fffdf1","#584735"],store:["#80eeff","#0861a7"],take:["#ffed52","#aa6311"]};function Ev(i){const e=Ia(256,()=>{});e.anisotropy=4;const t=e.image.getContext("2d"),n=vn(Ve,new Ut(new Ti(i.w??1.94,i.d??1.93),new _r({map:e,transparent:!0,depthWrite:!1})),i.x,.052,i.z);n.rotation.x=-je/2,n.renderOrder=2;let s="",r=new Image;const a=dt(i.glyph).replace("<svg ",'<svg width="128" height="128" xmlns="http://www.w3.org/2000/svg" ');r.onload=()=>{s=""},r.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(a);const[A,l]=Mv[i.style],o=i.style==="sale",c=i.style==="buy";return(h,f,u,g)=>{if(n.visible=h,!h)return;const m=f+"-"+u+g;if(m===s)return;s=m;const d=256;if(t.save(),t.clearRect(0,0,d,256),t.beginPath(),t.roundRect(10,10,d-20,236,34),t.fillStyle=l+(u?"ee":"c5"),t.fill(),t.lineWidth=16,t.strokeStyle="#492e1660",t.stroke(),o&&t.setLineDash([29,14]),t.lineWidth=u?13:9,t.strokeStyle=u?"#ffffff":A,t.stroke(),t.setLineDash([]),u&&(t.shadowBlur=20,t.shadowColor=A,t.stroke()),t.shadowBlur=0,r.complete&&r.naturalWidth){const x=c?93:f?103:125;t.drawImage(r,f&&!c?25:(d-x)/2,20,x,x)}t.textAlign="center",t.textBaseline="middle",t.lineJoin="round";function p(x,P,M,_,S="#fffbe2"){t.font="1000 "+_+"px Arial, PingFang SC, sans-serif",t.strokeStyle="#482812",t.lineWidth=9,t.strokeText(x,P,M),t.fillStyle=S,t.fillText(x,P,M)}c?(p(g,128,132,g.length>3?40:47),t.save(),t.translate(45,193),t.rotate(-.11),t.fillStyle="#b2fc69",t.strokeStyle="#3b531e",t.lineWidth=5,t.fillRect(-23,-12,46,29),t.strokeRect(-23,-12,46,29),t.fillStyle="#279b42",t.beginPath(),t.arc(0,2,9,0,2*je),t.fill(),t.restore(),p(String(f),151,197,f>=1e4?49:55)):(p(g,128,187,61),f>0&&p(f>=1e5?(f/1e4).toFixed(1)+"万":String(f),178,79,f>=1e4?32:f>=1e3?38:f>=100?45:57,"#ffffae")),t.restore(),e.needsUpdate=!0}}function Pv(){const i=Er.map(s=>({k:s,draw:Ev(et[s])})),e=Ia(128,s=>{s.strokeStyle="#ffce18",s.lineWidth=7,s.beginPath(),s.roundRect(4,4,120,120,15),s.stroke(),s.lineWidth=3,s.setLineDash([8,7]),s.strokeStyle="#fffef6",s.stroke()}),t=vn(Ve,new Ut(new Ti,new _r({map:e,transparent:!0,opacity:.93,depthWrite:!1})));t.rotation.x=-je/2;const n=["coop","bake","hub"].map(s=>{const r=et[s],a=He(Ve,r.x,0,r.z-4);j(a,"#bf8247",0,.037,0,5.4,.08,3.51);for(const A of[-1,1])for(const l of[-1,1])Le(a,Bt,A*2.6,.42,l*1.65,.116,.88),j(a,qt,A*2.6,.81,l*1.65,.28,.14,.28);for(let A=0;A<5;A++)j(a,A%2?qt:Bt,-1.3,.19+.15*A,.33,2.39,.142,.45).rotation.y=A*.05;return ut(a),{k:s,g:a}});return s=>{for(const{k:a,draw:A}of i)A(s.active(a),s.amount(a),s.near===a&&!s.path.length,s.label(a));for(const{k:a,g:A}of n)A.visible=!s.owned(a);const r=s.p;t.visible=s.combo>0&&!s.near,t.position.set(r.x,.047,r.z),t.scale.setScalar(s.radius()*2*128/120)}}const Di=()=>({grain:0,egg:0,pie:0});function el(i,e){const{x:t,z:n}=et[i];return{job:i,slot:e,x:t,z:n,a:0,load:Di(),loose:0,wait:e*.63,moving:!1,cut:0}}const sa=new WeakMap,Dc=new WeakMap;function Bi(i,e,t){if(i.wait>0)return!1;const n=sa.get(i);(!n||It(n.goal,e)>.01)&&sa.set(i,{goal:e,via:CA(i,e,!1)});const s=sa.get(i).via,r=s[0]||e,a=It(i,r);if(a<.06)return i.x=r.x,i.z=r.z,s.shift(),s.length===0&&It(i,e)<.1;const A=Math.min(1,t*(i.job==="helper"?4.3:4.72)/a),l=i.x+(r.x-i.x)*A,o=i.z+(r.z-i.z)*A;return Xn(i,{x:l,z:o},!1)?(i.a=Math.atan2(r.x-i.x,r.z-i.z),i.moving=!0,i.x=l,i.z=o,!1):(sa.delete(i),!1)}function Cs(i,e,t,n,s){e.wait=.25,It(e,i.p)<16&&i.fling(t,s,1.2,n,.93)}function ki(i,e,t=0){return{x:e.x+t+(i.slot-1)*.38,z:e.z+.58+i.slot%2*.31}}function Cv(i,e,t){const n=e.load;if(n.grain>=bn.tripSize){Bi(e,ki(e,cn.grain,.37),t)&&(i.s.hub.grain+=n.grain,n.grain=0,Cs(i,e,e,cn.grain,"grain"));return}if(!n.grain&&i.s.hub.grain>=i.reserve){Bi(e,ki(e,cn.grain,.37),t)&&(e.wait=.5,e.a=0);return}let s=Dc.get(e);if(!s||s.ready>i.time){let r=1/0;s=void 0;const a=[-9,-3,-14][e.slot];for(const A of pn){if(A.field||A.ready>i.time)continue;const l=It(A,e)+.4*Math.abs(A.z-a);l<r&&(r=l,s=A)}if(!s){n.grain&&Bi(e,ki(e,cn.grain),t)?(i.s.hub.grain+=n.grain,n.grain=0):n.grain||(e.wait=.4);return}Dc.set(e,s)}if(It(e,s)>.73){Bi(e,s,t);return}n.grain+=tu(s,i.time,e),e.cut=.22,e.wait=.14,i.pop(s,"grain",4)}function ru(i){const{bins:e,staff:t,hub:n,level:s}=i.s;let r=e.feed,a=e.flour,A=e.mix,l=0,o=!1,c=!1,h=!1;for(const x of t)x.job==="eggRunner"&&(o=!0,l+=x.load.egg),x.job==="feeder"&&(c=!0,r+=x.load.grain),x.job==="baker"&&(h=!0,a+=x.load.grain,A+=x.load.egg);const f=10+5*s.bake,u=i.wheatDemand,g=c?u.bake/(u.coop+u.bake):1,m=Math.round((r+a+n.grain)*g),d=A+n.egg+l+(o?e.eggs:0),p=h?Math.max(0,Math.min(n.grain,Math.min(m,f,Math.floor(d/2))-a)):0;return{feed:r,flour:a,eggs:A,limit:f,reserved:p}}function _v(i,e,t){const n=i.s,s=e.job==="feeder",r=s?"grain":e.job==="eggRunner"?"egg":"pie",a=s?"feed":r==="egg"?"eggs":"pies",A=s?cn.grain:et[a],l=s?et.feed:cn[r];if(e.load[r]){if(!Bi(e,ki(e,l,.24),t))return;s?n.bins.feed+=e.load[r]:n.hub[r]+=e.load[r],Cs(i,e,e,l,r),e.load[r]=0;return}if(Bi(e,ki(e,A,-.29),t)){if(s){const{reserved:o,feed:c}=ru(i);e.load.grain=Math.max(0,Math.min(8,n.hub.grain-o,12+5*n.level.coop-c)),n.hub.grain-=e.load.grain}else e.load[r]=Math.min(r==="egg"?12:9,n.bins[a]),n.bins[a]-=e.load[r];e.load[r]?Cs(i,e,A,e,r):e.wait=.38}}function Bv(i,e,t){const{s:n}=i,s=n.bins,r=n.hub,a=e.load;if(a.grain||a.egg){const f=!!a.grain,u=f?et.flour:et.mix;if(!Bi(e,ki(e,u),t))return;f?(s.flour+=a.grain,a.grain=0):(s.mix+=a.egg,a.egg=0),Cs(i,e,e,u,f?"grain":"egg");return}if(!Bi(e,ki(e,{x:(cn.grain.x+cn.egg.x)/2,z:cn.egg.z}),t))return;const{flour:A,eggs:l,limit:o,reserved:c}=ru(i),h=Math.min(o,A+Math.min(c,8),Math.floor((l+Math.min(r.egg,16))/2));a.grain=Math.max(0,h-A),a.egg=Math.max(0,h*2-l),r.grain-=a.grain,r.egg-=a.egg,a.grain&&Cs(i,e,cn.grain,e,"grain"),a.egg&&Cs(i,e,cn.egg,e,"egg"),!a.grain&&!a.egg&&(e.wait=.4)}function Sv(i,e){for(const t of i.s.staff)t.moving=!1,t.wait=Math.max(0,t.wait-e),t.cut=Math.max(0,t.cut-e),!t.wait&&(t.job==="helper"?Cv(i,t,e):t.job==="baker"?Bv(i,t,e):_v(i,t,e))}const au={grain:1,egg:2,pie:6},Vi=6,Tc=[{name:"风车镇",glyph:"mill",needs:{grain:60,egg:0,pie:0},premium:10,seconds:22,after:0},{name:"海鸥湾",glyph:"gull",needs:{grain:32,egg:24,pie:0},premium:15,seconds:28,after:1},{name:"灯塔岛",glyph:"beacon",needs:{grain:30,egg:18,pie:14},premium:20,seconds:34,after:3}],Zt=[1,2].flatMap(i=>Tc.map((e,t)=>{const n=Di();let s=0;for(const r of lt)n[r]=e.needs[r]*i,s+=n[r]*au[r];return{...e,needs:n,size:i,id:t+(i-1)*Tc.length,payout:Math.round(s*(100+e.premium)/100),seconds:e.seconds+(i-1)*12,after:i===2?Vi:e.after}}));function ou(){return{voyages:0,due:0,order:null,loaded:Di(),sailing:null}}function Fs(i,e){return i.paid.land<Jn.land?"先解锁河东":i.port.voyages<e.after?"完成 "+e.after+" 单解锁":e.needs.egg&&i.paid.coop<Jn.coop?"需要鸡舍":e.needs.pie&&i.paid.bake<Jn.bake?"需要烘焙坊":""}function ms(i){return Number.isSafeInteger(i)&&i>=0}function bv(i){const e=i.port;if(!e||!ms(e.voyages)||!ms(e.due)||!e.loaded)return!1;const{order:t,loaded:n,sailing:s,voyages:r,due:a}=e;if(i.paid.land<Jn.land&&(r||a)||a>r*Math.max(...Zt.map(l=>l.payout)))return!1;const A=t===null?null:Zt[t];if(t!==null&&(!ms(t)||!A||Fs(i,A))||!lt.every(l=>ms(n[l])&&n[l]<=(A?.needs[l]??0))||A&&lt.every(l=>n[l]===A.needs[l]))return!1;if(s!==null){if(!s||!ms(s.id))return!1;const l=Zt[s.id];if(!l||r<=l.after||Fs(i,l)||!Number.isFinite(s.left)||s.left<=0||s.left>l.seconds||lt.some(o=>n[o]))return!1}return!0}function jt(i,e){return i.order===null?0:Zt[i.order].needs[e]-i.loaded[e]}function yv(i,e){const t=Zt[e],n=i.s.port;return!ms(e)||!t||n.order!==null||Fs(i.s,t)?!1:(n.order=e,i.currentPad()==="ship"&&(i.waitingForEntry="ship"),i.save(),!0)}function Dv(i){const e=i.s.port;if(e.order===null)return!1;i.stopOrderPickup();for(const t of lt)i.s.inv[t]+=e.loaded[t];return e.loaded=Di(),e.order=null,i.save(),!0}function Tv(i,e){const t=i.s.port;t.sailing&&(t.sailing.left-=e,!(t.sailing.left>1e-8)&&(t.sailing=null,i.currentPad()==="ship"&&(i.elapsed=i.next=0),It(i.p,sn)<11&&i.sound("dock"),t.order!==null&&i.tell("货船回港，可以装船了")))}function Rv(i){const{port:e,inv:t}=i.s;if(e.order===null||e.sailing||i.elapsed<.16)return;const n=Zt[e.order];let s=!1;for(const A of lt){const l=Math.min(t[A],jt(e,A));if(!l)continue;const o=i.transferBatch(l,1/20,2.3);t[A]-=o,e.loaded[A]+=o,i.fling(i.p,A,1.32,sn,1.25),s=!0}if(!s||(i.sound("pickup"),lt.some(A=>jt(e,A))))return;e.sailing={id:n.id,left:n.seconds},e.order=null,e.loaded=Di(),e.due+=n.payout,e.voyages++,i.pop(sn,"coin",36,1.5),i.sound("depart");const r=Zt.find(A=>A.size===1&&A.after===e.voyages);let a="";if(r){const A=Fs(i.s,r);a=" · "+r.name+(A||"通航")}else e.voyages===Vi&&(a=" · 灯塔亮起，大单开放");i.tell(n.name+"发船 · 船款 "+n.payout+" 元"+a),i.save()}function _A(i,e){const{hub:t,bins:n,inv:s}=i.s,r=A=>i.owned("hub")&&t[A]>0,a=r("grain")?"takeGrain":"crop";if(e==="grain")return a;if(e==="pie"){if(r("pie"))return"takePie";if(n.pies||n.mix>=2&&n.flour)return"pies";if(n.mix<2&&s.egg)return"mix";if(!n.flour&&s.grain)return"flour";if(n.mix>=2)return a}return r("egg")?"takeEgg":n.eggs||n.feed?"eggs":s.grain?"feed":a}function Rc(i,e){const{bins:t,port:n,inv:s,hub:r}=i.s,a=i.owned("hub")?r:Di(),A=Math.max(0,jt(n,"pie")-s.pie-a.pie),l=Math.max(0,A-t.pies),o=Math.max(0,l-t.flour),c=Math.max(0,l*2-t.mix),h=Math.max(0,jt(n,"egg")+c-s.egg),f=Math.max(0,Math.ceil((h-a.egg-t.eggs)/2)-t.feed);switch(e){case"feed":return f;case"mix":return c;case"flour":return o;case"eggs":return Math.max(0,h-a.egg);case"pies":return A;case"takeGrain":return Math.max(0,jt(n,"grain")+f+o-s.grain);case"takeEgg":return h;default:return 0}}function Lv(i){const{port:e,inv:t}=i.s;if(e.due&&(i.near==="ship"||e.order===null))return"portCash";if(e.order===null)return null;const n=s=>jt(e,s)-t[s]>0;if(!lt.some(n))return e.sailing?e.due?"portCash":null:"ship";for(const s of lt)if(n(s))return _A(i,s);return null}const Lc="maisu-v3",Iv="maisu-v2";function _s(){return{inv:{grain:0,egg:0,pie:0,coin:0},loose:0,stock:Di(),hub:Di(),port:ou(),staff:[],level:{coop:0,bake:0},skill:{speed:0,tool:0},due:0,bins:{feed:0,eggs:0,flour:0,mix:0,pies:0},paid:{coop:0,bake:0,hub:0,expand:0,land:0,helper:0,feeder:0,eggRunner:0,baker:0,pieRunner:0,coopPlus:0,bakePlus:0},delivered:[0,0,0],orders:[0,0,0],mute:!1,drive:!1,eggTime:0,bakeTime:0}}function Uv(i){const e=_s(),{paid:t,bins:n,worker:s,carrier:r,...a}=i,{wheat:A,...l}=n;Object.assign(e,a,{inv:{...a.inv},bins:l});for(const o of["coop","bake","expand","land"])e.paid[o]=t[o];for(const o of["coop","bake"])e.paid[o]>=Jn[o]&&(e.level[o]=1);return e.inv.coin+=t.porter+(t.motor<2500?t.motor:0),t.motor>=2500&&(e.skill.tool=5),t.helper>=500?(e.paid.hub=Jn.hub,e.staff.push(el("helper",0)),e.hub.grain=A+s.load+r.load):(e.paid.helper=t.helper,e.inv.grain+=A+s.load+r.load),e}const Bs={grain:"小麦",egg:"鸡蛋",pie:"麦派",coin:"钞票"},Xi={grain:.208,egg:.262,pie:.192,coin:.16},Fv=1.6,Qv=(i,e)=>[[4,3,5,4],[3,4,2,3],[2,1,3,2]][i][e%4],vs=i=>({x:i.x+.48,z:i.z-.2}),Ic=vs(et.cash),lr=i=>i in Jn,nr=i=>i in Ps,ws=i=>i in An,ma=i=>lr(i)||nr(i)||ws(i),BA=i=>i in Mr,ir=i=>i in EA,Oi=i=>i in pa,wo={feed:"grain",flour:"grain",mix:"egg"},Uc={eggs:"egg",pies:"pie"};class Nv{p={x:0,z:0,a:-.3,vx:0,vz:0};time=0;speed=0;swing=0;combo=0;collected=0;lastCash=-3;paused=!1;lastCut=-3;lastWithdrawal=-1;saleTime=[-5,-5,-5];paidHere=null;near=null;elapsed=0;next=0;path=[];orderPickup=[];supplyStop=null;target=null;waitingForEntry=null;steering=!1;joy={x:0,z:0};keys=new Set;builtAt={};sound=()=>{};tell=e=>{};fling=(e,t,n,s,r)=>{};pop=(e,t,n,s)=>{};save=()=>{};s;constructor(e){e.port??=ou(),e.loose??=0;for(const t of e.staff)t.loose??=0;this.s=e}owned(e){return this.s.paid[e]>=Jn[e]}count(e){return this.s.staff.filter(t=>t.job===e).length}price(e){if(lr(e))return Jn[e];if(nr(e))return Math.round(Ps[e].cost*(1+.5*this.count(e)));const t=An[e];return t.cost[this.s.level[t.site]-1]??0}active(e){if(e==="ship"||e==="portCash")return this.owned("land");if(lr(e))return!this.owned(e);if(nr(e))return this.owned("hub")&&this.owned(Ps[e].site)&&this.count(e)<3;if(ws(e)){const t=this.s.level[An[e].site];return t>0&&t<5}return ir(e)||Oi(e)?this.owned("hub"):e==="feed"||e==="eggs"?this.owned("coop"):e==="flour"||e==="mix"||e==="pies"?this.owned("bake"):!0}improve(e){const t=this.s.skill[e],n=da[e].cost[t];return n===void 0||this.s.inv.coin<n?!1:(this.s.inv.coin-=n,this.s.skill[e]++,e==="tool"&&this.s.skill.tool===5&&(this.s.drive=!0),this.sound("build"),this.pop(this.p,"coin",20),this.save(),!0)}get wheatDemand(){const{coop:e,bake:t}=this.s.level;return{coop:(An.coopPlus.rate[e-1]??0)/2,bake:An.bakePlus.rate[t-1]??0}}get reserve(){const e=this.wheatDemand;return Math.max(3*bn.tripSize,Math.ceil((e.coop+e.bake)*14/60))}get motor(){return this.s.skill.tool===5}get equipped(){return this.s.drive?5:Math.min(4,this.s.skill.tool)}get speedLimit(){return(this.s.drive?7.85:4.92)*da.speed.factor[this.s.skill.speed]}label(e){return e==="ship"?this.s.port.sailing?"回港":this.s.port.order===null?"选单":"装船":nr(e)?Ps[e].name+" "+(this.count(e)+1):ws(e)?An[e].name+" "+(this.s.level[An[e].site]+1):et[e].name}open(e){return e===0||this.owned(e===1?"expand":"land")}remaining(e){return Math.max(0,this.price(e)-this.s.paid[e])}pending(e){return Qv(e,this.s.orders[e])-this.s.delivered[e]}amount(e){if(e==="portCash")return this.s.port.due;if(e==="ship"){const t=this.s.port;return t.sailing?Math.ceil(t.sailing.left):lt.reduce((n,s)=>n+jt(t,s),0)}return ma(e)?this.remaining(e):e==="cash"?this.s.due:BA(e)?this.s.stock[Mr[e]]:Oi(e)?this.s.hub[pa[e]]:ir(e)?this.s.hub[EA[e]]:e==="wheat"?0:this.s.bins[e]}piles(){const e=[{...Ic,y:.054,k:"coin",count:this.s.due}];this.s.port.due&&e.push({...vs(et.portCash),y:.056,k:"coin",count:this.s.port.due});for(const t of Object.keys(this.s.bins))e.push({...vs(et[t]),y:.064,k:wo[t]||Uc[t],count:this.s.bins[t]});lt.forEach((t,n)=>e.push({...Fn[n],y:.96,k:t,count:this.s.stock[t]}));for(const t of lt)e.push({...cn[t],y:.27,k:t,count:this.s.hub[t]});return e}radius(){return 1.1*da.tool.factor[this.equipped]}cropTarget(e){let t=1/0,n=null;for(const s of pn){if(e!==void 0&&s.field!==e||!this.open(s.field)||s.ready>this.time)continue;const r=It(this.p,s);if(Math.max(Math.abs(s.x-this.p.x),Math.abs(s.z-this.p.z))<=this.radius())continue;const a=Math.abs(r-6.1)+.25*It(s,{x:9,z:0});a<t&&(t=a,n=s)}return n}guide(){const{inv:e,bins:t,due:n,stock:s}=this.s;return this.near&&ma(this.near)&&e.coin>0?null:this.owned("land")&&(this.s.port.order!==null||this.s.port.due)?Lv(this):!this.owned("coop")&&e.coin>=this.remaining("coop")?"coop":!this.owned("hub")&&e.coin>=this.remaining("hub")?"hub":!this.owned("bake")&&e.coin>=this.remaining("bake")?"bake":n>=40||n&&s.grain+s.egg+s.pie===0?"cash":e.pie?"stockPie":t.pies>=3?"pies":this.owned("bake")&&t.mix>=2&&e.grain&&t.flour<10?"flour":this.owned("bake")&&e.egg>=2&&t.mix<10?"mix":e.egg?"stockEgg":t.eggs>=6?"eggs":this.lastCut>this.lastWithdrawal&&e.grain>=8&&this.owned("hub")&&this.s.hub.grain<6&&(this.count("feeder")||this.count("baker"))?"storeGrain":e.grain>=12&&this.owned("coop")&&t.feed<8?"feed":e.grain>=18?"stock":this.s.hub.pie>=3?"takePie":this.s.hub.egg>=16&&!this.count("baker")?"takeEgg":this.s.hub.grain>=18?"takeGrain":"crop"}go(e,t=null){this.stopOrderPickup(),!this.owned("land")&&e.x>24.84&&(this.tell("先在桥边白框解锁河东农场"),e={x:et.land.x-1.7,z:et.land.z}),this.path=CA(this.p,e,this.owned("land")),this.target=t??"ground",this.elapsed=this.next=0,t===this.waitingForEntry&&(this.waitingForEntry=null)}prepareOrder(e=["takeGrain","takeEgg","takePie"]){const{port:t,hub:n,inv:s}=this.s;if(!this.owned("land")||!this.owned("hub")||t.order===null)return!1;const r=e.filter(a=>{const A=pa[a];return n[A]>0&&jt(t,A)>s[A]});return r.length?(this.visit(r[0]),this.orderPickup=r,!0):!1}stopOrderPickup(){(this.orderPickup.length||this.supplyStop)&&(this.supplyStop=null,this.orderPickup=[],this.waitingForEntry=this.currentPad())}visitForOrder(e){if(e==="crop"||this.s.port.order===null)return this.visit(e);Oi(e)&&this.prepareOrder([e])||(this.visit(e),(Oi(e)||e in this.s.bins)&&(this.supplyStop=e))}visit(e,t){if(e==="crop"){const n=this.cropTarget(t);n?this.go(n):t!==void 0&&this.open(t)?this.go(Us[t]):this.tell("小麦正在生长");return}this.active(e)&&this.go(et[e],e)}clear(){this.stopOrderPickup(),this.keys.clear(),this.path.length&&(this.target="ground"),this.path=[],this.joy.x=this.joy.z=0}ride(){this.motor&&(this.s.drive=!this.s.drive,this.sound("motor"),this.tell(this.s.drive?"开动收割机":"已切换至"+MA[this.equipped]),this.save())}move(e){const t=this.p,n=(f,u)=>+(this.keys.has(f)||this.keys.has(u)),s=this.owned("land");let r=this.joy.x+n("d","arrowright")-n("a","arrowleft"),a=this.joy.z+n("s","arrowdown")-n("w","arrowup");this.steering=!!(r||a),this.steering&&(this.stopOrderPickup(),this.path=[],this.target=null);const A=this.speedLimit;let l=0,o=0;if(this.path.length){const f=this.path[0],u=It(t,f),g=Math.min(1,A*e/Math.max(u,1e-5));l=r=(f.x-t.x)*g,o=a=(f.z-t.z)*g,g===1&&this.path.shift(),t.vx=0,t.vz=0}else{const f=A/Math.max(1,Math.hypot(r,a)),u=1-Math.exp(-e*(r||a?24:38));t.vx+=(r*f-t.vx)*u,t.vz+=(a*f-t.vz)*u,l=t.vx*e,o=t.vz*e}const c=t.x,h=t.z;if(Xn(t,{x:c+l,z:h+o},s)?(t.x+=l,t.z+=o):this.path.length?this.path=CA(t,this.path[this.path.length-1],s):(Xn(t,{x:c+l,z:h},s)&&(t.x+=l),Xn(t,{x:t.x,z:h+o},s)&&(t.z+=o)),r||a){const f=Math.atan2(r,a)-t.a;t.a+=Math.atan2(Ye(f),Ht(f))*(1-Math.exp(-e*22))}this.speed=Math.hypot(t.x-c,t.z-h)/e,this.s.drive&&this.speed>.25&&this.sound("motor")}harvest(){if(this.time-this.lastCut>Fv&&(this.combo=0),this.near&&this.near!=="wheat")return;const e=this.radius(),t=this.p,n=this.time;let s=0,r=!1;for(const a of pn){if(a.ready>n||Math.abs(a.x-t.x)>e||Math.abs(a.z-t.z)>e||!this.open(a.field))continue;r=!0;const A=tu(a,n,this.s);s+=A;for(let l=0;l<A;l++)this.fling(a,"grain",.8);this.pop(a,"grain",5)}r&&(this.swing||(this.swing=.25),this.combo+=s,this.lastCut=n,this.s.inv.grain+=s,this.sound("cut"),s&&this.sound("pickup"))}currentPad(){return Er.find(e=>PA(this.p,et[e])&&this.active(e))??null}transferBatch(e,t,n){if(!e)return 0;const s=Math.max(1,Math.min(36,Math.ceil((n-this.elapsed)/t)));return this.next=this.elapsed+t,Math.ceil(e/s)}exchange(e){const{p:t,s:n}=this,{inv:s,bins:r}=n,a=this.currentPad();if(a!==this.waitingForEntry&&(this.waitingForEntry=null),a!==this.near&&(this.paidHere=null),(a!==this.near||this.path.length)&&(this.elapsed=0,this.next=0,this.near=a),!a||this.path.length||a===this.waitingForEntry)return;if(a!=="cash"&&(this.steering||this.speed>.32)){this.elapsed=this.next=0;return}if(this.target==="ground"&&a!=="cash"||(this.elapsed+=e,this.elapsed+1e-8<this.next))return;const A=vs(et[a]);if(ma(a)){if(this.paidHere===a||this.elapsed<.45||!s.coin)return;const l=Math.min(s.coin,this.remaining(a),Math.max(1,Math.ceil(this.price(a)/62)));if(s.coin-=l,n.paid[a]+=l,this.next=this.elapsed+.036,this.fling(t,"coin",1.48,et[a],.08),this.sound("coin",n.paid[a]%20),!this.remaining(a)){this.paidHere=a;const o=this.label(a);if(lr(a))this.builtAt[a]=this.time,(a==="coop"||a==="bake")&&(n.level[a]=1),this.waitingForEntry=this.currentPad();else if(n.paid[a]=0,ws(a)){const c=An[a].site;n.level[c]++,this.builtAt[c]=this.time}else n.staff.push(el(a,this.count(a)));this.pop(et[a],"coin",48),this.sound("build"),this.tell(a==="land"?"河东农场已解锁 · 码头开张":o+(nr(a)?" 已到岗":ws(a)?" 级扩建完成":"已解锁")),this.save()}return}if(!(this.elapsed<.09)){if(a==="wheat"){if(this.speed<.3&&this.elapsed>.3){const l=[-3.21,0,-6.42,3.21,-9.63,6.42,-12.84,9.63],o=15.8-t.x,c=this.radius();let h=0,f=null;for(const u of l){const g=u-t.z;let m=0,d=0;for(const p of pn){if(p.field)continue;const x=p.x-t.x,P=p.z-t.z;Math.abs(x)<=c&&Math.abs(P)<=c||x<-c||x>o+c||P<Math.min(0,g)-c||P>Math.max(0,g)+c||Math.abs(x*g-P*o)>c*(Math.abs(g)+o)||(d++,p.ready<=this.time&&m++)}if(m>h&&(h=m,f={x:15.8,z:u}),m&&m>=d*.93)break}f??=this.cropTarget(),f?this.go(f):(this.tell("麦子正在生长"),this.next=this.elapsed+3)}return}if(a==="ship")return Rv(this);if(a==="cash"||a==="portCash"){const l=a==="cash"?n:n.port;if(!l.due)return;const o=this.transferBatch(l.due,1/30,1.85);l.due-=o,s.coin+=o,this.time-this.lastCash>1&&(this.collected=0),this.collected+=o,this.lastCash=this.time,this.fling(A,"coin",Math.min(4.5,.18+l.due*.16)),l.due||this.pop(t,"coin",Math.min(this.collected,22),1.55),this.sound("coin",s.coin%20)}else if(BA(a)){if(this.elapsed<.16)return;const l=Mr[a],o=this.transferBatch(s[l],1/30,2.15);o&&(n.stock[l]+=o,s[l]-=o,this.fling(t,l,1.3,Fn[lt.indexOf(l)],Math.min(5,.9+n.stock[l]*Xi[l])),this.sound("pickup"))}else if(ir(a)||Oi(a)){if(this.elapsed<.16)return;const l=ir(a),o=l?EA[a]:pa[a],c=this.orderPickup[0]===a,h=c?Math.max(0,jt(n.port,o)-s[o]):this.supplyStop===a?Rc(this,a):1/0,f=l?s[o]:Math.min(n.hub[o],h),u=this.transferBatch(f,1/30,2.15),g=l?u:-u;if(s[o]-=g,n.hub[o]+=g,c&&f===u){const d=this.orderPickup.slice(1);if(this.stopOrderPickup(),!this.prepareOrder(d)){const p=lt.every(x=>s[x]>=jt(n.port,x));this.tell(p?"备货完成 · 点小船前往码头":"已取出可用的货物")}}if(this.supplyStop===a&&f===u&&this.stopOrderPickup(),!g)return;!l&&o==="grain"&&(this.lastWithdrawal=this.time);const m=Math.min(5,.27+n.hub[o]*Xi[o]);l?this.fling(t,o,1.2,cn[o],m):this.fling(cn[o],o,m),this.sound("pickup")}else{const l=wo[a]||Uc[a],o=!!wo[a],c=this.supplyStop===a?Rc(this,a):1/0,h=Math.min(c,o?s[l]:r[a]);if((!c||o&&!h&&this.supplyStop===a)&&this.stopOrderPickup(),!h)return;const f=o?this.transferBatch(h,1/15,3.2):-this.transferBatch(h,1/30,2.15);s[l]-=f,r[a]+=f,this.supplyStop===a&&(Math.abs(f)===c||o&&!s[l])&&this.stopOrderPickup();const u=Math.min(5,.16+r[a]*Xi[l]);o?this.fling(t,l,1.31,A,u):this.fling(A,l,u),this.sound("pickup")}}}production(e){const{s:t}=this,n=t.bins,s=120/(An.coopPlus.rate[t.level.coop-1]||0),r=60/(An.bakePlus.rate[t.level.bake-1]||0);n.feed>0&&(t.eggTime+=e,t.eggTime>=s&&(t.eggTime-=s,n.feed--,n.eggs+=2,It(this.p,et.eggs)<11&&(this.fling(et.feed,"egg",1.1,vs(et.eggs),Math.min(6,n.eggs*.26)),this.sound("egg")))),n.flour&&n.mix>=2&&(t.bakeTime+=e,t.bakeTime>=r&&(t.bakeTime-=r,n.flour--,n.mix-=2,n.pies++,It(this.p,et.pies)<11&&(this.fling({x:9,z:-22},"pie",1,vs(et.pies),Math.min(6,n.pies*.19)),this.sound("pie"))));for(const[a,A]of lt.entries()){if(this.time-this.saleTime[a]<this.laneSeconds(a)||!t.stock[A])continue;const l=Math.min(this.pending(a),t.stock[A]);t.stock[A]-=l,t.delivered[a]+=l,It(this.p,et.stock)<13&&this.fling(Fn[a],A,1.14,{...Fn[a],z:4.3},1),this.pending(a)===0&&(t.due+=t.delivered[a]*au[A],t.orders[a]++,t.delivered[a]=0,this.saleTime[a]=this.time,It(this.p,et.stock)<13&&(this.fling({...Fn[a],z:4.4},"coin",1.03,Ic,Math.min(6,.16*t.due)),this.sound("coin",a*4)))}}laneSeconds(e){const t=Math.max(0,(e===2?this.s.level.bake:this.s.level.coop)-1);return Math.max(.68,(1.39+e*.29)/(1+t*(e===0?.15:.34)))}tick(e){this.time+=e,Tv(this,e),this.swing=Math.max(0,this.swing-e),this.move(e),this.harvest(),this.exchange(e),this.production(e),Sv(this,e)}}const cr="#381f24",ra="#2187cc",Au="#ffb514",yr="#ffdc42",Mo="#ffbb81",Eo="#66321d";function tl(i,e=yt,t=!0){const n=He(i),s=He(n);j(s,e,0,.741,0,.651,.673,.504,.2),j(s,ra,0,.606,0,.647,.41,.51,.127),j(s,ra,0,.79,.26,.47,.217,.05,.042);for(const A of[-1,1])j(s,ra,A*.203,.919,.225,.093,.301,.113,.023).rotation.z=-A*.15,Se(s,yr,A*.193,.858,.296,.085);Se(s,Mo,0,1.338,.07,.882,.867,.862,16),Se(s,Eo,0,1.456,-.054,.969,.897,.913,14);for(const A of[-1,1])Se(s,Mo,A*.425,1.319,.067,.213,.237,.164),Se(s,Eo,A*.365,1.551,.263,.219,.352,.252),Se(s,cr,A*.172,1.376,.461,.092,.151,.067),Se(s,"#fff",A*.172-.009,1.412,.491,.031),Se(s,"#ff8559",A*.262,1.267,.39,.161,.079,.05);Se(s,Eo,-.061,1.716,.292,.617,.298,.386).rotation.z=.37,Se(s,"#f59555",0,1.296,.495,.129,.096,.097);for(let A=-1;A<2;A++)Se(s,cr,A*.042,1.198+.019*Math.abs(A),.454,.058,.028,.043);if(t){const A=He(s,0,1.78,0);A.rotation.x=-.235,Le(A,"#e78918",0,-.066,0,.767,.084,.829,28),Le(A,"#ffcc47",0,.012,0,.828,.091,.78,28),Le(A,Au,0,.223,0,.554,.401,.45,22),Se(A,"#ffcd43",0,.391,0,.925,.214,.918,22),Le(A,"#da3221",0,.134,0,.565,.163,.531,24);for(let l=0;l<20;l++){const o=l*je/10;Se(A,"#efa927",Ye(o)*.678,.064,Ht(o)*.678,.037,.01,.098,5).rotation.y=o}for(let l=0;l<2;l++)Se(A,l?"#84c532":"#54a536",.509+l*.105,.336,.211,.14,.49,.098).rotation.z=-.21-l*.65;j(s,Dn,0,.72,-.359,.728,.716,.304,.078),j(s,qt,0,.731,-.407,.75,.517,.306,.063)}ut(s);const r=[],a=[];for(const A of[-1,1]){const l=He(n,.176*A,.551,0);r.push(l),Le(l,ra,0,-.153,0,.157,.304),j(l,Dn,0,-.401,.061,.31,.29,.408,.093),j(l,cr,0,-.515,.061,.327,.084,.424,.035),ut(l);const o=He(n,A*.37,.956,0);a.push(o),Se(o,e,A*.05,-.077,0,.27,.371,.327),Se(o,Mo,A*.095,-.304,.097,.237,.331,.246),ut(o)}return{h:n,arms:a,walk:(A,l,o)=>{s.position.y=Math.abs(Ye(A))*.084*l;for(let c=0;c<2;c++){const h=Ye(A)*(c?1:-1)*l;r[c].rotation.x=.724*h,a[c].rotation.x=-.582*h-.26}a[0].rotation.y=-o*1.957,a[0].rotation.x-=o*.34}}}function SA(i,e=0,t=!1){const n=He(i);yn(n,Dn,-.042,-.352,-.033,-.469,-.287,.37,.101);const s=new yf([new F(-.44,-.29,.35),new F(-.78,-.245,.39),new F(-.989,-.239,.67),new F(-.921,-.216,.968)]),r=vn(n,new Ut(new KA(s,10,.074+e*.014,6,!1),new Br({color:["#e8faff","#8ec7e9","#ffcb17","#ffe141"][e]})));return r.scale.y=.62,r.position.y=-.1,e>0&&Le(n,e===1?"#415974":"#e54b22",-.43,-.27,.36,.14,.14),ut(n),n.scale.setScalar([1,1.17,1.36,1.21][e]),t&&(n.scale.x*=-1),n}function zv(i){const e=He(i);yn(e,Dn,-.06,-.29,0,-.53,-.56,1.28,.121),j(e,"#ef4233",-.36,-.4,.87,.44,.36,.59,.09),j(e,yr,-.36,-.38,.88,.45,.135,.25,.038),ut(e);const t=He(e,-.53,-.55,1.28);Le(t,"#c3dede",0,0,0,.51,.097),Le(t,yt,0,.065,0,.3,.112);for(let n=0;n<10;n++){const s=n*je/5;j(t,vt,Ye(s)*.51,0,Ht(s)*.51,.13,.084,.19).rotation.y=s+.5}return ut(t),{handle:e,disk:t}}function Hv(){const i=He(Ve);j(i,yt,0,.581,0,1.514,.77,2.01,.166),j(i,"#bc3523",0,.952,-.656,1.56,.564,.846,.12),j(i,cr,0,1.116,.573,1.217,.503,.483,.091);for(const e of[-1,1]){for(const t of[-.71,.635]){const n=t>0?.469:.341;Le(i,cr,e*.79,n,t,n,.355).rotation.z=je/2,Le(i,Au,e*.984,n,t,n*.604,.085).rotation.z=je/2}yn(i,yt,e*.621,.528,.956,e*1.566,.594,1.47,.24),j(i,yt,e*1.531,.487,1.483,.24,.778,1.056,.119),Se(i,vt,e*.48,.963,1.024,.25)}Le(i,"#e78b0e",0,.486,1.573,.283,3.027).rotation.z=je/2;for(let e=-8;e<=8;e++)Le(i,yr,e*.176,.37,1.884,.104,.699,0,5).rotation.x=je/2;return ut(i),i}function Ov(){const i=He(Ve),e=tl(i),t=Hv(),n=zv(e.arms[0]),s=[0,1,2,3].map(c=>SA(e.arms[0],c)),r=SA(e.arms[1],3,!0);i.scale.setScalar(1.09);const a=fi(Ve,0,0,1.92,1.51),A=vn(Ve,new Ut(new WA(.779,.84,56),new _r({color:16776132,transparent:!0,opacity:.87})));A.rotation.x=-je/2;let l=0;return(c,h,f,u,g,m,d)=>{i.position.set(c.x,m?.81:0,c.z),i.rotation.y=h,l+=f*u*2.71,e.walk(l,m?0:Math.min(1,f/4),g),s.forEach((p,x)=>p.visible=d===x),r.visible=d===3,e.arms[1].rotation.y=r.visible?g*1.85:0,n.handle.visible=d===4,n.handle.visible&&(e.arms[0].rotation.x=-.04,e.arms[0].rotation.y=.35-g*.86,n.disk.rotation.y+=u*(g?26:6)),t.visible=m,t.rotation.y=h,t.position.set(c.x,0,c.z),a.position.set(c.x,.04,c.z),A.position.set(c.x,.044,c.z),A.visible=!m}}function Gv(){const i=["#2987bd","#b46ddd","#e88728","#1cb491","#f15364","#77b533"],e=Array.from({length:12},(t,n)=>{const s=He(Ve),r=tl(s,i[(n*5+Math.floor(n/3))%6],!1);s.scale.setScalar(.71);const a=He(r.h,0,1.723,0);return n%2?Se(a,Dn,0,.207,-.23,.524):(Se(a,i[n%6],0,.08,0,1.04,.61,.99),Se(a,i[n%6],0,.012,.414,.88,.103,.75)),ut(a),{root:s,h:r,shadow:fi(Ve,0,0,1.05)}});return t=>{e.forEach(({root:n,h:s,shadow:r},a)=>{const A=a%3,l=t.time-t.saleTime[A],o=un(l/.65,0,1);let c=(Math.floor(a/3)+4-t.s.orders[A]%4)%4;const h=c===3&&o<1,f=h?4.32+4*o:4.32+(c+1-o)*1.39,u=Fn[A].x+(h?1.6*o:0);n.position.set(u,0,f),n.rotation.y=h?.35:je+Ye(a+t.time)*.19;const g=h?1-o*o:1;n.scale.setScalar(.71*g),r.position.set(u,.027,f),s.walk(t.time*11+a,o<1?.95:.042,0)})}}function nl(i){const e=new dn;if(i==="grain"){for(let t=-1;t<=1;t++)Le(e,t?"#ffb20b":"#ffdd25",0,.078,t*.147,.097,.73,.108,6).rotation.z=je/2,Se(e,yr,.374,.082,t*.144,.303,.184,.157,6);j(e,"#e3581f",0,.084,0,.117,.21,.496)}else if(i==="egg"){j(e,"#9cd6e5",0,.035,0,.68,.093,.541);for(let t=0;t<6;t++)Se(e,vt,(t%3-1)*.211,.129,t<3?.131:-.131,.219,.279,.227,7)}else if(i==="pie"){Le(e,"#b94f1d",0,.041,0,.321,.11,.41),Le(e,"#ffb534",0,.129,0,.397,.089,.367);for(let t=-1;t<2;t++)j(e,"#bf5a16",t*.153,.18,0,.055,.013,.379).rotation.y=.43}else j(e,"#0c823c",0,.076,0,.807,.151,.49),j(e,"#77da45",0,.085,0,.813,.091,.498),j(e,"#23b744",0,.149,0,.811,.024,.497),j(e,"#bbef63",0,.16,0,.724,.009,.401),j(e,"#20b944",0,.165,0,.669,.004,.347),Le(e,"#baff69",0,.17,0,.133,.012),j(e,"#fff098",-.223,.084,0,.105,.172,.506);return ut(e)}function kv(){const i=eu(323),e=["grain","egg","pie","coin"],t=e.map(u=>Pn(nl(u),2200,!1)),n=t.map((u,g)=>{const m=Pn(u,2200,!1),d=u.material.clone();return d.transparent=!0,d.opacity=g===3?.026:.065,d.depthWrite=!1,m.material=d,m.renderOrder=3,m}),s=e.map(u=>Pn(Se(new dn,{grain:yr,egg:vt,pie:"#ff8133",coin:"#8aff5a"}[u],0,0,0,1,1,1,5),520,!1)),r=j(Ve,"#a45728",0,0,0,1,.12,.64),a=j(Ve,"#f5b456",0,0,0,1,.094,.064),A=[],l=[];let o=0;function c(u,g,m=8,d=.8){for(let p=0;p<m&&A.length<420;p++)A.push({x:u.x,y:d,z:u.z,u:(i()-.5)*4,v:1.4+i()*3,w:(i()-.5)*4,life:.36+i()*.35,k:e.indexOf(g)})}function h(u,g,m=1,d,p){if(l.length>=96)return;const x=g==="coin"&&!d?Math.sin(++o*2.4)*.95:0;l.push({x:u.x,z:u.z,k:e.indexOf(g),age:0,y:m,arc:x,to:d,endY:p})}function f(u,g,m,d,p,x,P,M,_){for(const y of[...t,...n,...s])y.count=0;const S=Er.filter(y=>M.active(y)).map(y=>et[y]),v=P?1.59:.72,C=(y,I,K,b,z,N)=>{if(!z||Math.abs(u.x-I)>36||Math.abs(b-u.z)>30)return;const X=23+Math.max(0,b-u.z),J=Xi[e[y]],Ae=Math.min(1,g/3),Re=S.filter(H=>Math.abs(H.x-I)<(H.w??1.94)/2+.75&&H.z<=b+1.3);for(let H=0;H<z&&H*J+K<X;H++){const ie=N?Math.min(H,42)*(.002+.009*Ae)*Ye(p*4.5-H*.074):0,ue=I+ie,be=K+H*J,ae=b-(be+J*.5)*_,_e=!N&&b>u.z-.3&&Math.abs(ue-u.x)<1.12&&ae<u.z+.45&&ae>u.z-(P?3.93:3.16),wt=Re.some(Ue=>Math.abs(ue-Ue.x)<(Ue.w??1.94)/2+.16&&Math.abs(ae-Ue.z)<(Ue.d??1.93)/2+.26);Cn(_e||wt?n[y]:t[y],ue,be,b,.977,Ye(H*2)*.047,1)}};for(const y of M.piles())C(e.indexOf(y.k),y.x,y.y,y.z,y.count,!1);const Q=u.x-.13*Ye(m),T=u.z-.42-.24*Ht(m),R=[-.78,.78,-1.58,1.58],O=[Q,Q,Q,Q];let W=0;for(let y=0;y<4;y++){const I=x[e[y]];I&&(O[y]=Q+R[W++],C(y,O[y],v,T,I,!0))}if(r.visible=a.visible=W>0,W){const y=R.slice(0,W),I=Math.min(...y,0),K=Math.max(...y,0);r.position.set(Q+(I+K)/2,v-.08,T),r.scale.x=K-I+.84,a.position.copy(r.position),a.position.z+=.324,a.scale.x=r.scale.x}for(let y=l.length-1;y>=0;y--){const I=l[y],K=un(I.age+=d*3.15,0,1),b=K*K,z=Ye(je*K),N=I.to||{x:O[I.k],z:T},X=I.to?I.endY??1.3:v+Math.min(I.k===3?4.5:7,x[e[I.k]]*Xi[e[I.k]]);Cn(t[I.k],I.x+(N.x-I.x)*b+z*I.arc,I.y+z*(1.49+.36*I.arc)+(X-I.y)*K,I.z+(N.z-I.z)*b,.89,K*3,.87,K*2),K>=1&&l.splice(y,1)}for(let y=A.length-1;y>=0;y--){const I=A[y];I.life-=d,I.x+=I.u*d,I.z+=I.w*d,I.v-=10*d,I.y+=I.v*d,I.life<=0||I.y<0?A.splice(y,1):Cn(s[I.k],I.x,I.y,I.z,I.life*.187,p,.304*I.life,y+p*6)}}return{pop:c,fling:h,draw:f}}function Vv(i){const e=He(Ve),t=Ps[i].color,n=tl(e,t,!1),s=fi(Ve,0,0,1.22);e.scale.setScalar(.81);const r=He(e,0,1.76,0);Se(r,t,0,0,0,1.12,.68,1.07),Se(r,t,0,.041,.434,.992,.103,.712),Se(r,vt,0,.152,.47,.26,.25,.07),ut(r),i==="helper"&&SA(n.arms[0]);const a=He(e);return j(a,Bt,0,.66,-.53,i==="baker"?1.53:.92,.16,.64,.05),ut(a),{p:e,npc:n,shadow:s,pack:a}}function Xv(){const i=[],e=lt.map(t=>Pn(nl(t),300,!1));return t=>{for(const n of e)n.count=0;t.s.staff.forEach((n,s)=>{const{p:r,npc:a,shadow:A,pack:l}=i[s]??(i[s]=Vv(n.job));r.position.set(n.x,0,n.z),r.rotation.y=n.a,a.walk(t.time*11+s,n.moving?.92:.02,Ye(je*n.cut/.22)),A.position.set(n.x,.034,n.z),l.visible=!!(n.load.grain||n.load.egg||n.load.pie),lt.forEach((o,c)=>{const h=n.job==="baker"?c===0?-.308:.308:0,f=n.x-.44*Ye(n.a)+h*Ht(n.a),u=n.z-.44*Ht(n.a)-h*Ye(n.a);for(let g=0;g<n.load[o];g++)Cn(e[c],f,.59+g*.69*Xi[o],u,.69,n.a)})})}}const We=eu(120),aa=i=>i[Math.floor(We()*i.length)];function Wv(){const i=Ia(3072,(o,c)=>{o.scale(c/108,c/108),o.translate(40,54),o.fillStyle="#98d84e",o.fillRect(-40,-54,108,108);function h(f,u,g,m,d){o.fillStyle=d,o.beginPath(),o.ellipse(f,u,g,m,0,0,je*2),o.fill()}for(let f=0;f<6500;f++)h(We()*90-29,We()*70-41,.2+We()*1.8,.3+We(),aa(["#c5ef4f44","#50b84530","#ffef7c33"]));o.lineJoin=o.lineCap="round";for(let f=0;f<3;f++)o.lineWidth=4.14-f*.21,o.strokeStyle=["#9aba43","#edb668","#f9ce83"][f],o.stroke(new Path2D("M-9 18 Q-2 9 -1 4 Q0.6 -1 0 -7 L.28 -16 Q0 -20 5 -20 L24 -20 Q25 -11 25 1 M-1 -1 Q-9 -2 -11 -11 L-11 -14 M-11 -12 Q-10 -20 7 -20 M-13 1 L4 1 M-7 2 L-6 6 M-1 -6 Q-5 -9 -3 -19"));for(let f=0;f<13500;f++){const u=We()*62-17,g=We()*44-27,m=.015+We()**4*.092;h(u,g,m,m*.69,aa(["#97552737","#fff6b596","#80a1282a"]))}o.save(),o.translate(-5.5,.36),o.beginPath(),o.roundRect(-4.07,-2.61,8.14,5.22,.43),o.fillStyle="#a55e2e",o.fill(),o.clip();for(let f=0;f<10;f++)for(let u=0;u<4;u++){const g=-5.96+3*u+1.48*(f%2),m=-2.55+f*.51;o.fillStyle=f%2?"#f1ad61":"#efb76c",o.fillRect(g,m,2.976,.484);for(let d=0;d<6;d++)h(g+We()*2.9,m+.44*We(),.32*We(),.018,"#9b5d222e")}o.restore();for(const f of Us){o.save(),o.translate(f.x,f.z),o.rotate(-f.a);for(let u=0;u<3;u++){const g=.27-u*.105;o.beginPath(),o.roundRect(-f.w/2-g,-f.d/2-g,f.w+2*g,f.d+2*g,.37),o.fillStyle=["#7da52f","#b26c35","#9e5326"][u],o.fill()}for(let u=0;u<f.nx;u++)o.fillStyle=u%2?"#bc7236":"#c57a39",o.beginPath(),o.roundRect((u/f.nx-.5)*f.w+.035,-f.d/2,f.w/f.nx-.07,f.d,.15),o.fill();for(let u=0;u<f.nx*f.nz*5;u++)h(f.w*(We()-.5),f.d*(We()-.5),We()*.082,.038,aa(["#8f452766","#ffd58460"]));o.restore()}});i.anisotropy=4;for(const[o,c]of[[-7.56,64.88],[47.88,40.24]]){const h=new Ti(c,108),f=h.attributes.uv;for(let g=0;g<4;g++)f.setX(g,(o+40+c*(f.getX(g)-.5))/108);const u=vn(Ve,new Ut(h,new Br({map:i})),o,0,0);u.rotation.x=-je/2,u.receiveShadow=!0}const e=He(Ve),t=He(Ve);j(e,"#38c9de",26.33,-.37,0,2.92,.35,108);for(let o=0;o<13;o++)j(t,o%2?qt:"#e49951",24.46+o*.31,.017,0,.3,.089,2.55);for(const o of[-1.3,1.3]){for(let c=0;c<4;c++)Le(t,Bt,24.53+c*1.2,.38,o,.13,.98);j(t,qt,26.31,.73,o,3.95,.14,.15)}ut(t);const n=He(Ve);for(let o=0;o<115;o++)Se(n,"#a6f4fc",25.19+We()*2.32,-.18,We()*56-32,.09+We()*.46,.032,.055,5);ut(n);function s(o,c,h,f){const u=Math.ceil(Math.hypot(h-o,f-c)/1.65);for(let g=0;g<=u;g++){const m=o+(h-o)*g/u,d=c+(f-c)*g/u;j(e,"#ac5b2b",m,.5,d,.21,1,.21,.035),j(e,"#ffe1a0",m,1,d,.24,.092,.24,.032)}for(let g of[.32,.73])yn(e,"#e29548",o,g,c,h,g,f,.17,.115)}for(const[o,c]of Us.entries()){const h=(g,m,d,p)=>{const x=wr(c,c.a,g,m),P=wr(c,c.a,d,p);s(x.x,x.z,P.x,P.z)},f=c.w/2+.25,u=c.d/2+.3;o===1?h(-f,-u,.55,-u):o?h(-f,-u,f,-u):h(1.9,-u,5.05,-u),h(-f,u,f,u),o&&h(-f,-u,-f,-u+1.54),h(-f,u,-f,u-1.43),o&&h(f,-u,f,u)}s(-16.7,-18.7,-16.85,-11.63),s(-10.5,-6.38,-8.16,-6.78),s(1.98,-7.79,2.21,-4.91),s(1.45,3.8,1.01,7.71),s(-14.6,2.72,-11.6,2.42),s(-1.28,7.81,-3.4,8.51),s(3.87,-22,3.86,-25),s(15.59,-22,15.5,-25);function r(o,c,h,f=0){const u=He(e,o,0,c,We()*6);u.scale.setScalar(h),Le(u,Dn,0,.8,0,.28,1.68,.17,8);for(const m of[-1,1])yn(u,Bt,0,.7,0,.62*m,1.72,0,.21);const g=f?["#488c38","#75b932","#a4d83d"]:["#28874b","#4bb341","#86cd39"];for(let m=0;m<7;m++){let d=m<6?Ye(m*1.05)*.74:0,p=m<6?Ht(m*1.05)*.74:0;Se(u,g[m===6?2:m%2],d,m===6?2.78:1.99+We()*.36,p,m===6?2.28:1.68,1.83,1.77,8)}if(f)for(let m=0;m<12;m++){const d=Ye(m*2.4)*1.5,p=Ht(m*2.4)*1.5,x=1.94+We()*.72;Se(u,yt,d,x,p,.36,.38,.36,8),Se(u,"#b1dc32",d+.07,x+.2,p,.2,.08,.11,6)}fi(Ve,o,c,4*h,3.4*h)}for(let o=0;o<23;o++)r(-20+o*3,-29+We()*1.4,1.12+We()*.41,o%2);for(let o=0;o<15;o++)r(-19,o*3-25,1.14,o%2);for(let o=0;o<20;o++)r(-16+o*3.3,19+We(),1.3,o%2);for(const[o,c,h,f]of[[-12.88,-1.17,.93,1],[-17.45,-4.8,.84,0],[-14.48,-3.66,.96,1],[-10.4,-.9,.77,0],[-15.3,2.35,.94,0],[-14,-19,1.1,1],[-5,-16,1.1,0],[3.41,-24,.9,0],[14.7,-25.9,1,1],[16,-24,1,0],[-4.41,13.4,1.1,1],[18.5,-23,1.2,0],[22.14,-22.6,1.4,1],[28,11.8,1,1],[31.9,-23.25,1,0],[36.4,-23.32,1,1]])r(o,c,h,f);function a(o,c,h){for(let f=0;f<6;f++){const u=(.57+We()*.42)*h;Se(e,aa(["#439539","#7fbd24","#45ad3d","#8eca30"]),o+Ye(f*1.19)*h*.55,u*.3,c+Ht(f*1.19)*h*.42,u,u,u,7)}for(let f=0;f<3;f++)yc(e,o+(.5-We())*h,h*.72,c+(.5-We())*h,.074*h,f?vt:"#ffb627")}for(const[o,c,h]of[[-9.54,-6.39,1.04],[-1.43,-15.28,1.22],[-9.93,-2,1],[-10.83,2.44,1.04],[-1.63,6.22,.74],[-2.64,7.25,1.2],[1.78,-5.41,.83],[2.41,-7.81,.89],[1.25,4.22,.67],[-10.4,-17.73,1.22],[3.47,-21.4,1.11],[15.9,-21.9,1.03],[25,5.7,.8],[-8.37,7.02,1.28]])a(o,c,h);for(let o=0;o<42;o++){const c=We()*17-16.6,h=We()*24-18;if(!(h>-13.22&&h<4||Math.abs(c)<1.85))for(let f=0;f<3;f++)yc(e,c+We()*.57,.122,h+We()*.5,.048+We()*.05,f===1?"#ffc120":vt)}for(let o=0;o<25;o++){let c=o<6?1.77+o*.069:o<11?-9.75+(o-6)*.42:o<17?-1.96-(o-11)*.32:1.24+(o-17)*.07,h=(o<6?-7.04+o*.4:o<11?-6.39:o<17?7.17:3.96+(o-17)*.35)+We()*.41,f=.72+We()*.6;Le(e,"#669520",c,f/2,h,.031,f);for(let u=0;u<8;u++)Se(e,"#ffbd05",c+Ye(u*je/4)*.17,f+Ht(u*je/4)*.17,h,.18,.18,.128,6);Se(e,"#7d3a16",c,f,h+.033,.291,.291,.164,8);for(let u of[-1,1])Se(e,"#74a919",c+.12*u,f*.48,h,.31,.108,.14,6).rotation.z=u*.53}ut(e);const A=He(Ve);for(let o=-1;o<2;o++)Le(A,o?"#669f2f":"#adcf37",o*.06,.087,0,.027,.182,0,4).rotation.z=-o*.42;const l=Pn(ut(A),1400,!1);Ve.remove(A);for(let o=0;o<1360;o++){const c=We()*22-18,h=We()*44-27;Math.abs(c)<2||h>-13.22&&h<5||h>4&&c<-7||Cn(l,c,0,h,.55+We(),We()*6)}return o=>{n.position.z=Ye(o.time*.6)*.62,t.visible=o.owned("land")}}function Yv(){const i=[];for(let o=0;o<3;o++){const c=new dn;for(let h=0;h<6;h++){const f=(h%3-1)*.2+We()*.09-.045,u=(Math.floor(h/3)-.5)*.31+We()*.09-.045,g=.52+We()*.36,m=He(c,f,0,u,We()*je*2);m.rotation.z=(We()-.5)*.42,Le(m,"#f5a32a",0,g/2,0,.027,g,.02,4);for(let p=-1;p<2;p+=2)Le(m,p<0?"#ed8d17":"#ffbe19",p*.062,g*.51,0,.048,.39,0,4).rotation.z=-p*.44;const d=o===0?"#ffac0b":o===1?"#ffcc13":"#ffbb08";Le(m,d,0,g+.077,0,.056,.23,.087,5);for(let p=0;p<3;p++)for(const x of[-1,1])Le(m,p===2?"#ffe456":p===1?"#ffd532":d,.055*x,g+.009+p*.098,0,.057,.147,.034,4).rotation.z=-x*.63;Le(m,o===1?"#ffef80":"#ffe857",0,g+.274,0,.064,.166,.018,4),Le(m,"#ffe259",0,g+.375,0,.014,.121,0,3)}i.push(Pn(ut(c),pn.length,!1))}const e=new dn;for(let o=0;o<6;o++){const c=He(e,Ht(o*2.4)*.19,0,Ye(o*2.4)*.19,o*2.4);c.rotation.z=.14,Le(c,"#ffa620",0,.51,0,.032,1.03,.025,5);for(let h=0;h<4;h++)for(let f of[-1,1])Se(c,h===3?"#fff8a0":"#ff791b",f*.087,.91+h*.134,0,.171,.277,.186,6).rotation.z=-f*.64}const t=Pn(ut(e),64,!1),n=new dn;for(let o=0;o<4;o++){const c=He(n);c.rotation.z=o*je/2,Le(c,"#fffbd0",0,.142,0,.085,.293,0,5)}const s=Pn(ut(n),64,!1),r=new dn;for(let o=0;o<6;o++)Le(r,"#f8ad35",We()*.46-.23,.09,We()*.46-.23,.028,.18,.025,4);const a=Pn(ut(r),pn.length,!1),A=new zs(new F,1.6);let l=-1;return(o,c,h)=>{if(!(o-l<.032)){l=o,a.count=t.count=s.count=0;for(const f of i)f.count=0;for(let f=0;f<pn.length;f++){const u=pn[f];if(!c.open(u.field)||(A.center.set(u.x,.6,u.z),!h.intersectsSphere(A)))continue;const g=u.ready-o,m=un(1-g/9,0,1);if(m<.42&&Cn(a,u.x,0,u.z),m>0){const d=Ye(u.x*1.52+u.z*.8+o*2)*.073+Ht(f*31)*.041;if(u.rare){Cn(t,u.x,0,u.z,1,0,m,d),g<=0&&Cn(s,u.x,1.99+.14*Ye(o*3+f),u.z,.71+.31*Ye(o*4+f),0,.92+.31*Ye(o*4+f),o*2);continue}Cn(i[f*131%37%3],u.x,0,u.z,.78+m*.22,0,m*(.98+.09*Ht(f*34)),d)}}}}}const ln="#fff6de",Fc="#eb3730",Kv="#33667c";function va(i,e,t,n,s,r,a){const A=Math.atan2(n,t),l=Math.hypot(t,n);for(const o of[-1,1]){const c=He(i,0,e+n,0);c.rotation.z=-o*A,j(c,a,o*l/2,-.11,0,l+.1,.25,s+.1,.046);for(let h=0;h<4;h++){j(c,r,o*(h+.56)*l/4,.08-h*.021,0,l/4+.104,.212,s,.073);for(let f=-2;f<=2;f++)j(c,r,o*(h+.56)*l/4,.156-h*.021,f*s/5+h%2*.21,l/4+.051,.082,.055)}j(c,ln,o*l/2,-.021,s/2+.045,l+.2,.21,.164,.052)}j(i,r,0,e+n+.173,0,.39,.27,s+.18,.087)}function ds(i,e,t,n,s){j(i,vt,e,t,n,s,.86,.095),j(i,"#39628a",e,t,n+.06,s*.8,.69,.07),j(i,vt,e,t,n+.1,.066,.8,.049),j(i,vt,e,t,n+.1,s,.061,.05),j(i,Bt,e,t-.5,n+.09,s+.14,.15,.25)}function Gi(i,e,t,n,s){const r=He(i,e,t,n);j(r,Dn,0,.157,0,.77,.314,.67);for(const a of[-1,1])for(let A=0;A<2;A++)j(r,A?qt:Bt,0,.117+A*.203,.35*a,.81,.175,.059),j(r,A?qt:Bt,.375*a,.117+A*.203,0,.056,.175,.66);for(let a=0;a<6;a++){const A=(a%3-1)*.239,l=a<3?-.133:.133,o=a===1?.515:.419;Se(r,s,A,o,l,.263,s===ln?.35:.27,.274,8),s!==ln&&Se(r,wv,A+.03,o+.15,l,.15,.082,.09,6)}}function js(i,e,t,n){const s=He(i,e,.02,t,n);for(let r of[-1,1])Le(s,"#ff8b06",r*.112,.145,0,.03,.24),Se(s,"#ff9011",r*.112,.054,.05,.124,.09,.212),Se(s,"#fff2cf",r*.26,.405,-.04,.208,.341,.44);Se(s,ln,0,.415,0,.64,.591,.746),Se(s,ln,0,.728,.19,.455,.509,.45);for(let r=-1;r<=1;r++)Se(s,yt,0,.958,.173+r*.096,.134,r?.193:.24,.158);for(let r of[-1,1])Se(s,"#3f1b14",r*.135,.763,.369,.068);return Le(s,"#fc8708",0,.719,.45,.11,.177,0,5).rotation.x=je/2,Se(s,yt,0,.62,.404,.104,.153,.116),Se(s,ln,0,.564,-.318,.274,.481,.168).rotation.x=-.62,ut(s),fi(s,0,0,.992,.76),s}function Jv(){const i=He(Ve,Is.x,0,Is.z),e="#119896",t="#41c4ac";j(i,Dn,0,.1,.46,7.14,.2,3.74,.04);for(let n=0;n<14;n++)j(i,n%2?"#f6b660":qt,(n-6.5)*.5,.232,.46,.48,.07,3.7);j(i,Bt,0,1.19,-.87,6.98,2.28,.38);for(const n of[-3.44,-1.17,1.17,3.44]){j(i,Bt,n,1.25,.07,.2,2.33,2.11),j(i,ln,n,1.25,1.12,.22,2.33,.17),j(i,e,n,.51,1.12,.32,.56,.32,.04);for(const s of[-1,1])yn(i,qt,n,1.57,1.02,n+.43*s,2.12,1.02,.135)}for(const n of[-2.34,0,2.34]){j(i,"#654128",n,1.1,-.51,2.17,1.82,.2);for(let s=0;s<5;s++)j(i,s%2?"#d68537":"#e89842",n+(s-2)*.37,.67,.44,.35,.8,.9),j(i,s%2?e:t,n+(s-2)*.424,2.03,1.25,.43,.35,.21,.085);for(const s of[.37,.97])j(i,qt,n,s,.909,1.93,.11,.07);Gi(i,n-.42,1.07,.41,n===0?ln:n<0?"#ffcd29":"#fc8335"),Gi(i,n+.42,1.07,.41,n===0?ln:n<0?"#ffcd29":"#fc8335")}j(i,vt,0,2.28,0,7.25,.26,2.66),va(i,2.34,3.76,1.08,2.99,e,"#075665"),j(i,"#127670",0,2.66,1.44,4.9,.58,.2,.06),j(i,"#106861",0,2.98,1.44,2.48,.43,.18,.04);for(const[n,s,r]of[[.75,1.59,vt],[.64,1.68,"#147870"]])Le(i,r,0,2.96,s,n,.12,n,32).rotation.x=je/2;j(i,"#ffac2b",0,2.94,1.8,.79,.68,.13,.05),j(i,"#ffdf72",0,3.15,1.9,.84,.17,.1),j(i,vt,0,2.94,1.99,.13,.66,.07);for(const n of[-1,1])for(let s=0;s<2;s++)j(i,"#aff4d5",n*(1.37+s*.47),2.68,1.59,.31,.105,.1);return ut(i),i}function qv(i,e){const t=He(Ve,i,0,e);j(t,"#c45231",0,.63,0,1.29,1.27,1.33,.16),j(t,"#ffba69",0,1.18,0,1.33,.2,1.38,.065),Se(t,"#ea7544",0,1.31,0,1.33,.83,1.34),j(t,"#984432",.25,1.81,-.26,.36,.84,.38),j(t,"#ef9143",.25,2.21,-.26,.49,.21,.53,.04),j(t,Dn,0,.58,.69,1,.91,.14,.33),j(t,"#f99f36",0,.23,.74,1.18,.15,.35,.05);for(let n=-1;n<=1;n++)Se(t,n?"#ff731e":"#ffdc45",n*.23,.47,.78,.32,n?.36:.59,.18);return ut(t),t}function jv(){const i=Jv(),e=[[11.71,-22.88],[6.37,-22.87],[13.17,-22.93],[4.9,-22.93],[14.63,-22.88]].map(([d,p])=>qv(d,p)),t=[-15.42,-9.04].map(d=>{const p=He(Ve,d,0,-17.24);return j(p,yt,0,.82,0,1.92,1.58,1.85,.09),va(p,1.62,1.13,.63,2.17,Fc,Bt),ds(p,0,.9,.97,.81),ut(p),p}),n=He(Ve),s=He(Ve,zi.x,0,zi.z,zi.a),r=fi(Ve,zi.x,zi.z,6.66,5.48);j(s,Dn,0,.16,0,4.13,.31,3.11);for(let d=-6;d<=6;d++){const p=2.19+1.26*(1-Math.abs(d)/6.6);j(s,d%2?"#df402c":"#f34e32",d*.302,p/2+.23,0,.297,p,2.92)}for(const d of[-1,1]){for(const x of[-1.46,1.46])j(s,ln,1.91*d,1.31,x,.167,2.28,.177);for(const x of[.44,2.23])j(s,ln,d*1.972,x,0,.093,.126,3.1);const p=He(s,1.979*d,1.43,0,d*je/2);ds(p,0,0,0,1.06);for(const x of[-1.42,1.42])yn(s,vt,d*1.98,.52,x,d*1.98,1.91,x*.48,.105)}va(s,2.24,2.28,1.49,3.56,Fc,"#922d27"),j(s,vt,0,2.241,1.51,3.92,.158,.14),j(s,"#642d21",0,1.19,1.504,2.191,1.92,.074);for(const d of[-1,1])j(s,vt,d*1.1,1.17,1.63,.14,1.98,.13),j(s,yt,d*.94,1.18,1.69,.52,1.85,.13),yn(s,vt,d*.73,.37,1.77,d*1.13,1.95,1.77,.103),ds(s,d*1.54,1.56,1.49,.54);ds(s,0,2.84,1.52,.83),j(s,Bt,0,.149,1.933,1.54,.179,1.03).rotation.x=.19;for(let d=0;d<4;d++)j(s,qt,0,.293-d*.044,1.59+d*.23,1.48,.061,.085);Gi(s,1.704,.03,1.927,ln);for(let d=0;d<3;d++){const p=He(s,-2.42,.36+(d===2?.67:0),d===2?.47:d*1.08,.1);j(p,"#ffb115",0,0,0,.93,.72,1.03,.097);for(let x of[-1,1])j(p,Bt,0,0,x*.31,.95,.75,.056)}const a=[js(Ve,-14,-13.65,.7),js(Ve,-10.33,-13.7,1.73),js(Ve,-12.3,-13.52,-.4),js(Ve,-9.38,-15.01,.42)];for(const[d,p]of[[-15.32,-13.67],[-11.32,-13.63],[-8.53,-13.87],[-13.19,-13.42],[-14.84,-14.48],[-15.86,-14.69],[-8.34,-15.17],[-9.46,-13.43],[-16.31,-13.4],[-16.28,-15.69],[-8.87,-15.97],[-7.68,-14.2]])a.push(js(Ve,d,p,0));const A=He(Ve,ai.x,0,ai.z,ai.a),l=fi(Ve,ai.x,ai.z,6.54,5);j(A,"#f4aa56",0,1,0,3.56,2,2.92),j(A,vt,0,1.77,0,3.63,.32,2.94);for(let d=-5;d<=5;d++)j(A,vt,d*.307,2.023+(5-Math.abs(d))*.082,0,.311,(5-Math.abs(d))*.165+.21,2.85);va(A,1.993,2.142,1.128,3.38,"#209ca0",Kv),j(A,"#a74630",1.14,2.6,-.58,.611,2.137,.653),j(A,"#e6844c",1.14,3.728,-.58,.806,.286,.801),j(A,vt,0,.625,1.553,1.89,1.23,.462,.24);for(const d of[-1,1])ds(A,1.319*d,1.19,1.482,.61);for(let d=-4;d<5;d++){const p=d*.37;j(A,d%2?"#c6552d":"#e77740",.75*Ye(p),.549+.72*Ht(p),1.772,.295,.379,.26,.047).rotation.z=-p}j(A,"#522e2a",0,.533,1.795,1.226,1.162,.17,.417),j(A,Dn,0,.248,1.884,1.93,.203,.601,.057);for(let d=-1;d<2;d++)Se(A,d?"#ff9012":"#ffcd14",d*.235,.493,1.949,.298,d?.319:.568,.218);Se(A,"#b0541c",0,2.48,1.72,1.31,.842,.324),Se(A,"#ffb833",0,2.515,1.8,1.23,.769,.351);for(let d=-1;d<2;d++)Se(A,vt,d*.307,2.614,1.973,.085,.373,.066).rotation.z=-.42;Gi(A,-1.409,.034,1.975,"#ff9d16");const o=wr(ai,ai.a,1.14,-.58),c=Array.from({length:5},()=>Se(Ve,ln,0,0,0,1,1,1,8)),h=He(n,Hi.x,0,Hi.z,Hi.a);fi(Ve,Hi.x,Hi.z,5.9,4.02),j(h,Dn,0,.138,0,3.92,.271,2.36,.1);for(let d=0;d<14;d++)j(h,d%2?"#dc873c":"#ed9747",(d-6.5)*.28,.289,0,.267,.12,2.329);for(const d of[-1.695,1.695])for(const p of[-.879,.879])j(h,Bt,d,1.351,p,.165,2.51,.165),j(h,qt,d,.574,p,.222,.573,.225);j(h,Bt,0,.683,.677,3.52,.778,.78);for(let d=-5;d<=5;d++)j(h,qt,d*.31,.692,1.076,.286,.657,.09);j(h,"#98512a",0,1.092,.672,3.83,.135,1,.047);for(let d=-1;d<=1;d++)Gi(h,d*1.08,1.16,.673,[yt,"#ffb300","#75b835"][d+1]);for(let d=-4;d<=4;d++){const p=d*.448,x=d%2?ln:"#fc4133";for(const P of[-1,1])j(h,x,p,2.813,P*.717,.457,.178,1.714,.051).rotation.x=P*.516;j(h,x,p,2.314,1.432,.457,.312,.154,.052),Se(h,x,p,2.188,1.432,.461,.38,.16)}j(h,Bt,0,3.216,0,4.223,.148,.156,.071);for(const d of[-1,1])Se(h,"#ffb619",d*2.089,3.24,0,.286);Gi(h,2.255,.026,.642,yt),Gi(h,-2.19,.026,.99,"#ffc426");for(let d=0;d<3;d++)j(h,"#62a644",-1.25,1.297+d*.113,1,.66,.117,.442,.03);const f=He(n,-6,0,-20,-.4);Le(f,vt,0,1.948,0,1.26,3.89,.842),Le(f,yt,0,4.39,0,1.26,1.48,0),Le(f,Bt,0,3.738,0,1.17,.186),ds(f,0,1.326,1.094,.726);const u=wr({x:-6,z:-20},-.4,0,1.32),g=He(Ve,u.x,3.431,u.z,-.4);for(let d=0;d<4;d++){const p=He(g);p.rotation.z=d*je/2,j(p,Bt,0,1.31,0,.142,2.694,.131),j(p,ln,.297,1.731,0,.478,1.889,.095),j(p,yt,.297,2.439,0,.49,.175,.126)}Se(g,Bt,0,0,.068,.592),Se(g,"#ffc92c",0,0,.33,.31),ut(g),ut(n),ut(s),ut(A);const m=He(Ve,-5.45,0,2.65);j(m,Bt,0,.41,0,5.38,.82,.92,.064);for(let d=-9;d<=9;d++)j(m,d%2?qt:"#d48038",d*.275,.42,.45,.249,.73,.09);j(m,"#5caec9",0,.86,0,5.58,.2,1.06,.073);for(const d of[-1,1])j(m,vt,.833*d,.968,0,.079,.03,.95);return ut(m),fi(Ve,-5.45,2.65,7.03,2.18),d=>{const p=d.time;i.visible=d.owned("hub");const x=d.s.level;t.forEach((P,M)=>P.visible=x.coop>=2+M*2),e.forEach((P,M)=>P.visible=M+1<(An.bakePlus.units[x.bake-1]??0)),r.visible=s.visible=d.owned("coop"),l.visible=A.visible=d.owned("bake");for(const[P,M]of[[i,"hub"],[s,"coop"],[A,"bake"]]){const _=Math.min(1,(p-(d.builtAt[M]??-3))*1.37);P.scale.setScalar(.01+.99*_+Math.sin(Math.PI*_)*.43)}a.forEach((P,M)=>P.visible=M<(An.coopPlus.units[x.coop-1]??0));for(const P of c)P.visible=A.visible;c.forEach((P,M)=>{const _=(p*.27+M*.2)%1;P.position.set(o.x+_*_*1.53,3.76+_*2.5,o.z),P.scale.setScalar(Ye(_*je)*.466+.021),P.castShadow=!1}),g.rotation.z=-p*.59,a.forEach((P,M)=>{P.rotation.y=Ye(M*5.1+p*.84)*1.31,P.rotation.x=Math.max(0,Ye(p*4.6+M*2))**5*.76,P.position.y=.027+Math.max(0,Ht(p*3+M))**14*.121})}}const sr="#147697",fn="#164461",Si="#ffba22",fr="#fffbea";function bA(i,e,t,n,s,r=0){const a=He(i,e,t,n,r);for(let A=0;A<8;A++){const l=vn(a,new Ut(new Ta(s,s*.32,6,5,je/4),br(A%2?fr:yt)));l.rotation.z=A*je/4}}function Zv(i){const e=He(i,21.73,0,sn.z-.52);j(e,Bt,0,-.075,0,6.68,.18,4.94,.045);for(let l=0;l<14;l++){j(e,l%3===0?"#eda862":"#ffc47a",-3.05+l*.47,-.016,0,.458,.09,4.84,.028);for(const o of[-1,1])Le(e,"#b0734b",-3.05+l*.47,.03,2.21*o,.038,.018)}for(const l of[-2.24,2.24])for(const o of[-3.17,3.17]){Le(e,Bt,o,.14,l,.154,.88,.161),Le(e,vt,o,.59,l,.173,.078);for(const c of[.25,.34])Le(e,"#dfaa5d",o,c,l,.175,.084)}for(const l of[-1.7,.42,2.52])Le(e,Bt,l,.37,-2.29,.101,.8),Le(e,vt,l,.76,-2.29,.12,.074),l<1&&(yn(e,Bt,l,.52,-2.29,l+2.1,.52,-2.29,.11),yn(e,qt,l,.25,-2.29,l+2.1,.25,-2.29,.095));bA(e,.43,.6,-2.19,.39);for(const[l,o]of[[-2.6,-.85],[-2.41,.07],[-2.95,.85]]){Le(e,"#c97832",l,.4,o,.35,.75,.36);for(const c of[.21,.62])Le(e,fn,l,c,o,.37,.083);Le(e,qt,l,.79,o,.326,.039)}ut(e);const t=He(i,Sa.x,0,Sa.z);Le(t,fn,0,.17,0,1.02,.34,.96);for(let l=0;l<4;l++)Le(t,l%2?yt:vt,0,.66+l*.64,0,.92-l*.112,.65,.808-l*.112);for(const l of[0,je/2,je,-je/2]){const o=He(t,0,0,0,l);j(o,fn,0,1.7,.674,.22,.38,.08,.035)}j(t,Bt,0,.68,.864,.54,.94,.12,.1),Se(t,Si,.145,.7,.95,.11),Le(t,fn,0,2.97,0,.84,.16),Le(t,vt,0,3.07,0,.75,.09);for(let l=0;l<6;l++)Le(t,fn,Ye(l*je/3)*.53,3.49,Ht(l*je/3)*.53,.048,.91);Le(t,yt,0,4.1,0,.85,.5,.15),Se(t,Si,0,4.43,0,.27),ut(t);const n=Le(t,"#92d5e1",0,3.5,0,.5,.8),s=new Br({color:"#fff79c",emissive:"#ffd450"}),r=He(t,0,3.51,0);for(const l of[-1,1]){const o=Se(r,fr,l*.55,0,0,.2,.59,.27);o.material=s}const a=He(i,20.03,0,sn.z-2.81),A=l=>2.3-.42*Ye(l*je);Le(a,Bt,4.23,1.17,0,.078,2.36),Se(a,Si,4.23,2.4,0,.22);for(let l=0;l<9;l++){const o=4.23*l/9;yn(a,fn,o,A(l/9),0,o+.47,A((l+1)/9),0,.032);const c=Le(a,[yt,Si,sr][l%3],o+.235,A((l+.5)/9)-.22,0,.008,.42,.231,4);c.scale.z*=.13,c.rotation.z=(A((l+1)/9)-A(l/9))*2}return ut(a),l=>{const o=l.s.port.voyages;a.visible=o>=1,a.rotation.x=Ye(l.time*2.4)*.028;const c=o>=Vi;n.material=c?s:br("#92d5e1"),r.visible=c,r.rotation.y=l.time*2.9}}function Zs(i,e,t,n,s){const r=new Uf;r.moveTo(-.87,-2.37),r.lineTo(.87,-2.37),r.quadraticCurveTo(1.06,-2.36,1.06,-2.08),r.lineTo(1.06,1.4),r.quadraticCurveTo(1,2.16,0,2.83),r.quadraticCurveTo(-1,2.16,-1.06,1.4),r.lineTo(-1.06,-2.08),r.quadraticCurveTo(-1.06,-2.36,-.87,-2.37);const a=vn(i,new Ut(new XA(r,{depth:n,bevelEnabled:!0,bevelSize:.035,bevelThickness:.03,bevelSegments:2,curveSegments:5}),br(e)),0,t,0);a.rotation.x=-je/2,a.scale.set(s,s,1)}function $v(i){const e=He(i,sn.x,0,sn.z),t=He(e);Zs(t,fn,-.34,.43,.94),Zs(t,yt,.08,.15,1),Zs(t,fr,.23,.085,1),Zs(t,sr,.32,.135,1.02),Zs(t,qt,.46,.04,.93);for(let o=0;o<8;o++)j(t,o%2?"#e49c50":"#efb869",0,.52,-.29+o*.33,1.88,.06,.315);for(const o of[-1,1]){j(t,sr,o*1.02,.59,.65,.083,.24,3.37);for(let c=0;c<4;c++)Le(t,fn,o*1.03,.79,-1.36+c*1.1,.053,.41);j(t,vt,o*1.03,1,.29,.069,.078,3.51);for(const c of[-.22,1.55]){const h=vn(t,new Ut(new Ta(.215,.073,6,12),br(fn)),o*1.098,.37,c);h.rotation.y=je/2}}j(t,sr,0,.62,2.29,2,.29,.09),bA(t,0,.49,2.42,.255);for(const o of[-1,1])j(t,yt,o*.66,.56,2.382,.31,.2,.12,.03),j(t,vt,o*.66,.56,2.455,.095,.2,.02),yn(t,vt,o*.91,.71,-1.73,0,.71,-2.61,.065);j(t,fr,0,1.05,-1.18,1.7,1.04,1.31,.125),j(t,sr,0,.78,-1.16,1.76,.17,1.36,.062);for(const o of[-1,1]){for(const c of[-.385,.385])j(t,fn,c,1.24,-1.17+o*.638,.64,.458,.092,.048),j(t,"#69d7df",c,1.28,-1.17+o*.675,.554,.289,.062,.038);j(t,fn,o*.842,1.237,-1.16,.082,.46,.84,.052),j(t,"#71d9eb",o*.885,1.28,-1.16,.053,.33,.72,.025),bA(t,o*.966,.875,-1.09,.233,o*je/2)}j(t,yt,0,1.61,-1.18,1.99,.19,1.55,.075),j(t,Si,0,1.537,-1.18,2.024,.056,1.59,.023),Le(t,fn,-.36,1.95,-1.09,.188,.56),Le(t,yt,-.36,2.08,-1.09,.205,.161),Le(t,fn,-.36,2.24,-1.09,.238,.091),Le(t,fr,.46,2.06,-1.28,.048,.9),Se(t,Si,.46,2.54,-1.28,.179),Le(t,fn,0,.72,-2.26,.09,.41),Le(t,vt,0,.92,-2.26,.143,.074),ut(t);const n=He(e,.47,2.315,-1.28);j(n,yt,.26,0,0,.52,.285,.05),Se(n,Si,.22,0,.026,.16,.16,.035),ut(n);const s=He(e);for(const o of[-1,1])j(s,Si,o,.87,-.01,.06,.052,3.75),Se(s,o>0?"#87f487":"#ff615a",o*.81,1.79,-1.22,.219);ut(s);const r=He(i),a=Pn(Se(new dn,"#d0fffb",0,0,0,1,1,1,6),36,!1,r),A=Pn(Se(new dn,"#f9faec",0,0,0,1,1,1,6),6,!1,e),l=lt.map(o=>Pn(nl(o),120,!1,e));return o=>{const c=o.time,{sailing:h,loaded:f,voyages:u}=o.s.port,g=h?Zt[h.id].seconds-h.left:0,m=h?Math.min(g,h.left):0,d=!!h&&g<h.left,p=Math.max(0,m-.35),x=p<1?2.4*p**2:4.8*(p-.5),P=un(p,0,1);if(e.visible=r.visible=x<25,!e.visible)return;e.position.set(sn.x+Ye(c*1.2)*.035,.035*Ye(c*2.1),sn.z-x),e.rotation.z=Ye(c*1.85)*.021,e.rotation.x=.014*Ye(1.37*c)+(d?-.029:.023)*P,n.rotation.y=Ye(c*4)*.45,s.visible=u>=3,a.count=A.count=0;for(let _=0;_<36;_++){const S=(c*(.32+P*.5)+_*.37)%1,v=_%2?1:-1,C=P?(d?1:-1)*(-1.2+S*5.6):Ye(_*5.7)*2.18,Q=(.051+P*.11)*Ye(je*S);Cn(a,sn.x+v*(1.1+.225*S),-.152,e.position.z+C,Q*1.65,_,.045)}for(let _=0;_<5;_++){const S=(_*.2+c*(.37+P*.22))%1;Cn(A,-.36+S*.21+.13*Ye(_),2.32+S*1.65,-1.08+S*(.45+P*(d?.85:-.85)),.38*Ye(je*S))}const M=h?d?Zt[h.id].needs:null:f;for(let _=0;_<lt.length;_++){const S=l[_],v=lt[_];if(S.count=0,!M?.[v])continue;const C=[0,4,6][_],Q=_===0?M.egg||M.pie?4:8:_===1&&!M.pie?4:2;for(let T=0;T<M[v];T++){const R=C+T%Q,O=Math.floor(T/Q);Cn(S,R%2?.475:-.475,.56+O*Xi[v]*.73,-.157+.653*Math.floor(R/2),.73,0,.73)}}}}function ex(){const i=He(Ve),e=Zv(i),t=$v(i);return n=>{i.visible=n.owned("land")&&n.p.z<4,i.visible&&(e(n),t(n))}}const lu=document.querySelector("canvas"),Pr=new hv({canvas:lu,antialias:!0,powerPreference:"high-performance"});Pr.shadowMap.enabled=!0;Pr.shadowMap.type=rr;Ve.background=new ft("#98d74b");const Qc=.677,Nc=.736,Wt=new JA(-1,1,1,-1,.3,160);vn(Ve,new dd("#fff9e3","#ffc3bb",1.78));const zn=vn(Ve,new md("#fff3d6",2.16),-9,16,6);zn.castShadow=!0;Object.assign(zn.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.4,far:50});zn.shadow.mapSize.set(2048,2048);zn.shadow.bias=-27e-5;zn.shadow.normalBias=.026;zn.shadow.radius=3;Ve.add(zn.target);const tx=Wv(),nx=ex(),ix=Yv(),sx=jv(),rx=Ov(),ax=Gv(),il=kv(),ri=new F;let zc=!0,Po=0,oa=1;function cu(){const i=innerWidth,e=innerHeight;Pr.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(31e5/i/e))),Pr.setSize(i,e,!1);const t=i/e;Po=un(20/t,11.36,17.1),Wt.left=-Po*t/2,Wt.right=-Wt.left,Wt.top=Po/2,Wt.bottom=-Wt.top,Wt.updateProjectionMatrix()}cu();window.addEventListener("resize",cu);const Ss=new F,Hc=new xd,ox=new oi(new F(0,1,0));function Oc(i,e=0){return Ss.set(i.x,e,i.z).project(Wt),{x:(Ss.x+1)*innerWidth/2,y:(1-Ss.y)*innerHeight/2}}function Ax(i,e){return Hc.setFromCamera(new Me(i*2/innerWidth-1,1-e*2/innerHeight),Wt),Hc.ray.intersectPlane(ox,Ss),{x:Ss.x,z:Ss.z}}const lx=Pv(),Gc=new Ds,cx=new xt,Co=Pn(Se(new dn,"#fffec5",0,0,0,1,1,1,8),160,!1);function fx(i,e,t){const{p:n,time:s,speed:r,swing:a,path:A}=i,l=i.s.drive,o=n.a,c=zc?1:1-Math.exp(-e*8.4);zc=!1,oa+=(t*(l?1.17:1)-oa)*c;const h=Wt.right*oa,f=i.owned("land")?un((n.x-18)/3,0,1)*un((6-Math.abs(n.z-sn.z))/3,0,1):0,u=un(sn.x+1.59-h-n.x,0,h*.6);ri.x+=(n.x+u*f-ri.x)*c,ri.z+=(n.z-ri.z)*c,Wt.zoom=1/oa,Wt.updateProjectionMatrix();const g=72,m=ri.z-.85;Wt.position.set(ri.x,g*Qc,m+g*Nc),Wt.lookAt(ri.x,0,m),Wt.updateMatrixWorld(),zn.position.x=ri.x-9,zn.target.position.x=ri.x,zn.position.z=m+6,zn.target.position.z=m,tx(i),nx(i),Gc.setFromProjectionMatrix(cx.multiplyMatrices(Wt.projectionMatrix,Wt.matrixWorldInverse)),ix(s,i,Gc),sx(i),lx(i),rx(n,o,r,e,Math.sin(a*4*Math.PI),l,i.equipped),ax(i),il.draw(n,r,o,e,s,i.s.inv,l,i,Nc/Qc),Co.count=0;let d=n;for(const p of A){const x=It(d,p);for(let P=1;P<x&&Co.count<160;P+=.51)Cn(Co,d.x+(p.x-d.x)*P/x,.14,d.z+(p.z-d.z)*P/x,.137,0,.087);d=p}Pr.render(Ve,Wt)}const sl="harbor-v4";function ux(){const i=_s();return Object.assign(i.paid,Jn),i.level={coop:2,bake:2},i.skill={speed:3,tool:3},i.inv.grain=60,i.hub={grain:75,egg:48,pie:20},i.staff=nu.map(e=>el(e,0)),{...i,world:{x:22.5,z:-19.42,a:.5,growing:[],saleAge:[300,300,300]}}}function li(i){return Number.isSafeInteger(i)&&i>=0}function Mi(i,e){return!!i&&Object.keys(e).every(t=>li(i[t]))}function hx(i){const{x:e,z:t,a:n}=i.p,s=[];for(let a=0;a<pn.length;a++){const A=pn[a].ready-i.time;A>0&&s.push(a,Math.max(1,Math.ceil(A*60-1e-7)))}const r=i.saleTime.map(a=>Math.min(300,Math.round((i.time-a)*60)));return{x:e,z:t,a:n,growing:s,saleAge:r}}function dx(i){return!!i&&[i.x,i.z,i.a].every(Number.isFinite)&&Array.isArray(i.saleAge)&&i.saleAge.length===3&&i.saleAge.every(e=>li(e)&&e<=300)&&Array.isArray(i.growing)&&i.growing.length<=pn.length*2&&i.growing.length%2===0&&i.growing.every((e,t)=>li(e)&&(t%2?e<=(bn.regrowSeconds+5)*60:e<pn.length))}function px(i){const{world:e,...t}=i,n=new Nv(t);for(const o of pn)o.ready=0;if(!e)return n;const{x:s,z:r,a,growing:A,saleAge:l}=e;for(let o=0;o<A.length;o+=2)pn[A[o]].ready=A[o+1]/60;return n.saleTime=l.map(o=>-o/60),gv(s,r,n.owned("land"))||(Object.assign(n.p,{x:s,z:r,a}),n.near=n.waitingForEntry=n.currentPad()),n}function kc(i){const e=_s();return!!i&&(i.world===void 0||dx(i.world))&&(i.loose===void 0||li(i.loose)&&i.loose<bn.perBundle)&&Mi(i.inv,e.inv)&&Mi(i.stock,e.stock)&&Mi(i.hub,e.hub)&&Mi(i.bins,e.bins)&&Mi(i.paid,e.paid)&&(i.port===void 0||bv(i))&&li(i.due)&&Mi(i.level,e.level)&&Mi(i.skill,e.skill)&&[i.level.coop,i.level.bake,i.skill.speed,i.skill.tool].every(t=>t<=5)&&[i.orders,i.delivered].every(t=>Array.isArray(t)&&t.length===3&&t.every(li))&&Number.isFinite(i.eggTime)&&Number.isFinite(i.bakeTime)&&Array.isArray(i.staff)&&i.staff.every(t=>t&&nu.includes(t.job)&&li(t.slot)&&t.slot<3&&(t.loose===void 0||li(t.loose)&&t.loose<bn.perBundle)&&Mi(t.load,e.hub)&&[t.x,t.z,t.a,t.wait,t.cut].every(Number.isFinite))}function gx(i,e){const t=i?"-slot-"+i:"",n=Lc+t,s=Lc+"-manual"+t;let r="ok",a=null,A=!1,l=!1;function o(){let m=null;try{a=e().getItem(n),a===null&&!i&&(m=e().getItem(Iv)),l=!0}catch{return r="unavailable",_s()}if(a===null&&m===null)return i===sl?ux():_s();try{const d=a!==null?JSON.parse(a):Uv(JSON.parse(m));if(kc(d))return d}catch{}return r="unreadable",_s()}const c=px(o()),h=()=>JSON.stringify({...c.s,world:hx(c)});function f(m){if(A||r!=="ok"&&!(l&&r==="unavailable"&&m))return r;try{const d=e().getItem(n),p=m||d!==a?h():d;d!==a&&d!==p?r="changed":(p!==null&&p!==d&&e().setItem(n,p),a=p,r="ok")}catch{r="unavailable"}return r}function u(){let m;try{m=e().getItem(s)}catch{return{raw:null,status:"unavailable"}}if(m===null)return{raw:m,status:"empty"};try{const{savedAt:d,data:p}=JSON.parse(m);if(li(d)&&d<=864e13&&kc(p)&&p.world)return{raw:m,status:"ok",savedAt:d,data:p}}catch{}return{raw:m,status:"unreadable"}}function g(m,d){if(A||r==="changed")return"changed";if(!(m==="load"&&r==="unreadable")&&f(m==="save")!=="ok")return r;const x=u();if(x.status==="unavailable")return"unavailable";if(x.raw!==d.raw)return"updated";try{if(e().getItem(n)!==a)return r="changed";if(m==="save"){const P=JSON.stringify({savedAt:Date.now(),data:JSON.parse(a)});e().setItem(s,P)}else{if(!x.data)return"unreadable";e().setItem(n,JSON.stringify(x.data)),A=!0}return"ok"}catch{return"unavailable"}}return{key:n,slot:i,state:c.s,farm:c,sync:f,checkpoint:u,manual:g,get status(){return r}}}const ya=i=>lt.reduce((e,t)=>e+i[t],0);function Vc(i){if(!i||!i.voyages&&i.order===null)return"";const e=["已发 "+i.voyages+" 船"];if(i.order!==null){const t=Zt[i.order];e.push(t.name+" "+ya(i.loaded)+"/"+ya(t.needs))}else i.sailing&&e.push("回港 "+Math.ceil(i.sailing.left)+" 秒");return i.due&&e.push("待领 "+i.due+" 元"),'<small class="save-voyage">'+dt("ship")+e.join(" · ")+"</small>"}function _o(i){return'<span class="fare">'+dt("coin")+i+"</span>"}function Xc(i){return'<span class="port-stamp">'+dt(i.glyph)+"</span>"}function mx(i){return lt.filter(e=>i.needs[e]).map(e=>'<span aria-label="'+Bs[e]+" "+i.needs[e]+'">'+dt(e)+i.needs[e]+"</span>").join("")}function vx(i){const e=i<1?"海鸥湾":i<3?"灯塔岛":"双倍单",t=i<1?1:i<3?3:Vi,n=i<Vi?"再发 "+(t-i)+" 船解锁"+e:"灯塔已点亮";return'<div class="port-level"><span>已发 '+i+" 船</span><div>"+Array.from({length:Vi},(s,r)=>'<i class="'+(r<i?"filled":"")+'"></i>').join("")+"</div><span>"+n+"</span></div>"}function Wc(i){const{port:e,inv:t}=i.s;if(i.orderPickup.length)return"按单取货中";if(e.order!==null){if(!e.sailing&&i.near==="ship"&&i.waitingForEntry!=="ship"&&i.target!=="ground"&&i.elapsed>=.16&&lt.some(s=>jt(e,s)&&t[s]))return"装船中 "+ya(e.loaded)+"/"+ya(Zt[e.order].needs);const n=lt.reduce((s,r)=>s+Math.max(0,jt(e,r)-t[r]),0);return n?Zt[e.order].name+" · 缺 "+n:e.sailing?"回港 "+Math.ceil(e.sailing.left)+" 秒":"已备齐 · 装船"}return e.due?"领船款 "+e.due:e.sailing?"回港 "+Math.ceil(e.sailing.left)+" 秒":"码头接单"}function Yc(i){const{port:e}=i.s;return e.sailing?"货船还有 "+Math.ceil(e.sailing.left)+" 秒回港":e.order===null?"点小船选一份订单":"待装  "+lt.filter(n=>jt(e,n)).map(n=>Bs[n]+" "+jt(e,n)).join(" · ")}function xx(i,e,t){const n=i.s,s=n.port,r=i.owned("land"),a=(f,u)=>{const g=e.querySelector("#"+f);g&&(g.onclick=u)},A=f=>{t(),i.visitForOrder(f)};let l=!1;function o(f){const u=Fs(n,f);return`<button id="job-${f.id}" class="port-ticket" ${u?"disabled":""} aria-label="${f.name}，${f.payout} 元，${u||"接单"}">
      ${Xc(f)}
      <span class="ticket-main"><span><strong>${f.name}</strong><small>含 ${f.premium}% 运费</small></span>
      <span class="goods-list">${mx(f)}</span></span>
      <span class="ticket-end">${_o(f.payout)}<b>${u||"接单 ›"}</b></span></button>`}function c(f,u){const g=jt(s,u),m=Math.max(0,g-n.inv[u]),d=_A(i,u),p=g?m?d==="crop"?"去割麦":"去"+et[d].name:"已备齐":"已装完",x=s.loaded[u];return`<div class="manifest-line">
      ${dt(u)}
      <div><b>${Bs[u]} ${x} / ${f.needs[u]}</b><small>随身 ${n.inv[u]}${m?"　还缺 "+m:""}</small></div>
      <button id="fetch-${u}" ${m?"":"disabled"}>${p}</button>
    </div>`}function h(f=!1){const u=s.order===null?null:Zt[s.order],g=s.sailing?Math.ceil(s.sailing.left):0,m=r?g?"还有 "+g+" 秒回港":"货船已靠岸":"解锁河东农场后开放",d=r?g?"可提前接单备货。关闭面板后继续航行。":u?"停在蓝框分批装船，装满后自动发船。":"选择航线，按需装货。没有交货时限。":"包含在河东农场里，无需另付建造费。",p=s.voyages>=Vi?`<div class="sizes">
      <button id="standard" aria-pressed="${!l}">普通单</button>
      <button id="double" aria-pressed="${l}">双倍单</button>
      </div>`:"",x=u&&lt.some(_=>jt(s,_)>0&&n.inv[_]>0),P=i.owned("hub")&&lt.some(_=>jt(s,_)>n.inv[_]&&n.hub[_]);let M="";if(u){const _=lt.filter(v=>u.needs[v]).map(v=>c(u,v)).join("");M=`<div class="manifest">${`<div class="port-current">${Xc(u)}<strong>${u.name}${u.size===2?" · 双倍":""}</strong>${_o(u.payout)}</div>`}${_}</div>`+(f?`<p class="refund-note">撤销这单后，船上已装的货物全部退回背包。</p>
         <div class="port-actions"><button id="keep-order" class="resume">保留订单</button><button id="refund" class="resume secondary">确认撤单</button></div>`:`<div class="port-actions">
         ${P?'<button class="resume" id="prepare">按单取货</button>':""}
         <button id="to-ship" class="resume ${P?"secondary":""}">${g?"去码头等船":x?"去装船":"前往码头"}</button>
         </div>
         ${P?'<small class="port-tip">主角只从中转站取订单所缺的货</small>':""}
         <button class="port-link" id="cancel-order">撤销订单</button>`)}else M=p+Zt.filter(_=>_.size===(l?2:1)).map(o).join(""),M+=r?'<button id="to-ship" class="port-link">前往码头</button>':'<button id="bridge" class="resume">去桥边 · 还差 '+i.remaining("land")+" 元</button>";e.innerHTML=`<div class="port-menu">
      <div class="port-status">${dt("ship")}<div><strong>${m}</strong><small>${d}</small></div></div>
      ${r?vx(s.voyages):""}
      ${s.due&&!f?'<button class="resume" id="to-port-cash">去领船款 '+_o(s.due)+"</button>":""}
      ${M}
      </div>`,a("bridge",()=>{t(),i.go({x:et.land.x-1.55,z:et.land.z})}),a("to-ship",()=>A("ship")),a("to-port-cash",()=>A("portCash")),a("prepare",()=>{t(),i.prepareOrder()}),a("standard",()=>{l=!1,h()}),a("double",()=>{l=!0,h()});for(const _ of Zt)a("job-"+_.id,()=>{yv(i,_.id)&&h()});for(const _ of lt)a("fetch-"+_,()=>A(_A(i,_)));a("cancel-order",()=>h(!0)),a("keep-order",()=>h()),a("refund",()=>{Dv(i),h()})}h()}const At=i=>document.getElementById(i),ps=(i,e)=>{At(i).innerHTML=e},Gn=(i,e)=>{At(i).textContent!==String(e)&&(At(i).textContent=String(e))},Lt=(i,e)=>At(i).onclick=e;function wx(i,e,t){const{s:n,p:s,joy:r,keys:a}=i,A=()=>dt(n.mute?"mute":"speaker");ps("hud",`
 <div class="controls">
 <button aria-label="暂停" class="round" id="pause">${dt("pause")}</button>
 <button aria-label="声音" class="round" id="sound">${A()}</button>
 <button class="round" aria-label="地图" id="atlas">${dt("compass")}</button>
 <button class="round" aria-label="游戏存档" title="保存或读取进度" id="saves">${dt("save")}<small>存档</small></button>
 </div>
 <button id="harbor" aria-label="河东码头" title="查看船运订单 (H)" hidden>${dt("ship")}<b id="ship-status"></b></button>
 <div class="wallet">${["coin",...lt].map(b=>`<div class="count" aria-label="${Bs[b]}">${dt(b)}<b id="${b}">0</b></div>`).join("")}</div>
 ${lt.map((b,z)=>`<div id="order${z}" class="bubble">${dt(b)}<b id="left${z}"></b></div>`).join("")}
 <button id="hint" aria-label="跟随引导">${dt("arrow")}</button>
 <div id="stick"><i></i></div>
 <button class="round" id="skills" aria-label="个人技能">${dt("sickle")}<small>技能</small></button>
 <button class="round" id="ride" aria-label="上下车" hidden>${dt("motor")}<small></small></button>
 <div id="combo" hidden><span>${dt("star")}</span>${dt("coin")}<b id="combo-text"></b><span>${dt("star")}</span></div>
 <div id="toast"></div><div id="context"></div>
 <div id="shade" hidden><section role="dialog" aria-modal="true" aria-labelledby="modalTitle"><header><h1 id="modalTitle"></h1><button id="close" aria-label="关闭">×</button></header><div id="content"></div></section></div>
 `);let l="",o=0,c=0,h="crop";const f=["标准","全景","近景"];i.tell=b=>{Gn("toast",b),At("toast").classList.add("active"),clearTimeout(o),o=window.setTimeout(()=>At("toast").classList.remove("active"),1860)};function u(){i.clear(),M=-1,At("stick").removeAttribute("style"),At("stick").querySelector("i").removeAttribute("style")}function g(){const b=z=>{const N=n.skill[z],X=da[z],J=X.cost[N],Ae=J===void 0,Re=z==="speed"?"移动速度":"收割农具",H=z==="speed"?"boots":N===5?"motor":"sickle",ie=z==="speed"?"移速":MA[N],ue=z==="speed"?"移速":MA[N+1],be=z==="speed"?"":" · 范围";return`<article class="upgrade"><div class="spec">${dt(H)}
          <div><strong>${Re}</strong> <em>Lv.${N+1}</em>
          <div class="gauge">${X.factor.map((ae,_e)=>'<i class="'+(_e<=N?"lit":"")+'"></i>').join("")}</div>
          </div></div>
          <div class="step"><b>${ie}${be} ×${X.factor[N]}</b>
          <small>${Ae?"已达最高等级":"下一级  "+ue+be+" ×"+X.factor[N+1]}</small></div>
          <button class="resume" id="up-${z}" ${Ae||J>n.inv.coin?"disabled":""}>${Ae?"已满级":dt("coin")+J+"　升级"}</button>
        </article>`};ps("content",`<div class="balance">${dt("coin")} ${n.inv.coin}</div>${b("speed")}${b("tool")}<small class="skills-note">技能只对主角生效 · 满级农具可驾驶联合收割机</small>`);for(const z of["speed","tool"])Lt("up-"+z,()=>{i.improve(z)&&g()})}const m={get coop(){return innerWidth/innerHeight<.7?{x:-12.12,z:-5.65}:{x:-10.77,z:-6.82}},bake:{x:9,z:-13.84},hub:{x:-1.81,z:-3.52},market:{x:-5.45,z:-1.08}};function d(){const b=[["coop",11,20,"鸡舍"],["bake",44,12,"烘焙坊"],["hub",27,33,"中转站"],["stock",13,58,"集市"],["cash",33,61,"收钱"],["land",73,58,"河东农场"],["ship",67,21,"码头"],["expand",13,84,"南坡麦田"],["crop",54,43,"主麦田"]],{coop:z,bake:N}=i.wheatDemand,X=i.count("helper")?'<small class="map-note">'+(z+N?"满产约用 "+Math.round(z+N)+" 捆麦/分 · ":"")+(n.hub.grain>=i.reserve?"备麦充足，收割员送完这趟就休息":"存够 "+i.reserve+" 捆麦，收割员会暂歇")+"</small>":"",J=["takeGrain","takeEgg","takePie"],Ae=H=>{const ie=An[H],ue=n.level[ie.site];return et[ie.site].name+(ue?" Lv."+ue+" · "+ie.rate[ue-1]+"/分":" · 待建")},Re=H=>`<div class="lane-links"><span>${H?"中转站":"集市"}</span>${lt.map((ie,ue)=>{const be=H?J[ue]:go[ue];return'<button id="link-'+be+'">'+dt(ie)+"<b>"+et[be].name+"</b> "+(H?n.hub[ie]:n.stock[ie])+"</button>"}).join("")}</div>`;ps("content",`<div class="mapView">
    <div class="river"></div><div class="patch"></div><div class="patch east"></div><div class="patch south"></div>
    <div class="trail"></div><i id="you"></i>
    ${b.map(([H,ie,ue,be])=>`<button id="spot-${H}" style="left:${ie}%;top:${ue}%" class="spot">${dt(H==="crop"?"grain":H==="stock"?"cart":et[H].glyph)}<b>${be}</b></button>`).join("")}
    </div>
    <div class="output"><span>${Ae("coopPlus")}</span><span>${Ae("bakePlus")}</span><span>员工 ${n.staff.length}/15</span></div>
    ${i.owned("hub")?Re(!0):""}${Re(!1)}${X}
    <small class="map-note">${i.owned("hub")?"员工只送到中转站。点取货或补货，主角会走到对应地框。":"建好中转站后可招工。集市分三格，点商品可走去补货。"}</small>`),At("you").style.cssText="left:"+un((s.x+20)*1.45,3,97)+"%;top:"+un((s.z+27)*2.18,4,96)+"%";for(const H of[...go,...J])At("link-"+H)&&Lt("link-"+H,()=>{x(),i.visit(H)});for(const[H]of b)Lt("spot-"+H,()=>{if(H==="ship")return x("port");if(x(),H==="crop"){i.visit("crop",0);return}if(lr(H)&&!i.owned(H)){const ie=et[H];i.go({x:ie.x,z:ie.z+(H==="land"?-1.84:1.95)});return}H==="coop"||H==="bake"||H==="hub"?i.go(m[H]):H==="stock"?i.go(m.market):H==="land"?i.go(Us[2]):H==="expand"?i.go(Us[1]):i.visit(H)})}function p(b="",z=!1){const N=t.checkpoint(),X=t.status==="ok"&&N.status!=="unavailable",J=ae=>'<div class="save-items">'+["coin",...lt].map(_e=>`<span aria-label="${Bs[_e]} ${ae[_e]}">${dt(_e)}${ae[_e]}</span>`).join("")+"</div>",Ae=new Date(N.savedAt??0),Re=N.data?Ae.getMonth()+1+"月"+Ae.getDate()+"日 "+Ae.toTimeString().slice(0,8):"",H="本机保存失败，请检查浏览器存储空间和权限。",ie=N.status==="unreadable"?"这份存档无法读取，可用当前进度重新保存。":N.status==="unavailable"?"暂时无法读取手动存档":"还没有手动存档，点下方按钮保存。";ps("content",`
      <div class="save-location" id="save-location"></div>
      <article class="save-card current">
        <header><b>当前进度</b><small>${X?"已自动保存":"保存不可用"}</small></header>
        ${J(n.inv)}${Vc(n.port)}
      </article>
      <article class="save-card">
        <header><b>手动存档</b><small>${Re}</small></header>
        ${N.data?J(N.data.inv)+Vc(N.data.port):'<small class="save-empty">'+ie+"</small>"}
      </article>
      <p id="save-status" role="status" class="${!X||z?"failed":b?"success":""}">${b||(X?"自动保存不会覆盖手动存档。":H)}</p>
      <div class="save-actions">
        <button id="save-progress" class="resume">${dt("save")}保存进度</button>
        <button id="load-progress" class="resume secondary" ${N.data?"":"disabled"}>读取存档</button>
      </div>
      <button id="resume-save">继续游戏</button>`),Gn("save-location",t.slot===sl?"码头试玩 · 独立存档":t.slot?"本机存档 · "+t.slot:"本机主存档"),Lt("resume-save",()=>x());function ue(ae){const _e=t.manual(ae,N);if(_e==="changed")return i.save();if(_e==="updated")return p("手动存档有变化，请重新确认。",!0);if(_e!=="ok")return p(H,!0);if(ae==="load")return location.reload();p("进度已保存，可随时读取。")}function be(ae){const _e=ae==="save";Gn("save-status",_e?"要用当前进度覆盖这份手动存档吗？":"读取后将替换当前进度，确定继续吗？"),At("save-status").className="confirm";const wt=At("content").querySelector(".save-actions"),Ue='<button class="resume secondary" id="cancel-save">取消</button>',Je='<button class="resume" id="confirm-save">'+(_e?"确认覆盖":"确认读取")+"</button>";wt.innerHTML=_e?Ue+Je:Je+Ue,Lt("cancel-save",()=>p()),Lt("confirm-save",()=>ue(ae)),At("cancel-save").focus({preventScroll:!0})}Lt("save-progress",()=>N.raw===null?ue("save"):be("save")),Lt("load-progress",()=>be("load"))}function x(b=""){if(l=b,i.paused=!!b,At("shade").hidden=!b,u(),i.save(),!b)return;const z=b==="map";if(At("shade").classList.toggle("atlas",z),At("shade").classList.toggle("skills-panel",b==="skills"),At("shade").classList.toggle("port-panel",b==="port"),At("shade").querySelector("section").scrollTop=0,Gn("modalTitle",z?"农场地图":b==="port"?"河东码头":b==="skills"?"个人技能":b==="save"?"游戏存档":"麦穗农场"),z)return d();if(b==="port")return xx(i,At("content"),()=>x());if(b==="skills")return g();if(b==="save")return p();ps("content",`<button class="resume secondary" id="open-saves">${dt("save")}保存或读取进度</button>
    <p>拖动、摇杆或 WASD 移动。点地面寻路，点绿箭头跟随引导。左上角地图可前往远处。</p>
    <article>${dt("grain")}<div><b>穿过麦田就能收割</b><small>每割 ${bn.perBundle} 格扎成 1 捆，余量保留。约 ${bn.regrowSeconds} 秒长熟。站进黄色割麦框可自动割一趟。</small></div></article>
    <article>${dt("cart")}<div><b>三格手动补货，绿框收钱</b><small>按虚线框的图案分别补麦、蛋、派，每份卖 1、2、6 元。</small></div></article>
    <article>${dt("hammer")}<div><b>白框建造、招工、扩建</b><small>停稳付款，离开即停。建好中转站可雇收割员，两座作坊可分别雇投料和收货员工。</small></div></article>
    <article>${dt("egg")}<div><b>蓝框投料，黄框取货</b><small>1 捆麦喂出 2 个蛋。烤 1 个派需要 1 捆麦和 2 个蛋。员工只送到中转站。</small></div></article>
    <article>${dt("ship")}<div><b>河东码头 · H</b><small>解锁河东后点小船接单。蓝框装船，绿框领船款。装船不限时，发满 6 船可接双倍单。</small></div></article>
    <p>${t.status==="ok"?"自动存档 · M 地图 · K 技能 · P 暂停 · E 上下车":"当前浏览器无法保存进度"}</p>
    <div class="options"><button id="zoom">视野 · ${f[c]}</button>${document.fullscreenEnabled?'<button id="full">'+(document.fullscreenElement?"退出全屏":"全屏")+"</button>":""}</div><button class="resume" id="back">继续游戏</button>`),Lt("open-saves",()=>x("save")),Lt("zoom",()=>{c=(c+1)%3,Gn("zoom","视野 · "+f[c])}),At("full")&&Lt("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen(),x()}catch{i.tell("此浏览器不支持全屏")}}),Lt("back",()=>x())}function P(){e.unlock()}addEventListener("pointerdown",P,{capture:!0}),At("hud").addEventListener("click",()=>e.play("click")),Lt("skills",()=>x("skills")),Lt("atlas",()=>x("map")),Lt("harbor",()=>x("port")),Lt("saves",()=>x("save")),Lt("pause",()=>x("help")),Lt("close",()=>x()),At("shade").onclick=b=>{b.target===At("shade")&&x()},Lt("sound",()=>{e.setMuted(n.mute=!n.mute),ps("sound",A()),i.save()}),Lt("ride",()=>i.ride()),Lt("hint",()=>{h&&i.visitForOrder(h)});let M=-1,_=0,S=0,v=!1;function C(b){if(M!==-1||l)return;M=b.pointerId,v=b.currentTarget===At("stick");const z=At("stick").getBoundingClientRect();_=v?z.x+z.width/2:b.clientX,S=v?z.y+z.height/2:b.clientY,i.path.length&&(i.target="ground"),i.path.length=0,b.currentTarget.setPointerCapture(b.pointerId),Q(b)}function Q(b){if(b.pointerId!==M)return;const z=b.clientX-_,N=b.clientY-S,X=Math.hypot(z,N);if(X>7&&(v=!0),!v)return;const J=At("stick"),Ae=J.offsetWidth*.32;J.style.cssText="transform:translate(-50%,-50%);left:"+_+"px;top:"+S+"px;opacity:1",r.x=z/Math.max(X,Ae),r.z=N/Math.max(X,Ae),J.querySelector("i").style.transform="translate("+r.x*Ae+"px,"+r.z*Ae+"px)"}lu.onpointerdown=At("stick").onpointerdown=C,window.addEventListener("pointermove",Q),window.addEventListener("pointerup",b=>{if(M===b.pointerId&&(u(),!v)){const z=Ax(b.clientX,b.clientY),N=Er.find(X=>i.active(X)&&PA(z,et[X]))??Er.find(X=>i.active(X)&&PA(z,et[X],.13));N==="ship"&&n.port.order===null||i.owned("land")&&!n.port.sailing&&Math.abs(z.x-sn.x)<1.25&&Math.abs(z.z-sn.z+1)<3.9?x("port"):N?i.visit(N):Math.abs(z.z-Fn[0].z)<.83&&Math.abs(z.x-Fn[1].x)<2.75?i.visit(go[un(Math.round((z.x-Fn[1].x)/1.72)+1,0,2)]):It(z,Is)<2.6?i.owned("hub")?i.go(m.hub):i.visit("hub"):It(z,Hi)<2.44?i.go(m.market):It(z,zi)<2.55?i.visit(i.owned("coop")?n.bins.eggs?"eggs":"feed":"coop"):It(z,ai)<2.55?i.visit(i.owned("bake")?n.bins.pies?"pies":n.inv.egg?"mix":"flour":"bake"):i.go(z)}}),window.addEventListener("pointercancel",u),window.addEventListener("blur",()=>{u(),i.save()}),window.addEventListener("keydown",b=>{P();const z=b.key.toLowerCase();if(z==="escape"||z==="p"||z==="m"||z==="k"||z==="h"){b.repeat||x(l?"":z==="m"?"map":z==="k"?"skills":z==="h"?"port":"help");return}l||((z===" "||z.startsWith("arrow"))&&b.preventDefault(),z==="e"&&!b.repeat&&i.ride(),a.add(z))}),window.addEventListener("keyup",b=>a.delete(b.key.toLowerCase()));function T(b){if(i.orderPickup[0]===b)return"按单取货 · "+et[b].name;if(b==="ship"&&n.port.order===null)return Yc(i);if(n.port.order!==null&&i.waitingForEntry===b&&(Oi(b)||b in n.bins))return"订单进度 · "+Wc(i);if(i.waitingForEntry===b||i.target==="ground"&&b!=="cash")return"点「"+et[b].name+"」或重新进框操作";if(ma(b)){if(i.paidHere===b)return"离开再进入可继续购买";const z=ws(b)?" · "+An[b].rate[n.level[An[b].site]]+"/分":"";return i.label(b)+z+" · 还差 "+i.remaining(b)+" 元"}if(BA(b))return Bs[Mr[b]]+"货架 · 库存 "+i.amount(b);if(Oi(b)||ir(b))return"中转站 · "+et[b].name+" · 库存 "+i.amount(b);switch(b){case"ship":return Yc(i);case"portCash":return n.port.due?"领取船款中…":"货船出发后在这里领钱";case"feed":return"投麦 "+n.bins.feed+" · 1 捆麦换 2 个蛋";case"eggs":return n.bins.eggs?"取蛋中…":n.bins.feed?"正在下蛋…":"先在蓝框喂麦";case"flour":case"mix":return"炉内 "+n.bins.flour+" 捆麦 · "+n.bins.mix+" 个蛋";case"pies":return n.bins.pies?"取派中…":n.bins.flour?n.bins.mix<2?"需要 2 个蛋":"正在烘烤…":"缺少小麦";case"cash":return n.due?"收钱中…":"顾客拿齐商品后付款";case"wheat":return"自动割一趟 · 每 "+bn.perBundle+" 格收 1 捆"}}const R=At("combo"),O=matchMedia("(prefers-reduced-motion: reduce)");let W=0,y=0;function I(){const b=i.time-i.lastCash<1&&i.lastCash>i.lastCut,z=Math.floor(i.combo/10),N=i.time-i.lastCut<.9&&n.loose>0;if(R.hidden=!b&&i.combo<2&&!N,!R.hidden){const X=b?"receipt":z?"streak":"";R.className!==X&&(R.className=X),Gn("combo-text",b?"+"+i.collected:i.combo>=2?"连收 "+i.combo+" 捆":"扎捆 "+n.loose+"/"+bn.perBundle);const J=i.near==="portCash"?n.port.due:n.due,Ae=b&&(!y||!J&&y!==i.collected);!O.matches&&(b?Ae:z>W)&&(R.animate([{scale:"0.92"},{scale:"1.12",offset:.35},{scale:"1"}],{duration:250,easing:"ease-out"}),Ae&&At("coin").parentElement.animate([{scale:"1"},{scale:"1.09"},{scale:"1"}],250))}W=z,y=b?i.collected:0}function K(){At("harbor").hidden=!1,Gn("ship-status",i.owned("land")?Wc(i):"河东码头 · 预览"),At("harbor").classList.toggle("payable",!!n.port.due&&n.port.order===null);for(const z of["coin",...lt])Gn(z,n.inv[z]);At("ride").hidden=!i.motor,At("ride").hidden||(At("ride").querySelector("small").textContent=n.drive?"下车":"驾驶");for(let z=0;z<3;z++){const N=Oc({x:Fn[z].x,z:4.29},1.64),X=At("order"+z);X.hidden=N.x<25||N.x>innerWidth-25||N.y<66||N.y>innerHeight-8||i.time-i.saleTime[z]<.55,X.hidden||(X.style.left=N.x+"px",X.style.top=N.y+"px",Gn("left"+z,i.pending(z)))}Gn("context",i.near&&!i.path.length?T(i.near):""),I();const b=At("hint");if(h=i.guide(),b.hidden=!0,h&&!i.path.length&&i.speed<.3){const z=h==="crop"?i.cropTarget():et[h];if(!z||It(s,z)<1.53)return;const N=Oc(z,h==="crop"?1.24:.98);let X=un(N.x,36,innerWidth-36),J=un(N.y,161,innerHeight-54);if((n.port.order!==null||n.port.due)&&(X>innerWidth-135&&(innerHeight>=480?J=un(J,247,innerHeight-218):X=innerWidth-157),X<149&&J>innerHeight-150&&(X=162)),X>innerWidth-120&&J>innerHeight-200||X>innerWidth-135&&J<240||X<149&&J>innerHeight-150)return;b.hidden=!1,b.style.left=X+"px",b.style.top=J+"px",b.style.setProperty("--angle",(X===N.x&&J===N.y?0:Math.atan2(X-N.x,N.y-J))+"rad")}}return{update:K,zoom:()=>[1.13,1.46,.92][c]}}const Mx="data:audio/wav;base64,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6f/3/woACgAGAPX/DgADAA0AFAD3//7/8P/+/wcA9f8NAPb/+P8GAAMAAwACAAgA9f/+//7/DwACAO//+P8AAP7/CgADAP///P/9/xEA//8AAAEA+//9/wAADQAAAP/////6/wEAAAAIAP///P////3/BAAAAP7//v/8/wEA//8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",Ex="data:audio/wav;base64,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4f8bAO//DQDw/wcAEQDe/wEACADg/////P8XAPz/CAAIAAQA+/8AAPH/GwD6/woA+v/9/xQA+f/8//z/7v8FAPf/BgD//wIABwD2/xUAAAD+/wAACwD0/wUA9P/8//7/9v/9////BgD9/wYAAgD+//z////8////AwABAAIAAwD+/wAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",Px="data:audio/wav;base64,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7v/p/wkADQAKAAQAEgD7////CwD4/wQA8/8KAO//9f/z//P/BAAHAAUAAwD4//7/DgD1/w0ABAAKAAgACgAFAAMAAQACAA4A/v/x/wYA+v/9/wQAAwAAAAAAAAAGAAAA+v/+//z/AQD8/wMAAQD///v//v8BAP7//f//////AgAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",Cx="data:audio/wav;base64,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8f/2//n/+/8GAPv/CAAhAAYADQAKAP3/IwDq//H/+f/8//X/9/8LAPv/DwDt//n/CgAHAPn//P8NAPn/+P8GAAwACgABAPD/BgD3//n/BwADAPn///8DAAEABAABAAsAAwAIAPr/AgAEAP7/BwD8////AQD+/////P8CAAMAAQAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",_x=Object.values([Mx,Ex,Px,Cx]),Kc=.5,Bx=24,Sx={cut:.055,pickup:.07,coin:.05,egg:.16,pie:.18,build:.18,boost:.22,click:.045,motor:.27,depart:1,dock:1};function bx(i){return 2**((Number.isFinite(i)?Math.min(20,Math.max(0,i)):0)*.4/12)}class yx{ctx=null;input=null;master=null;noiseCache=null;muted=!1;voices=new Set;lastPlayed=new Map;constructor(){}unlock(){let e=this.ctx;if((!e||e.state==="closed")&&(e=this.createContext()),!(!e||e.state==="running"))try{const t=e.resume();t&&typeof t.then=="function"&&t.catch(()=>{})}catch{}}setMuted(e){this.muted=e;const t=this.ctx,n=this.master;if(!(!t||!n)){try{const s=t.currentTime;n.gain.cancelScheduledValues(s),n.gain.setValueAtTime(e?0:Kc,s)}catch{}e&&this.stopVoices()}}play(e,t=0){if(this.muted)return;const n=this.ctx,s=this.master;if(!n||!s||n.state!=="running")return;const r=n.currentTime,a=this.lastPlayed.get(e);if(!(a!==void 0&&r-a<Sx[e])&&!(this.voices.size>=Bx)){this.lastPlayed.set(e,r);try{switch(e){case"cut":this.playCut(r);break;case"pickup":this.playPickup(r);break;case"coin":this.playCoin(r,t);break;case"egg":this.playEgg(r);break;case"pie":this.playPie(r);break;case"build":this.playBuild(r);break;case"boost":this.playBoost(r);break;case"click":this.playClick(r);break;case"motor":this.playMotor(r);break;case"depart":this.playWhistle(r);break;case"dock":this.noise(r,.42,.064,{attack:.056,frequency:1350,endFrequency:320}),this.tone("triangle",176,r+.09,.22,.078,{endFrequency:68}),this.noise(r+.11,.08,.036,{frequency:590});break}}catch{}}}createContext(){const e=globalThis,t=e.AudioContext??e.webkitAudioContext;if(typeof t!="function")return null;let n;try{n=new t}catch{return null}let s,r;try{s=n.createGain(),s.gain.value=this.muted?0:Kc,r=s;try{const a=n.createDynamicsCompressor();a.threshold.value=-18,a.knee.value=18,a.ratio.value=6,a.attack.value=.004,a.release.value=.2,a.connect(s),r=a}catch{r=s}s.connect(n.destination)}catch{return null}this.clips.length=0;for(const a of _x){const A=Uint8Array.from(atob(a.split(",")[1]),l=>l.charCodeAt(0));n.decodeAudioData(A.buffer).then(l=>this.clips.push(l)).catch(()=>{})}return this.ctx=n,this.input=r,this.master=s,this.noiseCache=null,this.voices.clear(),this.lastPlayed.clear(),n}stopVoices(){for(const e of this.voices){try{e.stop()}catch{}try{e.disconnect()}catch{}}this.voices.clear()}schedule(e,t){e.onended=()=>{this.voices.delete(e)},this.voices.add(e),e.stop(t)}getNoiseBuffer(){const e=this.ctx;if(!e)return null;if(this.noiseCache)return this.noiseCache;try{const t=Math.max(1,Math.floor(e.sampleRate*.5)),n=e.createBuffer(1,t,e.sampleRate),s=n.getChannelData(0);for(let r=0;r<s.length;r+=1)s[r]=Math.random()*2-1;return this.noiseCache=n,n}catch{return null}}tone(e,t,n,s,r,a={}){const A=this.ctx,l=this.input;if(!A||!l||s<=0)return;const o=A.createOscillator(),c=A.createGain();o.type=e,o.frequency.setValueAtTime(Math.max(20,t),n),a.endFrequency!==void 0&&o.frequency.exponentialRampToValueAtTime(Math.max(20,a.endFrequency),n+s);const h=a.filter;if(h){const g=A.createBiquadFilter();g.type=h.type,g.Q.value=h.q??.8,g.frequency.setValueAtTime(Math.max(20,h.frequency),n),h.endFrequency!==void 0&&g.frequency.exponentialRampToValueAtTime(Math.max(20,h.endFrequency),n+s),o.connect(g),g.connect(c)}else o.connect(c);const f=Math.max(.001,Math.min(a.attack??.005,s/2)),u=Math.max(2e-4,r);c.gain.setValueAtTime(1e-4,n),c.gain.exponentialRampToValueAtTime(u,n+f),a.hold&&c.gain.linearRampToValueAtTime(u*.88,n+Math.min(f+a.hold,s)),c.gain.exponentialRampToValueAtTime(1e-4,n+s),c.gain.linearRampToValueAtTime(0,n+s+.01),c.connect(l),o.start(n),this.schedule(o,n+s+.02)}noise(e,t,n,s={}){const r=this.ctx,a=this.input;if(!r||!a||t<=0)return;const A=this.getNoiseBuffer();if(!A)return;const l=r.createBufferSource();l.buffer=A;const o=r.createBiquadFilter();o.type=s.filter??"bandpass",o.Q.value=s.q??.8,o.frequency.setValueAtTime(Math.max(20,s.frequency??1500),e),s.endFrequency!==void 0&&o.frequency.exponentialRampToValueAtTime(Math.max(20,s.endFrequency),e+t);const c=r.createGain(),h=Math.max(.001,Math.min(s.attack??.006,t/2)),f=Math.max(2e-4,n);c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(f,e+h),c.gain.exponentialRampToValueAtTime(1e-4,e+t),c.gain.linearRampToValueAtTime(0,e+t+.01),l.connect(o),o.connect(c),c.connect(a);const u=Math.random()*Math.max(0,A.duration-t-.02);l.start(e,u),this.schedule(l,e+t+.02)}mallet(e,t,n,s){this.tone("sine",e,t,n,s,{attack:.003}),this.tone("sine",e*3,t,n*.45,s*.17,{attack:.002})}cluck(e,t,n,s,r){this.tone("sawtooth",t,e,s,r,{attack:.008,endFrequency:n,filter:{type:"bandpass",frequency:t*1.9,endFrequency:n*1.9,q:1.4}}),this.tone("triangle",t*.5,e,s*.9,r*.55,{attack:.008,endFrequency:n*.5}),this.noise(e,Math.min(.035,s*.4),r*.22,{attack:.002,filter:"bandpass",frequency:t*2.2,q:.9})}clips=[];lastSweep=-1;sweepIndex=0;playCut(e){if(this.ctx&&this.input&&this.clips.length&&e-this.lastSweep>.24){const s=this.ctx.createBufferSource();s.buffer=this.clips[this.sweepIndex++%this.clips.length],s.playbackRate.value=1.03+Math.random()*.14;const r=this.ctx.createGain();r.gain.value=1.02,s.connect(r).connect(this.input),s.start(e),this.schedule(s,e+.5),this.lastSweep=e}const t=1400+Math.random()*900,n=.09+Math.random()*.04;this.noise(e,n,.095,{attack:.007,filter:"bandpass",frequency:t,endFrequency:t*.6,q:.75})}playPickup(e){this.mallet(783.99,e,.2,.067),this.mallet(1046.5,e+.065,.22,.056)}playCoin(e,t){const n=bx(t);this.tone("triangle",987.77*n,e,.085,.06,{attack:.002}),this.tone("triangle",1318.51*n,e+.05,.17,.075,{attack:.002}),this.tone("sine",2637.02*n,e+.05,.1,.013,{attack:.002})}playEgg(e){this.cluck(e,720,540,.08,.05),this.cluck(e+.1,610,370,.15,.055)}playPie(e){this.tone("sine",880,e,.7,.075,{attack:.003}),this.tone("sine",1760,e,.4,.022,{attack:.002}),this.tone("triangle",2640,e,.22,.008,{attack:.002}),this.noise(e,.035,.01,{attack:.002,filter:"bandpass",frequency:3400,q:1.2})}playBuild(e){const t=[523.25,659.25,783.99,1046.5];for(const[n,s]of t.entries()){const r=n===t.length-1;this.mallet(s,e+n*.075,r?.45:.22,r?.095:.08)}}playBoost(e){const t=[523.25,659.25,783.99,1046.5,1318.51,1567.98];for(const[n,s]of t.entries()){const r=n===t.length-1;this.mallet(s,e+n*.052,r?.45:.2,r?.1:.085)}this.noise(e,.28,.014,{attack:.12,filter:"highpass",frequency:4500,q:.7})}playClick(e){this.tone("triangle",700,e,.055,.07,{attack:.002,endFrequency:480})}playWhistle(e){this.noise(e,.42,.05,{attack:.032,frequency:1800,endFrequency:860,q:.55}),this.tone("sawtooth",232,e+.022,.62,.094,{attack:.058,hold:.23,endFrequency:221,filter:{type:"lowpass",frequency:1080,endFrequency:390,q:.64}}),this.tone("sine",468,e+.044,.56,.027,{attack:.045,hold:.19,endFrequency:446}),this.noise(e+.3,.46,.07,{attack:.08,frequency:360,endFrequency:1180,q:.58})}playMotor(e){for(let t=0;t<3;t+=1)this.tone("sawtooth",64,e+t*.085,.11,.08,{attack:.012,endFrequency:46,filter:{type:"lowpass",frequency:340,endFrequency:240,q:.8}});this.noise(e,.25,.016,{attack:.05,filter:"lowpass",frequency:500,q:.7})}}const fu=()=>new URLSearchParams(location.hash.slice(1)).get("slot")||null,ur=fu(),Wi=gx(ur,()=>localStorage),zt=Wi.farm,rl=new yx,Dx=ur===sl?"码头试玩":ur?"存档 "+ur:"主存档";function Tx(){const i=Wi.status,t="麦穗农场 V4.0.1 · "+(i==="changed"?"已有更新，请重新载入":i==="unreadable"?"存档读取失败":i==="unavailable"?"保存不可用":zt.owned("land")?"码头已开放 "+Zt.filter(n=>!Fs(zt.s,n)).length+"/"+Zt.length+" 种订单":"河东待解锁")+" · "+Dx;document.title!==t&&(document.title=t)}let yA=!1,Bo=!1;function Dr(i=!1){if(yA)return;const e=Wi.sync(i);if(Tx(),e==="unavailable"){Bo||zt.tell("浏览器暂时无法存档，本次进度仅保留在当前页面"),Bo=!0;return}if(e==="ok"){Bo=!1;return}yA=!0,zt.paused=!0,zt.clear();const t=e==="changed",n=document.createElement("dialog");if(n.className="save-notice",n.innerHTML=t?'<h1>进度已更新</h1><p>另一个标签页更新了这份存档。这里已暂停，避免覆盖最新进度。</p><button class="resume">载入最新进度</button>':'<h1>存档读取失败</h1><p>已保留原记录。可以在单独的新存档中继续游戏。</p><button class="resume">另开新存档</button>',n.oncancel=s=>s.preventDefault(),n.onkeydown=s=>s.stopPropagation(),n.querySelector("button").onclick=()=>{t?location.reload():location.hash="slot="+Date.now().toString(36)},!t){const s=Wi.checkpoint();if(s.data){const r=document.createElement("button");r.className="resume",r.textContent="从手动存档恢复",r.onclick=()=>{n.querySelector("p").textContent="确定用手动存档替换无法读取的进度吗？",r.textContent="确认恢复",r.onclick=()=>{Wi.manual("load",s)==="ok"?location.reload():n.querySelector("p").textContent="未能恢复，请刷新后重试。"}},n.append(r)}}document.body.append(n),n.showModal()}zt.save=()=>Dr(!0);rl.setMuted(zt.s.mute);zt.sound=(i,e)=>rl.play(i,e);zt.pop=il.pop;zt.fling=il.fling;window.addEventListener("pagehide",zt.save);document.addEventListener("visibilitychange",()=>Dr(document.hidden));window.addEventListener("storage",i=>{(i.key===Wi.key||i.key===null)&&Dr()});window.addEventListener("pageshow",i=>{i.persisted&&Dr()});window.addEventListener("hashchange",()=>{fu()!==ur&&(zt.save(),location.reload())});const Jc=wx(zt,rl,Wi),Rx=Xv();Dr();let qc=performance.now(),So=0,jc=2;const bo=1/60;function uu(i){requestAnimationFrame(uu);const e=Math.max(0,Math.min(.12,(i-qc)/1e3));if(qc=i,!(yA||zt.paused||document.hidden)){for(So+=e;So>=bo;)zt.tick(bo),So-=bo;zt.time>=jc&&(zt.save(),jc=zt.time+1),Rx(zt),fx(zt,e,Jc.zoom()),Jc.update()}}requestAnimationFrame(uu);
