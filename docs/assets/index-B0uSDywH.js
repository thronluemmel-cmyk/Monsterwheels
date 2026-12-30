(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Af="180",Zm=0,Gd=1,$m=2,Mp=1,yp=2,Ji=3,Ds=0,kn=1,On=2,As=0,co=1,Qc=2,Wd=3,Xd=4,jm=5,tr=100,Km=101,Jm=102,Qm=103,tg=104,eg=200,ng=201,ig=202,sg=203,vu=204,Mu=205,rg=206,og=207,ag=208,cg=209,lg=210,hg=211,ug=212,fg=213,dg=214,yu=0,Su=1,Eu=2,Mo=3,bu=4,wu=5,Tu=6,Au=7,Sp=0,pg=1,mg=2,Rs=0,gg=1,_g=2,xg=3,vg=4,Mg=5,yg=6,Sg=7,Ep=300,yo=301,So=302,tl=303,Ru=304,Dl=306,ya=1e3,ir=1001,Cu=1002,Kn=1003,Eg=1004,sc=1005,mi=1006,dh=1007,sr=1008,bg=1008,zi=1009,bp=1010,wp=1011,Sa=1012,Rf=1013,fr=1014,Ii=1015,Wa=1016,Cf=1017,Pf=1018,Ea=1020,Tp=35902,Ap=35899,Rp=1021,Cp=1022,gi=1023,ba=1026,wa=1027,Il=1028,Lf=1029,Pp=1030,Df=1031,If=1033,Hc=33776,Vc=33777,Gc=33778,Wc=33779,Pu=35840,Lu=35841,Du=35842,Iu=35843,Uu=36196,Nu=37492,Fu=37496,Ou=37808,zu=37809,Bu=37810,ku=37811,Hu=37812,Vu=37813,Gu=37814,Wu=37815,Xu=37816,qu=37817,Yu=37818,Zu=37819,$u=37820,ju=37821,Ku=36492,Ju=36494,Qu=36495,tf=36283,ef=36284,nf=36285,sf=36286,wg=3200,Tg=3201,Lp=0,Ag=1,Es="",cn="srgb",Eo="srgb-linear",el="linear",Pe="srgb",Ir=7680,qd=519,Rg=512,Cg=513,Pg=514,Dp=515,Lg=516,Dg=517,Ig=518,Ug=519,rf=35044,Uf=35048,Yd="300 es",Ui=2e3,nl=2001;class Po{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zd=1234567;const aa=Math.PI/180,Ta=180/Math.PI;function Oi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function Nf(n,t){return(n%t+t)%t}function Ng(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Fg(n,t,e){return n!==t?(e-n)/(t-n):0}function ca(n,t,e){return(1-e)*n+e*t}function Og(n,t,e,i){return ca(n,t,1-Math.exp(-e*i))}function zg(n,t=1){return t-Math.abs(Nf(n,t*2)-t)}function Bg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function kg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Hg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Vg(n,t){return n+Math.random()*(t-n)}function Gg(n){return n*(.5-Math.random())}function Wg(n){n!==void 0&&(Zd=n);let t=Zd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xg(n){return n*aa}function qg(n){return n*Ta}function Yg(n){return(n&n-1)===0&&n!==0}function Zg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function $g(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function jg(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function di(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ee(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Fe={DEG2RAD:aa,RAD2DEG:Ta,generateUUID:Oi,clamp:ae,euclideanModulo:Nf,mapLinear:Ng,inverseLerp:Fg,lerp:ca,damp:Og,pingpong:zg,smoothstep:Bg,smootherstep:kg,randInt:Hg,randFloat:Vg,randFloatSpread:Gg,seededRandom:Wg,degToRad:Xg,radToDeg:qg,isPowerOfTwo:Yg,ceilPowerOfTwo:Zg,floorPowerOfTwo:$g,setQuaternionFromProperEuler:jg,normalize:Ee,denormalize:di};class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class wr{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let p=1-a;const m=c*d+l*f+h*g+u*_,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const S=Math.sqrt(v),T=Math.atan2(S,m*M);p=Math.sin(p*T)/S,a=Math.sin(a*T)/S}const x=a*M;if(c=c*p+d*x,l=l*p+f*x,h=h*p+g*x,u=u*p+_*x,p===1-a){const S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($d.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($d.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ph.copy(this).projectOnVector(t),this.sub(ph)}reflect(t){return this.sub(ph.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ph=new D,$d=new wr;class se{constructor(t,e,i,s,r,o,a,c,l){se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],p=s[3],m=s[6],M=s[1],v=s[4],x=s[7],S=s[2],T=s[5],C=s[8];return r[0]=o*_+a*M+c*S,r[3]=o*p+a*v+c*T,r[6]=o*m+a*x+c*C,r[1]=l*_+h*M+u*S,r[4]=l*p+h*v+u*T,r[7]=l*m+h*x+u*C,r[2]=d*_+f*M+g*S,r[5]=d*p+f*v+g*T,r[8]=d*m+f*x+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(mh.makeScale(t,e)),this}rotate(t){return this.premultiply(mh.makeRotation(-t)),this}translate(t,e){return this.premultiply(mh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const mh=new se;function Ip(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kg(){const n=Aa("canvas");return n.style.display="block",n}const jd={};function Ra(n){n in jd||(jd[n]=!0,console.warn(n))}function Jg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Kd=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jd=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qg(){const n={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(s.r=lo(s.r),s.g=lo(s.g),s.b=lo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Es?el:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ra("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ra("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Eo]:{primaries:t,whitePoint:i,transfer:el,toXYZ:Kd,fromXYZ:Jd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:i,transfer:Pe,toXYZ:Kd,fromXYZ:Jd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}const ve=Qg();function as(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ur;class t2{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ur===void 0&&(Ur=Aa("canvas")),Ur.width=t.width,Ur.height=t.height;const s=Ur.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ur}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Aa("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(as(e[i]/255)*255):e[i]=as(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let e2=0;class Ff{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:e2++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gh(s[o].image)):r.push(gh(s[o]))}else r=gh(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function gh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?t2.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let n2=0;const _h=new D;class _n extends Po{constructor(t=_n.DEFAULT_IMAGE,e=_n.DEFAULT_MAPPING,i=ir,s=ir,r=mi,o=sr,a=gi,c=zi,l=_n.DEFAULT_ANISOTROPY,h=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n2++}),this.uuid=Oi(),this.name="",this.source=new Ff(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ep)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ya:t.x=t.x-Math.floor(t.x);break;case ir:t.x=t.x<0?0:1;break;case Cu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ya:t.y=t.y-Math.floor(t.y);break;case ir:t.y=t.y<0?0:1;break;case Cu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Ep;_n.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,i=0,s=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,x=(f+1)/2,S=(m+1)/2,T=(h+d)/4,C=(u+_)/4,R=(g+p)/4;return v>x&&v>S?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=C/i):x>S?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=T/s,r=R/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=C/r,s=R/r),this.set(i,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class i2 extends Po{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new _n(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:mi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ff(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Is extends i2{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Up extends _n{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class s2 extends _n{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hs{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rc.copy(i.boundingBox)),rc.applyMatrix4(t.matrixWorld),this.union(rc)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bo),oc.subVectors(this.max,Bo),Nr.subVectors(t.a,Bo),Fr.subVectors(t.b,Bo),Or.subVectors(t.c,Bo),gs.subVectors(Fr,Nr),_s.subVectors(Or,Fr),qs.subVectors(Nr,Or);let e=[0,-gs.z,gs.y,0,-_s.z,_s.y,0,-qs.z,qs.y,gs.z,0,-gs.x,_s.z,0,-_s.x,qs.z,0,-qs.x,-gs.y,gs.x,0,-_s.y,_s.x,0,-qs.y,qs.x,0];return!xh(e,Nr,Fr,Or,oc)||(e=[1,0,0,0,1,0,0,0,1],!xh(e,Nr,Fr,Or,oc))?!1:(ac.crossVectors(gs,_s),e=[ac.x,ac.y,ac.z],xh(e,Nr,Fr,Or,oc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Yi=[new D,new D,new D,new D,new D,new D,new D,new D],li=new D,rc=new Hs,Nr=new D,Fr=new D,Or=new D,gs=new D,_s=new D,qs=new D,Bo=new D,oc=new D,ac=new D,Ys=new D;function xh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ys.fromArray(n,r);const a=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),c=t.dot(Ys),l=e.dot(Ys),h=i.dot(Ys);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const r2=new Hs,ko=new D,vh=new D;class Lo{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):r2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ko.subVectors(t,this.center);const e=ko.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ko,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ko.copy(t.center).add(vh)),this.expandByPoint(ko.copy(t.center).sub(vh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Zi=new D,Mh=new D,cc=new D,xs=new D,yh=new D,lc=new D,Sh=new D;class Of{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Mh.copy(t).add(e).multiplyScalar(.5),cc.copy(e).sub(t).normalize(),xs.copy(this.origin).sub(Mh);const r=t.distanceTo(e)*.5,o=-this.direction.dot(cc),a=xs.dot(this.direction),c=-xs.dot(cc),l=xs.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mh).addScaledVector(cc,d),f}intersectSphere(t,e){Zi.subVectors(t.center,this.origin);const i=Zi.dot(this.direction),s=Zi.dot(Zi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,i,s,r){yh.subVectors(e,t),lc.subVectors(i,t),Sh.crossVectors(yh,lc);let o=this.direction.dot(Sh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xs.subVectors(this.origin,t);const c=a*this.direction.dot(lc.crossVectors(xs,lc));if(c<0)return null;const l=a*this.direction.dot(yh.cross(xs));if(l<0||c+l>o)return null;const h=-a*xs.dot(Sh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,i,s,r,o,a,c,l,h,u,d,f,g,_,p){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,d,f,g,_,p)}set(t,e,i,s,r,o,a,c,l,h,u,d,f,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/zr.setFromMatrixColumn(t,0).length(),r=1/zr.setFromMatrixColumn(t,1).length(),o=1/zr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(o2,t,a2)}lookAt(t,e,i){const s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),vs.crossVectors(i,qn),vs.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),vs.crossVectors(i,qn)),vs.normalize(),hc.crossVectors(qn,vs),s[0]=vs.x,s[4]=hc.x,s[8]=qn.x,s[1]=vs.y,s[5]=hc.y,s[9]=qn.y,s[2]=vs.z,s[6]=hc.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],M=i[3],v=i[7],x=i[11],S=i[15],T=s[0],C=s[4],R=s[8],y=s[12],E=s[1],L=s[5],F=s[9],V=s[13],k=s[2],H=s[6],q=s[10],j=s[14],Y=s[3],ft=s[7],Et=s[11],Pt=s[15];return r[0]=o*T+a*E+c*k+l*Y,r[4]=o*C+a*L+c*H+l*ft,r[8]=o*R+a*F+c*q+l*Et,r[12]=o*y+a*V+c*j+l*Pt,r[1]=h*T+u*E+d*k+f*Y,r[5]=h*C+u*L+d*H+f*ft,r[9]=h*R+u*F+d*q+f*Et,r[13]=h*y+u*V+d*j+f*Pt,r[2]=g*T+_*E+p*k+m*Y,r[6]=g*C+_*L+p*H+m*ft,r[10]=g*R+_*F+p*q+m*Et,r[14]=g*y+_*V+p*j+m*Pt,r[3]=M*T+v*E+x*k+S*Y,r[7]=M*C+v*L+x*H+S*ft,r[11]=M*R+v*F+x*q+S*Et,r[15]=M*y+v*V+x*j+S*Pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*f-i*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+p*(+e*l*u-e*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+m*(-s*a*h-e*c*u+e*a*d+s*o*u-i*o*d+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],M=u*p*l-_*d*l+_*c*f-a*p*f-u*c*m+a*d*m,v=g*d*l-h*p*l-g*c*f+o*p*f+h*c*m-o*d*m,x=h*_*l-g*u*l+g*a*f-o*_*f-h*a*m+o*u*m,S=g*u*c-h*_*c-g*a*d+o*_*d+h*a*p-o*u*p,T=e*M+i*v+s*x+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=M*C,t[1]=(_*d*r-u*p*r-_*s*f+i*p*f+u*s*m-i*d*m)*C,t[2]=(a*p*r-_*c*r+_*s*l-i*p*l-a*s*m+i*c*m)*C,t[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*f-i*c*f)*C,t[4]=v*C,t[5]=(h*p*r-g*d*r+g*s*f-e*p*f-h*s*m+e*d*m)*C,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*C,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*C,t[8]=x*C,t[9]=(g*u*r-h*_*r-g*i*f+e*_*f+h*i*m-e*u*m)*C,t[10]=(o*_*r-g*a*r+g*i*l-e*_*l-o*i*m+e*a*m)*C,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*f-e*a*f)*C,t[12]=S*C,t[13]=(h*_*s-g*u*s+g*i*d-e*_*d-h*i*p+e*u*p)*C,t[14]=(g*a*s-o*_*s-g*i*c+e*_*c+o*i*p-e*a*p)*C,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*d+e*a*d)*C,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,p=o*u,m=a*u,M=c*l,v=c*h,x=c*u,S=i.x,T=i.y,C=i.z;return s[0]=(1-(_+m))*S,s[1]=(f+x)*S,s[2]=(g-v)*S,s[3]=0,s[4]=(f-x)*T,s[5]=(1-(d+m))*T,s[6]=(p+M)*T,s[7]=0,s[8]=(g+v)*C,s[9]=(p-M)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=zr.set(s[0],s[1],s[2]).length();const o=zr.set(s[4],s[5],s[6]).length(),a=zr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hi.copy(this);const l=1/r,h=1/o,u=1/a;return hi.elements[0]*=l,hi.elements[1]*=l,hi.elements[2]*=l,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,e.setFromRotationMatrix(hi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ui,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Ui)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===nl)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ui,c=!1){const l=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Ui)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===nl)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const zr=new D,hi=new pe,o2=new D(0,0,0),a2=new D(1,1,1),vs=new D,hc=new D,qn=new D,Qd=new pe,t0=new wr;class Bi{constructor(t=0,e=0,i=0,s=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return t0.setFromEuler(this),this.setFromQuaternion(t0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class zf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let c2=0;const e0=new D,Br=new wr,$i=new pe,uc=new D,Ho=new D,l2=new D,h2=new wr,n0=new D(1,0,0),i0=new D(0,1,0),s0=new D(0,0,1),r0={type:"added"},u2={type:"removed"},kr={type:"childadded",child:null},Eh={type:"childremoved",child:null};class Ke extends Po{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c2++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();const t=new D,e=new Bi,i=new wr,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new se}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(n0,t)}rotateY(t){return this.rotateOnAxis(i0,t)}rotateZ(t){return this.rotateOnAxis(s0,t)}translateOnAxis(t,e){return e0.copy(t).applyQuaternion(this.quaternion),this.position.add(e0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(n0,t)}translateY(t){return this.translateOnAxis(i0,t)}translateZ(t){return this.translateOnAxis(s0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?uc.copy(t):uc.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Ho,uc,this.up):$i.lookAt(uc,Ho,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),Br.setFromRotationMatrix($i),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(r0),kr.child=t,this.dispatchEvent(kr),kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(u2),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(r0),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,t,l2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,h2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ke.DEFAULT_UP=new D(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ui=new D,ji=new D,bh=new D,Ki=new D,Hr=new D,Vr=new D,o0=new D,wh=new D,Th=new D,Ah=new D,Rh=new Te,Ch=new Te,Ph=new Te;class oi{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ui.subVectors(t,e),s.cross(ui);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ui.subVectors(s,e),ji.subVectors(i,e),bh.subVectors(t,e);const o=ui.dot(ui),a=ui.dot(ji),c=ui.dot(bh),l=ji.dot(ji),h=ji.dot(bh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ki.x),c.addScaledVector(o,Ki.y),c.addScaledVector(a,Ki.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Rh.setScalar(0),Ch.setScalar(0),Ph.setScalar(0),Rh.fromBufferAttribute(t,e),Ch.fromBufferAttribute(t,i),Ph.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Rh,r.x),o.addScaledVector(Ch,r.y),o.addScaledVector(Ph,r.z),o}static isFrontFacing(t,e,i,s){return ui.subVectors(i,e),ji.subVectors(t,e),ui.cross(ji).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),ui.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return oi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return oi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return oi.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return oi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return oi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Hr.subVectors(s,i),Vr.subVectors(r,i),wh.subVectors(t,i);const c=Hr.dot(wh),l=Vr.dot(wh);if(c<=0&&l<=0)return e.copy(i);Th.subVectors(t,s);const h=Hr.dot(Th),u=Vr.dot(Th);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Hr,o);Ah.subVectors(t,r);const f=Hr.dot(Ah),g=Vr.dot(Ah);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Vr,a);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return o0.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(o0,a);const m=1/(p+_+d);return o=_*m,a=d*m,e.copy(i).addScaledVector(Hr,o).addScaledVector(Vr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},fc={h:0,s:0,l:0};function Lh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Kt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ve.workingColorSpace){if(t=Nf(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Lh(o,r,t+1/3),this.g=Lh(o,r,t),this.b=Lh(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){const i=Np[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=lo(t.r),this.g=lo(t.g),this.b=lo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return ve.workingToColorSpace(yn.copy(this),t),Math.round(ae(yn.r*255,0,255))*65536+Math.round(ae(yn.g*255,0,255))*256+Math.round(ae(yn.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(yn.copy(this),e);const i=yn.r,s=yn.g,r=yn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=cn){ve.workingToColorSpace(yn.copy(this),t);const e=yn.r,i=yn.g,s=yn.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ms),this.setHSL(Ms.h+t,Ms.s+e,Ms.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ms),t.getHSL(fc);const i=ca(Ms.h,fc.h,e),s=ca(Ms.s,fc.s,e),r=ca(Ms.l,fc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new Kt;Kt.NAMES=Np;let f2=0;class Tr extends Po{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f2++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=co,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vu,this.blendDst=Mu,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==co&&(i.blending=this.blending),this.side!==Ds&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vu&&(i.blendSrc=this.blendSrc),this.blendDst!==Mu&&(i.blendDst=this.blendDst),this.blendEquation!==tr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Mo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class hn extends Tr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Sp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const tn=new D,dc=new ot;let d2=0;class Ln{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=rf,this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)dc.fromBufferAttribute(this,e),dc.applyMatrix3(t),this.setXY(e,dc.x,dc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=di(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=di(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=di(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=di(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rf&&(t.usage=this.usage),t}}class Fp extends Ln{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Op extends Ln{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class fe extends Ln{constructor(t,e,i){super(new Float32Array(t),e,i)}}let p2=0;const ii=new pe,Dh=new Ke,Gr=new D,Yn=new Hs,Vo=new Hs,on=new D;class Qe extends Po{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p2++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ip(t)?Op:Fp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,i){return ii.makeTranslation(t,e,i),this.applyMatrix4(ii),this}scale(t,e,i){return ii.makeScale(t,e,i),this.applyMatrix4(ii),this}lookAt(t){return Dh.lookAt(t),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Vo.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Yn.min,Vo.min),Yn.expandByPoint(on),on.addVectors(Yn.max,Vo.max),Yn.expandByPoint(on)):(Yn.expandByPoint(Vo.min),Yn.expandByPoint(Vo.max))}Yn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(on));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)on.fromBufferAttribute(a,l),c&&(Gr.fromBufferAttribute(t,l),on.add(Gr)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ln(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new D,c[R]=new D;const l=new D,h=new D,u=new D,d=new ot,f=new ot,g=new ot,_=new D,p=new D;function m(R,y,E){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,E),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,E),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[R].add(_),a[y].add(_),a[E].add(_),c[R].add(p),c[y].add(p),c[E].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,y=M.length;R<y;++R){const E=M[R],L=E.start,F=E.count;for(let V=L,k=L+F;V<k;V+=3)m(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const v=new D,x=new D,S=new D,T=new D;function C(R){S.fromBufferAttribute(s,R),T.copy(S);const y=a[R];v.copy(y),v.sub(S.multiplyScalar(S.dot(y))).normalize(),x.crossVectors(T,y);const L=x.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,L)}for(let R=0,y=M.length;R<y;++R){const E=M[R],L=E.start,F=E.count;for(let V=L,k=L+F;V<k;V+=3)C(t.getX(V+0)),C(t.getX(V+1)),C(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ln(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new Ln(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Qe,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const a0=new pe,Zs=new Of,pc=new Lo,c0=new D,mc=new D,gc=new D,_c=new D,Ih=new D,xc=new D,l0=new D,vc=new D;class ue extends Ke{constructor(t=new Qe,e=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){xc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Ih.fromBufferAttribute(u,t),o?xc.addScaledVector(Ih,h):xc.addScaledVector(Ih.sub(e),h))}e.add(xc)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pc.copy(i.boundingSphere),pc.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(pc.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(pc,c0)===null||Zs.origin.distanceToSquared(c0)>(t.far-t.near)**2))&&(a0.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(a0),!(i.boundingBox!==null&&Zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=M,S=v;x<S;x+=3){const T=a.getX(x),C=a.getX(x+1),R=a.getX(x+2);s=Mc(this,m,t,i,l,h,u,T,C,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const M=a.getX(p),v=a.getX(p+1),x=a.getX(p+2);s=Mc(this,o,t,i,l,h,u,M,v,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),v=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let x=M,S=v;x<S;x+=3){const T=x,C=x+1,R=x+2;s=Mc(this,m,t,i,l,h,u,T,C,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const M=p,v=p+1,x=p+2;s=Mc(this,o,t,i,l,h,u,M,v,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function m2(n,t,e,i,s,r,o,a){let c;if(t.side===kn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ds,a),c===null)return null;vc.copy(a),vc.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(vc);return l<e.near||l>e.far?null:{distance:l,point:vc.clone(),object:n}}function Mc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,mc),n.getVertexPosition(c,gc),n.getVertexPosition(l,_c);const h=m2(n,t,e,i,mc,gc,_c,l0);if(h){const u=new D;oi.getBarycoord(l0,mc,gc,_c,u),s&&(h.uv=oi.getInterpolatedAttribute(s,a,c,l,u,new ot)),r&&(h.uv1=oi.getInterpolatedAttribute(r,a,c,l,u,new ot)),o&&(h.normal=oi.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new D,materialIndex:0};oi.getNormal(mc,gc,_c,d.normal),h.face=d,h.barycoord=u}return h}class Vs extends Qe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function g(_,p,m,M,v,x,S,T,C,R,y){const E=x/C,L=S/R,F=x/2,V=S/2,k=T/2,H=C+1,q=R+1;let j=0,Y=0;const ft=new D;for(let Et=0;Et<q;Et++){const Pt=Et*L-V;for(let ne=0;ne<H;ne++){const de=ne*E-F;ft[_]=de*M,ft[p]=Pt*v,ft[m]=k,l.push(ft.x,ft.y,ft.z),ft[_]=0,ft[p]=0,ft[m]=T>0?1:-1,h.push(ft.x,ft.y,ft.z),u.push(ne/C),u.push(1-Et/R),j+=1}}for(let Et=0;Et<R;Et++)for(let Pt=0;Pt<C;Pt++){const ne=d+Pt+H*Et,de=d+Pt+H*(Et+1),Se=d+(Pt+1)+H*(Et+1),me=d+(Pt+1)+H*Et;c.push(ne,de,me),c.push(de,Se,me),Y+=6}a.addGroup(f,Y,y),f+=Y,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function bo(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Rn(n){const t={};for(let e=0;e<n.length;e++){const i=bo(n[e]);for(const s in i)t[s]=i[s]}return t}function g2(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function zp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}const _2={clone:bo,merge:Rn};var x2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hs extends Tr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x2,this.fragmentShader=v2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bo(t.uniforms),this.uniformsGroups=g2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Bp extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ys=new D,h0=new ot,u0=new ot;class Fn extends Bp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ys.x,ys.y).multiplyScalar(-t/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ys.x,ys.y).multiplyScalar(-t/ys.z)}getViewSize(t,e){return this.getViewBounds(t,h0,u0),e.subVectors(u0,h0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(aa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Wr=-90,Xr=1;class M2 extends Ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Fn(Wr,Xr,t,e);s.layers=this.layers,this.add(s);const r=new Fn(Wr,Xr,t,e);r.layers=this.layers,this.add(r);const o=new Fn(Wr,Xr,t,e);o.layers=this.layers,this.add(o);const a=new Fn(Wr,Xr,t,e);a.layers=this.layers,this.add(a);const c=new Fn(Wr,Xr,t,e);c.layers=this.layers,this.add(c);const l=new Fn(Wr,Xr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===nl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class kp extends _n{constructor(t=[],e=yo,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class y2 extends Is{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new kp(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vs(5,5,5),r=new hs({name:"CubemapFromEquirect",uniforms:bo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kn,blending:As});r.uniforms.tEquirect.value=e;const o=new ue(s,r),a=e.minFilter;return e.minFilter===sr&&(e.minFilter=mi),new M2(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class ee extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const S2={type:"move"};class Uh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,i),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(S2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ee;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Bf{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new Bf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Xa extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class E2{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rf,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const An=new D;class il{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=di(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=di(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=di(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=di(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=di(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new il(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Hp extends Tr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let qr;const Go=new D,Yr=new D,Zr=new D,$r=new ot,Wo=new ot,Vp=new pe,yc=new D,Xo=new D,Sc=new D,f0=new ot,Nh=new ot,d0=new ot;class b2 extends Ke{constructor(t=new Hp){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new Qe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new E2(e,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new il(i,3,0,!1)),qr.setAttribute("uv",new il(i,2,3,!1))}this.geometry=qr,this.material=t,this.center=new ot(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),Vp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-Zr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Ec(yc.set(-.5,-.5,0),Zr,o,Yr,s,r),Ec(Xo.set(.5,-.5,0),Zr,o,Yr,s,r),Ec(Sc.set(.5,.5,0),Zr,o,Yr,s,r),f0.set(0,0),Nh.set(1,0),d0.set(1,1);let a=t.ray.intersectTriangle(yc,Xo,Sc,!1,Go);if(a===null&&(Ec(Xo.set(-.5,.5,0),Zr,o,Yr,s,r),Nh.set(0,1),a=t.ray.intersectTriangle(yc,Sc,Xo,!1,Go),a===null))return;const c=t.ray.origin.distanceTo(Go);c<t.near||c>t.far||e.push({distance:c,point:Go.clone(),uv:oi.getInterpolation(Go,yc,Xo,Sc,f0,Nh,d0,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ec(n,t,e,i,s,r){$r.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Wo.x=r*$r.x-s*$r.y,Wo.y=s*$r.x+r*$r.y):Wo.copy($r),n.copy(t),n.x+=Wo.x,n.y+=Wo.y,n.applyMatrix4(Vp)}class Gp extends _n{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Kn,h=Kn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class p0 extends Ln{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const jr=new pe,m0=new pe,bc=[],g0=new Hs,w2=new pe,qo=new ue,Yo=new Lo;class ki extends ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new p0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,w2)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,jr),g0.copy(t.boundingBox).applyMatrix4(jr),this.boundingBox.union(g0)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Lo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,jr),Yo.copy(t.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(Yo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(qo.geometry=this.geometry,qo.material=this.material,qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(i),t.ray.intersectsSphere(Yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,jr),m0.multiplyMatrices(i,jr),qo.matrixWorld=m0,qo.raycast(t,bc);for(let o=0,a=bc.length;o<a;o++){const c=bc[o];c.instanceId=r,c.object=this,e.push(c)}bc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new p0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gp(new Float32Array(s*this.count),s,this.count,Il,Ii));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Fh=new D,T2=new D,A2=new se;class Js{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Fh.subVectors(i,e).cross(T2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Fh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||A2.getNormalMatrix(t),s=this.coplanarPoint(Fh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $s=new Lo,R2=new ot(.5,.5),wc=new D;class Ul{constructor(t=new Js,e=new Js,i=new Js,s=new Js,r=new Js,o=new Js){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ui,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],M=r[12],v=r[13],x=r[14],S=r[15];if(s[0].setComponents(l-o,f-h,m-g,S-M).normalize(),s[1].setComponents(l+o,f+h,m+g,S+M).normalize(),s[2].setComponents(l+a,f+u,m+_,S+v).normalize(),s[3].setComponents(l-a,f-u,m-_,S-v).normalize(),i)s[4].setComponents(c,d,p,x).normalize(),s[5].setComponents(l-c,f-d,m-p,S-x).normalize();else if(s[4].setComponents(l-c,f-d,m-p,S-x).normalize(),e===Ui)s[5].setComponents(l+c,f+d,m+p,S+x).normalize();else if(e===nl)s[5].setComponents(c,d,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(t){$s.center.set(0,0,0);const e=R2.distanceTo(t.center);return $s.radius=.7071067811865476+e,$s.applyMatrix4(t.matrixWorld),this.intersectsSphere($s)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(wc.x=s.normal.x>0?t.max.x:t.min.x,wc.y=s.normal.y>0?t.max.y:t.min.y,wc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Wp extends Tr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const _0=new pe,of=new Of,Tc=new Lo,Ac=new D;class C2 extends Ke{constructor(t=new Qe,e=new Wp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tc.copy(i.boundingSphere),Tc.applyMatrix4(s),Tc.radius+=r,t.ray.intersectsSphere(Tc)===!1)return;_0.copy(s).invert(),of.copy(t.ray).applyMatrix4(_0);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const p=l.getX(g);Ac.fromBufferAttribute(u,p),x0(Ac,p,c,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Ac.fromBufferAttribute(u,g),x0(Ac,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function x0(n,t,e,i,s,r,o){const a=of.distanceSqToPoint(n);if(a<e){const c=new D;of.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Ar extends _n{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xp extends _n{constructor(t,e,i=fr,s,r,o,a=Kn,c=Kn,l,h=ba,u=1){if(h!==ba&&h!==wa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ff(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class qp extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class kf extends Qe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new D,h=new ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kf(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class xn extends Qe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],p=i/2;let m=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function M(){const x=new D,S=new D;let T=0;const C=(e-t)/i;for(let R=0;R<=r;R++){const y=[],E=R/r,L=E*(e-t)+t;for(let F=0;F<=s;F++){const V=F/s,k=V*c+a,H=Math.sin(k),q=Math.cos(k);S.x=L*H,S.y=-E*i+p,S.z=L*q,u.push(S.x,S.y,S.z),x.set(H,C,q).normalize(),d.push(x.x,x.y,x.z),f.push(V,1-E),y.push(g++)}_.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){const E=_[y][R],L=_[y+1][R],F=_[y+1][R+1],V=_[y][R+1];(t>0||y!==0)&&(h.push(E,L,V),T+=3),(e>0||y!==r-1)&&(h.push(L,F,V),T+=3)}l.addGroup(m,T,0),m+=T}function v(x){const S=g,T=new ot,C=new D;let R=0;const y=x===!0?t:e,E=x===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,p*E,0),d.push(0,E,0),f.push(.5,.5),g++;const L=g;for(let F=0;F<=s;F++){const k=F/s*c+a,H=Math.cos(k),q=Math.sin(k);C.x=y*q,C.y=p*E,C.z=y*H,u.push(C.x,C.y,C.z),d.push(0,E,0),T.x=H*.5+.5,T.y=q*.5*E+.5,f.push(T.x,T.y),g++}for(let F=0;F<s;F++){const V=S+F,k=L+F;x===!0?h.push(k,k+1,V):h.push(k+1,k,V),R+=3}l.addGroup(m,R,x===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gn extends xn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Gn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Nl extends Qe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const v=new D,x=new D,S=new D;for(let T=0;T<e.length;T+=3)f(e[T+0],v),f(e[T+1],x),f(e[T+2],S),c(v,x,S,M)}function c(M,v,x,S){const T=S+1,C=[];for(let R=0;R<=T;R++){C[R]=[];const y=M.clone().lerp(x,R/T),E=v.clone().lerp(x,R/T),L=T-R;for(let F=0;F<=L;F++)F===0&&R===T?C[R][F]=y:C[R][F]=y.clone().lerp(E,F/L)}for(let R=0;R<T;R++)for(let y=0;y<2*(T-R)-1;y++){const E=Math.floor(y/2);y%2===0?(d(C[R][E+1]),d(C[R+1][E]),d(C[R][E])):(d(C[R][E+1]),d(C[R+1][E+1]),d(C[R+1][E]))}}function l(M){const v=new D;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(M),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){const M=new D;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const x=p(M)/2/Math.PI+.5,S=m(M)/Math.PI+.5;o.push(x,1-S)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const v=o[M+0],x=o[M+2],S=o[M+4],T=Math.max(v,x,S),C=Math.min(v,x,S);T>.9&&C<.1&&(v<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),S<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,v){const x=M*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){const M=new D,v=new D,x=new D,S=new D,T=new ot,C=new ot,R=new ot;for(let y=0,E=0;y<r.length;y+=9,E+=6){M.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),T.set(o[E+0],o[E+1]),C.set(o[E+2],o[E+3]),R.set(o[E+4],o[E+5]),S.copy(M).add(v).add(x).divideScalar(3);const L=p(S);_(T,E+0,M,L),_(C,E+2,v,L),_(R,E+4,x,L)}}function _(M,v,x,S){S<0&&M.x===1&&(o[v]=M.x-1),x.x===0&&x.z===0&&(o[v]=S/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nl(t.vertices,t.indices,t.radius,t.details)}}class qa extends Nl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new qa(t.radius,t.detail)}}class Wi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ot:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new D,s=[],r=[],o=[],a=new D,c=new pe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ae(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Hf extends Wi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ot){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class P2 extends Hf{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Vf(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Rc=new D,Oh=new Vf,zh=new Vf,Bh=new Vf;class Ya extends Wi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Rc.subVectors(s[0],s[1]).add(s[0]),l=Rc);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Rc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Rc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Oh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,p),zh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,p),Bh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Oh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),zh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Bh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Oh.calc(c),zh.calc(c),Bh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function v0(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function L2(n,t){const e=1-n;return e*e*t}function D2(n,t){return 2*(1-n)*n*t}function I2(n,t){return n*n*t}function la(n,t,e,i){return L2(n,t)+D2(n,e)+I2(n,i)}function U2(n,t){const e=1-n;return e*e*e*t}function N2(n,t){const e=1-n;return 3*e*e*n*t}function F2(n,t){return 3*(1-n)*n*n*t}function O2(n,t){return n*n*n*t}function ha(n,t,e,i,s){return U2(n,t)+N2(n,e)+F2(n,i)+O2(n,s)}class Gf extends Wi{constructor(t=new ot,e=new ot,i=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ot){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ha(t,s.x,r.x,o.x,a.x),ha(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class z2 extends Wi{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ha(t,s.x,r.x,o.x,a.x),ha(t,s.y,r.y,o.y,a.y),ha(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yp extends Wi{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class B2 extends Wi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zp extends Wi{constructor(t=new ot,e=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ot){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(la(t,s.x,r.x,o.x),la(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $p extends Wi{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(la(t,s.x,r.x,o.x),la(t,s.y,r.y,o.y),la(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jp extends Wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(v0(a,c.x,l.x,h.x,u.x),v0(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ot().fromArray(s))}return this}}var sl=Object.freeze({__proto__:null,ArcCurve:P2,CatmullRomCurve3:Ya,CubicBezierCurve:Gf,CubicBezierCurve3:z2,EllipseCurve:Hf,LineCurve:Yp,LineCurve3:B2,QuadraticBezierCurve:Zp,QuadraticBezierCurve3:$p,SplineCurve:jp});class k2 extends Wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sl[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new sl[s.type]().fromJSON(s))}return this}}class M0 extends k2{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Yp(this.currentPoint.clone(),new ot(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Zp(this.currentPoint.clone(),new ot(t,e),new ot(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new Gf(this.currentPoint.clone(),new ot(t,e),new ot(i,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new jp(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){const l=new Hf(t,e,i,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Fl extends M0{constructor(t){super(t),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new M0().fromJSON(s))}return this}}function H2(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Kp(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=q2(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){const f=n[d],g=n[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Ca(r,o,e,a,c,l,0),o}function Kp(n,t,e,i,s){let r;if(s===i_(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=y0(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=y0(o/i|0,n[o],n[o+1],r);return r&&wo(r,r.next)&&(La(r),r=r.next),r}function dr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(wo(e,e.next)||Ye(e.prev,e,e.next)===0)){if(La(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ca(n,t,e,i,s,r,o){if(!n)return;!o&&r&&K2(n,i,s,r);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?G2(n,i,s,r):V2(n)){t.push(c.i,n.i,l.i),La(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=W2(dr(n),t),Ca(n,t,e,i,s,r,2)):o===2&&X2(n,t,e,i,s,r):Ca(dr(n),t,e,i,s,r,1);break}}}function V2(n){const t=n.prev,e=n,i=n.next;if(Ye(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&na(s,a,r,c,o,l,g.x,g.y)&&Ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function G2(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Ye(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(h,u,d),_=Math.max(a,c,l),p=Math.max(h,u,d),m=af(f,g,t,e,i),M=af(_,p,t,e,i);let v=n.prevZ,x=n.nextZ;for(;v&&v.z>=m&&x&&x.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&na(a,h,c,u,l,d,v.x,v.y)&&Ye(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&na(a,h,c,u,l,d,x.x,x.y)&&Ye(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&na(a,h,c,u,l,d,v.x,v.y)&&Ye(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&na(a,h,c,u,l,d,x.x,x.y)&&Ye(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function W2(n,t){let e=n;do{const i=e.prev,s=e.next.next;!wo(i,s)&&Qp(i,e,e.next,s)&&Pa(i,s)&&Pa(s,i)&&(t.push(i.i,e.i,s.i),La(e),La(e.next),e=n=s),e=e.next}while(e!==n);return dr(e)}function X2(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&t_(o,a)){let c=t1(o,a);o=dr(o,o.next),c=dr(c,c.next),Ca(o,t,e,i,s,r,0),Ca(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function q2(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Kp(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Q2(l))}s.sort(Y2);for(let r=0;r<s.length;r++)e=Z2(s[r],e);return e}function Y2(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Z2(n,t){const e=$2(n,t);if(!e)return t;const i=t1(e,n);return dr(i,i.next),dr(e,e.next)}function $2(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(wo(n,e))return e;do{if(wo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Jp(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){const u=Math.abs(s-e.y)/(i-e.x);Pa(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&j2(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function j2(n,t){return Ye(n.prev,n,t.prev)<0&&Ye(t.next,n,n.next)<0}function K2(n,t,e,i){let s=n;do s.z===0&&(s.z=af(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,J2(s)}function J2(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function af(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Q2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Jp(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function na(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Jp(n,t,e,i,s,r,o,a)}function t_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!e_(n,t)&&(Pa(n,t)&&Pa(t,n)&&n_(n,t)&&(Ye(n.prev,n,t.prev)||Ye(n,t.prev,t))||wo(n,t)&&Ye(n.prev,n,n.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function wo(n,t){return n.x===t.x&&n.y===t.y}function Qp(n,t,e,i){const s=Pc(Ye(n,t,e)),r=Pc(Ye(n,t,i)),o=Pc(Ye(e,i,n)),a=Pc(Ye(e,i,t));return!!(s!==r&&o!==a||s===0&&Cc(n,e,t)||r===0&&Cc(n,i,t)||o===0&&Cc(e,n,i)||a===0&&Cc(e,t,i))}function Cc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Pc(n){return n>0?1:n<0?-1:0}function e_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Qp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Pa(n,t){return Ye(n.prev,n,n.next)<0?Ye(n,t,n.next)>=0&&Ye(n,n.prev,t)>=0:Ye(n,t,n.prev)<0||Ye(n,n.next,t)<0}function n_(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function t1(n,t){const e=cf(n.i,n.x,n.y),i=cf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function y0(n,t,e,i){const s=cf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function La(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function cf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function i_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class s_{static triangulate(t,e,i=2){return H2(t,e,i)}}class is{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return is.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];S0(t),E0(i,t);let o=t.length;e.forEach(S0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,E0(i,e[c]);const a=s_.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function S0(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function E0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Wf extends Qe{constructor(t=new Fl([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:r_;let v,x=!1,S,T,C,R;m&&(v=m.getSpacedPoints(h),x=!0,d=!1,S=m.computeFrenetFrames(h,!1),T=new D,C=new D,R=new D),d||(p=0,f=0,g=0,_=0);const y=a.extractPoints(l);let E=y.shape;const L=y.holes;if(!is.isClockWise(E)){E=E.reverse();for(let it=0,tt=L.length;it<tt;it++){const Q=L[it];is.isClockWise(Q)&&(L[it]=Q.reverse())}}function V(it){const Q=10000000000000001e-36;let J=it[0];for(let gt=1;gt<=it.length;gt++){const ct=gt%it.length,_t=it[ct],Qt=_t.x-J.x,Jt=_t.y-J.y,P=Qt*Qt+Jt*Jt,b=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(J.x),Math.abs(J.y)),B=Q*b*b;if(P<=B){it.splice(ct,1),gt--;continue}J=_t}}V(E),L.forEach(V);const k=L.length,H=E;for(let it=0;it<k;it++){const tt=L[it];E=E.concat(tt)}function q(it,tt,Q){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(tt,Q)}const j=E.length;function Y(it,tt,Q){let J,gt,ct;const _t=it.x-tt.x,Qt=it.y-tt.y,Jt=Q.x-it.x,P=Q.y-it.y,b=_t*_t+Qt*Qt,B=_t*P-Qt*Jt;if(Math.abs(B)>Number.EPSILON){const Z=Math.sqrt(b),nt=Math.sqrt(Jt*Jt+P*P),$=tt.x-Qt/Z,Bt=tt.y+_t/Z,pt=Q.x-P/nt,Ft=Q.y+Jt/nt,Ot=((pt-$)*P-(Ft-Bt)*Jt)/(_t*P-Qt*Jt);J=$+_t*Ot-it.x,gt=Bt+Qt*Ot-it.y;const lt=J*J+gt*gt;if(lt<=2)return new ot(J,gt);ct=Math.sqrt(lt/2)}else{let Z=!1;_t>Number.EPSILON?Jt>Number.EPSILON&&(Z=!0):_t<-Number.EPSILON?Jt<-Number.EPSILON&&(Z=!0):Math.sign(Qt)===Math.sign(P)&&(Z=!0),Z?(J=-Qt,gt=_t,ct=Math.sqrt(b)):(J=_t,gt=Qt,ct=Math.sqrt(b/2))}return new ot(J/ct,gt/ct)}const ft=[];for(let it=0,tt=H.length,Q=tt-1,J=it+1;it<tt;it++,Q++,J++)Q===tt&&(Q=0),J===tt&&(J=0),ft[it]=Y(H[it],H[Q],H[J]);const Et=[];let Pt,ne=ft.concat();for(let it=0,tt=k;it<tt;it++){const Q=L[it];Pt=[];for(let J=0,gt=Q.length,ct=gt-1,_t=J+1;J<gt;J++,ct++,_t++)ct===gt&&(ct=0),_t===gt&&(_t=0),Pt[J]=Y(Q[J],Q[ct],Q[_t]);Et.push(Pt),ne=ne.concat(Pt)}let de;if(p===0)de=is.triangulateShape(H,L);else{const it=[],tt=[];for(let Q=0;Q<p;Q++){const J=Q/p,gt=f*Math.cos(J*Math.PI/2),ct=g*Math.sin(J*Math.PI/2)+_;for(let _t=0,Qt=H.length;_t<Qt;_t++){const Jt=q(H[_t],ft[_t],ct);Vt(Jt.x,Jt.y,-gt),J===0&&it.push(Jt)}for(let _t=0,Qt=k;_t<Qt;_t++){const Jt=L[_t];Pt=Et[_t];const P=[];for(let b=0,B=Jt.length;b<B;b++){const Z=q(Jt[b],Pt[b],ct);Vt(Z.x,Z.y,-gt),J===0&&P.push(Z)}J===0&&tt.push(P)}}de=is.triangulateShape(it,tt)}const Se=de.length,me=g+_;for(let it=0;it<j;it++){const tt=d?q(E[it],ne[it],me):E[it];x?(C.copy(S.normals[0]).multiplyScalar(tt.x),T.copy(S.binormals[0]).multiplyScalar(tt.y),R.copy(v[0]).add(C).add(T),Vt(R.x,R.y,R.z)):Vt(tt.x,tt.y,0)}for(let it=1;it<=h;it++)for(let tt=0;tt<j;tt++){const Q=d?q(E[tt],ne[tt],me):E[tt];x?(C.copy(S.normals[it]).multiplyScalar(Q.x),T.copy(S.binormals[it]).multiplyScalar(Q.y),R.copy(v[it]).add(C).add(T),Vt(R.x,R.y,R.z)):Vt(Q.x,Q.y,u/h*it)}for(let it=p-1;it>=0;it--){const tt=it/p,Q=f*Math.cos(tt*Math.PI/2),J=g*Math.sin(tt*Math.PI/2)+_;for(let gt=0,ct=H.length;gt<ct;gt++){const _t=q(H[gt],ft[gt],J);Vt(_t.x,_t.y,u+Q)}for(let gt=0,ct=L.length;gt<ct;gt++){const _t=L[gt];Pt=Et[gt];for(let Qt=0,Jt=_t.length;Qt<Jt;Qt++){const P=q(_t[Qt],Pt[Qt],J);x?Vt(P.x,P.y+v[h-1].y,v[h-1].x+Q):Vt(P.x,P.y,u+Q)}}}K(),st();function K(){const it=s.length/3;if(d){let tt=0,Q=j*tt;for(let J=0;J<Se;J++){const gt=de[J];Nt(gt[2]+Q,gt[1]+Q,gt[0]+Q)}tt=h+p*2,Q=j*tt;for(let J=0;J<Se;J++){const gt=de[J];Nt(gt[0]+Q,gt[1]+Q,gt[2]+Q)}}else{for(let tt=0;tt<Se;tt++){const Q=de[tt];Nt(Q[2],Q[1],Q[0])}for(let tt=0;tt<Se;tt++){const Q=de[tt];Nt(Q[0]+j*h,Q[1]+j*h,Q[2]+j*h)}}i.addGroup(it,s.length/3-it,0)}function st(){const it=s.length/3;let tt=0;Dt(H,tt),tt+=H.length;for(let Q=0,J=L.length;Q<J;Q++){const gt=L[Q];Dt(gt,tt),tt+=gt.length}i.addGroup(it,s.length/3-it,1)}function Dt(it,tt){let Q=it.length;for(;--Q>=0;){const J=Q;let gt=Q-1;gt<0&&(gt=it.length-1);for(let ct=0,_t=h+p*2;ct<_t;ct++){const Qt=j*ct,Jt=j*(ct+1),P=tt+J+Qt,b=tt+gt+Qt,B=tt+gt+Jt,Z=tt+J+Jt;le(P,b,B,Z)}}}function Vt(it,tt,Q){c.push(it),c.push(tt),c.push(Q)}function Nt(it,tt,Q){Ie(it),Ie(tt),Ie(Q);const J=s.length/3,gt=M.generateTopUV(i,s,J-3,J-2,J-1);I(gt[0]),I(gt[1]),I(gt[2])}function le(it,tt,Q,J){Ie(it),Ie(tt),Ie(J),Ie(tt),Ie(Q),Ie(J);const gt=s.length/3,ct=M.generateSideWallUV(i,s,gt-6,gt-3,gt-2,gt-1);I(ct[0]),I(ct[1]),I(ct[3]),I(ct[1]),I(ct[2]),I(ct[3])}function Ie(it){s.push(c[it*3+0]),s.push(c[it*3+1]),s.push(c[it*3+2])}function I(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return o_(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new sl[s.type]().fromJSON(s)),new Wf(i,t.options)}}const r_={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new ot(r,o),new ot(a,c),new ot(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ot(o,1-c),new ot(l,1-u),new ot(d,1-g),new ot(_,1-m)]:[new ot(a,1-c),new ot(h,1-u),new ot(f,1-g),new ot(p,1-m)]}};function o_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Za extends Nl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Za(t.radius,t.detail)}}class ti extends Qe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const M=m*d-o;for(let v=0;v<l;v++){const x=v*u-r;g.push(x,-M,0),_.push(0,0,1),p.push(v/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const v=M+l*m,x=M+l*(m+1),S=M+1+l*(m+1),T=M+1+l*m;f.push(v,x,T),f.push(x,S,T)}this.setIndex(f),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xf extends Qe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,f=new D,g=new ot;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){const m=r+p/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){const p=_*(i+1);for(let m=0;m<i;m++){const M=m+p,v=M,x=M+i+1,S=M+i+2,T=M+1;a.push(v,x,T),a.push(x,S,T)}}this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xf(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class qf extends Qe{constructor(t=new Fl([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(o,2));function l(h){const u=s.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;is.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const M=g[p];is.isClockWise(M)===!0&&(g[p]=M.reverse())}const _=is.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const M=g[p];f=f.concat(M)}for(let p=0,m=f.length;p<m;p++){const M=f[p];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let p=0,m=_.length;p<m;p++){const M=_[p],v=M[0]+u,x=M[1]+u,S=M[2]+u;i.push(v,x,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return a_(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new qf(i,t.curveSegments)}}function a_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class yi extends Qe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new D,d=new D,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){const M=[],v=m/i;let x=0;m===0&&o===0?x=.5/e:m===i&&c===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){const T=S/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(T+x,1-v),M.push(l++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){const v=h[m][M+1],x=h[m][M],S=h[m+1][M],T=h[m+1][M+1];(m!==0||o>0)&&f.push(v,x,T),(m!==i-1||c<Math.PI)&&f.push(x,S,T)}this.setIndex(f),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Si extends Qe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new D,u=new D,d=new D;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const _=g/s*r,p=f/i*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(_),u.y=(t+e*Math.cos(p))*Math.sin(_),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(_,p,M),o.push(p,m,M)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Si(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ol extends Qe{constructor(t=new $p(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,c=new D,l=new ot;let h=new D;const u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function _(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),M(),m()}function p(v){h=t.getPointAt(v/e,h);const x=o.normals[v],S=o.binormals[v];for(let T=0;T<=s;T++){const C=T/s*Math.PI*2,R=Math.sin(C),y=-Math.cos(C);c.x=y*x.x+R*S.x,c.y=y*x.y+R*S.y,c.z=y*x.z+R*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=e;v++)for(let x=1;x<=s;x++){const S=(s+1)*(v-1)+(x-1),T=(s+1)*v+(x-1),C=(s+1)*v+x,R=(s+1)*(v-1)+x;g.push(S,T,R),g.push(T,C,R)}}function M(){for(let v=0;v<=e;v++)for(let x=0;x<=s;x++)l.x=v/e,l.y=x/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ol(new sl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class vn extends Tr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lp,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class e1 extends vn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class c_ extends Tr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class l_ extends Tr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const kh={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class h_{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const u_=new h_;class Yf{constructor(t){this.manager=t!==void 0?t:u_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Yf.DEFAULT_MATERIAL_NAME="__DEFAULT";const Kr=new WeakMap;class f_ extends Yf{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=kh.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Kr.get(o);u===void 0&&(u=[],Kr.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=Aa("img");function c(){h(),e&&e(this);const u=Kr.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Kr.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),kh.remove(`image:${t}`);const d=Kr.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}Kr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),kh.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class n1 extends Yf{constructor(t){super(t)}load(t,e,i,s){const r=new _n,o=new f_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Zf extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class zl extends Zf{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Hh=new pe,b0=new D,w0=new D;class i1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=zi,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ul,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;b0.setFromMatrixPosition(t.matrixWorld),e.position.copy(b0),w0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(w0),e.updateMatrixWorld(),Hh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Hh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const T0=new pe,Zo=new D,Vh=new D;class d_ extends i1{constructor(){super(new Fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Zo.setFromMatrixPosition(t.matrixWorld),i.position.copy(Zo),Vh.copy(i.position),Vh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Vh),i.updateMatrixWorld(),s.makeTranslation(-Zo.x,-Zo.y,-Zo.z),T0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(T0,i.coordinateSystem,i.reversedDepth)}}class s1 extends Zf{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new d_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Bl extends Bp{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class p_ extends i1{constructor(){super(new Bl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class To extends Zf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new p_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class m_ extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const A0=new pe;class g_{constructor(t,e,i=0,s=1/0){this.ray=new Of(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new zf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return A0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(A0),this}intersectObject(t,e=!0,i=[]){return lf(t,this,i,e),i.sort(R0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)lf(t[s],this,i,e);return i.sort(R0),i}}function R0(n,t){return n.distance-t.distance}function lf(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)lf(r[o],t,e,!0)}}function C0(n,t,e,i){const s=__(i);switch(e){case Rp:return n*t;case Il:return n*t/s.components*s.byteLength;case Lf:return n*t/s.components*s.byteLength;case Pp:return n*t*2/s.components*s.byteLength;case Df:return n*t*2/s.components*s.byteLength;case Cp:return n*t*3/s.components*s.byteLength;case gi:return n*t*4/s.components*s.byteLength;case If:return n*t*4/s.components*s.byteLength;case Hc:case Vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gc:case Wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lu:case Iu:return Math.max(n,16)*Math.max(t,8)/4;case Pu:case Du:return Math.max(n,8)*Math.max(t,8)/2;case Uu:case Nu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ou:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Bu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ku:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Hu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Vu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Gu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Wu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Xu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case qu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Yu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Zu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case $u:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ju:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ku:case Ju:case Qu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case tf:case ef:return Math.ceil(n/4)*Math.ceil(t/4)*8;case nf:case sf:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function __(n){switch(n){case zi:case bp:return{byteLength:1,components:1};case Sa:case wp:case Wa:return{byteLength:2,components:1};case Cf:case Pf:return{byteLength:2,components:4};case fr:case Rf:case Ii:return{byteLength:4,components:1};case Tp:case Ap:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Af}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Af);function r1(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function x_(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var v_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M_=`#ifdef USE_ALPHAHASH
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
#endif`,y_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w_=`#ifdef USE_AOMAP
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
#endif`,T_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A_=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,R_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D_=`#ifdef USE_IRIDESCENCE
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
#endif`,I_=`#ifdef USE_BUMPMAP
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
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,k_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,V_=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,G_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,W_=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,X_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$_="gl_FragColor = linearToOutputTexel( gl_FragColor );",j_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,J_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Q_=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ix=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ox=`#ifdef USE_GRADIENTMAP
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
}`,ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hx=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,ux=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,px=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,_x=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,xx=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,vx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rx=`#if defined( USE_POINTS_UV )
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
#endif`,Cx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ux=`#ifdef USE_MORPHTARGETS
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
#endif`,Nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ox=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hx=`#ifdef USE_NORMALMAP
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
#endif`,Vx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,nv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,iv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,sv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rv=`#ifdef USE_SKINNING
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
#endif`,ov=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,av=`#ifdef USE_SKINNING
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
#endif`,cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fv=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dv=`#ifdef USE_TRANSMISSION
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vv=`uniform sampler2D t2D;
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`#include <common>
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
}`,wv=`#if DEPTH_PACKING == 3200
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
}`,Tv=`#define DISTANCE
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
}`,Av=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`uniform float scale;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Uv=`#define LAMBERT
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
}`,Nv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Fv=`#define MATCAP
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
}`,Ov=`#define MATCAP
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
}`,zv=`#define NORMAL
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
}`,Bv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,kv=`#define PHONG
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
}`,Hv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Vv=`#define STANDARD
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
}`,Gv=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Wv=`#define TOON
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
}`,Xv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,qv=`uniform float size;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,Zv=`#include <common>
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
}`,$v=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,jv=`uniform float rotation;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:v_,alphahash_pars_fragment:M_,alphamap_fragment:y_,alphamap_pars_fragment:S_,alphatest_fragment:E_,alphatest_pars_fragment:b_,aomap_fragment:w_,aomap_pars_fragment:T_,batching_pars_vertex:A_,batching_vertex:R_,begin_vertex:C_,beginnormal_vertex:P_,bsdfs:L_,iridescence_fragment:D_,bumpmap_pars_fragment:I_,clipping_planes_fragment:U_,clipping_planes_pars_fragment:N_,clipping_planes_pars_vertex:F_,clipping_planes_vertex:O_,color_fragment:z_,color_pars_fragment:B_,color_pars_vertex:k_,color_vertex:H_,common:V_,cube_uv_reflection_fragment:G_,defaultnormal_vertex:W_,displacementmap_pars_vertex:X_,displacementmap_vertex:q_,emissivemap_fragment:Y_,emissivemap_pars_fragment:Z_,colorspace_fragment:$_,colorspace_pars_fragment:j_,envmap_fragment:K_,envmap_common_pars_fragment:J_,envmap_pars_fragment:Q_,envmap_pars_vertex:tx,envmap_physical_pars_fragment:ux,envmap_vertex:ex,fog_vertex:nx,fog_pars_vertex:ix,fog_fragment:sx,fog_pars_fragment:rx,gradientmap_pars_fragment:ox,lightmap_pars_fragment:ax,lights_lambert_fragment:cx,lights_lambert_pars_fragment:lx,lights_pars_begin:hx,lights_toon_fragment:fx,lights_toon_pars_fragment:dx,lights_phong_fragment:px,lights_phong_pars_fragment:mx,lights_physical_fragment:gx,lights_physical_pars_fragment:_x,lights_fragment_begin:xx,lights_fragment_maps:vx,lights_fragment_end:Mx,logdepthbuf_fragment:yx,logdepthbuf_pars_fragment:Sx,logdepthbuf_pars_vertex:Ex,logdepthbuf_vertex:bx,map_fragment:wx,map_pars_fragment:Tx,map_particle_fragment:Ax,map_particle_pars_fragment:Rx,metalnessmap_fragment:Cx,metalnessmap_pars_fragment:Px,morphinstance_vertex:Lx,morphcolor_vertex:Dx,morphnormal_vertex:Ix,morphtarget_pars_vertex:Ux,morphtarget_vertex:Nx,normal_fragment_begin:Fx,normal_fragment_maps:Ox,normal_pars_fragment:zx,normal_pars_vertex:Bx,normal_vertex:kx,normalmap_pars_fragment:Hx,clearcoat_normal_fragment_begin:Vx,clearcoat_normal_fragment_maps:Gx,clearcoat_pars_fragment:Wx,iridescence_pars_fragment:Xx,opaque_fragment:qx,packing:Yx,premultiplied_alpha_fragment:Zx,project_vertex:$x,dithering_fragment:jx,dithering_pars_fragment:Kx,roughnessmap_fragment:Jx,roughnessmap_pars_fragment:Qx,shadowmap_pars_fragment:tv,shadowmap_pars_vertex:ev,shadowmap_vertex:nv,shadowmask_pars_fragment:iv,skinbase_vertex:sv,skinning_pars_vertex:rv,skinning_vertex:ov,skinnormal_vertex:av,specularmap_fragment:cv,specularmap_pars_fragment:lv,tonemapping_fragment:hv,tonemapping_pars_fragment:uv,transmission_fragment:fv,transmission_pars_fragment:dv,uv_pars_fragment:pv,uv_pars_vertex:mv,uv_vertex:gv,worldpos_vertex:_v,background_vert:xv,background_frag:vv,backgroundCube_vert:Mv,backgroundCube_frag:yv,cube_vert:Sv,cube_frag:Ev,depth_vert:bv,depth_frag:wv,distanceRGBA_vert:Tv,distanceRGBA_frag:Av,equirect_vert:Rv,equirect_frag:Cv,linedashed_vert:Pv,linedashed_frag:Lv,meshbasic_vert:Dv,meshbasic_frag:Iv,meshlambert_vert:Uv,meshlambert_frag:Nv,meshmatcap_vert:Fv,meshmatcap_frag:Ov,meshnormal_vert:zv,meshnormal_frag:Bv,meshphong_vert:kv,meshphong_frag:Hv,meshphysical_vert:Vv,meshphysical_frag:Gv,meshtoon_vert:Wv,meshtoon_frag:Xv,points_vert:qv,points_frag:Yv,shadow_vert:Zv,shadow_frag:$v,sprite_vert:jv,sprite_frag:Kv},bt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Li={basic:{uniforms:Rn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Rn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Rn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Rn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Rn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Rn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Rn([bt.points,bt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Rn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Rn([bt.common,bt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Rn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Rn([bt.sprite,bt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:Rn([bt.common,bt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:Rn([bt.lights,bt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Li.physical={uniforms:Rn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const Lc={r:0,b:0,g:0},js=new Bi,Jv=new pe;function Qv(n,t,e,i,s,r,o){const a=new Kt(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1;const S=g(v);S===null?m(a,c):S&&S.isColor&&(m(S,1),x=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(v,x){const S=g(x);S&&(S.isCubeTexture||S.mapping===Dl)?(h===void 0&&(h=new ue(new Vs(1,1,1),new hs({name:"BackgroundCubeMaterial",uniforms:bo(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),js.copy(x.backgroundRotation),js.x*=-1,js.y*=-1,js.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(js)),h.material.toneMapped=ve.getTransfer(S.colorSpace)!==Pe,(u!==S||d!==S.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ue(new ti(2,2),new hs({name:"BackgroundMaterial",uniforms:bo(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ve.getTransfer(S.colorSpace)!==Pe,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,x){v.getRGB(Lc,zp(n)),i.buffers.color.setClear(Lc.r,Lc.g,Lc.b,x,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:_,addToRenderList:p,dispose:M}}function tM(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(E,L,F,V,k){let H=!1;const q=u(V,F,L);r!==q&&(r=q,l(r.object)),H=f(E,V,F,k),H&&g(E,V,F,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,x(E,L,F,V),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function u(E,L,F){const V=F.wireframe===!0;let k=i[E.id];k===void 0&&(k={},i[E.id]=k);let H=k[L.id];H===void 0&&(H={},k[L.id]=H);let q=H[V];return q===void 0&&(q=d(c()),H[V]=q),q}function d(E){const L=[],F=[],V=[];for(let k=0;k<e;k++)L[k]=0,F[k]=0,V[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:V,object:E,attributes:{},index:null}}function f(E,L,F,V){const k=r.attributes,H=L.attributes;let q=0;const j=F.getAttributes();for(const Y in j)if(j[Y].location>=0){const Et=k[Y];let Pt=H[Y];if(Pt===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(Pt=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(Pt=E.instanceColor)),Et===void 0||Et.attribute!==Pt||Pt&&Et.data!==Pt.data)return!0;q++}return r.attributesNum!==q||r.index!==V}function g(E,L,F,V){const k={},H=L.attributes;let q=0;const j=F.getAttributes();for(const Y in j)if(j[Y].location>=0){let Et=H[Y];Et===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(Et=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(Et=E.instanceColor));const Pt={};Pt.attribute=Et,Et&&Et.data&&(Pt.data=Et.data),k[Y]=Pt,q++}r.attributes=k,r.attributesNum=q,r.index=V}function _(){const E=r.newAttributes;for(let L=0,F=E.length;L<F;L++)E[L]=0}function p(E){m(E,0)}function m(E,L){const F=r.newAttributes,V=r.enabledAttributes,k=r.attributeDivisors;F[E]=1,V[E]===0&&(n.enableVertexAttribArray(E),V[E]=1),k[E]!==L&&(n.vertexAttribDivisor(E,L),k[E]=L)}function M(){const E=r.newAttributes,L=r.enabledAttributes;for(let F=0,V=L.length;F<V;F++)L[F]!==E[F]&&(n.disableVertexAttribArray(F),L[F]=0)}function v(E,L,F,V,k,H,q){q===!0?n.vertexAttribIPointer(E,L,F,k,H):n.vertexAttribPointer(E,L,F,V,k,H)}function x(E,L,F,V){_();const k=V.attributes,H=F.getAttributes(),q=L.defaultAttributeValues;for(const j in H){const Y=H[j];if(Y.location>=0){let ft=k[j];if(ft===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(ft=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(ft=E.instanceColor)),ft!==void 0){const Et=ft.normalized,Pt=ft.itemSize,ne=t.get(ft);if(ne===void 0)continue;const de=ne.buffer,Se=ne.type,me=ne.bytesPerElement,K=Se===n.INT||Se===n.UNSIGNED_INT||ft.gpuType===Rf;if(ft.isInterleavedBufferAttribute){const st=ft.data,Dt=st.stride,Vt=ft.offset;if(st.isInstancedInterleavedBuffer){for(let Nt=0;Nt<Y.locationSize;Nt++)m(Y.location+Nt,st.meshPerAttribute);E.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Nt=0;Nt<Y.locationSize;Nt++)p(Y.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,de);for(let Nt=0;Nt<Y.locationSize;Nt++)v(Y.location+Nt,Pt/Y.locationSize,Se,Et,Dt*me,(Vt+Pt/Y.locationSize*Nt)*me,K)}else{if(ft.isInstancedBufferAttribute){for(let st=0;st<Y.locationSize;st++)m(Y.location+st,ft.meshPerAttribute);E.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let st=0;st<Y.locationSize;st++)p(Y.location+st);n.bindBuffer(n.ARRAY_BUFFER,de);for(let st=0;st<Y.locationSize;st++)v(Y.location+st,Pt/Y.locationSize,Se,Et,Pt*me,Pt/Y.locationSize*st*me,K)}}else if(q!==void 0){const Et=q[j];if(Et!==void 0)switch(Et.length){case 2:n.vertexAttrib2fv(Y.location,Et);break;case 3:n.vertexAttrib3fv(Y.location,Et);break;case 4:n.vertexAttrib4fv(Y.location,Et);break;default:n.vertexAttrib1fv(Y.location,Et)}}}}M()}function S(){R();for(const E in i){const L=i[E];for(const F in L){const V=L[F];for(const k in V)h(V[k].object),delete V[k];delete L[F]}delete i[E]}}function T(E){if(i[E.id]===void 0)return;const L=i[E.id];for(const F in L){const V=L[F];for(const k in V)h(V[k].object),delete V[k];delete L[F]}delete i[E.id]}function C(E){for(const L in i){const F=i[L];if(F[E.id]===void 0)continue;const V=F[E.id];for(const k in V)h(V[k].object),delete V[k];delete F[E.id]}}function R(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function eM(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function nM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==gi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const R=C===Wa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==zi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ii&&!R)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:S,maxSamples:T}}function iM(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Js,a=new se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const M=r?0:i,v=M*4;let x=m.clippingState||null;c.value=x,x=h(g,d,v,f);for(let S=0;S!==v;++S)x[S]=e[S];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const m=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,x=f;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function sM(n){let t=new WeakMap;function e(o,a){return a===tl?o.mapping=yo:a===Ru&&(o.mapping=So),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===tl||a===Ru)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new y2(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const ro=4,P0=[.125,.215,.35,.446,.526,.582],er=20,Gh=new Bl,L0=new Kt;let Wh=null,Xh=0,qh=0,Yh=!1;const Qs=(1+Math.sqrt(5))/2,Jr=1/Qs,D0=[new D(-Qs,Jr,0),new D(Qs,Jr,0),new D(-Jr,0,Qs),new D(Jr,0,Qs),new D(0,Qs,-Jr),new D(0,Qs,Jr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],rM=new D;class I0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=rM}=r;Wh=this._renderer.getRenderTarget(),Xh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=F0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=N0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wh,Xh,qh),this._renderer.xr.enabled=Yh,t.scissorTest=!1,Dc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===yo||t.mapping===So?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wh=this._renderer.getRenderTarget(),Xh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:mi,minFilter:mi,generateMipmaps:!1,type:Wa,format:gi,colorSpace:Eo,depthBuffer:!1},s=U0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=U0(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=oM(r)),this._blurMaterial=aM(r,t,e)}return s}_compileMaterial(t){const e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,Gh)}_sceneToCubeUV(t,e,i,s,r){const c=new Fn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(L0),u.toneMapping=Rs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new hn({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),p=new ue(new Vs,_);let m=!1;const M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,m=!0):(_.color.copy(L0),m=!0);for(let v=0;v<6;v++){const x=v%3;x===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):x===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));const S=this._cubeSize;Dc(s,x*S,v>2?S:0,S,S),u.setRenderTarget(s),m&&u.render(p,c),u.render(t,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===yo||t.mapping===So;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=F0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=N0());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Dc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Gh)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=D0[(s-r-1)%D0.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ue(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*er-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):er;p>er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${er}`);const m=[];let M=0;for(let C=0;C<er;++C){const R=C/_,y=Math.exp(-R*R/2);m.push(y),C===0?M+=y:C<p&&(M+=2*y)}for(let C=0;C<m.length;C++)m[C]=m[C]/M;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;const x=this._sizeLods[s],S=3*x*(s>v-ro?s-v+ro:0),T=4*(this._cubeSize-x);Dc(e,S,T,3*x,2*x),c.setRenderTarget(e),c.render(u,Gh)}}function oM(n){const t=[],e=[],i=[];let s=n;const r=n-ro+1+P0.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-ro?c=P0[o-n+ro-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,p=2,m=1,M=new Float32Array(_*g*f),v=new Float32Array(p*g*f),x=new Float32Array(m*g*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,R=T>2?0:-1,y=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];M.set(y,_*g*T),v.set(d,p*g*T);const E=[T,T,T,T,T,T];x.set(E,m*g*T)}const S=new Qe;S.setAttribute("position",new Ln(M,_)),S.setAttribute("uv",new Ln(v,p)),S.setAttribute("faceIndex",new Ln(x,m)),t.push(S),s>ro&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function U0(n,t,e){const i=new Is(n,t,e);return i.texture.mapping=Dl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Dc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function aM(n,t,e){const i=new Float32Array(er),s=new D(0,1,0);return new hs({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$f(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:As,depthTest:!1,depthWrite:!1})}function N0(){return new hs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$f(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:As,depthTest:!1,depthWrite:!1})}function F0(){return new hs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$f(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:As,depthTest:!1,depthWrite:!1})}function $f(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function cM(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===tl||c===Ru,h=c===yo||c===So;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new I0(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new I0(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function lM(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ra("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function hM(n,t,e,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],n.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let v=0,x=M.length;v<x;v+=3){const S=M[v+0],T=M[v+1],C=M[v+2];d.push(S,T,T,C,C,S)}}else if(g!==void 0){const M=g.array;_=g.version;for(let v=0,x=M.length/3-1;v<x;v+=3){const S=v+0,T=v+1,C=v+2;d.push(S,T,T,C,C,S)}}else return;const p=new(Ip(d)?Op:Fp)(d,1);p.version=_;const m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function uM(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,i,1)}function u(d,f,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let m=0;for(let M=0;M<g;M++)m+=f[M]*_[M];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function fM(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function dM(n,t,e){const i=new WeakMap,s=new Te;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let E=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",E)};var f=E;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),p===!0&&(x=3);let S=a.attributes.position.count*x,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const C=new Float32Array(S*T*4*u),R=new Up(C,S,T,u);R.type=Ii,R.needsUpdate=!0;const y=x*4;for(let L=0;L<u;L++){const F=m[L],V=M[L],k=v[L],H=S*T*4*L;for(let q=0;q<F.count;q++){const j=q*y;g===!0&&(s.fromBufferAttribute(F,q),C[H+j+0]=s.x,C[H+j+1]=s.y,C[H+j+2]=s.z,C[H+j+3]=0),_===!0&&(s.fromBufferAttribute(V,q),C[H+j+4]=s.x,C[H+j+5]=s.y,C[H+j+6]=s.z,C[H+j+7]=0),p===!0&&(s.fromBufferAttribute(k,q),C[H+j+8]=s.x,C[H+j+9]=s.y,C[H+j+10]=s.z,C[H+j+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new ot(S,T)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function pM(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const o1=new _n,O0=new Xp(1,1),a1=new Up,c1=new s2,l1=new kp,z0=[],B0=[],k0=new Float32Array(16),H0=new Float32Array(9),V0=new Float32Array(4);function Do(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=z0[s];if(r===void 0&&(r=new Float32Array(s),z0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function rn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function kl(n,t){let e=B0[t];e===void 0&&(e=new Int32Array(t),B0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function mM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function gM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2fv(this.addr,t),rn(e,t)}}function _M(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;n.uniform3fv(this.addr,t),rn(e,t)}}function xM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4fv(this.addr,t),rn(e,t)}}function vM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;V0.set(i),n.uniformMatrix2fv(this.addr,!1,V0),rn(e,i)}}function MM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;H0.set(i),n.uniformMatrix3fv(this.addr,!1,H0),rn(e,i)}}function yM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;k0.set(i),n.uniformMatrix4fv(this.addr,!1,k0),rn(e,i)}}function SM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function EM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2iv(this.addr,t),rn(e,t)}}function bM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3iv(this.addr,t),rn(e,t)}}function wM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4iv(this.addr,t),rn(e,t)}}function TM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function AM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2uiv(this.addr,t),rn(e,t)}}function RM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3uiv(this.addr,t),rn(e,t)}}function CM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4uiv(this.addr,t),rn(e,t)}}function PM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(O0.compareFunction=Dp,r=O0):r=o1,e.setTexture2D(t||r,s)}function LM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||c1,s)}function DM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||l1,s)}function IM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||a1,s)}function UM(n){switch(n){case 5126:return mM;case 35664:return gM;case 35665:return _M;case 35666:return xM;case 35674:return vM;case 35675:return MM;case 35676:return yM;case 5124:case 35670:return SM;case 35667:case 35671:return EM;case 35668:case 35672:return bM;case 35669:case 35673:return wM;case 5125:return TM;case 36294:return AM;case 36295:return RM;case 36296:return CM;case 35678:case 36198:case 36298:case 36306:case 35682:return PM;case 35679:case 36299:case 36307:return LM;case 35680:case 36300:case 36308:case 36293:return DM;case 36289:case 36303:case 36311:case 36292:return IM}}function NM(n,t){n.uniform1fv(this.addr,t)}function FM(n,t){const e=Do(t,this.size,2);n.uniform2fv(this.addr,e)}function OM(n,t){const e=Do(t,this.size,3);n.uniform3fv(this.addr,e)}function zM(n,t){const e=Do(t,this.size,4);n.uniform4fv(this.addr,e)}function BM(n,t){const e=Do(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function kM(n,t){const e=Do(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function HM(n,t){const e=Do(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function VM(n,t){n.uniform1iv(this.addr,t)}function GM(n,t){n.uniform2iv(this.addr,t)}function WM(n,t){n.uniform3iv(this.addr,t)}function XM(n,t){n.uniform4iv(this.addr,t)}function qM(n,t){n.uniform1uiv(this.addr,t)}function YM(n,t){n.uniform2uiv(this.addr,t)}function ZM(n,t){n.uniform3uiv(this.addr,t)}function $M(n,t){n.uniform4uiv(this.addr,t)}function jM(n,t,e){const i=this.cache,s=t.length,r=kl(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||o1,r[o])}function KM(n,t,e){const i=this.cache,s=t.length,r=kl(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||c1,r[o])}function JM(n,t,e){const i=this.cache,s=t.length,r=kl(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||l1,r[o])}function QM(n,t,e){const i=this.cache,s=t.length,r=kl(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||a1,r[o])}function t3(n){switch(n){case 5126:return NM;case 35664:return FM;case 35665:return OM;case 35666:return zM;case 35674:return BM;case 35675:return kM;case 35676:return HM;case 5124:case 35670:return VM;case 35667:case 35671:return GM;case 35668:case 35672:return WM;case 35669:case 35673:return XM;case 5125:return qM;case 36294:return YM;case 36295:return ZM;case 36296:return $M;case 35678:case 36198:case 36298:case 36306:case 35682:return jM;case 35679:case 36299:case 36307:return KM;case 35680:case 36300:case 36308:case 36293:return JM;case 36289:case 36303:case 36311:case 36292:return QM}}class e3{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=UM(e.type)}}class n3{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t3(e.type)}}class i3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Zh=/(\w+)(\])?(\[|\.)?/g;function G0(n,t){n.seq.push(t),n.map[t.id]=t}function s3(n,t,e){const i=n.name,s=i.length;for(Zh.lastIndex=0;;){const r=Zh.exec(i),o=Zh.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){G0(e,l===void 0?new e3(a,n,t):new n3(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new i3(a),G0(e,u)),e=u}}}class Xc{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);s3(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function W0(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const r3=37297;let o3=0;function a3(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const X0=new se;function c3(n){ve._getMatrix(X0,ve.workingColorSpace,n);const t=`mat3( ${X0.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(n)){case el:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function q0(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+a3(n.getShaderSource(t),a)}else return r}function l3(n,t){const e=c3(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function h3(n,t){let e;switch(t){case gg:e="Linear";break;case _g:e="Reinhard";break;case xg:e="Cineon";break;case vg:e="ACESFilmic";break;case yg:e="AgX";break;case Sg:e="Neutral";break;case Mg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ic=new D;function u3(){ve.getLuminanceCoefficients(Ic);const n=Ic.x.toFixed(4),t=Ic.y.toFixed(4),e=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function d3(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function p3(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ia(n){return n!==""}function Y0(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Z0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const m3=/^[ \t]*#include +<([\w\d./]+)>/gm;function hf(n){return n.replace(m3,_3)}const g3=new Map;function _3(n,t){let e=oe[t];if(e===void 0){const i=g3.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return hf(e)}const x3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $0(n){return n.replace(x3,v3)}function v3(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function j0(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function M3(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Mp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===yp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ji&&(t="SHADOWMAP_TYPE_VSM"),t}function y3(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case yo:case So:t="ENVMAP_TYPE_CUBE";break;case Dl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function S3(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===So&&(t="ENVMAP_MODE_REFRACTION"),t}function E3(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sp:t="ENVMAP_BLENDING_MULTIPLY";break;case pg:t="ENVMAP_BLENDING_MIX";break;case mg:t="ENVMAP_BLENDING_ADD";break}return t}function b3(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function w3(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=M3(e),l=y3(e),h=S3(e),u=E3(e),d=b3(e),f=f3(e),g=d3(r),_=s.createProgram();let p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ia).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ia).join(`
`),m.length>0&&(m+=`
`)):(p=[j0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),m=[j0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rs?"#define TONE_MAPPING":"",e.toneMapping!==Rs?oe.tonemapping_pars_fragment:"",e.toneMapping!==Rs?h3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,l3("linearToOutputTexel",e.outputColorSpace),u3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ia).join(`
`)),o=hf(o),o=Y0(o,e),o=Z0(o,e),a=hf(a),a=Y0(a,e),a=Z0(a,e),o=$0(o),a=$0(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=M+p+o,x=M+m+a,S=W0(s,s.VERTEX_SHADER,v),T=W0(s,s.FRAGMENT_SHADER,x);s.attachShader(_,S),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(L){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(S)||"",k=s.getShaderInfoLog(T)||"",H=F.trim(),q=V.trim(),j=k.trim();let Y=!0,ft=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,S,T);else{const Et=q0(s,S,"vertex"),Pt=q0(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+Et+`
`+Pt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(q===""||j==="")&&(ft=!1);ft&&(L.diagnostics={runnable:Y,programLog:H,vertexShader:{log:q,prefix:p},fragmentShader:{log:j,prefix:m}})}s.deleteShader(S),s.deleteShader(T),R=new Xc(s,_),y=p3(s,_)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(_,r3)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o3++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=T,this}let T3=0;class A3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new R3(t),e.set(t,i)),i}}class R3{constructor(t){this.id=T3++,this.code=t,this.usedTimes=0}}function C3(n,t,e,i,s,r,o){const a=new zf,c=new A3,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,E,L,F,V){const k=F.fog,H=V.geometry,q=y.isMeshStandardMaterial?F.environment:null,j=(y.isMeshStandardMaterial?e:t).get(y.envMap||q),Y=j&&j.mapping===Dl?j.image.height:null,ft=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const Et=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Pt=Et!==void 0?Et.length:0;let ne=0;H.morphAttributes.position!==void 0&&(ne=1),H.morphAttributes.normal!==void 0&&(ne=2),H.morphAttributes.color!==void 0&&(ne=3);let de,Se,me,K;if(ft){const Me=Li[ft];de=Me.vertexShader,Se=Me.fragmentShader}else de=y.vertexShader,Se=y.fragmentShader,c.update(y),me=c.getVertexShaderID(y),K=c.getFragmentShaderID(y);const st=n.getRenderTarget(),Dt=n.state.buffers.depth.getReversed(),Vt=V.isInstancedMesh===!0,Nt=V.isBatchedMesh===!0,le=!!y.map,Ie=!!y.matcap,I=!!j,it=!!y.aoMap,tt=!!y.lightMap,Q=!!y.bumpMap,J=!!y.normalMap,gt=!!y.displacementMap,ct=!!y.emissiveMap,_t=!!y.metalnessMap,Qt=!!y.roughnessMap,Jt=y.anisotropy>0,P=y.clearcoat>0,b=y.dispersion>0,B=y.iridescence>0,Z=y.sheen>0,nt=y.transmission>0,$=Jt&&!!y.anisotropyMap,Bt=P&&!!y.clearcoatMap,pt=P&&!!y.clearcoatNormalMap,Ft=P&&!!y.clearcoatRoughnessMap,Ot=B&&!!y.iridescenceMap,lt=B&&!!y.iridescenceThicknessMap,At=Z&&!!y.sheenColorMap,Zt=Z&&!!y.sheenRoughnessMap,kt=!!y.specularMap,wt=!!y.specularColorMap,ie=!!y.specularIntensityMap,N=nt&&!!y.transmissionMap,dt=nt&&!!y.thicknessMap,xt=!!y.gradientMap,It=!!y.alphaMap,ht=y.alphaTest>0,et=!!y.alphaHash,zt=!!y.extensions;let te=Rs;y.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(te=n.toneMapping);const Ue={shaderID:ft,shaderType:y.type,shaderName:y.name,vertexShader:de,fragmentShader:Se,defines:y.defines,customVertexShaderID:me,customFragmentShaderID:K,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Nt,batchingColor:Nt&&V._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&V.instanceColor!==null,instancingMorph:Vt&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Eo,alphaToCoverage:!!y.alphaToCoverage,map:le,matcap:Ie,envMap:I,envMapMode:I&&j.mapping,envMapCubeUVHeight:Y,aoMap:it,lightMap:tt,bumpMap:Q,normalMap:J,displacementMap:d&&gt,emissiveMap:ct,normalMapObjectSpace:J&&y.normalMapType===Ag,normalMapTangentSpace:J&&y.normalMapType===Lp,metalnessMap:_t,roughnessMap:Qt,anisotropy:Jt,anisotropyMap:$,clearcoat:P,clearcoatMap:Bt,clearcoatNormalMap:pt,clearcoatRoughnessMap:Ft,dispersion:b,iridescence:B,iridescenceMap:Ot,iridescenceThicknessMap:lt,sheen:Z,sheenColorMap:At,sheenRoughnessMap:Zt,specularMap:kt,specularColorMap:wt,specularIntensityMap:ie,transmission:nt,transmissionMap:N,thicknessMap:dt,gradientMap:xt,opaque:y.transparent===!1&&y.blending===co&&y.alphaToCoverage===!1,alphaMap:It,alphaTest:ht,alphaHash:et,combine:y.combine,mapUv:le&&_(y.map.channel),aoMapUv:it&&_(y.aoMap.channel),lightMapUv:tt&&_(y.lightMap.channel),bumpMapUv:Q&&_(y.bumpMap.channel),normalMapUv:J&&_(y.normalMap.channel),displacementMapUv:gt&&_(y.displacementMap.channel),emissiveMapUv:ct&&_(y.emissiveMap.channel),metalnessMapUv:_t&&_(y.metalnessMap.channel),roughnessMapUv:Qt&&_(y.roughnessMap.channel),anisotropyMapUv:$&&_(y.anisotropyMap.channel),clearcoatMapUv:Bt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:pt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:At&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&_(y.sheenRoughnessMap.channel),specularMapUv:kt&&_(y.specularMap.channel),specularColorMapUv:wt&&_(y.specularColorMap.channel),specularIntensityMapUv:ie&&_(y.specularIntensityMap.channel),transmissionMapUv:N&&_(y.transmissionMap.channel),thicknessMapUv:dt&&_(y.thicknessMap.channel),alphaMapUv:It&&_(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(J||Jt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!H.attributes.uv&&(le||It),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Dt,skinning:V.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:ne,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:te,decodeVideoTexture:le&&y.map.isVideoTexture===!0&&ve.getTransfer(y.map.colorSpace)===Pe,decodeVideoTextureEmissive:ct&&y.emissiveMap.isVideoTexture===!0&&ve.getTransfer(y.emissiveMap.colorSpace)===Pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===On,flipSided:y.side===kn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:zt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&y.extensions.multiDraw===!0||Nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function m(y){const E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)E.push(L),E.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(M(E,y),v(E,y),E.push(n.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function M(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function v(y,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){const E=g[y.type];let L;if(E){const F=Li[E];L=_2.clone(F.uniforms)}else L=y.uniforms;return L}function S(y,E){let L;for(let F=0,V=h.length;F<V;F++){const k=h[F];if(k.cacheKey===E){L=k,++L.usedTimes;break}}return L===void 0&&(L=new w3(n,E,y,r),h.push(L)),L}function T(y){if(--y.usedTimes===0){const E=h.indexOf(y);h[E]=h[h.length-1],h.pop(),y.destroy()}}function C(y){c.remove(y)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:S,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:R}}function P3(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function L3(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function K0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function J0(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,g,_,p){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},n[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),t++,m}function a(u,d,f,g,_,p){const m=o(u,d,f,g,_,p);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(u,d,f,g,_,p){const m=o(u,d,f,g,_,p);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||L3),i.length>1&&i.sort(d||K0),s.length>1&&s.sort(d||K0)}function h(){for(let u=t,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function D3(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new J0,n.set(i,[o])):s>=r.length?(o=new J0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function I3(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Kt};break;case"SpotLight":e={position:new D,direction:new D,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function U3(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let N3=0;function F3(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function O3(n){const t=new I3,e=U3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);const s=new D,r=new pe,o=new pe;function a(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,M=0,v=0,x=0,S=0,T=0,C=0;l.sort(F3);for(let y=0,E=l.length;y<E;y++){const L=l[y],F=L.color,V=L.intensity,k=L.distance,H=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*V,u+=F.g*V,d+=F.b*V;else if(L.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(L.sh.coefficients[q],V);C++}else if(L.isDirectionalLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const j=L.shadow,Y=e.get(L);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,i.directionalShadow[f]=Y,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=L.shadow.matrix,M++}i.directional[f]=q,f++}else if(L.isSpotLight){const q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(F).multiplyScalar(V),q.distance=k,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[_]=q;const j=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,j.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[_]=j.matrix,L.castShadow){const Y=e.get(L);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,i.spotShadow[_]=Y,i.spotShadowMap[_]=H,x++}_++}else if(L.isRectAreaLight){const q=t.get(L);q.color.copy(F).multiplyScalar(V),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[p]=q,p++}else if(L.isPointLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const j=L.shadow,Y=e.get(L);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,Y.shadowCameraNear=j.camera.near,Y.shadowCameraFar=j.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=L.shadow.matrix,v++}i.point[g]=q,g++}else if(L.isHemisphereLight){const q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(V),q.groundColor.copy(L.groundColor).multiplyScalar(V),i.hemi[m]=q,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==M||R.numPointShadows!==v||R.numSpotShadows!==x||R.numSpotMaps!==S||R.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+S-T,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,R.directionalLength=f,R.pointLength=g,R.spotLength=_,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=M,R.numPointShadows=v,R.numSpotShadows=x,R.numSpotMaps=S,R.numLightProbes=C,i.version=N3++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0;const p=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const v=l[m];if(v.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),u++}else if(v.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),f++}else if(v.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:i}}function Q0(n){const t=new O3(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function z3(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Q0(n),t.set(s,[a])):r>=o.length?(a=new Q0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const B3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function H3(n,t,e){let i=new Ul;const s=new ot,r=new ot,o=new Te,a=new c_({depthPacking:Tg}),c=new l_,l={},h=e.maxTextureSize,u={[Ds]:kn,[kn]:Ds,[On]:On},d=new hs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:B3,fragmentShader:k3}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Qe;g.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ue(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mp;let m=this.type;this.render=function(T,C,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const y=n.getRenderTarget(),E=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(As),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const V=m!==Ji&&this.type===Ji,k=m===Ji&&this.type!==Ji;for(let H=0,q=T.length;H<q;H++){const j=T[H],Y=j.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const ft=Y.getFrameExtents();if(s.multiply(ft),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ft.x),s.x=r.x*ft.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ft.y),s.y=r.y*ft.y,Y.mapSize.y=r.y)),Y.map===null||V===!0||k===!0){const Pt=this.type!==Ji?{minFilter:Kn,magFilter:Kn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Is(s.x,s.y,Pt),Y.map.texture.name=j.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();const Et=Y.getViewportCount();for(let Pt=0;Pt<Et;Pt++){const ne=Y.getViewport(Pt);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),F.viewport(o),Y.updateMatrices(j,Pt),i=Y.getFrustum(),x(C,R,Y.camera,j,this.type)}Y.isPointLightShadow!==!0&&this.type===Ji&&M(Y,R),Y.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(y,E,L)};function M(T,C){const R=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Is(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,R,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,R,f,_,null)}function v(T,C,R,y){let E=null;const L=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)E=L;else if(E=R.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const F=E.uuid,V=C.uuid;let k=l[F];k===void 0&&(k={},l[F]=k);let H=k[V];H===void 0&&(H=E.clone(),k[V]=H,C.addEventListener("dispose",S)),E=H}if(E.visible=C.visible,E.wireframe=C.wireframe,y===Ji?E.side=C.shadowSide!==null?C.shadowSide:C.side:E.side=C.shadowSide!==null?C.shadowSide:u[C.side],E.alphaMap=C.alphaMap,E.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,E.map=C.map,E.clipShadows=C.clipShadows,E.clippingPlanes=C.clippingPlanes,E.clipIntersection=C.clipIntersection,E.displacementMap=C.displacementMap,E.displacementScale=C.displacementScale,E.displacementBias=C.displacementBias,E.wireframeLinewidth=C.wireframeLinewidth,E.linewidth=C.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const F=n.properties.get(E);F.light=R}return E}function x(T,C,R,y,E){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===Ji)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const V=t.update(T),k=T.material;if(Array.isArray(k)){const H=V.groups;for(let q=0,j=H.length;q<j;q++){const Y=H[q],ft=k[Y.materialIndex];if(ft&&ft.visible){const Et=v(T,ft,y,E);T.onBeforeShadow(n,T,C,R,V,Et,Y),n.renderBufferDirect(R,null,V,Et,T,Y),T.onAfterShadow(n,T,C,R,V,Et,Y)}}}else if(k.visible){const H=v(T,k,y,E);T.onBeforeShadow(n,T,C,R,V,H,null),n.renderBufferDirect(R,null,V,H,T,null),T.onAfterShadow(n,T,C,R,V,H,null)}}const F=T.children;for(let V=0,k=F.length;V<k;V++)x(F[V],C,R,y,E)}function S(T){T.target.removeEventListener("dispose",S);for(const R in l){const y=l[R],E=T.target.uuid;E in y&&(y[E].dispose(),delete y[E])}}}const V3={[yu]:Su,[Eu]:Tu,[bu]:Au,[Mo]:wu,[Su]:yu,[Tu]:Eu,[Au]:bu,[wu]:Mo};function G3(n,t){function e(){let N=!1;const dt=new Te;let xt=null;const It=new Te(0,0,0,0);return{setMask:function(ht){xt!==ht&&!N&&(n.colorMask(ht,ht,ht,ht),xt=ht)},setLocked:function(ht){N=ht},setClear:function(ht,et,zt,te,Ue){Ue===!0&&(ht*=te,et*=te,zt*=te),dt.set(ht,et,zt,te),It.equals(dt)===!1&&(n.clearColor(ht,et,zt,te),It.copy(dt))},reset:function(){N=!1,xt=null,It.set(-1,0,0,0)}}}function i(){let N=!1,dt=!1,xt=null,It=null,ht=null;return{setReversed:function(et){if(dt!==et){const zt=t.get("EXT_clip_control");et?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),dt=et;const te=ht;ht=null,this.setClear(te)}},getReversed:function(){return dt},setTest:function(et){et?st(n.DEPTH_TEST):Dt(n.DEPTH_TEST)},setMask:function(et){xt!==et&&!N&&(n.depthMask(et),xt=et)},setFunc:function(et){if(dt&&(et=V3[et]),It!==et){switch(et){case yu:n.depthFunc(n.NEVER);break;case Su:n.depthFunc(n.ALWAYS);break;case Eu:n.depthFunc(n.LESS);break;case Mo:n.depthFunc(n.LEQUAL);break;case bu:n.depthFunc(n.EQUAL);break;case wu:n.depthFunc(n.GEQUAL);break;case Tu:n.depthFunc(n.GREATER);break;case Au:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}It=et}},setLocked:function(et){N=et},setClear:function(et){ht!==et&&(dt&&(et=1-et),n.clearDepth(et),ht=et)},reset:function(){N=!1,xt=null,It=null,ht=null,dt=!1}}}function s(){let N=!1,dt=null,xt=null,It=null,ht=null,et=null,zt=null,te=null,Ue=null;return{setTest:function(Me){N||(Me?st(n.STENCIL_TEST):Dt(n.STENCIL_TEST))},setMask:function(Me){dt!==Me&&!N&&(n.stencilMask(Me),dt=Me)},setFunc:function(Me,qi,Ei){(xt!==Me||It!==qi||ht!==Ei)&&(n.stencilFunc(Me,qi,Ei),xt=Me,It=qi,ht=Ei)},setOp:function(Me,qi,Ei){(et!==Me||zt!==qi||te!==Ei)&&(n.stencilOp(Me,qi,Ei),et=Me,zt=qi,te=Ei)},setLocked:function(Me){N=Me},setClear:function(Me){Ue!==Me&&(n.clearStencil(Me),Ue=Me)},reset:function(){N=!1,dt=null,xt=null,It=null,ht=null,et=null,zt=null,te=null,Ue=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,M=null,v=null,x=null,S=null,T=null,C=new Kt(0,0,0),R=0,y=!1,E=null,L=null,F=null,V=null,k=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,j=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=j>=1):Y.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=j>=2);let ft=null,Et={};const Pt=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),de=new Te().fromArray(Pt),Se=new Te().fromArray(ne);function me(N,dt,xt,It){const ht=new Uint8Array(4),et=n.createTexture();n.bindTexture(N,et),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let zt=0;zt<xt;zt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(dt,0,n.RGBA,1,1,It,0,n.RGBA,n.UNSIGNED_BYTE,ht):n.texImage2D(dt+zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ht);return et}const K={};K[n.TEXTURE_2D]=me(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(n.DEPTH_TEST),o.setFunc(Mo),Q(!1),J(Gd),st(n.CULL_FACE),it(As);function st(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Dt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Vt(N,dt){return u[N]!==dt?(n.bindFramebuffer(N,dt),u[N]=dt,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=dt),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=dt),!0):!1}function Nt(N,dt){let xt=f,It=!1;if(N){xt=d.get(dt),xt===void 0&&(xt=[],d.set(dt,xt));const ht=N.textures;if(xt.length!==ht.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let et=0,zt=ht.length;et<zt;et++)xt[et]=n.COLOR_ATTACHMENT0+et;xt.length=ht.length,It=!0}}else xt[0]!==n.BACK&&(xt[0]=n.BACK,It=!0);It&&n.drawBuffers(xt)}function le(N){return g!==N?(n.useProgram(N),g=N,!0):!1}const Ie={[tr]:n.FUNC_ADD,[Km]:n.FUNC_SUBTRACT,[Jm]:n.FUNC_REVERSE_SUBTRACT};Ie[Qm]=n.MIN,Ie[tg]=n.MAX;const I={[eg]:n.ZERO,[ng]:n.ONE,[ig]:n.SRC_COLOR,[vu]:n.SRC_ALPHA,[lg]:n.SRC_ALPHA_SATURATE,[ag]:n.DST_COLOR,[rg]:n.DST_ALPHA,[sg]:n.ONE_MINUS_SRC_COLOR,[Mu]:n.ONE_MINUS_SRC_ALPHA,[cg]:n.ONE_MINUS_DST_COLOR,[og]:n.ONE_MINUS_DST_ALPHA,[hg]:n.CONSTANT_COLOR,[ug]:n.ONE_MINUS_CONSTANT_COLOR,[fg]:n.CONSTANT_ALPHA,[dg]:n.ONE_MINUS_CONSTANT_ALPHA};function it(N,dt,xt,It,ht,et,zt,te,Ue,Me){if(N===As){_===!0&&(Dt(n.BLEND),_=!1);return}if(_===!1&&(st(n.BLEND),_=!0),N!==jm){if(N!==p||Me!==y){if((m!==tr||x!==tr)&&(n.blendEquation(n.FUNC_ADD),m=tr,x=tr),Me)switch(N){case co:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qc:n.blendFunc(n.ONE,n.ONE);break;case Wd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case co:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,v=null,S=null,T=null,C.set(0,0,0),R=0,p=N,y=Me}return}ht=ht||dt,et=et||xt,zt=zt||It,(dt!==m||ht!==x)&&(n.blendEquationSeparate(Ie[dt],Ie[ht]),m=dt,x=ht),(xt!==M||It!==v||et!==S||zt!==T)&&(n.blendFuncSeparate(I[xt],I[It],I[et],I[zt]),M=xt,v=It,S=et,T=zt),(te.equals(C)===!1||Ue!==R)&&(n.blendColor(te.r,te.g,te.b,Ue),C.copy(te),R=Ue),p=N,y=!1}function tt(N,dt){N.side===On?Dt(n.CULL_FACE):st(n.CULL_FACE);let xt=N.side===kn;dt&&(xt=!xt),Q(xt),N.blending===co&&N.transparent===!1?it(As):it(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const It=N.stencilWrite;a.setTest(It),It&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ct(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):Dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(N){E!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),E=N)}function J(N){N!==Zm?(st(n.CULL_FACE),N!==L&&(N===Gd?n.cullFace(n.BACK):N===$m?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Dt(n.CULL_FACE),L=N}function gt(N){N!==F&&(q&&n.lineWidth(N),F=N)}function ct(N,dt,xt){N?(st(n.POLYGON_OFFSET_FILL),(V!==dt||k!==xt)&&(n.polygonOffset(dt,xt),V=dt,k=xt)):Dt(n.POLYGON_OFFSET_FILL)}function _t(N){N?st(n.SCISSOR_TEST):Dt(n.SCISSOR_TEST)}function Qt(N){N===void 0&&(N=n.TEXTURE0+H-1),ft!==N&&(n.activeTexture(N),ft=N)}function Jt(N,dt,xt){xt===void 0&&(ft===null?xt=n.TEXTURE0+H-1:xt=ft);let It=Et[xt];It===void 0&&(It={type:void 0,texture:void 0},Et[xt]=It),(It.type!==N||It.texture!==dt)&&(ft!==xt&&(n.activeTexture(xt),ft=xt),n.bindTexture(N,dt||K[N]),It.type=N,It.texture=dt)}function P(){const N=Et[ft];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Bt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ft(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ot(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(N){de.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),de.copy(N))}function Zt(N){Se.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Se.copy(N))}function kt(N,dt){let xt=l.get(dt);xt===void 0&&(xt=new WeakMap,l.set(dt,xt));let It=xt.get(N);It===void 0&&(It=n.getUniformBlockIndex(dt,N.name),xt.set(N,It))}function wt(N,dt){const It=l.get(dt).get(N);c.get(dt)!==It&&(n.uniformBlockBinding(dt,It,N.__bindingPointIndex),c.set(dt,It))}function ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ft=null,Et={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,M=null,v=null,x=null,S=null,T=null,C=new Kt(0,0,0),R=0,y=!1,E=null,L=null,F=null,V=null,k=null,de.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Dt,bindFramebuffer:Vt,drawBuffers:Nt,useProgram:le,setBlending:it,setMaterial:tt,setFlipSided:Q,setCullFace:J,setLineWidth:gt,setPolygonOffset:ct,setScissorTest:_t,activeTexture:Qt,bindTexture:Jt,unbindTexture:P,compressedTexImage2D:b,compressedTexImage3D:B,texImage2D:Ot,texImage3D:lt,updateUBOMapping:kt,uniformBlockBinding:wt,texStorage2D:pt,texStorage3D:Ft,texSubImage2D:Z,texSubImage3D:nt,compressedTexSubImage2D:$,compressedTexSubImage3D:Bt,scissor:At,viewport:Zt,reset:ie}}function W3(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return f?new OffscreenCanvas(P,b):Aa("canvas")}function _(P,b,B){let Z=1;const nt=Jt(P);if((nt.width>B||nt.height>B)&&(Z=B/Math.max(nt.width,nt.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const $=Math.floor(Z*nt.width),Bt=Math.floor(Z*nt.height);u===void 0&&(u=g($,Bt));const pt=b?g($,Bt):u;return pt.width=$,pt.height=Bt,pt.getContext("2d").drawImage(P,0,0,$,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+$+"x"+Bt+")."),pt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){n.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,b,B,Z,nt=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=b;if(b===n.RED&&(B===n.FLOAT&&($=n.R32F),B===n.HALF_FLOAT&&($=n.R16F),B===n.UNSIGNED_BYTE&&($=n.R8)),b===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.R8UI),B===n.UNSIGNED_SHORT&&($=n.R16UI),B===n.UNSIGNED_INT&&($=n.R32UI),B===n.BYTE&&($=n.R8I),B===n.SHORT&&($=n.R16I),B===n.INT&&($=n.R32I)),b===n.RG&&(B===n.FLOAT&&($=n.RG32F),B===n.HALF_FLOAT&&($=n.RG16F),B===n.UNSIGNED_BYTE&&($=n.RG8)),b===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RG8UI),B===n.UNSIGNED_SHORT&&($=n.RG16UI),B===n.UNSIGNED_INT&&($=n.RG32UI),B===n.BYTE&&($=n.RG8I),B===n.SHORT&&($=n.RG16I),B===n.INT&&($=n.RG32I)),b===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RGB8UI),B===n.UNSIGNED_SHORT&&($=n.RGB16UI),B===n.UNSIGNED_INT&&($=n.RGB32UI),B===n.BYTE&&($=n.RGB8I),B===n.SHORT&&($=n.RGB16I),B===n.INT&&($=n.RGB32I)),b===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RGBA8UI),B===n.UNSIGNED_SHORT&&($=n.RGBA16UI),B===n.UNSIGNED_INT&&($=n.RGBA32UI),B===n.BYTE&&($=n.RGBA8I),B===n.SHORT&&($=n.RGBA16I),B===n.INT&&($=n.RGBA32I)),b===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),b===n.RGBA){const Bt=nt?el:ve.getTransfer(Z);B===n.FLOAT&&($=n.RGBA32F),B===n.HALF_FLOAT&&($=n.RGBA16F),B===n.UNSIGNED_BYTE&&($=Bt===Pe?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(P,b){let B;return P?b===null||b===fr||b===Ea?B=n.DEPTH24_STENCIL8:b===Ii?B=n.DEPTH32F_STENCIL8:b===Sa&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===fr||b===Ea?B=n.DEPTH_COMPONENT24:b===Ii?B=n.DEPTH_COMPONENT32F:b===Sa&&(B=n.DEPTH_COMPONENT16),B}function S(P,b){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Kn&&P.minFilter!==mi?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function T(P){const b=P.target;b.removeEventListener("dispose",T),R(b),b.isVideoTexture&&h.delete(b)}function C(P){const b=P.target;b.removeEventListener("dispose",C),E(b)}function R(P){const b=i.get(P);if(b.__webglInit===void 0)return;const B=P.source,Z=d.get(B);if(Z){const nt=Z[b.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&y(P),Object.keys(Z).length===0&&d.delete(B)}i.remove(P)}function y(P){const b=i.get(P);n.deleteTexture(b.__webglTexture);const B=P.source,Z=d.get(B);delete Z[b.__cacheKey],o.memory.textures--}function E(P){const b=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let nt=0;nt<b.__webglFramebuffer[Z].length;nt++)n.deleteFramebuffer(b.__webglFramebuffer[Z][nt]);else n.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)n.deleteFramebuffer(b.__webglFramebuffer[Z]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const B=P.textures;for(let Z=0,nt=B.length;Z<nt;Z++){const $=i.get(B[Z]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(B[Z])}i.remove(P)}let L=0;function F(){L=0}function V(){const P=L;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),L+=1,P}function k(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function H(P,b){const B=i.get(P);if(P.isVideoTexture&&_t(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){const Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(B,P,b);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+b)}function q(P,b){const B=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){K(B,P,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+b)}function j(P,b){const B=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){K(B,P,b);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+b)}function Y(P,b){const B=i.get(P);if(P.version>0&&B.__version!==P.version){st(B,P,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+b)}const ft={[ya]:n.REPEAT,[ir]:n.CLAMP_TO_EDGE,[Cu]:n.MIRRORED_REPEAT},Et={[Kn]:n.NEAREST,[Eg]:n.NEAREST_MIPMAP_NEAREST,[sc]:n.NEAREST_MIPMAP_LINEAR,[mi]:n.LINEAR,[dh]:n.LINEAR_MIPMAP_NEAREST,[sr]:n.LINEAR_MIPMAP_LINEAR},Pt={[Rg]:n.NEVER,[Ug]:n.ALWAYS,[Cg]:n.LESS,[Dp]:n.LEQUAL,[Pg]:n.EQUAL,[Ig]:n.GEQUAL,[Lg]:n.GREATER,[Dg]:n.NOTEQUAL};function ne(P,b){if(b.type===Ii&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===mi||b.magFilter===dh||b.magFilter===sc||b.magFilter===sr||b.minFilter===mi||b.minFilter===dh||b.minFilter===sc||b.minFilter===sr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ft[b.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ft[b.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ft[b.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Et[b.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Et[b.minFilter]),b.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Pt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Kn||b.minFilter!==sc&&b.minFilter!==sr||b.type===Ii&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function de(P,b){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",T));const Z=b.source;let nt=d.get(Z);nt===void 0&&(nt={},d.set(Z,nt));const $=k(b);if($!==P.__cacheKey){nt[$]===void 0&&(nt[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),nt[$].usedTimes++;const Bt=nt[P.__cacheKey];Bt!==void 0&&(nt[P.__cacheKey].usedTimes--,Bt.usedTimes===0&&y(b)),P.__cacheKey=$,P.__webglTexture=nt[$].texture}return B}function Se(P,b,B){return Math.floor(Math.floor(P/B)/b)}function me(P,b,B,Z){const $=P.updateRanges;if($.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,B,Z,b.data);else{$.sort((lt,At)=>lt.start-At.start);let Bt=0;for(let lt=1;lt<$.length;lt++){const At=$[Bt],Zt=$[lt],kt=At.start+At.count,wt=Se(Zt.start,b.width,4),ie=Se(At.start,b.width,4);Zt.start<=kt+1&&wt===ie&&Se(Zt.start+Zt.count-1,b.width,4)===wt?At.count=Math.max(At.count,Zt.start+Zt.count-At.start):(++Bt,$[Bt]=Zt)}$.length=Bt+1;const pt=n.getParameter(n.UNPACK_ROW_LENGTH),Ft=n.getParameter(n.UNPACK_SKIP_PIXELS),Ot=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let lt=0,At=$.length;lt<At;lt++){const Zt=$[lt],kt=Math.floor(Zt.start/4),wt=Math.ceil(Zt.count/4),ie=kt%b.width,N=Math.floor(kt/b.width),dt=wt,xt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,ie,N,dt,xt,B,Z,b.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ft),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ot)}}function K(P,b,B){let Z=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=n.TEXTURE_3D);const nt=de(P,b),$=b.source;e.bindTexture(Z,P.__webglTexture,n.TEXTURE0+B);const Bt=i.get($);if($.version!==Bt.__version||nt===!0){e.activeTexture(n.TEXTURE0+B);const pt=ve.getPrimaries(ve.workingColorSpace),Ft=b.colorSpace===Es?null:ve.getPrimaries(b.colorSpace),Ot=b.colorSpace===Es||pt===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let lt=_(b.image,!1,s.maxTextureSize);lt=Qt(b,lt);const At=r.convert(b.format,b.colorSpace),Zt=r.convert(b.type);let kt=v(b.internalFormat,At,Zt,b.colorSpace,b.isVideoTexture);ne(Z,b);let wt;const ie=b.mipmaps,N=b.isVideoTexture!==!0,dt=Bt.__version===void 0||nt===!0,xt=$.dataReady,It=S(b,lt);if(b.isDepthTexture)kt=x(b.format===wa,b.type),dt&&(N?e.texStorage2D(n.TEXTURE_2D,1,kt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,kt,lt.width,lt.height,0,At,Zt,null));else if(b.isDataTexture)if(ie.length>0){N&&dt&&e.texStorage2D(n.TEXTURE_2D,It,kt,ie[0].width,ie[0].height);for(let ht=0,et=ie.length;ht<et;ht++)wt=ie[ht],N?xt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,wt.width,wt.height,At,Zt,wt.data):e.texImage2D(n.TEXTURE_2D,ht,kt,wt.width,wt.height,0,At,Zt,wt.data);b.generateMipmaps=!1}else N?(dt&&e.texStorage2D(n.TEXTURE_2D,It,kt,lt.width,lt.height),xt&&me(b,lt,At,Zt)):e.texImage2D(n.TEXTURE_2D,0,kt,lt.width,lt.height,0,At,Zt,lt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){N&&dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,kt,ie[0].width,ie[0].height,lt.depth);for(let ht=0,et=ie.length;ht<et;ht++)if(wt=ie[ht],b.format!==gi)if(At!==null)if(N){if(xt)if(b.layerUpdates.size>0){const zt=C0(wt.width,wt.height,b.format,b.type);for(const te of b.layerUpdates){const Ue=wt.data.subarray(te*zt/wt.data.BYTES_PER_ELEMENT,(te+1)*zt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,te,wt.width,wt.height,1,At,Ue)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,wt.width,wt.height,lt.depth,At,wt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ht,kt,wt.width,wt.height,lt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?xt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,wt.width,wt.height,lt.depth,At,Zt,wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ht,kt,wt.width,wt.height,lt.depth,0,At,Zt,wt.data)}else{N&&dt&&e.texStorage2D(n.TEXTURE_2D,It,kt,ie[0].width,ie[0].height);for(let ht=0,et=ie.length;ht<et;ht++)wt=ie[ht],b.format!==gi?At!==null?N?xt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ht,0,0,wt.width,wt.height,At,wt.data):e.compressedTexImage2D(n.TEXTURE_2D,ht,kt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?xt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,wt.width,wt.height,At,Zt,wt.data):e.texImage2D(n.TEXTURE_2D,ht,kt,wt.width,wt.height,0,At,Zt,wt.data)}else if(b.isDataArrayTexture)if(N){if(dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,kt,lt.width,lt.height,lt.depth),xt)if(b.layerUpdates.size>0){const ht=C0(lt.width,lt.height,b.format,b.type);for(const et of b.layerUpdates){const zt=lt.data.subarray(et*ht/lt.data.BYTES_PER_ELEMENT,(et+1)*ht/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,lt.width,lt.height,1,At,Zt,zt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,At,Zt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,lt.width,lt.height,lt.depth,0,At,Zt,lt.data);else if(b.isData3DTexture)N?(dt&&e.texStorage3D(n.TEXTURE_3D,It,kt,lt.width,lt.height,lt.depth),xt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,At,Zt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,kt,lt.width,lt.height,lt.depth,0,At,Zt,lt.data);else if(b.isFramebufferTexture){if(dt)if(N)e.texStorage2D(n.TEXTURE_2D,It,kt,lt.width,lt.height);else{let ht=lt.width,et=lt.height;for(let zt=0;zt<It;zt++)e.texImage2D(n.TEXTURE_2D,zt,kt,ht,et,0,At,Zt,null),ht>>=1,et>>=1}}else if(ie.length>0){if(N&&dt){const ht=Jt(ie[0]);e.texStorage2D(n.TEXTURE_2D,It,kt,ht.width,ht.height)}for(let ht=0,et=ie.length;ht<et;ht++)wt=ie[ht],N?xt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,At,Zt,wt):e.texImage2D(n.TEXTURE_2D,ht,kt,At,Zt,wt);b.generateMipmaps=!1}else if(N){if(dt){const ht=Jt(lt);e.texStorage2D(n.TEXTURE_2D,It,kt,ht.width,ht.height)}xt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,Zt,lt)}else e.texImage2D(n.TEXTURE_2D,0,kt,At,Zt,lt);p(b)&&m(Z),Bt.__version=$.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function st(P,b,B){if(b.image.length!==6)return;const Z=de(P,b),nt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+B);const $=i.get(nt);if(nt.version!==$.__version||Z===!0){e.activeTexture(n.TEXTURE0+B);const Bt=ve.getPrimaries(ve.workingColorSpace),pt=b.colorSpace===Es?null:ve.getPrimaries(b.colorSpace),Ft=b.colorSpace===Es||Bt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const Ot=b.isCompressedTexture||b.image[0].isCompressedTexture,lt=b.image[0]&&b.image[0].isDataTexture,At=[];for(let et=0;et<6;et++)!Ot&&!lt?At[et]=_(b.image[et],!0,s.maxCubemapSize):At[et]=lt?b.image[et].image:b.image[et],At[et]=Qt(b,At[et]);const Zt=At[0],kt=r.convert(b.format,b.colorSpace),wt=r.convert(b.type),ie=v(b.internalFormat,kt,wt,b.colorSpace),N=b.isVideoTexture!==!0,dt=$.__version===void 0||Z===!0,xt=nt.dataReady;let It=S(b,Zt);ne(n.TEXTURE_CUBE_MAP,b);let ht;if(Ot){N&&dt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,ie,Zt.width,Zt.height);for(let et=0;et<6;et++){ht=At[et].mipmaps;for(let zt=0;zt<ht.length;zt++){const te=ht[zt];b.format!==gi?kt!==null?N?xt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,zt,0,0,te.width,te.height,kt,te.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,zt,ie,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,zt,0,0,te.width,te.height,kt,wt,te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,zt,ie,te.width,te.height,0,kt,wt,te.data)}}}else{if(ht=b.mipmaps,N&&dt){ht.length>0&&It++;const et=Jt(At[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,ie,et.width,et.height)}for(let et=0;et<6;et++)if(lt){N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,At[et].width,At[et].height,kt,wt,At[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ie,At[et].width,At[et].height,0,kt,wt,At[et].data);for(let zt=0;zt<ht.length;zt++){const Ue=ht[zt].image[et].image;N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,zt+1,0,0,Ue.width,Ue.height,kt,wt,Ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,zt+1,ie,Ue.width,Ue.height,0,kt,wt,Ue.data)}}else{N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,kt,wt,At[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ie,kt,wt,At[et]);for(let zt=0;zt<ht.length;zt++){const te=ht[zt];N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,zt+1,0,0,kt,wt,te.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,zt+1,ie,kt,wt,te.image[et])}}}p(b)&&m(n.TEXTURE_CUBE_MAP),$.__version=nt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Dt(P,b,B,Z,nt,$){const Bt=r.convert(B.format,B.colorSpace),pt=r.convert(B.type),Ft=v(B.internalFormat,Bt,pt,B.colorSpace),Ot=i.get(b),lt=i.get(B);if(lt.__renderTarget=b,!Ot.__hasExternalTextures){const At=Math.max(1,b.width>>$),Zt=Math.max(1,b.height>>$);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,$,Ft,At,Zt,b.depth,0,Bt,pt,null):e.texImage2D(nt,$,Ft,At,Zt,0,Bt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),ct(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,nt,lt.__webglTexture,0,gt(b)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,nt,lt.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Vt(P,b,B){if(n.bindRenderbuffer(n.RENDERBUFFER,P),b.depthBuffer){const Z=b.depthTexture,nt=Z&&Z.isDepthTexture?Z.type:null,$=x(b.stencilBuffer,nt),Bt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=gt(b);ct(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,$,b.width,b.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,$,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,$,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Bt,n.RENDERBUFFER,P)}else{const Z=b.textures;for(let nt=0;nt<Z.length;nt++){const $=Z[nt],Bt=r.convert($.format,$.colorSpace),pt=r.convert($.type),Ft=v($.internalFormat,Bt,pt,$.colorSpace),Ot=gt(b);B&&ct(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,Ft,b.width,b.height):ct(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot,Ft,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ft,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),H(b.depthTexture,0);const nt=Z.__webglTexture,$=gt(b);if(b.depthTexture.format===ba)ct(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(b.depthTexture.format===wa)ct(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function le(P){const b=i.get(P),B=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const Z=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){const nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",nt)};Z.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=Z}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const Z=P.texture.mipmaps;Z&&Z.length>0?Nt(b.__webglFramebuffer[0],P):Nt(b.__webglFramebuffer,P)}else if(B){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=n.createRenderbuffer(),Vt(b.__webglDepthbuffer[Z],P,!1);else{const nt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,$)}}else{const Z=P.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Vt(b.__webglDepthbuffer,P,!1);else{const nt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,$)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(P,b,B){const Z=i.get(P);b!==void 0&&Dt(Z.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&le(P)}function I(P){const b=P.texture,B=i.get(P),Z=i.get(b);P.addEventListener("dispose",C);const nt=P.textures,$=P.isWebGLCubeRenderTarget===!0,Bt=nt.length>1;if(Bt||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=b.version,o.memory.textures++),$){B.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[pt]=[];for(let Ft=0;Ft<b.mipmaps.length;Ft++)B.__webglFramebuffer[pt][Ft]=n.createFramebuffer()}else B.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let pt=0;pt<b.mipmaps.length;pt++)B.__webglFramebuffer[pt]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Bt)for(let pt=0,Ft=nt.length;pt<Ft;pt++){const Ot=i.get(nt[pt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ct(P)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let pt=0;pt<nt.length;pt++){const Ft=nt[pt];B.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[pt]);const Ot=r.convert(Ft.format,Ft.colorSpace),lt=r.convert(Ft.type),At=v(Ft.internalFormat,Ot,lt,Ft.colorSpace,P.isXRRenderTarget===!0),Zt=gt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt,At,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,B.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Vt(B.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),ne(n.TEXTURE_CUBE_MAP,b);for(let pt=0;pt<6;pt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ft=0;Ft<b.mipmaps.length;Ft++)Dt(B.__webglFramebuffer[pt][Ft],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ft);else Dt(B.__webglFramebuffer[pt],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);p(b)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let pt=0,Ft=nt.length;pt<Ft;pt++){const Ot=nt[pt],lt=i.get(Ot);let At=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(At=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(At,lt.__webglTexture),ne(At,Ot),Dt(B.__webglFramebuffer,P,Ot,n.COLOR_ATTACHMENT0+pt,At,0),p(Ot)&&m(At)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,Z.__webglTexture),ne(pt,b),b.mipmaps&&b.mipmaps.length>0)for(let Ft=0;Ft<b.mipmaps.length;Ft++)Dt(B.__webglFramebuffer[Ft],P,b,n.COLOR_ATTACHMENT0,pt,Ft);else Dt(B.__webglFramebuffer,P,b,n.COLOR_ATTACHMENT0,pt,0);p(b)&&m(pt),e.unbindTexture()}P.depthBuffer&&le(P)}function it(P){const b=P.textures;for(let B=0,Z=b.length;B<Z;B++){const nt=b[B];if(p(nt)){const $=M(P),Bt=i.get(nt).__webglTexture;e.bindTexture($,Bt),m($),e.unbindTexture()}}}const tt=[],Q=[];function J(P){if(P.samples>0){if(ct(P)===!1){const b=P.textures,B=P.width,Z=P.height;let nt=n.COLOR_BUFFER_BIT;const $=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=i.get(P),pt=b.length>1;if(pt)for(let Ot=0;Ot<b.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer);const Ft=P.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Ot=0;Ot<b.length;Ot++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ot]);const lt=i.get(b[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,B,Z,0,0,B,Z,nt,n.NEAREST),c===!0&&(tt.length=0,Q.length=0,tt.push(n.COLOR_ATTACHMENT0+Ot),P.depthBuffer&&P.resolveDepthBuffer===!1&&(tt.push($),Q.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Ot=0;Ot<b.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ot]);const lt=i.get(b[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const b=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function gt(P){return Math.min(s.maxSamples,P.samples)}function ct(P){const b=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function _t(P){const b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function Qt(P,b){const B=P.colorSpace,Z=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==Eo&&B!==Es&&(ve.getTransfer(B)===Pe?(Z!==gi||nt!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function Jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=F,this.setTexture2D=H,this.setTexture2DArray=q,this.setTexture3D=j,this.setTextureCube=Y,this.rebindTextures=Ie,this.setupRenderTarget=I,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=ct}function X3(n,t){function e(i,s=Es){let r;const o=ve.getTransfer(s);if(i===zi)return n.UNSIGNED_BYTE;if(i===Cf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ap)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bp)return n.BYTE;if(i===wp)return n.SHORT;if(i===Sa)return n.UNSIGNED_SHORT;if(i===Rf)return n.INT;if(i===fr)return n.UNSIGNED_INT;if(i===Ii)return n.FLOAT;if(i===Wa)return n.HALF_FLOAT;if(i===Rp)return n.ALPHA;if(i===Cp)return n.RGB;if(i===gi)return n.RGBA;if(i===ba)return n.DEPTH_COMPONENT;if(i===wa)return n.DEPTH_STENCIL;if(i===Il)return n.RED;if(i===Lf)return n.RED_INTEGER;if(i===Pp)return n.RG;if(i===Df)return n.RG_INTEGER;if(i===If)return n.RGBA_INTEGER;if(i===Hc||i===Vc||i===Gc||i===Wc)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Hc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Hc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pu||i===Lu||i===Du||i===Iu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Pu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Du)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Iu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uu||i===Nu||i===Fu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Uu||i===Nu)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ou||i===zu||i===Bu||i===ku||i===Hu||i===Vu||i===Gu||i===Wu||i===Xu||i===qu||i===Yu||i===Zu||i===$u||i===ju)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ou)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ku)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$u)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ju)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ku||i===Ju||i===Qu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ku)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ju)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tf||i===ef||i===nf||i===sf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===tf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ef)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ea?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const q3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y3=`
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

}`;class Z3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new qp(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new hs({vertexShader:q3,fragmentShader:Y3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $3 extends Po{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",p=new Z3,m={},M=e.getContextAttributes();let v=null,x=null;const S=[],T=[],C=new ot;let R=null;const y=new Fn;y.viewport=new Te;const E=new Fn;E.viewport=new Te;const L=[y,E],F=new m_;let V=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let st=S[K];return st===void 0&&(st=new Uh,S[K]=st),st.getTargetRaySpace()},this.getControllerGrip=function(K){let st=S[K];return st===void 0&&(st=new Uh,S[K]=st),st.getGripSpace()},this.getHand=function(K){let st=S[K];return st===void 0&&(st=new Uh,S[K]=st),st.getHandSpace()};function H(K){const st=T.indexOf(K.inputSource);if(st===-1)return;const Dt=S[st];Dt!==void 0&&(Dt.update(K.inputSource,K.frame,l||o),Dt.dispatchEvent({type:K.type,data:K.inputSource}))}function q(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",j);for(let K=0;K<S.length;K++){const st=T[K];st!==null&&(T[K]=null,S[K].disconnect(st))}V=null,k=null,p.reset();for(const K in m)delete m[K];t.setRenderTarget(v),f=null,d=null,u=null,s=null,x=null,me.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",q),s.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,Vt=null,Nt=null;M.depth&&(Nt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=M.stencil?wa:ba,Vt=M.stencil?Ea:fr);const le={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(le),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Is(d.textureWidth,d.textureHeight,{format:gi,type:zi,depthTexture:new Xp(d.textureWidth,d.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Dt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Is(f.framebufferWidth,f.framebufferHeight,{format:gi,type:zi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),me.setContext(s),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(K){for(let st=0;st<K.removed.length;st++){const Dt=K.removed[st],Vt=T.indexOf(Dt);Vt>=0&&(T[Vt]=null,S[Vt].disconnect(Dt))}for(let st=0;st<K.added.length;st++){const Dt=K.added[st];let Vt=T.indexOf(Dt);if(Vt===-1){for(let le=0;le<S.length;le++)if(le>=T.length){T.push(Dt),Vt=le;break}else if(T[le]===null){T[le]=Dt,Vt=le;break}if(Vt===-1)break}const Nt=S[Vt];Nt&&Nt.connect(Dt)}}const Y=new D,ft=new D;function Et(K,st,Dt){Y.setFromMatrixPosition(st.matrixWorld),ft.setFromMatrixPosition(Dt.matrixWorld);const Vt=Y.distanceTo(ft),Nt=st.projectionMatrix.elements,le=Dt.projectionMatrix.elements,Ie=Nt[14]/(Nt[10]-1),I=Nt[14]/(Nt[10]+1),it=(Nt[9]+1)/Nt[5],tt=(Nt[9]-1)/Nt[5],Q=(Nt[8]-1)/Nt[0],J=(le[8]+1)/le[0],gt=Ie*Q,ct=Ie*J,_t=Vt/(-Q+J),Qt=_t*-Q;if(st.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Qt),K.translateZ(_t),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Nt[10]===-1)K.projectionMatrix.copy(st.projectionMatrix),K.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Jt=Ie+_t,P=I+_t,b=gt-Qt,B=ct+(Vt-Qt),Z=it*I/P*Jt,nt=tt*I/P*Jt;K.projectionMatrix.makePerspective(b,B,Z,nt,Jt,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Pt(K,st){st===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(st.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let st=K.near,Dt=K.far;p.texture!==null&&(p.depthNear>0&&(st=p.depthNear),p.depthFar>0&&(Dt=p.depthFar)),F.near=E.near=y.near=st,F.far=E.far=y.far=Dt,(V!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,k=F.far),F.layers.mask=K.layers.mask|6,y.layers.mask=F.layers.mask&3,E.layers.mask=F.layers.mask&5;const Vt=K.parent,Nt=F.cameras;Pt(F,Vt);for(let le=0;le<Nt.length;le++)Pt(Nt[le],Vt);Nt.length===2?Et(F,y,E):F.projectionMatrix.copy(y.projectionMatrix),ne(K,F,Vt)};function ne(K,st,Dt){Dt===null?K.matrix.copy(st.matrixWorld):(K.matrix.copy(Dt.matrixWorld),K.matrix.invert(),K.matrix.multiply(st.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(st.projectionMatrix),K.projectionMatrixInverse.copy(st.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ta*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(K){return m[K]};let de=null;function Se(K,st){if(h=st.getViewerPose(l||o),g=st,h!==null){const Dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Vt=!1;Dt.length!==F.cameras.length&&(F.cameras.length=0,Vt=!0);for(let I=0;I<Dt.length;I++){const it=Dt[I];let tt=null;if(f!==null)tt=f.getViewport(it);else{const J=u.getViewSubImage(d,it);tt=J.viewport,I===0&&(t.setRenderTargetTextures(x,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(x))}let Q=L[I];Q===void 0&&(Q=new Fn,Q.layers.enable(I),Q.viewport=new Te,L[I]=Q),Q.matrix.fromArray(it.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(it.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(tt.x,tt.y,tt.width,tt.height),I===0&&(F.matrix.copy(Q.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Vt===!0&&F.cameras.push(Q)}const Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const I=u.getDepthInformation(Dt[0]);I&&I.isValid&&I.texture&&p.init(I,s.renderState)}if(Nt&&Nt.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let I=0;I<Dt.length;I++){const it=Dt[I].camera;if(it){let tt=m[it];tt||(tt=new qp,m[it]=tt);const Q=u.getCameraImage(it);tt.sourceTexture=Q}}}}for(let Dt=0;Dt<S.length;Dt++){const Vt=T[Dt],Nt=S[Dt];Vt!==null&&Nt!==void 0&&Nt.update(Vt,st,l||o)}de&&de(K,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),g=null}const me=new r1;me.setAnimationLoop(Se),this.setAnimationLoop=function(K){de=K},this.dispose=function(){}}}const Ks=new Bi,j3=new pe;function K3(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,zp(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,v):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===kn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===kn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=t.get(m),v=M.envMap,x=M.envMapRotation;v&&(p.envMap.value=v,Ks.copy(x),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),p.envMapRotation.value.setFromMatrix4(j3.makeRotationFromEuler(Ks)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===kn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function J3(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const x=v.program;i.uniformBlockBinding(M,x)}function l(M,v){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",p));const S=v.program;i.updateUBOMapping(M,S);const T=t.render.frame;r[M.id]!==T&&(d(M),r[M.id]=T)}function h(M){const v=u();M.__bindingPointIndex=v;const x=n.createBuffer(),S=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,S,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const v=s[M.id],x=M.uniforms,S=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,C=x.length;T<C;T++){const R=Array.isArray(x[T])?x[T]:[x[T]];for(let y=0,E=R.length;y<E;y++){const L=R[y];if(f(L,T,y,S)===!0){const F=L.__offset,V=Array.isArray(L.value)?L.value:[L.value];let k=0;for(let H=0;H<V.length;H++){const q=V[H],j=_(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,F+k,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,v,x,S){const T=M.value,C=v+"_"+x;if(S[C]===void 0)return typeof T=="number"||typeof T=="boolean"?S[C]=T:S[C]=T.clone(),!0;{const R=S[C];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return S[C]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(M){const v=M.uniforms;let x=0;const S=16;for(let C=0,R=v.length;C<R;C++){const y=Array.isArray(v[C])?v[C]:[v[C]];for(let E=0,L=y.length;E<L;E++){const F=y[E],V=Array.isArray(F.value)?F.value:[F.value];for(let k=0,H=V.length;k<H;k++){const q=V[k],j=_(q),Y=x%S,ft=Y%j.boundary,Et=Y+ft;x+=ft,Et!==0&&S-Et<j.storage&&(x+=S-Et),F.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=j.storage}}}const T=x%S;return T>0&&(x+=S-T),M.__size=x,M.__cache={},this}function _(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){const v=M.target;v.removeEventListener("dispose",p);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class Q3{constructor(t={}){const{canvas:e=Kg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let S=!1;this._outputColorSpace=cn;let T=0,C=0,R=null,y=-1,E=null;const L=new Te,F=new Te;let V=null;const k=new Kt(0);let H=0,q=e.width,j=e.height,Y=1,ft=null,Et=null;const Pt=new Te(0,0,q,j),ne=new Te(0,0,q,j);let de=!1;const Se=new Ul;let me=!1,K=!1;const st=new pe,Dt=new D,Vt=new Te,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function Ie(){return R===null?Y:1}let I=i;function it(w,O){return e.getContext(w,O)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Af}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",ht,!1),I===null){const O="webgl2";if(I=it(O,w),I===null)throw it(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let tt,Q,J,gt,ct,_t,Qt,Jt,P,b,B,Z,nt,$,Bt,pt,Ft,Ot,lt,At,Zt,kt,wt,ie;function N(){tt=new lM(I),tt.init(),kt=new X3(I,tt),Q=new nM(I,tt,t,kt),J=new G3(I,tt),Q.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),gt=new fM(I),ct=new P3,_t=new W3(I,tt,J,ct,Q,kt,gt),Qt=new sM(x),Jt=new cM(x),P=new x_(I),wt=new tM(I,P),b=new hM(I,P,gt,wt),B=new pM(I,b,P,gt),lt=new dM(I,Q,_t),pt=new iM(ct),Z=new C3(x,Qt,Jt,tt,Q,wt,pt),nt=new K3(x,ct),$=new D3,Bt=new z3(tt),Ot=new Qv(x,Qt,Jt,J,B,f,c),Ft=new H3(x,B,Q),ie=new J3(I,gt,Q,J),At=new eM(I,tt,gt),Zt=new uM(I,tt,gt),gt.programs=Z.programs,x.capabilities=Q,x.extensions=tt,x.properties=ct,x.renderLists=$,x.shadowMap=Ft,x.state=J,x.info=gt}N();const dt=new $3(x,I);this.xr=dt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=tt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=tt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(w){w!==void 0&&(Y=w,this.setSize(q,j,!1))},this.getSize=function(w){return w.set(q,j)},this.setSize=function(w,O,G=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,j=O,e.width=Math.floor(w*Y),e.height=Math.floor(O*Y),G===!0&&(e.style.width=w+"px",e.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(q*Y,j*Y).floor()},this.setDrawingBufferSize=function(w,O,G){q=w,j=O,Y=G,e.width=Math.floor(w*G),e.height=Math.floor(O*G),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(Pt)},this.setViewport=function(w,O,G,X){w.isVector4?Pt.set(w.x,w.y,w.z,w.w):Pt.set(w,O,G,X),J.viewport(L.copy(Pt).multiplyScalar(Y).round())},this.getScissor=function(w){return w.copy(ne)},this.setScissor=function(w,O,G,X){w.isVector4?ne.set(w.x,w.y,w.z,w.w):ne.set(w,O,G,X),J.scissor(F.copy(ne).multiplyScalar(Y).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(w){J.setScissorTest(de=w)},this.setOpaqueSort=function(w){ft=w},this.setTransparentSort=function(w){Et=w},this.getClearColor=function(w){return w.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,G=!0){let X=0;if(w){let z=!1;if(R!==null){const ut=R.texture.format;z=ut===If||ut===Df||ut===Lf}if(z){const ut=R.texture.type,Tt=ut===zi||ut===fr||ut===Sa||ut===Ea||ut===Cf||ut===Pf,Ut=Ot.getClearColor(),Lt=Ot.getClearAlpha(),Yt=Ut.r,$t=Ut.g,Gt=Ut.b;Tt?(g[0]=Yt,g[1]=$t,g[2]=Gt,g[3]=Lt,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Yt,_[1]=$t,_[2]=Gt,_[3]=Lt,I.clearBufferiv(I.COLOR,0,_))}else X|=I.COLOR_BUFFER_BIT}O&&(X|=I.DEPTH_BUFFER_BIT),G&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Ot.dispose(),$.dispose(),Bt.dispose(),ct.dispose(),Qt.dispose(),Jt.dispose(),B.dispose(),wt.dispose(),ie.dispose(),Z.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Ei),dt.removeEventListener("sessionend",Od),Ws.stop()};function xt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const w=gt.autoReset,O=Ft.enabled,G=Ft.autoUpdate,X=Ft.needsUpdate,z=Ft.type;N(),gt.autoReset=w,Ft.enabled=O,Ft.autoUpdate=G,Ft.needsUpdate=X,Ft.type=z}function ht(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function et(w){const O=w.target;O.removeEventListener("dispose",et),zt(O)}function zt(w){te(w),ct.remove(w)}function te(w){const O=ct.get(w).programs;O!==void 0&&(O.forEach(function(G){Z.releaseProgram(G)}),w.isShaderMaterial&&Z.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,G,X,z,ut){O===null&&(O=Nt);const Tt=z.isMesh&&z.matrixWorld.determinant()<0,Ut=Vm(w,O,G,X,z);J.setMaterial(X,Tt);let Lt=G.index,Yt=1;if(X.wireframe===!0){if(Lt=b.getWireframeAttribute(G),Lt===void 0)return;Yt=2}const $t=G.drawRange,Gt=G.attributes.position;let he=$t.start*Yt,Ce=($t.start+$t.count)*Yt;ut!==null&&(he=Math.max(he,ut.start*Yt),Ce=Math.min(Ce,(ut.start+ut.count)*Yt)),Lt!==null?(he=Math.max(he,0),Ce=Math.min(Ce,Lt.count)):Gt!=null&&(he=Math.max(he,0),Ce=Math.min(Ce,Gt.count));const $e=Ce-he;if($e<0||$e===1/0)return;wt.setup(z,X,Ut,G,Lt);let Oe,De=At;if(Lt!==null&&(Oe=P.get(Lt),De=Zt,De.setIndex(Oe)),z.isMesh)X.wireframe===!0?(J.setLineWidth(X.wireframeLinewidth*Ie()),De.setMode(I.LINES)):De.setMode(I.TRIANGLES);else if(z.isLine){let Wt=X.linewidth;Wt===void 0&&(Wt=1),J.setLineWidth(Wt*Ie()),z.isLineSegments?De.setMode(I.LINES):z.isLineLoop?De.setMode(I.LINE_LOOP):De.setMode(I.LINE_STRIP)}else z.isPoints?De.setMode(I.POINTS):z.isSprite&&De.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Ra("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))De.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Wt=z._multiDrawStarts,Ge=z._multiDrawCounts,xe=z._multiDrawCount,Wn=Lt?P.get(Lt).bytesPerElement:1,Dr=ct.get(X).currentProgram.getUniforms();for(let Xn=0;Xn<xe;Xn++)Dr.setValue(I,"_gl_DrawID",Xn),De.render(Wt[Xn]/Wn,Ge[Xn])}else if(z.isInstancedMesh)De.renderInstances(he,$e,z.count);else if(G.isInstancedBufferGeometry){const Wt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ge=Math.min(G.instanceCount,Wt);De.renderInstances(he,$e,Ge)}else De.render(he,$e)};function Ue(w,O,G){w.transparent===!0&&w.side===On&&w.forceSinglePass===!1?(w.side=kn,w.needsUpdate=!0,ic(w,O,G),w.side=Ds,w.needsUpdate=!0,ic(w,O,G),w.side=On):ic(w,O,G)}this.compile=function(w,O,G=null){G===null&&(G=w),m=Bt.get(G),m.init(O),v.push(m),G.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),w!==G&&w.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights();const X=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ut=z.material;if(ut)if(Array.isArray(ut))for(let Tt=0;Tt<ut.length;Tt++){const Ut=ut[Tt];Ue(Ut,G,z),X.add(Ut)}else Ue(ut,G,z),X.add(ut)}),m=v.pop(),X},this.compileAsync=function(w,O,G=null){const X=this.compile(w,O,G);return new Promise(z=>{function ut(){if(X.forEach(function(Tt){ct.get(Tt).currentProgram.isReady()&&X.delete(Tt)}),X.size===0){z(w);return}setTimeout(ut,10)}tt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Me=null;function qi(w){Me&&Me(w)}function Ei(){Ws.stop()}function Od(){Ws.start()}const Ws=new r1;Ws.setAnimationLoop(qi),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(w){Me=w,dt.setAnimationLoop(w),w===null?Ws.stop():Ws.start()},dt.addEventListener("sessionstart",Ei),dt.addEventListener("sessionend",Od),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(O),O=dt.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,O,R),m=Bt.get(w,v.length),m.init(O),v.push(m),st.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Se.setFromProjectionMatrix(st,Ui,O.reversedDepth),K=this.localClippingEnabled,me=pt.init(this.clippingPlanes,K),p=$.get(w,M.length),p.init(),M.push(p),dt.enabled===!0&&dt.isPresenting===!0){const ut=x.xr.getDepthSensingMesh();ut!==null&&uh(ut,O,-1/0,x.sortObjects)}uh(w,O,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(ft,Et),le=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,le&&Ot.addToRenderList(p,w),this.info.render.frame++,me===!0&&pt.beginShadows();const G=m.state.shadowsArray;Ft.render(G,w,O),me===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=p.opaque,z=p.transmissive;if(m.setupLights(),O.isArrayCamera){const ut=O.cameras;if(z.length>0)for(let Tt=0,Ut=ut.length;Tt<Ut;Tt++){const Lt=ut[Tt];Bd(X,z,w,Lt)}le&&Ot.render(w);for(let Tt=0,Ut=ut.length;Tt<Ut;Tt++){const Lt=ut[Tt];zd(p,w,Lt,Lt.viewport)}}else z.length>0&&Bd(X,z,w,O),le&&Ot.render(w),zd(p,w,O);R!==null&&C===0&&(_t.updateMultisampleRenderTarget(R),_t.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(x,w,O),wt.resetDefaultState(),y=-1,E=null,v.pop(),v.length>0?(m=v[v.length-1],me===!0&&pt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function uh(w,O,G,X){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Se.intersectsSprite(w)){X&&Vt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(st);const Tt=B.update(w),Ut=w.material;Ut.visible&&p.push(w,Tt,Ut,G,Vt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Se.intersectsObject(w))){const Tt=B.update(w),Ut=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Vt.copy(w.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Vt.copy(Tt.boundingSphere.center)),Vt.applyMatrix4(w.matrixWorld).applyMatrix4(st)),Array.isArray(Ut)){const Lt=Tt.groups;for(let Yt=0,$t=Lt.length;Yt<$t;Yt++){const Gt=Lt[Yt],he=Ut[Gt.materialIndex];he&&he.visible&&p.push(w,Tt,he,G,Vt.z,Gt)}}else Ut.visible&&p.push(w,Tt,Ut,G,Vt.z,null)}}const ut=w.children;for(let Tt=0,Ut=ut.length;Tt<Ut;Tt++)uh(ut[Tt],O,G,X)}function zd(w,O,G,X){const z=w.opaque,ut=w.transmissive,Tt=w.transparent;m.setupLightsView(G),me===!0&&pt.setGlobalState(x.clippingPlanes,G),X&&J.viewport(L.copy(X)),z.length>0&&nc(z,O,G),ut.length>0&&nc(ut,O,G),Tt.length>0&&nc(Tt,O,G),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Bd(w,O,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new Is(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?Wa:zi,minFilter:sr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));const ut=m.state.transmissionRenderTarget[X.id],Tt=X.viewport||L;ut.setSize(Tt.z*x.transmissionResolutionScale,Tt.w*x.transmissionResolutionScale);const Ut=x.getRenderTarget(),Lt=x.getActiveCubeFace(),Yt=x.getActiveMipmapLevel();x.setRenderTarget(ut),x.getClearColor(k),H=x.getClearAlpha(),H<1&&x.setClearColor(16777215,.5),x.clear(),le&&Ot.render(G);const $t=x.toneMapping;x.toneMapping=Rs;const Gt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),me===!0&&pt.setGlobalState(x.clippingPlanes,X),nc(w,G,X),_t.updateMultisampleRenderTarget(ut),_t.updateRenderTargetMipmap(ut),tt.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Ce=0,$e=O.length;Ce<$e;Ce++){const Oe=O[Ce],De=Oe.object,Wt=Oe.geometry,Ge=Oe.material,xe=Oe.group;if(Ge.side===On&&De.layers.test(X.layers)){const Wn=Ge.side;Ge.side=kn,Ge.needsUpdate=!0,kd(De,G,X,Wt,Ge,xe),Ge.side=Wn,Ge.needsUpdate=!0,he=!0}}he===!0&&(_t.updateMultisampleRenderTarget(ut),_t.updateRenderTargetMipmap(ut))}x.setRenderTarget(Ut,Lt,Yt),x.setClearColor(k,H),Gt!==void 0&&(X.viewport=Gt),x.toneMapping=$t}function nc(w,O,G){const X=O.isScene===!0?O.overrideMaterial:null;for(let z=0,ut=w.length;z<ut;z++){const Tt=w[z],Ut=Tt.object,Lt=Tt.geometry,Yt=Tt.group;let $t=Tt.material;$t.allowOverride===!0&&X!==null&&($t=X),Ut.layers.test(G.layers)&&kd(Ut,O,G,Lt,$t,Yt)}}function kd(w,O,G,X,z,ut){w.onBeforeRender(x,O,G,X,z,ut),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(x,O,G,X,w,ut),z.transparent===!0&&z.side===On&&z.forceSinglePass===!1?(z.side=kn,z.needsUpdate=!0,x.renderBufferDirect(G,O,X,z,w,ut),z.side=Ds,z.needsUpdate=!0,x.renderBufferDirect(G,O,X,z,w,ut),z.side=On):x.renderBufferDirect(G,O,X,z,w,ut),w.onAfterRender(x,O,G,X,z,ut)}function ic(w,O,G){O.isScene!==!0&&(O=Nt);const X=ct.get(w),z=m.state.lights,ut=m.state.shadowsArray,Tt=z.state.version,Ut=Z.getParameters(w,z.state,ut,O,G),Lt=Z.getProgramCacheKey(Ut);let Yt=X.programs;X.environment=w.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(w.isMeshStandardMaterial?Jt:Qt).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Yt===void 0&&(w.addEventListener("dispose",et),Yt=new Map,X.programs=Yt);let $t=Yt.get(Lt);if($t!==void 0){if(X.currentProgram===$t&&X.lightsStateVersion===Tt)return Vd(w,Ut),$t}else Ut.uniforms=Z.getUniforms(w),w.onBeforeCompile(Ut,x),$t=Z.acquireProgram(Ut,Lt),Yt.set(Lt,$t),X.uniforms=Ut.uniforms;const Gt=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Gt.clippingPlanes=pt.uniform),Vd(w,Ut),X.needsLights=Wm(w),X.lightsStateVersion=Tt,X.needsLights&&(Gt.ambientLightColor.value=z.state.ambient,Gt.lightProbe.value=z.state.probe,Gt.directionalLights.value=z.state.directional,Gt.directionalLightShadows.value=z.state.directionalShadow,Gt.spotLights.value=z.state.spot,Gt.spotLightShadows.value=z.state.spotShadow,Gt.rectAreaLights.value=z.state.rectArea,Gt.ltc_1.value=z.state.rectAreaLTC1,Gt.ltc_2.value=z.state.rectAreaLTC2,Gt.pointLights.value=z.state.point,Gt.pointLightShadows.value=z.state.pointShadow,Gt.hemisphereLights.value=z.state.hemi,Gt.directionalShadowMap.value=z.state.directionalShadowMap,Gt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Gt.spotShadowMap.value=z.state.spotShadowMap,Gt.spotLightMatrix.value=z.state.spotLightMatrix,Gt.spotLightMap.value=z.state.spotLightMap,Gt.pointShadowMap.value=z.state.pointShadowMap,Gt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=$t,X.uniformsList=null,$t}function Hd(w){if(w.uniformsList===null){const O=w.currentProgram.getUniforms();w.uniformsList=Xc.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Vd(w,O){const G=ct.get(w);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function Vm(w,O,G,X,z){O.isScene!==!0&&(O=Nt),_t.resetTextureUnits();const ut=O.fog,Tt=X.isMeshStandardMaterial?O.environment:null,Ut=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Eo,Lt=(X.isMeshStandardMaterial?Jt:Qt).get(X.envMap||Tt),Yt=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,$t=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Gt=!!G.morphAttributes.position,he=!!G.morphAttributes.normal,Ce=!!G.morphAttributes.color;let $e=Rs;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&($e=x.toneMapping);const Oe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,De=Oe!==void 0?Oe.length:0,Wt=ct.get(X),Ge=m.state.lights;if(me===!0&&(K===!0||w!==E)){const Tn=w===E&&X.id===y;pt.setState(X,w,Tn)}let xe=!1;X.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Ge.state.version||Wt.outputColorSpace!==Ut||z.isBatchedMesh&&Wt.batching===!1||!z.isBatchedMesh&&Wt.batching===!0||z.isBatchedMesh&&Wt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Wt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Wt.instancing===!1||!z.isInstancedMesh&&Wt.instancing===!0||z.isSkinnedMesh&&Wt.skinning===!1||!z.isSkinnedMesh&&Wt.skinning===!0||z.isInstancedMesh&&Wt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Wt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Wt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Wt.instancingMorph===!1&&z.morphTexture!==null||Wt.envMap!==Lt||X.fog===!0&&Wt.fog!==ut||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==pt.numPlanes||Wt.numIntersection!==pt.numIntersection)||Wt.vertexAlphas!==Yt||Wt.vertexTangents!==$t||Wt.morphTargets!==Gt||Wt.morphNormals!==he||Wt.morphColors!==Ce||Wt.toneMapping!==$e||Wt.morphTargetsCount!==De)&&(xe=!0):(xe=!0,Wt.__version=X.version);let Wn=Wt.currentProgram;xe===!0&&(Wn=ic(X,O,z));let Dr=!1,Xn=!1,zo=!1;const We=Wn.getUniforms(),ei=Wt.uniforms;if(J.useProgram(Wn.program)&&(Dr=!0,Xn=!0,zo=!0),X.id!==y&&(y=X.id,Xn=!0),Dr||E!==w){J.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),We.setValue(I,"projectionMatrix",w.projectionMatrix),We.setValue(I,"viewMatrix",w.matrixWorldInverse);const Un=We.map.cameraPosition;Un!==void 0&&Un.setValue(I,Dt.setFromMatrixPosition(w.matrixWorld)),Q.logarithmicDepthBuffer&&We.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&We.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),E!==w&&(E=w,Xn=!0,zo=!0)}if(z.isSkinnedMesh){We.setOptional(I,z,"bindMatrix"),We.setOptional(I,z,"bindMatrixInverse");const Tn=z.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),We.setValue(I,"boneTexture",Tn.boneTexture,_t))}z.isBatchedMesh&&(We.setOptional(I,z,"batchingTexture"),We.setValue(I,"batchingTexture",z._matricesTexture,_t),We.setOptional(I,z,"batchingIdTexture"),We.setValue(I,"batchingIdTexture",z._indirectTexture,_t),We.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&We.setValue(I,"batchingColorTexture",z._colorsTexture,_t));const ni=G.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&lt.update(z,G,Wn),(Xn||Wt.receiveShadow!==z.receiveShadow)&&(Wt.receiveShadow=z.receiveShadow,We.setValue(I,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ei.envMap.value=Lt,ei.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(ei.envMapIntensity.value=O.environmentIntensity),Xn&&(We.setValue(I,"toneMappingExposure",x.toneMappingExposure),Wt.needsLights&&Gm(ei,zo),ut&&X.fog===!0&&nt.refreshFogUniforms(ei,ut),nt.refreshMaterialUniforms(ei,X,Y,j,m.state.transmissionRenderTarget[w.id]),Xc.upload(I,Hd(Wt),ei,_t)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Xc.upload(I,Hd(Wt),ei,_t),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&We.setValue(I,"center",z.center),We.setValue(I,"modelViewMatrix",z.modelViewMatrix),We.setValue(I,"normalMatrix",z.normalMatrix),We.setValue(I,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Tn=X.uniformsGroups;for(let Un=0,fh=Tn.length;Un<fh;Un++){const Xs=Tn[Un];ie.update(Xs,Wn),ie.bind(Xs,Wn)}}return Wn}function Gm(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Wm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,O,G){const X=ct.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ct.get(w.texture).__webglTexture=O,ct.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:G,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){const G=ct.get(w);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0};const Xm=I.createFramebuffer();this.setRenderTarget=function(w,O=0,G=0){R=w,T=O,C=G;let X=!0,z=null,ut=!1,Tt=!1;if(w){const Lt=ct.get(w);if(Lt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(Lt.__webglFramebuffer===void 0)_t.setupRenderTarget(w);else if(Lt.__hasExternalTextures)_t.rebindTextures(w,ct.get(w.texture).__webglTexture,ct.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Gt=w.depthTexture;if(Lt.__boundDepthTexture!==Gt){if(Gt!==null&&ct.has(Gt)&&(w.width!==Gt.image.width||w.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(w)}}const Yt=w.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Tt=!0);const $t=ct.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray($t[O])?z=$t[O][G]:z=$t[O],ut=!0):w.samples>0&&_t.useMultisampledRTT(w)===!1?z=ct.get(w).__webglMultisampledFramebuffer:Array.isArray($t)?z=$t[G]:z=$t,L.copy(w.viewport),F.copy(w.scissor),V=w.scissorTest}else L.copy(Pt).multiplyScalar(Y).floor(),F.copy(ne).multiplyScalar(Y).floor(),V=de;if(G!==0&&(z=Xm),J.bindFramebuffer(I.FRAMEBUFFER,z)&&X&&J.drawBuffers(w,z),J.viewport(L),J.scissor(F),J.setScissorTest(V),ut){const Lt=ct.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,Lt.__webglTexture,G)}else if(Tt){const Lt=O;for(let Yt=0;Yt<w.textures.length;Yt++){const $t=ct.get(w.textures[Yt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Yt,$t.__webglTexture,G,Lt)}}else if(w!==null&&G!==0){const Lt=ct.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Lt.__webglTexture,G)}y=-1},this.readRenderTargetPixels=function(w,O,G,X,z,ut,Tt,Ut=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){J.bindFramebuffer(I.FRAMEBUFFER,Lt);try{const Yt=w.textures[Ut],$t=Yt.format,Gt=Yt.type;if(!Q.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-X&&G>=0&&G<=w.height-z&&(w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ut),I.readPixels(O,G,X,z,kt.convert($t),kt.convert(Gt),ut))}finally{const Yt=R!==null?ct.get(R).__webglFramebuffer:null;J.bindFramebuffer(I.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(w,O,G,X,z,ut,Tt,Ut=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt)if(O>=0&&O<=w.width-X&&G>=0&&G<=w.height-z){J.bindFramebuffer(I.FRAMEBUFFER,Lt);const Yt=w.textures[Ut],$t=Yt.format,Gt=Yt.type;if(!Q.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const he=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,he),I.bufferData(I.PIXEL_PACK_BUFFER,ut.byteLength,I.STREAM_READ),w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ut),I.readPixels(O,G,X,z,kt.convert($t),kt.convert(Gt),0);const Ce=R!==null?ct.get(R).__webglFramebuffer:null;J.bindFramebuffer(I.FRAMEBUFFER,Ce);const $e=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Jg(I,$e,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,he),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ut),I.deleteBuffer(he),I.deleteSync($e),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,G=0){const X=Math.pow(2,-G),z=Math.floor(w.image.width*X),ut=Math.floor(w.image.height*X),Tt=O!==null?O.x:0,Ut=O!==null?O.y:0;_t.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,Tt,Ut,z,ut),J.unbindTexture()};const qm=I.createFramebuffer(),Ym=I.createFramebuffer();this.copyTextureToTexture=function(w,O,G=null,X=null,z=0,ut=null){ut===null&&(z!==0?(Ra("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=z,z=0):ut=0);let Tt,Ut,Lt,Yt,$t,Gt,he,Ce,$e;const Oe=w.isCompressedTexture?w.mipmaps[ut]:w.image;if(G!==null)Tt=G.max.x-G.min.x,Ut=G.max.y-G.min.y,Lt=G.isBox3?G.max.z-G.min.z:1,Yt=G.min.x,$t=G.min.y,Gt=G.isBox3?G.min.z:0;else{const ni=Math.pow(2,-z);Tt=Math.floor(Oe.width*ni),Ut=Math.floor(Oe.height*ni),w.isDataArrayTexture?Lt=Oe.depth:w.isData3DTexture?Lt=Math.floor(Oe.depth*ni):Lt=1,Yt=0,$t=0,Gt=0}X!==null?(he=X.x,Ce=X.y,$e=X.z):(he=0,Ce=0,$e=0);const De=kt.convert(O.format),Wt=kt.convert(O.type);let Ge;O.isData3DTexture?(_t.setTexture3D(O,0),Ge=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(_t.setTexture2DArray(O,0),Ge=I.TEXTURE_2D_ARRAY):(_t.setTexture2D(O,0),Ge=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);const xe=I.getParameter(I.UNPACK_ROW_LENGTH),Wn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Dr=I.getParameter(I.UNPACK_SKIP_PIXELS),Xn=I.getParameter(I.UNPACK_SKIP_ROWS),zo=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Oe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Oe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Yt),I.pixelStorei(I.UNPACK_SKIP_ROWS,$t),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Gt);const We=w.isDataArrayTexture||w.isData3DTexture,ei=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){const ni=ct.get(w),Tn=ct.get(O),Un=ct.get(ni.__renderTarget),fh=ct.get(Tn.__renderTarget);J.bindFramebuffer(I.READ_FRAMEBUFFER,Un.__webglFramebuffer),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,fh.__webglFramebuffer);for(let Xs=0;Xs<Lt;Xs++)We&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ct.get(w).__webglTexture,z,Gt+Xs),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ct.get(O).__webglTexture,ut,$e+Xs)),I.blitFramebuffer(Yt,$t,Tt,Ut,he,Ce,Tt,Ut,I.DEPTH_BUFFER_BIT,I.NEAREST);J.bindFramebuffer(I.READ_FRAMEBUFFER,null),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||ct.has(w)){const ni=ct.get(w),Tn=ct.get(O);J.bindFramebuffer(I.READ_FRAMEBUFFER,qm),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ym);for(let Un=0;Un<Lt;Un++)We?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ni.__webglTexture,z,Gt+Un):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ni.__webglTexture,z),ei?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tn.__webglTexture,ut,$e+Un):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Tn.__webglTexture,ut),z!==0?I.blitFramebuffer(Yt,$t,Tt,Ut,he,Ce,Tt,Ut,I.COLOR_BUFFER_BIT,I.NEAREST):ei?I.copyTexSubImage3D(Ge,ut,he,Ce,$e+Un,Yt,$t,Tt,Ut):I.copyTexSubImage2D(Ge,ut,he,Ce,Yt,$t,Tt,Ut);J.bindFramebuffer(I.READ_FRAMEBUFFER,null),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ei?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(Ge,ut,he,Ce,$e,Tt,Ut,Lt,De,Wt,Oe.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(Ge,ut,he,Ce,$e,Tt,Ut,Lt,De,Oe.data):I.texSubImage3D(Ge,ut,he,Ce,$e,Tt,Ut,Lt,De,Wt,Oe):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ut,he,Ce,Tt,Ut,De,Wt,Oe.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ut,he,Ce,Oe.width,Oe.height,De,Oe.data):I.texSubImage2D(I.TEXTURE_2D,ut,he,Ce,Tt,Ut,De,Wt,Oe);I.pixelStorei(I.UNPACK_ROW_LENGTH,xe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Wn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Dr),I.pixelStorei(I.UNPACK_SKIP_ROWS,Xn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,zo),ut===0&&O.generateMipmaps&&I.generateMipmap(Ge),J.unbindTexture()},this.initRenderTarget=function(w){ct.get(w).__webglFramebuffer===void 0&&_t.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?_t.setTextureCube(w,0):w.isData3DTexture?_t.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?_t.setTexture2DArray(w,0):_t.setTexture2D(w,0),J.unbindTexture()},this.resetState=function(){T=0,C=0,R=null,J.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}}function ty(n){const t=document.createElement("canvas");t.width=1024,t.height=512;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,512);for(const[o,a]of[[0,"#2452a2"],[.28,"#54a5ea"],[.415,"#90cdf8"],[.475,"#cce4f6"],[.5,"#ffdfad"],[.54,"#d3e6ee"],[.72,"#bed0ce"],[1,"#485746"]])i.addColorStop(o,a);e.fillStyle=i,e.fillRect(0,0,1024,512);for(let o=0;o<42;o++){const a=o*173%1024,c=95+o*47%144;for(let l=0;l<7;l++){const h=a+10*l,u=9+9*Math.sin(l*.5)+5*Math.sin(o+3*l),d=e.createRadialGradient(h,c,1,h,c,u);d.addColorStop(0,"#ffffffe0"),d.addColorStop(.52,"#fff9ec96"),d.addColorStop(1,"#ffffff00"),e.fillStyle=d,e.globalAlpha=.44,e.fillRect(h-u,c-u,2*u,2*u)}}e.globalAlpha=1;const s=e.createRadialGradient(108,112,3,108,112,80);s.addColorStop(0,"#fffffa"),s.addColorStop(.14,"#fffde6"),s.addColorStop(.19,"#fff6cab0"),s.addColorStop(.47,"#ffeabe47"),s.addColorStop(1,"#ffffef00"),e.fillStyle=s,e.fillRect(28,32,160,160);for(let o=0;o<3;o++){const a=e.createLinearGradient(0,226+o*10,0,274);a.addColorStop(0,["#9bb2cb","#8daaba","#739698"][o]),a.addColorStop(1,"#d3e6ee"),e.fillStyle=a,e.beginPath(),e.moveTo(0,276);for(let c=0;c<=1024;c++){const l=c*Math.PI/512+o*2.3,h=6*Math.sin(6*l)+3*Math.cos(13*l)+2*Math.sin(32*l)+Math.cos(55*l);e.lineTo(c,243+o*9+h*(1-o*.26))}e.lineTo(1024,276),e.fill()}const r=new Ar(t);r.mapping=tl,r.colorSpace=cn,n.background=n.environment=r,n.environmentIntensity=.64}function ey(){const n=new Uint8Array(65536);let t=19;for(let s=0;s<n.length;s++)t=t*16807%2147483647,n[s]=t%256;const e=new Gp(n,256,256,Il);e.wrapS=e.wrapT=ya,e.minFilter=bg,e.generateMipmaps=!0,e.magFilter=mi,e.needsUpdate=!0;const i=new vn({vertexColors:!0,roughness:.89});return i.onBeforeCompile=s=>{s.uniforms.grain={value:e},s.vertexShader=`varying vec3 land;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
land=position;`),s.fragmentShader=`varying vec3 land; uniform sampler2D grain;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float detail=texture2D(grain,land.xz*.08).r-.5;
 float patches=texture2D(grain,land.xz*.0005).r-.5;
 float chips=texture2D(grain,land.xz*.023).r;
 float city=step(land.z,14.)*step(land.x,230.);
 diffuseColor.rgb*=1.+detail*.29+patches*mix(.32,.08,city);
 diffuseColor.rgb*=mix(vec3(1.06,1.03,.96),vec3(.94,1.,1.05),chips);
 diffuseColor.rgb+=vec3(.036)*smoothstep(.75,.95,chips);
 if(city>.5){
 vec2 lane=abs(mod(land.xz+vec2(25.,50.),vec2(50.,40.))-vec2(25.,20.));
 float bands=min(abs(lane.x-3.),abs(lane.y-3.));
 float wheelPath=abs(bands-.86);
 diffuseColor.rgb*=.88+.12*smoothstep(.15,1.5,bands);
 diffuseColor.rgb*=1.-.085*(1.-smoothstep(.04,.31,wheelPath))*(.85+patches*.3);
 diffuseColor.rgb+=vec3(.012,.015,.019)*smoothstep(.12,.47,detail);
 } else if(land.y>21.)diffuseColor.rgb*=1.+.06*sin(land.y*3.+patches*4.);
 `)},i}function h1(n){n=n.flatMap(([h,u],d)=>{const[f,g]=n[(d+n.length-1)%n.length],[_,p]=n[(d+1)%n.length];return[[(f+4*h+_)/6,(g+4*u+p)/6],[(h+_)/2,(u+p)/2]]});const t=new Ya(n.map(([h,u])=>new D(h,0,u)),!0);t.arcLengthDivisions=4096;const e=t.getLength(),i=Math.ceil(e/2),s=e/i,r=t.getSpacedPoints(i),o=new Map,a=h=>Math.floor(h/20);for(let h=0;h<i;h++){const u=r[h],d=r[h+1];for(let f=a(Math.min(u.x,d.x)-16);f<=a(Math.max(u.x,d.x)+16);f++)for(let g=a(Math.min(u.z,d.z)-16);g<=a(Math.max(u.z,d.z)+16);g++){const _=f*256+g;o.has(_)||o.set(_,[]),o.get(_).push(h)}}function c(h,u,d=!1){const f=o.get(a(h)*256+a(u));if(!f)return 1e3;let g=1/0,_=0;for(const p of f){const m=r[p],M=r[p+1],v=M.x-m.x,x=M.z-m.z,S=h-m.x,T=u-m.z,C=Math.max(0,Math.min(1,(S*v+T*x)/(v*v+x*x))),R=(S-v*C)**2+(T-x*C)**2;R<g&&(g=R,_=(p+C)*s)}return d?_:Math.sqrt(g)}function l(h,u=0){const d=Fe.euclideanModulo(h,e)/s,f=Math.min(i-1,Math.floor(d)),g=d-f,_=r[f],p=r[f+1],m=r[(f+i-1)%i],M=r[(f+2)%i],v=Math.atan2((p.x-m.x)*(1-g)+(M.x-_.x)*g,(p.z-m.z)*(1-g)+(M.z-_.z)*g);return[_.x+(p.x-_.x)*g+u*Math.cos(v),_.z+(p.z-_.z)*g-u*Math.sin(v),v]}return{lap:e,route:l,nearest:c,samples:r}}const Ao=h1([[425,-350],[425,-300],[407,-252],[360,-222],[368,-173],[400,-139],[375,-103],[304,-110],[251,-154],[258,-217],[311,-262],[315,-300],[258,-343],[248,-403],[294,-438],[347,-414],[360,-464],[283,-513],[261,-567],[300,-602],[391,-589],[425,-531],[425,-469],[425,-400]]),us=h1([[0,48],[0,66],[0,107],[-28,148],[-62,188],[-51,224],[-19,267],[-34,307],[-92,343],[-84,387],[-30,433],[-30,500],[-93,553],[-174,530],[-203,472],[-161,406],[-170,363],[-206,321],[-186,264],[-125,236],[-120,191],[-184,139],[-193,77],[-151,34],[-102,57],[-81,112],[-50,103],[-46,54],[-28,29],[0,30]]),Xt=new Xa,Ht=new ee;ty(Xt);const ny=ey();Xt.fog=new Bf(13887214,.0062);Xt.add(Ht,new zl(15135999,13870986,1.42));const Hi=new To(16772559,2.77);Hi.position.set(-45,70,35);Xt.add(Hi,Hi.target);Hi.castShadow=!0;Object.assign(Hi.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:160});Hi.shadow.mapSize.set(2048,2048);Hi.shadow.normalBias=.035;Hi.shadow.radius=2;function iy(n){Hi.target.position.copy(n),Hi.position.copy(n).add(new D(-45,70,35))}const W=Math.PI,we=Fe.clamp,mt=2700352,Ct=1119516,at=16184287,ce=16734497,je=2247016,sy=new Vs,$h=new Map;function U(n,t,e,i,s,r,o,a,c=sy){const l=n===Ht?a+16777216:a;$h.has(l)||$h.set(l,new vn({color:a,roughness:a===je?.16:a===mt?.36:a===Ct?.89:n===Ht?.72:.38,metalness:a===je?.56:a===mt?.54:.12}));const h=$h.get(l);h.userData.finish||(h.userData.finish=!0,h.onBeforeCompile=d=>{d.vertexShader=`varying float edgeLight;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        edgeLight = clamp(position.y + .5, 0., 1.);`),d.fragmentShader=`varying float edgeLight;
`+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb *= mix(vec3(.83,.86,.90),vec3(1.06,1.035,1.),edgeLight);`).replace("#include <opaque_fragment>",`float edge = 1.0-max(0.,dot(normal,normalize(vViewPosition)));
        float rim = edge*edge*edge;
        float skyFacing = smoothstep(-.4,.75,(vec4(normal,0.) * viewMatrix).y);
        outgoingLight *= mix(vec3(.86,.87,.94),vec3(1.05,1.03,1.),skyFacing);
        outgoingLight += mix(vec3(.045,.065,.09),vec3(.16,.2,.26),skyFacing)*rim;
        vec3 worldN = (vec4(normal,0.) * viewMatrix).xyz;
        float bounce = max(0.,dot(worldN,vec3(.75,.28,-.6)));
        outgoingLight += vec3(.08,.125,.19)*bounce*bounce*(.25+edge*edge)*(1.-roughnessFactor*.65);
        #include <opaque_fragment>`)});const u=new ue(c,h);return u.position.set(t,e,i),u.scale.set(s,r,o),u.castShadow=u.receiveShadow=!0,n.add(u),u}const jf=new n1().load("./monster-wheels.webp");jf.colorSpace=cn;jf.anisotropy=4;const ry=new hn({map:jf,alphaTest:.32});function u1(n,t,e,i,s,r=0){const o=new ue(new ti(s,s/2),ry);o.position.set(t,e,i),o.rotation.y=r,n.add(o)}function qt(n,t,e,i,s,r,o,a=0,c="#132032"){const l=document.createElement("canvas");l.width=1024,l.height=192;const h=l.getContext("2d");h.fillStyle=c,h.fillRect(0,0,1024,192),h.fillStyle="#ff702e",h.fillRect(0,170,1024,22),h.font="italic 1000 130px Arial",h.textAlign="center",h.fillStyle="white",h.fillText(t,512,138,950);const u=new Ar(l);u.colorSpace=cn;const d=new ue(new ti(r,o),new hn({map:u}));d.position.set(e,i,s),d.rotation.y=a,n.add(d)}const In=[];function ye(n,t,e,i,s,r,o=0){return In.push([n,t,e/2,i/2,o+s+1]),U(Ht,n,o+s/2,t,e,s,i,r)}const Hl=[];function oy(n,t){let e=0;for(const[i,s,r,o,a,c,l]of P1(n,t)){const h=n-i,u=t-s;if(Math.abs(h)>5||Math.abs(u)>5)continue;const d=Math.max(0,Math.abs(h*c-u*l)-r),f=Math.max(0,Math.abs(h*l+u*c)-o);e=Math.max(e,a*Math.max(0,1-Math.hypot(d,f)/1.12))}return e}const zn={west:-230,east:460,north:-653,south:900};function ss(n,t,e,i=0,s=!1,r=!1,o=!1){return!o&&t>500&&i<1&&Rr(n,t)<e&&!Io(n,t)||!s&&(r||i<1)&&P1(n,t).some(([a,c,l,h,u,d,f])=>Math.hypot(Math.max(0,Math.abs((n-a)*d-(t-c)*f)-l),Math.max(0,Math.abs((n-a)*f+(t-c)*d)-h))<e)||Math.abs(n+275)<e+.6&&Math.abs(t+270)<8+e&&i>2.65&&i<8.5||Math.abs(n+417)<12+e&&[-217,-245,-273].some(a=>Math.abs(t-a)<11+e)&&i>3.1&&i<10.5||n<zn.west+e&&(n<-505+e||t<-413+e||t>-128-e)||n>zn.east-e||t<zn.north+e||t>zn.south-e||vy(n,t).some(([a,c,l,h,u=10])=>i<=u&&Math.hypot(Math.max(0,Math.abs(a-n)-l),Math.max(0,Math.abs(c-t)-h))<e)}const ds=(n,t)=>us.nearest(n,t),rs={x:140,z:706,radius:Math.sqrt(172*450/W)};function Us(n){const t=Fe.smoothstep(1+Math.cos(n),.045,.33),e=22*Math.sin(3*n+.6)+12*Math.cos(5*n-.8)+7*Math.sin(9*n)+3*Math.cos(16*n);return rs.radius+t*we(e,-36,Math.cos(n)>.8?20:34)}function Rr(n,t){return Math.hypot(n-rs.x,t-rs.z)-Us(Math.atan2(n-rs.x,t-rs.z))}function Io(n,t){return Math.abs(n-140)<1.9&&t>=544&&t<=565}function Da(n){return Qf(n)+Math.sin((n-220)*.049)*we((n-220)/40,0,1)*9}function Vl(n){return 235+7*Math.sin((n-350)*.05)}function $a(n,t){if(n<=350)return Math.min(Math.abs(t-Da(n)),Math.abs(t-Vl(n)));const e=(Da(350)+235)/2;return Math.abs(Math.hypot(n-350,t-e)-(235-e))}function Kf(n){return 140+12*Math.sin((n-540)*.039)*we((540-n)/40,0,1)}const Gl=[[-118,302,26,19],[-112,462,24,16],[-121,347,12,16],[-108,417,15,12],[-145,284,12,13]];function f1(n,t){return Gl.slice(0,2).some(([e,i,s,r])=>Math.hypot((n-e)/s,(t-i)/r)<1.07)}const d1=[...Gl,[0,36,5.6,7],[0,96,6,9],...Array.from({length:18},(n,t)=>{const[e,i]=us.route(105+t*(us.lap-160)/18);return[e,i,5+t%2,5+t%3]})];function rl(n,t){return 1+.09*Math.sin(3*n+t)+.065*Math.cos(7*n-t)}function pr(n,t){if(n>9||n<-225||t<16||t>565)return 0;for(const[e,i,s,r]of d1){if(Math.abs(n-e)>s*1.2||Math.abs(t-i)>r*1.2)continue;const o=(n-e)/s,a=(t-i)/r;if(!(Math.hypot(o,a)/rl(Math.atan2(a,o),e)>=1.08))return .36*(1-Fe.smoothstep(Math.hypot(o,a)/rl(Math.atan2(a,o),e),.45,1.08))}return 0}function p1(n,t){return Jf(n,t)-pr(n,t)}const m1=new Map;function re(n,t){if(n>=-240&&n<120&&t>=15&&t<580){const e=Math.floor(n/120),i=Math.floor((t+60)/120),s=m1.get(i*4+e);if(s){const r=(n-e*120)/1.5,o=(t+60-i*120)/1.5,a=Math.min(79,Math.floor(r)),c=Math.min(79,Math.floor(o)),l=r-a,h=o-c,u=c*81+a,d=s.getY(u+1),f=s.getY(u+81);return l+h<=1?(1-l-h)*s.getY(u)+l*d+h*f:(l+h-1)*s.getY(u+82)+(1-l)*f+(1-h)*d}}return p1(n,t)}function Jf(n,t){if(n>230&&t>15&&t<460){const a=Fe.smoothstep,c=a(n,230,395)*a(t,15,105)*(1-a(t,260,460)),l=12*Math.sin(.071*n)*Math.cos(.051*t)+5*Math.sin(.14*t+.08*n);return c*(39+a($a(n,t),5,36)*(7+l))}if(t<20||t>573||n>12||n<-225)return 0;const e=ds(n,t);if(e>13)return 0;const i=(1-Fe.smoothstep(e,6,13))*Fe.smoothstep(t,20,32),s=i*Fe.smoothstep(e,4,10)*1.5;if(t>156||n<-85){const a=2.3*(1-Math.cos((t-265)*W/19.5)),c=Fe.smoothstep(t,265,280)*(1-Fe.smoothstep(t,445,460));return s+i*(a*c+2.6*Math.sin(t*.09+n*.035)**2*(1-c))}const r=we((t-54)/13,0,1)*we((71-t)/4,0,1)*3.6*we((11-Math.abs(n))/4,0,1),o=we((18-Math.abs(n+52))/9,0,1)*Math.max(0,1+Math.cos((t-82)*.074))*3.2;return s+r+o*i}let jh=42;function Ae(){return jh=jh*16807%2147483647,jh/2147483647}function Qf(n){return 115+3*Math.sin((n-18)*.1)}function Wl(n,t){return n>15&&t>20&&Math.abs(Math.hypot((n-114)*1.3,t-157)-120)<4||n>=38&&$a(n,t)<4.4||t>=229&&t<544&&Math.abs(n-Kf(t))<4||Math.abs(n-38)<3&&t>116&&t<245||t>13&&t<117&&Math.abs(n-(16+2*Math.sin(t*.12)))<2.8||t>46&&t<117&&Math.abs(n-38+3*Math.sin((t-46)*.11))<3||n>14&&n<93&&Math.abs(t-Qf(n))<3||t>10&&t<15&&n>15&&n<39}for(let n=-240;n<460;n+=120)for(let t=-660;t<900;t+=120){const e=t<-60||t===-60&&n>=0?8:t>=540?48:80,i=n<=0&&t>=-60&&t<=540,s=i?80:e,r=new ti(120,120,s,s).rotateX(-W/2).translate(n+60,0,t+60),o=r.attributes.position,a=[];for(let l=0;l<o.count;l++){const h=o.getX(l),u=o.getZ(l),d=ds(h,u);o.setY(l,p1(h,u));const f=u>516&&Rr(h,u)<(u<580&&Math.abs(h-140)<80?23:5)?15913106:Wl(h,u)?12554332:h>230&&u>15&&u<460&&re(h,u)>15?re(h,u)>50?15398394:7832968:u<15&&h<231?5331302:d<8||Math.abs(h)<9&&u<55?d<5&&d>3?7358513:10974800:8557652;l<(e+1)**2&&Ae(),a.push(...new Kt(f).multiplyScalar(.96+.08*Math.sin(h*12.98+u*2.675)).toArray())}i&&m1.set((t+60)/120*4+n/120,o),r.setAttribute("color",new fe(a,3)),r.computeVertexNormals();const c=new ue(r,ny);c.receiveShadow=!0,Xt.add(c)}const A=(...n)=>U(Ht,...n),ln=new qa(.5);for(let n=0;n<78;n++){const t=n*2*W/78,e=24+Ae()*55;A(115+620*Math.cos(t),-5,120+1250*Math.sin(t),80,e*2,76,6781315,ln)}function ps(n,t){const e=re(n,t);ye(n,t,.55,.55,4,6635565,e),In.push([n,t,1.65,1.65,e+8]);for(let i=0;i<3;i++)A(n,e+3+i,t,4-i,3.8,4-i,[2380613,3436634,6656084][i],ln)}for(let n=0;n<220;n++){const t=Ae()*224-112,e=22+Ae()*127;if(!(t>9&&(e<123||t>51||Math.abs(t-38)<8))&&!(Math.abs(ds(t,e))<11||Math.abs(t)<13&&e<58))if(n%3===0)ps(t,e);else{const i=1+Ae()*4;Hl.push([t,e,i*.24,i*.24,i*.29,1,0]),A(t,re(t,e),e,i,i*.58,i,7826274,ln).rotation.y=n}}for(let n=0;n<Math.floor(us.lap/6);n++)for(const t of[-1,1]){const[e,i,s]=us.route(n*6,t*9.3);if(i<50&&e>-16||ds(e,i)<7)continue;const r=n%8>=5,o=r?.55:.26,a=r?4.7:.26;A(e,re(e,i)+.49,i,o,.98,a,n%2?at:ce).rotation.y=s,r||A(e,re(e,i)+.91,i,.29,.2,.29,n%2?ce:at),Hl.push([e,i,o/2,a/2,1,Math.cos(s),Math.sin(s)])}qt(Ht,"AIR TIME",-10,3,51,6,1.2,W);for(let n=0;n<5;n++)for(const t of[-1,1])A(t*1.3,re(1,56+n*2)+.08,56+n*2,3,.04,.45,at).rotation.set(-.26,t*.45,0,"XYZ");const Uo=[[-125,-90],[125,-290],[-75,-530]],g1=[[-75,-210,"FEUERWEHR",15157046,10],[75,-490,"POLIZEI",1336782,13],[125,-170,"STUDIO • MODE",16205736,32],[-25,-410,"DR. FUNKE",7874237,43]];for(let n=-200;n<=200;n+=50){for(let t=-646;t<-15;t+=6)Math.abs((t+30)%40)>6&&Math.abs((t+30)%40)<34&&A(n,.025,t,.18,.025,3,at);if(n!==200)for(let t=-610;t<=-50;t+=40){const e=n+25;if([...Uo,...g1,[-25,-330],[25,-50]].some(([r,o])=>e===r&&t===o))continue;const i=e===75&&t===-170;if(i||e===-25&&t===-210){const r=i?83:-33,o=i?67:-17;ye(o,t,13,17,17,5531783);for(let l=2;l<17;l+=3)A(o,l,t,13.2,1.5,17.2,je);A(o,17.3,t,9,.6,11,mt);const a=i?16722330:16728883,c=2612223;A(r,.02,t,15,.04,19,2109514),ye(r,t-9,15,.5,7,mt);for(const l of[-1,1]){ye(r+l*7.25,t,.5,18,7,1646904),ye(r+l*4.9,t+8.8,5.1,.42,6,1581880),A(r+l*4.9,2.8,t+9.04,4.6,3.8,.1,je),A(r+l*2.45,2.5,t+9.08,.22,5,.22,a);for(let h=-8;h<=8;h+=2)A(r+l*6.92,2.8,t+h,.12,5.6,.15,h%4?c:a)}for(let l=-6;l<=6;l+=2)A(r+l,.057,t,.04,.018,17,c),A(r,.057,t+l,14,.018,.04,c);A(r,7,t,15,.38,19,mt);for(const l of[5.1,7.2])A(r,l,t+9.35,15,.16,.18,l>6?c:a);if(qt(Ht,i?"NEON ARCADE":"EINSATZLEITSTELLE",r,6.12,t+9.53,14.9,1.92,0,i?"#61228b":"#0759a6"),i)for(let l=-1;l<=1;l++){const h=r+l*4,u=[a,ce,c][l+1];ye(h,t-6,3,2.65,3.7,1316396),A(h,2.4,t-4.64,2.62,1.87,.15,u),A(h,1.32,t-4.26,3,.32,1,mt),qt(Ht,["BOWLING","BASKETBALL","TURBO"][l+1],h,3.95,t-4.6,3.5,.7);for(let d=-1;d<=1;d++)A(h+.63*d,1.58,t-4.1,.25,.24,.25,d?u:at,ln);if(l===0)A(h,2.42,t-4.48,1.32,1.32,.42,ce,ln);else if(l<0)for(let d=-1;d<=1;d++)A(h+.6*d,2.4,t-4.48,.33,1.34,.2,at,ln);else for(let d=0;d<4;d++)for(let f=0;f<6;f++)A(h+(f-2.5)*.38,1.82+d*.38,t-4.5,.38,.38,.1,(d+f)%2?at:mt)}else{ye(r,t-4,9,2,1.3,mt);for(const l of[-1,1])A(r+l*2,2.2,t-4,3.6,1.8,.3,je),qt(Ht,l<0?"POLIZEI":"FEUERWEHR",r+l*2,2.2,t-3.8,3.5,.72),A(r+l*4.8,8,t,.3,2,.3,mt),A(r+l*4.8,9,t,.8,.7,.8,c)}continue}A(e,.115,t,34,.23,24,10988208),In.push([e,t,16.3,11.25,1.3]);for(const r of[-1,1]){const o=e+r*7.7,a=8+Math.floor(Ae()*10)*3;ye(o,t,13,17,a,[12618600,9610928,6583944,13878694][Math.floor(Ae()*4)]),A(o,a+.4,t,8,.8,10,mt),A(o,a,t,13.43,.44,17.42,14803151);for(const c of[-1,1]){A(o,1.52,t+c*8.74,4.7,3.04,.2,mt);for(const l of[-1,1])A(o+l*1.12,1.41,t+c*8.88,2.1,2.73,.14,4617877),A(o+l*.27,1.29,t+c*9,.08,.75,.09,at);A(o,3.05,t+c*9.55,5.51,.19,2.1,1911867)}for(let c=-6;c<=6;c+=3)A(o+r*6.58,a/2,t+c,.16,a,.14,mt);for(let c=2;c<a;c+=3)A(o,c,t,13.12,1.65,17.1,je);for(let c=-5;c<=5;c+=2.5)A(o+c,a/2,t,.24,a,17.3,13290188);A(o,3.3,t,14,.32,19,r===1?ce:mt),ps(e+14.5*r,t+9*r),A(e+15*r,2.7,t-10*r,.17,5.4,.17,mt),A(e+15*r,5.4,t-10*r,1.7,.2,.6,at)}qt(Ht,["TURBO","APEX","MOTOR CO."][(-t-50)/40%3],e+7,4.7,t+8.7,8,1.5)}}for(let n=-630;n<-15;n+=40)for(let t=-194;t<200;t+=6)Math.abs(t%50)>6&&Math.abs(t%50)<44&&A(t,.025,n,3,.025,.18,at);A(327,.015,-70,254,.03,20,3752529);A(444,.015,-202,20,.03,266,3752529);for(let n=208;n<432;n+=8)A(n,.047,-70,4,.02,.23,at);for(let n=-83;n>-328;n-=8)A(444,.047,n,.23,.02,4,at);for(const n of[-1,1])A(318,.046,-70+n*9,232,.02,.26,ce),A(444+n*9,.046,-206,.24,.02,254,ce);for(const[n,t,e,i]of[[452,-70,-W/2,"←  BOXENGASSE"],[444,-313,0,"BOXEN  ↑"],[444,-92,W,"CITY  →"]]){for(const s of[-1,1])A(n+s*7.6*Math.cos(e),3.7,t-s*7.6*Math.sin(e),.25,7.4,.25,mt);qt(Ht,i,n,6.6,t,15.6,2.4,e,"#114677")}A(0,.02,0,30,.04,24,7437442);A(0,8.2,0,30,.4,24,mt);for(const n of[-1,1]){ye(15*n,0,.4,24,8,mt),A(14.75*n,1.4,0,.12,.55,24,ce),u1(Ht,14.12*n,5.25,0,8.75,-n*W/2);for(let t=-10;t<=10;t+=5)A(14.5*n,4,t,.6,8,.5,5595507),A(0,7.8,t,30,.45,.4,Ct),A(n*6,7.5,t,8,.13,.38,16777214).material.emissive.setHex(at);for(const t of[-1,1]){ye(t*12,n*12,6,.45,8,mt),A(t*9,3,n*12,.35,6,.55,ce);for(const e of[-2.4,2.4])A(t*6+e,.055,n*6,.12,.025,6,at);A(t*6,.06,n*3,4.9,.025,.16,ce)}A(0,7,n*12,18,2,.5,mt);for(const t of[-1,1])qt(Ht,n>0?"02   /   OFFROAD":"01   /   CITY",0,6.94,n*12+t*.28,10,1.78,t>0?0:W)}function ke(n){const t=new Map;for(const e of n.children)if(e instanceof ue&&!e.material.map){const i=n===Ht?[Math.floor(e.position.x/200),Math.floor(e.position.z/200)].join("/"):"",s=e.geometry.uuid+e.material.uuid+i;t.has(s)||t.set(s,[]),t.get(s).push(e)}for(const e of t.values()){if(e.length<2)continue;const i=new ki(e[0].geometry,e[0].material,e.length);e.forEach((s,r)=>{s.updateMatrix(),i.setMatrixAt(r,s.matrix),n.remove(s)}),i.castShadow=i.receiveShadow=!0,n.add(i)}}const Ze=9982512,Ns=16113578;A(38,.018,-2,28,.035,21,12884325);ye(38,-12,24,.4,4,Ze);for(const n of[26,32,38,44,50]){ye(n,-8,.22,8,1.54,Ze);for(const t of[-12,-4])ye(n,t,.35,.35,4.2,Ns);for(const t of[.4,1.4])A(n,t,-8,.27,.12,8,Ns)}for(const n of[-1,1])A(38,4.88,-8+n*2.35,25,.24,5.25,7942953).rotation.x=n*.37,A(38,4,-8+n*4.8,25,.24,.25,Ns);qt(Ht,"REITSTALL",38,5.18,-3,6,1.18);for(const[n,t]of["PFERD","EINHORN","PEGASUS","ALIHORN"].entries()){const e=29+n*6;qt(Ht,t,e,3.55,-3.6,3.7,.76);for(const i of[-1,1])A(e+i*2.13,.36,-5,1.1,.72,1.4,15051846),A(e+i*2.13,.375,-5,.14,.76,1.42,Ze)}function nr(n,t,e=0){return Math.abs(n+417)<12+e&&[-217,-245,-273].some(i=>Math.abs(t-i)<11+e)||Math.abs(n+275)<1+e&&Math.abs(t+270)<8+e||Math.abs(n-83)<7.5+e&&Math.abs(t+170)<9.5+e||Math.abs(n+33)<7.5+e&&Math.abs(t+210)<9.5+e||Math.abs(n)<15+e&&Math.abs(t)<12+e||n>50-e&&n<72+e&&Math.abs(t)<6.4+e||Math.abs(n-38)<12.6+e&&Math.abs(t+8)<5+e}function ay(){A(25,.015,-50,34,.028,24,5858378),ye(22,-50,12.9,8.2,3.83,15985631);for(let s=1;s<20;s++)A(22,s*.19,-50+4.106,12.9,.012,.014,12828083);for(const s of[-1,1]){for(let r=0;r<20;r++)A(22,3.85+.165*r,-50,12.88,.17,8.2-r*.41,15985631);A(22,5.38,-50+s*2.18,13.55,.18,5.59,3289652).rotation.x=s*.65;for(let r=0;r<37;r++)A(22-6.55+r*.363,5.46,-50+s*2.18,.052,.09,5.61,4670530).rotation.x=s*.65}In.push([22,-50,6.65,4.35,8.4]),A(22-3.6,7.14,-51,.78,1.42,.8,3289652),A(22-3.6,7.9,-51,.96,.15,.98,Ct);for(const[s,r]of[[-4.28,2.42],[2.42,.83],[4.37,.92]])A(22+s,1.95,-50+4.16,r+.22,1.84,.16,Ct),A(22+s,1.95,-50+4.25,r,1.64,.055,12211485),A(22+s,1.95,-50+4.3,.09,1.69,.06,3289652),A(22+s,2.1,-50+4.3,r,.08,.06,3289652),A(22+s,1,-50+4.3,r+.35,.1,.4,at);A(22-.9,1.4,-50+4.22,2.48,2.76,.22,Ct),A(22-.52,1.28,-50+4.36,1.02,2.53,.1,3488830),A(22-.52,1.77,-50+4.44,.78,1.25,.04,je);for(let s=0;s<3;s++)A(22-.9,.08+s*.12,-50+5.25-s*.34,3,.16+s*.24,.44,12566198);ye(31,-50,5,8,3.1,15985631);for(let s=0;s<14;s++)A(31,.12+.193*s,-50+4.12,4.48,.174,.14,mt);A(31,3.14,-50,5.25,.15,8.5,3289652),qt(Ht,"GRUSELHAUS ALBERSDORF",23,3.41,-50+4.39,9.2,1.03,0,"#561416");for(let s=0;s<8;s++){const r=16.2+s*2.23,o=-50+5.9+s%2*.48;A(r,.31,o,.74,.62,.7,ce,ln),A(r,.65,o,.1,.18,.1,Ze);for(const a of[-1,1])A(r+a*.105,.38,o+.311,.09,.11,.08,Ct).rotation.z=a*.48;A(r,.23,o+.312,.21,.05,.06,Ct)}for(const s of[-1,1])ps(25+s*14,-51)}ay();A(-29,.025,-5,15,.05,15,mt);for(let n=0;n<48;n++){const t=n*W/24;A(-29+6*Math.cos(t),.067,-5+6*Math.sin(t),.3,.025,.78,at).rotation.y=-t}for(const n of[-1,1])A(-29+n*1.6,.062,-5,.74,.025,5,16762165);A(-29,.063,-5,3.6,.026,.72,16762165);function tp(n,t,e,i=!1){const s=Math.ceil(e/3);for(let r=0;r<=s;r++){const o=e*(r/s-.5);A(n+(i?0:o),.7,t+(i?o:0),.18,1.4,.18,Ze)}for(const r of[.5,1.09])A(n,r,t,i?.12:e,.17,i?e:.12,Ns);In.push([n,t,i?.1:e/2,i?e/2:.1,1.5])}for(const[n,t,e,i]of[[38,31,26,32],[72,27,26,24],[72,58,26,24]]){const s=(e-8)/2;for(const r of[-1,1]){tp(n+r*e/2,t,i,!0);for(const o of[-1,1])tp(n+r*(s+8)/2,t+o*i/2,s)}if(n===38){A(n,.02,t,e,.04,i,15121283),qt(Ht,"REITPLATZ",n+8,1.55,14.86,5,1,W);for(const r of[-1,1])for(let o=0;o<5;o++)A(n+r*8,.09,25+o*2,3,.14,.18,o%2?at:ce)}else{for(let r=0;r<4;r++)A(n+9,.39,t+r*1.4,1.5,.78,1.2,14656316);A(n-9,.31,t,1.36,.62,3.25,Ze),A(n-9,.64,t,1.16,.05,3,5548751)}}qt(Ht,"TRUCKS  /  REITWEG",20,2,23,7,1.16,W);for(let n=32;n<121;n+=8)A(11,.7,n,.17,1.4,.17,Ze),A(11,1.18,n,.21,.22,.21,ce);qt(Ht,"JAGDHÜTTE",45,2,116,6,1.1,W/2);const cy=new Gn(.5,1,9);for(let n=0;n<1780;n++){const t=55+Ae()*172,e=80+Ae()*450;if(t>102&&t<174&&e>510||Wl(t,e)||$a(t,e)<7||e>222&&Math.abs(t-Kf(e))<7||Math.hypot(t-88,e-122)<13||Math.abs(e-Qf(t))<6||t<60&&e<107)continue;const i=5+Ae()*7;ye(t,e,.49,.5,i*.65,6305312),In.push([t,e,1.4,1.4,i+1]);for(let s=0;s<3;s++)A(t,i*(.42+.18*s),e,4.8-s,i*.52,4.8-s,[1590324,2512958,3699531][s],cy)}ye(88,125,10,7,3.7,Ze);for(let n=0;n<16;n++)A(88,.13+n*.23,125,10.26,.19,7.22,n%2?7684136:8865316);for(const n of[-1,1])A(88,4.57,125+n*2.16,11.5,.27,5.04,3622707).rotation.x=n*.49,A(88+n*3,2,121.31,1.74,1.55,.24,Ns),A(88+n*3,2,121.16,1.52,1.31,.1,16756802),A(88+n*3,2,121.09,.1,1.32,.08,Ze),A(88+n*3,2,121.09,1.52,.1,.08,Ze);for(let n=0;n<12;n++)A(88,3.7+n*.16,125,10,.16,7-n*.56,Ze);In.push([88,125,5.7,4.5,6.5]);A(88,1.38,121.26,1.65,2.76,.22,4203545);A(88.56,1.26,121.12,.12,.12,.14,16764525);A(88,.09,120.66,3,.18,1.58,Ze);A(91.4,5.51,125,.78,2.17,.9,mt);qt(Ht,"JAGDHÜTTE",88,3,121,4.2,.78,W,"#164937");qt(Ht,"JAGDHÜTTE",45,2,116,6,1.1,-W/2);for(const[n,t]of[[45,116],[20,23]])A(n,1,t,.16,2,.16,Ze);function td(n,t,e,i){const s=re(n,t);A(n,s+.51,t,i?.22:e,1.1,i?e:.22,mt),A(n,s+1.09,t,i?.28:e,.13,i?e:.28,ce),A(n,s+.67,t,i?.3:1.55,.28,i?1.55:.3,at)}for(const n of[zn.west,zn.east])for(let t=zn.north;t<zn.south;t+=5)td(n===zn.west&&t>=-413&&t<-128?-505:n,t+2.5,5,!0);for(const n of[zn.north,zn.south])for(let t=zn.west;t<zn.east;t+=5)td(t+2.5,n,5,!1);for(const n of[-413,-128])for(let t=-505;t<zn.west;t+=5)td(t+2.5,n,5,!1);function Xl(n,t,e,i=!1){for(let s=-e/2;s<=e/2;s+=2)A(n+(i?0:s),8.94,t+(i?s:0),.16,1.08,.16,mt);for(const s of[.3,1.06])A(n,8.4+s,t,i?.18:e,.16,i?e:.18,ce)}Xl(-15,-4.5,15,!0);Xl(15,0,24,!0);Xl(0,12,30);Xl(0,-12,30);const cr=2280424,vi=15157046,ql=1476477,Yl=5.6,Zl=9,ed=Math.atan(Yl/Zl);A(-5.5,13.83,0,19,.34,24,mt);for(const n of[-1,1]){A(9.5,13.83,n*8.25,11,.34,7.5,mt),n>0?A(n*14.8,14,0,.32,11.2,24,4216422):(A(-14.8,14,-4.5,.32,11.2,15,4216422),A(-14.8,16.8,7,.32,5.6,10,4216422));for(const t of[-11.8,-5,n>0?5:3,11.8])A(n*14.5,14,t,.52,11.2,.52,1780793);for(const t of[n>0?8.7:14,14.3,19.5])A(n*15,t,0,.25,.32,24,ce);for(const t of[-7,0,7])for(const e of[-9,-2,9])(t||e!==-2)&&A(e,19.32,t,5,.09,.36,at),(e<0||t!==0)&&A(e,13.57,t,5,.09,.36,at);A(0,14.53,n*11.9,30,1.06,.22,mt),A(0,15.08,n*11.9,30,.1,.24,ce),A(0,19.1,n*11.9,30,1,.42,mt),qt(Ht,"02  /  SERVICE",0,19.1,n*12.14,10,1.22,n<0?W:0),qt(Ht,"01  /  WASCHHALLE",0,13.33,n*12.14,10,1.22,n<0?W:0)}for(const n of[-1,1])A(n*9.625,19.6,0,11.25,.4,24.5,mt),A(0,19.6,n*8.375,8,.4,7.75,mt),A(n*4,17.42,0,.14,.83,Math.hypot(9,5.8),ce).rotation.x=-Math.atan2(5.8,9),A(n*4,20.23,0,.16,.86,9,mt),A(n*4,20.7,0,.2,.1,9,cr);A(0,16.71,0,8,.32,Math.hypot(9,5.8),5400188).rotation.x=-Math.atan2(5.8,9);A(0,20.25,-4.5,8,.9,.16,ce);qt(Ht,"↑  AUTO-SHOW",0,18.55,-4.68,7,1.1,W);for(let n=-3;n<=3;n+=2)for(const t of[-1,1])A(.65*t,16.94+n*5.8/9,n,1.6,.035,.23,16764980).rotation.set(-Math.atan2(5.8,9),t*.46,0);A(13.45,13.83,0,3.1,.34,9,mt);A(8,11.04,0,8,.32,Math.hypot(Zl,Yl),6518918).rotation.x=ed;for(const n of[4,12])A(n,11.2,0,.18,5.6,9,mt),A(n,11.9,0,.2,.22,Math.hypot(Zl,Yl),ce).rotation.x=ed,A(n,14.56,0,.19,1.12,9,mt),A(n,15.15,0,.22,.11,9,ce);A(8,14.55,4.5,8,1.1,.22,mt);qt(Ht,"↑  SERVICE",8,13.35,4.74,7.5,1.2);qt(Ht,"↓  WÄSCHE",8,18.3,-4.55,7,1,W);for(let n=-3;n<=3;n++)for(const t of[6.6,9.4])A(t,11.24-n*Yl/Zl,n,.25,.05,.79,at).rotation.x=ed;qt(Ht,"←  ZUM SERVICE",-7.5,11.38,11.65,7,1.12,W);qt(Ht,"WERKSTATT  ←",8,16.75,-11.65,7,1.12);qt(Ht,"ZUR AUSFAHRT  →",8,11.38,11.65,7,1.12,W);for(const n of[-7.5,8])for(const t of[-1,1])A(n+t*3,10.05,11.77,.12,3.3,.12,mt);for(const n of[-1,1])A(8+n*3,15.4,-11.77,.12,2.8,.12,mt);const _1=[],eo=new xn(.5,.5,1,20);for(const n of[-1,1]){for(const e of[-3,3])A(-7.5+n*3.1,10.55,e,.46,4.3,.55,cr),A(-7.5,12.67,e,6.65,.45,.6,cr),qt(Ht,"WASCHEN",-7.5,12.65,e+n*.34,5,.83,n<0?W:0,"#075266");A(-7.5+n*2.7,8.48,0,.15,.16,7,at);const t=new ee;Xt.add(t),_1.push(t),t.position.set(-7.5+n*2.34,10.32,0);for(let e=0;e<14;e++){const i=-1.52+e*.235;U(t,0,i,0,1.42,.235,1.42,e%2?cr:1465506,eo);for(let s=0;s<6;s++){const r=s*W/3+e*.26;U(t,Math.sin(r)*.74,i,Math.cos(r)*.74,.22,.21,.38,e%3?5499133:at).rotation.y=r}}ke(t)}const $l=new ee;Xt.add($l);$l.visible=!1;const x1=new Za(.5,0),nd=new ki(x1,new hn({color:15138047}),90),ol=new ki(x1,new hn({color:4377343}),110);nd.frustumCulled=ol.frustumCulled=!1;$l.add(nd,ol);const Uc=new Ke;function ly(n,t){if($l.visible=t,!!t){_1.forEach((e,i)=>e.rotation.y=(i?1:-1)*n*6);for(const e of[nd,ol]){for(let i=0;i<e.count;i++){const s=e===ol,r=(i*.618+n*(s?1.45:.66))%1,o=i%2?1:-1,a=i*19.7,c=.12+.14*Math.abs(Math.sin(a));Uc.position.set(-7.5+o*(s?2.65-r*1.5:1.91+.48*Math.sin(a)),s?12.32-3.85*r:8.6+.77*Math.sin(W*r),(s?2.88:3.26)*Math.cos(i*3.7)),Uc.scale.set(s?.067:c,s?.41:c,s?.067:c),Uc.updateMatrix(),e.setMatrixAt(i,Uc.matrix)}e.instanceMatrix.needsUpdate=!0}}}for(const n of[-1,1]){const t=-8+n*3.1;A(t,16,0,.52,4,.72,ce),A(t,14.24,0,1,.48,1.22,mt),A(t,15.7,.39,.27,.54,.11,Ct),A(t,15.79,.46,.12,.12,.06,5635970),A(-8+n*1.4,14.08,0,1.12,.16,6.4,15225386);for(let e=-3;e<=3;e++)A(-8+n*1.4,14.17,e,.92,.035,.16,3423044);A(-8,18.27,n*2.4,6.6,.94,.18,mt),qt(Ht,"HEBEBÜHNE",-8,18.27,2.52*n,6,.84,n<0?W:0)}A(-13.65,14.75,0,1.5,1.5,10,vi);A(-13.65,15.56,0,1.8,.16,10.4,12635090);A(-14.35,17,0,.18,2.55,10,1648691);for(let n=-4;n<=4;n++){for(let t=0;t<3;t++)A(-12.86,14.34+.42*t,n,.1,.1,.73,at);A(-14.14,17,n,.14,1.35,.14,12045786),A(-14.14,16.37,n,.18,.54,.24,n%2?vi:ce),n%2?A(-14.11,17.64,n,.27,.27,.68,9742779):A(-14.11,17.65,n,.42,.42,.14,at,new Si(.5,.15,5,10)).rotation.y=W/2}for(const n of[56,66]){const t=n===66,e=t?ql:2651821;A(n,.04,0,10,.08,12,t?12704726:11244405);for(const i of[-1,1]){ye(n+i*4.8,0,.3,11.8,4.25,t?15789786:Ze),A(n,4.27,3*i,10.4,.28,6.28,9322800).rotation.x=i*.14,qt(Ht,t?"TIERARZT":"PFLEGEPLATZ",n,3.54,i*6.32,7,.83,i<0?W:0,t?"#10665b":"#294e68"),A(n+i*3.95,.65,0,1.22,1.3,6.4,e),A(n+i*3.95,1.35,0,1.39,.14,6.6,Ns);for(let s=-2;s<=2;s++){A(n+i*3.29,.78,s,.07,.07,.68,at);const r=n+i*3.94;U(Ht,r,1.65,s,.31,.48,.31,s%2?at:e,eo),U(Ht,r,1.94,s,.18,.14,.18,s%2?e:at,eo)}}if(t){for(const i of[-1,1])A(n+3.99,2.55,i*6,.42,1.56,.14,vi),A(n+3.99,2.55,i*6,1.56,.42,.14,vi);A(n-4.5,2.75,0,.21,1.7,2.9,Ct);for(let i=0;i<13;i++)A(n-4.37,2.7+.26*Math.sin(i*1.7),-1.2+i*.2,.04,.08,.23,7864233).rotation.x=.93*Math.cos(i*1.7);for(let i=0;i<4;i++)U(Ht,n+3.92,1.56+i*.28,2.65,.59,.27,.59,at,eo)}else{for(const i of[-1,1]){U(Ht,n+i*3.65,.44,4,.92,.88,.92,3235462,eo),U(Ht,n+i*3.65,.89,4,.83,.03,.83,5293564,eo);for(let s=0;s<4;s++){A(n+i*4.45,2.66,s-1.6,.17,1.05,.17,Ns),A(n+i*4.32,2.15,s-1.6,.33,.31,.71,ce);for(let r=0;r<6;r++)A(n+i*4.05,2.1,s-1.9+r*.11,.29,.26,.055,5452840)}}for(let i=0;i<4;i++)A(n-3.9,1.51+i*.17,2.68,.88,.16,.68,i%2?at:cr);U(Ht,n+4.43,2.6,3.83,1.3,1.3,.22,2538907,new Si(.5,.088,7,22)).rotation.y=W/2}}for(let n=0;n<90;n++){const t=105+Ae()*117,e=17+Ae()*58;Wl(t,e)||ps(t,e)}for(let n=0;n<4;n++){const t=29+n*6;A(t,4.5,-16,6.1,.3,7,7942953),ye(t,-19,.3,.3,4.5,Ze),ye(t-3,-16,.25,6,1.5,Ze)}ye(-25,-331,28,14,7,2435622);A(-25,6,-322,29,.45,5,Ct);for(let n=-14;n<=14;n++)A(-25+n,3.2,-323.9,.11,6.4,.21,4344384);for(const n of[-39,-28,-22,-11])A(n,3,-321,.5,6,.5,mt);qt(Ht,"WKST   /   WÄCHTERKASTE",-25,5.25,-320,15,1.4,0,"#191f19");for(const[n,t]of[2,3,5,1,7,8,10].entries()){const e=-37+n*4,i=new n1().load("./"+t+".webp");i.colorSpace=cn;const s=new ue(new ti(3.35,3.35),new hn({map:i,transparent:!0}));s.position.set(e,2.52,-321.8),Ht.add(s),A(e,.52,-322,3.6,.98,2,mt),A(e,4.43,-322,3.2,.08,.28,at)}for(const n of[-33,-17]){const t=new ue(new ti(10.7,4.4),new e1({color:12381439,transparent:!0,opacity:.13,depthWrite:!1}));t.position.set(n,2.3,-320.65),Ht.add(t)}In.push([-25,-322,14,1.5,7]);for(let n=0;n<750;n++){const t=234+Ae()*218,e=28+Ae()*408;if($a(t,e)<8)continue;const i=re(t,e);if(i<29)ps(t,e);else{const s=2+Ae()*7;A(t,i,e,s,s*1.35,s,6911610,ln).rotation.y=n,In.push([t,e,s*.38,s*.38,i+s*.7])}}function Vi(n,t,e="",i=0){const s=re(n,t);A(n,s+1,t,.2,2,.2,Ze),A(n,s+1.65,t,.24,.34,.24,at),A(n,s+1.65,t,.25,.16,.25,vi),e&&qt(Ht,e,n,s+2.35,t,5.4,.95,i,"#154f44")}for(let n=65;n<350;n+=16)Vi(n,Da(n)-4.5),Vi(n,Vl(n)+4.5);for(let n=249;n<532;n+=17)Vi(Kf(n)+4.6,n);for(let n=-W/2;n<W/2;n+=.23){const t=(Da(350)+235)/2;Vi(350+(240-t)*Math.cos(n),t+(240-t)*Math.sin(n))}Vi(98,Da(98)+4.8,"BERGPASS ↑",-W/2);Vi(143,Vl(143)+5,"← SEE   •   STALL ↑",W/2);Vi(42,Vl(42)+5,"STALL →",W/2);Vi(151,244,"SEE ↑",W);Vi(420,175,"GIPFELWEG",W);for(let n=0;n<130;n++){const t=-208+Ae()*184,e=163+Ae()*357;ds(t,e)>15&&!Gl.some(([i,s,r,o])=>Math.hypot((t-i)/r,(e-s)/o)<1.4)&&ps(t,e)}for(let n=0;n<400;n++){const t=Ae()*2*W,e=Us(t)+8+Ae()*38,i=140+e*Math.sin(t),s=706+e*Math.cos(t);ds(i,s)<13||s>893||s<590&&Math.abs(i-140)<88||ps(i,s)}for(const n of[3,11]){for(let t=-39;t<=-15;t+=3)A(t,(t+39)*.35+.53,n,.15,1.06,.15,mt);for(const t of[.3,1])A(-27,4.2+t,n,25.44,.15,.16,ce).rotation.z=Math.atan(.35)}A(-27,4.04,7,25.44,.32,8,mt).rotation.z=Math.atan(.35);qt(Ht,"WÄSCHE ↑",-38,5.7,7,7,1,-W/2);const jl=document.createElement("canvas");jl.width=2048;jl.height=320;const en=jl.getContext("2d");en.lineJoin="round";const id=new Path2D("M 25 40 Q240 130 390 42 L2000 24 L1890 255 L455 302 Q300 302 68 189 L304 210 Q167 177 25 40 Z");en.lineWidth=25;en.strokeStyle="#13182f";en.stroke(id);en.fillStyle="#ce2535";en.fill(id);en.lineWidth=9;en.strokeStyle="#ff9f20";en.stroke(id);en.fillStyle="#ffbf23";en.fill(new Path2D("M140 90 Q290 160 500 81 L390 153 L460 240 L188 154 L324 174Z"));en.transform(1,-.018,-.22,1,0,0);en.font="1000 193px Arial, sans-serif";en.textAlign="center";const ja=en.createLinearGradient(0,100,0,255);ja.addColorStop(0,"#fffde3");ja.addColorStop(.51,"#fff19c");ja.addColorStop(.52,"#ffbf1e");ja.addColorStop(1,"#ff832a");for(let n=12;n>=0;n-=3)en.lineWidth=19,en.strokeStyle="#351740",en.strokeText("ULTIMATIVE GARAGE",1194,245+n,1420),en.fillStyle=n?"#8b2c33":ja,en.fillText("ULTIMATIVE GARAGE",1194,245+n,1420);const sd=new Ar(jl);sd.colorSpace=cn;sd.anisotropy=4;for(const n of[-1,1]){const t=new ue(new ti(29,4.35),new hn({map:sd,alphaTest:.35}));t.position.set(0,20.4,n*18.87),t.rotation.y=n>0?0:W,Ht.add(t),A(0,20.4,n*18.4,22,2.3,.46,mt)}In.push([-75,-198.5,1.2,2.4,3],...Array.from({length:6},(n,t)=>[451,-441+t*12,2.4,1.15,1.4]),[448,-429,.7,1.4,3],[455,-411,.55,36,5]);for(const n of[-1,1]){A(0,19.6,n*13.7,30.5,.4,2.9,mt);for(const[t,e]of[[13.52,20.25],[16.65,22.7]])A(0,(e+19.36)/2,n*t,23,e-19.36,3.2,Ct),A(0,e-.09,n*(t-1.62),23,.15,.06,cr);A(n*13.34,20,0,4,.45,24,Ct),A(n*11.32,20.12,0,.06,.18,24,ce)}const qc=16205736,Fs=2549471;for(const[n,t,e,i,s]of g1){ye(n,t,27,15,s,i);for(let r=8;r<s;r+=3)A(n,r,t,27.34,1.84,15.4,je),A(n,r+.96,t,27.6,.15,15.55,n===-25?Fs:at);for(let r=-1;r<=1;r++){A(n+r*8,2.72,t+7.61,7.36,5.44,.18,mt);for(let o=0;o<5;o++)A(n+r*8,.68+o,t+7.73,6.87,.78,.12,r===0?je:7506074)}if(qt(Ht,e,n,6.5,t+7.95,21,1.96),i===qc)for(const r of[-1,1])A(n+8*r,3,t+7.93,2.3,3.8,.26,qc),A(n+8*r,4,t+7.93,4.1,1.3,.28,qc)}for(const n of[-1,1]){const t=new Ya(Array.from({length:42},(e,i)=>new D(-25+n*(10+2*Math.cos(i*.52)),6+i,-400+1.2*Math.sin(i*.52))));Xt.add(new ue(new Ol(t,92,.64,9),new vn({color:Fs,emissive:549988}))),A(-25+6*n,47,-410,.32,10,.32,mt),A(-25+6*n,52,-410,2,2,2,Fs,ln)}const al=new ee;Xt.add(al);const hy=new yi(.5,16,12);function Be(n,t,e,i,s,r,o,a){return U(n,t,e,i,s,r,o,a,hy)}function mr(n,t,e,i=al){const s=new ee;return i.add(s),s.position.set(n,t,e),s}const _i=mr(-25,48,-406);_i.rotation.x=.32;Be(_i,0,0,0,10,10,8,16759938);Be(_i,0,-1,4,2,1.45,1.36,16291673);Be(_i,0,-2.16,3.55,3.55,1.12,.51,Ct);Be(_i,0,-2,3.78,2.77,.5,.21,at);U(_i,0,.62,3.8,2,.61,.8,mt);const ri=mr(-25,18,-400),ua=4404577,fa=9532308;Be(ri,0,0,0,4.2,4.6,2.6,ua);Be(ri,0,-.17,1,3.1,3.1,1.2,fa);Be(ri,0,1.85,.54,3.18,3.25,2.64,ua);Be(ri,0,1.42,1.82,2.33,1.43,1.14,fa);const v1=[],Ia=mr(-32,18,-400);Be(Ia,0,-.62,0,3.25,3,2.7,16021526);Be(Ia,0,.69,.28,2.4,2.34,2.6,16758072);const M1=[],y1=mr(-18,20,-400),S1=Array.from({length:23},(n,t)=>{const e=mr(0,-t*.49,0,y1),i=t===0?2.36:1.55-t*.058;return Be(e,0,0,0,i,t===0?2.12:.96,i,t%4?1292930:12184888),e});for(const n of[-1,1]){const t=n*2.15;Be(_i,t,.65,3.66,4.72,4.32,1.57,mt),Be(_i,t,.65,4.15,3.92,3.47,1.04,Fs),Be(_i,t-.55,1.38,4.59,1.46,.56,.25,at).rotation.z=.62;for(let i=0;i<5;i++)U(_i,n*(.66+i*1.14),4.31-i*.49,0,2.7,6,3.7,at,new Gn(.5,1,7)).rotation.z=-n*(.11+.28*i);Be(ri,n*1.5,2,.49,.79,.93,.6,fa),Be(ri,n*.62,2.32,1.71,.76,.72,.44,at),Be(ri,n*.56,2.31,1.91,.37,.45,.18,Ct),Be(ri,n*.33,1.53,2.35,.27,.19,.12,Ct),Be(ri,n*.96,-2,0,1.48,1.88,1.68,ua),Be(ri,n*1.13,-2.83,.21,1.55,.88,1.52,fa);const e=mr(n*1.45,.78,0,ri);v1.push(e),Be(e,n*.66,.63,0,1.96,2.76,1.83,ua).rotation.z=-n*.59,Be(e,n*1.32,2.04,-.35,1.42,2.26,1.53,ua),Be(e,n*1.32,3.35,-.65,1.45,1.48,1.39,fa);for(const i of[Ia,S1[0]])Be(i,n*.54,.53,1.16,.94,1,.65,at),Be(i,n*.51,.51,1.46,.45,.53,.27,Ct);for(let i=0;i<4;i++){const s=mr(n,1-i*.77,0,Ia);M1.push(s),U(s,n*.74,.33,0,1.72,.28,.31,Ct).rotation.z=n*.42,U(s,n*1.82,.31,-.18,1.19,.28,.35,16683564).rotation.z=-n*.57}}ke(_i);function uy(n,t){al.visible=Math.hypot(t.x+25,t.z+410)<230,al.visible&&(Ia.position.y=24+11*Math.sin(n*.38),M1.forEach((e,i)=>e.rotation.z=.31*Math.sin(n*5+i*2)),ri.position.y=24+12*Math.sin(n*.29+2)+.18*Math.cos(6*n),v1.forEach((e,i)=>e.rotation.z=(i?1:-1)*.48+.65*Math.sin(3*n)),y1.position.y=30+9*Math.sin(n*.37+4),S1.forEach((e,i)=>{e.position.x=1.08*Math.sin(2.4*n-i*.38),e.rotation.z=-.52*Math.cos(2.4*n-i*.38)}))}for(const[n,t]of Uo){A(n,.008,t,34,.016,24,6581882);for(const e of[-1,1]){ps(n+e*13,t-8);for(let i=0;i<4;i++)A(n+e*(6+i*3),.028,t+5,.12,.02,6,at)}ye(n,t,8,4,3.65,16754233),A(n,2,t+2.06,6.9,2.5,.18,mt),A(n,1.24,t+2.45,7.6,.24,1.2,at);for(let e=-4;e<=4;e++)A(n+e,3.52,t+1.5,1,.29,3.6,e%2?vi:at).rotation.x=.15;qt(Ht,"POMMES • BURGER",n,4.26,t+2,8,1.21);for(let e=-2;e<=2;e++)A(n+e,1.56,t+2.42,.51,.36,.53,16765532,ln),A(n+e,1.57,t+2.42,.54,.11,.58,vi)}function E1(n,t){A(n,1.18,t,.61,.8,.42,ql),A(n,1.85,t,.52,.56,.52,16760195),A(n,2.16,t,.63,.16,.71,vi);for(const e of[-1,1])A(n+.13*e,1.88,t+.27,.06,.07,.05,Ct),A(n+.36*e,1.28,t+.18,.19,.53,.2,16760195)}Uo.forEach(([n,t])=>E1(n,t+2.08));const Ua=new ee;Xt.add(Ua);const b1=new e1({color:4775679,transparent:!0,opacity:.18,depthWrite:!1,side:On}),w1=[];for(const n of[-1,1]){ye(120+n*3.1,535,.15,18,6,2126491).material=b1,ye(120+n*9,535,.36,18,8,1134193),A(120+n*6,.15,535,5.8,.28,18,13741686);for(let t=0;t<40;t++){const e=120+n*(4+Ae()*4),i=527+Ae()*16;A(e,.42,i,1.4,.9,1.2,3764588,ln),A(e,1.1,i,.23,1.3+Ae()*2,.18,[4241046,9688677,16154993][t%3]).rotation.z=Ae()-.5}for(let t=0;t<8;t++)A(120+n*3,3,527+t*2.4,.18,6,.22,mt)}for(const n of[526,544]){for(const t of[-1,1])ye(120+t*6,n,6,.28,8,1141897);A(120,7,n,6,2,.34,mt),qt(Ht,"AQUARIUM",120,5.4,n+(n===526?-.25:.25),11,1.55,n===526?W:0)}A(120,8,535,18,.3,18,1197672);A(120,5.98,535,6,.1,18,Fs).material=b1;for(let n=0;n<8;n++)A(120,5.85,527+n*2.4,6,.12,.17,Fs),A(120,.02,527+n*2.4,5.94,.04,2.34,8829380);for(let n=0;n<80;n++){const t=new ee,e=[ce,Fs,qc,16772198,6396412][n%5];if(Ua.add(t),w1.push(t),n%7===0){U(t,0,0,0,.92,.6,.92,e,new yi(.5,12,8,0,2*W,0,W/2));for(let i=-2;i<=2;i++)U(t,i*.14,-.38,0,.045,.84,.06,e)}else{U(t,0,0,0,.37,.52,1.09,e,ln),U(t,0,0,-.52,.16,.54,.38,e,ln);for(const i of[-1,1])U(t,i*.12,.07,.29,.098,.1,.1,Ct,ln)}ke(t)}const cl=new ki(new yi(.055,6,4),new hn({color:12779519}),110);Ua.add(cl);cl.frustumCulled=!1;const fy=new pe;function T1(n,t){if(uy(n,t),Ua.visible=Math.hypot(t.x-120,t.z-535)<95,!!Ua.visible){w1.forEach((e,i)=>{const s=n*(.26+i%4*.048)+i*2.39,r=i%6===1;e.position.set(r?6*Math.sin(s):(i%2?1:-1)*(5.9+1.52*Math.cos(s)),r?6.99:3.3+1.33*Math.sin(i+n*.64),r?5*Math.cos(s):6.91*Math.sin(s)),e.position.x+=120,e.position.z+=535,e.rotation.y=r?s+W/2:Math.atan2((i%2?-1:1)*1.52*Math.sin(s),6.91*Math.cos(s)),i%7===0&&(e.scale.y=.94+.15*Math.sin(n*3+i))});for(let e=0;e<110;e++)cl.setMatrixAt(e,fy.makeTranslation(120+(e%2?1:-1)*(3.58+e%5),.55+(n*.92+e*.29)%6.68,527+e*13%16));cl.instanceMatrix.needsUpdate=!0}}for(const n of[-1,1]){ye(146+n*5,529,.25,9,4.5,Ze),ye(146+n*3.6,533.5,2.8,.28,4.5,Ze);for(let t=0;t<3;t++){A(146+n*4.5,1+t,529,1,.16,6,Ns);for(let e=0;e<5;e++)A(146+n*4.4,1.36+t,527+e,.56,.55,.48,e%2?ce:ql)}}ye(146,524.5,10,.3,4.5,Ze);A(146,4.6,529,11,.4,10,ql);ye(146,527.8,5,1.2,1.26,Ze);E1(146,526.8);qt(Ht,"SEE-SHOP",146,3.74,533.8,8,1.32);for(const n of[-1,1])for(let t=546;t<=565;t+=4)A(140+n*1.93,.44,t,.25,.9,.25,Ze);for(let n=0;n<44;n++)A(140,.21,544+n*.49,4,.28,.46,n%2?11036224:12815451);for(const n of[545,563])A(138,1,n,1.1,1.1,.22,ce,new Si(.45,.095,8,20));Vi(143,545,"BOOT ↑",W);for(let n=0;n<6;n++){const t=153+n*8,e=538+n*1.1;A(t,1.28,e,.12,2.56,.12,Ze),A(t,2.64,e,4.4,1.12,4.4,n%2?ce:cr,new Gn(.5,1,10)),A(t,.08,e+2,1.5,.1,3,n%2?at:16756797)}const rd=new vn({color:6698781,roughness:.19,metalness:.18}),A1={value:0};function dy(n){A1.value=n}rd.onBeforeCompile=n=>{n.uniforms.mudTime=A1,n.vertexShader=`varying vec2 clay;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
clay=position.xz;`),n.fragmentShader=`varying vec2 clay; uniform float mudTime;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float drift=sin(clay.x*2.7+sin(clay.y*2.2)+mudTime*.65);
 float streak=sin(clay.y*13.+drift+mudTime)+sin(clay.y*8.-clay.x*2.-mudTime*.7);
 float shine=smoothstep(1.69,2.,streak);
 diffuseColor.rgb*=.88+.12*drift+.08*streak;
 diffuseColor.rgb+=vec3(.18,.13,.09)*shine;`)};const py=new vn({color:4269849,roughness:.73}),R1=new vn({color:3575196,roughness:.18,metalness:.29});R1.onBeforeCompile=rd.onBeforeCompile;for(const[n,t,e,i]of d1)for(const[s,r]of[[1.14,py],[1,f1(n,t)?R1:rd]]){const o=new Xf(1e-4,s,48,9).rotateX(-W/2),a=o.attributes.position;for(let l=0;l<a.count;l++){const h=a.getX(l),u=a.getZ(l),d=rl(Math.atan2(u,h),n),f=n+e*d*h,g=t+i*d*u;a.setXYZ(l,f,Jf(f,g)+(s===1?.06:.018),g)}o.computeVertexNormals();const c=new ue(o,r);c.receiveShadow=!0,Xt.add(c)}function my(n,t,e){if(pr(n,t)>.02)return;const i=.42+1.04*Ae(),s=i*(.48+.38*Ae()),r=A(n,re(n,t)-.06,t,i*2,s*2.2,i*1.78,[7954763,6575953,9797997,5786690][e%4],ln);r.rotation.y=e*1.82,Hl.push([n,t,.35*i,.32*i,s,1,0])}for(let n=0;n<236;n++){const[t,e]=us.route(n*us.lap/236,6*Math.sin(n*2.14));Math.abs(t)<8&&e<82||my(t,e,n)}for(const[n,t]of[[-9,-6],[0,-10],[9,-6],[-10,4],[10,4]])In.push([13+n,316+t,1.84,1.84,3.25]);In.push([13,316,1.35,1.35,2],[18,315,1,.6,1.5],[8,314,.5,.5,1.3]);for(const[n,t,e,i]of Gl){for(let s=0;s<20;s++){const r=s*2.4,o=rl(r,n)*1.13,a=n+e*o*Math.cos(r),c=t+i*o*Math.sin(r);A(a,.07,c,.47,.29,.45,7427653,ln);for(let l=-1;l<=1;l++)A(a+l*.12,.3,c-.22,.056,.67+.22*Math.sin(s),.068,7504179).rotation.z=l*.34}for(const s of[-1,1])for(let r=0;r<22;r++){const o=t-i-12+r*.8,a=n+s*1.35+1.6*Math.sin(r*.14);pr(a,o)>.04||(A(a,Jf(a,o)+.058,o,.54,.04,.91,r%3?5716004:7357996).rotation.y=.26*Math.cos(r*.14))}}const gy=(n,t)=>n>248&&n<408&&t<-100&&t>-600&&!(n>380&&t>-418&&t<-295)&&Ao.samples.every(e=>(e.x-n)**2+(e.z-t)**2>21**2),_y=new Si(.44,.16,6,12).rotateX(W/2);for(let n=0;n<260;n++){const t=247+Ae()*164,e=-600+Ae()*498;if(gy(t,e))if(n%4===0)ps(t,e);else if(n%11===0){for(let i=0;i<6;i++)for(let s=0;s<3;s++)A(t+i-2.5,.18+.33*s,e,1,1,1,i%2?Ct:vi,_y);A(t,3,e,.1,6,.1,at),A(t+1.3,5.2,e,2.6,1.3,.12,vi),A(t+1.6,1,e+1,.63,.94,.46,ce),A(t+1.6,1.7,e+1,.52,.52,.52,at,ln);for(const i of[-1,1])A(t+1.6+i*.17,.32,e+1,.2,.65,.26,mt)}else for(let i=0;i<15;i++){const s=t+Ae()*5-2.5,r=e+Ae()*4-2;A(s,.26,r,.08,.51,.08,3564080),A(s,.57,r,.33,.32,.32,[at,16763443,15355252][i%3],ln)}}for(const[n,t,e,i,s]of[[400,-355,6,44,12],[235,-384,4,16,9],[235,-174,4,16,9],[331,-623,22,4,11]])In.push([n,t,e,i,s]);A(-373,-.12,-270.5,266,.24,285,8557652);A(-240,.022,-270,80,.035,18,4345430);for(const n of[-1,1])A(-240,.054,-270+n*8,80,.018,.17,at);for(let n=-208;n>=-265;n-=8)A(n,.055,-270,4,.02,.22,at);function xy(){const n=Ht.children.length,t=5334343,e=2635577,i=9542031,s=16762169;A(0,.01,-100,210,.02,200,7504209),A(0,.027,-48,18,.024,168,4345430),A(-25,.028,-73,82,.03,115,7963016),A(17,.028,-62,80,.031,46,7963016);const r=(h,u,d,f,g)=>In.push([u-275,-270-h,f/2,d/2,g]);function o(h,u,d,f=!1){r(h,u,f?.36:d,f?d:.36,3.8);const g=Math.ceil(d/5);for(let _=0;_<=g;_++){const p=d*(_/g-.5);A(h+(f?0:p),1.85,u+(f?p:0),.21,3.7,.21,e)}for(let _=0;_<10;_++)A(h,.31+_*.36,u,f?.09:d,_===0?.58:.063,f?d:.09,_===0?i:e);for(let _=0;_<d;_++)A(h+(f?0:_-d/2),1.9,u+(f?_-d/2:0),.045,3.1,.045,e)}o(0,-200,210);for(const h of[-1,1]){o(h*105,-100,200,!0),o(h*56.5,0,97),r(h*8,0,1,1,8),A(h*8,4,0,1,8,1,t);for(let u=0;u<4;u++)A(h*8,1+u*.7,0,1.04,.34,1.04,s);A(h*8,8.35,0,.48,.6,.48,ce),A(h*6,.06,-17,.16,.03,52,s)}A(0,7.36,0,17,2,1.15,e),qt(Ht,"MILITÄRBASIS",0,7.36,.63,15,1.95,0,"#354830"),qt(Ht,"AUSFAHRT",0,7.36,-.63,14,1.9,W),A(-14,1.6,-7,6,3.2,6,i),A(-14,2.4,-7,6.1,1.2,6.1,je),A(-14,3.4,-7,7,.4,7,t),r(-14,-7,6,6,3.6),A(12,5,-5,.15,10,.15,at),[Ct,14231845,s].forEach((h,u)=>A(14,9.5-u*.8,-5,4,.8,.09,h));for(const[h,u]of[-53,-25,3].entries()){for(const f of[-1,1]){A(u+f*11,4,-142,.7,8,24,t),r(u+f*11,-142,.7,24,8),A(u+f*5.7,9,-142,11.9,.45,25,e).rotation.z=-f*.18;for(let g=0;g<7;g++)A(u+f*11,4,-153+g*3.7,1,8,.35,e);A(u+f*10,3.7,-130,1.7,7.4,.5,i)}A(u,4,-154,22,8,.65,t),r(u,-154,22,.65,8),A(u,7.6,-130,22,1.25,.7,t),A(u,.035,-142,22,.025,24,i),qt(Ht,"HALLE 0"+(h+1),u,7.6,-142+12.39,8,1.22);for(let f=0;f<5;f++)A(u,6.85,-151+f*4,7,.12,.4,at)}for(const[h,u]of[-32,-75,-118].entries()){const d=new xn(1,1,1,18,1,!1,0,W).rotateZ(W/2);A(-86,0,u,21,9,9,t,d),A(-86,2,u,19,4,16,i),r(-86,u,21,18,9),A(-75.48,2.2,u,.36,4.4,8,e);for(let f=0;f<6;f++)A(-75.24,.52+f*.64,u,.16,.08,7.9,mt);qt(Ht,"B 0"+(h+1),-75.1,3.1,u,4,1.2,W/2)}for(const h of[-39,-27,-15]){for(const u of[-1,1])A(h+u*4,.065,-31,.16,.03,11,at);A(h,.065,-36.5,8,.03,.16,at);for(let u=0;u<6;u++)A(h-2.5+u,.18,-35.6,1,.28,.44,u%2?s:e)}for(const h of[-53,-25,3]){for(let u=0;u<6;u++)A(h,.067,-126+u*5,.18,.025,3,s);for(const u of[-1,1])A(h+u*8,.067,-130,1.3,.025,21,s)}for(const h of[-54,-92])for(let u=0;u<5;u++){const d=-62+u*2.35;r(d,h,2.25,5,2.24),A(d,1.13,h,2.25,2.2,5,u%2?t:10851431);for(const f of[-1,1])A(d+f*.91,1.13,h,.13,2.25,5.1,e)}const a=new xn(10,10,.055,48);A(30,0,-61,1,2,1,e,a),A(30,.09,-61,1,1,1,s,new Si(8.7,.19,5,64).rotateX(W/2));for(const h of[-1,1]){A(30+h*2.7,.084,-61,1.3,.04,10,at),A(72+h*12,.068,-100,.23,.04,174,at);for(let u=0;u<18;u++)A(72+h*14,.24,-185+u*10,.42,.46,.42,Fs);for(let u=-4;u<=4;u++)A(72+u*2.4,.064,-100+h*80,1.24,.04,10,at)}A(30,.084,-61,6,.04,1.36,at),A(72,.025,-100,27,.05,178,3752529);for(let h=0;h<15;h++)A(72,.066,-170+10*h,.48,.03,5,at);A(33,7,-118,7,14,7,i),A(33,14,-118,11,1,11,t),A(33,16,-118,9,3,9,je),A(33,18,-118,11,1,11,e),A(33,20,-118,.3,5,.3,at),A(33,22.7,-118,.65,.65,.65,vi),r(33,-118,10,10,23);const c=new wr().setFromAxisAngle(new D(0,1,0),W/2),l=new D(-275,0,-270);for(const h of Ht.children.slice(n))h.position.applyQuaternion(c).add(l),h.quaternion.premultiply(c)}xy();ke(Ht);function C1(n){const t=new Map;for(const e of n){const[i,s,r,o]=e;for(let a=Math.floor((i-r-6)/16);a<=Math.floor((i+r+6)/16);a++)for(let c=Math.floor((s-o-6)/16);c<=Math.floor((s+o+6)/16);c++){const l=a*256+c;t.has(l)||t.set(l,[]),t.get(l).push(e)}}return(e,i)=>t.get(Math.floor(e/16)*256+Math.floor(i/16))||[]}const vy=C1(In),P1=C1(Hl),L1=new kf(1,512).rotateX(-Math.PI/2),Nc=L1.attributes.position;for(let n=1;n<Nc.count;n++){const t=Nc.getX(n),e=Nc.getZ(n),i=Us(Math.atan2(t,e));Nc.setXYZ(n,t*i,0,e*i)}const od=new ue(L1,new hs({uniforms:{time:{value:0}},vertexShader:`varying vec2 p;varying float radius;varying vec3 eye;
 void main(){radius=length(uv-.5)*2.;p=position.xz;eye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;varying float radius;varying vec3 eye;uniform float time;
 void main(){
 float ripple=.8*sin(p.x*.27+p.y*.41+time)+.52*cos(p.y*.54-time);
 float waves=sin(3.1*p.y+ripple+sin(p.x*.8+time)+time*1.6)+sin(4.3*p.y-.41*p.x-time-1.6*ripple)+sin(1.7*p.x+.7*p.y+time*.43);
 float rim=smoothstep(0.82,1.,radius);
 vec3 c=mix(vec3(.015,.19,.32),vec3(.06,.68,.61),rim);
 c+=vec3(.28,.39,.39)*smoothstep(2.35,2.95,waves)+waves*.013;
 float glint=sin(p.x*.9+time*.6)+sin(p.y*8.+ripple*3.)+cos(p.x*1.8+p.y*5.-time);
 c+=vec3(.58,.68,.72)*smoothstep(2.6,3.,glint);
 float foam=sin(94.*radius-time*1.35+.44*waves);
 c+=vec3(.13,.21,.18)*smoothstep(.86,1.,radius)*smoothstep(.35,1.,foam);
 c+=vec3(.018,.049,.075)*sin(p.x*.095+p.y*.06+ripple*.27);
 c+=.4*smoothstep(.989,1.,radius+waves*.002);
 vec3 normalWave=normalize(vec3(.048*ripple,1.,.026*waves));
 vec3 viewDir=normalize(eye);
 float fresnel=pow(1.-clamp(dot(viewDir,normalWave),0.,1.),4.);
 c=mix(c,vec3(.45,.76,.98),.47*fresnel);
 c+=vec3(.96,.81,.56)*pow(max(0.,dot(reflect(-viewDir,normalWave),normalize(vec3(-.6,.88,.44)))),140.);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));od.position.set(rs.x,.12,rs.z);Xt.add(od);const Dn=new ee;Xt.add(Dn);const bn=new ee;Dn.add(bn);const ad=16732701,Kl=1060424,ho=16775132,Cr=new Fl;Cr.moveTo(-1,-2);Cr.lineTo(1,-2);Cr.lineTo(1,.75);Cr.quadraticCurveTo(.85,1.9,0,2.5);Cr.quadraticCurveTo(-.85,1.9,-1,.75);Cr.closePath();for(const[n,t,e]of[[-.17,.41,Kl],[.24,.15,ad],[.39,.09,ho]]){const i=new Wf(Cr,{depth:t,bevelSize:.04,bevelThickness:.03,bevelSegments:2}).rotateX(Math.PI/2);U(bn,0,n+t,0,1,1,1,e,i)}for(const n of[-1,1])U(bn,n*.95,.58,-.54,.14,.26,3,ho),U(bn,n*.87,.58,1.2,.13,.26,.78,ho).rotation.y=-n*.28,U(bn,n*.54,.58,1.89,.13,.26,1.05,ho).rotation.y=-n*.74,U(bn,n*.83,.81,.76,.14,.11,.21,n<0?65409:16720418);U(bn,0,.68,-.08,1.29,.34,.65,Kl);U(bn,0,.95,-.43,1.32,.71,.18,ad);U(bn,0,.72,.68,1.58,.44,.3,Kl);U(bn,0,1.08,.82,1.66,.44,.08,6667996).rotation.x=-.3;U(bn,0,.55,-2.16,.63,1.08,.52,Kl);U(bn,0,.89,-2.16,.67,.12,.55,ad);ke(bn);const Zn=new ee;Dn.add(Zn);const My=new qa(.5);for(let n=0;n<32;n++)U(Zn,0,0,0,.4,.06,.65,14680063,My);function D1(){Dn.position.set(145,.12,562),Dn.rotation.set(0,0,0),Zn.visible=!1}function yy(n,t,e,i=0,s=0){e?(Xt.add(Zn),Zn.position.set(e.x,.16,e.z),Zn.rotation.y=i,t=s):Zn.parent!==Dn&&(Dn.add(Zn),Zn.position.set(0,0,0),Zn.rotation.y=0),od.material.uniforms.time.value=n,bn.position.y=.033*Math.sin(n*2.7),bn.rotation.z=.025*Math.sin(n*1.8),bn.rotation.x=-t*.002,Zn.visible=Math.abs(t)>2,Zn.visible&&Zn.children.forEach((r,o)=>{const a=(o/32+n*.84)%1;r.position.set((o%2?1:-1)*(.87+a*1.85+.14*Math.sin(o)),.035,-Math.sign(t)*(1.6+a*6)),r.scale.set(.74*(1-a),.07,1-a)})}function Sy(n,t,e){const i=Dn.position,s=i.x+Math.sin(n)*t*e,r=i.z+Math.cos(n)*t*e;return Dn.rotation.y=n,Rr(s,r)>-2.65||Math.abs(s-140)<4.65&&r<568?!1:(i.set(s,.12,r),!0)}const cs=new ee;Xt.add(cs);const cd=33609,gr=7405332,Yc=473140,ll=new Ya([[-11,3,-16],[-17,7,-15],[-19,13,-5],[-19,15,8],[-15,16,16],[0,15,20],[17,15,16],[19,16,1],[19,22,-16],[0,25,-23],[-18,24,-20],[-20,22,-4],[-19,22,12],[-13,23,19],[-6,24,20],[0,25,17]].map((n,t)=>new D(n[0],n[1]+Math.max(0,Math.min(11,(t-8)*3)),n[2]))),Ey=new Za(1,1),da=new Gn(1,1,7),ld=new vn({color:gr,emissive:5635840,emissiveIntensity:1.75});function dn(n,t,e,i,s,r,o,a,c=Ey){const l=U(n,t,e,i,s,r,o,a,c);return a===gr&&(l.material=ld),l}for(let n=0;n<=106;n++){const t=n/106,e=ll.getPointAt(t),i=.21+1.62*we(t*4,0,1),s=new wr().setFromUnitVectors(new D(0,0,1),ll.getTangentAt(t));if(dn(cs,e.x,e.y,e.z,i,i,i+1,n%3===0?2149177:cd).quaternion.copy(s),n%2===0){dn(cs,e.x,e.y+i*1.27,e.z,i*.54,i*1.78,i*.52,gr,da).quaternion.copy(s);for(const r of[-1,1]){const o=new D(r*i*.92,0,0).applyQuaternion(s).add(e);dn(cs,o.x,o.y,o.z,.23*i,.34*i,.85*i,gr).quaternion.copy(s)}}}const Xe=new ee;Xe.position.set(0,36,18);Xe.rotation.x=.39;cs.add(Xe);dn(Xe,0,0,0,3.8,3.35,3.9,cd);dn(Xe,0,.13,3,3,1.45,3.24,2284359);dn(Xe,0,-1.23,2.7,2.8,.72,2.8,Yc);const ms=new ee;ms.position.set(0,-1.62,0);Xe.add(ms);dn(ms,0,-.63,2.75,2.8,.66,3,gr);dn(ms,0,-.24,2.92,2.29,.34,2.56,11018837);for(const n of[-1,1])for(let t=0;t<4;t++)dn(ms,n*(2.22-t*.17),.06,2.1+t*.84,.23,.95,.23,ho,da);ke(ms);for(const n of[-1,1]){dn(Xe,n*2.78,1.28,1.9,1.13,.91,1.1,Yc),dn(Xe,n*2.79,1.29,2.32,.97,.68,1,gr),dn(Xe,n*2.8,1.28,3.27,.14,.54,.11,Yc),dn(Xe,n*2.52,2.1,1.87,1.75,.48,1.32,cd).rotation.z=n*.39,dn(Xe,n*1.39,.94,5.19,.47,.29,.49,Yc),dn(Xe,n*3.1,3.4,-1.2,1.15,6,1.15,gr,da).rotation.set(-.72,0,-n*.44);for(let e=0;e<4;e++)dn(Xe,n*(2.5-.14*e),-.94,2+e*.93,.37,1.43,.37,ho,da).rotation.x=Math.PI,dn(Xe,n*3.47,1-e*.89,-.48,.78,3.72,.88,2743376,da).rotation.z=-n*1.16}ke(Xe);ke(cs);const Jl=new s1(7470873,135,18);Jl.position.set(0,32,17);cs.add(Jl);function I1(n,t){cs.visible=t.lengthSq()<57600,Jl.visible=t.lengthSq()<4225,!(_r>=0)&&(ms.rotation.x=0,Xe.rotation.x=.39+.045*Math.sin(n*1.3),Xe.rotation.y=.18*Math.sin(n*.72),ld.emissiveIntensity=1.6+.37*Math.sin(n*2))}const hl=document.createElement("canvas");hl.width=hl.height=64;const hd=hl.getContext("2d"),Ql=hd.createRadialGradient(32,32,0,32,32,32);Ql.addColorStop(0,"rgba(125,255,36,.66)");Ql.addColorStop(.4,"rgba(65,255,12,.26)");Ql.addColorStop(1,"rgba(45,255,0,0)");hd.fillStyle=Ql;hd.fillRect(0,0,64,64);const U1=[];for(let n=8;n<107;n+=2){const t=ll.getPointAt(n/106);t.y+=2.75*we(n/26,0,1),U1.push(t)}cs.add(new C2(new Qe().setFromPoints(U1),new Wp({map:new Ar(hl),size:7,blending:Qc,transparent:!0,depthWrite:!1})));const uf=new D(0,31.9,22.4),N1=new D,pa=new D,bs=new ee;Xt.add(bs);const F1=new hn({color:12255043,transparent:!0,opacity:.8,depthWrite:!1});for(let n=0;n<2;n++){const t=new ue(new Si(1.82,.043,6,40),F1);t.rotation.x=n*Math.PI/2,bs.add(t)}bs.visible=!1;let _r=-1;const Sn=Fe.smoothstep;function by(n){return n.distanceToSquared(uf)<5.4**2||n.distanceToSquared(Xe.position)<5.2**2}function O1(n){_r>=0&&n&&(n.scale.setScalar(1),n.rotation.z=0),_r=-1,bs.visible=!1,ms.rotation.x=0}function ul(){return _r>=0}function wy(n,t){_r=0,N1.copy(n),pa.copy(t)}function $o(n){const t=ll.getPointAt(n),e=new D(t.x,0,t.z).normalize();return t.addScaledVector(e,2.85*Sn(n,0,.24)).add(new D(0,.27,0))}function Ty(n,t){const e=_r+=n,i=t.position;Xe.rotation.y=0,Xe.rotation.x=.39-.18*Sn(e,0,.38)+.18*Sn(e,.72,1.05),ms.rotation.x=1.04*(Sn(e,0,.32)-Sn(e,.63,.89)),Jl.visible=!0,ld.emissiveIntensity=1.9+.36*Math.sin(6*e);const s=1-.78*Sn(e,0,.69)+.78*Sn(e,8.48,9.52);t.scale.setScalar(s);const r=new D;if(e<.68)i.lerpVectors(N1,uf,Sn(e,0,.68)),r.copy(Xe.position);else if(e<1.17)i.lerpVectors(uf,$o(1),Sn(e,.68,1.17)),r.copy($o(.99));else if(e<8.48){const c=(e-1.17)/7.31,l=1-c*(.52+.48*c);i.copy($o(l)),r.copy($o(Math.max(0,l-.012)))}else{const c=Sn(e,8.48,9.52);i.lerpVectors($o(0),pa,c),i.y+=1.55*Math.sin(c*Math.PI),r.copy(pa)}const a=Math.atan2(r.x-i.x,r.z-i.z)-t.rotation.y;return t.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-n*12)),t.rotation.z=.16*Math.sin(3*e)*Sn(e,1,1.6)*(1-Sn(e,8.18,8.65)),bs.visible=e>.86&&e<9.5,bs.position.copy(i),bs.position.y+=s*1.35,bs.rotation.set(e*1.7,e*2,0),F1.opacity=.76*(1-Sn(e,8.65,9.48)),e>=9.52?(i.copy(pa),t.rotation.set(0,Math.PI,0),O1(t),!0):!1}function Ay(n,t){const e=_r,i=new D(t.x,0,t.z).normalize(),s=1-Sn(e,.9,1.72);i.multiplyScalar(10+4*s),i.x+=7*s,i.y=5.8+3*Sn(e,7.6,8.8);const r=t.clone().add(i);r.lerp(pa.clone().add(new D(0,5,11)),Sn(e,8.65,9.52)),n.position.copy(r);const o=t.clone();o.y+=.75,o.lerp(Xe.position,.48*s),n.lookAt(o)}function Ry(n,t,e){return e?54:n*t<0?10+38*Math.min(1,Math.abs(t)/.7):t===0?5:0}function Cy(n,t,e,i,s){return t&&e?n/19e3:n/(i?520:s?960:3800)/(t?4:1)}function th(n){return'<svg aria-hidden="true" width="48" height="44" viewBox="0 0 52 48" style="vertical-align:middle" fill="none" stroke="#122039" stroke-width="2.4" stroke-linejoin="round">'+n+"</svg>"}const Py=th('<path d="M20 3h12M26 3v6M39 13l5-5" stroke="currentColor" stroke-width="4"/><circle cx="26" cy="27" r="19" fill="#ffb629"/><circle cx="26" cy="27" r="15" fill="white"/><path d="M26 15v12l9 5M14 27h3m18 0h3m-12 9v3" stroke-width="3"/>'),Ly=["#ff553c","#48cffa","#ffc139"].map(n=>th('<path fill="'+n+'" d="M4 34Q0 6 24 5Q42 4 46 26L49 39H16L5 34Z"/><path fill="#213354" d="M19 18L44 16L47 28H27Z"/><path d="M26 21l15-1M8 28l7 3" stroke="white"/><circle cx="17" cy="20" r="4" fill="silver"/>')).join(""),Dy=th('<path fill="#97dfff" d="M21 7h10l2 5 6-1 5 8-4 5 4 6-5 8-7-1-2 5h-9l-2-6-6 1-5-8 4-5-4-6 5-7 6 1Z"/><circle cx="26" cy="24" r="8" fill="#153252"/><path stroke="#ffb323" stroke-width="3" d="M3 21Q6 1 32 3L28 0M49 27Q44 47 20 45l5 2"/>');function Iy(n,t){return th((n?'<path fill="#52dcec" d="M17 25h28v14H17z"/><path d="M23 27v12m7-12v12m7-12v12"/><rect x="12" y="16" width="36" height="11" rx="4" fill="#ffbd45"/><circle cx="39" cy="8" r="5" fill="white"/>':t?'<path fill="#cee7fa" d="M9 35L29 16Q27 3 39 4L34 11L40 17L48 11Q49 24 36 23L16 43Z"/>':'<path d="M10 40L46 4M8 29l13 13M18 18l14 14"/><path fill="#75e8f5" d="M16 33L32 10L40 18L23 40Z"/>')+'<path fill="#ffcb91" d="M4 43V26Q4 21 9 23V12Q12 8 15 12V25L24 23Q30 24 28 31L24 43Z"/>')}const Le=new ee;Xt.add(Le);Le.position.set(13,0,316);const Os=8868140,xr=2697003,fl=11770473,ep=15710850,Na=new xn(.5,.5,1,10),Ka=new yi(.5,9,6),z1=new Gn(.5,1,7),B1=[],k1=[];function eh(n,t,e,i=0,s=2.6){const r=U(Le,n,t,e,.45,s,.45,Os,Na);return r.rotation.order="YXZ",r.rotation.set(W/2,i,0),r}for(const[n,t,e]of[[-9,-6,15244087],[0,-10,2192472],[9,-6,13460539],[-10,4,2652814],[10,4,13867041]]){const i=new ee;Le.add(i),i.position.set(n,0,t),i.rotation.y=Math.atan2(-n,-t);const s=new xn(2.15,2.15,4.2,3).rotateX(W/2).rotateZ(W);U(i,0,1.08,0,1,1,1,e,s),U(i,0,.78,2.12,.54,.73,.02,2498603,s);for(const r of[-1,1])U(i,r*.93,1.63,2.15,.095,3.8,.095,16113578).rotation.z=r*.525,U(i,r*1.65,.42,2.65,.62,.9,.51,r<0?fl:xr),U(i,r*1.65,.44,2.93,.48,.41,.13,Os)}for(let n=0;n<20;n++){const t=n*W/10;U(Le,Math.cos(t)*1.48,.21,Math.sin(t)*1.48,.61,.48,.6,8812905,Ka)}for(let n=0;n<5;n++)eh(0,.24+n*.08,0,n*1.2,2);for(let n=0;n<8;n++){const t=U(Le,Math.cos(n)*.45,.88,Math.sin(n)*.46,.72,1.4,.74,16746530,z1);t.material=new hn({color:n%2?16737063:16768336}),B1.push(t)}const ud=new s1(16748855,9,7);ud.position.set(0,1.7,0);Le.add(ud);for(let n=0;n<12;n++)eh(-6+n%3*.51,.21+Math.floor(n/3)*.43,1,0,1.4);U(Le,-5,.43,-2,.96,.85,.96,Os,Na);U(Le,-5,1.06,-2,.4,.45,.4,fl,Na);for(const n of[-3,3])eh(n,.32,0);eh(0,.32,3,W/2);U(Le,5,1,-1,1.8,.57,1,xr);for(const n of[-1,1])U(Le,5+n*.72,.5,-1,.12,1,.12,xr);for(let n=-3;n<=3;n++)U(Le,5+n*.23,1.33,-1,.07,.07,1.06,12038828),n%2&&U(Le,5+n*.23,1.47,-1,.17,.17,.72,11158308,Ka);U(Le,-4,3.5,8,.13,7,.13,Os);U(Le,-2.8,6.12,8,2.4,1.35,.1,2522474);qt(Le,"CAMP",-2.8,6.15,8.07,2.18,.74);for(const n of[-1,1])U(Le,n*4,1.25,8,.17,2.5,.17,Os),U(Le,n*4,2.52,8,.46,.64,.46,16763976),U(Le,n*4,2.94,8,.74,.36,.74,xr,z1);for(const[n,[t,e,i]]of[[-5,-3,0],[5,-2,0],[0,2.9,W],[-3,0,W/2],[3,0,-W/2],[-5,2,0]].entries()){const s=new ee,r=[],o=[];Le.add(s);const a=n>=2&&n<5;s.position.set(t,a?-.14:0,e),s.rotation.y=i,U(s,0,1.14,0,.56,.67,.4,fl),U(s,0,1.74,0,.49,.5,.49,ep,Ka),U(s,0,1.94,0,.65,.2,.62,2643524,Na),U(s,0,1.44,.05,.54,.11,.44,13647395),U(s,0,1.27,.25,.13,.31,.06,13647395);for(const c of[-1,1]){U(s,c*.096,1.78,.224,.046,.054,.03,xr);const l=new ee;s.add(l),l.position.set(.35*c,1.4,0),U(l,0,-.17,0,.16,.34,.2,fl),U(l,0,-.51,0,.15,.4,.16,ep),r.push(l);const h=U(s,c*.154,a?.75:.43,a?.31:0,.23,.84,.29,2115382);o.push(h),a&&(h.rotation.x=-1.52,U(s,c*.154,.49,.68,.22,.7,.23,2115382))}n===0&&(U(r[0],.23,-.88,0,.12,1.03,.12,Os),U(r[0],.23,-1.34,.04,.16,.3,.49,xr)),n===1&&U(r[1],0,-.97,0,.07,.79,.07,13290701),n===5&&(U(s,0,1.12,.55,.42,1.36,.41,Os,Na).rotation.z=W/2),k1.push({root:s,arms:r,legs:o})}for(let n=-8;n<=8;n++){const t=3.65+.011*n*n;U(Le,n*.5,t,8,.53,.034,.034,xr).rotation.z=.044*n;const e=U(Le,n*.5,t-.1,8,.145,.2,.145,16767603,Ka);e.castShadow=!1}for(const n of[-1,1])U(Le,n*4,3.4,8,.095,2.02,.09,Os);for(let n=0;n<35;n++){const t=n*2.4,e=4+Math.sin(n)*.91;U(Le,Math.cos(t)*e,.016,Math.sin(t)*e,.46,.05,.31,n%2?10718309:12759696,Ka)}ke(Le);function H1(n,t){Le.visible=Le.position.distanceToSquared(t)<150**2,Le.visible&&(ud.intensity=10+2*Math.sin(n*13),B1.forEach((e,i)=>{e.scale.y=1.42+.47*Math.sin(i+n*9),e.position.y=.48+e.scale.y*.5,e.rotation.z=Math.sin(i+n*6)*.23}),k1.forEach(({root:e,arms:i,legs:s},r)=>{const o=n*3+r;r===5&&(e.position.z=3+3*Math.sin(n*.6),e.rotation.y=1.57*(1-Math.tanh(10*Math.cos(n*.6))),s.forEach((a,c)=>a.rotation.x=.46*Math.sin(n*6+c*W))),i.forEach((a,c)=>{a.rotation.x=r===0?-1.98+.78*Math.sin(o):r===1?-1.45+.22*Math.sin(o):r===5?-1.19:-.72+.34*Math.sin(o+c),a.rotation.z=r===0?c?-.36:.36:0})}))}const V1=[],Kh=[16727349,2412261,16762145,2317516,16777215,1779779],G1=[],Uy=new Vs,jo=new Ke,Jh=2110027;function nh(n,t,e,i,s){const r=new ee;Xt.add(r),r.position.set(n,0,t),r.rotation.y=e;const o=i*1.35,a=[];for(let u=0;u<s;u++){const d=1.6+u*1.07,f=-u*1.72;U(r,0,d/2,f,o,d,1.77,Jh),U(r,0,d,f+.83,o,.12,.1,u%2?15746870:16777215);for(let g=0;g<i;g++){const _=(g-(i-1)/2)*1.35,p=u*i+g;if(U(r,_,d+.21,f,1,.42,.89,Kh[(u+g)%2?0:3]),p%11===5)continue;const m=[16762519,10445377,14851438][p%3];U(r,_,d+.8,f,.62,.75,.45,Kh[(p*7+u)%6]),U(r,_,d+1.39,f,.44,.44,.43,m),U(r,_,d+1.64,f,.5,.13,.58,p%3?Jh:16730419);for(const M of[-1,1])U(r,_+M*.17,d+.47,f+.37,.22,.21,.56,3687260);a.push({x:_,y:d+1.04,z:f,i:p})}}const c=s*1.07+4.4;for(const u of[-1,1])U(r,u*(o/2-.2),c/2,2-s*1.72,.38,c,.38,Jh);U(r,0,c,-s*.8,o+1,.4,s*1.72+3,16118495).rotation.x=.075,qt(r,"NORDRING",0,c+.5,1.83,Math.min(o*.5,12),1.6);for(const u of[-1,1])u1(r,u*o*.37,c+1,1.9,Math.min(o*.23,5.6));ke(r);const l=new ki(Uy,new vn,a.length*2+2*a.filter(u=>u.i%6===0).length);l.frustumCulled=!1,l.instanceMatrix.setUsage(Uf);let h=0;for(const u of a){for(let d=0;d<2;d++)l.setColorAt(h++,new Kt(16167552));u.i%6===0&&(l.setColorAt(h++,new Kt(16777215)),l.setColorAt(h++,new Kt(Kh[Math.floor(u.i/6)%5])))}r.add(l),V1.push(r),G1.push(a)}nh(405,-355,Math.PI/2,65,6);nh(238,-384,Math.PI/2,23,4);nh(237,-174,Math.PI/2,22,4);nh(331,-620,0,31,5);function W1(n,t){V1.forEach((e,i)=>{const s=Math.hypot(t.x-e.position.x,t.z-e.position.z);if(e.visible=s<275,!e.visible)return;const r=e.children[e.children.length-1];let o=0;function a(c,l,h,u,d,f,g){jo.position.set(c,l,h),jo.scale.set(u,d,f),jo.rotation.z=g,jo.updateMatrix(),r.setMatrixAt(o++,jo.matrix)}if(!(s>112&&r.userData.ready)){for(const c of G1[i]){const l=.43*Math.sin(n*5+c.i*1.71),h=s<67?.24:.73;for(const u of[-1,1]){const d=u*h+l;a(c.x+u*.34-Math.sin(d)*.34,c.y+Math.cos(d)*.34,c.z+.1,.15,.78,.17,d)}if(c.i%6===0){const u=c.x+.37-Math.sin(l)*1.4,d=c.y+Math.cos(l)*1.4;a((u+c.x+.37)/2,(d+c.y)/2,c.z+.15,.05,1.44,.05,l),a(u+.37,d-.2,c.z+.15,.81,.53,.06,l*.64)}}r.instanceMatrix.needsUpdate=!0,r.userData.ready=!0}})}const bi=new yi(.5,10,7),Qh=new Gn(.5,1,7),X1=[],q1=[];function fd(n,t,e,i){const s=n==="goat",r=n==="boar",o=new ee,a=new ee,c=[];Xt.add(o),o.add(a),o.name=n;const l=r?5783347:s?14931906:i%2?11098408:13074500,h=3417374,u=r?.67:s?.84:1;U(o,0,u,0,r?.87:.65,r?.87:.71,1.52,l,bi),U(o,0,u-.13,-.03,.54,.56,1.28,r?5321769:15781277,bi),U(o,0,u+.09,-.74,.19,.28,.2,r?h:16777215,bi),a.position.set(0,u+.08,.45),U(a,0,r?.03:.24,.23,.42,r?.52:.83,.46,l,bi).rotation.x=.48;const d=r?0:.57;U(a,0,d,.45,.48,.44,.72,l,bi),U(a,0,d-.09,.76,r?.38:.27,.25,.33,r?10185563:l,bi),U(a,0,d-.07,.92,r?.26:.18,.14,.08,r?6570807:h,bi);for(const S of[-1,1]){U(a,S*.19,d+.08,.59,.08,.09,.08,1382176,bi),U(a,S*.2,d+.24,.29,.16,.34,.15,l,bi).rotation.z=-S*.55,(s||!r&&i%3===0)&&(U(a,S*.12,d+.37,.38,.12,.54,.12,h,Qh).rotation.x=-.48,s||(U(a,S*.16,d+.34,.42,.068,.28,.068,h,Qh).rotation.x=.67)),s&&U(a,0,d-.27,.68,.12,.32,.13,h,bi),r&&U(a,S*.165,-.06,.79,.09,.18,.1,16183262,Qh);for(const T of[-1,1]){const C=U(o,S*.2,u*.45,T*.46,r?.17:.11,u*.88,r?.2:.13,l);c.push(C),U(C,0,-.45,0,1.1,.2,1.15,h)}}ke(a);const f=.84+.06*(i%4);o.scale.setScalar(f);const g=(S,T)=>Math.hypot(S-t,T-e)<32&&(s?S>248&&S<427&&$a(S,T)>5.5:S>56&&S<223&&T>81&&T<515)&&!ss(S,T,1.25,re(S,T));let _=t,p=e;for(let S=0;S<180&&!g(_,p);S++)_=t+Math.cos(S*2.4)*Math.sqrt(S),p=e+Math.sin(S*2.4)*Math.sqrt(S);if(!g(_,p))return;X1.push(o),o.position.set(_,re(_,p),p);let m=i%4,M=0,v=i*2.4,x=0;q1.push((S,T)=>{const C=o.position;if(m>0){m-=S,a.rotation.x=.45+.48*Math.sin(T*2+i);return}if(M<=0){for(let E=0;E<18;E++){const L=Math.random()*W*2,F=3+Math.random()*12;let V=!0,k=C.y;for(let H=.45;H<F+.46;H+=.45){const q=C.x+H*Math.sin(L),j=C.z+H*Math.cos(L),Y=re(q,j);if(!g(q,j)||Math.abs(k-Y)>.42){V=!1;break}k=Y}if(V){v=L,M=F;break}}if(M<=0){m=.8;return}}const R=Math.atan2(Math.sin(v-o.rotation.y),Math.cos(v-o.rotation.y));if(o.rotation.y+=Fe.clamp(R,-3*S,3*S),Math.abs(R)>.14)return;const y=Math.min(M,S*(r?1.03:1.55));C.x+=y*Math.sin(v),C.z+=y*Math.cos(v),C.y=re(C.x,C.z),M-=y,x+=y*4,a.rotation.x=(r?.32:.08)+.07*Math.sin(x),c.forEach((E,L)=>E.rotation.x=.4*Math.sin(x+(L===0||L===3?0:W))),M<=0&&(m=1+Math.random()*4)})}for(const[n,[t,e]]of[[78,112],[98,138],[186,102],[124,192],[196,235],[72,264],[97,313],[184,337],[166,359],[201,401],[77,419],[144,454],[192,493],[94,482]].entries())fd("deer",t,e,n);for(const[n,[t,e]]of[[165,141],[179,169],[91,219],[189,288],[76,371],[166,429],[99,499]].entries())fd("boar",t,e,n);for(const[n,[t,e]]of[[281,131],[309,102],[346,144],[370,186],[330,252],[300,221],[266,249]].entries())fd("goat",t,e,n);function Y1(n,t,e){q1.forEach((i,s)=>{const r=X1[s];r.visible=r.position.distanceToSquared(e)<12100,r.visible?i(t,n):(r.userData.wait=(r.userData.wait||0)+t,r.userData.wait>.48&&(i(r.userData.wait,n),r.userData.wait=0))})}const Ny=["Bowling","Basketball","Turbo Sprint"];function Z1(n,t,e){n.innerHTML="<h2>"+Ny[t]+'</h2><canvas width="640" height="420" id="cabinet"></canvas><div class="guide"></div><button id="leaveGame">Zur Halle</button>';const i=n.querySelector("canvas"),s=i.getContext("2d"),r=n.querySelector(".guide");n.querySelector("#leaveGame").onclick=e,r.textContent=["Auf die Bahn tippen und alle zehn Pins in zwei Würfen abräumen.","Tippe zum Werfen, wenn der Ball mittig unter dem Korb ist. Fünf Versuche!","Tippe auf eine Spur und weiche 15 Autos aus."][t];const o=(R,y,E,L,F)=>{s.fillStyle=F,s.fillRect(R,y,E,L)},a=(R,y,E,L)=>{s.fillStyle=L,s.beginPath(),s.arc(R,y,E,0,Math.PI*2),s.fill(),s.strokeStyle="#151632",s.lineWidth=3,s.stroke()},c=(R,y)=>{s.font="bold 26px Arial",s.fillStyle="white",s.textAlign="center",s.fillText(R,320,y)};let l=0,h=performance.now(),u=0,d=0,f=320,g=320,_=-1,p=1,m=0,M=0,v="";const x=Array.from({length:10},(R,y)=>{const E=Math.floor((Math.sqrt(1+8*y)-1)/2);return{x:320+(y-E*(E+1)/2-E/2)*58,y:197-E*35,up:!0}});function S(R){if(v){Z1(n,t,e);return}t===2?p=Math.min(2,Math.max(0,Math.floor((R-95)/150))):_<0&&(g=t===0?Math.max(130,Math.min(510,R)):f,_=0,d++)}i.onpointerdown=R=>{const y=i.getBoundingClientRect();S((R.clientX-y.left)*640/y.width)};function T(R,y,E){for(const L of[-1,1])for(const F of[-1,1])o(R+L*30-7,y+F*27-12,14,24,"#060a17");o(R-30,y-47,60,94,E),o(R-21,y-20,42,37,"#1a2243"),o(R-4,y-47,8,27,"white")}function C(R){if(!i.isConnected||n.hidden)return;const y=Math.max(0,Math.min(.05,(R-h)/1e3));h=R,v||(l+=y,_>=0&&(_+=y));const E=s.createLinearGradient(0,0,0,420);E.addColorStop(0,"#301963"),E.addColorStop(1,"#070b26"),s.fillStyle=E,s.fillRect(0,0,640,420);for(let L=0;L<16;L++)o(L*43,0,2,420,"#41357e");if(t===0){o(95,48,450,372,"#ff6eaf"),o(104,48,432,372,"#b77542");for(let k=0;k<12;k++)o(104+k*36,48,34,372,k%2?"#eca868":"#ffd894");const L=_<0?0:Math.min(1,_/.8),F=320+(g-320)*Math.min(1,L*1.35),V=366-340*L;for(const k of x)if(k.up){if(_>=0&&Math.hypot(k.x-F,k.y-V)<42)for(const H of x)H.up&&H.y<=k.y&&Math.abs(H.x-k.x)<31+(k.y-H.y)*.78&&(H.up=!1,u++);k.up&&(a(k.x,k.y,14,"white"),o(k.x-6,k.y-21,12,16,"#fa4550"),a(k.x,k.y-22,8,"white"))}a(F,V,25,"#7d39de"),a(F+4,V-9,4,"#252243"),_>.88&&(_=-1,(d===2||u===10)&&(v=u===10?d===1?"Strike!":"Spare!":"Pins · "+u+"/10")),c("Pins "+u+" / 10     Wurf "+Math.min(2,d+(_<0?1:0))+"/2",32)}else if(t===1){o(223,55,194,88,"#f4fcff"),o(264,73,112,64,"#eb5b37"),o(271,80,98,57,"#292448");for(let F=0;F<9;F++)o(273+F*11,143,3,44,"#defafa");_<0&&(f=320+224*Math.sin(l*2.35));const L=_<0?0:_;a(f,356-1150*L+1190*L*L,26,"#ff862e"),o(f-25,354-1150*L+1190*L*L,50,4,"#632b21"),o(259,138,122,10,"#ff5124"),_>1&&(Math.abs(g-320)<41&&u++,_=-1,d===5&&(v="Treffer · "+u+"/5")),c("Treffer "+u+"     Würfe "+d+"/5",33)}else{o(89,0,462,420,"#2ae3dc"),o(95,0,450,420,"#232c45"),M+=v?0:y*(265+u*14);for(let L=-1;L<7;L++)for(const F of[245,395])o(F-3,L*80+M%80,6,40,"#9aaaca");M>535&&(M=0,u++,m=(m+1+Math.floor(Math.random()*2))%3,u>=15&&(v="Ziel erreicht!")),T(170+m*150,M-55,"#ff4767"),T(170+p*150,345,"#24ebea"),Math.abs(M-400)<90&&p===m&&(v="Crash · "+u+"/15"),c("Überholt "+u+" / 15",34)}if(v){o(62,155,516,114,"#10162aef"),c(v,201),c("Tippen für eine neue Runde",242);return}requestAnimationFrame(C)}requestAnimationFrame(C)}const Fy=new yi(.5,16,12),tu=new Gn(.5,1,16),eu=16759842,Fc=13952497,np=[16726153,16737586,16767288,3402129,2277372,8929278];function Oy(n,t){const e=(s,r,o,a,c,l,h)=>U(n,s,r,o,a,c,l,h,Fy),i=(s,r,o)=>{const a=new Ya(s.map(([c,l,h])=>new D(c,l,h)));return U(n,0,0,0,1,1,1,o,new Ol(a,14,r,7))};if(t){e(0,2.18,1.28,1.69,1.54,1.57,16774907),e(0,1.84,2.04,1.57,.82,1.05,16747969),U(n,0,3.15,1.2,.43,1.13,.43,eu,tu).rotation.x=.18,i(Array.from({length:44},(s,r)=>{const o=r/43,a=.222*(1-o);return[a*Math.cos(o*20),2.62+o*1.04,1.1+.19*o+a*Math.sin(o*20)]}),.031,16776170);for(const s of[-1,1]){e(s*.595,2.31,1.76,.39,.5,.32,3216217),e(s*.61,2.33,1.805,.33,.41,.32,4381695),e(s*.61,2.36,1.86,.238,.32,.26,1249842),e(s*.61,2.44,1.962,.083,.086,.073,at),e(s*.37,1.9,2.49,.14,.1,.064,9842794),e(s*.66,2.85,.94,.39,.86,.27,at).rotation.z=-s*.35,e(s*.66,2.86,1.035,.21,.56,.12,16735659).rotation.z=-s*.35;for(let r=0;r<6;r++){const o=1.38+r*.095;i([[s*1.067,o,1.65],[s*1.086,o+.04,.45],[s*1.08,o+.47,-.55],[s*1.08,o+.16,-1.62]],.055,np[r])}for(const r of[0,Math.PI/2])e(s*1.114,1.94,.26,.05,.44,.105,eu).rotation.x=r}for(let s=0;s<6;s++){const r=(s-2.5)*.167;i([[r,2.69,1.09],[r*.86,2.94,.28],[r,2.78,-.67],[r+.22,2.55,-1.3],[r-.06,2.28,-2],[r-.3,1.96,-2.62]],.123,np[s])}}else{e(0,1.97,2.32,1.34,1.16,.83,16772035),e(0,1.46,2.47,.94,.52,.52,Fc),e(0,1.55,2.67,.85,.31,.16,Ct),U(n,0,1.77,2.739,.19,.24,.08,Ct,tu);for(let r=-2;r<=2;r++)U(n,r*.15,1.61,2.75,.121,.155,.07,16772035),U(n,r*.15,1.43,2.74,.116,.115,.065,16772035);for(const r of[-1,1]){e(r*.289,2.01,2.628,.52,.42,.25,Ct).rotation.z=r*.32,e(r*.29,2.005,2.745,.29,.12,.064,16730893).rotation.z=r*.28,e(r*.29,2.008,2.777,.124,.082,.046,eu),e(r*.325,2.225,2.6,.69,.156,.23,16772035).rotation.z=r*.29,e(r*.512,1.779,2.48,.37,.31,.37,16772035),e(r*.91,1.47,2.38,.58,.48,.42,mt);for(let o=0;o<3;o++){const a=r*(.72+o*.206),c=1.59-.072*o;e(a,c,2.52,.194,.234,.235,Fc),i([[a,c,2.51],[a*1.07,c+.03,2.79],[a*1.09,c-.1,2.95]],.076,16772035),U(n,a*1.09,c-.23,2.91,.176,.39,.18,Fc,tu).rotation.x=Math.PI+.34,U(n,r*1.08,2.04,-.83-o*.29,.16,1.02+o*.16,.16,Fc,new xn(.5,.5,1,12)).rotation.x=-.19,e(r*1.08,2.546+o*.08,-.925-o*.305,.154,.052,.154,Ct)}for(let o=0;o<3;o++){const a=new Fl;a.moveTo(0,0),a.bezierCurveTo(.65,.47,.86,.04,1.6,.67),a.quadraticCurveTo(1.35,.27,1.18,.24),a.bezierCurveTo(1.96,.21,2.08,.61,3.46,.44),a.bezierCurveTo(2.42,.48,2.44,-.13,1.73,.02),a.quadraticCurveTo(2.06,-.17,2.52,-.23),a.bezierCurveTo(1.62,-.52,.89,-.21,0,0);const c=U(n,r*(1.105+.009*o),1.69,1.77,1-.21*o,.84-.23*o,1,[15017241,16741386,16764985][o],new qf(a));c.rotation.y=Math.PI/2,c.material=c.material.clone(),c.material.side=On}}}}const Ko=new D;function si(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ko.copy(t),Ko[i]=0,Ko.normalize();const l=.5*o/(o+a),h=1-Ko.angleTo(n)/c;return Math.sign(Ko[e])===1?h*l:a/(o+a)+l+l*(1-h)}class ih extends Vs{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new D,l=new D,h=new D(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new D,p=.5/o;for(let m=0,M=0;m<u.length;m+=3,M+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/g)){case 0:_.set(1,0,0),f[M+0]=si(_,l,"z","y",r,i),f[M+1]=1-si(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),f[M+0]=1-si(_,l,"z","y",r,i),f[M+1]=1-si(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),f[M+0]=1-si(_,l,"x","z",r,t),f[M+1]=si(_,l,"z","x",r,i);break;case 3:_.set(0,-1,0),f[M+0]=1-si(_,l,"x","z",r,t),f[M+1]=1-si(_,l,"z","x",r,i);break;case 4:_.set(0,0,1),f[M+0]=1-si(_,l,"x","y",r,t),f[M+1]=1-si(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),f[M+0]=si(_,l,"x","y",r,t),f[M+1]=1-si(_,l,"y","x",r,e);break}}static fromJSON(t){return new ih(t.width,t.height,t.depth,t.segments,t.radius)}}const _e=new ih(1,1,1,2,.14),Qi=new xn(.5,.5,1,24),an=11977164;function Ve(n,t=0,e=0,i=0){const s=new ee;return n.add(s),s.position.set(t,e,i),s}const yt=Ve(Xt),lr=2109510,Re=Ve(yt,0,.92,0);U(Re,0,.34,0,.51,.66,.31,lr,_e);U(Re,0,.48,0,.53,.15,.33,ce,_e);U(Re,0,.86,0,.41,.45,.43,at,_e);U(Re,0,.86,.077,.425,.19,.39,Ct,_e);U(Re,0,.88,0,.093,.45,.45,ce,_e);qt(Re,"MW",0,.29,-.16,.33,.13,W);const dd=[-1,1].map(n=>{const t=Ve(Re,n*.33,.56),e=Ve(yt,n*.145,.94),i=Ve(e,0,-.415);return U(t,0,-.18,0,.16,.43,.21,ce,_e),U(t,0,-.49,.07,.155,.31,.17,lr,_e).rotation.x=-.42,U(t,0,-.65,.15,.17,.18,.18,Ct,_e),U(e,0,-.2,0,.22,.46,.25,lr,_e),U(i,0,-.2,0,.2,.44,.215,lr,_e),U(i,0,-.43,.05,.22,.16,.34,Ct,_e),{arm:t,leg:e,knee:i,s:n}});function $1(n,t){Re.position.y=.92+Math.abs(Math.sin(n))*.05*t;for(const{arm:e,leg:i,knee:s,s:r}of dd)e.rotation.x=r*Math.sin(n)*.6*t,i.rotation.x=-e.rotation.x,s.rotation.x=Math.max(0,-r*Math.cos(n))*.85*t}const pi=new yi(.5,16,12),ff=new Gn(.5,1,16);function pd(n,t,e,i,s,r){const o=e>0,a=Ve(Xt,t,0,e),c=Ve(a),l=[],h=o?0:W,u=o?.88:.41,d=o?1.54:1.39,f=o?1.4:.91,g=o?1.49:.53;a.rotation.order="YXZ",a.rotation.y=h;const _=new vn({color:i,roughness:.24,metalness:.31}),p=(x,S,T,C,R,y,E=i)=>{const L=U(c,x,g+S,T,C,R,y,E,_e);return E===i&&(L.material=_),L};for(const x of[-1,1])p(x*1.14,.47,.86,.27,.15,.25,an),p(x*1.14,.47,.735,.216,.12,.04,je),p(x*.82,.04,-2.283,.39,.17,.08,16722234),p(x*.82,.082,-2.33,.33,.041,.018,16755840),p(x*.67,-.23,-2.26,.24,.15,.31,an);p(0,-.21,0,1.9,.32,4.36,Ct),p(0,.1,0,2.1,o?.72:.51,4.54);const m=[2,4,5,6,7,9,10,11,13,19].includes(r);if([2,4,5,9,13,19].includes(r)){const x=r===4?1.12:r===5?1.82:1.55,S=o?1.58:r===2?.82:1.17,T=r===4?.22:-.14;U(c,0,g+(o?.48:.31),T,x,S,2.77,je,pi),U(c,0,g+(o?.48:.31),T-.25,x+.04,S+.06,2.38,i,pi);for(const C of[-1,1])U(c,C*.92,g+.19,1.42,.51,o?.98:.71,1.97,i,pi),p(C*1.04,.22,-.43,.17,.42,1.37,s).rotation.x=.17}if(r===10||r===6){const x=_e.clone(),S=x.attributes.position;for(let T=0;T<S.count;T++){const C=S.getY(T)+.5;S.setX(T,S.getX(T)*(1-C*.23)),S.setZ(T,S.getZ(T)*(1-C*.52)-C*.085)}x.computeVertexNormals(),U(c,0,g+.66,r===6?-.78:-.15,1.94,r===6?1.05:.63,r===6?1.65:2.86,je,x),p(0,r===6?1.18:.97,r===6?-.94:-.39,1.56,.11,r===6?.87:1.45,s)}m||(p(0,.49,-.22,1.83,o?.88:r===2?.51:.66,2.13,je),p(0,o?.97:r===2?.77:.84,-.29,1.86,.13,1.94)),p(0,.05,2.27,1.15,.29,.12,Ct),p(0,-.19,2.29,2.08,.14,.15,mt);for(const x of[-1,1]){p(.76*x,.11,2.27,.45,.18,.09,16776144).material.emissive.setHex(16772533),p(.69*x,.08,-2.27,.63,.17,.1,15209250).material.emissive.setHex(10160136),p(.24*x,o?.47:.36,1.52,.23,.04,1.36,s),p(x*1.05,.08,0,.05,.13,4.12,s),m||(p(x*.87,.58,-1.15,.15,o?.8:.51,.19),p(x*.86,.55,.72,.11,o?.84:.46,.14).rotation.x=-.27),p(x,.48,.42,.3,.11,.21,Ct),p(.6*x,-.22,-2.32,.19,.19,.31,an),o?(p(.9*x,.56,-1.48,.18,1.22,.19,an),p(.9*x,1.14,-1.48,.2,.08,.2,Ct),p(.76*x,-.46,0,.16,.15,3.8,s)):(p(.73*x,.55,-1.91,.1,r===2?.84:.55,.12,mt),p(x*1.05,-.16,0,.14,.09,4,s));for(const S of[-1,1]){let T=function(R,y,E,L){U(C,x*R,0,0,y,E,y,L,Qi).rotation.z=W/2};const C=Ve(a,x*f,u,S*d);l.push(C),T(0,1.93*u,o?.86:.39,Ct),T(o?.44:.2,u*1.15,.045,mt),T(o?.47:.23,u*.92,.05,s),T(o?.5:.26,u*.52,.06,Ct);for(let R=0;R<20;R++){const y=R*W/10;o&&U(C,0,u*.95*Math.cos(y),u*.95*Math.sin(y),.92,.1,.18,2303275).rotation.set(y,.24*(R%2?1:-1),0),R%4===0&&(U(C,(o?.54:.3)*x,.33*u*Math.cos(y),.33*u*Math.sin(y),.04,u*.34,.08,an).rotation.x=y)}ke(C),o&&(p(x*.78,-.52,S*d,.21,.9,.21,s).rotation.z=x*.35,p(x,-.56,S*.86,.13,.12,1.9,an).rotation.x=S*.31)}o&&p(0,u-g,x*d,2.9,.22,.22,mt)}if(o||p(0,r===2?.98:.8,-1.95,2.42,.09,.46,s),r===3&&p(0,.46,1.25,.78,.28,.7,Ct),r===1)for(let x=-2;x<=2;x++)p(x*.32,1.16,.46,.26,.23,.19,16776144);const M=(x,S,T,C,R,y=0)=>{U(c,x,g+S,T,C*.39,C,C*.39,R,ff).rotation.z=y},v=(x,S,T,C)=>{for(const[R,y,E]of[[0,1,mt],[-.65,.85,an],[-.71,.66,s],[-.77,.38,at]]){const L=U(c,x,g+S,T+R*C,C*y,R===0?1.32*C:.1,C*y,E,Qi);L.rotation.x=W/2}};for(const x of[-1,1])switch(r){case 0:p(x*.94,.75,-1.34,.14,1.3,.16,Ct).rotation.x=.55,p(x*.8,.58,-1.84,.22,.35,.85,Ct);break;case 1:for(let S=0;S<4;S++)M(x*.98,.73,-1.8+S*.35,.7,s,-x*.55);break;case 2:p(x*1.04,.81,-1.86,.11,.62,.7,s).rotation.z=-x*.32;break;case 3:for(let S=0;S<3;S++)p(x*1.09,.22,-.92+S*.22,.12,.43,.09,Ct).rotation.x=-.44;break;case 4:v(x*1.08,.54,-1.54,.9),p(x*1.19,.97,-1.8,.1,1.06,.86,s).rotation.z=-x*.33;break;case 5:p(x*1.21,.42,-.57,.92,.16,2.38,s).rotation.set(.21,-x*.35,x*.28),p(x*.67,.51,1.72,.44,.16,1.55).rotation.x=.19;break;case 6:for(let S=0;S<4;S++)p(x*(.55+S*.12),.76,.98+S*.27,.17,.94,.18,an).rotation.z=-x*.5;p(x*1.13,.09,-.13,.2,.24,1.74,an);break;case 7:U(c,x*.67,g+.25,-1.56,1.24,1.34,1.6,s,pi),v(x*.7,.32,-1.99,.53);break;case 8:for(let S=0;S<2;S++)p(x*(.2+S*.4),.46,2.18,.35,.36,.25,16776144);p(x*.91,1.06,0,.09,.13,2.05,an);break;case 9:for(let S=0;S<6;S++)M(x*.87,.53,-2+S*.38,.86-S*.07,s,-x*.85);break;case 10:for(let S=0;S<6;S++)p(x*1.09,.13,-1.08+S*.38,.12,.49,.15,s).rotation.x=.54;v(x*.84,.47,-1.79,.54);break;case 11:U(c,x*.5,g+.7,-.53,.1,.1,.1,an,new Si(3.9,.7,6,20)),p(x*.52,.49,-.13,.59,.65,.3,Ct);break;case 12:p(x*1.08,1.06,.2,.96,.29,.37,at).rotation.z=x*.31,M(x*1.55,1.57,.2,1.05,at,-x*.28),p(x*.83,.14,2.43,.22,.87,.19,mt);break;case 13:for(let S=0;S<7;S++)M(x*1.05,.05,-.27+S*.36,.41,at,W);p(x*1.05,.43,1.58,.18,.21,.56,Ct).rotation.x=.33,p(x*1.29,.53,-1.74,1.04,.11,.95,s).rotation.y=-x*.58;break;case 14:p(x*.59,1.25,.25,.83,.3,.43,x>0?2124799:16719904);for(let S=0;S<6;S++)p(x*1.05,.81,-2+S*.19,.12,.86,.06,an);break;case 15:p(x*1.14,.28,2.25,.47,.54,.97,s).rotation.y=x*.39,M(x*.98,.36,2.73,.63,at,W);break;case 16:for(let S=0;S<4;S++)M(x*.68,1.03,-2+S*.29,1.5-S*.24,S%2?at:s,x*.31);break;case 17:p(x*.94,1.21,-.5,.1,.24,2.36,mt),p(x*.55,1.41,-.39,.83,.41,1.1,s),p(x*.91,.38,2.37,.17,1.16,.19,mt);break;case 18:for(let S=0;S<3;S++)p(x*.86,1.29,-1.67+S*.51,.17,1.61,.39,s).rotation.set(-.37,0,-x*.58);break;case 19:v(x*.89,1,-1.76,1.14),p(x*.89,.98,-.84,.49,.53,.9,mt)}switch(r){case 0:p(0,1.25,-1.05,2,.14,.15,Ct);break;case 3:p(0,.69,1.26,.83,.25,.53,an);break;case 6:p(0,.63,1.37,1,.57,1.2,Ct);break;case 7:U(c,0,g+.56,.15,1.91,1.58,2.3,je,pi);break;case 8:p(0,.99,-.07,1.23,.22,.68,s);break;case 9:for(let x=0;x<5;x++)M(0,1.12,-1+x*.35,1-x*.12,s);break;case 10:p(0,.41,1.44,1.97,.1,1.46,Ct).rotation.x=.13;break;case 11:p(0,.54,.68,1.85,.46,.12,je).rotation.x=-.35;break;case 12:p(0,.26,2.48,1.79,.17,.15,mt);break;case 13:M(0,1.52,-.65,1.51,s);break;case 14:p(0,.81,-1.57,2.06,1.08,1.4),p(0,1.44,-1.52,1.95,.16,1.54,at);break;case 15:for(let x=0;x<8;x++)p(0,.56+x*.29,-1.83-.46*Math.sin(x*.72),.39,.47,.47,x%2?s:Ct);M(0,2.39,-1.13,.94,s,W);break;case 16:p(0,.09,2.54,2.95,.89,.23,an).rotation.x=-.35;break;case 17:p(0,1.13,-.51,2.04,.14,2.42,mt);break;case 18:for(let x=0;x<3;x++)p(0,.49,1+x*.48,2.1,.07,.22,s);break;case 19:v(0,1.46,-1.63,.93)}if(r===28||r===29)Oy(c,r===28);else if(r>=20){for(const x of[-1,1])p(x*.83,1.22,-1.7,.1,.76,1,s).rotation.x=.4,r%2?v(x*.66,1,-1.9,.45):p(x*.97,.72,.26,.23,.19,3.8,s);r%4<2&&p(0,1.61,-1.85,2.4,.13,.65,s)}return qt(c,n,0,g+.1,-2.29,.71,.18,W),ke(c),{name:n,root:a,wheels:l,yaw:h,truck:o,r:u,radius:o?2.36:2.08,home:new D(t,0,e)}}const j1=[["TITAN",ce,Ct,25],["VORTEX",5846476,12648248,28],["PULSE",314843,16722032,40],["FURY",13506858,at,35],["JETSTREAM",3162589,16751127,44],["MANTA",51603,5514924,41],["HELLFIRE",16728112,16763682,38],["BUBBLE GUM",16737468,4520444,34],["DUST DEVIL",16759314,Ct,36],["DRAGON",3521381,16735010,39],["LASER",2630213,1370874,43],["SUNSET",14762370,16758304,37],["EL TORO",11148578,16758308,27],["REEF",1472718,8579836,29],["RESCUE",15738409,at,26],["SKORPION",3352128,16726173,28],["FROST",6327020,9175030,24],["SAFARI",3567686,16759848,27],["HORNET",16759817,Ct,30],["NOVA",6764252,4716287,32],["BISON",9983028,16763715,31],["VIPER",3305808,12451638,30],["TUNDRA",12904191,3373021,30],["RAVEN",3223628,15479791,33],["ORBIT",13465583,2293502,42],["BLITZ",16627734,2173235,46],["CORAL",15353661,16764330,38],["GECKO",6016309,862517,41],["PRISMA",16774655,16731054,29],["KRALLENKÖNIG",2169649,16735e3,30]],Ro=j1.map(([n,t,e,i],s)=>{const r=s<2||s>=12&&s<24||s===28||s===29,o=pd(n,s===1||s===3?-6:6,r?6:-6,t,e,s);return s>=4&&o.root.removeFromParent(),{...o,max:i,color:t,accent:e}}),Ni=Ro.slice(0,4),dl=document.createElement("canvas");dl.width=dl.height=128;const md=dl.getContext("2d"),sh=md.createRadialGradient(64,64,5,64,64,64);sh.addColorStop(0,"#000c");sh.addColorStop(.6,"#0008");sh.addColorStop(1,"#0000");md.fillStyle=sh;md.fillRect(0,0,128,128);const K1=new hn({map:new Ar(dl),transparent:!0,depthWrite:!1});for(const n of[yt,...Ro.map(t=>t.root)]){const t=new ue(new ti(n===yt?1.4:5,n===yt?1:6.4),K1);t.rotation.x=-W/2,t.position.y=n===yt?.022:.08,n.add(t)}function sa(n){$1(0,0);for(const{arm:t,leg:e,knee:i,s}of dd)e.position.x=s*(n?.31:.145),e.rotation.z=n?s*.38:0,e.rotation.x=n?-.75:0,i.rotation.x=n?1:0,t.rotation.x=n?-.84:0}function J1(n,t,e,i,s,r){const o=Ve(Xt,29+6*[0,1,3,2][n],0,-2.25),a=Ve(o),c=Ve(a,0,1.47,.53),l=16234291,h=2630187,u=6107166,d=new vn({color:e,roughness:.84,metalness:0}),f=(v,x,S,T,C,R,y,E)=>{const L=U(v,x,S,T,C,R,y,E,pi);return E===e&&(L.material=d),L};f(a,0,1.31,0,.84,.83,1.99,e),f(a,0,1.35,-.61,.85,.85,.91,e),f(a,0,1.56,0,.94,.46,.91,s),U(a,0,1.77,0,.72,.15,.62,u,_e),f(c,0,.33,.28,.52,1.32,.66,e).rotation.x=.49,f(c,0,.85,.58,.47,.52,.67,e),f(c,0,.72,.84,.37,.38,.72,e).rotation.x=.48,f(c,0,.58,1.1,.39,.33,.34,n?15318999:5515808),f(c,0,.64,1,.415,.375,.095,u).rotation.x=.4,(n===1||n===2)&&(U(c,0,1.28,.92,.17,.73,.17,l,ff).rotation.x=.52);for(let v=0;v<8;v++){const x=n?[i,s,r,16777215,r,s,i,r][v]:i;f(c,0,.15+v*.114,-.12+v*.071,.29,.45,.21,x).rotation.x=.28,f(a,(v%3-1)*.063,1.48-v*.12,-1-v*.047,.23,.49,.25,x).rotation.x=.32}const g=[],_=[];for(const v of[-1,1]){U(c,v*.15,1.17,.49,.15,.33,.15,e,ff).rotation.z=-v*.18;for(let x=0;x<4;x++){const S=[i,s,r,at][x];n?(f(c,v*.16,.18+x*.22,-.06+x*.098,.19,.53,.31,S).rotation.x=.44,U(a,v*.399,1.46,-.57-x*.084,.045,.12,.12,S,_e).rotation.x=.785):t==="Flocke"&&f(a,v*.378,1.4+x%2*.1,-.38-x*.13,.09,.15,.13,i)}f(c,v*.207,.907,.74,.087,.11,.11,Ct),f(c,v*.227,.924,.782,.028,.032,.03,at),f(c,v*.166,1.155,.548,.067,.135,.041,13142390),f(c,v*.113,.61,1.231,.055,.06,.053,h);for(const x of[-1,1]){const S=Ve(o,v*.245,1.35,x*.615),T=Ve(S,0,-.64,0);f(S,0,-.22,0,.31,.89,x<0?.46:.34,e),f(T,0,-.28,0,.155,.74,.18,e),f(T,0,-.49,0,.17,.25,.19,at),U(T,0,-.615,.035,.194,.17,.26,h,_e),g.push({leg:S,shin:T,s:v,t:x})}if(n>=2){const x=Ve(a,v*.35,1.55,.28);for(let S=0;S<10;S++){const T=f(x,v*(.42+.157*S),.03*S,-.56+S*.085,.44,.17,1.55-S*.045,[i,s,r,at,s][S%5]);T.rotation.y=-v*(.12+S*.088)}f(x,v*.87,.17,.09,1.8,.33,.64,i).rotation.z=v*.16,ke(x),_.push({wing:x,s:v})}}ke(c),ke(a);const p=new ue(new ti(2.2,3.2),K1);p.rotation.x=-W/2,p.position.y=.065,o.add(p);let m=0;function M(v,x,S){m+=v*(S?6:3+x*9),p.visible=!S,a.position.y=S?.065*Math.sin(m):.06*x*Math.abs(Math.sin(m)),c.rotation.x=.075*Math.cos(m)*x;for(const{leg:T,shin:C,s:R,t:y}of g){const E=Math.sin(m)*R*y;T.rotation.x=S?.4:.52*x*E,C.rotation.x=S?.62:Math.max(0,Math.cos(m)*R*y)*x*.67}for(const{wing:T,s:C}of _)T.scale.x=S?1:.48,T.rotation.z=C*(S?.56*Math.sin(m):.3),T.rotation.y=C*(S?0:1.26)}return M(0,0,!1),{name:t,root:o,animate:M,head:c,home:o.position.clone(),yaw:0,radius:1.49,canFly:n>=2}}const zy=[[0,"Karamell",12081961,4334377,15642195,16774352],[1,"Regenbogen",16775418,16721547,320506,16762402],[2,"Sternenwind",14281471,7823839,839660,16743111],[0,"Flocke",15656660,9071956,14591304,16777215],[0,"Mitternacht",2697280,1381925,7821720,13283839],[1,"Zuckerwatte",16750538,10367743,16775027,6750199],[1,"Meeresglanz",5237207,1334015,15547326,12975941],[1,"Sonnenfunke",16764230,16727334,16397749,7548415],[2,"Mondlicht",5849783,2748159,16735219,16770409],[2,"Morgenrot",16743796,16768563,15344782,9718781],[3,"Wolkenweiß",16776954,16107092,16772533,11460607],[3,"Gewitter",3290961,10520314,5676031,14011647],[3,"Koralle",16757147,11870296,16741972,16771714]],pl=zy.map(([n,t,e,i,s,r],o)=>{const a=J1(n,t,e,i,s,r);return o>=3&&a.root.removeFromParent(),{...a,index:n,color:e,accent:i}}),By=[...pl.slice(0,3),pl[10]];Xt.add(pl[10].root);function Zc(n,t,e,i){const s=new ee,r=Ve(s),o=Ve(s,0,2.88,0),a=Ve(s,.18,1.9,-3.56),c=(h,u,d,f,g,_,p=t)=>U(r,h,u,d,f,g,_,p,_e);s.position.set(-29,0,-5),U(r,0,1.41,.4,2.04,1.93,3.8,t,pi),U(r,0,1.56,1,1.98,1.6,2.84,je,pi),c(0,1.51,-1.96,.28,.33,3.42).rotation.x=.13,c(0,1.99,-3.48,.15,1.4,.58,e).rotation.x=-.25,c(0,1.64,-3,1.9,.12,.43,e),c(0,2.47,-.15,1.02,.37,1.92),c(0,2.66,0,.19,.52,.19,mt),c(0,1.66,2.29,.062,1.12,.08,mt).rotation.x=-.36,c(0,.84,1.81,.39,.2,.29,at);for(const h of[-1,1]){c(h*.67,1.57,1.98,.061,1.12,.08,mt).rotation.x=-.26,c(h*1.013,1.29,-.08,.054,.064,.24,an),c(h*.514,2.46,-.57,.045,.24,.71,mt);for(let u=0;u<4;u++)c(h*.542,2.46,-.8+u*.15,.028,.19,.04,an).rotation.x=.32;c(h*.92,1.69,-3,.12,.1,.24,h<0?16728116:3470483),c(h*.152,1.66,-3.39,.025,.13,.38,at).rotation.x=-.25,c(h*.92,.11,.31,.11,.16,3.14,mt),c(h*.92,.21,1.92,.11,.16,.51,mt).rotation.x=-.42;for(const u of[-1,1])c(h*.76,.45,.28+u*.83,.09,.91,.11,mt).rotation.z=h*.48;c(h*.946,1.42,.19,.09,1.08,1.24),c(h*.99,1.63,.19,.07,.56,.98,je),c(h*1.01,1.14,.24,.055,.15,1.26,e),i===0?(c(h*1.08,1,-.38,.05,.54,.17,at),c(h*1.08,1,-.38,.05,.17,.54,at)):i===1?(c(h*1.13,.97,-.38,1.15,.12,.66,e).rotation.z=h*.28,U(r,h*1.33,1.19,-.4,.52,.56,1.8,t,pi)):(U(r,h*.93,.24,.36,.53,.52,3.44,e,pi),c(h*.51,2.42,-.45,.42,.48,1.68,mt))}for(let h=0;h<3+i;h++){const u=Ve(o);u.rotation.y=h*2*W/(3+i),U(u,1.56,0,0,3.09,.045,.18,Ct),U(u,2.73,0,0,.066,.053,.188,at),U(u,3,0,0,.27,.055,.19,e)}for(let h=0;h<2;h++)U(a,0,0,0,.06,1.36,.1,Ct).rotation.x=h*W/2;c(0,2.58,-3.35,.17,.12,.36,at).rotation.x=-.25,c(0,1.62,-1.43,.68,.26,.12,mt);for(const h of[-1,1])c(h*.22,1.62,-1.51,.19,.16,.08,16729648),c(h*.146,1.65,-2.62,.02,.16,.27,e).rotation.x=.13;ke(r);function l(h,u,d){o.rotation.y+=h*(d?33:5),a.rotation.x+=h*(d?53:8)}return{root:s,home:s.position.clone(),yaw:0,name:n,color:t,accent:e,index:4,canFly:!0,radius:3.72,animate:l}}const Q1=[Zc("Lifeguard",15348518,at,0),Zc("Falke",2109264,3996916,1),Zc("Seestern",16756001,1663660,2)],fs=Zc("Bundeswehr · Adler",5793855,2700073,1);fs.root.position.set(-336,0,-300);fs.yaw=fs.root.rotation.y=W/2;fs.home.copy(fs.root.position);$c(fs.root,1.05,1.56,-.22);Xt.add(fs.root);const vr=[...By,Q1[0],fs];Xt.add(vr[4].root);function ky(n){const[t,e,i]=j1[[12,14,18][n]];return pd(t,6,6,e,i,[12,14,18][n])}function Fi(n){const t=n;return t.material=t.material.clone(),t.material.color}const rh=[Fi(Re.children[0])],tm=[],Hy=Fi(Re.children[1]);for(const{arm:n,leg:t,knee:e}of dd)rh.push(Fi(n.children[0]),Fi(n.children[1])),tm.push(Fi(t.children[1]),Fi(e.children[0]));for(const n of Re.children.slice(2,5))n.visible=!1;U(Re,0,.86,0,.43,.45,.44,16039054,_e);U(Re,0,.775,.222,.086,.016,.012,8731690,_e);for(const n of[-1,1])U(Re,n*.219,.844,0,.065,.114,.095,16039054,_e),U(Re,n*.092,.93,.221,.079,.016,.018,6831921,_e).rotation.z=.085*n,U(Re,n*.17,.326,-.158,.032,.5,.026,1518403,_e);U(Re,0,.308,-.175,.273,.236,.05,1321018,_e);qt(Re,"MW",0,.31,-.207,.236,.087,W);const gd=[];function ml(n,t,e,i,s,r){const o=U(Re,n,t,e,i,s,r,Ct,_e);return gd.push(Fi(o)),o}const Vy=ml(0,1.04,0,.47,.16,.48),ip=ml(0,.92,-.19,.47,.34,.17),Gy=[-1,1].map(n=>{U(Re,n*.092,.86,.22,.043,.063,.023,Ct,_e),U(Re,n*.087,.877,.234,.012,.014,.006,at);const t=ml(n*.275,.77,-.085,.14,.53,.18);t.rotation.z=n*.16;const e=ml(n*.204,.935,.111,.071,.18,.16),i=U(Re,n*.25,.965,-.085,.15,.07,.19,ce,_e);return{braid:t,bang:e,tie:i}}),em=U(Re,0,1.112,0,.521,.183,.522,lr,_e),nm=U(Re,0,1.054,.285,.526,.055,.26,lr,_e),df=U(Re,0,.615,-.117,.6,.24,.42,lr,_e),Wy=U(Re,0,1.128,.261,.125,.076,.013,at,_e),Xy=[-1,1].map(n=>U(Re,n*.075,.457,.175,.017,.19,.02,at));rh.push(...[em,nm,df].map(Fi));function qy(n,t,e,i,s){im.forEach((r,o)=>r.visible=e===4+o),sm.forEach((r,o)=>r.visible=s===3+o),rh.forEach(r=>r.setHex(i)),gd.forEach(r=>r.setHex(t)),tm.forEach(r=>r.setHex(s===2?i:2571349)),Hy.setHex(s===1?i:s===2?at:ce),em.visible=nm.visible=Wy.visible=e===0,df.visible=s===1,Xy.forEach(r=>r.visible=df.visible),ip.scale.y=e===1?.73:.34,ip.position.y=e===1?.72:.92,Vy.scale.x=n?.5:.47;for(const{braid:r,bang:o,tie:a}of Gy)r.visible=a.visible=e===2,o.scale.y=e===1?.64:n?.36:.15,o.position.y=1.02-o.scale.y/2,o.position.x=Math.sign(o.position.x)*(n?.229:.205)}function _d(n,t,e,i,s){const r=pd(n,t,e,i,at,s);return r.yaw=r.root.rotation.y=0,{...r,color:i,accent:at,max:38}}const Yy=_d("FLASH",450,-334,16738343,24),zs=_d("Polizei",-39,-198,1205716,3),Mi=_d("Feuerwehr",-26,-198,15020075,2),wi=6123848,fi=3424305,nu=10851431;function $c(n,t,e,i){for(const s of[-1,1]){for(const[r,o,a]of[[0,.21,at],[.014,.125,Ct]])U(n,s*(t+r),e,i,.025,o,.61,a),U(n,s*(t+r),e,i,.025,.61,o,a);[Ct,15218990,16763689].forEach((r,o)=>U(n,s*t,e+.1-o*.1,i-.65,.035,.1,.45,r))}}function iu(n,t,e,i){const s=Ve(Xt,e,0,i),r=Ve(s),o=[];s.userData.army=!0,s.rotation.y=W/2;const a=n===0,c=n===2,l=a?.43:c?.61:.52,h=(f,g,_,p,m,M,v=wi)=>U(r,f,g,_,p,m,M,v,_e),u=a?2:c?2.12:1.55,d=a?1.38:c?1.23:1;for(const f of[-1,1]){for(const g of[-1,1]){const _=Ve(s,f*d,l,g*u);o.push(_);for(const[p,m,M,v]of[[0,2*l,.55,Ct],[.29,l*1.35,.1,wi],[.35,l*.61,.07,fi]])U(_,f*p,0,0,m,M,m,v,Qi).rotation.z=W/2;if(!a)for(let p=0;p<14;p++){const m=p*W/7;U(_,0,l*Math.cos(m),l*Math.sin(m),.58,.075,.13,mt).rotation.x=m}ke(_)}if(h(f*.84,1,a?2.71:c?2.99:2.26,.39,.2,.13,16774333),h(f*.88,1,a?-2.71:c?-3:-2.26,.26,.17,.1,16725540),a){h(f*d,.5,0,.68,.86,4.7,Ct);for(let g=-3;g<=3;g++)U(r,f*1.69,.49,g*.57,.53,.1,.53,wi,Qi).rotation.z=W/2,U(r,f*1.76,.49,g*.57,.25,.08,.25,fi,Qi).rotation.z=W/2;for(let g=-11;g<=11;g++)h(f*d,.092,g*.215,.76,.14,.145,mt);for(let g=-3;g<=3;g++)h(f*1.53,1.06,g*.68,.55,.44,.66,[fi,wi,nu,wi][(g+3)%4])}else h(f*d,1.24,c?2.1:1.55,.65,.16,1.42,fi),h(f*(d+.17),2.02,c?2.4:1.01,.22,.38,.2,Ct),h(f*d,.75,0,.52,.15,1.52,mt)}if(a){h(0,1.02,0,2.85,.78,5.42),h(0,1.42,-.15,2.82,.38,4.42,fi),h(0,1.96,-.24,2.48,.89,2.85).rotation.y=.02,U(r,0,2.48,-.64,1,.22,1,fi,Qi),h(0,2.67,-.39,.51,.23,.27,je),h(-.93,2.97,-1.34,.04,1.61,.04,Ct);for(const[f,g,_,p]of[[2.55,.25,3.8,wi],[1.51,.49,1.24,fi],[4.26,.4,.6,fi],[4.57,.26,.035,Ct]])U(r,0,2,f,g,_,g,p,Qi).rotation.x=W/2;$c(r,1.275,1.99,0);for(let f=0;f<8;f++)h(0,1.435,-1.74-f*.11,1.8,.07,.07,Ct)}else{const f=c?2.57:2.1,g=c?3:2.25;h(0,1.1,0,f,.83,2*g),h(0,.68,g,f+.2,.22,.18,Ct),h(0,1.21,g,.99,.52,.11,Ct);for(let M=-3;M<=3;M++)h(M*.137,1.21,g+.075,.065,.46,.05,wi);const _=c?2.18:1.93,p=c?2:-.38,m=c?1.9:3.26;h(0,_,p,f-.19,c?1.25:.9,m,je),h(0,_+(c?.68:.49),p,f,.2,m+.14);for(const M of[-1,1]){for(const v of[-1,0,1])h(M*(f/2-.07),_,p+v*(m/2-.06),.16,c?1.26:.96,.16);h(M*(f/2-.03),1.31,p,.14,.59,m-.25,fi)}if(c){h(0,2.12,-1.03,2.68,1.85,3.85,wi);for(let M=0;M<6;M++)h(0,2.19,-2.81+M*.71,2.75,1.79,.1,fi);h(0,2.02,-2.99,2.19,1.67,.09,fi),$c(r,1.36,2.18,-.34)}else U(r,0,1.62,-2.26,1.04,.39,1.04,Ct,Qi).rotation.x=W/2,U(r,0,1.62,-2.47,.65,.08,.65,wi,Qi).rotation.x=W/2,h(0,2.51,-.61,1.92,.1,2.25,mt),h(0,2.71,-.89,1.54,.35,1.41,nu),$c(r,1.1,1.25,.28)}return ke(r),{name:t,root:s,wheels:o,yaw:W/2,truck:a||c,r:l,radius:a||c?3.14:2.38,home:s.position.clone(),color:wi,accent:nu,max:a?17:c?25:37}}const Zy=[iu(0,"Panzer",-306,-243),iu(1,"Geländewagen",-306,-255),iu(2,"Transport-LKW",-306,-231)],Fa=[Yy,zs,Mi,...Zy];for(const n of[Mi,zs]){const t=n.root,e=n===Mi;if(e){U(t,0,1.72,-.67,2.1,1.95,2.96,13182504);for(const i of[-1,1]){U(t,i*1.06,1.7,-.7,.06,1.46,2.44,an);for(let s=0;s<7;s++)U(t,i*1.1,1.1+s*.2,-.7,.04,.034,2.4,mt);U(t,i*.4,2.8,-.25,.1,.1,3.8,at)}for(let i=0;i<11;i++)U(t,0,2.8,-2+i*.34,.8,.08,.08,at);U(t,0,1.77,1.26,2,1.62,1.03,15546927),U(t,0,2.05,1.8,1.9,.8,.08,je)}for(const i of[-1,1]){U(t,i*1.12,1,0,.05,.38,3.7,e?16771584:at),qt(t,e?"112":"POLIZEI",i*1.16,1.05,0,1.76,.36,i*W/2);const s=U(t,i*.58,e?2.83:1.88,e?1.26:0,.74,.3,.44,2255850);s.name=i===1?"right":"left",s.material=new hn({color:2112175})}}const xd=Ve(Xt),ma=new Map,$y=new ih(1,1,1,1,.13);function su(n,t,e,i,s,r){const o=Ro[n].root;o.updateMatrixWorld(!0);const a=new pe().makeRotationY(s).scale(new D(r,r,r)).setPosition(t,e,i).multiply(o.matrixWorld.clone().invert());o.traverseVisible(c=>{if(!(c instanceof ue)||c.material.map||!c.material.color)return;const l=c.geometry===_e?$y:c.geometry;ma.has(l)||ma.set(l,[]);const h=a.clone().multiply(c.matrixWorld);for(let u=0;u<(c instanceof ki?c.count:1);u++){const d=new pe;c instanceof ki&&c.getMatrixAt(u,d),ma.get(l).push([h.clone().multiply(d),c.material.color])}})}let jy=0;for(const n of[-1,1])for(let t=-2;t<=2;t++)su([2,4,28,9,6,5,7,29,8,11][jy++],n*13.35,20.23,t*4.65,-n*1.35,.68),su(15+t+(n>0?5:0),t*4.5,20.25,n*13.5,n>0?W:0,.56),su([3,24,10,25,26][t+2],t*4.5,22.7,n*16.65,(n>0?W:0)+.25,.56);const Ky=new vn({roughness:.29,metalness:.28});for(const[n,t]of ma){const e=new ki(n,Ky,t.length);t.forEach(([i,s],r)=>{e.setMatrixAt(r,i),e.setColorAt(r,s)}),xd.add(e)}ma.clear();function Jy(n){xd.visible=n.y>8&&Math.hypot(n.x,n.z)<100}xd.visible=!1;const im=Array.from({length:10},()=>Ve(Re)),sm=Array.from({length:10},()=>Ve(Re));function xi(n,t,e,i,s,r,o,a=0){const c=U(im[n],t,e,i,s,r,o,Ct,pi);gd.push(Fi(c)),c.rotation.z=a}xi(0,0,1.22,-.09,.36,.33,.36);xi(1,0,1.09,-.29,.21,.23,.22);xi(1,0,.81,-.32,.19,.59,.19,-.22);for(let n=0;n<7;n++){const t=n*W/6;xi(2,.258*Math.cos(t),.97+.19*Math.sin(t),.01,.22,.21,.49),xi(3,0,1.15,-.21+n*.07,.134,.21+.08*Math.sin(t),.14),xi(4,.26+.058*Math.sin(n*2),1-n*.081,.05,.15,.16,.17)}xi(5,-.05,1.06,.165,.54,.2,.24,.31);for(const n of[-1,1]){xi(6,n*.23,1.145,-.05,.26,.27,.25),xi(7,n*.231,.869,0,.143,.54,.44);for(let t=0;t<4;t++)xi(8,n*(.055+.06*t),1.1,.08,.113,.28-t*.026,.37,-n*.145*t);for(let t=0;t<5;t++)xi(9,n*(.225+.032*Math.sin(2*t)),.96-.098*t,-.045,.168,.22,.33)}function Je(n,t,e,i,s,r,o,a,c=0){const l=U(sm[n],t,e,i,s,r,o,a??at,_e);a===void 0&&rh.push(Fi(l)),l.rotation.z=c}for(let n=0;n<10;n++)Je(n,0,.343,0,.548,.645,.362);for(const n of[-1,1])Je(0,n*.188,.38,.187,.12,.58,.04,Ct),Je(1,n*.112,.56,.206,.07,.29,.042,at,-n*.9),Je(2,n*.185,.445,.203,.13,.43,.048,16763682),Je(3,n*.263,.563,0,.245,.21,.448,mt,-n*.28),Je(4,n*.15,.36,.197,.16,.17,.04,9659191),Je(5,n*.16,.28,.198,.085,.61,.038,at),Je(6,n*.13,.5,.195,.11,.44,.037,Ct),Je(7,n*.13,.53,.2,.1,.41,.035,1582137,-n*.54),Je(8,n*.218,.06,.02,.22,.39,.39,void 0,n*.26),Je(9,n*.16,.48,.2,.27,.12,.05,ce,n*.48);Je(0,0,.36,.21,.034,.6,.03,an);Je(1,0,.035,0,.59,.21,.392);Je(2,0,.22,.211,.56,.09,.04,at);Je(3,0,.4,.195,.27,.28,.055,3988974,.785);Je(4,0,.649,0,.63,.128,.47,14042155);Je(5,0,.14,.22,.557,.085,.03,Ct);Je(6,0,.253,.22,.42,.31,.045,2505043);Je(7,0,.56,.224,.082,.23,.04,16725044);Je(8,0,.203,0,.579,.088,.4,16764744);Je(9,0,.685,0,.6,.096,.43,1651785);const rm=["auto","v8","marine","rotor","pony","whinny","f1"],oh=new Map;let Bn,Cs=0,pf="city",mf="";const gl=document.getElementById("sound");function ah(){const n=document.hidden||!document.getElementById("portal").hidden,t=pf+Cs+n;if(mf!==t){mf=t;for(const[e,i]of oh){const s=!n&&Cs===0&&pf===e?.53:0;i.gain.gain.setTargetAtTime(s,i.gain.context.currentTime,e==="skid"||Cs!==0||n?.035:.48)}}}async function Qy(n,t){const e=await fetch("./audio/"+t+".mp3");if(!e.ok)throw Error(t);const i=await n.decodeAudioData(await e.arrayBuffer()),s=n.createBufferSource(),r=n.createGain();r.gain.value=0,s.buffer=i,s.loop=!0,s.connect(r).connect(n.destination),t!=="whinny"&&s.start(),oh.set(t,{source:s,gain:r}),mf="",ah()}function om(){if(!window.AudioContext){gl.hidden=!0;return}if(!Bn){const n=Bn=new AudioContext;for(const t of["city","skid","metal","ride",...rm])Qy(n,t).catch(()=>{gl.title="Ton konnte nicht vollständig geladen werden"})}Bn.resume().catch(()=>{})}document.addEventListener("visibilitychange",()=>{document.hidden?Bn?.suspend():Bn&&Cs!==2&&Bn.resume().catch(()=>{}),ah()});function tS(n,t,e){ah();const i=oh.get("skid");if(!i)return;const s=i.gain.context.currentTime;i.gain.gain.setTargetAtTime(Cs===2||e||document.hidden?0:t*.65,s,.055),i.source.playbackRate.setTargetAtTime(.87+.25*t,s,.08)}let sp=0;function eS(n,t,e,i){if(!Bn)return;const s=Bn.currentTime;for(const r of rm){const o=oh.get(r);if(!o)continue;const a=Cs!==2&&!e&&!document.hidden;if(r==="whinny"){if(a&&i&&s>sp){sp=s+12+Math.random()*22;const l=Bn.createBufferSource();l.buffer=o.source.buffer,l.connect(o.gain),l.start()}o.gain.gain.setTargetAtTime(a&&i?.34:0,s,.08);continue}const c=r==="pony"?.52+Math.abs(t)*.062:r==="rotor"?1:.66+Math.min(.94,Math.abs(t)/(r==="f1"?48:33));o.source.playbackRate.setTargetAtTime(c,s,.15),o.gain.gain.setTargetAtTime(a&&n===r&&(r!=="pony"||Math.abs(t)>.45)?.41:0,s,.08)}}const _l=document.getElementById("radio");gl.onclick=()=>_l.hidden=!_l.hidden;["1 · City-Action","2 · Offroad-Metal","3 · Reitmusik","Nur Effekte","Ton aus"].forEach((n,t)=>{const e=document.createElement("button");e.textContent=n,_l.append(e),e.onclick=()=>{Cs=t<3?0:t-2,t<3&&(pf=["city","metal","ride"][t]),_l.hidden=!0,gl.textContent=t<3?"♫ Radio "+(t+1):n,om(),ah()}});let Jo;function am(n){if(!Bn)return;if(n&&!Jo){const e=Bn.createOscillator(),i=Bn.createGain();i.gain.value=0,e.type="triangle",e.connect(i).connect(Bn.destination),e.start(),Jo={tone:e,level:i}}if(!Jo)return;const t=Bn.currentTime;Jo.tone.frequency.value=Math.floor(t*2)%2?440:585,Jo.level.gain.setTargetAtTime(n&&!document.hidden&&Cs!==2?.18:0,t,.03)}const Bs=n=>document.getElementById(n),No=document.createElement("div");No.id="response";No.innerHTML='<div id="dispatch"></div><button id="beacon">Blaulicht</button><button id="horn">Martinshorn</button><button id="help"></button>';Bs("roadHud").append(No);No.hidden=!0;const Gs=new ee,ks=new ee,es=new ee,ws=new ee;Xt.add(Gs,ws);Gs.add(ks,es);U(ks,0,.7,0,4,1.1,2,15905059);U(ks,.36,1.52,0,2.1,.8,1.78,3490659);U(ks,-1.62,1.56,0,1.14,.12,2,16748050).rotation.z=.88;for(const n of[-1,1])for(const t of[-1,1])U(ks,n*1.35,.46,t*.98,.75,.75,.3,1185830,new xn(.5,.5,1,14).rotateX(Math.PI/2));for(let n=0;n<5;n++)U(ks,n*1.8-3.6,.6,2,.75,1.2,.75,16737587,new Gn(.5,1,10)),U(ks,n*1.8-3.6,.52,2,.47,.21,.47,16777215);for(let n=0;n<17;n++){const t=U(es,Math.sin(n*8)*3,0,Math.cos(n*23)*1.5,1.7,1,1.7,16748312,new Gn(.65,1,7));t.material=new hn({color:[16736294,16756244,16768312][n%3]})}for(let n=0;n<40;n++)U(ws,0,0,0,.38,.38,.38,n%3?3788031:11534335,new Za(.5));const ch=new ee;Gs.add(ch);U(ch,0,8,0,2,3,2,16760118,new Gn(.5,1,8).rotateZ(Math.PI));for(let n=0;n<4;n++)qt(ch,"EINSATZ",Math.sin(n*Math.PI/2)*1.6,10,Math.cos(n*Math.PI/2)*1.6,5.6,1,n*Math.PI/2);let oo,Ps=!1,hr=!1,uo=!1,no=0,ga=!1;const Oa=Gs.position;function nS(){return Gs.visible?[Oa.x,Oa.z]:void 0}function vd(){Gs.visible=ws.visible=!1,No.hidden=!0,oo=void 0,Ps=hr=uo=ga=!1,no=0,am(!1);for(const n of[Mi,zs])cm(n,!1)}function cm(n,t){for(const e of["left","right"]){const i=n.root.getObjectByName(e);i.material.color.setHex(t&&performance.now()%440<220==(e==="left")?6486783:1653180),i.scale.y=t?.46:.3}}vd();function iS(n){vd(),oo=n,Ps=!0,Gs.visible=!0;const[t,e]=[[-125,-150],[75,-270],[-175,-350],[125,-430],[25,-110],[175,-550]][Math.floor(Math.random()*6)];Oa.set(t,0,e-5),es.visible=n===Mi,ks.visible=!es.visible}Bs("beacon").onclick=()=>Ps=!Ps;Bs("horn").onclick=()=>hr=!hr;Bs("help").onclick=()=>{ga||(uo=!0)};function sS(n,t){const e=n===Mi||n===zs;No.hidden=!e||t,am(e&&hr&&!t);for(const i of[Mi,zs])cm(i,i===n&&Ps);Bs("beacon").classList.toggle("on",Ps),Bs("horn").classList.toggle("on",hr),e||(Ps=hr=!1,uo=!1,ws.visible=!1)}function rS(n,t,e){if(!oo&&t!==Mi&&t!==zs)return;const i=performance.now()/1e3;ws.visible=!1;const s=Bs("dispatch"),r=Bs("help");if(r.hidden=!0,s.textContent=ga?"Einsatz geschafft!":oo?"Anderes Einsatzfahrzeug benötigt":"Freie Fahrt · Aufträge in der Leitstelle",!oo||ga||(ch.position.y=Math.sin(i*3)*.65,es.children.forEach((d,f)=>{d.scale.y=(4+2*Math.sin(f+i*6))*(1-no),d.position.y=d.scale.y/2}),t!==oo))return;const o=t.root.position,a=Oa.x-o.x,c=Oa.z-o.z,l=Math.hypot(a,c),h=["↑","↖","←","↙","↓","↘","→","↗"][Fe.euclideanModulo(Math.round((Math.atan2(a,c)-t.yaw)*4/Math.PI),8)],u=es.visible?"Brand":"Unfall";if(s.textContent=u+" · "+h+" "+Math.round(l)+" m"+(l<19?" · Anhalten":""),l>=19||Math.abs(e)>1){uo=!1;return}r.hidden=!1,r.textContent=uo?Math.floor(no*100)+" %":es.visible?"Wasser marsch!":"Unfallhilfe",uo&&(s.textContent=es.visible?"Lösche Brand …":"Sichere Unfallstelle …",no=Math.min(1,no+n/3),es.visible&&(ws.visible=!0,ws.children.forEach((d,f)=>{const g=(i*1.72+f/40)%1;d.position.set(o.x+a*g,2.9+g*7-g*g*9,o.z+c*g+g*.36*Math.sin(16*i+f))})),no>=1&&(ga=!0,Gs.visible=ws.visible=!1,r.hidden=!0,Ps=hr=!1,s.textContent="Einsatz geschafft!"))}const lm='meta[name="game-version"]',za=document.querySelector(lm).content,_a=document.querySelector("#checkUpdate"),hm=document.querySelector("#updateNotice"),rp=document.querySelector("#updateText"),xl=document.querySelector("#installUpdate"),vl=document.querySelector("#later");_a.textContent=za+" · Nach Updates suchen";let jc="",um="",Kc=0;const fo=new URL(location.href),fm=fo.searchParams.get("mwUpdate");fm&&(fo.searchParams.delete("mwUpdate"),history.replaceState(history.state,"",fo));function ra(n,t=!1){if(rp.textContent=n,n.includes("Monster Wheels")){const e=new Image;e.src="./monster-wheels.webp",e.alt="Monster Wheels",e.className="wordmark";const[i,s]=n.split("Monster Wheels");rp.replaceChildren(i,e,s)}hm.hidden=!1,xl.hidden=!t,vl.textContent=t?"Später":"OK"}fm===za&&ra("Update installiert · Monster Wheels "+za);function oS(n){if(!/^\d+\.\d+\.\d+$/.test(n))return!1;const t=n.split(".").map(Number),e=za.split(".").map(Number);return(t[0]-e[0]||t[1]-e[1]||t[2]-e[2])>0}async function Pr(n=!1,t=!1){if(_a.disabled||!n&&(document.hidden||Date.now()-Kc<3e4))return;Kc=Date.now(),_a.disabled=xl.disabled=vl.disabled=!0,n&&ra(t?"Update wird vorbereitet …":"Suche nach Updates …");const e=new AbortController,i=setTimeout(()=>e.abort(),9e3);try{const s=new URL("./index.html",fo);s.searchParams.set("check",String(Kc));const r=await fetch(s,{cache:"no-store",signal:e.signal});if(!r.ok)throw Error();const o=new DOMParser().parseFromString(await r.text(),"text/html"),a=o.querySelector(lm)?.content;if(!a||!/^\d+\.\d+\.\d+$/.test(a))throw Error();if(!oS(a)){n&&ra("Monster Wheels "+za+" ist aktuell.");return}if(t&&a===jc){const c=Array.from(o.querySelectorAll("script[type=module][src],link[rel=stylesheet]"));if(!c.length)throw Error();await Promise.all(c.map(async l=>{const h=new URL(l.getAttribute("src")||l.getAttribute("href"),s);if(h.origin!==location.origin)throw Error();const u=await fetch(h,{signal:e.signal});if(!u.ok||u.headers.get("content-type")?.includes("text/html"))throw Error();await u.arrayBuffer()})),fo.searchParams.set("mwUpdate",a),location.replace(fo.href);return}jc=a,(n||a!==um)&&ra("Update "+a+" verfügbar. Beim Installieren startet das Spiel neu.",!0)}catch{n&&ra("Update gerade nicht erreichbar. Du kannst weiterspielen und es später erneut versuchen.",!!jc)}finally{clearTimeout(i),_a.disabled=xl.disabled=vl.disabled=!1}}vl.onclick=()=>{hm.hidden=!0,um=jc};_a.onclick=()=>Pr(!0);xl.onclick=()=>Pr(!0,!0);window.addEventListener("online",()=>{Kc=0,Pr()});document.addEventListener("visibilitychange",()=>Pr());window.addEventListener("pageshow",()=>Pr());setInterval(()=>Pr(),6e4);Pr();const Ba=1800,Fo=new Qe,ka=new Ln(new Float32Array(Ba*12),3).setUsage(Uf),po=new Ln(new Float32Array(Ba*16),4).setUsage(Uf);Fo.setAttribute("position",ka);Fo.setAttribute("color",po);const dm=[];for(let n=0;n<Ba*4;n+=4)dm.push(n,n+1,n+2,n+1,n+2,n+3);Fo.setIndex(dm);Fo.setDrawRange(0,0);const pm=new ue(Fo,new hn({vertexColors:!0,transparent:!0,side:On,depthWrite:!1}));pm.frustumCulled=!1;Xt.add(pm);let ru=0,Jc=0;const ou=[new D,new D];let io=!1,mo=0;function Ja(){mo=0,io=!1}function aS(n,t,e,i){if(!i||e<6)return Ja(),0;const s=Fe.smoothstep(e,7,23)*t;return mo=Fe.damp(mo,s,s===0?9:6,n),mo*.31}function cS(n,t,e){const i=Math.abs(mo);if(i<.12){io=!1;return}const s=Math.cos(t),r=Math.sin(t);io&&Math.hypot(ou[0].x-n.x,ou[0].z-n.z)>6&&(io=!1);for(let o=0;o<2;o++){const a=e[o*2].position,c=n.x+s*a.x+r*a.z,l=n.z-r*a.x+s*a.z,h=ou[o];if(io){const u=Math.hypot(c-h.x,l-h.z);if(u<.16)continue;const d=.16*(l-h.z)/u,f=.16*(h.x-c)/u,g=ru*4;for(let _=0;_<4;_++){const p=_%2?1:-1;ka.setXYZ(g+_,(_<2?h.x:c)+p*d,.048,(_<2?h.z:l)+p*f),po.setXYZW(g+_,.009,.009,.012,.12+i*.65)}ru=(ru+1)%Ba,Jc=Math.min(Jc+1,Ba),Fo.setDrawRange(0,Jc*6),ka.needsUpdate=po.needsUpdate=!0}h.set(c,0,l)}io=!0}function lS(n,t){let e=0;for(let i=0;i<Jc*4;i+=4){if(!po.getW(i))continue;const s=ka.getX(i)-n,r=ka.getZ(i)-t;if(!(s*s+r*r>10.24)){for(let o=0;o<4;o++)po.setW(i+o,0);e++}}return e&&(po.needsUpdate=!0),e}const hS=new yi(1,14,10),au=new Gn(1,1,6);function ze(n,t,e,i,s,r,o,a,c=hS){return U(n,t,e,i,s,r,o,a,c)}const xa=1316377,op=16772308;function uS(n,t){const e=new ee,i=new ee,s=new ee;e.add(i),i.add(s),Xt.add(e);const r=n?[7439507,9018020,5399410][t%3]:[12482880,10310697,12814670][t%3],o=n?13292759:13736543,a=[];if(ze(i,0,.53,0,.52,.52,n?1.18:.82,r),ze(i,0,.39,.2,.48,.38,.72,o),n){ze(i,0,.43,-.82,.35,.32,.78,r),ze(i,0,.78,.62,.44,.61,.45,r).rotation.x=.36;for(let l=0;l<12;l++){const h=l*2.4;ze(i,.43*Math.sin(h),.53+.47*Math.cos(h),.55*Math.cos(l*4),.081,.065,.115,5399665)}}s.position.set(0,n?1.12:.94,.77),ze(s,0,0,0,.42,.4,.46,r),ze(s,0,-.08,.32,.36,.28,.3,n?o:8406819);for(const l of[-1,1]){if(!n)ze(s,.26*l,.33,-.12,.112,.14,.08,5648412),ze(s,.26*l,.35,-.06,.072,.089,.036,14850938),ze(s,.12*l,-.04,.595,.05,.038,.03,xa);else{ze(s,.125*l,-.093,.51,.167,.137,.135,op);for(let h=0;h<3;h++)ze(s,.31*l,-.08-h*.046,.58,.24,.009,.012,op).rotation.z=l*(.18-h*.18)}ze(s,.296*l,.092,.298,.078,.082,.077,xa),ze(s,.299*l,.12,.362,.024,.024,.019,16777215);for(const h of[-1,1]){const u=n?ze(e,l*(h===1?.59:.17),.16,h===1?.22:-1.55,.18,.09,.46,r):ze(e,l*.305,.245,h*.48,.139,.275,.14,6501400);u.rotation.y=l*(n?-.55:.04),a.push(u)}}n&&ze(s,0,.013,.62,.092,.066,.059,xa),ke(s),ke(i);const c=(n?1.07:.96)*(t%4===2?.76:1);return e.scale.setScalar(c),{group:e,body:i,head:s,limbs:a,seal:n}}function fS(){const n=new ee,t=new ee;Xt.add(n),n.add(t),t.position.z=-1.24;const e=3362665;ze(n,0,0,.15,.61,.62,2.1,e),ze(n,0,-.23,.42,.57,.45,1.81,13885664),ze(n,0,.88,-.15,.12,1.25,.55,e,au).rotation.x=-.33,ze(t,0,0,-.63,.32,.33,1.18,e);for(const i of[-1,1]){ze(t,0,i*.31,-1.62,.105,1.32,.37,e,au).rotation.x=i>0?-.56:W+.56,ze(n,i*.83,.04,.16,.24,1.63,.51,e,au).rotation.z=-i*1.35,ze(n,i*.362,.125,1.72,.071,.071,.086,xa);for(let s=0;s<3;s++)ze(n,i*.543,.04,.84+s*.125,.034,.21,.023,xa)}return ke(n),ke(t),{g:n,tail:t}}const Md=(n,t)=>new D(rs.x+t*Math.sin(n),0,rs.z+t*Math.cos(n));function dS(n,t){for(let e=0;e<160;e++){const i=n+(e%2?1:-1)*Math.ceil(e/2)*.003;let s=!0;for(let r=0;r<200;r++){const o=r*W/100,a=i+.009*Math.sin(o),c=(t+14)*.5*we(Math.cos(o)*1.24,-1,1)+(t-14)*.5;if(c<0)continue;const l=Md(a,Us(a)+c);if(l.z>894||ss(l.x,l.z,1.2,1.1)){s=!1;break}}if(s)return i}return n}const pS=[3.09,3.24,2.82,3.48,2.31,2.08,1.41,1.29,.19,-.24,-1.1,-1.24,-2.05,-2.24].map((n,t)=>{const e=dS(n,t<4?5:21);return{...uS(t%2===1,t),angle:e,limit:t<4?5:21}}),mS=Array.from({length:6},fS);function ap(n,t){const e=t*(.048+n*.002)+n*1.08+W;return Md(e,Us(e)*(.79+.073*Math.sin(3*e+n)))}let cu=0,lu=0;function mm(n,t){const e=t.z>246;pS.forEach(({group:i,head:s,body:r,limbs:o,seal:a,angle:c,limit:l},h)=>{if(!e){i.visible=!1;return}const u=n*(.104+.006*(h%4))+h*1.87,d=we(Math.cos(u)*1.24,-1,1),f=(l+14)*.5*d+(l-14)*.5,g=c+.009*Math.sin(u),_=Md(g,Us(g)+f);i.visible=_.distanceToSquared(t)<155**2,i.position.copy(_),i.rotation.y=c+Math.atan2(.115*Math.cos(u),-Math.sin(u));const p=Fe.smoothstep(-f,0,2.5),m=n*(a?4:8)+h,M=1-Fe.smoothstep(Math.abs(d),.9,1);i.position.y=p*(-.61+.048*Math.sin(n*3+h))+(a?-.085:.024)*(1-p)+M*.039*Math.sin(m),s.rotation.y=.27*Math.sin(n*1.48+h),s.rotation.x=(a?-.15:.24)+.17*Math.sin(n*1.84+h),r.rotation.x=a?.1*Math.sin(m)*M:0,o.forEach((v,x)=>{v.rotation.x=M*(x===0||x===3?1:-1)*.52*Math.sin(m),a&&(v.rotation.y=(x<2?1:-1)*(.51+.32*Math.sin(m)))})}),e&&n>cu+2&&(lu=(lu+1+Math.floor(Math.random()*5))%6,cu=n+3+Math.random()*7),mS.forEach(({g:i,tail:s},r)=>{if(!e){i.visible=!1;return}const o=ap(r,n),a=ap(r,n+.05).sub(o);i.visible=o.distanceToSquared(t)<210**2,i.position.copy(o),i.position.y=-.19+.105*Math.sin(n*2+r),i.rotation.y=Math.atan2(a.x,a.z);const c=we((n-cu)/1.7,0,1);i.rotation.x=0,r===lu&&c>0&&c<1&&(i.position.y+=18*c*(1-c),i.rotation.x=.93*(2*c-1)*Math.min(1,12*c,12*(1-c))),s.rotation.y=.44*Math.sin(n*5+r),i.rotation.z=.07*Math.cos(n*3+r)})}const Ai=new ki(new qa(1),new vn({color:16777215}),120);Xt.add(Ai);Ai.frustumCulled=!1;Ai.count=0;const Ss=[],Oc=new Ke;let cp=0;function gS(n,t,e){const i=Math.min(.09,n-cp);if(cp=n,t&&Math.abs(e)>2){t.root.updateMatrixWorld(!0);for(const s of t.wheels){const r=s.getWorldPosition(new D);if(pr(r.x,r.z)<.055||t.root.position.y>re(r.x,r.z)+1.2)continue;r.y=re(r.x,r.z)+.32;const o=Math.sign(s.position.x);for(let a=0;a<Math.ceil(i*46)&&Ss.length<120;a++){const c=new D(o*(1+Math.random()*4),1.2+Math.random()*Math.min(5,Math.abs(e)*.35),-e*(.08+Math.random()*.24)).applyQuaternion(t.root.quaternion);Ss.push({p:r.clone(),v:c,age:0,blue:f1(r.x,r.z),size:.045+Math.random()*.115})}}}for(let s=Ss.length-1;s>=0;s--){const r=Ss[s];r.age+=i,r.v.y-=16*i,r.p.addScaledVector(r.v,i),(r.age>.83||r.p.y<re(r.p.x,r.p.z))&&Ss.splice(s,1)}Ss.forEach((s,r)=>{Oc.position.copy(s.p),Oc.scale.set(s.size,s.size*1.32,s.size),Oc.updateMatrix(),Ai.setMatrixAt(r,Oc.matrix),Ai.setColorAt(r,new Kt(s.blue?8775423:6829591))}),Ai.instanceColor&&(Ai.instanceColor.needsUpdate=!0),Ai.count=Ss.length,Ai.visible=!!Ss.length,Ai.instanceMatrix.needsUpdate=!0}const ur=Array.from({length:144},(n,t)=>new ot(t%9*50-200,Math.floor(t/9)*40-630)),Ml=ur.map((n,t)=>[t-9,t+9,t-1,t+1].filter(e=>ur[e]&&ur[e].distanceTo(n)<=50)),lp=new Map,gf=new Map;let yl=0;const _f=(n,t)=>n*144+t;function _S(){const n=Ml.map(i=>i.slice()),t=[0],e=[];for(;t.length;){const i=t[t.length-1],s=t[t.length-2],r=n[i];if(!r.length){e.push(t.pop());continue}const o=r.indexOf(i+i-s),a=r.findIndex(c=>c!==s);t.push(r.splice(Math.max(0,o>=0?o:a),1)[0])}return e.pop(),e}const rr=_S();function hp(n,t){const e=ur[t].clone().sub(ur[n]).normalize();return{dir:e,side:new ot(-e.y,e.x).multiplyScalar(2.85)}}function gm(n,t,e){const i=hp(n,t),s=hp(t,e),r=ur[t],o=ur[n].clone().add(i.side).addScaledVector(i.dir,9),a=r.clone().add(i.side).addScaledVector(i.dir,-9),c=r.clone().add(s.side).addScaledVector(s.dir,9),l=new Gf(a,a.clone().addScaledVector(i.dir,5),c.clone().addScaledVector(s.dir,-5),c);l.arcLengthDivisions=16;const h=a.distanceTo(o);return{start:o,dir:i.dir,turn:l,road:h,length:h+l.getLength()}}const Sl=[];function _m(n,t){let e=1/0,i=n;for(const s of Ml[t]){if(s===n)continue;const r=_f(t,s),a=Sl.filter(c=>c.a===t&&c.b===s||c.b===t&&c.c===s).length*6+Math.max(0,8-(yl-(lp.get(r)??-10)))+Math.random()*3+(gf.get(r)??0)*.24;a<e&&(e=a,i=s)}return lp.set(_f(t,i),yl),i}function xS(n,t,e){const i=e>=24?(e-24)*rr.length/2:-1,s=i>=0?rr[i]:(e*53+29)%144,r=i>=0?rr[i+1]:Ml[s][e%Ml[s].length],o=i>=0?rr[i+2]:_m(s,r),a=[];if(i>=0){U(n,0,1.7,-.85,2.1,1.85,2.7,16029460),U(n,0,2.7,-.85,2.13,.14,2.73,13885662),qt(n,"CITY CLEAN",0,1.78,-2.23,1.86,.52,Math.PI),U(n,0,2.32,1.4,.4,.42,.4,16759581);for(const c of[-1,1]){const l=new ee;n.add(l),l.position.set(c*1.25,.18,2),a.push(l),U(n,c*1.08,1.52,-.96,.08,.42,2.45,15988702),U(l,0,.2,0,1.95,.28,1.95,14714649,new xn(.42,.5,1,16));for(let h=0;h<8;h++)U(l,.92*Math.cos(h*Math.PI/4),0,.92*Math.sin(h*Math.PI/4),.38,.29,.38,h%2?1581101:5397862)}}Sl.push({g:n,light:t,a:s,b:r,c:o,index:i,brush:a,leg:gm(s,r,o),dist:5+e%13,pace:i>=0?7:e===23?16:9+e%5,offset:0,delay:0,clean:0})}const Qr=new ot,zc=new ot;function vS(n,t,e,i){yl+=n;let s=!1;for(const r of Sl){let o=r.leg;const a=r.dist>=o.road-.35&&r.dist<=o.road,c=Sl.some(_=>_!==r&&(_.a===r.a&&_.b===r.b&&_.dist>r.dist&&_.dist-r.dist<6.7||a&&(_.b===r.b&&_.dist>_.leg.road||_.a===r.b&&_.b===r.c&&_.dist<7)));if(r.delay=Math.max(0,r.delay-n),!c&&!r.delay&&(r.dist+=n*(r.dist>=o.road&&r.c-r.b!==r.b-r.a?Math.min(r.pace,7):r.pace)),r.dist>=o.length){r.dist-=o.length;const _=_f(r.a,r.b);gf.set(_,(gf.get(_)??0)+1),r.a=r.b,r.b=r.c,r.index>=0?(r.index=(r.index+1)%rr.length,r.c=rr[(r.index+2)%rr.length]):r.c=_m(r.a,r.b),r.leg=o=gm(r.a,r.b,r.c)}if(r.dist<=o.road)Qr.copy(o.start).addScaledVector(o.dir,r.dist),zc.copy(o.dir);else{const _=(r.dist-o.road)/(o.length-o.road);o.turn.getPointAt(_,Qr),o.turn.getTangentAt(_,zc)}const l=zc.x,h=zc.y;r.offset*=Math.exp(-n*2);const u=t.x-Qr.x-h*r.offset,d=t.z-Qr.y+l*r.offset,f=u*h-d*l,g=u*l+d*h;if(e&&t.y<2.8&&Math.abs(f)<2.44&&Math.abs(g)<4.4){const _=2.44-Math.abs(f),p=4.4-Math.abs(g),m=_<p?_*Math.sign(f||1):0,M=_>=p?p*Math.sign(g||1):0,v=t.x+(m*h+M*l)*.45,x=t.z+(-m*l+M*h)*.45,S=i(v,x,2.35);S&&(t.x=v,t.z=x),r.offset=Fe.clamp(r.offset-m*(S?.55:1),-2.6,2.6),r.dist=Fe.clamp(r.dist-M*(S?.55:1),0,o.length-.001),r.delay=.32,s=!0}r.g.position.set(Qr.x+h*r.offset,0,Qr.y-l*r.offset),r.g.rotation.y=Math.atan2(l,h)-r.offset*.065,r.index>=0&&(r.brush.forEach((_,p)=>_.rotation.y+=n*(p?11:-11)),(r.clean-=n)<=0&&(lS(r.g.position.x+l*2,r.g.position.z+h*2),r.clean=.09)),r.light.forEach((_,p)=>{_.material.emissive.setHex(Math.floor(yl*6)%2===p?1085439:0),_.material.emissiveIntensity=4})}return s}const MS=[0,1,2].map(ky),{lap:yS,route:SS}=us;let up=0;function ES(n,t,e,i){up+=n*18,MS.forEach((s,r)=>{let[o,a,c]=SS(up+yS*r/3+9);const l=t.x-o,h=t.z-a,u=l*Math.cos(c)-h*Math.sin(c),d=l*Math.sin(c)+h*Math.cos(c),f=Math.max(0,1-Math.abs(d)/16)*Math.max(0,1-Math.abs(u)/5.5),g=!e&&t.y<10?(u>0?-1:1)*5.5*f:0;o+=Math.cos(c)*g,a-=Math.sin(c)*g;const _=Math.abs(o)<8&&Math.abs(c)<.35&&a>67?Math.max(0,3.6+.27*(a-67)-.034*(a-67)**2):0,p=Math.max(re(o,a),_),m=s.root.userData.push??=new ot;m.multiplyScalar(Math.exp(-n*2));const M=new ot(t.x-o-m.x,t.z-a-m.y),v=M.length();e&&v<4.35&&Math.abs(t.y-p)<2&&(M.normalize().multiplyScalar(Math.min(.16,(4.35-v)*.48)),m.sub(M),i(t.x+M.x,t.z+M.y,2.4)&&(t.x+=M.x,t.z+=M.y)),s.root.position.set(o+m.x,p,a+m.y);const x=_>0?.27-.068*(a-67):(re(o+Math.sin(c),a+Math.cos(c))-re(o-Math.sin(c),a-Math.cos(c)))*.5;s.root.rotation.set(-Math.atan(x),c,Math.atan((re(o+Math.cos(c),a-Math.sin(c))-re(o-Math.cos(c),a+Math.sin(c)))*.5),"YXZ");for(const S of s.wheels)S.rotation.x+=n*18/s.r})}const oa=48,fp=[16729258,16764470,3407871,10844927].map((n,t)=>{const e=new ti(1,1,1,oa-1),i=new Float32Array(oa*6);for(let r=0;r<oa*2;r++)new Kt(n).multiplyScalar((1-Math.floor(r/2)/oa)**1.4).toArray(i,3*r);e.setAttribute("color",new Ln(i,3));const s=new ue(e,new hn({vertexColors:!0,transparent:!0,side:On,depthWrite:!1,blending:Qc}));return s.visible=!1,s.frustumCulled=!1,Xt.add(s),s});let Bc=0,kc=0;function yd(n,t,e=0){if(!t){kc=Bc=0;for(const i of fp)i.visible=!1;return}Bc+=n,!(Bc<.022)&&(Bc%=.022,kc=Math.min(oa,kc+1),fp.forEach((i,s)=>{const r=i.geometry.attributes.position,o=r.array;o.copyWithin(6,0,o.length-6);for(let a=0;a<2;a++){const c=(s-1.5)*.117+(a-.5)*.15;r.setXYZ(a,t.x-1.33*Math.sin(e)+c*Math.cos(e),t.y+1.23+c*.38,t.z-1.33*Math.cos(e)-c*Math.sin(e))}r.needsUpdate=!0,i.geometry.setDrawRange(0,(kc-1)*6),i.visible=!0}))}const Sd=[];function xm(){const n=new ee;return Xt.add(n),n}for(let n=0;n<26;n++){const t=n>=20&&n<=22,e=n>=16&&n<20,i=n===23,s=n%3===0,r=xm(),o=t?14165281:e?1204176:i?6422321:[13453657,6790587,14911267,3236937][n%4],a=(l,h,u,d,f,g,_)=>U(r,l,h,u,d,f,g,_);a(0,.68,0,2,.81,4.35,o),a(0,1.31,-.23,1.83,s||t?1:.69,i?1:s||t?3:2.41,2572633),i||a(0,s||t?1.83:1.69,-.23,1.91,.12,s||t?3:2.44,o);const c=[];for(const l of[-1,1]){for(const h of[-1,1])U(r,l*.95,.42,h*1.41,.4,.83,.83,1645603,new xn(.5,.5,1,10).rotateZ(W/2));if(a(l*.65,.78,2.2,.46,.21,.08,16776363),t||e){a(l*1.02,.92,0,.08,.3,3.8,15204179),qt(r,t?"FEUERWEHR":"POLIZEI",l*1.06,1.1,0,2.6,.47,l*W/2);const h=a(l*.48,2.05,.74,.58,.25,.42,1465305);t&&(h.position.y=2.78),h.material=h.material.clone(),c.push(h)}if(t){a(0,1.66,-.81,2,1.65,2.68,o),a(l*1.01,1.71,-.81,.06,1,2.2,11188158),a(l*.4,2.56,0,.1,.1,4,11583178);for(let h=0;h<9;h++)a(0,2.54,h*.44-1.8,.82,.1,.09,16777215)}if(i){a(l*1.25,1.44,-1.34,.23,1.6,2,9583816).rotation.z=-l*.63,a(l*.22,2.17,.29,.39,.29,.15,195327),a(l*.49,1.28,1.99,.23,.22,.21,16726302);for(let h=0;h<4;h++)a(l*(.15+h*.11),2.64,-.17,.24,.63,.53,16777215).rotation.z=-l*.25*h}}if(i){a(0,1.56,0,.86,.81,.62,16777215),a(0,2.14,-.08,.82,.76,.66,16759938),a(0,1.07,1.74,1.44,.68,1.63,o),a(0,.89,2.5,1.27,.13,.22,2569280);for(let l=0;l<8;l++)a(0,1+l*.14,-2-l*.25,.74-l*.07,.51,.55,o),a(0,1.35+l*.14,-2-l*.25,.24,.35,.29,16736529)}if(ke(r),n===22){r.position.set(-75,0,-198.5);continue}xS(r,n===20?c:[],n)}function vm(n){const t=xm(),e=n?4543280:15620223;U(t,0,1.08,0,.48,.66,.33,e),U(t,0,1.61,0,.39,.45,.39,15907458),U(t,0,1.85,0,.46,.16,.45,n?e:6305314),U(t,0,1.68,-.22,.42,n?.12:.62,.17,n?e:6305314),n&&U(t,0,1.81,0,.66,.07,.63,e);const i=[],s=[];for(const r of[-1,1])i.push(U(t,r*.31,1.18,.18,.15,.65,.16,e)),s.push(U(t,r*.14,.41,0,.21,.8,.23,2572117)),U(t,r*.095,1.65,.2,.045,.05,.02,2106155);return{g:t,arms:i,legs:s}}for(let n=0;n<6;n++){const t=J1(0,"",[11494188,15459545,4404010][n%3],3678240,16499538,16514542),e=n<3?27:58,i=66+n%3*6,s=n%3===0?vm(!1):null;s&&(s.g.position.set(i+1.1,0,e+2),s.g.rotation.y=-W/2,U(s.g,0,1.24,.62,.18,.16,.34,16749602)),Sd.push((r,o)=>{const a=r*.32+n,c=s?0:Math.sin(a);t.root.position.set(i+1.4*c,0,e+6*c),t.root.rotation.y=s?0:.22+W*(1-Math.tanh(6*Math.cos(a)))/2,t.animate(o,s?0:Math.abs(Math.cos(a))*.45,!1),t.head.rotation.x=s?.34+.12*Math.sin(r*2):.89*Math.pow(c,8),s?.arms.forEach((l,h)=>l.rotation.x=-1.38+.35*Math.sin(3*r+h))})}const hu=vm(!0);Sd.push(n=>{const t=n*.22;hu.g.position.set(87+Math.sin(t)*4,0,116+Math.cos(t)*1.5),hu.g.rotation.y=Math.atan2(4*Math.cos(t),-1.5*Math.sin(t)),hu.legs.forEach((e,i)=>e.rotation.x=.35*Math.sin(4*n+i*W))});let dp=0;function bS(n){dp+=n;for(const t of Sd)t(dp,n)}const pp=[Ro.filter(n=>!n.truck),Ro.filter(n=>n.truck),pl,Q1],Ri=n=>document.getElementById(n),uu=Ri("showroom"),Qo=Ri("turntable"),ta=Ri("list");function wS(n,t){const e=new Xa,i=new Fn(36,1,.1,80);e.background=new Kt(1055788);const s=new To(16773080,2.4),r=new To(11922175,3);s.position.set(4,8,5),r.position.set(-5,3,-4),e.add(s,r,new zl(16775935,9018048,2.1));const o=new ue(new xn(3.38,3.55,.21,64),new vn({color:3426657}));o.position.y=-.12;const a=new ue(new Si(3.31,.04,8,80),new hn);a.rotation.x=Math.PI/2,e.add(o,a);let c=1,l=!1,h=0,u=0;const d=[0,0,0,0],f=()=>pp[u][d[u]];function g(M){d[u]=M,c=.98;const v=f();a.material.color.setHex(v.accent),Ri("modelName").textContent=v.name,Ri("detail").textContent="index"in v?["Pferd · Reiten","Einhorn · Zauberflug","Alihorn · Reiten & Fliegen","Pegasus · Reiten & Fliegen","Hubschrauber · 115 km/h"][v.index]:(v.truck?"Monstertruck":"Stadtflitzer")+" · "+Math.round(v.max*3.6)+" km/h",Ri("choose").textContent="index"in v?v.index===4?"Einsteigen  ›":"Losreiten  ›":"Losfahren  ›",Array.from(ta.children).forEach((x,S)=>x.setAttribute("aria-pressed",String(M===S)))}function _(M){u=M,uu.hidden=!1,document.body.classList.add("selecting"),Array.from(Ri("tabs").children).forEach((v,x)=>v.setAttribute("aria-pressed",String(x===M))),ta.dataset.tab=String(M),ta.replaceChildren(),pp[M].forEach((v,x)=>{const S=document.createElement("button"),T=document.createElement("span"),C=R=>"#"+R.toString(16).padStart(6,"0");if(T.style.background="linear-gradient(115deg,"+C(v.color)+" 56%,"+C(v.accent)+" 57%)",v.name==="PRISMA"&&(T.style.background="linear-gradient(120deg,#ff3a8b,#ffdd25,#22edc0,#795aff)"),S.append(T,v.name),"index"in v){const R=document.createElement("small");R.textContent=["Pferd","Einhorn","Alihorn","Pegasus","Hubschrauber"][v.index],S.append(R)}S.onclick=()=>g(x),ta.append(S)}),g(d[M]),ta.scrollTop=0}function p(){uu.hidden=!0,document.body.classList.remove("selecting"),l=!1}Array.from(Ri("tabs").children).forEach((M,v)=>M.addEventListener("click",()=>_(v))),Ri("cancel").onclick=p,Ri("choose").onclick=()=>{p(),t(f())},Qo.onpointerdown=M=>{l=!0,h=M.clientX,Qo.setPointerCapture(M.pointerId)},Qo.onpointermove=M=>{l&&(c+=(M.clientX-h)*.015,h=M.clientX)},Qo.onlostpointercapture=()=>l=!1;function m(M){const v=f(),x=v.root,S=Qo.getBoundingClientRect(),T=x.parent,C=x.position.clone(),R=x.rotation.clone(),y=yt.visible;yt.visible=!1,e.add(x),x.position.set(0,0,0),l||(c+=M*.32),x.rotation.set(0,c,0);const E="index"in v,L=E?1.54:v.truck?1.66:1;i.aspect=S.width/S.height,i.updateProjectionMatrix();const F=E&&v.index===4?Math.max(10,14/i.aspect):Math.max(E?7:v.truck?9:7.1,(E?7.4:10.4)/i.aspect);i.position.set(0,L+.26*F,F),i.lookAt(0,L,0),n.setViewport(S.x,innerHeight-S.bottom,S.width,S.height),n.render(e,i),n.setViewport(0,0,innerWidth,innerHeight),x.removeFromParent(),T?.add(x),x.position.copy(C),x.rotation.copy(R),yt.visible=y}return{show:_,close:p,render:m,get open(){return!uu.hidden}}}const{route:Ci,lap:Ts}=Ao,TS=(n,t)=>Ao.nearest(n,t,!0),Pn=new ee;Xt.add(Pn);const AS=3291460,xf=15021365,go=16118504,ai=1254201,fu=Math.ceil(Ts/3.5),Mm=[];for(let n=0;n<fu;n++){const t=n*Ts/fu,e=(n+1)*Ts/fu,[i,s]=Ci(t),[r,o]=Ci(t,-12.6),[a,c]=Ci(t,12.6),[l,h]=Ci(e,-12.6),[u,d]=Ci(e,12.6);Mm.push(r,.026,o,l,.026,h,a,.026,c,a,.026,c,l,.026,h,u,.026,d);for(const f of[-1,1])for(const g of[11,13]){if(f===1&&i>420&&s>-460&&s<-316)continue;const[_,p]=Ci(t,f*g),[m,M]=Ci(e,f*g),v=g===11;U(Pn,(_+m)/2,v?.048:.52,(p+M)/2,v?1.4:.48,v?.042:1,Math.hypot(_-m,p-M)+.14,v?n%2?go:xf:n%6?ai:xf).rotation.y=Math.atan2(m-_,M-p)}}const Ed=new Qe;Ed.setAttribute("position",new fe(Mm,3));Ed.computeVertexNormals();const ym=new ue(Ed,new vn({color:AS,side:On,roughness:.87}));ym.receiveShadow=!0;Xt.add(ym);U(Pn,443,.01,-390,20,.02,132,6581882);for(let n=0;n<20;n++)for(let t=0;t<2;t++)U(Pn,415.5+n,.045,-350+t,1,.05,1,(n+t)%2?go:ai);for(const n of[413,437])U(Pn,n,3.8,-350,.6,7.6,.6,ai);U(Pn,425,7,-350,25,2,.75,ai);for(const n of[0,W])qt(Pn,"NORDRING   •   START / ZIEL",425,7,-350+.4*Math.cos(n),21,1.7,n);for(let n=0;n<6;n++){const t=-441+n*12;U(Pn,455,2.4,t,1,4.8,11,ai),U(Pn,451,4.8,t,10,.4,12,n%2?xf:go),U(Pn,451,2.4,t-5.8,9,4.8,.24,ai),qt(Pn,"BOX 0"+(n+1),446,4.5,t,7,1,-W/2)}U(Pn,448,.75,-429,1.3,1.5,2.6,ai);U(Pn,448,2,-429,.32,1.45,3.1,54988);qt(Pn,"RENNEN",447.8,2,-429,2.9,1,-W/2);ke(Pn);const bd=[16725033,442792,2515711,16751891,13446399,15331317,16533652,7400726,16768019,5267573];function RS(n){const t=new ee,e=bd[n],i=[],s=(r,o,a,c,l,h,u)=>U(t,r,o,a,c,l,h,u);s(0,.29,0,1.36,.2,4.5,ai),s(0,.52,-.65,1.13,.53,2.66,e),s(0,.47,1.25,.47,.35,2.2,e),s(0,.25,2.22,2.18,.15,.55,ai),s(0,.87,-1.15,.52,.73,1.06,e),s(0,1.1,-2.05,2,.22,.52,e),s(0,.78,-2,.23,.7,.12,ai),U(t,0,.94,0,.29,.32,.29,go,new yi(1,12,9)),s(0,.98,.2,.47,.13,.19,ai);for(const r of[-1,1]){s(r*.69,.51,-.26,.42,.46,1.45,e),s(r*.73,.76,-.28,.19,.04,1.12,go),s(r*.98,.4,2.24,.09,.38,.72,e);for(const o of[-1,1]){s(r*.61,.38,o*1.49,.89,.11,.21,ai);const a=U(t,r*1.02,.405,o*1.49,.46,.81,.81,1119516,new xn(.5,.5,1,16).rotateZ(W/2)),c=new ee;c.position.copy(a.position),t.add(c),c.add(a),a.position.set(0,0,0),i.push(c),U(t,r*1.26,.405,o*1.49,.06,.47,.47,9805226,new xn(.5,.5,1,14).rotateZ(W/2))}}return qt(t,"MW  "+(n+1),0,1.11,-2.32,1.66,.25,W),t.visible=!1,Xt.add(t),{root:t,wheels:i,yaw:0,r:.405,truck:!1,radius:1.75,home:new D(443,0,-429),color:e,accent:go,max:54,name:"Formel "+(n+1)}}const Ha=bd.map((n,t)=>RS(t));for(let n=0;n<6;n++){const t=Ha[n].root.clone();t.visible=!0,t.position.set(451,0,-441+n*12),t.rotation.y=-W/2,Xt.add(t)}let wd=[];const Rt={phase:"",time:0,s:0,laps:1,rank:1,elapsed:0,car:Ha[0]};function Sm(){Ha.forEach(n=>n.root.visible=!1),document.getElementById("celebrate")?.remove(),Rt.phase="",wd=[]}function CS(n,t){Sm(),Object.assign(Rt,{phase:"pit",time:0,s:0,laps:t?3:1,rank:1,elapsed:0,car:Ha[n]});const e=Rt.car;if(e.root.visible=!0,e.root.position.copy(e.home),e.yaw=0,e.root.rotation.set(0,0,0,"YXZ"),t)for(let i=0;i<3;i++){const s=Ha[(n+i+1)%10],r=i%2?-4:4,o=-7-i*7;s.root.visible=!0,s.root.position.set(425+r,0,-350+o),s.root.rotation.set(0,0,0),wd.push({car:s,s:o,lane:r,offset:0,pace:21+i*2})}return e}function PS(n){const t=Rt.car;if(Rt.phase==="finish"){Rt.elapsed+=n;return}if(Rt.time+=n,Rt.phase==="pit"){const e=Math.min(1,Rt.time/5),i=e*e*(3-2*e);t.root.position.set(443-18*i,0,-429+79*e),t.root.rotation.y=t.yaw=Math.atan2(-108*e*(1-e),79),t.wheels.forEach(s=>s.rotation.x+=n*39),e===1&&(Rt.time=0,Rt.phase="count")}else Rt.phase==="count"&&Rt.time>=3&&(Rt.phase="go",Rt.time=0)}function LS(n){const t=Rt.car.root.position;Rt.time+=n;const e=TS(t.x,t.z),i=Fe.euclideanModulo(e-Rt.s+Ts/2,Ts)-Ts/2;Rt.s+=i;const s=Ts*Rt.laps,r=Rt.s>=s&&i>0?we((s-Rt.s+i)/i,0,1):1;Rt.rank=1;for(const o of wd){const a=Ci(o.s+25)[2]-Ci(o.s)[2],c=o.pace/(1+.85*Math.abs(Math.sin(a/2)));if(o.s<s&&(o.s+=n*c*r),(o.s>=s||o.s>Rt.s)&&Rt.rank++,o.s>=s){o.car.root.visible=!1;continue}o.offset*=Math.exp(-n*1.8);const[l,h,u]=Ci(o.s,o.lane+o.offset),d=o.car.root;d.position.set(l,0,h),d.rotation.y=u,o.car.wheels.forEach(_=>_.rotation.x+=c*n/.405);const f=(l-t.x)*Math.cos(u)-(h-t.z)*Math.sin(u),g=(l-t.x)*Math.sin(u)+(h-t.z)*Math.cos(u);if(Rt.s<s&&Math.abs(g)<4.6&&Math.abs(f)<2.65){const _=(f<0?-1:1)*Math.min(.36,(2.65-Math.abs(f))*.56);o.offset=we(o.offset+_,-10-o.lane,10-o.lane);const p=t.x-_*Math.cos(u),m=t.z+_*Math.sin(u);Em(p,m)&&(t.x=p,t.z=m)}}Rt.s>=s&&(Rt.phase="finish",Rt.time-=n*(1-r),Rt.laps===3&&Rt.rank===1&&DS())}function DS(){const n=document.createElement("div");n.id="celebrate",n.setAttribute("aria-hidden","true"),n.innerHTML='<div class="flag"><span></span></div>';for(let t=0;t<145;t++){const e=document.createElement("i");e.style.cssText="left:"+Math.random()*100+"%;background:hsl("+Math.random()*360+" 100% 63%);animation-duration:"+(1.3+Math.random()*1.8)+"s;animation-delay:"+-Math.random()*2+"s",n.append(e)}document.body.append(n)}function Em(n,t){return Ao.nearest(n,t)<11.2}function IS(){const n=Rt.time.toFixed(3).replace(".",",")+" s";return Rt.phase==="pit"?"Zur Startlinie …":Rt.phase==="count"?String(Math.ceil(3-Rt.time)):Rt.phase==="finish"?(Rt.laps===1?"Zeit":Rt.rank===1?"Gewonnen! · Platz 1":"Platz "+Rt.rank)+" · "+n:Rt.time<.9?"LOS!":"Runde "+Math.max(1,1+Math.floor(Rt.s/Ts))+"/"+Rt.laps+(Rt.laps===3?" · Platz "+Rt.rank+"/4":"")+" · "+n}function US(n,t){const e=nS(),i=a=>a.samples.filter((c,l)=>!(l%2)).map(c=>c.x.toFixed(1)+","+c.z.toFixed(1)).join(" ");function s(a,c,l,h="#ffbd51",u=!1){return`<circle cx="${a}" cy="${c}" r="8" fill="${h}" stroke="#0a1a2a" stroke-width="3"/><text x="${a+(u?-14:14)}" y="${c+8}" text-anchor="${u?"end":"start"}">${l}</text>`}let r="";for(let a=-200;a<=200;a+=50)r+="M"+a+" -650V-15";for(let a=-630;a<0;a+=40)r+="M-200 "+a+"H200";const o=Array.from({length:160},(a,c)=>{const l=c*Math.PI/80;return[140+Math.sin(l)*Us(l),706+Math.cos(l)*Us(l)].join(",")}).join(" ");return`<svg class="atlas" role="img" aria-label="${t?"Stadt und Nordring mit Zufahrt":"Offroad, Wald und Bergsee"}" viewBox="${t?"-530 -680 1015 745":"-245 -30 730 940"}">
 <rect x="-230" y="-653" width="690" height="1553" fill="#204039" rx="14"/>
 <rect x="-225" y="-650" width="450" height="666" fill="#20354b"/>
 <path d="${r}" stroke="#52657a" stroke-width="10"/>
 <polygon points="${i(Ao)}" stroke="#f4f4ea" stroke-width="17" stroke-linejoin="round" fill="none"/>
 <polygon points="${i(Ao)}" stroke="#ec6239" stroke-width="6" stroke-dasharray="14 12" fill="none"/>
 <path d="M0 0V-70H444V-429" stroke="#22e8ee" stroke-width="10" stroke-linejoin="round" fill="none"/>
 <path d="M122 -83l19 13 -19 13M431 -226l13 -19 13 19" fill="none" stroke="white" stroke-width="7"/>
 <polygon points="${i(us)}" fill="none" stroke="#d8934a" stroke-width="17" stroke-linejoin="round"/>
 <polygon points="${o}" fill="#207fa7" stroke="#e9c895" stroke-width="7"/>
 <g font-size="26" fill="white" font-weight="800" stroke="#102435" stroke-width="6" paint-order="stroke">
 ${s(0,0,"Garage")}${t?`
 <rect x="-505" y="-413" width="275" height="285" fill="#204039" stroke="none"/>
 <path d="M-275 -261V-165H-475V-375H-275V-279" fill="#627951" stroke="#bbc695" stroke-width="5"/>
 <path d="M-461 -342H-287" stroke="#34404d" stroke-width="26"/>
 <path d="M-461 -342H-287" stroke="white" stroke-dasharray="9 7" stroke-width="3"/>
 <path d="M0 -270H-307" stroke="#cdf987" stroke-width="9"/>
 ${s(-275,-270,"Militärbasis","#c2f577",!0)}
 ${s(444,-429,"Boxengasse","#21eced",!0)}
 <text x="270" y="-624">Nordring</text>
 ${s(-25,-330,"WKST")}${s(25,-50,"Gruselhaus")}
 ${s(-75,-210,"Feuerwehr","#ffbd51",!0)}${s(-33,-210,"Leitstelle","#53eaff")}${s(83,-170,"Spielhalle","#ff47cf",!0)}${s(75,-490,"Polizei")}
 ${s(125,-170,"Mode")}${s(-25,-410,"Labor")}
 ${Uo.map(([a,c],l)=>s(a,c,"Imbiss "+(l+1),"#ff8238")).join("")}`:`
 ${s(13,316,"Camp","#ffd335",!0)}${s(38,25,"Reitstall")}${s(88,119,"REVIER")}
 <text x="-210" y="586">Offroad</text><text x="55" y="328">Wald</text><text x="275" y="178">Berge</text>
 ${s(120,535,"Aquarium","#21eced",!0)}${s(146,535,"See-Shop")}
 <text x="89" y="714">Bergsee</text>`}
 ${e&&t?s(e[0],e[1],"Einsatz","#ff3a27",e[0]>100):""}
 </g>
 <circle cx="${n.x}" cy="${n.z}" r="13" fill="#00a0ff" stroke="white" stroke-width="6"/></svg>`}const El=document.createElement("canvas");El.width=El.height=256;const ao=El.getContext("2d");ao.fillStyle="#000";ao.fillRect(0,0,256,256);let mp=491;function to(){return(mp=mp*16807%2147483647)/2147483647}for(let n=0;n<1150;n++){const t=to()*256,e=to()*256,i=n<90?6+to()*19:1+to()*4;ao.fillStyle="hsl(0 0% "+(20+to()*80)+"%)";for(const s of[-256,0,256])for(const r of[-256,0,256])t+s+i<0||t+s-i>256||e+r+i<0||e+r-i>256||(ao.beginPath(),ao.ellipse(t+s,e+r,i*.8,i,to(),0,Math.PI*2),ao.fill())}const vf=new Ar(El);vf.wrapS=vf.wrapT=ya;function NS(n,t,e){const i={value:0},s={value:new pe},r=new Map;function o(a){if(a!==t){if(a instanceof ue&&a.material instanceof vn){const c=a.material;if(!r.has(c)){const l=c.clone();l.onBeforeCompile=(h,u)=>{c.onBeforeCompile(h,u),Object.assign(h.uniforms,{dirtLevel:i,bodyInverse:s,spots:{value:vf},bodyHeight:{value:e}}),h.vertexShader=`uniform mat4 bodyInverse; varying vec3 localBody;
`+h.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vec4 bodyPoint=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 bodyPoint=instanceMatrix*bodyPoint;
 #endif
 localBody=(bodyInverse*modelMatrix*bodyPoint).xyz;`),h.fragmentShader=`uniform sampler2D spots; uniform float dirtLevel,bodyHeight; varying vec3 localBody;
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 if(dirtLevel>0.){
 vec2 dirtUV=vec2(localBody.z+.65*localBody.x,localBody.y+.27*localBody.x);
 float splash=texture2D(spots,dirtUV*.52).r;
 float grit=texture2D(spots,dirtUV*1.63).r;
 float upBody=clamp(localBody.y/bodyHeight,0.,1.);
 float wetness=smoothstep(.86,.95,.64*splash+.36*grit+dirtLevel*.86+.23-upBody*.52);
 vec3 clay=mix(vec3(.085,.035,.013),vec3(.39,.21,.08),.65*splash+.35*grit);
 diffuseColor.rgb=mix(diffuseColor.rgb,clay,max(wetness*.95,dirtLevel*.34*(1.-upBody)));
 }`)},r.set(c,l)}a.material=r.get(c)}a.children.forEach(o)}}return o(n),a=>{i.value=Math.floor(a*10+1e-8)/10,i.value&&(n.updateWorldMatrix(!0,!1),s.value.copy(n.matrixWorld).invert())}}const bl=document.createElement("canvas");bl.width=bl.height=64;const Td=bl.getContext("2d"),lh=Td.createRadialGradient(32,32,1,32,32,32);lh.addColorStop(0,"#fff");lh.addColorStop(.45,"#ffffffaa");lh.addColorStop(1,"#ffffff00");Td.fillStyle=lh;Td.fillRect(0,0,64,64);const FS=new Ar(bl),Mf=Array.from({length:80},()=>{const n=new b2(new Hp({map:FS,transparent:!0,depthWrite:!1}));return n.visible=!1,Xt.add(n),{sprite:n,v:new D,age:0,life:0,kind:0,size:0}});let OS=0,du=0,pu=0;function mu(n,t,e,i,s,r){const o=Mf[OS++%Mf.length],a=o.sprite,c=Math.random();o.kind=n,o.age=0,o.life=n===2?1.18:n===1?.55:.82,o.size=n===1?.09+.18*c:.6+.58*c,a.visible=!0,a.position.set(e,i,s).applyMatrix4(t.matrixWorld),n!==2&&(a.position.y=re(a.position.x,a.position.z)+.12),a.material.color.setHex(n===2?4540756:n===1?c>.5?5844503:8933936:14200443),a.material.opacity=0,o.v.set(n===2?.35:Math.sign(e)*(.45+c*2),n===2?1.8:n===1?1.9+c*3:.4+c*.62,n===2?-.4:-r*(1+c*3)).applyQuaternion(t.quaternion)}function zS(n,t,e,i,s,r,o){if(t){const{x:a,y:c,z:l}=t.position;if(t.updateWorldMatrix(!0,!1),s&&i>=.8)for(du+=n;du>=.064;)du-=.064,mu(2,t,Math.random()*.54-.27,r?2.2:1.04,1.55,1);if(!o&&Math.abs(e)>.55&&l>10&&c<re(a,l)+.48&&!Io(a,l)&&Rr(a,l)>0){pu+=Math.abs(e)*n;const h=s?.43:.66;for(;pu>=h;){pu-=h;for(const u of[-1,1]){const d=u*(s?r?1.4:.91:.245),f=-Math.sign(e)*(s?r?1.54:1.39:.615),g=new D(d,0,f).applyMatrix4(t.matrixWorld),_=pr(g.x,g.z)>.008;(_||Wl(g.x,g.z)||g.z>15&&(ds(g.x,g.z)<8||Math.abs(g.x)<9&&g.z<55)||g.x>24&&g.x<52&&g.z>14&&g.z<48)&&(mu(_?1:0,t,d,0,f,Math.sign(e)),_&&mu(1,t,d,0,f,Math.sign(e)))}}}}for(const a of Mf){const c=a.sprite;if(!c.visible)continue;const l=(a.age+=n)/a.life;if(l>=1){c.visible=!1;continue}if(a.kind===1&&(a.v.y-=15*n),c.position.addScaledVector(a.v,n),a.kind===1&&c.position.y<re(c.position.x,c.position.z)){c.visible=!1;continue}c.scale.setScalar(a.size*(a.kind===1?1:.32+l*1.75)),c.material.opacity=(a.kind===1?1:a.kind===2?.73:.45)*(1-l)}}function BS(n,t,e,i,s){const r=new Xa,o=t.clone();o.position.set(0,0,0),o.rotation.set(0,0,0),o.visible=!0;const a=t.children.indexOf(e);a>=0&&(o.children[a].visible=!1);const c=new To(16772557,2.4);c.position.set(4,6,3),r.background=new Kt(1389642),r.add(o,c,new zl(15793151,13934732,1.95));const l=i?6.6:6.25,h=i?s?1.55:1:1.66,u=new Bl(-l/2,l/2,l*.3,-l*.3,.1,40);u.position.set(-10,h+1.6,1.8),u.lookAt(0,h,0);const d=new Is(800,480);d.texture.colorSpace=cn;const f=n.getRenderTarget();n.setRenderTarget(d),n.render(r,u);const g=new Uint8Array(800*480*4);n.readRenderTargetPixels(d,0,0,800,480,g),n.setRenderTarget(f),d.dispose(),o.traverse(p=>{p instanceof ki&&p.dispose()});const _=new ImageData(800,480);for(let p=0;p<480;p++)_.data.set(g.subarray(p*3200,(p+1)*3200),(479-p)*3200);return _}function kS(n,t,e,i,s,r,o,a,c,l){const h=r?"dirt":"damage",u=s[h],d=r?["🧽 Schwamm","🪥 Bürste"]:[o?"🪛 Schraubenzieher":"💉 Spritze"],f=r?"Schmutz":o?"Defekt":"Krankheit";n.innerHTML='<div class="job"><strong></strong><progress max="100"></progress><div class="tools"></div><canvas width="800" height="480"></canvas><div class="hint"></div><button class="done">Schließen</button></div>';const g=n.querySelector("canvas"),_=g.getContext("2d"),p=n.querySelector(".hint"),m=n.querySelector("progress"),M=n.querySelector("strong"),v=n.querySelector(".done");v.onclick=l;let x=0;d.forEach((k,H)=>{const q=document.createElement("button");q.textContent=k,q.classList.toggle("picked",H===0),q.onclick=()=>{x=H,n.querySelector(".picked")?.classList.remove("picked"),q.classList.add("picked"),F()},n.querySelector(".tools").append(q)}),s.coat(0);const S=BS(t,e,i,o,a);s.coat(s.dirt);const T=o?[[230,310],[565,310],[396,265],[290,246],[485,239],[156,269],[645,265],[350,216],[446,207],[514,286]]:[[313,265],[473,273],[393,233],[505,191],[324,343],[472,356],[315,213],[392,291],[464,222],[489,320]],C=Math.max(1,Math.ceil(u*(r?10:5))),R=T.slice(0,C).map(([k,H])=>({x:k,y:H+(a?-24:0),left:r?3:1}));let y=-1,E=-100,L=-100;p.textContent=r?"Wische über alle Flecken.":o?"Tippe die markierten Schrauben an.":"Tippe auf die Herzen, um dein Tier zu behandeln.";function F(){_.putImageData(S,0,0);for(const k of R)if(k.left){if(_.save(),_.translate(k.x,k.y),r){_.globalAlpha=.35+.21*k.left,_.rotate(Math.sin(k.x)*.65);for(let H=0;H<42;H++){_.fillStyle=["#704527","#986239","#57321f"][H%3];const q=H*2.39+k.y,j=H<9?21-H:2+H%5;_.beginPath(),_.ellipse(Math.cos(q)*Math.sqrt(H)*8,Math.sin(q)*Math.sqrt(H)*6,j*1.2,j*.78,.3,0,Math.PI*2),_.fill()}}else _.fillStyle=o?"#ff9b27":"#ed4a78",_.lineWidth=5,_.strokeStyle="white",_.beginPath(),_.arc(0,0,33,0,Math.PI*2),_.fill(),_.stroke(),_.fillStyle="white",_.font="bold 44px sans-serif",_.textAlign="center",o?(_.fillStyle="#445568",_.beginPath(),_.arc(0,0,23,0,Math.PI*2),_.fill(),_.rotate(.45),_.fillStyle="white",_.fillRect(-15,-4,30,8),_.fillRect(-4,-15,8,30)):_.fillText("♥",0,15);_.restore()}y!==-1&&(_.font="60px sans-serif",_.fillText(d[x].split(" ")[0],E-18,L-5)),M.textContent=f+" · "+Math.ceil(s[h]*100)+" %",m.value=100*(1-s[h]/u)}function V(k){if(y!==k.pointerId||!s[h])return;const H=g.getBoundingClientRect(),q=(k.clientX-H.left)*800/H.width,j=(k.clientY-H.top)*480/H.height;if(k.type==="pointermove"&&Math.hypot(q-E,j-L)<9)return;E=q,L=j;const Y=R.filter(ft=>ft.left&&Math.hypot(ft.x-E,ft.y-L)<(x?53:64)).sort((ft,Et)=>Math.hypot(ft.x-E,ft.y-L)-Math.hypot(Et.x-E,Et.y-L))[0];if(Y){Y.left=Math.max(0,Y.left-(x?2:1));const ft=R.reduce((Et,Pt)=>Et+Pt.left,0);s[h]=u*ft/(C*(r?3:1)),c(),ft||(y=-1,p.textContent=r?"✨ Blitzsauber!":o?"✓ Alles repariert!":"♥ Wieder gesund!",v.textContent="Weiter",v.classList.add("picked"))}F()}g.onpointerdown=k=>{y!==-1||!s[h]||(y=k.pointerId,g.setPointerCapture(y),V(k))},g.onpointermove=V,g.onlostpointercapture=()=>{y=-1,F()},F()}let qe=!1;function bm(){return Io(yt.position.x,yt.position.z)&&yt.position.z>=557}function Va(){return Math.hypot(Dn.position.x-140,Dn.position.z-562)<9}const St=n=>document.getElementById(n);function HS(){const n=s=>s.preventDefault(),t={capture:!0,passive:!1};for(const s of["gesturestart","gesturechange","dblclick"])document.addEventListener(s,n,t);document.addEventListener("touchmove",s=>{s.touches.length>1&&s.preventDefault()},t);let e,i;document.addEventListener("touchstart",s=>{e=s.touches.length===1?s.touches[0]:void 0,e||(i=void 0)},{capture:!0,passive:!0}),document.addEventListener("touchcancel",()=>{e=i=void 0},!0),document.addEventListener("touchend",s=>{const r=s.changedTouches[0];if(!e||!r||s.touches.length||r.identifier!==e.identifier||Math.hypot(r.clientX-e.clientX,r.clientY-e.clientY)>10){i=void 0;return}e=void 0;const o=s.target;if(!(o instanceof Element)||o.closest("input,select,textarea,label,a")){i=void 0;return}const a=i;if(i={x:r.clientX,y:r.clientY,time:s.timeStamp},!a||!s.cancelable||s.defaultPrevented||s.timeStamp-a.time>400||Math.hypot(a.x-r.clientX,a.y-r.clientY)>36)return;s.preventDefault();const c=o.closest("button");c&&c.contains(document.elementFromPoint(r.clientX,r.clientY))&&c.click()},t)}HS();const En=new Q3({antialias:!0}),Mr=En.domElement;document.body.append(Mr);const un=new Fn(62,1,.06,360);let va=0;function Qa(){un.aspect=innerWidth/innerHeight;const n=va===2||va===0&&!matchMedia("(pointer:coarse)").matches;un.far=n?360:260,un.updateProjectionMatrix(),En.shadowMap.type=yp,En.shadowMap.enabled=n,En.setPixelRatio(Math.min(devicePixelRatio,n?1.6:1)),En.setSize(innerWidth,innerHeight),St("quality").textContent="Grafik · "+["Auto","Akku","Hoch"][va]}St("quality").onclick=()=>{va=(va+1)%3,Qa()};window.onresize=Qa;Qa();const Vn=new Set,Co=St("pad"),wm=Co.firstElementChild;let wl=0,Tl=0,Cn=0,Jn=.21,jt=0,gp=0,vt=0,Pi=0,rt,Mt,ge=!1,Ls=!1;const He=()=>Mt?.index===4;let Al=0,Rl=!1,gu=0,or=!1,pn="",yr=!1,Ti;const Hn=St("panel"),VS=St("radio"),Ad=()=>rt?.name==="REEF",tc=()=>Ad()&&!!rt&&Rr(rt.root.position.x,rt.root.position.z)<0,Oo=()=>rt||Mt||(qe?{root:Dn}:void 0);function _o(){if(or=!0,Rl)return;const n=Oo(),t=n&&br.get(n.root);t&&(t.damage=Math.min(1,t.damage+.05)),Rl=!0}function wn(){Hn.hidden=!0,Vn.clear(),Xi(),Qn=-1}function Sr(n){VS.hidden=!0,Vn.clear(),Xi(),Qn=-1,Hn.innerHTML="<h2>"+n+"</h2>",Hn.hidden=!1}function nn(n,t){const e=document.createElement("button");return e.innerHTML=n,e.onclick=t,Hn.append(e),e}function Rd(n,t,e=0){wn(),Gi(),yt.position.set(n,re(n,t)+.05,t),yt.rotation.y=jt=e}function GS(){Sr("Nordring · Wagen wählen");let n=0;const t=document.createElement("div");t.className="bolids",Hn.append(t),bd.forEach((i,s)=>{const r=nn('<svg width="66" height="32" viewBox="0 0 90 40"><path fill="#09121b" d="M4 3H21V37H4ZM62 5H76V35H62Z"/><path fill="#'+i.toString(16).padStart(6,"0")+'" d="M1 1H7V14L32 8L52 15L80 17V6H87V34H80V23L52 25L32 32L7 26V39H1Z"/><ellipse cx="40" cy="20" rx="8" ry="5" fill="#192432"/></svg><br>'+String(s+1).padStart(2,"0"),()=>{n=s,t.querySelectorAll("button").forEach(o=>o.classList.toggle("picked",o===r))});t.append(r),s||(r.className="picked")});function e(i){wn(),Gi(),rt=CS(n,i),yt.visible=!1,jt=0,Jn=.28}nn(Py,()=>e(!1)).setAttribute("aria-label","Zeitrennen · 1 Runde"),nn(Ly,()=>e(!0)).setAttribute("aria-label","Gegen 3 Fahrer · 3 Runden"),nn("Zurück",wn)}function WS(){Sr("Imbiss · Was möchtest du?");for(const n of["🌭 Hotdog","🍔 Hamburger","🍟 Pommes","🍗 Nuggets","🥪 Sandwich","🥗 Salat"])nn(n,()=>{Al=0,wn()});nn("Zurück",wn)}function Tm(){if(Rt.phase){Rd(443,-429,W/2);return}if(pn==="Spielhalle"&&(Sr("Neon Arcade"),["Bowling","Basketball","Turbo Sprint"].forEach((n,t)=>nn(n,()=>Z1(Hn,t,wn))),nn("Zurück",wn)),pn==="Leitstelle"){Sr("Einsatzleitstelle");for(const n of[Mi,zs])nn(n===Mi?"Feuerwehr · Brand löschen":"Polizei · Unfallhilfe",()=>{Gi(),rt=n,yt.visible=!1,jt=n.yaw,Jn=.28,iS(n)});nn("Zurück",wn)}pn==="Imbiss"&&WS(),pn==="Boxencomputer"&&GS(),pn==="Mode & Haare"&&(yr=!0,St("avatar").classList.remove("picker"),Vn.clear(),Xi(),os.hidden=!1,Ld.observe(Nn),Lr=!0,St("submit").textContent="Übernehmen & zurück")}function Cd(n){Sr(n?"Stadt & Nordring":"Offroad & Bergsee"),nn("Weiter",wn),nn(n?"Süden":"Norden",()=>Cd(!n)),nn("Schnellreise",XS);const t=(Oo()?.root||yt).position;Hn.insertAdjacentHTML("beforeend",US(t,n)+'<div class="guide">'+(n?"Von der Garage geradeaus in die Stadt. An der 7. Kreuzung links zur Militärbasis. Zur Boxengasse an der 2. Kreuzung rechts und am Ende links.":"Die orange Strecke beginnt hinter der Garage.")+"</div>"),Hn.scrollTop=0}St("places").onclick=()=>Cd((Oo()?.root||yt).position.z<=15);function XS(){Sr("Schnellreise");for(const[n,t,e,i]of[["🏁 Boxengasse",442,-429,W/2],["Militärbasis · Haupttor",-255,-270,-W/2],["Spielhalle",83,-166,W],["Einsatzleitstelle",-33,-206,W],["WKST",-25,-317,W],["Gruselhaus",23,-41,W],["✦ Mode & Haare",125,-158,W],["Pfadfinderlager",13,329,W],["Aquarium",120,547,W],["See-Shop",146,537,W],["Feuerwehr",-68,-196,W],["Polizei",75,-476,W],["Labor",-25,-396,W],["Garage · Rampe",-44,7,W/2],["Tribüne ansehen",0,72,W],...Uo.map(([s,r],o)=>["Imbiss "+(o+1),s,r+6,W])])nn(n,()=>{Rd(t,e,i),n==="Tribüne ansehen"&&(Jn=-.27)});nn("Zur Karte",()=>Cd(!0)),nn("Zurück",wn)}St("interact").onclick=Tm;function qS(n){const t=Math.abs(vt)<.85&&!ge&&!qe&&!gn;pn="",t&&!Rt.phase&&(!rt&&!Mt&&!qe&&(Math.abs(n.x-83)<6.9&&Math.abs(n.z+170)<8.7&&(pn="Spielhalle"),Math.abs(n.x+33)<6.9&&Math.abs(n.z+210)<8.7&&(pn="Leitstelle")),Uo.some(([s,r])=>Math.hypot(n.x-s,n.z-r-4)<6)&&(pn="Imbiss"),Math.hypot(n.x-125,n.z+159)<7&&!Mt&&(pn="Mode & Haare"),Math.hypot(n.x-448,n.z+429)<9&&!rt&&!Mt&&(pn="Boxencomputer"));const e=St("interact");e.hidden=!pn&&!Rt.phase||Rt.phase==="finish",e.textContent=Rt.phase?Rt.phase==="finish"?"Zur Boxengasse":"Rennen verlassen":"E · "+pn,St("timer").hidden=!Rt.phase,St("timer").textContent=Rt.phase?IS():"",Rt.phase?(St("action").hidden=!0,St("zone").textContent="Nordring"):n.x>230&&n.z<0?St("zone").textContent=n.x>436&&n.z<-318?"Boxengasse":n.z>-92||n.x>436?"Zufahrt Nordring":"Nordring":Math.abs(n.x-120)<9&&Math.abs(n.z-535)<10?St("zone").textContent="Aquarium":Math.abs(n.x-146)<5&&Math.abs(n.z-529)<5?St("zone").textContent="See-Shop":Math.abs(n.x)<16&&Math.abs(n.z)<13&&!be&&(St("zone").textContent="Ultimative Garage"),tc()&&(St("action").hidden=!0);const i=Math.floor(Al*100);St("food").textContent="Hunger "+i+" %",St("food").style.background="linear-gradient(90deg,#bd5922 "+i+"%,#132331 "+i+"%)",n.x<-274&&n.x>=-475&&Math.abs(n.z+270)<105&&(St("zone").textContent="Militärbasis"),Ti&&(St("status").textContent="Notlandung · zum Tierarzt")}const _p=[["Dutt","M9 19Q20 0 39 19ZM16 8a8 7 0 1 0 16 0a8 7 0 1 0-16 0"],["Pferdeschwanz","M7 20Q8 1 26 6Q42 3 44 43L37 39L34 16Z"],["Lockenkopf","M6 22Q0 6 13 9Q13 0 24 5Q38 0 37 10Q51 10 41 23L24 15Z"],["Irokesenschnitt","M10 19L19 12L19 2H29L29 12L38 19Z"],["Seitenzopf","M10 17Q18 0 36 10L45 23L39 29L46 36L40 46L34 35L37 24L28 14Z"],["Seitenscheitel","M6 25Q6 1 33 5L42 18L32 10Q22 25 6 25"],["Doppeldutt","M6 20Q24 1 42 20ZM2 9a8 8 0 1 0 16 0a8 8 0 1 0-16 0M30 9a8 8 0 1 0 16 0a8 8 0 1 0-16 0"],["Bob","M5 36L7 14Q23 -5 41 14L43 36H35V17H13V36Z"],["Wilder Kamm","M8 20L2 7L13 12L12 3L22 11L24 0L29 10L38 3L36 12L46 8L39 20Z"],["Wellen","M3 43Q14 32 6 23Q3 0 24 5Q49 4 41 25Q35 33 45 44L33 41V16H15V43Z"]],xp=[["Bikerjacke","M16 11V40M32 11V40M24 13V40"],["Tennistunika","M15 10L24 19L33 10M13 38H35"],["Warnweste","M17 11V30M31 11V30M13 32H35"],["Space-Rüstung","M24 16L32 24L24 32L16 24ZM6 14H16M33 14H42"],["Safari-Jacke","M15 20H21V25H15ZM27 20H33V25H27ZM14 10H34"],["Rallyetrikot","M19 11V40M29 11V40M14 34H34"],["Werkzeuggurt","M17 12V24H31V12M15 24H33V35H15Z"],["Sakko","M16 10L24 25L32 10M24 12V19"],["Glockenkleid","M14 28H34L40 42H8Z"],["Fliegerjacke","M14 17L24 23L34 17M16 9H32"]];function YS(){for(const n of["hair","suit"]){const t=St(n),e=document.createElement("div");for(const[i]of n==="hair"?_p:xp)t.add(new Option(i));e.className="tiles shopChoice",t.parentElement.after(e),Array.from(t.options).forEach((i,s)=>{const r=document.createElement("button");r.type="button",r.title=i.text,r.setAttribute("aria-label",i.text);const a=n==="hair"?'<ellipse fill="#ebb187" cx="24" cy="24" rx="13" ry="16"/><path stroke="#30231a" stroke-width="3" d="M18 23v3M30 23v3"/><g fill="#703b21">'+(['<path d="M7 22Q7 3 23 5Q39 5 39 22ZM18 21H47V25H18Z"/>','<path d="M8 46V19Q8 2 24 2Q41 2 41 19V46H34V18L17 13V46Z"/>','<path d="M11 19Q11 2 24 3Q37 3 37 19L24 12Z"/><circle cx="7" cy="24" r="7"/><circle cx="41" cy="24" r="7"/><circle cx="7" cy="36" r="5"/><circle cx="41" cy="36" r="5"/>','<path d="M10 19L7 5L18 9L25 1L30 8L39 4L37 19L21 13Z"/>'][s]??'<path d="'+_p[s-4][1]+'"/>')+"</g>":'<path fill="#42a6df" d="M17 7L4 13V32H11L14 22V42H34V22L37 32H44V13L31 7Q24 14 17 7Z"/>'+['<path stroke="white" stroke-width="4" d="M19 11V41M28 11V41"/>','<ellipse cx="24" cy="9" rx="11" ry="8" fill="#16406e"/><path fill="#113258" d="M19 26H29L33 35H15Z"/>','<path fill="#122f57" d="M14 9H19V18H29V9H34V44H25V35H23V44H14Z"/>'].concat(xp.map(([,c])=>'<path stroke="#ffdf80" stroke-width="3.5" fill="none" d="'+c+'"/>'))[s];r.innerHTML='<svg viewBox="0 0 48 48">'+a+"</svg>",r.onclick=()=>{t.selectedIndex=s,ec()},e.append(r)})}}YS();const ls=St("portal"),os=St("start");let xo=!1;const _u=n=>St(n).selectedIndex,vp=n=>parseInt(St(n).value.slice(1),16);function ec(){qy(!!_u("figure"),vp("tone"),_u("hair"),vp("paint"),_u("suit")),Lr=!0}const Nn=St("portrait"),Ga=new Xa,ea=new Bl,Am=new To(16773338,2.2),Rm=new To(8839167,3);Am.position.set(-3,5,4);Rm.position.set(3,3,-3);Ga.add(Am,Rm,new zl(16777215,11322848,1.65));Ga.background=new Kt(2309461);const Cm=new ue(new xn(.74,.78,.065,64),new vn({color:1319990}));Cm.position.y=-.04;const Pm=new ue(new Si(.73,.012,8,64),new hn({color:16743222}));Pm.rotation.x=W/2;Ga.add(Cm,Pm);let Lr=!0,Pd=-.36,yf=0;function ZS(){const n=Nn.clientWidth,t=Nn.clientHeight;if(!n||!t)return;Lr=!1;const e=Math.min(devicePixelRatio,2);Nn.width=Math.round(n*e),Nn.height=Math.round(t*e),En.setPixelRatio(e),En.setSize(n,t,!1);const i=Math.max(2.56,1.65*t/n),s=i*n/t;Object.assign(ea,{left:-s/2,right:s/2,top:i/2,bottom:-i/2}),ea.position.set(0,2.18,7),ea.lookAt(0,1.04,0),ea.updateProjectionMatrix();const r=yt.position.clone(),o=yt.rotation.y,a=yt.parent,c=yt.visible;yt.visible=!0,Ga.add(yt),yt.position.set(0,.025,0),yt.rotation.y=Pd,En.render(Ga,ea),Nn.getContext("2d").drawImage(Mr,0,0,Nn.width,Nn.height),a.add(yt),yt.visible=c,yt.position.copy(r),yt.rotation.y=o}Nn.onpointerdown=n=>{Nn.setPointerCapture(n.pointerId),yf=n.clientX};Nn.onpointermove=n=>{Nn.hasPointerCapture(n.pointerId)&&(Pd+=(n.clientX-yf)*.015,yf=n.clientX,Lr=!0)};Nn.onkeydown=n=>{(n.key==="ArrowLeft"||n.key==="ArrowRight")&&(Pd+=n.key==="ArrowLeft"?-.4:.4,Lr=!0)};const Ld=new ResizeObserver(()=>Lr=!0);Ld.observe(Nn);St("avatar").oninput=St("avatar").onchange=ec;ec();St("avatar").onsubmit=n=>{n.preventDefault(),ec(),om(),Ld.disconnect(),!yr&&!km&&(St("loading").hidden=!1,Tf=!0),yr=!1,os.hidden=!0,Qa(),Ma=performance.now()};St("view").onclick=()=>{xo=!xo,St("view").textContent=xo?"Verfolger":"Ich-Sicht"};St("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{document.body.classList.toggle("compact"),Qa()}};const $S=[{name:"Gruselhaus · Kids",x:23,z:-42,url:"./kids.html"},{name:"REVIER",x:88,z:119,url:"https://thronluemmel-cmyk.github.io/revier-spiel/"},{name:"WKST · Kollektion",x:-25,z:-319,url:"./shop.html"}];let jn;function Dd(){if(!jn||!ls.hidden)return;Vn.clear(),Xi(),Qn=-1,vt=0;const n=document.createElement("iframe");n.title=jn.name,n.sandbox.add("allow-scripts","allow-same-origin","allow-pointer-lock"),n.src=jn.url,ls.hidden=!1,Ja(),ls.append(n),n.focus()}St("visit").onclick=Dd;function Lm(){ls.querySelector("iframe")?.remove(),ls.hidden=!0,window.focus(),Vn.clear(),Xi(),Ma=performance.now()}St("back").onclick=Lm;window.addEventListener("message",n=>{n.source===ls.querySelector("iframe")?.contentWindow&&n.data==="mw-return"&&Lm()});let mn=!1,be=!1,Ne=!1,hh=!1,vo=!1;function Di(n){return we((n+39)*.35,0,8.4)}function $n(n,t){return n>=-39&&n<-15&&t>=3&&t<=11}function ar(n){return be?mn?19.8:Ne&&Math.abs(n.x)<=4&&Math.abs(n.z)<=4.5?14+(n.z+4.5)*5.8/9:Ne?14:n.x>=4&&n.x<=12&&Math.abs(n.z)<=4.5?8.4+(4.5-n.z)*5.6/9:Di(n.x):re(n.x,n.z)}function jS(n,t,e,i){const s=i+.13,r=Math.abs(e-7)<=4-s;if(be){if(Ne&&Math.abs(t)<4+s&&Math.abs(e)<4.5+s&&(Math.hypot(Math.abs(Math.abs(t)-4),Math.max(0,Math.abs(e)-4.5))<s||mn&&e<4.5+s&&(n.z<4.5||Math.abs(t)>4-s)||!mn&&n.z>4.5&&e<4.5+s))return!1;if(mn)return Math.abs(t)<=11.3-s&&Math.abs(e)<=11.9-s;if(e<-12+s)return!1;if(t<-15+s)return!Ne&&r;const a=Math.abs(t-8)<=4-s;if(Math.abs(t-8)<4+s&&Math.abs(e)<4.5+s){if(a){if(Ne&&n.z>4.5&&e<4.5+s||!Ne&&e<-4.5+s&&n.z<-4.5)return!1}else if(Math.hypot(Math.max(0,Math.abs(t-8)-4),Math.max(0,Math.abs(e)-4.5))<s)return!1}if(Ne&&t<-12.8+i)return!1;for(const c of[-1,1]){const l=(Ne?-8:-7.5)+3.1*c;if(Math.hypot(t-l,Math.abs(e)-(Ne?0:3))<i+.25)return!1}return!(Math.abs(t)>15-s||e>12-s)}if(Math.abs(e)<3.3+i&&[52.05,59.95,62.05,69.95].some(a=>Math.abs(a-t)<.65+i))return!1;if(t<-39||t>=-15||Math.abs(e-7)>4+i||n.x<-39&&r)return!0;const o=i<.6?2.16:Mt?3.1:rt?.truck?3.55:2.05;return Di(t-i)>=o+.36}const Er=new Set,Id=Ni.map((n,t)=>{const e=new ee;Xt.add(e),e.position.set(n.home.x,4,n.home.z),U(e,0,-.16,0,4.6,.24,5.4,16738342);const i=Ro[[12,13,4,5][t]].root.clone();i.position.set(0,0,0),i.rotation.y=n.yaw,e.add(i);for(const s of[-1,1])U(Xt,n.home.x+s*2.35,3.8,n.home.z,.16,7.6,.25,3490901);return e});let gn;function KS(n){const t=Ni.indexOf(n);gn={car:n,t:0,i:t},yt.position.set(0,.05,0),Id[t].children[1].visible=!1,n.root.position.y=4}function JS(n){if(!gn)return;const{car:t,i:e}=gn,i=gn.t+=n,s=Id[e];s.position.y=4*we(1-i/2,0,1),t.root.position.y=s.position.y,t.root.position.z=t.home.z+(t.truck?1:-1)*we((i-2)*4,0,5),i>3.25&&(yt.position.copy(t.root.position),yt.position.x-=Math.sign(t.home.x)*3.1,gn=void 0,s.position.y=4,s.children[1].visible=!0)}const br=new Map;let Cl,Sf="",Ud="";function Pl(){Cl=void 0,Sf=Ud="",hh=!1}function QS(n,t,e){const i=!!rt,s=!!rt?.truck,r=e?"dirt":"damage",o=i?e?"Waschhalle":"Werkstatt":e?"Pflegeplatz":"Tierarztpraxis";if(Cl===n&&Sf===o)return;Pl(),Cl=n,Sf=o,vt=0;const a=()=>{t[r]||(hh=i&&e,Ud="✓ "+(e?i?"Sauber":"Gepflegt":i?"Repariert":"Gesund")),Dm()};Sr(o+" · "+Math.floor(t[r]*100)+" % "+(e?"Schmutz":i?"Defekt":"Krankheit")),nn(Dy+" Automatisch",()=>{t[r]=0,a(),wn()}),nn(Iy(e,i)+" Selber machen",()=>{if(!t[r]){a(),wn();return}kS(Hn,En,n,yt,t,e,i,s,a,wn)}),nn("Weiter",wn)}function t5(n){const t=Oo();if(!t){Pl();return}const e=t.root.position;let i=br.get(t.root);i||(i={dirt:0,damage:0,coat:qe||He()?()=>{}:NS(t.root,yt,rt?.truck?2.45:rt?1.32:2.1)},br.set(t.root,i));const s=Rt.phase==="pit"?0:Math.abs(vt)*n,r=c=>Math.abs(e.x-c)<2.78&&Math.abs(e.z)<3.25,o=rt?be&&!Ne&&r(-7.5):!ge&&r(56),a=rt?Ne&&!mn&&r(-8):qe?Va()&&Math.abs(vt)<1:He()?!ge&&Math.hypot(e.x+29,e.z+5)<6:!ge&&r(66);if((rt||Mt&&!He())&&(o||a)){QS(t.root,i,o),Mt&&i.damage>=1&&(vt=we(vt,-3,6));return}if(Pl(),!ge||!He()){const c=e.z>15&&(Math.abs(ds(e.x,e.z))<8||Math.abs(e.x)<9&&e.z<55);i.dirt=o?0:Math.min(1,i.dirt+Cy(s,!!Mt&&Mt.index>0&&!He(),ge,c,e.z>15)),i.damage=a?0:Math.min(1,i.damage+s/25e3)}Mt&&!ge&&i.damage>=1&&(vt=we(vt,-3,6))}function Dm(){const n=Oo(),t=n?br.get(n.root):void 0;if(St("meters").hidden=!t,ly(performance.now()/1e3,!!rt&&hh),!t||!n){St("status").textContent="";return}t.coat(t.dirt);const e=Cl===n.root?Ud:"";St("status").textContent=e||(t.damage>=1?He()?"Zum Heliport":qe?"Zum Steg":rt?"Zur Werkstatt":"Zum Tierarzt":"");for(const i of["dirt","damage"]){const s=Math.floor(t[i]*100),r=St(i);r.value!==s&&(r.value=s,St(i+"Value").textContent=s+" %")}St("faultLabel").textContent=rt||qe||He()?"Defekt":"Krankheit"}function Im(){Mt?.index===1&&(Ls=!0)}St("magic").onclick=Im;function Gi(n=!1){O1(Mt?.root),Pl(),vd(),Sm(),Ti=void 0,Rl=!1,wn(),Ja(),qe=!1,D1(),mn=Ne=!1,hh=!1,be=!1,vo=!1,gn=void 0,Id.forEach(t=>{t.position.y=4,t.children[1].visible=!0}),Ls=!1,yd(0),Mt=void 0,ge=!1,Xt.add(yt),sa(!1);for(const t of vr)t.root.position.copy(t.home),t.root.rotation.y=t.yaw=t===fs?W/2:0,t.animate(0,0,!1);if(n){for(const t of Er)t.root.removeFromParent();Er.clear()}if(n)for(const t of[...Ni,...Fa])t.root.position.copy(t.home),t.yaw=t.root.userData.army?W/2:t.truck||Fa.includes(t)?0:W,t.root.rotation.set(0,t.yaw,0,"YXZ");rt=void 0,yt.visible=!0,yt.rotation.y=0,yt.position.set(0,.05,-1),vt=Pi=jt=Cn=0,Jn=.21}St("reset").onclick=()=>Gi(!Rt.phase);St("lake").onclick=()=>{Gi(),yt.position.set(140,.4,558),jt=yt.rotation.y=0,Jn=.3};St("stable").onclick=()=>{Gi(),yt.position.set(38,.05,6.7),jt=yt.rotation.y=W,Jn=.29};function ci(n,t,e,i=!1){const s=(rt?.root||Mt?.root||yt).position,r=i?re(n,t):s.y;return jS(s,n,t,e)&&(Rt.phase!=="go"||Em(n,t))&&!ss(n,t,e,be?12:r,!!rt?.truck,i,Ad())&&[...Ni,...Fa,...Er,...vr].every(o=>o===rt||o===Mt||Math.hypot(n-o.root.position.x,t-o.root.position.z,r-o.root.position.y)>e+o.radius)}function Nd(){return[...Ni,...Fa,...Er].find(n=>yt.position.distanceTo(n.root.position)<n.radius+1.6)}let fn=0;function Um(){return vr.find(n=>yt.position.distanceTo(n.root.position)<n.radius+1.66)}function Fd(){if(!(ul()||Rt.phase||tc())){if(qe){if(!Va()||Math.abs(vt)>2){fn=performance.now()+1400;return}D1(),qe=!1,sa(!1),yt.position.set(140,.4,562),jt=yt.rotation.y=W,vt=Cn=fn=0;return}if(!rt&&!Mt&&bm()&&Va()){qe=!0,jt=Dn.rotation.y,vt=Cn=fn=0,sa(!0),yt.position.copy(Dn.position),yt.position.y+=.21,yt.rotation.y=jt;return}if(!gn){if(Mt){if(ge||Math.abs(vt)>1){fn=performance.now()+1500;return}const n=Mt.root.position;for(let t=0;t<16;t++){const e=jt+W/2+t*W/8,i=n.x+(Mt.radius+.83)*Math.sin(e),s=n.z+(Mt.radius+.83)*Math.cos(e);if(!(!ci(i,s,.43)||Math.abs(re(i,s)-n.y)>1)){Mt.animate(0,0,!1),Xt.add(yt),yt.visible=!0,sa(!1),yt.position.set(i,ar(new D(i,n.y,s))+.05,s),yt.rotation.y=jt,Ls=!1,yd(0),Mt=void 0,Cn=vt=fn=0;return}}fn=performance.now()+1500;return}if(!rt&&(Mt=Um())){be=$n(Mt.root.position.x,Mt.root.position.z)&&Mt.root.position.y>=Di(Mt.root.position.x)-.05,yt.visible=!He(),Mt.root.add(yt),yt.position.set(0,.94,0),yt.rotation.y=0,sa(!0),jt=Mt.yaw,vt=Cn=fn=0,Jn=.27;return}if(rt){if(Math.abs(vt)>1||rt.root.position.y>ar(rt.root.position)+.1){fn=performance.now()+1400;return}const n=rt.root.position;for(let t=0;t<16;t++){const e=rt.yaw+W/2+t*W/8,i=n.x+Math.sin(e)*(rt.radius+.94),s=n.z+Math.cos(e)*(rt.radius+.94);if(!(!ci(i,s,.41)||Math.abs(ar(new D(i,n.y,s))-n.y)>1.25)){yt.position.set(i,ar(new D(i,n.y,s))+.05,s),yt.visible=!0,Ja(),rt=void 0,jt+=Cn,Cn=0,fn=0;return}}fn=performance.now()+1400}else{if(rt=Nd(),!rt)return;const n=rt.root.position;mn=n.y>=19.79&&Math.abs(n.x)<=15&&Math.abs(n.z)<=12,Ne=n.y>=13.99&&Math.abs(n.x)<15&&Math.abs(n.z)<=12,be=n.y>0&&($n(n.x,n.z)&&Math.abs(n.y-Di(n.x))<.2||n.y>=8.39&&Math.abs(n.x)<=15&&Math.abs(n.z)<=12),yt.visible=!1,jt=rt.yaw,Cn=0,vt=Pi=0}}}}const ns=wS(En,n=>{if(Gi(),fn=0,"index"in n){const t=n.index;vr[t].root.removeFromParent(),vr[t]=n,Xt.add(n.root)}else{const t=Ni.includes(n)?Ni.indexOf(n):n.truck?0:2,e=Ni[t];e!==n&&e.root.position.distanceTo(e.home)>5.5?Er.add(e):e.root.removeFromParent(),Er.delete(n),Ni[t]=n,Xt.add(n.root)}if(Gi(),!("index"in n)){n.root.position.copy(n.home),n.yaw=n.truck?0:W,n.root.rotation.set(0,n.yaw,0,"YXZ"),KS(n);return}yt.position.copy(n.home),yt.position.z+=n.radius+.96,Fd()});function Nm(){if(Rt.phase||gn)return;Vn.clear(),Xi(),Qn=-1;const n=rt||Nd();ns.show(He()?3:Mt||Math.abs(yt.position.x-38)<15&&Math.abs(yt.position.z+3)<12&&!rt?2:n?Number(n.truck):yt.position.z>0?1:0)}St("browse").onclick=Nm;St("action").onclick=Fd;window.onkeydown=n=>{if(!(!os.hidden||!ls.hidden||gn)){if(!Hn.hidden){n.code==="Escape"&&wn();return}if(!ns.open&&n.code==="KeyE"&&!n.repeat&&(pn||Rt.phase)){Tm();return}if(!ns.open&&n.code==="KeyC"&&!n.repeat&&St("view").click(),!ns.open&&n.code==="KeyE"&&jn&&!n.repeat){Dd();return}if(ns.open){n.code==="Escape"&&ns.close();return}if(n.code==="KeyM"){Nm();return}n.code==="Space"&&n.preventDefault(),!n.repeat&&n.code==="KeyE"&&Fd(),n.code==="KeyG"&&Im(),n.code==="KeyR"&&Gi(!Rt.phase),Vn.add(n.code)}};window.onkeyup=n=>Vn.delete(n.code);let Fm=0,Om=0;Mr.onpointerup=n=>{if(!jn||Math.hypot(n.clientX-Fm,n.clientY-Om)>8)return;const t=new g_;t.setFromCamera(new ot(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),un);const e=new D(jn.x,3,jn.z+(jn.x===88?6:-7));t.ray.intersectsBox(new Hs().setFromCenterAndSize(e,new D(jn.x<0?28:16,9,13)))&&Dd()};let Qn=-1,Ef=0,bf=0,Ll=-1;Mr.onpointerdown=n=>{Fm=n.clientX,Om=n.clientY,Qn=n.pointerId,Mr.setPointerCapture(Qn),Ef=n.clientX,bf=n.clientY};Mr.onpointermove=n=>{if(Qn!==n.pointerId)return;const t=(n.clientX-Ef)*.006;rt||Mt||qe?Cn-=t:jt-=t,Jn=we(Jn+(n.clientY-bf)*.004,-.31,.55),Ef=n.clientX,bf=n.clientY};Mr.onlostpointercapture=()=>Qn=-1;function zm(n){if(n.pointerId!==Ll)return;const t=Co.getBoundingClientRect(),e=n.clientX-t.left-t.width/2,i=n.clientY-t.top-t.height/2,s=Math.max(38,Math.hypot(e,i));wl=e/s,Tl=-i/s,wm.style.transform="translate("+wl*38+"px,"+-Tl*38+"px)"}Co.onpointerdown=n=>{Ll=n.pointerId,Co.setPointerCapture(Ll),zm(n)};Co.onpointermove=zm;function Xi(){Ll=-1,wl=Tl=0,wm.style.transform=""}Co.onlostpointercapture=Xi;for(const[n,t]of[["rise","Space"],["lower","KeyF"]]){const e=St(n);e.onpointerdown=i=>{e.setPointerCapture(i.pointerId),Vn.add(t)},e.onlostpointercapture=()=>Vn.delete(t)}window.onblur=()=>{Vn.clear(),Xi(),Qn=-1};const ts=n=>Number(Vn.has(n)),wf=1.12;function e5(n,t){if(!ci(n.x,n.z,wf,!0))for(let e=1;e<=18;e++)for(let i=0;i<32;i++){const s=t+(i%2?1:-1)*Math.ceil(i/2)*W/16,r=.18*Math.sin(s),o=.18*Math.cos(s),a=n.x+e*r,c=n.z+e*o;if(!ci(a,c,wf,!0))continue;let l=!0;for(let h=1;h<e;h++){const u=n.x+h*r,d=n.z+h*o;if(ss(u,d,.12,re(u,d),!0)){l=!1;break}}if(l){n.set(a,re(a,c),c);return}}}function n5(n,t,e){if(!Mt)return;const i=Mt.root.position;if(He()&&ge&&by(i)){const _=[[-4,-23],[3,-23],[-11,-23],[-17,-25],[0,-30],[6,-30],[-5,-32]].map(([p,m])=>new D(p,re(p,m),m)).find(p=>!ss(p.x,p.z,Mt.radius,p.y)&&[...Ni,...Fa,...Er,...vr].every(m=>m===Mt||m.root.position.distanceTo(p)>Mt.radius+m.radius));if(_){wy(i,_),Vn.clear(),Xi(),Qn=-1,vt=Pi=Cn=fn=0;return}}const s=!He()&&(br.get(Mt.root)?.damage??0)>=1;let r=ts("Space")-ts("KeyF");if(s){if(r=0,ge){if(!Ti)for(let _=0;_<=210&&!Ti;_+=2)for(let p=0;p<48;p++){const m=p*W/24,M=i.x+_*Math.sin(m),v=i.z+_*Math.cos(m);if(!nr(M,v,2)&&!$n(M,v)&&!Io(M,v)&&ci(M,v,1.65,!0)){Ti=new D(M,re(M,v),v);break}}if(e=t=vt=0,Ti){const _=Ti.x-i.x,p=Ti.z-i.z,m=Math.hypot(_,p);if(m>.15){const M=Math.min(m,n*10),v=i.x+_*M/m,x=i.z+p*M/m;ss(v,x,Mt.radius,i.y)||nr(v,x,1.5)&&i.y<39||i.y<re(v,x)+1?i.y+=n*8:(i.x=v,i.z=x,Mt.yaw=Math.atan2(_,p))}else r=-.55}}}else Ti=void 0;const o=$n(i.x,i.z)&&i.y>=Di(i.x)-.08;if((Mt.canFly||Ls)&&r>0&&!ge){if($n(i.x,i.z)&&!o){vt=0,fn=performance.now()+900,Mt.animate(n,0,!1);return}nr(i.x,i.z,.65)?fn=performance.now()+1200:(ge=!0,be=!1)}jt=Mt.root.rotation.y=Mt.yaw-=t*n*(ge?1.65:2.26),Qn<0&&(Cn*=Math.exp(-4*n));const a=s&&!ge?6:He()?ge?32:0:ge?23:11;He()&&!ge&&(e=0),vt=Fe.damp(vt,e<0?e*4:e*a,6,n);const c=i.x+Math.sin(jt)*vt*n,l=i.z+Math.cos(jt)*vt*n;function h(_,p,m){return!($n(_,p)&&m<Di(_)-.001&&m+3.45>Di(_))&&!ss(_,p,Mt.radius,m)&&(!nr(_,p,He()?3.72:.65)||m>(Math.abs(_)<19?38:9.5))&&($n(_,p)&&m>=Di(_)-.001||m>re(_,p)+3.5||ci(_,p,Mt.radius))}if(!ge&&!He()){if(e*vt<0){vt=0;return}be||e5(i,jt+(vt<0?W:0));const _=i.x,p=i.z;Bm(i,Math.sin(jt)*vt*n,Math.cos(jt)*vt*n,wf,!0),_<-39&&$n(i.x,i.z)&&(be=!0),i.x<-39&&(be=!1),Math.hypot(i.x-_,i.z-p)<1e-5&&(vt=0)}else(ge?h(c,l,i.y):ci(c,l,Mt.radius))?(i.x=c,i.z=l):(Math.abs(vt)>2?_o():or=!0,vt=0);const u=$n(i.x,i.z),d=Di(i.x),f=u&&i.y>=d-.001,g=ge?f?d:re(i.x,i.z):ar(i);if(ge){let _=we(i.y+r*10*n,g,100);u&&!f&&_+3.45>d&&(_=i.y,r>0&&_o()),_>=i.y||h(i.x,i.z,_)?i.y=_:r<0&&(fn=performance.now()+900,ss(i.x,i.z,Mt.radius,_)&&_o()),i.y<=g+.001&&r<=0&&!nr(i.x,i.z,.65)&&(f&&Math.abs(i.z-7)<=4-Mt.radius||!f&&ci(i.x,i.z,Mt.radius,!He()))&&(ge=!1,be=f,Ti=void 0)}ge||(i.y=g),Mt.animate(n,Math.abs(vt)/Math.max(1,a),ge),yd(n,Ls&&ge?i:void 0,jt)}function Bm(n,t,e,i,s=!1){if(!t&&!e)return;if(ci(n.x+t,n.z+e,i,s)){n.x+=t,n.z+=e,s||(vo=!1);return}const r=Math.hypot(t,e);let o=0,a=0,c=0;function l(u,d){const f=t*u+e*d;f>c&&ci(n.x+u,n.z+d,i,s)&&(c=f,o=u,a=d)}l(t,0),l(0,e);for(let u=1;(rt||s)&&u<=5;u++){const d=u*W/12,f=Math.cos(d),g=Math.sin(d);if(f*f*r*r<=c)break;for(const _ of[-1,1])l((t*f-e*g*_)*f,(t*g*_+e*f)*f)}const h=Math.sqrt(c)/r;if(h>.035&&(n.x+=o,n.z+=a),(rt||s)&&h<.65&&(Math.abs(vt)>2.2?_o():or=!0),rt&&(h<=.035?vt=0:vo||(vt*=Math.max(.35,h)),h>.035)){const u=Math.atan2(o*Math.sign(vt),a*Math.sign(vt)),d=Math.atan2(Math.sin(u-jt),Math.cos(u-jt));rt.yaw+=we(d,-.012,.012)}s||(vo=!0)}function i5(n){if(ul()&&Mt&&He()){const R=Ty(n,Mt.root);Mt.animate(n,0,!R),jt=Mt.yaw=Mt.root.rotation.y,R&&(ge=be=Ne=mn=!1,vt=Pi=Cn=0,Jn=.27,Vn.clear(),Xi());return}if(gn){JS(n);return}gu=or?0:gu+n,gu>.18&&(Rl=!1),or=!1;const t=(Mt?.root||rt?.root||yt).position;if(vS(n,t,!!rt&&!be,ci)&&(Math.abs(vt)>2?_o():or=!0,vt*=.965),rS(n,rt,vt),Rt.phase&&Rt.phase!=="go"){if(PS(n),Rt.phase==="finish"&&Rt.elapsed>=(Rt.laps===1?3:5)){Rd(446.9,-334,0);return}jt=Rt.car.yaw,vt=0;return}if(ES(n,(Mt?.root||rt?.root||yt).position,!!rt,ci),t5(n),!Hn.hidden)return;const e=we(wl+ts("KeyD")-ts("KeyA"),-1,1),i=we(Tl+ts("KeyW")-ts("KeyS"),-1,1),s=t.z>15&&(Math.abs(ds(t.x,t.z))<8||Math.abs(t.x)<9&&t.z<55),r=rt||Mt||qe?Math.abs(vt):Math.min(1,Math.hypot(e,i))*5.7,o=4*(s?520:t.z>15?960:3800);if(Al=Math.min(1,Al+r*n/o),qe){Qn<0&&(Cn*=Math.exp(-4*n)),jt-=e*n*1.72,vt=Fe.damp(vt,ts("Space")?0:i*(i<0?6:20),ts("Space")?7:2.4,n),Sy(jt,vt,n)||(Math.abs(vt)>2?_o():or=!0,vt=0),yt.position.copy(Dn.position),yt.position.y+=.21,yt.rotation.y=jt;return}if(Mt){n5(n,e,i);return}const a=(rt?.root||yt).position;let c=0,l=0;if(rt){const R=a.y<=ar(a)+.08+(rt.truck?Math.max(...rt.wheels.map(L=>L.userData.bump||0)):0);if(R){const L=br.get(rt.root)?.damage??0,F=1-.5*L*L,V=Math.min(be?9:1/0,rt.max*(a.z>15&&!rt.truck?.61:1))*F,k=Ry(vt,i,!!ts("Space"));k?vt=Math.sign(vt)*Math.max(0,Math.abs(vt)-k*n):vt+=i*n*(rt.truck?10:13),vt=we(vt,-9*F,V),vt*=Math.exp(-pr(a.x,a.z)*n*1.5),rt.yaw-=e*n*(vo&&Math.abs(vt)<2?(i||Math.sign(vt)||1)*.65:we(vt/4,-1,1))*(2.2-Math.abs(vt)*.025)}jt=rt.yaw,Qn<0&&(Cn*=Math.exp(-4*n));const y=R&&!be&&!rt.truck&&a.z<-15&&a.x<230&&!$n(a.x,a.z),E=jt+aS(n,e,vt,y);c=Math.sin(E)*vt*n,l=Math.cos(E)*vt*n;for(const L of rt.wheels)L.rotation.x+=vt*n/rt.r}else{const R=Math.min(1,Math.hypot(e,i)),y=n*5.7/Math.max(1,Math.hypot(e,i));c=(i*Math.sin(jt)-e*Math.cos(jt))*y,l=(i*Math.cos(jt)+e*Math.sin(jt))*y,R>.01&&(yt.rotation.y=Math.atan2(c,l)),gp+=n*11*R,$1(gp,R)}const h=rt?.radius??.39,u=a.x,d=a.z;if(Bm(a,c,l,h),Rt.phase==="go"&&(LS(n),String(Rt.phase)==="finish"&&(vt=0)),tc()&&rt){const R=Fe.smoothstep(-Rr(a.x,a.z),0,4);a.y=R*(-1.14+.09*Math.sin(performance.now()*.003)),Pi=0,vt=we(vt,-7,16),rt.root.rotation.set(.035*R*Math.sin(performance.now()*.002),jt,.05*R*Math.cos(performance.now()*.003),"YXZ");return}rt&&(vo||a.z>=-15||a.x>=230?Ja():cS(a,jt,rt.wheels)),u<-39&&$n(a.x,a.z)&&(be=!0),a.x<-39&&(be=!1),Ne&&Math.abs(a.x)<=4&&(!mn&&d<=4.5&&a.z>4.5?mn=!0:mn&&d>4.5&&a.z<=4.5&&(mn=!1)),be&&!mn&&a.x>=4&&a.x<=12&&(!Ne&&d>=-4.5&&a.z<-4.5?Ne=!0:Ne&&d<-4.5&&a.z>=-4.5&&(Ne=!1));let f=ar(a);if(!rt){const R=pr(a.x,a.z);a.y=Io(a.x,a.z)?.4:f+.05+R;return}const g=rt.wheels.map(R=>{const{x:y,z:E}=R.position,L=rt.truck?oy(a.x+y*Math.cos(jt)+E*Math.sin(jt),a.z-y*Math.sin(jt)+E*Math.cos(jt)):0;return R.userData.bump=L,L}),_=g.reduce((R,y)=>R+y)/4;f+=_;const p=a.y;Pi-=22*n,a.y+=Pi*n,be||u>=-39&&a.x<-39&&Math.abs(a.z-7)<4?(a.y=f,Pi=0):a.y<=f&&(a.y=f,Pi=_>0?0:we((f-p)/n,0,10));const m=Math.sin(jt),M=Math.cos(jt),v=(R,y)=>Math.atan2(re(a.x+R,a.z+y)-re(a.x-R,a.z-y),2),S=be&&!Ne&&Math.abs(a.x-8)<=4&&Math.abs(a.z)<=4.5?Math.atan(5.6/9):Ne&&!mn&&Math.abs(a.x)<=4&&Math.abs(a.z)<=4.5?-Math.atan(5.8/9):0,T=be&&$n(a.x,a.z)?.337:0,C=rt.root.rotation;C.y=jt,C.x=Fe.damp(C.x,a.y>f+.05?-Math.atan2(Pi,Math.abs(vt)+1):-v(m,M)+Math.atan2(g[0]+g[2]-g[1]-g[3],6.16)+M*S-m*T,10,n),C.z=Fe.damp(C.z,v(M,-m)+m*S+M*T+Math.atan2(g[2]+g[3]-g[0]-g[1],5.6),10,n),rt.wheels.forEach((R,y)=>{const E=g[y]-_+R.position.z*Math.sin(C.x)-R.position.x*Math.sin(C.z);R.position.y=Fe.damp(R.position.y,rt.r+(_?we(E,-.42,.52):0),35,n)})}function s5(){Dm();const n=(Mt?.root||rt?.root||yt).position,t=jt+Cn,e=rt===Mi||rt===zs||!!rt?.root.userData.army,i=n.clone();i.y+=e?2.45:qe?1.35:Mt?1.85:rt?rt.truck?1.55:1:1.23;const s=e?10:qe?8.3:be?7.2:He()?11:Mt?7:rt?8.6:4.7,r=new D(-Math.sin(t),(e?Math.max(.56,Math.tan(Jn)):Math.tan(Jn))+(Ne&&!mn&&Math.abs(n.x)<4&&Math.abs(n.z)<5?Math.max(0,-Math.cos(t)*.55):be&&!Ne&&Math.abs(n.x-8)<4&&Math.abs(n.z)<5?Math.max(0,Math.cos(t)*.55):0),-Math.cos(t));un.position.copy(i).addScaledVector(r,.25);for(let d=.3;d<=s+.01;d+=.2){const f=i.clone().addScaledVector(r,d);if(be&&!mn&&(f.y>19.12&&!(Ne&&Math.abs(f.x)<4&&(Math.abs(f.z)<4.5||n.y>17))||!Ne&&f.y>13.45&&!(Math.abs(f.x-8)<4&&Math.abs(f.z)<4.5)&&n.y<11||Math.abs(f.x-8)<4&&Math.abs(f.z)<4.5&&f.y<8.6+(4.5-f.z)*5.6/9)||!be&&$n(f.x,f.z)&&Math.abs(f.y-Di(f.x)+.16)<.36||ss(f.x,f.z,.18,f.y,!1,!1,Ad())||ge&&nr(f.x,f.z)&&f.y<(Math.abs(f.x)<19?21:9.5)||f.y<re(f.x,f.z)+.25)break;un.position.copy(f)}if(e&&!xo){const d=un.position.distanceTo(i);d<6&&(un.position.y+=6-d)}un.lookAt(i),gn&&(un.position.set(0,3.8,0),un.lookAt(gn.car.root.position.clone().add(new D(0,1.3,0)))),xo&&!gn&&(un.position.copy(n),un.position.y+=rt?rt.truck?2.45:1.32:Mt?He()?1.85:2.68:1.81,un.rotation.set(.16-Jn-(rt?.root.rotation.x||0),t+W,0,"YXZ")),jn=ge||gn?void 0:$S.find(d=>Math.hypot(n.x-d.x,n.z-d.z)<9),St("visit").hidden=!jn,St("visit").textContent=jn?"E · "+jn.name:"",iy(n);const o=performance.now()*.001;Jy(n),T1(o,n),yy(o,qe?vt:0,tc()?n:void 0,jt,vt),dy(o),mm(o,n),H1(o,n),W1(o,n),gS(o,rt,vt),I1(o,n),St("zone").textContent=n.z>526&&Rr(n.x,n.z)<55?qe?"Bergsee":Io(n.x,n.z)?"Bootssteg":"Strand":n.x>230&&n.z<=15?"Stadtpark":n.x>230&&n.z>15&&n.z<460?"Bergpass":mn?"3. OG · Autoausstellung":Ne?"2. OG · Werkstatt":be?Math.abs(n.x-8)<4&&Math.abs(n.z)<=4.5?"Rampe · Service":"1. OG · Waschhalle":Math.abs(n.z)<6&&n.x>51&&n.x<71?n.x<61?"Pflegeplatz":"Tierarztpraxis":Math.abs(n.x-25)<18&&Math.abs(n.z+50)<17?"Gruselhaus Albersdorf":n.x>53&&n.z>78?"Hüttenwald":n.x>58&&n.x<86&&n.z>14&&n.z<71?"Koppeln":n.x>24&&n.x<52&&n.z>14&&n.z<48?"Reitplatz":Math.abs(n.x+29)<9&&Math.abs(n.z+5)<9?"Heliport":Math.abs(n.x-38)<15&&Math.abs(n.z+3)<12?"Reitstall":Math.abs(n.z)<13&&Math.abs(n.x)<16?"Ultimative Garage":n.z>15?"Offroad":"City",St("speed").textContent=rt?rt.name+"  ·  "+Math.round(Math.abs(vt)*3.6)+" km/h":"";const a=Nd(),c=St("action");c.hidden=!rt&&!a,c.textContent=rt?performance.now()<fn?"Anhalten und Platz suchen":"Aussteigen":"Einsteigen · "+(a?.name??"");const l=Mt||!rt&&Um();if(l&&(c.hidden=!1,c.textContent=Mt?ge?"Flug · "+Math.round(n.y-re(n.x,n.z))+" m":He()?"Aussteigen":"Absteigen":(l.index===4?"Einsteigen · ":"Aufsteigen · ")+l.name,Mt&&performance.now()<fn&&(c.textContent=ge?"Freie Landefläche suchen":nr(n.x,n.z,.65)?"Erst ins Freie reiten":"Anhalten und Platz suchen")),Mt&&(St("speed").textContent=Mt.name+" · "+Math.round(Math.abs(vt)*3.6)+" km/h"),St("magic").hidden=Mt?.index!==1||Ls,St("flight").hidden=!Mt?.canFly&&!Ls,document.querySelector("footer").textContent=Mt?(He()?"WASD · Fliegen   /   E · Aussteigen":"WASD · Reiten   /   E · Absteigen")+(Mt.canFly||Ls?"   /   Leertaste · Steigen   /   F · Sinken & landen":Mt.index===1?"   /   G · Zauber erwecken":""):"WASD · Bewegen   /   Maus ziehen · Umsehen   /   E · Ein- & Aufsteigen   /   Leertaste · Handbremse",qe||!rt&&!Mt&&bm()){if(c.hidden=qe&&!Va(),c.textContent=qe?Va()?Math.abs(vt)>2?"Zum Anlegen bremsen":"Am Steg aussteigen":"Zum Steg zurück":"Einsteigen · Motorboot",qe){const d=140-n.x,f=562-n.z,g=Math.atan2(d,f)-jt,_=["↑","↖","←","↙","↓","↘","→","↗"][(Math.round(g*4/W)%8+8)%8];St("speed").textContent=Math.round(Math.abs(vt)*3.6)+" km/h · "+_+" Steg "+Math.round(Math.hypot(d,f))+" m"}document.querySelector("footer").textContent="WASD · Boot steuern   /   Leertaste · Bremsen   /   E · Am Steg ein- und aussteigen"}qS(n),Math.hypot(n.x-13,n.z-316)<17&&(St("zone").textContent="Pfadfinderlager"),(pn==="Spielhalle"||pn==="Leitstelle")&&(St("zone").textContent=pn);const h=Mt?.root||rt?.root||yt,u=h.visible;ul()&&(Ay(un,n),St("zone").textContent="Drachenrutsche",St("status").textContent="Drachenrutsche",St("speed").textContent="",c.hidden=St("flight").hidden=St("interact").hidden=!0),xo&&!gn&&!ul()&&(h.visible=!1),En.render(Xt,un),h.visible=u}Gi(!0);let km=!1,Tf=!1;const xu=()=>new Promise(n=>requestAnimationFrame(()=>n()));async function r5(){if(await xu(),await xu(),os.hidden||yr)return;const n=un.clone();n.position.set(0,2.6,-5.7),n.lookAt(0,1.25,0),n.updateMatrixWorld();const t=yt.position;I1(0,t),T1(0,t),mm(0,t),H1(0,t),W1(0,t),Y1(0,0,t),Xt.updateMatrixWorld();const e=new Ul().setFromProjectionMatrix(new pe().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),i=new Xa;if(Xt.traverseVisible(r=>{r instanceof ue&&e.intersectsObject(r)&&i.children.push(r)}),await En.compileAsync(i,n,Xt),await xu(),os.hidden||yr)return;const s=En.getViewport(new Te);try{En.setViewport(0,0,128,80),En.render(Xt,n),km=!0}finally{En.setViewport(s)}}const Hm=[["Ben",0,0,"#633824",0,"#e7352e","driver0"],["Noah",0,3,"#e1a553",1,"#008dae","driver1"],["Finn",0,6,"#342133",2,"#f78a12","driver2"],["Lina",1,2,"#a05a2e",2,"#ff00c8","lina"],["Mia",1,13,"#f4bd63",3,"#00ac81","driver4"],["Zoe",1,10,"#281c28",11,"#f23485","driver5"]];function o5(n){const[,t,e,i,s,r]=Hm[n];St("figure").selectedIndex=t,St("hair").selectedIndex=e,St("suit").selectedIndex=s,St("tone").value=i,St("paint").value=r,ec()}Hm.forEach(([n,t,,,,e,i],s)=>{const r=document.createElement("button"),o=new Image;o.alt="",o.src="./"+i+".webp",r.type="button",r.style.setProperty("--team",e),r.setAttribute("aria-label",n+(t?" · Mädchen":" · Junge")),r.append(o,n),St("drivers").append(r),r.onclick=()=>{o5(s),St("avatar").requestSubmit()}});r5().catch(()=>{});let Ma=performance.now();function so(n){if(Tf){Tf=!1,Ma=n,requestAnimationFrame(so);return}let t=Math.min(.1,(n-Ma)/1e3);if(Ma=n,os.hidden||yr){const s=!os.hidden||ns.open||!ls.hidden||!!gn||!Hn.hidden;sS(rt,s),tS("city",Math.abs(mo),s),eS(Rt.phase?"f1":qe?"marine":rt?rt.truck?"v8":"auto":He()?"rotor":Mt&&!ge?"pony":void 0,vt,s,!!Mt&&!He())}if(!Hn.hidden){requestAnimationFrame(so);return}if(!os.hidden&&yr&&Lr&&ZS(),!os.hidden||!ls.hidden){requestAnimationFrame(so);return}const e=t;if(bS(t),Y1(n*.001,t,(Oo()?.root||yt).position),ns.open){ns.render(t),requestAnimationFrame(so);return}for(;t>0&&Hn.hidden;){const s=Math.min(t,.008333333333333333);i5(s),t-=s}const i=rt||(He()?void 0:Mt);zS(e,i?.root,vt,i?br.get(i.root)?.damage??0:0,!!rt,!!rt?.truck,ge||be||tc()),s5(),St("loading").hidden||(St("loading").hidden=!0),requestAnimationFrame(so)}requestAnimationFrame(so);
