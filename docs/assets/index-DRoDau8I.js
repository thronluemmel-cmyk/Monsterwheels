(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Af="180",$m=0,Gd=1,jm=2,yp=1,Sp=2,Ji=3,Ds=0,kn=1,zn=2,As=0,lo=1,tl=2,Wd=3,Xd=4,Km=5,tr=100,Jm=101,Qm=102,tg=103,eg=104,ng=200,ig=201,sg=202,rg=203,Mu=204,yu=205,og=206,ag=207,cg=208,lg=209,hg=210,ug=211,fg=212,dg=213,pg=214,Su=0,bu=1,Eu=2,yo=3,wu=4,Tu=5,Au=6,Ru=7,bp=0,mg=1,gg=2,Rs=0,_g=1,xg=2,vg=3,Mg=4,yg=5,Sg=6,bg=7,Ep=300,So=301,bo=302,el=303,Cu=304,Ul=306,Sa=1e3,ir=1001,Pu=1002,Kn=1003,Eg=1004,rc=1005,gi=1006,ph=1007,sr=1008,wg=1008,Oi=1009,wp=1010,Tp=1011,ba=1012,Rf=1013,dr=1014,Ii=1015,Xa=1016,Cf=1017,Pf=1018,Ea=1020,Ap=35902,Rp=35899,Cp=1021,Pp=1022,_i=1023,wa=1026,Ta=1027,Nl=1028,Lf=1029,Lp=1030,Df=1031,If=1033,Vc=33776,Gc=33777,Wc=33778,Xc=33779,Lu=35840,Du=35841,Iu=35842,Uu=35843,Nu=36196,Fu=37492,zu=37496,Ou=37808,Bu=37809,ku=37810,Hu=37811,Vu=37812,Gu=37813,Wu=37814,Xu=37815,qu=37816,Yu=37817,Zu=37818,$u=37819,ju=37820,Ku=37821,Ju=36492,Qu=36494,tf=36495,ef=36283,nf=36284,sf=36285,rf=36286,Tg=3200,Ag=3201,Dp=0,Rg=1,bs="",cn="srgb",Eo="srgb-linear",nl="linear",Pe="srgb",Ur=7680,qd=519,Cg=512,Pg=513,Lg=514,Ip=515,Dg=516,Ig=517,Ug=518,Ng=519,of=35044,Uf=35048,Yd="300 es",Ui=2e3,il=2001;class Lo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zd=1234567;const ca=Math.PI/180,Aa=180/Math.PI;function zi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function Nf(n,t){return(n%t+t)%t}function Fg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function zg(n,t,e){return n!==t?(e-n)/(t-n):0}function la(n,t,e){return(1-e)*n+e*t}function Og(n,t,e,i){return la(n,t,1-Math.exp(-e*i))}function Bg(n,t=1){return t-Math.abs(Nf(n,t*2)-t)}function kg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Hg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Vg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Gg(n,t){return n+Math.random()*(t-n)}function Wg(n){return n*(.5-Math.random())}function Xg(n){n!==void 0&&(Zd=n);let t=Zd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qg(n){return n*ca}function Yg(n){return n*Aa}function Zg(n){return(n&n-1)===0&&n!==0}function $g(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function jg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Kg(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function be(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Fe={DEG2RAD:ca,RAD2DEG:Aa,generateUUID:zi,clamp:ce,euclideanModulo:Nf,mapLinear:Fg,inverseLerp:zg,lerp:la,damp:Og,pingpong:Bg,smoothstep:kg,smootherstep:Hg,randInt:Vg,randFloat:Gg,randFloatSpread:Wg,seededRandom:Xg,degToRad:qg,radToDeg:Yg,isPowerOfTwo:Zg,ceilPowerOfTwo:$g,floorPowerOfTwo:jg,setQuaternionFromProperEuler:Kg,normalize:be,denormalize:pi};class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Tr{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let p=1-a;const m=c*d+l*f+h*g+u*_,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const S=Math.sqrt(v),A=Math.atan2(S,m*M);p=Math.sin(p*A)/S,a=Math.sin(a*A)/S}const x=a*M;if(c=c*p+d*x,l=l*p+f*x,h=h*p+g*x,u=u*p+_*x,p===1-a){const S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($d.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($d.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return mh.copy(this).projectOnVector(t),this.sub(mh)}reflect(t){return this.sub(mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const mh=new D,$d=new Tr;class se{constructor(t,e,i,s,r,o,a,c,l){se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],p=s[3],m=s[6],M=s[1],v=s[4],x=s[7],S=s[2],A=s[5],C=s[8];return r[0]=o*_+a*M+c*S,r[3]=o*p+a*v+c*A,r[6]=o*m+a*x+c*C,r[1]=l*_+h*M+u*S,r[4]=l*p+h*v+u*A,r[7]=l*m+h*x+u*C,r[2]=d*_+f*M+g*S,r[5]=d*p+f*v+g*A,r[8]=d*m+f*x+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(gh.makeScale(t,e)),this}rotate(t){return this.premultiply(gh.makeRotation(-t)),this}translate(t,e){return this.premultiply(gh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const gh=new se;function Up(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jg(){const n=Ra("canvas");return n.style.display="block",n}const jd={};function Ca(n){n in jd||(jd[n]=!0,console.warn(n))}function Qg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Kd=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jd=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function t2(){const n={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(s.r=ho(s.r),s.g=ho(s.g),s.b=ho(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bs?nl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ca("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ca("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Eo]:{primaries:t,whitePoint:i,transfer:nl,toXYZ:Kd,fromXYZ:Jd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:i,transfer:Pe,toXYZ:Kd,fromXYZ:Jd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}const ve=t2();function as(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ho(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Nr;class e2{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Nr===void 0&&(Nr=Ra("canvas")),Nr.width=t.width,Nr.height=t.height;const s=Nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Nr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ra("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(as(e[i]/255)*255):e[i]=as(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let n2=0;class Ff{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:n2++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_h(s[o].image)):r.push(_h(s[o]))}else r=_h(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function _h(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?e2.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let i2=0;const xh=new D;class xn extends Lo{constructor(t=xn.DEFAULT_IMAGE,e=xn.DEFAULT_MAPPING,i=ir,s=ir,r=gi,o=sr,a=_i,c=Oi,l=xn.DEFAULT_ANISOTROPY,h=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i2++}),this.uuid=zi(),this.name="",this.source=new Ff(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xh).x}get height(){return this.source.getSize(xh).y}get depth(){return this.source.getSize(xh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ep)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sa:t.x=t.x-Math.floor(t.x);break;case ir:t.x=t.x<0?0:1;break;case Pu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sa:t.y=t.y-Math.floor(t.y);break;case ir:t.y=t.y<0?0:1;break;case Pu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Ep;xn.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,i=0,s=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,x=(f+1)/2,S=(m+1)/2,A=(h+d)/4,C=(u+_)/4,R=(g+p)/4;return v>x&&v>S?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=A/i,r=C/i):x>S?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=A/s,r=R/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=C/r,s=R/r),this.set(i,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class s2 extends Lo{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new xn(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:gi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ff(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Is extends s2{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Np extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class r2 extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hs{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oc.copy(i.boundingBox)),oc.applyMatrix4(t.matrixWorld),this.union(oc)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ko),ac.subVectors(this.max,ko),Fr.subVectors(t.a,ko),zr.subVectors(t.b,ko),Or.subVectors(t.c,ko),gs.subVectors(zr,Fr),_s.subVectors(Or,zr),qs.subVectors(Fr,Or);let e=[0,-gs.z,gs.y,0,-_s.z,_s.y,0,-qs.z,qs.y,gs.z,0,-gs.x,_s.z,0,-_s.x,qs.z,0,-qs.x,-gs.y,gs.x,0,-_s.y,_s.x,0,-qs.y,qs.x,0];return!vh(e,Fr,zr,Or,ac)||(e=[1,0,0,0,1,0,0,0,1],!vh(e,Fr,zr,Or,ac))?!1:(cc.crossVectors(gs,_s),e=[cc.x,cc.y,cc.z],vh(e,Fr,zr,Or,ac))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Yi=[new D,new D,new D,new D,new D,new D,new D,new D],hi=new D,oc=new Hs,Fr=new D,zr=new D,Or=new D,gs=new D,_s=new D,qs=new D,ko=new D,ac=new D,cc=new D,Ys=new D;function vh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ys.fromArray(n,r);const a=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),c=t.dot(Ys),l=e.dot(Ys),h=i.dot(Ys);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const o2=new Hs,Ho=new D,Mh=new D;class Do{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):o2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ho.subVectors(t,this.center);const e=Ho.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ho,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ho.copy(t.center).add(Mh)),this.expandByPoint(Ho.copy(t.center).sub(Mh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Zi=new D,yh=new D,lc=new D,xs=new D,Sh=new D,hc=new D,bh=new D;class zf{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){yh.copy(t).add(e).multiplyScalar(.5),lc.copy(e).sub(t).normalize(),xs.copy(this.origin).sub(yh);const r=t.distanceTo(e)*.5,o=-this.direction.dot(lc),a=xs.dot(this.direction),c=-xs.dot(lc),l=xs.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yh).addScaledVector(lc,d),f}intersectSphere(t,e){Zi.subVectors(t.center,this.origin);const i=Zi.dot(this.direction),s=Zi.dot(Zi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,i,s,r){Sh.subVectors(e,t),hc.subVectors(i,t),bh.crossVectors(Sh,hc);let o=this.direction.dot(bh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xs.subVectors(this.origin,t);const c=a*this.direction.dot(hc.crossVectors(xs,hc));if(c<0)return null;const l=a*this.direction.dot(Sh.cross(xs));if(l<0||c+l>o)return null;const h=-a*xs.dot(bh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,i,s,r,o,a,c,l,h,u,d,f,g,_,p){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,d,f,g,_,p)}set(t,e,i,s,r,o,a,c,l,h,u,d,f,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Br.setFromMatrixColumn(t,0).length(),r=1/Br.setFromMatrixColumn(t,1).length(),o=1/Br.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(a2,t,c2)}lookAt(t,e,i){const s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),vs.crossVectors(i,qn),vs.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),vs.crossVectors(i,qn)),vs.normalize(),uc.crossVectors(qn,vs),s[0]=vs.x,s[4]=uc.x,s[8]=qn.x,s[1]=vs.y,s[5]=uc.y,s[9]=qn.y,s[2]=vs.z,s[6]=uc.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],M=i[3],v=i[7],x=i[11],S=i[15],A=s[0],C=s[4],R=s[8],y=s[12],b=s[1],L=s[5],F=s[9],V=s[13],k=s[2],H=s[6],q=s[10],j=s[14],Y=s[3],ft=s[7],bt=s[11],Pt=s[15];return r[0]=o*A+a*b+c*k+l*Y,r[4]=o*C+a*L+c*H+l*ft,r[8]=o*R+a*F+c*q+l*bt,r[12]=o*y+a*V+c*j+l*Pt,r[1]=h*A+u*b+d*k+f*Y,r[5]=h*C+u*L+d*H+f*ft,r[9]=h*R+u*F+d*q+f*bt,r[13]=h*y+u*V+d*j+f*Pt,r[2]=g*A+_*b+p*k+m*Y,r[6]=g*C+_*L+p*H+m*ft,r[10]=g*R+_*F+p*q+m*bt,r[14]=g*y+_*V+p*j+m*Pt,r[3]=M*A+v*b+x*k+S*Y,r[7]=M*C+v*L+x*H+S*ft,r[11]=M*R+v*F+x*q+S*bt,r[15]=M*y+v*V+x*j+S*Pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*f-i*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+p*(+e*l*u-e*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+m*(-s*a*h-e*c*u+e*a*d+s*o*u-i*o*d+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],M=u*p*l-_*d*l+_*c*f-a*p*f-u*c*m+a*d*m,v=g*d*l-h*p*l-g*c*f+o*p*f+h*c*m-o*d*m,x=h*_*l-g*u*l+g*a*f-o*_*f-h*a*m+o*u*m,S=g*u*c-h*_*c-g*a*d+o*_*d+h*a*p-o*u*p,A=e*M+i*v+s*x+r*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=M*C,t[1]=(_*d*r-u*p*r-_*s*f+i*p*f+u*s*m-i*d*m)*C,t[2]=(a*p*r-_*c*r+_*s*l-i*p*l-a*s*m+i*c*m)*C,t[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*f-i*c*f)*C,t[4]=v*C,t[5]=(h*p*r-g*d*r+g*s*f-e*p*f-h*s*m+e*d*m)*C,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*C,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*C,t[8]=x*C,t[9]=(g*u*r-h*_*r-g*i*f+e*_*f+h*i*m-e*u*m)*C,t[10]=(o*_*r-g*a*r+g*i*l-e*_*l-o*i*m+e*a*m)*C,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*f-e*a*f)*C,t[12]=S*C,t[13]=(h*_*s-g*u*s+g*i*d-e*_*d-h*i*p+e*u*p)*C,t[14]=(g*a*s-o*_*s-g*i*c+e*_*c+o*i*p-e*a*p)*C,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*d+e*a*d)*C,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,p=o*u,m=a*u,M=c*l,v=c*h,x=c*u,S=i.x,A=i.y,C=i.z;return s[0]=(1-(_+m))*S,s[1]=(f+x)*S,s[2]=(g-v)*S,s[3]=0,s[4]=(f-x)*A,s[5]=(1-(d+m))*A,s[6]=(p+M)*A,s[7]=0,s[8]=(g+v)*C,s[9]=(p-M)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Br.set(s[0],s[1],s[2]).length();const o=Br.set(s[4],s[5],s[6]).length(),a=Br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ui.copy(this);const l=1/r,h=1/o,u=1/a;return ui.elements[0]*=l,ui.elements[1]*=l,ui.elements[2]*=l,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ui,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Ui)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===il)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ui,c=!1){const l=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Ui)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===il)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Br=new D,ui=new pe,a2=new D(0,0,0),c2=new D(1,1,1),vs=new D,uc=new D,qn=new D,Qd=new pe,t0=new Tr;class Bi{constructor(t=0,e=0,i=0,s=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return t0.setFromEuler(this),this.setFromQuaternion(t0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class Of{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let l2=0;const e0=new D,kr=new Tr,$i=new pe,fc=new D,Vo=new D,h2=new D,u2=new Tr,n0=new D(1,0,0),i0=new D(0,1,0),s0=new D(0,0,1),r0={type:"added"},f2={type:"removed"},Hr={type:"childadded",child:null},Eh={type:"childremoved",child:null};class Ke extends Lo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l2++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();const t=new D,e=new Bi,i=new Tr,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new se}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Of,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.multiply(kr),this}rotateOnWorldAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.premultiply(kr),this}rotateX(t){return this.rotateOnAxis(n0,t)}rotateY(t){return this.rotateOnAxis(i0,t)}rotateZ(t){return this.rotateOnAxis(s0,t)}translateOnAxis(t,e){return e0.copy(t).applyQuaternion(this.quaternion),this.position.add(e0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(n0,t)}translateY(t){return this.translateOnAxis(i0,t)}translateZ(t){return this.translateOnAxis(s0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fc.copy(t):fc.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Vo,fc,this.up):$i.lookAt(fc,Vo,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),kr.setFromRotationMatrix($i),this.quaternion.premultiply(kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(r0),Hr.child=t,this.dispatchEvent(Hr),Hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(f2),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(r0),Hr.child=t,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,t,h2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,u2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ke.DEFAULT_UP=new D(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fi=new D,ji=new D,wh=new D,Ki=new D,Vr=new D,Gr=new D,o0=new D,Th=new D,Ah=new D,Rh=new D,Ch=new Te,Ph=new Te,Lh=new Te;class ai{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),fi.subVectors(t,e),s.cross(fi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){fi.subVectors(s,e),ji.subVectors(i,e),wh.subVectors(t,e);const o=fi.dot(fi),a=fi.dot(ji),c=fi.dot(wh),l=ji.dot(ji),h=ji.dot(wh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ki.x),c.addScaledVector(o,Ki.y),c.addScaledVector(a,Ki.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ch.setScalar(0),Ph.setScalar(0),Lh.setScalar(0),Ch.fromBufferAttribute(t,e),Ph.fromBufferAttribute(t,i),Lh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ch,r.x),o.addScaledVector(Ph,r.y),o.addScaledVector(Lh,r.z),o}static isFrontFacing(t,e,i,s){return fi.subVectors(i,e),ji.subVectors(t,e),fi.cross(ji).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),fi.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ai.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ai.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return ai.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return ai.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ai.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Vr.subVectors(s,i),Gr.subVectors(r,i),Th.subVectors(t,i);const c=Vr.dot(Th),l=Gr.dot(Th);if(c<=0&&l<=0)return e.copy(i);Ah.subVectors(t,s);const h=Vr.dot(Ah),u=Gr.dot(Ah);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Vr,o);Rh.subVectors(t,r);const f=Vr.dot(Rh),g=Gr.dot(Rh);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Gr,a);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return o0.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(o0,a);const m=1/(p+_+d);return o=_*m,a=d*m,e.copy(i).addScaledVector(Vr,o).addScaledVector(Gr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},dc={h:0,s:0,l:0};function Dh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Kt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ve.workingColorSpace){if(t=Nf(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Dh(o,r,t+1/3),this.g=Dh(o,r,t),this.b=Dh(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){const i=Fp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=ho(t.r),this.g=ho(t.g),this.b=ho(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return ve.workingToColorSpace(yn.copy(this),t),Math.round(ce(yn.r*255,0,255))*65536+Math.round(ce(yn.g*255,0,255))*256+Math.round(ce(yn.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(yn.copy(this),e);const i=yn.r,s=yn.g,r=yn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=cn){ve.workingToColorSpace(yn.copy(this),t);const e=yn.r,i=yn.g,s=yn.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ms),this.setHSL(Ms.h+t,Ms.s+e,Ms.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ms),t.getHSL(dc);const i=la(Ms.h,dc.h,e),s=la(Ms.s,dc.s,e),r=la(Ms.l,dc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new Kt;Kt.NAMES=Fp;let d2=0;class Ar extends Lo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d2++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=lo,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mu,this.blendDst=yu,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==lo&&(i.blending=this.blending),this.side!==Ds&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Mu&&(i.blendSrc=this.blendSrc),this.blendDst!==yu&&(i.blendDst=this.blendDst),this.blendEquation!==tr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==yo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class un extends Ar{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=bp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const tn=new D,pc=new ot;let p2=0;class Ln{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=of,this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)pc.fromBufferAttribute(this,e),pc.applyMatrix3(t),this.setXY(e,pc.x,pc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=be(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==of&&(t.usage=this.usage),t}}class zp extends Ln{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Op extends Ln{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class fe extends Ln{constructor(t,e,i){super(new Float32Array(t),e,i)}}let m2=0;const si=new pe,Ih=new Ke,Wr=new D,Yn=new Hs,Go=new Hs,on=new D;class Qe extends Lo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m2++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Up(t)?Op:zp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,i){return si.makeTranslation(t,e,i),this.applyMatrix4(si),this}scale(t,e,i){return si.makeScale(t,e,i),this.applyMatrix4(si),this}lookAt(t){return Ih.lookAt(t),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Do);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Yn.min,Go.min),Yn.expandByPoint(on),on.addVectors(Yn.max,Go.max),Yn.expandByPoint(on)):(Yn.expandByPoint(Go.min),Yn.expandByPoint(Go.max))}Yn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(on));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)on.fromBufferAttribute(a,l),c&&(Wr.fromBufferAttribute(t,l),on.add(Wr)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ln(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new D,c[R]=new D;const l=new D,h=new D,u=new D,d=new ot,f=new ot,g=new ot,_=new D,p=new D;function m(R,y,b){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,b),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[R].add(_),a[y].add(_),a[b].add(_),c[R].add(p),c[y].add(p),c[b].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,y=M.length;R<y;++R){const b=M[R],L=b.start,F=b.count;for(let V=L,k=L+F;V<k;V+=3)m(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const v=new D,x=new D,S=new D,A=new D;function C(R){S.fromBufferAttribute(s,R),A.copy(S);const y=a[R];v.copy(y),v.sub(S.multiplyScalar(S.dot(y))).normalize(),x.crossVectors(A,y);const L=x.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,L)}for(let R=0,y=M.length;R<y;++R){const b=M[R],L=b.start,F=b.count;for(let V=L,k=L+F;V<k;V+=3)C(t.getX(V+0)),C(t.getX(V+1)),C(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ln(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new Ln(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Qe,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const a0=new pe,Zs=new zf,mc=new Do,c0=new D,gc=new D,_c=new D,xc=new D,Uh=new D,vc=new D,l0=new D,Mc=new D;class ue extends Ke{constructor(t=new Qe,e=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){vc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Uh.fromBufferAttribute(u,t),o?vc.addScaledVector(Uh,h):vc.addScaledVector(Uh.sub(e),h))}e.add(vc)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mc.copy(i.boundingSphere),mc.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(mc.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(mc,c0)===null||Zs.origin.distanceToSquared(c0)>(t.far-t.near)**2))&&(a0.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(a0),!(i.boundingBox!==null&&Zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=M,S=v;x<S;x+=3){const A=a.getX(x),C=a.getX(x+1),R=a.getX(x+2);s=yc(this,m,t,i,l,h,u,A,C,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const M=a.getX(p),v=a.getX(p+1),x=a.getX(p+2);s=yc(this,o,t,i,l,h,u,M,v,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),v=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let x=M,S=v;x<S;x+=3){const A=x,C=x+1,R=x+2;s=yc(this,m,t,i,l,h,u,A,C,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const M=p,v=p+1,x=p+2;s=yc(this,o,t,i,l,h,u,M,v,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function g2(n,t,e,i,s,r,o,a){let c;if(t.side===kn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ds,a),c===null)return null;Mc.copy(a),Mc.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Mc);return l<e.near||l>e.far?null:{distance:l,point:Mc.clone(),object:n}}function yc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,gc),n.getVertexPosition(c,_c),n.getVertexPosition(l,xc);const h=g2(n,t,e,i,gc,_c,xc,l0);if(h){const u=new D;ai.getBarycoord(l0,gc,_c,xc,u),s&&(h.uv=ai.getInterpolatedAttribute(s,a,c,l,u,new ot)),r&&(h.uv1=ai.getInterpolatedAttribute(r,a,c,l,u,new ot)),o&&(h.normal=ai.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new D,materialIndex:0};ai.getNormal(gc,_c,xc,d.normal),h.face=d,h.barycoord=u}return h}class Vs extends Qe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function g(_,p,m,M,v,x,S,A,C,R,y){const b=x/C,L=S/R,F=x/2,V=S/2,k=A/2,H=C+1,q=R+1;let j=0,Y=0;const ft=new D;for(let bt=0;bt<q;bt++){const Pt=bt*L-V;for(let ne=0;ne<H;ne++){const de=ne*b-F;ft[_]=de*M,ft[p]=Pt*v,ft[m]=k,l.push(ft.x,ft.y,ft.z),ft[_]=0,ft[p]=0,ft[m]=A>0?1:-1,h.push(ft.x,ft.y,ft.z),u.push(ne/C),u.push(1-bt/R),j+=1}}for(let bt=0;bt<R;bt++)for(let Pt=0;Pt<C;Pt++){const ne=d+Pt+H*bt,de=d+Pt+H*(bt+1),Se=d+(Pt+1)+H*(bt+1),me=d+(Pt+1)+H*bt;c.push(ne,de,me),c.push(de,Se,me),Y+=6}a.addGroup(f,Y,y),f+=Y,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function wo(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Rn(n){const t={};for(let e=0;e<n.length;e++){const i=wo(n[e]);for(const s in i)t[s]=i[s]}return t}function _2(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}const x2={clone:wo,merge:Rn};var v2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hs extends Ar{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v2,this.fragmentShader=M2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wo(t.uniforms),this.uniformsGroups=_2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class kp extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ys=new D,h0=new ot,u0=new ot;class Fn extends kp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Aa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ys.x,ys.y).multiplyScalar(-t/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ys.x,ys.y).multiplyScalar(-t/ys.z)}getViewSize(t,e){return this.getViewBounds(t,h0,u0),e.subVectors(u0,h0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ca*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Xr=-90,qr=1;class y2 extends Ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Fn(Xr,qr,t,e);s.layers=this.layers,this.add(s);const r=new Fn(Xr,qr,t,e);r.layers=this.layers,this.add(r);const o=new Fn(Xr,qr,t,e);o.layers=this.layers,this.add(o);const a=new Fn(Xr,qr,t,e);a.layers=this.layers,this.add(a);const c=new Fn(Xr,qr,t,e);c.layers=this.layers,this.add(c);const l=new Fn(Xr,qr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===il)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Hp extends xn{constructor(t=[],e=So,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class S2 extends Is{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Hp(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vs(5,5,5),r=new hs({name:"CubemapFromEquirect",uniforms:wo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kn,blending:As});r.uniforms.tEquirect.value=e;const o=new ue(s,r),a=e.minFilter;return e.minFilter===sr&&(e.minFilter=gi),new y2(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class ee extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const b2={type:"move"};class Nh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,i),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(b2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ee;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Bf{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new Bf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class qa extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class E2{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=of,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const An=new D;class sl{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=be(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array),r=be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new sl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Vp extends Ar{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Yr;const Wo=new D,Zr=new D,$r=new D,jr=new ot,Xo=new ot,Gp=new pe,Sc=new D,qo=new D,bc=new D,f0=new ot,Fh=new ot,d0=new ot;class w2 extends Ke{constructor(t=new Vp){if(super(),this.isSprite=!0,this.type="Sprite",Yr===void 0){Yr=new Qe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new E2(e,5);Yr.setIndex([0,1,2,0,2,3]),Yr.setAttribute("position",new sl(i,3,0,!1)),Yr.setAttribute("uv",new sl(i,2,3,!1))}this.geometry=Yr,this.material=t,this.center=new ot(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zr.setFromMatrixScale(this.matrixWorld),Gp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$r.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zr.multiplyScalar(-$r.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Ec(Sc.set(-.5,-.5,0),$r,o,Zr,s,r),Ec(qo.set(.5,-.5,0),$r,o,Zr,s,r),Ec(bc.set(.5,.5,0),$r,o,Zr,s,r),f0.set(0,0),Fh.set(1,0),d0.set(1,1);let a=t.ray.intersectTriangle(Sc,qo,bc,!1,Wo);if(a===null&&(Ec(qo.set(-.5,.5,0),$r,o,Zr,s,r),Fh.set(0,1),a=t.ray.intersectTriangle(Sc,bc,qo,!1,Wo),a===null))return;const c=t.ray.origin.distanceTo(Wo);c<t.near||c>t.far||e.push({distance:c,point:Wo.clone(),uv:ai.getInterpolation(Wo,Sc,qo,bc,f0,Fh,d0,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ec(n,t,e,i,s,r){jr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Xo.x=r*jr.x-s*jr.y,Xo.y=s*jr.x+r*jr.y):Xo.copy(jr),n.copy(t),n.x+=Xo.x,n.y+=Xo.y,n.applyMatrix4(Gp)}class Wp extends xn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Kn,h=Kn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class p0 extends Ln{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Kr=new pe,m0=new pe,wc=[],g0=new Hs,T2=new pe,Yo=new ue,Zo=new Do;class ki extends ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new p0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,T2)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Kr),g0.copy(t.boundingBox).applyMatrix4(Kr),this.boundingBox.union(g0)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Do),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Kr),Zo.copy(t.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(Zo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Yo.geometry=this.geometry,Yo.material=this.material,Yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zo.copy(this.boundingSphere),Zo.applyMatrix4(i),t.ray.intersectsSphere(Zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Kr),m0.multiplyMatrices(i,Kr),Yo.matrixWorld=m0,Yo.raycast(t,wc);for(let o=0,a=wc.length;o<a;o++){const c=wc[o];c.instanceId=r,c.object=this,e.push(c)}wc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new p0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wp(new Float32Array(s*this.count),s,this.count,Nl,Ii));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const zh=new D,A2=new D,R2=new se;class Js{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=zh.subVectors(i,e).cross(A2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(zh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||R2.getNormalMatrix(t),s=this.coplanarPoint(zh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $s=new Do,C2=new ot(.5,.5),Tc=new D;class Fl{constructor(t=new Js,e=new Js,i=new Js,s=new Js,r=new Js,o=new Js){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ui,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],M=r[12],v=r[13],x=r[14],S=r[15];if(s[0].setComponents(l-o,f-h,m-g,S-M).normalize(),s[1].setComponents(l+o,f+h,m+g,S+M).normalize(),s[2].setComponents(l+a,f+u,m+_,S+v).normalize(),s[3].setComponents(l-a,f-u,m-_,S-v).normalize(),i)s[4].setComponents(c,d,p,x).normalize(),s[5].setComponents(l-c,f-d,m-p,S-x).normalize();else if(s[4].setComponents(l-c,f-d,m-p,S-x).normalize(),e===Ui)s[5].setComponents(l+c,f+d,m+p,S+x).normalize();else if(e===il)s[5].setComponents(c,d,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(t){$s.center.set(0,0,0);const e=C2.distanceTo(t.center);return $s.radius=.7071067811865476+e,$s.applyMatrix4(t.matrixWorld),this.intersectsSphere($s)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Tc.x=s.normal.x>0?t.max.x:t.min.x,Tc.y=s.normal.y>0?t.max.y:t.min.y,Tc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xp extends Ar{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const _0=new pe,af=new zf,Ac=new Do,Rc=new D;class P2 extends Ke{constructor(t=new Qe,e=new Xp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ac.copy(i.boundingSphere),Ac.applyMatrix4(s),Ac.radius+=r,t.ray.intersectsSphere(Ac)===!1)return;_0.copy(s).invert(),af.copy(t.ray).applyMatrix4(_0);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const p=l.getX(g);Rc.fromBufferAttribute(u,p),x0(Rc,p,c,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Rc.fromBufferAttribute(u,g),x0(Rc,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function x0(n,t,e,i,s,r,o){const a=af.distanceSqToPoint(n);if(a<e){const c=new D;af.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Rr extends xn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qp extends xn{constructor(t,e,i=dr,s,r,o,a=Kn,c=Kn,l,h=wa,u=1){if(h!==wa&&h!==Ta)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ff(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Yp extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class kf extends Qe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new D,h=new ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kf(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ln extends Qe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],p=i/2;let m=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function M(){const x=new D,S=new D;let A=0;const C=(e-t)/i;for(let R=0;R<=r;R++){const y=[],b=R/r,L=b*(e-t)+t;for(let F=0;F<=s;F++){const V=F/s,k=V*c+a,H=Math.sin(k),q=Math.cos(k);S.x=L*H,S.y=-b*i+p,S.z=L*q,u.push(S.x,S.y,S.z),x.set(H,C,q).normalize(),d.push(x.x,x.y,x.z),f.push(V,1-b),y.push(g++)}_.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){const b=_[y][R],L=_[y+1][R],F=_[y+1][R+1],V=_[y][R+1];(t>0||y!==0)&&(h.push(b,L,V),A+=3),(e>0||y!==r-1)&&(h.push(L,F,V),A+=3)}l.addGroup(m,A,0),m+=A}function v(x){const S=g,A=new ot,C=new D;let R=0;const y=x===!0?t:e,b=x===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,p*b,0),d.push(0,b,0),f.push(.5,.5),g++;const L=g;for(let F=0;F<=s;F++){const k=F/s*c+a,H=Math.cos(k),q=Math.sin(k);C.x=y*q,C.y=p*b,C.z=y*H,u.push(C.x,C.y,C.z),d.push(0,b,0),A.x=H*.5+.5,A.y=q*.5*b+.5,f.push(A.x,A.y),g++}for(let F=0;F<s;F++){const V=S+F,k=L+F;x===!0?h.push(k,k+1,V):h.push(k+1,k,V),R+=3}l.addGroup(m,R,x===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gn extends ln{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Gn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zl extends Qe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const v=new D,x=new D,S=new D;for(let A=0;A<e.length;A+=3)f(e[A+0],v),f(e[A+1],x),f(e[A+2],S),c(v,x,S,M)}function c(M,v,x,S){const A=S+1,C=[];for(let R=0;R<=A;R++){C[R]=[];const y=M.clone().lerp(x,R/A),b=v.clone().lerp(x,R/A),L=A-R;for(let F=0;F<=L;F++)F===0&&R===A?C[R][F]=y:C[R][F]=y.clone().lerp(b,F/L)}for(let R=0;R<A;R++)for(let y=0;y<2*(A-R)-1;y++){const b=Math.floor(y/2);y%2===0?(d(C[R][b+1]),d(C[R+1][b]),d(C[R][b])):(d(C[R][b+1]),d(C[R+1][b+1]),d(C[R+1][b]))}}function l(M){const v=new D;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(M),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){const M=new D;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const x=p(M)/2/Math.PI+.5,S=m(M)/Math.PI+.5;o.push(x,1-S)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const v=o[M+0],x=o[M+2],S=o[M+4],A=Math.max(v,x,S),C=Math.min(v,x,S);A>.9&&C<.1&&(v<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),S<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,v){const x=M*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){const M=new D,v=new D,x=new D,S=new D,A=new ot,C=new ot,R=new ot;for(let y=0,b=0;y<r.length;y+=9,b+=6){M.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),A.set(o[b+0],o[b+1]),C.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),S.copy(M).add(v).add(x).divideScalar(3);const L=p(S);_(A,b+0,M,L),_(C,b+2,v,L),_(R,b+4,x,L)}}function _(M,v,x,S){S<0&&M.x===1&&(o[v]=M.x-1),x.x===0&&x.z===0&&(o[v]=S/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zl(t.vertices,t.indices,t.radius,t.details)}}class Ya extends zl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ya(t.radius,t.detail)}}class Wi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ot:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new D,s=[],r=[],o=[],a=new D,c=new pe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ce(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ce(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Hf extends Wi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ot){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class L2 extends Hf{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Vf(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Cc=new D,Oh=new Vf,Bh=new Vf,kh=new Vf;class Za extends Wi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Cc.subVectors(s[0],s[1]).add(s[0]),l=Cc);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Cc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Cc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Oh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,p),Bh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,p),kh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Oh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Bh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),kh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Oh.calc(c),Bh.calc(c),kh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function v0(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function D2(n,t){const e=1-n;return e*e*t}function I2(n,t){return 2*(1-n)*n*t}function U2(n,t){return n*n*t}function ha(n,t,e,i){return D2(n,t)+I2(n,e)+U2(n,i)}function N2(n,t){const e=1-n;return e*e*e*t}function F2(n,t){const e=1-n;return 3*e*e*n*t}function z2(n,t){return 3*(1-n)*n*n*t}function O2(n,t){return n*n*n*t}function ua(n,t,e,i,s){return N2(n,t)+F2(n,e)+z2(n,i)+O2(n,s)}class Gf extends Wi{constructor(t=new ot,e=new ot,i=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ot){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ua(t,s.x,r.x,o.x,a.x),ua(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class B2 extends Wi{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ua(t,s.x,r.x,o.x,a.x),ua(t,s.y,r.y,o.y,a.y),ua(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zp extends Wi{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class k2 extends Wi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $p extends Wi{constructor(t=new ot,e=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ot){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ha(t,s.x,r.x,o.x),ha(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jp extends Wi{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ha(t,s.x,r.x,o.x),ha(t,s.y,r.y,o.y),ha(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kp extends Wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(v0(a,c.x,l.x,h.x,u.x),v0(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ot().fromArray(s))}return this}}var rl=Object.freeze({__proto__:null,ArcCurve:L2,CatmullRomCurve3:Za,CubicBezierCurve:Gf,CubicBezierCurve3:B2,EllipseCurve:Hf,LineCurve:Zp,LineCurve3:k2,QuadraticBezierCurve:$p,QuadraticBezierCurve3:jp,SplineCurve:Kp});class H2 extends Wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new rl[s.type]().fromJSON(s))}return this}}class M0 extends H2{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Zp(this.currentPoint.clone(),new ot(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new $p(this.currentPoint.clone(),new ot(t,e),new ot(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new Gf(this.currentPoint.clone(),new ot(t,e),new ot(i,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Kp(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){const l=new Hf(t,e,i,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ol extends M0{constructor(t){super(t),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new M0().fromJSON(s))}return this}}function V2(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Jp(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Y2(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){const f=n[d],g=n[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Pa(r,o,e,a,c,l,0),o}function Jp(n,t,e,i,s){let r;if(s===s_(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=y0(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=y0(o/i|0,n[o],n[o+1],r);return r&&To(r,r.next)&&(Da(r),r=r.next),r}function pr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(To(e,e.next)||Ye(e.prev,e,e.next)===0)){if(Da(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Pa(n,t,e,i,s,r,o){if(!n)return;!o&&r&&J2(n,i,s,r);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?W2(n,i,s,r):G2(n)){t.push(c.i,n.i,l.i),Da(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=X2(pr(n),t),Pa(n,t,e,i,s,r,2)):o===2&&q2(n,t,e,i,s,r):Pa(pr(n),t,e,i,s,r,1);break}}}function G2(n){const t=n.prev,e=n,i=n.next;if(Ye(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ia(s,a,r,c,o,l,g.x,g.y)&&Ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function W2(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Ye(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(h,u,d),_=Math.max(a,c,l),p=Math.max(h,u,d),m=cf(f,g,t,e,i),M=cf(_,p,t,e,i);let v=n.prevZ,x=n.nextZ;for(;v&&v.z>=m&&x&&x.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&ia(a,h,c,u,l,d,v.x,v.y)&&Ye(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&ia(a,h,c,u,l,d,x.x,x.y)&&Ye(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&ia(a,h,c,u,l,d,v.x,v.y)&&Ye(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&ia(a,h,c,u,l,d,x.x,x.y)&&Ye(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function X2(n,t){let e=n;do{const i=e.prev,s=e.next.next;!To(i,s)&&t1(i,e,e.next,s)&&La(i,s)&&La(s,i)&&(t.push(i.i,e.i,s.i),Da(e),Da(e.next),e=n=s),e=e.next}while(e!==n);return pr(e)}function q2(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&e_(o,a)){let c=e1(o,a);o=pr(o,o.next),c=pr(c,c.next),Pa(o,t,e,i,s,r,0),Pa(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Y2(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Jp(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(t_(l))}s.sort(Z2);for(let r=0;r<s.length;r++)e=$2(s[r],e);return e}function Z2(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function $2(n,t){const e=j2(n,t);if(!e)return t;const i=e1(e,n);return pr(i,i.next),pr(e,e.next)}function j2(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(To(n,e))return e;do{if(To(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Qp(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){const u=Math.abs(s-e.y)/(i-e.x);La(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&K2(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function K2(n,t){return Ye(n.prev,n,t.prev)<0&&Ye(t.next,n,n.next)<0}function J2(n,t,e,i){let s=n;do s.z===0&&(s.z=cf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Q2(s)}function Q2(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function cf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function t_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Qp(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ia(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Qp(n,t,e,i,s,r,o,a)}function e_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!n_(n,t)&&(La(n,t)&&La(t,n)&&i_(n,t)&&(Ye(n.prev,n,t.prev)||Ye(n,t.prev,t))||To(n,t)&&Ye(n.prev,n,n.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function To(n,t){return n.x===t.x&&n.y===t.y}function t1(n,t,e,i){const s=Lc(Ye(n,t,e)),r=Lc(Ye(n,t,i)),o=Lc(Ye(e,i,n)),a=Lc(Ye(e,i,t));return!!(s!==r&&o!==a||s===0&&Pc(n,e,t)||r===0&&Pc(n,i,t)||o===0&&Pc(e,n,i)||a===0&&Pc(e,t,i))}function Pc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Lc(n){return n>0?1:n<0?-1:0}function n_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&t1(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function La(n,t){return Ye(n.prev,n,n.next)<0?Ye(n,t,n.next)>=0&&Ye(n,n.prev,t)>=0:Ye(n,t,n.prev)<0||Ye(n,n.next,t)<0}function i_(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function e1(n,t){const e=lf(n.i,n.x,n.y),i=lf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function y0(n,t,e,i){const s=lf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Da(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function lf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function s_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class r_{static triangulate(t,e,i=2){return V2(t,e,i)}}class is{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return is.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];S0(t),b0(i,t);let o=t.length;e.forEach(S0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,b0(i,e[c]);const a=r_.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function S0(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function b0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Wf extends Qe{constructor(t=new Ol([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:o_;let v,x=!1,S,A,C,R;m&&(v=m.getSpacedPoints(h),x=!0,d=!1,S=m.computeFrenetFrames(h,!1),A=new D,C=new D,R=new D),d||(p=0,f=0,g=0,_=0);const y=a.extractPoints(l);let b=y.shape;const L=y.holes;if(!is.isClockWise(b)){b=b.reverse();for(let it=0,tt=L.length;it<tt;it++){const Q=L[it];is.isClockWise(Q)&&(L[it]=Q.reverse())}}function V(it){const Q=10000000000000001e-36;let J=it[0];for(let gt=1;gt<=it.length;gt++){const ct=gt%it.length,_t=it[ct],Qt=_t.x-J.x,Jt=_t.y-J.y,P=Qt*Qt+Jt*Jt,E=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(J.x),Math.abs(J.y)),B=Q*E*E;if(P<=B){it.splice(ct,1),gt--;continue}J=_t}}V(b),L.forEach(V);const k=L.length,H=b;for(let it=0;it<k;it++){const tt=L[it];b=b.concat(tt)}function q(it,tt,Q){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(tt,Q)}const j=b.length;function Y(it,tt,Q){let J,gt,ct;const _t=it.x-tt.x,Qt=it.y-tt.y,Jt=Q.x-it.x,P=Q.y-it.y,E=_t*_t+Qt*Qt,B=_t*P-Qt*Jt;if(Math.abs(B)>Number.EPSILON){const Z=Math.sqrt(E),nt=Math.sqrt(Jt*Jt+P*P),$=tt.x-Qt/Z,Bt=tt.y+_t/Z,mt=Q.x-P/nt,Ft=Q.y+Jt/nt,zt=((mt-$)*P-(Ft-Bt)*Jt)/(_t*P-Qt*Jt);J=$+_t*zt-it.x,gt=Bt+Qt*zt-it.y;const lt=J*J+gt*gt;if(lt<=2)return new ot(J,gt);ct=Math.sqrt(lt/2)}else{let Z=!1;_t>Number.EPSILON?Jt>Number.EPSILON&&(Z=!0):_t<-Number.EPSILON?Jt<-Number.EPSILON&&(Z=!0):Math.sign(Qt)===Math.sign(P)&&(Z=!0),Z?(J=-Qt,gt=_t,ct=Math.sqrt(E)):(J=_t,gt=Qt,ct=Math.sqrt(E/2))}return new ot(J/ct,gt/ct)}const ft=[];for(let it=0,tt=H.length,Q=tt-1,J=it+1;it<tt;it++,Q++,J++)Q===tt&&(Q=0),J===tt&&(J=0),ft[it]=Y(H[it],H[Q],H[J]);const bt=[];let Pt,ne=ft.concat();for(let it=0,tt=k;it<tt;it++){const Q=L[it];Pt=[];for(let J=0,gt=Q.length,ct=gt-1,_t=J+1;J<gt;J++,ct++,_t++)ct===gt&&(ct=0),_t===gt&&(_t=0),Pt[J]=Y(Q[J],Q[ct],Q[_t]);bt.push(Pt),ne=ne.concat(Pt)}let de;if(p===0)de=is.triangulateShape(H,L);else{const it=[],tt=[];for(let Q=0;Q<p;Q++){const J=Q/p,gt=f*Math.cos(J*Math.PI/2),ct=g*Math.sin(J*Math.PI/2)+_;for(let _t=0,Qt=H.length;_t<Qt;_t++){const Jt=q(H[_t],ft[_t],ct);Vt(Jt.x,Jt.y,-gt),J===0&&it.push(Jt)}for(let _t=0,Qt=k;_t<Qt;_t++){const Jt=L[_t];Pt=bt[_t];const P=[];for(let E=0,B=Jt.length;E<B;E++){const Z=q(Jt[E],Pt[E],ct);Vt(Z.x,Z.y,-gt),J===0&&P.push(Z)}J===0&&tt.push(P)}}de=is.triangulateShape(it,tt)}const Se=de.length,me=g+_;for(let it=0;it<j;it++){const tt=d?q(b[it],ne[it],me):b[it];x?(C.copy(S.normals[0]).multiplyScalar(tt.x),A.copy(S.binormals[0]).multiplyScalar(tt.y),R.copy(v[0]).add(C).add(A),Vt(R.x,R.y,R.z)):Vt(tt.x,tt.y,0)}for(let it=1;it<=h;it++)for(let tt=0;tt<j;tt++){const Q=d?q(b[tt],ne[tt],me):b[tt];x?(C.copy(S.normals[it]).multiplyScalar(Q.x),A.copy(S.binormals[it]).multiplyScalar(Q.y),R.copy(v[it]).add(C).add(A),Vt(R.x,R.y,R.z)):Vt(Q.x,Q.y,u/h*it)}for(let it=p-1;it>=0;it--){const tt=it/p,Q=f*Math.cos(tt*Math.PI/2),J=g*Math.sin(tt*Math.PI/2)+_;for(let gt=0,ct=H.length;gt<ct;gt++){const _t=q(H[gt],ft[gt],J);Vt(_t.x,_t.y,u+Q)}for(let gt=0,ct=L.length;gt<ct;gt++){const _t=L[gt];Pt=bt[gt];for(let Qt=0,Jt=_t.length;Qt<Jt;Qt++){const P=q(_t[Qt],Pt[Qt],J);x?Vt(P.x,P.y+v[h-1].y,v[h-1].x+Q):Vt(P.x,P.y,u+Q)}}}K(),rt();function K(){const it=s.length/3;if(d){let tt=0,Q=j*tt;for(let J=0;J<Se;J++){const gt=de[J];Nt(gt[2]+Q,gt[1]+Q,gt[0]+Q)}tt=h+p*2,Q=j*tt;for(let J=0;J<Se;J++){const gt=de[J];Nt(gt[0]+Q,gt[1]+Q,gt[2]+Q)}}else{for(let tt=0;tt<Se;tt++){const Q=de[tt];Nt(Q[2],Q[1],Q[0])}for(let tt=0;tt<Se;tt++){const Q=de[tt];Nt(Q[0]+j*h,Q[1]+j*h,Q[2]+j*h)}}i.addGroup(it,s.length/3-it,0)}function rt(){const it=s.length/3;let tt=0;Dt(H,tt),tt+=H.length;for(let Q=0,J=L.length;Q<J;Q++){const gt=L[Q];Dt(gt,tt),tt+=gt.length}i.addGroup(it,s.length/3-it,1)}function Dt(it,tt){let Q=it.length;for(;--Q>=0;){const J=Q;let gt=Q-1;gt<0&&(gt=it.length-1);for(let ct=0,_t=h+p*2;ct<_t;ct++){const Qt=j*ct,Jt=j*(ct+1),P=tt+J+Qt,E=tt+gt+Qt,B=tt+gt+Jt,Z=tt+J+Jt;le(P,E,B,Z)}}}function Vt(it,tt,Q){c.push(it),c.push(tt),c.push(Q)}function Nt(it,tt,Q){Ie(it),Ie(tt),Ie(Q);const J=s.length/3,gt=M.generateTopUV(i,s,J-3,J-2,J-1);I(gt[0]),I(gt[1]),I(gt[2])}function le(it,tt,Q,J){Ie(it),Ie(tt),Ie(J),Ie(tt),Ie(Q),Ie(J);const gt=s.length/3,ct=M.generateSideWallUV(i,s,gt-6,gt-3,gt-2,gt-1);I(ct[0]),I(ct[1]),I(ct[3]),I(ct[1]),I(ct[2]),I(ct[3])}function Ie(it){s.push(c[it*3+0]),s.push(c[it*3+1]),s.push(c[it*3+2])}function I(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return a_(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new rl[s.type]().fromJSON(s)),new Wf(i,t.options)}}const o_={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new ot(r,o),new ot(a,c),new ot(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ot(o,1-c),new ot(l,1-u),new ot(d,1-g),new ot(_,1-m)]:[new ot(a,1-c),new ot(h,1-u),new ot(f,1-g),new ot(p,1-m)]}};function a_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class $a extends zl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $a(t.radius,t.detail)}}class ei extends Qe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const M=m*d-o;for(let v=0;v<l;v++){const x=v*u-r;g.push(x,-M,0),_.push(0,0,1),p.push(v/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const v=M+l*m,x=M+l*(m+1),S=M+1+l*(m+1),A=M+1+l*m;f.push(v,x,A),f.push(x,S,A)}this.setIndex(f),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xf extends Qe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,f=new D,g=new ot;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){const m=r+p/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){const p=_*(i+1);for(let m=0;m<i;m++){const M=m+p,v=M,x=M+i+1,S=M+i+2,A=M+1;a.push(v,x,A),a.push(x,S,A)}}this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xf(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class qf extends Qe{constructor(t=new Ol([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(o,2));function l(h){const u=s.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;is.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const M=g[p];is.isClockWise(M)===!0&&(g[p]=M.reverse())}const _=is.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const M=g[p];f=f.concat(M)}for(let p=0,m=f.length;p<m;p++){const M=f[p];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let p=0,m=_.length;p<m;p++){const M=_[p],v=M[0]+u,x=M[1]+u,S=M[2]+u;i.push(v,x,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return c_(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new qf(i,t.curveSegments)}}function c_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Si extends Qe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new D,d=new D,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){const M=[],v=m/i;let x=0;m===0&&o===0?x=.5/e:m===i&&c===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){const A=S/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(A+x,1-v),M.push(l++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){const v=h[m][M+1],x=h[m][M],S=h[m+1][M],A=h[m+1][M+1];(m!==0||o>0)&&f.push(v,x,A),(m!==i-1||c<Math.PI)&&f.push(x,S,A)}this.setIndex(f),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Si(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Jn extends Qe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new D,u=new D,d=new D;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const _=g/s*r,p=f/i*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(_),u.y=(t+e*Math.cos(p))*Math.sin(_),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(_,p,M),o.push(p,m,M)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Bl extends Qe{constructor(t=new jp(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,c=new D,l=new ot;let h=new D;const u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function _(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),M(),m()}function p(v){h=t.getPointAt(v/e,h);const x=o.normals[v],S=o.binormals[v];for(let A=0;A<=s;A++){const C=A/s*Math.PI*2,R=Math.sin(C),y=-Math.cos(C);c.x=y*x.x+R*S.x,c.y=y*x.y+R*S.y,c.z=y*x.z+R*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=e;v++)for(let x=1;x<=s;x++){const S=(s+1)*(v-1)+(x-1),A=(s+1)*v+(x-1),C=(s+1)*v+x,R=(s+1)*(v-1)+x;g.push(S,A,R),g.push(A,C,R)}}function M(){for(let v=0;v<=e;v++)for(let x=0;x<=s;x++)l.x=v/e,l.y=x/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Bl(new rl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class vn extends Ar{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dp,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class n1 extends vn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class l_ extends Ar{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class h_ extends Ar{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Hh={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class u_{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const f_=new u_;class Yf{constructor(t){this.manager=t!==void 0?t:f_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Yf.DEFAULT_MATERIAL_NAME="__DEFAULT";const Jr=new WeakMap;class d_ extends Yf{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Hh.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Jr.get(o);u===void 0&&(u=[],Jr.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=Ra("img");function c(){h(),e&&e(this);const u=Jr.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Jr.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),Hh.remove(`image:${t}`);const d=Jr.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}Jr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Hh.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class i1 extends Yf{constructor(t){super(t)}load(t,e,i,s){const r=new xn,o=new d_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Zf extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class kl extends Zf{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Vh=new pe,E0=new D,w0=new D;class s1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Oi,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fl,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;E0.setFromMatrixPosition(t.matrixWorld),e.position.copy(E0),w0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(w0),e.updateMatrixWorld(),Vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const T0=new pe,$o=new D,Gh=new D;class p_ extends s1{constructor(){super(new Fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),$o.setFromMatrixPosition(t.matrixWorld),i.position.copy($o),Gh.copy(i.position),Gh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Gh),i.updateMatrixWorld(),s.makeTranslation(-$o.x,-$o.y,-$o.z),T0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(T0,i.coordinateSystem,i.reversedDepth)}}class r1 extends Zf{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new p_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Hl extends kp{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class m_ extends s1{constructor(){super(new Hl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ao extends Zf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new m_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class g_ extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const A0=new pe;class __{constructor(t,e,i=0,s=1/0){this.ray=new zf(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Of,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return A0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(A0),this}intersectObject(t,e=!0,i=[]){return hf(t,this,i,e),i.sort(R0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)hf(t[s],this,i,e);return i.sort(R0),i}}function R0(n,t){return n.distance-t.distance}function hf(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)hf(r[o],t,e,!0)}}function C0(n,t,e,i){const s=x_(i);switch(e){case Cp:return n*t;case Nl:return n*t/s.components*s.byteLength;case Lf:return n*t/s.components*s.byteLength;case Lp:return n*t*2/s.components*s.byteLength;case Df:return n*t*2/s.components*s.byteLength;case Pp:return n*t*3/s.components*s.byteLength;case _i:return n*t*4/s.components*s.byteLength;case If:return n*t*4/s.components*s.byteLength;case Vc:case Gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wc:case Xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Du:case Uu:return Math.max(n,16)*Math.max(t,8)/4;case Lu:case Iu:return Math.max(n,8)*Math.max(t,8)/2;case Nu:case Fu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ou:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ku:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Hu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Vu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Gu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Wu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Xu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case qu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Yu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Zu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case $u:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ju:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ku:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ju:case Qu:case tf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ef:case nf:return Math.ceil(n/4)*Math.ceil(t/4)*8;case sf:case rf:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function x_(n){switch(n){case Oi:case wp:return{byteLength:1,components:1};case ba:case Tp:case Xa:return{byteLength:2,components:1};case Cf:case Pf:return{byteLength:2,components:4};case dr:case Rf:case Ii:return{byteLength:4,components:1};case Ap:case Rp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Af}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Af);function o1(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function v_(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var M_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y_=`#ifdef USE_ALPHAHASH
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
#endif`,S_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T_=`#ifdef USE_AOMAP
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
#endif`,A_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R_=`#ifdef USE_BATCHING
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
#endif`,C_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I_=`#ifdef USE_IRIDESCENCE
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
#endif`,U_=`#ifdef USE_BUMPMAP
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
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,H_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,V_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,G_=`#define PI 3.141592653589793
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
} // validated`,W_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,X_=`vec3 transformedNormal = objectNormal;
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
#endif`,q_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j_="gl_FragColor = linearToOutputTexel( gl_FragColor );",K_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J_=`#ifdef USE_ENVMAP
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
#endif`,Q_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tx=`#ifdef USE_ENVMAP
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
#endif`,ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ax=`#ifdef USE_GRADIENTMAP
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
}`,cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ux=`uniform bool receiveShadow;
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
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_x=`PhysicalMaterial material;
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
#endif`,xx=`struct PhysicalMaterial {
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
}`,vx=`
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
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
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
#endif`,yx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cx=`#if defined( USE_POINTS_UV )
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
#endif`,Px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ix=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nx=`#ifdef USE_MORPHTARGETS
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
#endif`,Fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,Bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vx=`#ifdef USE_NORMALMAP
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
#endif`,Gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$x=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sv=`float getShadowMask() {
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
}`,rv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,lv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dv=`#ifdef USE_TRANSMISSION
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
#endif`,pv=`#ifdef USE_TRANSMISSION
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mv=`uniform sampler2D t2D;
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bv=`varying vec3 vWorldDirection;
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
}`,wv=`#include <common>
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
}`,Tv=`#if DEPTH_PACKING == 3200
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
}`,Av=`#define DISTANCE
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
}`,Rv=`#define DISTANCE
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`uniform float scale;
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
}`,Dv=`uniform vec3 diffuse;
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
}`,Iv=`#include <common>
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
}`,Uv=`uniform vec3 diffuse;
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
}`,Nv=`#define LAMBERT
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
}`,Fv=`#define LAMBERT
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
}`,zv=`#define MATCAP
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
}`,Bv=`#define NORMAL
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
}`,kv=`#define NORMAL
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
}`,Hv=`#define PHONG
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
}`,Vv=`#define PHONG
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
}`,Gv=`#define STANDARD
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
}`,Wv=`#define STANDARD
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
}`,Xv=`#define TOON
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
}`,qv=`#define TOON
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
}`,Yv=`uniform float size;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,$v=`#include <common>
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
}`,jv=`uniform vec3 color;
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
}`,Kv=`uniform float rotation;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:M_,alphahash_pars_fragment:y_,alphamap_fragment:S_,alphamap_pars_fragment:b_,alphatest_fragment:E_,alphatest_pars_fragment:w_,aomap_fragment:T_,aomap_pars_fragment:A_,batching_pars_vertex:R_,batching_vertex:C_,begin_vertex:P_,beginnormal_vertex:L_,bsdfs:D_,iridescence_fragment:I_,bumpmap_pars_fragment:U_,clipping_planes_fragment:N_,clipping_planes_pars_fragment:F_,clipping_planes_pars_vertex:z_,clipping_planes_vertex:O_,color_fragment:B_,color_pars_fragment:k_,color_pars_vertex:H_,color_vertex:V_,common:G_,cube_uv_reflection_fragment:W_,defaultnormal_vertex:X_,displacementmap_pars_vertex:q_,displacementmap_vertex:Y_,emissivemap_fragment:Z_,emissivemap_pars_fragment:$_,colorspace_fragment:j_,colorspace_pars_fragment:K_,envmap_fragment:J_,envmap_common_pars_fragment:Q_,envmap_pars_fragment:tx,envmap_pars_vertex:ex,envmap_physical_pars_fragment:fx,envmap_vertex:nx,fog_vertex:ix,fog_pars_vertex:sx,fog_fragment:rx,fog_pars_fragment:ox,gradientmap_pars_fragment:ax,lightmap_pars_fragment:cx,lights_lambert_fragment:lx,lights_lambert_pars_fragment:hx,lights_pars_begin:ux,lights_toon_fragment:dx,lights_toon_pars_fragment:px,lights_phong_fragment:mx,lights_phong_pars_fragment:gx,lights_physical_fragment:_x,lights_physical_pars_fragment:xx,lights_fragment_begin:vx,lights_fragment_maps:Mx,lights_fragment_end:yx,logdepthbuf_fragment:Sx,logdepthbuf_pars_fragment:bx,logdepthbuf_pars_vertex:Ex,logdepthbuf_vertex:wx,map_fragment:Tx,map_pars_fragment:Ax,map_particle_fragment:Rx,map_particle_pars_fragment:Cx,metalnessmap_fragment:Px,metalnessmap_pars_fragment:Lx,morphinstance_vertex:Dx,morphcolor_vertex:Ix,morphnormal_vertex:Ux,morphtarget_pars_vertex:Nx,morphtarget_vertex:Fx,normal_fragment_begin:zx,normal_fragment_maps:Ox,normal_pars_fragment:Bx,normal_pars_vertex:kx,normal_vertex:Hx,normalmap_pars_fragment:Vx,clearcoat_normal_fragment_begin:Gx,clearcoat_normal_fragment_maps:Wx,clearcoat_pars_fragment:Xx,iridescence_pars_fragment:qx,opaque_fragment:Yx,packing:Zx,premultiplied_alpha_fragment:$x,project_vertex:jx,dithering_fragment:Kx,dithering_pars_fragment:Jx,roughnessmap_fragment:Qx,roughnessmap_pars_fragment:tv,shadowmap_pars_fragment:ev,shadowmap_pars_vertex:nv,shadowmap_vertex:iv,shadowmask_pars_fragment:sv,skinbase_vertex:rv,skinning_pars_vertex:ov,skinning_vertex:av,skinnormal_vertex:cv,specularmap_fragment:lv,specularmap_pars_fragment:hv,tonemapping_fragment:uv,tonemapping_pars_fragment:fv,transmission_fragment:dv,transmission_pars_fragment:pv,uv_pars_fragment:mv,uv_pars_vertex:gv,uv_vertex:_v,worldpos_vertex:xv,background_vert:vv,background_frag:Mv,backgroundCube_vert:yv,backgroundCube_frag:Sv,cube_vert:bv,cube_frag:Ev,depth_vert:wv,depth_frag:Tv,distanceRGBA_vert:Av,distanceRGBA_frag:Rv,equirect_vert:Cv,equirect_frag:Pv,linedashed_vert:Lv,linedashed_frag:Dv,meshbasic_vert:Iv,meshbasic_frag:Uv,meshlambert_vert:Nv,meshlambert_frag:Fv,meshmatcap_vert:zv,meshmatcap_frag:Ov,meshnormal_vert:Bv,meshnormal_frag:kv,meshphong_vert:Hv,meshphong_frag:Vv,meshphysical_vert:Gv,meshphysical_frag:Wv,meshtoon_vert:Xv,meshtoon_frag:qv,points_vert:Yv,points_frag:Zv,shadow_vert:$v,shadow_frag:jv,sprite_vert:Kv,sprite_frag:Jv},Et={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Li={basic:{uniforms:Rn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Rn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Rn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Rn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Rn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Rn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Rn([Et.points,Et.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Rn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Rn([Et.common,Et.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Rn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Rn([Et.sprite,Et.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:Rn([Et.common,Et.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:Rn([Et.lights,Et.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Li.physical={uniforms:Rn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const Dc={r:0,b:0,g:0},js=new Bi,Qv=new pe;function tM(n,t,e,i,s,r,o){const a=new Kt(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1;const S=g(v);S===null?m(a,c):S&&S.isColor&&(m(S,1),x=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(v,x){const S=g(x);S&&(S.isCubeTexture||S.mapping===Ul)?(h===void 0&&(h=new ue(new Vs(1,1,1),new hs({name:"BackgroundCubeMaterial",uniforms:wo(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),js.copy(x.backgroundRotation),js.x*=-1,js.y*=-1,js.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(js)),h.material.toneMapped=ve.getTransfer(S.colorSpace)!==Pe,(u!==S||d!==S.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ue(new ei(2,2),new hs({name:"BackgroundMaterial",uniforms:wo(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ve.getTransfer(S.colorSpace)!==Pe,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,x){v.getRGB(Dc,Bp(n)),i.buffers.color.setClear(Dc.r,Dc.g,Dc.b,x,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:_,addToRenderList:p,dispose:M}}function eM(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(b,L,F,V,k){let H=!1;const q=u(V,F,L);r!==q&&(r=q,l(r.object)),H=f(b,V,F,k),H&&g(b,V,F,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,x(b,L,F,V),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,L,F){const V=F.wireframe===!0;let k=i[b.id];k===void 0&&(k={},i[b.id]=k);let H=k[L.id];H===void 0&&(H={},k[L.id]=H);let q=H[V];return q===void 0&&(q=d(c()),H[V]=q),q}function d(b){const L=[],F=[],V=[];for(let k=0;k<e;k++)L[k]=0,F[k]=0,V[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:V,object:b,attributes:{},index:null}}function f(b,L,F,V){const k=r.attributes,H=L.attributes;let q=0;const j=F.getAttributes();for(const Y in j)if(j[Y].location>=0){const bt=k[Y];let Pt=H[Y];if(Pt===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(Pt=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(Pt=b.instanceColor)),bt===void 0||bt.attribute!==Pt||Pt&&bt.data!==Pt.data)return!0;q++}return r.attributesNum!==q||r.index!==V}function g(b,L,F,V){const k={},H=L.attributes;let q=0;const j=F.getAttributes();for(const Y in j)if(j[Y].location>=0){let bt=H[Y];bt===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(bt=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(bt=b.instanceColor));const Pt={};Pt.attribute=bt,bt&&bt.data&&(Pt.data=bt.data),k[Y]=Pt,q++}r.attributes=k,r.attributesNum=q,r.index=V}function _(){const b=r.newAttributes;for(let L=0,F=b.length;L<F;L++)b[L]=0}function p(b){m(b,0)}function m(b,L){const F=r.newAttributes,V=r.enabledAttributes,k=r.attributeDivisors;F[b]=1,V[b]===0&&(n.enableVertexAttribArray(b),V[b]=1),k[b]!==L&&(n.vertexAttribDivisor(b,L),k[b]=L)}function M(){const b=r.newAttributes,L=r.enabledAttributes;for(let F=0,V=L.length;F<V;F++)L[F]!==b[F]&&(n.disableVertexAttribArray(F),L[F]=0)}function v(b,L,F,V,k,H,q){q===!0?n.vertexAttribIPointer(b,L,F,k,H):n.vertexAttribPointer(b,L,F,V,k,H)}function x(b,L,F,V){_();const k=V.attributes,H=F.getAttributes(),q=L.defaultAttributeValues;for(const j in H){const Y=H[j];if(Y.location>=0){let ft=k[j];if(ft===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor)),ft!==void 0){const bt=ft.normalized,Pt=ft.itemSize,ne=t.get(ft);if(ne===void 0)continue;const de=ne.buffer,Se=ne.type,me=ne.bytesPerElement,K=Se===n.INT||Se===n.UNSIGNED_INT||ft.gpuType===Rf;if(ft.isInterleavedBufferAttribute){const rt=ft.data,Dt=rt.stride,Vt=ft.offset;if(rt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<Y.locationSize;Nt++)m(Y.location+Nt,rt.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Nt=0;Nt<Y.locationSize;Nt++)p(Y.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,de);for(let Nt=0;Nt<Y.locationSize;Nt++)v(Y.location+Nt,Pt/Y.locationSize,Se,bt,Dt*me,(Vt+Pt/Y.locationSize*Nt)*me,K)}else{if(ft.isInstancedBufferAttribute){for(let rt=0;rt<Y.locationSize;rt++)m(Y.location+rt,ft.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let rt=0;rt<Y.locationSize;rt++)p(Y.location+rt);n.bindBuffer(n.ARRAY_BUFFER,de);for(let rt=0;rt<Y.locationSize;rt++)v(Y.location+rt,Pt/Y.locationSize,Se,bt,Pt*me,Pt/Y.locationSize*rt*me,K)}}else if(q!==void 0){const bt=q[j];if(bt!==void 0)switch(bt.length){case 2:n.vertexAttrib2fv(Y.location,bt);break;case 3:n.vertexAttrib3fv(Y.location,bt);break;case 4:n.vertexAttrib4fv(Y.location,bt);break;default:n.vertexAttrib1fv(Y.location,bt)}}}}M()}function S(){R();for(const b in i){const L=i[b];for(const F in L){const V=L[F];for(const k in V)h(V[k].object),delete V[k];delete L[F]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;const L=i[b.id];for(const F in L){const V=L[F];for(const k in V)h(V[k].object),delete V[k];delete L[F]}delete i[b.id]}function C(b){for(const L in i){const F=i[L];if(F[b.id]===void 0)continue;const V=F[b.id];for(const k in V)h(V[k].object),delete V[k];delete F[b.id]}}function R(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function nM(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function iM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==_i&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const R=C===Xa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Oi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ii&&!R)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:S,maxSamples:A}}function sM(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Js,a=new se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const M=r?0:i,v=M*4;let x=m.clippingState||null;c.value=x,x=h(g,d,v,f);for(let S=0;S!==v;++S)x[S]=e[S];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const m=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,x=f;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function rM(n){let t=new WeakMap;function e(o,a){return a===el?o.mapping=So:a===Cu&&(o.mapping=bo),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===el||a===Cu)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new S2(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const oo=4,P0=[.125,.215,.35,.446,.526,.582],er=20,Wh=new Hl,L0=new Kt;let Xh=null,qh=0,Yh=0,Zh=!1;const Qs=(1+Math.sqrt(5))/2,Qr=1/Qs,D0=[new D(-Qs,Qr,0),new D(Qs,Qr,0),new D(-Qr,0,Qs),new D(Qr,0,Qs),new D(0,Qs,-Qr),new D(0,Qs,Qr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],oM=new D;class I0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=oM}=r;Xh=this._renderer.getRenderTarget(),qh=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=F0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=N0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xh,qh,Yh),this._renderer.xr.enabled=Zh,t.scissorTest=!1,Ic(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===So||t.mapping===bo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xh=this._renderer.getRenderTarget(),qh=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:gi,minFilter:gi,generateMipmaps:!1,type:Xa,format:_i,colorSpace:Eo,depthBuffer:!1},s=U0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=U0(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=aM(r)),this._blurMaterial=cM(r,t,e)}return s}_compileMaterial(t){const e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,Wh)}_sceneToCubeUV(t,e,i,s,r){const c=new Fn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(L0),u.toneMapping=Rs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new un({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),p=new ue(new Vs,_);let m=!1;const M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,m=!0):(_.color.copy(L0),m=!0);for(let v=0;v<6;v++){const x=v%3;x===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):x===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));const S=this._cubeSize;Ic(s,x*S,v>2?S:0,S,S),u.setRenderTarget(s),m&&u.render(p,c),u.render(t,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===So||t.mapping===bo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=F0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=N0());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Ic(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Wh)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=D0[(s-r-1)%D0.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ue(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*er-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):er;p>er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${er}`);const m=[];let M=0;for(let C=0;C<er;++C){const R=C/_,y=Math.exp(-R*R/2);m.push(y),C===0?M+=y:C<p&&(M+=2*y)}for(let C=0;C<m.length;C++)m[C]=m[C]/M;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;const x=this._sizeLods[s],S=3*x*(s>v-oo?s-v+oo:0),A=4*(this._cubeSize-x);Ic(e,S,A,3*x,2*x),c.setRenderTarget(e),c.render(u,Wh)}}function aM(n){const t=[],e=[],i=[];let s=n;const r=n-oo+1+P0.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-oo?c=P0[o-n+oo-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,p=2,m=1,M=new Float32Array(_*g*f),v=new Float32Array(p*g*f),x=new Float32Array(m*g*f);for(let A=0;A<f;A++){const C=A%3*2/3-1,R=A>2?0:-1,y=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];M.set(y,_*g*A),v.set(d,p*g*A);const b=[A,A,A,A,A,A];x.set(b,m*g*A)}const S=new Qe;S.setAttribute("position",new Ln(M,_)),S.setAttribute("uv",new Ln(v,p)),S.setAttribute("faceIndex",new Ln(x,m)),t.push(S),s>oo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function U0(n,t,e){const i=new Is(n,t,e);return i.texture.mapping=Ul,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ic(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function cM(n,t,e){const i=new Float32Array(er),s=new D(0,1,0);return new hs({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$f(),fragmentShader:`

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
	`}function lM(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===el||c===Cu,h=c===So||c===bo;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new I0(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new I0(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function hM(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ca("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function uM(n,t,e,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],n.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let v=0,x=M.length;v<x;v+=3){const S=M[v+0],A=M[v+1],C=M[v+2];d.push(S,A,A,C,C,S)}}else if(g!==void 0){const M=g.array;_=g.version;for(let v=0,x=M.length/3-1;v<x;v+=3){const S=v+0,A=v+1,C=v+2;d.push(S,A,A,C,C,S)}}else return;const p=new(Up(d)?Op:zp)(d,1);p.version=_;const m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function fM(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,i,1)}function u(d,f,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let m=0;for(let M=0;M<g;M++)m+=f[M]*_[M];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dM(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function pM(n,t,e){const i=new WeakMap,s=new Te;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let b=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),p===!0&&(x=3);let S=a.attributes.position.count*x,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const C=new Float32Array(S*A*4*u),R=new Np(C,S,A,u);R.type=Ii,R.needsUpdate=!0;const y=x*4;for(let L=0;L<u;L++){const F=m[L],V=M[L],k=v[L],H=S*A*4*L;for(let q=0;q<F.count;q++){const j=q*y;g===!0&&(s.fromBufferAttribute(F,q),C[H+j+0]=s.x,C[H+j+1]=s.y,C[H+j+2]=s.z,C[H+j+3]=0),_===!0&&(s.fromBufferAttribute(V,q),C[H+j+4]=s.x,C[H+j+5]=s.y,C[H+j+6]=s.z,C[H+j+7]=0),p===!0&&(s.fromBufferAttribute(k,q),C[H+j+8]=s.x,C[H+j+9]=s.y,C[H+j+10]=s.z,C[H+j+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new ot(S,A)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function mM(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const a1=new xn,z0=new qp(1,1),c1=new Np,l1=new r2,h1=new Hp,O0=[],B0=[],k0=new Float32Array(16),H0=new Float32Array(9),V0=new Float32Array(4);function Io(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=O0[s];if(r===void 0&&(r=new Float32Array(s),O0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function rn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Vl(n,t){let e=B0[t];e===void 0&&(e=new Int32Array(t),B0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function gM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function _M(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2fv(this.addr,t),rn(e,t)}}function xM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;n.uniform3fv(this.addr,t),rn(e,t)}}function vM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4fv(this.addr,t),rn(e,t)}}function MM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;V0.set(i),n.uniformMatrix2fv(this.addr,!1,V0),rn(e,i)}}function yM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;H0.set(i),n.uniformMatrix3fv(this.addr,!1,H0),rn(e,i)}}function SM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;k0.set(i),n.uniformMatrix4fv(this.addr,!1,k0),rn(e,i)}}function bM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function EM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2iv(this.addr,t),rn(e,t)}}function wM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3iv(this.addr,t),rn(e,t)}}function TM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4iv(this.addr,t),rn(e,t)}}function AM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function RM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2uiv(this.addr,t),rn(e,t)}}function CM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3uiv(this.addr,t),rn(e,t)}}function PM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4uiv(this.addr,t),rn(e,t)}}function LM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(z0.compareFunction=Ip,r=z0):r=a1,e.setTexture2D(t||r,s)}function DM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||l1,s)}function IM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||h1,s)}function UM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||c1,s)}function NM(n){switch(n){case 5126:return gM;case 35664:return _M;case 35665:return xM;case 35666:return vM;case 35674:return MM;case 35675:return yM;case 35676:return SM;case 5124:case 35670:return bM;case 35667:case 35671:return EM;case 35668:case 35672:return wM;case 35669:case 35673:return TM;case 5125:return AM;case 36294:return RM;case 36295:return CM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return LM;case 35679:case 36299:case 36307:return DM;case 35680:case 36300:case 36308:case 36293:return IM;case 36289:case 36303:case 36311:case 36292:return UM}}function FM(n,t){n.uniform1fv(this.addr,t)}function zM(n,t){const e=Io(t,this.size,2);n.uniform2fv(this.addr,e)}function OM(n,t){const e=Io(t,this.size,3);n.uniform3fv(this.addr,e)}function BM(n,t){const e=Io(t,this.size,4);n.uniform4fv(this.addr,e)}function kM(n,t){const e=Io(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function HM(n,t){const e=Io(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function VM(n,t){const e=Io(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function GM(n,t){n.uniform1iv(this.addr,t)}function WM(n,t){n.uniform2iv(this.addr,t)}function XM(n,t){n.uniform3iv(this.addr,t)}function qM(n,t){n.uniform4iv(this.addr,t)}function YM(n,t){n.uniform1uiv(this.addr,t)}function ZM(n,t){n.uniform2uiv(this.addr,t)}function $M(n,t){n.uniform3uiv(this.addr,t)}function jM(n,t){n.uniform4uiv(this.addr,t)}function KM(n,t,e){const i=this.cache,s=t.length,r=Vl(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a1,r[o])}function JM(n,t,e){const i=this.cache,s=t.length,r=Vl(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||l1,r[o])}function QM(n,t,e){const i=this.cache,s=t.length,r=Vl(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||h1,r[o])}function t3(n,t,e){const i=this.cache,s=t.length,r=Vl(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||c1,r[o])}function e3(n){switch(n){case 5126:return FM;case 35664:return zM;case 35665:return OM;case 35666:return BM;case 35674:return kM;case 35675:return HM;case 35676:return VM;case 5124:case 35670:return GM;case 35667:case 35671:return WM;case 35668:case 35672:return XM;case 35669:case 35673:return qM;case 5125:return YM;case 36294:return ZM;case 36295:return $M;case 36296:return jM;case 35678:case 36198:case 36298:case 36306:case 35682:return KM;case 35679:case 36299:case 36307:return JM;case 35680:case 36300:case 36308:case 36293:return QM;case 36289:case 36303:case 36311:case 36292:return t3}}class n3{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=NM(e.type)}}class i3{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e3(e.type)}}class s3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const $h=/(\w+)(\])?(\[|\.)?/g;function G0(n,t){n.seq.push(t),n.map[t.id]=t}function r3(n,t,e){const i=n.name,s=i.length;for($h.lastIndex=0;;){const r=$h.exec(i),o=$h.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){G0(e,l===void 0?new n3(a,n,t):new i3(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new s3(a),G0(e,u)),e=u}}}class qc{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);r3(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function W0(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const o3=37297;let a3=0;function c3(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const X0=new se;function l3(n){ve._getMatrix(X0,ve.workingColorSpace,n);const t=`mat3( ${X0.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(n)){case nl:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function q0(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+c3(n.getShaderSource(t),a)}else return r}function h3(n,t){const e=l3(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function u3(n,t){let e;switch(t){case _g:e="Linear";break;case xg:e="Reinhard";break;case vg:e="Cineon";break;case Mg:e="ACESFilmic";break;case Sg:e="AgX";break;case bg:e="Neutral";break;case yg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Uc=new D;function f3(){ve.getLuminanceCoefficients(Uc);const n=Uc.x.toFixed(4),t=Uc.y.toFixed(4),e=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function p3(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function m3(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function sa(n){return n!==""}function Y0(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Z0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const g3=/^[ \t]*#include +<([\w\d./]+)>/gm;function uf(n){return n.replace(g3,x3)}const _3=new Map;function x3(n,t){let e=ae[t];if(e===void 0){const i=_3.get(t);if(i!==void 0)e=ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return uf(e)}const v3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $0(n){return n.replace(v3,M3)}function M3(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function j0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function y3(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===yp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ji&&(t="SHADOWMAP_TYPE_VSM"),t}function S3(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case So:case bo:t="ENVMAP_TYPE_CUBE";break;case Ul:t="ENVMAP_TYPE_CUBE_UV";break}return t}function b3(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===bo&&(t="ENVMAP_MODE_REFRACTION"),t}function E3(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bp:t="ENVMAP_BLENDING_MULTIPLY";break;case mg:t="ENVMAP_BLENDING_MIX";break;case gg:t="ENVMAP_BLENDING_ADD";break}return t}function w3(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function T3(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=y3(e),l=S3(e),h=b3(e),u=E3(e),d=w3(e),f=d3(e),g=p3(r),_=s.createProgram();let p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sa).join(`
`),m.length>0&&(m+=`
`)):(p=[j0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),m=[j0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rs?"#define TONE_MAPPING":"",e.toneMapping!==Rs?ae.tonemapping_pars_fragment:"",e.toneMapping!==Rs?u3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,h3("linearToOutputTexel",e.outputColorSpace),f3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sa).join(`
`)),o=uf(o),o=Y0(o,e),o=Z0(o,e),a=uf(a),a=Y0(a,e),a=Z0(a,e),o=$0(o),a=$0(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=M+p+o,x=M+m+a,S=W0(s,s.VERTEX_SHADER,v),A=W0(s,s.FRAGMENT_SHADER,x);s.attachShader(_,S),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(L){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(S)||"",k=s.getShaderInfoLog(A)||"",H=F.trim(),q=V.trim(),j=k.trim();let Y=!0,ft=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,S,A);else{const bt=q0(s,S,"vertex"),Pt=q0(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+bt+`
`+Pt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(q===""||j==="")&&(ft=!1);ft&&(L.diagnostics={runnable:Y,programLog:H,vertexShader:{log:q,prefix:p},fragmentShader:{log:j,prefix:m}})}s.deleteShader(S),s.deleteShader(A),R=new qc(s,_),y=m3(s,_)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,o3)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a3++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=A,this}let A3=0;class R3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new C3(t),e.set(t,i)),i}}class C3{constructor(t){this.id=A3++,this.code=t,this.usedTimes=0}}function P3(n,t,e,i,s,r,o){const a=new Of,c=new R3,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,b,L,F,V){const k=F.fog,H=V.geometry,q=y.isMeshStandardMaterial?F.environment:null,j=(y.isMeshStandardMaterial?e:t).get(y.envMap||q),Y=j&&j.mapping===Ul?j.image.height:null,ft=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const bt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Pt=bt!==void 0?bt.length:0;let ne=0;H.morphAttributes.position!==void 0&&(ne=1),H.morphAttributes.normal!==void 0&&(ne=2),H.morphAttributes.color!==void 0&&(ne=3);let de,Se,me,K;if(ft){const Me=Li[ft];de=Me.vertexShader,Se=Me.fragmentShader}else de=y.vertexShader,Se=y.fragmentShader,c.update(y),me=c.getVertexShaderID(y),K=c.getFragmentShaderID(y);const rt=n.getRenderTarget(),Dt=n.state.buffers.depth.getReversed(),Vt=V.isInstancedMesh===!0,Nt=V.isBatchedMesh===!0,le=!!y.map,Ie=!!y.matcap,I=!!j,it=!!y.aoMap,tt=!!y.lightMap,Q=!!y.bumpMap,J=!!y.normalMap,gt=!!y.displacementMap,ct=!!y.emissiveMap,_t=!!y.metalnessMap,Qt=!!y.roughnessMap,Jt=y.anisotropy>0,P=y.clearcoat>0,E=y.dispersion>0,B=y.iridescence>0,Z=y.sheen>0,nt=y.transmission>0,$=Jt&&!!y.anisotropyMap,Bt=P&&!!y.clearcoatMap,mt=P&&!!y.clearcoatNormalMap,Ft=P&&!!y.clearcoatRoughnessMap,zt=B&&!!y.iridescenceMap,lt=B&&!!y.iridescenceThicknessMap,At=Z&&!!y.sheenColorMap,Zt=Z&&!!y.sheenRoughnessMap,kt=!!y.specularMap,wt=!!y.specularColorMap,ie=!!y.specularIntensityMap,N=nt&&!!y.transmissionMap,dt=nt&&!!y.thicknessMap,xt=!!y.gradientMap,It=!!y.alphaMap,ht=y.alphaTest>0,et=!!y.alphaHash,Ot=!!y.extensions;let te=Rs;y.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(te=n.toneMapping);const Ue={shaderID:ft,shaderType:y.type,shaderName:y.name,vertexShader:de,fragmentShader:Se,defines:y.defines,customVertexShaderID:me,customFragmentShaderID:K,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Nt,batchingColor:Nt&&V._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&V.instanceColor!==null,instancingMorph:Vt&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Eo,alphaToCoverage:!!y.alphaToCoverage,map:le,matcap:Ie,envMap:I,envMapMode:I&&j.mapping,envMapCubeUVHeight:Y,aoMap:it,lightMap:tt,bumpMap:Q,normalMap:J,displacementMap:d&&gt,emissiveMap:ct,normalMapObjectSpace:J&&y.normalMapType===Rg,normalMapTangentSpace:J&&y.normalMapType===Dp,metalnessMap:_t,roughnessMap:Qt,anisotropy:Jt,anisotropyMap:$,clearcoat:P,clearcoatMap:Bt,clearcoatNormalMap:mt,clearcoatRoughnessMap:Ft,dispersion:E,iridescence:B,iridescenceMap:zt,iridescenceThicknessMap:lt,sheen:Z,sheenColorMap:At,sheenRoughnessMap:Zt,specularMap:kt,specularColorMap:wt,specularIntensityMap:ie,transmission:nt,transmissionMap:N,thicknessMap:dt,gradientMap:xt,opaque:y.transparent===!1&&y.blending===lo&&y.alphaToCoverage===!1,alphaMap:It,alphaTest:ht,alphaHash:et,combine:y.combine,mapUv:le&&_(y.map.channel),aoMapUv:it&&_(y.aoMap.channel),lightMapUv:tt&&_(y.lightMap.channel),bumpMapUv:Q&&_(y.bumpMap.channel),normalMapUv:J&&_(y.normalMap.channel),displacementMapUv:gt&&_(y.displacementMap.channel),emissiveMapUv:ct&&_(y.emissiveMap.channel),metalnessMapUv:_t&&_(y.metalnessMap.channel),roughnessMapUv:Qt&&_(y.roughnessMap.channel),anisotropyMapUv:$&&_(y.anisotropyMap.channel),clearcoatMapUv:Bt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:mt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:At&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&_(y.sheenRoughnessMap.channel),specularMapUv:kt&&_(y.specularMap.channel),specularColorMapUv:wt&&_(y.specularColorMap.channel),specularIntensityMapUv:ie&&_(y.specularIntensityMap.channel),transmissionMapUv:N&&_(y.transmissionMap.channel),thicknessMapUv:dt&&_(y.thicknessMap.channel),alphaMapUv:It&&_(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(J||Jt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!H.attributes.uv&&(le||It),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Dt,skinning:V.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:ne,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:te,decodeVideoTexture:le&&y.map.isVideoTexture===!0&&ve.getTransfer(y.map.colorSpace)===Pe,decodeVideoTextureEmissive:ct&&y.emissiveMap.isVideoTexture===!0&&ve.getTransfer(y.emissiveMap.colorSpace)===Pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===zn,flipSided:y.side===kn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ot&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&y.extensions.multiDraw===!0||Nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function m(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)b.push(L),b.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(M(b,y),v(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function M(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function v(y,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){const b=g[y.type];let L;if(b){const F=Li[b];L=x2.clone(F.uniforms)}else L=y.uniforms;return L}function S(y,b){let L;for(let F=0,V=h.length;F<V;F++){const k=h[F];if(k.cacheKey===b){L=k,++L.usedTimes;break}}return L===void 0&&(L=new T3(n,b,y,r),h.push(L)),L}function A(y){if(--y.usedTimes===0){const b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function C(y){c.remove(y)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:S,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:R}}function L3(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function D3(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function K0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function J0(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,g,_,p){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},n[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),t++,m}function a(u,d,f,g,_,p){const m=o(u,d,f,g,_,p);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(u,d,f,g,_,p){const m=o(u,d,f,g,_,p);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||D3),i.length>1&&i.sort(d||K0),s.length>1&&s.sort(d||K0)}function h(){for(let u=t,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function I3(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new J0,n.set(i,[o])):s>=r.length?(o=new J0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function U3(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Kt};break;case"SpotLight":e={position:new D,direction:new D,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function N3(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let F3=0;function z3(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function O3(n){const t=new U3,e=N3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);const s=new D,r=new pe,o=new pe;function a(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,M=0,v=0,x=0,S=0,A=0,C=0;l.sort(z3);for(let y=0,b=l.length;y<b;y++){const L=l[y],F=L.color,V=L.intensity,k=L.distance,H=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*V,u+=F.g*V,d+=F.b*V;else if(L.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(L.sh.coefficients[q],V);C++}else if(L.isDirectionalLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const j=L.shadow,Y=e.get(L);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,i.directionalShadow[f]=Y,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=L.shadow.matrix,M++}i.directional[f]=q,f++}else if(L.isSpotLight){const q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(F).multiplyScalar(V),q.distance=k,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[_]=q;const j=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,j.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[_]=j.matrix,L.castShadow){const Y=e.get(L);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,i.spotShadow[_]=Y,i.spotShadowMap[_]=H,x++}_++}else if(L.isRectAreaLight){const q=t.get(L);q.color.copy(F).multiplyScalar(V),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[p]=q,p++}else if(L.isPointLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const j=L.shadow,Y=e.get(L);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,Y.shadowCameraNear=j.camera.near,Y.shadowCameraFar=j.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=L.shadow.matrix,v++}i.point[g]=q,g++}else if(L.isHemisphereLight){const q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(V),q.groundColor.copy(L.groundColor).multiplyScalar(V),i.hemi[m]=q,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==M||R.numPointShadows!==v||R.numSpotShadows!==x||R.numSpotMaps!==S||R.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,R.directionalLength=f,R.pointLength=g,R.spotLength=_,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=M,R.numPointShadows=v,R.numSpotShadows=x,R.numSpotMaps=S,R.numLightProbes=C,i.version=F3++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0;const p=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const v=l[m];if(v.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),u++}else if(v.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),f++}else if(v.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:i}}function Q0(n){const t=new O3(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function B3(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Q0(n),t.set(s,[a])):r>=o.length?(a=new Q0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const k3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H3=`uniform sampler2D shadow_pass;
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
}`;function V3(n,t,e){let i=new Fl;const s=new ot,r=new ot,o=new Te,a=new l_({depthPacking:Ag}),c=new h_,l={},h=e.maxTextureSize,u={[Ds]:kn,[kn]:Ds,[zn]:zn},d=new hs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:k3,fragmentShader:H3}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Qe;g.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ue(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yp;let m=this.type;this.render=function(A,C,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const y=n.getRenderTarget(),b=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(As),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const V=m!==Ji&&this.type===Ji,k=m===Ji&&this.type!==Ji;for(let H=0,q=A.length;H<q;H++){const j=A[H],Y=j.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const ft=Y.getFrameExtents();if(s.multiply(ft),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ft.x),s.x=r.x*ft.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ft.y),s.y=r.y*ft.y,Y.mapSize.y=r.y)),Y.map===null||V===!0||k===!0){const Pt=this.type!==Ji?{minFilter:Kn,magFilter:Kn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Is(s.x,s.y,Pt),Y.map.texture.name=j.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();const bt=Y.getViewportCount();for(let Pt=0;Pt<bt;Pt++){const ne=Y.getViewport(Pt);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),F.viewport(o),Y.updateMatrices(j,Pt),i=Y.getFrustum(),x(C,R,Y.camera,j,this.type)}Y.isPointLightShadow!==!0&&this.type===Ji&&M(Y,R),Y.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(y,b,L)};function M(A,C){const R=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Is(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,R,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,R,f,_,null)}function v(A,C,R,y){let b=null;const L=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)b=L;else if(b=R.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const F=b.uuid,V=C.uuid;let k=l[F];k===void 0&&(k={},l[F]=k);let H=k[V];H===void 0&&(H=b.clone(),k[V]=H,C.addEventListener("dispose",S)),b=H}if(b.visible=C.visible,b.wireframe=C.wireframe,y===Ji?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const F=n.properties.get(b);F.light=R}return b}function x(A,C,R,y,b){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Ji)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const V=t.update(A),k=A.material;if(Array.isArray(k)){const H=V.groups;for(let q=0,j=H.length;q<j;q++){const Y=H[q],ft=k[Y.materialIndex];if(ft&&ft.visible){const bt=v(A,ft,y,b);A.onBeforeShadow(n,A,C,R,V,bt,Y),n.renderBufferDirect(R,null,V,bt,A,Y),A.onAfterShadow(n,A,C,R,V,bt,Y)}}}else if(k.visible){const H=v(A,k,y,b);A.onBeforeShadow(n,A,C,R,V,H,null),n.renderBufferDirect(R,null,V,H,A,null),A.onAfterShadow(n,A,C,R,V,H,null)}}const F=A.children;for(let V=0,k=F.length;V<k;V++)x(F[V],C,R,y,b)}function S(A){A.target.removeEventListener("dispose",S);for(const R in l){const y=l[R],b=A.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}const G3={[Su]:bu,[Eu]:Au,[wu]:Ru,[yo]:Tu,[bu]:Su,[Au]:Eu,[Ru]:wu,[Tu]:yo};function W3(n,t){function e(){let N=!1;const dt=new Te;let xt=null;const It=new Te(0,0,0,0);return{setMask:function(ht){xt!==ht&&!N&&(n.colorMask(ht,ht,ht,ht),xt=ht)},setLocked:function(ht){N=ht},setClear:function(ht,et,Ot,te,Ue){Ue===!0&&(ht*=te,et*=te,Ot*=te),dt.set(ht,et,Ot,te),It.equals(dt)===!1&&(n.clearColor(ht,et,Ot,te),It.copy(dt))},reset:function(){N=!1,xt=null,It.set(-1,0,0,0)}}}function i(){let N=!1,dt=!1,xt=null,It=null,ht=null;return{setReversed:function(et){if(dt!==et){const Ot=t.get("EXT_clip_control");et?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),dt=et;const te=ht;ht=null,this.setClear(te)}},getReversed:function(){return dt},setTest:function(et){et?rt(n.DEPTH_TEST):Dt(n.DEPTH_TEST)},setMask:function(et){xt!==et&&!N&&(n.depthMask(et),xt=et)},setFunc:function(et){if(dt&&(et=G3[et]),It!==et){switch(et){case Su:n.depthFunc(n.NEVER);break;case bu:n.depthFunc(n.ALWAYS);break;case Eu:n.depthFunc(n.LESS);break;case yo:n.depthFunc(n.LEQUAL);break;case wu:n.depthFunc(n.EQUAL);break;case Tu:n.depthFunc(n.GEQUAL);break;case Au:n.depthFunc(n.GREATER);break;case Ru:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}It=et}},setLocked:function(et){N=et},setClear:function(et){ht!==et&&(dt&&(et=1-et),n.clearDepth(et),ht=et)},reset:function(){N=!1,xt=null,It=null,ht=null,dt=!1}}}function s(){let N=!1,dt=null,xt=null,It=null,ht=null,et=null,Ot=null,te=null,Ue=null;return{setTest:function(Me){N||(Me?rt(n.STENCIL_TEST):Dt(n.STENCIL_TEST))},setMask:function(Me){dt!==Me&&!N&&(n.stencilMask(Me),dt=Me)},setFunc:function(Me,qi,bi){(xt!==Me||It!==qi||ht!==bi)&&(n.stencilFunc(Me,qi,bi),xt=Me,It=qi,ht=bi)},setOp:function(Me,qi,bi){(et!==Me||Ot!==qi||te!==bi)&&(n.stencilOp(Me,qi,bi),et=Me,Ot=qi,te=bi)},setLocked:function(Me){N=Me},setClear:function(Me){Ue!==Me&&(n.clearStencil(Me),Ue=Me)},reset:function(){N=!1,dt=null,xt=null,It=null,ht=null,et=null,Ot=null,te=null,Ue=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,M=null,v=null,x=null,S=null,A=null,C=new Kt(0,0,0),R=0,y=!1,b=null,L=null,F=null,V=null,k=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,j=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=j>=1):Y.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=j>=2);let ft=null,bt={};const Pt=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),de=new Te().fromArray(Pt),Se=new Te().fromArray(ne);function me(N,dt,xt,It){const ht=new Uint8Array(4),et=n.createTexture();n.bindTexture(N,et),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<xt;Ot++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(dt,0,n.RGBA,1,1,It,0,n.RGBA,n.UNSIGNED_BYTE,ht):n.texImage2D(dt+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ht);return et}const K={};K[n.TEXTURE_2D]=me(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(n.DEPTH_TEST),o.setFunc(yo),Q(!1),J(Gd),rt(n.CULL_FACE),it(As);function rt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Dt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Vt(N,dt){return u[N]!==dt?(n.bindFramebuffer(N,dt),u[N]=dt,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=dt),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=dt),!0):!1}function Nt(N,dt){let xt=f,It=!1;if(N){xt=d.get(dt),xt===void 0&&(xt=[],d.set(dt,xt));const ht=N.textures;if(xt.length!==ht.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let et=0,Ot=ht.length;et<Ot;et++)xt[et]=n.COLOR_ATTACHMENT0+et;xt.length=ht.length,It=!0}}else xt[0]!==n.BACK&&(xt[0]=n.BACK,It=!0);It&&n.drawBuffers(xt)}function le(N){return g!==N?(n.useProgram(N),g=N,!0):!1}const Ie={[tr]:n.FUNC_ADD,[Jm]:n.FUNC_SUBTRACT,[Qm]:n.FUNC_REVERSE_SUBTRACT};Ie[tg]=n.MIN,Ie[eg]=n.MAX;const I={[ng]:n.ZERO,[ig]:n.ONE,[sg]:n.SRC_COLOR,[Mu]:n.SRC_ALPHA,[hg]:n.SRC_ALPHA_SATURATE,[cg]:n.DST_COLOR,[og]:n.DST_ALPHA,[rg]:n.ONE_MINUS_SRC_COLOR,[yu]:n.ONE_MINUS_SRC_ALPHA,[lg]:n.ONE_MINUS_DST_COLOR,[ag]:n.ONE_MINUS_DST_ALPHA,[ug]:n.CONSTANT_COLOR,[fg]:n.ONE_MINUS_CONSTANT_COLOR,[dg]:n.CONSTANT_ALPHA,[pg]:n.ONE_MINUS_CONSTANT_ALPHA};function it(N,dt,xt,It,ht,et,Ot,te,Ue,Me){if(N===As){_===!0&&(Dt(n.BLEND),_=!1);return}if(_===!1&&(rt(n.BLEND),_=!0),N!==Km){if(N!==p||Me!==y){if((m!==tr||x!==tr)&&(n.blendEquation(n.FUNC_ADD),m=tr,x=tr),Me)switch(N){case lo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tl:n.blendFunc(n.ONE,n.ONE);break;case Wd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case lo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,v=null,S=null,A=null,C.set(0,0,0),R=0,p=N,y=Me}return}ht=ht||dt,et=et||xt,Ot=Ot||It,(dt!==m||ht!==x)&&(n.blendEquationSeparate(Ie[dt],Ie[ht]),m=dt,x=ht),(xt!==M||It!==v||et!==S||Ot!==A)&&(n.blendFuncSeparate(I[xt],I[It],I[et],I[Ot]),M=xt,v=It,S=et,A=Ot),(te.equals(C)===!1||Ue!==R)&&(n.blendColor(te.r,te.g,te.b,Ue),C.copy(te),R=Ue),p=N,y=!1}function tt(N,dt){N.side===zn?Dt(n.CULL_FACE):rt(n.CULL_FACE);let xt=N.side===kn;dt&&(xt=!xt),Q(xt),N.blending===lo&&N.transparent===!1?it(As):it(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const It=N.stencilWrite;a.setTest(It),It&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ct(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):Dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(N){b!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),b=N)}function J(N){N!==$m?(rt(n.CULL_FACE),N!==L&&(N===Gd?n.cullFace(n.BACK):N===jm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Dt(n.CULL_FACE),L=N}function gt(N){N!==F&&(q&&n.lineWidth(N),F=N)}function ct(N,dt,xt){N?(rt(n.POLYGON_OFFSET_FILL),(V!==dt||k!==xt)&&(n.polygonOffset(dt,xt),V=dt,k=xt)):Dt(n.POLYGON_OFFSET_FILL)}function _t(N){N?rt(n.SCISSOR_TEST):Dt(n.SCISSOR_TEST)}function Qt(N){N===void 0&&(N=n.TEXTURE0+H-1),ft!==N&&(n.activeTexture(N),ft=N)}function Jt(N,dt,xt){xt===void 0&&(ft===null?xt=n.TEXTURE0+H-1:xt=ft);let It=bt[xt];It===void 0&&(It={type:void 0,texture:void 0},bt[xt]=It),(It.type!==N||It.texture!==dt)&&(ft!==xt&&(n.activeTexture(xt),ft=xt),n.bindTexture(N,dt||K[N]),It.type=N,It.texture=dt)}function P(){const N=bt[ft];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Bt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ft(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function zt(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(N){de.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),de.copy(N))}function Zt(N){Se.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Se.copy(N))}function kt(N,dt){let xt=l.get(dt);xt===void 0&&(xt=new WeakMap,l.set(dt,xt));let It=xt.get(N);It===void 0&&(It=n.getUniformBlockIndex(dt,N.name),xt.set(N,It))}function wt(N,dt){const It=l.get(dt).get(N);c.get(dt)!==It&&(n.uniformBlockBinding(dt,It,N.__bindingPointIndex),c.set(dt,It))}function ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ft=null,bt={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,M=null,v=null,x=null,S=null,A=null,C=new Kt(0,0,0),R=0,y=!1,b=null,L=null,F=null,V=null,k=null,de.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:Dt,bindFramebuffer:Vt,drawBuffers:Nt,useProgram:le,setBlending:it,setMaterial:tt,setFlipSided:Q,setCullFace:J,setLineWidth:gt,setPolygonOffset:ct,setScissorTest:_t,activeTexture:Qt,bindTexture:Jt,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:B,texImage2D:zt,texImage3D:lt,updateUBOMapping:kt,uniformBlockBinding:wt,texStorage2D:mt,texStorage3D:Ft,texSubImage2D:Z,texSubImage3D:nt,compressedTexSubImage2D:$,compressedTexSubImage3D:Bt,scissor:At,viewport:Zt,reset:ie}}function X3(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return f?new OffscreenCanvas(P,E):Ra("canvas")}function _(P,E,B){let Z=1;const nt=Jt(P);if((nt.width>B||nt.height>B)&&(Z=B/Math.max(nt.width,nt.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const $=Math.floor(Z*nt.width),Bt=Math.floor(Z*nt.height);u===void 0&&(u=g($,Bt));const mt=E?g($,Bt):u;return mt.width=$,mt.height=Bt,mt.getContext("2d").drawImage(P,0,0,$,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+$+"x"+Bt+")."),mt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){n.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,E,B,Z,nt=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=E;if(E===n.RED&&(B===n.FLOAT&&($=n.R32F),B===n.HALF_FLOAT&&($=n.R16F),B===n.UNSIGNED_BYTE&&($=n.R8)),E===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.R8UI),B===n.UNSIGNED_SHORT&&($=n.R16UI),B===n.UNSIGNED_INT&&($=n.R32UI),B===n.BYTE&&($=n.R8I),B===n.SHORT&&($=n.R16I),B===n.INT&&($=n.R32I)),E===n.RG&&(B===n.FLOAT&&($=n.RG32F),B===n.HALF_FLOAT&&($=n.RG16F),B===n.UNSIGNED_BYTE&&($=n.RG8)),E===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RG8UI),B===n.UNSIGNED_SHORT&&($=n.RG16UI),B===n.UNSIGNED_INT&&($=n.RG32UI),B===n.BYTE&&($=n.RG8I),B===n.SHORT&&($=n.RG16I),B===n.INT&&($=n.RG32I)),E===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RGB8UI),B===n.UNSIGNED_SHORT&&($=n.RGB16UI),B===n.UNSIGNED_INT&&($=n.RGB32UI),B===n.BYTE&&($=n.RGB8I),B===n.SHORT&&($=n.RGB16I),B===n.INT&&($=n.RGB32I)),E===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RGBA8UI),B===n.UNSIGNED_SHORT&&($=n.RGBA16UI),B===n.UNSIGNED_INT&&($=n.RGBA32UI),B===n.BYTE&&($=n.RGBA8I),B===n.SHORT&&($=n.RGBA16I),B===n.INT&&($=n.RGBA32I)),E===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),E===n.RGBA){const Bt=nt?nl:ve.getTransfer(Z);B===n.FLOAT&&($=n.RGBA32F),B===n.HALF_FLOAT&&($=n.RGBA16F),B===n.UNSIGNED_BYTE&&($=Bt===Pe?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(P,E){let B;return P?E===null||E===dr||E===Ea?B=n.DEPTH24_STENCIL8:E===Ii?B=n.DEPTH32F_STENCIL8:E===ba&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===dr||E===Ea?B=n.DEPTH_COMPONENT24:E===Ii?B=n.DEPTH_COMPONENT32F:E===ba&&(B=n.DEPTH_COMPONENT16),B}function S(P,E){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Kn&&P.minFilter!==gi?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function A(P){const E=P.target;E.removeEventListener("dispose",A),R(E),E.isVideoTexture&&h.delete(E)}function C(P){const E=P.target;E.removeEventListener("dispose",C),b(E)}function R(P){const E=i.get(P);if(E.__webglInit===void 0)return;const B=P.source,Z=d.get(B);if(Z){const nt=Z[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&y(P),Object.keys(Z).length===0&&d.delete(B)}i.remove(P)}function y(P){const E=i.get(P);n.deleteTexture(E.__webglTexture);const B=P.source,Z=d.get(B);delete Z[E.__cacheKey],o.memory.textures--}function b(P){const E=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let nt=0;nt<E.__webglFramebuffer[Z].length;nt++)n.deleteFramebuffer(E.__webglFramebuffer[Z][nt]);else n.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)n.deleteFramebuffer(E.__webglFramebuffer[Z]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const B=P.textures;for(let Z=0,nt=B.length;Z<nt;Z++){const $=i.get(B[Z]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(B[Z])}i.remove(P)}let L=0;function F(){L=0}function V(){const P=L;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),L+=1,P}function k(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function H(P,E){const B=i.get(P);if(P.isVideoTexture&&_t(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){const Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(B,P,E);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+E)}function q(P,E){const B=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){K(B,P,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+E)}function j(P,E){const B=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){K(B,P,E);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+E)}function Y(P,E){const B=i.get(P);if(P.version>0&&B.__version!==P.version){rt(B,P,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+E)}const ft={[Sa]:n.REPEAT,[ir]:n.CLAMP_TO_EDGE,[Pu]:n.MIRRORED_REPEAT},bt={[Kn]:n.NEAREST,[Eg]:n.NEAREST_MIPMAP_NEAREST,[rc]:n.NEAREST_MIPMAP_LINEAR,[gi]:n.LINEAR,[ph]:n.LINEAR_MIPMAP_NEAREST,[sr]:n.LINEAR_MIPMAP_LINEAR},Pt={[Cg]:n.NEVER,[Ng]:n.ALWAYS,[Pg]:n.LESS,[Ip]:n.LEQUAL,[Lg]:n.EQUAL,[Ug]:n.GEQUAL,[Dg]:n.GREATER,[Ig]:n.NOTEQUAL};function ne(P,E){if(E.type===Ii&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===gi||E.magFilter===ph||E.magFilter===rc||E.magFilter===sr||E.minFilter===gi||E.minFilter===ph||E.minFilter===rc||E.minFilter===sr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ft[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ft[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ft[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,bt[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,bt[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Pt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Kn||E.minFilter!==rc&&E.minFilter!==sr||E.type===Ii&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function de(P,E){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",A));const Z=E.source;let nt=d.get(Z);nt===void 0&&(nt={},d.set(Z,nt));const $=k(E);if($!==P.__cacheKey){nt[$]===void 0&&(nt[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),nt[$].usedTimes++;const Bt=nt[P.__cacheKey];Bt!==void 0&&(nt[P.__cacheKey].usedTimes--,Bt.usedTimes===0&&y(E)),P.__cacheKey=$,P.__webglTexture=nt[$].texture}return B}function Se(P,E,B){return Math.floor(Math.floor(P/B)/E)}function me(P,E,B,Z){const $=P.updateRanges;if($.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,B,Z,E.data);else{$.sort((lt,At)=>lt.start-At.start);let Bt=0;for(let lt=1;lt<$.length;lt++){const At=$[Bt],Zt=$[lt],kt=At.start+At.count,wt=Se(Zt.start,E.width,4),ie=Se(At.start,E.width,4);Zt.start<=kt+1&&wt===ie&&Se(Zt.start+Zt.count-1,E.width,4)===wt?At.count=Math.max(At.count,Zt.start+Zt.count-At.start):(++Bt,$[Bt]=Zt)}$.length=Bt+1;const mt=n.getParameter(n.UNPACK_ROW_LENGTH),Ft=n.getParameter(n.UNPACK_SKIP_PIXELS),zt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let lt=0,At=$.length;lt<At;lt++){const Zt=$[lt],kt=Math.floor(Zt.start/4),wt=Math.ceil(Zt.count/4),ie=kt%E.width,N=Math.floor(kt/E.width),dt=wt,xt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,ie,N,dt,xt,B,Z,E.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,mt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ft),n.pixelStorei(n.UNPACK_SKIP_ROWS,zt)}}function K(P,E,B){let Z=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=n.TEXTURE_3D);const nt=de(P,E),$=E.source;e.bindTexture(Z,P.__webglTexture,n.TEXTURE0+B);const Bt=i.get($);if($.version!==Bt.__version||nt===!0){e.activeTexture(n.TEXTURE0+B);const mt=ve.getPrimaries(ve.workingColorSpace),Ft=E.colorSpace===bs?null:ve.getPrimaries(E.colorSpace),zt=E.colorSpace===bs||mt===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let lt=_(E.image,!1,s.maxTextureSize);lt=Qt(E,lt);const At=r.convert(E.format,E.colorSpace),Zt=r.convert(E.type);let kt=v(E.internalFormat,At,Zt,E.colorSpace,E.isVideoTexture);ne(Z,E);let wt;const ie=E.mipmaps,N=E.isVideoTexture!==!0,dt=Bt.__version===void 0||nt===!0,xt=$.dataReady,It=S(E,lt);if(E.isDepthTexture)kt=x(E.format===Ta,E.type),dt&&(N?e.texStorage2D(n.TEXTURE_2D,1,kt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,kt,lt.width,lt.height,0,At,Zt,null));else if(E.isDataTexture)if(ie.length>0){N&&dt&&e.texStorage2D(n.TEXTURE_2D,It,kt,ie[0].width,ie[0].height);for(let ht=0,et=ie.length;ht<et;ht++)wt=ie[ht],N?xt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,wt.width,wt.height,At,Zt,wt.data):e.texImage2D(n.TEXTURE_2D,ht,kt,wt.width,wt.height,0,At,Zt,wt.data);E.generateMipmaps=!1}else N?(dt&&e.texStorage2D(n.TEXTURE_2D,It,kt,lt.width,lt.height),xt&&me(E,lt,At,Zt)):e.texImage2D(n.TEXTURE_2D,0,kt,lt.width,lt.height,0,At,Zt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){N&&dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,kt,ie[0].width,ie[0].height,lt.depth);for(let ht=0,et=ie.length;ht<et;ht++)if(wt=ie[ht],E.format!==_i)if(At!==null)if(N){if(xt)if(E.layerUpdates.size>0){const Ot=C0(wt.width,wt.height,E.format,E.type);for(const te of E.layerUpdates){const Ue=wt.data.subarray(te*Ot/wt.data.BYTES_PER_ELEMENT,(te+1)*Ot/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,te,wt.width,wt.height,1,At,Ue)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,wt.width,wt.height,lt.depth,At,wt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ht,kt,wt.width,wt.height,lt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?xt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,wt.width,wt.height,lt.depth,At,Zt,wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ht,kt,wt.width,wt.height,lt.depth,0,At,Zt,wt.data)}else{N&&dt&&e.texStorage2D(n.TEXTURE_2D,It,kt,ie[0].width,ie[0].height);for(let ht=0,et=ie.length;ht<et;ht++)wt=ie[ht],E.format!==_i?At!==null?N?xt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ht,0,0,wt.width,wt.height,At,wt.data):e.compressedTexImage2D(n.TEXTURE_2D,ht,kt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?xt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,wt.width,wt.height,At,Zt,wt.data):e.texImage2D(n.TEXTURE_2D,ht,kt,wt.width,wt.height,0,At,Zt,wt.data)}else if(E.isDataArrayTexture)if(N){if(dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,kt,lt.width,lt.height,lt.depth),xt)if(E.layerUpdates.size>0){const ht=C0(lt.width,lt.height,E.format,E.type);for(const et of E.layerUpdates){const Ot=lt.data.subarray(et*ht/lt.data.BYTES_PER_ELEMENT,(et+1)*ht/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,lt.width,lt.height,1,At,Zt,Ot)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,At,Zt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,lt.width,lt.height,lt.depth,0,At,Zt,lt.data);else if(E.isData3DTexture)N?(dt&&e.texStorage3D(n.TEXTURE_3D,It,kt,lt.width,lt.height,lt.depth),xt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,At,Zt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,kt,lt.width,lt.height,lt.depth,0,At,Zt,lt.data);else if(E.isFramebufferTexture){if(dt)if(N)e.texStorage2D(n.TEXTURE_2D,It,kt,lt.width,lt.height);else{let ht=lt.width,et=lt.height;for(let Ot=0;Ot<It;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,kt,ht,et,0,At,Zt,null),ht>>=1,et>>=1}}else if(ie.length>0){if(N&&dt){const ht=Jt(ie[0]);e.texStorage2D(n.TEXTURE_2D,It,kt,ht.width,ht.height)}for(let ht=0,et=ie.length;ht<et;ht++)wt=ie[ht],N?xt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,At,Zt,wt):e.texImage2D(n.TEXTURE_2D,ht,kt,At,Zt,wt);E.generateMipmaps=!1}else if(N){if(dt){const ht=Jt(lt);e.texStorage2D(n.TEXTURE_2D,It,kt,ht.width,ht.height)}xt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,Zt,lt)}else e.texImage2D(n.TEXTURE_2D,0,kt,At,Zt,lt);p(E)&&m(Z),Bt.__version=$.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function rt(P,E,B){if(E.image.length!==6)return;const Z=de(P,E),nt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+B);const $=i.get(nt);if(nt.version!==$.__version||Z===!0){e.activeTexture(n.TEXTURE0+B);const Bt=ve.getPrimaries(ve.workingColorSpace),mt=E.colorSpace===bs?null:ve.getPrimaries(E.colorSpace),Ft=E.colorSpace===bs||Bt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const zt=E.isCompressedTexture||E.image[0].isCompressedTexture,lt=E.image[0]&&E.image[0].isDataTexture,At=[];for(let et=0;et<6;et++)!zt&&!lt?At[et]=_(E.image[et],!0,s.maxCubemapSize):At[et]=lt?E.image[et].image:E.image[et],At[et]=Qt(E,At[et]);const Zt=At[0],kt=r.convert(E.format,E.colorSpace),wt=r.convert(E.type),ie=v(E.internalFormat,kt,wt,E.colorSpace),N=E.isVideoTexture!==!0,dt=$.__version===void 0||Z===!0,xt=nt.dataReady;let It=S(E,Zt);ne(n.TEXTURE_CUBE_MAP,E);let ht;if(zt){N&&dt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,ie,Zt.width,Zt.height);for(let et=0;et<6;et++){ht=At[et].mipmaps;for(let Ot=0;Ot<ht.length;Ot++){const te=ht[Ot];E.format!==_i?kt!==null?N?xt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot,0,0,te.width,te.height,kt,te.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot,ie,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot,0,0,te.width,te.height,kt,wt,te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot,ie,te.width,te.height,0,kt,wt,te.data)}}}else{if(ht=E.mipmaps,N&&dt){ht.length>0&&It++;const et=Jt(At[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,ie,et.width,et.height)}for(let et=0;et<6;et++)if(lt){N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,At[et].width,At[et].height,kt,wt,At[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ie,At[et].width,At[et].height,0,kt,wt,At[et].data);for(let Ot=0;Ot<ht.length;Ot++){const Ue=ht[Ot].image[et].image;N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot+1,0,0,Ue.width,Ue.height,kt,wt,Ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot+1,ie,Ue.width,Ue.height,0,kt,wt,Ue.data)}}else{N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,kt,wt,At[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ie,kt,wt,At[et]);for(let Ot=0;Ot<ht.length;Ot++){const te=ht[Ot];N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot+1,0,0,kt,wt,te.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot+1,ie,kt,wt,te.image[et])}}}p(E)&&m(n.TEXTURE_CUBE_MAP),$.__version=nt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Dt(P,E,B,Z,nt,$){const Bt=r.convert(B.format,B.colorSpace),mt=r.convert(B.type),Ft=v(B.internalFormat,Bt,mt,B.colorSpace),zt=i.get(E),lt=i.get(B);if(lt.__renderTarget=E,!zt.__hasExternalTextures){const At=Math.max(1,E.width>>$),Zt=Math.max(1,E.height>>$);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,$,Ft,At,Zt,E.depth,0,Bt,mt,null):e.texImage2D(nt,$,Ft,At,Zt,0,Bt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),ct(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,nt,lt.__webglTexture,0,gt(E)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,nt,lt.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Vt(P,E,B){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){const Z=E.depthTexture,nt=Z&&Z.isDepthTexture?Z.type:null,$=x(E.stencilBuffer,nt),Bt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=gt(E);ct(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,$,E.width,E.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,$,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,$,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Bt,n.RENDERBUFFER,P)}else{const Z=E.textures;for(let nt=0;nt<Z.length;nt++){const $=Z[nt],Bt=r.convert($.format,$.colorSpace),mt=r.convert($.type),Ft=v($.internalFormat,Bt,mt,$.colorSpace),zt=gt(E);B&&ct(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,Ft,E.width,E.height):ct(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt,Ft,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ft,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);const nt=Z.__webglTexture,$=gt(E);if(E.depthTexture.format===wa)ct(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(E.depthTexture.format===Ta)ct(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function le(P){const E=i.get(P),B=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const Z=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){const nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",nt)};Z.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=Z}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const Z=P.texture.mipmaps;Z&&Z.length>0?Nt(E.__webglFramebuffer[0],P):Nt(E.__webglFramebuffer,P)}else if(B){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=n.createRenderbuffer(),Vt(E.__webglDepthbuffer[Z],P,!1);else{const nt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,$)}}else{const Z=P.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Vt(E.__webglDepthbuffer,P,!1);else{const nt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,$)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(P,E,B){const Z=i.get(P);E!==void 0&&Dt(Z.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&le(P)}function I(P){const E=P.texture,B=i.get(P),Z=i.get(E);P.addEventListener("dispose",C);const nt=P.textures,$=P.isWebGLCubeRenderTarget===!0,Bt=nt.length>1;if(Bt||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=E.version,o.memory.textures++),$){B.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer[mt]=[];for(let Ft=0;Ft<E.mipmaps.length;Ft++)B.__webglFramebuffer[mt][Ft]=n.createFramebuffer()}else B.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer=[];for(let mt=0;mt<E.mipmaps.length;mt++)B.__webglFramebuffer[mt]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Bt)for(let mt=0,Ft=nt.length;mt<Ft;mt++){const zt=i.get(nt[mt]);zt.__webglTexture===void 0&&(zt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ct(P)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let mt=0;mt<nt.length;mt++){const Ft=nt[mt];B.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[mt]);const zt=r.convert(Ft.format,Ft.colorSpace),lt=r.convert(Ft.type),At=v(Ft.internalFormat,zt,lt,Ft.colorSpace,P.isXRRenderTarget===!0),Zt=gt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt,At,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,B.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Vt(B.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),ne(n.TEXTURE_CUBE_MAP,E);for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ft=0;Ft<E.mipmaps.length;Ft++)Dt(B.__webglFramebuffer[mt][Ft],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ft);else Dt(B.__webglFramebuffer[mt],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);p(E)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let mt=0,Ft=nt.length;mt<Ft;mt++){const zt=nt[mt],lt=i.get(zt);let At=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(At=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(At,lt.__webglTexture),ne(At,zt),Dt(B.__webglFramebuffer,P,zt,n.COLOR_ATTACHMENT0+mt,At,0),p(zt)&&m(At)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(mt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,Z.__webglTexture),ne(mt,E),E.mipmaps&&E.mipmaps.length>0)for(let Ft=0;Ft<E.mipmaps.length;Ft++)Dt(B.__webglFramebuffer[Ft],P,E,n.COLOR_ATTACHMENT0,mt,Ft);else Dt(B.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,mt,0);p(E)&&m(mt),e.unbindTexture()}P.depthBuffer&&le(P)}function it(P){const E=P.textures;for(let B=0,Z=E.length;B<Z;B++){const nt=E[B];if(p(nt)){const $=M(P),Bt=i.get(nt).__webglTexture;e.bindTexture($,Bt),m($),e.unbindTexture()}}}const tt=[],Q=[];function J(P){if(P.samples>0){if(ct(P)===!1){const E=P.textures,B=P.width,Z=P.height;let nt=n.COLOR_BUFFER_BIT;const $=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=i.get(P),mt=E.length>1;if(mt)for(let zt=0;zt<E.length;zt++)e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer);const Ft=P.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let zt=0;zt<E.length;zt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[zt]);const lt=i.get(E[zt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,B,Z,0,0,B,Z,nt,n.NEAREST),c===!0&&(tt.length=0,Q.length=0,tt.push(n.COLOR_ATTACHMENT0+zt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(tt.push($),Q.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let zt=0;zt<E.length;zt++){e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[zt]);const lt=i.get(E[zt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.TEXTURE_2D,lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function gt(P){return Math.min(s.maxSamples,P.samples)}function ct(P){const E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function _t(P){const E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Qt(P,E){const B=P.colorSpace,Z=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==Eo&&B!==bs&&(ve.getTransfer(B)===Pe?(Z!==_i||nt!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),E}function Jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=F,this.setTexture2D=H,this.setTexture2DArray=q,this.setTexture3D=j,this.setTextureCube=Y,this.rebindTextures=Ie,this.setupRenderTarget=I,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=ct}function q3(n,t){function e(i,s=bs){let r;const o=ve.getTransfer(s);if(i===Oi)return n.UNSIGNED_BYTE;if(i===Cf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ap)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wp)return n.BYTE;if(i===Tp)return n.SHORT;if(i===ba)return n.UNSIGNED_SHORT;if(i===Rf)return n.INT;if(i===dr)return n.UNSIGNED_INT;if(i===Ii)return n.FLOAT;if(i===Xa)return n.HALF_FLOAT;if(i===Cp)return n.ALPHA;if(i===Pp)return n.RGB;if(i===_i)return n.RGBA;if(i===wa)return n.DEPTH_COMPONENT;if(i===Ta)return n.DEPTH_STENCIL;if(i===Nl)return n.RED;if(i===Lf)return n.RED_INTEGER;if(i===Lp)return n.RG;if(i===Df)return n.RG_INTEGER;if(i===If)return n.RGBA_INTEGER;if(i===Vc||i===Gc||i===Wc||i===Xc)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Vc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Vc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lu||i===Du||i===Iu||i===Uu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Lu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Du)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Iu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nu||i===Fu||i===zu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Nu||i===Fu)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ou||i===Bu||i===ku||i===Hu||i===Vu||i===Gu||i===Wu||i===Xu||i===qu||i===Yu||i===Zu||i===$u||i===ju||i===Ku)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ou)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ku)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$u)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ju)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ku)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ju||i===Qu||i===tf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ju)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ef||i===nf||i===sf||i===rf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ef)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ea?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Y3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z3=`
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

}`;class $3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Yp(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new hs({vertexShader:Y3,fragmentShader:Z3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class j3 extends Lo{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",p=new $3,m={},M=e.getContextAttributes();let v=null,x=null;const S=[],A=[],C=new ot;let R=null;const y=new Fn;y.viewport=new Te;const b=new Fn;b.viewport=new Te;const L=[y,b],F=new g_;let V=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let rt=S[K];return rt===void 0&&(rt=new Nh,S[K]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(K){let rt=S[K];return rt===void 0&&(rt=new Nh,S[K]=rt),rt.getGripSpace()},this.getHand=function(K){let rt=S[K];return rt===void 0&&(rt=new Nh,S[K]=rt),rt.getHandSpace()};function H(K){const rt=A.indexOf(K.inputSource);if(rt===-1)return;const Dt=S[rt];Dt!==void 0&&(Dt.update(K.inputSource,K.frame,l||o),Dt.dispatchEvent({type:K.type,data:K.inputSource}))}function q(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",j);for(let K=0;K<S.length;K++){const rt=A[K];rt!==null&&(A[K]=null,S[K].disconnect(rt))}V=null,k=null,p.reset();for(const K in m)delete m[K];t.setRenderTarget(v),f=null,d=null,u=null,s=null,x=null,me.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",q),s.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,Vt=null,Nt=null;M.depth&&(Nt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=M.stencil?Ta:wa,Vt=M.stencil?Ea:dr);const le={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(le),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Is(d.textureWidth,d.textureHeight,{format:_i,type:Oi,depthTexture:new qp(d.textureWidth,d.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Dt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Is(f.framebufferWidth,f.framebufferHeight,{format:_i,type:Oi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),me.setContext(s),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(K){for(let rt=0;rt<K.removed.length;rt++){const Dt=K.removed[rt],Vt=A.indexOf(Dt);Vt>=0&&(A[Vt]=null,S[Vt].disconnect(Dt))}for(let rt=0;rt<K.added.length;rt++){const Dt=K.added[rt];let Vt=A.indexOf(Dt);if(Vt===-1){for(let le=0;le<S.length;le++)if(le>=A.length){A.push(Dt),Vt=le;break}else if(A[le]===null){A[le]=Dt,Vt=le;break}if(Vt===-1)break}const Nt=S[Vt];Nt&&Nt.connect(Dt)}}const Y=new D,ft=new D;function bt(K,rt,Dt){Y.setFromMatrixPosition(rt.matrixWorld),ft.setFromMatrixPosition(Dt.matrixWorld);const Vt=Y.distanceTo(ft),Nt=rt.projectionMatrix.elements,le=Dt.projectionMatrix.elements,Ie=Nt[14]/(Nt[10]-1),I=Nt[14]/(Nt[10]+1),it=(Nt[9]+1)/Nt[5],tt=(Nt[9]-1)/Nt[5],Q=(Nt[8]-1)/Nt[0],J=(le[8]+1)/le[0],gt=Ie*Q,ct=Ie*J,_t=Vt/(-Q+J),Qt=_t*-Q;if(rt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Qt),K.translateZ(_t),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Nt[10]===-1)K.projectionMatrix.copy(rt.projectionMatrix),K.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Jt=Ie+_t,P=I+_t,E=gt-Qt,B=ct+(Vt-Qt),Z=it*I/P*Jt,nt=tt*I/P*Jt;K.projectionMatrix.makePerspective(E,B,Z,nt,Jt,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Pt(K,rt){rt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(rt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let rt=K.near,Dt=K.far;p.texture!==null&&(p.depthNear>0&&(rt=p.depthNear),p.depthFar>0&&(Dt=p.depthFar)),F.near=b.near=y.near=rt,F.far=b.far=y.far=Dt,(V!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,k=F.far),F.layers.mask=K.layers.mask|6,y.layers.mask=F.layers.mask&3,b.layers.mask=F.layers.mask&5;const Vt=K.parent,Nt=F.cameras;Pt(F,Vt);for(let le=0;le<Nt.length;le++)Pt(Nt[le],Vt);Nt.length===2?bt(F,y,b):F.projectionMatrix.copy(y.projectionMatrix),ne(K,F,Vt)};function ne(K,rt,Dt){Dt===null?K.matrix.copy(rt.matrixWorld):(K.matrix.copy(Dt.matrixWorld),K.matrix.invert(),K.matrix.multiply(rt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(rt.projectionMatrix),K.projectionMatrixInverse.copy(rt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Aa*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(K){return m[K]};let de=null;function Se(K,rt){if(h=rt.getViewerPose(l||o),g=rt,h!==null){const Dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Vt=!1;Dt.length!==F.cameras.length&&(F.cameras.length=0,Vt=!0);for(let I=0;I<Dt.length;I++){const it=Dt[I];let tt=null;if(f!==null)tt=f.getViewport(it);else{const J=u.getViewSubImage(d,it);tt=J.viewport,I===0&&(t.setRenderTargetTextures(x,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(x))}let Q=L[I];Q===void 0&&(Q=new Fn,Q.layers.enable(I),Q.viewport=new Te,L[I]=Q),Q.matrix.fromArray(it.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(it.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(tt.x,tt.y,tt.width,tt.height),I===0&&(F.matrix.copy(Q.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Vt===!0&&F.cameras.push(Q)}const Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const I=u.getDepthInformation(Dt[0]);I&&I.isValid&&I.texture&&p.init(I,s.renderState)}if(Nt&&Nt.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let I=0;I<Dt.length;I++){const it=Dt[I].camera;if(it){let tt=m[it];tt||(tt=new Yp,m[it]=tt);const Q=u.getCameraImage(it);tt.sourceTexture=Q}}}}for(let Dt=0;Dt<S.length;Dt++){const Vt=A[Dt],Nt=S[Dt];Vt!==null&&Nt!==void 0&&Nt.update(Vt,rt,l||o)}de&&de(K,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),g=null}const me=new o1;me.setAnimationLoop(Se),this.setAnimationLoop=function(K){de=K},this.dispose=function(){}}}const Ks=new Bi,K3=new pe;function J3(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Bp(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,v):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===kn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===kn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=t.get(m),v=M.envMap,x=M.envMapRotation;v&&(p.envMap.value=v,Ks.copy(x),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),p.envMapRotation.value.setFromMatrix4(K3.makeRotationFromEuler(Ks)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===kn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Q3(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const x=v.program;i.uniformBlockBinding(M,x)}function l(M,v){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",p));const S=v.program;i.updateUBOMapping(M,S);const A=t.render.frame;r[M.id]!==A&&(d(M),r[M.id]=A)}function h(M){const v=u();M.__bindingPointIndex=v;const x=n.createBuffer(),S=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const v=s[M.id],x=M.uniforms,S=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let A=0,C=x.length;A<C;A++){const R=Array.isArray(x[A])?x[A]:[x[A]];for(let y=0,b=R.length;y<b;y++){const L=R[y];if(f(L,A,y,S)===!0){const F=L.__offset,V=Array.isArray(L.value)?L.value:[L.value];let k=0;for(let H=0;H<V.length;H++){const q=V[H],j=_(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,F+k,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,v,x,S){const A=M.value,C=v+"_"+x;if(S[C]===void 0)return typeof A=="number"||typeof A=="boolean"?S[C]=A:S[C]=A.clone(),!0;{const R=S[C];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return S[C]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(M){const v=M.uniforms;let x=0;const S=16;for(let C=0,R=v.length;C<R;C++){const y=Array.isArray(v[C])?v[C]:[v[C]];for(let b=0,L=y.length;b<L;b++){const F=y[b],V=Array.isArray(F.value)?F.value:[F.value];for(let k=0,H=V.length;k<H;k++){const q=V[k],j=_(q),Y=x%S,ft=Y%j.boundary,bt=Y+ft;x+=ft,bt!==0&&S-bt<j.storage&&(x+=S-bt),F.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=j.storage}}}const A=x%S;return A>0&&(x+=S-A),M.__size=x,M.__cache={},this}function _(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){const v=M.target;v.removeEventListener("dispose",p);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class ty{constructor(t={}){const{canvas:e=Jg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let S=!1;this._outputColorSpace=cn;let A=0,C=0,R=null,y=-1,b=null;const L=new Te,F=new Te;let V=null;const k=new Kt(0);let H=0,q=e.width,j=e.height,Y=1,ft=null,bt=null;const Pt=new Te(0,0,q,j),ne=new Te(0,0,q,j);let de=!1;const Se=new Fl;let me=!1,K=!1;const rt=new pe,Dt=new D,Vt=new Te,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function Ie(){return R===null?Y:1}let I=i;function it(T,z){return e.getContext(T,z)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Af}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",ht,!1),I===null){const z="webgl2";if(I=it(z,T),I===null)throw it(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let tt,Q,J,gt,ct,_t,Qt,Jt,P,E,B,Z,nt,$,Bt,mt,Ft,zt,lt,At,Zt,kt,wt,ie;function N(){tt=new hM(I),tt.init(),kt=new q3(I,tt),Q=new iM(I,tt,t,kt),J=new W3(I,tt),Q.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),gt=new dM(I),ct=new L3,_t=new X3(I,tt,J,ct,Q,kt,gt),Qt=new rM(x),Jt=new lM(x),P=new v_(I),wt=new eM(I,P),E=new uM(I,P,gt,wt),B=new mM(I,E,P,gt),lt=new pM(I,Q,_t),mt=new sM(ct),Z=new P3(x,Qt,Jt,tt,Q,wt,mt),nt=new J3(x,ct),$=new I3,Bt=new B3(tt),zt=new tM(x,Qt,Jt,J,B,f,c),Ft=new V3(x,B,Q),ie=new Q3(I,gt,Q,J),At=new nM(I,tt,gt),Zt=new fM(I,tt,gt),gt.programs=Z.programs,x.capabilities=Q,x.extensions=tt,x.properties=ct,x.renderLists=$,x.shadowMap=Ft,x.state=J,x.info=gt}N();const dt=new j3(x,I);this.xr=dt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const T=tt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=tt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(T){T!==void 0&&(Y=T,this.setSize(q,j,!1))},this.getSize=function(T){return T.set(q,j)},this.setSize=function(T,z,W=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=T,j=z,e.width=Math.floor(T*Y),e.height=Math.floor(z*Y),W===!0&&(e.style.width=T+"px",e.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(q*Y,j*Y).floor()},this.setDrawingBufferSize=function(T,z,W){q=T,j=z,Y=W,e.width=Math.floor(T*W),e.height=Math.floor(z*W),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(Pt)},this.setViewport=function(T,z,W,X){T.isVector4?Pt.set(T.x,T.y,T.z,T.w):Pt.set(T,z,W,X),J.viewport(L.copy(Pt).multiplyScalar(Y).round())},this.getScissor=function(T){return T.copy(ne)},this.setScissor=function(T,z,W,X){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,z,W,X),J.scissor(F.copy(ne).multiplyScalar(Y).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(T){J.setScissorTest(de=T)},this.setOpaqueSort=function(T){ft=T},this.setTransparentSort=function(T){bt=T},this.getClearColor=function(T){return T.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,W=!0){let X=0;if(T){let O=!1;if(R!==null){const ut=R.texture.format;O=ut===If||ut===Df||ut===Lf}if(O){const ut=R.texture.type,Tt=ut===Oi||ut===dr||ut===ba||ut===Ea||ut===Cf||ut===Pf,Ut=zt.getClearColor(),Lt=zt.getClearAlpha(),Yt=Ut.r,$t=Ut.g,Gt=Ut.b;Tt?(g[0]=Yt,g[1]=$t,g[2]=Gt,g[3]=Lt,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Yt,_[1]=$t,_[2]=Gt,_[3]=Lt,I.clearBufferiv(I.COLOR,0,_))}else X|=I.COLOR_BUFFER_BIT}z&&(X|=I.DEPTH_BUFFER_BIT),W&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),zt.dispose(),$.dispose(),Bt.dispose(),ct.dispose(),Qt.dispose(),Jt.dispose(),B.dispose(),wt.dispose(),ie.dispose(),Z.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",bi),dt.removeEventListener("sessionend",zd),Ws.stop()};function xt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const T=gt.autoReset,z=Ft.enabled,W=Ft.autoUpdate,X=Ft.needsUpdate,O=Ft.type;N(),gt.autoReset=T,Ft.enabled=z,Ft.autoUpdate=W,Ft.needsUpdate=X,Ft.type=O}function ht(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function et(T){const z=T.target;z.removeEventListener("dispose",et),Ot(z)}function Ot(T){te(T),ct.remove(T)}function te(T){const z=ct.get(T).programs;z!==void 0&&(z.forEach(function(W){Z.releaseProgram(W)}),T.isShaderMaterial&&Z.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,W,X,O,ut){z===null&&(z=Nt);const Tt=O.isMesh&&O.matrixWorld.determinant()<0,Ut=Gm(T,z,W,X,O);J.setMaterial(X,Tt);let Lt=W.index,Yt=1;if(X.wireframe===!0){if(Lt=E.getWireframeAttribute(W),Lt===void 0)return;Yt=2}const $t=W.drawRange,Gt=W.attributes.position;let he=$t.start*Yt,Ce=($t.start+$t.count)*Yt;ut!==null&&(he=Math.max(he,ut.start*Yt),Ce=Math.min(Ce,(ut.start+ut.count)*Yt)),Lt!==null?(he=Math.max(he,0),Ce=Math.min(Ce,Lt.count)):Gt!=null&&(he=Math.max(he,0),Ce=Math.min(Ce,Gt.count));const $e=Ce-he;if($e<0||$e===1/0)return;wt.setup(O,X,Ut,W,Lt);let ze,De=At;if(Lt!==null&&(ze=P.get(Lt),De=Zt,De.setIndex(ze)),O.isMesh)X.wireframe===!0?(J.setLineWidth(X.wireframeLinewidth*Ie()),De.setMode(I.LINES)):De.setMode(I.TRIANGLES);else if(O.isLine){let Wt=X.linewidth;Wt===void 0&&(Wt=1),J.setLineWidth(Wt*Ie()),O.isLineSegments?De.setMode(I.LINES):O.isLineLoop?De.setMode(I.LINE_LOOP):De.setMode(I.LINE_STRIP)}else O.isPoints?De.setMode(I.POINTS):O.isSprite&&De.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ca("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))De.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Wt=O._multiDrawStarts,Ge=O._multiDrawCounts,xe=O._multiDrawCount,Wn=Lt?P.get(Lt).bytesPerElement:1,Ir=ct.get(X).currentProgram.getUniforms();for(let Xn=0;Xn<xe;Xn++)Ir.setValue(I,"_gl_DrawID",Xn),De.render(Wt[Xn]/Wn,Ge[Xn])}else if(O.isInstancedMesh)De.renderInstances(he,$e,O.count);else if(W.isInstancedBufferGeometry){const Wt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ge=Math.min(W.instanceCount,Wt);De.renderInstances(he,$e,Ge)}else De.render(he,$e)};function Ue(T,z,W){T.transparent===!0&&T.side===zn&&T.forceSinglePass===!1?(T.side=kn,T.needsUpdate=!0,sc(T,z,W),T.side=Ds,T.needsUpdate=!0,sc(T,z,W),T.side=zn):sc(T,z,W)}this.compile=function(T,z,W=null){W===null&&(W=T),m=Bt.get(W),m.init(z),v.push(m),W.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),T!==W&&T.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();const X=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ut=O.material;if(ut)if(Array.isArray(ut))for(let Tt=0;Tt<ut.length;Tt++){const Ut=ut[Tt];Ue(Ut,W,O),X.add(Ut)}else Ue(ut,W,O),X.add(ut)}),m=v.pop(),X},this.compileAsync=function(T,z,W=null){const X=this.compile(T,z,W);return new Promise(O=>{function ut(){if(X.forEach(function(Tt){ct.get(Tt).currentProgram.isReady()&&X.delete(Tt)}),X.size===0){O(T);return}setTimeout(ut,10)}tt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Me=null;function qi(T){Me&&Me(T)}function bi(){Ws.stop()}function zd(){Ws.start()}const Ws=new o1;Ws.setAnimationLoop(qi),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(T){Me=T,dt.setAnimationLoop(T),T===null?Ws.stop():Ws.start()},dt.addEventListener("sessionstart",bi),dt.addEventListener("sessionend",zd),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(z),z=dt.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,z,R),m=Bt.get(T,v.length),m.init(z),v.push(m),rt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Se.setFromProjectionMatrix(rt,Ui,z.reversedDepth),K=this.localClippingEnabled,me=mt.init(this.clippingPlanes,K),p=$.get(T,M.length),p.init(),M.push(p),dt.enabled===!0&&dt.isPresenting===!0){const ut=x.xr.getDepthSensingMesh();ut!==null&&fh(ut,z,-1/0,x.sortObjects)}fh(T,z,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(ft,bt),le=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,le&&zt.addToRenderList(p,T),this.info.render.frame++,me===!0&&mt.beginShadows();const W=m.state.shadowsArray;Ft.render(W,T,z),me===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=p.opaque,O=p.transmissive;if(m.setupLights(),z.isArrayCamera){const ut=z.cameras;if(O.length>0)for(let Tt=0,Ut=ut.length;Tt<Ut;Tt++){const Lt=ut[Tt];Bd(X,O,T,Lt)}le&&zt.render(T);for(let Tt=0,Ut=ut.length;Tt<Ut;Tt++){const Lt=ut[Tt];Od(p,T,Lt,Lt.viewport)}}else O.length>0&&Bd(X,O,T,z),le&&zt.render(T),Od(p,T,z);R!==null&&C===0&&(_t.updateMultisampleRenderTarget(R),_t.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(x,T,z),wt.resetDefaultState(),y=-1,b=null,v.pop(),v.length>0?(m=v[v.length-1],me===!0&&mt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function fh(T,z,W,X){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Se.intersectsSprite(T)){X&&Vt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(rt);const Tt=B.update(T),Ut=T.material;Ut.visible&&p.push(T,Tt,Ut,W,Vt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Se.intersectsObject(T))){const Tt=B.update(T),Ut=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Vt.copy(T.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Vt.copy(Tt.boundingSphere.center)),Vt.applyMatrix4(T.matrixWorld).applyMatrix4(rt)),Array.isArray(Ut)){const Lt=Tt.groups;for(let Yt=0,$t=Lt.length;Yt<$t;Yt++){const Gt=Lt[Yt],he=Ut[Gt.materialIndex];he&&he.visible&&p.push(T,Tt,he,W,Vt.z,Gt)}}else Ut.visible&&p.push(T,Tt,Ut,W,Vt.z,null)}}const ut=T.children;for(let Tt=0,Ut=ut.length;Tt<Ut;Tt++)fh(ut[Tt],z,W,X)}function Od(T,z,W,X){const O=T.opaque,ut=T.transmissive,Tt=T.transparent;m.setupLightsView(W),me===!0&&mt.setGlobalState(x.clippingPlanes,W),X&&J.viewport(L.copy(X)),O.length>0&&ic(O,z,W),ut.length>0&&ic(ut,z,W),Tt.length>0&&ic(Tt,z,W),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Bd(T,z,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new Is(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?Xa:Oi,minFilter:sr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));const ut=m.state.transmissionRenderTarget[X.id],Tt=X.viewport||L;ut.setSize(Tt.z*x.transmissionResolutionScale,Tt.w*x.transmissionResolutionScale);const Ut=x.getRenderTarget(),Lt=x.getActiveCubeFace(),Yt=x.getActiveMipmapLevel();x.setRenderTarget(ut),x.getClearColor(k),H=x.getClearAlpha(),H<1&&x.setClearColor(16777215,.5),x.clear(),le&&zt.render(W);const $t=x.toneMapping;x.toneMapping=Rs;const Gt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),me===!0&&mt.setGlobalState(x.clippingPlanes,X),ic(T,W,X),_t.updateMultisampleRenderTarget(ut),_t.updateRenderTargetMipmap(ut),tt.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Ce=0,$e=z.length;Ce<$e;Ce++){const ze=z[Ce],De=ze.object,Wt=ze.geometry,Ge=ze.material,xe=ze.group;if(Ge.side===zn&&De.layers.test(X.layers)){const Wn=Ge.side;Ge.side=kn,Ge.needsUpdate=!0,kd(De,W,X,Wt,Ge,xe),Ge.side=Wn,Ge.needsUpdate=!0,he=!0}}he===!0&&(_t.updateMultisampleRenderTarget(ut),_t.updateRenderTargetMipmap(ut))}x.setRenderTarget(Ut,Lt,Yt),x.setClearColor(k,H),Gt!==void 0&&(X.viewport=Gt),x.toneMapping=$t}function ic(T,z,W){const X=z.isScene===!0?z.overrideMaterial:null;for(let O=0,ut=T.length;O<ut;O++){const Tt=T[O],Ut=Tt.object,Lt=Tt.geometry,Yt=Tt.group;let $t=Tt.material;$t.allowOverride===!0&&X!==null&&($t=X),Ut.layers.test(W.layers)&&kd(Ut,z,W,Lt,$t,Yt)}}function kd(T,z,W,X,O,ut){T.onBeforeRender(x,z,W,X,O,ut),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(x,z,W,X,T,ut),O.transparent===!0&&O.side===zn&&O.forceSinglePass===!1?(O.side=kn,O.needsUpdate=!0,x.renderBufferDirect(W,z,X,O,T,ut),O.side=Ds,O.needsUpdate=!0,x.renderBufferDirect(W,z,X,O,T,ut),O.side=zn):x.renderBufferDirect(W,z,X,O,T,ut),T.onAfterRender(x,z,W,X,O,ut)}function sc(T,z,W){z.isScene!==!0&&(z=Nt);const X=ct.get(T),O=m.state.lights,ut=m.state.shadowsArray,Tt=O.state.version,Ut=Z.getParameters(T,O.state,ut,z,W),Lt=Z.getProgramCacheKey(Ut);let Yt=X.programs;X.environment=T.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(T.isMeshStandardMaterial?Jt:Qt).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Yt===void 0&&(T.addEventListener("dispose",et),Yt=new Map,X.programs=Yt);let $t=Yt.get(Lt);if($t!==void 0){if(X.currentProgram===$t&&X.lightsStateVersion===Tt)return Vd(T,Ut),$t}else Ut.uniforms=Z.getUniforms(T),T.onBeforeCompile(Ut,x),$t=Z.acquireProgram(Ut,Lt),Yt.set(Lt,$t),X.uniforms=Ut.uniforms;const Gt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Gt.clippingPlanes=mt.uniform),Vd(T,Ut),X.needsLights=Xm(T),X.lightsStateVersion=Tt,X.needsLights&&(Gt.ambientLightColor.value=O.state.ambient,Gt.lightProbe.value=O.state.probe,Gt.directionalLights.value=O.state.directional,Gt.directionalLightShadows.value=O.state.directionalShadow,Gt.spotLights.value=O.state.spot,Gt.spotLightShadows.value=O.state.spotShadow,Gt.rectAreaLights.value=O.state.rectArea,Gt.ltc_1.value=O.state.rectAreaLTC1,Gt.ltc_2.value=O.state.rectAreaLTC2,Gt.pointLights.value=O.state.point,Gt.pointLightShadows.value=O.state.pointShadow,Gt.hemisphereLights.value=O.state.hemi,Gt.directionalShadowMap.value=O.state.directionalShadowMap,Gt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Gt.spotShadowMap.value=O.state.spotShadowMap,Gt.spotLightMatrix.value=O.state.spotLightMatrix,Gt.spotLightMap.value=O.state.spotLightMap,Gt.pointShadowMap.value=O.state.pointShadowMap,Gt.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=$t,X.uniformsList=null,$t}function Hd(T){if(T.uniformsList===null){const z=T.currentProgram.getUniforms();T.uniformsList=qc.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Vd(T,z){const W=ct.get(T);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function Gm(T,z,W,X,O){z.isScene!==!0&&(z=Nt),_t.resetTextureUnits();const ut=z.fog,Tt=X.isMeshStandardMaterial?z.environment:null,Ut=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Eo,Lt=(X.isMeshStandardMaterial?Jt:Qt).get(X.envMap||Tt),Yt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,$t=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Gt=!!W.morphAttributes.position,he=!!W.morphAttributes.normal,Ce=!!W.morphAttributes.color;let $e=Rs;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&($e=x.toneMapping);const ze=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,De=ze!==void 0?ze.length:0,Wt=ct.get(X),Ge=m.state.lights;if(me===!0&&(K===!0||T!==b)){const Tn=T===b&&X.id===y;mt.setState(X,T,Tn)}let xe=!1;X.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Ge.state.version||Wt.outputColorSpace!==Ut||O.isBatchedMesh&&Wt.batching===!1||!O.isBatchedMesh&&Wt.batching===!0||O.isBatchedMesh&&Wt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Wt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Wt.instancing===!1||!O.isInstancedMesh&&Wt.instancing===!0||O.isSkinnedMesh&&Wt.skinning===!1||!O.isSkinnedMesh&&Wt.skinning===!0||O.isInstancedMesh&&Wt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Wt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Wt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Wt.instancingMorph===!1&&O.morphTexture!==null||Wt.envMap!==Lt||X.fog===!0&&Wt.fog!==ut||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==mt.numPlanes||Wt.numIntersection!==mt.numIntersection)||Wt.vertexAlphas!==Yt||Wt.vertexTangents!==$t||Wt.morphTargets!==Gt||Wt.morphNormals!==he||Wt.morphColors!==Ce||Wt.toneMapping!==$e||Wt.morphTargetsCount!==De)&&(xe=!0):(xe=!0,Wt.__version=X.version);let Wn=Wt.currentProgram;xe===!0&&(Wn=sc(X,z,O));let Ir=!1,Xn=!1,Bo=!1;const We=Wn.getUniforms(),ni=Wt.uniforms;if(J.useProgram(Wn.program)&&(Ir=!0,Xn=!0,Bo=!0),X.id!==y&&(y=X.id,Xn=!0),Ir||b!==T){J.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),We.setValue(I,"projectionMatrix",T.projectionMatrix),We.setValue(I,"viewMatrix",T.matrixWorldInverse);const Un=We.map.cameraPosition;Un!==void 0&&Un.setValue(I,Dt.setFromMatrixPosition(T.matrixWorld)),Q.logarithmicDepthBuffer&&We.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&We.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,Xn=!0,Bo=!0)}if(O.isSkinnedMesh){We.setOptional(I,O,"bindMatrix"),We.setOptional(I,O,"bindMatrixInverse");const Tn=O.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),We.setValue(I,"boneTexture",Tn.boneTexture,_t))}O.isBatchedMesh&&(We.setOptional(I,O,"batchingTexture"),We.setValue(I,"batchingTexture",O._matricesTexture,_t),We.setOptional(I,O,"batchingIdTexture"),We.setValue(I,"batchingIdTexture",O._indirectTexture,_t),We.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&We.setValue(I,"batchingColorTexture",O._colorsTexture,_t));const ii=W.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&lt.update(O,W,Wn),(Xn||Wt.receiveShadow!==O.receiveShadow)&&(Wt.receiveShadow=O.receiveShadow,We.setValue(I,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ni.envMap.value=Lt,ni.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(ni.envMapIntensity.value=z.environmentIntensity),Xn&&(We.setValue(I,"toneMappingExposure",x.toneMappingExposure),Wt.needsLights&&Wm(ni,Bo),ut&&X.fog===!0&&nt.refreshFogUniforms(ni,ut),nt.refreshMaterialUniforms(ni,X,Y,j,m.state.transmissionRenderTarget[T.id]),qc.upload(I,Hd(Wt),ni,_t)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(qc.upload(I,Hd(Wt),ni,_t),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&We.setValue(I,"center",O.center),We.setValue(I,"modelViewMatrix",O.modelViewMatrix),We.setValue(I,"normalMatrix",O.normalMatrix),We.setValue(I,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Tn=X.uniformsGroups;for(let Un=0,dh=Tn.length;Un<dh;Un++){const Xs=Tn[Un];ie.update(Xs,Wn),ie.bind(Xs,Wn)}}return Wn}function Wm(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Xm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,z,W){const X=ct.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ct.get(T.texture).__webglTexture=z,ct.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){const W=ct.get(T);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0};const qm=I.createFramebuffer();this.setRenderTarget=function(T,z=0,W=0){R=T,A=z,C=W;let X=!0,O=null,ut=!1,Tt=!1;if(T){const Lt=ct.get(T);if(Lt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(Lt.__webglFramebuffer===void 0)_t.setupRenderTarget(T);else if(Lt.__hasExternalTextures)_t.rebindTextures(T,ct.get(T.texture).__webglTexture,ct.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Gt=T.depthTexture;if(Lt.__boundDepthTexture!==Gt){if(Gt!==null&&ct.has(Gt)&&(T.width!==Gt.image.width||T.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(T)}}const Yt=T.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Tt=!0);const $t=ct.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray($t[z])?O=$t[z][W]:O=$t[z],ut=!0):T.samples>0&&_t.useMultisampledRTT(T)===!1?O=ct.get(T).__webglMultisampledFramebuffer:Array.isArray($t)?O=$t[W]:O=$t,L.copy(T.viewport),F.copy(T.scissor),V=T.scissorTest}else L.copy(Pt).multiplyScalar(Y).floor(),F.copy(ne).multiplyScalar(Y).floor(),V=de;if(W!==0&&(O=qm),J.bindFramebuffer(I.FRAMEBUFFER,O)&&X&&J.drawBuffers(T,O),J.viewport(L),J.scissor(F),J.setScissorTest(V),ut){const Lt=ct.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,Lt.__webglTexture,W)}else if(Tt){const Lt=z;for(let Yt=0;Yt<T.textures.length;Yt++){const $t=ct.get(T.textures[Yt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Yt,$t.__webglTexture,W,Lt)}}else if(T!==null&&W!==0){const Lt=ct.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Lt.__webglTexture,W)}y=-1},this.readRenderTargetPixels=function(T,z,W,X,O,ut,Tt,Ut=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){J.bindFramebuffer(I.FRAMEBUFFER,Lt);try{const Yt=T.textures[Ut],$t=Yt.format,Gt=Yt.type;if(!Q.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-X&&W>=0&&W<=T.height-O&&(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ut),I.readPixels(z,W,X,O,kt.convert($t),kt.convert(Gt),ut))}finally{const Yt=R!==null?ct.get(R).__webglFramebuffer:null;J.bindFramebuffer(I.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(T,z,W,X,O,ut,Tt,Ut=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt)if(z>=0&&z<=T.width-X&&W>=0&&W<=T.height-O){J.bindFramebuffer(I.FRAMEBUFFER,Lt);const Yt=T.textures[Ut],$t=Yt.format,Gt=Yt.type;if(!Q.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const he=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,he),I.bufferData(I.PIXEL_PACK_BUFFER,ut.byteLength,I.STREAM_READ),T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ut),I.readPixels(z,W,X,O,kt.convert($t),kt.convert(Gt),0);const Ce=R!==null?ct.get(R).__webglFramebuffer:null;J.bindFramebuffer(I.FRAMEBUFFER,Ce);const $e=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Qg(I,$e,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,he),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ut),I.deleteBuffer(he),I.deleteSync($e),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,W=0){const X=Math.pow(2,-W),O=Math.floor(T.image.width*X),ut=Math.floor(T.image.height*X),Tt=z!==null?z.x:0,Ut=z!==null?z.y:0;_t.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,Tt,Ut,O,ut),J.unbindTexture()};const Ym=I.createFramebuffer(),Zm=I.createFramebuffer();this.copyTextureToTexture=function(T,z,W=null,X=null,O=0,ut=null){ut===null&&(O!==0?(Ca("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=O,O=0):ut=0);let Tt,Ut,Lt,Yt,$t,Gt,he,Ce,$e;const ze=T.isCompressedTexture?T.mipmaps[ut]:T.image;if(W!==null)Tt=W.max.x-W.min.x,Ut=W.max.y-W.min.y,Lt=W.isBox3?W.max.z-W.min.z:1,Yt=W.min.x,$t=W.min.y,Gt=W.isBox3?W.min.z:0;else{const ii=Math.pow(2,-O);Tt=Math.floor(ze.width*ii),Ut=Math.floor(ze.height*ii),T.isDataArrayTexture?Lt=ze.depth:T.isData3DTexture?Lt=Math.floor(ze.depth*ii):Lt=1,Yt=0,$t=0,Gt=0}X!==null?(he=X.x,Ce=X.y,$e=X.z):(he=0,Ce=0,$e=0);const De=kt.convert(z.format),Wt=kt.convert(z.type);let Ge;z.isData3DTexture?(_t.setTexture3D(z,0),Ge=I.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(_t.setTexture2DArray(z,0),Ge=I.TEXTURE_2D_ARRAY):(_t.setTexture2D(z,0),Ge=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);const xe=I.getParameter(I.UNPACK_ROW_LENGTH),Wn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ir=I.getParameter(I.UNPACK_SKIP_PIXELS),Xn=I.getParameter(I.UNPACK_SKIP_ROWS),Bo=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ze.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ze.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Yt),I.pixelStorei(I.UNPACK_SKIP_ROWS,$t),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Gt);const We=T.isDataArrayTexture||T.isData3DTexture,ni=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){const ii=ct.get(T),Tn=ct.get(z),Un=ct.get(ii.__renderTarget),dh=ct.get(Tn.__renderTarget);J.bindFramebuffer(I.READ_FRAMEBUFFER,Un.__webglFramebuffer),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,dh.__webglFramebuffer);for(let Xs=0;Xs<Lt;Xs++)We&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ct.get(T).__webglTexture,O,Gt+Xs),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ct.get(z).__webglTexture,ut,$e+Xs)),I.blitFramebuffer(Yt,$t,Tt,Ut,he,Ce,Tt,Ut,I.DEPTH_BUFFER_BIT,I.NEAREST);J.bindFramebuffer(I.READ_FRAMEBUFFER,null),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||T.isRenderTargetTexture||ct.has(T)){const ii=ct.get(T),Tn=ct.get(z);J.bindFramebuffer(I.READ_FRAMEBUFFER,Ym),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,Zm);for(let Un=0;Un<Lt;Un++)We?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ii.__webglTexture,O,Gt+Un):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ii.__webglTexture,O),ni?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tn.__webglTexture,ut,$e+Un):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Tn.__webglTexture,ut),O!==0?I.blitFramebuffer(Yt,$t,Tt,Ut,he,Ce,Tt,Ut,I.COLOR_BUFFER_BIT,I.NEAREST):ni?I.copyTexSubImage3D(Ge,ut,he,Ce,$e+Un,Yt,$t,Tt,Ut):I.copyTexSubImage2D(Ge,ut,he,Ce,Yt,$t,Tt,Ut);J.bindFramebuffer(I.READ_FRAMEBUFFER,null),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ni?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(Ge,ut,he,Ce,$e,Tt,Ut,Lt,De,Wt,ze.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(Ge,ut,he,Ce,$e,Tt,Ut,Lt,De,ze.data):I.texSubImage3D(Ge,ut,he,Ce,$e,Tt,Ut,Lt,De,Wt,ze):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ut,he,Ce,Tt,Ut,De,Wt,ze.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ut,he,Ce,ze.width,ze.height,De,ze.data):I.texSubImage2D(I.TEXTURE_2D,ut,he,Ce,Tt,Ut,De,Wt,ze);I.pixelStorei(I.UNPACK_ROW_LENGTH,xe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Wn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ir),I.pixelStorei(I.UNPACK_SKIP_ROWS,Xn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Bo),ut===0&&z.generateMipmaps&&I.generateMipmap(Ge),J.unbindTexture()},this.initRenderTarget=function(T){ct.get(T).__webglFramebuffer===void 0&&_t.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?_t.setTextureCube(T,0):T.isData3DTexture?_t.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?_t.setTexture2DArray(T,0):_t.setTexture2D(T,0),J.unbindTexture()},this.resetState=function(){A=0,C=0,R=null,J.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}}function ey(n){const t=document.createElement("canvas");t.width=1024,t.height=512;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,512);for(const[o,a]of[[0,"#2452a2"],[.28,"#54a5ea"],[.415,"#90cdf8"],[.475,"#cce4f6"],[.5,"#ffdfad"],[.54,"#d3e6ee"],[.72,"#bed0ce"],[1,"#485746"]])i.addColorStop(o,a);e.fillStyle=i,e.fillRect(0,0,1024,512);for(let o=0;o<42;o++){const a=o*173%1024,c=95+o*47%144;for(let l=0;l<7;l++){const h=a+10*l,u=9+9*Math.sin(l*.5)+5*Math.sin(o+3*l),d=e.createRadialGradient(h,c,1,h,c,u);d.addColorStop(0,"#ffffffe0"),d.addColorStop(.52,"#fff9ec96"),d.addColorStop(1,"#ffffff00"),e.fillStyle=d,e.globalAlpha=.44,e.fillRect(h-u,c-u,2*u,2*u)}}e.globalAlpha=1;const s=e.createRadialGradient(108,112,3,108,112,80);s.addColorStop(0,"#fffffa"),s.addColorStop(.14,"#fffde6"),s.addColorStop(.19,"#fff6cab0"),s.addColorStop(.47,"#ffeabe47"),s.addColorStop(1,"#ffffef00"),e.fillStyle=s,e.fillRect(28,32,160,160);for(let o=0;o<3;o++){const a=e.createLinearGradient(0,226+o*10,0,274);a.addColorStop(0,["#9bb2cb","#8daaba","#739698"][o]),a.addColorStop(1,"#d3e6ee"),e.fillStyle=a,e.beginPath(),e.moveTo(0,276);for(let c=0;c<=1024;c++){const l=c*Math.PI/512+o*2.3,h=6*Math.sin(6*l)+3*Math.cos(13*l)+2*Math.sin(32*l)+Math.cos(55*l);e.lineTo(c,243+o*9+h*(1-o*.26))}e.lineTo(1024,276),e.fill()}const r=new Rr(t);r.mapping=el,r.colorSpace=cn,n.background=n.environment=r,n.environmentIntensity=.64}function ny(){const n=new Uint8Array(65536);let t=19;for(let s=0;s<n.length;s++)t=t*16807%2147483647,n[s]=t%256;const e=new Wp(n,256,256,Nl);e.wrapS=e.wrapT=Sa,e.minFilter=wg,e.generateMipmaps=!0,e.magFilter=gi,e.needsUpdate=!0;const i=new vn({vertexColors:!0,roughness:.89});return i.onBeforeCompile=s=>{s.uniforms.grain={value:e},s.vertexShader=`varying vec3 land;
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
 `)},i}function u1(n){n=n.flatMap(([h,u],d)=>{const[f,g]=n[(d+n.length-1)%n.length],[_,p]=n[(d+1)%n.length];return[[(f+4*h+_)/6,(g+4*u+p)/6],[(h+_)/2,(u+p)/2]]});const t=new Za(n.map(([h,u])=>new D(h,0,u)),!0);t.arcLengthDivisions=4096;const e=t.getLength(),i=Math.ceil(e/2),s=e/i,r=t.getSpacedPoints(i),o=new Map,a=h=>Math.floor(h/20);for(let h=0;h<i;h++){const u=r[h],d=r[h+1];for(let f=a(Math.min(u.x,d.x)-16);f<=a(Math.max(u.x,d.x)+16);f++)for(let g=a(Math.min(u.z,d.z)-16);g<=a(Math.max(u.z,d.z)+16);g++){const _=f*256+g;o.has(_)||o.set(_,[]),o.get(_).push(h)}}function c(h,u,d=!1){const f=o.get(a(h)*256+a(u));if(!f)return 1e3;let g=1/0,_=0;for(const p of f){const m=r[p],M=r[p+1],v=M.x-m.x,x=M.z-m.z,S=h-m.x,A=u-m.z,C=Math.max(0,Math.min(1,(S*v+A*x)/(v*v+x*x))),R=(S-v*C)**2+(A-x*C)**2;R<g&&(g=R,_=(p+C)*s)}return d?_:Math.sqrt(g)}function l(h,u=0){const d=Fe.euclideanModulo(h,e)/s,f=Math.min(i-1,Math.floor(d)),g=d-f,_=r[f],p=r[f+1],m=r[(f+i-1)%i],M=r[(f+2)%i],v=Math.atan2((p.x-m.x)*(1-g)+(M.x-_.x)*g,(p.z-m.z)*(1-g)+(M.z-_.z)*g);return[_.x+(p.x-_.x)*g+u*Math.cos(v),_.z+(p.z-_.z)*g-u*Math.sin(v),v]}return{lap:e,route:l,nearest:c,samples:r}}const Ro=u1([[425,-350],[425,-300],[407,-252],[360,-222],[368,-173],[400,-139],[375,-103],[304,-110],[251,-154],[258,-217],[311,-262],[315,-300],[258,-343],[248,-403],[294,-438],[347,-414],[360,-464],[283,-513],[261,-567],[300,-602],[391,-589],[425,-531],[425,-469],[425,-400]]),us=u1([[0,48],[0,66],[0,107],[-28,148],[-62,188],[-51,224],[-19,267],[-34,307],[-92,343],[-84,387],[-30,433],[-30,500],[-93,553],[-174,530],[-203,472],[-161,406],[-170,363],[-206,321],[-186,264],[-125,236],[-120,191],[-184,139],[-193,77],[-151,34],[-102,57],[-81,112],[-50,103],[-46,54],[-28,29],[0,30]]),qt=new qa,Ht=new ee;ey(qt);const iy=ny();qt.fog=new Bf(13887214,.0062);qt.add(Ht,new kl(15135999,13870986,1.42));const Hi=new Ao(16772559,2.77);Hi.position.set(-45,70,35);qt.add(Hi,Hi.target);Hi.castShadow=!0;Object.assign(Hi.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:160});Hi.shadow.mapSize.set(2048,2048);Hi.shadow.normalBias=.035;Hi.shadow.radius=2;function sy(n){Hi.target.position.copy(n),Hi.position.copy(n).add(new D(-45,70,35))}const G=Math.PI,we=Fe.clamp,pt=2700352,Rt=1119516,at=16184287,oe=16734497,je=2247016,ry=new Vs,jh=new Map;function U(n,t,e,i,s,r,o,a,c=ry){const l=n===Ht?a+16777216:a;jh.has(l)||jh.set(l,new vn({color:a,roughness:a===je?.16:a===pt?.36:a===Rt?.89:n===Ht?.72:.38,metalness:a===je?.56:a===pt?.54:.12}));const h=jh.get(l);h.userData.finish||(h.userData.finish=!0,h.onBeforeCompile=d=>{d.vertexShader=`varying float edgeLight;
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
        #include <opaque_fragment>`)});const u=new ue(c,h);return u.position.set(t,e,i),u.scale.set(s,r,o),u.castShadow=u.receiveShadow=!0,n.add(u),u}const jf=new i1().load("./monster-wheels.webp");jf.colorSpace=cn;jf.anisotropy=4;const oy=new un({map:jf,alphaTest:.32});function f1(n,t,e,i,s,r=0){const o=new ue(new ei(s,s/2),oy);o.position.set(t,e,i),o.rotation.y=r,n.add(o)}function Xt(n,t,e,i,s,r,o,a=0,c="#132032"){const l=document.createElement("canvas");l.width=1024,l.height=192;const h=l.getContext("2d");h.fillStyle=c,h.fillRect(0,0,1024,192),h.fillStyle="#ff702e",h.fillRect(0,170,1024,22),h.font="italic 1000 130px Arial",h.textAlign="center",h.fillStyle="white",h.fillText(t,512,138,950);const u=new Rr(l);u.colorSpace=cn;const d=new ue(new ei(r,o),new un({map:u}));d.position.set(e,i,s),d.rotation.y=a,n.add(d)}const In=[];function ye(n,t,e,i,s,r,o=0){return In.push([n,t,e/2,i/2,o+s+1]),U(Ht,n,o+s/2,t,e,s,i,r)}const Gl=[];function ay(n,t){let e=0;for(const[i,s,r,o,a,c,l]of L1(n,t)){const h=n-i,u=t-s;if(Math.abs(h)>5||Math.abs(u)>5)continue;const d=Math.max(0,Math.abs(h*c-u*l)-r),f=Math.max(0,Math.abs(h*l+u*c)-o);e=Math.max(e,a*Math.max(0,1-Math.hypot(d,f)/1.12))}return e}const On={west:-230,east:460,north:-653,south:900};function ss(n,t,e,i=0,s=!1,r=!1,o=!1){return!o&&t>500&&i<1&&Cr(n,t)<e&&!Uo(n,t)||!s&&(r||i<1)&&L1(n,t).some(([a,c,l,h,u,d,f])=>Math.hypot(Math.max(0,Math.abs((n-a)*d-(t-c)*f)-l),Math.max(0,Math.abs((n-a)*f+(t-c)*d)-h))<e)||Math.abs(n+275)<e+.6&&Math.abs(t+270)<8+e&&i>2.65&&i<8.5||Math.abs(n+350)<9+e&&Math.abs(t+254)<7+e&&i>1.3&&i<8.3||Math.abs(n+417)<12+e&&[-217,-245,-273].some(a=>Math.abs(t-a)<11+e)&&i>3.1&&i<10.5||n<On.west+e&&(n<-505+e||t<-413+e||t>-128-e)||n>On.east-e||t<On.north+e||t>On.south-e||My(n,t).some(([a,c,l,h,u=10])=>i<=u&&Math.hypot(Math.max(0,Math.abs(a-n)-l),Math.max(0,Math.abs(c-t)-h))<e)}const ds=(n,t)=>us.nearest(n,t),rs={x:140,z:706,radius:Math.sqrt(172*450/G)};function Us(n){const t=Fe.smoothstep(1+Math.cos(n),.045,.33),e=22*Math.sin(3*n+.6)+12*Math.cos(5*n-.8)+7*Math.sin(9*n)+3*Math.cos(16*n);return rs.radius+t*we(e,-36,Math.cos(n)>.8?20:34)}function Cr(n,t){return Math.hypot(n-rs.x,t-rs.z)-Us(Math.atan2(n-rs.x,t-rs.z))}function Uo(n,t){return Math.abs(n-140)<1.9&&t>=544&&t<=565}function Ia(n){return Qf(n)+Math.sin((n-220)*.049)*we((n-220)/40,0,1)*9}function Wl(n){return 235+7*Math.sin((n-350)*.05)}function ja(n,t){if(n<=350)return Math.min(Math.abs(t-Ia(n)),Math.abs(t-Wl(n)));const e=(Ia(350)+235)/2;return Math.abs(Math.hypot(n-350,t-e)-(235-e))}function Kf(n){return 140+12*Math.sin((n-540)*.039)*we((540-n)/40,0,1)}const Xl=[[-118,302,26,19],[-112,462,24,16],[-121,347,12,16],[-108,417,15,12],[-145,284,12,13]];function d1(n,t){return Xl.slice(0,2).some(([e,i,s,r])=>Math.hypot((n-e)/s,(t-i)/r)<1.07)}const p1=[...Xl,[0,36,5.6,7],[0,96,6,9],...Array.from({length:18},(n,t)=>{const[e,i]=us.route(105+t*(us.lap-160)/18);return[e,i,5+t%2,5+t%3]})];function ol(n,t){return 1+.09*Math.sin(3*n+t)+.065*Math.cos(7*n-t)}function mr(n,t){if(n>9||n<-225||t<16||t>565)return 0;for(const[e,i,s,r]of p1){if(Math.abs(n-e)>s*1.2||Math.abs(t-i)>r*1.2)continue;const o=(n-e)/s,a=(t-i)/r;if(!(Math.hypot(o,a)/ol(Math.atan2(a,o),e)>=1.08))return .36*(1-Fe.smoothstep(Math.hypot(o,a)/ol(Math.atan2(a,o),e),.45,1.08))}return 0}function m1(n,t){return Jf(n,t)-mr(n,t)}const g1=new Map;function re(n,t){if(n>=-240&&n<120&&t>=15&&t<580){const e=Math.floor(n/120),i=Math.floor((t+60)/120),s=g1.get(i*4+e);if(s){const r=(n-e*120)/1.5,o=(t+60-i*120)/1.5,a=Math.min(79,Math.floor(r)),c=Math.min(79,Math.floor(o)),l=r-a,h=o-c,u=c*81+a,d=s.getY(u+1),f=s.getY(u+81);return l+h<=1?(1-l-h)*s.getY(u)+l*d+h*f:(l+h-1)*s.getY(u+82)+(1-l)*f+(1-h)*d}}return m1(n,t)}function Jf(n,t){if(n>230&&t>15&&t<460){const a=Fe.smoothstep,c=a(n,230,395)*a(t,15,105)*(1-a(t,260,460)),l=12*Math.sin(.071*n)*Math.cos(.051*t)+5*Math.sin(.14*t+.08*n);return c*(39+a(ja(n,t),5,36)*(7+l))}if(t<20||t>573||n>12||n<-225)return 0;const e=ds(n,t);if(e>13)return 0;const i=(1-Fe.smoothstep(e,6,13))*Fe.smoothstep(t,20,32),s=i*Fe.smoothstep(e,4,10)*1.5;if(t>156||n<-85){const a=2.3*(1-Math.cos((t-265)*G/19.5)),c=Fe.smoothstep(t,265,280)*(1-Fe.smoothstep(t,445,460));return s+i*(a*c+2.6*Math.sin(t*.09+n*.035)**2*(1-c))}const r=we((t-54)/13,0,1)*we((71-t)/4,0,1)*3.6*we((11-Math.abs(n))/4,0,1),o=we((18-Math.abs(n+52))/9,0,1)*Math.max(0,1+Math.cos((t-82)*.074))*3.2;return s+r+o*i}let Kh=42;function Ae(){return Kh=Kh*16807%2147483647,Kh/2147483647}function Qf(n){return 115+3*Math.sin((n-18)*.1)}function ql(n,t){return n>15&&t>20&&Math.abs(Math.hypot((n-114)*1.3,t-157)-120)<4||n>=38&&ja(n,t)<4.4||t>=229&&t<544&&Math.abs(n-Kf(t))<4||Math.abs(n-38)<3&&t>116&&t<245||t>13&&t<117&&Math.abs(n-(16+2*Math.sin(t*.12)))<2.8||t>46&&t<117&&Math.abs(n-38+3*Math.sin((t-46)*.11))<3||n>14&&n<93&&Math.abs(t-Qf(n))<3||t>10&&t<15&&n>15&&n<39}for(let n=-240;n<460;n+=120)for(let t=-660;t<900;t+=120){const e=t<-60||t===-60&&n>=0?8:t>=540?48:80,i=n<=0&&t>=-60&&t<=540,s=i?80:e,r=new ei(120,120,s,s).rotateX(-G/2).translate(n+60,0,t+60),o=r.attributes.position,a=[];for(let l=0;l<o.count;l++){const h=o.getX(l),u=o.getZ(l),d=ds(h,u);o.setY(l,m1(h,u));const f=u>516&&Cr(h,u)<(u<580&&Math.abs(h-140)<80?23:5)?15913106:ql(h,u)?12554332:h>230&&u>15&&u<460&&re(h,u)>15?re(h,u)>50?15398394:7832968:u<15&&h<231?5331302:d<8||Math.abs(h)<9&&u<55?d<5&&d>3?7358513:10974800:8557652;l<(e+1)**2&&Ae(),a.push(...new Kt(f).multiplyScalar(.96+.08*Math.sin(h*12.98+u*2.675)).toArray())}i&&g1.set((t+60)/120*4+n/120,o),r.setAttribute("color",new fe(a,3)),r.computeVertexNormals();const c=new ue(r,iy);c.receiveShadow=!0,qt.add(c)}const w=(...n)=>U(Ht,...n),hn=new Ya(.5);for(let n=0;n<78;n++){const t=n*2*G/78,e=24+Ae()*55;w(115+620*Math.cos(t),-5,120+1250*Math.sin(t),80,e*2,76,6781315,hn)}function ps(n,t){const e=re(n,t);ye(n,t,.55,.55,4,6635565,e),In.push([n,t,1.65,1.65,e+8]);for(let i=0;i<3;i++)w(n,e+3+i,t,4-i,3.8,4-i,[2380613,3436634,6656084][i],hn)}for(let n=0;n<220;n++){const t=Ae()*224-112,e=22+Ae()*127;if(!(t>9&&(e<123||t>51||Math.abs(t-38)<8))&&!(Math.abs(ds(t,e))<11||Math.abs(t)<13&&e<58))if(n%3===0)ps(t,e);else{const i=1+Ae()*4;Gl.push([t,e,i*.24,i*.24,i*.29,1,0]),w(t,re(t,e),e,i,i*.58,i,7826274,hn).rotation.y=n}}for(let n=0;n<Math.floor(us.lap/6);n++)for(const t of[-1,1]){const[e,i,s]=us.route(n*6,t*9.3);if(i<50&&e>-16||ds(e,i)<7)continue;const r=n%8>=5,o=r?.55:.26,a=r?4.7:.26;w(e,re(e,i)+.49,i,o,.98,a,n%2?at:oe).rotation.y=s,r||w(e,re(e,i)+.91,i,.29,.2,.29,n%2?oe:at),Gl.push([e,i,o/2,a/2,1,Math.cos(s),Math.sin(s)])}Xt(Ht,"AIR TIME",-10,3,51,6,1.2,G);for(let n=0;n<5;n++)for(const t of[-1,1])w(t*1.3,re(1,56+n*2)+.08,56+n*2,3,.04,.45,at).rotation.set(-.26,t*.45,0,"XYZ");const No=[[-125,-90],[125,-290],[-75,-530]],_1=[[-75,-210,"FEUERWEHR",15157046,10],[75,-490,"POLIZEI",1336782,13],[125,-170,"STUDIO • MODE",16205736,32],[-25,-410,"DR. FUNKE",7874237,43]];for(let n=-200;n<=200;n+=50){for(let t=-646;t<-15;t+=6)Math.abs((t+30)%40)>6&&Math.abs((t+30)%40)<34&&w(n,.025,t,.18,.025,3,at);if(n!==200)for(let t=-610;t<=-50;t+=40){const e=n+25;if([...No,..._1,[-25,-330],[25,-50]].some(([r,o])=>e===r&&t===o))continue;const i=e===75&&t===-170;if(i||e===-25&&t===-210){const r=i?83:-33,o=i?67:-17;ye(o,t,13,17,17,5531783);for(let l=2;l<17;l+=3)w(o,l,t,13.2,1.5,17.2,je);w(o,17.3,t,9,.6,11,pt);const a=i?16722330:16728883,c=2612223;w(r,.02,t,15,.04,19,2109514),ye(r,t-9,15,.5,7,pt);for(const l of[-1,1]){ye(r+l*7.25,t,.5,18,7,1646904),ye(r+l*4.9,t+8.8,5.1,.42,6,1581880),w(r+l*4.9,2.8,t+9.04,4.6,3.8,.1,je),w(r+l*2.45,2.5,t+9.08,.22,5,.22,a);for(let h=-8;h<=8;h+=2)w(r+l*6.92,2.8,t+h,.12,5.6,.15,h%4?c:a)}for(let l=-6;l<=6;l+=2)w(r+l,.057,t,.04,.018,17,c),w(r,.057,t+l,14,.018,.04,c);w(r,7,t,15,.38,19,pt);for(const l of[5.1,7.2])w(r,l,t+9.35,15,.16,.18,l>6?c:a);if(Xt(Ht,i?"NEON ARCADE":"EINSATZLEITSTELLE",r,6.12,t+9.53,14.9,1.92,0,i?"#61228b":"#0759a6"),i)for(let l=-1;l<=1;l++){const h=r+l*4,u=[a,oe,c][l+1];ye(h,t-6,3,2.65,3.7,1316396),w(h,2.4,t-4.64,2.62,1.87,.15,u),w(h,1.32,t-4.26,3,.32,1,pt),Xt(Ht,["BOWLING","BASKETBALL","TURBO"][l+1],h,3.95,t-4.6,3.5,.7);for(let d=-1;d<=1;d++)w(h+.63*d,1.58,t-4.1,.25,.24,.25,d?u:at,hn);if(l===0)w(h,2.42,t-4.48,1.32,1.32,.42,oe,hn);else if(l<0)for(let d=-1;d<=1;d++)w(h+.6*d,2.4,t-4.48,.33,1.34,.2,at,hn);else for(let d=0;d<4;d++)for(let f=0;f<6;f++)w(h+(f-2.5)*.38,1.82+d*.38,t-4.5,.38,.38,.1,(d+f)%2?at:pt)}else{ye(r,t-4,9,2,1.3,pt);for(const l of[-1,1])w(r+l*2,2.2,t-4,3.6,1.8,.3,je),Xt(Ht,l<0?"POLIZEI":"FEUERWEHR",r+l*2,2.2,t-3.8,3.5,.72),w(r+l*4.8,8,t,.3,2,.3,pt),w(r+l*4.8,9,t,.8,.7,.8,c)}continue}w(e,.115,t,34,.23,24,10988208),In.push([e,t,16.3,11.25,1.3]);for(const r of[-1,1]){const o=e+r*7.7,a=8+Math.floor(Ae()*10)*3;ye(o,t,13,17,a,[12618600,9610928,6583944,13878694][Math.floor(Ae()*4)]),w(o,a+.4,t,8,.8,10,pt),w(o,a,t,13.43,.44,17.42,14803151);for(const c of[-1,1]){w(o,1.52,t+c*8.74,4.7,3.04,.2,pt);for(const l of[-1,1])w(o+l*1.12,1.41,t+c*8.88,2.1,2.73,.14,4617877),w(o+l*.27,1.29,t+c*9,.08,.75,.09,at);w(o,3.05,t+c*9.55,5.51,.19,2.1,1911867)}for(let c=-6;c<=6;c+=3)w(o+r*6.58,a/2,t+c,.16,a,.14,pt);for(let c=2;c<a;c+=3)w(o,c,t,13.12,1.65,17.1,je);for(let c=-5;c<=5;c+=2.5)w(o+c,a/2,t,.24,a,17.3,13290188);w(o,3.3,t,14,.32,19,r===1?oe:pt),ps(e+14.5*r,t+9*r),w(e+15*r,2.7,t-10*r,.17,5.4,.17,pt),w(e+15*r,5.4,t-10*r,1.7,.2,.6,at)}Xt(Ht,["TURBO","APEX","MOTOR CO."][(-t-50)/40%3],e+7,4.7,t+8.7,8,1.5)}}for(let n=-630;n<-15;n+=40)for(let t=-194;t<200;t+=6)Math.abs(t%50)>6&&Math.abs(t%50)<44&&w(t,.025,n,3,.025,.18,at);w(327,.015,-70,254,.03,20,3752529);w(444,.015,-202,20,.03,266,3752529);for(let n=208;n<432;n+=8)w(n,.047,-70,4,.02,.23,at);for(let n=-83;n>-328;n-=8)w(444,.047,n,.23,.02,4,at);for(const n of[-1,1])w(318,.046,-70+n*9,232,.02,.26,oe),w(444+n*9,.046,-206,.24,.02,254,oe);for(const[n,t,e,i]of[[452,-70,-G/2,"←  BOXENGASSE"],[444,-313,0,"BOXEN  ↑"],[444,-92,G,"CITY  →"]]){for(const s of[-1,1])w(n+s*7.6*Math.cos(e),3.7,t-s*7.6*Math.sin(e),.25,7.4,.25,pt);Xt(Ht,i,n,6.6,t,15.6,2.4,e,"#114677")}w(0,.02,0,30,.04,24,7437442);w(0,8.2,0,30,.4,24,pt);for(const n of[-1,1]){ye(15*n,0,.4,24,8,pt),w(14.75*n,1.4,0,.12,.55,24,oe),f1(Ht,14.12*n,5.25,0,8.75,-n*G/2);for(let t=-10;t<=10;t+=5)w(14.5*n,4,t,.6,8,.5,5595507),w(0,7.8,t,30,.45,.4,Rt),w(n*6,7.5,t,8,.13,.38,16777214).material.emissive.setHex(at);for(const t of[-1,1]){ye(t*12,n*12,6,.45,8,pt),w(t*9,3,n*12,.35,6,.55,oe);for(const e of[-2.4,2.4])w(t*6+e,.055,n*6,.12,.025,6,at);w(t*6,.06,n*3,4.9,.025,.16,oe)}w(0,7,n*12,18,2,.5,pt);for(const t of[-1,1])Xt(Ht,n>0?"02   /   OFFROAD":"01   /   CITY",0,6.94,n*12+t*.28,10,1.78,t>0?0:G)}function ke(n){const t=new Map;for(const e of n.children)if(e instanceof ue&&!e.material.map){const i=n===Ht?[Math.floor(e.position.x/200),Math.floor(e.position.z/200)].join("/"):"",s=e.geometry.uuid+e.material.uuid+i;t.has(s)||t.set(s,[]),t.get(s).push(e)}for(const e of t.values()){if(e.length<2)continue;const i=new ki(e[0].geometry,e[0].material,e.length);e.forEach((s,r)=>{s.updateMatrix(),i.setMatrixAt(r,s.matrix),n.remove(s)}),i.castShadow=i.receiveShadow=!0,n.add(i)}}const Ze=9982512,Ns=16113578;w(38,.018,-2,28,.035,21,12884325);ye(38,-12,24,.4,4,Ze);for(const n of[26,32,38,44,50]){ye(n,-8,.22,8,1.54,Ze);for(const t of[-12,-4])ye(n,t,.35,.35,4.2,Ns);for(const t of[.4,1.4])w(n,t,-8,.27,.12,8,Ns)}for(const n of[-1,1])w(38,4.88,-8+n*2.35,25,.24,5.25,7942953).rotation.x=n*.37,w(38,4,-8+n*4.8,25,.24,.25,Ns);Xt(Ht,"REITSTALL",38,5.18,-3,6,1.18);for(const[n,t]of["PFERD","EINHORN","PEGASUS","ALIHORN"].entries()){const e=29+n*6;Xt(Ht,t,e,3.55,-3.6,3.7,.76);for(const i of[-1,1])w(e+i*2.13,.36,-5,1.1,.72,1.4,15051846),w(e+i*2.13,.375,-5,.14,.76,1.42,Ze)}function nr(n,t,e=0){return Math.abs(n+350)<9+e&&Math.abs(t+254)<7+e?!0:Math.abs(n+417)<12+e&&[-217,-245,-273].some(i=>Math.abs(t-i)<11+e)||Math.abs(n+275)<1+e&&Math.abs(t+270)<8+e||Math.abs(n-83)<7.5+e&&Math.abs(t+170)<9.5+e||Math.abs(n+33)<7.5+e&&Math.abs(t+210)<9.5+e||Math.abs(n)<15+e&&Math.abs(t)<12+e||n>50-e&&n<72+e&&Math.abs(t)<6.4+e||Math.abs(n-38)<12.6+e&&Math.abs(t+8)<5+e}function cy(){w(25,.015,-50,34,.028,24,5858378),ye(22,-50,12.9,8.2,3.83,15985631);for(let s=1;s<20;s++)w(22,s*.19,-50+4.106,12.9,.012,.014,12828083);for(const s of[-1,1]){for(let r=0;r<20;r++)w(22,3.85+.165*r,-50,12.88,.17,8.2-r*.41,15985631);w(22,5.38,-50+s*2.18,13.55,.18,5.59,3289652).rotation.x=s*.65;for(let r=0;r<37;r++)w(22-6.55+r*.363,5.46,-50+s*2.18,.052,.09,5.61,4670530).rotation.x=s*.65}In.push([22,-50,6.65,4.35,8.4]),w(22-3.6,7.14,-51,.78,1.42,.8,3289652),w(22-3.6,7.9,-51,.96,.15,.98,Rt);for(const[s,r]of[[-4.28,2.42],[2.42,.83],[4.37,.92]])w(22+s,1.95,-50+4.16,r+.22,1.84,.16,Rt),w(22+s,1.95,-50+4.25,r,1.64,.055,12211485),w(22+s,1.95,-50+4.3,.09,1.69,.06,3289652),w(22+s,2.1,-50+4.3,r,.08,.06,3289652),w(22+s,1,-50+4.3,r+.35,.1,.4,at);w(22-.9,1.4,-50+4.22,2.48,2.76,.22,Rt),w(22-.52,1.28,-50+4.36,1.02,2.53,.1,3488830),w(22-.52,1.77,-50+4.44,.78,1.25,.04,je);for(let s=0;s<3;s++)w(22-.9,.08+s*.12,-50+5.25-s*.34,3,.16+s*.24,.44,12566198);ye(31,-50,5,8,3.1,15985631);for(let s=0;s<14;s++)w(31,.12+.193*s,-50+4.12,4.48,.174,.14,pt);w(31,3.14,-50,5.25,.15,8.5,3289652),Xt(Ht,"GRUSELHAUS ALBERSDORF",23,3.41,-50+4.39,9.2,1.03,0,"#561416");for(let s=0;s<8;s++){const r=16.2+s*2.23,o=-50+5.9+s%2*.48;w(r,.31,o,.74,.62,.7,oe,hn),w(r,.65,o,.1,.18,.1,Ze);for(const a of[-1,1])w(r+a*.105,.38,o+.311,.09,.11,.08,Rt).rotation.z=a*.48;w(r,.23,o+.312,.21,.05,.06,Rt)}for(const s of[-1,1])ps(25+s*14,-51)}cy();w(-29,.025,-5,15,.05,15,pt);for(let n=0;n<48;n++){const t=n*G/24;w(-29+6*Math.cos(t),.067,-5+6*Math.sin(t),.3,.025,.78,at).rotation.y=-t}for(const n of[-1,1])w(-29+n*1.6,.062,-5,.74,.025,5,16762165);w(-29,.063,-5,3.6,.026,.72,16762165);function tp(n,t,e,i=!1){const s=Math.ceil(e/3);for(let r=0;r<=s;r++){const o=e*(r/s-.5);w(n+(i?0:o),.7,t+(i?o:0),.18,1.4,.18,Ze)}for(const r of[.5,1.09])w(n,r,t,i?.12:e,.17,i?e:.12,Ns);In.push([n,t,i?.1:e/2,i?e/2:.1,1.5])}for(const[n,t,e,i]of[[38,31,26,32],[72,27,26,24],[72,58,26,24]]){const s=(e-8)/2;for(const r of[-1,1]){tp(n+r*e/2,t,i,!0);for(const o of[-1,1])tp(n+r*(s+8)/2,t+o*i/2,s)}if(n===38){w(n,.02,t,e,.04,i,15121283),Xt(Ht,"REITPLATZ",n+8,1.55,14.86,5,1,G);for(const r of[-1,1])for(let o=0;o<5;o++)w(n+r*8,.09,25+o*2,3,.14,.18,o%2?at:oe)}else{for(let r=0;r<4;r++)w(n+9,.39,t+r*1.4,1.5,.78,1.2,14656316);w(n-9,.31,t,1.36,.62,3.25,Ze),w(n-9,.64,t,1.16,.05,3,5548751)}}Xt(Ht,"TRUCKS  /  REITWEG",20,2,23,7,1.16,G);for(let n=32;n<121;n+=8)w(11,.7,n,.17,1.4,.17,Ze),w(11,1.18,n,.21,.22,.21,oe);Xt(Ht,"JAGDHÜTTE",45,2,116,6,1.1,G/2);const ly=new Gn(.5,1,9);for(let n=0;n<1780;n++){const t=55+Ae()*172,e=80+Ae()*450;if(t>102&&t<174&&e>510||ql(t,e)||ja(t,e)<7||e>222&&Math.abs(t-Kf(e))<7||Math.hypot(t-88,e-122)<13||Math.abs(e-Qf(t))<6||t<60&&e<107)continue;const i=5+Ae()*7;ye(t,e,.49,.5,i*.65,6305312),In.push([t,e,1.4,1.4,i+1]);for(let s=0;s<3;s++)w(t,i*(.42+.18*s),e,4.8-s,i*.52,4.8-s,[1590324,2512958,3699531][s],ly)}ye(88,125,10,7,3.7,Ze);for(let n=0;n<16;n++)w(88,.13+n*.23,125,10.26,.19,7.22,n%2?7684136:8865316);for(const n of[-1,1])w(88,4.57,125+n*2.16,11.5,.27,5.04,3622707).rotation.x=n*.49,w(88+n*3,2,121.31,1.74,1.55,.24,Ns),w(88+n*3,2,121.16,1.52,1.31,.1,16756802),w(88+n*3,2,121.09,.1,1.32,.08,Ze),w(88+n*3,2,121.09,1.52,.1,.08,Ze);for(let n=0;n<12;n++)w(88,3.7+n*.16,125,10,.16,7-n*.56,Ze);In.push([88,125,5.7,4.5,6.5]);w(88,1.38,121.26,1.65,2.76,.22,4203545);w(88.56,1.26,121.12,.12,.12,.14,16764525);w(88,.09,120.66,3,.18,1.58,Ze);w(91.4,5.51,125,.78,2.17,.9,pt);Xt(Ht,"JAGDHÜTTE",88,3,121,4.2,.78,G,"#164937");Xt(Ht,"JAGDHÜTTE",45,2,116,6,1.1,-G/2);for(const[n,t]of[[45,116],[20,23]])w(n,1,t,.16,2,.16,Ze);function td(n,t,e,i){const s=re(n,t);w(n,s+.51,t,i?.22:e,1.1,i?e:.22,pt),w(n,s+1.09,t,i?.28:e,.13,i?e:.28,oe),w(n,s+.67,t,i?.3:1.55,.28,i?1.55:.3,at)}for(const n of[On.west,On.east])for(let t=On.north;t<On.south;t+=5)td(n===On.west&&t>=-413&&t<-128?-505:n,t+2.5,5,!0);for(const n of[On.north,On.south])for(let t=On.west;t<On.east;t+=5)td(t+2.5,n,5,!1);for(const n of[-413,-128])for(let t=-505;t<On.west;t+=5)td(t+2.5,n,5,!1);function Yl(n,t,e,i=!1){for(let s=-e/2;s<=e/2;s+=2)w(n+(i?0:s),8.94,t+(i?s:0),.16,1.08,.16,pt);for(const s of[.3,1.06])w(n,8.4+s,t,i?.18:e,.16,i?e:.18,oe)}Yl(-15,-4.5,15,!0);Yl(15,0,24,!0);Yl(0,12,30);Yl(0,-12,30);const lr=2280424,Mi=15157046,Zl=1476477,$l=5.6,jl=9,ed=Math.atan($l/jl);w(-5.5,13.83,0,19,.34,24,pt);for(const n of[-1,1]){w(9.5,13.83,n*8.25,11,.34,7.5,pt),n>0?w(n*14.8,14,0,.32,11.2,24,4216422):(w(-14.8,14,-4.5,.32,11.2,15,4216422),w(-14.8,16.8,7,.32,5.6,10,4216422));for(const t of[-11.8,-5,n>0?5:3,11.8])w(n*14.5,14,t,.52,11.2,.52,1780793);for(const t of[n>0?8.7:14,14.3,19.5])w(n*15,t,0,.25,.32,24,oe);for(const t of[-7,0,7])for(const e of[-9,-2,9])(t||e!==-2)&&w(e,19.32,t,5,.09,.36,at),(e<0||t!==0)&&w(e,13.57,t,5,.09,.36,at);w(0,14.53,n*11.9,30,1.06,.22,pt),w(0,15.08,n*11.9,30,.1,.24,oe),w(0,19.1,n*11.9,30,1,.42,pt),Xt(Ht,"02  /  SERVICE",0,19.1,n*12.14,10,1.22,n<0?G:0),Xt(Ht,"01  /  WASCHHALLE",0,13.33,n*12.14,10,1.22,n<0?G:0)}for(const n of[-1,1])w(n*9.625,19.6,0,11.25,.4,24.5,pt),w(0,19.6,n*8.375,8,.4,7.75,pt),w(n*4,17.42,0,.14,.83,Math.hypot(9,5.8),oe).rotation.x=-Math.atan2(5.8,9),w(n*4,20.23,0,.16,.86,9,pt),w(n*4,20.7,0,.2,.1,9,lr);w(0,16.71,0,8,.32,Math.hypot(9,5.8),5400188).rotation.x=-Math.atan2(5.8,9);w(0,20.25,-4.5,8,.9,.16,oe);Xt(Ht,"↑  AUTO-SHOW",0,18.55,-4.68,7,1.1,G);for(let n=-3;n<=3;n+=2)for(const t of[-1,1])w(.65*t,16.94+n*5.8/9,n,1.6,.035,.23,16764980).rotation.set(-Math.atan2(5.8,9),t*.46,0);w(13.45,13.83,0,3.1,.34,9,pt);w(8,11.04,0,8,.32,Math.hypot(jl,$l),6518918).rotation.x=ed;for(const n of[4,12])w(n,11.2,0,.18,5.6,9,pt),w(n,11.9,0,.2,.22,Math.hypot(jl,$l),oe).rotation.x=ed,w(n,14.56,0,.19,1.12,9,pt),w(n,15.15,0,.22,.11,9,oe);w(8,14.55,4.5,8,1.1,.22,pt);Xt(Ht,"↑  SERVICE",8,13.35,4.74,7.5,1.2);Xt(Ht,"↓  WÄSCHE",8,18.3,-4.55,7,1,G);for(let n=-3;n<=3;n++)for(const t of[6.6,9.4])w(t,11.24-n*$l/jl,n,.25,.05,.79,at).rotation.x=ed;Xt(Ht,"←  ZUM SERVICE",-7.5,11.38,11.65,7,1.12,G);Xt(Ht,"WERKSTATT  ←",8,16.75,-11.65,7,1.12);Xt(Ht,"ZUR AUSFAHRT  →",8,11.38,11.65,7,1.12,G);for(const n of[-7.5,8])for(const t of[-1,1])w(n+t*3,10.05,11.77,.12,3.3,.12,pt);for(const n of[-1,1])w(8+n*3,15.4,-11.77,.12,2.8,.12,pt);const x1=[],no=new ln(.5,.5,1,20);for(const n of[-1,1]){for(const e of[-3,3])w(-7.5+n*3.1,10.55,e,.46,4.3,.55,lr),w(-7.5,12.67,e,6.65,.45,.6,lr),Xt(Ht,"WASCHEN",-7.5,12.65,e+n*.34,5,.83,n<0?G:0,"#075266");w(-7.5+n*2.7,8.48,0,.15,.16,7,at);const t=new ee;qt.add(t),x1.push(t),t.position.set(-7.5+n*2.34,10.32,0);for(let e=0;e<14;e++){const i=-1.52+e*.235;U(t,0,i,0,1.42,.235,1.42,e%2?lr:1465506,no);for(let s=0;s<6;s++){const r=s*G/3+e*.26;U(t,Math.sin(r)*.74,i,Math.cos(r)*.74,.22,.21,.38,e%3?5499133:at).rotation.y=r}}ke(t)}const rr=new ee;qt.add(rr);rr.visible=!1;const v1=new $a(.5,0),nd=new ki(v1,new un({color:15138047}),90),al=new ki(v1,new un({color:4377343}),110);nd.frustumCulled=al.frustumCulled=!1;rr.add(nd,al);const Nc=new Ke;function hy(n,t,e=!1){if(rr.visible=t,!!t){rr.rotation.y=e?G/2:0,e?rr.position.set(-350,-8.4,-261.5):rr.position.set(0,0,0),x1.forEach((i,s)=>i.rotation.y=(s?1:-1)*n*6);for(const i of[nd,al]){for(let s=0;s<i.count;s++){const r=i===al,o=(s*.618+n*(r?1.45:.66))%1,a=s%2?1:-1,c=s*19.7,l=.12+.14*Math.abs(Math.sin(c));Nc.position.set(-7.5+a*(r?2.65-o*1.5:1.91+.48*Math.sin(c)),r?12.32-3.85*o:8.6+.77*Math.sin(G*o),(r?2.88:3.26)*Math.cos(s*3.7)),Nc.scale.set(r?.067:l,r?.41:l,r?.067:l),Nc.updateMatrix(),i.setMatrixAt(s,Nc.matrix)}i.instanceMatrix.needsUpdate=!0}}}for(const n of[-1,1]){const t=-8+n*3.1;w(t,16,0,.52,4,.72,oe),w(t,14.24,0,1,.48,1.22,pt),w(t,15.7,.39,.27,.54,.11,Rt),w(t,15.79,.46,.12,.12,.06,5635970),w(-8+n*1.4,14.08,0,1.12,.16,6.4,15225386);for(let e=-3;e<=3;e++)w(-8+n*1.4,14.17,e,.92,.035,.16,3423044);w(-8,18.27,n*2.4,6.6,.94,.18,pt),Xt(Ht,"HEBEBÜHNE",-8,18.27,2.52*n,6,.84,n<0?G:0)}w(-13.65,14.75,0,1.5,1.5,10,Mi);w(-13.65,15.56,0,1.8,.16,10.4,12635090);w(-14.35,17,0,.18,2.55,10,1648691);for(let n=-4;n<=4;n++){for(let t=0;t<3;t++)w(-12.86,14.34+.42*t,n,.1,.1,.73,at);w(-14.14,17,n,.14,1.35,.14,12045786),w(-14.14,16.37,n,.18,.54,.24,n%2?Mi:oe),n%2?w(-14.11,17.64,n,.27,.27,.68,9742779):w(-14.11,17.65,n,.42,.42,.14,at,new Jn(.5,.15,5,10)).rotation.y=G/2}for(const n of[56,66]){const t=n===66,e=t?Zl:2651821;w(n,.04,0,10,.08,12,t?12704726:11244405);for(const i of[-1,1]){ye(n+i*4.8,0,.3,11.8,4.25,t?15789786:Ze),w(n,4.27,3*i,10.4,.28,6.28,9322800).rotation.x=i*.14,Xt(Ht,t?"TIERARZT":"PFLEGEPLATZ",n,3.54,i*6.32,7,.83,i<0?G:0,t?"#10665b":"#294e68"),w(n+i*3.95,.65,0,1.22,1.3,6.4,e),w(n+i*3.95,1.35,0,1.39,.14,6.6,Ns);for(let s=-2;s<=2;s++){w(n+i*3.29,.78,s,.07,.07,.68,at);const r=n+i*3.94;U(Ht,r,1.65,s,.31,.48,.31,s%2?at:e,no),U(Ht,r,1.94,s,.18,.14,.18,s%2?e:at,no)}}if(t){for(const i of[-1,1])w(n+3.99,2.55,i*6,.42,1.56,.14,Mi),w(n+3.99,2.55,i*6,1.56,.42,.14,Mi);w(n-4.5,2.75,0,.21,1.7,2.9,Rt);for(let i=0;i<13;i++)w(n-4.37,2.7+.26*Math.sin(i*1.7),-1.2+i*.2,.04,.08,.23,7864233).rotation.x=.93*Math.cos(i*1.7);for(let i=0;i<4;i++)U(Ht,n+3.92,1.56+i*.28,2.65,.59,.27,.59,at,no)}else{for(const i of[-1,1]){U(Ht,n+i*3.65,.44,4,.92,.88,.92,3235462,no),U(Ht,n+i*3.65,.89,4,.83,.03,.83,5293564,no);for(let s=0;s<4;s++){w(n+i*4.45,2.66,s-1.6,.17,1.05,.17,Ns),w(n+i*4.32,2.15,s-1.6,.33,.31,.71,oe);for(let r=0;r<6;r++)w(n+i*4.05,2.1,s-1.9+r*.11,.29,.26,.055,5452840)}}for(let i=0;i<4;i++)w(n-3.9,1.51+i*.17,2.68,.88,.16,.68,i%2?at:lr);U(Ht,n+4.43,2.6,3.83,1.3,1.3,.22,2538907,new Jn(.5,.088,7,22)).rotation.y=G/2}}for(let n=0;n<90;n++){const t=105+Ae()*117,e=17+Ae()*58;ql(t,e)||ps(t,e)}for(let n=0;n<4;n++){const t=29+n*6;w(t,4.5,-16,6.1,.3,7,7942953),ye(t,-19,.3,.3,4.5,Ze),ye(t-3,-16,.25,6,1.5,Ze)}ye(-25,-331,28,14,7,2435622);w(-25,6,-322,29,.45,5,Rt);for(let n=-14;n<=14;n++)w(-25+n,3.2,-323.9,.11,6.4,.21,4344384);for(const n of[-39,-28,-22,-11])w(n,3,-321,.5,6,.5,pt);Xt(Ht,"WKST   /   WÄCHTERKASTE",-25,5.25,-320,15,1.4,0,"#191f19");for(const[n,t]of[2,3,5,1,7,8,10].entries()){const e=-37+n*4,i=new i1().load("./"+t+".webp");i.colorSpace=cn;const s=new ue(new ei(3.35,3.35),new un({map:i,transparent:!0}));s.position.set(e,2.52,-321.8),Ht.add(s),w(e,.52,-322,3.6,.98,2,pt),w(e,4.43,-322,3.2,.08,.28,at)}for(const n of[-33,-17]){const t=new ue(new ei(10.7,4.4),new n1({color:12381439,transparent:!0,opacity:.13,depthWrite:!1}));t.position.set(n,2.3,-320.65),Ht.add(t)}In.push([-25,-322,14,1.5,7]);for(let n=0;n<750;n++){const t=234+Ae()*218,e=28+Ae()*408;if(ja(t,e)<8)continue;const i=re(t,e);if(i<29)ps(t,e);else{const s=2+Ae()*7;w(t,i,e,s,s*1.35,s,6911610,hn).rotation.y=n,In.push([t,e,s*.38,s*.38,i+s*.7])}}function Vi(n,t,e="",i=0){const s=re(n,t);w(n,s+1,t,.2,2,.2,Ze),w(n,s+1.65,t,.24,.34,.24,at),w(n,s+1.65,t,.25,.16,.25,Mi),e&&Xt(Ht,e,n,s+2.35,t,5.4,.95,i,"#154f44")}for(let n=65;n<350;n+=16)Vi(n,Ia(n)-4.5),Vi(n,Wl(n)+4.5);for(let n=249;n<532;n+=17)Vi(Kf(n)+4.6,n);for(let n=-G/2;n<G/2;n+=.23){const t=(Ia(350)+235)/2;Vi(350+(240-t)*Math.cos(n),t+(240-t)*Math.sin(n))}Vi(98,Ia(98)+4.8,"BERGPASS ↑",-G/2);Vi(143,Wl(143)+5,"← SEE   •   STALL ↑",G/2);Vi(42,Wl(42)+5,"STALL →",G/2);Vi(151,244,"SEE ↑",G);Vi(420,175,"GIPFELWEG",G);for(let n=0;n<130;n++){const t=-208+Ae()*184,e=163+Ae()*357;ds(t,e)>15&&!Xl.some(([i,s,r,o])=>Math.hypot((t-i)/r,(e-s)/o)<1.4)&&ps(t,e)}for(let n=0;n<400;n++){const t=Ae()*2*G,e=Us(t)+8+Ae()*38,i=140+e*Math.sin(t),s=706+e*Math.cos(t);ds(i,s)<13||s>893||s<590&&Math.abs(i-140)<88||ps(i,s)}for(const n of[3,11]){for(let t=-39;t<=-15;t+=3)w(t,(t+39)*.35+.53,n,.15,1.06,.15,pt);for(const t of[.3,1])w(-27,4.2+t,n,25.44,.15,.16,oe).rotation.z=Math.atan(.35)}w(-27,4.04,7,25.44,.32,8,pt).rotation.z=Math.atan(.35);Xt(Ht,"WÄSCHE ↑",-38,5.7,7,7,1,-G/2);const Kl=document.createElement("canvas");Kl.width=2048;Kl.height=320;const en=Kl.getContext("2d");en.lineJoin="round";const id=new Path2D("M 25 40 Q240 130 390 42 L2000 24 L1890 255 L455 302 Q300 302 68 189 L304 210 Q167 177 25 40 Z");en.lineWidth=25;en.strokeStyle="#13182f";en.stroke(id);en.fillStyle="#ce2535";en.fill(id);en.lineWidth=9;en.strokeStyle="#ff9f20";en.stroke(id);en.fillStyle="#ffbf23";en.fill(new Path2D("M140 90 Q290 160 500 81 L390 153 L460 240 L188 154 L324 174Z"));en.transform(1,-.018,-.22,1,0,0);en.font="1000 193px Arial, sans-serif";en.textAlign="center";const Ka=en.createLinearGradient(0,100,0,255);Ka.addColorStop(0,"#fffde3");Ka.addColorStop(.51,"#fff19c");Ka.addColorStop(.52,"#ffbf1e");Ka.addColorStop(1,"#ff832a");for(let n=12;n>=0;n-=3)en.lineWidth=19,en.strokeStyle="#351740",en.strokeText("ULTIMATIVE GARAGE",1194,245+n,1420),en.fillStyle=n?"#8b2c33":Ka,en.fillText("ULTIMATIVE GARAGE",1194,245+n,1420);const sd=new Rr(Kl);sd.colorSpace=cn;sd.anisotropy=4;for(const n of[-1,1]){const t=new ue(new ei(29,4.35),new un({map:sd,alphaTest:.35}));t.position.set(0,20.4,n*18.87),t.rotation.y=n>0?0:G,Ht.add(t),w(0,20.4,n*18.4,22,2.3,.46,pt)}In.push([-75,-198.5,1.2,2.4,3],...Array.from({length:6},(n,t)=>[451,-441+t*12,2.4,1.15,1.4]),[448,-429,.7,1.4,3],[455,-411,.55,36,5]);for(const n of[-1,1]){w(0,19.6,n*13.7,30.5,.4,2.9,pt);for(const[t,e]of[[13.52,20.25],[16.65,22.7]])w(0,(e+19.36)/2,n*t,23,e-19.36,3.2,Rt),w(0,e-.09,n*(t-1.62),23,.15,.06,lr);w(n*13.34,20,0,4,.45,24,Rt),w(n*11.32,20.12,0,.06,.18,24,oe)}const Yc=16205736,Fs=2549471;for(const[n,t,e,i,s]of _1){ye(n,t,27,15,s,i);for(let r=8;r<s;r+=3)w(n,r,t,27.34,1.84,15.4,je),w(n,r+.96,t,27.6,.15,15.55,n===-25?Fs:at);for(let r=-1;r<=1;r++){w(n+r*8,2.72,t+7.61,7.36,5.44,.18,pt);for(let o=0;o<5;o++)w(n+r*8,.68+o,t+7.73,6.87,.78,.12,r===0?je:7506074)}if(Xt(Ht,e,n,6.5,t+7.95,21,1.96),i===Yc)for(const r of[-1,1])w(n+8*r,3,t+7.93,2.3,3.8,.26,Yc),w(n+8*r,4,t+7.93,4.1,1.3,.28,Yc)}for(const n of[-1,1]){const t=new Za(Array.from({length:42},(e,i)=>new D(-25+n*(10+2*Math.cos(i*.52)),6+i,-400+1.2*Math.sin(i*.52))));qt.add(new ue(new Bl(t,92,.64,9),new vn({color:Fs,emissive:549988}))),w(-25+6*n,47,-410,.32,10,.32,pt),w(-25+6*n,52,-410,2,2,2,Fs,hn)}const cl=new ee;qt.add(cl);const uy=new Si(.5,16,12);function Be(n,t,e,i,s,r,o,a){return U(n,t,e,i,s,r,o,a,uy)}function gr(n,t,e,i=cl){const s=new ee;return i.add(s),s.position.set(n,t,e),s}const xi=gr(-25,48,-406);xi.rotation.x=.32;Be(xi,0,0,0,10,10,8,16759938);Be(xi,0,-1,4,2,1.45,1.36,16291673);Be(xi,0,-2.16,3.55,3.55,1.12,.51,Rt);Be(xi,0,-2,3.78,2.77,.5,.21,at);U(xi,0,.62,3.8,2,.61,.8,pt);const oi=gr(-25,18,-400),fa=4404577,da=9532308;Be(oi,0,0,0,4.2,4.6,2.6,fa);Be(oi,0,-.17,1,3.1,3.1,1.2,da);Be(oi,0,1.85,.54,3.18,3.25,2.64,fa);Be(oi,0,1.42,1.82,2.33,1.43,1.14,da);const M1=[],Ua=gr(-32,18,-400);Be(Ua,0,-.62,0,3.25,3,2.7,16021526);Be(Ua,0,.69,.28,2.4,2.34,2.6,16758072);const y1=[],S1=gr(-18,20,-400),b1=Array.from({length:23},(n,t)=>{const e=gr(0,-t*.49,0,S1),i=t===0?2.36:1.55-t*.058;return Be(e,0,0,0,i,t===0?2.12:.96,i,t%4?1292930:12184888),e});for(const n of[-1,1]){const t=n*2.15;Be(xi,t,.65,3.66,4.72,4.32,1.57,pt),Be(xi,t,.65,4.15,3.92,3.47,1.04,Fs),Be(xi,t-.55,1.38,4.59,1.46,.56,.25,at).rotation.z=.62;for(let i=0;i<5;i++)U(xi,n*(.66+i*1.14),4.31-i*.49,0,2.7,6,3.7,at,new Gn(.5,1,7)).rotation.z=-n*(.11+.28*i);Be(oi,n*1.5,2,.49,.79,.93,.6,da),Be(oi,n*.62,2.32,1.71,.76,.72,.44,at),Be(oi,n*.56,2.31,1.91,.37,.45,.18,Rt),Be(oi,n*.33,1.53,2.35,.27,.19,.12,Rt),Be(oi,n*.96,-2,0,1.48,1.88,1.68,fa),Be(oi,n*1.13,-2.83,.21,1.55,.88,1.52,da);const e=gr(n*1.45,.78,0,oi);M1.push(e),Be(e,n*.66,.63,0,1.96,2.76,1.83,fa).rotation.z=-n*.59,Be(e,n*1.32,2.04,-.35,1.42,2.26,1.53,fa),Be(e,n*1.32,3.35,-.65,1.45,1.48,1.39,da);for(const i of[Ua,b1[0]])Be(i,n*.54,.53,1.16,.94,1,.65,at),Be(i,n*.51,.51,1.46,.45,.53,.27,Rt);for(let i=0;i<4;i++){const s=gr(n,1-i*.77,0,Ua);y1.push(s),U(s,n*.74,.33,0,1.72,.28,.31,Rt).rotation.z=n*.42,U(s,n*1.82,.31,-.18,1.19,.28,.35,16683564).rotation.z=-n*.57}}ke(xi);function fy(n,t){cl.visible=Math.hypot(t.x+25,t.z+410)<230,cl.visible&&(Ua.position.y=24+11*Math.sin(n*.38),y1.forEach((e,i)=>e.rotation.z=.31*Math.sin(n*5+i*2)),oi.position.y=24+12*Math.sin(n*.29+2)+.18*Math.cos(6*n),M1.forEach((e,i)=>e.rotation.z=(i?1:-1)*.48+.65*Math.sin(3*n)),S1.position.y=30+9*Math.sin(n*.37+4),b1.forEach((e,i)=>{e.position.x=1.08*Math.sin(2.4*n-i*.38),e.rotation.z=-.52*Math.cos(2.4*n-i*.38)}))}for(const[n,t]of No){w(n,.008,t,34,.016,24,6581882);for(const e of[-1,1]){ps(n+e*13,t-8);for(let i=0;i<4;i++)w(n+e*(6+i*3),.028,t+5,.12,.02,6,at)}ye(n,t,8,4,3.65,16754233),w(n,2,t+2.06,6.9,2.5,.18,pt),w(n,1.24,t+2.45,7.6,.24,1.2,at);for(let e=-4;e<=4;e++)w(n+e,3.52,t+1.5,1,.29,3.6,e%2?Mi:at).rotation.x=.15;Xt(Ht,"POMMES • BURGER",n,4.26,t+2,8,1.21);for(let e=-2;e<=2;e++)w(n+e,1.56,t+2.42,.51,.36,.53,16765532,hn),w(n+e,1.57,t+2.42,.54,.11,.58,Mi)}function E1(n,t){w(n,1.18,t,.61,.8,.42,Zl),w(n,1.85,t,.52,.56,.52,16760195),w(n,2.16,t,.63,.16,.71,Mi);for(const e of[-1,1])w(n+.13*e,1.88,t+.27,.06,.07,.05,Rt),w(n+.36*e,1.28,t+.18,.19,.53,.2,16760195)}No.forEach(([n,t])=>E1(n,t+2.08));const Na=new ee;qt.add(Na);const w1=new n1({color:4775679,transparent:!0,opacity:.18,depthWrite:!1,side:zn}),T1=[];for(const n of[-1,1]){ye(120+n*3.1,535,.15,18,6,2126491).material=w1,ye(120+n*9,535,.36,18,8,1134193),w(120+n*6,.15,535,5.8,.28,18,13741686);for(let t=0;t<40;t++){const e=120+n*(4+Ae()*4),i=527+Ae()*16;w(e,.42,i,1.4,.9,1.2,3764588,hn),w(e,1.1,i,.23,1.3+Ae()*2,.18,[4241046,9688677,16154993][t%3]).rotation.z=Ae()-.5}for(let t=0;t<8;t++)w(120+n*3,3,527+t*2.4,.18,6,.22,pt)}for(const n of[526,544]){for(const t of[-1,1])ye(120+t*6,n,6,.28,8,1141897);w(120,7,n,6,2,.34,pt),Xt(Ht,"AQUARIUM",120,5.4,n+(n===526?-.25:.25),11,1.55,n===526?G:0)}w(120,8,535,18,.3,18,1197672);w(120,5.98,535,6,.1,18,Fs).material=w1;for(let n=0;n<8;n++)w(120,5.85,527+n*2.4,6,.12,.17,Fs),w(120,.02,527+n*2.4,5.94,.04,2.34,8829380);for(let n=0;n<80;n++){const t=new ee,e=[oe,Fs,Yc,16772198,6396412][n%5];if(Na.add(t),T1.push(t),n%7===0){U(t,0,0,0,.92,.6,.92,e,new Si(.5,12,8,0,2*G,0,G/2));for(let i=-2;i<=2;i++)U(t,i*.14,-.38,0,.045,.84,.06,e)}else{U(t,0,0,0,.37,.52,1.09,e,hn),U(t,0,0,-.52,.16,.54,.38,e,hn);for(const i of[-1,1])U(t,i*.12,.07,.29,.098,.1,.1,Rt,hn)}ke(t)}const ll=new ki(new Si(.055,6,4),new un({color:12779519}),110);Na.add(ll);ll.frustumCulled=!1;const dy=new pe;function A1(n,t){if(fy(n,t),Na.visible=Math.hypot(t.x-120,t.z-535)<95,!!Na.visible){T1.forEach((e,i)=>{const s=n*(.26+i%4*.048)+i*2.39,r=i%6===1;e.position.set(r?6*Math.sin(s):(i%2?1:-1)*(5.9+1.52*Math.cos(s)),r?6.99:3.3+1.33*Math.sin(i+n*.64),r?5*Math.cos(s):6.91*Math.sin(s)),e.position.x+=120,e.position.z+=535,e.rotation.y=r?s+G/2:Math.atan2((i%2?-1:1)*1.52*Math.sin(s),6.91*Math.cos(s)),i%7===0&&(e.scale.y=.94+.15*Math.sin(n*3+i))});for(let e=0;e<110;e++)ll.setMatrixAt(e,dy.makeTranslation(120+(e%2?1:-1)*(3.58+e%5),.55+(n*.92+e*.29)%6.68,527+e*13%16));ll.instanceMatrix.needsUpdate=!0}}for(const n of[-1,1]){ye(146+n*5,529,.25,9,4.5,Ze),ye(146+n*3.6,533.5,2.8,.28,4.5,Ze);for(let t=0;t<3;t++){w(146+n*4.5,1+t,529,1,.16,6,Ns);for(let e=0;e<5;e++)w(146+n*4.4,1.36+t,527+e,.56,.55,.48,e%2?oe:Zl)}}ye(146,524.5,10,.3,4.5,Ze);w(146,4.6,529,11,.4,10,Zl);ye(146,527.8,5,1.2,1.26,Ze);E1(146,526.8);Xt(Ht,"SEE-SHOP",146,3.74,533.8,8,1.32);for(const n of[-1,1])for(let t=546;t<=565;t+=4)w(140+n*1.93,.44,t,.25,.9,.25,Ze);for(let n=0;n<44;n++)w(140,.21,544+n*.49,4,.28,.46,n%2?11036224:12815451);for(const n of[545,563])w(138,1,n,1.1,1.1,.22,oe,new Jn(.45,.095,8,20));Vi(143,545,"BOOT ↑",G);for(let n=0;n<6;n++){const t=153+n*8,e=538+n*1.1;w(t,1.28,e,.12,2.56,.12,Ze),w(t,2.64,e,4.4,1.12,4.4,n%2?oe:lr,new Gn(.5,1,10)),w(t,.08,e+2,1.5,.1,3,n%2?at:16756797)}const rd=new vn({color:6698781,roughness:.19,metalness:.18}),R1={value:0};function py(n){R1.value=n}rd.onBeforeCompile=n=>{n.uniforms.mudTime=R1,n.vertexShader=`varying vec2 clay;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
clay=position.xz;`),n.fragmentShader=`varying vec2 clay; uniform float mudTime;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float drift=sin(clay.x*2.7+sin(clay.y*2.2)+mudTime*.65);
 float streak=sin(clay.y*13.+drift+mudTime)+sin(clay.y*8.-clay.x*2.-mudTime*.7);
 float shine=smoothstep(1.69,2.,streak);
 diffuseColor.rgb*=.88+.12*drift+.08*streak;
 diffuseColor.rgb+=vec3(.18,.13,.09)*shine;`)};const my=new vn({color:4269849,roughness:.73}),C1=new vn({color:3575196,roughness:.18,metalness:.29});C1.onBeforeCompile=rd.onBeforeCompile;for(const[n,t,e,i]of p1)for(const[s,r]of[[1.14,my],[1,d1(n,t)?C1:rd]]){const o=new Xf(1e-4,s,48,9).rotateX(-G/2),a=o.attributes.position;for(let l=0;l<a.count;l++){const h=a.getX(l),u=a.getZ(l),d=ol(Math.atan2(u,h),n),f=n+e*d*h,g=t+i*d*u;a.setXYZ(l,f,Jf(f,g)+(s===1?.06:.018),g)}o.computeVertexNormals();const c=new ue(o,r);c.receiveShadow=!0,qt.add(c)}function gy(n,t,e){if(mr(n,t)>.02)return;const i=.42+1.04*Ae(),s=i*(.48+.38*Ae()),r=w(n,re(n,t)-.06,t,i*2,s*2.2,i*1.78,[7954763,6575953,9797997,5786690][e%4],hn);r.rotation.y=e*1.82,Gl.push([n,t,.35*i,.32*i,s,1,0])}for(let n=0;n<236;n++){const[t,e]=us.route(n*us.lap/236,6*Math.sin(n*2.14));Math.abs(t)<8&&e<82||gy(t,e,n)}for(const[n,t]of[[-9,-6],[0,-10],[9,-6],[-10,4],[10,4]])In.push([13+n,316+t,1.84,1.84,3.25]);In.push([13,316,1.35,1.35,2],[18,315,1,.6,1.5],[8,314,.5,.5,1.3]);for(const[n,t,e,i]of Xl){for(let s=0;s<20;s++){const r=s*2.4,o=ol(r,n)*1.13,a=n+e*o*Math.cos(r),c=t+i*o*Math.sin(r);w(a,.07,c,.47,.29,.45,7427653,hn);for(let l=-1;l<=1;l++)w(a+l*.12,.3,c-.22,.056,.67+.22*Math.sin(s),.068,7504179).rotation.z=l*.34}for(const s of[-1,1])for(let r=0;r<22;r++){const o=t-i-12+r*.8,a=n+s*1.35+1.6*Math.sin(r*.14);mr(a,o)>.04||(w(a,Jf(a,o)+.058,o,.54,.04,.91,r%3?5716004:7357996).rotation.y=.26*Math.cos(r*.14))}}const _y=(n,t)=>n>248&&n<408&&t<-100&&t>-600&&!(n>380&&t>-418&&t<-295)&&Ro.samples.every(e=>(e.x-n)**2+(e.z-t)**2>21**2),xy=new Jn(.44,.16,6,12).rotateX(G/2);for(let n=0;n<260;n++){const t=247+Ae()*164,e=-600+Ae()*498;if(_y(t,e))if(n%4===0)ps(t,e);else if(n%11===0){for(let i=0;i<6;i++)for(let s=0;s<3;s++)w(t+i-2.5,.18+.33*s,e,1,1,1,i%2?Rt:Mi,xy);w(t,3,e,.1,6,.1,at),w(t+1.3,5.2,e,2.6,1.3,.12,Mi),w(t+1.6,1,e+1,.63,.94,.46,oe),w(t+1.6,1.7,e+1,.52,.52,.52,at,hn);for(const i of[-1,1])w(t+1.6+i*.17,.32,e+1,.2,.65,.26,pt)}else for(let i=0;i<15;i++){const s=t+Ae()*5-2.5,r=e+Ae()*4-2;w(s,.26,r,.08,.51,.08,3564080),w(s,.57,r,.33,.32,.32,[at,16763443,15355252][i%3],hn)}}for(const[n,t,e,i,s]of[[400,-355,6,44,12],[235,-384,4,16,9],[235,-174,4,16,9],[331,-623,22,4,11]])In.push([n,t,e,i,s]);w(-373,-.12,-270.5,266,.24,285,8557652);w(-240,.022,-270,80,.035,18,4345430);for(const n of[-1,1])w(-240,.054,-270+n*8,80,.018,.17,at);for(let n=-208;n>=-265;n-=8)w(n,.055,-270,4,.02,.22,at);function vy(){const n=Ht.children.length,t=5334343,e=2635577,i=9542031,s=16762169;w(0,.01,-100,210,.02,200,7504209),w(0,.027,-48,18,.024,168,4345430),w(-25,.028,-73,82,.03,115,7963016),w(17,.028,-62,80,.031,46,7963016);const r=(h,u,d,f,g)=>In.push([u-275,-270-h,f/2,d/2,g]);function o(h,u,d,f=!1){r(h,u,f?.36:d,f?d:.36,3.8);const g=Math.ceil(d/5);for(let _=0;_<=g;_++){const p=d*(_/g-.5);w(h+(f?0:p),1.85,u+(f?p:0),.21,3.7,.21,e)}for(let _=0;_<10;_++)w(h,.31+_*.36,u,f?.09:d,_===0?.58:.063,f?d:.09,_===0?i:e);for(let _=0;_<d;_++)w(h+(f?0:_-d/2),1.9,u+(f?_-d/2:0),.045,3.1,.045,e)}o(0,-200,210);for(const h of[-1,1]){o(h*105,-100,200,!0),o(h*56.5,0,97),r(h*8,0,1,1,8),w(h*8,4,0,1,8,1,t);for(let u=0;u<4;u++)w(h*8,1+u*.7,0,1.04,.34,1.04,s);w(h*8,8.35,0,.48,.6,.48,oe),w(h*6,.06,-17,.16,.03,52,s)}w(0,7.36,0,17,2,1.15,e),Xt(Ht,"MILITÄRBASIS",0,7.36,.63,15,1.95,0,"#354830"),Xt(Ht,"AUSFAHRT",0,7.36,-.63,14,1.9,G),w(-14,1.6,-7,6,3.2,6,i),w(-14,2.4,-7,6.1,1.2,6.1,je),w(-14,3.4,-7,7,.4,7,t),r(-14,-7,6,6,3.6),w(12,5,-5,.15,10,.15,at),[Rt,14231845,s].forEach((h,u)=>w(14,9.5-u*.8,-5,4,.8,.09,h));for(const[h,u]of[-53,-25,3].entries()){for(const f of[-1,1]){w(u+f*11,4,-142,.7,8,24,t),r(u+f*11,-142,.7,24,8),w(u+f*5.7,9,-142,11.9,.45,25,e).rotation.z=-f*.18;for(let g=0;g<7;g++)w(u+f*11,4,-153+g*3.7,1,8,.35,e);w(u+f*10,3.7,-130,1.7,7.4,.5,i)}w(u,4,-154,22,8,.65,t),r(u,-154,22,.65,8),w(u,7.6,-130,22,1.25,.7,t),w(u,.035,-142,22,.025,24,i),Xt(Ht,"HALLE 0"+(h+1),u,7.6,-142+12.39,8,1.22);for(let f=0;f<5;f++)w(u,6.85,-151+f*4,7,.12,.4,at)}for(const[h,u]of[-32,-75,-118].entries()){const d=new ln(1,1,1,18,1,!1,0,G).rotateZ(G/2);w(-86,0,u,21,9,9,t,d),w(-86,2,u,19,4,16,i),r(-86,u,21,18,9),w(-75.48,2.2,u,.36,4.4,8,e);for(let f=0;f<6;f++)w(-75.24,.52+f*.64,u,.16,.08,7.9,pt);Xt(Ht,"B 0"+(h+1),-75.1,3.1,u,4,1.2,G/2)}for(const h of[-39,-27,-15]){for(const u of[-1,1])w(h+u*4,.065,-31,.16,.03,11,at);w(h,.065,-36.5,8,.03,.16,at);for(let u=0;u<6;u++)w(h-2.5+u,.18,-35.6,1,.28,.44,u%2?s:e)}for(const h of[-53,-25,3]){for(let u=0;u<6;u++)w(h,.067,-126+u*5,.18,.025,3,s);for(const u of[-1,1])w(h+u*8,.067,-130,1.3,.025,21,s)}for(const h of[-54,-92])for(let u=0;u<5;u++){const d=-62+u*2.35;r(d,h,2.25,5,2.24),w(d,1.13,h,2.25,2.2,5,u%2?t:10851431);for(const f of[-1,1])w(d+f*.91,1.13,h,.13,2.25,5.1,e)}for(const[h,u]of[[-16,!0],[-40,!1]]){const f=u?2807295:s;w(h,.055,-75,16,.035,20,4476754);for(const g of[-1,1]){w(h+g*4.4,.083,-75,.19,.02,20,f);for(const _ of[-1,1]){w(h+g*7,3,-75+_*9,.34,6,.34,e),r(h+g*7,-75+_*9,.34,.34,6);for(let p=0;p<4;p++)w(h+g*7,.5+p*.55,-75+_*9,.37,.24,.37,f)}if(w(h,5.75,-75+g*9,14.4,1.42,.3,e),Xt(Ht,u?"WASCHZELT":"REPARATUR",h,5.75,-75+g*9.18,11,1.34,g<0?G:0,u?"#135474":"#744314"),w(h,4.97,-75+g*9,12,.1,.28,f),u){w(h+g*7,2.95,-75,.15,5.9,18,t),r(h+g*7,-75,.35,18,6),w(h+g*3.6,7,-75,7.65,.2,19,t).rotation.z=-g*.29;for(let p=-2;p<=2;p++)w(h+g*3.6,7.1,-75+p*4.55,7.66,.14,.16,3557165).rotation.z=-g*.29;w(h+g*2.7,4.58,-75,.17,.19,7,pt);for(let p=-3;p<=3;p++)w(h+g*2.7,4.39,-75+p,.29,.26,.23,f);w(h+g*3.9,.095,-75,.5,.04,13,Rt);for(let p=-15;p<=15;p++)w(h+g*3.9,.122,-75+p*.4,.5,.03,.12,pt);w(h+g*5.96,1.5,-78,1.65,3,2.8,2716815),r(h+g*5.96,-78,1.65,2.8,3);for(const p of[.36,2.6])w(h+g*5.96,p,-78,1.69,.2,2.86,pt);const _=new Jn(.8,.087,6,24).rotateY(G/2);for(let p=0;p<4;p++)w(h+g*(6.38-.16*p),1.6,-72,1,1,1,1481683,_);w(h+g*5.8,1.58,-75+3.83,.16,1.68,.16,1481683),w(h+g*5.8,2.58,-75+3.8,.26,.7,.25,Rt).rotation.x=.25,w(h+g*5.8,2.92,-75+3.92,.21,.23,.22,s)}else{w(h+g*5.6,2,-75,.68,4,.72,oe),w(h+g*4.8,.19,-75,2.3,.28,.8,pt),r(h+g*5.6,-75,.7,.8,4),w(h+g*1.53,.1,-75,1.15,.06,8,pt);for(let _=-4;_<=4;_++)w(h+g*1.53,.14,-75+_,1,.04,.16,s);w(h+g*6.45,.88,-71,1.6,1.76,4,11875625),r(h+g*6.45,-71,1.6,4,3.8);for(let _=0;_<4;_++)w(h+g*5.62,.38+_*.36,-71,.08,.08,3.5,at);w(h+g*6.45,1.82,-71,1.8,.15,4.2,pt),w(h+g*7,2.9,-71,.2,2.15,4,e);for(let _=0;_<4;_++){const p=-72.3+_*.86;if(w(h+g*6.8,2.85,p,.14,1.04,.12,at),_<2)for(const m of[-1,1])w(h+g*6.8,3.42,p+m*.15,.15,.38,.14,at).rotation.x=m*.52;else _===2?w(h+g*6.8,3.43,p,.22,.28,.67,i):w(h+g*6.8,2.47,p,.24,.57,.24,oe)}for(let _=0;_<3;_++)w(h+g*6.25,.33+_*.64,-79,1,1,1,Rt,new Jn(.87,.31,7,20).rotateX(G/2));r(h+g*6.25,-79,2.3,2.3,2)}}}for(const[h,u,d]of[[0,0,3.5],[-2,3,1.6],[2,-3,1.9]])w(-16+h,.088,-75+u,d,.015,d*.74,4231086,new ln(1,1,1,24));const a=new ln(10,10,.055,48);w(30,0,-61,1,2,1,e,a),w(30,.09,-61,1,1,1,s,new Jn(8.7,.19,5,64).rotateX(G/2));for(const h of[-1,1]){w(30+h*2.7,.084,-61,1.3,.04,10,at),w(72+h*12,.068,-100,.23,.04,174,at);for(let u=0;u<18;u++)w(72+h*14,.24,-185+u*10,.42,.46,.42,Fs);for(let u=-4;u<=4;u++)w(72+u*2.4,.064,-100+h*80,1.24,.04,10,at)}w(30,.084,-61,6,.04,1.36,at),w(72,.025,-100,27,.05,178,3752529);for(let h=0;h<15;h++)w(72,.066,-170+10*h,.48,.03,5,at);w(33,7,-118,7,14,7,i),w(33,14,-118,11,1,11,t),w(33,16,-118,9,3,9,je),w(33,18,-118,11,1,11,e),w(33,20,-118,.3,5,.3,at),w(33,22.7,-118,.65,.65,.65,Mi),r(33,-118,10,10,23);const c=new Tr().setFromAxisAngle(new D(0,1,0),G/2),l=new D(-275,0,-270);for(const h of Ht.children.slice(n))h.position.applyQuaternion(c).add(l),h.quaternion.premultiply(c)}vy();ke(Ht);function P1(n){const t=new Map;for(const e of n){const[i,s,r,o]=e;for(let a=Math.floor((i-r-6)/16);a<=Math.floor((i+r+6)/16);a++)for(let c=Math.floor((s-o-6)/16);c<=Math.floor((s+o+6)/16);c++){const l=a*256+c;t.has(l)||t.set(l,[]),t.get(l).push(e)}}return(e,i)=>t.get(Math.floor(e/16)*256+Math.floor(i/16))||[]}const My=P1(In),L1=P1(Gl),D1=new kf(1,512).rotateX(-Math.PI/2),Fc=D1.attributes.position;for(let n=1;n<Fc.count;n++){const t=Fc.getX(n),e=Fc.getZ(n),i=Us(Math.atan2(t,e));Fc.setXYZ(n,t*i,0,e*i)}const od=new ue(D1,new hs({uniforms:{time:{value:0}},vertexShader:`varying vec2 p;varying float radius;varying vec3 eye;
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
 }`}));od.position.set(rs.x,.12,rs.z);qt.add(od);const Dn=new ee;qt.add(Dn);const En=new ee;Dn.add(En);const ad=16732701,Jl=1060424,uo=16775132,Pr=new Ol;Pr.moveTo(-1,-2);Pr.lineTo(1,-2);Pr.lineTo(1,.75);Pr.quadraticCurveTo(.85,1.9,0,2.5);Pr.quadraticCurveTo(-.85,1.9,-1,.75);Pr.closePath();for(const[n,t,e]of[[-.17,.41,Jl],[.24,.15,ad],[.39,.09,uo]]){const i=new Wf(Pr,{depth:t,bevelSize:.04,bevelThickness:.03,bevelSegments:2}).rotateX(Math.PI/2);U(En,0,n+t,0,1,1,1,e,i)}for(const n of[-1,1])U(En,n*.95,.58,-.54,.14,.26,3,uo),U(En,n*.87,.58,1.2,.13,.26,.78,uo).rotation.y=-n*.28,U(En,n*.54,.58,1.89,.13,.26,1.05,uo).rotation.y=-n*.74,U(En,n*.83,.81,.76,.14,.11,.21,n<0?65409:16720418);U(En,0,.68,-.08,1.29,.34,.65,Jl);U(En,0,.95,-.43,1.32,.71,.18,ad);U(En,0,.72,.68,1.58,.44,.3,Jl);U(En,0,1.08,.82,1.66,.44,.08,6667996).rotation.x=-.3;U(En,0,.55,-2.16,.63,1.08,.52,Jl);U(En,0,.89,-2.16,.67,.12,.55,ad);ke(En);const Zn=new ee;Dn.add(Zn);const yy=new Ya(.5);for(let n=0;n<32;n++)U(Zn,0,0,0,.4,.06,.65,14680063,yy);function I1(){Dn.position.set(145,.12,562),Dn.rotation.set(0,0,0),Zn.visible=!1}function Sy(n,t,e,i=0,s=0){e?(qt.add(Zn),Zn.position.set(e.x,.16,e.z),Zn.rotation.y=i,t=s):Zn.parent!==Dn&&(Dn.add(Zn),Zn.position.set(0,0,0),Zn.rotation.y=0),od.material.uniforms.time.value=n,En.position.y=.033*Math.sin(n*2.7),En.rotation.z=.025*Math.sin(n*1.8),En.rotation.x=-t*.002,Zn.visible=Math.abs(t)>2,Zn.visible&&Zn.children.forEach((r,o)=>{const a=(o/32+n*.84)%1;r.position.set((o%2?1:-1)*(.87+a*1.85+.14*Math.sin(o)),.035,-Math.sign(t)*(1.6+a*6)),r.scale.set(.74*(1-a),.07,1-a)})}function by(n,t,e){const i=Dn.position,s=i.x+Math.sin(n)*t*e,r=i.z+Math.cos(n)*t*e;return Dn.rotation.y=n,Cr(s,r)>-2.65||Math.abs(s-140)<4.65&&r<568?!1:(i.set(s,.12,r),!0)}const cs=new ee;qt.add(cs);const cd=33609,_r=7405332,Zc=473140,hl=new Za([[-11,3,-16],[-17,7,-15],[-19,13,-5],[-19,15,8],[-15,16,16],[0,15,20],[17,15,16],[19,16,1],[19,22,-16],[0,25,-23],[-18,24,-20],[-20,22,-4],[-19,22,12],[-13,23,19],[-6,24,20],[0,25,17]].map((n,t)=>new D(n[0],n[1]+Math.max(0,Math.min(11,(t-8)*3)),n[2]))),Ey=new $a(1,1),pa=new Gn(1,1,7),ld=new vn({color:_r,emissive:5635840,emissiveIntensity:1.75});function pn(n,t,e,i,s,r,o,a,c=Ey){const l=U(n,t,e,i,s,r,o,a,c);return a===_r&&(l.material=ld),l}for(let n=0;n<=106;n++){const t=n/106,e=hl.getPointAt(t),i=.21+1.62*we(t*4,0,1),s=new Tr().setFromUnitVectors(new D(0,0,1),hl.getTangentAt(t));if(pn(cs,e.x,e.y,e.z,i,i,i+1,n%3===0?2149177:cd).quaternion.copy(s),n%2===0){pn(cs,e.x,e.y+i*1.27,e.z,i*.54,i*1.78,i*.52,_r,pa).quaternion.copy(s);for(const r of[-1,1]){const o=new D(r*i*.92,0,0).applyQuaternion(s).add(e);pn(cs,o.x,o.y,o.z,.23*i,.34*i,.85*i,_r).quaternion.copy(s)}}}const Xe=new ee;Xe.position.set(0,36,18);Xe.rotation.x=.39;cs.add(Xe);pn(Xe,0,0,0,3.8,3.35,3.9,cd);pn(Xe,0,.13,3,3,1.45,3.24,2284359);pn(Xe,0,-1.23,2.7,2.8,.72,2.8,Zc);const ms=new ee;ms.position.set(0,-1.62,0);Xe.add(ms);pn(ms,0,-.63,2.75,2.8,.66,3,_r);pn(ms,0,-.24,2.92,2.29,.34,2.56,11018837);for(const n of[-1,1])for(let t=0;t<4;t++)pn(ms,n*(2.22-t*.17),.06,2.1+t*.84,.23,.95,.23,uo,pa);ke(ms);for(const n of[-1,1]){pn(Xe,n*2.78,1.28,1.9,1.13,.91,1.1,Zc),pn(Xe,n*2.79,1.29,2.32,.97,.68,1,_r),pn(Xe,n*2.8,1.28,3.27,.14,.54,.11,Zc),pn(Xe,n*2.52,2.1,1.87,1.75,.48,1.32,cd).rotation.z=n*.39,pn(Xe,n*1.39,.94,5.19,.47,.29,.49,Zc),pn(Xe,n*3.1,3.4,-1.2,1.15,6,1.15,_r,pa).rotation.set(-.72,0,-n*.44);for(let e=0;e<4;e++)pn(Xe,n*(2.5-.14*e),-.94,2+e*.93,.37,1.43,.37,uo,pa).rotation.x=Math.PI,pn(Xe,n*3.47,1-e*.89,-.48,.78,3.72,.88,2743376,pa).rotation.z=-n*1.16}ke(Xe);ke(cs);const Ql=new r1(7470873,135,18);Ql.position.set(0,32,17);cs.add(Ql);function U1(n,t){cs.visible=t.lengthSq()<57600,Ql.visible=t.lengthSq()<4225,!(xr>=0)&&(ms.rotation.x=0,Xe.rotation.x=.39+.045*Math.sin(n*1.3),Xe.rotation.y=.18*Math.sin(n*.72),ld.emissiveIntensity=1.6+.37*Math.sin(n*2))}const ul=document.createElement("canvas");ul.width=ul.height=64;const hd=ul.getContext("2d"),th=hd.createRadialGradient(32,32,0,32,32,32);th.addColorStop(0,"rgba(125,255,36,.66)");th.addColorStop(.4,"rgba(65,255,12,.26)");th.addColorStop(1,"rgba(45,255,0,0)");hd.fillStyle=th;hd.fillRect(0,0,64,64);const N1=[];for(let n=8;n<107;n+=2){const t=hl.getPointAt(n/106);t.y+=2.75*we(n/26,0,1),N1.push(t)}cs.add(new P2(new Qe().setFromPoints(N1),new Xp({map:new Rr(ul),size:7,blending:tl,transparent:!0,depthWrite:!1})));const ff=new D(0,31.9,22.4),F1=new D,ma=new D,Es=new ee;qt.add(Es);const z1=new un({color:12255043,transparent:!0,opacity:.8,depthWrite:!1});for(let n=0;n<2;n++){const t=new ue(new Jn(1.82,.043,6,40),z1);t.rotation.x=n*Math.PI/2,Es.add(t)}Es.visible=!1;let xr=-1;const Sn=Fe.smoothstep;function wy(n){return n.distanceToSquared(ff)<5.4**2||n.distanceToSquared(Xe.position)<5.2**2}function O1(n){xr>=0&&n&&(n.scale.setScalar(1),n.rotation.z=0),xr=-1,Es.visible=!1,ms.rotation.x=0}function fl(){return xr>=0}function Ty(n,t){xr=0,F1.copy(n),ma.copy(t)}function jo(n){const t=hl.getPointAt(n),e=new D(t.x,0,t.z).normalize();return t.addScaledVector(e,2.85*Sn(n,0,.24)).add(new D(0,.27,0))}function Ay(n,t){const e=xr+=n,i=t.position;Xe.rotation.y=0,Xe.rotation.x=.39-.18*Sn(e,0,.38)+.18*Sn(e,.72,1.05),ms.rotation.x=1.04*(Sn(e,0,.32)-Sn(e,.63,.89)),Ql.visible=!0,ld.emissiveIntensity=1.9+.36*Math.sin(6*e);const s=1-.78*Sn(e,0,.69)+.78*Sn(e,8.48,9.52);t.scale.setScalar(s);const r=new D;if(e<.68)i.lerpVectors(F1,ff,Sn(e,0,.68)),r.copy(Xe.position);else if(e<1.17)i.lerpVectors(ff,jo(1),Sn(e,.68,1.17)),r.copy(jo(.99));else if(e<8.48){const c=(e-1.17)/7.31,l=1-c*(.52+.48*c);i.copy(jo(l)),r.copy(jo(Math.max(0,l-.012)))}else{const c=Sn(e,8.48,9.52);i.lerpVectors(jo(0),ma,c),i.y+=1.55*Math.sin(c*Math.PI),r.copy(ma)}const a=Math.atan2(r.x-i.x,r.z-i.z)-t.rotation.y;return t.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-n*12)),t.rotation.z=.16*Math.sin(3*e)*Sn(e,1,1.6)*(1-Sn(e,8.18,8.65)),Es.visible=e>.86&&e<9.5,Es.position.copy(i),Es.position.y+=s*1.35,Es.rotation.set(e*1.7,e*2,0),z1.opacity=.76*(1-Sn(e,8.65,9.48)),e>=9.52?(i.copy(ma),t.rotation.set(0,Math.PI,0),O1(t),!0):!1}function Ry(n,t){const e=xr,i=new D(t.x,0,t.z).normalize(),s=1-Sn(e,.9,1.72);i.multiplyScalar(10+4*s),i.x+=7*s,i.y=5.8+3*Sn(e,7.6,8.8);const r=t.clone().add(i);r.lerp(ma.clone().add(new D(0,5,11)),Sn(e,8.65,9.52)),n.position.copy(r);const o=t.clone();o.y+=.75,o.lerp(Xe.position,.48*s),n.lookAt(o)}function Cy(n,t,e){return e?54:n*t<0?10+38*Math.min(1,Math.abs(t)/.7):t===0?5:0}function Py(n,t,e,i,s){return t&&e?n/19e3:n/(i?520:s?960:3800)/(t?4:1)}function eh(n){return'<svg aria-hidden="true" width="48" height="44" viewBox="0 0 52 48" style="vertical-align:middle" fill="none" stroke="#122039" stroke-width="2.4" stroke-linejoin="round">'+n+"</svg>"}const Ly=eh('<path d="M20 3h12M26 3v6M39 13l5-5" stroke="currentColor" stroke-width="4"/><circle cx="26" cy="27" r="19" fill="#ffb629"/><circle cx="26" cy="27" r="15" fill="white"/><path d="M26 15v12l9 5M14 27h3m18 0h3m-12 9v3" stroke-width="3"/>'),Dy=["#ff553c","#48cffa","#ffc139"].map(n=>eh('<path fill="'+n+'" d="M4 34Q0 6 24 5Q42 4 46 26L49 39H16L5 34Z"/><path fill="#213354" d="M19 18L44 16L47 28H27Z"/><path d="M26 21l15-1M8 28l7 3" stroke="white"/><circle cx="17" cy="20" r="4" fill="silver"/>')).join(""),Iy=eh('<path fill="#97dfff" d="M21 7h10l2 5 6-1 5 8-4 5 4 6-5 8-7-1-2 5h-9l-2-6-6 1-5-8 4-5-4-6 5-7 6 1Z"/><circle cx="26" cy="24" r="8" fill="#153252"/><path stroke="#ffb323" stroke-width="3" d="M3 21Q6 1 32 3L28 0M49 27Q44 47 20 45l5 2"/>');function Uy(n,t){return eh((n?'<path fill="#52dcec" d="M17 25h28v14H17z"/><path d="M23 27v12m7-12v12m7-12v12"/><rect x="12" y="16" width="36" height="11" rx="4" fill="#ffbd45"/><circle cx="39" cy="8" r="5" fill="white"/>':t?'<path fill="#cee7fa" d="M9 35L29 16Q27 3 39 4L34 11L40 17L48 11Q49 24 36 23L16 43Z"/>':'<path d="M10 40L46 4M8 29l13 13M18 18l14 14"/><path fill="#75e8f5" d="M16 33L32 10L40 18L23 40Z"/>')+'<path fill="#ffcb91" d="M4 43V26Q4 21 9 23V12Q12 8 15 12V25L24 23Q30 24 28 31L24 43Z"/>')}const Le=new ee;qt.add(Le);Le.position.set(13,0,316);const zs=8868140,vr=2697003,dl=11770473,ep=15710850,Fa=new ln(.5,.5,1,10),Ja=new Si(.5,9,6),B1=new Gn(.5,1,7),k1=[],H1=[];function nh(n,t,e,i=0,s=2.6){const r=U(Le,n,t,e,.45,s,.45,zs,Fa);return r.rotation.order="YXZ",r.rotation.set(G/2,i,0),r}for(const[n,t,e]of[[-9,-6,15244087],[0,-10,2192472],[9,-6,13460539],[-10,4,2652814],[10,4,13867041]]){const i=new ee;Le.add(i),i.position.set(n,0,t),i.rotation.y=Math.atan2(-n,-t);const s=new ln(2.15,2.15,4.2,3).rotateX(G/2).rotateZ(G);U(i,0,1.08,0,1,1,1,e,s),U(i,0,.78,2.12,.54,.73,.02,2498603,s);for(const r of[-1,1])U(i,r*.93,1.63,2.15,.095,3.8,.095,16113578).rotation.z=r*.525,U(i,r*1.65,.42,2.65,.62,.9,.51,r<0?dl:vr),U(i,r*1.65,.44,2.93,.48,.41,.13,zs)}for(let n=0;n<20;n++){const t=n*G/10;U(Le,Math.cos(t)*1.48,.21,Math.sin(t)*1.48,.61,.48,.6,8812905,Ja)}for(let n=0;n<5;n++)nh(0,.24+n*.08,0,n*1.2,2);for(let n=0;n<8;n++){const t=U(Le,Math.cos(n)*.45,.88,Math.sin(n)*.46,.72,1.4,.74,16746530,B1);t.material=new un({color:n%2?16737063:16768336}),k1.push(t)}const ud=new r1(16748855,9,7);ud.position.set(0,1.7,0);Le.add(ud);for(let n=0;n<12;n++)nh(-6+n%3*.51,.21+Math.floor(n/3)*.43,1,0,1.4);U(Le,-5,.43,-2,.96,.85,.96,zs,Fa);U(Le,-5,1.06,-2,.4,.45,.4,dl,Fa);for(const n of[-3,3])nh(n,.32,0);nh(0,.32,3,G/2);U(Le,5,1,-1,1.8,.57,1,vr);for(const n of[-1,1])U(Le,5+n*.72,.5,-1,.12,1,.12,vr);for(let n=-3;n<=3;n++)U(Le,5+n*.23,1.33,-1,.07,.07,1.06,12038828),n%2&&U(Le,5+n*.23,1.47,-1,.17,.17,.72,11158308,Ja);U(Le,-4,3.5,8,.13,7,.13,zs);U(Le,-2.8,6.12,8,2.4,1.35,.1,2522474);Xt(Le,"CAMP",-2.8,6.15,8.07,2.18,.74);for(const n of[-1,1])U(Le,n*4,1.25,8,.17,2.5,.17,zs),U(Le,n*4,2.52,8,.46,.64,.46,16763976),U(Le,n*4,2.94,8,.74,.36,.74,vr,B1);for(const[n,[t,e,i]]of[[-5,-3,0],[5,-2,0],[0,2.9,G],[-3,0,G/2],[3,0,-G/2],[-5,2,0]].entries()){const s=new ee,r=[],o=[];Le.add(s);const a=n>=2&&n<5;s.position.set(t,a?-.14:0,e),s.rotation.y=i,U(s,0,1.14,0,.56,.67,.4,dl),U(s,0,1.74,0,.49,.5,.49,ep,Ja),U(s,0,1.94,0,.65,.2,.62,2643524,Fa),U(s,0,1.44,.05,.54,.11,.44,13647395),U(s,0,1.27,.25,.13,.31,.06,13647395);for(const c of[-1,1]){U(s,c*.096,1.78,.224,.046,.054,.03,vr);const l=new ee;s.add(l),l.position.set(.35*c,1.4,0),U(l,0,-.17,0,.16,.34,.2,dl),U(l,0,-.51,0,.15,.4,.16,ep),r.push(l);const h=U(s,c*.154,a?.75:.43,a?.31:0,.23,.84,.29,2115382);o.push(h),a&&(h.rotation.x=-1.52,U(s,c*.154,.49,.68,.22,.7,.23,2115382))}n===0&&(U(r[0],.23,-.88,0,.12,1.03,.12,zs),U(r[0],.23,-1.34,.04,.16,.3,.49,vr)),n===1&&U(r[1],0,-.97,0,.07,.79,.07,13290701),n===5&&(U(s,0,1.12,.55,.42,1.36,.41,zs,Fa).rotation.z=G/2),H1.push({root:s,arms:r,legs:o})}for(let n=-8;n<=8;n++){const t=3.65+.011*n*n;U(Le,n*.5,t,8,.53,.034,.034,vr).rotation.z=.044*n;const e=U(Le,n*.5,t-.1,8,.145,.2,.145,16767603,Ja);e.castShadow=!1}for(const n of[-1,1])U(Le,n*4,3.4,8,.095,2.02,.09,zs);for(let n=0;n<35;n++){const t=n*2.4,e=4+Math.sin(n)*.91;U(Le,Math.cos(t)*e,.016,Math.sin(t)*e,.46,.05,.31,n%2?10718309:12759696,Ja)}ke(Le);function V1(n,t){Le.visible=Le.position.distanceToSquared(t)<150**2,Le.visible&&(ud.intensity=10+2*Math.sin(n*13),k1.forEach((e,i)=>{e.scale.y=1.42+.47*Math.sin(i+n*9),e.position.y=.48+e.scale.y*.5,e.rotation.z=Math.sin(i+n*6)*.23}),H1.forEach(({root:e,arms:i,legs:s},r)=>{const o=n*3+r;r===5&&(e.position.z=3+3*Math.sin(n*.6),e.rotation.y=1.57*(1-Math.tanh(10*Math.cos(n*.6))),s.forEach((a,c)=>a.rotation.x=.46*Math.sin(n*6+c*G))),i.forEach((a,c)=>{a.rotation.x=r===0?-1.98+.78*Math.sin(o):r===1?-1.45+.22*Math.sin(o):r===5?-1.19:-.72+.34*Math.sin(o+c),a.rotation.z=r===0?c?-.36:.36:0})}))}const G1=[],Jh=[16727349,2412261,16762145,2317516,16777215,1779779],W1=[],Ny=new Vs,Ko=new Ke,Qh=2110027;function ih(n,t,e,i,s){const r=new ee;qt.add(r),r.position.set(n,0,t),r.rotation.y=e;const o=i*1.35,a=[];for(let u=0;u<s;u++){const d=1.6+u*1.07,f=-u*1.72;U(r,0,d/2,f,o,d,1.77,Qh),U(r,0,d,f+.83,o,.12,.1,u%2?15746870:16777215);for(let g=0;g<i;g++){const _=(g-(i-1)/2)*1.35,p=u*i+g;if(U(r,_,d+.21,f,1,.42,.89,Jh[(u+g)%2?0:3]),p%11===5)continue;const m=[16762519,10445377,14851438][p%3];U(r,_,d+.8,f,.62,.75,.45,Jh[(p*7+u)%6]),U(r,_,d+1.39,f,.44,.44,.43,m),U(r,_,d+1.64,f,.5,.13,.58,p%3?Qh:16730419);for(const M of[-1,1])U(r,_+M*.17,d+.47,f+.37,.22,.21,.56,3687260);a.push({x:_,y:d+1.04,z:f,i:p})}}const c=s*1.07+4.4;for(const u of[-1,1])U(r,u*(o/2-.2),c/2,2-s*1.72,.38,c,.38,Qh);U(r,0,c,-s*.8,o+1,.4,s*1.72+3,16118495).rotation.x=.075,Xt(r,"NORDRING",0,c+.5,1.83,Math.min(o*.5,12),1.6);for(const u of[-1,1])f1(r,u*o*.37,c+1,1.9,Math.min(o*.23,5.6));ke(r);const l=new ki(Ny,new vn,a.length*2+2*a.filter(u=>u.i%6===0).length);l.frustumCulled=!1,l.instanceMatrix.setUsage(Uf);let h=0;for(const u of a){for(let d=0;d<2;d++)l.setColorAt(h++,new Kt(16167552));u.i%6===0&&(l.setColorAt(h++,new Kt(16777215)),l.setColorAt(h++,new Kt(Jh[Math.floor(u.i/6)%5])))}r.add(l),G1.push(r),W1.push(a)}ih(405,-355,Math.PI/2,65,6);ih(238,-384,Math.PI/2,23,4);ih(237,-174,Math.PI/2,22,4);ih(331,-620,0,31,5);function X1(n,t){G1.forEach((e,i)=>{const s=Math.hypot(t.x-e.position.x,t.z-e.position.z);if(e.visible=s<275,!e.visible)return;const r=e.children[e.children.length-1];let o=0;function a(c,l,h,u,d,f,g){Ko.position.set(c,l,h),Ko.scale.set(u,d,f),Ko.rotation.z=g,Ko.updateMatrix(),r.setMatrixAt(o++,Ko.matrix)}if(!(s>112&&r.userData.ready)){for(const c of W1[i]){const l=.43*Math.sin(n*5+c.i*1.71),h=s<67?.24:.73;for(const u of[-1,1]){const d=u*h+l;a(c.x+u*.34-Math.sin(d)*.34,c.y+Math.cos(d)*.34,c.z+.1,.15,.78,.17,d)}if(c.i%6===0){const u=c.x+.37-Math.sin(l)*1.4,d=c.y+Math.cos(l)*1.4;a((u+c.x+.37)/2,(d+c.y)/2,c.z+.15,.05,1.44,.05,l),a(u+.37,d-.2,c.z+.15,.81,.53,.06,l*.64)}}r.instanceMatrix.needsUpdate=!0,r.userData.ready=!0}})}const Ei=new Si(.5,10,7),tu=new Gn(.5,1,7),q1=[],Y1=[];function fd(n,t,e,i){const s=n==="goat",r=n==="boar",o=new ee,a=new ee,c=[];qt.add(o),o.add(a),o.name=n;const l=r?5783347:s?14931906:i%2?11098408:13074500,h=3417374,u=r?.67:s?.84:1;U(o,0,u,0,r?.87:.65,r?.87:.71,1.52,l,Ei),U(o,0,u-.13,-.03,.54,.56,1.28,r?5321769:15781277,Ei),U(o,0,u+.09,-.74,.19,.28,.2,r?h:16777215,Ei),a.position.set(0,u+.08,.45),U(a,0,r?.03:.24,.23,.42,r?.52:.83,.46,l,Ei).rotation.x=.48;const d=r?0:.57;U(a,0,d,.45,.48,.44,.72,l,Ei),U(a,0,d-.09,.76,r?.38:.27,.25,.33,r?10185563:l,Ei),U(a,0,d-.07,.92,r?.26:.18,.14,.08,r?6570807:h,Ei);for(const S of[-1,1]){U(a,S*.19,d+.08,.59,.08,.09,.08,1382176,Ei),U(a,S*.2,d+.24,.29,.16,.34,.15,l,Ei).rotation.z=-S*.55,(s||!r&&i%3===0)&&(U(a,S*.12,d+.37,.38,.12,.54,.12,h,tu).rotation.x=-.48,s||(U(a,S*.16,d+.34,.42,.068,.28,.068,h,tu).rotation.x=.67)),s&&U(a,0,d-.27,.68,.12,.32,.13,h,Ei),r&&U(a,S*.165,-.06,.79,.09,.18,.1,16183262,tu);for(const A of[-1,1]){const C=U(o,S*.2,u*.45,A*.46,r?.17:.11,u*.88,r?.2:.13,l);c.push(C),U(C,0,-.45,0,1.1,.2,1.15,h)}}ke(a);const f=.84+.06*(i%4);o.scale.setScalar(f);const g=(S,A)=>Math.hypot(S-t,A-e)<32&&(s?S>248&&S<427&&ja(S,A)>5.5:S>56&&S<223&&A>81&&A<515)&&!ss(S,A,1.25,re(S,A));let _=t,p=e;for(let S=0;S<180&&!g(_,p);S++)_=t+Math.cos(S*2.4)*Math.sqrt(S),p=e+Math.sin(S*2.4)*Math.sqrt(S);if(!g(_,p))return;q1.push(o),o.position.set(_,re(_,p),p);let m=i%4,M=0,v=i*2.4,x=0;Y1.push((S,A)=>{const C=o.position;if(m>0){m-=S,a.rotation.x=.45+.48*Math.sin(A*2+i);return}if(M<=0){for(let b=0;b<18;b++){const L=Math.random()*G*2,F=3+Math.random()*12;let V=!0,k=C.y;for(let H=.45;H<F+.46;H+=.45){const q=C.x+H*Math.sin(L),j=C.z+H*Math.cos(L),Y=re(q,j);if(!g(q,j)||Math.abs(k-Y)>.42){V=!1;break}k=Y}if(V){v=L,M=F;break}}if(M<=0){m=.8;return}}const R=Math.atan2(Math.sin(v-o.rotation.y),Math.cos(v-o.rotation.y));if(o.rotation.y+=Fe.clamp(R,-3*S,3*S),Math.abs(R)>.14)return;const y=Math.min(M,S*(r?1.03:1.55));C.x+=y*Math.sin(v),C.z+=y*Math.cos(v),C.y=re(C.x,C.z),M-=y,x+=y*4,a.rotation.x=(r?.32:.08)+.07*Math.sin(x),c.forEach((b,L)=>b.rotation.x=.4*Math.sin(x+(L===0||L===3?0:G))),M<=0&&(m=1+Math.random()*4)})}for(const[n,[t,e]]of[[78,112],[98,138],[186,102],[124,192],[196,235],[72,264],[97,313],[184,337],[166,359],[201,401],[77,419],[144,454],[192,493],[94,482]].entries())fd("deer",t,e,n);for(const[n,[t,e]]of[[165,141],[179,169],[91,219],[189,288],[76,371],[166,429],[99,499]].entries())fd("boar",t,e,n);for(const[n,[t,e]]of[[281,131],[309,102],[346,144],[370,186],[330,252],[300,221],[266,249]].entries())fd("goat",t,e,n);function Z1(n,t,e){Y1.forEach((i,s)=>{const r=q1[s];r.visible=r.position.distanceToSquared(e)<12100,r.visible?i(t,n):(r.userData.wait=(r.userData.wait||0)+t,r.userData.wait>.48&&(i(r.userData.wait,n),r.userData.wait=0))})}const Fy=["Bowling","Basketball","Turbo Sprint"];function $1(n,t,e){n.innerHTML="<h2>"+Fy[t]+'</h2><canvas width="640" height="420" id="cabinet"></canvas><div class="guide"></div><button id="leaveGame">Zur Halle</button>';const i=n.querySelector("canvas"),s=i.getContext("2d"),r=n.querySelector(".guide");n.querySelector("#leaveGame").onclick=e,r.textContent=["Auf die Bahn tippen und alle zehn Pins in zwei Würfen abräumen.","Tippe zum Werfen, wenn der Ball mittig unter dem Korb ist. Fünf Versuche!","Tippe auf eine Spur und weiche 15 Autos aus."][t];const o=(R,y,b,L,F)=>{s.fillStyle=F,s.fillRect(R,y,b,L)},a=(R,y,b,L)=>{s.fillStyle=L,s.beginPath(),s.arc(R,y,b,0,Math.PI*2),s.fill(),s.strokeStyle="#151632",s.lineWidth=3,s.stroke()},c=(R,y)=>{s.font="bold 26px Arial",s.fillStyle="white",s.textAlign="center",s.fillText(R,320,y)};let l=0,h=performance.now(),u=0,d=0,f=320,g=320,_=-1,p=1,m=0,M=0,v="";const x=Array.from({length:10},(R,y)=>{const b=Math.floor((Math.sqrt(1+8*y)-1)/2);return{x:320+(y-b*(b+1)/2-b/2)*58,y:197-b*35,up:!0}});function S(R){if(v){$1(n,t,e);return}t===2?p=Math.min(2,Math.max(0,Math.floor((R-95)/150))):_<0&&(g=t===0?Math.max(130,Math.min(510,R)):f,_=0,d++)}i.onpointerdown=R=>{const y=i.getBoundingClientRect();S((R.clientX-y.left)*640/y.width)};function A(R,y,b){for(const L of[-1,1])for(const F of[-1,1])o(R+L*30-7,y+F*27-12,14,24,"#060a17");o(R-30,y-47,60,94,b),o(R-21,y-20,42,37,"#1a2243"),o(R-4,y-47,8,27,"white")}function C(R){if(!i.isConnected||n.hidden)return;const y=Math.max(0,Math.min(.05,(R-h)/1e3));h=R,v||(l+=y,_>=0&&(_+=y));const b=s.createLinearGradient(0,0,0,420);b.addColorStop(0,"#301963"),b.addColorStop(1,"#070b26"),s.fillStyle=b,s.fillRect(0,0,640,420);for(let L=0;L<16;L++)o(L*43,0,2,420,"#41357e");if(t===0){o(95,48,450,372,"#ff6eaf"),o(104,48,432,372,"#b77542");for(let k=0;k<12;k++)o(104+k*36,48,34,372,k%2?"#eca868":"#ffd894");const L=_<0?0:Math.min(1,_/.8),F=320+(g-320)*Math.min(1,L*1.35),V=366-340*L;for(const k of x)if(k.up){if(_>=0&&Math.hypot(k.x-F,k.y-V)<42)for(const H of x)H.up&&H.y<=k.y&&Math.abs(H.x-k.x)<31+(k.y-H.y)*.78&&(H.up=!1,u++);k.up&&(a(k.x,k.y,14,"white"),o(k.x-6,k.y-21,12,16,"#fa4550"),a(k.x,k.y-22,8,"white"))}a(F,V,25,"#7d39de"),a(F+4,V-9,4,"#252243"),_>.88&&(_=-1,(d===2||u===10)&&(v=u===10?d===1?"Strike!":"Spare!":"Pins · "+u+"/10")),c("Pins "+u+" / 10     Wurf "+Math.min(2,d+(_<0?1:0))+"/2",32)}else if(t===1){o(223,55,194,88,"#f4fcff"),o(264,73,112,64,"#eb5b37"),o(271,80,98,57,"#292448");for(let F=0;F<9;F++)o(273+F*11,143,3,44,"#defafa");_<0&&(f=320+224*Math.sin(l*2.35));const L=_<0?0:_;a(f,356-1150*L+1190*L*L,26,"#ff862e"),o(f-25,354-1150*L+1190*L*L,50,4,"#632b21"),o(259,138,122,10,"#ff5124"),_>1&&(Math.abs(g-320)<41&&u++,_=-1,d===5&&(v="Treffer · "+u+"/5")),c("Treffer "+u+"     Würfe "+d+"/5",33)}else{o(89,0,462,420,"#2ae3dc"),o(95,0,450,420,"#232c45"),M+=v?0:y*(265+u*14);for(let L=-1;L<7;L++)for(const F of[245,395])o(F-3,L*80+M%80,6,40,"#9aaaca");M>535&&(M=0,u++,m=(m+1+Math.floor(Math.random()*2))%3,u>=15&&(v="Ziel erreicht!")),A(170+m*150,M-55,"#ff4767"),A(170+p*150,345,"#24ebea"),Math.abs(M-400)<90&&p===m&&(v="Crash · "+u+"/15"),c("Überholt "+u+" / 15",34)}if(v){o(62,155,516,114,"#10162aef"),c(v,201),c("Tippen für eine neue Runde",242);return}requestAnimationFrame(C)}requestAnimationFrame(C)}const zy=new Si(.5,16,12),eu=new Gn(.5,1,16),nu=16759842,zc=13952497,np=[16726153,16737586,16767288,3402129,2277372,8929278];function Oy(n,t){const e=(s,r,o,a,c,l,h)=>U(n,s,r,o,a,c,l,h,zy),i=(s,r,o)=>{const a=new Za(s.map(([c,l,h])=>new D(c,l,h)));return U(n,0,0,0,1,1,1,o,new Bl(a,14,r,7))};if(t){e(0,2.18,1.28,1.69,1.54,1.57,16774907),e(0,1.84,2.04,1.57,.82,1.05,16747969),U(n,0,3.15,1.2,.43,1.13,.43,nu,eu).rotation.x=.18,i(Array.from({length:44},(s,r)=>{const o=r/43,a=.222*(1-o);return[a*Math.cos(o*20),2.62+o*1.04,1.1+.19*o+a*Math.sin(o*20)]}),.031,16776170);for(const s of[-1,1]){e(s*.595,2.31,1.76,.39,.5,.32,3216217),e(s*.61,2.33,1.805,.33,.41,.32,4381695),e(s*.61,2.36,1.86,.238,.32,.26,1249842),e(s*.61,2.44,1.962,.083,.086,.073,at),e(s*.37,1.9,2.49,.14,.1,.064,9842794),e(s*.66,2.85,.94,.39,.86,.27,at).rotation.z=-s*.35,e(s*.66,2.86,1.035,.21,.56,.12,16735659).rotation.z=-s*.35;for(let r=0;r<6;r++){const o=1.38+r*.095;i([[s*1.067,o,1.65],[s*1.086,o+.04,.45],[s*1.08,o+.47,-.55],[s*1.08,o+.16,-1.62]],.055,np[r])}for(const r of[0,Math.PI/2])e(s*1.114,1.94,.26,.05,.44,.105,nu).rotation.x=r}for(let s=0;s<6;s++){const r=(s-2.5)*.167;i([[r,2.69,1.09],[r*.86,2.94,.28],[r,2.78,-.67],[r+.22,2.55,-1.3],[r-.06,2.28,-2],[r-.3,1.96,-2.62]],.123,np[s])}}else{e(0,1.97,2.32,1.34,1.16,.83,16772035),e(0,1.46,2.47,.94,.52,.52,zc),e(0,1.55,2.67,.85,.31,.16,Rt),U(n,0,1.77,2.739,.19,.24,.08,Rt,eu);for(let r=-2;r<=2;r++)U(n,r*.15,1.61,2.75,.121,.155,.07,16772035),U(n,r*.15,1.43,2.74,.116,.115,.065,16772035);for(const r of[-1,1]){e(r*.289,2.01,2.628,.52,.42,.25,Rt).rotation.z=r*.32,e(r*.29,2.005,2.745,.29,.12,.064,16730893).rotation.z=r*.28,e(r*.29,2.008,2.777,.124,.082,.046,nu),e(r*.325,2.225,2.6,.69,.156,.23,16772035).rotation.z=r*.29,e(r*.512,1.779,2.48,.37,.31,.37,16772035),e(r*.91,1.47,2.38,.58,.48,.42,pt);for(let o=0;o<3;o++){const a=r*(.72+o*.206),c=1.59-.072*o;e(a,c,2.52,.194,.234,.235,zc),i([[a,c,2.51],[a*1.07,c+.03,2.79],[a*1.09,c-.1,2.95]],.076,16772035),U(n,a*1.09,c-.23,2.91,.176,.39,.18,zc,eu).rotation.x=Math.PI+.34,U(n,r*1.08,2.04,-.83-o*.29,.16,1.02+o*.16,.16,zc,new ln(.5,.5,1,12)).rotation.x=-.19,e(r*1.08,2.546+o*.08,-.925-o*.305,.154,.052,.154,Rt)}for(let o=0;o<3;o++){const a=new Ol;a.moveTo(0,0),a.bezierCurveTo(.65,.47,.86,.04,1.6,.67),a.quadraticCurveTo(1.35,.27,1.18,.24),a.bezierCurveTo(1.96,.21,2.08,.61,3.46,.44),a.bezierCurveTo(2.42,.48,2.44,-.13,1.73,.02),a.quadraticCurveTo(2.06,-.17,2.52,-.23),a.bezierCurveTo(1.62,-.52,.89,-.21,0,0);const c=U(n,r*(1.105+.009*o),1.69,1.77,1-.21*o,.84-.23*o,1,[15017241,16741386,16764985][o],new qf(a));c.rotation.y=Math.PI/2,c.material=c.material.clone(),c.material.side=zn}}}}const Jo=new D;function ri(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Jo.copy(t),Jo[i]=0,Jo.normalize();const l=.5*o/(o+a),h=1-Jo.angleTo(n)/c;return Math.sign(Jo[e])===1?h*l:a/(o+a)+l+l*(1-h)}class sh extends Vs{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new D,l=new D,h=new D(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new D,p=.5/o;for(let m=0,M=0;m<u.length;m+=3,M+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/g)){case 0:_.set(1,0,0),f[M+0]=ri(_,l,"z","y",r,i),f[M+1]=1-ri(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),f[M+0]=1-ri(_,l,"z","y",r,i),f[M+1]=1-ri(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),f[M+0]=1-ri(_,l,"x","z",r,t),f[M+1]=ri(_,l,"z","x",r,i);break;case 3:_.set(0,-1,0),f[M+0]=1-ri(_,l,"x","z",r,t),f[M+1]=1-ri(_,l,"z","x",r,i);break;case 4:_.set(0,0,1),f[M+0]=1-ri(_,l,"x","y",r,t),f[M+1]=1-ri(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),f[M+0]=ri(_,l,"x","y",r,t),f[M+1]=1-ri(_,l,"y","x",r,e);break}}static fromJSON(t){return new sh(t.width,t.height,t.depth,t.segments,t.radius)}}const _e=new sh(1,1,1,2,.14),Qi=new ln(.5,.5,1,24),an=11977164;function Ve(n,t=0,e=0,i=0){const s=new ee;return n.add(s),s.position.set(t,e,i),s}const yt=Ve(qt),hr=2109510,Re=Ve(yt,0,.92,0);U(Re,0,.34,0,.51,.66,.31,hr,_e);U(Re,0,.48,0,.53,.15,.33,oe,_e);U(Re,0,.86,0,.41,.45,.43,at,_e);U(Re,0,.86,.077,.425,.19,.39,Rt,_e);U(Re,0,.88,0,.093,.45,.45,oe,_e);Xt(Re,"MW",0,.29,-.16,.33,.13,G);const dd=[-1,1].map(n=>{const t=Ve(Re,n*.33,.56),e=Ve(yt,n*.145,.94),i=Ve(e,0,-.415);return U(t,0,-.18,0,.16,.43,.21,oe,_e),U(t,0,-.49,.07,.155,.31,.17,hr,_e).rotation.x=-.42,U(t,0,-.65,.15,.17,.18,.18,Rt,_e),U(e,0,-.2,0,.22,.46,.25,hr,_e),U(i,0,-.2,0,.2,.44,.215,hr,_e),U(i,0,-.43,.05,.22,.16,.34,Rt,_e),{arm:t,leg:e,knee:i,s:n}});function j1(n,t){Re.position.y=.92+Math.abs(Math.sin(n))*.05*t;for(const{arm:e,leg:i,knee:s,s:r}of dd)e.rotation.x=r*Math.sin(n)*.6*t,i.rotation.x=-e.rotation.x,s.rotation.x=Math.max(0,-r*Math.cos(n))*.85*t}const mi=new Si(.5,16,12),df=new Gn(.5,1,16);function pd(n,t,e,i,s,r){const o=e>0,a=Ve(qt,t,0,e),c=Ve(a),l=[],h=o?0:G,u=o?.88:.41,d=o?1.54:1.39,f=o?1.4:.91,g=o?1.49:.53;a.rotation.order="YXZ",a.rotation.y=h;const _=new vn({color:i,roughness:.24,metalness:.31}),p=(x,S,A,C,R,y,b=i)=>{const L=U(c,x,g+S,A,C,R,y,b,_e);return b===i&&(L.material=_),L};for(const x of[-1,1])p(x*1.14,.47,.86,.27,.15,.25,an),p(x*1.14,.47,.735,.216,.12,.04,je),p(x*.82,.04,-2.283,.39,.17,.08,16722234),p(x*.82,.082,-2.33,.33,.041,.018,16755840),p(x*.67,-.23,-2.26,.24,.15,.31,an);p(0,-.21,0,1.9,.32,4.36,Rt),p(0,.1,0,2.1,o?.72:.51,4.54);const m=[2,4,5,6,7,9,10,11,13,19].includes(r);if([2,4,5,9,13,19].includes(r)){const x=r===4?1.12:r===5?1.82:1.55,S=o?1.58:r===2?.82:1.17,A=r===4?.22:-.14;U(c,0,g+(o?.48:.31),A,x,S,2.77,je,mi),U(c,0,g+(o?.48:.31),A-.25,x+.04,S+.06,2.38,i,mi);for(const C of[-1,1])U(c,C*.92,g+.19,1.42,.51,o?.98:.71,1.97,i,mi),p(C*1.04,.22,-.43,.17,.42,1.37,s).rotation.x=.17}if(r===10||r===6){const x=_e.clone(),S=x.attributes.position;for(let A=0;A<S.count;A++){const C=S.getY(A)+.5;S.setX(A,S.getX(A)*(1-C*.23)),S.setZ(A,S.getZ(A)*(1-C*.52)-C*.085)}x.computeVertexNormals(),U(c,0,g+.66,r===6?-.78:-.15,1.94,r===6?1.05:.63,r===6?1.65:2.86,je,x),p(0,r===6?1.18:.97,r===6?-.94:-.39,1.56,.11,r===6?.87:1.45,s)}m||(p(0,.49,-.22,1.83,o?.88:r===2?.51:.66,2.13,je),p(0,o?.97:r===2?.77:.84,-.29,1.86,.13,1.94)),p(0,.05,2.27,1.15,.29,.12,Rt),p(0,-.19,2.29,2.08,.14,.15,pt);for(const x of[-1,1]){p(.76*x,.11,2.27,.45,.18,.09,16776144).material.emissive.setHex(16772533),p(.69*x,.08,-2.27,.63,.17,.1,15209250).material.emissive.setHex(10160136),p(.24*x,o?.47:.36,1.52,.23,.04,1.36,s),p(x*1.05,.08,0,.05,.13,4.12,s),m||(p(x*.87,.58,-1.15,.15,o?.8:.51,.19),p(x*.86,.55,.72,.11,o?.84:.46,.14).rotation.x=-.27),p(x,.48,.42,.3,.11,.21,Rt),p(.6*x,-.22,-2.32,.19,.19,.31,an),o?(p(.9*x,.56,-1.48,.18,1.22,.19,an),p(.9*x,1.14,-1.48,.2,.08,.2,Rt),p(.76*x,-.46,0,.16,.15,3.8,s)):(p(.73*x,.55,-1.91,.1,r===2?.84:.55,.12,pt),p(x*1.05,-.16,0,.14,.09,4,s));for(const S of[-1,1]){let A=function(R,y,b,L){U(C,x*R,0,0,y,b,y,L,Qi).rotation.z=G/2};const C=Ve(a,x*f,u,S*d);l.push(C),A(0,1.93*u,o?.86:.39,Rt),A(o?.44:.2,u*1.15,.045,pt),A(o?.47:.23,u*.92,.05,s),A(o?.5:.26,u*.52,.06,Rt);for(let R=0;R<20;R++){const y=R*G/10;o&&U(C,0,u*.95*Math.cos(y),u*.95*Math.sin(y),.92,.1,.18,2303275).rotation.set(y,.24*(R%2?1:-1),0),R%4===0&&(U(C,(o?.54:.3)*x,.33*u*Math.cos(y),.33*u*Math.sin(y),.04,u*.34,.08,an).rotation.x=y)}ke(C),o&&(p(x*.78,-.52,S*d,.21,.9,.21,s).rotation.z=x*.35,p(x,-.56,S*.86,.13,.12,1.9,an).rotation.x=S*.31)}o&&p(0,u-g,x*d,2.9,.22,.22,pt)}if(o||p(0,r===2?.98:.8,-1.95,2.42,.09,.46,s),r===3&&p(0,.46,1.25,.78,.28,.7,Rt),r===1)for(let x=-2;x<=2;x++)p(x*.32,1.16,.46,.26,.23,.19,16776144);const M=(x,S,A,C,R,y=0)=>{U(c,x,g+S,A,C*.39,C,C*.39,R,df).rotation.z=y},v=(x,S,A,C)=>{for(const[R,y,b]of[[0,1,pt],[-.65,.85,an],[-.71,.66,s],[-.77,.38,at]]){const L=U(c,x,g+S,A+R*C,C*y,R===0?1.32*C:.1,C*y,b,Qi);L.rotation.x=G/2}};for(const x of[-1,1])switch(r){case 0:p(x*.94,.75,-1.34,.14,1.3,.16,Rt).rotation.x=.55,p(x*.8,.58,-1.84,.22,.35,.85,Rt);break;case 1:for(let S=0;S<4;S++)M(x*.98,.73,-1.8+S*.35,.7,s,-x*.55);break;case 2:p(x*1.04,.81,-1.86,.11,.62,.7,s).rotation.z=-x*.32;break;case 3:for(let S=0;S<3;S++)p(x*1.09,.22,-.92+S*.22,.12,.43,.09,Rt).rotation.x=-.44;break;case 4:v(x*1.08,.54,-1.54,.9),p(x*1.19,.97,-1.8,.1,1.06,.86,s).rotation.z=-x*.33;break;case 5:p(x*1.21,.42,-.57,.92,.16,2.38,s).rotation.set(.21,-x*.35,x*.28),p(x*.67,.51,1.72,.44,.16,1.55).rotation.x=.19;break;case 6:for(let S=0;S<4;S++)p(x*(.55+S*.12),.76,.98+S*.27,.17,.94,.18,an).rotation.z=-x*.5;p(x*1.13,.09,-.13,.2,.24,1.74,an);break;case 7:U(c,x*.67,g+.25,-1.56,1.24,1.34,1.6,s,mi),v(x*.7,.32,-1.99,.53);break;case 8:for(let S=0;S<2;S++)p(x*(.2+S*.4),.46,2.18,.35,.36,.25,16776144);p(x*.91,1.06,0,.09,.13,2.05,an);break;case 9:for(let S=0;S<6;S++)M(x*.87,.53,-2+S*.38,.86-S*.07,s,-x*.85);break;case 10:for(let S=0;S<6;S++)p(x*1.09,.13,-1.08+S*.38,.12,.49,.15,s).rotation.x=.54;v(x*.84,.47,-1.79,.54);break;case 11:U(c,x*.5,g+.7,-.53,.1,.1,.1,an,new Jn(3.9,.7,6,20)),p(x*.52,.49,-.13,.59,.65,.3,Rt);break;case 12:p(x*1.08,1.06,.2,.96,.29,.37,at).rotation.z=x*.31,M(x*1.55,1.57,.2,1.05,at,-x*.28),p(x*.83,.14,2.43,.22,.87,.19,pt);break;case 13:for(let S=0;S<7;S++)M(x*1.05,.05,-.27+S*.36,.41,at,G);p(x*1.05,.43,1.58,.18,.21,.56,Rt).rotation.x=.33,p(x*1.29,.53,-1.74,1.04,.11,.95,s).rotation.y=-x*.58;break;case 14:p(x*.59,1.25,.25,.83,.3,.43,x>0?2124799:16719904);for(let S=0;S<6;S++)p(x*1.05,.81,-2+S*.19,.12,.86,.06,an);break;case 15:p(x*1.14,.28,2.25,.47,.54,.97,s).rotation.y=x*.39,M(x*.98,.36,2.73,.63,at,G);break;case 16:for(let S=0;S<4;S++)M(x*.68,1.03,-2+S*.29,1.5-S*.24,S%2?at:s,x*.31);break;case 17:p(x*.94,1.21,-.5,.1,.24,2.36,pt),p(x*.55,1.41,-.39,.83,.41,1.1,s),p(x*.91,.38,2.37,.17,1.16,.19,pt);break;case 18:for(let S=0;S<3;S++)p(x*.86,1.29,-1.67+S*.51,.17,1.61,.39,s).rotation.set(-.37,0,-x*.58);break;case 19:v(x*.89,1,-1.76,1.14),p(x*.89,.98,-.84,.49,.53,.9,pt)}switch(r){case 0:p(0,1.25,-1.05,2,.14,.15,Rt);break;case 3:p(0,.69,1.26,.83,.25,.53,an);break;case 6:p(0,.63,1.37,1,.57,1.2,Rt);break;case 7:U(c,0,g+.56,.15,1.91,1.58,2.3,je,mi);break;case 8:p(0,.99,-.07,1.23,.22,.68,s);break;case 9:for(let x=0;x<5;x++)M(0,1.12,-1+x*.35,1-x*.12,s);break;case 10:p(0,.41,1.44,1.97,.1,1.46,Rt).rotation.x=.13;break;case 11:p(0,.54,.68,1.85,.46,.12,je).rotation.x=-.35;break;case 12:p(0,.26,2.48,1.79,.17,.15,pt);break;case 13:M(0,1.52,-.65,1.51,s);break;case 14:p(0,.81,-1.57,2.06,1.08,1.4),p(0,1.44,-1.52,1.95,.16,1.54,at);break;case 15:for(let x=0;x<8;x++)p(0,.56+x*.29,-1.83-.46*Math.sin(x*.72),.39,.47,.47,x%2?s:Rt);M(0,2.39,-1.13,.94,s,G);break;case 16:p(0,.09,2.54,2.95,.89,.23,an).rotation.x=-.35;break;case 17:p(0,1.13,-.51,2.04,.14,2.42,pt);break;case 18:for(let x=0;x<3;x++)p(0,.49,1+x*.48,2.1,.07,.22,s);break;case 19:v(0,1.46,-1.63,.93)}if(r===28||r===29)Oy(c,r===28);else if(r>=20){for(const x of[-1,1])p(x*.83,1.22,-1.7,.1,.76,1,s).rotation.x=.4,r%2?v(x*.66,1,-1.9,.45):p(x*.97,.72,.26,.23,.19,3.8,s);r%4<2&&p(0,1.61,-1.85,2.4,.13,.65,s)}return Xt(c,n,0,g+.1,-2.29,.71,.18,G),ke(c),{name:n,root:a,wheels:l,yaw:h,truck:o,r:u,radius:o?2.36:2.08,home:new D(t,0,e)}}const K1=[["TITAN",oe,Rt,25],["VORTEX",5846476,12648248,28],["PULSE",314843,16722032,40],["FURY",13506858,at,35],["JETSTREAM",3162589,16751127,44],["MANTA",51603,5514924,41],["HELLFIRE",16728112,16763682,38],["BUBBLE GUM",16737468,4520444,34],["DUST DEVIL",16759314,Rt,36],["DRAGON",3521381,16735010,39],["LASER",2630213,1370874,43],["SUNSET",14762370,16758304,37],["EL TORO",11148578,16758308,27],["REEF",1472718,8579836,29],["RESCUE",15738409,at,26],["SKORPION",3352128,16726173,28],["FROST",6327020,9175030,24],["SAFARI",3567686,16759848,27],["HORNET",16759817,Rt,30],["NOVA",6764252,4716287,32],["BISON",9983028,16763715,31],["VIPER",3305808,12451638,30],["TUNDRA",12904191,3373021,30],["RAVEN",3223628,15479791,33],["ORBIT",13465583,2293502,42],["BLITZ",16627734,2173235,46],["CORAL",15353661,16764330,38],["GECKO",6016309,862517,41],["PRISMA",16774655,16731054,29],["KRALLENKÖNIG",2169649,16735e3,30]],Co=K1.map(([n,t,e,i],s)=>{const r=s<2||s>=12&&s<24||s===28||s===29,o=pd(n,s===1||s===3?-6:6,r?6:-6,t,e,s);return s>=4&&o.root.removeFromParent(),{...o,max:i,color:t,accent:e}}),Ni=Co.slice(0,4),pl=document.createElement("canvas");pl.width=pl.height=128;const md=pl.getContext("2d"),rh=md.createRadialGradient(64,64,5,64,64,64);rh.addColorStop(0,"#000c");rh.addColorStop(.6,"#0008");rh.addColorStop(1,"#0000");md.fillStyle=rh;md.fillRect(0,0,128,128);const J1=new un({map:new Rr(pl),transparent:!0,depthWrite:!1});for(const n of[yt,...Co.map(t=>t.root)]){const t=new ue(new ei(n===yt?1.4:5,n===yt?1:6.4),J1);t.rotation.x=-G/2,t.position.y=n===yt?.022:.08,n.add(t)}function ra(n){j1(0,0);for(const{arm:t,leg:e,knee:i,s}of dd)e.position.x=s*(n?.31:.145),e.rotation.z=n?s*.38:0,e.rotation.x=n?-.75:0,i.rotation.x=n?1:0,t.rotation.x=n?-.84:0}function Q1(n,t,e,i,s,r){const o=Ve(qt,29+6*[0,1,3,2][n],0,-2.25),a=Ve(o),c=Ve(a,0,1.47,.53),l=16234291,h=2630187,u=6107166,d=new vn({color:e,roughness:.84,metalness:0}),f=(v,x,S,A,C,R,y,b)=>{const L=U(v,x,S,A,C,R,y,b,mi);return b===e&&(L.material=d),L};f(a,0,1.31,0,.84,.83,1.99,e),f(a,0,1.35,-.61,.85,.85,.91,e),f(a,0,1.56,0,.94,.46,.91,s),U(a,0,1.77,0,.72,.15,.62,u,_e),f(c,0,.33,.28,.52,1.32,.66,e).rotation.x=.49,f(c,0,.85,.58,.47,.52,.67,e),f(c,0,.72,.84,.37,.38,.72,e).rotation.x=.48,f(c,0,.58,1.1,.39,.33,.34,n?15318999:5515808),f(c,0,.64,1,.415,.375,.095,u).rotation.x=.4,(n===1||n===2)&&(U(c,0,1.28,.92,.17,.73,.17,l,df).rotation.x=.52);for(let v=0;v<8;v++){const x=n?[i,s,r,16777215,r,s,i,r][v]:i;f(c,0,.15+v*.114,-.12+v*.071,.29,.45,.21,x).rotation.x=.28,f(a,(v%3-1)*.063,1.48-v*.12,-1-v*.047,.23,.49,.25,x).rotation.x=.32}const g=[],_=[];for(const v of[-1,1]){U(c,v*.15,1.17,.49,.15,.33,.15,e,df).rotation.z=-v*.18;for(let x=0;x<4;x++){const S=[i,s,r,at][x];n?(f(c,v*.16,.18+x*.22,-.06+x*.098,.19,.53,.31,S).rotation.x=.44,U(a,v*.399,1.46,-.57-x*.084,.045,.12,.12,S,_e).rotation.x=.785):t==="Flocke"&&f(a,v*.378,1.4+x%2*.1,-.38-x*.13,.09,.15,.13,i)}f(c,v*.207,.907,.74,.087,.11,.11,Rt),f(c,v*.227,.924,.782,.028,.032,.03,at),f(c,v*.166,1.155,.548,.067,.135,.041,13142390),f(c,v*.113,.61,1.231,.055,.06,.053,h);for(const x of[-1,1]){const S=Ve(o,v*.245,1.35,x*.615),A=Ve(S,0,-.64,0);f(S,0,-.22,0,.31,.89,x<0?.46:.34,e),f(A,0,-.28,0,.155,.74,.18,e),f(A,0,-.49,0,.17,.25,.19,at),U(A,0,-.615,.035,.194,.17,.26,h,_e),g.push({leg:S,shin:A,s:v,t:x})}if(n>=2){const x=Ve(a,v*.35,1.55,.28);for(let S=0;S<10;S++){const A=f(x,v*(.42+.157*S),.03*S,-.56+S*.085,.44,.17,1.55-S*.045,[i,s,r,at,s][S%5]);A.rotation.y=-v*(.12+S*.088)}f(x,v*.87,.17,.09,1.8,.33,.64,i).rotation.z=v*.16,ke(x),_.push({wing:x,s:v})}}ke(c),ke(a);const p=new ue(new ei(2.2,3.2),J1);p.rotation.x=-G/2,p.position.y=.065,o.add(p);let m=0;function M(v,x,S){m+=v*(S?6:3+x*9),p.visible=!S,a.position.y=S?.065*Math.sin(m):.06*x*Math.abs(Math.sin(m)),c.rotation.x=.075*Math.cos(m)*x;for(const{leg:A,shin:C,s:R,t:y}of g){const b=Math.sin(m)*R*y;A.rotation.x=S?.4:.52*x*b,C.rotation.x=S?.62:Math.max(0,Math.cos(m)*R*y)*x*.67}for(const{wing:A,s:C}of _)A.scale.x=S?1:.48,A.rotation.z=C*(S?.56*Math.sin(m):.3),A.rotation.y=C*(S?0:1.26)}return M(0,0,!1),{name:t,root:o,animate:M,head:c,home:o.position.clone(),yaw:0,radius:1.49,canFly:n>=2}}const By=[[0,"Karamell",12081961,4334377,15642195,16774352],[1,"Regenbogen",16775418,16721547,320506,16762402],[2,"Sternenwind",14281471,7823839,839660,16743111],[0,"Flocke",15656660,9071956,14591304,16777215],[0,"Mitternacht",2697280,1381925,7821720,13283839],[1,"Zuckerwatte",16750538,10367743,16775027,6750199],[1,"Meeresglanz",5237207,1334015,15547326,12975941],[1,"Sonnenfunke",16764230,16727334,16397749,7548415],[2,"Mondlicht",5849783,2748159,16735219,16770409],[2,"Morgenrot",16743796,16768563,15344782,9718781],[3,"Wolkenweiß",16776954,16107092,16772533,11460607],[3,"Gewitter",3290961,10520314,5676031,14011647],[3,"Koralle",16757147,11870296,16741972,16771714]],ml=By.map(([n,t,e,i,s,r],o)=>{const a=Q1(n,t,e,i,s,r);return o>=3&&a.root.removeFromParent(),{...a,index:n,color:e,accent:i}}),ky=[...ml.slice(0,3),ml[10]];qt.add(ml[10].root);function $c(n,t,e,i){const s=new ee,r=Ve(s),o=Ve(s,0,2.88,0),a=Ve(s,.18,1.9,-3.56),c=(h,u,d,f,g,_,p=t)=>U(r,h,u,d,f,g,_,p,_e);s.position.set(-29,0,-5),U(r,0,1.41,.4,2.04,1.93,3.8,t,mi),U(r,0,1.56,1,1.98,1.6,2.84,je,mi),c(0,1.51,-1.96,.28,.33,3.42).rotation.x=.13,c(0,1.99,-3.48,.15,1.4,.58,e).rotation.x=-.25,c(0,1.64,-3,1.9,.12,.43,e),c(0,2.47,-.15,1.02,.37,1.92),c(0,2.66,0,.19,.52,.19,pt),c(0,1.66,2.29,.062,1.12,.08,pt).rotation.x=-.36,c(0,.84,1.81,.39,.2,.29,at);for(const h of[-1,1]){c(h*.67,1.57,1.98,.061,1.12,.08,pt).rotation.x=-.26,c(h*1.013,1.29,-.08,.054,.064,.24,an),c(h*.514,2.46,-.57,.045,.24,.71,pt);for(let u=0;u<4;u++)c(h*.542,2.46,-.8+u*.15,.028,.19,.04,an).rotation.x=.32;c(h*.92,1.69,-3,.12,.1,.24,h<0?16728116:3470483),c(h*.152,1.66,-3.39,.025,.13,.38,at).rotation.x=-.25,c(h*.92,.11,.31,.11,.16,3.14,pt),c(h*.92,.21,1.92,.11,.16,.51,pt).rotation.x=-.42;for(const u of[-1,1])c(h*.76,.45,.28+u*.83,.09,.91,.11,pt).rotation.z=h*.48;c(h*.946,1.42,.19,.09,1.08,1.24),c(h*.99,1.63,.19,.07,.56,.98,je),c(h*1.01,1.14,.24,.055,.15,1.26,e),i===0?(c(h*1.08,1,-.38,.05,.54,.17,at),c(h*1.08,1,-.38,.05,.17,.54,at)):i===1?(c(h*1.13,.97,-.38,1.15,.12,.66,e).rotation.z=h*.28,U(r,h*1.33,1.19,-.4,.52,.56,1.8,t,mi)):(U(r,h*.93,.24,.36,.53,.52,3.44,e,mi),c(h*.51,2.42,-.45,.42,.48,1.68,pt))}for(let h=0;h<3+i;h++){const u=Ve(o);u.rotation.y=h*2*G/(3+i),U(u,1.56,0,0,3.09,.045,.18,Rt),U(u,2.73,0,0,.066,.053,.188,at),U(u,3,0,0,.27,.055,.19,e)}for(let h=0;h<2;h++)U(a,0,0,0,.06,1.36,.1,Rt).rotation.x=h*G/2;c(0,2.58,-3.35,.17,.12,.36,at).rotation.x=-.25,c(0,1.62,-1.43,.68,.26,.12,pt);for(const h of[-1,1])c(h*.22,1.62,-1.51,.19,.16,.08,16729648),c(h*.146,1.65,-2.62,.02,.16,.27,e).rotation.x=.13;ke(r);function l(h,u,d){o.rotation.y+=h*(d?33:5),a.rotation.x+=h*(d?53:8)}return{root:s,home:s.position.clone(),yaw:0,name:n,color:t,accent:e,index:4,canFly:!0,radius:3.72,animate:l}}const tm=[$c("Lifeguard",15348518,at,0),$c("Falke",2109264,3996916,1),$c("Seestern",16756001,1663660,2)],fs=$c("Bundeswehr · Adler",5793855,2700073,1);fs.root.position.set(-336,0,-300);fs.yaw=fs.root.rotation.y=G/2;fs.home.copy(fs.root.position);jc(fs.root,1.05,1.56,-.22);qt.add(fs.root);const Mr=[...ky,tm[0],fs];qt.add(Mr[4].root);function Hy(n){const[t,e,i]=K1[[12,14,18][n]];return pd(t,6,6,e,i,[12,14,18][n])}function Fi(n){const t=n;return t.material=t.material.clone(),t.material.color}const oh=[Fi(Re.children[0])],em=[],Vy=Fi(Re.children[1]);for(const{arm:n,leg:t,knee:e}of dd)oh.push(Fi(n.children[0]),Fi(n.children[1])),em.push(Fi(t.children[1]),Fi(e.children[0]));for(const n of Re.children.slice(2,5))n.visible=!1;U(Re,0,.86,0,.43,.45,.44,16039054,_e);U(Re,0,.775,.222,.086,.016,.012,8731690,_e);for(const n of[-1,1])U(Re,n*.219,.844,0,.065,.114,.095,16039054,_e),U(Re,n*.092,.93,.221,.079,.016,.018,6831921,_e).rotation.z=.085*n,U(Re,n*.17,.326,-.158,.032,.5,.026,1518403,_e);U(Re,0,.308,-.175,.273,.236,.05,1321018,_e);Xt(Re,"MW",0,.31,-.207,.236,.087,G);const gd=[];function gl(n,t,e,i,s,r){const o=U(Re,n,t,e,i,s,r,Rt,_e);return gd.push(Fi(o)),o}const Gy=gl(0,1.04,0,.47,.16,.48),ip=gl(0,.92,-.19,.47,.34,.17),Wy=[-1,1].map(n=>{U(Re,n*.092,.86,.22,.043,.063,.023,Rt,_e),U(Re,n*.087,.877,.234,.012,.014,.006,at);const t=gl(n*.275,.77,-.085,.14,.53,.18);t.rotation.z=n*.16;const e=gl(n*.204,.935,.111,.071,.18,.16),i=U(Re,n*.25,.965,-.085,.15,.07,.19,oe,_e);return{braid:t,bang:e,tie:i}}),nm=U(Re,0,1.112,0,.521,.183,.522,hr,_e),im=U(Re,0,1.054,.285,.526,.055,.26,hr,_e),pf=U(Re,0,.615,-.117,.6,.24,.42,hr,_e),Xy=U(Re,0,1.128,.261,.125,.076,.013,at,_e),qy=[-1,1].map(n=>U(Re,n*.075,.457,.175,.017,.19,.02,at));oh.push(...[nm,im,pf].map(Fi));function Yy(n,t,e,i,s){sm.forEach((r,o)=>r.visible=e===4+o),rm.forEach((r,o)=>r.visible=s===3+o),oh.forEach(r=>r.setHex(i)),gd.forEach(r=>r.setHex(t)),em.forEach(r=>r.setHex(s===2?i:2571349)),Vy.setHex(s===1?i:s===2?at:oe),nm.visible=im.visible=Xy.visible=e===0,pf.visible=s===1,qy.forEach(r=>r.visible=pf.visible),ip.scale.y=e===1?.73:.34,ip.position.y=e===1?.72:.92,Gy.scale.x=n?.5:.47;for(const{braid:r,bang:o,tie:a}of Wy)r.visible=a.visible=e===2,o.scale.y=e===1?.64:n?.36:.15,o.position.y=1.02-o.scale.y/2,o.position.x=Math.sign(o.position.x)*(n?.229:.205)}function _d(n,t,e,i,s){const r=pd(n,t,e,i,at,s);return r.yaw=r.root.rotation.y=0,{...r,color:i,accent:at,max:38}}const Zy=_d("FLASH",450,-334,16738343,24),Os=_d("Polizei",-39,-198,1205716,3),yi=_d("Feuerwehr",-26,-198,15020075,2),wi=6123848,di=3424305,iu=10851431;function jc(n,t,e,i){for(const s of[-1,1]){for(const[r,o,a]of[[0,.21,at],[.014,.125,Rt]])U(n,s*(t+r),e,i,.025,o,.61,a),U(n,s*(t+r),e,i,.025,.61,o,a);[Rt,15218990,16763689].forEach((r,o)=>U(n,s*t,e+.1-o*.1,i-.65,.035,.1,.45,r))}}function su(n,t,e,i){const s=Ve(qt,e,0,i),r=Ve(s),o=[];s.userData.army=!0,s.rotation.y=G/2;const a=n===0,c=n===2,l=a?.43:c?.61:.52,h=(f,g,_,p,m,M,v=wi)=>U(r,f,g,_,p,m,M,v,_e),u=a?2:c?2.12:1.55,d=a?1.38:c?1.23:1;for(const f of[-1,1]){for(const g of[-1,1]){const _=Ve(s,f*d,l,g*u);o.push(_);for(const[p,m,M,v]of[[0,2*l,.55,Rt],[.29,l*1.35,.1,wi],[.35,l*.61,.07,di]])U(_,f*p,0,0,m,M,m,v,Qi).rotation.z=G/2;if(!a)for(let p=0;p<14;p++){const m=p*G/7;U(_,0,l*Math.cos(m),l*Math.sin(m),.58,.075,.13,pt).rotation.x=m}ke(_)}if(h(f*.84,1,a?2.71:c?2.99:2.26,.39,.2,.13,16774333),h(f*.88,1,a?-2.71:c?-3:-2.26,.26,.17,.1,16725540),a){h(f*d,.5,0,.68,.86,4.7,Rt);for(let g=-3;g<=3;g++)U(r,f*1.69,.49,g*.57,.53,.1,.53,wi,Qi).rotation.z=G/2,U(r,f*1.76,.49,g*.57,.25,.08,.25,di,Qi).rotation.z=G/2;for(let g=-11;g<=11;g++)h(f*d,.092,g*.215,.76,.14,.145,pt);for(let g=-3;g<=3;g++)h(f*1.53,1.06,g*.68,.55,.44,.66,[di,wi,iu,wi][(g+3)%4])}else h(f*d,1.24,c?2.1:1.55,.65,.16,1.42,di),h(f*(d+.17),2.02,c?2.4:1.01,.22,.38,.2,Rt),h(f*d,.75,0,.52,.15,1.52,pt)}if(a){h(0,1.02,0,2.85,.78,5.42),h(0,1.42,-.15,2.82,.38,4.42,di),h(0,1.96,-.24,2.48,.89,2.85).rotation.y=.02,U(r,0,2.48,-.64,1,.22,1,di,Qi),h(0,2.67,-.39,.51,.23,.27,je),h(-.93,2.97,-1.34,.04,1.61,.04,Rt);for(const[f,g,_,p]of[[2.55,.25,3.8,wi],[1.51,.49,1.24,di],[4.26,.4,.6,di],[4.57,.26,.035,Rt]])U(r,0,2,f,g,_,g,p,Qi).rotation.x=G/2;jc(r,1.275,1.99,0);for(let f=0;f<8;f++)h(0,1.435,-1.74-f*.11,1.8,.07,.07,Rt)}else{const f=c?2.57:2.1,g=c?3:2.25;h(0,1.1,0,f,.83,2*g),h(0,.68,g,f+.2,.22,.18,Rt),h(0,1.21,g,.99,.52,.11,Rt);for(let M=-3;M<=3;M++)h(M*.137,1.21,g+.075,.065,.46,.05,wi);const _=c?2.18:1.93,p=c?2:-.38,m=c?1.9:3.26;h(0,_,p,f-.19,c?1.25:.9,m,je),h(0,_+(c?.68:.49),p,f,.2,m+.14);for(const M of[-1,1]){for(const v of[-1,0,1])h(M*(f/2-.07),_,p+v*(m/2-.06),.16,c?1.26:.96,.16);h(M*(f/2-.03),1.31,p,.14,.59,m-.25,di)}if(c){h(0,2.12,-1.03,2.68,1.85,3.85,wi);for(let M=0;M<6;M++)h(0,2.19,-2.81+M*.71,2.75,1.79,.1,di);h(0,2.02,-2.99,2.19,1.67,.09,di),jc(r,1.36,2.18,-.34)}else U(r,0,1.62,-2.26,1.04,.39,1.04,Rt,Qi).rotation.x=G/2,U(r,0,1.62,-2.47,.65,.08,.65,wi,Qi).rotation.x=G/2,h(0,2.51,-.61,1.92,.1,2.25,pt),h(0,2.71,-.89,1.54,.35,1.41,iu),jc(r,1.1,1.25,.28)}return ke(r),{name:t,root:s,wheels:o,yaw:G/2,truck:a||c,r:l,radius:a||c?3.14:2.38,home:s.position.clone(),color:wi,accent:iu,max:a?17:c?25:37}}const $y=[su(0,"Panzer",-306,-243),su(1,"Geländewagen",-306,-255),su(2,"Transport-LKW",-306,-231)],za=[Zy,Os,yi,...$y];for(const n of[yi,Os]){const t=n.root,e=n===yi;if(e){U(t,0,1.72,-.67,2.1,1.95,2.96,13182504);for(const i of[-1,1]){U(t,i*1.06,1.7,-.7,.06,1.46,2.44,an);for(let s=0;s<7;s++)U(t,i*1.1,1.1+s*.2,-.7,.04,.034,2.4,pt);U(t,i*.4,2.8,-.25,.1,.1,3.8,at)}for(let i=0;i<11;i++)U(t,0,2.8,-2+i*.34,.8,.08,.08,at);U(t,0,1.77,1.26,2,1.62,1.03,15546927),U(t,0,2.05,1.8,1.9,.8,.08,je)}for(const i of[-1,1]){U(t,i*1.12,1,0,.05,.38,3.7,e?16771584:at),Xt(t,e?"112":"POLIZEI",i*1.16,1.05,0,1.76,.36,i*G/2);const s=U(t,i*.58,e?2.83:1.88,e?1.26:0,.74,.3,.44,2255850);s.name=i===1?"right":"left",s.material=new un({color:2112175})}}const xd=Ve(qt),ga=new Map,jy=new sh(1,1,1,1,.13);function ru(n,t,e,i,s,r){const o=Co[n].root;o.updateMatrixWorld(!0);const a=new pe().makeRotationY(s).scale(new D(r,r,r)).setPosition(t,e,i).multiply(o.matrixWorld.clone().invert());o.traverseVisible(c=>{if(!(c instanceof ue)||c.material.map||!c.material.color)return;const l=c.geometry===_e?jy:c.geometry;ga.has(l)||ga.set(l,[]);const h=a.clone().multiply(c.matrixWorld);for(let u=0;u<(c instanceof ki?c.count:1);u++){const d=new pe;c instanceof ki&&c.getMatrixAt(u,d),ga.get(l).push([h.clone().multiply(d),c.material.color])}})}let Ky=0;for(const n of[-1,1])for(let t=-2;t<=2;t++)ru([2,4,28,9,6,5,7,29,8,11][Ky++],n*13.35,20.23,t*4.65,-n*1.35,.68),ru(15+t+(n>0?5:0),t*4.5,20.25,n*13.5,n>0?G:0,.56),ru([3,24,10,25,26][t+2],t*4.5,22.7,n*16.65,(n>0?G:0)+.25,.56);const Jy=new vn({roughness:.29,metalness:.28});for(const[n,t]of ga){const e=new ki(n,Jy,t.length);t.forEach(([i,s],r)=>{e.setMatrixAt(r,i),e.setColorAt(r,s)}),xd.add(e)}ga.clear();function Qy(n){xd.visible=n.y>8&&Math.hypot(n.x,n.z)<100}xd.visible=!1;const sm=Array.from({length:10},()=>Ve(Re)),rm=Array.from({length:10},()=>Ve(Re));function vi(n,t,e,i,s,r,o,a=0){const c=U(sm[n],t,e,i,s,r,o,Rt,mi);gd.push(Fi(c)),c.rotation.z=a}vi(0,0,1.22,-.09,.36,.33,.36);vi(1,0,1.09,-.29,.21,.23,.22);vi(1,0,.81,-.32,.19,.59,.19,-.22);for(let n=0;n<7;n++){const t=n*G/6;vi(2,.258*Math.cos(t),.97+.19*Math.sin(t),.01,.22,.21,.49),vi(3,0,1.15,-.21+n*.07,.134,.21+.08*Math.sin(t),.14),vi(4,.26+.058*Math.sin(n*2),1-n*.081,.05,.15,.16,.17)}vi(5,-.05,1.06,.165,.54,.2,.24,.31);for(const n of[-1,1]){vi(6,n*.23,1.145,-.05,.26,.27,.25),vi(7,n*.231,.869,0,.143,.54,.44);for(let t=0;t<4;t++)vi(8,n*(.055+.06*t),1.1,.08,.113,.28-t*.026,.37,-n*.145*t);for(let t=0;t<5;t++)vi(9,n*(.225+.032*Math.sin(2*t)),.96-.098*t,-.045,.168,.22,.33)}function Je(n,t,e,i,s,r,o,a,c=0){const l=U(rm[n],t,e,i,s,r,o,a??at,_e);a===void 0&&oh.push(Fi(l)),l.rotation.z=c}for(let n=0;n<10;n++)Je(n,0,.343,0,.548,.645,.362);for(const n of[-1,1])Je(0,n*.188,.38,.187,.12,.58,.04,Rt),Je(1,n*.112,.56,.206,.07,.29,.042,at,-n*.9),Je(2,n*.185,.445,.203,.13,.43,.048,16763682),Je(3,n*.263,.563,0,.245,.21,.448,pt,-n*.28),Je(4,n*.15,.36,.197,.16,.17,.04,9659191),Je(5,n*.16,.28,.198,.085,.61,.038,at),Je(6,n*.13,.5,.195,.11,.44,.037,Rt),Je(7,n*.13,.53,.2,.1,.41,.035,1582137,-n*.54),Je(8,n*.218,.06,.02,.22,.39,.39,void 0,n*.26),Je(9,n*.16,.48,.2,.27,.12,.05,oe,n*.48);Je(0,0,.36,.21,.034,.6,.03,an);Je(1,0,.035,0,.59,.21,.392);Je(2,0,.22,.211,.56,.09,.04,at);Je(3,0,.4,.195,.27,.28,.055,3988974,.785);Je(4,0,.649,0,.63,.128,.47,14042155);Je(5,0,.14,.22,.557,.085,.03,Rt);Je(6,0,.253,.22,.42,.31,.045,2505043);Je(7,0,.56,.224,.082,.23,.04,16725044);Je(8,0,.203,0,.579,.088,.4,16764744);Je(9,0,.685,0,.6,.096,.43,1651785);const om=["auto","v8","marine","rotor","pony","whinny","f1"],ah=new Map;let Bn,Cs=0,mf="city",gf="";const _l=document.getElementById("sound");function ch(){const n=document.hidden||!document.getElementById("portal").hidden,t=mf+Cs+n;if(gf!==t){gf=t;for(const[e,i]of ah){const s=!n&&Cs===0&&mf===e?.53:0;i.gain.gain.setTargetAtTime(s,i.gain.context.currentTime,e==="skid"||Cs!==0||n?.035:.48)}}}async function tS(n,t){const e=await fetch("./audio/"+t+".mp3");if(!e.ok)throw Error(t);const i=await n.decodeAudioData(await e.arrayBuffer()),s=n.createBufferSource(),r=n.createGain();r.gain.value=0,s.buffer=i,s.loop=!0,s.connect(r).connect(n.destination),t!=="whinny"&&s.start(),ah.set(t,{source:s,gain:r}),gf="",ch()}function am(){if(!window.AudioContext){_l.hidden=!0;return}if(!Bn){const n=Bn=new AudioContext;for(const t of["city","skid","metal","ride",...om])tS(n,t).catch(()=>{_l.title="Ton konnte nicht vollständig geladen werden"})}Bn.resume().catch(()=>{})}document.addEventListener("visibilitychange",()=>{document.hidden?Bn?.suspend():Bn&&Cs!==2&&Bn.resume().catch(()=>{}),ch()});function eS(n,t,e){ch();const i=ah.get("skid");if(!i)return;const s=i.gain.context.currentTime;i.gain.gain.setTargetAtTime(Cs===2||e||document.hidden?0:t*.65,s,.055),i.source.playbackRate.setTargetAtTime(.87+.25*t,s,.08)}let sp=0;function nS(n,t,e,i){if(!Bn)return;const s=Bn.currentTime;for(const r of om){const o=ah.get(r);if(!o)continue;const a=Cs!==2&&!e&&!document.hidden;if(r==="whinny"){if(a&&i&&s>sp){sp=s+12+Math.random()*22;const l=Bn.createBufferSource();l.buffer=o.source.buffer,l.connect(o.gain),l.start()}o.gain.gain.setTargetAtTime(a&&i?.34:0,s,.08);continue}const c=r==="pony"?.52+Math.abs(t)*.062:r==="rotor"?1:.66+Math.min(.94,Math.abs(t)/(r==="f1"?48:33));o.source.playbackRate.setTargetAtTime(c,s,.15),o.gain.gain.setTargetAtTime(a&&n===r&&(r!=="pony"||Math.abs(t)>.45)?.41:0,s,.08)}}const xl=document.getElementById("radio");_l.onclick=()=>xl.hidden=!xl.hidden;["1 · City-Action","2 · Offroad-Metal","3 · Reitmusik","Nur Effekte","Ton aus"].forEach((n,t)=>{const e=document.createElement("button");e.textContent=n,xl.append(e),e.onclick=()=>{Cs=t<3?0:t-2,t<3&&(mf=["city","metal","ride"][t]),xl.hidden=!0,_l.textContent=t<3?"♫ Radio "+(t+1):n,am(),ch()}});let Qo;function cm(n){if(!Bn)return;if(n&&!Qo){const e=Bn.createOscillator(),i=Bn.createGain();i.gain.value=0,e.type="triangle",e.connect(i).connect(Bn.destination),e.start(),Qo={tone:e,level:i}}if(!Qo)return;const t=Bn.currentTime;Qo.tone.frequency.value=Math.floor(t*2)%2?440:585,Qo.level.gain.setTargetAtTime(n&&!document.hidden&&Cs!==2?.18:0,t,.03)}const Bs=n=>document.getElementById(n),Fo=document.createElement("div");Fo.id="response";Fo.innerHTML='<div id="dispatch"></div><button id="beacon">Blaulicht</button><button id="horn">Martinshorn</button><button id="help"></button>';Bs("roadHud").append(Fo);Fo.hidden=!0;const Gs=new ee,ks=new ee,es=new ee,ws=new ee;qt.add(Gs,ws);Gs.add(ks,es);U(ks,0,.7,0,4,1.1,2,15905059);U(ks,.36,1.52,0,2.1,.8,1.78,3490659);U(ks,-1.62,1.56,0,1.14,.12,2,16748050).rotation.z=.88;for(const n of[-1,1])for(const t of[-1,1])U(ks,n*1.35,.46,t*.98,.75,.75,.3,1185830,new ln(.5,.5,1,14).rotateX(Math.PI/2));for(let n=0;n<5;n++)U(ks,n*1.8-3.6,.6,2,.75,1.2,.75,16737587,new Gn(.5,1,10)),U(ks,n*1.8-3.6,.52,2,.47,.21,.47,16777215);for(let n=0;n<17;n++){const t=U(es,Math.sin(n*8)*3,0,Math.cos(n*23)*1.5,1.7,1,1.7,16748312,new Gn(.65,1,7));t.material=new un({color:[16736294,16756244,16768312][n%3]})}for(let n=0;n<40;n++)U(ws,0,0,0,.38,.38,.38,n%3?3788031:11534335,new $a(.5));const lh=new ee;Gs.add(lh);U(lh,0,8,0,2,3,2,16760118,new Gn(.5,1,8).rotateZ(Math.PI));for(let n=0;n<4;n++)Xt(lh,"EINSATZ",Math.sin(n*Math.PI/2)*1.6,10,Math.cos(n*Math.PI/2)*1.6,5.6,1,n*Math.PI/2);let ao,Ps=!1,ur=!1,fo=!1,io=0,_a=!1;const Oa=Gs.position;function iS(){return Gs.visible?[Oa.x,Oa.z]:void 0}function vd(){Gs.visible=ws.visible=!1,Fo.hidden=!0,ao=void 0,Ps=ur=fo=_a=!1,io=0,cm(!1);for(const n of[yi,Os])lm(n,!1)}function lm(n,t){for(const e of["left","right"]){const i=n.root.getObjectByName(e);i.material.color.setHex(t&&performance.now()%440<220==(e==="left")?6486783:1653180),i.scale.y=t?.46:.3}}vd();function sS(n){vd(),ao=n,Ps=!0,Gs.visible=!0;const[t,e]=[[-125,-150],[75,-270],[-175,-350],[125,-430],[25,-110],[175,-550]][Math.floor(Math.random()*6)];Oa.set(t,0,e-5),es.visible=n===yi,ks.visible=!es.visible}Bs("beacon").onclick=()=>Ps=!Ps;Bs("horn").onclick=()=>ur=!ur;Bs("help").onclick=()=>{_a||(fo=!0)};function rS(n,t){const e=n===yi||n===Os;Fo.hidden=!e||t,cm(e&&ur&&!t);for(const i of[yi,Os])lm(i,i===n&&Ps);Bs("beacon").classList.toggle("on",Ps),Bs("horn").classList.toggle("on",ur),e||(Ps=ur=!1,fo=!1,ws.visible=!1)}function oS(n,t,e){if(!ao&&t!==yi&&t!==Os)return;const i=performance.now()/1e3;ws.visible=!1;const s=Bs("dispatch"),r=Bs("help");if(r.hidden=!0,s.textContent=_a?"Einsatz geschafft!":ao?"Anderes Einsatzfahrzeug benötigt":"Freie Fahrt · Aufträge in der Leitstelle",!ao||_a||(lh.position.y=Math.sin(i*3)*.65,es.children.forEach((d,f)=>{d.scale.y=(4+2*Math.sin(f+i*6))*(1-io),d.position.y=d.scale.y/2}),t!==ao))return;const o=t.root.position,a=Oa.x-o.x,c=Oa.z-o.z,l=Math.hypot(a,c),h=["↑","↖","←","↙","↓","↘","→","↗"][Fe.euclideanModulo(Math.round((Math.atan2(a,c)-t.yaw)*4/Math.PI),8)],u=es.visible?"Brand":"Unfall";if(s.textContent=u+" · "+h+" "+Math.round(l)+" m"+(l<19?" · Anhalten":""),l>=19||Math.abs(e)>1){fo=!1;return}r.hidden=!1,r.textContent=fo?Math.floor(io*100)+" %":es.visible?"Wasser marsch!":"Unfallhilfe",fo&&(s.textContent=es.visible?"Lösche Brand …":"Sichere Unfallstelle …",io=Math.min(1,io+n/3),es.visible&&(ws.visible=!0,ws.children.forEach((d,f)=>{const g=(i*1.72+f/40)%1;d.position.set(o.x+a*g,2.9+g*7-g*g*9,o.z+c*g+g*.36*Math.sin(16*i+f))})),io>=1&&(_a=!0,Gs.visible=ws.visible=!1,r.hidden=!0,Ps=ur=!1,s.textContent="Einsatz geschafft!"))}const hm='meta[name="game-version"]',Ba=document.querySelector(hm).content,xa=document.querySelector("#checkUpdate"),um=document.querySelector("#updateNotice"),rp=document.querySelector("#updateText"),vl=document.querySelector("#installUpdate"),Ml=document.querySelector("#later");xa.textContent=Ba+" · Nach Updates suchen";let Kc="",fm="",Jc=0;const po=new URL(location.href),dm=po.searchParams.get("mwUpdate");dm&&(po.searchParams.delete("mwUpdate"),history.replaceState(history.state,"",po));function oa(n,t=!1){if(rp.textContent=n,n.includes("Monster Wheels")){const e=new Image;e.src="./monster-wheels.webp",e.alt="Monster Wheels",e.className="wordmark";const[i,s]=n.split("Monster Wheels");rp.replaceChildren(i,e,s)}um.hidden=!1,vl.hidden=!t,Ml.textContent=t?"Später":"OK"}dm===Ba&&oa("Update installiert · Monster Wheels "+Ba);function aS(n){if(!/^\d+\.\d+\.\d+$/.test(n))return!1;const t=n.split(".").map(Number),e=Ba.split(".").map(Number);return(t[0]-e[0]||t[1]-e[1]||t[2]-e[2])>0}async function Lr(n=!1,t=!1){if(xa.disabled||!n&&(document.hidden||Date.now()-Jc<3e4))return;Jc=Date.now(),xa.disabled=vl.disabled=Ml.disabled=!0,n&&oa(t?"Update wird vorbereitet …":"Suche nach Updates …");const e=new AbortController,i=setTimeout(()=>e.abort(),9e3);try{const s=new URL("./index.html",po);s.searchParams.set("check",String(Jc));const r=await fetch(s,{cache:"no-store",signal:e.signal});if(!r.ok)throw Error();const o=new DOMParser().parseFromString(await r.text(),"text/html"),a=o.querySelector(hm)?.content;if(!a||!/^\d+\.\d+\.\d+$/.test(a))throw Error();if(!aS(a)){n&&oa("Monster Wheels "+Ba+" ist aktuell.");return}if(t&&a===Kc){const c=Array.from(o.querySelectorAll("script[type=module][src],link[rel=stylesheet]"));if(!c.length)throw Error();await Promise.all(c.map(async l=>{const h=new URL(l.getAttribute("src")||l.getAttribute("href"),s);if(h.origin!==location.origin)throw Error();const u=await fetch(h,{signal:e.signal});if(!u.ok||u.headers.get("content-type")?.includes("text/html"))throw Error();await u.arrayBuffer()})),po.searchParams.set("mwUpdate",a),location.replace(po.href);return}Kc=a,(n||a!==fm)&&oa("Update "+a+" verfügbar. Beim Installieren startet das Spiel neu.",!0)}catch{n&&oa("Update gerade nicht erreichbar. Du kannst weiterspielen und es später erneut versuchen.",!!Kc)}finally{clearTimeout(i),xa.disabled=vl.disabled=Ml.disabled=!1}}Ml.onclick=()=>{um.hidden=!0,fm=Kc};xa.onclick=()=>Lr(!0);vl.onclick=()=>Lr(!0,!0);window.addEventListener("online",()=>{Jc=0,Lr()});document.addEventListener("visibilitychange",()=>Lr());window.addEventListener("pageshow",()=>Lr());setInterval(()=>Lr(),6e4);Lr();const ka=1800,zo=new Qe,Ha=new Ln(new Float32Array(ka*12),3).setUsage(Uf),mo=new Ln(new Float32Array(ka*16),4).setUsage(Uf);zo.setAttribute("position",Ha);zo.setAttribute("color",mo);const pm=[];for(let n=0;n<ka*4;n+=4)pm.push(n,n+1,n+2,n+1,n+2,n+3);zo.setIndex(pm);zo.setDrawRange(0,0);const mm=new ue(zo,new un({vertexColors:!0,transparent:!0,side:zn,depthWrite:!1}));mm.frustumCulled=!1;qt.add(mm);let ou=0,Qc=0;const au=[new D,new D];let so=!1,go=0;function Qa(){go=0,so=!1}function cS(n,t,e,i){if(!i||e<6)return Qa(),0;const s=Fe.smoothstep(e,7,23)*t;return go=Fe.damp(go,s,s===0?9:6,n),go*.31}function lS(n,t,e){const i=Math.abs(go);if(i<.12){so=!1;return}const s=Math.cos(t),r=Math.sin(t);so&&Math.hypot(au[0].x-n.x,au[0].z-n.z)>6&&(so=!1);for(let o=0;o<2;o++){const a=e[o*2].position,c=n.x+s*a.x+r*a.z,l=n.z-r*a.x+s*a.z,h=au[o];if(so){const u=Math.hypot(c-h.x,l-h.z);if(u<.16)continue;const d=.16*(l-h.z)/u,f=.16*(h.x-c)/u,g=ou*4;for(let _=0;_<4;_++){const p=_%2?1:-1;Ha.setXYZ(g+_,(_<2?h.x:c)+p*d,.048,(_<2?h.z:l)+p*f),mo.setXYZW(g+_,.009,.009,.012,.12+i*.65)}ou=(ou+1)%ka,Qc=Math.min(Qc+1,ka),zo.setDrawRange(0,Qc*6),Ha.needsUpdate=mo.needsUpdate=!0}h.set(c,0,l)}so=!0}function hS(n,t){let e=0;for(let i=0;i<Qc*4;i+=4){if(!mo.getW(i))continue;const s=Ha.getX(i)-n,r=Ha.getZ(i)-t;if(!(s*s+r*r>10.24)){for(let o=0;o<4;o++)mo.setW(i+o,0);e++}}return e&&(mo.needsUpdate=!0),e}const uS=new Si(1,14,10),cu=new Gn(1,1,6);function Oe(n,t,e,i,s,r,o,a,c=uS){return U(n,t,e,i,s,r,o,a,c)}const va=1316377,op=16772308;function fS(n,t){const e=new ee,i=new ee,s=new ee;e.add(i),i.add(s),qt.add(e);const r=n?[7439507,9018020,5399410][t%3]:[12482880,10310697,12814670][t%3],o=n?13292759:13736543,a=[];if(Oe(i,0,.53,0,.52,.52,n?1.18:.82,r),Oe(i,0,.39,.2,.48,.38,.72,o),n){Oe(i,0,.43,-.82,.35,.32,.78,r),Oe(i,0,.78,.62,.44,.61,.45,r).rotation.x=.36;for(let l=0;l<12;l++){const h=l*2.4;Oe(i,.43*Math.sin(h),.53+.47*Math.cos(h),.55*Math.cos(l*4),.081,.065,.115,5399665)}}s.position.set(0,n?1.12:.94,.77),Oe(s,0,0,0,.42,.4,.46,r),Oe(s,0,-.08,.32,.36,.28,.3,n?o:8406819);for(const l of[-1,1]){if(!n)Oe(s,.26*l,.33,-.12,.112,.14,.08,5648412),Oe(s,.26*l,.35,-.06,.072,.089,.036,14850938),Oe(s,.12*l,-.04,.595,.05,.038,.03,va);else{Oe(s,.125*l,-.093,.51,.167,.137,.135,op);for(let h=0;h<3;h++)Oe(s,.31*l,-.08-h*.046,.58,.24,.009,.012,op).rotation.z=l*(.18-h*.18)}Oe(s,.296*l,.092,.298,.078,.082,.077,va),Oe(s,.299*l,.12,.362,.024,.024,.019,16777215);for(const h of[-1,1]){const u=n?Oe(e,l*(h===1?.59:.17),.16,h===1?.22:-1.55,.18,.09,.46,r):Oe(e,l*.305,.245,h*.48,.139,.275,.14,6501400);u.rotation.y=l*(n?-.55:.04),a.push(u)}}n&&Oe(s,0,.013,.62,.092,.066,.059,va),ke(s),ke(i);const c=(n?1.07:.96)*(t%4===2?.76:1);return e.scale.setScalar(c),{group:e,body:i,head:s,limbs:a,seal:n}}function dS(){const n=new ee,t=new ee;qt.add(n),n.add(t),t.position.z=-1.24;const e=3362665;Oe(n,0,0,.15,.61,.62,2.1,e),Oe(n,0,-.23,.42,.57,.45,1.81,13885664),Oe(n,0,.88,-.15,.12,1.25,.55,e,cu).rotation.x=-.33,Oe(t,0,0,-.63,.32,.33,1.18,e);for(const i of[-1,1]){Oe(t,0,i*.31,-1.62,.105,1.32,.37,e,cu).rotation.x=i>0?-.56:G+.56,Oe(n,i*.83,.04,.16,.24,1.63,.51,e,cu).rotation.z=-i*1.35,Oe(n,i*.362,.125,1.72,.071,.071,.086,va);for(let s=0;s<3;s++)Oe(n,i*.543,.04,.84+s*.125,.034,.21,.023,va)}return ke(n),ke(t),{g:n,tail:t}}const Md=(n,t)=>new D(rs.x+t*Math.sin(n),0,rs.z+t*Math.cos(n));function pS(n,t){for(let e=0;e<160;e++){const i=n+(e%2?1:-1)*Math.ceil(e/2)*.003;let s=!0;for(let r=0;r<200;r++){const o=r*G/100,a=i+.009*Math.sin(o),c=(t+14)*.5*we(Math.cos(o)*1.24,-1,1)+(t-14)*.5;if(c<0)continue;const l=Md(a,Us(a)+c);if(l.z>894||ss(l.x,l.z,1.2,1.1)){s=!1;break}}if(s)return i}return n}const mS=[3.09,3.24,2.82,3.48,2.31,2.08,1.41,1.29,.19,-.24,-1.1,-1.24,-2.05,-2.24].map((n,t)=>{const e=pS(n,t<4?5:21);return{...fS(t%2===1,t),angle:e,limit:t<4?5:21}}),gS=Array.from({length:6},dS);function ap(n,t){const e=t*(.048+n*.002)+n*1.08+G;return Md(e,Us(e)*(.79+.073*Math.sin(3*e+n)))}let lu=0,hu=0;function gm(n,t){const e=t.z>246;mS.forEach(({group:i,head:s,body:r,limbs:o,seal:a,angle:c,limit:l},h)=>{if(!e){i.visible=!1;return}const u=n*(.104+.006*(h%4))+h*1.87,d=we(Math.cos(u)*1.24,-1,1),f=(l+14)*.5*d+(l-14)*.5,g=c+.009*Math.sin(u),_=Md(g,Us(g)+f);i.visible=_.distanceToSquared(t)<155**2,i.position.copy(_),i.rotation.y=c+Math.atan2(.115*Math.cos(u),-Math.sin(u));const p=Fe.smoothstep(-f,0,2.5),m=n*(a?4:8)+h,M=1-Fe.smoothstep(Math.abs(d),.9,1);i.position.y=p*(-.61+.048*Math.sin(n*3+h))+(a?-.085:.024)*(1-p)+M*.039*Math.sin(m),s.rotation.y=.27*Math.sin(n*1.48+h),s.rotation.x=(a?-.15:.24)+.17*Math.sin(n*1.84+h),r.rotation.x=a?.1*Math.sin(m)*M:0,o.forEach((v,x)=>{v.rotation.x=M*(x===0||x===3?1:-1)*.52*Math.sin(m),a&&(v.rotation.y=(x<2?1:-1)*(.51+.32*Math.sin(m)))})}),e&&n>lu+2&&(hu=(hu+1+Math.floor(Math.random()*5))%6,lu=n+3+Math.random()*7),gS.forEach(({g:i,tail:s},r)=>{if(!e){i.visible=!1;return}const o=ap(r,n),a=ap(r,n+.05).sub(o);i.visible=o.distanceToSquared(t)<210**2,i.position.copy(o),i.position.y=-.19+.105*Math.sin(n*2+r),i.rotation.y=Math.atan2(a.x,a.z);const c=we((n-lu)/1.7,0,1);i.rotation.x=0,r===hu&&c>0&&c<1&&(i.position.y+=18*c*(1-c),i.rotation.x=.93*(2*c-1)*Math.min(1,12*c,12*(1-c))),s.rotation.y=.44*Math.sin(n*5+r),i.rotation.z=.07*Math.cos(n*3+r)})}const Ai=new ki(new Ya(1),new vn({color:16777215}),120);qt.add(Ai);Ai.frustumCulled=!1;Ai.count=0;const Ss=[],Oc=new Ke;let cp=0;function _S(n,t,e){const i=Math.min(.09,n-cp);if(cp=n,t&&Math.abs(e)>2){t.root.updateMatrixWorld(!0);for(const s of t.wheels){const r=s.getWorldPosition(new D);if(mr(r.x,r.z)<.055||t.root.position.y>re(r.x,r.z)+1.2)continue;r.y=re(r.x,r.z)+.32;const o=Math.sign(s.position.x);for(let a=0;a<Math.ceil(i*46)&&Ss.length<120;a++){const c=new D(o*(1+Math.random()*4),1.2+Math.random()*Math.min(5,Math.abs(e)*.35),-e*(.08+Math.random()*.24)).applyQuaternion(t.root.quaternion);Ss.push({p:r.clone(),v:c,age:0,blue:d1(r.x,r.z),size:.045+Math.random()*.115})}}}for(let s=Ss.length-1;s>=0;s--){const r=Ss[s];r.age+=i,r.v.y-=16*i,r.p.addScaledVector(r.v,i),(r.age>.83||r.p.y<re(r.p.x,r.p.z))&&Ss.splice(s,1)}Ss.forEach((s,r)=>{Oc.position.copy(s.p),Oc.scale.set(s.size,s.size*1.32,s.size),Oc.updateMatrix(),Ai.setMatrixAt(r,Oc.matrix),Ai.setColorAt(r,new Kt(s.blue?8775423:6829591))}),Ai.instanceColor&&(Ai.instanceColor.needsUpdate=!0),Ai.count=Ss.length,Ai.visible=!!Ss.length,Ai.instanceMatrix.needsUpdate=!0}const fr=Array.from({length:144},(n,t)=>new ot(t%9*50-200,Math.floor(t/9)*40-630)),yl=fr.map((n,t)=>[t-9,t+9,t-1,t+1].filter(e=>fr[e]&&fr[e].distanceTo(n)<=50)),lp=new Map,_f=new Map;let Sl=0;const xf=(n,t)=>n*144+t;function xS(){const n=yl.map(i=>i.slice()),t=[0],e=[];for(;t.length;){const i=t[t.length-1],s=t[t.length-2],r=n[i];if(!r.length){e.push(t.pop());continue}const o=r.indexOf(i+i-s),a=r.findIndex(c=>c!==s);t.push(r.splice(Math.max(0,o>=0?o:a),1)[0])}return e.pop(),e}const or=xS();function hp(n,t){const e=fr[t].clone().sub(fr[n]).normalize();return{dir:e,side:new ot(-e.y,e.x).multiplyScalar(2.85)}}function _m(n,t,e){const i=hp(n,t),s=hp(t,e),r=fr[t],o=fr[n].clone().add(i.side).addScaledVector(i.dir,9),a=r.clone().add(i.side).addScaledVector(i.dir,-9),c=r.clone().add(s.side).addScaledVector(s.dir,9),l=new Gf(a,a.clone().addScaledVector(i.dir,5),c.clone().addScaledVector(s.dir,-5),c);l.arcLengthDivisions=16;const h=a.distanceTo(o);return{start:o,dir:i.dir,turn:l,road:h,length:h+l.getLength()}}const bl=[];function xm(n,t){let e=1/0,i=n;for(const s of yl[t]){if(s===n)continue;const r=xf(t,s),a=bl.filter(c=>c.a===t&&c.b===s||c.b===t&&c.c===s).length*6+Math.max(0,8-(Sl-(lp.get(r)??-10)))+Math.random()*3+(_f.get(r)??0)*.24;a<e&&(e=a,i=s)}return lp.set(xf(t,i),Sl),i}function vS(n,t,e){const i=e>=24?(e-24)*or.length/2:-1,s=i>=0?or[i]:(e*53+29)%144,r=i>=0?or[i+1]:yl[s][e%yl[s].length],o=i>=0?or[i+2]:xm(s,r),a=[];if(i>=0){U(n,0,1.7,-.85,2.1,1.85,2.7,16029460),U(n,0,2.7,-.85,2.13,.14,2.73,13885662),Xt(n,"CITY CLEAN",0,1.78,-2.23,1.86,.52,Math.PI),U(n,0,2.32,1.4,.4,.42,.4,16759581);for(const c of[-1,1]){const l=new ee;n.add(l),l.position.set(c*1.25,.18,2),a.push(l),U(n,c*1.08,1.52,-.96,.08,.42,2.45,15988702),U(l,0,.2,0,1.95,.28,1.95,14714649,new ln(.42,.5,1,16));for(let h=0;h<8;h++)U(l,.92*Math.cos(h*Math.PI/4),0,.92*Math.sin(h*Math.PI/4),.38,.29,.38,h%2?1581101:5397862)}}bl.push({g:n,light:t,a:s,b:r,c:o,index:i,brush:a,leg:_m(s,r,o),dist:5+e%13,pace:i>=0?7:e===23?16:9+e%5,offset:0,delay:0,clean:0})}const to=new ot,Bc=new ot;function MS(n,t,e,i){Sl+=n;let s=!1;for(const r of bl){let o=r.leg;const a=r.dist>=o.road-.35&&r.dist<=o.road,c=bl.some(_=>_!==r&&(_.a===r.a&&_.b===r.b&&_.dist>r.dist&&_.dist-r.dist<6.7||a&&(_.b===r.b&&_.dist>_.leg.road||_.a===r.b&&_.b===r.c&&_.dist<7)));if(r.delay=Math.max(0,r.delay-n),!c&&!r.delay&&(r.dist+=n*(r.dist>=o.road&&r.c-r.b!==r.b-r.a?Math.min(r.pace,7):r.pace)),r.dist>=o.length){r.dist-=o.length;const _=xf(r.a,r.b);_f.set(_,(_f.get(_)??0)+1),r.a=r.b,r.b=r.c,r.index>=0?(r.index=(r.index+1)%or.length,r.c=or[(r.index+2)%or.length]):r.c=xm(r.a,r.b),r.leg=o=_m(r.a,r.b,r.c)}if(r.dist<=o.road)to.copy(o.start).addScaledVector(o.dir,r.dist),Bc.copy(o.dir);else{const _=(r.dist-o.road)/(o.length-o.road);o.turn.getPointAt(_,to),o.turn.getTangentAt(_,Bc)}const l=Bc.x,h=Bc.y;r.offset*=Math.exp(-n*2);const u=t.x-to.x-h*r.offset,d=t.z-to.y+l*r.offset,f=u*h-d*l,g=u*l+d*h;if(e&&t.y<2.8&&Math.abs(f)<2.44&&Math.abs(g)<4.4){const _=2.44-Math.abs(f),p=4.4-Math.abs(g),m=_<p?_*Math.sign(f||1):0,M=_>=p?p*Math.sign(g||1):0,v=t.x+(m*h+M*l)*.45,x=t.z+(-m*l+M*h)*.45,S=i(v,x,2.35);S&&(t.x=v,t.z=x),r.offset=Fe.clamp(r.offset-m*(S?.55:1),-2.6,2.6),r.dist=Fe.clamp(r.dist-M*(S?.55:1),0,o.length-.001),r.delay=.32,s=!0}r.g.position.set(to.x+h*r.offset,0,to.y-l*r.offset),r.g.rotation.y=Math.atan2(l,h)-r.offset*.065,r.index>=0&&(r.brush.forEach((_,p)=>_.rotation.y+=n*(p?11:-11)),(r.clean-=n)<=0&&(hS(r.g.position.x+l*2,r.g.position.z+h*2),r.clean=.09)),r.light.forEach((_,p)=>{_.material.emissive.setHex(Math.floor(Sl*6)%2===p?1085439:0),_.material.emissiveIntensity=4})}return s}const yS=[0,1,2].map(Hy),{lap:SS,route:bS}=us;let up=0;function ES(n,t,e,i){up+=n*18,yS.forEach((s,r)=>{let[o,a,c]=bS(up+SS*r/3+9);const l=t.x-o,h=t.z-a,u=l*Math.cos(c)-h*Math.sin(c),d=l*Math.sin(c)+h*Math.cos(c),f=Math.max(0,1-Math.abs(d)/16)*Math.max(0,1-Math.abs(u)/5.5),g=!e&&t.y<10?(u>0?-1:1)*5.5*f:0;o+=Math.cos(c)*g,a-=Math.sin(c)*g;const _=Math.abs(o)<8&&Math.abs(c)<.35&&a>67?Math.max(0,3.6+.27*(a-67)-.034*(a-67)**2):0,p=Math.max(re(o,a),_),m=s.root.userData.push??=new ot;m.multiplyScalar(Math.exp(-n*2));const M=new ot(t.x-o-m.x,t.z-a-m.y),v=M.length();e&&v<4.35&&Math.abs(t.y-p)<2&&(M.normalize().multiplyScalar(Math.min(.16,(4.35-v)*.48)),m.sub(M),i(t.x+M.x,t.z+M.y,2.4)&&(t.x+=M.x,t.z+=M.y)),s.root.position.set(o+m.x,p,a+m.y);const x=_>0?.27-.068*(a-67):(re(o+Math.sin(c),a+Math.cos(c))-re(o-Math.sin(c),a-Math.cos(c)))*.5;s.root.rotation.set(-Math.atan(x),c,Math.atan((re(o+Math.cos(c),a-Math.sin(c))-re(o-Math.cos(c),a+Math.sin(c)))*.5),"YXZ");for(const S of s.wheels)S.rotation.x+=n*18/s.r})}const aa=48,fp=[16729258,16764470,3407871,10844927].map((n,t)=>{const e=new ei(1,1,1,aa-1),i=new Float32Array(aa*6);for(let r=0;r<aa*2;r++)new Kt(n).multiplyScalar((1-Math.floor(r/2)/aa)**1.4).toArray(i,3*r);e.setAttribute("color",new Ln(i,3));const s=new ue(e,new un({vertexColors:!0,transparent:!0,side:zn,depthWrite:!1,blending:tl}));return s.visible=!1,s.frustumCulled=!1,qt.add(s),s});let kc=0,Hc=0;function yd(n,t,e=0){if(!t){Hc=kc=0;for(const i of fp)i.visible=!1;return}kc+=n,!(kc<.022)&&(kc%=.022,Hc=Math.min(aa,Hc+1),fp.forEach((i,s)=>{const r=i.geometry.attributes.position,o=r.array;o.copyWithin(6,0,o.length-6);for(let a=0;a<2;a++){const c=(s-1.5)*.117+(a-.5)*.15;r.setXYZ(a,t.x-1.33*Math.sin(e)+c*Math.cos(e),t.y+1.23+c*.38,t.z-1.33*Math.cos(e)-c*Math.sin(e))}r.needsUpdate=!0,i.geometry.setDrawRange(0,(Hc-1)*6),i.visible=!0}))}const Sd=[];function vm(){const n=new ee;return qt.add(n),n}for(let n=0;n<26;n++){const t=n>=20&&n<=22,e=n>=16&&n<20,i=n===23,s=n%3===0,r=vm(),o=t?14165281:e?1204176:i?6422321:[13453657,6790587,14911267,3236937][n%4],a=(l,h,u,d,f,g,_)=>U(r,l,h,u,d,f,g,_);a(0,.68,0,2,.81,4.35,o),a(0,1.31,-.23,1.83,s||t?1:.69,i?1:s||t?3:2.41,2572633),i||a(0,s||t?1.83:1.69,-.23,1.91,.12,s||t?3:2.44,o);const c=[];for(const l of[-1,1]){for(const h of[-1,1])U(r,l*.95,.42,h*1.41,.4,.83,.83,1645603,new ln(.5,.5,1,10).rotateZ(G/2));if(a(l*.65,.78,2.2,.46,.21,.08,16776363),t||e){a(l*1.02,.92,0,.08,.3,3.8,15204179),Xt(r,t?"FEUERWEHR":"POLIZEI",l*1.06,1.1,0,2.6,.47,l*G/2);const h=a(l*.48,2.05,.74,.58,.25,.42,1465305);t&&(h.position.y=2.78),h.material=h.material.clone(),c.push(h)}if(t){a(0,1.66,-.81,2,1.65,2.68,o),a(l*1.01,1.71,-.81,.06,1,2.2,11188158),a(l*.4,2.56,0,.1,.1,4,11583178);for(let h=0;h<9;h++)a(0,2.54,h*.44-1.8,.82,.1,.09,16777215)}if(i){a(l*1.25,1.44,-1.34,.23,1.6,2,9583816).rotation.z=-l*.63,a(l*.22,2.17,.29,.39,.29,.15,195327),a(l*.49,1.28,1.99,.23,.22,.21,16726302);for(let h=0;h<4;h++)a(l*(.15+h*.11),2.64,-.17,.24,.63,.53,16777215).rotation.z=-l*.25*h}}if(i){a(0,1.56,0,.86,.81,.62,16777215),a(0,2.14,-.08,.82,.76,.66,16759938),a(0,1.07,1.74,1.44,.68,1.63,o),a(0,.89,2.5,1.27,.13,.22,2569280);for(let l=0;l<8;l++)a(0,1+l*.14,-2-l*.25,.74-l*.07,.51,.55,o),a(0,1.35+l*.14,-2-l*.25,.24,.35,.29,16736529)}if(ke(r),n===22){r.position.set(-75,0,-198.5);continue}vS(r,n===20?c:[],n)}function Mm(n){const t=vm(),e=n?4543280:15620223;U(t,0,1.08,0,.48,.66,.33,e),U(t,0,1.61,0,.39,.45,.39,15907458),U(t,0,1.85,0,.46,.16,.45,n?e:6305314),U(t,0,1.68,-.22,.42,n?.12:.62,.17,n?e:6305314),n&&U(t,0,1.81,0,.66,.07,.63,e);const i=[],s=[];for(const r of[-1,1])i.push(U(t,r*.31,1.18,.18,.15,.65,.16,e)),s.push(U(t,r*.14,.41,0,.21,.8,.23,2572117)),U(t,r*.095,1.65,.2,.045,.05,.02,2106155);return{g:t,arms:i,legs:s}}for(let n=0;n<6;n++){const t=Q1(0,"",[11494188,15459545,4404010][n%3],3678240,16499538,16514542),e=n<3?27:58,i=66+n%3*6,s=n%3===0?Mm(!1):null;s&&(s.g.position.set(i+1.1,0,e+2),s.g.rotation.y=-G/2,U(s.g,0,1.24,.62,.18,.16,.34,16749602)),Sd.push((r,o)=>{const a=r*.32+n,c=s?0:Math.sin(a);t.root.position.set(i+1.4*c,0,e+6*c),t.root.rotation.y=s?0:.22+G*(1-Math.tanh(6*Math.cos(a)))/2,t.animate(o,s?0:Math.abs(Math.cos(a))*.45,!1),t.head.rotation.x=s?.34+.12*Math.sin(r*2):.89*Math.pow(c,8),s?.arms.forEach((l,h)=>l.rotation.x=-1.38+.35*Math.sin(3*r+h))})}const uu=Mm(!0);Sd.push(n=>{const t=n*.22;uu.g.position.set(87+Math.sin(t)*4,0,116+Math.cos(t)*1.5),uu.g.rotation.y=Math.atan2(4*Math.cos(t),-1.5*Math.sin(t)),uu.legs.forEach((e,i)=>e.rotation.x=.35*Math.sin(4*n+i*G))});let dp=0;function wS(n){dp+=n;for(const t of Sd)t(dp,n)}const pp=[Co.filter(n=>!n.truck),Co.filter(n=>n.truck),ml,tm],Ri=n=>document.getElementById(n),fu=Ri("showroom"),ta=Ri("turntable"),ea=Ri("list");function TS(n,t){const e=new qa,i=new Fn(36,1,.1,80);e.background=new Kt(1055788);const s=new Ao(16773080,2.4),r=new Ao(11922175,3);s.position.set(4,8,5),r.position.set(-5,3,-4),e.add(s,r,new kl(16775935,9018048,2.1));const o=new ue(new ln(3.38,3.55,.21,64),new vn({color:3426657}));o.position.y=-.12;const a=new ue(new Jn(3.31,.04,8,80),new un);a.rotation.x=Math.PI/2,e.add(o,a);let c=1,l=!1,h=0,u=0;const d=[0,0,0,0],f=()=>pp[u][d[u]];function g(M){d[u]=M,c=.98;const v=f();a.material.color.setHex(v.accent),Ri("modelName").textContent=v.name,Ri("detail").textContent="index"in v?["Pferd · Reiten","Einhorn · Zauberflug","Alihorn · Reiten & Fliegen","Pegasus · Reiten & Fliegen","Hubschrauber · 115 km/h"][v.index]:(v.truck?"Monstertruck":"Stadtflitzer")+" · "+Math.round(v.max*3.6)+" km/h",Ri("choose").textContent="index"in v?v.index===4?"Einsteigen  ›":"Losreiten  ›":"Losfahren  ›",Array.from(ea.children).forEach((x,S)=>x.setAttribute("aria-pressed",String(M===S)))}function _(M){u=M,fu.hidden=!1,document.body.classList.add("selecting"),Array.from(Ri("tabs").children).forEach((v,x)=>v.setAttribute("aria-pressed",String(x===M))),ea.dataset.tab=String(M),ea.replaceChildren(),pp[M].forEach((v,x)=>{const S=document.createElement("button"),A=document.createElement("span"),C=R=>"#"+R.toString(16).padStart(6,"0");if(A.style.background="linear-gradient(115deg,"+C(v.color)+" 56%,"+C(v.accent)+" 57%)",v.name==="PRISMA"&&(A.style.background="linear-gradient(120deg,#ff3a8b,#ffdd25,#22edc0,#795aff)"),S.append(A,v.name),"index"in v){const R=document.createElement("small");R.textContent=["Pferd","Einhorn","Alihorn","Pegasus","Hubschrauber"][v.index],S.append(R)}S.onclick=()=>g(x),ea.append(S)}),g(d[M]),ea.scrollTop=0}function p(){fu.hidden=!0,document.body.classList.remove("selecting"),l=!1}Array.from(Ri("tabs").children).forEach((M,v)=>M.addEventListener("click",()=>_(v))),Ri("cancel").onclick=p,Ri("choose").onclick=()=>{p(),t(f())},ta.onpointerdown=M=>{l=!0,h=M.clientX,ta.setPointerCapture(M.pointerId)},ta.onpointermove=M=>{l&&(c+=(M.clientX-h)*.015,h=M.clientX)},ta.onlostpointercapture=()=>l=!1;function m(M){const v=f(),x=v.root,S=ta.getBoundingClientRect(),A=x.parent,C=x.position.clone(),R=x.rotation.clone(),y=yt.visible;yt.visible=!1,e.add(x),x.position.set(0,0,0),l||(c+=M*.32),x.rotation.set(0,c,0);const b="index"in v,L=b?1.54:v.truck?1.66:1;i.aspect=S.width/S.height,i.updateProjectionMatrix();const F=b&&v.index===4?Math.max(10,14/i.aspect):Math.max(b?7:v.truck?9:7.1,(b?7.4:10.4)/i.aspect);i.position.set(0,L+.26*F,F),i.lookAt(0,L,0),n.setViewport(S.x,innerHeight-S.bottom,S.width,S.height),n.render(e,i),n.setViewport(0,0,innerWidth,innerHeight),x.removeFromParent(),A?.add(x),x.position.copy(C),x.rotation.copy(R),yt.visible=y}return{show:_,close:p,render:m,get open(){return!fu.hidden}}}const{route:Ci,lap:Ts}=Ro,AS=(n,t)=>Ro.nearest(n,t,!0),Pn=new ee;qt.add(Pn);const RS=3291460,vf=15021365,_o=16118504,ci=1254201,du=Math.ceil(Ts/3.5),ym=[];for(let n=0;n<du;n++){const t=n*Ts/du,e=(n+1)*Ts/du,[i,s]=Ci(t),[r,o]=Ci(t,-12.6),[a,c]=Ci(t,12.6),[l,h]=Ci(e,-12.6),[u,d]=Ci(e,12.6);ym.push(r,.026,o,l,.026,h,a,.026,c,a,.026,c,l,.026,h,u,.026,d);for(const f of[-1,1])for(const g of[11,13]){if(f===1&&i>420&&s>-460&&s<-316)continue;const[_,p]=Ci(t,f*g),[m,M]=Ci(e,f*g),v=g===11;U(Pn,(_+m)/2,v?.048:.52,(p+M)/2,v?1.4:.48,v?.042:1,Math.hypot(_-m,p-M)+.14,v?n%2?_o:vf:n%6?ci:vf).rotation.y=Math.atan2(m-_,M-p)}}const bd=new Qe;bd.setAttribute("position",new fe(ym,3));bd.computeVertexNormals();const Sm=new ue(bd,new vn({color:RS,side:zn,roughness:.87}));Sm.receiveShadow=!0;qt.add(Sm);U(Pn,443,.01,-390,20,.02,132,6581882);for(let n=0;n<20;n++)for(let t=0;t<2;t++)U(Pn,415.5+n,.045,-350+t,1,.05,1,(n+t)%2?_o:ci);for(const n of[413,437])U(Pn,n,3.8,-350,.6,7.6,.6,ci);U(Pn,425,7,-350,25,2,.75,ci);for(const n of[0,G])Xt(Pn,"NORDRING   •   START / ZIEL",425,7,-350+.4*Math.cos(n),21,1.7,n);for(let n=0;n<6;n++){const t=-441+n*12;U(Pn,455,2.4,t,1,4.8,11,ci),U(Pn,451,4.8,t,10,.4,12,n%2?vf:_o),U(Pn,451,2.4,t-5.8,9,4.8,.24,ci),Xt(Pn,"BOX 0"+(n+1),446,4.5,t,7,1,-G/2)}U(Pn,448,.75,-429,1.3,1.5,2.6,ci);U(Pn,448,2,-429,.32,1.45,3.1,54988);Xt(Pn,"RENNEN",447.8,2,-429,2.9,1,-G/2);ke(Pn);const Ed=[16725033,442792,2515711,16751891,13446399,15331317,16533652,7400726,16768019,5267573];function CS(n){const t=new ee,e=Ed[n],i=[],s=(r,o,a,c,l,h,u)=>U(t,r,o,a,c,l,h,u);s(0,.29,0,1.36,.2,4.5,ci),s(0,.52,-.65,1.13,.53,2.66,e),s(0,.47,1.25,.47,.35,2.2,e),s(0,.25,2.22,2.18,.15,.55,ci),s(0,.87,-1.15,.52,.73,1.06,e),s(0,1.1,-2.05,2,.22,.52,e),s(0,.78,-2,.23,.7,.12,ci),U(t,0,.94,0,.29,.32,.29,_o,new Si(1,12,9)),s(0,.98,.2,.47,.13,.19,ci);for(const r of[-1,1]){s(r*.69,.51,-.26,.42,.46,1.45,e),s(r*.73,.76,-.28,.19,.04,1.12,_o),s(r*.98,.4,2.24,.09,.38,.72,e);for(const o of[-1,1]){s(r*.61,.38,o*1.49,.89,.11,.21,ci);const a=U(t,r*1.02,.405,o*1.49,.46,.81,.81,1119516,new ln(.5,.5,1,16).rotateZ(G/2)),c=new ee;c.position.copy(a.position),t.add(c),c.add(a),a.position.set(0,0,0),i.push(c),U(t,r*1.26,.405,o*1.49,.06,.47,.47,9805226,new ln(.5,.5,1,14).rotateZ(G/2))}}return Xt(t,"MW  "+(n+1),0,1.11,-2.32,1.66,.25,G),t.visible=!1,qt.add(t),{root:t,wheels:i,yaw:0,r:.405,truck:!1,radius:1.75,home:new D(443,0,-429),color:e,accent:_o,max:54,name:"Formel "+(n+1)}}const Va=Ed.map((n,t)=>CS(t));for(let n=0;n<6;n++){const t=Va[n].root.clone();t.visible=!0,t.position.set(451,0,-441+n*12),t.rotation.y=-G/2,qt.add(t)}let wd=[];const Ct={phase:"",time:0,s:0,laps:1,rank:1,elapsed:0,car:Va[0]};function bm(){Va.forEach(n=>n.root.visible=!1),document.getElementById("celebrate")?.remove(),Ct.phase="",wd=[]}function PS(n,t){bm(),Object.assign(Ct,{phase:"pit",time:0,s:0,laps:t?3:1,rank:1,elapsed:0,car:Va[n]});const e=Ct.car;if(e.root.visible=!0,e.root.position.copy(e.home),e.yaw=0,e.root.rotation.set(0,0,0,"YXZ"),t)for(let i=0;i<3;i++){const s=Va[(n+i+1)%10],r=i%2?-4:4,o=-7-i*7;s.root.visible=!0,s.root.position.set(425+r,0,-350+o),s.root.rotation.set(0,0,0),wd.push({car:s,s:o,lane:r,offset:0,pace:21+i*2})}return e}function LS(n){const t=Ct.car;if(Ct.phase==="finish"){Ct.elapsed+=n;return}if(Ct.time+=n,Ct.phase==="pit"){const e=Math.min(1,Ct.time/5),i=e*e*(3-2*e);t.root.position.set(443-18*i,0,-429+79*e),t.root.rotation.y=t.yaw=Math.atan2(-108*e*(1-e),79),t.wheels.forEach(s=>s.rotation.x+=n*39),e===1&&(Ct.time=0,Ct.phase="count")}else Ct.phase==="count"&&Ct.time>=3&&(Ct.phase="go",Ct.time=0)}function DS(n){const t=Ct.car.root.position;Ct.time+=n;const e=AS(t.x,t.z),i=Fe.euclideanModulo(e-Ct.s+Ts/2,Ts)-Ts/2;Ct.s+=i;const s=Ts*Ct.laps,r=Ct.s>=s&&i>0?we((s-Ct.s+i)/i,0,1):1;Ct.rank=1;for(const o of wd){const a=Ci(o.s+25)[2]-Ci(o.s)[2],c=o.pace/(1+.85*Math.abs(Math.sin(a/2)));if(o.s<s&&(o.s+=n*c*r),(o.s>=s||o.s>Ct.s)&&Ct.rank++,o.s>=s){o.car.root.visible=!1;continue}o.offset*=Math.exp(-n*1.8);const[l,h,u]=Ci(o.s,o.lane+o.offset),d=o.car.root;d.position.set(l,0,h),d.rotation.y=u,o.car.wheels.forEach(_=>_.rotation.x+=c*n/.405);const f=(l-t.x)*Math.cos(u)-(h-t.z)*Math.sin(u),g=(l-t.x)*Math.sin(u)+(h-t.z)*Math.cos(u);if(Ct.s<s&&Math.abs(g)<4.6&&Math.abs(f)<2.65){const _=(f<0?-1:1)*Math.min(.36,(2.65-Math.abs(f))*.56);o.offset=we(o.offset+_,-10-o.lane,10-o.lane);const p=t.x-_*Math.cos(u),m=t.z+_*Math.sin(u);Em(p,m)&&(t.x=p,t.z=m)}}Ct.s>=s&&(Ct.phase="finish",Ct.time-=n*(1-r),Ct.laps===3&&Ct.rank===1&&IS())}function IS(){const n=document.createElement("div");n.id="celebrate",n.setAttribute("aria-hidden","true"),n.innerHTML='<div class="flag"><span></span></div>';for(let t=0;t<145;t++){const e=document.createElement("i");e.style.cssText="left:"+Math.random()*100+"%;background:hsl("+Math.random()*360+" 100% 63%);animation-duration:"+(1.3+Math.random()*1.8)+"s;animation-delay:"+-Math.random()*2+"s",n.append(e)}document.body.append(n)}function Em(n,t){return Ro.nearest(n,t)<11.2}function US(){const n=Ct.time.toFixed(3).replace(".",",")+" s";return Ct.phase==="pit"?"Zur Startlinie …":Ct.phase==="count"?String(Math.ceil(3-Ct.time)):Ct.phase==="finish"?(Ct.laps===1?"Zeit":Ct.rank===1?"Gewonnen! · Platz 1":"Platz "+Ct.rank)+" · "+n:Ct.time<.9?"LOS!":"Runde "+Math.max(1,1+Math.floor(Ct.s/Ts))+"/"+Ct.laps+(Ct.laps===3?" · Platz "+Ct.rank+"/4":"")+" · "+n}function NS(n,t){const e=iS(),i=a=>a.samples.filter((c,l)=>!(l%2)).map(c=>c.x.toFixed(1)+","+c.z.toFixed(1)).join(" ");function s(a,c,l,h="#ffbd51",u=!1){return`<circle cx="${a}" cy="${c}" r="8" fill="${h}" stroke="#0a1a2a" stroke-width="3"/><text x="${a+(u?-14:14)}" y="${c+8}" text-anchor="${u?"end":"start"}">${l}</text>`}let r="";for(let a=-200;a<=200;a+=50)r+="M"+a+" -650V-15";for(let a=-630;a<0;a+=40)r+="M-200 "+a+"H200";const o=Array.from({length:160},(a,c)=>{const l=c*Math.PI/80;return[140+Math.sin(l)*Us(l),706+Math.cos(l)*Us(l)].join(",")}).join(" ");return`<svg class="atlas" role="img" aria-label="${t?"Stadt und Nordring mit Zufahrt":"Offroad, Wald und Bergsee"}" viewBox="${t?"-530 -680 1015 745":"-245 -30 730 940"}">
 <rect x="-230" y="-653" width="690" height="1553" fill="#204039" rx="14"/>
 <rect x="-225" y="-650" width="450" height="666" fill="#20354b"/>
 <path d="${r}" stroke="#52657a" stroke-width="10"/>
 <polygon points="${i(Ro)}" stroke="#f4f4ea" stroke-width="17" stroke-linejoin="round" fill="none"/>
 <polygon points="${i(Ro)}" stroke="#ec6239" stroke-width="6" stroke-dasharray="14 12" fill="none"/>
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
 ${No.map(([a,c],l)=>s(a,c,"Imbiss "+(l+1),"#ff8238")).join("")}`:`
 ${s(13,316,"Camp","#ffd335",!0)}${s(38,25,"Reitstall")}${s(88,119,"REVIER")}
 <text x="-210" y="586">Offroad</text><text x="55" y="328">Wald</text><text x="275" y="178">Berge</text>
 ${s(120,535,"Aquarium","#21eced",!0)}${s(146,535,"See-Shop")}
 <text x="89" y="714">Bergsee</text>`}
 ${e&&t?s(e[0],e[1],"Einsatz","#ff3a27",e[0]>100):""}
 </g>
 <circle cx="${n.x}" cy="${n.z}" r="13" fill="#00a0ff" stroke="white" stroke-width="6"/></svg>`}const El=document.createElement("canvas");El.width=El.height=256;const co=El.getContext("2d");co.fillStyle="#000";co.fillRect(0,0,256,256);let mp=491;function eo(){return(mp=mp*16807%2147483647)/2147483647}for(let n=0;n<1150;n++){const t=eo()*256,e=eo()*256,i=n<90?6+eo()*19:1+eo()*4;co.fillStyle="hsl(0 0% "+(20+eo()*80)+"%)";for(const s of[-256,0,256])for(const r of[-256,0,256])t+s+i<0||t+s-i>256||e+r+i<0||e+r-i>256||(co.beginPath(),co.ellipse(t+s,e+r,i*.8,i,eo(),0,Math.PI*2),co.fill())}const Mf=new Rr(El);Mf.wrapS=Mf.wrapT=Sa;function FS(n,t,e){const i={value:0},s={value:new pe},r=new Map;function o(a){if(a!==t){if(a instanceof ue&&a.material instanceof vn){const c=a.material;if(!r.has(c)){const l=c.clone();l.onBeforeCompile=(h,u)=>{c.onBeforeCompile(h,u),Object.assign(h.uniforms,{dirtLevel:i,bodyInverse:s,spots:{value:Mf},bodyHeight:{value:e}}),h.vertexShader=`uniform mat4 bodyInverse; varying vec3 localBody;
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
 }`)},r.set(c,l)}a.material=r.get(c)}a.children.forEach(o)}}return o(n),a=>{i.value=Math.floor(a*10+1e-8)/10,i.value&&(n.updateWorldMatrix(!0,!1),s.value.copy(n.matrixWorld).invert())}}const wl=document.createElement("canvas");wl.width=wl.height=64;const Td=wl.getContext("2d"),hh=Td.createRadialGradient(32,32,1,32,32,32);hh.addColorStop(0,"#fff");hh.addColorStop(.45,"#ffffffaa");hh.addColorStop(1,"#ffffff00");Td.fillStyle=hh;Td.fillRect(0,0,64,64);const zS=new Rr(wl),yf=Array.from({length:80},()=>{const n=new w2(new Vp({map:zS,transparent:!0,depthWrite:!1}));return n.visible=!1,qt.add(n),{sprite:n,v:new D,age:0,life:0,kind:0,size:0}});let OS=0,pu=0,mu=0;function gu(n,t,e,i,s,r){const o=yf[OS++%yf.length],a=o.sprite,c=Math.random();o.kind=n,o.age=0,o.life=n===2?1.18:n===1?.55:.82,o.size=n===1?.09+.18*c:.6+.58*c,a.visible=!0,a.position.set(e,i,s).applyMatrix4(t.matrixWorld),n!==2&&(a.position.y=re(a.position.x,a.position.z)+.12),a.material.color.setHex(n===2?4540756:n===1?c>.5?5844503:8933936:14200443),a.material.opacity=0,o.v.set(n===2?.35:Math.sign(e)*(.45+c*2),n===2?1.8:n===1?1.9+c*3:.4+c*.62,n===2?-.4:-r*(1+c*3)).applyQuaternion(t.quaternion)}function BS(n,t,e,i,s,r,o){if(t){const{x:a,y:c,z:l}=t.position;if(t.updateWorldMatrix(!0,!1),s&&i>=.8)for(pu+=n;pu>=.064;)pu-=.064,gu(2,t,Math.random()*.54-.27,r?2.2:1.04,1.55,1);if(!o&&Math.abs(e)>.55&&l>10&&c<re(a,l)+.48&&!Uo(a,l)&&Cr(a,l)>0){mu+=Math.abs(e)*n;const h=s?.43:.66;for(;mu>=h;){mu-=h;for(const u of[-1,1]){const d=u*(s?r?1.4:.91:.245),f=-Math.sign(e)*(s?r?1.54:1.39:.615),g=new D(d,0,f).applyMatrix4(t.matrixWorld),_=mr(g.x,g.z)>.008;(_||ql(g.x,g.z)||g.z>15&&(ds(g.x,g.z)<8||Math.abs(g.x)<9&&g.z<55)||g.x>24&&g.x<52&&g.z>14&&g.z<48)&&(gu(_?1:0,t,d,0,f,Math.sign(e)),_&&gu(1,t,d,0,f,Math.sign(e)))}}}}for(const a of yf){const c=a.sprite;if(!c.visible)continue;const l=(a.age+=n)/a.life;if(l>=1){c.visible=!1;continue}if(a.kind===1&&(a.v.y-=15*n),c.position.addScaledVector(a.v,n),a.kind===1&&c.position.y<re(c.position.x,c.position.z)){c.visible=!1;continue}c.scale.setScalar(a.size*(a.kind===1?1:.32+l*1.75)),c.material.opacity=(a.kind===1?1:a.kind===2?.73:.45)*(1-l)}}function kS(n,t,e,i,s){const r=new qa,o=t.clone();o.position.set(0,0,0),o.rotation.set(0,0,0),o.visible=!0;const a=t.children.indexOf(e);a>=0&&(o.children[a].visible=!1);const c=new Ao(16772557,2.4);c.position.set(4,6,3),r.background=new Kt(1389642),r.add(o,c,new kl(15793151,13934732,1.95));const l=i?6.6:6.25,h=i?s?1.55:1:1.66,u=new Hl(-l/2,l/2,l*.3,-l*.3,.1,40);u.position.set(-10,h+1.6,1.8),u.lookAt(0,h,0);const d=new Is(800,480);d.texture.colorSpace=cn;const f=n.getRenderTarget();n.setRenderTarget(d),n.render(r,u);const g=new Uint8Array(800*480*4);n.readRenderTargetPixels(d,0,0,800,480,g),n.setRenderTarget(f),d.dispose(),o.traverse(p=>{p instanceof ki&&p.dispose()});const _=new ImageData(800,480);for(let p=0;p<480;p++)_.data.set(g.subarray(p*3200,(p+1)*3200),(479-p)*3200);return _}function HS(n,t,e,i,s,r,o,a,c,l){const h=r?"dirt":"damage",u=s[h],d=r?["🧽 Schwamm","🪥 Bürste"]:[o?"🪛 Schraubenzieher":"💉 Spritze"],f=r?"Schmutz":o?"Defekt":"Krankheit";n.innerHTML='<div class="job"><strong></strong><progress max="100"></progress><div class="tools"></div><canvas width="800" height="480"></canvas><div class="hint"></div><button class="done">Schließen</button></div>';const g=n.querySelector("canvas"),_=g.getContext("2d"),p=n.querySelector(".hint"),m=n.querySelector("progress"),M=n.querySelector("strong"),v=n.querySelector(".done");v.onclick=l;let x=0;d.forEach((k,H)=>{const q=document.createElement("button");q.textContent=k,q.classList.toggle("picked",H===0),q.onclick=()=>{x=H,n.querySelector(".picked")?.classList.remove("picked"),q.classList.add("picked"),F()},n.querySelector(".tools").append(q)}),s.coat(0);const S=kS(t,e,i,o,a);s.coat(s.dirt);const A=o?[[230,310],[565,310],[396,265],[290,246],[485,239],[156,269],[645,265],[350,216],[446,207],[514,286]]:[[313,265],[473,273],[393,233],[505,191],[324,343],[472,356],[315,213],[392,291],[464,222],[489,320]],C=Math.max(1,Math.ceil(u*(r?10:5))),R=A.slice(0,C).map(([k,H])=>({x:k,y:H+(a?-24:0),left:r?3:1}));let y=-1,b=-100,L=-100;p.textContent=r?"Wische über alle Flecken.":o?"Tippe die markierten Schrauben an.":"Tippe auf die Herzen, um dein Tier zu behandeln.";function F(){_.putImageData(S,0,0);for(const k of R)if(k.left){if(_.save(),_.translate(k.x,k.y),r){_.globalAlpha=.35+.21*k.left,_.rotate(Math.sin(k.x)*.65);for(let H=0;H<42;H++){_.fillStyle=["#704527","#986239","#57321f"][H%3];const q=H*2.39+k.y,j=H<9?21-H:2+H%5;_.beginPath(),_.ellipse(Math.cos(q)*Math.sqrt(H)*8,Math.sin(q)*Math.sqrt(H)*6,j*1.2,j*.78,.3,0,Math.PI*2),_.fill()}}else _.fillStyle=o?"#ff9b27":"#ed4a78",_.lineWidth=5,_.strokeStyle="white",_.beginPath(),_.arc(0,0,33,0,Math.PI*2),_.fill(),_.stroke(),_.fillStyle="white",_.font="bold 44px sans-serif",_.textAlign="center",o?(_.fillStyle="#445568",_.beginPath(),_.arc(0,0,23,0,Math.PI*2),_.fill(),_.rotate(.45),_.fillStyle="white",_.fillRect(-15,-4,30,8),_.fillRect(-4,-15,8,30)):_.fillText("♥",0,15);_.restore()}y!==-1&&(_.font="60px sans-serif",_.fillText(d[x].split(" ")[0],b-18,L-5)),M.textContent=f+" · "+Math.ceil(s[h]*100)+" %",m.value=100*(1-s[h]/u)}function V(k){if(y!==k.pointerId||!s[h])return;const H=g.getBoundingClientRect(),q=(k.clientX-H.left)*800/H.width,j=(k.clientY-H.top)*480/H.height;if(k.type==="pointermove"&&Math.hypot(q-b,j-L)<9)return;b=q,L=j;const Y=R.filter(ft=>ft.left&&Math.hypot(ft.x-b,ft.y-L)<(x?53:64)).sort((ft,bt)=>Math.hypot(ft.x-b,ft.y-L)-Math.hypot(bt.x-b,bt.y-L))[0];if(Y){Y.left=Math.max(0,Y.left-(x?2:1));const ft=R.reduce((bt,Pt)=>bt+Pt.left,0);s[h]=u*ft/(C*(r?3:1)),c(),ft||(y=-1,p.textContent=r?"✨ Blitzsauber!":o?"✓ Alles repariert!":"♥ Wieder gesund!",v.textContent="Weiter",v.classList.add("picked"))}F()}g.onpointerdown=k=>{y!==-1||!s[h]||(y=k.pointerId,g.setPointerCapture(y),V(k))},g.onpointermove=V,g.onlostpointercapture=()=>{y=-1,F()},F()}let qe=!1;function wm(){return Uo(yt.position.x,yt.position.z)&&yt.position.z>=557}function Ga(){return Math.hypot(Dn.position.x-140,Dn.position.z-562)<9}const St=n=>document.getElementById(n);function VS(){const n=s=>s.preventDefault(),t={capture:!0,passive:!1};for(const s of["gesturestart","gesturechange","dblclick"])document.addEventListener(s,n,t);document.addEventListener("touchmove",s=>{s.touches.length>1&&s.preventDefault()},t);let e,i;document.addEventListener("touchstart",s=>{e=s.touches.length===1?s.touches[0]:void 0,e||(i=void 0)},{capture:!0,passive:!0}),document.addEventListener("touchcancel",()=>{e=i=void 0},!0),document.addEventListener("touchend",s=>{const r=s.changedTouches[0];if(!e||!r||s.touches.length||r.identifier!==e.identifier||Math.hypot(r.clientX-e.clientX,r.clientY-e.clientY)>10){i=void 0;return}e=void 0;const o=s.target;if(!(o instanceof Element)||o.closest("input,select,textarea,label,a")){i=void 0;return}const a=i;if(i={x:r.clientX,y:r.clientY,time:s.timeStamp},!a||!s.cancelable||s.defaultPrevented||s.timeStamp-a.time>400||Math.hypot(a.x-r.clientX,a.y-r.clientY)>36)return;s.preventDefault();const c=o.closest("button");c&&c.contains(document.elementFromPoint(r.clientX,r.clientY))&&c.click()},t)}VS();const bn=new ty({antialias:!0}),yr=bn.domElement;document.body.append(yr);const fn=new Fn(62,1,.06,360);let Ma=0;function tc(){fn.aspect=innerWidth/innerHeight;const n=Ma===2||Ma===0&&!matchMedia("(pointer:coarse)").matches;fn.far=n?360:260,fn.updateProjectionMatrix(),bn.shadowMap.type=Sp,bn.shadowMap.enabled=n,bn.setPixelRatio(Math.min(devicePixelRatio,n?1.6:1)),bn.setSize(innerWidth,innerHeight),St("quality").textContent="Grafik · "+["Auto","Akku","Hoch"][Ma]}St("quality").onclick=()=>{Ma=(Ma+1)%3,tc()};window.onresize=tc;tc();const Vn=new Set,Po=St("pad"),Tm=Po.firstElementChild;let Tl=0,Al=0,Cn=0,Qn=.21,jt=0,gp=0,vt=0,Pi=0,st,Mt,ge=!1,Ls=!1;const He=()=>Mt?.index===4;let Rl=0,Cl=!1,_u=0,ar=!1,mn="",Sr=!1,Ti;const Hn=St("panel"),GS=St("radio"),Ad=()=>st?.name==="REEF",ec=()=>Ad()&&!!st&&Cr(st.root.position.x,st.root.position.z)<0,Oo=()=>st||Mt||(qe?{root:Dn}:void 0);function xo(){if(ar=!0,Cl)return;const n=Oo(),t=n&&wr.get(n.root);t&&(t.damage=Math.min(1,t.damage+.05)),Cl=!0}function wn(){Hn.hidden=!0,Vn.clear(),Xi(),ti=-1}function br(n){GS.hidden=!0,Vn.clear(),Xi(),ti=-1,Hn.innerHTML="<h2>"+n+"</h2>",Hn.hidden=!1}function nn(n,t){const e=document.createElement("button");return e.innerHTML=n,e.onclick=t,Hn.append(e),e}function Rd(n,t,e=0){wn(),Gi(),yt.position.set(n,re(n,t)+.05,t),yt.rotation.y=jt=e}function WS(){br("Nordring · Wagen wählen");let n=0;const t=document.createElement("div");t.className="bolids",Hn.append(t),Ed.forEach((i,s)=>{const r=nn('<svg width="66" height="32" viewBox="0 0 90 40"><path fill="#09121b" d="M4 3H21V37H4ZM62 5H76V35H62Z"/><path fill="#'+i.toString(16).padStart(6,"0")+'" d="M1 1H7V14L32 8L52 15L80 17V6H87V34H80V23L52 25L32 32L7 26V39H1Z"/><ellipse cx="40" cy="20" rx="8" ry="5" fill="#192432"/></svg><br>'+String(s+1).padStart(2,"0"),()=>{n=s,t.querySelectorAll("button").forEach(o=>o.classList.toggle("picked",o===r))});t.append(r),s||(r.className="picked")});function e(i){wn(),Gi(),st=PS(n,i),yt.visible=!1,jt=0,Qn=.28}nn(Ly,()=>e(!1)).setAttribute("aria-label","Zeitrennen · 1 Runde"),nn(Dy,()=>e(!0)).setAttribute("aria-label","Gegen 3 Fahrer · 3 Runden"),nn("Zurück",wn)}function XS(){br("Imbiss · Was möchtest du?");for(const n of["🌭 Hotdog","🍔 Hamburger","🍟 Pommes","🍗 Nuggets","🥪 Sandwich","🥗 Salat"])nn(n,()=>{Rl=0,wn()});nn("Zurück",wn)}function Am(){if(Ct.phase){Rd(443,-429,G/2);return}if(mn==="Spielhalle"&&(br("Neon Arcade"),["Bowling","Basketball","Turbo Sprint"].forEach((n,t)=>nn(n,()=>$1(Hn,t,wn))),nn("Zurück",wn)),mn==="Leitstelle"){br("Einsatzleitstelle");for(const n of[yi,Os])nn(n===yi?"Feuerwehr · Brand löschen":"Polizei · Unfallhilfe",()=>{Gi(),st=n,yt.visible=!1,jt=n.yaw,Qn=.28,sS(n)});nn("Zurück",wn)}mn==="Imbiss"&&XS(),mn==="Boxencomputer"&&WS(),mn==="Mode & Haare"&&(Sr=!0,St("avatar").classList.remove("picker"),Vn.clear(),Xi(),os.hidden=!1,Ld.observe(Nn),Dr=!0,St("submit").textContent="Übernehmen & zurück")}function Cd(n){br(n?"Stadt & Nordring":"Offroad & Bergsee"),nn("Weiter",wn),nn(n?"Süden":"Norden",()=>Cd(!n)),nn("Schnellreise",qS);const t=(Oo()?.root||yt).position;Hn.insertAdjacentHTML("beforeend",NS(t,n)+'<div class="guide">'+(n?"Von der Garage geradeaus in die Stadt. An der 7. Kreuzung links zur Militärbasis. Zur Boxengasse an der 2. Kreuzung rechts und am Ende links.":"Die orange Strecke beginnt hinter der Garage.")+"</div>"),Hn.scrollTop=0}St("places").onclick=()=>Cd((Oo()?.root||yt).position.z<=15);function qS(){br("Schnellreise");for(const[n,t,e,i]of[["🏁 Boxengasse",442,-429,G/2],["Militärbasis · Haupttor",-255,-270,-G/2],["Spielhalle",83,-166,G],["Einsatzleitstelle",-33,-206,G],["WKST",-25,-317,G],["Gruselhaus",23,-41,G],["✦ Mode & Haare",125,-158,G],["Pfadfinderlager",13,329,G],["Aquarium",120,547,G],["See-Shop",146,537,G],["Feuerwehr",-68,-196,G],["Polizei",75,-476,G],["Labor",-25,-396,G],["Garage · Rampe",-44,7,G/2],["Tribüne ansehen",0,72,G],...No.map(([s,r],o)=>["Imbiss "+(o+1),s,r+6,G])])nn(n,()=>{Rd(t,e,i),n==="Tribüne ansehen"&&(Qn=-.27)});nn("Zur Karte",()=>Cd(!0)),nn("Zurück",wn)}St("interact").onclick=Am;function YS(n){const t=Math.abs(vt)<.85&&!ge&&!qe&&!_n;mn="",t&&!Ct.phase&&(!st&&!Mt&&!qe&&(Math.abs(n.x-83)<6.9&&Math.abs(n.z+170)<8.7&&(mn="Spielhalle"),Math.abs(n.x+33)<6.9&&Math.abs(n.z+210)<8.7&&(mn="Leitstelle")),No.some(([s,r])=>Math.hypot(n.x-s,n.z-r-4)<6)&&(mn="Imbiss"),Math.hypot(n.x-125,n.z+159)<7&&!Mt&&(mn="Mode & Haare"),Math.hypot(n.x-448,n.z+429)<9&&!st&&!Mt&&(mn="Boxencomputer"));const e=St("interact");e.hidden=!mn&&!Ct.phase||Ct.phase==="finish",e.textContent=Ct.phase?Ct.phase==="finish"?"Zur Boxengasse":"Rennen verlassen":"E · "+mn,St("timer").hidden=!Ct.phase,St("timer").textContent=Ct.phase?US():"",Ct.phase?(St("action").hidden=!0,St("zone").textContent="Nordring"):n.x>230&&n.z<0?St("zone").textContent=n.x>436&&n.z<-318?"Boxengasse":n.z>-92||n.x>436?"Zufahrt Nordring":"Nordring":Math.abs(n.x-120)<9&&Math.abs(n.z-535)<10?St("zone").textContent="Aquarium":Math.abs(n.x-146)<5&&Math.abs(n.z-529)<5?St("zone").textContent="See-Shop":Math.abs(n.x)<16&&Math.abs(n.z)<13&&!Ee&&(St("zone").textContent="Ultimative Garage"),ec()&&(St("action").hidden=!0);const i=Math.floor(Rl*100);St("food").textContent="Hunger "+i+" %",St("food").style.background="linear-gradient(90deg,#bd5922 "+i+"%,#132331 "+i+"%)",n.x<-274&&n.x>=-475&&Math.abs(n.z+270)<105&&(St("zone").textContent="Militärbasis"),Ti&&(St("status").textContent="Notlandung · zum Tierarzt")}const _p=[["Dutt","M9 19Q20 0 39 19ZM16 8a8 7 0 1 0 16 0a8 7 0 1 0-16 0"],["Pferdeschwanz","M7 20Q8 1 26 6Q42 3 44 43L37 39L34 16Z"],["Lockenkopf","M6 22Q0 6 13 9Q13 0 24 5Q38 0 37 10Q51 10 41 23L24 15Z"],["Irokesenschnitt","M10 19L19 12L19 2H29L29 12L38 19Z"],["Seitenzopf","M10 17Q18 0 36 10L45 23L39 29L46 36L40 46L34 35L37 24L28 14Z"],["Seitenscheitel","M6 25Q6 1 33 5L42 18L32 10Q22 25 6 25"],["Doppeldutt","M6 20Q24 1 42 20ZM2 9a8 8 0 1 0 16 0a8 8 0 1 0-16 0M30 9a8 8 0 1 0 16 0a8 8 0 1 0-16 0"],["Bob","M5 36L7 14Q23 -5 41 14L43 36H35V17H13V36Z"],["Wilder Kamm","M8 20L2 7L13 12L12 3L22 11L24 0L29 10L38 3L36 12L46 8L39 20Z"],["Wellen","M3 43Q14 32 6 23Q3 0 24 5Q49 4 41 25Q35 33 45 44L33 41V16H15V43Z"]],xp=[["Bikerjacke","M16 11V40M32 11V40M24 13V40"],["Tennistunika","M15 10L24 19L33 10M13 38H35"],["Warnweste","M17 11V30M31 11V30M13 32H35"],["Space-Rüstung","M24 16L32 24L24 32L16 24ZM6 14H16M33 14H42"],["Safari-Jacke","M15 20H21V25H15ZM27 20H33V25H27ZM14 10H34"],["Rallyetrikot","M19 11V40M29 11V40M14 34H34"],["Werkzeuggurt","M17 12V24H31V12M15 24H33V35H15Z"],["Sakko","M16 10L24 25L32 10M24 12V19"],["Glockenkleid","M14 28H34L40 42H8Z"],["Fliegerjacke","M14 17L24 23L34 17M16 9H32"]];function ZS(){for(const n of["hair","suit"]){const t=St(n),e=document.createElement("div");for(const[i]of n==="hair"?_p:xp)t.add(new Option(i));e.className="tiles shopChoice",t.parentElement.after(e),Array.from(t.options).forEach((i,s)=>{const r=document.createElement("button");r.type="button",r.title=i.text,r.setAttribute("aria-label",i.text);const a=n==="hair"?'<ellipse fill="#ebb187" cx="24" cy="24" rx="13" ry="16"/><path stroke="#30231a" stroke-width="3" d="M18 23v3M30 23v3"/><g fill="#703b21">'+(['<path d="M7 22Q7 3 23 5Q39 5 39 22ZM18 21H47V25H18Z"/>','<path d="M8 46V19Q8 2 24 2Q41 2 41 19V46H34V18L17 13V46Z"/>','<path d="M11 19Q11 2 24 3Q37 3 37 19L24 12Z"/><circle cx="7" cy="24" r="7"/><circle cx="41" cy="24" r="7"/><circle cx="7" cy="36" r="5"/><circle cx="41" cy="36" r="5"/>','<path d="M10 19L7 5L18 9L25 1L30 8L39 4L37 19L21 13Z"/>'][s]??'<path d="'+_p[s-4][1]+'"/>')+"</g>":'<path fill="#42a6df" d="M17 7L4 13V32H11L14 22V42H34V22L37 32H44V13L31 7Q24 14 17 7Z"/>'+['<path stroke="white" stroke-width="4" d="M19 11V41M28 11V41"/>','<ellipse cx="24" cy="9" rx="11" ry="8" fill="#16406e"/><path fill="#113258" d="M19 26H29L33 35H15Z"/>','<path fill="#122f57" d="M14 9H19V18H29V9H34V44H25V35H23V44H14Z"/>'].concat(xp.map(([,c])=>'<path stroke="#ffdf80" stroke-width="3.5" fill="none" d="'+c+'"/>'))[s];r.innerHTML='<svg viewBox="0 0 48 48">'+a+"</svg>",r.onclick=()=>{t.selectedIndex=s,nc()},e.append(r)})}}ZS();const ls=St("portal"),os=St("start");let vo=!1;const xu=n=>St(n).selectedIndex,vp=n=>parseInt(St(n).value.slice(1),16);function nc(){Yy(!!xu("figure"),vp("tone"),xu("hair"),vp("paint"),xu("suit")),Dr=!0}const Nn=St("portrait"),Wa=new qa,na=new Hl,Rm=new Ao(16773338,2.2),Cm=new Ao(8839167,3);Rm.position.set(-3,5,4);Cm.position.set(3,3,-3);Wa.add(Rm,Cm,new kl(16777215,11322848,1.65));Wa.background=new Kt(2309461);const Pm=new ue(new ln(.74,.78,.065,64),new vn({color:1319990}));Pm.position.y=-.04;const Lm=new ue(new Jn(.73,.012,8,64),new un({color:16743222}));Lm.rotation.x=G/2;Wa.add(Pm,Lm);let Dr=!0,Pd=-.36,Sf=0;function $S(){const n=Nn.clientWidth,t=Nn.clientHeight;if(!n||!t)return;Dr=!1;const e=Math.min(devicePixelRatio,2);Nn.width=Math.round(n*e),Nn.height=Math.round(t*e),bn.setPixelRatio(e),bn.setSize(n,t,!1);const i=Math.max(2.56,1.65*t/n),s=i*n/t;Object.assign(na,{left:-s/2,right:s/2,top:i/2,bottom:-i/2}),na.position.set(0,2.18,7),na.lookAt(0,1.04,0),na.updateProjectionMatrix();const r=yt.position.clone(),o=yt.rotation.y,a=yt.parent,c=yt.visible;yt.visible=!0,Wa.add(yt),yt.position.set(0,.025,0),yt.rotation.y=Pd,bn.render(Wa,na),Nn.getContext("2d").drawImage(yr,0,0,Nn.width,Nn.height),a.add(yt),yt.visible=c,yt.position.copy(r),yt.rotation.y=o}Nn.onpointerdown=n=>{Nn.setPointerCapture(n.pointerId),Sf=n.clientX};Nn.onpointermove=n=>{Nn.hasPointerCapture(n.pointerId)&&(Pd+=(n.clientX-Sf)*.015,Sf=n.clientX,Dr=!0)};Nn.onkeydown=n=>{(n.key==="ArrowLeft"||n.key==="ArrowRight")&&(Pd+=n.key==="ArrowLeft"?-.4:.4,Dr=!0)};const Ld=new ResizeObserver(()=>Dr=!0);Ld.observe(Nn);St("avatar").oninput=St("avatar").onchange=nc;nc();St("avatar").onsubmit=n=>{n.preventDefault(),nc(),am(),Ld.disconnect(),!Sr&&!Hm&&(St("loading").hidden=!1,Tf=!0),Sr=!1,os.hidden=!0,tc(),ya=performance.now()};St("view").onclick=()=>{vo=!vo,St("view").textContent=vo?"Verfolger":"Ich-Sicht"};St("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{document.body.classList.toggle("compact"),tc()}};const jS=[{name:"Gruselhaus · Kids",x:23,z:-42,url:"./kids.html"},{name:"REVIER",x:88,z:119,url:"https://thronluemmel-cmyk.github.io/revier-spiel/"},{name:"WKST · Kollektion",x:-25,z:-319,url:"./shop.html"}];let jn;function Dd(){if(!jn||!ls.hidden)return;Vn.clear(),Xi(),ti=-1,vt=0;const n=document.createElement("iframe");n.title=jn.name,n.sandbox.add("allow-scripts","allow-same-origin","allow-pointer-lock"),n.src=jn.url,ls.hidden=!1,Qa(),ls.append(n),n.focus()}St("visit").onclick=Dd;function Dm(){ls.querySelector("iframe")?.remove(),ls.hidden=!0,window.focus(),Vn.clear(),Xi(),ya=performance.now()}St("back").onclick=Dm;window.addEventListener("message",n=>{n.source===ls.querySelector("iframe")?.contentWindow&&n.data==="mw-return"&&Dm()});let gn=!1,Ee=!1,Ne=!1,uh=!1,Mo=!1;function Di(n){return we((n+39)*.35,0,8.4)}function $n(n,t){return n>=-39&&n<-15&&t>=3&&t<=11}function cr(n){return Ee?gn?19.8:Ne&&Math.abs(n.x)<=4&&Math.abs(n.z)<=4.5?14+(n.z+4.5)*5.8/9:Ne?14:n.x>=4&&n.x<=12&&Math.abs(n.z)<=4.5?8.4+(4.5-n.z)*5.6/9:Di(n.x):re(n.x,n.z)}function KS(n,t,e,i){const s=i+.13,r=Math.abs(e-7)<=4-s;if(Ee){if(Ne&&Math.abs(t)<4+s&&Math.abs(e)<4.5+s&&(Math.hypot(Math.abs(Math.abs(t)-4),Math.max(0,Math.abs(e)-4.5))<s||gn&&e<4.5+s&&(n.z<4.5||Math.abs(t)>4-s)||!gn&&n.z>4.5&&e<4.5+s))return!1;if(gn)return Math.abs(t)<=11.3-s&&Math.abs(e)<=11.9-s;if(e<-12+s)return!1;if(t<-15+s)return!Ne&&r;const a=Math.abs(t-8)<=4-s;if(Math.abs(t-8)<4+s&&Math.abs(e)<4.5+s){if(a){if(Ne&&n.z>4.5&&e<4.5+s||!Ne&&e<-4.5+s&&n.z<-4.5)return!1}else if(Math.hypot(Math.max(0,Math.abs(t-8)-4),Math.max(0,Math.abs(e)-4.5))<s)return!1}if(Ne&&t<-12.8+i)return!1;for(const c of[-1,1]){const l=(Ne?-8:-7.5)+3.1*c;if(Math.hypot(t-l,Math.abs(e)-(Ne?0:3))<i+.25)return!1}return!(Math.abs(t)>15-s||e>12-s)}if(Math.abs(e)<3.3+i&&[52.05,59.95,62.05,69.95].some(a=>Math.abs(a-t)<.65+i))return!1;if(t<-39||t>=-15||Math.abs(e-7)>4+i||n.x<-39&&r)return!0;const o=i<.6?2.16:Mt?3.1:st?.truck?3.55:2.05;return Di(t-i)>=o+.36}const Er=new Set,Id=Ni.map((n,t)=>{const e=new ee;qt.add(e),e.position.set(n.home.x,4,n.home.z),U(e,0,-.16,0,4.6,.24,5.4,16738342);const i=Co[[12,13,4,5][t]].root.clone();i.position.set(0,0,0),i.rotation.y=n.yaw,e.add(i);for(const s of[-1,1])U(qt,n.home.x+s*2.35,3.8,n.home.z,.16,7.6,.25,3490901);return e});let _n;function JS(n){const t=Ni.indexOf(n);_n={car:n,t:0,i:t},yt.position.set(0,.05,0),Id[t].children[1].visible=!1,n.root.position.y=4}function QS(n){if(!_n)return;const{car:t,i:e}=_n,i=_n.t+=n,s=Id[e];s.position.y=4*we(1-i/2,0,1),t.root.position.y=s.position.y,t.root.position.z=t.home.z+(t.truck?1:-1)*we((i-2)*4,0,5),i>3.25&&(yt.position.copy(t.root.position),yt.position.x-=Math.sign(t.home.x)*3.1,_n=void 0,s.position.y=4,s.children[1].visible=!0)}const wr=new Map;let Pl,Ll="",Ud="";function Dl(){Pl=void 0,Ll=Ud="",uh=!1}function Mp(n,t,e,i=!1){const s=!!st,r=!!st?.truck,o=e?"dirt":"damage",a=i?e?"Waschzelt":"Reparaturplatz":s?e?"Waschhalle":"Werkstatt":e?"Pflegeplatz":"Tierarztpraxis";if(Pl===n&&Ll===a)return;Dl(),Pl=n,Ll=a,vt=0;const c=()=>{t[o]||(uh=s&&e,Ud="✓ "+(e?s?"Sauber":"Gepflegt":s?"Repariert":"Gesund")),Im()};br(a+" · "+Math.floor(t[o]*100)+" % "+(e?"Schmutz":s?"Defekt":"Krankheit")),nn(Iy+" Automatisch",()=>{t[o]=0,c(),wn()}),nn(Uy(e,s)+" Selber machen",()=>{if(!t[o]){c(),wn();return}HS(Hn,bn,n,yt,t,e,s,r,c,wn)}),nn("Weiter",wn)}function t5(n){const t=Oo();if(!t){Dl();return}const e=t.root.position;let i=wr.get(t.root);i||(i={dirt:0,damage:0,coat:qe||He()?()=>{}:FS(t.root,yt,st?.truck?2.45:st?1.32:2.1)},wr.set(t.root,i));const s=Ct.phase==="pit"?0:Math.abs(vt)*n,r=c=>Math.abs(e.x-c)<2.78&&Math.abs(e.z)<3.25;if(st&&Math.abs(e.x+350)<2.6&&e.y<1){const c=Math.abs(e.z+254)<3.15;if(c||Math.abs(e.z+230)<3.15){Mp(t.root,i,c,!0);return}}const o=st?Ee&&!Ne&&r(-7.5):!ge&&r(56),a=st?Ne&&!gn&&r(-8):qe?Ga()&&Math.abs(vt)<1:He()?!ge&&Math.hypot(e.x+29,e.z+5)<6:!ge&&r(66);if((st||Mt&&!He())&&(o||a)){Mp(t.root,i,o),Mt&&i.damage>=1&&(vt=we(vt,-3,6));return}if(Dl(),!ge||!He()){const c=e.z>15&&(Math.abs(ds(e.x,e.z))<8||Math.abs(e.x)<9&&e.z<55);i.dirt=o?0:Math.min(1,i.dirt+Py(s,!!Mt&&Mt.index>0&&!He(),ge,c,e.z>15)),i.damage=a?0:Math.min(1,i.damage+s/25e3)}Mt&&!ge&&i.damage>=1&&(vt=we(vt,-3,6))}function Im(){const n=Oo(),t=n?wr.get(n.root):void 0;if(St("meters").hidden=!t,hy(performance.now()/1e3,!!st&&uh,Ll==="Waschzelt"),!t||!n){St("status").textContent="";return}t.coat(t.dirt);const e=Pl===n.root?Ud:"";St("status").textContent=e||(t.damage>=1?He()?"Zum Heliport":qe?"Zum Steg":st?"Zur Werkstatt":"Zum Tierarzt":"");for(const i of["dirt","damage"]){const s=Math.floor(t[i]*100),r=St(i);r.value!==s&&(r.value=s,St(i+"Value").textContent=s+" %")}St("faultLabel").textContent=st||qe||He()?"Defekt":"Krankheit"}function Um(){Mt?.index===1&&(Ls=!0)}St("magic").onclick=Um;function Gi(n=!1){O1(Mt?.root),Dl(),vd(),bm(),Ti=void 0,Cl=!1,wn(),Qa(),qe=!1,I1(),gn=Ne=!1,uh=!1,Ee=!1,Mo=!1,_n=void 0,Id.forEach(t=>{t.position.y=4,t.children[1].visible=!0}),Ls=!1,yd(0),Mt=void 0,ge=!1,qt.add(yt),ra(!1);for(const t of Mr)t.root.position.copy(t.home),t.root.rotation.y=t.yaw=t===fs?G/2:0,t.animate(0,0,!1);if(n){for(const t of Er)t.root.removeFromParent();Er.clear()}if(n)for(const t of[...Ni,...za])t.root.position.copy(t.home),t.yaw=t.root.userData.army?G/2:t.truck||za.includes(t)?0:G,t.root.rotation.set(0,t.yaw,0,"YXZ");st=void 0,yt.visible=!0,yt.rotation.y=0,yt.position.set(0,.05,-1),vt=Pi=jt=Cn=0,Qn=.21}St("reset").onclick=()=>Gi(!Ct.phase);St("lake").onclick=()=>{Gi(),yt.position.set(140,.4,558),jt=yt.rotation.y=0,Qn=.3};St("stable").onclick=()=>{Gi(),yt.position.set(38,.05,6.7),jt=yt.rotation.y=G,Qn=.29};function li(n,t,e,i=!1){const s=(st?.root||Mt?.root||yt).position,r=i?re(n,t):s.y;return KS(s,n,t,e)&&(Ct.phase!=="go"||Em(n,t))&&!ss(n,t,e,Ee?12:r,!!st?.truck,i,Ad())&&[...Ni,...za,...Er,...Mr].every(o=>o===st||o===Mt||Math.hypot(n-o.root.position.x,t-o.root.position.z,r-o.root.position.y)>e+o.radius)}function Nd(){return[...Ni,...za,...Er].find(n=>yt.position.distanceTo(n.root.position)<n.radius+1.6)}let dn=0;function Nm(){return Mr.find(n=>yt.position.distanceTo(n.root.position)<n.radius+1.66)}function Fd(){if(!(fl()||Ct.phase||ec())){if(qe){if(!Ga()||Math.abs(vt)>2){dn=performance.now()+1400;return}I1(),qe=!1,ra(!1),yt.position.set(140,.4,562),jt=yt.rotation.y=G,vt=Cn=dn=0;return}if(!st&&!Mt&&wm()&&Ga()){qe=!0,jt=Dn.rotation.y,vt=Cn=dn=0,ra(!0),yt.position.copy(Dn.position),yt.position.y+=.21,yt.rotation.y=jt;return}if(!_n){if(Mt){if(ge||Math.abs(vt)>1){dn=performance.now()+1500;return}const n=Mt.root.position;for(let t=0;t<16;t++){const e=jt+G/2+t*G/8,i=n.x+(Mt.radius+.83)*Math.sin(e),s=n.z+(Mt.radius+.83)*Math.cos(e);if(!(!li(i,s,.43)||Math.abs(re(i,s)-n.y)>1)){Mt.animate(0,0,!1),qt.add(yt),yt.visible=!0,ra(!1),yt.position.set(i,cr(new D(i,n.y,s))+.05,s),yt.rotation.y=jt,Ls=!1,yd(0),Mt=void 0,Cn=vt=dn=0;return}}dn=performance.now()+1500;return}if(!st&&(Mt=Nm())){Ee=$n(Mt.root.position.x,Mt.root.position.z)&&Mt.root.position.y>=Di(Mt.root.position.x)-.05,yt.visible=!He(),Mt.root.add(yt),yt.position.set(0,.94,0),yt.rotation.y=0,ra(!0),jt=Mt.yaw,vt=Cn=dn=0,Qn=.27;return}if(st){if(Math.abs(vt)>1||st.root.position.y>cr(st.root.position)+.1){dn=performance.now()+1400;return}const n=st.root.position;for(let t=0;t<16;t++){const e=st.yaw+G/2+t*G/8,i=n.x+Math.sin(e)*(st.radius+.94),s=n.z+Math.cos(e)*(st.radius+.94);if(!(!li(i,s,.41)||Math.abs(cr(new D(i,n.y,s))-n.y)>1.25)){yt.position.set(i,cr(new D(i,n.y,s))+.05,s),yt.visible=!0,Qa(),st=void 0,jt+=Cn,Cn=0,dn=0;return}}dn=performance.now()+1400}else{if(st=Nd(),!st)return;const n=st.root.position;gn=n.y>=19.79&&Math.abs(n.x)<=15&&Math.abs(n.z)<=12,Ne=n.y>=13.99&&Math.abs(n.x)<15&&Math.abs(n.z)<=12,Ee=n.y>0&&($n(n.x,n.z)&&Math.abs(n.y-Di(n.x))<.2||n.y>=8.39&&Math.abs(n.x)<=15&&Math.abs(n.z)<=12),yt.visible=!1,jt=st.yaw,Cn=0,vt=Pi=0}}}}const ns=TS(bn,n=>{if(Gi(),dn=0,"index"in n){const t=n.index;Mr[t].root.removeFromParent(),Mr[t]=n,qt.add(n.root)}else{const t=Ni.includes(n)?Ni.indexOf(n):n.truck?0:2,e=Ni[t];e!==n&&e.root.position.distanceTo(e.home)>5.5?Er.add(e):e.root.removeFromParent(),Er.delete(n),Ni[t]=n,qt.add(n.root)}if(Gi(),!("index"in n)){n.root.position.copy(n.home),n.yaw=n.truck?0:G,n.root.rotation.set(0,n.yaw,0,"YXZ"),JS(n);return}yt.position.copy(n.home),yt.position.z+=n.radius+.96,Fd()});function Fm(){if(Ct.phase||_n)return;Vn.clear(),Xi(),ti=-1;const n=st||Nd();ns.show(He()?3:Mt||Math.abs(yt.position.x-38)<15&&Math.abs(yt.position.z+3)<12&&!st?2:n?Number(n.truck):yt.position.z>0?1:0)}St("browse").onclick=Fm;St("action").onclick=Fd;window.onkeydown=n=>{if(!(!os.hidden||!ls.hidden||_n)){if(!Hn.hidden){n.code==="Escape"&&wn();return}if(!ns.open&&n.code==="KeyE"&&!n.repeat&&(mn||Ct.phase)){Am();return}if(!ns.open&&n.code==="KeyC"&&!n.repeat&&St("view").click(),!ns.open&&n.code==="KeyE"&&jn&&!n.repeat){Dd();return}if(ns.open){n.code==="Escape"&&ns.close();return}if(n.code==="KeyM"){Fm();return}n.code==="Space"&&n.preventDefault(),!n.repeat&&n.code==="KeyE"&&Fd(),n.code==="KeyG"&&Um(),n.code==="KeyR"&&Gi(!Ct.phase),Vn.add(n.code)}};window.onkeyup=n=>Vn.delete(n.code);let zm=0,Om=0;yr.onpointerup=n=>{if(!jn||Math.hypot(n.clientX-zm,n.clientY-Om)>8)return;const t=new __;t.setFromCamera(new ot(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),fn);const e=new D(jn.x,3,jn.z+(jn.x===88?6:-7));t.ray.intersectsBox(new Hs().setFromCenterAndSize(e,new D(jn.x<0?28:16,9,13)))&&Dd()};let ti=-1,bf=0,Ef=0,Il=-1;yr.onpointerdown=n=>{zm=n.clientX,Om=n.clientY,ti=n.pointerId,yr.setPointerCapture(ti),bf=n.clientX,Ef=n.clientY};yr.onpointermove=n=>{if(ti!==n.pointerId)return;const t=(n.clientX-bf)*.006;st||Mt||qe?Cn-=t:jt-=t,Qn=we(Qn+(n.clientY-Ef)*.004,-.31,.55),bf=n.clientX,Ef=n.clientY};yr.onlostpointercapture=()=>ti=-1;function Bm(n){if(n.pointerId!==Il)return;const t=Po.getBoundingClientRect(),e=n.clientX-t.left-t.width/2,i=n.clientY-t.top-t.height/2,s=Math.max(38,Math.hypot(e,i));Tl=e/s,Al=-i/s,Tm.style.transform="translate("+Tl*38+"px,"+-Al*38+"px)"}Po.onpointerdown=n=>{Il=n.pointerId,Po.setPointerCapture(Il),Bm(n)};Po.onpointermove=Bm;function Xi(){Il=-1,Tl=Al=0,Tm.style.transform=""}Po.onlostpointercapture=Xi;for(const[n,t]of[["rise","Space"],["lower","KeyF"]]){const e=St(n);e.onpointerdown=i=>{e.setPointerCapture(i.pointerId),Vn.add(t)},e.onlostpointercapture=()=>Vn.delete(t)}window.onblur=()=>{Vn.clear(),Xi(),ti=-1};const ts=n=>Number(Vn.has(n)),wf=1.12;function e5(n,t){if(!li(n.x,n.z,wf,!0))for(let e=1;e<=18;e++)for(let i=0;i<32;i++){const s=t+(i%2?1:-1)*Math.ceil(i/2)*G/16,r=.18*Math.sin(s),o=.18*Math.cos(s),a=n.x+e*r,c=n.z+e*o;if(!li(a,c,wf,!0))continue;let l=!0;for(let h=1;h<e;h++){const u=n.x+h*r,d=n.z+h*o;if(ss(u,d,.12,re(u,d),!0)){l=!1;break}}if(l){n.set(a,re(a,c),c);return}}}function n5(n,t,e){if(!Mt)return;const i=Mt.root.position;if(He()&&ge&&wy(i)){const _=[[-4,-23],[3,-23],[-11,-23],[-17,-25],[0,-30],[6,-30],[-5,-32]].map(([p,m])=>new D(p,re(p,m),m)).find(p=>!ss(p.x,p.z,Mt.radius,p.y)&&[...Ni,...za,...Er,...Mr].every(m=>m===Mt||m.root.position.distanceTo(p)>Mt.radius+m.radius));if(_){Ty(i,_),Vn.clear(),Xi(),ti=-1,vt=Pi=Cn=dn=0;return}}const s=!He()&&(wr.get(Mt.root)?.damage??0)>=1;let r=ts("Space")-ts("KeyF");if(s){if(r=0,ge){if(!Ti)for(let _=0;_<=210&&!Ti;_+=2)for(let p=0;p<48;p++){const m=p*G/24,M=i.x+_*Math.sin(m),v=i.z+_*Math.cos(m);if(!nr(M,v,2)&&!$n(M,v)&&!Uo(M,v)&&li(M,v,1.65,!0)){Ti=new D(M,re(M,v),v);break}}if(e=t=vt=0,Ti){const _=Ti.x-i.x,p=Ti.z-i.z,m=Math.hypot(_,p);if(m>.15){const M=Math.min(m,n*10),v=i.x+_*M/m,x=i.z+p*M/m;ss(v,x,Mt.radius,i.y)||nr(v,x,1.5)&&i.y<39||i.y<re(v,x)+1?i.y+=n*8:(i.x=v,i.z=x,Mt.yaw=Math.atan2(_,p))}else r=-.55}}}else Ti=void 0;const o=$n(i.x,i.z)&&i.y>=Di(i.x)-.08;if((Mt.canFly||Ls)&&r>0&&!ge){if($n(i.x,i.z)&&!o){vt=0,dn=performance.now()+900,Mt.animate(n,0,!1);return}nr(i.x,i.z,.65)?dn=performance.now()+1200:(ge=!0,Ee=!1)}jt=Mt.root.rotation.y=Mt.yaw-=t*n*(ge?1.65:2.26),ti<0&&(Cn*=Math.exp(-4*n));const a=s&&!ge?6:He()?ge?32:0:ge?23:11;He()&&!ge&&(e=0),vt=Fe.damp(vt,e<0?e*4:e*a,6,n);const c=i.x+Math.sin(jt)*vt*n,l=i.z+Math.cos(jt)*vt*n;function h(_,p,m){return!($n(_,p)&&m<Di(_)-.001&&m+3.45>Di(_))&&!ss(_,p,Mt.radius,m)&&(!nr(_,p,He()?3.72:.65)||m>(Math.abs(_)<19?38:9.5))&&($n(_,p)&&m>=Di(_)-.001||m>re(_,p)+3.5||li(_,p,Mt.radius))}if(!ge&&!He()){if(e*vt<0){vt=0;return}Ee||e5(i,jt+(vt<0?G:0));const _=i.x,p=i.z;km(i,Math.sin(jt)*vt*n,Math.cos(jt)*vt*n,wf,!0),_<-39&&$n(i.x,i.z)&&(Ee=!0),i.x<-39&&(Ee=!1),Math.hypot(i.x-_,i.z-p)<1e-5&&(vt=0)}else(ge?h(c,l,i.y):li(c,l,Mt.radius))?(i.x=c,i.z=l):(Math.abs(vt)>2?xo():ar=!0,vt=0);const u=$n(i.x,i.z),d=Di(i.x),f=u&&i.y>=d-.001,g=ge?f?d:re(i.x,i.z):cr(i);if(ge){let _=we(i.y+r*10*n,g,100);u&&!f&&_+3.45>d&&(_=i.y,r>0&&xo()),_>=i.y||h(i.x,i.z,_)?i.y=_:r<0&&(dn=performance.now()+900,ss(i.x,i.z,Mt.radius,_)&&xo()),i.y<=g+.001&&r<=0&&!nr(i.x,i.z,.65)&&(f&&Math.abs(i.z-7)<=4-Mt.radius||!f&&li(i.x,i.z,Mt.radius,!He()))&&(ge=!1,Ee=f,Ti=void 0)}ge||(i.y=g),Mt.animate(n,Math.abs(vt)/Math.max(1,a),ge),yd(n,Ls&&ge?i:void 0,jt)}function km(n,t,e,i,s=!1){if(!t&&!e)return;if(li(n.x+t,n.z+e,i,s)){n.x+=t,n.z+=e,s||(Mo=!1);return}const r=Math.hypot(t,e);let o=0,a=0,c=0;function l(u,d){const f=t*u+e*d;f>c&&li(n.x+u,n.z+d,i,s)&&(c=f,o=u,a=d)}l(t,0),l(0,e);for(let u=1;(st||s)&&u<=5;u++){const d=u*G/12,f=Math.cos(d),g=Math.sin(d);if(f*f*r*r<=c)break;for(const _ of[-1,1])l((t*f-e*g*_)*f,(t*g*_+e*f)*f)}const h=Math.sqrt(c)/r;if(h>.035&&(n.x+=o,n.z+=a),(st||s)&&h<.65&&(Math.abs(vt)>2.2?xo():ar=!0),st&&(h<=.035?vt=0:Mo||(vt*=Math.max(.35,h)),h>.035)){const u=Math.atan2(o*Math.sign(vt),a*Math.sign(vt)),d=Math.atan2(Math.sin(u-jt),Math.cos(u-jt));st.yaw+=we(d,-.012,.012)}s||(Mo=!0)}function i5(n){if(fl()&&Mt&&He()){const R=Ay(n,Mt.root);Mt.animate(n,0,!R),jt=Mt.yaw=Mt.root.rotation.y,R&&(ge=Ee=Ne=gn=!1,vt=Pi=Cn=0,Qn=.27,Vn.clear(),Xi());return}if(_n){QS(n);return}_u=ar?0:_u+n,_u>.18&&(Cl=!1),ar=!1;const t=(Mt?.root||st?.root||yt).position;if(MS(n,t,!!st&&!Ee,li)&&(Math.abs(vt)>2?xo():ar=!0,vt*=.965),oS(n,st,vt),Ct.phase&&Ct.phase!=="go"){if(LS(n),Ct.phase==="finish"&&Ct.elapsed>=(Ct.laps===1?3:5)){Rd(446.9,-334,0);return}jt=Ct.car.yaw,vt=0;return}if(ES(n,(Mt?.root||st?.root||yt).position,!!st,li),t5(n),!Hn.hidden)return;const e=we(Tl+ts("KeyD")-ts("KeyA"),-1,1),i=we(Al+ts("KeyW")-ts("KeyS"),-1,1),s=t.z>15&&(Math.abs(ds(t.x,t.z))<8||Math.abs(t.x)<9&&t.z<55),r=st||Mt||qe?Math.abs(vt):Math.min(1,Math.hypot(e,i))*5.7,o=4*(s?520:t.z>15?960:3800);if(Rl=Math.min(1,Rl+r*n/o),qe){ti<0&&(Cn*=Math.exp(-4*n)),jt-=e*n*1.72,vt=Fe.damp(vt,ts("Space")?0:i*(i<0?6:20),ts("Space")?7:2.4,n),by(jt,vt,n)||(Math.abs(vt)>2?xo():ar=!0,vt=0),yt.position.copy(Dn.position),yt.position.y+=.21,yt.rotation.y=jt;return}if(Mt){n5(n,e,i);return}const a=(st?.root||yt).position;let c=0,l=0;if(st){const R=a.y<=cr(a)+.08+(st.truck?Math.max(...st.wheels.map(L=>L.userData.bump||0)):0);if(R){const L=wr.get(st.root)?.damage??0,F=1-.5*L*L,V=Math.min(Ee?9:1/0,st.max*(a.z>15&&!st.truck?.61:1))*F,k=Cy(vt,i,!!ts("Space"));k?vt=Math.sign(vt)*Math.max(0,Math.abs(vt)-k*n):vt+=i*n*(st.truck?10:13),vt=we(vt,-9*F,V),vt*=Math.exp(-mr(a.x,a.z)*n*1.5),st.yaw-=e*n*(Mo&&Math.abs(vt)<2?(i||Math.sign(vt)||1)*.65:we(vt/4,-1,1))*(2.2-Math.abs(vt)*.025)}jt=st.yaw,ti<0&&(Cn*=Math.exp(-4*n));const y=R&&!Ee&&!st.truck&&a.z<-15&&a.x<230&&!$n(a.x,a.z),b=jt+cS(n,e,vt,y);c=Math.sin(b)*vt*n,l=Math.cos(b)*vt*n;for(const L of st.wheels)L.rotation.x+=vt*n/st.r}else{const R=Math.min(1,Math.hypot(e,i)),y=n*5.7/Math.max(1,Math.hypot(e,i));c=(i*Math.sin(jt)-e*Math.cos(jt))*y,l=(i*Math.cos(jt)+e*Math.sin(jt))*y,R>.01&&(yt.rotation.y=Math.atan2(c,l)),gp+=n*11*R,j1(gp,R)}const h=st?.radius??.39,u=a.x,d=a.z;if(km(a,c,l,h),Ct.phase==="go"&&(DS(n),String(Ct.phase)==="finish"&&(vt=0)),ec()&&st){const R=Fe.smoothstep(-Cr(a.x,a.z),0,4);a.y=R*(-1.14+.09*Math.sin(performance.now()*.003)),Pi=0,vt=we(vt,-7,16),st.root.rotation.set(.035*R*Math.sin(performance.now()*.002),jt,.05*R*Math.cos(performance.now()*.003),"YXZ");return}st&&(Mo||a.z>=-15||a.x>=230?Qa():lS(a,jt,st.wheels)),u<-39&&$n(a.x,a.z)&&(Ee=!0),a.x<-39&&(Ee=!1),Ne&&Math.abs(a.x)<=4&&(!gn&&d<=4.5&&a.z>4.5?gn=!0:gn&&d>4.5&&a.z<=4.5&&(gn=!1)),Ee&&!gn&&a.x>=4&&a.x<=12&&(!Ne&&d>=-4.5&&a.z<-4.5?Ne=!0:Ne&&d<-4.5&&a.z>=-4.5&&(Ne=!1));let f=cr(a);if(!st){const R=mr(a.x,a.z);a.y=Uo(a.x,a.z)?.4:f+.05+R;return}const g=st.wheels.map(R=>{const{x:y,z:b}=R.position,L=st.truck?ay(a.x+y*Math.cos(jt)+b*Math.sin(jt),a.z-y*Math.sin(jt)+b*Math.cos(jt)):0;return R.userData.bump=L,L}),_=g.reduce((R,y)=>R+y)/4;f+=_;const p=a.y;Pi-=22*n,a.y+=Pi*n,Ee||u>=-39&&a.x<-39&&Math.abs(a.z-7)<4?(a.y=f,Pi=0):a.y<=f&&(a.y=f,Pi=_>0?0:we((f-p)/n,0,10));const m=Math.sin(jt),M=Math.cos(jt),v=(R,y)=>Math.atan2(re(a.x+R,a.z+y)-re(a.x-R,a.z-y),2),S=Ee&&!Ne&&Math.abs(a.x-8)<=4&&Math.abs(a.z)<=4.5?Math.atan(5.6/9):Ne&&!gn&&Math.abs(a.x)<=4&&Math.abs(a.z)<=4.5?-Math.atan(5.8/9):0,A=Ee&&$n(a.x,a.z)?.337:0,C=st.root.rotation;C.y=jt,C.x=Fe.damp(C.x,a.y>f+.05?-Math.atan2(Pi,Math.abs(vt)+1):-v(m,M)+Math.atan2(g[0]+g[2]-g[1]-g[3],6.16)+M*S-m*A,10,n),C.z=Fe.damp(C.z,v(M,-m)+m*S+M*A+Math.atan2(g[2]+g[3]-g[0]-g[1],5.6),10,n),st.wheels.forEach((R,y)=>{const b=g[y]-_+R.position.z*Math.sin(C.x)-R.position.x*Math.sin(C.z);R.position.y=Fe.damp(R.position.y,st.r+(_?we(b,-.42,.52):0),35,n)})}function s5(){Im();const n=(Mt?.root||st?.root||yt).position,t=jt+Cn,e=st===yi||st===Os||!!st?.root.userData.army,i=n.clone();i.y+=e?2.45:qe?1.35:Mt?1.85:st?st.truck?1.55:1:1.23;const s=e?10:qe?8.3:Ee?7.2:He()?11:Mt?7:st?8.6:4.7,r=new D(-Math.sin(t),(e?Math.max(.56,Math.tan(Qn)):Math.tan(Qn))+(Ne&&!gn&&Math.abs(n.x)<4&&Math.abs(n.z)<5?Math.max(0,-Math.cos(t)*.55):Ee&&!Ne&&Math.abs(n.x-8)<4&&Math.abs(n.z)<5?Math.max(0,Math.cos(t)*.55):0),-Math.cos(t));fn.position.copy(i).addScaledVector(r,.25);for(let d=.3;d<=s+.01;d+=.2){const f=i.clone().addScaledVector(r,d);if(Ee&&!gn&&(f.y>19.12&&!(Ne&&Math.abs(f.x)<4&&(Math.abs(f.z)<4.5||n.y>17))||!Ne&&f.y>13.45&&!(Math.abs(f.x-8)<4&&Math.abs(f.z)<4.5)&&n.y<11||Math.abs(f.x-8)<4&&Math.abs(f.z)<4.5&&f.y<8.6+(4.5-f.z)*5.6/9)||!Ee&&$n(f.x,f.z)&&Math.abs(f.y-Di(f.x)+.16)<.36||ss(f.x,f.z,.18,f.y,!1,!1,Ad())||ge&&nr(f.x,f.z)&&f.y<(Math.abs(f.x)<19?21:9.5)||f.y<re(f.x,f.z)+.25)break;fn.position.copy(f)}if(e&&!vo){const d=fn.position.distanceTo(i);d<6&&(fn.position.y+=6-d)}fn.lookAt(i),_n&&(fn.position.set(0,3.8,0),fn.lookAt(_n.car.root.position.clone().add(new D(0,1.3,0)))),vo&&!_n&&(fn.position.copy(n),fn.position.y+=st?st.truck?2.45:1.32:Mt?He()?1.85:2.68:1.81,fn.rotation.set(.16-Qn-(st?.root.rotation.x||0),t+G,0,"YXZ")),jn=ge||_n?void 0:jS.find(d=>Math.hypot(n.x-d.x,n.z-d.z)<9),St("visit").hidden=!jn,St("visit").textContent=jn?"E · "+jn.name:"",sy(n);const o=performance.now()*.001;Qy(n),A1(o,n),Sy(o,qe?vt:0,ec()?n:void 0,jt,vt),py(o),gm(o,n),V1(o,n),X1(o,n),_S(o,st,vt),U1(o,n),St("zone").textContent=n.z>526&&Cr(n.x,n.z)<55?qe?"Bergsee":Uo(n.x,n.z)?"Bootssteg":"Strand":n.x>230&&n.z<=15?"Stadtpark":n.x>230&&n.z>15&&n.z<460?"Bergpass":gn?"3. OG · Autoausstellung":Ne?"2. OG · Werkstatt":Ee?Math.abs(n.x-8)<4&&Math.abs(n.z)<=4.5?"Rampe · Service":"1. OG · Waschhalle":Math.abs(n.z)<6&&n.x>51&&n.x<71?n.x<61?"Pflegeplatz":"Tierarztpraxis":Math.abs(n.x-25)<18&&Math.abs(n.z+50)<17?"Gruselhaus Albersdorf":n.x>53&&n.z>78?"Hüttenwald":n.x>58&&n.x<86&&n.z>14&&n.z<71?"Koppeln":n.x>24&&n.x<52&&n.z>14&&n.z<48?"Reitplatz":Math.abs(n.x+29)<9&&Math.abs(n.z+5)<9?"Heliport":Math.abs(n.x-38)<15&&Math.abs(n.z+3)<12?"Reitstall":Math.abs(n.z)<13&&Math.abs(n.x)<16?"Ultimative Garage":n.z>15?"Offroad":"City",St("speed").textContent=st?st.name+"  ·  "+Math.round(Math.abs(vt)*3.6)+" km/h":"";const a=Nd(),c=St("action");c.hidden=!st&&!a,c.textContent=st?performance.now()<dn?"Anhalten und Platz suchen":"Aussteigen":"Einsteigen · "+(a?.name??"");const l=Mt||!st&&Nm();if(l&&(c.hidden=!1,c.textContent=Mt?ge?"Flug · "+Math.round(n.y-re(n.x,n.z))+" m":He()?"Aussteigen":"Absteigen":(l.index===4?"Einsteigen · ":"Aufsteigen · ")+l.name,Mt&&performance.now()<dn&&(c.textContent=ge?"Freie Landefläche suchen":nr(n.x,n.z,.65)?"Erst ins Freie reiten":"Anhalten und Platz suchen")),Mt&&(St("speed").textContent=Mt.name+" · "+Math.round(Math.abs(vt)*3.6)+" km/h"),St("magic").hidden=Mt?.index!==1||Ls,St("flight").hidden=!Mt?.canFly&&!Ls,document.querySelector("footer").textContent=Mt?(He()?"WASD · Fliegen   /   E · Aussteigen":"WASD · Reiten   /   E · Absteigen")+(Mt.canFly||Ls?"   /   Leertaste · Steigen   /   F · Sinken & landen":Mt.index===1?"   /   G · Zauber erwecken":""):"WASD · Bewegen   /   Maus ziehen · Umsehen   /   E · Ein- & Aufsteigen   /   Leertaste · Handbremse",qe||!st&&!Mt&&wm()){if(c.hidden=qe&&!Ga(),c.textContent=qe?Ga()?Math.abs(vt)>2?"Zum Anlegen bremsen":"Am Steg aussteigen":"Zum Steg zurück":"Einsteigen · Motorboot",qe){const d=140-n.x,f=562-n.z,g=Math.atan2(d,f)-jt,_=["↑","↖","←","↙","↓","↘","→","↗"][(Math.round(g*4/G)%8+8)%8];St("speed").textContent=Math.round(Math.abs(vt)*3.6)+" km/h · "+_+" Steg "+Math.round(Math.hypot(d,f))+" m"}document.querySelector("footer").textContent="WASD · Boot steuern   /   Leertaste · Bremsen   /   E · Am Steg ein- und aussteigen"}YS(n),Math.hypot(n.x-13,n.z-316)<17&&(St("zone").textContent="Pfadfinderlager"),(mn==="Spielhalle"||mn==="Leitstelle")&&(St("zone").textContent=mn);const h=Mt?.root||st?.root||yt,u=h.visible;fl()&&(Ry(fn,n),St("zone").textContent="Drachenrutsche",St("status").textContent="Drachenrutsche",St("speed").textContent="",c.hidden=St("flight").hidden=St("interact").hidden=!0),vo&&!_n&&!fl()&&(h.visible=!1),bn.render(qt,fn),h.visible=u}Gi(!0);let Hm=!1,Tf=!1;const vu=()=>new Promise(n=>requestAnimationFrame(()=>n()));async function r5(){if(await vu(),await vu(),os.hidden||Sr)return;const n=fn.clone();n.position.set(0,2.6,-5.7),n.lookAt(0,1.25,0),n.updateMatrixWorld();const t=yt.position;U1(0,t),A1(0,t),gm(0,t),V1(0,t),X1(0,t),Z1(0,0,t),qt.updateMatrixWorld();const e=new Fl().setFromProjectionMatrix(new pe().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),i=new qa;if(qt.traverseVisible(r=>{r instanceof ue&&e.intersectsObject(r)&&i.children.push(r)}),await bn.compileAsync(i,n,qt),await vu(),os.hidden||Sr)return;const s=bn.getViewport(new Te);try{bn.setViewport(0,0,128,80),bn.render(qt,n),Hm=!0}finally{bn.setViewport(s)}}const Vm=[["Ben",0,0,"#633824",0,"#e7352e","driver0"],["Noah",0,3,"#e1a553",1,"#008dae","driver1"],["Finn",0,6,"#342133",2,"#f78a12","driver2"],["Emma",1,2,"#a05a2e",2,"#ff00c8","lina"],["Mia",1,13,"#f4bd63",3,"#00ac81","driver4"],["Zoe",1,10,"#281c28",11,"#f23485","driver5"]];function o5(n){const[,t,e,i,s,r]=Vm[n];St("figure").selectedIndex=t,St("hair").selectedIndex=e,St("suit").selectedIndex=s,St("tone").value=i,St("paint").value=r,nc()}Vm.forEach(([n,t,,,,e,i],s)=>{const r=document.createElement("button"),o=new Image;o.alt="",o.src="./"+i+".webp",r.type="button",r.style.setProperty("--team",e),r.setAttribute("aria-label",n+(t?" · Mädchen":" · Junge")),r.append(o,n),St("drivers").append(r),r.onclick=()=>{o5(s),St("avatar").requestSubmit()}});r5().catch(()=>{});let ya=performance.now();function ro(n){if(Tf){Tf=!1,ya=n,requestAnimationFrame(ro);return}let t=Math.min(.1,(n-ya)/1e3);if(ya=n,os.hidden||Sr){const s=!os.hidden||ns.open||!ls.hidden||!!_n||!Hn.hidden;rS(st,s),eS("city",Math.abs(go),s),nS(Ct.phase?"f1":qe?"marine":st?st.truck?"v8":"auto":He()?"rotor":Mt&&!ge?"pony":void 0,vt,s,!!Mt&&!He())}if(!Hn.hidden){requestAnimationFrame(ro);return}if(!os.hidden&&Sr&&Dr&&$S(),!os.hidden||!ls.hidden){requestAnimationFrame(ro);return}const e=t;if(wS(t),Z1(n*.001,t,(Oo()?.root||yt).position),ns.open){ns.render(t),requestAnimationFrame(ro);return}for(;t>0&&Hn.hidden;){const s=Math.min(t,.008333333333333333);i5(s),t-=s}const i=st||(He()?void 0:Mt);BS(e,i?.root,vt,i?wr.get(i.root)?.damage??0:0,!!st,!!st?.truck,ge||Ee||ec()),s5(),St("loading").hidden||(St("loading").hidden=!0),requestAnimationFrame(ro)}requestAnimationFrame(ro);
