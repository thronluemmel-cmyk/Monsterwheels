(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Bd="180",tx=0,a1=1,ex=2,Jm=1,Qm=2,Ls=3,Gs=0,ci=1,Ln=2,pr=0,ga=1,bu=2,c1=3,l1=4,nx=5,Yr=100,ix=101,sx=102,rx=103,ox=104,ax=200,cx=201,lx=202,hx=203,wu=204,Eu=205,fx=206,ux=207,dx=208,px=209,mx=210,gx=211,xx=212,_x=213,vx=214,Tu=0,Au=1,Ru=2,Ea=3,Cu=4,Pu=5,Lu=6,Iu=7,kd=0,Mx=1,yx=2,mr=0,Sx=1,bx=2,wx=3,Ex=4,Tx=5,Ax=6,Rx=7,t2=300,Ta=301,Aa=302,Y0=303,Du=304,Dh=306,qc=1e3,to=1001,Uu=1002,_i=1003,Cx=1004,Gl=1005,Hi=1006,ff=1007,eo=1008,Px=1008,xs=1009,e2=1010,n2=1011,Yc=1012,Hd=1013,uo=1014,hs=1015,Sl=1016,Vd=1017,Gd=1018,Zc=1020,i2=35902,s2=35899,r2=1021,o2=1022,Vi=1023,$c=1026,jc=1027,Uh=1028,Wd=1029,a2=1030,Xd=1031,qd=1033,C0=33776,P0=33777,L0=33778,I0=33779,Nu=35840,Fu=35841,zu=35842,Ou=35843,Bu=36196,ku=37492,Hu=37496,Vu=37808,Gu=37809,Wu=37810,Xu=37811,qu=37812,Yu=37813,Zu=37814,$u=37815,ju=37816,Ku=37817,Ju=37818,Qu=37819,td=37820,ed=37821,nd=36492,id=36494,sd=36495,rd=36283,od=36284,ad=36285,cd=36286,Lx=3200,Ix=3201,Yd=0,Dx=1,or="",fn="srgb",Ra="srgb-linear",Z0="linear",ze="srgb",Fo=7680,h1=519,Ux=512,Nx=513,Fx=514,c2=515,zx=516,Ox=517,Bx=518,kx=519,ld=35044,bl=35048,f1="300 es",fs=2e3,$0=2001;class Oa{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let u1=1234567;const Ac=Math.PI/180,Kc=180/Math.PI;function ms(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[e&63|128]+Nn[e>>8&255]+"-"+Nn[e>>16&255]+Nn[e>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function Zd(n,t){return(n%t+t)%t}function Hx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Vx(n,t,e){return n!==t?(e-n)/(t-n):0}function Rc(n,t,e){return(1-e)*n+e*t}function Gx(n,t,e,i){return Rc(n,t,1-Math.exp(-e*i))}function Wx(n,t=1){return t-Math.abs(Zd(n,t*2)-t)}function Xx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function qx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Yx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Zx(n,t){return n+Math.random()*(t-n)}function $x(n){return n*(.5-Math.random())}function jx(n){n!==void 0&&(u1=n);let t=u1+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kx(n){return n*Ac}function Jx(n){return n*Kc}function Qx(n){return(n&n-1)===0&&n!==0}function t_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function e_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function n_(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*m,c*u,a*l);break;case"YXY":n.set(c*u,a*h,c*m,a*l);break;case"ZYZ":n.set(c*m,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function De(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const he={DEG2RAD:Ac,RAD2DEG:Kc,generateUUID:ms,clamp:de,euclideanModulo:Zd,mapLinear:Hx,inverseLerp:Vx,lerp:Rc,damp:Gx,pingpong:Wx,smoothstep:Xx,smootherstep:qx,randInt:Yx,randFloat:Zx,randFloatSpread:$x,seededRandom:jx,degToRad:Kx,radToDeg:Jx,isPowerOfTwo:Qx,ceilPowerOfTwo:t_,floorPowerOfTwo:e_,setQuaternionFromProperEuler:n_,normalize:De,denormalize:Bi};class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ao{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3];const d=r[o+0],u=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=m,t[e+3]=x;return}if(f!==x||c!==d||l!==u||h!==m){let p=1-a;const g=c*d+l*u+h*m+f*x,M=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){const y=Math.sqrt(v),E=Math.atan2(y,g*M);p=Math.sin(p*E)/y,a=Math.sin(a*E)/y}const _=a*M;if(c=c*p+d*_,l=l*p+u*_,h=h*p+m*_,f=f*p+x*_,p===1-a){const y=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=y,l*=y,h*=y,f*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*f+c*u-l*d,t[e+1]=c*m+h*d+l*f-a*u,t[e+2]=l*m+h*u+a*d-c*f,t[e+3]=h*m-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),d=c(i/2),u=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"YZX":this._x=d*h*f+l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f-d*u*m;break;case"XZY":this._x=d*h*f-l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>f){const u=2*Math.sqrt(1+i-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){const u=2*Math.sqrt(1+a-i-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,i=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(d1.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(d1.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return uf.copy(this).projectOnVector(t),this.sub(uf)}reflect(t){return this.sub(uf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const uf=new I,d1=new Ao;class ce{constructor(t,e,i,s,r,o,a,c,l){ce.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],u=i[5],m=i[8],x=s[0],p=s[3],g=s[6],M=s[1],v=s[4],_=s[7],y=s[2],E=s[5],A=s[8];return r[0]=o*x+a*M+c*y,r[3]=o*p+a*v+c*E,r[6]=o*g+a*_+c*A,r[1]=l*x+h*M+f*y,r[4]=l*p+h*v+f*E,r[7]=l*g+h*_+f*A,r[2]=d*x+u*M+m*y,r[5]=d*p+u*v+m*E,r[8]=d*g+u*_+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,u=l*r-o*c,m=e*f+i*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=f*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(df.makeScale(t,e)),this}rotate(t){return this.premultiply(df.makeRotation(-t)),this}translate(t,e){return this.premultiply(df.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const df=new ce;function l2(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Jc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function i_(){const n=Jc("canvas");return n.style.display="block",n}const p1={};function Qc(n){n in p1||(p1[n]=!0,console.warn(n))}function s_(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const m1=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),g1=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function r_(){const n={enabled:!0,workingColorSpace:Ra,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ze&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ze&&(s.r=xa(s.r),s.g=xa(s.g),s.b=xa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===or?Z0:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qc("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qc("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ra]:{primaries:t,whitePoint:i,transfer:Z0,toXYZ:m1,fromXYZ:g1,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:i,transfer:ze,toXYZ:m1,fromXYZ:g1,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),n}const Ae=r_();function ks(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let zo;class o_{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{zo===void 0&&(zo=Jc("canvas")),zo.width=t.width,zo.height=t.height;const s=zo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=zo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Jc("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ks(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ks(e[i]/255)*255):e[i]=ks(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let a_=0;class $d{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pf(s[o].image)):r.push(pf(s[o]))}else r=pf(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function pf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?o_.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let c_=0;const mf=new I;class Dn extends Oa{constructor(t=Dn.DEFAULT_IMAGE,e=Dn.DEFAULT_MAPPING,i=to,s=to,r=Hi,o=eo,a=Vi,c=xs,l=Dn.DEFAULT_ANISOTROPY,h=or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=ms(),this.name="",this.source=new $d(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(mf).x}get height(){return this.source.getSize(mf).y}get depth(){return this.source.getSize(mf).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==t2)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qc:t.x=t.x-Math.floor(t.x);break;case to:t.x=t.x<0?0:1;break;case Uu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qc:t.y=t.y-Math.floor(t.y);break;case to:t.y=t.y<0?0:1;break;case Uu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=t2;Dn.DEFAULT_ANISOTROPY=1;class Ue{constructor(t=0,e=0,i=0,s=1){Ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],m=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,_=(u+1)/2,y=(g+1)/2,E=(h+d)/4,A=(f+x)/4,C=(m+p)/4;return v>_&&v>y?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=E/i,r=A/i):_>y?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=C/s):y<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),i=A/r,s=C/r),this.set(i,s,r,e),this}let M=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(f-x)/M,this.z=(d-h)/M,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class l_ extends Oa{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Dn(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Hi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new $d(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ws extends l_{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class h2 extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=to,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class h_ extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=to,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ar{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wl.copy(i.boundingBox)),Wl.applyMatrix4(t.matrixWorld),this.union(Wl)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($a),Xl.subVectors(this.max,$a),Oo.subVectors(t.a,$a),Bo.subVectors(t.b,$a),ko.subVectors(t.c,$a),Ks.subVectors(Bo,Oo),Js.subVectors(ko,Bo),Ir.subVectors(Oo,ko);let e=[0,-Ks.z,Ks.y,0,-Js.z,Js.y,0,-Ir.z,Ir.y,Ks.z,0,-Ks.x,Js.z,0,-Js.x,Ir.z,0,-Ir.x,-Ks.y,Ks.x,0,-Js.y,Js.x,0,-Ir.y,Ir.x,0];return!gf(e,Oo,Bo,ko,Xl)||(e=[1,0,0,0,1,0,0,0,1],!gf(e,Oo,Bo,ko,Xl))?!1:(ql.crossVectors(Ks,Js),e=[ql.x,ql.y,ql.z],gf(e,Oo,Bo,ko,Xl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ts=[new I,new I,new I,new I,new I,new I,new I,new I],Di=new I,Wl=new Ar,Oo=new I,Bo=new I,ko=new I,Ks=new I,Js=new I,Ir=new I,$a=new I,Xl=new I,ql=new I,Dr=new I;function gf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Dr.fromArray(n,r);const a=s.x*Math.abs(Dr.x)+s.y*Math.abs(Dr.y)+s.z*Math.abs(Dr.z),c=t.dot(Dr),l=e.dot(Dr),h=i.dot(Dr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const f_=new Ar,ja=new I,xf=new I;class wl{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):f_.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ja.subVectors(t,this.center);const e=ja.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ja,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ja.copy(t.center).add(xf)),this.expandByPoint(ja.copy(t.center).sub(xf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const As=new I,_f=new I,Yl=new I,Qs=new I,vf=new I,Zl=new I,Mf=new I;class f2{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,As)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=As.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(As.copy(this.origin).addScaledVector(this.direction,e),As.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){_f.copy(t).add(e).multiplyScalar(.5),Yl.copy(e).sub(t).normalize(),Qs.copy(this.origin).sub(_f);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Yl),a=Qs.dot(this.direction),c=-Qs.dot(Yl),l=Qs.lengthSq(),h=Math.abs(1-o*o);let f,d,u,m;if(h>0)if(f=o*c-a,d=o*a-c,m=r*h,f>=0)if(d>=-m)if(d<=m){const x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-m?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=m?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(_f).addScaledVector(Yl,d),u}intersectSphere(t,e){As.subVectors(t.center,this.origin);const i=As.dot(this.direction),s=As.dot(As)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,As)!==null}intersectTriangle(t,e,i,s,r){vf.subVectors(e,t),Zl.subVectors(i,t),Mf.crossVectors(vf,Zl);let o=this.direction.dot(Mf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qs.subVectors(this.origin,t);const c=a*this.direction.dot(Zl.crossVectors(Qs,Zl));if(c<0)return null;const l=a*this.direction.dot(vf.cross(Qs));if(l<0||c+l>o)return null;const h=-a*Qs.dot(Mf);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(t,e,i,s,r,o,a,c,l,h,f,d,u,m,x,p){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,d,u,m,x,p)}set(t,e,i,s,r,o,a,c,l,h,f,d,u,m,x,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ho.setFromMatrixColumn(t,0).length(),r=1/Ho.setFromMatrixColumn(t,1).length(),o=1/Ho.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=o*h,u=o*f,m=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+m*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=m+u*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,u=c*f,m=l*h,x=l*f;e[0]=d+x*a,e[4]=m*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,u=c*f,m=l*h,x=l*f;e[0]=d-x*a,e[4]=-o*f,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,u=o*f,m=a*h,x=a*f;e[0]=c*h,e[4]=m*l-u,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=u*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,u=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-d*f,e[8]=m*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+m,e[10]=d-x*f}else if(t.order==="XZY"){const d=o*c,u=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(u_,t,d_)}lookAt(t,e,i){const s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),tr.crossVectors(i,ui),tr.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),tr.crossVectors(i,ui)),tr.normalize(),$l.crossVectors(ui,tr),s[0]=tr.x,s[4]=$l.x,s[8]=ui.x,s[1]=tr.y,s[5]=$l.y,s[9]=ui.y,s[2]=tr.z,s[6]=$l.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],u=i[13],m=i[2],x=i[6],p=i[10],g=i[14],M=i[3],v=i[7],_=i[11],y=i[15],E=s[0],A=s[4],C=s[8],w=s[12],S=s[1],P=s[5],N=s[9],O=s[13],B=s[2],F=s[6],W=s[10],q=s[14],X=s[3],ct=s[7],_t=s[11],Rt=s[15];return r[0]=o*E+a*S+c*B+l*X,r[4]=o*A+a*P+c*F+l*ct,r[8]=o*C+a*N+c*W+l*_t,r[12]=o*w+a*O+c*q+l*Rt,r[1]=h*E+f*S+d*B+u*X,r[5]=h*A+f*P+d*F+u*ct,r[9]=h*C+f*N+d*W+u*_t,r[13]=h*w+f*O+d*q+u*Rt,r[2]=m*E+x*S+p*B+g*X,r[6]=m*A+x*P+p*F+g*ct,r[10]=m*C+x*N+p*W+g*_t,r[14]=m*w+x*O+p*q+g*Rt,r[3]=M*E+v*S+_*B+y*X,r[7]=M*A+v*P+_*F+y*ct,r[11]=M*C+v*N+_*W+y*_t,r[15]=M*w+v*O+_*q+y*Rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],x=t[7],p=t[11],g=t[15];return m*(+r*c*f-s*l*f-r*a*d+i*l*d+s*a*u-i*c*u)+x*(+e*c*u-e*l*d+r*o*d-s*o*u+s*l*h-r*c*h)+p*(+e*l*f-e*a*u-r*o*f+i*o*u+r*a*h-i*l*h)+g*(-s*a*h-e*c*f+e*a*d+s*o*f-i*o*d+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],x=t[13],p=t[14],g=t[15],M=f*p*l-x*d*l+x*c*u-a*p*u-f*c*g+a*d*g,v=m*d*l-h*p*l-m*c*u+o*p*u+h*c*g-o*d*g,_=h*x*l-m*f*l+m*a*u-o*x*u-h*a*g+o*f*g,y=m*f*c-h*x*c-m*a*d+o*x*d+h*a*p-o*f*p,E=e*M+i*v+s*_+r*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=M*A,t[1]=(x*d*r-f*p*r-x*s*u+i*p*u+f*s*g-i*d*g)*A,t[2]=(a*p*r-x*c*r+x*s*l-i*p*l-a*s*g+i*c*g)*A,t[3]=(f*c*r-a*d*r-f*s*l+i*d*l+a*s*u-i*c*u)*A,t[4]=v*A,t[5]=(h*p*r-m*d*r+m*s*u-e*p*u-h*s*g+e*d*g)*A,t[6]=(m*c*r-o*p*r-m*s*l+e*p*l+o*s*g-e*c*g)*A,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*u+e*c*u)*A,t[8]=_*A,t[9]=(m*f*r-h*x*r-m*i*u+e*x*u+h*i*g-e*f*g)*A,t[10]=(o*x*r-m*a*r+m*i*l-e*x*l-o*i*g+e*a*g)*A,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*u-e*a*u)*A,t[12]=y*A,t[13]=(h*x*s-m*f*s+m*i*d-e*x*d-h*i*p+e*f*p)*A,t[14]=(m*a*s-o*x*s-m*i*c+e*x*c+o*i*p-e*a*p)*A,t[15]=(o*f*s-h*a*s+h*i*c-e*f*c-o*i*d+e*a*d)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,u=r*h,m=r*f,x=o*h,p=o*f,g=a*f,M=c*l,v=c*h,_=c*f,y=i.x,E=i.y,A=i.z;return s[0]=(1-(x+g))*y,s[1]=(u+_)*y,s[2]=(m-v)*y,s[3]=0,s[4]=(u-_)*E,s[5]=(1-(d+g))*E,s[6]=(p+M)*E,s[7]=0,s[8]=(m+v)*A,s[9]=(p-M)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Ho.set(s[0],s[1],s[2]).length();const o=Ho.set(s[4],s[5],s[6]).length(),a=Ho.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ui.copy(this);const l=1/r,h=1/o,f=1/a;return Ui.elements[0]*=l,Ui.elements[1]*=l,Ui.elements[2]*=l,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=f,Ui.elements[9]*=f,Ui.elements[10]*=f,e.setFromRotationMatrix(Ui),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=fs,c=!1){const l=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s);let m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===fs)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===$0)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=fs,c=!1){const l=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s);let m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===fs)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===$0)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ho=new I,Ui=new Me,u_=new I(0,0,0),d_=new I(1,1,1),tr=new I,$l=new I,ui=new I,x1=new Me,_1=new Ao;class qi{constructor(t=0,e=0,i=0,s=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-de(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(de(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return x1.makeRotationFromQuaternion(t),this.setFromRotationMatrix(x1,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _1.setFromEuler(this),this.setFromQuaternion(_1,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class jd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let p_=0;const v1=new I,Vo=new Ao,Rs=new Me,jl=new I,Ka=new I,m_=new I,g_=new Ao,M1=new I(1,0,0),y1=new I(0,1,0),S1=new I(0,0,1),b1={type:"added"},x_={type:"removed"},Go={type:"childadded",child:null},yf={type:"childremoved",child:null};class Xe extends Oa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xe.DEFAULT_UP.clone();const t=new I,e=new qi,i=new Ao,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new ce}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vo.setFromAxisAngle(t,e),this.quaternion.multiply(Vo),this}rotateOnWorldAxis(t,e){return Vo.setFromAxisAngle(t,e),this.quaternion.premultiply(Vo),this}rotateX(t){return this.rotateOnAxis(M1,t)}rotateY(t){return this.rotateOnAxis(y1,t)}rotateZ(t){return this.rotateOnAxis(S1,t)}translateOnAxis(t,e){return v1.copy(t).applyQuaternion(this.quaternion),this.position.add(v1.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(M1,t)}translateY(t){return this.translateOnAxis(y1,t)}translateZ(t){return this.translateOnAxis(S1,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?jl.copy(t):jl.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rs.lookAt(Ka,jl,this.up):Rs.lookAt(jl,Ka,this.up),this.quaternion.setFromRotationMatrix(Rs),s&&(Rs.extractRotation(s.matrixWorld),Vo.setFromRotationMatrix(Rs),this.quaternion.premultiply(Vo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(b1),Go.child=t,this.dispatchEvent(Go),Go.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(x_),yf.child=t,this.dispatchEvent(yf),yf.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(b1),Go.child=t,this.dispatchEvent(Go),Go.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,t,m_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,g_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Xe.DEFAULT_UP=new I(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ni=new I,Cs=new I,Sf=new I,Ps=new I,Wo=new I,Xo=new I,w1=new I,bf=new I,wf=new I,Ef=new I,Tf=new Ue,Af=new Ue,Rf=new Ue;class Ci{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ni.subVectors(t,e),s.cross(Ni);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ni.subVectors(s,e),Cs.subVectors(i,e),Sf.subVectors(t,e);const o=Ni.dot(Ni),a=Ni.dot(Cs),c=Ni.dot(Sf),l=Cs.dot(Cs),h=Cs.dot(Sf),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,u=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ps)===null?!1:Ps.x>=0&&Ps.y>=0&&Ps.x+Ps.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ps)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ps.x),c.addScaledVector(o,Ps.y),c.addScaledVector(a,Ps.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Tf.setScalar(0),Af.setScalar(0),Rf.setScalar(0),Tf.fromBufferAttribute(t,e),Af.fromBufferAttribute(t,i),Rf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Tf,r.x),o.addScaledVector(Af,r.y),o.addScaledVector(Rf,r.z),o}static isFrontFacing(t,e,i,s){return Ni.subVectors(i,e),Cs.subVectors(t,e),Ni.cross(Cs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),Cs.subVectors(this.a,this.b),Ni.cross(Cs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ci.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ci.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Ci.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Ci.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ci.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Wo.subVectors(s,i),Xo.subVectors(r,i),bf.subVectors(t,i);const c=Wo.dot(bf),l=Xo.dot(bf);if(c<=0&&l<=0)return e.copy(i);wf.subVectors(t,s);const h=Wo.dot(wf),f=Xo.dot(wf);if(h>=0&&f<=h)return e.copy(s);const d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Wo,o);Ef.subVectors(t,r);const u=Wo.dot(Ef),m=Xo.dot(Ef);if(m>=0&&u<=m)return e.copy(r);const x=u*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(Xo,a);const p=h*m-u*f;if(p<=0&&f-h>=0&&u-m>=0)return w1.subVectors(r,s),a=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(w1,a);const g=1/(p+x+d);return o=x*g,a=d*g,e.copy(i).addScaledVector(Wo,o).addScaledVector(Xo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const u2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},Kl={h:0,s:0,l:0};function Cf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Vt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ae.workingColorSpace){if(t=Zd(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Cf(o,r,t+1/3),this.g=Cf(o,r,t),this.b=Cf(o,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=fn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){const i=u2[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}copyLinearToSRGB(t){return this.r=xa(t.r),this.g=xa(t.g),this.b=xa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return Ae.workingToColorSpace(Fn.copy(this),t),Math.round(de(Fn.r*255,0,255))*65536+Math.round(de(Fn.g*255,0,255))*256+Math.round(de(Fn.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(Fn.copy(this),e);const i=Fn.r,s=Fn.g,r=Fn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=fn){Ae.workingToColorSpace(Fn.copy(this),t);const e=Fn.r,i=Fn.g,s=Fn.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(er),this.setHSL(er.h+t,er.s+e,er.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(er),t.getHSL(Kl);const i=Rc(er.h,Kl.h,e),s=Rc(er.s,Kl.s,e),r=Rc(er.l,Kl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fn=new Vt;Vt.NAMES=u2;let __=0;class Ro extends Oa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=ga,this.side=Gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Eu,this.blendEquation=Yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=h1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fo,this.stencilZFail=Fo,this.stencilZPass=Fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ga&&(i.blending=this.blending),this.side!==Gs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wu&&(i.blendSrc=this.blendSrc),this.blendDst!==Eu&&(i.blendDst=this.blendDst),this.blendEquation!==Yr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ea&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==h1&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class pn extends Ro{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=kd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const mn=new I,Jl=new ot;let v_=0;class kn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:v_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ld,this.updateRanges=[],this.gpuType=hs,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Jl.fromBufferAttribute(this,e),Jl.applyMatrix3(t),this.setXY(e,Jl.x,Jl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Bi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=De(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bi(e,this.array)),e}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bi(e,this.array)),e}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bi(e,this.array)),e}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),i=De(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),i=De(i,this.array),s=De(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),i=De(i,this.array),s=De(s,this.array),r=De(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ld&&(t.usage=this.usage),t}}class d2 extends kn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class p2 extends kn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class oe extends kn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let M_=0;const bi=new Me,Pf=new Xe,qo=new I,di=new Ar,Ja=new Ar,Tn=new I;class an extends Oa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M_++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(l2(t)?p2:d2)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,i){return bi.makeTranslation(t,e,i),this.applyMatrix4(bi),this}scale(t,e,i){return bi.makeScale(t,e,i),this.applyMatrix4(bi),this}lookAt(t){return Pf.lookAt(t),Pf.updateMatrix(),this.applyMatrix4(Pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qo).negate(),this.translate(qo.x,qo.y,qo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ar);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];di.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wl);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ja.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(di.min,Ja.min),di.expandByPoint(Tn),Tn.addVectors(di.max,Ja.max),di.expandByPoint(Tn)):(di.expandByPoint(Ja.min),di.expandByPoint(Ja.max))}di.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Tn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Tn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Tn.fromBufferAttribute(a,l),c&&(qo.fromBufferAttribute(t,l),Tn.add(qo)),s=Math.max(s,i.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new I,c[C]=new I;const l=new I,h=new I,f=new I,d=new ot,u=new ot,m=new ot,x=new I,p=new I;function g(C,w,S){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,S),d.fromBufferAttribute(r,C),u.fromBufferAttribute(r,w),m.fromBufferAttribute(r,S),h.sub(l),f.sub(l),u.sub(d),m.sub(d);const P=1/(u.x*m.y-m.x*u.y);isFinite(P)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(P),p.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(P),a[C].add(x),a[w].add(x),a[S].add(x),c[C].add(p),c[w].add(p),c[S].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,w=M.length;C<w;++C){const S=M[C],P=S.start,N=S.count;for(let O=P,B=P+N;O<B;O+=3)g(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const v=new I,_=new I,y=new I,E=new I;function A(C){y.fromBufferAttribute(s,C),E.copy(y);const w=a[C];v.copy(w),v.sub(y.multiplyScalar(y.dot(w))).normalize(),_.crossVectors(E,w);const P=_.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,P)}for(let C=0,w=M.length;C<w;++C){const S=M[C],P=S.start,N=S.count;for(let O=P,B=P+N;O<B;O+=3)A(t.getX(O+0)),A(t.getX(O+1)),A(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);const s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,f=new I;if(t)for(let d=0,u=t.count;d<u;d+=3){const m=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h);let u=0,m=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let g=0;g<h;g++)d[m++]=l[u++]}return new kn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new an,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){const d=l[h],u=t(d,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){const u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const E1=new Me,Ur=new f2,Ql=new wl,T1=new I,t0=new I,e0=new I,n0=new I,Lf=new I,i0=new I,A1=new I,s0=new I;class te extends Xe{constructor(t=new an,e=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){i0.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],f=r[c];h!==0&&(Lf.fromBufferAttribute(f,t),o?i0.addScaledVector(Lf,h):i0.addScaledVector(Lf.sub(e),h))}e.add(i0)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(r),Ur.copy(t.ray).recast(t.near),!(Ql.containsPoint(Ur.origin)===!1&&(Ur.intersectSphere(Ql,T1)===null||Ur.origin.distanceToSquared(T1)>(t.far-t.near)**2))&&(E1.copy(r).invert(),Ur.copy(t.ray).applyMatrix4(E1),!(i.boundingBox!==null&&Ur.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ur)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){const p=d[m],g=o[p.materialIndex],M=Math.max(p.start,u.start),v=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let _=M,y=v;_<y;_+=3){const E=a.getX(_),A=a.getX(_+1),C=a.getX(_+2);s=r0(this,g,t,i,l,h,f,E,A,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let p=m,g=x;p<g;p+=3){const M=a.getX(p),v=a.getX(p+1),_=a.getX(p+2);s=r0(this,o,t,i,l,h,f,M,v,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){const p=d[m],g=o[p.materialIndex],M=Math.max(p.start,u.start),v=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let _=M,y=v;_<y;_+=3){const E=_,A=_+1,C=_+2;s=r0(this,g,t,i,l,h,f,E,A,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let p=m,g=x;p<g;p+=3){const M=p,v=p+1,_=p+2;s=r0(this,o,t,i,l,h,f,M,v,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function y_(n,t,e,i,s,r,o,a){let c;if(t.side===ci?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Gs,a),c===null)return null;s0.copy(a),s0.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(s0);return l<e.near||l>e.far?null:{distance:l,point:s0.clone(),object:n}}function r0(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,t0),n.getVertexPosition(c,e0),n.getVertexPosition(l,n0);const h=y_(n,t,e,i,t0,e0,n0,A1);if(h){const f=new I;Ci.getBarycoord(A1,t0,e0,n0,f),s&&(h.uv=Ci.getInterpolatedAttribute(s,a,c,l,f,new ot)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,a,c,l,f,new ot)),o&&(h.normal=Ci.getInterpolatedAttribute(o,a,c,l,f,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new I,materialIndex:0};Ci.getNormal(t0,e0,n0,d.normal),h.face=d,h.barycoord=f}return h}class bs extends an{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],f=[];let d=0,u=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(f,2));function m(x,p,g,M,v,_,y,E,A,C,w){const S=_/A,P=y/C,N=_/2,O=y/2,B=E/2,F=A+1,W=C+1;let q=0,X=0;const ct=new I;for(let _t=0;_t<W;_t++){const Rt=_t*P-O;for(let ie=0;ie<F;ie++){const fe=ie*S-N;ct[x]=fe*M,ct[p]=Rt*v,ct[g]=B,l.push(ct.x,ct.y,ct.z),ct[x]=0,ct[p]=0,ct[g]=E>0?1:-1,h.push(ct.x,ct.y,ct.z),f.push(ie/A),f.push(1-_t/C),q+=1}}for(let _t=0;_t<C;_t++)for(let Rt=0;Rt<A;Rt++){const ie=d+Rt+F*_t,fe=d+Rt+F*(_t+1),Ie=d+(Rt+1)+F*(_t+1),Se=d+(Rt+1)+F*_t;c.push(ie,fe,Se),c.push(fe,Ie,Se),X+=6}a.addGroup(u,X,w),u+=X,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ca(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function qn(n){const t={};for(let e=0;e<n.length;e++){const i=Ca(n[e]);for(const s in i)t[s]=i[s]}return t}function S_(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function m2(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}const b_={clone:Ca,merge:qn};var w_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xs extends Ro{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w_,this.fragmentShader=E_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ca(t.uniforms),this.uniformsGroups=S_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class g2 extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=fs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const nr=new I,R1=new ot,C1=new ot;class ii extends g2{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Kc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ac*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kc*2*Math.atan(Math.tan(Ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(nr.x,nr.y).multiplyScalar(-t/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(nr.x,nr.y).multiplyScalar(-t/nr.z)}getViewSize(t,e){return this.getViewBounds(t,R1,C1),e.subVectors(C1,R1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ac*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Yo=-90,Zo=1;class T_ extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ii(Yo,Zo,t,e);s.layers=this.layers,this.add(s);const r=new ii(Yo,Zo,t,e);r.layers=this.layers,this.add(r);const o=new ii(Yo,Zo,t,e);o.layers=this.layers,this.add(o);const a=new ii(Yo,Zo,t,e);a.layers=this.layers,this.add(a);const c=new ii(Yo,Zo,t,e);c.layers=this.layers,this.add(c);const l=new ii(Yo,Zo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===fs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$0)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class x2 extends Dn{constructor(t=[],e=Ta,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class A_ extends Ws{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new x2(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bs(5,5,5),r=new Xs({name:"CubemapFromEquirect",uniforms:Ca(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ci,blending:pr});r.uniforms.tEquirect.value=e;const o=new te(s,r),a=e.minFilter;return e.minFilter===eo&&(e.minFilter=Hi),new T_(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class qt extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const R_={type:"move"};class If{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,i),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;l.inputState.pinching&&d>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(R_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new qt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Kd{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new Kd(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ba extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class C_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ld,this.updateRanges=[],this.version=0,this.uuid=ms()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ms()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ms()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xn=new I;class j0{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.applyMatrix4(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.applyNormalMatrix(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.transformDirection(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Bi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=De(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Bi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Bi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Bi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Bi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),i=De(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),i=De(i,this.array),s=De(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),i=De(i,this.array),s=De(s,this.array),r=De(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new kn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new j0(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Nh extends Ro{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let $o;const Qa=new I,jo=new I,Ko=new I,Jo=new ot,tc=new ot,_2=new Me,o0=new I,ec=new I,a0=new I,P1=new ot,Df=new ot,L1=new ot;class Jd extends Xe{constructor(t=new Nh){if(super(),this.isSprite=!0,this.type="Sprite",$o===void 0){$o=new an;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new C_(e,5);$o.setIndex([0,1,2,0,2,3]),$o.setAttribute("position",new j0(i,3,0,!1)),$o.setAttribute("uv",new j0(i,2,3,!1))}this.geometry=$o,this.material=t,this.center=new ot(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),jo.setFromMatrixScale(this.matrixWorld),_2.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ko.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&jo.multiplyScalar(-Ko.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;c0(o0.set(-.5,-.5,0),Ko,o,jo,s,r),c0(ec.set(.5,-.5,0),Ko,o,jo,s,r),c0(a0.set(.5,.5,0),Ko,o,jo,s,r),P1.set(0,0),Df.set(1,0),L1.set(1,1);let a=t.ray.intersectTriangle(o0,ec,a0,!1,Qa);if(a===null&&(c0(ec.set(-.5,.5,0),Ko,o,jo,s,r),Df.set(0,1),a=t.ray.intersectTriangle(o0,a0,ec,!1,Qa),a===null))return;const c=t.ray.origin.distanceTo(Qa);c<t.near||c>t.far||e.push({distance:c,point:Qa.clone(),uv:Ci.getInterpolation(Qa,o0,ec,a0,P1,Df,L1,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function c0(n,t,e,i,s,r){Jo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(tc.x=r*Jo.x-s*Jo.y,tc.y=s*Jo.x+r*Jo.y):tc.copy(Jo),n.copy(t),n.x+=tc.x,n.y+=tc.y,n.applyMatrix4(_2)}class v2 extends Dn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=_i,h=_i,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class I1 extends kn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Qo=new Me,D1=new Me,l0=[],U1=new Ar,P_=new Me,nc=new te,ic=new wl;class Mi extends te{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new I1(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,P_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ar),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qo),U1.copy(t.boundingBox).applyMatrix4(Qo),this.boundingBox.union(U1)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wl),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qo),ic.copy(t.boundingSphere).applyMatrix4(Qo),this.boundingSphere.union(ic)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(nc.geometry=this.geometry,nc.material=this.material,nc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ic.copy(this.boundingSphere),ic.applyMatrix4(i),t.ray.intersectsSphere(ic)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qo),D1.multiplyMatrices(i,Qo),nc.matrixWorld=D1,nc.raycast(t,l0);for(let o=0,a=l0.length;o<a;o++){const c=l0[o];c.instanceId=r,c.object=this,e.push(c)}l0.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new I1(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new v2(new Float32Array(s*this.count),s,this.count,Uh,hs));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Uf=new I,L_=new I,I_=new ce;class Wr{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Uf.subVectors(i,e).cross(L_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Uf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||I_.getNormalMatrix(t),s=this.coplanarPoint(Uf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Nr=new wl,D_=new ot(.5,.5),h0=new I;class Fh{constructor(t=new Wr,e=new Wr,i=new Wr,s=new Wr,r=new Wr,o=new Wr){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=fs,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],x=r[9],p=r[10],g=r[11],M=r[12],v=r[13],_=r[14],y=r[15];if(s[0].setComponents(l-o,u-h,g-m,y-M).normalize(),s[1].setComponents(l+o,u+h,g+m,y+M).normalize(),s[2].setComponents(l+a,u+f,g+x,y+v).normalize(),s[3].setComponents(l-a,u-f,g-x,y-v).normalize(),i)s[4].setComponents(c,d,p,_).normalize(),s[5].setComponents(l-c,u-d,g-p,y-_).normalize();else if(s[4].setComponents(l-c,u-d,g-p,y-_).normalize(),e===fs)s[5].setComponents(l+c,u+d,g+p,y+_).normalize();else if(e===$0)s[5].setComponents(c,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(t){Nr.center.set(0,0,0);const e=D_.distanceTo(t.center);return Nr.radius=.7071067811865476+e,Nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(h0.x=s.normal.x>0?t.max.x:t.min.x,h0.y=s.normal.y>0?t.max.y:t.min.y,h0.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(h0)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ji extends Dn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class M2 extends Dn{constructor(t,e,i=uo,s,r,o,a=_i,c=_i,l,h=$c,f=1){if(h!==$c&&h!==jc)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:f};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $d(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class y2 extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Qd extends an{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new I,h=new ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){const u=i+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qd(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class en extends an{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],d=[],u=[];let m=0;const x=[],p=i/2;let g=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(u,2));function M(){const _=new I,y=new I;let E=0;const A=(e-t)/i;for(let C=0;C<=r;C++){const w=[],S=C/r,P=S*(e-t)+t;for(let N=0;N<=s;N++){const O=N/s,B=O*c+a,F=Math.sin(B),W=Math.cos(B);y.x=P*F,y.y=-S*i+p,y.z=P*W,f.push(y.x,y.y,y.z),_.set(F,A,W).normalize(),d.push(_.x,_.y,_.z),u.push(O,1-S),w.push(m++)}x.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){const S=x[w][C],P=x[w+1][C],N=x[w+1][C+1],O=x[w][C+1];(t>0||w!==0)&&(h.push(S,P,O),E+=3),(e>0||w!==r-1)&&(h.push(P,N,O),E+=3)}l.addGroup(g,E,0),g+=E}function v(_){const y=m,E=new ot,A=new I;let C=0;const w=_===!0?t:e,S=_===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,p*S,0),d.push(0,S,0),u.push(.5,.5),m++;const P=m;for(let N=0;N<=s;N++){const B=N/s*c+a,F=Math.cos(B),W=Math.sin(B);A.x=w*W,A.y=p*S,A.z=w*F,f.push(A.x,A.y,A.z),d.push(0,S,0),E.x=F*.5+.5,E.y=W*.5*S+.5,u.push(E.x,E.y),m++}for(let N=0;N<s;N++){const O=y+N,B=P+N;_===!0?h.push(B,B+1,O):h.push(B+1,B,O),C+=3}l.addGroup(g,C,_===!0?1:2),g+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gn extends en{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Gn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zh extends an{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const v=new I,_=new I,y=new I;for(let E=0;E<e.length;E+=3)u(e[E+0],v),u(e[E+1],_),u(e[E+2],y),c(v,_,y,M)}function c(M,v,_,y){const E=y+1,A=[];for(let C=0;C<=E;C++){A[C]=[];const w=M.clone().lerp(_,C/E),S=v.clone().lerp(_,C/E),P=E-C;for(let N=0;N<=P;N++)N===0&&C===E?A[C][N]=w:A[C][N]=w.clone().lerp(S,N/P)}for(let C=0;C<E;C++)for(let w=0;w<2*(E-C)-1;w++){const S=Math.floor(w/2);w%2===0?(d(A[C][S+1]),d(A[C+1][S]),d(A[C][S])):(d(A[C][S+1]),d(A[C+1][S+1]),d(A[C+1][S]))}}function l(M){const v=new I;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){const M=new I;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const _=p(M)/2/Math.PI+.5,y=g(M)/Math.PI+.5;o.push(_,1-y)}m(),f()}function f(){for(let M=0;M<o.length;M+=6){const v=o[M+0],_=o[M+2],y=o[M+4],E=Math.max(v,_,y),A=Math.min(v,_,y);E>.9&&A<.1&&(v<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),y<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function u(M,v){const _=M*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function m(){const M=new I,v=new I,_=new I,y=new I,E=new ot,A=new ot,C=new ot;for(let w=0,S=0;w<r.length;w+=9,S+=6){M.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),E.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),y.copy(M).add(v).add(_).divideScalar(3);const P=p(y);x(E,S+0,M,P),x(A,S+2,v,P),x(C,S+4,_,P)}}function x(M,v,_,y){y<0&&M.x===1&&(o[v]=M.x-1),_.x===0&&_.z===0&&(o[v]=y/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zh(t.vertices,t.indices,t.radius,t.details)}}class El extends zh{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new El(t.radius,t.detail)}}class ws{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ot:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new I,s=[],r=[],o=[],a=new I,c=new Me;for(let u=0;u<=t;u++){const m=u/t;s[u]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(de(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(de(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class tp extends ws{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ot){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class U_ extends tp{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ep(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const f0=new I,Nf=new ep,Ff=new ep,zf=new ep;class Co extends ws{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(f0.subVectors(s[0],s[1]).add(s[0]),l=f0);const f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(f0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=f0),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Nf.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,m,x,p),Ff.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,m,x,p),zf.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(Nf.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Ff.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),zf.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(Nf.calc(c),Ff.calc(c),zf.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function N1(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function N_(n,t){const e=1-n;return e*e*t}function F_(n,t){return 2*(1-n)*n*t}function z_(n,t){return n*n*t}function Cc(n,t,e,i){return N_(n,t)+F_(n,e)+z_(n,i)}function O_(n,t){const e=1-n;return e*e*e*t}function B_(n,t){const e=1-n;return 3*e*e*n*t}function k_(n,t){return 3*(1-n)*n*n*t}function H_(n,t){return n*n*n*t}function Pc(n,t,e,i,s){return O_(n,t)+B_(n,e)+k_(n,i)+H_(n,s)}class np extends ws{constructor(t=new ot,e=new ot,i=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ot){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Pc(t,s.x,r.x,o.x,a.x),Pc(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class V_ extends ws{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Pc(t,s.x,r.x,o.x,a.x),Pc(t,s.y,r.y,o.y,a.y),Pc(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class S2 extends ws{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class G_ extends ws{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class b2 extends ws{constructor(t=new ot,e=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ot){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Cc(t,s.x,r.x,o.x),Cc(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class w2 extends ws{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Cc(t,s.x,r.x,o.x),Cc(t,s.y,r.y,o.y),Cc(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class E2 extends ws{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(N1(a,c.x,l.x,h.x,f.x),N1(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ot().fromArray(s))}return this}}var K0=Object.freeze({__proto__:null,ArcCurve:U_,CatmullRomCurve3:Co,CubicBezierCurve:np,CubicBezierCurve3:V_,EllipseCurve:tp,LineCurve:S2,LineCurve3:G_,QuadraticBezierCurve:b2,QuadraticBezierCurve3:w2,SplineCurve:E2});class W_ extends ws{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new K0[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new K0[s.type]().fromJSON(s))}return this}}class F1 extends W_{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new S2(this.currentPoint.clone(),new ot(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new b2(this.currentPoint.clone(),new ot(t,e),new ot(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new np(this.currentPoint.clone(),new ot(t,e),new ot(i,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new E2(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){const l=new tp(t,e,i,s,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Tl extends F1{constructor(t){super(t),this.uuid=ms(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new F1().fromJSON(s))}return this}}function X_(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=T2(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=j_(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let d=e;d<s;d+=e){const u=n[d],m=n[d+1];u<a&&(a=u),m<c&&(c=m),u>h&&(h=u),m>f&&(f=m)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return tl(r,o,e,a,c,l,0),o}function T2(n,t,e,i,s){let r;if(s===av(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=z1(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=z1(o/i|0,n[o],n[o+1],r);return r&&Pa(r,r.next)&&(nl(r),r=r.next),r}function po(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Pa(e,e.next)||on(e.prev,e,e.next)===0)){if(nl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function tl(n,t,e,i,s,r,o){if(!n)return;!o&&r&&ev(n,i,s,r);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?Y_(n,i,s,r):q_(n)){t.push(c.i,n.i,l.i),nl(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Z_(po(n),t),tl(n,t,e,i,s,r,2)):o===2&&$_(n,t,e,i,s,r):tl(po(n),t,e,i,s,r,1);break}}}function q_(n){const t=n.prev,e=n,i=n.next;if(on(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),f=Math.min(a,c,l),d=Math.max(s,r,o),u=Math.max(a,c,l);let m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&_c(s,a,r,c,o,l,m.x,m.y)&&on(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Y_(n,t,e,i){const s=n.prev,r=n,o=n.next;if(on(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,d=o.y,u=Math.min(a,c,l),m=Math.min(h,f,d),x=Math.max(a,c,l),p=Math.max(h,f,d),g=hd(u,m,t,e,i),M=hd(x,p,t,e,i);let v=n.prevZ,_=n.nextZ;for(;v&&v.z>=g&&_&&_.z<=M;){if(v.x>=u&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&_c(a,h,c,f,l,d,v.x,v.y)&&on(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=u&&_.x<=x&&_.y>=m&&_.y<=p&&_!==s&&_!==o&&_c(a,h,c,f,l,d,_.x,_.y)&&on(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=g;){if(v.x>=u&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&_c(a,h,c,f,l,d,v.x,v.y)&&on(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=u&&_.x<=x&&_.y>=m&&_.y<=p&&_!==s&&_!==o&&_c(a,h,c,f,l,d,_.x,_.y)&&on(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Z_(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Pa(i,s)&&R2(i,e,e.next,s)&&el(i,s)&&el(s,i)&&(t.push(i.i,e.i,s.i),nl(e),nl(e.next),e=n=s),e=e.next}while(e!==n);return po(e)}function $_(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&sv(o,a)){let c=C2(o,a);o=po(o,o.next),c=po(c,c.next),tl(o,t,e,i,s,r,0),tl(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function j_(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=T2(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(iv(l))}s.sort(K_);for(let r=0;r<s.length;r++)e=J_(s[r],e);return e}function K_(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function J_(n,t){const e=Q_(n,t);if(!e)return t;const i=C2(e,n);return po(i,i.next),po(e,e.next)}function Q_(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(Pa(n,e))return e;do{if(Pa(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&A2(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){const f=Math.abs(s-e.y)/(i-e.x);el(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&tv(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function tv(n,t){return on(n.prev,n,t.prev)<0&&on(t.next,n,n.next)<0}function ev(n,t,e,i){let s=n;do s.z===0&&(s.z=hd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,nv(s)}function nv(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function hd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function iv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function A2(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function _c(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&A2(n,t,e,i,s,r,o,a)}function sv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!rv(n,t)&&(el(n,t)&&el(t,n)&&ov(n,t)&&(on(n.prev,n,t.prev)||on(n,t.prev,t))||Pa(n,t)&&on(n.prev,n,n.next)>0&&on(t.prev,t,t.next)>0)}function on(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Pa(n,t){return n.x===t.x&&n.y===t.y}function R2(n,t,e,i){const s=d0(on(n,t,e)),r=d0(on(n,t,i)),o=d0(on(e,i,n)),a=d0(on(e,i,t));return!!(s!==r&&o!==a||s===0&&u0(n,e,t)||r===0&&u0(n,i,t)||o===0&&u0(e,n,i)||a===0&&u0(e,t,i))}function u0(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function d0(n){return n>0?1:n<0?-1:0}function rv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&R2(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function el(n,t){return on(n.prev,n,n.next)<0?on(n,t,n.next)>=0&&on(n,n.prev,t)>=0:on(n,t,n.prev)<0||on(n,n.next,t)<0}function ov(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function C2(n,t){const e=fd(n.i,n.x,n.y),i=fd(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function z1(n,t,e,i){const s=fd(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function nl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function fd(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function av(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class cv{static triangulate(t,e,i=2){return X_(t,e,i)}}class Fs{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Fs.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];O1(t),B1(i,t);let o=t.length;e.forEach(O1);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,B1(i,e[c]);const a=cv.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function O1(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function B1(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Oh extends an{constructor(t=new Tl([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:lv;let v,_=!1,y,E,A,C;g&&(v=g.getSpacedPoints(h),_=!0,d=!1,y=g.computeFrenetFrames(h,!1),E=new I,A=new I,C=new I),d||(p=0,u=0,m=0,x=0);const w=a.extractPoints(l);let S=w.shape;const P=w.holes;if(!Fs.isClockWise(S)){S=S.reverse();for(let rt=0,nt=P.length;rt<nt;rt++){const et=P[rt];Fs.isClockWise(et)&&(P[rt]=et.reverse())}}function O(rt){const et=10000000000000001e-36;let tt=rt[0];for(let Mt=1;Mt<=rt.length;Mt++){const lt=Mt%rt.length,yt=rt[lt],se=yt.x-tt.x,ee=yt.y-tt.y,L=se*se+ee*ee,T=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(tt.x),Math.abs(tt.y)),G=et*T*T;if(L<=G){rt.splice(lt,1),Mt--;continue}tt=yt}}O(S),P.forEach(O);const B=P.length,F=S;for(let rt=0;rt<B;rt++){const nt=P[rt];S=S.concat(nt)}function W(rt,nt,et){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(nt,et)}const q=S.length;function X(rt,nt,et){let tt,Mt,lt;const yt=rt.x-nt.x,se=rt.y-nt.y,ee=et.x-rt.x,L=et.y-rt.y,T=yt*yt+se*se,G=yt*L-se*ee;if(Math.abs(G)>Number.EPSILON){const $=Math.sqrt(T),st=Math.sqrt(ee*ee+L*L),K=nt.x-se/$,Ht=nt.y+yt/$,gt=et.x-L/st,Ot=et.y+ee/st,Bt=((gt-K)*L-(Ot-Ht)*ee)/(yt*L-se*ee);tt=K+yt*Bt-rt.x,Mt=Ht+se*Bt-rt.y;const ht=tt*tt+Mt*Mt;if(ht<=2)return new ot(tt,Mt);lt=Math.sqrt(ht/2)}else{let $=!1;yt>Number.EPSILON?ee>Number.EPSILON&&($=!0):yt<-Number.EPSILON?ee<-Number.EPSILON&&($=!0):Math.sign(se)===Math.sign(L)&&($=!0),$?(tt=-se,Mt=yt,lt=Math.sqrt(T)):(tt=yt,Mt=se,lt=Math.sqrt(T/2))}return new ot(tt/lt,Mt/lt)}const ct=[];for(let rt=0,nt=F.length,et=nt-1,tt=rt+1;rt<nt;rt++,et++,tt++)et===nt&&(et=0),tt===nt&&(tt=0),ct[rt]=X(F[rt],F[et],F[tt]);const _t=[];let Rt,ie=ct.concat();for(let rt=0,nt=B;rt<nt;rt++){const et=P[rt];Rt=[];for(let tt=0,Mt=et.length,lt=Mt-1,yt=tt+1;tt<Mt;tt++,lt++,yt++)lt===Mt&&(lt=0),yt===Mt&&(yt=0),Rt[tt]=X(et[tt],et[lt],et[yt]);_t.push(Rt),ie=ie.concat(Rt)}let fe;if(p===0)fe=Fs.triangulateShape(F,P);else{const rt=[],nt=[];for(let et=0;et<p;et++){const tt=et/p,Mt=u*Math.cos(tt*Math.PI/2),lt=m*Math.sin(tt*Math.PI/2)+x;for(let yt=0,se=F.length;yt<se;yt++){const ee=W(F[yt],ct[yt],lt);Xt(ee.x,ee.y,-Mt),tt===0&&rt.push(ee)}for(let yt=0,se=B;yt<se;yt++){const ee=P[yt];Rt=_t[yt];const L=[];for(let T=0,G=ee.length;T<G;T++){const $=W(ee[T],Rt[T],lt);Xt($.x,$.y,-Mt),tt===0&&L.push($)}tt===0&&nt.push(L)}}fe=Fs.triangulateShape(rt,nt)}const Ie=fe.length,Se=m+x;for(let rt=0;rt<q;rt++){const nt=d?W(S[rt],ie[rt],Se):S[rt];_?(A.copy(y.normals[0]).multiplyScalar(nt.x),E.copy(y.binormals[0]).multiplyScalar(nt.y),C.copy(v[0]).add(A).add(E),Xt(C.x,C.y,C.z)):Xt(nt.x,nt.y,0)}for(let rt=1;rt<=h;rt++)for(let nt=0;nt<q;nt++){const et=d?W(S[nt],ie[nt],Se):S[nt];_?(A.copy(y.normals[rt]).multiplyScalar(et.x),E.copy(y.binormals[rt]).multiplyScalar(et.y),C.copy(v[rt]).add(A).add(E),Xt(C.x,C.y,C.z)):Xt(et.x,et.y,f/h*rt)}for(let rt=p-1;rt>=0;rt--){const nt=rt/p,et=u*Math.cos(nt*Math.PI/2),tt=m*Math.sin(nt*Math.PI/2)+x;for(let Mt=0,lt=F.length;Mt<lt;Mt++){const yt=W(F[Mt],ct[Mt],tt);Xt(yt.x,yt.y,f+et)}for(let Mt=0,lt=P.length;Mt<lt;Mt++){const yt=P[Mt];Rt=_t[Mt];for(let se=0,ee=yt.length;se<ee;se++){const L=W(yt[se],Rt[se],tt);_?Xt(L.x,L.y+v[h-1].y,v[h-1].x+et):Xt(L.x,L.y,f+et)}}}Q(),at();function Q(){const rt=s.length/3;if(d){let nt=0,et=q*nt;for(let tt=0;tt<Ie;tt++){const Mt=fe[tt];zt(Mt[2]+et,Mt[1]+et,Mt[0]+et)}nt=h+p*2,et=q*nt;for(let tt=0;tt<Ie;tt++){const Mt=fe[tt];zt(Mt[0]+et,Mt[1]+et,Mt[2]+et)}}else{for(let nt=0;nt<Ie;nt++){const et=fe[nt];zt(et[2],et[1],et[0])}for(let nt=0;nt<Ie;nt++){const et=fe[nt];zt(et[0]+q*h,et[1]+q*h,et[2]+q*h)}}i.addGroup(rt,s.length/3-rt,0)}function at(){const rt=s.length/3;let nt=0;Ut(F,nt),nt+=F.length;for(let et=0,tt=P.length;et<tt;et++){const Mt=P[et];Ut(Mt,nt),nt+=Mt.length}i.addGroup(rt,s.length/3-rt,1)}function Ut(rt,nt){let et=rt.length;for(;--et>=0;){const tt=et;let Mt=et-1;Mt<0&&(Mt=rt.length-1);for(let lt=0,yt=h+p*2;lt<yt;lt++){const se=q*lt,ee=q*(lt+1),L=nt+tt+se,T=nt+Mt+se,G=nt+Mt+ee,$=nt+tt+ee;ge(L,T,G,$)}}}function Xt(rt,nt,et){c.push(rt),c.push(nt),c.push(et)}function zt(rt,nt,et){qe(rt),qe(nt),qe(et);const tt=s.length/3,Mt=M.generateTopUV(i,s,tt-3,tt-2,tt-1);U(Mt[0]),U(Mt[1]),U(Mt[2])}function ge(rt,nt,et,tt){qe(rt),qe(nt),qe(tt),qe(nt),qe(et),qe(tt);const Mt=s.length/3,lt=M.generateSideWallUV(i,s,Mt-6,Mt-3,Mt-2,Mt-1);U(lt[0]),U(lt[1]),U(lt[3]),U(lt[1]),U(lt[2]),U(lt[3])}function qe(rt){s.push(c[rt*3+0]),s.push(c[rt*3+1]),s.push(c[rt*3+2])}function U(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return hv(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new K0[s.type]().fromJSON(s)),new Oh(i,t.options)}}const lv={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new ot(r,o),new ot(a,c),new ot(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[s*3],u=t[s*3+1],m=t[s*3+2],x=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ot(o,1-c),new ot(l,1-f),new ot(d,1-m),new ot(x,1-g)]:[new ot(a,1-c),new ot(h,1-f),new ot(u,1-m),new ot(p,1-g)]}};function hv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Bh extends zh{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Bh(t.radius,t.detail)}}class Un extends an{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,u=[],m=[],x=[],p=[];for(let g=0;g<h;g++){const M=g*d-o;for(let v=0;v<l;v++){const _=v*f-r;m.push(_,-M,0),x.push(0,0,1),p.push(v/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let M=0;M<a;M++){const v=M+l*g,_=M+l*(g+1),y=M+1+l*(g+1),E=M+1+l*g;u.push(v,_,E),u.push(_,y,E)}this.setIndex(u),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.width,t.height,t.widthSegments,t.heightSegments)}}class ip extends an{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let f=t;const d=(e-t)/s,u=new I,m=new ot;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){const g=r+p/i*o;u.x=f*Math.cos(g),u.y=f*Math.sin(g),c.push(u.x,u.y,u.z),l.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=d}for(let x=0;x<s;x++){const p=x*(i+1);for(let g=0;g<i;g++){const M=g+p,v=M,_=M+i+1,y=M+i+2,E=M+1;a.push(v,_,E),a.push(_,y,E)}}this.setIndex(a),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ip(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class sp extends an{constructor(t=new Tl([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new oe(s,3)),this.setAttribute("normal",new oe(r,3)),this.setAttribute("uv",new oe(o,2));function l(h){const f=s.length/3,d=h.extractPoints(e);let u=d.shape;const m=d.holes;Fs.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,g=m.length;p<g;p++){const M=m[p];Fs.isClockWise(M)===!0&&(m[p]=M.reverse())}const x=Fs.triangulateShape(u,m);for(let p=0,g=m.length;p<g;p++){const M=m[p];u=u.concat(M)}for(let p=0,g=u.length;p<g;p++){const M=u[p];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let p=0,g=x.length;p<g;p++){const M=x[p],v=M[0]+f,_=M[1]+f,y=M[2]+f;i.push(v,_,y),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return fv(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new sp(i,t.curveSegments)}}function fv(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Cn extends an{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],f=new I,d=new I,u=[],m=[],x=[],p=[];for(let g=0;g<=i;g++){const M=[],v=g/i;let _=0;g===0&&o===0?_=.5/e:g===i&&c===Math.PI&&(_=-.5/e);for(let y=0;y<=e;y++){const E=y/e;f.x=-t*Math.cos(s+E*r)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(s+E*r)*Math.sin(o+v*a),m.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),p.push(E+_,1-v),M.push(l++)}h.push(M)}for(let g=0;g<i;g++)for(let M=0;M<e;M++){const v=h[g][M+1],_=h[g][M],y=h[g+1][M],E=h[g+1][M+1];(g!==0||o>0)&&u.push(v,_,E),(g!==i-1||c<Math.PI)&&u.push(_,y,E)}this.setIndex(u),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Hn extends an{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new I,f=new I,d=new I;for(let u=0;u<=i;u++)for(let m=0;m<=s;m++){const x=m/s*r,p=u/i*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let m=1;m<=s;m++){const x=(s+1)*u+m-1,p=(s+1)*(u-1)+m-1,g=(s+1)*(u-1)+m,M=(s+1)*u+m;o.push(x,p,M),o.push(p,g,M)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ka extends an{constructor(t=new w2(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,c=new I,l=new ot;let h=new I;const f=[],d=[],u=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(u,2));function x(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),M(),g()}function p(v){h=t.getPointAt(v/e,h);const _=o.normals[v],y=o.binormals[v];for(let E=0;E<=s;E++){const A=E/s*Math.PI*2,C=Math.sin(A),w=-Math.cos(A);c.x=w*_.x+C*y.x,c.y=w*_.y+C*y.y,c.z=w*_.z+C*y.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){const y=(s+1)*(v-1)+(_-1),E=(s+1)*v+(_-1),A=(s+1)*v+_,C=(s+1)*(v-1)+_;m.push(y,E,C),m.push(E,A,C)}}function M(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)l.x=v/e,l.y=_/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ka(new K0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Le extends Ro{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yd,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class P2 extends Le{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class uv extends Ro{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yd,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=kd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class dv extends Ro{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class pv extends Ro{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Of={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class mv{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){const u=l[f],m=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const gv=new mv;class rp{constructor(t){this.manager=t!==void 0?t:gv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}rp.DEFAULT_MATERIAL_NAME="__DEFAULT";const ta=new WeakMap;class xv extends rp{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Of.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=ta.get(o);f===void 0&&(f=[],ta.set(o,f)),f.push({onLoad:e,onError:s})}return o}const a=Jc("img");function c(){h(),e&&e(this);const f=ta.get(this)||[];for(let d=0;d<f.length;d++){const u=f[d];u.onLoad&&u.onLoad(this)}ta.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),Of.remove(`image:${t}`);const d=ta.get(this)||[];for(let u=0;u<d.length;u++){const m=d[u];m.onError&&m.onError(f)}ta.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Of.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class L2 extends rp{constructor(t){super(t)}load(t,e,i,s){const r=new Dn,o=new xv(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class op extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Al extends op{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Bf=new Me,k1=new I,H1=new I;class I2{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=xs,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fh,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;k1.setFromMatrixPosition(t.matrixWorld),e.position.copy(k1),H1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(H1),e.updateMatrixWorld(),Bf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bf,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const V1=new Me,sc=new I,kf=new I;class _v extends I2{constructor(){super(new ii(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new Ue(2,1,1,1),new Ue(0,1,1,1),new Ue(3,1,1,1),new Ue(1,1,1,1),new Ue(3,0,1,1),new Ue(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),sc.setFromMatrixPosition(t.matrixWorld),i.position.copy(sc),kf.copy(i.position),kf.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(kf),i.updateMatrixWorld(),s.makeTranslation(-sc.x,-sc.y,-sc.z),V1.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(V1,i.coordinateSystem,i.reversedDepth)}}class vv extends op{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new _v}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Rl extends g2{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Mv extends I2{constructor(){super(new Rl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mo extends op{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Mv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class yv extends ii{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const G1=new Me;class Sv{constructor(t,e,i=0,s=1/0){this.ray=new f2(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new jd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return G1.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(G1),this}intersectObject(t,e=!0,i=[]){return ud(t,this,i,e),i.sort(W1),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ud(t[s],this,i,e);return i.sort(W1),i}}function W1(n,t){return n.distance-t.distance}function ud(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)ud(r[o],t,e,!0)}}function X1(n,t,e,i){const s=bv(i);switch(e){case r2:return n*t;case Uh:return n*t/s.components*s.byteLength;case Wd:return n*t/s.components*s.byteLength;case a2:return n*t*2/s.components*s.byteLength;case Xd:return n*t*2/s.components*s.byteLength;case o2:return n*t*3/s.components*s.byteLength;case Vi:return n*t*4/s.components*s.byteLength;case qd:return n*t*4/s.components*s.byteLength;case C0:case P0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case L0:case I0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fu:case Ou:return Math.max(n,16)*Math.max(t,8)/4;case Nu:case zu:return Math.max(n,8)*Math.max(t,8)/2;case Bu:case ku:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Wu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Xu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case qu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Yu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Zu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $u:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ju:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ku:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ju:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Qu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case td:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ed:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case nd:case id:case sd:return Math.ceil(n/4)*Math.ceil(t/4)*16;case rd:case od:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ad:case cd:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bv(n){switch(n){case xs:case e2:return{byteLength:1,components:1};case Yc:case n2:case Sl:return{byteLength:2,components:1};case Vd:case Gd:return{byteLength:2,components:4};case uo:case Hd:case hs:return{byteLength:4,components:1};case i2:case s2:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bd);function D2(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function wv(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){const m=f[d],x=f[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){const x=f[u];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ev=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tv=`#ifdef USE_ALPHAHASH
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
#endif`,Av=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lv=`#ifdef USE_AOMAP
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
#endif`,Iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dv=`#ifdef USE_BATCHING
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
#endif`,Uv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ov=`#ifdef USE_IRIDESCENCE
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
#endif`,Bv=`#ifdef USE_BUMPMAP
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
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zv=`#define PI 3.141592653589793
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
} // validated`,$v=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jv=`vec3 transformedNormal = objectNormal;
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
#endif`,Kv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eM="gl_FragColor = linearToOutputTexel( gl_FragColor );",nM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iM=`#ifdef USE_ENVMAP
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
#endif`,sM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rM=`#ifdef USE_ENVMAP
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
#endif`,oM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,aM=`#ifdef USE_ENVMAP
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
#endif`,cM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uM=`#ifdef USE_GRADIENTMAP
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
}`,dM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gM=`uniform bool receiveShadow;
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
#endif`,xM=`#ifdef USE_ENVMAP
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
#endif`,_M=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,MM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,SM=`PhysicalMaterial material;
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
#endif`,bM=`struct PhysicalMaterial {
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
}`,wM=`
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
#endif`,EM=`#if defined( RE_IndirectDiffuse )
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
#endif`,TM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,AM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,RM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,LM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,IM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,DM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,UM=`#if defined( USE_POINTS_UV )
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
#endif`,NM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,FM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,OM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,BM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kM=`#ifdef USE_MORPHTARGETS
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
#endif`,HM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,GM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,WM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,YM=`#ifdef USE_NORMALMAP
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
#endif`,ZM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$M=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,KM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,JM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,QM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t5=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e5=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n5=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i5=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s5=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r5=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c5=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l5=`float getShadowMask() {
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
}`,h5=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f5=`#ifdef USE_SKINNING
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
#endif`,u5=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d5=`#ifdef USE_SKINNING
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
#endif`,p5=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m5=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g5=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x5=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_5=`#ifdef USE_TRANSMISSION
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
#endif`,v5=`#ifdef USE_TRANSMISSION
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
#endif`,M5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b5=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const w5=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E5=`uniform sampler2D t2D;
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
}`,T5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A5=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P5=`#include <common>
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
}`,L5=`#if DEPTH_PACKING == 3200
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
}`,I5=`#define DISTANCE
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
}`,D5=`#define DISTANCE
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
}`,U5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F5=`uniform float scale;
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
}`,z5=`uniform vec3 diffuse;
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
}`,O5=`#include <common>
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
}`,B5=`uniform vec3 diffuse;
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
}`,k5=`#define LAMBERT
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
}`,H5=`#define LAMBERT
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
}`,V5=`#define MATCAP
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
}`,G5=`#define MATCAP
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
}`,W5=`#define NORMAL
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
}`,X5=`#define NORMAL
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
}`,q5=`#define PHONG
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
}`,Y5=`#define PHONG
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
}`,Z5=`#define STANDARD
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
}`,$5=`#define STANDARD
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
}`,j5=`#define TOON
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
}`,K5=`#define TOON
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
}`,J5=`uniform float size;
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
}`,Q5=`uniform vec3 diffuse;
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
}`,t4=`#include <common>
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
}`,e4=`uniform vec3 color;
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
}`,n4=`uniform float rotation;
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
}`,i4=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Ev,alphahash_pars_fragment:Tv,alphamap_fragment:Av,alphamap_pars_fragment:Rv,alphatest_fragment:Cv,alphatest_pars_fragment:Pv,aomap_fragment:Lv,aomap_pars_fragment:Iv,batching_pars_vertex:Dv,batching_vertex:Uv,begin_vertex:Nv,beginnormal_vertex:Fv,bsdfs:zv,iridescence_fragment:Ov,bumpmap_pars_fragment:Bv,clipping_planes_fragment:kv,clipping_planes_pars_fragment:Hv,clipping_planes_pars_vertex:Vv,clipping_planes_vertex:Gv,color_fragment:Wv,color_pars_fragment:Xv,color_pars_vertex:qv,color_vertex:Yv,common:Zv,cube_uv_reflection_fragment:$v,defaultnormal_vertex:jv,displacementmap_pars_vertex:Kv,displacementmap_vertex:Jv,emissivemap_fragment:Qv,emissivemap_pars_fragment:tM,colorspace_fragment:eM,colorspace_pars_fragment:nM,envmap_fragment:iM,envmap_common_pars_fragment:sM,envmap_pars_fragment:rM,envmap_pars_vertex:oM,envmap_physical_pars_fragment:xM,envmap_vertex:aM,fog_vertex:cM,fog_pars_vertex:lM,fog_fragment:hM,fog_pars_fragment:fM,gradientmap_pars_fragment:uM,lightmap_pars_fragment:dM,lights_lambert_fragment:pM,lights_lambert_pars_fragment:mM,lights_pars_begin:gM,lights_toon_fragment:_M,lights_toon_pars_fragment:vM,lights_phong_fragment:MM,lights_phong_pars_fragment:yM,lights_physical_fragment:SM,lights_physical_pars_fragment:bM,lights_fragment_begin:wM,lights_fragment_maps:EM,lights_fragment_end:TM,logdepthbuf_fragment:AM,logdepthbuf_pars_fragment:RM,logdepthbuf_pars_vertex:CM,logdepthbuf_vertex:PM,map_fragment:LM,map_pars_fragment:IM,map_particle_fragment:DM,map_particle_pars_fragment:UM,metalnessmap_fragment:NM,metalnessmap_pars_fragment:FM,morphinstance_vertex:zM,morphcolor_vertex:OM,morphnormal_vertex:BM,morphtarget_pars_vertex:kM,morphtarget_vertex:HM,normal_fragment_begin:VM,normal_fragment_maps:GM,normal_pars_fragment:WM,normal_pars_vertex:XM,normal_vertex:qM,normalmap_pars_fragment:YM,clearcoat_normal_fragment_begin:ZM,clearcoat_normal_fragment_maps:$M,clearcoat_pars_fragment:jM,iridescence_pars_fragment:KM,opaque_fragment:JM,packing:QM,premultiplied_alpha_fragment:t5,project_vertex:e5,dithering_fragment:n5,dithering_pars_fragment:i5,roughnessmap_fragment:s5,roughnessmap_pars_fragment:r5,shadowmap_pars_fragment:o5,shadowmap_pars_vertex:a5,shadowmap_vertex:c5,shadowmask_pars_fragment:l5,skinbase_vertex:h5,skinning_pars_vertex:f5,skinning_vertex:u5,skinnormal_vertex:d5,specularmap_fragment:p5,specularmap_pars_fragment:m5,tonemapping_fragment:g5,tonemapping_pars_fragment:x5,transmission_fragment:_5,transmission_pars_fragment:v5,uv_pars_fragment:M5,uv_pars_vertex:y5,uv_vertex:S5,worldpos_vertex:b5,background_vert:w5,background_frag:E5,backgroundCube_vert:T5,backgroundCube_frag:A5,cube_vert:R5,cube_frag:C5,depth_vert:P5,depth_frag:L5,distanceRGBA_vert:I5,distanceRGBA_frag:D5,equirect_vert:U5,equirect_frag:N5,linedashed_vert:F5,linedashed_frag:z5,meshbasic_vert:O5,meshbasic_frag:B5,meshlambert_vert:k5,meshlambert_frag:H5,meshmatcap_vert:V5,meshmatcap_frag:G5,meshnormal_vert:W5,meshnormal_frag:X5,meshphong_vert:q5,meshphong_frag:Y5,meshphysical_vert:Z5,meshphysical_frag:$5,meshtoon_vert:j5,meshtoon_frag:K5,points_vert:J5,points_frag:Q5,shadow_vert:t4,shadow_frag:e4,sprite_vert:n4,sprite_frag:i4},Et={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},as={basic:{uniforms:qn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:qn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Vt(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:qn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:qn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:qn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Vt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:qn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:qn([Et.points,Et.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:qn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:qn([Et.common,Et.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:qn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:qn([Et.sprite,Et.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:qn([Et.common,Et.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:qn([Et.lights,Et.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};as.physical={uniforms:qn([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const p0={r:0,b:0,g:0},Fr=new qi,s4=new Me;function r4(n,t,e,i,s,r,o){const a=new Vt(0);let c=r===!0?0:1,l,h,f=null,d=0,u=null;function m(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1;const y=m(v);y===null?g(a,c):y&&y.isColor&&(g(y,1),_=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(v,_){const y=m(_);y&&(y.isCubeTexture||y.mapping===Dh)?(h===void 0&&(h=new te(new bs(1,1,1),new Xs({name:"BackgroundCubeMaterial",uniforms:Ca(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fr.copy(_.backgroundRotation),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(s4.makeRotationFromEuler(Fr)),h.material.toneMapped=Ae.getTransfer(y.colorSpace)!==ze,(f!==y||d!==y.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=y,d=y.version,u=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new te(new Un(2,2),new Xs({name:"BackgroundMaterial",uniforms:Ca(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:Gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(y.colorSpace)!==ze,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,_){v.getRGB(p0,m2(n)),i.buffers.color.setClear(p0.r,p0.g,p0.b,_,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,g(a,c)},render:x,addToRenderList:p,dispose:M}}function o4(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(S,P,N,O,B){let F=!1;const W=f(O,N,P);r!==W&&(r=W,l(r.object)),F=u(S,O,N,B),F&&m(S,O,N,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(S,P,N,O),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,P,N){const O=N.wireframe===!0;let B=i[S.id];B===void 0&&(B={},i[S.id]=B);let F=B[P.id];F===void 0&&(F={},B[P.id]=F);let W=F[O];return W===void 0&&(W=d(c()),F[O]=W),W}function d(S){const P=[],N=[],O=[];for(let B=0;B<e;B++)P[B]=0,N[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:O,object:S,attributes:{},index:null}}function u(S,P,N,O){const B=r.attributes,F=P.attributes;let W=0;const q=N.getAttributes();for(const X in q)if(q[X].location>=0){const _t=B[X];let Rt=F[X];if(Rt===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(Rt=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(Rt=S.instanceColor)),_t===void 0||_t.attribute!==Rt||Rt&&_t.data!==Rt.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function m(S,P,N,O){const B={},F=P.attributes;let W=0;const q=N.getAttributes();for(const X in q)if(q[X].location>=0){let _t=F[X];_t===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor));const Rt={};Rt.attribute=_t,_t&&_t.data&&(Rt.data=_t.data),B[X]=Rt,W++}r.attributes=B,r.attributesNum=W,r.index=O}function x(){const S=r.newAttributes;for(let P=0,N=S.length;P<N;P++)S[P]=0}function p(S){g(S,0)}function g(S,P){const N=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;N[S]=1,O[S]===0&&(n.enableVertexAttribArray(S),O[S]=1),B[S]!==P&&(n.vertexAttribDivisor(S,P),B[S]=P)}function M(){const S=r.newAttributes,P=r.enabledAttributes;for(let N=0,O=P.length;N<O;N++)P[N]!==S[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function v(S,P,N,O,B,F,W){W===!0?n.vertexAttribIPointer(S,P,N,B,F):n.vertexAttribPointer(S,P,N,O,B,F)}function _(S,P,N,O){x();const B=O.attributes,F=N.getAttributes(),W=P.defaultAttributeValues;for(const q in F){const X=F[q];if(X.location>=0){let ct=B[q];if(ct===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(ct=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(ct=S.instanceColor)),ct!==void 0){const _t=ct.normalized,Rt=ct.itemSize,ie=t.get(ct);if(ie===void 0)continue;const fe=ie.buffer,Ie=ie.type,Se=ie.bytesPerElement,Q=Ie===n.INT||Ie===n.UNSIGNED_INT||ct.gpuType===Hd;if(ct.isInterleavedBufferAttribute){const at=ct.data,Ut=at.stride,Xt=ct.offset;if(at.isInstancedInterleavedBuffer){for(let zt=0;zt<X.locationSize;zt++)g(X.location+zt,at.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let zt=0;zt<X.locationSize;zt++)p(X.location+zt);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let zt=0;zt<X.locationSize;zt++)v(X.location+zt,Rt/X.locationSize,Ie,_t,Ut*Se,(Xt+Rt/X.locationSize*zt)*Se,Q)}else{if(ct.isInstancedBufferAttribute){for(let at=0;at<X.locationSize;at++)g(X.location+at,ct.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let at=0;at<X.locationSize;at++)p(X.location+at);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let at=0;at<X.locationSize;at++)v(X.location+at,Rt/X.locationSize,Ie,_t,Rt*Se,Rt/X.locationSize*at*Se,Q)}}else if(W!==void 0){const _t=W[q];if(_t!==void 0)switch(_t.length){case 2:n.vertexAttrib2fv(X.location,_t);break;case 3:n.vertexAttrib3fv(X.location,_t);break;case 4:n.vertexAttrib4fv(X.location,_t);break;default:n.vertexAttrib1fv(X.location,_t)}}}}M()}function y(){C();for(const S in i){const P=i[S];for(const N in P){const O=P[N];for(const B in O)h(O[B].object),delete O[B];delete P[N]}delete i[S]}}function E(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const N in P){const O=P[N];for(const B in O)h(O[B].object),delete O[B];delete P[N]}delete i[S.id]}function A(S){for(const P in i){const N=i[P];if(N[S.id]===void 0)continue;const O=N[S.id];for(const B in O)h(O[B].object),delete O[B];delete N[S.id]}}function C(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function a4(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];e.update(u,i,1)}function c(l,h,f,d){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*d[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function c4(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Vi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===Sl&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==xs&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==hs&&!C)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=m>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:y,maxSamples:E}}function l4(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Wr,a=new ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){const m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=n.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{const M=r?0:i,v=M*4;let _=g.clippingState||null;c.value=_,_=h(m,d,v,u);for(let y=0;y!==v;++y)_[y]=e[y];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,m){const x=f!==null?f.length:0;let p=null;if(x!==0){if(p=c.value,m!==!0||p===null){const g=u+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<g)&&(p=new Float32Array(g));for(let v=0,_=u;v!==x;++v,_+=4)o.copy(f[v]).applyMatrix4(M,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function h4(n){let t=new WeakMap;function e(o,a){return a===Y0?o.mapping=Ta:a===Du&&(o.mapping=Aa),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Y0||a===Du)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new A_(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const ua=4,q1=[.125,.215,.35,.446,.526,.582],Zr=20,Hf=new Rl,Y1=new Vt;let Vf=null,Gf=0,Wf=0,Xf=!1;const Xr=(1+Math.sqrt(5))/2,ea=1/Xr,Z1=[new I(-Xr,ea,0),new I(Xr,ea,0),new I(-ea,0,Xr),new I(ea,0,Xr),new I(0,Xr,-ea),new I(0,Xr,ea),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],f4=new I;class $1{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=f4}=r;Vf=this._renderer.getRenderTarget(),Gf=this._renderer.getActiveCubeFace(),Wf=this._renderer.getActiveMipmapLevel(),Xf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=J1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=K1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vf,Gf,Wf),this._renderer.xr.enabled=Xf,t.scissorTest=!1,m0(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ta||t.mapping===Aa?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vf=this._renderer.getRenderTarget(),Gf=this._renderer.getActiveCubeFace(),Wf=this._renderer.getActiveMipmapLevel(),Xf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Hi,minFilter:Hi,generateMipmaps:!1,type:Sl,format:Vi,colorSpace:Ra,depthBuffer:!1},s=j1(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=j1(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u4(r)),this._blurMaterial=d4(r,t,e)}return s}_compileMaterial(t){const e=new te(this._lodPlanes[0],t);this._renderer.compile(e,Hf)}_sceneToCubeUV(t,e,i,s,r){const c=new ii(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(Y1),f.toneMapping=mr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const x=new pn({name:"PMREM.Background",side:ci,depthWrite:!1,depthTest:!1}),p=new te(new bs,x);let g=!1;const M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,g=!0):(x.color.copy(Y1),g=!0);for(let v=0;v<6;v++){const _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));const y=this._cubeSize;m0(s,_*y,v>2?y:0,y,y),f.setRenderTarget(s),g&&f.render(p,c),f.render(t,c)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Ta||t.mapping===Aa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=J1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=K1());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;m0(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Hf)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Z1[(s-r-1)%Z1.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new te(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Zr-1),x=r/m,p=isFinite(r)?1+Math.floor(h*x):Zr;p>Zr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Zr}`);const g=[];let M=0;for(let A=0;A<Zr;++A){const C=A/x,w=Math.exp(-C*C/2);g.push(w),A===0?M+=w:A<p&&(M+=2*w)}for(let A=0;A<g.length;A++)g[A]=g[A]/M;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-i;const _=this._sizeLods[s],y=3*_*(s>v-ua?s-v+ua:0),E=4*(this._cubeSize-_);m0(e,y,E,3*_,2*_),c.setRenderTarget(e),c.render(f,Hf)}}function u4(n){const t=[],e=[],i=[];let s=n;const r=n-ua+1+q1.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-ua?c=q1[o-n+ua-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,x=3,p=2,g=1,M=new Float32Array(x*m*u),v=new Float32Array(p*m*u),_=new Float32Array(g*m*u);for(let E=0;E<u;E++){const A=E%3*2/3-1,C=E>2?0:-1,w=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];M.set(w,x*m*E),v.set(d,p*m*E);const S=[E,E,E,E,E,E];_.set(S,g*m*E)}const y=new an;y.setAttribute("position",new kn(M,x)),y.setAttribute("uv",new kn(v,p)),y.setAttribute("faceIndex",new kn(_,g)),t.push(y),s>ua&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function j1(n,t,e){const i=new Ws(n,t,e);return i.texture.mapping=Dh,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function m0(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function d4(n,t,e){const i=new Float32Array(Zr),s=new I(0,1,0);return new Xs({name:"SphericalGaussianBlur",defines:{n:Zr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ap(),fragmentShader:`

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
		`,blending:pr,depthTest:!1,depthWrite:!1})}function K1(){return new Xs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ap(),fragmentShader:`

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
		`,blending:pr,depthTest:!1,depthWrite:!1})}function J1(){return new Xs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ap(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pr,depthTest:!1,depthWrite:!1})}function ap(){return`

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
	`}function p4(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Y0||c===Du,h=c===Ta||c===Aa;if(l||h){let f=t.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new $1(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new $1(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function m4(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Qc("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function g4(n,t,e,i){const s={},r=new WeakMap;function o(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];const u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){const d=f.attributes;for(const u in d)t.update(d[u],n.ARRAY_BUFFER)}function l(f){const d=[],u=f.index,m=f.attributes.position;let x=0;if(u!==null){const M=u.array;x=u.version;for(let v=0,_=M.length;v<_;v+=3){const y=M[v+0],E=M[v+1],A=M[v+2];d.push(y,E,E,A,A,y)}}else if(m!==void 0){const M=m.array;x=m.version;for(let v=0,_=M.length/3-1;v<_;v+=3){const y=v+0,E=v+1,A=v+2;d.push(y,E,E,A,A,y)}}else return;const p=new(l2(d)?p2:d2)(d,1);p.version=x;const g=r.get(f);g&&t.remove(g),r.set(f,p)}function h(f){const d=r.get(f);if(d){const u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function x4(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*o),e.update(u,i,1)}function l(d,u,m){m!==0&&(n.drawElementsInstanced(i,u,r,d*o,m),e.update(u,i,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,m);let p=0;for(let g=0;g<m;g++)p+=u[g];e.update(p,i,1)}function f(d,u,m,x){if(m===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d.length;g++)l(d[g]/o,u[g],x[g]);else{p.multiDrawElementsInstancedWEBGL(i,u,0,r,d,0,x,0,m);let g=0;for(let M=0;M<m;M++)g+=u[M]*x[M];e.update(g,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function _4(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function v4(n,t,e){const i=new WeakMap,s=new Ue;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let S=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var u=S;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;m===!0&&(_=1),x===!0&&(_=2),p===!0&&(_=3);let y=a.attributes.position.count*_,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const A=new Float32Array(y*E*4*f),C=new h2(A,y,E,f);C.type=hs,C.needsUpdate=!0;const w=_*4;for(let P=0;P<f;P++){const N=g[P],O=M[P],B=v[P],F=y*E*4*P;for(let W=0;W<N.count;W++){const q=W*w;m===!0&&(s.fromBufferAttribute(N,W),A[F+q+0]=s.x,A[F+q+1]=s.y,A[F+q+2]=s.z,A[F+q+3]=0),x===!0&&(s.fromBufferAttribute(O,W),A[F+q+4]=s.x,A[F+q+5]=s.y,A[F+q+6]=s.z,A[F+q+7]=0),p===!0&&(s.fromBufferAttribute(B,W),A[F+q+8]=s.x,A[F+q+9]=s.y,A[F+q+10]=s.z,A[F+q+11]=B.itemSize===4?s.w:1)}}d={count:f,texture:C,size:new ot(y,E)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let p=0;p<l.length;p++)m+=l[p];const x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function M4(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const U2=new Dn,Q1=new M2(1,1),N2=new h2,F2=new h_,z2=new x2,tm=[],em=[],nm=new Float32Array(16),im=new Float32Array(9),sm=new Float32Array(4);function Ha(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=tm[s];if(r===void 0&&(r=new Float32Array(s),tm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function wn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function En(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function kh(n,t){let e=em[t];e===void 0&&(e=new Int32Array(t),em[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function y4(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function S4(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;n.uniform2fv(this.addr,t),En(e,t)}}function b4(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(wn(e,t))return;n.uniform3fv(this.addr,t),En(e,t)}}function w4(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;n.uniform4fv(this.addr,t),En(e,t)}}function E4(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(wn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),En(e,t)}else{if(wn(e,i))return;sm.set(i),n.uniformMatrix2fv(this.addr,!1,sm),En(e,i)}}function T4(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(wn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),En(e,t)}else{if(wn(e,i))return;im.set(i),n.uniformMatrix3fv(this.addr,!1,im),En(e,i)}}function A4(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(wn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),En(e,t)}else{if(wn(e,i))return;nm.set(i),n.uniformMatrix4fv(this.addr,!1,nm),En(e,i)}}function R4(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function C4(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;n.uniform2iv(this.addr,t),En(e,t)}}function P4(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;n.uniform3iv(this.addr,t),En(e,t)}}function L4(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;n.uniform4iv(this.addr,t),En(e,t)}}function I4(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function D4(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;n.uniform2uiv(this.addr,t),En(e,t)}}function U4(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;n.uniform3uiv(this.addr,t),En(e,t)}}function N4(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;n.uniform4uiv(this.addr,t),En(e,t)}}function F4(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Q1.compareFunction=c2,r=Q1):r=U2,e.setTexture2D(t||r,s)}function z4(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||F2,s)}function O4(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||z2,s)}function B4(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||N2,s)}function k4(n){switch(n){case 5126:return y4;case 35664:return S4;case 35665:return b4;case 35666:return w4;case 35674:return E4;case 35675:return T4;case 35676:return A4;case 5124:case 35670:return R4;case 35667:case 35671:return C4;case 35668:case 35672:return P4;case 35669:case 35673:return L4;case 5125:return I4;case 36294:return D4;case 36295:return U4;case 36296:return N4;case 35678:case 36198:case 36298:case 36306:case 35682:return F4;case 35679:case 36299:case 36307:return z4;case 35680:case 36300:case 36308:case 36293:return O4;case 36289:case 36303:case 36311:case 36292:return B4}}function H4(n,t){n.uniform1fv(this.addr,t)}function V4(n,t){const e=Ha(t,this.size,2);n.uniform2fv(this.addr,e)}function G4(n,t){const e=Ha(t,this.size,3);n.uniform3fv(this.addr,e)}function W4(n,t){const e=Ha(t,this.size,4);n.uniform4fv(this.addr,e)}function X4(n,t){const e=Ha(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function q4(n,t){const e=Ha(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Y4(n,t){const e=Ha(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Z4(n,t){n.uniform1iv(this.addr,t)}function $4(n,t){n.uniform2iv(this.addr,t)}function j4(n,t){n.uniform3iv(this.addr,t)}function K4(n,t){n.uniform4iv(this.addr,t)}function J4(n,t){n.uniform1uiv(this.addr,t)}function Q4(n,t){n.uniform2uiv(this.addr,t)}function ty(n,t){n.uniform3uiv(this.addr,t)}function ey(n,t){n.uniform4uiv(this.addr,t)}function ny(n,t,e){const i=this.cache,s=t.length,r=kh(e,s);wn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||U2,r[o])}function iy(n,t,e){const i=this.cache,s=t.length,r=kh(e,s);wn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||F2,r[o])}function sy(n,t,e){const i=this.cache,s=t.length,r=kh(e,s);wn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||z2,r[o])}function ry(n,t,e){const i=this.cache,s=t.length,r=kh(e,s);wn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||N2,r[o])}function oy(n){switch(n){case 5126:return H4;case 35664:return V4;case 35665:return G4;case 35666:return W4;case 35674:return X4;case 35675:return q4;case 35676:return Y4;case 5124:case 35670:return Z4;case 35667:case 35671:return $4;case 35668:case 35672:return j4;case 35669:case 35673:return K4;case 5125:return J4;case 36294:return Q4;case 36295:return ty;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return ry}}class ay{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=k4(e.type)}}class cy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=oy(e.type)}}class ly{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const qf=/(\w+)(\])?(\[|\.)?/g;function rm(n,t){n.seq.push(t),n.map[t.id]=t}function hy(n,t,e){const i=n.name,s=i.length;for(qf.lastIndex=0;;){const r=qf.exec(i),o=qf.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){rm(e,l===void 0?new ay(a,n,t):new cy(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new ly(a),rm(e,f)),e=f}}}class D0{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);hy(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function om(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const fy=37297;let uy=0;function dy(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const am=new ce;function py(n){Ae._getMatrix(am,Ae.workingColorSpace,n);const t=`mat3( ${am.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(n)){case Z0:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function cm(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+dy(n.getShaderSource(t),a)}else return r}function my(n,t){const e=py(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gy(n,t){let e;switch(t){case Sx:e="Linear";break;case bx:e="Reinhard";break;case wx:e="Cineon";break;case Ex:e="ACESFilmic";break;case Ax:e="AgX";break;case Rx:e="Neutral";break;case Tx:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const g0=new I;function xy(){Ae.getLuminanceCoefficients(g0);const n=g0.x.toFixed(4),t=g0.y.toFixed(4),e=g0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _y(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vc).join(`
`)}function vy(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function My(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function vc(n){return n!==""}function lm(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function dd(n){return n.replace(yy,by)}const Sy=new Map;function by(n,t){let e=le[t];if(e===void 0){const i=Sy.get(t);if(i!==void 0)e=le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return dd(e)}const wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fm(n){return n.replace(wy,Ey)}function Ey(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function um(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Ty(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Jm?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Qm?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ls&&(t="SHADOWMAP_TYPE_VSM"),t}function Ay(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ta:case Aa:t="ENVMAP_TYPE_CUBE";break;case Dh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ry(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Aa&&(t="ENVMAP_MODE_REFRACTION"),t}function Cy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case kd:t="ENVMAP_BLENDING_MULTIPLY";break;case Mx:t="ENVMAP_BLENDING_MIX";break;case yx:t="ENVMAP_BLENDING_ADD";break}return t}function Py(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ly(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Ty(e),l=Ay(e),h=Ry(e),f=Cy(e),d=Py(e),u=_y(e),m=vy(r),x=s.createProgram();let p,g,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vc).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vc).join(`
`),g.length>0&&(g+=`
`)):(p=[um(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vc).join(`
`),g=[um(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mr?"#define TONE_MAPPING":"",e.toneMapping!==mr?le.tonemapping_pars_fragment:"",e.toneMapping!==mr?gy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,my("linearToOutputTexel",e.outputColorSpace),xy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vc).join(`
`)),o=dd(o),o=lm(o,e),o=hm(o,e),a=dd(a),a=lm(a,e),a=hm(a,e),o=fm(o),a=fm(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===f1?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===f1?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=M+p+o,_=M+g+a,y=om(s,s.VERTEX_SHADER,v),E=om(s,s.FRAGMENT_SHADER,_);s.attachShader(x,y),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(y)||"",B=s.getShaderInfoLog(E)||"",F=N.trim(),W=O.trim(),q=B.trim();let X=!0,ct=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,y,E);else{const _t=cm(s,y,"vertex"),Rt=cm(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+_t+`
`+Rt)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(W===""||q==="")&&(ct=!1);ct&&(P.diagnostics={runnable:X,programLog:F,vertexShader:{log:W,prefix:p},fragmentShader:{log:q,prefix:g}})}s.deleteShader(y),s.deleteShader(E),C=new D0(s,x),w=My(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,fy)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=uy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=E,this}let Iy=0;class Dy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Uy(t),e.set(t,i)),i}}class Uy{constructor(t){this.id=Iy++,this.code=t,this.usedTimes=0}}function Ny(n,t,e,i,s,r,o){const a=new jd,c=new Dy,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let u=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function p(w,S,P,N,O){const B=N.fog,F=O.geometry,W=w.isMeshStandardMaterial?N.environment:null,q=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),X=q&&q.mapping===Dh?q.image.height:null,ct=m[w.type];w.precision!==null&&(u=s.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));const _t=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Rt=_t!==void 0?_t.length:0;let ie=0;F.morphAttributes.position!==void 0&&(ie=1),F.morphAttributes.normal!==void 0&&(ie=2),F.morphAttributes.color!==void 0&&(ie=3);let fe,Ie,Se,Q;if(ct){const Ce=as[ct];fe=Ce.vertexShader,Ie=Ce.fragmentShader}else fe=w.vertexShader,Ie=w.fragmentShader,c.update(w),Se=c.getVertexShaderID(w),Q=c.getFragmentShaderID(w);const at=n.getRenderTarget(),Ut=n.state.buffers.depth.getReversed(),Xt=O.isInstancedMesh===!0,zt=O.isBatchedMesh===!0,ge=!!w.map,qe=!!w.matcap,U=!!q,rt=!!w.aoMap,nt=!!w.lightMap,et=!!w.bumpMap,tt=!!w.normalMap,Mt=!!w.displacementMap,lt=!!w.emissiveMap,yt=!!w.metalnessMap,se=!!w.roughnessMap,ee=w.anisotropy>0,L=w.clearcoat>0,T=w.dispersion>0,G=w.iridescence>0,$=w.sheen>0,st=w.transmission>0,K=ee&&!!w.anisotropyMap,Ht=L&&!!w.clearcoatMap,gt=L&&!!w.clearcoatNormalMap,Ot=L&&!!w.clearcoatRoughnessMap,Bt=G&&!!w.iridescenceMap,ht=G&&!!w.iridescenceThicknessMap,Ct=$&&!!w.sheenColorMap,Kt=$&&!!w.sheenRoughnessMap,Wt=!!w.specularMap,Tt=!!w.specularColorMap,ae=!!w.specularIntensityMap,z=st&&!!w.transmissionMap,pt=st&&!!w.thicknessMap,bt=!!w.gradientMap,Nt=!!w.alphaMap,ft=w.alphaTest>0,it=!!w.alphaHash,kt=!!w.extensions;let re=mr;w.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(re=n.toneMapping);const Ye={shaderID:ct,shaderType:w.type,shaderName:w.name,vertexShader:fe,fragmentShader:Ie,defines:w.defines,customVertexShaderID:Se,customFragmentShaderID:Q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:zt,batchingColor:zt&&O._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&O.instanceColor!==null,instancingMorph:Xt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:at===null?n.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Ra,alphaToCoverage:!!w.alphaToCoverage,map:ge,matcap:qe,envMap:U,envMapMode:U&&q.mapping,envMapCubeUVHeight:X,aoMap:rt,lightMap:nt,bumpMap:et,normalMap:tt,displacementMap:d&&Mt,emissiveMap:lt,normalMapObjectSpace:tt&&w.normalMapType===Dx,normalMapTangentSpace:tt&&w.normalMapType===Yd,metalnessMap:yt,roughnessMap:se,anisotropy:ee,anisotropyMap:K,clearcoat:L,clearcoatMap:Ht,clearcoatNormalMap:gt,clearcoatRoughnessMap:Ot,dispersion:T,iridescence:G,iridescenceMap:Bt,iridescenceThicknessMap:ht,sheen:$,sheenColorMap:Ct,sheenRoughnessMap:Kt,specularMap:Wt,specularColorMap:Tt,specularIntensityMap:ae,transmission:st,transmissionMap:z,thicknessMap:pt,gradientMap:bt,opaque:w.transparent===!1&&w.blending===ga&&w.alphaToCoverage===!1,alphaMap:Nt,alphaTest:ft,alphaHash:it,combine:w.combine,mapUv:ge&&x(w.map.channel),aoMapUv:rt&&x(w.aoMap.channel),lightMapUv:nt&&x(w.lightMap.channel),bumpMapUv:et&&x(w.bumpMap.channel),normalMapUv:tt&&x(w.normalMap.channel),displacementMapUv:Mt&&x(w.displacementMap.channel),emissiveMapUv:lt&&x(w.emissiveMap.channel),metalnessMapUv:yt&&x(w.metalnessMap.channel),roughnessMapUv:se&&x(w.roughnessMap.channel),anisotropyMapUv:K&&x(w.anisotropyMap.channel),clearcoatMapUv:Ht&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:gt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&x(w.sheenRoughnessMap.channel),specularMapUv:Wt&&x(w.specularMap.channel),specularColorMapUv:Tt&&x(w.specularColorMap.channel),specularIntensityMapUv:ae&&x(w.specularIntensityMap.channel),transmissionMapUv:z&&x(w.transmissionMap.channel),thicknessMapUv:pt&&x(w.thicknessMap.channel),alphaMapUv:Nt&&x(w.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(tt||ee),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!F.attributes.uv&&(ge||Nt),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ut,skinning:O.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:ie,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:ge&&w.map.isVideoTexture===!0&&Ae.getTransfer(w.map.colorSpace)===ze,decodeVideoTextureEmissive:lt&&w.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(w.emissiveMap.colorSpace)===ze,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ln,flipSided:w.side===ci,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:kt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&w.extensions.multiDraw===!0||zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function g(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)S.push(P),S.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(M(S,w),v(S,w),S.push(n.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function M(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function v(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const S=m[w.type];let P;if(S){const N=as[S];P=b_.clone(N.uniforms)}else P=w.uniforms;return P}function y(w,S){let P;for(let N=0,O=h.length;N<O;N++){const B=h[N];if(B.cacheKey===S){P=B,++P.usedTimes;break}}return P===void 0&&(P=new Ly(n,S,w,r),h.push(P)),P}function E(w){if(--w.usedTimes===0){const S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function A(w){c.remove(w)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:_,acquireProgram:y,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:C}}function Fy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function zy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function dm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function pm(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,d,u,m,x,p){let g=n[t];return g===void 0?(g={id:f.id,object:f,geometry:d,material:u,groupOrder:m,renderOrder:f.renderOrder,z:x,group:p},n[t]=g):(g.id=f.id,g.object=f,g.geometry=d,g.material=u,g.groupOrder=m,g.renderOrder=f.renderOrder,g.z=x,g.group=p),t++,g}function a(f,d,u,m,x,p){const g=o(f,d,u,m,x,p);u.transmission>0?i.push(g):u.transparent===!0?s.push(g):e.push(g)}function c(f,d,u,m,x,p){const g=o(f,d,u,m,x,p);u.transmission>0?i.unshift(g):u.transparent===!0?s.unshift(g):e.unshift(g)}function l(f,d){e.length>1&&e.sort(f||zy),i.length>1&&i.sort(d||dm),s.length>1&&s.sort(d||dm)}function h(){for(let f=t,d=n.length;f<d;f++){const u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Oy(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new pm,n.set(i,[o])):s>=r.length?(o=new pm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function By(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Vt};break;case"SpotLight":e={position:new I,direction:new I,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function ky(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Hy=0;function Vy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Gy(n){const t=new By,e=ky(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);const s=new I,r=new Me,o=new Me;function a(l){let h=0,f=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let u=0,m=0,x=0,p=0,g=0,M=0,v=0,_=0,y=0,E=0,A=0;l.sort(Vy);for(let w=0,S=l.length;w<S;w++){const P=l[w],N=P.color,O=P.intensity,B=P.distance,F=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*O,f+=N.g*O,d+=N.b*O;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],O);A++}else if(P.isDirectionalLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const q=P.shadow,X=e.get(P);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,i.directionalShadow[u]=X,i.directionalShadowMap[u]=F,i.directionalShadowMatrix[u]=P.shadow.matrix,M++}i.directional[u]=W,u++}else if(P.isSpotLight){const W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(N).multiplyScalar(O),W.distance=B,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[x]=W;const q=P.shadow;if(P.map&&(i.spotLightMap[y]=P.map,y++,q.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[x]=q.matrix,P.castShadow){const X=e.get(P);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=F,_++}x++}else if(P.isRectAreaLight){const W=t.get(P);W.color.copy(N).multiplyScalar(O),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[p]=W,p++}else if(P.isPointLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const q=P.shadow,X=e.get(P);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,X.shadowCameraNear=q.camera.near,X.shadowCameraFar=q.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=P.shadow.matrix,v++}i.point[m]=W,m++}else if(P.isHemisphereLight){const W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(O),W.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[g]=W,g++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==u||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==p||C.hemiLength!==g||C.numDirectionalShadows!==M||C.numPointShadows!==v||C.numSpotShadows!==_||C.numSpotMaps!==y||C.numLightProbes!==A)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=p,i.point.length=m,i.hemi.length=g,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+y-E,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,C.directionalLength=u,C.pointLength=m,C.spotLength=x,C.rectAreaLength=p,C.hemiLength=g,C.numDirectionalShadows=M,C.numPointShadows=v,C.numSpotShadows=_,C.numSpotMaps=y,C.numLightProbes=A,i.version=Hy++)}function c(l,h){let f=0,d=0,u=0,m=0,x=0;const p=h.matrixWorldInverse;for(let g=0,M=l.length;g<M;g++){const v=l[g];if(v.isDirectionalLight){const _=i.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(v.isSpotLight){const _=i.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(v.isRectAreaLight){const _=i.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){const _=i.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:i}}function mm(n){const t=new Gy(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Wy(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new mm(n),t.set(s,[a])):r>=o.length?(a=new mm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const Xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qy=`uniform sampler2D shadow_pass;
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
}`;function Yy(n,t,e){let i=new Fh;const s=new ot,r=new ot,o=new Ue,a=new dv({depthPacking:Ix}),c=new pv,l={},h=e.maxTextureSize,f={[Gs]:ci,[ci]:Gs,[Ln]:Ln},d=new Xs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Xy,fragmentShader:qy}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const m=new an;m.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new te(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jm;let g=this.type;this.render=function(E,A,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;const w=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(pr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const O=g!==Ls&&this.type===Ls,B=g===Ls&&this.type!==Ls;for(let F=0,W=E.length;F<W;F++){const q=E[F],X=q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const ct=X.getFrameExtents();if(s.multiply(ct),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,X.mapSize.y=r.y)),X.map===null||O===!0||B===!0){const Rt=this.type!==Ls?{minFilter:_i,magFilter:_i}:{};X.map!==null&&X.map.dispose(),X.map=new Ws(s.x,s.y,Rt),X.map.texture.name=q.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const _t=X.getViewportCount();for(let Rt=0;Rt<_t;Rt++){const ie=X.getViewport(Rt);o.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),N.viewport(o),X.updateMatrices(q,Rt),i=X.getFrustum(),_(A,C,X.camera,q,this.type)}X.isPointLightShadow!==!0&&this.type===Ls&&M(X,C),X.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(w,S,P)};function M(E,A){const C=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ws(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,C,d,x,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,C,u,x,null)}function v(E,A,C,w){let S=null;const P=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)S=P;else if(S=C.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const N=S.uuid,O=A.uuid;let B=l[N];B===void 0&&(B={},l[N]=B);let F=B[O];F===void 0&&(F=S.clone(),B[O]=F,A.addEventListener("dispose",y)),S=F}if(S.visible=A.visible,S.wireframe=A.wireframe,w===Ls?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:f[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const N=n.properties.get(S);N.light=C}return S}function _(E,A,C,w,S){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Ls)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const O=t.update(E),B=E.material;if(Array.isArray(B)){const F=O.groups;for(let W=0,q=F.length;W<q;W++){const X=F[W],ct=B[X.materialIndex];if(ct&&ct.visible){const _t=v(E,ct,w,S);E.onBeforeShadow(n,E,A,C,O,_t,X),n.renderBufferDirect(C,null,O,_t,E,X),E.onAfterShadow(n,E,A,C,O,_t,X)}}}else if(B.visible){const F=v(E,B,w,S);E.onBeforeShadow(n,E,A,C,O,F,null),n.renderBufferDirect(C,null,O,F,E,null),E.onAfterShadow(n,E,A,C,O,F,null)}}const N=E.children;for(let O=0,B=N.length;O<B;O++)_(N[O],A,C,w,S)}function y(E){E.target.removeEventListener("dispose",y);for(const C in l){const w=l[C],S=E.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const Zy={[Tu]:Au,[Ru]:Lu,[Cu]:Iu,[Ea]:Pu,[Au]:Tu,[Lu]:Ru,[Iu]:Cu,[Pu]:Ea};function $y(n,t){function e(){let z=!1;const pt=new Ue;let bt=null;const Nt=new Ue(0,0,0,0);return{setMask:function(ft){bt!==ft&&!z&&(n.colorMask(ft,ft,ft,ft),bt=ft)},setLocked:function(ft){z=ft},setClear:function(ft,it,kt,re,Ye){Ye===!0&&(ft*=re,it*=re,kt*=re),pt.set(ft,it,kt,re),Nt.equals(pt)===!1&&(n.clearColor(ft,it,kt,re),Nt.copy(pt))},reset:function(){z=!1,bt=null,Nt.set(-1,0,0,0)}}}function i(){let z=!1,pt=!1,bt=null,Nt=null,ft=null;return{setReversed:function(it){if(pt!==it){const kt=t.get("EXT_clip_control");it?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),pt=it;const re=ft;ft=null,this.setClear(re)}},getReversed:function(){return pt},setTest:function(it){it?at(n.DEPTH_TEST):Ut(n.DEPTH_TEST)},setMask:function(it){bt!==it&&!z&&(n.depthMask(it),bt=it)},setFunc:function(it){if(pt&&(it=Zy[it]),Nt!==it){switch(it){case Tu:n.depthFunc(n.NEVER);break;case Au:n.depthFunc(n.ALWAYS);break;case Ru:n.depthFunc(n.LESS);break;case Ea:n.depthFunc(n.LEQUAL);break;case Cu:n.depthFunc(n.EQUAL);break;case Pu:n.depthFunc(n.GEQUAL);break;case Lu:n.depthFunc(n.GREATER);break;case Iu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Nt=it}},setLocked:function(it){z=it},setClear:function(it){ft!==it&&(pt&&(it=1-it),n.clearDepth(it),ft=it)},reset:function(){z=!1,bt=null,Nt=null,ft=null,pt=!1}}}function s(){let z=!1,pt=null,bt=null,Nt=null,ft=null,it=null,kt=null,re=null,Ye=null;return{setTest:function(Ce){z||(Ce?at(n.STENCIL_TEST):Ut(n.STENCIL_TEST))},setMask:function(Ce){pt!==Ce&&!z&&(n.stencilMask(Ce),pt=Ce)},setFunc:function(Ce,Es,Qi){(bt!==Ce||Nt!==Es||ft!==Qi)&&(n.stencilFunc(Ce,Es,Qi),bt=Ce,Nt=Es,ft=Qi)},setOp:function(Ce,Es,Qi){(it!==Ce||kt!==Es||re!==Qi)&&(n.stencilOp(Ce,Es,Qi),it=Ce,kt=Es,re=Qi)},setLocked:function(Ce){z=Ce},setClear:function(Ce){Ye!==Ce&&(n.clearStencil(Ce),Ye=Ce)},reset:function(){z=!1,pt=null,bt=null,Nt=null,ft=null,it=null,kt=null,re=null,Ye=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},f={},d=new WeakMap,u=[],m=null,x=!1,p=null,g=null,M=null,v=null,_=null,y=null,E=null,A=new Vt(0,0,0),C=0,w=!1,S=null,P=null,N=null,O=null,B=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,q=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=q>=1):X.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=q>=2);let ct=null,_t={};const Rt=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),fe=new Ue().fromArray(Rt),Ie=new Ue().fromArray(ie);function Se(z,pt,bt,Nt){const ft=new Uint8Array(4),it=n.createTexture();n.bindTexture(z,it),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<bt;kt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,Nt,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(pt+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return it}const Q={};Q[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(n.DEPTH_TEST),o.setFunc(Ea),et(!1),tt(a1),at(n.CULL_FACE),rt(pr);function at(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function Ut(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function Xt(z,pt){return f[z]!==pt?(n.bindFramebuffer(z,pt),f[z]=pt,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=pt),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function zt(z,pt){let bt=u,Nt=!1;if(z){bt=d.get(pt),bt===void 0&&(bt=[],d.set(pt,bt));const ft=z.textures;if(bt.length!==ft.length||bt[0]!==n.COLOR_ATTACHMENT0){for(let it=0,kt=ft.length;it<kt;it++)bt[it]=n.COLOR_ATTACHMENT0+it;bt.length=ft.length,Nt=!0}}else bt[0]!==n.BACK&&(bt[0]=n.BACK,Nt=!0);Nt&&n.drawBuffers(bt)}function ge(z){return m!==z?(n.useProgram(z),m=z,!0):!1}const qe={[Yr]:n.FUNC_ADD,[ix]:n.FUNC_SUBTRACT,[sx]:n.FUNC_REVERSE_SUBTRACT};qe[rx]=n.MIN,qe[ox]=n.MAX;const U={[ax]:n.ZERO,[cx]:n.ONE,[lx]:n.SRC_COLOR,[wu]:n.SRC_ALPHA,[mx]:n.SRC_ALPHA_SATURATE,[dx]:n.DST_COLOR,[fx]:n.DST_ALPHA,[hx]:n.ONE_MINUS_SRC_COLOR,[Eu]:n.ONE_MINUS_SRC_ALPHA,[px]:n.ONE_MINUS_DST_COLOR,[ux]:n.ONE_MINUS_DST_ALPHA,[gx]:n.CONSTANT_COLOR,[xx]:n.ONE_MINUS_CONSTANT_COLOR,[_x]:n.CONSTANT_ALPHA,[vx]:n.ONE_MINUS_CONSTANT_ALPHA};function rt(z,pt,bt,Nt,ft,it,kt,re,Ye,Ce){if(z===pr){x===!0&&(Ut(n.BLEND),x=!1);return}if(x===!1&&(at(n.BLEND),x=!0),z!==nx){if(z!==p||Ce!==w){if((g!==Yr||_!==Yr)&&(n.blendEquation(n.FUNC_ADD),g=Yr,_=Yr),Ce)switch(z){case ga:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bu:n.blendFunc(n.ONE,n.ONE);break;case c1:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case l1:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ga:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case c1:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case l1:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,v=null,y=null,E=null,A.set(0,0,0),C=0,p=z,w=Ce}return}ft=ft||pt,it=it||bt,kt=kt||Nt,(pt!==g||ft!==_)&&(n.blendEquationSeparate(qe[pt],qe[ft]),g=pt,_=ft),(bt!==M||Nt!==v||it!==y||kt!==E)&&(n.blendFuncSeparate(U[bt],U[Nt],U[it],U[kt]),M=bt,v=Nt,y=it,E=kt),(re.equals(A)===!1||Ye!==C)&&(n.blendColor(re.r,re.g,re.b,Ye),A.copy(re),C=Ye),p=z,w=!1}function nt(z,pt){z.side===Ln?Ut(n.CULL_FACE):at(n.CULL_FACE);let bt=z.side===ci;pt&&(bt=!bt),et(bt),z.blending===ga&&z.transparent===!1?rt(pr):rt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const Nt=z.stencilWrite;a.setTest(Nt),Nt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),lt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):Ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(z){S!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),S=z)}function tt(z){z!==tx?(at(n.CULL_FACE),z!==P&&(z===a1?n.cullFace(n.BACK):z===ex?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ut(n.CULL_FACE),P=z}function Mt(z){z!==N&&(W&&n.lineWidth(z),N=z)}function lt(z,pt,bt){z?(at(n.POLYGON_OFFSET_FILL),(O!==pt||B!==bt)&&(n.polygonOffset(pt,bt),O=pt,B=bt)):Ut(n.POLYGON_OFFSET_FILL)}function yt(z){z?at(n.SCISSOR_TEST):Ut(n.SCISSOR_TEST)}function se(z){z===void 0&&(z=n.TEXTURE0+F-1),ct!==z&&(n.activeTexture(z),ct=z)}function ee(z,pt,bt){bt===void 0&&(ct===null?bt=n.TEXTURE0+F-1:bt=ct);let Nt=_t[bt];Nt===void 0&&(Nt={type:void 0,texture:void 0},_t[bt]=Nt),(Nt.type!==z||Nt.texture!==pt)&&(ct!==bt&&(n.activeTexture(bt),ct=bt),n.bindTexture(z,pt||Q[z]),Nt.type=z,Nt.texture=pt)}function L(){const z=_t[ct];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ht(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ot(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Bt(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ct(z){fe.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),fe.copy(z))}function Kt(z){Ie.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Ie.copy(z))}function Wt(z,pt){let bt=l.get(pt);bt===void 0&&(bt=new WeakMap,l.set(pt,bt));let Nt=bt.get(z);Nt===void 0&&(Nt=n.getUniformBlockIndex(pt,z.name),bt.set(z,Nt))}function Tt(z,pt){const Nt=l.get(pt).get(z);c.get(pt)!==Nt&&(n.uniformBlockBinding(pt,Nt,z.__bindingPointIndex),c.set(pt,Nt))}function ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ct=null,_t={},f={},d=new WeakMap,u=[],m=null,x=!1,p=null,g=null,M=null,v=null,_=null,y=null,E=null,A=new Vt(0,0,0),C=0,w=!1,S=null,P=null,N=null,O=null,B=null,fe.set(0,0,n.canvas.width,n.canvas.height),Ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:Ut,bindFramebuffer:Xt,drawBuffers:zt,useProgram:ge,setBlending:rt,setMaterial:nt,setFlipSided:et,setCullFace:tt,setLineWidth:Mt,setPolygonOffset:lt,setScissorTest:yt,activeTexture:se,bindTexture:ee,unbindTexture:L,compressedTexImage2D:T,compressedTexImage3D:G,texImage2D:Bt,texImage3D:ht,updateUBOMapping:Wt,uniformBlockBinding:Tt,texStorage2D:gt,texStorage3D:Ot,texSubImage2D:$,texSubImage3D:st,compressedTexSubImage2D:K,compressedTexSubImage3D:Ht,scissor:Ct,viewport:Kt,reset:ae}}function jy(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,h=new WeakMap;let f;const d=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,T){return u?new OffscreenCanvas(L,T):Jc("canvas")}function x(L,T,G){let $=1;const st=ee(L);if((st.width>G||st.height>G)&&($=G/Math.max(st.width,st.height)),$<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const K=Math.floor($*st.width),Ht=Math.floor($*st.height);f===void 0&&(f=m(K,Ht));const gt=T?m(K,Ht):f;return gt.width=K,gt.height=Ht,gt.getContext("2d").drawImage(L,0,0,K,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+K+"x"+Ht+")."),gt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),L;return L}function p(L){return L.generateMipmaps}function g(L){n.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(L,T,G,$,st=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let K=T;if(T===n.RED&&(G===n.FLOAT&&(K=n.R32F),G===n.HALF_FLOAT&&(K=n.R16F),G===n.UNSIGNED_BYTE&&(K=n.R8)),T===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.R8UI),G===n.UNSIGNED_SHORT&&(K=n.R16UI),G===n.UNSIGNED_INT&&(K=n.R32UI),G===n.BYTE&&(K=n.R8I),G===n.SHORT&&(K=n.R16I),G===n.INT&&(K=n.R32I)),T===n.RG&&(G===n.FLOAT&&(K=n.RG32F),G===n.HALF_FLOAT&&(K=n.RG16F),G===n.UNSIGNED_BYTE&&(K=n.RG8)),T===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RG8UI),G===n.UNSIGNED_SHORT&&(K=n.RG16UI),G===n.UNSIGNED_INT&&(K=n.RG32UI),G===n.BYTE&&(K=n.RG8I),G===n.SHORT&&(K=n.RG16I),G===n.INT&&(K=n.RG32I)),T===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGB8UI),G===n.UNSIGNED_SHORT&&(K=n.RGB16UI),G===n.UNSIGNED_INT&&(K=n.RGB32UI),G===n.BYTE&&(K=n.RGB8I),G===n.SHORT&&(K=n.RGB16I),G===n.INT&&(K=n.RGB32I)),T===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),G===n.UNSIGNED_INT&&(K=n.RGBA32UI),G===n.BYTE&&(K=n.RGBA8I),G===n.SHORT&&(K=n.RGBA16I),G===n.INT&&(K=n.RGBA32I)),T===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),T===n.RGBA){const Ht=st?Z0:Ae.getTransfer($);G===n.FLOAT&&(K=n.RGBA32F),G===n.HALF_FLOAT&&(K=n.RGBA16F),G===n.UNSIGNED_BYTE&&(K=Ht===ze?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(L,T){let G;return L?T===null||T===uo||T===Zc?G=n.DEPTH24_STENCIL8:T===hs?G=n.DEPTH32F_STENCIL8:T===Yc&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===uo||T===Zc?G=n.DEPTH_COMPONENT24:T===hs?G=n.DEPTH_COMPONENT32F:T===Yc&&(G=n.DEPTH_COMPONENT16),G}function y(L,T){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==_i&&L.minFilter!==Hi?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function E(L){const T=L.target;T.removeEventListener("dispose",E),C(T),T.isVideoTexture&&h.delete(T)}function A(L){const T=L.target;T.removeEventListener("dispose",A),S(T)}function C(L){const T=i.get(L);if(T.__webglInit===void 0)return;const G=L.source,$=d.get(G);if($){const st=$[T.__cacheKey];st.usedTimes--,st.usedTimes===0&&w(L),Object.keys($).length===0&&d.delete(G)}i.remove(L)}function w(L){const T=i.get(L);n.deleteTexture(T.__webglTexture);const G=L.source,$=d.get(G);delete $[T.__cacheKey],o.memory.textures--}function S(L){const T=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(T.__webglFramebuffer[$]))for(let st=0;st<T.__webglFramebuffer[$].length;st++)n.deleteFramebuffer(T.__webglFramebuffer[$][st]);else n.deleteFramebuffer(T.__webglFramebuffer[$]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[$])}else{if(Array.isArray(T.__webglFramebuffer))for(let $=0;$<T.__webglFramebuffer.length;$++)n.deleteFramebuffer(T.__webglFramebuffer[$]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let $=0;$<T.__webglColorRenderbuffer.length;$++)T.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[$]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const G=L.textures;for(let $=0,st=G.length;$<st;$++){const K=i.get(G[$]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(G[$])}i.remove(L)}let P=0;function N(){P=0}function O(){const L=P;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function B(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function F(L,T){const G=i.get(L);if(L.isVideoTexture&&yt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&G.__version!==L.version){const $=L.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(G,L,T);return}}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+T)}function W(L,T){const G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){Q(G,L,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+T)}function q(L,T){const G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){Q(G,L,T);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+T)}function X(L,T){const G=i.get(L);if(L.version>0&&G.__version!==L.version){at(G,L,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+T)}const ct={[qc]:n.REPEAT,[to]:n.CLAMP_TO_EDGE,[Uu]:n.MIRRORED_REPEAT},_t={[_i]:n.NEAREST,[Cx]:n.NEAREST_MIPMAP_NEAREST,[Gl]:n.NEAREST_MIPMAP_LINEAR,[Hi]:n.LINEAR,[ff]:n.LINEAR_MIPMAP_NEAREST,[eo]:n.LINEAR_MIPMAP_LINEAR},Rt={[Ux]:n.NEVER,[kx]:n.ALWAYS,[Nx]:n.LESS,[c2]:n.LEQUAL,[Fx]:n.EQUAL,[Bx]:n.GEQUAL,[zx]:n.GREATER,[Ox]:n.NOTEQUAL};function ie(L,T){if(T.type===hs&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Hi||T.magFilter===ff||T.magFilter===Gl||T.magFilter===eo||T.minFilter===Hi||T.minFilter===ff||T.minFilter===Gl||T.minFilter===eo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ct[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ct[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ct[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,_t[T.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,_t[T.minFilter]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Rt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===_i||T.minFilter!==Gl&&T.minFilter!==eo||T.type===hs&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function fe(L,T){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",E));const $=T.source;let st=d.get($);st===void 0&&(st={},d.set($,st));const K=B(T);if(K!==L.__cacheKey){st[K]===void 0&&(st[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),st[K].usedTimes++;const Ht=st[L.__cacheKey];Ht!==void 0&&(st[L.__cacheKey].usedTimes--,Ht.usedTimes===0&&w(T)),L.__cacheKey=K,L.__webglTexture=st[K].texture}return G}function Ie(L,T,G){return Math.floor(Math.floor(L/G)/T)}function Se(L,T,G,$){const K=L.updateRanges;if(K.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,G,$,T.data);else{K.sort((ht,Ct)=>ht.start-Ct.start);let Ht=0;for(let ht=1;ht<K.length;ht++){const Ct=K[Ht],Kt=K[ht],Wt=Ct.start+Ct.count,Tt=Ie(Kt.start,T.width,4),ae=Ie(Ct.start,T.width,4);Kt.start<=Wt+1&&Tt===ae&&Ie(Kt.start+Kt.count-1,T.width,4)===Tt?Ct.count=Math.max(Ct.count,Kt.start+Kt.count-Ct.start):(++Ht,K[Ht]=Kt)}K.length=Ht+1;const gt=n.getParameter(n.UNPACK_ROW_LENGTH),Ot=n.getParameter(n.UNPACK_SKIP_PIXELS),Bt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let ht=0,Ct=K.length;ht<Ct;ht++){const Kt=K[ht],Wt=Math.floor(Kt.start/4),Tt=Math.ceil(Kt.count/4),ae=Wt%T.width,z=Math.floor(Wt/T.width),pt=Tt,bt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),e.texSubImage2D(n.TEXTURE_2D,0,ae,z,pt,bt,G,$,T.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,gt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ot),n.pixelStorei(n.UNPACK_SKIP_ROWS,Bt)}}function Q(L,T,G){let $=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&($=n.TEXTURE_3D);const st=fe(L,T),K=T.source;e.bindTexture($,L.__webglTexture,n.TEXTURE0+G);const Ht=i.get(K);if(K.version!==Ht.__version||st===!0){e.activeTexture(n.TEXTURE0+G);const gt=Ae.getPrimaries(Ae.workingColorSpace),Ot=T.colorSpace===or?null:Ae.getPrimaries(T.colorSpace),Bt=T.colorSpace===or||gt===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let ht=x(T.image,!1,s.maxTextureSize);ht=se(T,ht);const Ct=r.convert(T.format,T.colorSpace),Kt=r.convert(T.type);let Wt=v(T.internalFormat,Ct,Kt,T.colorSpace,T.isVideoTexture);ie($,T);let Tt;const ae=T.mipmaps,z=T.isVideoTexture!==!0,pt=Ht.__version===void 0||st===!0,bt=K.dataReady,Nt=y(T,ht);if(T.isDepthTexture)Wt=_(T.format===jc,T.type),pt&&(z?e.texStorage2D(n.TEXTURE_2D,1,Wt,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,Wt,ht.width,ht.height,0,Ct,Kt,null));else if(T.isDataTexture)if(ae.length>0){z&&pt&&e.texStorage2D(n.TEXTURE_2D,Nt,Wt,ae[0].width,ae[0].height);for(let ft=0,it=ae.length;ft<it;ft++)Tt=ae[ft],z?bt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Tt.width,Tt.height,Ct,Kt,Tt.data):e.texImage2D(n.TEXTURE_2D,ft,Wt,Tt.width,Tt.height,0,Ct,Kt,Tt.data);T.generateMipmaps=!1}else z?(pt&&e.texStorage2D(n.TEXTURE_2D,Nt,Wt,ht.width,ht.height),bt&&Se(T,ht,Ct,Kt)):e.texImage2D(n.TEXTURE_2D,0,Wt,ht.width,ht.height,0,Ct,Kt,ht.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){z&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,Wt,ae[0].width,ae[0].height,ht.depth);for(let ft=0,it=ae.length;ft<it;ft++)if(Tt=ae[ft],T.format!==Vi)if(Ct!==null)if(z){if(bt)if(T.layerUpdates.size>0){const kt=X1(Tt.width,Tt.height,T.format,T.type);for(const re of T.layerUpdates){const Ye=Tt.data.subarray(re*kt/Tt.data.BYTES_PER_ELEMENT,(re+1)*kt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,re,Tt.width,Tt.height,1,Ct,Ye)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Tt.width,Tt.height,ht.depth,Ct,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,Wt,Tt.width,Tt.height,ht.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Tt.width,Tt.height,ht.depth,Ct,Kt,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,Wt,Tt.width,Tt.height,ht.depth,0,Ct,Kt,Tt.data)}else{z&&pt&&e.texStorage2D(n.TEXTURE_2D,Nt,Wt,ae[0].width,ae[0].height);for(let ft=0,it=ae.length;ft<it;ft++)Tt=ae[ft],T.format!==Vi?Ct!==null?z?bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Tt.width,Tt.height,Ct,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,Wt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?bt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Tt.width,Tt.height,Ct,Kt,Tt.data):e.texImage2D(n.TEXTURE_2D,ft,Wt,Tt.width,Tt.height,0,Ct,Kt,Tt.data)}else if(T.isDataArrayTexture)if(z){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,Wt,ht.width,ht.height,ht.depth),bt)if(T.layerUpdates.size>0){const ft=X1(ht.width,ht.height,T.format,T.type);for(const it of T.layerUpdates){const kt=ht.data.subarray(it*ft/ht.data.BYTES_PER_ELEMENT,(it+1)*ft/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,it,ht.width,ht.height,1,Ct,Kt,kt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Ct,Kt,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Wt,ht.width,ht.height,ht.depth,0,Ct,Kt,ht.data);else if(T.isData3DTexture)z?(pt&&e.texStorage3D(n.TEXTURE_3D,Nt,Wt,ht.width,ht.height,ht.depth),bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Ct,Kt,ht.data)):e.texImage3D(n.TEXTURE_3D,0,Wt,ht.width,ht.height,ht.depth,0,Ct,Kt,ht.data);else if(T.isFramebufferTexture){if(pt)if(z)e.texStorage2D(n.TEXTURE_2D,Nt,Wt,ht.width,ht.height);else{let ft=ht.width,it=ht.height;for(let kt=0;kt<Nt;kt++)e.texImage2D(n.TEXTURE_2D,kt,Wt,ft,it,0,Ct,Kt,null),ft>>=1,it>>=1}}else if(ae.length>0){if(z&&pt){const ft=ee(ae[0]);e.texStorage2D(n.TEXTURE_2D,Nt,Wt,ft.width,ft.height)}for(let ft=0,it=ae.length;ft<it;ft++)Tt=ae[ft],z?bt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Ct,Kt,Tt):e.texImage2D(n.TEXTURE_2D,ft,Wt,Ct,Kt,Tt);T.generateMipmaps=!1}else if(z){if(pt){const ft=ee(ht);e.texStorage2D(n.TEXTURE_2D,Nt,Wt,ft.width,ft.height)}bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,Kt,ht)}else e.texImage2D(n.TEXTURE_2D,0,Wt,Ct,Kt,ht);p(T)&&g($),Ht.__version=K.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function at(L,T,G){if(T.image.length!==6)return;const $=fe(L,T),st=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+G);const K=i.get(st);if(st.version!==K.__version||$===!0){e.activeTexture(n.TEXTURE0+G);const Ht=Ae.getPrimaries(Ae.workingColorSpace),gt=T.colorSpace===or?null:Ae.getPrimaries(T.colorSpace),Ot=T.colorSpace===or||Ht===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);const Bt=T.isCompressedTexture||T.image[0].isCompressedTexture,ht=T.image[0]&&T.image[0].isDataTexture,Ct=[];for(let it=0;it<6;it++)!Bt&&!ht?Ct[it]=x(T.image[it],!0,s.maxCubemapSize):Ct[it]=ht?T.image[it].image:T.image[it],Ct[it]=se(T,Ct[it]);const Kt=Ct[0],Wt=r.convert(T.format,T.colorSpace),Tt=r.convert(T.type),ae=v(T.internalFormat,Wt,Tt,T.colorSpace),z=T.isVideoTexture!==!0,pt=K.__version===void 0||$===!0,bt=st.dataReady;let Nt=y(T,Kt);ie(n.TEXTURE_CUBE_MAP,T);let ft;if(Bt){z&&pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,ae,Kt.width,Kt.height);for(let it=0;it<6;it++){ft=Ct[it].mipmaps;for(let kt=0;kt<ft.length;kt++){const re=ft[kt];T.format!==Vi?Wt!==null?z?bt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,kt,0,0,re.width,re.height,Wt,re.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,kt,ae,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,kt,0,0,re.width,re.height,Wt,Tt,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,kt,ae,re.width,re.height,0,Wt,Tt,re.data)}}}else{if(ft=T.mipmaps,z&&pt){ft.length>0&&Nt++;const it=ee(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,ae,it.width,it.height)}for(let it=0;it<6;it++)if(ht){z?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ct[it].width,Ct[it].height,Wt,Tt,Ct[it].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ae,Ct[it].width,Ct[it].height,0,Wt,Tt,Ct[it].data);for(let kt=0;kt<ft.length;kt++){const Ye=ft[kt].image[it].image;z?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,kt+1,0,0,Ye.width,Ye.height,Wt,Tt,Ye.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,kt+1,ae,Ye.width,Ye.height,0,Wt,Tt,Ye.data)}}else{z?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Wt,Tt,Ct[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ae,Wt,Tt,Ct[it]);for(let kt=0;kt<ft.length;kt++){const re=ft[kt];z?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,kt+1,0,0,Wt,Tt,re.image[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,kt+1,ae,Wt,Tt,re.image[it])}}}p(T)&&g(n.TEXTURE_CUBE_MAP),K.__version=st.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Ut(L,T,G,$,st,K){const Ht=r.convert(G.format,G.colorSpace),gt=r.convert(G.type),Ot=v(G.internalFormat,Ht,gt,G.colorSpace),Bt=i.get(T),ht=i.get(G);if(ht.__renderTarget=T,!Bt.__hasExternalTextures){const Ct=Math.max(1,T.width>>K),Kt=Math.max(1,T.height>>K);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,K,Ot,Ct,Kt,T.depth,0,Ht,gt,null):e.texImage2D(st,K,Ot,Ct,Kt,0,Ht,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),lt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,st,ht.__webglTexture,0,Mt(T)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,st,ht.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(L,T,G){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){const $=T.depthTexture,st=$&&$.isDepthTexture?$.type:null,K=_(T.stencilBuffer,st),Ht=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=Mt(T);lt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,K,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,K,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,K,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ht,n.RENDERBUFFER,L)}else{const $=T.textures;for(let st=0;st<$.length;st++){const K=$[st],Ht=r.convert(K.format,K.colorSpace),gt=r.convert(K.type),Ot=v(K.internalFormat,Ht,gt,K.colorSpace),Bt=Mt(T);G&&lt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,Ot,T.width,T.height):lt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt,Ot,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ot,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(T.depthTexture);$.__renderTarget=T,(!$.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),F(T.depthTexture,0);const st=$.__webglTexture,K=Mt(T);if(T.depthTexture.format===$c)lt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(T.depthTexture.format===jc)lt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function ge(L){const T=i.get(L),G=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const $=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),$){const st=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,$.removeEventListener("dispose",st)};$.addEventListener("dispose",st),T.__depthDisposeCallback=st}T.__boundDepthTexture=$}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const $=L.texture.mipmaps;$&&$.length>0?zt(T.__webglFramebuffer[0],L):zt(T.__webglFramebuffer,L)}else if(G){T.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[$]),T.__webglDepthbuffer[$]===void 0)T.__webglDepthbuffer[$]=n.createRenderbuffer(),Xt(T.__webglDepthbuffer[$],L,!1);else{const st=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,K)}}else{const $=L.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Xt(T.__webglDepthbuffer,L,!1);else{const st=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,K)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(L,T,G){const $=i.get(L);T!==void 0&&Ut($.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&ge(L)}function U(L){const T=L.texture,G=i.get(L),$=i.get(T);L.addEventListener("dispose",A);const st=L.textures,K=L.isWebGLCubeRenderTarget===!0,Ht=st.length>1;if(Ht||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=T.version,o.memory.textures++),K){G.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[gt]=[];for(let Ot=0;Ot<T.mipmaps.length;Ot++)G.__webglFramebuffer[gt][Ot]=n.createFramebuffer()}else G.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let gt=0;gt<T.mipmaps.length;gt++)G.__webglFramebuffer[gt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Ht)for(let gt=0,Ot=st.length;gt<Ot;gt++){const Bt=i.get(st[gt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&lt(L)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let gt=0;gt<st.length;gt++){const Ot=st[gt];G.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[gt]);const Bt=r.convert(Ot.format,Ot.colorSpace),ht=r.convert(Ot.type),Ct=v(Ot.internalFormat,Bt,ht,Ot.colorSpace,L.isXRRenderTarget===!0),Kt=Mt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt,Ct,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,G.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Xt(G.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),ie(n.TEXTURE_CUBE_MAP,T);for(let gt=0;gt<6;gt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ot=0;Ot<T.mipmaps.length;Ot++)Ut(G.__webglFramebuffer[gt][Ot],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ot);else Ut(G.__webglFramebuffer[gt],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);p(T)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let gt=0,Ot=st.length;gt<Ot;gt++){const Bt=st[gt],ht=i.get(Bt);let Ct=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ct=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ct,ht.__webglTexture),ie(Ct,Bt),Ut(G.__webglFramebuffer,L,Bt,n.COLOR_ATTACHMENT0+gt,Ct,0),p(Bt)&&g(Ct)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(gt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,$.__webglTexture),ie(gt,T),T.mipmaps&&T.mipmaps.length>0)for(let Ot=0;Ot<T.mipmaps.length;Ot++)Ut(G.__webglFramebuffer[Ot],L,T,n.COLOR_ATTACHMENT0,gt,Ot);else Ut(G.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,gt,0);p(T)&&g(gt),e.unbindTexture()}L.depthBuffer&&ge(L)}function rt(L){const T=L.textures;for(let G=0,$=T.length;G<$;G++){const st=T[G];if(p(st)){const K=M(L),Ht=i.get(st).__webglTexture;e.bindTexture(K,Ht),g(K),e.unbindTexture()}}}const nt=[],et=[];function tt(L){if(L.samples>0){if(lt(L)===!1){const T=L.textures,G=L.width,$=L.height;let st=n.COLOR_BUFFER_BIT;const K=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ht=i.get(L),gt=T.length>1;if(gt)for(let Bt=0;Bt<T.length;Bt++)e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer);const Ot=L.texture.mipmaps;Ot&&Ot.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Bt=0;Bt<T.length;Bt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[Bt]);const ht=i.get(T[Bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ht,0)}n.blitFramebuffer(0,0,G,$,0,0,G,$,st,n.NEAREST),c===!0&&(nt.length=0,et.length=0,nt.push(n.COLOR_ATTACHMENT0+Bt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(nt.push(K),et.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,et)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let Bt=0;Bt<T.length;Bt++){e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[Bt]);const ht=i.get(T[Bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Mt(L){return Math.min(s.maxSamples,L.samples)}function lt(L){const T=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function yt(L){const T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function se(L,T){const G=L.colorSpace,$=L.format,st=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==Ra&&G!==or&&(Ae.getTransfer(G)===ze?($!==Vi||st!==xs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function ee(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=F,this.setTexture2DArray=W,this.setTexture3D=q,this.setTextureCube=X,this.rebindTextures=qe,this.setupRenderTarget=U,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=lt}function Ky(n,t){function e(i,s=or){let r;const o=Ae.getTransfer(s);if(i===xs)return n.UNSIGNED_BYTE;if(i===Vd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===i2)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===s2)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===e2)return n.BYTE;if(i===n2)return n.SHORT;if(i===Yc)return n.UNSIGNED_SHORT;if(i===Hd)return n.INT;if(i===uo)return n.UNSIGNED_INT;if(i===hs)return n.FLOAT;if(i===Sl)return n.HALF_FLOAT;if(i===r2)return n.ALPHA;if(i===o2)return n.RGB;if(i===Vi)return n.RGBA;if(i===$c)return n.DEPTH_COMPONENT;if(i===jc)return n.DEPTH_STENCIL;if(i===Uh)return n.RED;if(i===Wd)return n.RED_INTEGER;if(i===a2)return n.RG;if(i===Xd)return n.RG_INTEGER;if(i===qd)return n.RGBA_INTEGER;if(i===C0||i===P0||i===L0||i===I0)if(o===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===C0)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===P0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===L0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===I0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===C0)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===P0)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===L0)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===I0)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nu||i===Fu||i===zu||i===Ou)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ou)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bu||i===ku||i===Hu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bu||i===ku)return o===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vu||i===Gu||i===Wu||i===Xu||i===qu||i===Yu||i===Zu||i===$u||i===ju||i===Ku||i===Ju||i===Qu||i===td||i===ed)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$u)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ju)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ku)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ju)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===td)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ed)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nd||i===id||i===sd)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===nd)return o===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===id)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rd||i===od||i===ad||i===cd)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===rd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===od)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ad)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zc?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qy=`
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

}`;class tS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new y2(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Xs({vertexShader:Jy,fragmentShader:Qy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class eS extends Oa{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,m=null;const x=typeof XRWebGLBinding<"u",p=new tS,g={},M=e.getContextAttributes();let v=null,_=null;const y=[],E=[],A=new ot;let C=null;const w=new ii;w.viewport=new Ue;const S=new ii;S.viewport=new Ue;const P=[w,S],N=new yv;let O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let at=y[Q];return at===void 0&&(at=new If,y[Q]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Q){let at=y[Q];return at===void 0&&(at=new If,y[Q]=at),at.getGripSpace()},this.getHand=function(Q){let at=y[Q];return at===void 0&&(at=new If,y[Q]=at),at.getHandSpace()};function F(Q){const at=E.indexOf(Q.inputSource);if(at===-1)return;const Ut=y[at];Ut!==void 0&&(Ut.update(Q.inputSource,Q.frame,l||o),Ut.dispatchEvent({type:Q.type,data:Q.inputSource}))}function W(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",q);for(let Q=0;Q<y.length;Q++){const at=E[Q];at!==null&&(E[Q]=null,y[Q].disconnect(at))}O=null,B=null,p.reset();for(const Q in g)delete g[Q];t.setRenderTarget(v),u=null,d=null,f=null,s=null,_=null,Se.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",W),s.addEventListener("inputsourceschange",q),M.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ut=null,Xt=null,zt=null;M.depth&&(zt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ut=M.stencil?jc:$c,Xt=M.stencil?Zc:uo);const ge={colorFormat:e.RGBA8,depthFormat:zt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(ge),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Ws(d.textureWidth,d.textureHeight,{format:Vi,type:xs,depthTexture:new M2(d.textureWidth,d.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Ut),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Ut={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Ut),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Ws(u.framebufferWidth,u.framebufferHeight,{format:Vi,type:xs,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Se.setContext(s),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(Q){for(let at=0;at<Q.removed.length;at++){const Ut=Q.removed[at],Xt=E.indexOf(Ut);Xt>=0&&(E[Xt]=null,y[Xt].disconnect(Ut))}for(let at=0;at<Q.added.length;at++){const Ut=Q.added[at];let Xt=E.indexOf(Ut);if(Xt===-1){for(let ge=0;ge<y.length;ge++)if(ge>=E.length){E.push(Ut),Xt=ge;break}else if(E[ge]===null){E[ge]=Ut,Xt=ge;break}if(Xt===-1)break}const zt=y[Xt];zt&&zt.connect(Ut)}}const X=new I,ct=new I;function _t(Q,at,Ut){X.setFromMatrixPosition(at.matrixWorld),ct.setFromMatrixPosition(Ut.matrixWorld);const Xt=X.distanceTo(ct),zt=at.projectionMatrix.elements,ge=Ut.projectionMatrix.elements,qe=zt[14]/(zt[10]-1),U=zt[14]/(zt[10]+1),rt=(zt[9]+1)/zt[5],nt=(zt[9]-1)/zt[5],et=(zt[8]-1)/zt[0],tt=(ge[8]+1)/ge[0],Mt=qe*et,lt=qe*tt,yt=Xt/(-et+tt),se=yt*-et;if(at.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(se),Q.translateZ(yt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),zt[10]===-1)Q.projectionMatrix.copy(at.projectionMatrix),Q.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const ee=qe+yt,L=U+yt,T=Mt-se,G=lt+(Xt-se),$=rt*U/L*ee,st=nt*U/L*ee;Q.projectionMatrix.makePerspective(T,G,$,st,ee,L),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Rt(Q,at){at===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(at.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let at=Q.near,Ut=Q.far;p.texture!==null&&(p.depthNear>0&&(at=p.depthNear),p.depthFar>0&&(Ut=p.depthFar)),N.near=S.near=w.near=at,N.far=S.far=w.far=Ut,(O!==N.near||B!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,B=N.far),N.layers.mask=Q.layers.mask|6,w.layers.mask=N.layers.mask&3,S.layers.mask=N.layers.mask&5;const Xt=Q.parent,zt=N.cameras;Rt(N,Xt);for(let ge=0;ge<zt.length;ge++)Rt(zt[ge],Xt);zt.length===2?_t(N,w,S):N.projectionMatrix.copy(w.projectionMatrix),ie(Q,N,Xt)};function ie(Q,at,Ut){Ut===null?Q.matrix.copy(at.matrixWorld):(Q.matrix.copy(Ut.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(at.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(at.projectionMatrix),Q.projectionMatrixInverse.copy(at.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Kc*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(Q){c=Q,d!==null&&(d.fixedFoveation=Q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(Q){return g[Q]};let fe=null;function Ie(Q,at){if(h=at.getViewerPose(l||o),m=at,h!==null){const Ut=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let Xt=!1;Ut.length!==N.cameras.length&&(N.cameras.length=0,Xt=!0);for(let U=0;U<Ut.length;U++){const rt=Ut[U];let nt=null;if(u!==null)nt=u.getViewport(rt);else{const tt=f.getViewSubImage(d,rt);nt=tt.viewport,U===0&&(t.setRenderTargetTextures(_,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(_))}let et=P[U];et===void 0&&(et=new ii,et.layers.enable(U),et.viewport=new Ue,P[U]=et),et.matrix.fromArray(rt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(rt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(nt.x,nt.y,nt.width,nt.height),U===0&&(N.matrix.copy(et.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Xt===!0&&N.cameras.push(et)}const zt=s.enabledFeatures;if(zt&&zt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const U=f.getDepthInformation(Ut[0]);U&&U.isValid&&U.texture&&p.init(U,s.renderState)}if(zt&&zt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let U=0;U<Ut.length;U++){const rt=Ut[U].camera;if(rt){let nt=g[rt];nt||(nt=new y2,g[rt]=nt);const et=f.getCameraImage(rt);nt.sourceTexture=et}}}}for(let Ut=0;Ut<y.length;Ut++){const Xt=E[Ut],zt=y[Ut];Xt!==null&&zt!==void 0&&zt.update(Xt,at,l||o)}fe&&fe(Q,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),m=null}const Se=new D2;Se.setAnimationLoop(Ie),this.setAnimationLoop=function(Q){fe=Q},this.dispose=function(){}}}const zr=new qi,nS=new Me;function iS(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,m2(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,M,v,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&u(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,M,v):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===ci&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===ci&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const M=t.get(g),v=M.envMap,_=M.envMapRotation;v&&(p.envMap.value=v,zr.copy(_),zr.x*=-1,zr.y*=-1,zr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),p.envMapRotation.value.setFromMatrix4(nS.makeRotationFromEuler(zr)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,M,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=v*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,M){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ci&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const M=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sS(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const _=v.program;i.uniformBlockBinding(M,_)}function l(M,v){let _=s[M.id];_===void 0&&(m(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",p));const y=v.program;i.updateUBOMapping(M,y);const E=t.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){const v=f();M.__bindingPointIndex=v;const _=n.createBuffer(),y=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const v=s[M.id],_=M.uniforms,y=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let E=0,A=_.length;E<A;E++){const C=Array.isArray(_[E])?_[E]:[_[E]];for(let w=0,S=C.length;w<S;w++){const P=C[w];if(u(P,E,w,y)===!0){const N=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let B=0;for(let F=0;F<O.length;F++){const W=O[F],q=x(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,N+B,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,B),B+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,v,_,y){const E=M.value,A=v+"_"+_;if(y[A]===void 0)return typeof E=="number"||typeof E=="boolean"?y[A]=E:y[A]=E.clone(),!0;{const C=y[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return y[A]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function m(M){const v=M.uniforms;let _=0;const y=16;for(let A=0,C=v.length;A<C;A++){const w=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,P=w.length;S<P;S++){const N=w[S],O=Array.isArray(N.value)?N.value:[N.value];for(let B=0,F=O.length;B<F;B++){const W=O[B],q=x(W),X=_%y,ct=X%q.boundary,_t=X+ct;_+=ct,_t!==0&&y-_t<q.storage&&(_+=y-_t),N.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=q.storage}}}const E=_%y;return E>0&&(_+=y-E),M.__size=_,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){const v=M.target;v.removeEventListener("dispose",p);const _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}class rS{constructor(t={}){const{canvas:e=i_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;const m=new Uint32Array(4),x=new Int32Array(4);let p=null,g=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let y=!1;this._outputColorSpace=fn;let E=0,A=0,C=null,w=-1,S=null;const P=new Ue,N=new Ue;let O=null;const B=new Vt(0);let F=0,W=e.width,q=e.height,X=1,ct=null,_t=null;const Rt=new Ue(0,0,W,q),ie=new Ue(0,0,W,q);let fe=!1;const Ie=new Fh;let Se=!1,Q=!1;const at=new Me,Ut=new I,Xt=new Ue,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ge=!1;function qe(){return C===null?X:1}let U=i;function rt(R,k){return e.getContext(R,k)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bd}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),U===null){const k="webgl2";if(U=rt(k,R),U===null)throw rt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let nt,et,tt,Mt,lt,yt,se,ee,L,T,G,$,st,K,Ht,gt,Ot,Bt,ht,Ct,Kt,Wt,Tt,ae;function z(){nt=new m4(U),nt.init(),Wt=new Ky(U,nt),et=new c4(U,nt,t,Wt),tt=new $y(U,nt),et.reversedDepthBuffer&&d&&tt.buffers.depth.setReversed(!0),Mt=new _4(U),lt=new Fy,yt=new jy(U,nt,tt,lt,et,Wt,Mt),se=new h4(_),ee=new p4(_),L=new wv(U),Tt=new o4(U,L),T=new g4(U,L,Mt,Tt),G=new M4(U,T,L,Mt),ht=new v4(U,et,yt),gt=new l4(lt),$=new Ny(_,se,ee,nt,et,Tt,gt),st=new iS(_,lt),K=new Oy,Ht=new Wy(nt),Bt=new r4(_,se,ee,tt,G,u,c),Ot=new Yy(_,G,et),ae=new sS(U,Mt,et,tt),Ct=new a4(U,nt,Mt),Kt=new x4(U,nt,Mt),Mt.programs=$.programs,_.capabilities=et,_.extensions=nt,_.properties=lt,_.renderLists=K,_.shadowMap=Ot,_.state=tt,_.info=Mt}z();const pt=new eS(_,U);this.xr=pt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const R=nt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=nt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(R){R!==void 0&&(X=R,this.setSize(W,q,!1))},this.getSize=function(R){return R.set(W,q)},this.setSize=function(R,k,Y=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,q=k,e.width=Math.floor(R*X),e.height=Math.floor(k*X),Y===!0&&(e.style.width=R+"px",e.style.height=k+"px"),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(W*X,q*X).floor()},this.setDrawingBufferSize=function(R,k,Y){W=R,q=k,X=Y,e.width=Math.floor(R*Y),e.height=Math.floor(k*Y),this.setViewport(0,0,R,k)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(Rt)},this.setViewport=function(R,k,Y,Z){R.isVector4?Rt.set(R.x,R.y,R.z,R.w):Rt.set(R,k,Y,Z),tt.viewport(P.copy(Rt).multiplyScalar(X).round())},this.getScissor=function(R){return R.copy(ie)},this.setScissor=function(R,k,Y,Z){R.isVector4?ie.set(R.x,R.y,R.z,R.w):ie.set(R,k,Y,Z),tt.scissor(N.copy(ie).multiplyScalar(X).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(R){tt.setScissorTest(fe=R)},this.setOpaqueSort=function(R){ct=R},this.setTransparentSort=function(R){_t=R},this.getClearColor=function(R){return R.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,Y=!0){let Z=0;if(R){let V=!1;if(C!==null){const ut=C.texture.format;V=ut===qd||ut===Xd||ut===Wd}if(V){const ut=C.texture.type,At=ut===xs||ut===uo||ut===Yc||ut===Zc||ut===Vd||ut===Gd,Ft=Bt.getClearColor(),It=Bt.getClearAlpha(),jt=Ft.r,Qt=Ft.g,Yt=Ft.b;At?(m[0]=jt,m[1]=Qt,m[2]=Yt,m[3]=It,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=jt,x[1]=Qt,x[2]=Yt,x[3]=It,U.clearBufferiv(U.COLOR,0,x))}else Z|=U.COLOR_BUFFER_BIT}k&&(Z|=U.DEPTH_BUFFER_BIT),Y&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Bt.dispose(),K.dispose(),Ht.dispose(),lt.dispose(),se.dispose(),ee.dispose(),G.dispose(),Tt.dispose(),ae.dispose(),$.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Qi),pt.removeEventListener("sessionend",e1),Pr.stop()};function bt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const R=Mt.autoReset,k=Ot.enabled,Y=Ot.autoUpdate,Z=Ot.needsUpdate,V=Ot.type;z(),Mt.autoReset=R,Ot.enabled=k,Ot.autoUpdate=Y,Ot.needsUpdate=Z,Ot.type=V}function ft(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function it(R){const k=R.target;k.removeEventListener("dispose",it),kt(k)}function kt(R){re(R),lt.remove(R)}function re(R){const k=lt.get(R).programs;k!==void 0&&(k.forEach(function(Y){$.releaseProgram(Y)}),R.isShaderMaterial&&$.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,Y,Z,V,ut){k===null&&(k=zt);const At=V.isMesh&&V.matrixWorld.determinant()<0,Ft=Z3(R,k,Y,Z,V);tt.setMaterial(Z,At);let It=Y.index,jt=1;if(Z.wireframe===!0){if(It=T.getWireframeAttribute(Y),It===void 0)return;jt=2}const Qt=Y.drawRange,Yt=Y.attributes.position;let xe=Qt.start*jt,Fe=(Qt.start+Qt.count)*jt;ut!==null&&(xe=Math.max(xe,ut.start*jt),Fe=Math.min(Fe,(ut.start+ut.count)*jt)),It!==null?(xe=Math.max(xe,0),Fe=Math.min(Fe,It.count)):Yt!=null&&(xe=Math.max(xe,0),Fe=Math.min(Fe,Yt.count));const cn=Fe-xe;if(cn<0||cn===1/0)return;Tt.setup(V,Z,Ft,Y,It);let je,He=Ct;if(It!==null&&(je=L.get(It),He=Kt,He.setIndex(je)),V.isMesh)Z.wireframe===!0?(tt.setLineWidth(Z.wireframeLinewidth*qe()),He.setMode(U.LINES)):He.setMode(U.TRIANGLES);else if(V.isLine){let $t=Z.linewidth;$t===void 0&&($t=1),tt.setLineWidth($t*qe()),V.isLineSegments?He.setMode(U.LINES):V.isLineLoop?He.setMode(U.LINE_LOOP):He.setMode(U.LINE_STRIP)}else V.isPoints?He.setMode(U.POINTS):V.isSprite&&He.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Qc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),He.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))He.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const $t=V._multiDrawStarts,sn=V._multiDrawCounts,Te=V._multiDrawCount,hi=It?L.get(It).bytesPerElement:1,No=lt.get(Z).currentProgram.getUniforms();for(let fi=0;fi<Te;fi++)No.setValue(U,"_gl_DrawID",fi),He.render($t[fi]/hi,sn[fi])}else if(V.isInstancedMesh)He.renderInstances(xe,cn,V.count);else if(Y.isInstancedBufferGeometry){const $t=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,sn=Math.min(Y.instanceCount,$t);He.renderInstances(xe,cn,sn)}else He.render(xe,cn)};function Ye(R,k,Y){R.transparent===!0&&R.side===Ln&&R.forceSinglePass===!1?(R.side=ci,R.needsUpdate=!0,Vl(R,k,Y),R.side=Gs,R.needsUpdate=!0,Vl(R,k,Y),R.side=Ln):Vl(R,k,Y)}this.compile=function(R,k,Y=null){Y===null&&(Y=R),g=Ht.get(Y),g.init(k),v.push(g),Y.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),R!==Y&&R.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),g.setupLights();const Z=new Set;return R.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ut=V.material;if(ut)if(Array.isArray(ut))for(let At=0;At<ut.length;At++){const Ft=ut[At];Ye(Ft,Y,V),Z.add(Ft)}else Ye(ut,Y,V),Z.add(ut)}),g=v.pop(),Z},this.compileAsync=function(R,k,Y=null){const Z=this.compile(R,k,Y);return new Promise(V=>{function ut(){if(Z.forEach(function(At){lt.get(At).currentProgram.isReady()&&Z.delete(At)}),Z.size===0){V(R);return}setTimeout(ut,10)}nt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Ce=null;function Es(R){Ce&&Ce(R)}function Qi(){Pr.stop()}function e1(){Pr.start()}const Pr=new D2;Pr.setAnimationLoop(Es),typeof self<"u"&&Pr.setContext(self),this.setAnimationLoop=function(R){Ce=R,pt.setAnimationLoop(R),R===null?Pr.stop():Pr.start()},pt.addEventListener("sessionstart",Qi),pt.addEventListener("sessionend",e1),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(k),k=pt.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,k,C),g=Ht.get(R,v.length),g.init(k),v.push(g),at.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Ie.setFromProjectionMatrix(at,fs,k.reversedDepth),Q=this.localClippingEnabled,Se=gt.init(this.clippingPlanes,Q),p=K.get(R,M.length),p.init(),M.push(p),pt.enabled===!0&&pt.isPresenting===!0){const ut=_.xr.getDepthSensingMesh();ut!==null&&lf(ut,k,-1/0,_.sortObjects)}lf(R,k,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(ct,_t),ge=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,ge&&Bt.addToRenderList(p,R),this.info.render.frame++,Se===!0&&gt.beginShadows();const Y=g.state.shadowsArray;Ot.render(Y,R,k),Se===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=p.opaque,V=p.transmissive;if(g.setupLights(),k.isArrayCamera){const ut=k.cameras;if(V.length>0)for(let At=0,Ft=ut.length;At<Ft;At++){const It=ut[At];i1(Z,V,R,It)}ge&&Bt.render(R);for(let At=0,Ft=ut.length;At<Ft;At++){const It=ut[At];n1(p,R,It,It.viewport)}}else V.length>0&&i1(Z,V,R,k),ge&&Bt.render(R),n1(p,R,k);C!==null&&A===0&&(yt.updateMultisampleRenderTarget(C),yt.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(_,R,k),Tt.resetDefaultState(),w=-1,S=null,v.pop(),v.length>0?(g=v[v.length-1],Se===!0&&gt.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function lf(R,k,Y,Z){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Ie.intersectsSprite(R)){Z&&Xt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(at);const At=G.update(R),Ft=R.material;Ft.visible&&p.push(R,At,Ft,Y,Xt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Ie.intersectsObject(R))){const At=G.update(R),Ft=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Xt.copy(R.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Xt.copy(At.boundingSphere.center)),Xt.applyMatrix4(R.matrixWorld).applyMatrix4(at)),Array.isArray(Ft)){const It=At.groups;for(let jt=0,Qt=It.length;jt<Qt;jt++){const Yt=It[jt],xe=Ft[Yt.materialIndex];xe&&xe.visible&&p.push(R,At,xe,Y,Xt.z,Yt)}}else Ft.visible&&p.push(R,At,Ft,Y,Xt.z,null)}}const ut=R.children;for(let At=0,Ft=ut.length;At<Ft;At++)lf(ut[At],k,Y,Z)}function n1(R,k,Y,Z){const V=R.opaque,ut=R.transmissive,At=R.transparent;g.setupLightsView(Y),Se===!0&&gt.setGlobalState(_.clippingPlanes,Y),Z&&tt.viewport(P.copy(Z)),V.length>0&&Hl(V,k,Y),ut.length>0&&Hl(ut,k,Y),At.length>0&&Hl(At,k,Y),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function i1(R,k,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Z.id]===void 0&&(g.state.transmissionRenderTarget[Z.id]=new Ws(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?Sl:xs,minFilter:eo,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));const ut=g.state.transmissionRenderTarget[Z.id],At=Z.viewport||P;ut.setSize(At.z*_.transmissionResolutionScale,At.w*_.transmissionResolutionScale);const Ft=_.getRenderTarget(),It=_.getActiveCubeFace(),jt=_.getActiveMipmapLevel();_.setRenderTarget(ut),_.getClearColor(B),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),ge&&Bt.render(Y);const Qt=_.toneMapping;_.toneMapping=mr;const Yt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),g.setupLightsView(Z),Se===!0&&gt.setGlobalState(_.clippingPlanes,Z),Hl(R,Y,Z),yt.updateMultisampleRenderTarget(ut),yt.updateRenderTargetMipmap(ut),nt.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Fe=0,cn=k.length;Fe<cn;Fe++){const je=k[Fe],He=je.object,$t=je.geometry,sn=je.material,Te=je.group;if(sn.side===Ln&&He.layers.test(Z.layers)){const hi=sn.side;sn.side=ci,sn.needsUpdate=!0,s1(He,Y,Z,$t,sn,Te),sn.side=hi,sn.needsUpdate=!0,xe=!0}}xe===!0&&(yt.updateMultisampleRenderTarget(ut),yt.updateRenderTargetMipmap(ut))}_.setRenderTarget(Ft,It,jt),_.setClearColor(B,F),Yt!==void 0&&(Z.viewport=Yt),_.toneMapping=Qt}function Hl(R,k,Y){const Z=k.isScene===!0?k.overrideMaterial:null;for(let V=0,ut=R.length;V<ut;V++){const At=R[V],Ft=At.object,It=At.geometry,jt=At.group;let Qt=At.material;Qt.allowOverride===!0&&Z!==null&&(Qt=Z),Ft.layers.test(Y.layers)&&s1(Ft,k,Y,It,Qt,jt)}}function s1(R,k,Y,Z,V,ut){R.onBeforeRender(_,k,Y,Z,V,ut),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),V.onBeforeRender(_,k,Y,Z,R,ut),V.transparent===!0&&V.side===Ln&&V.forceSinglePass===!1?(V.side=ci,V.needsUpdate=!0,_.renderBufferDirect(Y,k,Z,V,R,ut),V.side=Gs,V.needsUpdate=!0,_.renderBufferDirect(Y,k,Z,V,R,ut),V.side=Ln):_.renderBufferDirect(Y,k,Z,V,R,ut),R.onAfterRender(_,k,Y,Z,V,ut)}function Vl(R,k,Y){k.isScene!==!0&&(k=zt);const Z=lt.get(R),V=g.state.lights,ut=g.state.shadowsArray,At=V.state.version,Ft=$.getParameters(R,V.state,ut,k,Y),It=$.getProgramCacheKey(Ft);let jt=Z.programs;Z.environment=R.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=(R.isMeshStandardMaterial?ee:se).get(R.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,jt===void 0&&(R.addEventListener("dispose",it),jt=new Map,Z.programs=jt);let Qt=jt.get(It);if(Qt!==void 0){if(Z.currentProgram===Qt&&Z.lightsStateVersion===At)return o1(R,Ft),Qt}else Ft.uniforms=$.getUniforms(R),R.onBeforeCompile(Ft,_),Qt=$.acquireProgram(Ft,It),jt.set(It,Qt),Z.uniforms=Ft.uniforms;const Yt=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Yt.clippingPlanes=gt.uniform),o1(R,Ft),Z.needsLights=j3(R),Z.lightsStateVersion=At,Z.needsLights&&(Yt.ambientLightColor.value=V.state.ambient,Yt.lightProbe.value=V.state.probe,Yt.directionalLights.value=V.state.directional,Yt.directionalLightShadows.value=V.state.directionalShadow,Yt.spotLights.value=V.state.spot,Yt.spotLightShadows.value=V.state.spotShadow,Yt.rectAreaLights.value=V.state.rectArea,Yt.ltc_1.value=V.state.rectAreaLTC1,Yt.ltc_2.value=V.state.rectAreaLTC2,Yt.pointLights.value=V.state.point,Yt.pointLightShadows.value=V.state.pointShadow,Yt.hemisphereLights.value=V.state.hemi,Yt.directionalShadowMap.value=V.state.directionalShadowMap,Yt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Yt.spotShadowMap.value=V.state.spotShadowMap,Yt.spotLightMatrix.value=V.state.spotLightMatrix,Yt.spotLightMap.value=V.state.spotLightMap,Yt.pointShadowMap.value=V.state.pointShadowMap,Yt.pointShadowMatrix.value=V.state.pointShadowMatrix),Z.currentProgram=Qt,Z.uniformsList=null,Qt}function r1(R){if(R.uniformsList===null){const k=R.currentProgram.getUniforms();R.uniformsList=D0.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function o1(R,k){const Y=lt.get(R);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function Z3(R,k,Y,Z,V){k.isScene!==!0&&(k=zt),yt.resetTextureUnits();const ut=k.fog,At=Z.isMeshStandardMaterial?k.environment:null,Ft=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ra,It=(Z.isMeshStandardMaterial?ee:se).get(Z.envMap||At),jt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Qt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Yt=!!Y.morphAttributes.position,xe=!!Y.morphAttributes.normal,Fe=!!Y.morphAttributes.color;let cn=mr;Z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(cn=_.toneMapping);const je=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,He=je!==void 0?je.length:0,$t=lt.get(Z),sn=g.state.lights;if(Se===!0&&(Q===!0||R!==S)){const Wn=R===S&&Z.id===w;gt.setState(Z,R,Wn)}let Te=!1;Z.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==sn.state.version||$t.outputColorSpace!==Ft||V.isBatchedMesh&&$t.batching===!1||!V.isBatchedMesh&&$t.batching===!0||V.isBatchedMesh&&$t.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&$t.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&$t.instancing===!1||!V.isInstancedMesh&&$t.instancing===!0||V.isSkinnedMesh&&$t.skinning===!1||!V.isSkinnedMesh&&$t.skinning===!0||V.isInstancedMesh&&$t.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&$t.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&$t.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&$t.instancingMorph===!1&&V.morphTexture!==null||$t.envMap!==It||Z.fog===!0&&$t.fog!==ut||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==gt.numPlanes||$t.numIntersection!==gt.numIntersection)||$t.vertexAlphas!==jt||$t.vertexTangents!==Qt||$t.morphTargets!==Yt||$t.morphNormals!==xe||$t.morphColors!==Fe||$t.toneMapping!==cn||$t.morphTargetsCount!==He)&&(Te=!0):(Te=!0,$t.__version=Z.version);let hi=$t.currentProgram;Te===!0&&(hi=Vl(Z,k,V));let No=!1,fi=!1,Za=!1;const rn=hi.getUniforms(),yi=$t.uniforms;if(tt.useProgram(hi.program)&&(No=!0,fi=!0,Za=!0),Z.id!==w&&(w=Z.id,fi=!0),No||S!==R){tt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),rn.setValue(U,"projectionMatrix",R.projectionMatrix),rn.setValue(U,"viewMatrix",R.matrixWorldInverse);const Qn=rn.map.cameraPosition;Qn!==void 0&&Qn.setValue(U,Ut.setFromMatrixPosition(R.matrixWorld)),et.logarithmicDepthBuffer&&rn.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&rn.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,fi=!0,Za=!0)}if(V.isSkinnedMesh){rn.setOptional(U,V,"bindMatrix"),rn.setOptional(U,V,"bindMatrixInverse");const Wn=V.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),rn.setValue(U,"boneTexture",Wn.boneTexture,yt))}V.isBatchedMesh&&(rn.setOptional(U,V,"batchingTexture"),rn.setValue(U,"batchingTexture",V._matricesTexture,yt),rn.setOptional(U,V,"batchingIdTexture"),rn.setValue(U,"batchingIdTexture",V._indirectTexture,yt),rn.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&rn.setValue(U,"batchingColorTexture",V._colorsTexture,yt));const Si=Y.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&ht.update(V,Y,hi),(fi||$t.receiveShadow!==V.receiveShadow)&&($t.receiveShadow=V.receiveShadow,rn.setValue(U,"receiveShadow",V.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(yi.envMap.value=It,yi.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&k.environment!==null&&(yi.envMapIntensity.value=k.environmentIntensity),fi&&(rn.setValue(U,"toneMappingExposure",_.toneMappingExposure),$t.needsLights&&$3(yi,Za),ut&&Z.fog===!0&&st.refreshFogUniforms(yi,ut),st.refreshMaterialUniforms(yi,Z,X,q,g.state.transmissionRenderTarget[R.id]),D0.upload(U,r1($t),yi,yt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(D0.upload(U,r1($t),yi,yt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&rn.setValue(U,"center",V.center),rn.setValue(U,"modelViewMatrix",V.modelViewMatrix),rn.setValue(U,"normalMatrix",V.normalMatrix),rn.setValue(U,"modelMatrix",V.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Wn=Z.uniformsGroups;for(let Qn=0,hf=Wn.length;Qn<hf;Qn++){const Lr=Wn[Qn];ae.update(Lr,hi),ae.bind(Lr,hi)}}return hi}function $3(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function j3(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,k,Y){const Z=lt.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),lt.get(R.texture).__webglTexture=k,lt.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){const Y=lt.get(R);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0};const K3=U.createFramebuffer();this.setRenderTarget=function(R,k=0,Y=0){C=R,E=k,A=Y;let Z=!0,V=null,ut=!1,At=!1;if(R){const It=lt.get(R);if(It.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(U.FRAMEBUFFER,null),Z=!1;else if(It.__webglFramebuffer===void 0)yt.setupRenderTarget(R);else if(It.__hasExternalTextures)yt.rebindTextures(R,lt.get(R.texture).__webglTexture,lt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Yt=R.depthTexture;if(It.__boundDepthTexture!==Yt){if(Yt!==null&&lt.has(Yt)&&(R.width!==Yt.image.width||R.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(R)}}const jt=R.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(At=!0);const Qt=lt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qt[k])?V=Qt[k][Y]:V=Qt[k],ut=!0):R.samples>0&&yt.useMultisampledRTT(R)===!1?V=lt.get(R).__webglMultisampledFramebuffer:Array.isArray(Qt)?V=Qt[Y]:V=Qt,P.copy(R.viewport),N.copy(R.scissor),O=R.scissorTest}else P.copy(Rt).multiplyScalar(X).floor(),N.copy(ie).multiplyScalar(X).floor(),O=fe;if(Y!==0&&(V=K3),tt.bindFramebuffer(U.FRAMEBUFFER,V)&&Z&&tt.drawBuffers(R,V),tt.viewport(P),tt.scissor(N),tt.setScissorTest(O),ut){const It=lt.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,It.__webglTexture,Y)}else if(At){const It=k;for(let jt=0;jt<R.textures.length;jt++){const Qt=lt.get(R.textures[jt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+jt,Qt.__webglTexture,Y,It)}}else if(R!==null&&Y!==0){const It=lt.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,It.__webglTexture,Y)}w=-1},this.readRenderTargetPixels=function(R,k,Y,Z,V,ut,At,Ft=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(It=It[At]),It){tt.bindFramebuffer(U.FRAMEBUFFER,It);try{const jt=R.textures[Ft],Qt=jt.format,Yt=jt.type;if(!et.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-Z&&Y>=0&&Y<=R.height-V&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ft),U.readPixels(k,Y,Z,V,Wt.convert(Qt),Wt.convert(Yt),ut))}finally{const jt=C!==null?lt.get(C).__webglFramebuffer:null;tt.bindFramebuffer(U.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(R,k,Y,Z,V,ut,At,Ft=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(It=It[At]),It)if(k>=0&&k<=R.width-Z&&Y>=0&&Y<=R.height-V){tt.bindFramebuffer(U.FRAMEBUFFER,It);const jt=R.textures[Ft],Qt=jt.format,Yt=jt.type;if(!et.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,xe),U.bufferData(U.PIXEL_PACK_BUFFER,ut.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ft),U.readPixels(k,Y,Z,V,Wt.convert(Qt),Wt.convert(Yt),0);const Fe=C!==null?lt.get(C).__webglFramebuffer:null;tt.bindFramebuffer(U.FRAMEBUFFER,Fe);const cn=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await s_(U,cn,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,xe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ut),U.deleteBuffer(xe),U.deleteSync(cn),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,Y=0){const Z=Math.pow(2,-Y),V=Math.floor(R.image.width*Z),ut=Math.floor(R.image.height*Z),At=k!==null?k.x:0,Ft=k!==null?k.y:0;yt.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,At,Ft,V,ut),tt.unbindTexture()};const J3=U.createFramebuffer(),Q3=U.createFramebuffer();this.copyTextureToTexture=function(R,k,Y=null,Z=null,V=0,ut=null){ut===null&&(V!==0?(Qc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=V,V=0):ut=0);let At,Ft,It,jt,Qt,Yt,xe,Fe,cn;const je=R.isCompressedTexture?R.mipmaps[ut]:R.image;if(Y!==null)At=Y.max.x-Y.min.x,Ft=Y.max.y-Y.min.y,It=Y.isBox3?Y.max.z-Y.min.z:1,jt=Y.min.x,Qt=Y.min.y,Yt=Y.isBox3?Y.min.z:0;else{const Si=Math.pow(2,-V);At=Math.floor(je.width*Si),Ft=Math.floor(je.height*Si),R.isDataArrayTexture?It=je.depth:R.isData3DTexture?It=Math.floor(je.depth*Si):It=1,jt=0,Qt=0,Yt=0}Z!==null?(xe=Z.x,Fe=Z.y,cn=Z.z):(xe=0,Fe=0,cn=0);const He=Wt.convert(k.format),$t=Wt.convert(k.type);let sn;k.isData3DTexture?(yt.setTexture3D(k,0),sn=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(yt.setTexture2DArray(k,0),sn=U.TEXTURE_2D_ARRAY):(yt.setTexture2D(k,0),sn=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const Te=U.getParameter(U.UNPACK_ROW_LENGTH),hi=U.getParameter(U.UNPACK_IMAGE_HEIGHT),No=U.getParameter(U.UNPACK_SKIP_PIXELS),fi=U.getParameter(U.UNPACK_SKIP_ROWS),Za=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,je.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,je.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,jt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Yt);const rn=R.isDataArrayTexture||R.isData3DTexture,yi=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){const Si=lt.get(R),Wn=lt.get(k),Qn=lt.get(Si.__renderTarget),hf=lt.get(Wn.__renderTarget);tt.bindFramebuffer(U.READ_FRAMEBUFFER,Qn.__webglFramebuffer),tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,hf.__webglFramebuffer);for(let Lr=0;Lr<It;Lr++)rn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,lt.get(R).__webglTexture,V,Yt+Lr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,lt.get(k).__webglTexture,ut,cn+Lr)),U.blitFramebuffer(jt,Qt,At,Ft,xe,Fe,At,Ft,U.DEPTH_BUFFER_BIT,U.NEAREST);tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||R.isRenderTargetTexture||lt.has(R)){const Si=lt.get(R),Wn=lt.get(k);tt.bindFramebuffer(U.READ_FRAMEBUFFER,J3),tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Q3);for(let Qn=0;Qn<It;Qn++)rn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Si.__webglTexture,V,Yt+Qn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Si.__webglTexture,V),yi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Wn.__webglTexture,ut,cn+Qn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Wn.__webglTexture,ut),V!==0?U.blitFramebuffer(jt,Qt,At,Ft,xe,Fe,At,Ft,U.COLOR_BUFFER_BIT,U.NEAREST):yi?U.copyTexSubImage3D(sn,ut,xe,Fe,cn+Qn,jt,Qt,At,Ft):U.copyTexSubImage2D(sn,ut,xe,Fe,jt,Qt,At,Ft);tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else yi?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(sn,ut,xe,Fe,cn,At,Ft,It,He,$t,je.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(sn,ut,xe,Fe,cn,At,Ft,It,He,je.data):U.texSubImage3D(sn,ut,xe,Fe,cn,At,Ft,It,He,$t,je):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ut,xe,Fe,At,Ft,He,$t,je.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ut,xe,Fe,je.width,je.height,He,je.data):U.texSubImage2D(U.TEXTURE_2D,ut,xe,Fe,At,Ft,He,$t,je);U.pixelStorei(U.UNPACK_ROW_LENGTH,Te),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,hi),U.pixelStorei(U.UNPACK_SKIP_PIXELS,No),U.pixelStorei(U.UNPACK_SKIP_ROWS,fi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Za),ut===0&&k.generateMipmaps&&U.generateMipmap(sn),tt.unbindTexture()},this.initRenderTarget=function(R){lt.get(R).__webglFramebuffer===void 0&&yt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?yt.setTextureCube(R,0):R.isData3DTexture?yt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?yt.setTexture2DArray(R,0):yt.setTexture2D(R,0),tt.unbindTexture()},this.resetState=function(){E=0,A=0,C=null,tt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}}const ar=12,ti=9,no=8,da=Math.PI*no/2,il=2*(ar+ti+da),Ri=2*il,La=-il-ti,sl=2*Ri+7,cr=4.1,_a=[8.4,14,19.8],J0=he.clamp;function go(n){if(n<0)return 8.4*J0((n-La)/(-La-7),0,1);const t=Math.min(1,Math.floor(n/Ri));return _a[t]+(_a[t+1]-_a[t])*J0((n-t*Ri-7)/(Ri-14),0,1)}function Q0(n,t=0){let e=he.euclideanModulo(n+ti,Ri);const i=e<il?1:-1;i<0&&(e-=il);let s=ar,r=ti,o=0;e<2*ti?r=e-ti:e<2*ti+da?o=(e-2*ti)/no:e<2*ti+da+2*ar?(o=Math.PI/2,s=ar-(e-2*ti-da)):(s=-ar,o=Math.PI/2+(e-2*ti-da-2*ar)/no);const a=i*Math.cos(o),c=i*Math.sin(o);return{x:s*i+a*(no+t),z:r*i+c*(no+t),nx:a,nz:c,y:go(n)}}function O2(n,t){const e=Math.abs(n),i=Math.abs(t),s=e-ar,r=i-ti,o=Math.hypot(Math.max(0,s),Math.max(0,r))-no,a=r<=0?i:s<=0?ti+da+ar-e:ti+no*Math.atan2(r,s);return{s:(t<0?-1:1)*(n>=0?a:il-a),offset:o}}function Cl(n,t,e){if(Math.abs(n)>25||Math.abs(t)>22)return;const{s:i,offset:s}=O2(n,t);if(Math.abs(s)>cr+.001)return;let r,o=1/0;for(let a=-1;a<=2;a++){const c=i+a*Ri;if(c<La-.001||c>sl+.001)continue;const l=Math.abs(e-go(c));l<o&&(o=l,r=c)}return r}function th(n){return _a.findIndex(t=>Math.abs(t-n)<.75)}function B2(n,t){return n>=10&&n<=20&&Math.abs(t)<=7}function cp(n,t,e){const i=th(e);if(i>=0&&(Math.abs(n)<=15&&Math.abs(t)<=12||B2(n,t)))return _a[i];const s=Cl(n,t,e);return s===void 0?void 0:go(s)}function lp(n,t,e,i){const s=Cl(n,t,e+i*.5);return s!==void 0&&go(s)>e+.002&&go(s)<e+i+.43?!1:!(n>=15&&n<16&&Math.abs(t)<=7&&_a.some(r=>r>e+.002&&r<e+i+.43))}function oS(n,t,e,i){const s=th(e);if(s>=0){if(B2(n,t)&&Math.abs(t)<=7-i&&(s<2||Math.abs(t)<=6.4-i))return!0;if(Math.abs(n)<=15-i&&Math.abs(t)<=12-i){if(s<2&&Math.abs(n)>11-i&&Math.abs(t)>8.95-i)return!1;if(s===2)return Math.abs(n)<=11.3-i&&Math.abs(t)<=11.9-i||n>8&&Math.abs(t)<=6.4-i;if(s===1&&n<-12.8+i)return!1;for(const o of[-1,1]){const a=s===1?n+8:Math.abs(n+7.5)-3;if(Math.hypot(a,t-3.1*o)<i+.25)return!1}return!0}}const r=Cl(n,t,e);return r!==void 0&&Math.abs(go(r)-e)<1.32&&Math.abs(O2(n,t).offset)<=cr-i&&r<=sl-i}function aS(n,t,e,i){const s=Cl(n.x,n.z,n.y);if(s===void 0||Math.abs(n.y-go(s))>.6||Math.abs(e)<.25)return t;const r=Q0(s),o=-Math.sin(t)*r.nz+Math.cos(t)*r.nx;if(Math.abs(o)<.66)return t;const a=Math.sign(e*o),c=Q0(J0(s+a*3.4,La,sl)),h=Math.atan2((c.x-n.x)*Math.sign(e),(c.z-n.z)*Math.sign(e))-t;return t+J0(Math.atan2(Math.sin(h),Math.cos(h)),-i*2,i*2)}function cS(n){const t=[],e=[],i=[La,sl,0,Ri,2*Ri];for(let a=La;a<sl;a+=.65)i.push(a);for(let a=0;a<3;a++)i.push(a*Ri-7,a*Ri+7);i.sort((a,c)=>a-c);const s=new Vt;for(let a=1;a<i.length;a++){let c=function(x,p,g,M,v){s.setHex(v);for(const _ of[0,1,2,2,1,3]){const y=_<2?d:u,E=_%2?p:x;t.push(y.x+y.nx*E,y.y+(_%2?M:g),y.z+y.nz*E),e.push(s.r,s.g,s.b)}};const l=i[a-1],h=i[a],f=(l+h)/2;if(h-l<1e-5)continue;const d=Q0(l),u=Q0(h),m=d.x<0?16734731:11780821;c(-cr,cr,0,0,m),c(-cr,cr,-.39,-.39,11807252),Math.floor(f/3)%2===0&&c(-.075,.075,.016,.016,16764724);for(const x of[-1,1]){const p=cr*x,g=p-x*.22,M=x<0&&Math.abs(f-Math.round(f/Ri)*Ri)<7;c(p,p,-.39,0,13185554),!M&&(c(g,g,0,.81,m),c(p,p,0,.81,m),c(p,g,.81,.81,16763688),c(p+x*.013,p+x*.013,.31,.45,Math.floor(f/2)%2?1202877:472441),c(g,g-x*.13,.017,.017,1917812))}}const r=new an;r.setAttribute("position",new oe(t,3)),r.setAttribute("color",new oe(e,3)),r.computeVertexNormals();const o=new te(r,new Le({vertexColors:!0,side:Ln,roughness:.48}));o.castShadow=o.receiveShadow=!0,n.add(o)}const rc=new I;function wi(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;rc.copy(t),rc[i]=0,rc.normalize();const l=.5*o/(o+a),h=1-rc.angleTo(n)/c;return Math.sign(rc[e])===1?h*l:a/(o+a)+l+l*(1-h)}class Po extends bs{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new I,l=new I,h=new I(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=f.length/6,x=new I,p=.5/o;for(let g=0,M=0;g<f.length;g+=3,M+=2)switch(c.fromArray(f,g),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),f[g+0]=h.x*Math.sign(c.x)+l.x*r,f[g+1]=h.y*Math.sign(c.y)+l.y*r,f[g+2]=h.z*Math.sign(c.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/m)){case 0:x.set(1,0,0),u[M+0]=wi(x,l,"z","y",r,i),u[M+1]=1-wi(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),u[M+0]=1-wi(x,l,"z","y",r,i),u[M+1]=1-wi(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),u[M+0]=1-wi(x,l,"x","z",r,t),u[M+1]=wi(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),u[M+0]=1-wi(x,l,"x","z",r,t),u[M+1]=1-wi(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),u[M+0]=1-wi(x,l,"x","y",r,t),u[M+1]=1-wi(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),u[M+0]=wi(x,l,"x","y",r,t),u[M+1]=1-wi(x,l,"y","x",r,e);break}}static fromJSON(t){return new Po(t.width,t.height,t.depth,t.segments,t.radius)}}const Lc=[];function lS(n,t){const e=Lc.length,i=["woman","man","pram","dog","kid","man","dog","woman","kid","pram","man"][e%11];Lc.push({x:n,z:t,y:.235,axis:0,length:i==="pram"?5.7:6.5,id:e,kind:i})}function hS(n){const t=(f,d,u,m,x="army")=>Lc.push({x:d-275,z:-270-f,y:.055,axis:m,length:u,id:Lc.length,kind:x});t(-12,-6.8,0,0,"guard");for(const f of[-9,9])t(f,-23,10,Math.PI/2);for(const f of[-54,-26,4])t(f,-112,10,0);t(-68,-69,47,Math.PI/2),t(21,-62,21,Math.PI/2),t(-30,-46,14,0),t(31,-97,11,0);const e=[new bs,new Cn(.5,8,6),new Po(1,1,1,1,.22)].map((f,d)=>{const u=new Mi(f,new Le({roughness:.72}),[2400,1600,800][d]);return u.instanceMatrix.setUsage(bl),u.frustumCulled=!1,u.setColorAt(0,new Vt),n.add(u),u}),i=new Xe,s=new Xe,r=new Me,o=new Vt,a=2106676,c=3484202,l=5661758;function h(f,d,u,m,x,p,g,M=0,v=0,_=0){s.position.set(f,d,u),s.scale.set(m,x,p),s.rotation.set(v,0,_),s.updateMatrix();const y=e[M],E=y.count++;y.setMatrixAt(E,r.multiplyMatrices(i.matrix,s.matrix)),y.setColorAt(E,o.setHex(g))}return(f,d)=>{for(const u of e)u.count=0;for(const{x:u,y:m,z:x,axis:p,length:g,id:M,kind:v}of Lc){if((u-d.x)**2+(x-d.z)**2>(g+83)**2)continue;const _=v==="guard",y=_||v==="army",E=v==="pram",A=v==="dog",C=v==="kid",w=E||v==="woman"||A&&M%2===0,S=(f*(1.12+.09*(M%4))+M*5.73)%(4*g||1),P=g-Math.abs(S-2*g),N=_?0:Math.sin(f*5.3+M),O=[16760713,12153157,15901293,8735541][M%4],B=[7552551,3284768,16760147,2696757,10701611][M%5],F=y?l:[16021046,3172296,12858982,1219987,16761660,8802230][M%6],W=y?3622707:2571095;if(i.position.set(u+Math.sin(p)*P,m+(_?.18:.033*Math.abs(N)),x+Math.cos(p)*P),i.rotation.y=_?.86+.46*Math.sin(f*.83):p+(S>2*g?Math.PI:0),i.scale.setScalar(C?.69:y?1.06:w?.97:1),i.updateMatrix(),h(0,1.05,0,.51,.69,.36,F,2),h(0,1.55,0,.46,.5,.44,O,1),h(0,1.73,-.04,.5,.24,.49,y?l:B,1),w&&h(0,1.5,-.17,.48,.56,.23,B,2),y){h(0,1.71,.19,.44,.05,.27,l),h(0,1.08,.16,.44,.43,.09,3687471),h(0,.82,0,.53,.095,.38,a);for(let q=0;q<3;q++)h((q-1)*.142,1,.23,.125,.18,.07,7831900)}C&&h(0,1.15,-.22,.44,.51,.24,16734259,2),h(0,1.46,.209,.081,.017,.02,c);for(const q of[-1,1]){h(q*.088,1.56,.207,.043,.063,.029,a,1);const X=_||E?-.39:A&&q===1?-.22:q*N*.2;h(q*.329,1.1,-X*.52,.157,.53,.18,F,0,X*2),h(q*.329,.86+Math.abs(X)*.37,-X,.16,.18,.16,O,1),h(.135*q,_?.74:.43,_?.29:q*N*.153,.204,_?.52:.75,.23,W,0,_?Math.PI/2:-q*N*.4),h(.135*q,_?.48:.099,_?.49:.06+q*N*.29,.222,_?.53:.16,.32,c)}if(E){h(0,1,.43,.73,.056,.06,a),h(0,.67,.95,.72,.44,.85,1934745,2),h(0,.92,1.2,.74,.53,.54,3761573,1),h(0,.89,.86,.27,.25,.27,O,1);for(const q of[-1,1]){h(q*.33,.68,.67,.042,.86,.045,a,0,-.7);for(const X of[-1,1])h(q*.34,.154,.93+X*.35,.105,.32,.32,a,1)}}if(A){const q=M%2?10706227:15381361;h(.43,.664,.49,.027,.79,.026,a,0,-.97,.25),h(.55,.35,.82,.32,.36,.71,q,1),h(.55,.56,1.15,.37,.38,.38,q,1),h(.55,.51,1.35,.17,.13,.14,a,1),h(.55,.47,1.04,.36,.073,.29,15155250),h(.55,.49,.44,.081,.39,.083,q,0,-.8,N*.45);for(const X of[-1,1]){h(.55+X*.167,.575,1.13,.098,.28,.16,c,1);for(const ct of[-1,1])h(.55+X*.1,.164,.82+ct*.224,.09,.31,.095,q,0,N*ct*X*.44)}}}for(const u of e)u.instanceMatrix.needsUpdate=!0,u.instanceColor.needsUpdate=!0}}function fS(n,t,e){const i=[];let s=812;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=new uv({vertexColors:!0,side:Ln}),a=[16763444,16746560,16772597,11835135].map(h=>new Vt(h)),c=new Vt(3429929),l=new Vt(10144328);for(let h=55;h<226;h+=60)for(let f=80;f<530;f+=60){const d=[],u=[];for(let p=0;p<78;p++){const g=h+r()*60,M=f+r()*60,v=a[Math.floor(r()*4)],_=r()<.28;for(let y=0;y<12;y++){const E=g+r()*4,A=M+r()*3;if(E>105&&E<135&&A>513||E>227||A>529||e(E,A)||Math.hypot(E-88,A-122)<10)continue;const C=t(E,A)-.02,w=.16+r()*.32;for(let S=0;S<3;S++){const P=S*2+y,N=Math.sin(P)*.09,O=Math.cos(P)*.09;d.push(E-N,C,A-O,E+N,C,A+O,E+O*2,C+w,A-N*2),u.push(c.r,c.g,c.b,c.r,c.g,c.b,l.r,l.g,l.b)}if(_&&y%2===0){const S=C+w+.04;d.push(E-.12,S,A,E,S-.16,A,E+.12,S,A,E,S,A+.12,E,S-.16,A,E,S,A-.12);for(let P=0;P<6;P++)u.push(v.r,v.g,v.b)}}}const m=new an;m.setAttribute("position",new oe(d,3)),m.setAttribute("color",new oe(u,3)),m.computeVertexNormals(),m.computeBoundingSphere();const x=new te(m,o);n.add(x),i.push(x)}return h=>{for(const f of i)f.visible=h.distanceToSquared(f.geometry.boundingSphere.center)<11025}}function uS(n){const t=document.createElement("canvas");t.width=1024,t.height=512;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,512);for(const[o,a]of[[0,"#2452a2"],[.28,"#54a5ea"],[.415,"#90cdf8"],[.475,"#cce4f6"],[.5,"#ffdfad"],[.54,"#d3e6ee"],[.72,"#bed0ce"],[1,"#485746"]])i.addColorStop(o,a);e.fillStyle=i,e.fillRect(0,0,1024,512);for(let o=0;o<42;o++){const a=o*173%1024,c=95+o*47%144;for(let l=0;l<7;l++){const h=a+10*l,f=9+9*Math.sin(l*.5)+5*Math.sin(o+3*l),d=e.createRadialGradient(h,c,1,h,c,f);d.addColorStop(0,"#ffffffe0"),d.addColorStop(.52,"#fff9ec96"),d.addColorStop(1,"#ffffff00"),e.fillStyle=d,e.globalAlpha=.44,e.fillRect(h-f,c-f,2*f,2*f)}}e.globalAlpha=1;for(let o=0;o<16;o++){const a=o*317%950+28,c=140+o*43%84,l=e.createLinearGradient(0,c-9,0,c+7);l.addColorStop(0,"#fff8ed94"),l.addColorStop(1,"#dae3ff00"),e.fillStyle=l;for(let h=0;h<6;h++)e.beginPath(),e.ellipse(a+h*7,c-Math.sin(h*.8)*3,12+h,4+Math.sin(h)*2,0,0,Math.PI*2),e.fill()}const s=e.createRadialGradient(108,112,3,108,112,80);s.addColorStop(0,"#fffffa"),s.addColorStop(.14,"#fffde6"),s.addColorStop(.19,"#fff6cab0"),s.addColorStop(.47,"#ffeabe47"),s.addColorStop(1,"#ffffef00"),e.fillStyle=s,e.fillRect(28,32,160,160);for(let o=0;o<3;o++){const a=e.createLinearGradient(0,226+o*10,0,274);a.addColorStop(0,["#9bb2cb","#8daaba","#739698"][o]),a.addColorStop(1,"#d3e6ee"),e.fillStyle=a,e.beginPath(),e.moveTo(0,276);for(let c=0;c<=1024;c++){const l=c*Math.PI/512+o*2.3,h=6*Math.sin(6*l)+3*Math.cos(13*l)+2*Math.sin(32*l)+Math.cos(55*l);e.lineTo(c,243+o*9+h*(1-o*.26))}if(e.lineTo(1024,276),e.fill(),o===0)for(let c=0;c<21;c++){const l=c*173%1024,h=217+Math.sin(c*12.23)*8;for(const f of[-1024,0,1024]){const d=l+f;for(const u of[-1,1]){const m=e.createLinearGradient(0,h,0,255);m.addColorStop(0,u<0?"#c9dded":"#89accd"),m.addColorStop(1,"#dae9f2"),e.fillStyle=m,e.beginPath(),e.moveTo(d,h),e.lineTo(d+u*54,255),e.lineTo(d-3,255),e.fill(),e.fillStyle=u<0?"#f6fbff":"#d6e8f5",e.beginPath(),e.moveTo(d,h),e.lineTo(d+u*11,h+7.8),e.lineTo(d+u*6,h+6),e.lineTo(d+u*3,h+8),e.lineTo(d,h+5),e.fill()}}}}const r=new Ji(t);r.mapping=Y0,r.colorSpace=fn,n.background=n.environment=r,n.environmentIntensity=.72}function dS(){const n=new Uint8Array(65536);let t=19;for(let s=0;s<n.length;s++)t=t*16807%2147483647,n[s]=t%256;const e=new v2(n,256,256,Uh);e.wrapS=e.wrapT=qc,e.minFilter=Px,e.generateMipmaps=!0,e.magFilter=Hi,e.needsUpdate=!0;const i=new Le({vertexColors:!0,roughness:.89});return i.onBeforeCompile=s=>{s.uniforms.lightMask={value:k2},s.uniforms.grain={value:e},s.vertexShader=`attribute float rut; varying float trail; varying vec3 land;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
land=position; trail=rut;`),s.fragmentShader=`varying float trail; varying vec3 land; uniform sampler2D grain,lightMask;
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
 if(land.z < -15. && land.z > -646. && abs(land.x)<216.){
   vec2 stripe=abs(fract(lane*.8)-.5);
   vec2 paint=(1.-smoothstep(vec2(.20),vec2(.26),stripe))*(1.-smoothstep(vec2(6.6),vec2(6.7),lane));
   vec2 zone=1.-smoothstep(vec2(1.05),vec2(1.13),abs(lane-10.));
   float nearRoad=1.-smoothstep(24.,72.,length(cameraPosition-land));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.75,.74)+detail*.22,dot(paint,zone.yx)*nearRoad*.79);
 }
 float bands=min(abs(lane.x-3.),abs(lane.y-3.));
 float wheelPath=abs(bands-.86);
 diffuseColor.rgb*=.88+.12*smoothstep(.15,1.5,bands);
 diffuseColor.rgb*=1.-.085*(1.-smoothstep(.04,.31,wheelPath))*(.85+patches*.3);
 diffuseColor.rgb+=vec3(.012,.015,.019)*smoothstep(.12,.47,detail);
 } else {
   if(trail<8. && land.z>20. && land.x<12.){
     float line=abs(trail-1.42+patches*.57);
     float grooves=1.-smoothstep(.2,.6,line);
     float gravel=smoothstep(.57,.89,chips)*smoothstep(.05,.4,detail);
     diffuseColor.rgb*=1.-grooves*.24+.21*patches+.29*detail;
     diffuseColor.rgb+=vec3(.26,.17,.08)*gravel;
   }
   float moss=smoothstep(.02,.2,diffuseColor.g-diffuseColor.r);
   diffuseColor.rgb*=1.+patches*vec3(.11,.28,.09)*moss;
   diffuseColor.rgb+=vec3(.043,.029,.012)*smoothstep(.3,.48,detail)*(1.-moss);
   if(land.y>21.)diffuseColor.rgb*=1.+.11*sin(land.y*2.+patches*5.+sin(land.x*.26))+.18*detail;
   float turf=smoothstep(.04,.23,diffuseColor.g-diffuseColor.b)*moss;
   diffuseColor.rgb*=mix(vec3(1.),vec3(.68,1.08,.8)+patches*.43,turf);
 }
 vec2 maskUV=(land.xz+vec2(240.,660.))/vec2(720.,1560.);
 if(all(greaterThan(maskUV,vec2(0.))) && all(lessThan(maskUV,vec2(1.)))){
   diffuseColor.rgb*=texture2D(lightMask,maskUV).rgb;
 }
 `)},i}const yr=document.createElement("canvas");yr.width=1024;yr.height=2048;const tn=yr.getContext("2d");tn.fillStyle="#fff";tn.fillRect(0,0,yr.width,yr.height);tn.scale(yr.width/720,yr.height/1560);tn.translate(240,660);const k2=new Ji(yr);k2.flipY=!1;function H2(n,t,e,i){tn.save(),tn.translate(n,t),tn.rotate(-.66),tn.fillStyle="rgba(35,58,87,.39)",tn.beginPath(),tn.ellipse(e*.34,0,e*.4+i*.35,i,0,0,Math.PI*2),tn.fill(),tn.fillStyle="rgba(17,35,55,.52)",tn.beginPath(),tn.arc(0,0,i*.64,0,Math.PI*2),tn.fill(),tn.restore()}function pS(n,t,e,i,s){const r=n+e*.64,o=t-e*.5;tn.fillStyle="rgba(46,66,103,.38)",tn.beginPath(),tn.moveTo(n-i,t+s),tn.lineTo(n-i,t-s),tn.lineTo(r-i,o-s),tn.lineTo(r+i,o-s),tn.lineTo(r+i,o+s),tn.lineTo(n+i,t+s),tn.fill()}function V2(n){n=n.flatMap(([h,f],d)=>{const[u,m]=n[(d+n.length-1)%n.length],[x,p]=n[(d+1)%n.length];return[[(u+4*h+x)/6,(m+4*f+p)/6],[(h+x)/2,(f+p)/2]]});const t=new Co(n.map(([h,f])=>new I(h,0,f)),!0);t.arcLengthDivisions=4096;const e=t.getLength(),i=Math.ceil(e/2),s=e/i,r=t.getSpacedPoints(i),o=new Map,a=h=>Math.floor(h/20);for(let h=0;h<i;h++){const f=r[h],d=r[h+1];for(let u=a(Math.min(f.x,d.x)-16);u<=a(Math.max(f.x,d.x)+16);u++)for(let m=a(Math.min(f.z,d.z)-16);m<=a(Math.max(f.z,d.z)+16);m++){const x=u*256+m;o.has(x)||o.set(x,[]),o.get(x).push(h)}}function c(h,f,d=!1){const u=o.get(a(h)*256+a(f));if(!u)return 1e3;let m=1/0,x=0;for(const p of u){const g=r[p],M=r[p+1],v=M.x-g.x,_=M.z-g.z,y=h-g.x,E=f-g.z,A=Math.max(0,Math.min(1,(y*v+E*_)/(v*v+_*_))),C=(y-v*A)**2+(E-_*A)**2;C<m&&(m=C,x=(p+A)*s)}return d?x:Math.sqrt(m)}function l(h,f=0){const d=he.euclideanModulo(h,e)/s,u=Math.min(i-1,Math.floor(d)),m=d-u,x=r[u],p=r[u+1],g=r[(u+i-1)%i],M=r[(u+2)%i],v=Math.atan2((p.x-g.x)*(1-m)+(M.x-x.x)*m,(p.z-g.z)*(1-m)+(M.z-x.z)*m);return[x.x+(p.x-x.x)*m+f*Math.cos(v),x.z+(p.z-x.z)*m-f*Math.sin(v),v]}return{lap:e,route:l,nearest:c,samples:r}}const Ia=V2([[425,-350],[425,-300],[407,-252],[360,-222],[368,-173],[400,-139],[375,-103],[304,-110],[251,-154],[258,-217],[311,-262],[315,-300],[258,-343],[248,-403],[294,-438],[347,-414],[360,-464],[283,-513],[261,-567],[300,-602],[391,-589],[425,-531],[425,-469],[425,-400]]),qs=V2([[0,48],[0,66],[0,107],[-28,148],[-62,188],[-51,224],[-19,267],[-34,307],[-92,343],[-84,387],[-30,433],[-30,500],[-93,553],[-174,530],[-203,472],[-161,406],[-170,363],[-206,321],[-186,264],[-125,236],[-120,191],[-184,139],[-193,77],[-151,34],[-102,57],[-81,112],[-50,103],[-46,54],[-28,29],[0,30]]),Gt=new Ba,Lt=new qt;uS(Gt);const mS=dS();Gt.fog=new Kd(13887214,.00565);Gt.add(Lt,new Al(14807807,15318172,1.43));const _s=new mo(16773079,3.02);_s.position.set(-45,70,35);Gt.add(_s,_s.target);_s.castShadow=!0;Object.assign(_s.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:160});_s.shadow.mapSize.set(2048,2048);_s.shadow.normalBias=.035;_s.shadow.radius=2;function gS(n){BS(n),_s.target.position.copy(n),_s.position.copy(n).add(new I(-45,70,35))}const H=Math.PI,Re=he.clamp,wt=2700352,vt=1119516,J=16184287,ne=16734497,Be=2247016,xS=new bs,Yf=new Map;function D(n,t,e,i,s,r,o,a,c=xS){const l=n===Lt?a+16777216:a;Yf.has(l)||Yf.set(l,new Le({color:a,roughness:a===Be?.16:a===wt?.36:a===vt?.89:n===Lt?.72:.38,metalness:a===Be?.56:a===wt?.54:.12}));const h=Yf.get(l);h.userData.finish||(h.userData.finish=!0,h.onBeforeCompile=d=>{d.vertexShader=`varying float edgeLight;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        edgeLight = clamp(position.y + .5, 0., 1.);`),d.fragmentShader=`varying float edgeLight;
`+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb *= mix(vec3(.83,.86,.90),vec3(1.06,1.035,1.),edgeLight);`).replace("#include <opaque_fragment>",`float edge = 1.0-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        float rim = edge*edge*edge;
        float skyFacing = smoothstep(-.4,.75,(vec4(normal,0.) * viewMatrix).y);
        outgoingLight *= mix(vec3(.86,.87,.94),vec3(1.05,1.03,1.),skyFacing);
        outgoingLight += mix(vec3(.045,.065,.09),vec3(.16,.2,.26),skyFacing)*rim;
        vec3 worldN = (vec4(normal,0.) * viewMatrix).xyz;
        float bounce = max(0.,dot(worldN,vec3(.75,.28,-.6)));
        outgoingLight += vec3(.08,.125,.19)*bounce*bounce*(.25+edge*edge)*(1.-roughnessFactor*.65);
        // Warm highlights on sun-facing edges, cool ambient fill on shadow sides.
        float keyLight = max(0.,dot(worldN,vec3(-.5,.78,.39)));
        outgoingLight += vec3(.23,.135,.052)*keyLight*edge*edge*(1.-roughnessFactor*.55);
        outgoingLight *= mix(vec3(.94,.965,1.02),vec3(1.02,1.01,1.),keyLight);
        #include <opaque_fragment>`)});const f=new te(c,h);return f.position.set(t,e,i),f.scale.set(s,r,o),f.castShadow=f.receiveShadow=!0,n.add(f),f}const hp=new L2().load("./monster-wheels.webp");hp.colorSpace=fn;hp.anisotropy=4;const _S=new pn({map:hp,alphaTest:.32});function G2(n,t,e,i,s,r=0){const o=new te(new Un(s,s/2),_S);o.position.set(t,e,i),o.rotation.y=r,n.add(o)}function Dt(n,t,e,i,s,r,o,a=0,c="#132032"){const l=document.createElement("canvas");l.width=1024,l.height=192;const h=l.getContext("2d");h.fillStyle=c,h.fillRect(0,0,1024,192),h.fillStyle="#ff702e",h.fillRect(0,170,1024,22),h.font="italic 1000 130px Arial",h.textAlign="center",h.fillStyle="white",h.fillText(t,512,138,950);const f=new Ji(l);f.colorSpace=fn;const d=new te(new Un(r,o),new pn({map:f}));d.position.set(e,i,s),d.rotation.y=a,n.add(d)}const Vn=[];function Ee(n,t,e,i,s,r,o=0){return Vn.push([n,t,e/2,i/2,o+s+1]),D(Lt,n,o+s/2,t,e,s,i,r)}const Hh=[];function vS(n,t){let e=0;for(const[i,s,r,o,a,c,l]of dg(n,t)){const h=n-i,f=t-s;if(Math.abs(h)>5||Math.abs(f)>5)continue;const d=Math.max(0,Math.abs(h*c-f*l)-r),u=Math.max(0,Math.abs(h*l+f*c)-o);e=Math.max(e,a*Math.max(0,1-Math.hypot(d,u)/1.12))}return e}const si={west:-230,east:460,north:-653,south:900},xo=49.6,_o=7.6;function Gi(n,t,e,i=0,s=!1,r=!1,o=!1){return i<5.4&&Math.hypot(n-xo,t-_o)<e+(i>2.7?2.2:1.05)||Math.abs(n-120)<14.2+e&&Math.abs(t-529)<15+e&&i>5.9&&i<10.2||!o&&t>500&&i<1&&Rr(n,t)<e&&!Va(n,t)||!s&&(r||i<1)&&dg(n,t).some(([a,c,l,h,f,d,u])=>Math.hypot(Math.max(0,Math.abs((n-a)*d-(t-c)*u)-l),Math.max(0,Math.abs((n-a)*u+(t-c)*d)-h))<e)||t>-426&&t<-394&&i>42&&i<55&&(Math.hypot(n+25,t+406)<5.2+e||Math.hypot(Math.abs(n+25)-6,t+410)<.9+e)||Math.abs(n+275)<e+.6&&Math.abs(t+270)<8+e&&i>2.65&&i<8.5||Math.abs(n+350)<9+e&&Math.abs(t+254)<7+e&&i>1.3&&i<8.3||Math.abs(n+417)<12+e&&[-217,-245,-273].some(a=>Math.abs(t-a)<11+e)&&i>3.1&&i<10.5||n<si.west+e&&(n<-505+e||t<-413+e||t>-128-e)||n>si.east-e||t<si.north+e||t>si.south-e||kS(n,t).some(([a,c,l,h,f=10])=>i<=f&&Math.hypot(Math.max(0,Math.abs(a-n)-l),Math.max(0,Math.abs(c-t)-h))<e)}const $s=(n,t)=>qs.nearest(n,t),zs={x:140,z:706,radius:Math.sqrt(172*450/H)};function Sr(n){const t=he.smoothstep(1+Math.cos(n),.045,.33),e=22*Math.sin(3*n+.6)+12*Math.cos(5*n-.8)+7*Math.sin(9*n)+3*Math.cos(16*n);return zs.radius+t*Re(e,-36,Math.cos(n)>.8?20:34)}function Rr(n,t){return Math.hypot(n-zs.x,t-zs.z)-Sr(Math.atan2(n-zs.x,t-zs.z))}function Va(n,t){return Math.abs(n-140)<1.9&&t>=544&&t<=565}function rl(n){return dp(n)+Math.sin((n-220)*.049)*Re((n-220)/40,0,1)*9}function Vh(n){return 235+7*Math.sin((n-350)*.05)}function Pl(n,t){if(n<=350)return Math.min(Math.abs(t-rl(n)),Math.abs(t-Vh(n)));const e=(rl(350)+235)/2;return Math.abs(Math.hypot(n-350,t-e)-(235-e))}function fp(n){return 140+12*Math.sin((n-540)*.039)*Re((540-n)/40,0,1)}const Gh=[[-118,302,26,19],[-112,462,24,16],[-121,347,12,16],[-108,417,15,12],[-145,284,12,13]];function W2(n,t){return Gh.slice(0,2).some(([e,i,s,r])=>Math.hypot((n-e)/s,(t-i)/r)<1.07)}const X2=[...Gh,[0,35,5.6,6.4],[0,96,6,9],...Array.from({length:18},(n,t)=>{const[e,i]=qs.route(105+t*(qs.lap-160)/18);return[e,i,5+t%2,5+t%3]})];function eh(n,t){return 1+.09*Math.sin(3*n+t)+.065*Math.cos(7*n-t)}function vo(n,t){if(n>9||n<-225||t<16||t>565)return 0;for(const[e,i,s,r]of X2){if(Math.abs(n-e)>s*1.2||Math.abs(t-i)>r*1.2)continue;const o=(n-e)/s,a=(t-i)/r;if(!(Math.hypot(o,a)/eh(Math.atan2(a,o),e)>=1.08))return .36*(1-he.smoothstep(Math.hypot(o,a)/eh(Math.atan2(a,o),e),.45,1.08))}return 0}function q2(n,t){return up(n,t)-vo(n,t)}const Y2=new Map;function Jt(n,t){if(n>=-240&&n<120&&t>=15&&t<580){const e=Math.floor(n/120),i=Math.floor((t+60)/120),s=Y2.get(i*4+e);if(s){const r=(n-e*120)/1.5,o=(t+60-i*120)/1.5,a=Math.min(79,Math.floor(r)),c=Math.min(79,Math.floor(o)),l=r-a,h=o-c,f=c*81+a,d=s.getY(f+1),u=s.getY(f+81);return Z2(n,t)+(l+h<=1?(1-l-h)*s.getY(f)+l*d+h*u:(l+h-1)*s.getY(f+82)+(1-l)*u+(1-h)*d)}}return q2(n,t)}function up(n,t){if(n>230&&t>15&&t<460){const a=he.smoothstep,c=a(n,230,395)*a(t,15,105)*(1-a(t,260,460)),l=12*Math.sin(.071*n)*Math.cos(.051*t)+5*Math.sin(.14*t+.08*n);return c*(39+a(Pl(n,t),5,36)*(7+l))}if(t<20||t>573||n>12||n<-225)return 0;const e=$s(n,t);if(e>13)return 0;const i=(1-he.smoothstep(e,6,13))*he.smoothstep(t,20,32),s=i*he.smoothstep(e,4,10)*1.5;if(t>156||n<-85){const a=2.3*(1-Math.cos((t-265)*H/19.5)),c=he.smoothstep(t,265,280)*(1-he.smoothstep(t,445,460));return s+i*(a*c+2.6*Math.sin(t*.09+n*.035)**2*(1-c))}const r=Re((t-54)/13,0,1)*Re((71-t)/4,0,1)*3.6*Re((11-Math.abs(n))/4,0,1),o=Re((18-Math.abs(n+52))/9,0,1)*Math.max(0,1+Math.cos((t-82)*.074))*3.2;return s+r+o*i}let Zf=42;function Pe(){return Zf=Zf*16807%2147483647,Zf/2147483647}function dp(n){return 115+3*Math.sin((n-18)*.1)}function Ll(n,t){return n>15&&t>20&&Math.abs(Math.hypot((n-114)*1.3,t-157)-120)<4||n>=38&&Pl(n,t)<4.4||t>=229&&t<544&&Math.abs(n-fp(t))<4||Math.abs(n-38)<3&&t>116&&t<245||t>13&&t<117&&Math.abs(n-(16+2*Math.sin(t*.12)))<2.8||t>46&&t<117&&Math.abs(n-38+3*Math.sin((t-46)*.11))<3||n>14&&n<93&&Math.abs(t-dp(n))<3||t>10&&t<15&&n>15&&n<39}for(let n=-240;n<460;n+=120)for(let t=-660;t<900;t+=120){const e=t<-60||t===-60&&n>=0?8:t>=540?48:80,i=n<=0&&t>=-60&&t<=540,s=i?80:e,r=new Un(120,120,s,s).rotateX(-H/2).translate(n+60,0,t+60),o=r.attributes.position,a=new Float32Array(o.count),c=[];for(let h=0;h<o.count;h++){const f=o.getX(h),d=o.getZ(h),u=$s(f,d);a[h]=Math.min(16,u),o.setY(h,q2(f,d));const m=d>516&&Rr(f,d)<(d<580&&Math.abs(f-140)<80?23:5)?15913106:Ll(f,d)?12554332:f>230&&d>15&&d<460&&Jt(f,d)>15?Jt(f,d)>50?15398394:7832968:d<15&&f<231?5331302:u<8||Math.abs(f)<9&&d<55?u<5&&u>3?7358513:10974800:8557652;h<(e+1)**2&&Pe(),c.push(...new Vt(m).multiplyScalar(.96+.08*Math.sin(f*12.98+d*2.675)).toArray())}i&&Y2.set((t+60)/120*4+n/120,o),r.setAttribute("rut",new kn(a,1)),r.setAttribute("color",new oe(c,3)),r.computeVertexNormals();const l=new te(r,mS);l.receiveShadow=!0,Gt.add(l)}const b=(...n)=>D(Lt,...n);function Z2(n,t){const e=t-45;if(e<-1.5||e>9.5||Math.abs(n)>8)return 0;const i=Re(8-Math.abs(n),0,1);return(e<0?.4*(e+1.5):e>8?.4*(9.5-e):.6+.35*Math.min(1,Math.min(e,8-e)/.86)+.09*Math.sin(e*H/2)**2)*i}const gm=new en(.5,.5,1,12).rotateX(H/2);for(let n=0;n<4;n++)for(let t=-1;t<=1;t++){const e=n*3+t+1,i=t*4.68,s=46+n*2,r=[12600882,13144118,3565978,8622711,9189197][e%5],o=Jt(i,s)-Z2(i,s),a=(c,l,h,f,d,u,m)=>b(i+c,o+l,s+h*.78,f,d,u*.78,m);a(0,.37,0,4.59,.48,2.38,r);for(const c of[-1,1])a(c*1.52,.38,0,1.05,.44,2.44,vt),a(c*.58,.42,0,.045,.36,2.397,5515810),a(c*.48,.549,0,.16,.056,2.404,wt),a(c*1.31,.799,0,.07,.319,1.94,Be).rotation.z=c*.5,a(c*1.8,.776,0,.094,.035,2.02,6963497).rotation.y=.22*e;a(0,.61,0,4.42,.15,2.32,6830116),a(0,.79,0,2.65,.38,2.13,2110013),a(0,.956,0,2.41,.12,2.18,r).rotation.z=.041*Math.sin(e+1);for(const c of[-1,1]){a(c*1.72,.69,0,1.05,.14,2.31,r).rotation.z=-c*.19,a(c*2.26,.3,0,.12,.19,2.39,wt),a(c*1.28,.8,0,.13,.43,2.16,r).rotation.z=c*.53,a(.08,.81,1.078*c,.11,.31,.06,r);for(const l of[-1,1])b(i+l*1.53,o+.32,s+c*.897,.65,.65,.145,vt,gm),b(i+l*1.53,o+.32,s+c*.974,.32,.32,.024,wt,gm),a(l*2.27,.53,.74*c,.085,.14,.36,l>0?16768421:12067864),a(l*.69,.82,c*1.071,.032,.24,.02,10071220).rotation.z=c*.51}for(let c=0;c<5;c++)a(Math.sin(e+c)*.94,1.017,.34*(c-2),.36,.034,.12,7419680).rotation.y=c}for(const n of[-1,1]){const t=49+n*4.75;for(let e=-7;e<=7;e++){if(e%2===0)continue;const i=e*.934;b(i,Jt(i,t)-.06,t,.96,.13,1.63,Math.abs(e)>5?ne:wt).rotation.x=n*.381;for(const s of[-.49,0,.49])b(i,Jt(i,t+s)+.017,t+s,.88,.036,.105,vt).rotation.x=n*.381}}const nn=new El(.5);for(let n=0;n<78;n++){const t=n*2*H/78,e=24+Pe()*55,i=115+620*Math.cos(t),s=120+1250*Math.sin(t),r=i<-225&&s>-510&&s<-30;b(r?Math.min(i,-576):i,-5,s,80,e*2,76,6781315,nn)}function js(n,t){const e=Jt(n,t);H2(n,t,6,2.1),Ee(n,t,.55,.55,4,6635565,e),Vn.push([n,t,1.65,1.65,e+8]);for(let i=0;i<3;i++)b(n+Math.sin(i*3+n)*.54,e+3+i*.98,t+Math.cos(i*2+t)*.48,4-i,3.8,4-i,[2187336,5345352,9878348][i],nn)}for(let n=0;n<220;n++){const t=Pe()*224-112,e=22+Pe()*127;if(!(t>9&&(e<123||t>51||Math.abs(t-38)<8))&&!(Math.abs($s(t,e))<11||Math.abs(t)<13&&e<58))if(n%3===0)js(t,e);else{const i=1+Pe()*4;Hh.push([t,e,i*.24,i*.24,i*.29,1,0]),b(t,Jt(t,e),e,i,i*.58,i,7826274,nn).rotation.y=n}}for(let n=0;n<Math.floor(qs.lap/6);n++)for(const t of[-1,1]){const[e,i,s]=qs.route(n*6,t*9.3);if(i<50&&e>-16||$s(e,i)<7)continue;const r=n%8>=5,o=r?.55:.26,a=r?4.7:.26;b(e,Jt(e,i)+.49,i,o,.98,a,n%2?J:ne).rotation.y=s,r||b(e,Jt(e,i)+.91,i,.29,.2,.29,n%2?ne:J),Hh.push([e,i,o/2,a/2,1,Math.cos(s),Math.sin(s)])}Dt(Lt,"AIR TIME",-10,3,51,6,1.2,H);for(let n=0;n<5;n++)for(const t of[-1,1])b(t*1.3,Jt(1,56+n*2)+.08,56+n*2,3,.04,.45,J).rotation.set(-.26,t*.45,0,"XYZ");const $2={x:0,z:0,y:19.8,w:11.3,d:11.9,garage:!0},U0=new Map,MS=(n,t)=>Math.floor(n/32)*128+Math.floor(t/32);function j2(n){const{x:t,z:e,w:i,d:s}=n;for(let r=Math.floor((t-i)/32);r<=Math.floor((t+i)/32);r++)for(let o=Math.floor((e-s)/32);o<=Math.floor((e+s)/32);o++){const a=r*128+o;U0.has(a)||U0.set(a,[]),U0.get(a).push(n)}}j2($2);function pd(n,t){return U0.get(MS(n,t))?.find(e=>Math.abs(n-e.x)<=e.w&&Math.abs(t-e.z)<=e.d)}function pp(n,t,e,i){return!(Math.abs(t-n.x)>n.w-i||Math.abs(e-n.z)>n.d-i||n.x===-25&&n.z===-410&&(Math.hypot(t+25,e+406)<5.2+i||Math.hypot(Math.abs(t+25)-6,e+410)<.9+i))}function N0(n,t,e,i=6.5,s=8.5){pS(n,t,e,i,s);const r=e+1.04;j2({x:n,z:t,y:r,w:i,d:s,garage:!1}),b(n,e+.52,t,i*2,1.04,s*2,wt);const o=16761180;for(const a of[-1,1])b(n+a*(i-.2),r+.015,t,.14,.026,s*2,o),b(n,r+.015,t+a*(s-.2),i*2,.026,.14,o),b(n+a*(i-.08),r+.21,t,.16,.42,s*2,wt),b(n,r+.21,t+a*(s-.08),i*2,.42,.16,wt)}const yS=new Hn(2.84,.086,5,32).rotateX(H/2);function K2(n,t,e){b(n,t+.033,e,1,.28,1,J,yS);for(const i of[-1,1])b(n+i,t+.027,e,.47,.04,3.43,J);b(n,t+.027,e,2,.04,.47,J)}const Ga=[[-125,-90],[125,-290],[-75,-530]],J2=[[-75,-210,"FEUERWEHR",15157046,10],[75,-490,"POLIZEI",1336782,13],[125,-170,"STUDIO • MODE",16205736,32],[-25,-410,"DR. FUNKE",7874237,43]],md=new Le({color:2573928,roughness:.22,metalness:.36});md.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 pane=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
    vec3 face=(vec4(normal,0.)*viewMatrix).xyz;
    float axis=abs(face.x)>.5?pane.z:pane.x;
    vec2 grid=vec2(axis*.42,pane.y/3.);
    vec2 cell=fract(grid);
    float seed=fract(sin(dot(floor(grid),vec2(23.37,13.71))+floor(pane.x+pane.z-axis))*4375.);
    float closeUp=1.-smoothstep(32.,95.,length(vViewPosition));
    float refl=reflect(-normalize(vViewPosition),normal).y;
    vec3 light=mix(vec3(.026,.066,.132),vec3(.25,.55,.78),smoothstep(-.4,.62,refl));
    light+=vec3(.18,.20,.21)*(1.-smoothstep(.0,.105,abs(refl-.24)));
    light*=.58+.46*seed;
    if(seed>.84)light=mix(light,vec3(.96,.62,.27),.62);
    if(cell.y>.76 && seed<.43)light*=.63+.15*sin(pane.y*40.)*closeUp;
    outgoingLight=mix(outgoingLight,light,.76);
    outgoingLight*=1.-.7*closeUp*smoothstep(.45,.49,abs(cell.x-.5));
    #include <opaque_fragment>`)};for(let n=-200;n<=200;n+=50){for(let t=-646;t<-15;t+=6)Math.abs((t+30)%40)>6&&Math.abs((t+30)%40)<34&&b(n,.025,t,.18,.025,3,J);if(n!==200)for(let t=-610;t<=-50;t+=40){const e=n+25;if([...Ga,...J2,[-25,-330],[25,-50]].some(([o,a])=>e===o&&t===a))continue;const i=e===75&&t===-170;if(i||e===-25&&t===-210){const o=i?83:-33,a=i?67:-17;Ee(a,t,13,17,17,5531783);for(let h=2;h<17;h+=3)b(a,h,t,13.2,1.5,17.2,Be);N0(a,t,17);const c=i?16722330:16728883,l=2612223;b(o,.02,t,15,.04,19,2109514),Ee(o,t-9,15,.5,7,wt);for(const h of[-1,1]){Ee(o+h*7.25,t,.5,18,7,1646904),Ee(o+h*4.9,t+8.8,5.1,.42,6,1581880),b(o+h*4.9,2.8,t+9.04,4.6,3.8,.1,Be),b(o+h*2.45,2.5,t+9.08,.22,5,.22,c);for(let f=-8;f<=8;f+=2)b(o+h*6.92,2.8,t+f,.12,5.6,.15,f%4?l:c)}for(let h=-6;h<=6;h+=2)b(o+h,.057,t,.04,.018,17,l),b(o,.057,t+h,14,.018,.04,l);b(o,7,t,15,.38,19,wt);for(const h of[5.1,7.2])b(o,h,t+9.35,15,.16,.18,h>6?l:c);if(Dt(Lt,i?"NEON ARCADE":"EINSATZLEITSTELLE",o,6.12,t+9.53,14.9,1.92,0,i?"#61228b":"#0759a6"),i)for(let h=-1;h<=1;h++){const f=o+h*4,d=[c,ne,l][h+1];Ee(f,t-6,3,2.65,3.7,1316396),b(f,2.4,t-4.64,2.62,1.87,.15,d),b(f,1.32,t-4.26,3,.32,1,wt),Dt(Lt,["BOWLING","BASKETBALL","TURBO"][h+1],f,3.95,t-4.6,3.5,.7);for(let u=-1;u<=1;u++)b(f+.63*u,1.58,t-4.1,.25,.24,.25,u?d:J,nn);if(h===0)b(f,2.42,t-4.48,1.32,1.32,.42,ne,nn);else if(h<0)for(let u=-1;u<=1;u++)b(f+.6*u,2.4,t-4.48,.33,1.34,.2,J,nn);else for(let u=0;u<4;u++)for(let m=0;m<6;m++)b(f+(m-2.5)*.38,1.82+u*.38,t-4.5,.38,.38,.1,(u+m)%2?J:wt)}else{Ee(o,t-4,9,2,1.3,wt);for(const h of[-1,1])b(o+h*2,2.2,t-4,3.6,1.8,.3,Be),Dt(Lt,h<0?"POLIZEI":"FEUERWEHR",o+h*2,2.2,t-3.8,3.5,.72),b(o+h*4.8,8,t,.3,2,.3,wt),b(o+h*4.8,9,t,.8,.7,.8,l)}continue}const r=e===-125&&t===-130;lS(e+((e+t/2)%4===0?16.25:-16.25),t),r?(b(e-8.5,.115,t,17,.23,24,10988208),Vn.push([e-8.5,t,8,11.25,1.3]),b(e+8.5,.012,t,17,.024,24,7766928)):(b(e,.115,t,34,.23,24,10988208),Vn.push([e,t,16.3,11.25,1.3]));for(const o of[-1,1]){const a=e+o*7.7,c=8+Math.floor(Pe()*10)*3;if(r&&o===1){Pe();const l=162705,h=15350060,f=t+3;Ee(a,t-3,13,12,19,15069942),N0(a,t-3,19,6.5,6);for(let d=7;d<19;d+=3){b(a,d,t-3,13.13,1.8,12.14,Be).material=md,b(a,d-.97,t-3,13.32,.19,12.3,l);for(let u=-2;u<=2;u++)b(a+u*2.35,d,f+.1,.12,1.8,.12,J)}for(const d of[-1,1])b(a+d*5.87,9.5,f+.12,.8,19,.48,l),b(a+d*2.75,1.73,f+.09,4.92,3.35,.17,Be),b(a+d*1.04,1.62,f+.22,2,3.19,.08,5422037),b(a+d*.17,1.34,f+.32,.065,.75,.07,J),b(a+d*2.5,1.15,f+.29,4.94,.18,.05,J),b(a+3.1+d*1.72,.035,t+8.8,.115,.045,6.38,J),b(a-2+d*2.43,1.98,f+2.48,.21,3.96,.21,wt);b(a,4.05,f+1.23,11.67,.42,2.88,l),Dt(Lt,"NOTAUFNAHME",a-2,3.96,f+2.71,5.17,.82,0,"#c52622"),Dt(Lt,"KRANKENHAUS",a,5.31,f+.33,10.75,1.48,0,"#00637e"),b(a,13,f+.28,5.1,5.1,.38,J),b(a,13,f+.53,4.12,1.36,.18,h),b(a,13,f+.53,1.36,4.12,.18,h);for(let d=0;d<5;d++)b(a-1.6,.04,t+7+d*1.1,3.31,.04,.48,J);continue}Ee(a,t,13,17,c,[12618600,9610928,6583944,13878694][Math.floor(Pe()*4)]),N0(a,t,c),b(a,c,t,13.43,.44,17.42,14803151);for(const l of[-1,1]){b(a,1.52,t+l*8.74,4.7,3.04,.2,wt);for(const h of[-1,1])b(a+h*1.12,1.41,t+l*8.88,2.1,2.73,.14,4617877),b(a+h*.27,1.29,t+l*9,.08,.75,.09,J);b(a,3.05,t+l*9.55,5.51,.19,2.1,1911867)}for(let l=-6;l<=6;l+=3)b(a+o*6.58,c/2,t+l,.16,c,.14,wt);for(let l=2;l<c;l+=3)b(a,l,t,13.12,1.65,17.1,Be).material=md,b(a,l+.84,t,13.2,.09,17.22,11324122);for(let l=-5;l<=5;l+=2.5)b(a+l,c/2,t,.24,c,17.3,13290188);b(a,3.3,t,14,.32,19,o===1?ne:wt),js(e+14.5*o,t+9*o),b(e+15*o,2.7,t-10*o,.17,5.4,.17,wt),b(e+15*o,5.4,t-10*o,1.7,.2,.6,J)}r||Dt(Lt,["TURBO","APEX","MOTOR CO."][(-t-50)/40%3],e+7,4.7,t+8.7,8,1.5)}}for(let n=-630;n<-15;n+=40)for(let t=-194;t<200;t+=6)Math.abs(t%50)>6&&Math.abs(t%50)<44&&b(t,.025,n,3,.025,.18,J);b(327,.015,-70,254,.03,20,3752529);b(444,.015,-202,20,.03,266,3752529);for(let n=208;n<432;n+=8)b(n,.047,-70,4,.02,.23,J);for(let n=-83;n>-328;n-=8)b(444,.047,n,.23,.02,4,J);for(const n of[-1,1])b(318,.046,-70+n*9,232,.02,.26,ne),b(444+n*9,.046,-206,.24,.02,254,ne);for(const[n,t,e,i]of[[452,-70,-H/2,"←  BOXENGASSE"],[444,-313,0,"BOXEN  ↑"],[444,-92,H,"CITY  →"]]){for(const s of[-1,1])b(n+s*7.6*Math.cos(e),3.7,t-s*7.6*Math.sin(e),.25,7.4,.25,wt);Dt(Lt,i,n,6.6,t,15.6,2.4,e,"#114677")}const SS=1064593;b(0,.02,0,30,.04,24,7437442);b(0,8.2,0,30,.4,24,wt);const gd=new Le({color:12779519,emissive:3202303});for(const n of[-1,1]){for(const t of[.45,6.85])b(n*14.12,t,0,.11,.105,23.8,J).material=gd;b(0,5.91,n*12,17.8,.12,.48,J).material=gd;for(let t=-16;t<16;t++)for(let e=0;e<2;e++)b((t+.5)*.54,.067,n*(10.65+e*.54),.54,.016,.54,(t+e)%2?vt:J);for(const t of[-1,1]){for(let e=0;e<9;e++)b(n*9,.52+e*.57,t*12,.39,.2,.6,vt).rotation.z=n*.38;for(let e=-3;e<=3;e++)b(n*6+e*.54,.043,t*6,.048,.014,5.7,3753561);for(let e=0;e<5;e++)b(n*12,2.4+e*.52,t*12,4,.22,.52,2635591)}}for(const n of[-1,1]){Ee(15*n,0,.4,24,8,SS),b(14.75*n,1.4,0,.12,.55,24,ne),G2(Lt,14.12*n,5.25,0,8.75,-n*H/2);for(let t=-10;t<=10;t+=5)b(14.5*n,4,t,.6,8,.5,5595507),b(0,7.8,t,30,.45,.4,vt),b(n*6,7.5,t,8,.13,.38,16777214).material.emissive.setHex(J);for(const t of[-1,1]){Ee(t*12,n*12,6,.45,8,wt),b(t*9,3,n*12,.35,6,.55,ne);for(const e of[-2.4,2.4])b(t*6+e,.055,n*6,.12,.025,6,J);b(t*6,.06,n*3,4.9,.025,.16,ne)}b(0,7,n*12,18,2,.5,wt);for(const t of[-1,1])Dt(Lt,n>0?"02   /   OFFROAD":"01   /   CITY",0,6.94,n*12+t*.28,10,1.78,t>0?0:H)}function ye(n){const t=i=>n===Lt&&i.material instanceof Le&&i.material.userData.finish&&!i.material.transparent&&!i.material.emissive.getHex()&&i.material.side===Gs&&i.material.roughness===.72,e=new Map;for(const i of n.children)if(i instanceof te&&!i.material.map){const s=i.geometry===Wh?80:200,r=n===Lt?[Math.floor(i.position.x/s),Math.floor(i.position.z/s)].join("/"):"",o=i.geometry.uuid+(t(i)?"tint":i.material.uuid)+r;e.has(o)||e.set(o,[]),e.get(o).push(i)}for(const i of e.values()){if(i.length<2)continue;const s=i[0].material,r=t(i[0]),o=r?s.clone():s;r&&(o.color.setHex(16777215),o.onBeforeCompile=s.onBeforeCompile);const a=new Mi(i[0].geometry,o,i.length);i.forEach((c,l)=>{c.updateMatrix(),a.setMatrixAt(l,c.matrix),r&&a.setColorAt(l,c.material.color),n.remove(c)}),a.castShadow=a.receiveShadow=!0,n.add(a)}}const $e=9982512,vi=16113578;b(38,.018,-2,28,.035,21,12884325);Ee(38,-12,24,.4,4,$e);for(const n of[26,32,38,44,50]){Ee(n,-8,.22,8,1.54,$e);for(const t of[-12,-4])Ee(n,t,.35,.35,4.2,vi);for(const t of[.4,1.4])b(n,t,-8,.27,.12,8,vi)}for(const n of[-1,1])b(38,4.88,-8+n*2.35,25,.24,5.25,7942953).rotation.x=n*.37,b(38,4,-8+n*4.8,25,.24,.25,vi);Dt(Lt,"REITSTALL",38,5.18,-3,6,1.18);for(const[n,t]of["PFERD","EINHORN","PEGASUS","ALIHORN"].entries()){const e=29+n*6;Dt(Lt,t,e,3.55,-3.6,3.7,.76);for(const i of[-1,1])b(e+i*2.13,.36,-5,1.1,.72,1.4,15051846),b(e+i*2.13,.375,-5,.14,.76,1.42,$e)}Ee(26,4.6,2.52,2.7,1.55,5516578);b(26,.14,4.6,2.98,.22,3.18,$e);for(const n of[-1,1]){for(let t=0;t<7;t++){const e=t%2?11623216:13070653;b(26,.35+t*.21,4.6+n*1.35,2.58,.2,.08,e),b(27.27,.35+t*.21,4.6+n*1.015,.082,.2,.67,e)}for(const t of[24.72,27.28])b(t,.92,4.6+n*1.36,.129,1.55,.14,vi);b(27.334,.86,4.6+n*.641,.112,1.29,.135,vi),b(26,2.13,4.6+n*.824,3.25,.182,1.97,1200216).rotation.x=n*.532;for(let t=0;t<8;t++)b(24.59+t*.4,2.218,4.6+n*.824,.052,.054,1.97,2523783).rotation.x=n*.532;b(27.63,2.13,4.6+n*.824,.12,.199,1.97,vi).rotation.x=n*.532}for(let n=0;n<9;n++)b(26,1.62+n*.105,4.6,2.56,.107,2.87-n*.303,$e);b(26,2.64,4.6,3.36,.156,.162,2599589);b(27.327,.85,4.6,.062,1.265,1.146,2496538);b(27.394,1.481,4.6,.107,.115,1.38,vi);b(27.32,.267,4.6,.49,.105,1.16,3509907,nn);Dt(Lt,"HUNDEHÜTTE",27.68,1.886,4.6,2.17,.515,H/2,"#124447");const xm=new en(.42,.5,1,18),bS=new Hn(.426,.061,6,20).rotateX(H/2);for(const n of[-1,1]){const t=4.6+n*1.54;if(b(27.77,.172,t,.79,.263,.79,n<0?13124401:1281994,xm),b(27.77,.303,t,.794,.793,.794,15397096,bS),b(27.77,.292,t,.762,.025,.762,n<0?7485733:4975871,xm),n<0)for(let e=0;e<28;e++){const i=Math.sqrt(e)*.052;b(27.77+Math.sin(e*2.4)*i,.39-.25*i,t+Math.cos(e*2.4)*i,.117,.091,.119,e%2?9194534:13533250,nn)}else b(27.86,.312,t+.072,.064,.013,.26,J,nn)}b(26.56,.529,2.677,.82,1,.629,15308089,nn);b(26.56,1,2.677,.16,.12,.59,vi);b(26.91,.54,2.677,.11,.43,.65,2321511);b(26.99,.53,2.677,.057,.12,.328,J);for(const n of[-1,1])b(27,.53,2.677+n*.159,.07,.217,.132,J,nn);b(26.91,.201,6.51,.34,.34,.34,12315186,nn);function $r(n,t,e=0){return Math.abs(n-120)<14.2+e&&Math.abs(t-529)<15+e||Math.abs(n+350)<9+e&&Math.abs(t+254)<7+e?!0:Math.abs(n+417)<12+e&&[-217,-245,-273].some(i=>Math.abs(t-i)<11+e)||Math.abs(n+275)<1+e&&Math.abs(t+270)<8+e||Math.abs(n-83)<7.5+e&&Math.abs(t+170)<9.5+e||Math.abs(n+33)<7.5+e&&Math.abs(t+210)<9.5+e||Math.abs(n)<15+e&&Math.abs(t)<12+e||n>50-e&&n<72+e&&Math.abs(t)<6.4+e||Math.abs(n-38)<12.6+e&&Math.abs(t+8)<5+e}function wS(){b(25,.015,-50,34,.028,24,5858378),Ee(22,-50,12.9,8.2,3.83,15985631);for(let s=1;s<20;s++)b(22,s*.19,-50+4.106,12.9,.012,.014,12828083);for(const s of[-1,1]){for(let r=0;r<20;r++)b(22,3.85+.165*r,-50,12.88,.17,8.2-r*.41,15985631);b(22,5.38,-50+s*2.18,13.55,.18,5.59,3289652).rotation.x=s*.65;for(let r=0;r<37;r++)b(22-6.55+r*.363,5.46,-50+s*2.18,.052,.09,5.61,4670530).rotation.x=s*.65}Vn.push([22,-50,6.65,4.35,8.4]),b(22-3.6,7.14,-51,.78,1.42,.8,3289652),b(22-3.6,7.9,-51,.96,.15,.98,vt);for(const[s,r]of[[-4.28,2.42],[2.42,.83],[4.37,.92]])b(22+s,1.95,-50+4.16,r+.22,1.84,.16,vt),b(22+s,1.95,-50+4.25,r,1.64,.055,12211485),b(22+s,1.95,-50+4.3,.09,1.69,.06,3289652),b(22+s,2.1,-50+4.3,r,.08,.06,3289652),b(22+s,1,-50+4.3,r+.35,.1,.4,J);b(22-.9,1.4,-50+4.22,2.48,2.76,.22,vt),b(22-.52,1.28,-50+4.36,1.02,2.53,.1,3488830),b(22-.52,1.77,-50+4.44,.78,1.25,.04,Be);for(let s=0;s<3;s++)b(22-.9,.08+s*.12,-50+5.25-s*.34,3,.16+s*.24,.44,12566198);Ee(31,-50,5,8,3.1,15985631);for(let s=0;s<14;s++)b(31,.12+.193*s,-50+4.12,4.48,.174,.14,wt);b(31,3.14,-50,5.25,.15,8.5,3289652),Dt(Lt,"GRUSELHAUS ALBERSDORF",23,3.41,-50+4.39,9.2,1.03,0,"#561416");for(let s=0;s<8;s++){const r=16.2+s*2.23,o=-50+5.9+s%2*.48;b(r,.31,o,.74,.62,.7,ne,nn),b(r,.65,o,.1,.18,.1,$e);for(const a of[-1,1])b(r+a*.105,.38,o+.311,.09,.11,.08,vt).rotation.z=a*.48;b(r,.23,o+.312,.21,.05,.06,vt)}for(const s of[-1,1])js(25+s*14,-51)}wS();b(-29,.025,-5,15,.05,15,wt);for(let n=0;n<48;n++){const t=n*H/24;b(-29+6*Math.cos(t),.067,-5+6*Math.sin(t),.3,.025,.78,J).rotation.y=-t}for(const n of[-1,1])b(-29+n*1.6,.062,-5,.74,.025,5,16762165);b(-29,.063,-5,3.6,.026,.72,16762165);function _m(n,t,e,i=!1){const s=Math.ceil(e/3);for(let r=0;r<=s;r++){const o=e*(r/s-.5);b(n+(i?0:o),.7,t+(i?o:0),.18,1.4,.18,$e)}for(const r of[.5,1.09])b(n,r,t,i?.12:e,.17,i?e:.12,vi);Vn.push([n,t,i?.1:e/2,i?e/2:.1,1.5])}for(const[n,t,e,i]of[[38,31,26,32],[72,27,26,24],[72,58,26,24]]){const s=(e-8)/2;for(const r of[-1,1]){_m(n+r*e/2,t,i,!0);for(const o of[-1,1])_m(n+r*(s+8)/2,t+o*i/2,s)}if(n===38){b(n,.02,t,e,.04,i,15121283),Dt(Lt,"REITPLATZ",n+8,1.55,14.86,5,1,H);for(const r of[-1,1])for(let o=0;o<5;o++)b(n+r*8,.09,25+o*2,3,.14,.18,o%2?J:ne)}else{for(let r=0;r<4;r++)b(n+9,.39,t+r*1.4,1.5,.78,1.2,14656316);b(n-9,.31,t,1.36,.62,3.25,$e),b(n-9,.64,t,1.16,.05,3,5548751)}}Dt(Lt,"TRUCKS  /  REITWEG",20,2,23,7,1.16,H);for(let n=32;n<121;n+=8)b(11,.7,n,.17,1.4,.17,$e),b(11,1.18,n,.21,.22,.21,ne);Dt(Lt,"JAGDHÜTTE",45,2,116,6,1.1,H/2);const Wh=new Gn(.5,1,12).toNonIndexed(),x0=Wh.attributes.position;for(let n=0;n<x0.count;n++){const t=x0.getX(n),e=x0.getZ(n);if(Math.hypot(t,e)<.1)continue;const i=Math.round(Math.atan2(t,e)*6/H)%2;x0.setXYZ(n,t*(i?1.12:.72),i?-.54:-.24,e*(i?1.12:.72))}Wh.computeVertexNormals();for(let n=0;n<1780;n++){const t=55+Pe()*172,e=80+Pe()*450;if(t>102&&t<174&&e>510||Ll(t,e)||Pl(t,e)<7||e>222&&Math.abs(t-fp(e))<7||Math.hypot(t-88,e-122)<13||Math.abs(e-dp(t))<6||t<60&&e<107)continue;const i=5+Pe()*7;H2(t,e,i,2.55),Ee(t,e,.49,.5,i*.65,6305312),Vn.push([t,e,1.4,1.4,i+1]);for(let s=0;s<3;s++)b(t,i*(.42+.18*s),e,4.8-s,i*.52,4.8-s,(n%3?[1196851,2319165,4556104]:[1590337,2385753,5478245])[s],Wh).rotation.y=n+s*.46}Ee(88,125,10,7,3.7,$e);for(let n=0;n<16;n++)b(88,.13+n*.23,125,10.26,.19,7.22,n%2?7684136:8865316);for(const n of[-1,1])b(88,4.57,125+n*2.16,11.5,.27,5.04,3622707).rotation.x=n*.49,b(88+n*3,2,121.31,1.74,1.55,.24,vi),b(88+n*3,2,121.16,1.52,1.31,.1,16756802),b(88+n*3,2,121.09,.1,1.32,.08,$e),b(88+n*3,2,121.09,1.52,.1,.08,$e);for(let n=0;n<12;n++)b(88,3.7+n*.16,125,10,.16,7-n*.56,$e);Vn.push([88,125,5.7,4.5,6.5]);b(88,1.38,121.26,1.65,2.76,.22,4203545);b(88.56,1.26,121.12,.12,.12,.14,16764525);b(88,.09,120.66,3,.18,1.58,$e);b(91.4,5.51,125,.78,2.17,.9,wt);Dt(Lt,"JAGDHÜTTE",88,3,121,4.2,.78,H,"#164937");Dt(Lt,"JAGDHÜTTE",45,2,116,6,1.1,-H/2);for(const[n,t]of[[45,116],[20,23]])b(n,1,t,.16,2,.16,$e);function mp(n,t,e,i){const s=Jt(n,t);b(n,s+.51,t,i?.22:e,1.1,i?e:.22,wt),b(n,s+1.09,t,i?.28:e,.13,i?e:.28,ne),b(n,s+.67,t,i?.3:1.55,.28,i?1.55:.3,J)}for(const n of[si.west,si.east])for(let t=si.north;t<si.south;t+=5)mp(n===si.west&&t>=-413&&t<-128?-505:n,t+2.5,5,!0);for(const n of[si.north,si.south])for(let t=si.west;t<si.east;t+=5)mp(t+2.5,n,5,!1);for(const n of[-413,-128])for(let t=-505;t<si.west;t+=5)mp(t+2.5,n,5,!1);const Ic=2280424,Yi=15157046,Xh=1476477,Os=1204180,Mo=537988;cS(Gt);const Ds=21.95,jr=-6.6;for(const n of[-1,1]){Ee(jr,n*(Ds-.22),6.2,.44,24.8,Mo);for(const t of[-1,1]){b(jr+t*2.91,12.4,n*Ds,.36,24.8,.21,ne),b(jr+t*1.41,12.4,n*Ds,.8,24.8,.07,2372688);for(let e=0;e<6;e++)b(jr+t*.62,2.15+e*4,n*(Ds+.06),1.52,.26,.07,16763689).rotation.z=-t*.55}Dt(Lt,"KRALLENKÖNIG",jr,4,n*(Ds+.09),5.41,.94,n<0?H:0)}for(const[n,t]of[8.4,14,19.8].entries()){n&&b(0,t-.2,0,30,.4,24,6387083),b(15.45,t-.2,0,.9,.4,14,ne);for(const e of[-1,1]){if(b(0,t-.29,e*12,30.4,.53,.42,ne),b(0,t-.14,e*12.23,30,.083,.045,16767821),b(-15,t-.24,0,.38,.48,24.3,ne),b(15,t-.24,0,.38,.48,24.3,ne),n<2){b(0,t+.53,e*11.88,30,1.05,.24,Mo),b(0,t+1.09,e*11.88,30,.11,.29,ne),b(14.86,t+.53,e*9.5,.24,1.05,5,Os),b(-14.86,t+.53,e*6,.24,1.05,12,Os);for(const i of[-9,0,9])b(i,t+5.1,e*6,5,.095,.34,J).material=gd;Dt(Lt,n?"02  /  SERVICE":"01  /  WASCHSTRASSE",0,t+4.41,e*12.14,12,1.18,e<0?H:0)}b(15.7,t+2.35,e*6.86,.42,4.7,.45,Os),b(11.9,t+.035,e*5.82,7.8,.047,.19,ne);for(const i of[6,10,14])b(i,t+.046,e*.61,1.75,.045,.27,16764200).rotation.y=-e*.69}b(15.72,t+4.57,0,.42,1.25,14.18,Mo),Dt(Lt,["01   WASCHSTRASSE","02   SERVICE","03   AUTO-SHOW"][n],15.96,t+4.57,0,12.9,1.12,H/2),Dt(Lt,n===2?"ZUR ABFAHRT":"WEITER NACH OBEN",15.45,t+4.57,0,12,1,-H/2),Dt(Lt,["WASCHEN  →","SERVICE  →","DACH  →"][n],23.51,t+2.16,4.85,5.4,1,H+.96,"#0b4189")}for(const n of[-1,1]){for(const t of[-12.85,12.85]){const e=n*10.48;for(const i of[-1.57,1.57])b(t+i,10,e,.62,20,2.84,Os),b(t+i,10,e+n*1.49,.18,20,.14,4762367),b(t+i,1.27,e,1.02,2.54,3.17,Mo);b(t,10,e-n*1.31,3.5,20,.28,Mo);for(let i=0;i<8;i++){const s=.42+i*2.42;b(t,s,e,3.48,.24,2.98,Os),b(t,s+.08,e+n*1.51,2.67,.17,.12,16758049);const r=[16727332,16499489,1559216,4367871][(i+(t>0?1:0))%4];b(t,s+.65,e,2.26,.56,1.24,r),b(t,s+1.09,e,1.27,.45,1.15,Be),b(t,s+1.31,e,1.38,.13,1.22,r);for(const o of[-1,1])b(t+o*.72,s+.42,e+n*.6,.61,.61,.21,vt,nn)}}for(const t of[-9,9])b(t,14,n*11.73,.46,12,.49,Os),b(t,10.06,n*11.73,.43,4.1,.46,Os).rotation.z=Math.sign(t)*.68}K2(-7.65,19.8,0);K2(7.65,19.8,0);b(20,20.23,7,8.2,.88,.25,ne);Dt(Lt,"AUTO-SHOW  →",20,21,6.82,7,1.1,H);for(const n of[-1,1]){b(-20+n*4,2.22,9,.36,4.44,.36,Os);for(let t=0;t<4;t++)b(-20+n*4,.51+t*.74,9,.39,.27,.39,16763940)}Dt(Lt,"AUFFAHRT  ↑",-20,4.64,9.3,8.5,1.05,0,"#083888");Dt(Lt,"AUSFAHRT",-20,4.64,8.7,8.5,1.05,H);for(let n=11;n<20;n+=3)for(const t of[-1,1])b(-20+t*.76,.06,n,2,.048,.29,ne).rotation.y=-t*.61;function Q2(n,t){const e=new Ao().setFromAxisAngle(new I(0,1,0),H/2);for(const i of Lt.children.slice(n))i.position.set(t+i.position.z,i.position.y,t-i.position.x),i.quaternion.premultiply(e)}const ES=Lt.children.length,tg=[],ca=new en(.5,.5,1,20);for(const n of[-1,1]){for(const e of[-3,3])b(-7.5+n*3.1,10.55,e,.46,4.3,.55,Ic),b(-7.5,12.67,e,6.65,.45,.6,Ic),Dt(Lt,"WASCHEN",-7.5,12.65,e+n*.34,5,.83,n<0?H:0,"#075266");b(-7.5+n*2.7,8.48,0,.15,.16,7,J);const t=new qt;Gt.add(t),tg.push(t),t.position.set(-7.5,10.32,-n*2.34);for(let e=0;e<14;e++){const i=-1.52+e*.235;D(t,0,i,0,1.42,.235,1.42,e%2?Ic:1465506,ca);for(let s=0;s<6;s++){const r=s*H/3+e*.26;D(t,Math.sin(r)*.74,i,Math.cos(r)*.74,.22,.21,.38,e%3?5499133:J).rotation.y=r}}ye(t)}Q2(ES,-7.5);const io=new qt;Gt.add(io);io.visible=!1;const eg=new Bh(.5,0),gp=new Mi(eg,new pn({color:15138047}),90),nh=new Mi(eg,new pn({color:4377343}),110);gp.frustumCulled=nh.frustumCulled=!1;io.add(gp,nh);const _0=new Xe;function TS(n,t,e=!1){if(io.visible=t,!!t){io.rotation.y=H/2,e?io.position.set(-350,-8.4,-261.5):io.position.set(-7.5,0,-7.5),tg.forEach((i,s)=>i.rotation.y=(s?1:-1)*n*6);for(const i of[gp,nh]){for(let s=0;s<i.count;s++){const r=i===nh,o=(s*.618+n*(r?1.45:.66))%1,a=s%2?1:-1,c=s*19.7,l=.12+.14*Math.abs(Math.sin(c));_0.position.set(-7.5+a*(r?2.65-o*1.5:1.91+.48*Math.sin(c)),r?12.32-3.85*o:8.6+.77*Math.sin(H*o),(r?2.88:3.26)*Math.cos(s*3.7)),_0.scale.set(r?.067:l,r?.41:l,r?.067:l),_0.updateMatrix(),i.setMatrixAt(s,_0.matrix)}i.instanceMatrix.needsUpdate=!0}}}const AS=Lt.children.length;for(const n of[-1,1]){const t=-8+n*3.1;b(t,16,0,.52,4,.72,ne),b(t,14.24,0,1,.48,1.22,wt),b(t,15.7,.39,.27,.54,.11,vt),b(t,15.79,.46,.12,.12,.06,5635970),b(-8+n*1.4,14.08,0,1.12,.16,6.4,15225386);for(let e=-3;e<=3;e++)b(-8+n*1.4,14.17,e,.92,.035,.16,3423044);b(-8,18.27,n*2.4,6.6,.94,.18,wt),Dt(Lt,"HEBEBÜHNE",-8,18.27,2.52*n,6,.84,n<0?H:0)}Q2(AS,-8);b(-13.65,14.75,0,1.5,1.5,10,Yi);b(-13.65,15.56,0,1.8,.16,10.4,12635090);b(-14.35,17,0,.18,2.55,10,1648691);for(let n=-4;n<=4;n++){for(let t=0;t<3;t++)b(-12.86,14.34+.42*t,n,.1,.1,.73,J);b(-14.14,17,n,.14,1.35,.14,12045786),b(-14.14,16.37,n,.18,.54,.24,n%2?Yi:ne),n%2?b(-14.11,17.64,n,.27,.27,.68,9742779):b(-14.11,17.65,n,.42,.42,.14,J,new Hn(.5,.15,5,10)).rotation.y=H/2}for(const n of[56,66]){const t=n===66,e=t?Xh:2651821;b(n,.04,0,10,.08,12,t?12704726:11244405);for(const i of[-1,1]){Ee(n+i*4.8,0,.3,11.8,4.25,t?15789786:$e),b(n,4.27,3*i,10.4,.28,6.28,9322800).rotation.x=i*.14,Dt(Lt,t?"TIERARZT":"PFLEGEPLATZ",n,3.54,i*6.32,7,.83,i<0?H:0,t?"#10665b":"#294e68"),b(n+i*3.95,.65,0,1.22,1.3,6.4,e),b(n+i*3.95,1.35,0,1.39,.14,6.6,vi);for(let s=-2;s<=2;s++){b(n+i*3.29,.78,s,.07,.07,.68,J);const r=n+i*3.94;D(Lt,r,1.65,s,.31,.48,.31,s%2?J:e,ca),D(Lt,r,1.94,s,.18,.14,.18,s%2?e:J,ca)}}if(t){for(const i of[-1,1])b(n+3.99,2.55,i*6,.42,1.56,.14,Yi),b(n+3.99,2.55,i*6,1.56,.42,.14,Yi);b(n-4.5,2.75,0,.21,1.7,2.9,vt);for(let i=0;i<13;i++)b(n-4.37,2.7+.26*Math.sin(i*1.7),-1.2+i*.2,.04,.08,.23,7864233).rotation.x=.93*Math.cos(i*1.7);for(let i=0;i<4;i++)D(Lt,n+3.92,1.56+i*.28,2.65,.59,.27,.59,J,ca)}else{for(const i of[-1,1]){D(Lt,n+i*3.65,.44,4,.92,.88,.92,3235462,ca),D(Lt,n+i*3.65,.89,4,.83,.03,.83,5293564,ca);for(let s=0;s<4;s++){b(n+i*4.45,2.66,s-1.6,.17,1.05,.17,vi),b(n+i*4.32,2.15,s-1.6,.33,.31,.71,ne);for(let r=0;r<6;r++)b(n+i*4.05,2.1,s-1.9+r*.11,.29,.26,.055,5452840)}}for(let i=0;i<4;i++)b(n-3.9,1.51+i*.17,2.68,.88,.16,.68,i%2?J:Ic);D(Lt,n+4.43,2.6,3.83,1.3,1.3,.22,2538907,new Hn(.5,.088,7,22)).rotation.y=H/2}}for(let n=0;n<90;n++){const t=105+Pe()*117,e=17+Pe()*58;Ll(t,e)||js(t,e)}for(let n=0;n<4;n++){const t=29+n*6;b(t,4.5,-16,6.1,.3,7,7942953),Ee(t,-19,.3,.3,4.5,$e),Ee(t-3,-16,.25,6,1.5,$e)}Ee(-25,-331,28,14,7,2435622);b(-25,6,-322,29,.45,5,vt);for(let n=-14;n<=14;n++)b(-25+n,3.2,-323.9,.11,6.4,.21,4344384);for(const n of[-39,-28,-22,-11])b(n,3,-321,.5,6,.5,wt);Dt(Lt,"WKST   /   WÄCHTERKASTE",-25,5.25,-320,15,1.4,0,"#191f19");for(const[n,t]of[2,3,5,1,7,8,10].entries()){const e=-37+n*4,i=new L2().load("./"+t+".webp");i.colorSpace=fn;const s=new te(new Un(3.35,3.35),new pn({map:i,transparent:!0}));s.position.set(e,2.52,-321.8),Lt.add(s),b(e,.52,-322,3.6,.98,2,wt),b(e,4.43,-322,3.2,.08,.28,J)}for(const n of[-33,-17]){const t=new te(new Un(10.7,4.4),new P2({color:12381439,transparent:!0,opacity:.13,depthWrite:!1}));t.position.set(n,2.3,-320.65),Lt.add(t)}Vn.push([-25,-322,14,1.5,7]);for(let n=0;n<750;n++){const t=234+Pe()*218,e=28+Pe()*408;if(Pl(t,e)<8)continue;const i=Jt(t,e);if(i<29)js(t,e);else{const s=2+Pe()*7;b(t,i,e,s,s*1.35,s,6911610,nn).rotation.y=n,Vn.push([t,e,s*.38,s*.38,i+s*.7])}}function vs(n,t,e="",i=0){const s=Jt(n,t);b(n,s+1,t,.2,2,.2,$e),b(n,s+1.65,t,.24,.34,.24,J),b(n,s+1.65,t,.25,.16,.25,Yi),e&&Dt(Lt,e,n,s+2.35,t,5.4,.95,i,"#154f44")}for(let n=65;n<350;n+=16)vs(n,rl(n)-4.5),vs(n,Vh(n)+4.5);for(let n=249;n<532;n+=17)vs(fp(n)+4.6,n);for(let n=-H/2;n<H/2;n+=.23){const t=(rl(350)+235)/2;vs(350+(240-t)*Math.cos(n),t+(240-t)*Math.sin(n))}vs(98,rl(98)+4.8,"BERGPASS ↑",-H/2);vs(143,Vh(143)+5,"← SEE   •   STALL ↑",H/2);vs(42,Vh(42)+5,"STALL →",H/2);vs(151,244,"SEE ↑",H);vs(420,175,"GIPFELWEG",H);for(let n=0;n<130;n++){const t=-208+Pe()*184,e=163+Pe()*357;$s(t,e)>15&&!Gh.some(([i,s,r,o])=>Math.hypot((t-i)/r,(e-s)/o)<1.4)&&js(t,e)}for(let n=0;n<400;n++){const t=Pe()*2*H,e=Sr(t)+8+Pe()*38,i=140+e*Math.sin(t),s=706+e*Math.cos(t);$s(i,s)<13||s>893||s<590&&Math.abs(i-140)<88||js(i,s)}const qh=document.createElement("canvas");qh.width=2048;qh.height=320;const _n=qh.getContext("2d");_n.lineJoin="round";const xp=new Path2D("M 25 40 Q240 130 390 42 L2000 24 L1890 255 L455 302 Q300 302 68 189 L304 210 Q167 177 25 40 Z");_n.lineWidth=25;_n.strokeStyle="#13182f";_n.stroke(xp);_n.fillStyle="#ce2535";_n.fill(xp);_n.lineWidth=9;_n.strokeStyle="#ff9f20";_n.stroke(xp);_n.fillStyle="#ffbf23";_n.fill(new Path2D("M140 90 Q290 160 500 81 L390 153 L460 240 L188 154 L324 174Z"));_n.transform(1,-.018,-.22,1,0,0);_n.font="1000 193px Arial, sans-serif";_n.textAlign="center";const Il=_n.createLinearGradient(0,100,0,255);Il.addColorStop(0,"#fffde3");Il.addColorStop(.51,"#fff19c");Il.addColorStop(.52,"#ffbf1e");Il.addColorStop(1,"#ff832a");for(let n=12;n>=0;n-=3)_n.lineWidth=19,_n.strokeStyle="#351740",_n.strokeText("ULTIMATIVE GARAGE",1194,245+n,1420),_n.fillStyle=n?"#8b2c33":Il,_n.fillText("ULTIMATIVE GARAGE",1194,245+n,1420);const _p=new Ji(qh);_p.colorSpace=fn;_p.anisotropy=4;for(const n of[-1,1]){const t=new te(new Un(29,4.35),new pn({map:_p,alphaTest:.35}));t.position.set(-7,31.2,12.7+n*.34),t.rotation.y=n>0?0:H,Lt.add(t),b(-7+n*7,26,12.7,.8,10,.64,ne).rotation.z=n*.19}Vn.push([-75,-198.5,1.2,2.4,3],...Array.from({length:6},(n,t)=>[451,-441+t*12,2.4,1.15,1.4]),[448,-429,.7,1.4,3],[455,-411,.55,36,5]);for(const n of[-1,1]){b(0,19.6,n*13.7,30.5,.4,2.9,wt);for(const[t,e]of[[13.52,20.25],[16.65,22.7]]){if(b(0,e-.23,n*t,23,.46,3.2,Mo),e>21)for(const i of[-10.8,-5.7,0,5.7,10.8])b(i,21,n*t,.33,3.19,3.16,Os);for(const i of[-1,1])b(0,e-.09,n*(t+i*1.62),23,.18,.06,ne)}for(const t of[-1,1]){const e=n>0?5.4:12;b(n*13.34,20,t*(12-e/2),4,.45,e,Mo),b(n*11.32,20.12,t*(12-e/2),.06,.18,e,ne)}}const F0=16205736,Ms=2549471;for(const[n,t,e,i,s]of J2){Ee(n,t,27,15,s,i),N0(n,t,s,13.5,7.5);for(let r=8;r<s;r+=3)b(n,r,t,27.34,1.84,15.4,Be),b(n,r+.96,t,27.6,.15,15.55,n===-25?Ms:J);for(let r=-1;r<=1;r++){b(n+r*8,2.72,t+7.61,7.36,5.44,.18,wt);for(let o=0;o<5;o++)b(n+r*8,.68+o,t+7.73,6.87,.78,.12,r===0?Be:7506074)}if(Dt(Lt,e,n,6.5,t+7.95,21,1.96),i===F0)for(const r of[-1,1])b(n+8*r,3,t+7.93,2.3,3.8,.26,F0),b(n+8*r,4,t+7.93,4.1,1.3,.28,F0)}for(const n of[-1,1]){const t=new Co(Array.from({length:42},(e,i)=>new I(-25+n*(10+2*Math.cos(i*.52)),6+i,-400+1.2*Math.sin(i*.52))));Gt.add(new te(new ka(t,92,.64,9),new Le({color:Ms,emissive:549988}))),b(-25+6*n,47,-410,.32,10,.32,wt),b(-25+6*n,52,-410,2,2,2,Ms,nn)}const ih=new qt;Gt.add(ih);const RS=new Cn(.5,16,12);function Je(n,t,e,i,s,r,o,a){return D(n,t,e,i,s,r,o,a,RS)}function yo(n,t,e,i=ih){const s=new qt;return i.add(s),s.position.set(n,t,e),s}const Wi=yo(-25,48,-406);Wi.rotation.x=.32;Je(Wi,0,0,0,10,10,8,16759938);Je(Wi,0,-1,4,2,1.45,1.36,16291673);Je(Wi,0,-2.16,3.55,3.55,1.12,.51,vt);Je(Wi,0,-2,3.78,2.77,.5,.21,J);D(Wi,0,.62,3.8,2,.61,.8,wt);const Ai=yo(-25,18,-400),Dc=4404577,Uc=9532308;Je(Ai,0,0,0,4.2,4.6,2.6,Dc);Je(Ai,0,-.17,1,3.1,3.1,1.2,Uc);Je(Ai,0,1.85,.54,3.18,3.25,2.64,Dc);Je(Ai,0,1.42,1.82,2.33,1.43,1.14,Uc);const ng=[],ol=yo(-32,18,-400);Je(ol,0,-.62,0,3.25,3,2.7,16021526);Je(ol,0,.69,.28,2.4,2.34,2.6,16758072);const ig=[],sg=yo(-18,20,-400),rg=Array.from({length:23},(n,t)=>{const e=yo(0,-t*.49,0,sg),i=t===0?2.36:1.55-t*.058;return Je(e,0,0,0,i,t===0?2.12:.96,i,t%4?1292930:12184888),e});for(const n of[-1,1]){const t=n*2.15;Je(Wi,t,.65,3.66,4.72,4.32,1.57,wt),Je(Wi,t,.65,4.15,3.92,3.47,1.04,Ms),Je(Wi,t-.55,1.38,4.59,1.46,.56,.25,J).rotation.z=.62;for(let i=0;i<5;i++)D(Wi,n*(.66+i*1.14),4.31-i*.49,0,2.7,6,3.7,J,new Gn(.5,1,7)).rotation.z=-n*(.11+.28*i);Je(Ai,n*1.5,2,.49,.79,.93,.6,Uc),Je(Ai,n*.62,2.32,1.71,.76,.72,.44,J),Je(Ai,n*.56,2.31,1.91,.37,.45,.18,vt),Je(Ai,n*.33,1.53,2.35,.27,.19,.12,vt),Je(Ai,n*.96,-2,0,1.48,1.88,1.68,Dc),Je(Ai,n*1.13,-2.83,.21,1.55,.88,1.52,Uc);const e=yo(n*1.45,.78,0,Ai);ng.push(e),Je(e,n*.66,.63,0,1.96,2.76,1.83,Dc).rotation.z=-n*.59,Je(e,n*1.32,2.04,-.35,1.42,2.26,1.53,Dc),Je(e,n*1.32,3.35,-.65,1.45,1.48,1.39,Uc);for(const i of[ol,rg[0]])Je(i,n*.54,.53,1.16,.94,1,.65,J),Je(i,n*.51,.51,1.46,.45,.53,.27,vt);for(let i=0;i<4;i++){const s=yo(n,1-i*.77,0,ol);ig.push(s),D(s,n*.74,.33,0,1.72,.28,.31,vt).rotation.z=n*.42,D(s,n*1.82,.31,-.18,1.19,.28,.35,16683564).rotation.z=-n*.57}}ye(Wi);function CS(n,t){ih.visible=Math.hypot(t.x+25,t.z+410)<230,ih.visible&&(ol.position.y=24+11*Math.sin(n*.38),ig.forEach((e,i)=>e.rotation.z=.31*Math.sin(n*5+i*2)),Ai.position.y=24+12*Math.sin(n*.29+2)+.18*Math.cos(6*n),ng.forEach((e,i)=>e.rotation.z=(i?1:-1)*.48+.65*Math.sin(3*n)),sg.position.y=30+9*Math.sin(n*.37+4),rg.forEach((e,i)=>{e.position.x=1.08*Math.sin(2.4*n-i*.38),e.rotation.z=-.52*Math.cos(2.4*n-i*.38)}))}for(const[n,t]of Ga){b(n,.008,t,34,.016,24,6581882);for(const e of[-1,1]){js(n+e*13,t-8);for(let i=0;i<4;i++)b(n+e*(6+i*3),.028,t+5,.12,.02,6,J)}Ee(n,t,8,4,3.65,16754233),b(n,2,t+2.06,6.9,2.5,.18,wt),b(n,1.24,t+2.45,7.6,.24,1.2,J);for(let e=-4;e<=4;e++)b(n+e,3.52,t+1.5,1,.29,3.6,e%2?Yi:J).rotation.x=.15;Dt(Lt,"POMMES • BURGER",n,4.26,t+2,8,1.21);for(let e=-2;e<=2;e++)b(n+e,1.56,t+2.42,.51,.36,.53,16765532,nn),b(n+e,1.57,t+2.42,.54,.11,.58,Yi)}function og(n,t){b(n,1.18,t,.61,.8,.42,Xh),b(n,1.85,t,.52,.56,.52,16760195),b(n,2.16,t,.63,.16,.71,Yi);for(const e of[-1,1])b(n+.13*e,1.88,t+.27,.06,.07,.05,vt),b(n+.36*e,1.28,t+.18,.19,.53,.2,16760195)}Ga.forEach(([n,t])=>og(n,t+2.08));const al=new qt;Gt.add(al);const ag=new P2({color:4775679,transparent:!0,opacity:.18,depthWrite:!1,side:Ln}),cg=[],xd=new Le({color:12582911,emissive:1424343}),PS=new en(.29,.5,1,6);for(const n of[-1,1]){Ee(120+n*4.5,529,.15,30,7,2126491).material=ag,Ee(120+n*14,529,.36,30,10,802907),b(120+n*9.25,.12,529,9.4,.24,30,13741686);for(let t=0;t<40;t++){const e=120+n*(5.6+Pe()*7),i=515+Pe()*28,s=.68+Pe()*1.34,r=Pe()-.5;b(e,.42,i,1.9,1,1.52,3764588,nn);const o=[3196840,11987814,16742763,13461999][t%4];for(const a of[-1,0,1]){const c=b(e+a*.26,.74+s*.36,i+a*.12,.24,a?s*.68:s,.23,o,PS);c.rotation.z=r-a*.42}}for(let t=0;t<=10;t++)b(120+n*4.5,3.5,514+t*3,.22,7,.25,wt),b(120+n*4.35,3.5,514+t*3,.065,7,.09,Ms).material=xd;for(const t of[.24,6.83])b(120+n*4.32,t,529,.14,.12,30,Ms).material=xd;b(120+n*3.82,.076,529,.22,.025,30,16760384)}for(const n of[514,544]){for(const e of[-1,1])Ee(120+e*9.25,n,9.5,.28,10,1141897);b(120,8.5,n,9,3,.34,wt);const t=n===514?-1:1;Dt(Lt,"AQUARIUM",120,8.35,n+t*.25,16,2.1,t<0?H:0);for(const e of[-1,1]){for(let i=0;i<4;i++)b(120+e*(6+i*2.1),3.6,n+t*.2,1.76,5.7,.1,1414825);b(120+e*9.2,6.75,n+t*.24,9.4,.13,.14,Ms).material=xd}}b(120,10,529,28.5,.3,30.5,1197672);b(120,7,529,9,.1,30,Ms).material=ag;for(let n=0;n<10;n++)b(120,6.94,514+n*3,9,.12,.19,wt),b(120,.02,515.5+n*3,8.98,.08,2.965,n%2?7510950:8039096);for(let n=0;n<80;n++){const t=new qt,e=[ne,Ms,F0,16772198,6396412][n%5];if(al.add(t),cg.push(t),n%7===0){D(t,0,0,0,.92,.6,.92,e,new Cn(.5,12,8,0,2*H,0,H/2));for(let i=-2;i<=2;i++)D(t,i*.14,-.38,0,.045,.84,.06,e)}else{D(t,0,0,0,.37,.52,1.09,e,nn),D(t,0,0,-.52,.16,.54,.38,e,nn);for(const i of[-1,1])D(t,i*.12,.07,.29,.098,.1,.1,vt,nn)}ye(t)}const sh=new Mi(new Cn(.055,6,4),new pn({color:12779519}),110);al.add(sh);sh.frustumCulled=!1;const LS=new Me;function lg(n,t){if(CS(n,t),OS(n,t),al.visible=Math.hypot(t.x-120,t.z-529)<95,!!al.visible){cg.forEach((e,i)=>{const s=n*(.26+i%4*.048)+i*2.39,r=i%6===1;e.position.set(r?10*Math.sin(s):(i%2?1:-1)*(9+3.2*Math.cos(s)),r?8.67:3.75+1.33*Math.sin(i+n*.64),r?10*Math.cos(s):13*Math.sin(s)),e.position.x+=120,e.position.z+=529,e.rotation.y=r?s+H/2:Math.atan2((i%2?-1:1)*3.2*Math.sin(s),13*Math.cos(s)),i%7===0&&(e.scale.y=.94+.15*Math.sin(n*3+i))});for(let e=0;e<110;e++)sh.setMatrixAt(e,LS.makeTranslation(120+(e%2?1:-1)*(5.18+e%8),.55+(n*.92+e*.29)%6.68,515+e*13%28));sh.instanceMatrix.needsUpdate=!0}}for(const n of[-1,1]){Ee(146+n*5,529,.25,9,4.5,$e),Ee(146+n*3.6,533.5,2.8,.28,4.5,$e);for(let t=0;t<3;t++){b(146+n*4.5,1+t,529,1,.16,6,vi);for(let e=0;e<5;e++)b(146+n*4.4,1.36+t,527+e,.56,.55,.48,e%2?ne:Xh)}}Ee(146,524.5,10,.3,4.5,$e);b(146,4.6,529,11,.4,10,Xh);Ee(146,527.8,5,1.2,1.26,$e);og(146,526.8);Dt(Lt,"SEE-SHOP",146,3.74,533.8,8,1.32);for(const n of[-1,1])for(let t=546;t<=565;t+=4)b(140+n*1.93,.44,t,.25,.9,.25,$e);for(let n=0;n<44;n++)b(140,.21,544+n*.49,4,.28,.46,n%2?11036224:12815451);for(const n of[545,563])b(138,1,n,1.1,1.1,.22,ne,new Hn(.45,.095,8,20));vs(143,545,"BOOT ↑",H);for(let n=0;n<6;n++){const t=153+n*8,e=538+n*1.1;b(t,1.28,e,.12,2.56,.12,$e),b(t,2.64,e,4.4,1.12,4.4,n%2?ne:Ic,new Gn(.5,1,10)),b(t,.08,e+2,1.5,.1,3,n%2?J:16756797)}const vp=new Le({color:6698781,roughness:.19,metalness:.18}),hg={value:0};function IS(n){hg.value=n}vp.onBeforeCompile=n=>{n.uniforms.mudTime=hg,n.vertexShader=`varying vec2 clay;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
clay=position.xz;`),n.fragmentShader=`varying vec2 clay; uniform float mudTime;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float drift=sin(clay.x*2.7+sin(clay.y*2.2)+mudTime*.65);
 float streak=sin(clay.y*13.+drift+mudTime)+sin(clay.y*8.-clay.x*2.-mudTime*.7);
 float shine=smoothstep(1.69,2.,streak);
 diffuseColor.rgb*=.88+.12*drift+.08*streak;
 diffuseColor.rgb+=vec3(.18,.13,.09)*shine;`)};const DS=new Le({color:4269849,roughness:.73}),fg=new Le({color:3575196,roughness:.18,metalness:.29});fg.onBeforeCompile=vp.onBeforeCompile;for(const[n,t,e,i]of X2)for(const[s,r]of[[1.14,DS],[1,W2(n,t)?fg:vp]]){const o=new ip(1e-4,s,48,9).rotateX(-H/2),a=o.attributes.position;for(let l=0;l<a.count;l++){const h=a.getX(l),f=a.getZ(l),d=eh(Math.atan2(f,h),n),u=n+e*d*h,m=t+i*d*f;a.setXYZ(l,u,up(u,m)+(s===1?.06:.018),m)}o.computeVertexNormals();const c=new te(o,r);c.receiveShadow=!0,Gt.add(c)}function US(n,t,e){if(vo(n,t)>.02)return;const i=.42+1.04*Pe(),s=i*(.48+.38*Pe()),r=b(n,Jt(n,t)-.06,t,i*2,s*2.2,i*1.78,[7954763,6575953,9797997,5786690][e%4],nn);r.rotation.y=e*1.82,Hh.push([n,t,.35*i,.32*i,s,1,0])}for(let n=0;n<236;n++){const[t,e]=qs.route(n*qs.lap/236,6*Math.sin(n*2.14));Math.abs(t)<8&&e<82||US(t,e,n)}for(const[n,t]of[[-9,-6],[0,-10],[9,-6],[-10,4],[10,4]])Vn.push([13+n,316+t,1.84,1.84,3.25]);Vn.push([13,316,1.35,1.35,2],[18,315,1,.6,1.5],[8,314,.5,.5,1.3]);for(const[n,t,e,i]of Gh){for(let s=0;s<20;s++){const r=s*2.4,o=eh(r,n)*1.13,a=n+e*o*Math.cos(r),c=t+i*o*Math.sin(r);b(a,.07,c,.47,.29,.45,7427653,nn);for(let l=-1;l<=1;l++)b(a+l*.12,.3,c-.22,.056,.67+.22*Math.sin(s),.068,7504179).rotation.z=l*.34}for(const s of[-1,1])for(let r=0;r<22;r++){const o=t-i-12+r*.8,a=n+s*1.35+1.6*Math.sin(r*.14);vo(a,o)>.04||(b(a,up(a,o)+.058,o,.54,.04,.91,r%3?5716004:7357996).rotation.y=.26*Math.cos(r*.14))}}const NS=(n,t)=>n>248&&n<408&&t<-100&&t>-600&&!(n>380&&t>-418&&t<-295)&&Ia.samples.every(e=>(e.x-n)**2+(e.z-t)**2>21**2),FS=new Hn(.44,.16,6,12).rotateX(H/2);for(let n=0;n<260;n++){const t=247+Pe()*164,e=-600+Pe()*498;if(NS(t,e))if(n%4===0)js(t,e);else if(n%11===0){for(let i=0;i<6;i++)for(let s=0;s<3;s++)b(t+i-2.5,.18+.33*s,e,1,1,1,i%2?vt:Yi,FS);b(t,3,e,.1,6,.1,J),b(t+1.3,5.2,e,2.6,1.3,.12,Yi),b(t+1.6,1,e+1,.63,.94,.46,ne),b(t+1.6,1.7,e+1,.52,.52,.52,J,nn);for(const i of[-1,1])b(t+1.6+i*.17,.32,e+1,.2,.65,.26,wt)}else for(let i=0;i<15;i++){const s=t+Pe()*5-2.5,r=e+Pe()*4-2;b(s,.26,r,.08,.51,.08,3564080),b(s,.57,r,.33,.32,.32,[J,16763443,15355252][i%3],nn)}}for(const[n,t,e,i,s]of[[400,-355,6,44,12],[235,-384,4,16,9],[235,-174,4,16,9],[331,-623,22,4,11]])Vn.push([n,t,e,i,s]);b(-373,-.12,-270.5,266,.24,285,8557652);b(-240,.022,-270,80,.035,18,4345430);for(const n of[-1,1])b(-240,.054,-270+n*8,80,.018,.17,J);for(let n=-208;n>=-265;n-=8)b(n,.055,-270,4,.02,.22,J);function zS(){const n=Lt.children.length,t=5334343,e=2635577,i=9542031,s=16762169;b(0,.01,-100,210,.02,200,7504209),b(0,.027,-48,18,.024,168,4345430),b(-25,.028,-73,82,.03,115,7963016),b(17,.028,-62,80,.031,46,7963016);const r=(h,f,d,u,m)=>Vn.push([f-275,-270-h,u/2,d/2,m]);function o(h,f,d,u=!1){r(h,f,u?.36:d,u?d:.36,3.8);const m=Math.ceil(d/5);for(let x=0;x<=m;x++){const p=d*(x/m-.5);b(h+(u?0:p),1.85,f+(u?p:0),.21,3.7,.21,e)}for(let x=0;x<10;x++)b(h,.31+x*.36,f,u?.09:d,x===0?.58:.063,u?d:.09,x===0?i:e);for(let x=0;x<d;x++)b(h+(u?0:x-d/2),1.9,f+(u?x-d/2:0),.045,3.1,.045,e)}o(0,-200,210);for(const h of[-1,1]){o(h*105,-100,200,!0),o(h*56.5,0,97),r(h*8,0,1,1,8),b(h*8,4,0,1,8,1,t);for(let f=0;f<4;f++)b(h*8,1+f*.7,0,1.04,.34,1.04,s);b(h*8,8.35,0,.48,.6,.48,ne),b(h*6,.06,-17,.16,.03,52,s)}b(0,7.36,0,17,2,1.15,e),Dt(Lt,"MILITÄRBASIS",0,7.36,.63,15,1.95,0,"#354830"),Dt(Lt,"AUSFAHRT",0,7.36,-.63,14,1.9,H),b(-14,.48,-7,6,.96,6,i),b(-14,1.95,-9.88,6,2.4,.22,t),b(-16.88,1.95,-7,.22,2.4,6,t);for(const h of[-1,1])b(-14+h*2.88,2,-4.14,.24,2.4,.24,e),b(-11.1,2,-7+h*2.88,.24,2.4,.24,e);b(-11.15,1,-7,.63,.1,6,e),b(-14,1,-4.1,6,.1,.63,e),b(-12.4,1.05,-5.7,2.6,.1,1.34,$e),b(-12.8,1.38,-5.42,.72,.56,.11,e),b(-12.8,1.38,-5.485,.66,.48,.035,6863580),b(-12,.83,-6.84,.77,.25,.83,e),b(-12,1.2,-7.2,.77,1,.18,e),Dt(Lt,"WACHE",-10.44,3.28,-7,4.6,.88,H/2,"#243631"),Dt(Lt,"WACHE",-14,3.28,-3.44,4.6,.88,0,"#243631"),b(-14,3.4,-7,7,.4,7,t),r(-14,-7,6,6,3.6),b(12,5,-5,.15,10,.15,J),[vt,14231845,s].forEach((h,f)=>b(14,9.5-f*.8,-5,4,.8,.09,h));for(const[h,f]of[-53,-25,3].entries()){for(const u of[-1,1]){b(f+u*11,4,-142,.7,8,24,t),r(f+u*11,-142,.7,24,8),b(f+u*5.7,9,-142,11.9,.45,25,e).rotation.z=-u*.18;for(let m=0;m<7;m++)b(f+u*11,4,-153+m*3.7,1,8,.35,e);b(f+u*10,3.7,-130,1.7,7.4,.5,i)}b(f,4,-154,22,8,.65,t),r(f,-154,22,.65,8),b(f,7.6,-130,22,1.25,.7,t),b(f,.035,-142,22,.025,24,i),Dt(Lt,"HALLE 0"+(h+1),f,7.6,-142+12.39,8,1.22);for(let u=0;u<5;u++)b(f,6.85,-151+u*4,7,.12,.4,J)}for(const[h,f]of[-32,-75,-118].entries()){const d=new en(1,1,1,18,1,!1,0,H).rotateZ(H/2);b(-86,0,f,21,9,9,t,d),b(-86,2,f,19,4,16,i),r(-86,f,21,18,9),b(-75.48,2.2,f,.36,4.4,8,e);for(let u=0;u<6;u++)b(-75.24,.52+u*.64,f,.16,.08,7.9,wt);Dt(Lt,"B 0"+(h+1),-75.1,3.1,f,4,1.2,H/2)}for(const h of[-39,-27,-15]){for(const f of[-1,1])b(h+f*4,.065,-31,.16,.03,11,J);b(h,.065,-36.5,8,.03,.16,J);for(let f=0;f<6;f++)b(h-2.5+f,.18,-35.6,1,.28,.44,f%2?s:e)}for(const h of[-53,-25,3]){for(let f=0;f<6;f++)b(h,.067,-126+f*5,.18,.025,3,s);for(const f of[-1,1])b(h+f*8,.067,-130,1.3,.025,21,s)}for(const h of[-54,-92])for(let f=0;f<5;f++){const d=-62+f*2.35;r(d,h,2.25,5,2.24),b(d,1.13,h,2.25,2.2,5,f%2?t:10851431);for(const u of[-1,1])b(d+u*.91,1.13,h,.13,2.25,5.1,e)}for(const[h,f]of[[-16,!0],[-40,!1]]){const u=f?2807295:s;b(h,.055,-75,16,.035,20,4476754);for(const m of[-1,1]){b(h+m*4.4,.083,-75,.19,.02,20,u);for(const x of[-1,1]){b(h+m*7,3,-75+x*9,.34,6,.34,e),r(h+m*7,-75+x*9,.34,.34,6);for(let p=0;p<4;p++)b(h+m*7,.5+p*.55,-75+x*9,.37,.24,.37,u)}if(b(h,5.75,-75+m*9,14.4,1.42,.3,e),Dt(Lt,f?"WASCHZELT":"REPARATUR",h,5.75,-75+m*9.18,11,1.34,m<0?H:0,f?"#135474":"#744314"),b(h,4.97,-75+m*9,12,.1,.28,u),f){b(h+m*7,2.95,-75,.15,5.9,18,t),r(h+m*7,-75,.35,18,6),b(h+m*3.6,7,-75,7.65,.2,19,t).rotation.z=-m*.29;for(let p=-2;p<=2;p++)b(h+m*3.6,7.1,-75+p*4.55,7.66,.14,.16,3557165).rotation.z=-m*.29;b(h+m*2.7,4.58,-75,.17,.19,7,wt);for(let p=-3;p<=3;p++)b(h+m*2.7,4.39,-75+p,.29,.26,.23,u);b(h+m*3.9,.095,-75,.5,.04,13,vt);for(let p=-15;p<=15;p++)b(h+m*3.9,.122,-75+p*.4,.5,.03,.12,wt);b(h+m*5.96,1.5,-78,1.65,3,2.8,2716815),r(h+m*5.96,-78,1.65,2.8,3);for(const p of[.36,2.6])b(h+m*5.96,p,-78,1.69,.2,2.86,wt);const x=new Hn(.8,.087,6,24).rotateY(H/2);for(let p=0;p<4;p++)b(h+m*(6.38-.16*p),1.6,-72,1,1,1,1481683,x);b(h+m*5.8,1.58,-75+3.83,.16,1.68,.16,1481683),b(h+m*5.8,2.58,-75+3.8,.26,.7,.25,vt).rotation.x=.25,b(h+m*5.8,2.92,-75+3.92,.21,.23,.22,s)}else{b(h+m*5.6,2,-75,.68,4,.72,ne),b(h+m*4.8,.19,-75,2.3,.28,.8,wt),r(h+m*5.6,-75,.7,.8,4),b(h+m*1.53,.1,-75,1.15,.06,8,wt);for(let x=-4;x<=4;x++)b(h+m*1.53,.14,-75+x,1,.04,.16,s);b(h+m*6.45,.88,-71,1.6,1.76,4,11875625),r(h+m*6.45,-71,1.6,4,3.8);for(let x=0;x<4;x++)b(h+m*5.62,.38+x*.36,-71,.08,.08,3.5,J);b(h+m*6.45,1.82,-71,1.8,.15,4.2,wt),b(h+m*7,2.9,-71,.2,2.15,4,e);for(let x=0;x<4;x++){const p=-72.3+x*.86;if(b(h+m*6.8,2.85,p,.14,1.04,.12,J),x<2)for(const g of[-1,1])b(h+m*6.8,3.42,p+g*.15,.15,.38,.14,J).rotation.x=g*.52;else x===2?b(h+m*6.8,3.43,p,.22,.28,.67,i):b(h+m*6.8,2.47,p,.24,.57,.24,ne)}for(let x=0;x<3;x++)b(h+m*6.25,.33+x*.64,-79,1,1,1,vt,new Hn(.87,.31,7,20).rotateX(H/2));r(h+m*6.25,-79,2.3,2.3,2)}}}for(const[h,f,d]of[[0,0,3.5],[-2,3,1.6],[2,-3,1.9]])b(-16+h,.088,-75+f,d,.015,d*.74,4231086,new en(1,1,1,24));const a=new en(10,10,.055,48);b(30,0,-61,1,2,1,e,a),b(30,.09,-61,1,1,1,s,new Hn(8.7,.19,5,64).rotateX(H/2));for(const h of[-1,1]){b(30+h*2.7,.084,-61,1.3,.04,10,J),b(72+h*12,.068,-100,.23,.04,174,J);for(let f=0;f<18;f++)b(72+h*14,.24,-185+f*10,.42,.46,.42,Ms);for(let f=-4;f<=4;f++)b(72+f*2.4,.064,-100+h*80,1.24,.04,10,J)}b(30,.084,-61,6,.04,1.36,J),b(72,.025,-100,27,.05,178,3752529);for(let h=0;h<15;h++)b(72,.066,-170+10*h,.48,.03,5,J);b(33,7,-118,7,14,7,i),b(33,14,-118,11,1,11,t),b(33,16,-118,9,3,9,Be),b(33,18,-118,11,1,11,e),b(33,20,-118,.3,5,.3,J),b(33,22.7,-118,.65,.65,.65,Yi),r(33,-118,10,10,23);const c=new Ao().setFromAxisAngle(new I(0,1,0),H/2),l=new I(-275,0,-270);for(const h of Lt.children.slice(n))h.position.applyQuaternion(c).add(l),h.quaternion.premultiply(c)}zS();ye(Lt);const OS=hS(Gt),BS=fS(Lt,Jt,Ll);function ug(n){const t=new Map;for(const e of n){const[i,s,r,o]=e;for(let a=Math.floor((i-r-6)/16);a<=Math.floor((i+r+6)/16);a++)for(let c=Math.floor((s-o-6)/16);c<=Math.floor((s+o+6)/16);c++){const l=a*256+c;t.has(l)||t.set(l,[]),t.get(l).push(e)}}return(e,i)=>t.get(Math.floor(e/16)*256+Math.floor(i/16))||[]}const kS=ug(Vn),dg=ug(Hh);function pg(n,t,e){return e?54:n*t<0?10+38*Math.min(1,Math.abs(t)/.7):t===0?5:0}function HS(n,t,e,i,s){return t&&e?n/19e3:n/(i?520:s?960:3800)/(t?4:1)}function Yh(n){return'<svg aria-hidden="true" width="48" height="44" viewBox="0 0 52 48" style="vertical-align:middle" fill="none" stroke="#122039" stroke-width="2.4" stroke-linejoin="round">'+n+"</svg>"}const VS=Yh('<path d="M20 3h12M26 3v6M39 13l5-5" stroke="currentColor" stroke-width="4"/><circle cx="26" cy="27" r="19" fill="#ffb629"/><circle cx="26" cy="27" r="15" fill="white"/><path d="M26 15v12l9 5M14 27h3m18 0h3m-12 9v3" stroke-width="3"/>'),GS=["#ff553c","#48cffa","#ffc139"].map(n=>Yh('<path fill="'+n+'" d="M4 34Q0 6 24 5Q42 4 46 26L49 39H16L5 34Z"/><path fill="#213354" d="M19 18L44 16L47 28H27Z"/><path d="M26 21l15-1M8 28l7 3" stroke="white"/><circle cx="17" cy="20" r="4" fill="silver"/>')).join(""),WS=Yh('<path fill="#97dfff" d="M21 7h10l2 5 6-1 5 8-4 5 4 6-5 8-7-1-2 5h-9l-2-6-6 1-5-8 4-5-4-6 5-7 6 1Z"/><circle cx="26" cy="24" r="8" fill="#153252"/><path stroke="#ffb323" stroke-width="3" d="M3 21Q6 1 32 3L28 0M49 27Q44 47 20 45l5 2"/>');function XS(n,t){return Yh((n?'<path fill="#52dcec" d="M17 25h28v14H17z"/><path d="M23 27v12m7-12v12m7-12v12"/><rect x="12" y="16" width="36" height="11" rx="4" fill="#ffbd45"/><circle cx="39" cy="8" r="5" fill="white"/>':t?'<path fill="#cee7fa" d="M9 35L29 16Q27 3 39 4L34 11L40 17L48 11Q49 24 36 23L16 43Z"/>':'<path d="M10 40L46 4M8 29l13 13M18 18l14 14"/><path fill="#75e8f5" d="M16 33L32 10L40 18L23 40Z"/>')+'<path fill="#ffcb91" d="M4 43V26Q4 21 9 23V12Q12 8 15 12V25L24 23Q30 24 28 31L24 43Z"/>')}const{clamp:Kr,smoothstep:oc}=he,ac=Math.PI;class qS{constructor(t,e,i,s,r,o,a,c){this.deck=t,this.nx=e,this.nz=i,this.gap=s,this.x=r,this.z=o,this.initialYaw=c,this.entry=a.clone(),this.yaw=Math.atan2(-e,-i),this.crest=t.garage?24.8:t.y,this.end=this.crest+s+(t.garage?16:3.35);const l=t.garage?Ds-6.9:3.25;this.target=new I(r-l*e,t.y,o-l*i)}deck;nx;nz;gap;x;z;initialYaw;distance=0;velocity=0;yaw;end;crest;target;entry;get onRoof(){return this.distance===this.end}pose(t){const e=this.distance,i=this.crest,s=t.root.position,r=Math.atan2(Math.sin(this.initialYaw-this.yaw),Math.cos(this.initialYaw-this.yaw)),o=oc(e,0,this.gap);t.yaw=this.yaw+r*(1-o);const a=e-this.gap;let c=ac/2;if(a<0){const l=o*ac/2;s.set(this.x+this.nx*.38,2.52,this.z+this.nz*.38),s.lerpVectors(this.entry,s,Math.sin(l)),s.y=2.52*(1-Math.cos(l))+.65*Math.sin(2*l),c=l}else if(a<i-4.9)s.set(this.x+this.nx*.38,2.52+a,this.z+this.nz*.38);else{const l=a-i+4.9,h=Kr(l/4.9,0,1),f=ac*h/2,d=this.deck.garage?16:3.35,u=Kr((l-4.9)/d,0,1),m=this.deck.garage?1.35:.56,x=.38-1.08*(1-Math.cos(f));s.set(this.x+this.nx*x,i-2.38+(2.38+m)*Math.sin(f),this.z+this.nz*x),c=ac/2-f,u>0&&(s.lerp(this.target,u),s.y=i+m+(this.deck.y-i-m)*oc(u,0,1),c=(this.deck.garage?.55:.17)*Math.sin(ac*u))}t.root.rotation.set(-c,t.yaw,0,"YXZ")}step(t,e,i,s){const r=pg(this.velocity,i,s),o=r?Math.sign(this.velocity)*Math.max(0,Math.abs(this.velocity)-Math.max(18,r)*e):Kr(this.velocity+i*18*e,-10,12),a=this.distance;this.distance=Kr(a+o*e,0,this.end),this.velocity=this.onRoof||this.distance===0?0:o;for(const c of t.wheels)c.rotation.x+=(this.distance-a)/t.r;this.pose(t)}camera(t,e,i){const s=oc(this.distance,0,this.gap),r=oc(this.distance,this.gap+this.crest-5,this.end),o=e.clone();o.y+=1.55-s*(1-r)*.98;const a=s*(1-r)*4.5;if(t.position.set(e.x+this.nx*9.3+this.nz*a,e.y+3.6+r*3.1,e.z+this.nz*9.3-this.nx*a),i){const c=Kr((e.y-this.entry.y)/2.5,0,1)*(1-oc(this.distance,this.gap+this.crest-4,this.gap+this.crest));t.position.set(e.x+this.nx*2.7*c,e.y+2.48*(1-c),e.z+this.nz*2.7*c),o.copy(t.position),o.y+=c*6,o.x-=this.nx*(1.001-c)*6,o.z-=this.nz*(1.001-c)*6}t.lookAt(o)}}function YS(n,t){const e=n.root.position;if(e.y>.6)return;const i=Math.sin(n.yaw),s=Math.cos(n.yaw);if(Math.max(Math.abs(i),Math.abs(s))<.76)return;const r=Math.abs(i)>Math.abs(s)?-Math.sign(i):0,o=r?0:-Math.sign(s),a=o!==0&&Math.abs(e.x-jr)<3.15&&Math.abs(e.z-o*Ds)<3.5,c=a?$2:pd(e.x-r*6.6,e.z-o*6.6);if(!c||c.garage!==a)return;const l=a?e.z*o-Ds:(e.x-c.x)*r+(e.z-c.z)*o-(r?c.w:c.d);if(l<2.1||l>(a?3.15:5.45))return;const h=a?jr:r?e.x-r*l:Kr(e.x,c.x-c.w+2.8,c.x+c.w-2.8),f=a?o*Ds:o?e.z-o*l:Kr(e.z,c.z-c.d+2.8,c.z+c.d-2.8),d=new qS(c,r,o,l,h,f,e,n.yaw);if(!(!pp(c,d.target.x,d.target.z,2.46)||t(d.target)))return d}const Da="ABENTEUER",Mp="monster-wheels.treasure.abenteuer.v1",ZS=[[30,12],[-406,-292],[437,-422],[84,130],[-142,41],[350,239],[22,324],[159,548],[-36,-390]],vm=document.getElementById("treasure");let gr=0;try{const n=Number(localStorage.getItem(Mp));Number.isInteger(n)&&n>=0&&n<1<<Da.length&&(gr=n)}catch{}function mg(n=-1){vm.replaceChildren(...Array.from(Da,(t,e)=>{const i=document.createElement("span");return gr&1<<e&&(i.textContent=t),e===n&&(i.className="newLetter"),i})),vm.setAttribute("aria-label","Schatzsuche "+Array.from(Da,(t,e)=>gr&1<<e?t:"frei").join(" "))}mg();const rh=16760626,oh=4333624,_d=12142619,cs=new qt,Dl=new qt;D(cs,0,.27,0,1.24,.53,.8,oh);for(const n of[-1,1]){for(let t=0;t<3;t++)D(cs,0,.14+t*.14,n*.408,1.21,.118,.027,t%2?14902816:_d);D(cs,n*.626,.27,0,.035,.43,.75,_d);for(const t of[-.47,.47]){D(cs,t,.3,n*.44,.114,.5,.054,rh);for(const e of[.16,.41])D(cs,t,e,n*.476,.046,.046,.025,oh)}D(cs,0,.47,n*.47,.255,.27,.07,rh),D(cs,0,.476,n*.513,.065,.114,.02,oh)}for(const n of[.055,.533])D(cs,0,n,0,1.34,.081,.92,rh);const gg=new en(.44,.44,1,16,1,!1,0,Math.PI).rotateZ(Math.PI/2);D(Dl,0,0,.44,1.28,.84,1,_d,gg);for(const n of[-.596,-.42,.42,.596])D(Dl,n,0,.44,.091,.9,1.05,rh,gg);D(Dl,0,.018,.44,1.34,.065,.94,oh);ye(cs);ye(Dl);function xg(n){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.font="900 99px sans-serif",e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=10,e.strokeStyle="#742b12",e.fillStyle="#ffdf53",e.strokeText(n,64,70),e.fillText(n,64,70);const i=new Ji(t);return i.colorSpace=fn,new Jd(new Nh({map:i,depthWrite:!1}))}const $S=xg("✦"),ah=ZS.map(([n,t],e)=>{const i=cs.clone(),s=Dl.clone(),r=$S.clone();i.position.set(n,Jt(n,t)+.04,t),s.position.set(0,.57,-.44),i.add(s,r),Gt.add(i);const o=!!(gr&1<<e);return o&&(s.rotation.x=-1.95),{root:i,lid:s,spark:r,opened:o,when:-1}});function jS(n,t){for(const[e,i]of ah.entries()){const{root:s,lid:r,spark:o,opened:a,when:c}=i;if(s.visible=t.distanceToSquared(s.position)<7225,!!s.visible)if(a){const l=n-c;r.rotation.x=-1.95*(1-Math.pow(1-Math.min(1,l*2.7),3)),o.visible=c>=0&&l<2.1,o.position.set(0,.62+Math.min(1,l*1.6)+.25*l,0),o.scale.setScalar(Math.min(1.05,l*4))}else o.position.set(.32,1.23+.085*Math.sin(3*n+e),.04),o.scale.setScalar(.39+.14*Math.sin(5*n+e)),o.visible=!0}}const cc=new I,lc=new I,Or=new I;function KS(n,t,e,i){for(const[s,r]of ah.entries()){if(r.opened||!r.root.visible)continue;cc.copy(r.root.position),cc.y+=.53;const o=n.position.distanceTo(cc);if(lc.copy(cc).project(n),lc.z<-1||lc.z>1||o>85)continue;const a=Math.max(24,.81*innerHeight*n.projectionMatrix.elements[5]/(2*o));if(Math.hypot((1+lc.x)*innerWidth/2-t,(1-lc.y)*innerHeight/2-e)>a)continue;let c=!1;for(let l=.45;l<o-.45;l+=.4)if(Or.lerpVectors(n.position,cc,l/o),Or.y<Jt(Or.x,Or.z)||Gi(Or.x,Or.z,.025,Or.y,!0,!1,!0)){c=!0;break}if(!c){r.opened=!0,r.when=performance.now()/1e3,r.spark.material=xg(Da[s]).material,gr|=1<<s;try{localStorage.setItem(Mp,String(gr))}catch{}if(mg(s),gr===(1<<Da.length)-1){try{localStorage.setItem(_g,String(s))}catch{}i(r.root.position)}return!0}}return!1}const _g=Mp+".last";function JS(){if(gr!==(1<<Da.length)-1)return;let n=0;try{n=Number(localStorage.getItem(_g))}catch{}return(ah[n]??ah[0]).root.position}const na=7698814,pi=2106155,ia=1316377,Br=13029076,Mm=2110531,ym=new Po(1,1,1,2,.14),QS=new en(.5,.5,1,32),Is=Math.PI;function tb(){const n=new qt,t=new qt,e=[];n.add(t),n.rotation.order="YXZ",n.userData.bigster=!0;const i=(c,l,h,f,d,u,m)=>D(t,c,l,h,f,d,u,m,ym);function s(c,l){const h=[],f=([x,p,g,M,v])=>[[-p+v,x,M],[p-v,x,M],[p,x,M-v],[p,x,g+v],[p-v,x,g],[-p+v,x,g],[-p,x,g+v],[-p,x,M-v]],d=c.map(f);for(let x=1;x<d.length;x++){const p=d[x-1],g=d[x];for(let M=0;M<8;M++){const v=(M+1)%8;h.push(...p[M],...p[v],...g[v],...p[M],...g[v],...g[M])}}const u=d[d.length-1];for(let x=1;x<7;x++)h.push(...u[0],...u[x],...u[x+1]);const m=new an;m.setAttribute("position",new oe(h,3)),m.computeVertexNormals(),t.add(new te(m,new Le({color:l,roughness:l===Mm?.16:.32,metalness:.28})))}s([[.29,.94,-2.21,2.24,.17],[.53,1.02,-2.29,2.31,.17],[.71,1.04,-2.32,2.32,.16]],pi),s([[.51,1.02,-2.3,2.32,.18],[1.04,1.065,-2.34,2.34,.19],[1.17,1.02,-2.31,2.3,.16],[1.23,.97,-2.29,2.16,.19]],na),s([[1.22,.984,-2.28,1.09,.12],[1.79,.854,-2.03,.37,.11]],Mm),s([[1.78,.877,-2.09,.42,.14],[1.86,.842,-2.03,.35,.13]],na);const r=16121855,o=16721189;i(0,.99,2.34,1.99,.23,.069,ia),i(0,.53,2.314,1.62,.35,.079,ia);for(let c=0;c<4;c++)i(0,.406+c*.079,2.36,1.42,.022,.03,pi);i(0,.29,2.27,1.73,.11,.14,4475219),i(0,1.78,-2.096,1.75,.086,.31,pi),i(0,1.765,-2.256,.72,.035,.02,o),i(0,.395,-2.31,1.53,.125,.11,Br),Dt(t,"D A C I A",0,1.02,-2.36,.74,.126,Is,"#171920"),Dt(t,"ABENTEUER",0,.72,-2.363,.61,.144,Is,"#1b2431"),Dt(t,"ABENTEUER",0,.756,2.385,.64,.14,0,"#171d25");for(const c of[-1,1]){i(c*.58,1.23,1.65,.105,.061,1.025,na).rotation.y=c*.105,i(c*.927,1.5,.686,.108,.947,.093,na).rotation.set(-.886,0,c*.175);for(const l of[-1.52,-.559])i(c*.926,1.505,l,.069,.6,.114,pi).rotation.z=c*.222;i(c*.923,1.49,-1.96,.104,.63,.235,na).rotation.set(.23,0,c*.22),i(c*1.04,1.314,.69,.32,.068,.082,pi),i(c*1.192,1.376,.675,.23,.164,.19,12944981),i(c*1.194,1.379,.58,.178,.116,.018,Br),i(c*1.055,.456,0,.129,.19,1.86,pi),i(c*1.075,.382,0,.105,.049,1.75,Br);for(const l of[-.61,.835])i(c*1.055,.859,l,.019,.626,.015,pi),i(c*1.073,1.078,l-.86,.055,.05,.22,Br);i(c*1.065,.822,.79,.055,.48,.166,pi);for(let l=0;l<3;l++)i(c*1.101,.765+.064*l,.79,.019,.02,.1,Br);for(const l of[-1,1]){i(c*.902,.99+l*.049,2.389,.155,.029,.028,r).rotation.z=l*c*.58;for(let h=0;h<3;h++)i(c*(.226+.106*h),.99+l*.038,2.382,.086,.017,.024,r);i(c*.099,.99+l*.038,2.39,.154,.034,.024,r).rotation.z=l*c*.55,i(c*.846,1.066+l*.083,-2.358,.24,.055,.038,o).rotation.z=c*l*.68}i(c*.692,.99,2.385,.32,.046,.032,r),i(c*.619,1.066,-2.37,.314,.048,.045,o),i(c*.847,.649,2.325,.237,.19,.072,pi),i(c*.841,.684,2.37,.12,.038,.03,r);for(const l of[1.435,-1.435]){let h=function(d,u,m,x){D(f,c*d,0,0,u,m,u,x,QS).rotation.z=Is/2};const f=new qt;f.position.set(c*.99,.458,l),e.push(f),n.add(f);for(let d=0;d<9;d++){const u=Is*(d+.5)/9;i(c*1.065,.447+.547*Math.sin(u),l+.547*Math.cos(u),.134,.115,.216,pi).rotation.x=-u-Is/2}h(0,.916,.353,ia),h(.181,.635,.019,4804694),h(.195,.581,.027,pi),h(.234,.142,.051,Br);for(let d=0;d<5;d++)for(const u of[-1,1]){const m=d*2*Is/5+u*.21;D(f,c*.216,.173*Math.cos(m),.173*Math.sin(m),.041,.235,.048,u>0?10265513:5658976,ym).rotation.x=m+u*.18}for(let d=0;d<24;d++){const u=d*Is/12;D(f,0,.446*Math.cos(u),.446*Math.sin(u),.33,.034,.083,2434601).rotation.x=u}ye(f)}i(c*.715,1.908,-.842,.078,.106,2.38,Br);for(const l of[-1.57,-.106])i(0,1.979,l,1.66,.08,.105,pi);for(const l of[-1.62,-.09])i(c*.779,2.152,l,.041,.272,.076,ia)}i(0,2.066,-.789,1.557,.116,2.376,ia),i(0,2.204,-.789,1.54,.268,2.34,pi),i(0,2.324,-.789,1.52,.07,2.303,3421755);for(const c of[-1,1])Dt(t,"TENTBOX",c*.779,2.208,-.868,.65,.142,c*Is/2,"#18191d");Dt(t,"TENTBOX",0,2.2,.39,.61,.135,0,"#18191d");const a=new Co([[-.8,.29],[-.762,.45],[-.701,.797],[-.61,.851],[.61,.851],[.701,.797],[.762,.45],[.8,.29]].map(([c,l])=>new I(c,l,2.464)));t.add(new te(new ka(a,42,.059,10,!1),new Le({color:1316121,roughness:.72})));for(const c of[-1,1])i(c*.79,.303,2.343,.12,.111,.32,ia);return ye(t),{root:n,wheels:e,r:.458,radius:2.22,truck:!0,yaw:0,home:new I(6,0,6),name:"DACIA BIGSTER",max:37,color:na,accent:11959890}}function eb(n,t,e){let i;const s=Math.atan2(t.x-n.x,t.z-n.z);for(let r=3.35;r<=23;r+=1.2){for(let o=0;o<32;o++){const a=s+Is*o/16,c=n.x+Math.sin(a)*r,l=n.z+Math.cos(a)*r,h=Jt(c,l),f=new I(c,h,l);if(Gi(c,l,2.38,h,!0)||Rr(c,l)<2.7||e.some(x=>x.root.position.distanceTo(f)<x.radius+2.55))continue;const d=Math.atan2(t.x-c,t.z-l)+.49;let u=0;for(const x of[-1,1])for(const p of[-1.6,1.6]){const g=Jt(c+x*Math.cos(d)+p*Math.sin(d),l-x*Math.sin(d)+p*Math.cos(d));u=Math.max(u,Math.abs(g-h))}if(u>.65)continue;const m=r+u*6+Math.abs(Math.cos(a-s))*1.6+Math.abs(h-n.y)*.65;(!i||m<i.score)&&(i={pos:f,yaw:d,score:m})}if(i&&i.score<r+1.2)break}return i}const vg=Jt(xo,_o),Wa=new qt;Wa.position.set(xo,vg,_o);Wa.rotation.y=-Math.PI/2;Gt.add(Wa);const nb=new Cn(.5,12,9);function $n(n,t,e,i,s,r,o){return D(Wa,n,t,e,i,s,r,o,nb)}const Mg=8865329,yg=16761928;$n(0,.01,0,5,.25,4.7,7458179);$n(0,1.56,0,2.1,4.4,1.92,Mg);for(const n of[-1,1])$n(.79*n,2.5,0,.62,2.67,.67,Mg).rotation.z=-n*.85,$n(.84*n,1.57,.48,.52,.57,.52,yg),$n(.85*n,1.57,.52,.47,.49,.5,16774305),$n(.84*n,1.89,.48,.81,.32,.82,16402812);for(const[n,t,e,i]of[[1.24,2.75,.79,16760405],[1.09,2.6,.86,5649500],[.96,2.49,.91,2393758]])$n(0,.3,e,n,t,.29,i);$n(.29,.64,1.05,.13,.13,.13,yg);$n(0,1.16,1.02,.36,.36,.1,16771720);for(let n=0;n<8;n++){const t=n*Math.PI/4;$n(Math.sin(t)*1.19,3.54+.26*Math.cos(t*3),Math.cos(t)*1.16,2.37,1.85,2.29,[16741817,13010431,16752322,15631326][n%4])}$n(0,4.47,0,3.26,2.07,3.16,16756695);for(let n=0;n<64;n++){const t=n*2.4,e=n<42?2.16:1.75,i=Math.sin(t)*e,s=Math.cos(t)*e;n<42?$n(i,3.55+.47*Math.sin(n*9),s,.23,.23,.23,n%2?16772246:16774907):s<1.38&&($n(i,.22,s,.23,.41,.26,3247717),$n(i,.405,s,.24,.21,.24,n%2?16733869:16770422))}for(let n=0;n<5;n++)$n(.14*Math.sin(n*2),.083,1.35+n*.41,.75,.16,.51,16768168);ye(Wa);const Nc=["Rosa","Luna","Sunny","Minze","Iris","Ruby","Perla","Sky","Flora","Mira"],Sg=["#ff3994","#9865ff","#ffbd09","#1bdbb3","#3574ff","#ff394f","#f4edff","#4fd6ff","#8fe933","#ff7935"],bg="monster-wheels.fairy",Jr=Nc.length;let zi=-1,z0=0;try{const n=localStorage.getItem(bg);zi=n==="*"?Jr:Nc.indexOf(n||"")}catch{}function ib(n,t){const e=document.createElement("canvas");e.width=e.height=256;const i=e.getContext("2d"),s=["#663249","#ffe192","#7c342d","#3d233c","#c785ff"][t%5],r=["#ffcca2","#bd734d","#ffdfbb","#985c43"][t%4];function o(c,l,h,f,d,u=0){i.beginPath(),i.ellipse(c,l,h,f,u,0,Math.PI*2),i.fillStyle=d,i.fill()}const a=i.createRadialGradient(128,130,38,128,130,127);a.addColorStop(0,n+"c0"),a.addColorStop(1,n+"00"),i.fillStyle=a,i.fillRect(0,0,256,256);for(const c of[-1,1]){for(const[l,h,f,d,u]of[[70,108,26,70,.69],[70,159,23,49,2.11]])o(128+c*l,h,f,d,"#fffafa",-c*u),o(128+c*l,h,f-4,d-4,n,-c*u),o(128+c*l,h,f-12,d-13,"#fffaffb0",-c*u);o(128+c*12,198,8,31,r,-c*.2),o(128+c*18,223,10,7,n),o(128+c*34,140,8,28,r,c*1.1)}o(128,148,21,32,n);for(let c=-2;c<=2;c++)o(128+c*14,169,13,28,c%2?n:"#fff8ee",-c*.34);if(o(128,85,56,56,s),t%2)o(128,33,24,23,s);else for(const c of[-1,1])o(128+c*47,65,21,23,s);o(128,93,46,42,r);for(const c of[-1,1])o(128+c*19,95,6,9,"#301c35"),o(130+c*19,92,2.5,3,"white"),o(128+c*30,106,7,4,"#f57289"),o(128+c*23,56,31,14,s,c*.47);i.beginPath(),i.arc(128,105,10,.34,2.8),i.lineWidth=3,i.strokeStyle="#862a47",i.stroke();for(let c=0;c<5;c++)o(159+10*Math.sin(c*1.257),49+10*Math.cos(c*1.257),7,7,n);return o(159,49,6,6,"#fff39b"),e}const vd=Sg.map((n,t)=>{const e=ib(n,t),i=new Ji(e);i.colorSpace=fn;const s=new Jd(new Nh({map:i,transparent:!0,depthWrite:!1}));return Gt.add(s),{sprite:s,pic:e}});function sb(n,t){function e(a){zi=a,z0=0;try{localStorage.setItem(bg,a===Jr?"*":Nc[a]||"")}catch{}t()}const i=document.createElement("div");i.className="fairyGrid",vd.forEach(({pic:a},c)=>{const l=document.createElement("button");l.style.setProperty("--fairy",Sg[c]),l.setAttribute("aria-pressed",String(zi===c)),l.append(a,(zi===c?"✓ ":"")+Nc[c]),l.onclick=()=>e(c),i.append(l)});const s=document.createElement("button");s.className="fairyAll",s.setAttribute("aria-pressed",String(zi===Jr));const r=document.createElement("canvas");r.width=704,r.height=108;const o=r.getContext("2d");if(vd.forEach(({pic:a},c)=>o.drawImage(a,c*66,0,108,108)),s.append(r,zi===Jr?"✓ Alle 10":"Alle 10"),s.onclick=()=>e(Jr),n.append(s,i),zi>=0){const a=document.createElement("button");a.textContent=zi===Jr?"🌳 Alle bleiben am Baum":"🌳 "+Nc[zi]+" bleibt am Baum",a.onclick=()=>e(-1),n.append(a)}n.scrollTop=0}const v0=new I;function rb(n,t,e,i,s){const r=Math.hypot(t.x-xo,t.z-_o)<95;Wa.visible=r,vd.forEach(({sprite:o},a)=>{const c=zi===Jr,l=c||a===zi;if(o.visible=r||l,!o.visible)return;const h=n*2.7+a*2.4;if(l){const d=a>>1,u=c?(a%2?1:-1)*i*(.62+d*.239+.036*Math.cos(h)):i*.73,m=c?i*(.68+d*.103):i,x=c?i*(.12+d*.058+d%2*.34+.055*Math.sin(h)):.17*Math.sin(h);v0.set(t.x-m*Math.sin(e)+u*Math.cos(e),t.y+s+x,t.z-m*Math.cos(e)-u*Math.sin(e)),!z0||o.position.distanceTo(v0)>i+6?o.position.copy(v0):o.position.lerp(v0,1-Math.exp(-18*(n-z0)))}else{const d=n*.49+a*Math.PI/5,u=2.65+.32*Math.sin(h*.47);o.position.set(xo+u*Math.sin(d),vg+2.63+.94*Math.sin(a*4.3+n*.81)+.21*Math.sin(h),_o+u*Math.cos(d))}const f=l?c?Math.max(.59,.325*i):Math.max(.94,.31*i):.88;o.scale.set(f*(.93+.07*Math.sin(13*n+a)),f,1),o.material.rotation=.12*Math.sin(h)}),z0=n}const Xa=new qt,Ul=new qt,co=new qt,cl=new qt;Xa.add(Ul,co,cl);Gt.add(Xa);const Zh=10268354,yp=13819109,lr=4807539,Mc=1450545,ll=new Cn(.5,20,12),M0=new en(.5,.5,1,16).rotateX(H/2),Sm=new en(.5,.5,1,14).rotateZ(H/2),mi=(n,t,e,i,s,r,o,a)=>D(Ul,n,t,e,i,s,r,o,a),ob=[[-6,1.12,.71,1.55],[-3,1.38,.84,1.62],[.5,1.23,.99,1.66],[3,.83,.85,1.75],[5,.7,.69,1.67],[6.4,.51,.5,1.6],[8.18,.03,.03,1.48]],wg=[],Eg=[],Tg=[];for(const[n,[t,e,i,s]]of ob.entries())for(let r=0;r<20;r++){const o=r*H/10;wg.push(e*Math.sin(o),s+i*Math.cos(o),t),Tg.push(...new Vt(n>4?lr:Math.cos(o)<-.3?yp:Zh).toArray());const a=n*20+r,c=n*20+(r+1)%20;n&&Eg.push(a-20,a,c,c,c-20,a-20)}const Nl=new an;Nl.setAttribute("position",new oe(wg,3));Nl.setAttribute("color",new oe(Tg,3));Nl.setIndex(Eg);Nl.computeVertexNormals();const Ag=new te(Nl,new Le({vertexColors:!0,side:Ln}));Ag.castShadow=!0;Ul.add(Ag);function Fc(n,t,e=!1){const i=new Tl(n.map(([o,a])=>new ot(o,a))),s=new Oh(i,{depth:.095,bevelSegments:1,bevelSize:.038,bevelThickness:.028});e?s.rotateY(-H/2):s.rotateX(H/2);const r=new te(s,new Le({color:t,roughness:.48,metalness:.18}));return r.castShadow=!0,Ul.add(r),r}Fc([[-5.65,2],[-7.02,5.08],[-5.88,5.08],[-1.28,2.1]],lr,!0);Fc([[-6.98,5.08],[-5.91,5.08],[-5.57,4.87],[-6.87,4.87]],16758059,!0);for(const n of[-1,1]){Fc([[n*.82,1.47],[n*5.68,-4.06],[n*5.48,-5.43],[n*.76,-5.38]],Zh).position.y=1.62,Fc([[n*1.42,-5.06],[n*5.4,-5.06],[n*5.36,-5.41],[n*1.42,-5.36]],lr).position.y=1.638,Fc([[n*.74,4.5],[n*2.85,2.17],[n*2.61,1.59],[n*.77,2.37]],yp).position.y=1.91,mi(n*5.54,1.58,-4.47,.18,.2,1.92,lr,M0),mi(n*5.54,1.58,-3.48,.19,.19,.24,n<0?1441683:16724262,ll),mi(n*.66,1.54,-4.8,1.31,1.31,3.8,lr,M0),mi(n*.66,1.54,-6.69,1.18,1.18,.36,Mc,M0),mi(n*.66,1.54,-6.89,.94,.94,.06,3491409,M0);const t=D(cl,n*.66,1.54,-7.23,.83,.83,1.49,7588607,ll);t.material=new Le({emissive:5294847,color:9296637}),mi(n*.52,1.11,1.35,.96,.7,1.88,lr),mi(n*.52,1.12,2.31,.84,.53,.06,Mc);for(const[e,i,s]of[[.33,16777215,1.69],[.2,Mc,1.713]])mi(n*3.49,s,-3.27,e,.022,1.28,i),mi(n*3.49,s,-3.27,1.28,.022,e,i);[Mc,15282467,16761371].forEach((e,i)=>mi(n*.124,4.47-i*.19,-5.88,.067,.185,.9,e))}mi(0,2.31,3.21,1.41,1.51,3.71,1457495,ll);mi(0,2.38,3.02,1.43,1.52,.113,lr,ll);mi(0,2.86,3.59,.48,.12,1.66,9819119,ll).rotation.x=.23;for(const[n,t,e]of[[0,4,.32],[1.41,-1.44,.43],[-1.41,-1.44,.43]])D(co,n,.874,t,.132,1.02,.16,yp),D(co,n,e,t,.26,2*e,2*e,Mc,Sm),D(co,n,e,t,.285,e,e,Zh,Sm);ye(Ul);ye(co);const Ua=H/2,Rg=new I(-445,.07,-336),yn={root:Xa,index:5,name:"Eurofighter",canFly:!0,home:Rg,yaw:Ua,radius:5.7,color:Zh,accent:lr,animate(n,t,e){}};let Qe="parked",un=0,O0=0,B0=0,rr=0,Md=0,k0=!1;const ue=Xa.position,y0=he.smoothstep;function $h(){Qe="parked",un=O0=B0=rr=Md=0,k0=!1,ue.copy(Rg),yn.yaw=Ua,Xa.rotation.set(0,Ua,0,"YXZ"),co.visible=!0,cl.visible=!1}$h();function ab(){$h(),Qe="roll"}const Cg=12,Pg=-348,hc=56;let yc=[];function bm(n){const t=Cg-ue.x-n*hc*Math.cos(yn.yaw),e=Pg+n*hc*(1+Math.sin(yn.yaw))-ue.z,i=Math.atan2(t,e),s=(r,o)=>hc*he.euclideanModulo(n*(o-r),2*H);return[{yaw:yn.yaw,distance:s(yn.yaw,i),curve:n/hc},{yaw:i,distance:Math.hypot(t,e),curve:0},{yaw:i,distance:s(i,-Ua),curve:n/hc}]}function cb(){if(Qe!=="cruise")return;const n=i=>i.reduce((s,r)=>s+r.distance,0),t=bm(1),e=bm(-1);yc=n(t)<n(e)?t:e,Qe="return"}function lb(n){ue.x+=un*n*Math.sin(yn.yaw),ue.z+=un*n*Math.cos(yn.yaw)}function hb(n,t,e,i){Md+=n;const s=ue.y;let r=0;if(Qe==="roll"||Qe==="climb"){if(un=Math.min(48,un+n*6.5),ue.x+=un*n,ue.z=-336-6*y0(ue.x,-445,-373),ue.x>-328){Qe="climb";const a=Re((ue.x+328)/202,0,1);ue.y=.07+88*y0(a,0,1),a>=1&&(Qe="cruise")}}else if(Qe==="cruise"){if(un=he.damp(un,46+e*14,2.6,n),(ue.x<-397||ue.x>350||ue.z<-546||ue.z>782)&&(k0=!0),k0){const a=Math.atan2(-ue.x,90-ue.z),c=Math.atan2(Math.sin(a-yn.yaw),Math.cos(a-yn.yaw));Math.abs(c)<.15&&(k0=!1),r=Re(c*3,-1.25,1.25)}else r=-t*1.03;yn.yaw+=r*n,lb(n),ue.y=Re(ue.y+i*25*n,83,142)}else if(Qe==="return"){un=he.damp(un,46,2,n);let a=un*n;for(;yc.length&&a>0;){const c=yc[0],l=Math.min(a,c.distance),h=c.yaw+c.curve*l*.5;ue.x+=Math.sin(h)*l,ue.z+=Math.cos(h)*l,r=c.curve*un,yn.yaw=c.yaw+=c.curve*l,a-=l,c.distance-=l,c.distance<1e-6&&yc.shift()}ue.y=he.damp(ue.y,88,1.4,n),yc.length||(Qe="approach",ue.x=Cg,ue.z=Pg,yn.yaw=-Ua)}else Qe==="approach"?(un=he.damp(un,37,1,n),ue.x-=un*n,ue.y=.07+(88+Math.max(0,s-88)*Math.exp(-n*2))*(1-y0(-ue.x,115,323)),ue.x<=-323&&(Qe="brake",ue.y=.07)):Qe==="brake"?(un=Math.sqrt(25+10.98*Math.max(0,ue.x+445)),ue.x-=un*n,ue.x<=-445&&(Qe="taxi",rr=0)):Qe==="taxi"&&(rr=Math.min(H,rr+n*.82),yn.yaw=-Ua+rr,ue.set(-445-6*Math.sin(rr),.07,-342-6*Math.cos(rr)),un=4.92,rr===H&&$h());O0=he.damp(O0,-r*.64,4,n);const o=Qe==="roll"?-.16*y0(ue.x,-347,-328):Qe==="approach"&&ue.y<4?-.07:-Math.atan2((ue.y-s)/n,Math.max(1,un));return B0=he.damp(B0,o,5,n),Xa.rotation.set(B0,yn.yaw,O0,"YXZ"),co.visible=ue.y<13,cl.visible=un>8,cl.scale.z=1+.016*Math.sin(Md*44),un}const Sp=["Golden Retriever","Labrador","Schäferhund","Dalmatiner","Husky","Beagle","Dackel","Border Collie","Bernhardiner","Pudel","Corgi"],Lg="monster-wheels.stableDog";let va=0,Sc=0;try{va=Math.max(0,Sp.indexOf(localStorage.getItem(Lg)||""))}catch{}const fb=15114558,wm=16770730,kr=16775402,Hr=2433322,Em=11888689,ub=new Cn(.5,12,8),db=new Gn(.5,1,8),Ig=new Le({roughness:.82}),_e=new qt,zc=new Mi(ub,Ig,128),Oc=new Mi(db,Ig,2);_e.add(zc,Oc);const ch=document.createElement("canvas");ch.width=ch.height=64;const bp=ch.getContext("2d"),wp=bp.createRadialGradient(32,32,1,32,32,32);wp.addColorStop(0,"#22150899");wp.addColorStop(1,"#22150800");bp.fillStyle=wp;bp.fillRect(0,0,64,64);const lh=new te(new Un(1.25,2.1),new pn({map:new Ji(ch),transparent:!0,depthWrite:!1}));lh.rotation.x=-Math.PI/2;_e.add(lh);for(const n of[zc,Oc])n.frustumCulled=!1,n.castShadow=!0,n.setColorAt(0,new Vt),n.instanceMatrix.setUsage(bl);const sa=new Xe,pb=new Vt,gn=new Xe,fc=new Xe,Vr=new Xe;function yd(n,t,e=!1){const i=n===0,s=n===1,r=n===2,o=n===3,a=n===4,c=n===5,l=n===6,h=n===7,f=n===8,d=n===9,u=n===10,m=l||u,x=r||a||u||h,p=[fb,3680288,3353900,kr,5400188,Em,10110499,Hr,11752486,16107401,15108139][n],g=i?wm:s||l||d?p:r?12748618:kr,M=i?13072936:c||l?7877411:u?p:d?12023626:s?2366748:Hr,v=c||r?Em:f?kr:p,_=m?.34:.59,y=l?.58:u?.445:.405,E=y+.09,A=e?0:Math.sin(t),C=e?0:.032*Math.abs(A),w=_+C;_e.scale.setScalar([1.13,1.1,1.15,1.04,1.07,.83,.76,1,1.34,.9,.86][n]),zc.count=Oc.count=0;function S(O,B,F,W,q,X,ct,_t,Rt=0,ie=0,fe=zc){sa.position.set(O,B,F),sa.rotation.set(Rt,0,ie),sa.scale.set(W,q,X),sa.updateMatrix(),_t&&sa.matrix.premultiply(_t.matrix),fe.setMatrixAt(fe.count,sa.matrix),fe.setColorAt(fe.count++,pb.setHex(ct))}if(S(0,w,0,.49,m?.41:.535,y*2+.48,p),S(0,w-.078,.07,.456,.385,y*2+.29,g),S(0,w+.031,y,.515,.59,.475,g),c&&S(0,w+.117,-.056,.504,.383,.797,Hr),i||h||f)for(let O=-2;O<=2;O++)S(O*.084,w+.02,y+.18,.155,.51-.045*Math.abs(O),.166,g,void 0,.31,-O*.13);if(o)for(let O=0;O<15;O++){const B=O*2.39,F=.43*Math.sin(O*1.83),W=Math.sqrt(1-(F/.65)**2);S(.232*Math.sin(B)*W,w+.25*Math.cos(B)*W,F,.137,.134,.15,Hr)}fc.position.set(0,w+.127,-y-.09),fc.rotation.set((u?.76:.27)+.13*Math.cos(t),.51*Math.sin(t*1.2),0),fc.updateMatrix();for(let O=0;O<=(u?4:12);O++){const B=O*.5,F=(i||h||a?.187:.125)-B*.009;S(0,(a?.016:.005)*B*B,-B*.095+(a?.009*B*B:0),F,F*1.35,.18,B>=5&&(c||h||a)?kr:p,fc,-.43)}d&&S(0,.19,-.58,.26,.26,.26,p,fc);for(const O of[-1,1])for(const B of[-1,1]){const F=O*B*A;Vr.position.set(O*.149,w,B*y),Vr.rotation.x=F*.5,Vr.updateMatrix();const W=_-.053;S(0,-W*.315,0,.198,W*.87,.227,B===1?g:p,Vr),S(0,-W*.73,0,.124,W*.59,.135,g,Vr),S(0,-W,.052,.171,.133,.216,g,Vr),d&&S(0,-W*.77,0,.204,.204,.195,p,Vr)}gn.position.set(0,w+(m?.312:.383),E+.055),gn.rotation.set(.055+.046*Math.sin(t),.14*Math.sin(t*.36),e?.087:.049*Math.cos(t*.55)),gn.updateMatrix(),S(0,-.17,-.082,.395,.5,.396,g,gn,-.42),S(0,-.157,-.063,.45,.115,.45,h||s?2145229:14365749,gn),S(0,-.216,.168,.112,.115,.043,16759593,gn),S(0,.049,0,.531,.511,.512,v,gn),d&&S(0,.25,-.02,.556,.323,.5,p,gn),(c||h||u||a)&&S(0,.083,.194,.113,.36,.139,kr,gn);for(const O of[-1,1])x?(S(O*.179,.325,-.026,.255,u?.431:.338,.204,p,gn,-.16,-O*.238,Oc),S(O*.198,.309,.021,.108,.188,.079,u?16760468:10185563,gn,-.17,-O*.23)):(S(O*.255,.019,-.034,.177,.434,.297,M,gn,.16,-O*.19),S(O*.285,-.091,-.033,.172,.252,.252,M,gn)),(a||f||r||o&&O===1)&&S(O*.137,.089,.171,.21,.227,.135,a?kr:Hr,gn),S(O*.117,.085,.23,.087,.096,.073,a?1674188:1183510,gn),S(O*.114,.106,.262,.025,.026,.014,kr,gn);const P=r||s?Hr:i?wm:g,N=l||r?.46:.383;S(0,-.066,.282,.252,.142,.252,Hr,gn),S(0,-.132,.341,.11,.14,.073,16085891,gn,-.23),S(0,-.004,.279,.282,.167,2*(N-.222),P,gn),S(0,.031,N,.148,.098,.109,1644059,gn);for(const O of[zc,Oc])O.instanceMatrix.needsUpdate=!0,O.instanceColor.needsUpdate=!0}const S0=new Co([[29,4.6],[31,2],[39,.2],[47,.6],[49,4.1],[46,6.6],[36,7],[30.4,6.3]].map(([n,t])=>new I(n,.049,t)),!0),ir=new I,$f=new I,zn=[];let ei="yard",Tm=0,Gr=0,Am=0,so=0;const Na=document.getElementById("companion"),mb='<g fill="#fff3cd"><path d="M7 25Q15 11 23 25Q31 37 15 33Q-1 37 7 25"/><ellipse cx="4" cy="18" rx="3.5" ry="5" transform="rotate(-23 4 18)"/><ellipse cx="11" cy="12" rx="3.5" ry="5"/><ellipse cx="20" cy="12" rx="3.5" ry="5"/><ellipse cx="27" cy="18" rx="3.5" ry="5" transform="rotate(23 27 18)"/></g>',gb='<path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" d="M63 21L57 34M63 23L72 33M54 23L62 15L73 19"/><path d="M60 12L68 14L66 25L56 23Z" fill="#ffb926"/><circle cx="66" cy="7" r="6" fill="#ffd49d"/><path d="M59 8Q57 0 66 0Q72 0 73 5L65 4Z" fill="#9b451f"/>',xb='<path fill="#ffe4a0" d="M53 16L65 4L77 16V33H53Z"/><path stroke="#ff733c" stroke-width="5" fill="none" d="M50 17L65 3L80 17"/><path fill="#452d24" d="M60 33V24A5 5 0 0 1 70 24V33Z"/>';function jh(){const n=ei==="following";Na.setAttribute("aria-label",n?"Hund zur Hütte schicken":"Hund mitnehmen"),Na.innerHTML='<svg aria-hidden="true" viewBox="0 0 82 38" width="82" height="38">'+mb+'<path d="M33 20H46M41 14L47 20L41 26" stroke="#ffe150" fill="none" stroke-linecap="round" stroke-width="4"/>'+(n?xb:gb)+"</svg>"}function xr(){ei==="following"&&(ei="returning",zn.length=so,jh()),Na.hidden=!0}Na.onclick=()=>{if(ei==="following"){xr();return}ei!=="yard"||Na.hidden||(ei="following",zn.length=so=0,zn.push(_e.position.clone()),jh())};jh();function _b(n,t,e,i=!0){_e.parent||n.add(_e);const s=Math.max(0,Math.min(.1,t-Tm));Tm=t,i||xr(),ei==="following"&&zn.length>1&&zn[zn.length-1].distanceTo(e)>12&&xr(),ei==="following"&&zn[zn.length-1].distanceToSquared(e)>.16&&zn.push(e.clone());let r=0;if(ei==="yard")if(Gr=Math.max(0,t-Sc)/23%1,S0.getPointAt(Gr,_e.position),S0.getTangentAt(Gr,ir),_e.rotation.y=Math.atan2(ir.x,ir.z),t<Sc){const a=Math.atan2(e.x-_e.position.x,e.z-_e.position.z)-_e.rotation.y;_e.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*he.smoothstep(Sc-t,0,.47)}else r=s*1.95;else{const a=ei==="returning";let c=s*(a?7.3:7);for(;c>0&&!(!a&&so>=zn.length-6&&e.distanceTo(_e.position)<1.65);){const l=a?zn[zn.length-1]:zn[so];if(l)$f.copy(l);else{if(!a)break;const d=Math.min(1-Gr,c/S0.getLength());Gr+=d,S0.getPointAt(Gr,$f),Gr>=1-1e-6&&(ei="yard",Sc=t+2)}ir.subVectors($f,_e.position);const h=ir.length(),f=!a&&so===zn.length-1?1.52:0;if(h>f+.001){const d=Math.min(h-f,c);_e.position.addScaledVector(ir,d/h),_e.rotation.y=Math.atan2(ir.x,ir.z),c-=d,r+=d}if(!l||f)break;if(_e.position.distanceToSquared(l)<1e-5)a?zn.pop():so++;else break}}const o=e.x>25&&e.x<50&&e.z>=-1.6&&e.z<9;Na.hidden=!i||ei==="returning"||ei==="yard"&&!o,_e.visible=e.distanceToSquared(_e.position)<93**2,Am+=Math.min(.63,r*3.4),_e.visible&&yd(va,Am,r<1e-4)}let Sd=[];function vb(n){const t=new Ba,e=new Rl(-1.35,1.35,.95,-.95,.1,12);t.background=new Vt(13168362);const i=new mo(16773081,2.1);i.position.set(-2,4,3),t.add(i,new Al(16777215,16762786,1.87));const s=_e.parent,r=_e.visible,o=_e.position.clone(),a=_e.rotation.y,c=new Ws(216,152),l=n.getRenderTarget(),h=new Uint8Array(32832*4);c.texture.colorSpace=fn;try{t.add(_e),_e.visible=!0,lh.visible=!1,_e.position.set(0,0,0),_e.rotation.y=.78,n.setRenderTarget(c),Sd=Sp.map((f,d)=>{yd(d,0,!0);const u=d===6||d===10?.56:.78;e.position.set(0,u+1.17,5),e.lookAt(0,u,0),e.zoom=1.04/_e.scale.x,e.updateProjectionMatrix(),n.render(t,e),n.readRenderTargetPixels(c,0,0,216,152,h);const m=document.createElement("canvas");m.width=216,m.height=152;const x=m.getContext("2d"),p=x.createImageData(216,152);for(let g=0;g<152;g++)p.data.set(h.subarray(g*864,(g+1)*864),(151-g)*864);return x.putImageData(p,0,0),m})}finally{n.setRenderTarget(l),c.dispose(),_e.removeFromParent(),s?.add(_e),_e.position.copy(o),_e.rotation.y=a,lh.visible=!0,_e.visible=r,yd(va,0)}}function Mb(n,t,e){Sd.length||vb(n);const i=document.createElement("div");i.className="breeds",t.append(i),Sp.forEach((r,o)=>{const a=document.createElement("button");a.setAttribute("aria-pressed",String(o===va)),a.append(Sd[o],(o===va?"✓ ":"")+r),a.onclick=()=>{va=o,ei="yard",zn.length=so=0,jh(),Sc=performance.now()*.001+1.4;try{localStorage.setItem(Lg,r)}catch{}e()},i.append(a)});const s=document.createElement("button");s.textContent="Zurück",s.className="dogBack",s.onclick=e,i.append(s)}const Dg=new Qd(1,512).rotateX(-Math.PI/2),b0=Dg.attributes.position;for(let n=1;n<b0.count;n++){const t=b0.getX(n),e=b0.getZ(n),i=Sr(Math.atan2(t,e));b0.setXYZ(n,t*i,0,e*i)}const Ep=new te(Dg,new Xs({uniforms:{time:{value:0}},vertexShader:`varying vec2 p;varying float radius;varying vec3 eye;
 void main(){radius=length(uv-.5)*2.;p=position.xz;eye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;varying float radius;varying vec3 eye;uniform float time;
 void main(){
 float ripple=.8*sin(p.x*.27+p.y*.41+time)+.52*cos(p.y*.54-time);
 float waves=sin(3.1*p.y+ripple+sin(p.x*.8+time)+time*1.6)+sin(4.3*p.y-.41*p.x-time-1.6*ripple)+sin(1.7*p.x+.7*p.y+time*.43);
 float rim=smoothstep(0.82,1.,radius);
 vec3 c=mix(vec3(.015,.19,.32),vec3(.06,.68,.61),rim);
 c+=vec3(.28,.39,.39)*smoothstep(2.35,2.95,waves)+waves*.013;
 float glint=sin(p.x*.9+time*.6)+sin(p.y*8.+ripple*3.)+cos(p.x*1.8+p.y*5.-time);
 c+=vec3(.58,.68,.72)*smoothstep(2.6,3.,glint);
 // Interference of refracted wave fronts in the shallows.
 vec2 shelf=p*.85+vec2(.31*ripple,.13*waves);
 vec2 web=sin(shelf*2.7+sin(shelf.yx*1.6+time*.6)+time*.35);
 float lightNet=1.-smoothstep(.0,.23,abs(web.x+web.y*.78));
 c+=vec3(.11,.29,.19)*lightNet*rim*(1.-smoothstep(12.,60.,length(eye)));
 c=mix(c,vec3(.16,.83,.68),.22*rim);
 float foam=sin(94.*radius-time*1.35+.44*waves);
 c+=vec3(.13,.21,.18)*smoothstep(.86,1.,radius)*smoothstep(.35,1.,foam);
 c+=vec3(.018,.049,.075)*sin(p.x*.095+p.y*.06+ripple*.27);
 c+=.4*smoothstep(.989,1.,radius+waves*.002);
 vec3 normalWave=normalize(vec3(.048*ripple,1.,.026*waves));
 vec3 viewDir=normalize(eye);
 float fresnel=pow(1.-clamp(dot(viewDir,normalWave),0.,1.),4.);
 float skyBand=smoothstep(-.55,.65,ripple*.63+waves*.19);
 c=mix(c,mix(vec3(.29,.57,.88),vec3(.84,.92,1.),skyBand),.58*fresnel);
 c+=vec3(.9,.95,1.)*.23*smoothstep(2.42,2.95,glint)*smoothstep(.24,.91,rim);
 c+=vec3(.96,.81,.56)*pow(max(0.,dot(reflect(-viewDir,normalWave),normalize(vec3(-.6,.88,.44)))),140.);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));Ep.position.set(zs.x,.12,zs.z);Gt.add(Ep);const Jn=new qt;Gt.add(Jn);const Bn=new qt;Jn.add(Bn);const Tp=16732701,Kh=1060424,Oi=16775132,Lo=new Tl;Lo.moveTo(-1,-2);Lo.lineTo(1,-2);Lo.lineTo(1,.75);Lo.quadraticCurveTo(.85,1.9,0,2.5);Lo.quadraticCurveTo(-.85,1.9,-1,.75);Lo.closePath();for(const[n,t,e]of[[-.17,.41,Kh],[.24,.15,Tp],[.39,.09,Oi]]){const i=new Oh(Lo,{depth:t,bevelSize:.04,bevelThickness:.03,bevelSegments:2}).rotateX(Math.PI/2);D(Bn,0,n+t,0,1,1,1,e,i)}for(const n of[-1,1])D(Bn,n*.95,.58,-.54,.14,.26,3,Oi),D(Bn,n*.87,.58,1.2,.13,.26,.78,Oi).rotation.y=-n*.28,D(Bn,n*.54,.58,1.89,.13,.26,1.05,Oi).rotation.y=-n*.74,D(Bn,n*.83,.81,.76,.14,.11,.21,n<0?65409:16720418);D(Bn,0,.68,-.08,1.29,.34,.65,Kh);D(Bn,0,.95,-.43,1.32,.71,.18,Tp);D(Bn,0,.72,.68,1.58,.44,.3,Kh);D(Bn,0,1.08,.82,1.66,.44,.08,6667996).rotation.x=-.3;D(Bn,0,.55,-2.16,.63,1.08,.52,Kh);D(Bn,0,.89,-2.16,.67,.12,.55,Tp);ye(Bn);const gi=new qt;Jn.add(gi);const yb=new El(.5);for(let n=0;n<32;n++)D(gi,0,0,0,.4,.06,.65,14680063,yb);function Ug(){Jn.position.set(145,.12,562),Jn.rotation.set(0,0,0),gi.visible=!1}function Sb(n,t,e,i=0,s=0){e?(Gt.add(gi),gi.position.set(e.x,.16,e.z),gi.rotation.y=i,t=s):gi.parent!==Jn&&(Jn.add(gi),gi.position.set(0,0,0),gi.rotation.y=0),Ep.material.uniforms.time.value=n,Bn.position.y=.033*Math.sin(n*2.7),Bn.rotation.z=.025*Math.sin(n*1.8),Bn.rotation.x=-t*.002,gi.visible=Math.abs(t)>2,gi.visible&&gi.children.forEach((r,o)=>{const a=(o/32+n*.84)%1;r.position.set((o%2?1:-1)*(.87+a*1.85+.14*Math.sin(o)),.035,-Math.sign(t)*(1.6+a*6)),r.scale.set(.74*(1-a),.07,1-a)})}function bb(n,t,e){const i=Jn.position,s=i.x+Math.sin(n)*t*e,r=i.z+Math.cos(n)*t*e;return Jn.rotation.y=n,Rr(s,r)>-2.65||Math.abs(s-140)<4.65&&r<568?!1:(i.set(s,.12,r),!0)}const On=new qt;Gt.add(On);const hl=new Co([[6,1,-24.5],[10,2,-24.6],[15,5,-24.6],[19,12,-22.6],[21,18,-18],[20,23,-12],[18,26,-6],[16,27,1],[14,27.5,7],[12,29,11],[10,31,14]].map(([n,t,e])=>new I(n,t,e))),lo=2528339,Ap=12183415,H0=6151543,bc=1069621,jf=1320246,wb=new Cn(.5,16,12),qr=new Gn(.5,1,7),Fl=new Po(1,1,1,2,.19),Bc=new Map;function be(n,t,e,i,s,r,o,a,c=wb){const l=D(n,t,e,i,s,r,o,a,c);return Bc.has(a)||Bc.set(a,new Le({color:a,roughness:.36,metalness:.09})),l.material=Bc.get(a),l}const Jh=new ka(hl,76,1,14,!1),Kf=Jh.attributes.position,Ng=[];for(let n=0;n<Kf.count;n++){const t=Math.floor(n/15)/76,e=hl.getPointAt(t),i=new I().fromBufferAttribute(Kf,n).sub(e),s=.68+2.42*t+.085*Math.sin(110*t),r=i.clone().multiplyScalar(s).add(e);Kf.setXYZ(n,r.x,r.y,r.z),Ng.push(...new Vt(i.y<-.46?Ap:Math.floor(t*32)%4===0?2131792:lo).toArray())}Jh.setAttribute("color",new oe(Ng,3));Jh.computeVertexNormals();const Fg=new Le({vertexColors:!0,roughness:.48});Bc.set(-1,Fg);On.add(new te(Jh,Fg));for(let n=1;n<23;n++){const t=n/24,e=hl.getPointAt(t),i=.68+2.42*t,s=new I(0,1,0).projectOnPlane(hl.getTangentAt(t)).normalize();e.addScaledVector(s,i+.18),be(On,e.x,e.y,e.z,i*.63,i*.97,i*.68,bc,qr).quaternion.setFromUnitVectors(new I(0,1,0),s)}be(On,14.4,27.6,6.6,8.5,9.1,11,lo).rotation.x=-.3;be(On,13.4,26.8,8.1,7,7.8,9,Ap);be(On,11.8,30,11.4,6.6,8,7.6,lo);const Oe=new qt,Zi=new qt;On.add(Oe);Oe.add(Zi);Oe.position.set(10,31,14);be(Oe,0,1.66,0,8.55,7.48,7.88,lo);be(Oe,0,1.81,3.8,8.48,4.23,7.89,H0,Fl).rotation.x=.067;be(Oe,0,-.17,4,7.54,.48,7.52,7741750,Fl);be(Oe,0,-1.03,1.14,6.9,3.55,1.7,5118513);Zi.position.set(0,-1.32,.63);be(Zi,0,-.58,3.12,8.06,1.94,7.61,Ap,Fl);be(Zi,0,.32,3.08,7.34,.53,7.4,11216964,Fl);be(Zi,0,.62,3.15,4.72,.59,5.75,16276328);for(const n of[-1,1]){const t=14.5+n*3.43;be(On,t,26.35,5,4.5,7,5.47,lo).rotation.x=-.47,be(On,t,23.89,4.7,2.52,4.2,2.69,H0).rotation.x=.37,be(On,t,22.26,5.78,3.95,1.77,5.17,lo,Fl);for(let e=-1;e<=1;e++)be(On,t+e*1.14,22,8.51,.94,1.86,.93,Oi,qr).rotation.x=1.86;be(On,12+n*3.36,27.15,11.05,1.58,4.61,1.93,H0).rotation.x=-.52,be(On,12+n*3.36,25.9,12.95,1.55,1.43,3.33,lo);for(const e of[-1,1])be(On,12+n*3.36+e*.4,25.43,14.39,.69,1.32,.67,Oi,qr).rotation.x=2.53;be(Oe,n*3.04,4.01,2.4,2.51,2.84,2.34,bc),be(Oe,n*3.17,4.18,2.81,2.19,2.22,2.22,16761655),be(Oe,n*3.17,4.2,3.64,1.14,1.63,.88,jf),be(Oe,n*3,4.57,4.01,.44,.44,.31,Oi),be(Oe,n*2.99,5.17,2.83,3.32,1.13,2.61,H0).rotation.z=n*.32,be(Oe,n*2.35,3.4,6.23,1.26,.58,1.53,bc),be(Oe,n*2.35,3.6,6.36,.74,.46,.99,jf),be(Oe,n*2.67,1.96,7.66,1.15,.85,.39,bc),be(Oe,n*2.67,2.05,7.8,.72,.54,.27,jf),be(Oe,n*4.06,-.6,.59,.56,1.94,1.94,bc),be(Oe,n*4.36,-.6,.59,.29,1.12,1.12,16754466);for(let e=0;e<5;e++)be(Oe,n*3.6,-.62,2+e*1.16,.9,e%2?1.09:1.55,.97,Oi,qr).rotation.x=Math.PI,be(Zi,n*3.45,.77,1.8+e*1.08,.72,1.05,.8,Oi,qr);for(let e=0;e<3;e++)be(Oe,n*(.63+e*1.2),-.55,7.31,1.09,1.21+e*.23,1.12,Oi,qr).rotation.x=Math.PI,be(Zi,n*(.52+e*1.14),.73,6.48,.78,.96,.78,Oi,qr)}ye(Oe);ye(Zi);ye(On);const hh=new I(10,29.3,21.5);function zg(n,t){On.visible=t.lengthSq()<57600,!(_r>=0)&&(Zi.rotation.x=.25+.065*Math.sin(n*1.67)+.39*(1-he.smoothstep(t.distanceTo(hh),5,14)),Oe.rotation.x=.1+.033*Math.sin(n*1.3),Oe.rotation.y=.095*Math.sin(n*.73))}function bd(n){for(const t of Bc.values())t.transparent=n,t.depthWrite=!n,t.opacity=n?.24:1,t.needsUpdate=!0}const Og=new I,kc=new I,hr=new qt;Gt.add(hr);const Bg=new pn({color:12255043,transparent:!0,opacity:.8,depthWrite:!1});for(let n=0;n<2;n++){const t=new te(new Hn(1.82,.043,6,40),Bg);t.rotation.x=n*Math.PI/2,hr.add(t)}hr.visible=!1;let _r=-1;const Yn=he.smoothstep;function Eb(n){return n.distanceToSquared(hh)<5.4**2||n.distanceToSquared(Oe.position)<5.2**2}function kg(n){_r>=0&&n&&(n.scale.setScalar(1),n.rotation.z=0),_r>=1.15&&bd(!1),_r=-1,hr.visible=!1,Zi.rotation.x=0}function fh(){return _r>=0}function Tb(n,t){_r=0,Og.copy(n),kc.copy(t)}function uc(n){return hl.getPointAt(n)}function Ab(n,t){const e=_r+=n,i=t.position;Oe.rotation.y=0,Oe.rotation.x=.1-.17*Yn(e,0,.38)+.17*Yn(e,.72,1.05),Zi.rotation.x=.62+.34*Yn(e,0,.32)-.92*Yn(e,.63,.89),e>=1.15&&e-n<1.15&&bd(!0),e>=8.56&&e-n<8.56&&bd(!1);const s=1-.78*Yn(e,0,.69)+.78*Yn(e,8.48,9.52);t.scale.setScalar(s);const r=new I;if(e<.68)i.lerpVectors(Og,hh,Yn(e,0,.68)),r.copy(Oe.position);else if(e<1.17)i.lerpVectors(hh,uc(1),Yn(e,.68,1.17)),r.copy(uc(.99));else if(e<8.48){const c=(e-1.17)/7.31,l=1-c*(.52+.48*c);i.copy(uc(l)),r.copy(uc(Math.max(0,l-.012)))}else{const c=Yn(e,8.48,9.52);i.lerpVectors(uc(0),kc,c),i.y+=1.55*Math.sin(c*Math.PI),r.copy(kc)}const a=Math.atan2(r.x-i.x,r.z-i.z)-t.rotation.y;return t.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-n*12)),t.rotation.z=.16*Math.sin(3*e)*Yn(e,1,1.6)*(1-Yn(e,8.18,8.65)),hr.visible=e>.86&&e<9.5,hr.position.copy(i),hr.position.y+=s*1.35,hr.rotation.set(e*1.7,e*2,0),Bg.opacity=.76*(1-Yn(e,8.65,9.48)),e>=9.52?(i.copy(kc),t.rotation.set(0,Math.PI,0),kg(t),!0):!1}function Rb(n,t){const e=_r,i=new I(Math.max(t.x,9),0,t.z).normalize(),s=1-Yn(e,.9,1.72);i.multiplyScalar(10+4*s),i.x+=7*s,i.y=5.8+3*Yn(e,7.6,8.8);const r=t.clone().add(i);r.lerp(kc.clone().add(new I(0,5,11)),Yn(e,8.65,9.52)),n.position.copy(r);const o=t.clone();o.y+=.75,o.lerp(Oe.position,.48*s),n.lookAt(o)}const ke=new qt;Gt.add(ke);ke.position.set(13,0,316);const br=8868140,So=2697003,uh=11770473,Rm=15710850,fl=new en(.5,.5,1,10),zl=new Cn(.5,9,6),Hg=new Gn(.5,1,7),Vg=[],Gg=[];function Qh(n,t,e,i=0,s=2.6){const r=D(ke,n,t,e,.45,s,.45,br,fl);return r.rotation.order="YXZ",r.rotation.set(H/2,i,0),r}for(const[n,t,e]of[[-9,-6,15244087],[0,-10,2192472],[9,-6,13460539],[-10,4,2652814],[10,4,13867041]]){const i=new qt;ke.add(i),i.position.set(n,0,t),i.rotation.y=Math.atan2(-n,-t);const s=new en(2.15,2.15,4.2,3).rotateX(H/2).rotateZ(H);D(i,0,1.08,0,1,1,1,e,s),D(i,0,.78,2.12,.54,.73,.02,2498603,s);for(const r of[-1,1])D(i,r*.93,1.63,2.15,.095,3.8,.095,16113578).rotation.z=r*.525,D(i,r*1.65,.42,2.65,.62,.9,.51,r<0?uh:So),D(i,r*1.65,.44,2.93,.48,.41,.13,br)}for(let n=0;n<20;n++){const t=n*H/10;D(ke,Math.cos(t)*1.48,.21,Math.sin(t)*1.48,.61,.48,.6,8812905,zl)}for(let n=0;n<5;n++)Qh(0,.24+n*.08,0,n*1.2,2);for(let n=0;n<8;n++){const t=D(ke,Math.cos(n)*.45,.88,Math.sin(n)*.46,.72,1.4,.74,16746530,Hg);t.material=new pn({color:n%2?16737063:16768336}),Vg.push(t)}const Rp=new vv(16748855,9,7);Rp.position.set(0,1.7,0);ke.add(Rp);for(let n=0;n<12;n++)Qh(-6+n%3*.51,.21+Math.floor(n/3)*.43,1,0,1.4);D(ke,-5,.43,-2,.96,.85,.96,br,fl);D(ke,-5,1.06,-2,.4,.45,.4,uh,fl);for(const n of[-3,3])Qh(n,.32,0);Qh(0,.32,3,H/2);D(ke,5,1,-1,1.8,.57,1,So);for(const n of[-1,1])D(ke,5+n*.72,.5,-1,.12,1,.12,So);for(let n=-3;n<=3;n++)D(ke,5+n*.23,1.33,-1,.07,.07,1.06,12038828),n%2&&D(ke,5+n*.23,1.47,-1,.17,.17,.72,11158308,zl);D(ke,-4,3.5,8,.13,7,.13,br);D(ke,-2.8,6.12,8,2.4,1.35,.1,2522474);Dt(ke,"CAMP",-2.8,6.15,8.07,2.18,.74);for(const n of[-1,1])D(ke,n*4,1.25,8,.17,2.5,.17,br),D(ke,n*4,2.52,8,.46,.64,.46,16763976),D(ke,n*4,2.94,8,.74,.36,.74,So,Hg);for(const[n,[t,e,i]]of[[-5,-3,0],[5,-2,0],[0,2.9,H],[-3,0,H/2],[3,0,-H/2],[-5,2,0]].entries()){const s=new qt,r=[],o=[];ke.add(s);const a=n>=2&&n<5;s.position.set(t,a?-.14:0,e),s.rotation.y=i,D(s,0,1.14,0,.56,.67,.4,uh),D(s,0,1.74,0,.49,.5,.49,Rm,zl),D(s,0,1.94,0,.65,.2,.62,2643524,fl),D(s,0,1.44,.05,.54,.11,.44,13647395),D(s,0,1.27,.25,.13,.31,.06,13647395);for(const c of[-1,1]){D(s,c*.096,1.78,.224,.046,.054,.03,So);const l=new qt;s.add(l),l.position.set(.35*c,1.4,0),D(l,0,-.17,0,.16,.34,.2,uh),D(l,0,-.51,0,.15,.4,.16,Rm),r.push(l);const h=D(s,c*.154,a?.75:.43,a?.31:0,.23,.84,.29,2115382);o.push(h),a&&(h.rotation.x=-1.52,D(s,c*.154,.49,.68,.22,.7,.23,2115382))}n===0&&(D(r[0],.23,-.88,0,.12,1.03,.12,br),D(r[0],.23,-1.34,.04,.16,.3,.49,So)),n===1&&D(r[1],0,-.97,0,.07,.79,.07,13290701),n===5&&(D(s,0,1.12,.55,.42,1.36,.41,br,fl).rotation.z=H/2),Gg.push({root:s,arms:r,legs:o})}for(let n=-8;n<=8;n++){const t=3.65+.011*n*n;D(ke,n*.5,t,8,.53,.034,.034,So).rotation.z=.044*n;const e=D(ke,n*.5,t-.1,8,.145,.2,.145,16767603,zl);e.castShadow=!1}for(const n of[-1,1])D(ke,n*4,3.4,8,.095,2.02,.09,br);for(let n=0;n<35;n++){const t=n*2.4,e=4+Math.sin(n)*.91;D(ke,Math.cos(t)*e,.016,Math.sin(t)*e,.46,.05,.31,n%2?10718309:12759696,zl)}ye(ke);function Wg(n,t){ke.visible=ke.position.distanceToSquared(t)<150**2,ke.visible&&(Rp.intensity=10+2*Math.sin(n*13),Vg.forEach((e,i)=>{e.scale.y=1.42+.47*Math.sin(i+n*9),e.position.y=.48+e.scale.y*.5,e.rotation.z=Math.sin(i+n*6)*.23}),Gg.forEach(({root:e,arms:i,legs:s},r)=>{const o=n*3+r;r===5&&(e.position.z=3+3*Math.sin(n*.6),e.rotation.y=1.57*(1-Math.tanh(10*Math.cos(n*.6))),s.forEach((a,c)=>a.rotation.x=.46*Math.sin(n*6+c*H))),i.forEach((a,c)=>{a.rotation.x=r===0?-1.98+.78*Math.sin(o):r===1?-1.45+.22*Math.sin(o):r===5?-1.19:-.72+.34*Math.sin(o+c),a.rotation.z=r===0?c?-.36:.36:0})}))}const Xg=[],Jf=[16727349,2412261,16762145,2317516,16777215,1779779],qg=[],Cb=new bs,dc=new Xe,Qf=2110027;function tf(n,t,e,i,s){const r=new qt;Gt.add(r),r.position.set(n,0,t),r.rotation.y=e;const o=i*1.35,a=[];for(let f=0;f<s;f++){const d=1.6+f*1.07,u=-f*1.72;D(r,0,d/2,u,o,d,1.77,Qf),D(r,0,d,u+.83,o,.12,.1,f%2?15746870:16777215);for(let m=0;m<i;m++){const x=(m-(i-1)/2)*1.35,p=f*i+m;if(D(r,x,d+.21,u,1,.42,.89,Jf[(f+m)%2?0:3]),p%11===5)continue;const g=[16762519,10445377,14851438][p%3];D(r,x,d+.8,u,.62,.75,.45,Jf[(p*7+f)%6]),D(r,x,d+1.39,u,.44,.44,.43,g),D(r,x,d+1.64,u,.5,.13,.58,p%3?Qf:16730419);for(const M of[-1,1])D(r,x+M*.17,d+.47,u+.37,.22,.21,.56,3687260);a.push({x,y:d+1.04,z:u,i:p})}}const c=s*1.07+4.4;for(const f of[-1,1])D(r,f*(o/2-.2),c/2,2-s*1.72,.38,c,.38,Qf);D(r,0,c,-s*.8,o+1,.4,s*1.72+3,16118495).rotation.x=.075,Dt(r,"NORDRING",0,c+.5,1.83,Math.min(o*.5,12),1.6);for(const f of[-1,1])G2(r,f*o*.37,c+1,1.9,Math.min(o*.23,5.6));ye(r);const l=new Mi(Cb,new Le,a.length*2+2*a.filter(f=>f.i%6===0).length);l.frustumCulled=!1,l.instanceMatrix.setUsage(bl);let h=0;for(const f of a){for(let d=0;d<2;d++)l.setColorAt(h++,new Vt(16167552));f.i%6===0&&(l.setColorAt(h++,new Vt(16777215)),l.setColorAt(h++,new Vt(Jf[Math.floor(f.i/6)%5])))}r.add(l),Xg.push(r),qg.push(a)}tf(405,-355,Math.PI/2,65,6);tf(238,-384,Math.PI/2,23,4);tf(237,-174,Math.PI/2,22,4);tf(331,-620,0,31,5);function Yg(n,t){Xg.forEach((e,i)=>{const s=Math.hypot(t.x-e.position.x,t.z-e.position.z);if(e.visible=s<275,!e.visible)return;const r=e.children[e.children.length-1];let o=0;function a(c,l,h,f,d,u,m){dc.position.set(c,l,h),dc.scale.set(f,d,u),dc.rotation.z=m,dc.updateMatrix(),r.setMatrixAt(o++,dc.matrix)}if(!(s>112&&r.userData.ready)){for(const c of qg[i]){const l=.43*Math.sin(n*5+c.i*1.71),h=s<67?.24:.73;for(const f of[-1,1]){const d=f*h+l;a(c.x+f*.34-Math.sin(d)*.34,c.y+Math.cos(d)*.34,c.z+.1,.15,.78,.17,d)}if(c.i%6===0){const f=c.x+.37-Math.sin(l)*1.4,d=c.y+Math.cos(l)*1.4;a((f+c.x+.37)/2,(d+c.y)/2,c.z+.15,.05,1.44,.05,l),a(f+.37,d-.2,c.z+.15,.81,.53,.06,l*.64)}}r.instanceMatrix.needsUpdate=!0,r.userData.ready=!0}})}const ts=new Cn(.5,10,7),tu=new Gn(.5,1,7),Zg=[],$g=[];function Cp(n,t,e,i){const s=n==="goat",r=n==="boar",o=new qt,a=new qt,c=[];Gt.add(o),o.add(a),o.name=n;const l=r?5783347:s?14931906:i%2?11098408:13074500,h=3417374,f=r?.67:s?.84:1;D(o,0,f,0,r?.87:.65,r?.87:.71,1.52,l,ts),D(o,0,f-.13,-.03,.54,.56,1.28,r?5321769:15781277,ts),D(o,0,f+.09,-.74,.19,.28,.2,r?h:16777215,ts),a.position.set(0,f+.08,.45),D(a,0,r?.03:.24,.23,.42,r?.52:.83,.46,l,ts).rotation.x=.48;const d=r?0:.57;D(a,0,d,.45,.48,.44,.72,l,ts),D(a,0,d-.09,.76,r?.38:.27,.25,.33,r?10185563:l,ts),D(a,0,d-.07,.92,r?.26:.18,.14,.08,r?6570807:h,ts);for(const y of[-1,1]){D(a,y*.19,d+.08,.59,.08,.09,.08,1382176,ts),D(a,y*.2,d+.24,.29,.16,.34,.15,l,ts).rotation.z=-y*.55,(s||!r&&i%3===0)&&(D(a,y*.12,d+.37,.38,.12,.54,.12,h,tu).rotation.x=-.48,s||(D(a,y*.16,d+.34,.42,.068,.28,.068,h,tu).rotation.x=.67)),s&&D(a,0,d-.27,.68,.12,.32,.13,h,ts),r&&D(a,y*.165,-.06,.79,.09,.18,.1,16183262,tu);for(const E of[-1,1]){const A=D(o,y*.2,f*.45,E*.46,r?.17:.11,f*.88,r?.2:.13,l);c.push(A),D(A,0,-.45,0,1.1,.2,1.15,h)}}ye(a);const u=.84+.06*(i%4);o.scale.setScalar(u);const m=(y,E)=>Math.hypot(y-t,E-e)<32&&(s?y>248&&y<427&&Pl(y,E)>5.5:y>56&&y<223&&E>81&&E<515)&&!Gi(y,E,1.25,Jt(y,E));let x=t,p=e;for(let y=0;y<180&&!m(x,p);y++)x=t+Math.cos(y*2.4)*Math.sqrt(y),p=e+Math.sin(y*2.4)*Math.sqrt(y);if(!m(x,p))return;Zg.push(o),o.position.set(x,Jt(x,p),p);let g=i%4,M=0,v=i*2.4,_=0;$g.push((y,E)=>{const A=o.position;if(g>0){g-=y,a.rotation.x=.45+.48*Math.sin(E*2+i);return}if(M<=0){for(let S=0;S<18;S++){const P=Math.random()*H*2,N=3+Math.random()*12;let O=!0,B=A.y;for(let F=.45;F<N+.46;F+=.45){const W=A.x+F*Math.sin(P),q=A.z+F*Math.cos(P),X=Jt(W,q);if(!m(W,q)||Math.abs(B-X)>.42){O=!1;break}B=X}if(O){v=P,M=N;break}}if(M<=0){g=.8;return}}const C=Math.atan2(Math.sin(v-o.rotation.y),Math.cos(v-o.rotation.y));if(o.rotation.y+=he.clamp(C,-3*y,3*y),Math.abs(C)>.14)return;const w=Math.min(M,y*(r?1.03:1.55));A.x+=w*Math.sin(v),A.z+=w*Math.cos(v),A.y=Jt(A.x,A.z),M-=w,_+=w*4,a.rotation.x=(r?.32:.08)+.07*Math.sin(_),c.forEach((S,P)=>S.rotation.x=.4*Math.sin(_+(P===0||P===3?0:H))),M<=0&&(g=1+Math.random()*4)})}for(const[n,[t,e]]of[[78,112],[98,138],[186,102],[124,192],[196,235],[72,264],[97,313],[184,337],[166,359],[201,401],[77,419],[144,454],[192,493],[94,482]].entries())Cp("deer",t,e,n);for(const[n,[t,e]]of[[165,141],[179,169],[91,219],[189,288],[76,371],[166,429],[99,499]].entries())Cp("boar",t,e,n);for(const[n,[t,e]]of[[281,131],[309,102],[346,144],[370,186],[330,252],[300,221],[266,249]].entries())Cp("goat",t,e,n);function jg(n,t,e){$g.forEach((i,s)=>{const r=Zg[s];r.visible=r.position.distanceToSquared(e)<12100,r.visible?i(t,n):(r.userData.wait=(r.userData.wait||0)+t,r.userData.wait>.48&&(i(r.userData.wait,n),r.userData.wait=0))})}const Pb=["Bowling","Basketball","Turbo Sprint"];function Kg(n,t,e){n.innerHTML="<h2>"+Pb[t]+'</h2><canvas width="640" height="420" id="cabinet"></canvas><div class="guide"></div><button id="leaveGame">Zur Halle</button>';const i=n.querySelector("canvas"),s=i.getContext("2d"),r=n.querySelector(".guide");n.querySelector("#leaveGame").onclick=e,r.textContent=["Auf die Bahn tippen und alle zehn Pins in zwei Würfen abräumen.","Tippe zum Werfen, wenn der Ball mittig unter dem Korb ist. Fünf Versuche!","Tippe auf eine Spur und weiche 15 Autos aus."][t];const o=(C,w,S,P,N)=>{s.fillStyle=N,s.fillRect(C,w,S,P)},a=(C,w,S,P)=>{s.fillStyle=P,s.beginPath(),s.arc(C,w,S,0,Math.PI*2),s.fill(),s.strokeStyle="#151632",s.lineWidth=3,s.stroke()},c=(C,w)=>{s.font="bold 26px Arial",s.fillStyle="white",s.textAlign="center",s.fillText(C,320,w)};let l=0,h=performance.now(),f=0,d=0,u=320,m=320,x=-1,p=1,g=0,M=0,v="";const _=Array.from({length:10},(C,w)=>{const S=Math.floor((Math.sqrt(1+8*w)-1)/2);return{x:320+(w-S*(S+1)/2-S/2)*58,y:197-S*35,up:!0}});function y(C){if(v){Kg(n,t,e);return}t===2?p=Math.min(2,Math.max(0,Math.floor((C-95)/150))):x<0&&(m=t===0?Math.max(130,Math.min(510,C)):u,x=0,d++)}i.onpointerdown=C=>{const w=i.getBoundingClientRect();y((C.clientX-w.left)*640/w.width)};function E(C,w,S){for(const P of[-1,1])for(const N of[-1,1])o(C+P*30-7,w+N*27-12,14,24,"#060a17");o(C-30,w-47,60,94,S),o(C-21,w-20,42,37,"#1a2243"),o(C-4,w-47,8,27,"white")}function A(C){if(!i.isConnected||n.hidden)return;const w=Math.max(0,Math.min(.05,(C-h)/1e3));h=C,v||(l+=w,x>=0&&(x+=w));const S=s.createLinearGradient(0,0,0,420);S.addColorStop(0,"#301963"),S.addColorStop(1,"#070b26"),s.fillStyle=S,s.fillRect(0,0,640,420);for(let P=0;P<16;P++)o(P*43,0,2,420,"#41357e");if(t===0){o(95,48,450,372,"#ff6eaf"),o(104,48,432,372,"#b77542");for(let B=0;B<12;B++)o(104+B*36,48,34,372,B%2?"#eca868":"#ffd894");const P=x<0?0:Math.min(1,x/.8),N=320+(m-320)*Math.min(1,P*1.35),O=366-340*P;for(const B of _)if(B.up){if(x>=0&&Math.hypot(B.x-N,B.y-O)<42)for(const F of _)F.up&&F.y<=B.y&&Math.abs(F.x-B.x)<31+(B.y-F.y)*.78&&(F.up=!1,f++);B.up&&(a(B.x,B.y,14,"white"),o(B.x-6,B.y-21,12,16,"#fa4550"),a(B.x,B.y-22,8,"white"))}a(N,O,25,"#7d39de"),a(N+4,O-9,4,"#252243"),x>.88&&(x=-1,(d===2||f===10)&&(v=f===10?d===1?"Strike!":"Spare!":"Pins · "+f+"/10")),c("Pins "+f+" / 10     Wurf "+Math.min(2,d+(x<0?1:0))+"/2",32)}else if(t===1){o(223,55,194,88,"#f4fcff"),o(264,73,112,64,"#eb5b37"),o(271,80,98,57,"#292448");for(let N=0;N<9;N++)o(273+N*11,143,3,44,"#defafa");x<0&&(u=320+224*Math.sin(l*2.35));const P=x<0?0:x;a(u,356-1150*P+1190*P*P,26,"#ff862e"),o(u-25,354-1150*P+1190*P*P,50,4,"#632b21"),o(259,138,122,10,"#ff5124"),x>1&&(Math.abs(m-320)<41&&f++,x=-1,d===5&&(v="Treffer · "+f+"/5")),c("Treffer "+f+"     Würfe "+d+"/5",33)}else{o(89,0,462,420,"#2ae3dc"),o(95,0,450,420,"#232c45"),M+=v?0:w*(265+f*14);for(let P=-1;P<7;P++)for(const N of[245,395])o(N-3,P*80+M%80,6,40,"#9aaaca");M>535&&(M=0,f++,g=(g+1+Math.floor(Math.random()*2))%3,f>=15&&(v="Ziel erreicht!")),E(170+g*150,M-55,"#ff4767"),E(170+p*150,345,"#24ebea"),Math.abs(M-400)<90&&p===g&&(v="Crash · "+f+"/15"),c("Überholt "+f+" / 15",34)}if(v){o(62,155,516,114,"#10162aef"),c(v,201),c("Tippen für eine neue Runde",242);return}requestAnimationFrame(A)}requestAnimationFrame(A)}function Cm(n){const t=document.createElement("canvas");t.width=768,t.height=512;const e=t.getContext("2d"),i="#ffb31c",s="#391915",r="#d50b24";function o(l,h,f,d,u,m=0){e.fillStyle=u,e.beginPath(),e.ellipse(l,h,f,d,m,0,Math.PI*2),e.fill()}function a(l,h){e.save(),e.translate(l,h),e.rotate(-.25);for(const f of[-1,1])o(0,-38,12,30,"white",f*.66);o(0,0,55,31,i);for(const f of[-27,-5])o(f,0,7,26,s);o(27,-5,5,6,s),e.restore()}if(n){for(const l of[-1,1]){const h=384+l*205;o(h,111,102,88,i),o(h,111,94,80,s),o(h,111,55,46,i)}o(384,261,251,238,i),o(384,261,241,228,s);for(const l of[-1,1]){const h=384+l*80;o(h,255,96,106,i),o(h,245,40,32,"white"),o(h+9,252,22,18,s)}o(384,352,157,101,i),o(384,301,52,32,s),o(279,373,23,52,r,-.6),e.beginPath(),e.moveTo(278,387),e.quadraticCurveTo(383,464,500,362),e.strokeStyle=s,e.lineWidth=13,e.lineCap="round",e.stroke();for(const l of[342,361,407,426])o(l,352+8*Math.sin(l),5,5,s);a(79,280),a(689,346)}else{o(384,256,345,212,"#fff9e8");for(let l=0;l<14;l++){const h=l*Math.PI/7;o(384+276*Math.cos(h),256+161*Math.sin(h),94,88,"#fff9e8")}e.save(),e.translate(384,261),e.rotate(-.075),e.lineJoin="round",e.lineWidth=10,e.strokeStyle=e.fillStyle=r,e.textAlign="center",e.font="900 211px sans-serif";for(const[l,h]of[["Guld",-9],["Korn",167]])e.strokeText(l,0,h,520),e.fillText(l,0,h,520);e.restore(),a(75,88),a(685,422)}const c=new Ji(t);return c.colorSpace=fn,c.anisotropy=4,new pn({map:c,alphaTest:.35})}let eu,Pm;const nu=new Cn(.5,18,12);function Lb(n,t,e){eu??=Cm(!1),Pm??=Cm(!0);function i(o,a,c,l,h,f,d){const u=new te(new Un(h,f),o);u.position.set(a,t+c,l),d===void 0?u.rotation.set(-Math.PI/2,Math.PI,0,"YXZ"):u.rotation.y=d,n.add(u)}const s=e?1.035:.905,r=e?.5:.393;i(eu,0,s+.01,-.29,1.67,1.33),i(Pm,0,r,1.53,1.78,1.31);for(const o of[-1,1]){i(eu,o*1.056,.1,0,e?1.03:1.04,e?.64:.49,o*Math.PI/2);for(let a=0;a<4;a++)D(n,o*1.053,t+.34,1.28+a*.19,.038,.15+.18*Math.cos(4*a),.2,16758803,nu);if(e){D(n,o*.8,t+s+.19,-.6,.59,.56,.25,4200723,nu);for(const a of[-1,1])D(n,o*.8,t+s+.19,-.6+a*.087,.4,.36,.1,16758803,nu)}}if(e&&D(n,0,t+.64,-1.96,2.38,.13,.42,13895975),e)for(const o of[-1,1])D(n,o*.77,t+.54,-1.96,.12,.32,.13,16758803)}const Ib=new Cn(.5,16,12),iu=new Gn(.5,1,16),su=16759842,w0=13952497,Lm=[16726153,16737586,16767288,3402129,2277372,8929278];function Db(n,t){const e=(s,r,o,a,c,l,h)=>D(n,s,r,o,a,c,l,h,Ib),i=(s,r,o)=>{const a=new Co(s.map(([c,l,h])=>new I(c,l,h)));return D(n,0,0,0,1,1,1,o,new ka(a,14,r,7))};if(t){e(0,2.18,1.28,1.69,1.54,1.57,16774907),e(0,1.84,2.04,1.57,.82,1.05,16747969),D(n,0,3.15,1.2,.43,1.13,.43,su,iu).rotation.x=.18,i(Array.from({length:44},(s,r)=>{const o=r/43,a=.222*(1-o);return[a*Math.cos(o*20),2.62+o*1.04,1.1+.19*o+a*Math.sin(o*20)]}),.031,16776170);for(const s of[-1,1]){e(s*.595,2.31,1.76,.39,.5,.32,3216217),e(s*.61,2.33,1.805,.33,.41,.32,4381695),e(s*.61,2.36,1.86,.238,.32,.26,1249842),e(s*.61,2.44,1.962,.083,.086,.073,J),e(s*.37,1.9,2.49,.14,.1,.064,9842794),e(s*.66,2.85,.94,.39,.86,.27,J).rotation.z=-s*.35,e(s*.66,2.86,1.035,.21,.56,.12,16735659).rotation.z=-s*.35;for(let r=0;r<6;r++){const o=1.38+r*.095;i([[s*1.067,o,1.65],[s*1.086,o+.04,.45],[s*1.08,o+.47,-.55],[s*1.08,o+.16,-1.62]],.055,Lm[r])}for(const r of[0,Math.PI/2])e(s*1.114,1.94,.26,.05,.44,.105,su).rotation.x=r}for(let s=0;s<6;s++){const r=(s-2.5)*.167;i([[r,2.69,1.09],[r*.86,2.94,.28],[r,2.78,-.67],[r+.22,2.55,-1.3],[r-.06,2.28,-2],[r-.3,1.96,-2.62]],.123,Lm[s])}}else{e(0,1.97,2.32,1.34,1.16,.83,16772035),e(0,1.46,2.47,.94,.52,.52,w0),e(0,1.55,2.67,.85,.31,.16,vt),D(n,0,1.77,2.739,.19,.24,.08,vt,iu);for(let r=-2;r<=2;r++)D(n,r*.15,1.61,2.75,.121,.155,.07,16772035),D(n,r*.15,1.43,2.74,.116,.115,.065,16772035);for(const r of[-1,1]){e(r*.289,2.01,2.628,.52,.42,.25,vt).rotation.z=r*.32,e(r*.29,2.005,2.745,.29,.12,.064,16730893).rotation.z=r*.28,e(r*.29,2.008,2.777,.124,.082,.046,su),e(r*.325,2.225,2.6,.69,.156,.23,16772035).rotation.z=r*.29,e(r*.512,1.779,2.48,.37,.31,.37,16772035),e(r*.91,1.47,2.38,.58,.48,.42,wt);for(let o=0;o<3;o++){const a=r*(.72+o*.206),c=1.59-.072*o;e(a,c,2.52,.194,.234,.235,w0),i([[a,c,2.51],[a*1.07,c+.03,2.79],[a*1.09,c-.1,2.95]],.076,16772035),D(n,a*1.09,c-.23,2.91,.176,.39,.18,w0,iu).rotation.x=Math.PI+.34,D(n,r*1.08,2.04,-.83-o*.29,.16,1.02+o*.16,.16,w0,new en(.5,.5,1,12)).rotation.x=-.19,e(r*1.08,2.546+o*.08,-.925-o*.305,.154,.052,.154,vt)}for(let o=0;o<3;o++){const a=new Tl;a.moveTo(0,0),a.bezierCurveTo(.65,.47,.86,.04,1.6,.67),a.quadraticCurveTo(1.35,.27,1.18,.24),a.bezierCurveTo(1.96,.21,2.08,.61,3.46,.44),a.bezierCurveTo(2.42,.48,2.44,-.13,1.73,.02),a.quadraticCurveTo(2.06,-.17,2.52,-.23),a.bezierCurveTo(1.62,-.52,.89,-.21,0,0);const c=D(n,r*(1.105+.009*o),1.69,1.77,1-.21*o,.84-.23*o,1,[15017241,16741386,16764985][o],new sp(a));c.rotation.y=Math.PI/2,c.material=c.material.clone(),c.material.side=Ln}}}}const me=new Po(1,1,1,2,.14),is=new en(.5,.5,1,20),ln=11977164;function We(n,t=0,e=0,i=0){const s=new qt;return n.add(s),s.position.set(t,e,i),s}const St=We(Gt),ho=2109510,Ne=We(St,0,.92,0);D(Ne,0,.34,0,.51,.66,.31,ho,me);D(Ne,0,.48,0,.53,.15,.33,ne,me);D(Ne,0,.86,0,.41,.45,.43,J,me);D(Ne,0,.86,.077,.425,.19,.39,vt,me);D(Ne,0,.88,0,.093,.45,.45,ne,me);Dt(Ne,"MW",0,.29,-.16,.33,.13,H);const Pp=[-1,1].map(n=>{const t=We(Ne,n*.33,.56),e=We(St,n*.145,.94),i=We(e,0,-.415);return D(t,0,-.18,0,.16,.43,.21,ne,me),D(t,0,-.49,.07,.155,.31,.17,ho,me).rotation.x=-.42,D(t,0,-.65,.15,.17,.18,.18,vt,me),D(e,0,-.2,0,.22,.46,.25,ho,me),D(i,0,-.2,0,.2,.44,.215,ho,me),D(i,0,-.43,.05,.22,.16,.34,vt,me),{arm:t,leg:e,knee:i,s:n}});function Jg(n,t){Ne.position.y=.92+Math.abs(Math.sin(n))*.05*t;for(const{arm:e,leg:i,knee:s,s:r}of Pp)e.rotation.x=r*Math.sin(n)*.6*t,i.rotation.x=-e.rotation.x,s.rotation.x=Math.max(0,-r*Math.cos(n))*.85*t}const ki=new Cn(.5,16,12),wd=new Gn(.5,1,16);function Lp(n,t,e,i,s,r){const o=e>0,a=We(Gt,t,0,e),c=We(a),l=[],h=o?0:H,f=o?.88:.41,d=o?1.54:1.39,u=o?1.4:.91,m=o?1.49:.53;a.rotation.order="YXZ",a.rotation.y=h;const x=new Le({color:i,roughness:.24,metalness:.31});x.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 sight=normalize(vViewPosition);
      vec3 mirrorRay=(vec4(reflect(-sight,normal),0.)*viewMatrix).xyz;
      float horizon=1.-smoothstep(.015,.14,abs(mirrorRay.y-.21));
      float sheen=pow(1.-clamp(dot(normal,sight),0.,1.),3.);
      outgoingLight+=vec3(.48,.75,1.)*(.25*horizon+.34*sheen);
      outgoingLight+=vec3(1.,.86,.63)*pow(max(dot(mirrorRay,normalize(vec3(-.64,1.,.5))),0.),72.);
      #include <opaque_fragment>`)};for(const _ of[-1,1]){D(c,_*.67,m-.23,-2.422,.17,.092,.03,vt);for(let y=0;y<3;y++)D(c,_*(.09+y*.148),m-.245,-2.214,.05,.18,.27,vt)}const p=(_,y,E,A,C,w,S=i)=>{const P=D(c,_,m+y,E,A,C,w,S,me);return S===i&&(P.material=x),P};for(const _ of[-1,1])p(_*1.14,.47,.86,.27,.15,.25,ln),p(_*1.14,.47,.735,.216,.12,.04,Be),p(_*.82,.04,-2.283,.39,.17,.08,16722234),p(_*.82,.082,-2.33,.33,.041,.018,16755840),p(_*.67,-.23,-2.26,.24,.15,.31,ln);p(0,-.21,0,1.9,.32,4.36,vt),p(0,.1,0,2.1,o?.72:.51,4.54);const g=[2,4,5,6,7,9,10,11,13,19].includes(r);if([2,4,5,9,13,19].includes(r)){const _=r===4?1.12:r===5?1.82:1.55,y=o?1.58:r===2?.82:1.17,E=r===4?.22:-.14;D(c,0,m+(o?.48:.31),E,_,y,2.77,Be,ki),D(c,0,m+(o?.48:.31),E-.25,_+.04,y+.06,2.38,i,ki);for(const A of[-1,1])D(c,A*.92,m+.19,1.42,.51,o?.98:.71,1.97,i,ki),p(A*1.04,.22,-.43,.17,.42,1.37,s).rotation.x=.17}if(r===10||r===6){const _=me.clone(),y=_.attributes.position;for(let E=0;E<y.count;E++){const A=y.getY(E)+.5;y.setX(E,y.getX(E)*(1-A*.23)),y.setZ(E,y.getZ(E)*(1-A*.52)-A*.085)}_.computeVertexNormals(),D(c,0,m+.66,r===6?-.78:-.15,1.94,r===6?1.05:.63,r===6?1.65:2.86,Be,_),p(0,r===6?1.18:.97,r===6?-.94:-.39,1.56,.11,r===6?.87:1.45,s)}g||(p(0,.49,-.22,1.83,o?.88:r===2?.51:.66,2.13,Be),p(0,o?.97:r===2?.77:.84,-.29,1.86,.13,1.94)),p(0,.05,2.27,1.15,.29,.12,vt),p(0,-.19,2.29,2.08,.14,.15,wt);for(const _ of[-1,1]){p(.76*_,.11,2.27,.45,.18,.09,16776144).material.emissive.setHex(16772533),p(.69*_,.08,-2.27,.63,.17,.1,15209250).material.emissive.setHex(10160136),p(.24*_,o?.47:.36,1.52,.23,.04,1.36,s),p(_*1.05,.08,0,.05,.13,4.12,s),g||(p(_*.87,.58,-1.15,.15,o?.8:.51,.19),p(_*.86,.55,.72,.11,o?.84:.46,.14).rotation.x=-.27),p(_,.48,.42,.3,.11,.21,vt),p(.6*_,-.22,-2.32,.19,.19,.31,ln),o?(p(.9*_,.56,-1.48,.18,1.22,.19,ln),p(.9*_,1.14,-1.48,.2,.08,.2,vt),p(.76*_,-.46,0,.16,.15,3.8,s)):(p(.73*_,.55,-1.91,.1,r===2?.84:.55,.12,wt),p(_*1.05,-.16,0,.14,.09,4,s));for(const y of[-1,1]){let E=function(C,w,S,P){D(A,_*C,0,0,w,S,w,P,is).rotation.z=H/2};const A=We(a,_*u,f,y*d);l.push(A),E(o?.425:.19,f*1.34,.04,ln),E(o?.57:.33,f*.27,.055,ln),E(0,1.93*f,o?.86:.39,vt),E(o?.44:.2,f*1.15,.045,wt),E(o?.47:.23,f*.92,.05,s),E(o?.5:.26,f*.52,.06,vt);for(let C=0;C<20;C++){const w=C*H/10;o&&D(A,0,f*.95*Math.cos(w),f*.95*Math.sin(w),.92,.1,.18,2303275).rotation.set(w,.24*(C%2?1:-1),0),C%4===0&&(D(A,(o?.54:.3)*_,.33*f*Math.cos(w),.33*f*Math.sin(w),.04,f*.34,.08,ln).rotation.x=w)}ye(A),o&&(p(_*.78,-.52,y*d,.21,.9,.21,s).rotation.z=_*.35,p(_,-.56,y*.86,.13,.12,1.9,ln).rotation.x=y*.31)}o&&p(0,f-m,_*d,2.9,.22,.22,wt)}if(o||p(0,r===2?.98:.8,-1.95,2.42,.09,.46,s),r===3&&p(0,.46,1.25,.78,.28,.7,vt),r===1)for(let _=-2;_<=2;_++)p(_*.32,1.16,.46,.26,.23,.19,16776144);const M=(_,y,E,A,C,w=0)=>{D(c,_,m+y,E,A*.39,A,A*.39,C,wd).rotation.z=w},v=(_,y,E,A)=>{for(const[C,w,S]of[[0,1,wt],[-.65,.85,ln],[-.71,.66,s],[-.77,.38,J]]){const P=D(c,_,m+y,E+C*A,A*w,C===0?1.32*A:.1,A*w,S,is);P.rotation.x=H/2}};for(const _ of[-1,1])switch(r){case 0:p(_*.94,.75,-1.34,.14,1.3,.16,vt).rotation.x=.55,p(_*.8,.58,-1.84,.22,.35,.85,vt);break;case 1:for(let y=0;y<4;y++)M(_*.98,.73,-1.8+y*.35,.7,s,-_*.55);break;case 2:p(_*1.04,.81,-1.86,.11,.62,.7,s).rotation.z=-_*.32;break;case 3:for(let y=0;y<3;y++)p(_*1.09,.22,-.92+y*.22,.12,.43,.09,vt).rotation.x=-.44;break;case 4:v(_*1.08,.54,-1.54,.9),p(_*1.19,.97,-1.8,.1,1.06,.86,s).rotation.z=-_*.33;break;case 5:p(_*1.21,.42,-.57,.92,.16,2.38,s).rotation.set(.21,-_*.35,_*.28),p(_*.67,.51,1.72,.44,.16,1.55).rotation.x=.19;break;case 6:for(let y=0;y<4;y++)p(_*(.55+y*.12),.76,.98+y*.27,.17,.94,.18,ln).rotation.z=-_*.5;p(_*1.13,.09,-.13,.2,.24,1.74,ln);break;case 7:D(c,_*.67,m+.25,-1.56,1.24,1.34,1.6,s,ki),v(_*.7,.32,-1.99,.53);break;case 8:for(let y=0;y<2;y++)p(_*(.2+y*.4),.46,2.18,.35,.36,.25,16776144);p(_*.91,1.06,0,.09,.13,2.05,ln);break;case 9:for(let y=0;y<6;y++)M(_*.87,.53,-2+y*.38,.86-y*.07,s,-_*.85);break;case 10:for(let y=0;y<6;y++)p(_*1.09,.13,-1.08+y*.38,.12,.49,.15,s).rotation.x=.54;v(_*.84,.47,-1.79,.54);break;case 11:D(c,_*.5,m+.7,-.53,.1,.1,.1,ln,new Hn(3.9,.7,6,20)),p(_*.52,.49,-.13,.59,.65,.3,vt);break;case 12:p(_*1.08,1.06,.2,.96,.29,.37,J).rotation.z=_*.31,M(_*1.55,1.57,.2,1.05,J,-_*.28),p(_*.83,.14,2.43,.22,.87,.19,wt);break;case 13:for(let y=0;y<7;y++)M(_*1.05,.05,-.27+y*.36,.41,J,H);p(_*1.05,.43,1.58,.18,.21,.56,vt).rotation.x=.33,p(_*1.29,.53,-1.74,1.04,.11,.95,s).rotation.y=-_*.58;break;case 14:p(_*.59,1.25,.25,.83,.3,.43,_>0?2124799:16719904);for(let y=0;y<6;y++)p(_*1.05,.81,-2+y*.19,.12,.86,.06,ln);break;case 15:p(_*1.14,.28,2.25,.47,.54,.97,s).rotation.y=_*.39,M(_*.98,.36,2.73,.63,J,H);break;case 16:for(let y=0;y<4;y++)M(_*.68,1.03,-2+y*.29,1.5-y*.24,y%2?J:s,_*.31);break;case 17:p(_*.94,1.21,-.5,.1,.24,2.36,wt),p(_*.55,1.41,-.39,.83,.41,1.1,s),p(_*.91,.38,2.37,.17,1.16,.19,wt);break;case 18:for(let y=0;y<3;y++)p(_*.86,1.29,-1.67+y*.51,.17,1.61,.39,s).rotation.set(-.37,0,-_*.58);break;case 19:v(_*.89,1,-1.76,1.14),p(_*.89,.98,-.84,.49,.53,.9,wt)}switch(r){case 0:p(0,1.25,-1.05,2,.14,.15,vt);break;case 3:p(0,.69,1.26,.83,.25,.53,ln);break;case 6:p(0,.63,1.37,1,.57,1.2,vt);break;case 7:D(c,0,m+.56,.15,1.91,1.58,2.3,Be,ki);break;case 8:p(0,.99,-.07,1.23,.22,.68,s);break;case 9:for(let _=0;_<5;_++)M(0,1.12,-1+_*.35,1-_*.12,s);break;case 10:p(0,.41,1.44,1.97,.1,1.46,vt).rotation.x=.13;break;case 11:p(0,.54,.68,1.85,.46,.12,Be).rotation.x=-.35;break;case 12:p(0,.26,2.48,1.79,.17,.15,wt);break;case 13:M(0,1.52,-.65,1.51,s);break;case 14:p(0,.81,-1.57,2.06,1.08,1.4),p(0,1.44,-1.52,1.95,.16,1.54,J);break;case 15:for(let _=0;_<8;_++)p(0,.56+_*.29,-1.83-.46*Math.sin(_*.72),.39,.47,.47,_%2?s:vt);M(0,2.39,-1.13,.94,s,H);break;case 16:p(0,.09,2.54,2.95,.89,.23,ln).rotation.x=-.35;break;case 17:p(0,1.13,-.51,2.04,.14,2.42,wt);break;case 18:for(let _=0;_<3;_++)p(0,.49,1+_*.48,2.1,.07,.22,s);break;case 19:v(0,1.46,-1.63,.93)}if(r===30||r===31)Lb(c,m,o);else if(r===28||r===29)Db(c,r===28);else if(r>=20){for(const _ of[-1,1])p(_*.83,1.22,-1.7,.1,.76,1,s).rotation.x=.4,r%2?v(_*.66,1,-1.9,.45):p(_*.97,.72,.26,.23,.19,3.8,s);r%4<2&&p(0,1.61,-1.85,2.4,.13,.65,s)}return Dt(c,n,0,m+.1,-2.29,.71,.18,H),ye(c),{name:n,root:a,wheels:l,yaw:h,truck:o,r:f,radius:o?2.36:2.08,home:new I(t,0,e)}}const Qg=[["TITAN",ne,vt,25],["VORTEX",5846476,12648248,28],["PULSE",314843,16722032,40],["FURY",13506858,J,35],["JETSTREAM",3162589,16751127,44],["MANTA",51603,5514924,41],["HELLFIRE",16728112,16763682,38],["BUBBLE GUM",16737468,4520444,34],["DUST DEVIL",16759314,vt,36],["DRAGON",3521381,16735010,39],["LASER",2630213,1370874,43],["SUNSET",14762370,16758304,37],["EL TORO",11148578,16758308,27],["REEF",1472718,8579836,29],["RESCUE",15738409,J,26],["SKORPION",3352128,16726173,28],["FROST",6327020,9175030,24],["SAFARI",3567686,16759848,27],["HORNET",16759817,vt,30],["NOVA",6764252,4716287,32],["BISON",9983028,16763715,31],["VIPER",3305808,12451638,30],["TUNDRA",12904191,3373021,30],["RAVEN",3223628,15479791,33],["ORBIT",13465583,2293502,42],["BLITZ",16627734,2173235,46],["CORAL",15353661,16764330,38],["GECKO",6016309,862517,41],["PRISMA",16774655,16731054,29],["KRALLENKÖNIG",2169649,16735e3,30],["GULD KORN GT",21181,16757778,43],["GULD KORN BÄR",21181,16757778,31]],wr=Qg.map(([n,t,e,i],s)=>{const r=s<2||s>=12&&s<24||s===28||s===29||s===31,o=Lp(n,s===1||s===3?-6:6,r?6:-6,t,e,s);return s>=4&&o.root.removeFromParent(),{...o,max:i,color:t,accent:e}}),xi=wr.slice(0,4),dh=document.createElement("canvas");dh.width=dh.height=128;const Ip=dh.getContext("2d"),ef=Ip.createRadialGradient(64,64,5,64,64,64);ef.addColorStop(0,"#000c");ef.addColorStop(.6,"#0008");ef.addColorStop(1,"#0000");Ip.fillStyle=ef;Ip.fillRect(0,0,128,128);const Dp=new pn({map:new Ji(dh),transparent:!0,depthWrite:!1});for(const n of[St,...wr.map(t=>t.root)]){const t=new te(new Un(n===St?1.4:5,n===St?1:6.4),Dp);t.rotation.x=-H/2,t.position.y=n===St?.022:.08,n.add(t)}function wc(n){Jg(0,0);for(const{arm:t,leg:e,knee:i,s}of Pp)e.position.x=s*(n?.31:.145),e.rotation.z=n?s*.38:0,e.rotation.x=n?-.75:0,i.rotation.x=n?1:0,t.rotation.x=n?-.84:0}function t3(n,t,e,i,s,r){const o=We(Gt,29+6*[0,1,3,2][n],0,-2.25),a=We(o),c=We(a,0,1.47,.53),l=16234291,h=2630187,f=6107166,d=new Le({color:e,roughness:.84,metalness:0}),u=(v,_,y,E,A,C,w,S)=>{const P=D(v,_,y,E,A,C,w,S,ki);return S===e&&(P.material=d),P};u(a,0,1.31,0,.84,.83,1.99,e),u(a,0,1.35,-.61,.85,.85,.91,e),u(a,0,1.56,0,.94,.46,.91,s),D(a,0,1.77,0,.72,.15,.62,f,me),u(c,0,.33,.28,.52,1.32,.66,e).rotation.x=.49,u(c,0,.85,.58,.47,.52,.67,e),u(c,0,.72,.84,.37,.38,.72,e).rotation.x=.48,u(c,0,.58,1.1,.39,.33,.34,n?15318999:5515808),u(c,0,.64,1,.415,.375,.095,f).rotation.x=.4,(n===1||n===2)&&(D(c,0,1.28,.92,.17,.73,.17,l,wd).rotation.x=.52);for(let v=0;v<8;v++){const _=n?[i,s,r,16777215,r,s,i,r][v]:i;u(c,0,.15+v*.114,-.12+v*.071,.29,.45,.21,_).rotation.x=.28,u(a,(v%3-1)*.063,1.48-v*.12,-1-v*.047,.23,.49,.25,_).rotation.x=.32}const m=[],x=[];for(const v of[-1,1]){D(c,v*.15,1.17,.49,.15,.33,.15,e,wd).rotation.z=-v*.18;for(let _=0;_<4;_++){const y=[i,s,r,J][_];n?(u(c,v*.16,.18+_*.22,-.06+_*.098,.19,.53,.31,y).rotation.x=.44,D(a,v*.399,1.46,-.57-_*.084,.045,.12,.12,y,me).rotation.x=.785):t==="Flocke"&&u(a,v*.378,1.4+_%2*.1,-.38-_*.13,.09,.15,.13,i)}u(c,v*.207,.907,.74,.087,.11,.11,vt),u(c,v*.227,.924,.782,.028,.032,.03,J),u(c,v*.166,1.155,.548,.067,.135,.041,13142390),u(c,v*.113,.61,1.231,.055,.06,.053,h);for(const _ of[-1,1]){const y=We(o,v*.245,1.35,_*.615),E=We(y,0,-.64,0);u(y,0,-.22,0,.31,.89,_<0?.46:.34,e),u(E,0,-.28,0,.155,.74,.18,e),u(E,0,-.49,0,.17,.25,.19,J),D(E,0,-.615,.035,.194,.17,.26,h,me),m.push({leg:y,shin:E,s:v,t:_})}if(n>=2){const _=We(a,v*.35,1.55,.28);for(let y=0;y<10;y++){const E=u(_,v*(.42+.157*y),.03*y,-.56+y*.085,.44,.17,1.55-y*.045,[i,s,r,J,s][y%5]);E.rotation.y=-v*(.12+y*.088)}u(_,v*.87,.17,.09,1.8,.33,.64,i).rotation.z=v*.16,ye(_),x.push({wing:_,s:v})}}ye(c),ye(a);const p=new te(new Un(2.2,3.2),Dp);p.rotation.x=-H/2,p.position.y=.065,o.add(p);let g=0;function M(v,_,y){g+=v*(y?6:3+_*9),p.visible=!y,a.position.y=y?.065*Math.sin(g):.06*_*Math.abs(Math.sin(g)),c.rotation.x=.075*Math.cos(g)*_;for(const{leg:E,shin:A,s:C,t:w}of m){const S=Math.sin(g)*C*w;E.rotation.x=y?.4:.52*_*S,A.rotation.x=y?.62:Math.max(0,Math.cos(g)*C*w)*_*.67}for(const{wing:E,s:A}of x)E.scale.x=y?1:.48,E.rotation.z=A*(y?.56*Math.sin(g):.3),E.rotation.y=A*(y?0:1.26)}return M(0,0,!1),{name:t,root:o,animate:M,head:c,home:o.position.clone(),yaw:0,radius:1.49,canFly:n>=2}}const Ub=[[0,"Karamell",12081961,4334377,15642195,16774352],[1,"Regenbogen",16775418,16721547,320506,16762402],[2,"Sternenwind",14281471,7823839,839660,16743111],[0,"Flocke",15656660,9071956,14591304,16777215],[0,"Mitternacht",2697280,1381925,7821720,13283839],[1,"Zuckerwatte",16750538,10367743,16775027,6750199],[1,"Meeresglanz",5237207,1334015,15547326,12975941],[1,"Sonnenfunke",16764230,16727334,16397749,7548415],[2,"Mondlicht",5849783,2748159,16735219,16770409],[2,"Morgenrot",16743796,16768563,15344782,9718781],[3,"Wolkenweiß",16776954,16107092,16772533,11460607],[3,"Gewitter",3290961,10520314,5676031,14011647],[3,"Koralle",16757147,11870296,16741972,16771714]],ph=Ub.map(([n,t,e,i,s,r],o)=>{const a=t3(n,t,e,i,s,r);return o>=3&&a.root.removeFromParent(),{...a,index:n,color:e,accent:i}}),Nb=[...ph.slice(0,3),ph[10]];Gt.add(ph[10].root);function V0(n,t,e,i){const s=new qt,r=We(s),o=We(s,0,2.88,0),a=We(s,.18,1.9,-3.56),c=(h,f,d,u,m,x,p=t)=>D(r,h,f,d,u,m,x,p,me);s.position.set(-29,0,-5),D(r,0,1.41,.4,2.04,1.93,3.8,t,ki),D(r,0,1.56,1,1.98,1.6,2.84,Be,ki),c(0,1.51,-1.96,.28,.33,3.42).rotation.x=.13,c(0,1.99,-3.48,.15,1.4,.58,e).rotation.x=-.25,c(0,1.64,-3,1.9,.12,.43,e),c(0,2.47,-.15,1.02,.37,1.92),c(0,2.66,0,.19,.52,.19,wt),c(0,1.66,2.29,.062,1.12,.08,wt).rotation.x=-.36,c(0,.84,1.81,.39,.2,.29,J);for(const h of[-1,1]){c(h*.67,1.57,1.98,.061,1.12,.08,wt).rotation.x=-.26,c(h*1.013,1.29,-.08,.054,.064,.24,ln),c(h*.514,2.46,-.57,.045,.24,.71,wt);for(let f=0;f<4;f++)c(h*.542,2.46,-.8+f*.15,.028,.19,.04,ln).rotation.x=.32;c(h*.92,1.69,-3,.12,.1,.24,h<0?16728116:3470483),c(h*.152,1.66,-3.39,.025,.13,.38,J).rotation.x=-.25,c(h*.92,.11,.31,.11,.16,3.14,wt),c(h*.92,.21,1.92,.11,.16,.51,wt).rotation.x=-.42;for(const f of[-1,1])c(h*.76,.45,.28+f*.83,.09,.91,.11,wt).rotation.z=h*.48;c(h*.946,1.42,.19,.09,1.08,1.24),c(h*.99,1.63,.19,.07,.56,.98,Be),c(h*1.01,1.14,.24,.055,.15,1.26,e),i===0?(c(h*1.08,1,-.38,.05,.54,.17,J),c(h*1.08,1,-.38,.05,.17,.54,J)):i===1?(c(h*1.13,.97,-.38,1.15,.12,.66,e).rotation.z=h*.28,D(r,h*1.33,1.19,-.4,.52,.56,1.8,t,ki)):(D(r,h*.93,.24,.36,.53,.52,3.44,e,ki),c(h*.51,2.42,-.45,.42,.48,1.68,wt))}for(let h=0;h<3+i;h++){const f=We(o);f.rotation.y=h*2*H/(3+i),D(f,1.56,0,0,3.09,.045,.18,vt),D(f,2.73,0,0,.066,.053,.188,J),D(f,3,0,0,.27,.055,.19,e)}for(let h=0;h<2;h++)D(a,0,0,0,.06,1.36,.1,vt).rotation.x=h*H/2;c(0,2.58,-3.35,.17,.12,.36,J).rotation.x=-.25,c(0,1.62,-1.43,.68,.26,.12,wt);for(const h of[-1,1])c(h*.22,1.62,-1.51,.19,.16,.08,16729648),c(h*.146,1.65,-2.62,.02,.16,.27,e).rotation.x=.13;ye(r);function l(h,f,d){o.rotation.y+=h*(d?33:5),a.rotation.x+=h*(d?53:8)}return{root:s,home:s.position.clone(),yaw:0,name:n,color:t,accent:e,index:4,canFly:!0,radius:3.72,animate:l}}const e3=[V0("Lifeguard",15348518,J,0),V0("Falke",2109264,3996916,1),V0("Seestern",16756001,1663660,2)],Ys=V0("Bundeswehr · Adler",5793855,2700073,1);Ys.root.position.set(-336,0,-300);Ys.yaw=Ys.root.rotation.y=H/2;Ys.home.copy(Ys.root.position);G0(Ys.root,1.05,1.56,-.22);Gt.add(Ys.root);const ys=[...Nb,e3[0],Ys,yn];Gt.add(ys[4].root);function Fb(n){const[t,e,i]=Qg[[12,14,18][n]];return Lp(t,6,6,e,i,[12,14,18][n])}function us(n){const t=n;return t.material=t.material.clone(),t.material.color}const nf=[us(Ne.children[0])],n3=[],zb=us(Ne.children[1]);for(const{arm:n,leg:t,knee:e}of Pp)nf.push(us(n.children[0]),us(n.children[1])),n3.push(us(t.children[1]),us(e.children[0]));for(const n of Ne.children.slice(2,5))n.visible=!1;D(Ne,0,.86,0,.43,.45,.44,16039054,me);D(Ne,0,.775,.222,.086,.016,.012,8731690,me);for(const n of[-1,1])D(Ne,n*.219,.844,0,.065,.114,.095,16039054,me),D(Ne,n*.092,.93,.221,.079,.016,.018,6831921,me).rotation.z=.085*n,D(Ne,n*.17,.326,-.158,.032,.5,.026,1518403,me);D(Ne,0,.308,-.175,.273,.236,.05,1321018,me);Dt(Ne,"MW",0,.31,-.207,.236,.087,H);const Up=[];function mh(n,t,e,i,s,r){const o=D(Ne,n,t,e,i,s,r,vt,me);return Up.push(us(o)),o}const Ob=mh(0,1.04,0,.47,.16,.48),Im=mh(0,.92,-.19,.47,.34,.17),Bb=[-1,1].map(n=>{D(Ne,n*.092,.86,.22,.043,.063,.023,vt,me),D(Ne,n*.087,.877,.234,.012,.014,.006,J);const t=mh(n*.275,.77,-.085,.14,.53,.18);t.rotation.z=n*.16;const e=mh(n*.204,.935,.111,.071,.18,.16),i=D(Ne,n*.25,.965,-.085,.15,.07,.19,ne,me);return{braid:t,bang:e,tie:i}}),i3=D(Ne,0,1.112,0,.521,.183,.522,ho,me),s3=D(Ne,0,1.054,.285,.526,.055,.26,ho,me),Ed=D(Ne,0,.615,-.117,.6,.24,.42,ho,me),kb=D(Ne,0,1.128,.261,.125,.076,.013,J,me),Hb=[-1,1].map(n=>D(Ne,n*.075,.457,.175,.017,.19,.02,J));nf.push(...[i3,s3,Ed].map(us));function Vb(n,t,e,i,s){r3.forEach((r,o)=>r.visible=e===4+o),o3.forEach((r,o)=>r.visible=s===3+o),nf.forEach(r=>r.setHex(i)),Up.forEach(r=>r.setHex(t)),n3.forEach(r=>r.setHex(s===2?i:2571349)),zb.setHex(s===1?i:s===2?J:ne),i3.visible=s3.visible=kb.visible=e===0,Ed.visible=s===1,Hb.forEach(r=>r.visible=Ed.visible),Im.scale.y=e===1?.73:.34,Im.position.y=e===1?.72:.92,Ob.scale.x=n?.5:.47;for(const{braid:r,bang:o,tie:a}of Bb)r.visible=a.visible=e===2,o.scale.y=e===1?.64:n?.36:.15,o.position.y=1.02-o.scale.y/2,o.position.x=Math.sign(o.position.x)*(n?.229:.205)}function Np(n,t,e,i,s){const r=Lp(n,t,e,i,J,s);return r.yaw=r.root.rotation.y=0,{...r,color:i,accent:J,max:38}}const Gb=Np("FLASH",450,-334,16738343,24),Zs=Np("Polizei",-39,-198,1205716,3),Ii=Np("Feuerwehr",-26,-198,15020075,2),es=6123848,Fi=3424305,ru=10851431;function G0(n,t,e,i){for(const s of[-1,1]){for(const[r,o,a]of[[0,.21,J],[.014,.125,vt]])D(n,s*(t+r),e,i,.025,o,.61,a),D(n,s*(t+r),e,i,.025,.61,o,a);[vt,15218990,16763689].forEach((r,o)=>D(n,s*t,e+.1-o*.1,i-.65,.035,.1,.45,r))}}function ou(n,t,e,i){const s=We(Gt,e,0,i),r=We(s),o=[];s.userData.army=!0,s.rotation.y=H/2;const a=n===0,c=n===2,l=a?.43:c?.61:.52,h=(u,m,x,p,g,M,v=es)=>D(r,u,m,x,p,g,M,v,me),f=a?2:c?2.12:1.55,d=a?1.38:c?1.23:1;for(const u of[-1,1]){for(const m of[-1,1]){const x=We(s,u*d,l,m*f);o.push(x);for(const[p,g,M,v]of[[0,2*l,.55,vt],[.29,l*1.35,.1,es],[.35,l*.61,.07,Fi]])D(x,u*p,0,0,g,M,g,v,is).rotation.z=H/2;if(!a)for(let p=0;p<14;p++){const g=p*H/7;D(x,0,l*Math.cos(g),l*Math.sin(g),.58,.075,.13,wt).rotation.x=g}ye(x)}if(h(u*.84,1,a?2.71:c?2.99:2.26,.39,.2,.13,16774333),h(u*.88,1,a?-2.71:c?-3:-2.26,.26,.17,.1,16725540),a){h(u*d,.5,0,.68,.86,4.7,vt);for(let m=-3;m<=3;m++)D(r,u*1.69,.49,m*.57,.53,.1,.53,es,is).rotation.z=H/2,D(r,u*1.76,.49,m*.57,.25,.08,.25,Fi,is).rotation.z=H/2;for(let m=-11;m<=11;m++)h(u*d,.092,m*.215,.76,.14,.145,wt);for(let m=-3;m<=3;m++)h(u*1.53,1.06,m*.68,.55,.44,.66,[Fi,es,ru,es][(m+3)%4])}else h(u*d,1.24,c?2.1:1.55,.65,.16,1.42,Fi),h(u*(d+.17),2.02,c?2.4:1.01,.22,.38,.2,vt),h(u*d,.75,0,.52,.15,1.52,wt)}if(a){h(0,1.02,0,2.85,.78,5.42),h(0,1.42,-.15,2.82,.38,4.42,Fi),h(0,1.96,-.24,2.48,.89,2.85).rotation.y=.02,D(r,0,2.48,-.64,1,.22,1,Fi,is),h(0,2.67,-.39,.51,.23,.27,Be),h(-.93,2.97,-1.34,.04,1.61,.04,vt);for(const[u,m,x,p]of[[2.55,.25,3.8,es],[1.51,.49,1.24,Fi],[4.26,.4,.6,Fi],[4.57,.26,.035,vt]])D(r,0,2,u,m,x,m,p,is).rotation.x=H/2;G0(r,1.275,1.99,0);for(let u=0;u<8;u++)h(0,1.435,-1.74-u*.11,1.8,.07,.07,vt)}else{const u=c?2.57:2.1,m=c?3:2.25;h(0,1.1,0,u,.83,2*m),h(0,.68,m,u+.2,.22,.18,vt),h(0,1.21,m,.99,.52,.11,vt);for(let M=-3;M<=3;M++)h(M*.137,1.21,m+.075,.065,.46,.05,es);const x=c?2.18:1.93,p=c?2:-.38,g=c?1.9:3.26;h(0,x,p,u-.19,c?1.25:.9,g,Be),h(0,x+(c?.68:.49),p,u,.2,g+.14);for(const M of[-1,1]){for(const v of[-1,0,1])h(M*(u/2-.07),x,p+v*(g/2-.06),.16,c?1.26:.96,.16);h(M*(u/2-.03),1.31,p,.14,.59,g-.25,Fi)}if(c){h(0,2.12,-1.03,2.68,1.85,3.85,es);for(let M=0;M<6;M++)h(0,2.19,-2.81+M*.71,2.75,1.79,.1,Fi);h(0,2.02,-2.99,2.19,1.67,.09,Fi),G0(r,1.36,2.18,-.34)}else D(r,0,1.62,-2.26,1.04,.39,1.04,vt,is).rotation.x=H/2,D(r,0,1.62,-2.47,.65,.08,.65,es,is).rotation.x=H/2,h(0,2.51,-.61,1.92,.1,2.25,wt),h(0,2.71,-.89,1.54,.35,1.41,ru),G0(r,1.1,1.25,.28)}return ye(r),{name:t,root:s,wheels:o,yaw:H/2,truck:a||c,r:l,radius:a||c?3.14:2.38,home:s.position.clone(),color:es,accent:ru,max:a?17:c?25:37}}const Wb=[ou(0,"Panzer",-306,-243),ou(1,"Geländewagen",-306,-255),ou(2,"Transport-LKW",-306,-231)];function Xb(){const n=new I(-114.2,0,-121.4),t=We(Gt,n.x,0,n.z),e=We(t);t.rotation.order="YXZ";const i=15741978,s=15662917,r=[],o=(c,l,h,f,d,u,m)=>D(e,c,l,h,f,d,u,m,me);o(0,.52,0,1.97,.41,5.02,vt),o(0,1.79,-.86,2.27,2.56,3.49,J),o(0,1.08,1.66,2.12,1.13,1.66,J),o(0,1.98,1.42,2.03,1.08,1.19,Be),o(0,2.54,1.35,2.13,.14,1.37,J),o(0,2.16,2.02,1.98,.76,.092,Be).rotation.x=-.24,o(0,1.56,2.27,2.06,.18,.63,i),o(0,.93,2.49,1.28,.58,.13,vt);for(let c=0;c<4;c++)o(0,.74+c*.12,2.565,1.13,.034,.02,ln);o(0,.52,2.5,2.15,.22,.21,i),o(0,3.087,-.86,1.2,.056,.38,i),o(0,3.087,-.86,.38,.056,1.2,i),Dt(e,"RETTUNG",0,2.8,.915,1.99,.36,0,"#cf281a"),Dt(e,"112",0,1.15,2.579,.54,.21,0,"#bd2111");for(const c of[-1,1]){o(c*1.143,1.2,-.84,.045,.58,3.45,i),o(c*1.143,2.88,-.84,.045,.118,3.45,i),o(c*1.166,.88,-.84,.04,.103,3.46,s),o(c*1.166,1.94,.27,.059,.67,.24,i),o(c*1.166,1.94,.27,.059,.24,.67,i),Dt(e,"112",c*1.168,2.03,-1.34,1.42,.61,c*H/2,"#ce2819"),Dt(e,"RETTUNGSDIENST",c*1.18,1.21,-.84,3.24,.447,c*H/2,"#cf2518"),o(c*1.07,1.23,1.64,.046,.44,1.52,i),o(c*1.016,2,1.02,.087,1,.17,J),o(c*1.063,1.941,2.05,.11,1.1,.117,J).rotation.x=-.25,o(c*1.18,1.97,1.98,.32,.307,.185,vt),o(c*.837,1.166,2.49,.348,.24,.08,16775389),o(c*.533,1.84,-2.62,1.03,2.15,.062,J),o(c*.533,2.21,-2.661,.813,.749,.041,Be),o(c*.996,.894,-2.702,.17,.48,.046,i),o(c*.531,1.53,-2.673,1.029,.365,.058,i),Dt(e,"112",c*.531,1.53,-2.71,.69,.27,H,"#c82215");for(let f=0;f<4;f++)o(c*.52,.641+f*.18,-2.673,.864,.176,.045,f%2?i:s).rotation.z=c*.26;const l=D(t,c*.68,2.703,1.5,.702,.3,.422,2255850,me);l.name=c===1?"right":"left",l.material=new pn({color:1653180});const h=D(t,c*.886,2.9,-2.603,.373,.21,.128,2255850,me);h.material=l.material;for(const f of[-1.62,1.67]){const d=We(t,c*1.027,.466,f);r.push(d);for(const[u,m,x,p]of[[0,.362,.932,vt],[.19,.052,.597,ln],[.22,.058,.241,wt]])D(d,c*u,0,0,x,m,x,p,is).rotation.z=H/2;for(let u=0;u<6;u++)D(d,c*.223,.21*Math.cos(u*H/3),.21*Math.sin(u*H/3),.031,.078,.078,vt,me);ye(d)}}ye(e);const a=new te(new Un(5.3,7),Dp);return a.rotation.x=-H/2,a.position.y=.044,t.add(a),{root:t,home:n,yaw:0,wheels:r,truck:!1,r:.466,radius:2.44,max:36,color:J,accent:i,name:"Rettungswagen"}}const bo=Xb(),Er=[Gb,Zs,Ii,...Wb,bo];for(const n of[Ii,Zs]){const t=n.root,e=n===Ii;if(e){D(t,0,1.72,-.67,2.1,1.95,2.96,13182504);for(const i of[-1,1]){D(t,i*1.06,1.7,-.7,.06,1.46,2.44,ln);for(let s=0;s<7;s++)D(t,i*1.1,1.1+s*.2,-.7,.04,.034,2.4,wt);D(t,i*.4,2.8,-.25,.1,.1,3.8,J)}for(let i=0;i<11;i++)D(t,0,2.8,-2+i*.34,.8,.08,.08,J);D(t,0,1.77,1.26,2,1.62,1.03,15546927),D(t,0,2.05,1.8,1.9,.8,.08,Be)}for(const i of[-1,1]){D(t,i*1.12,1,0,.05,.38,3.7,e?16771584:J),Dt(t,e?"112":"POLIZEI",i*1.16,1.05,0,1.76,.36,i*H/2);const s=D(t,i*.58,e?2.83:1.88,e?1.26:0,.74,.3,.44,2255850);s.name=i===1?"right":"left",s.material=new pn({color:2112175})}}const Fp=We(Gt),Qr=new Map,au=new bs,Dm=new Po(1,1,1,1,.13);function cu(n,t,e,i,s,r){const o=wr[n].root;o.updateMatrixWorld(!0);const a=new Me().makeRotationY(s).scale(new I(r,r,r)).setPosition(t,e,i).multiply(o.matrixWorld.clone().invert());o.traverseVisible(c=>{if(!(c instanceof te)||c.material.map||!c.material.color)return;const l=c.geometry===me?Dm:c.geometry;Qr.has(l)||Qr.set(l,[]);const h=a.clone().multiply(c.matrixWorld);for(let f=0;f<(c instanceof Mi?c.count:1);f++){const d=new Me;c instanceof Mi&&c.getMatrixAt(f,d);const u=h.clone().multiply(d),m=l===Dm&&new I().setFromMatrixScale(u).length()<.58;m&&!Qr.has(au)&&Qr.set(au,[]),Qr.get(m?au:l).push([u,c.material.color])}})}let qb=0;for(const n of[-1,1])for(let t=-2;t<=2;t++)(n<0||Math.abs(t)===2)&&cu([2,4,28,9,6,5,7,29,8,11][qb++],n*13.35,20.23,t*4.65,-n*1.35,.68),cu(15+t+(n>0?5:0),t*4.5,20.25,n*13.5,n>0?H:0,.56),cu([3,24,10,25,26][t+2],t*4.5,22.7,n*16.65,(n>0?H:0)+.25,.56);const Yb=new Le({roughness:.29,metalness:.28});for(const[n,t]of Qr){const e=new Mi(n,Yb,t.length);t.forEach(([i,s],r)=>{e.setMatrixAt(r,i),e.setColorAt(r,s)}),Fp.add(e)}Qr.clear();function Zb(n){Fp.visible=Math.hypot(n.x,n.z)<85&&(n.y>6||Math.hypot(n.x,n.z)>25)}Fp.visible=!1;const r3=Array.from({length:10},()=>We(Ne)),o3=Array.from({length:10},()=>We(Ne));function Xi(n,t,e,i,s,r,o,a=0){const c=D(r3[n],t,e,i,s,r,o,vt,ki);Up.push(us(c)),c.rotation.z=a}Xi(0,0,1.22,-.09,.36,.33,.36);Xi(1,0,1.09,-.29,.21,.23,.22);Xi(1,0,.81,-.32,.19,.59,.19,-.22);for(let n=0;n<7;n++){const t=n*H/6;Xi(2,.258*Math.cos(t),.97+.19*Math.sin(t),.01,.22,.21,.49),Xi(3,0,1.15,-.21+n*.07,.134,.21+.08*Math.sin(t),.14),Xi(4,.26+.058*Math.sin(n*2),1-n*.081,.05,.15,.16,.17)}Xi(5,-.05,1.06,.165,.54,.2,.24,.31);for(const n of[-1,1]){Xi(6,n*.23,1.145,-.05,.26,.27,.25),Xi(7,n*.231,.869,0,.143,.54,.44);for(let t=0;t<4;t++)Xi(8,n*(.055+.06*t),1.1,.08,.113,.28-t*.026,.37,-n*.145*t);for(let t=0;t<5;t++)Xi(9,n*(.225+.032*Math.sin(2*t)),.96-.098*t,-.045,.168,.22,.33)}function dn(n,t,e,i,s,r,o,a,c=0){const l=D(o3[n],t,e,i,s,r,o,a??J,me);a===void 0&&nf.push(us(l)),l.rotation.z=c}for(let n=0;n<10;n++)dn(n,0,.343,0,.548,.645,.362);for(const n of[-1,1])dn(0,n*.188,.38,.187,.12,.58,.04,vt),dn(1,n*.112,.56,.206,.07,.29,.042,J,-n*.9),dn(2,n*.185,.445,.203,.13,.43,.048,16763682),dn(3,n*.263,.563,0,.245,.21,.448,wt,-n*.28),dn(4,n*.15,.36,.197,.16,.17,.04,9659191),dn(5,n*.16,.28,.198,.085,.61,.038,J),dn(6,n*.13,.5,.195,.11,.44,.037,vt),dn(7,n*.13,.53,.2,.1,.41,.035,1582137,-n*.54),dn(8,n*.218,.06,.02,.22,.39,.39,void 0,n*.26),dn(9,n*.16,.48,.2,.27,.12,.05,ne,n*.48);dn(0,0,.36,.21,.034,.6,.03,ln);dn(1,0,.035,0,.59,.21,.392);dn(2,0,.22,.211,.56,.09,.04,J);dn(3,0,.4,.195,.27,.28,.055,3988974,.785);dn(4,0,.649,0,.63,.128,.47,14042155);dn(5,0,.14,.22,.557,.085,.03,vt);dn(6,0,.253,.22,.42,.31,.045,2505043);dn(7,0,.56,.224,.082,.23,.04,16725044);dn(8,0,.203,0,.579,.088,.4,16764744);dn(9,0,.685,0,.6,.096,.43,1651785);const a3=["auto","v8","marine","rotor","pony","whinny","f1"],sf=new Map;let Zn,Hs=0,Td="city",Ad="";const gh=document.getElementById("sound");function rf(){const n=document.hidden||!document.getElementById("portal").hidden,t=Td+Hs+n;if(Ad!==t){Ad=t;for(const[e,i]of sf){const s=!n&&Hs===0&&Td===e?.53:0;i.gain.gain.setTargetAtTime(s,i.gain.context.currentTime,e==="skid"||Hs!==0||n?.035:.48)}}}async function $b(n,t){const e=await fetch("./audio/"+t+".mp3");if(!e.ok)throw Error(t);const i=await n.decodeAudioData(await e.arrayBuffer()),s=n.createBufferSource(),r=n.createGain();r.gain.value=0,s.buffer=i,s.loop=!0,s.connect(r).connect(n.destination),t!=="whinny"&&s.start(),sf.set(t,{source:s,gain:r}),Ad="",rf()}function c3(){if(!window.AudioContext){gh.hidden=!0;return}if(!Zn){const n=Zn=new AudioContext;for(const t of["city","skid","metal","ride",...a3])$b(n,t).catch(()=>{gh.title="Ton konnte nicht vollständig geladen werden"})}Zn.resume().catch(()=>{})}document.addEventListener("visibilitychange",()=>{document.hidden?Zn?.suspend():Zn&&Hs!==2&&Zn.resume().catch(()=>{}),rf()});function jb(n,t,e){rf();const i=sf.get("skid");if(!i)return;const s=i.gain.context.currentTime;i.gain.gain.setTargetAtTime(Hs===2||e||document.hidden?0:t*.65,s,.055),i.source.playbackRate.setTargetAtTime(.87+.25*t,s,.08)}let ra;function Kb(n,t,e){if(t&&!ra){const s=n.createGain(),r=n.createOscillator(),o=n.createGain(),a=n.createBiquadFilter(),c=n.createBufferSource(),l=n.createBuffer(1,n.sampleRate,n.sampleRate),h=l.getChannelData(0);for(let f=0;f<h.length;f++)h[f]=Math.random()*2-1;s.gain.value=0,o.gain.value=.049,c.buffer=l,c.loop=!0,c.connect(a).connect(s),r.connect(o).connect(s),s.connect(n.destination),c.start(),r.start(),ra={gain:s,filter:a,whine:r}}if(!ra)return;const i=n.currentTime;ra.gain.gain.setTargetAtTime(t?.23:0,i,.09),ra.whine.frequency.setTargetAtTime(175+e*9,i,.17),ra.filter.frequency.setTargetAtTime(340+e*27,i,.18)}let Um=0;function Jb(n,t,e,i){if(!Zn)return;const s=Zn.currentTime;Kb(Zn,n==="jet"&&Hs!==2&&!e&&!document.hidden,Math.abs(t));for(const r of a3){const o=sf.get(r);if(!o)continue;const a=Hs!==2&&!e&&!document.hidden;if(r==="whinny"){if(a&&i&&s>Um){Um=s+12+Math.random()*22;const l=Zn.createBufferSource();l.buffer=o.source.buffer,l.connect(o.gain),l.start()}o.gain.gain.setTargetAtTime(a&&i?.34:0,s,.08);continue}const c=r==="pony"?.52+Math.abs(t)*.062:r==="rotor"?1:.66+Math.min(.94,Math.abs(t)/(r==="f1"?48:33));o.source.playbackRate.setTargetAtTime(c,s,.15),o.gain.gain.setTargetAtTime(a&&n===r&&(r!=="pony"||Math.abs(t)>.45)?.41:0,s,.08)}}const xh=document.getElementById("radio");gh.onclick=()=>xh.hidden=!xh.hidden;["1 · City-Action","2 · Offroad-Metal","3 · Reitmusik","Nur Effekte","Ton aus"].forEach((n,t)=>{const e=document.createElement("button");e.textContent=n,xh.append(e),e.onclick=()=>{Hs=t<3?0:t-2,t<3&&(Td=["city","metal","ride"][t]),xh.hidden=!0,gh.textContent=t<3?"♫ Radio "+(t+1):n,c3(),rf()}});let pc;function l3(n){if(!Zn)return;if(n&&!pc){const e=Zn.createOscillator(),i=Zn.createGain();i.gain.value=0,e.type="triangle",e.connect(i).connect(Zn.destination),e.start(),pc={tone:e,level:i}}if(!pc)return;const t=Zn.currentTime;pc.tone.frequency.value=Math.floor(t*2)%2?440:585,pc.level.gain.setTargetAtTime(n&&!document.hidden&&Hs!==2?.18:0,t,.03)}const ds=n=>document.getElementById(n),qa=document.createElement("div");qa.id="response";qa.innerHTML='<div id="dispatch"></div><button id="beacon">Blaulicht</button><button id="horn">Martinshorn</button><button id="help"></button>';ds("roadHud").append(qa);qa.hidden=!0;const Cr=new qt,Tr=new qt,Us=new qt,fr=new qt;Gt.add(Cr,fr);Cr.add(Tr,Us);D(Tr,0,.7,0,4,1.1,2,15905059);D(Tr,.36,1.52,0,2.1,.8,1.78,3490659);D(Tr,-1.62,1.56,0,1.14,.12,2,16748050).rotation.z=.88;for(const n of[-1,1])for(const t of[-1,1])D(Tr,n*1.35,.46,t*.98,.75,.75,.3,1185830,new en(.5,.5,1,14).rotateX(Math.PI/2));for(let n=0;n<5;n++)D(Tr,n*1.8-3.6,.6,2,.75,1.2,.75,16737587,new Gn(.5,1,10)),D(Tr,n*1.8-3.6,.52,2,.47,.21,.47,16777215);for(let n=0;n<17;n++){const t=D(Us,Math.sin(n*8)*3,0,Math.cos(n*23)*1.5,1.7,1,1.7,16748312,new Gn(.65,1,7));t.material=new pn({color:[16736294,16756244,16768312][n%3]})}for(let n=0;n<40;n++)D(fr,0,0,0,.38,.38,.38,n%3?3788031:11534335,new Bh(.5));const of=new qt;Cr.add(of);D(of,0,8,0,2,3,2,16760118,new Gn(.5,1,8).rotateZ(Math.PI));for(let n=0;n<4;n++)Dt(of,"EINSATZ",Math.sin(n*Math.PI/2)*1.6,10,Math.cos(n*Math.PI/2)*1.6,5.6,1,n*Math.PI/2);let pa,vr=!1,Mr=!1,Ma=!1,la=0,Hc=!1;const ul=Cr.position;function Qb(){return Cr.visible?[ul.x,ul.z]:void 0}function zp(){Cr.visible=fr.visible=!1,qa.hidden=!0,pa=void 0,vr=Mr=Ma=Hc=!1,la=0,l3(!1);for(const n of[Ii,Zs,bo])h3(n,!1)}function h3(n,t){for(const e of["left","right"]){const i=n.root.getObjectByName(e);i.material.color.setHex(t&&performance.now()%440<220==(e==="left")?6486783:1653180),i.scale.y=t?.46:.3}}zp();function t6(n){zp(),pa=n,vr=!0,Cr.visible=!0;const[t,e]=[[-125,-150],[75,-270],[-175,-350],[125,-430],[25,-110],[175,-550]][Math.floor(Math.random()*6)];ul.set(t,0,e-5),Us.visible=n===Ii,Tr.visible=!Us.visible}ds("beacon").onclick=()=>vr=!vr;ds("horn").onclick=()=>Mr=!Mr;ds("help").onclick=()=>{Hc||(Ma=!0)};function e6(n,t){const e=n===Ii||n===Zs||n===bo;qa.hidden=!e||t,l3(e&&Mr&&!t);for(const i of[Ii,Zs,bo])h3(i,i===n&&vr);ds("beacon").classList.toggle("on",vr),ds("horn").classList.toggle("on",Mr),e||(vr=Mr=!1,Ma=!1,fr.visible=!1)}function n6(n,t,e){if(t===bo){ds("help").hidden=!0,ds("dispatch").textContent="Rettungsdienst · 112";return}if(!pa&&t!==Ii&&t!==Zs)return;const i=performance.now()/1e3;fr.visible=!1;const s=ds("dispatch"),r=ds("help");if(r.hidden=!0,s.textContent=Hc?"Einsatz geschafft!":pa?"Anderes Einsatzfahrzeug benötigt":"Freie Fahrt · Aufträge in der Leitstelle",!pa||Hc||(of.position.y=Math.sin(i*3)*.65,Us.children.forEach((d,u)=>{d.scale.y=(4+2*Math.sin(u+i*6))*(1-la),d.position.y=d.scale.y/2}),t!==pa))return;const o=t.root.position,a=ul.x-o.x,c=ul.z-o.z,l=Math.hypot(a,c),h=["↑","↖","←","↙","↓","↘","→","↗"][he.euclideanModulo(Math.round((Math.atan2(a,c)-t.yaw)*4/Math.PI),8)],f=Us.visible?"Brand":"Unfall";if(s.textContent=f+" · "+h+" "+Math.round(l)+" m"+(l<19?" · Anhalten":""),l>=19||Math.abs(e)>1){Ma=!1;return}r.hidden=!1,r.textContent=Ma?Math.floor(la*100)+" %":Us.visible?"Wasser marsch!":"Unfallhilfe",Ma&&(s.textContent=Us.visible?"Lösche Brand …":"Sichere Unfallstelle …",la=Math.min(1,la+n/3),Us.visible&&(fr.visible=!0,fr.children.forEach((d,u)=>{const m=(i*1.72+u/40)%1;d.position.set(o.x+a*m,2.9+m*7-m*m*9,o.z+c*m+m*.36*Math.sin(16*i+u))})),la>=1&&(Hc=!0,Cr.visible=fr.visible=!1,r.hidden=!0,vr=Mr=!1,s.textContent="Einsatz geschafft!"))}function i6(n){return Mr&&(n===Ii||n===Zs||n===bo)}const f3='meta[name="game-version"]',dl=document.querySelector(f3).content,Vc=document.querySelector("#checkUpdate"),u3=document.querySelector("#updateNotice"),Nm=document.querySelector("#updateText"),_h=document.querySelector("#installUpdate"),vh=document.querySelector("#later");Vc.textContent=dl+" · Nach Updates suchen";let W0="",d3="",X0=0;const ya=new URL(location.href),p3=ya.searchParams.get("mwUpdate");p3&&(ya.searchParams.delete("mwUpdate"),history.replaceState(history.state,"",ya));function Ec(n,t=!1){if(Nm.textContent=n,n.includes("Monster Wheels")){const e=new Image;e.src="./monster-wheels.webp",e.alt="Monster Wheels",e.className="wordmark";const[i,s]=n.split("Monster Wheels");Nm.replaceChildren(i,e,s)}u3.hidden=!1,_h.hidden=!t,vh.textContent=t?"Später":"OK"}p3===dl&&Ec("Update installiert · Monster Wheels "+dl);function s6(n){if(!/^\d+\.\d+\.\d+$/.test(n))return!1;const t=n.split(".").map(Number),e=dl.split(".").map(Number);return(t[0]-e[0]||t[1]-e[1]||t[2]-e[2])>0}async function Io(n=!1,t=!1){if(Vc.disabled||!n&&(document.hidden||Date.now()-X0<3e4))return;X0=Date.now(),Vc.disabled=_h.disabled=vh.disabled=!0,n&&Ec(t?"Update wird vorbereitet …":"Suche nach Updates …");const e=new AbortController,i=setTimeout(()=>e.abort(),9e3);try{const s=new URL("./index.html",ya);s.searchParams.set("check",String(X0));const r=await fetch(s,{cache:"no-store",signal:e.signal});if(!r.ok)throw Error();const o=new DOMParser().parseFromString(await r.text(),"text/html"),a=o.querySelector(f3)?.content;if(!a||!/^\d+\.\d+\.\d+$/.test(a))throw Error();if(!s6(a)){n&&Ec("Monster Wheels "+dl+" ist aktuell.");return}if(t&&a===W0){const c=Array.from(o.querySelectorAll("script[type=module][src],link[rel=stylesheet]"));if(!c.length)throw Error();await Promise.all(c.map(async l=>{const h=new URL(l.getAttribute("src")||l.getAttribute("href"),s);if(h.origin!==location.origin)throw Error();const f=await fetch(h,{signal:e.signal});if(!f.ok||f.headers.get("content-type")?.includes("text/html"))throw Error();await f.arrayBuffer()})),ya.searchParams.set("mwUpdate",a),location.replace(ya.href);return}W0=a,(n||a!==d3)&&Ec("Update "+a+" verfügbar. Beim Installieren startet das Spiel neu.",!0)}catch{n&&Ec("Update gerade nicht erreichbar. Du kannst weiterspielen und es später erneut versuchen.",!!W0)}finally{clearTimeout(i),Vc.disabled=_h.disabled=vh.disabled=!1}}vh.onclick=()=>{u3.hidden=!0,d3=W0};Vc.onclick=()=>Io(!0);_h.onclick=()=>Io(!0,!0);window.addEventListener("online",()=>{X0=0,Io()});document.addEventListener("visibilitychange",()=>Io());window.addEventListener("pageshow",()=>Io());setInterval(()=>Io(),6e4);Io();const pl=1800,Ya=new an,ml=new kn(new Float32Array(pl*12),3).setUsage(bl),Sa=new kn(new Float32Array(pl*16),4).setUsage(bl);Ya.setAttribute("position",ml);Ya.setAttribute("color",Sa);const m3=[];for(let n=0;n<pl*4;n+=4)m3.push(n,n+1,n+2,n+1,n+2,n+3);Ya.setIndex(m3);Ya.setDrawRange(0,0);const g3=new te(Ya,new pn({vertexColors:!0,transparent:!0,side:Ln,depthWrite:!1}));g3.frustumCulled=!1;Gt.add(g3);let lu=0,q0=0;const hu=[new I,new I];let ha=!1,ba=0;function Fa(){ba=0,ha=!1}function r6(n,t,e,i){if(!i||e<6)return Fa(),0;const s=he.smoothstep(e,7,23)*t;return ba=he.damp(ba,s,s===0?9:6,n),ba*.31}function o6(n,t,e){const i=Math.abs(ba);if(i<.12){ha=!1;return}const s=Math.cos(t),r=Math.sin(t);ha&&Math.hypot(hu[0].x-n.x,hu[0].z-n.z)>6&&(ha=!1);for(let o=0;o<2;o++){const a=e[o*2].position,c=n.x+s*a.x+r*a.z,l=n.z-r*a.x+s*a.z,h=hu[o];if(ha){const f=Math.hypot(c-h.x,l-h.z);if(f<.16)continue;const d=.16*(l-h.z)/f,u=.16*(h.x-c)/f,m=lu*4;for(let x=0;x<4;x++){const p=x%2?1:-1;ml.setXYZ(m+x,(x<2?h.x:c)+p*d,.048,(x<2?h.z:l)+p*u),Sa.setXYZW(m+x,.009,.009,.012,.12+i*.65)}lu=(lu+1)%pl,q0=Math.min(q0+1,pl),Ya.setDrawRange(0,q0*6),ml.needsUpdate=Sa.needsUpdate=!0}h.set(c,0,l)}ha=!0}function a6(n,t){let e=0;for(let i=0;i<q0*4;i+=4){if(!Sa.getW(i))continue;const s=ml.getX(i)-n,r=ml.getZ(i)-t;if(!(s*s+r*r>10.24)){for(let o=0;o<4;o++)Sa.setW(i+o,0);e++}}return e&&(Sa.needsUpdate=!0),e}const c6=new Cn(1,14,10),fu=new Gn(1,1,6);function Ke(n,t,e,i,s,r,o,a,c=c6){return D(n,t,e,i,s,r,o,a,c)}const Gc=1316377,Fm=16772308;function l6(n,t){const e=new qt,i=new qt,s=new qt;e.add(i),i.add(s),Gt.add(e);const r=n?[7439507,9018020,5399410][t%3]:[12482880,10310697,12814670][t%3],o=n?13292759:13736543,a=[];if(Ke(i,0,.53,0,.52,.52,n?1.18:.82,r),Ke(i,0,.39,.2,.48,.38,.72,o),n){Ke(i,0,.43,-.82,.35,.32,.78,r),Ke(i,0,.78,.62,.44,.61,.45,r).rotation.x=.36;for(let l=0;l<12;l++){const h=l*2.4;Ke(i,.43*Math.sin(h),.53+.47*Math.cos(h),.55*Math.cos(l*4),.081,.065,.115,5399665)}}s.position.set(0,n?1.12:.94,.77),Ke(s,0,0,0,.42,.4,.46,r),Ke(s,0,-.08,.32,.36,.28,.3,n?o:8406819);for(const l of[-1,1]){if(!n)Ke(s,.26*l,.33,-.12,.112,.14,.08,5648412),Ke(s,.26*l,.35,-.06,.072,.089,.036,14850938),Ke(s,.12*l,-.04,.595,.05,.038,.03,Gc);else{Ke(s,.125*l,-.093,.51,.167,.137,.135,Fm);for(let h=0;h<3;h++)Ke(s,.31*l,-.08-h*.046,.58,.24,.009,.012,Fm).rotation.z=l*(.18-h*.18)}Ke(s,.296*l,.092,.298,.078,.082,.077,Gc),Ke(s,.299*l,.12,.362,.024,.024,.019,16777215);for(const h of[-1,1]){const f=n?Ke(e,l*(h===1?.59:.17),.16,h===1?.22:-1.55,.18,.09,.46,r):Ke(e,l*.305,.245,h*.48,.139,.275,.14,6501400);f.rotation.y=l*(n?-.55:.04),a.push(f)}}n&&Ke(s,0,.013,.62,.092,.066,.059,Gc),ye(s),ye(i);const c=(n?1.07:.96)*(t%4===2?.76:1);return e.scale.setScalar(c),{group:e,body:i,head:s,limbs:a,seal:n}}function x3(){const n=new qt,t=new qt;Gt.add(n),n.add(t),t.position.z=-1.24;const e=3362665;Ke(n,0,0,.15,.61,.62,2.1,e),Ke(n,0,-.23,.42,.57,.45,1.81,13885664),Ke(n,0,.88,-.15,.12,1.25,.55,e,fu).rotation.x=-.33,Ke(t,0,0,-.63,.32,.33,1.18,e);for(const i of[-1,1]){Ke(t,0,i*.31,-1.62,.105,1.32,.37,e,fu).rotation.x=i>0?-.56:H+.56,Ke(n,i*.83,.04,.16,.24,1.63,.51,e,fu).rotation.z=-i*1.35,Ke(n,i*.362,.125,1.72,.071,.071,.086,Gc);for(let s=0;s<3;s++)Ke(n,i*.543,.04,.84+s*.125,.034,.21,.023,Gc)}return ye(n),ye(t),{g:n,tail:t}}const Op=(n,t)=>new I(zs.x+t*Math.sin(n),0,zs.z+t*Math.cos(n));function h6(n,t){for(let e=0;e<160;e++){const i=n+(e%2?1:-1)*Math.ceil(e/2)*.003;let s=!0;for(let r=0;r<200;r++){const o=r*H/100,a=i+.009*Math.sin(o),c=(t+14)*.5*Re(Math.cos(o)*1.24,-1,1)+(t-14)*.5;if(c<0)continue;const l=Op(a,Sr(a)+c);if(l.z>894||Gi(l.x,l.z,1.2,1.1)){s=!1;break}}if(s)return i}return n}const f6=[3.09,3.24,2.82,3.48,2.31,2.08,1.41,1.29,.19,-.24,-1.1,-1.24,-2.05,-2.24].map((n,t)=>{const e=h6(n,t<4?5:21);return{...l6(t%2===1,t),angle:e,limit:t<4?5:21}}),u6=Array.from({length:6},x3),d6=Array.from({length:6},x3);function zm(n,t){const e=t*(.048+n*.002)+n*1.08+H;return Op(e,Sr(e)*(.79+.073*Math.sin(3*e+n)))}let uu=0,du=0;function _3(n,t){const e=Math.hypot(t.x-120,t.z-529)<90;u6.forEach(({g:s,tail:r},o)=>{if(s.visible=e,!e)return;const a=n*.22+o*2.09,c=o%2?1:-1,l=o>=4,h=l?9:2.52,f=l?10:11.6;s.scale.setScalar(.52+.06*(o%2)),s.position.set(120+(l?0:c*8.95)+h*Math.sin(a),(l?8.42:o<2?3.18:5.27)+.32*Math.sin(a*2),529+f*Math.cos(a)),s.rotation.y=Math.atan2(h*Math.cos(a),-f*Math.sin(a)),r.rotation.y=.4*Math.sin(n*5+o)});const i=t.z>246;f6.forEach(({group:s,head:r,body:o,limbs:a,seal:c,angle:l,limit:h},f)=>{if(!i){s.visible=!1;return}const d=n*(.104+.006*(f%4))+f*1.87,u=Re(Math.cos(d)*1.24,-1,1),m=(h+14)*.5*u+(h-14)*.5,x=l+.009*Math.sin(d),p=Op(x,Sr(x)+m);s.visible=p.distanceToSquared(t)<155**2,s.position.copy(p),s.rotation.y=l+Math.atan2(.115*Math.cos(d),-Math.sin(d));const g=he.smoothstep(-m,0,2.5),M=n*(c?4:8)+f,v=1-he.smoothstep(Math.abs(u),.9,1);s.position.y=g*(-.61+.048*Math.sin(n*3+f))+(c?-.085:.024)*(1-g)+v*.039*Math.sin(M),r.rotation.y=.27*Math.sin(n*1.48+f),r.rotation.x=(c?-.15:.24)+.17*Math.sin(n*1.84+f),o.rotation.x=c?.1*Math.sin(M)*v:0,a.forEach((_,y)=>{_.rotation.x=v*(y===0||y===3?1:-1)*.52*Math.sin(M),c&&(_.rotation.y=(y<2?1:-1)*(.51+.32*Math.sin(M)))})}),i&&n>uu+2&&(du=(du+1+Math.floor(Math.random()*5))%6,uu=n+3+Math.random()*7),d6.forEach(({g:s,tail:r},o)=>{if(!i){s.visible=!1;return}const a=zm(o,n),c=zm(o,n+.05).sub(a);s.visible=a.distanceToSquared(t)<210**2,s.position.copy(a),s.position.y=-.19+.105*Math.sin(n*2+o),s.rotation.y=Math.atan2(c.x,c.z);const l=Re((n-uu)/1.7,0,1);s.rotation.x=0,o===du&&l>0&&l<1&&(s.position.y+=18*l*(1-l),s.rotation.x=.93*(2*l-1)*Math.min(1,12*l,12*(1-l))),r.rotation.y=.44*Math.sin(n*5+o),s.rotation.z=.07*Math.cos(n*3+o)})}const ss=new Mi(new El(1),new Le({color:16777215}),120);Gt.add(ss);ss.frustumCulled=!1;ss.count=0;const sr=[],E0=new Xe;let Om=0;function p6(n,t,e){const i=Math.min(.09,n-Om);if(Om=n,t&&Math.abs(e)>2){t.root.updateMatrixWorld(!0);for(const s of t.wheels){const r=s.getWorldPosition(new I);if(vo(r.x,r.z)<.055||t.root.position.y>Jt(r.x,r.z)+1.2)continue;r.y=Jt(r.x,r.z)+.32;const o=Math.sign(s.position.x);for(let a=0;a<Math.ceil(i*46)&&sr.length<120;a++){const c=new I(o*(1+Math.random()*4),1.2+Math.random()*Math.min(5,Math.abs(e)*.35),-e*(.08+Math.random()*.24)).applyQuaternion(t.root.quaternion);sr.push({p:r.clone(),v:c,age:0,blue:W2(r.x,r.z),size:.045+Math.random()*.115})}}}for(let s=sr.length-1;s>=0;s--){const r=sr[s];r.age+=i,r.v.y-=16*i,r.p.addScaledVector(r.v,i),(r.age>.83||r.p.y<Jt(r.p.x,r.p.z))&&sr.splice(s,1)}sr.forEach((s,r)=>{E0.position.copy(s.p),E0.scale.set(s.size,s.size*1.32,s.size),E0.updateMatrix(),ss.setMatrixAt(r,E0.matrix),ss.setColorAt(r,new Vt(s.blue?8775423:6829591))}),ss.instanceColor&&(ss.instanceColor.needsUpdate=!0),ss.count=sr.length,ss.visible=!!sr.length,ss.instanceMatrix.needsUpdate=!0}const fo=Array.from({length:144},(n,t)=>new ot(t%9*50-200,Math.floor(t/9)*40-630)),Mh=fo.map((n,t)=>[t-9,t+9,t-1,t+1].filter(e=>fo[e]&&fo[e].distanceTo(n)<=50)),Bm=new Map,Rd=new Map;let yh=0;const Cd=(n,t)=>n*144+t;function m6(){const n=Mh.map(i=>i.slice()),t=[0],e=[];for(;t.length;){const i=t[t.length-1],s=t[t.length-2],r=n[i];if(!r.length){e.push(t.pop());continue}const o=r.indexOf(i+i-s),a=r.findIndex(c=>c!==s);t.push(r.splice(Math.max(0,o>=0?o:a),1)[0])}return e.pop(),e}const ro=m6();function km(n,t){const e=fo[t].clone().sub(fo[n]).normalize();return{dir:e,side:new ot(-e.y,e.x).multiplyScalar(2.85)}}function v3(n,t,e){const i=km(n,t),s=km(t,e),r=fo[t],o=fo[n].clone().add(i.side).addScaledVector(i.dir,9),a=r.clone().add(i.side).addScaledVector(i.dir,-9),c=r.clone().add(s.side).addScaledVector(s.dir,9),l=new np(a,a.clone().addScaledVector(i.dir,5),c.clone().addScaledVector(s.dir,-5),c);l.arcLengthDivisions=16;const h=a.distanceTo(o);return{start:o,dir:i.dir,turn:l,road:h,length:h+l.getLength()}}const Sh=[];function M3(n,t){let e=1/0,i=n;for(const s of Mh[t]){if(s===n)continue;const r=Cd(t,s),a=Sh.filter(c=>c.a===t&&c.b===s||c.b===t&&c.c===s).length*6+Math.max(0,8-(yh-(Bm.get(r)??-10)))+Math.random()*3+(Rd.get(r)??0)*.24;a<e&&(e=a,i=s)}return Bm.set(Cd(t,i),yh),i}function g6(n,t,e){const i=e>=24?(e-24)*ro.length/2:-1,s=i>=0?ro[i]:(e*53+29)%144,r=i>=0?ro[i+1]:Mh[s][e%Mh[s].length],o=i>=0?ro[i+2]:M3(s,r),a=[];if(i>=0){D(n,0,1.7,-.85,2.1,1.85,2.7,16029460),D(n,0,2.7,-.85,2.13,.14,2.73,13885662),Dt(n,"CITY CLEAN",0,1.78,-2.23,1.86,.52,Math.PI),D(n,0,2.32,1.4,.4,.42,.4,16759581);for(const c of[-1,1]){const l=new qt;n.add(l),l.position.set(c*1.25,.18,2),a.push(l),D(n,c*1.08,1.52,-.96,.08,.42,2.45,15988702),D(l,0,.2,0,1.95,.28,1.95,14714649,new en(.42,.5,1,16));for(let h=0;h<8;h++)D(l,.92*Math.cos(h*Math.PI/4),0,.92*Math.sin(h*Math.PI/4),.38,.29,.38,h%2?1581101:5397862)}}Sh.push({g:n,light:t,a:s,b:r,c:o,index:i,brush:a,leg:v3(s,r,o),dist:5+e%13,pace:i>=0?7:e===23?16:9+e%5,offset:0,yielding:!1,passed:!1,delay:0,clean:0})}const oa=new ot,T0=new ot;function x6(n,t,e,i,s){yh+=n;let r=!1;const o=e&&s!==void 0&&t.y<2.8,a=Math.sin(s??0),c=Math.cos(s??0);for(const l of Sh){let h=l.leg;const f=l.g.position.x-t.x,d=l.g.position.z-t.z,u=f*a+d*c,m=Math.abs(f*c-d*a),x=Math.abs(h.dir.x*a+h.dir.y*c)>.72;!o||m>24||u>12?l.passed=!1:l.yielding&&u<-10&&(l.passed=!0);const p=o&&!l.passed&&u>-4&&u<64&&m<(x?10:21),g=l.c-l.b===l.b-l.a,M=l.dist>h.road&&!g,v=p&&!M&&(x||m>8);l.yielding=v||l.yielding&&o&&!l.passed&&u>-10&&u<68&&m<22&&!M;const _=l.dist>=h.road-.35&&l.dist<=h.road,y=Sh.some(F=>F!==l&&(F.a===l.a&&F.b===l.b&&F.dist>l.dist&&F.dist-l.dist<6.7||_&&(F.b===l.b&&F.dist>F.leg.road||F.a===l.b&&F.b===l.c&&F.dist<7)));l.delay=Math.max(0,l.delay-n);const E=l.passed&&x&&m<5&&u<0&&u>-9;if(!y&&!l.delay&&!l.yielding&&!E&&(l.dist+=n*(l.dist>=h.road&&l.c-l.b!==l.b-l.a?Math.min(l.pace,7):l.pace)),l.dist>=h.length){l.dist-=h.length;const F=Cd(l.a,l.b);Rd.set(F,(Rd.get(F)??0)+1),l.a=l.b,l.b=l.c,l.index>=0?(l.index=(l.index+1)%ro.length,l.c=ro[(l.index+2)%ro.length]):l.c=M3(l.a,l.b),l.leg=h=v3(l.a,l.b,l.c)}if(l.dist<=h.road)oa.copy(h.start).addScaledVector(h.dir,l.dist),T0.copy(h.dir);else{const F=(l.dist-h.road)/(h.length-h.road);h.turn.getPointAt(F,oa),h.turn.getTangentAt(F,T0)}const A=T0.x,C=T0.y,w=l.yielding?l.index>=0?-2.8:-3.45:0,S=w-l.offset;l.offset=he.damp(l.offset,w,l.yielding?5:2,n);const P=t.x-oa.x-C*l.offset,N=t.z-oa.y+A*l.offset,O=P*C-N*A,B=P*A+N*C;if(e&&t.y<2.8&&Math.abs(O)<2.44&&Math.abs(B)<4.4){const F=2.44-Math.abs(O),W=4.4-Math.abs(B),q=F<W?F*Math.sign(O||1):0,X=F>=W?W*Math.sign(B||1):0,ct=t.x+(q*C+X*A)*.45,_t=t.z+(-q*A+X*C)*.45,Rt=i(ct,_t,2.35);Rt&&(t.x=ct,t.z=_t),l.offset=he.clamp(l.offset-q*(Rt?.55:1),l.yielding?-3.6:-2.6,2.6),l.dist=he.clamp(l.dist-X*(Rt?.55:1),0,h.length-.001),l.delay=.32,r=!0}l.g.position.set(oa.x+C*l.offset,0,oa.y-A*l.offset),l.g.rotation.y=Math.atan2(A,C)+S*.065,l.index>=0&&(l.brush.forEach((F,W)=>F.rotation.y+=n*(W?11:-11)),(l.clean-=n)<=0&&(a6(l.g.position.x+A*2,l.g.position.z+C*2),l.clean=.09)),l.light.forEach((F,W)=>{F.material.emissive.setHex(Math.floor(yh*6)%2===W?1085439:0),F.material.emissiveIntensity=4})}return r}const _6=[0,1,2].map(Fb),{lap:v6,route:M6}=qs;let Hm=0;function y6(n,t,e,i){Hm+=n*18,_6.forEach((s,r)=>{let[o,a,c]=M6(Hm+v6*r/3+9);const l=t.x-o,h=t.z-a,f=l*Math.cos(c)-h*Math.sin(c),d=l*Math.sin(c)+h*Math.cos(c),u=Math.max(0,1-Math.abs(d)/16)*Math.max(0,1-Math.abs(f)/5.5),m=!e&&t.y<10?(f>0?-1:1)*5.5*u:0;o+=Math.cos(c)*m,a-=Math.sin(c)*m;const x=Math.abs(o)<8&&Math.abs(c)<.35&&a>67?Math.max(0,3.6+.27*(a-67)-.034*(a-67)**2):0,p=Math.max(Jt(o,a),x),g=s.root.userData.push??=new ot;g.multiplyScalar(Math.exp(-n*2));const M=new ot(t.x-o-g.x,t.z-a-g.y),v=M.length();e&&v<4.35&&Math.abs(t.y-p)<2&&(M.normalize().multiplyScalar(Math.min(.16,(4.35-v)*.48)),g.sub(M),i(t.x+M.x,t.z+M.y,2.4)&&(t.x+=M.x,t.z+=M.y)),s.root.position.set(o+g.x,p,a+g.y);const _=x>0?.27-.068*(a-67):(Jt(o+Math.sin(c),a+Math.cos(c))-Jt(o-Math.sin(c),a-Math.cos(c)))*.5;s.root.rotation.set(-Math.atan(_),c,Math.atan((Jt(o+Math.cos(c),a-Math.sin(c))-Jt(o-Math.cos(c),a+Math.sin(c)))*.5),"YXZ");for(const y of s.wheels)y.rotation.x+=n*18/s.r})}const Tc=48,Vm=[16729258,16764470,3407871,10844927].map((n,t)=>{const e=new Un(1,1,1,Tc-1),i=new Float32Array(Tc*6);for(let r=0;r<Tc*2;r++)new Vt(n).multiplyScalar((1-Math.floor(r/2)/Tc)**1.4).toArray(i,3*r);e.setAttribute("color",new kn(i,3));const s=new te(e,new pn({vertexColors:!0,transparent:!0,side:Ln,depthWrite:!1,blending:bu}));return s.visible=!1,s.frustumCulled=!1,Gt.add(s),s});let A0=0,R0=0;function Bp(n,t,e=0){if(!t){R0=A0=0;for(const i of Vm)i.visible=!1;return}A0+=n,!(A0<.022)&&(A0%=.022,R0=Math.min(Tc,R0+1),Vm.forEach((i,s)=>{const r=i.geometry.attributes.position,o=r.array;o.copyWithin(6,0,o.length-6);for(let a=0;a<2;a++){const c=(s-1.5)*.117+(a-.5)*.15;r.setXYZ(a,t.x-1.33*Math.sin(e)+c*Math.cos(e),t.y+1.23+c*.38,t.z-1.33*Math.cos(e)-c*Math.sin(e))}r.needsUpdate=!0,i.geometry.setDrawRange(0,(R0-1)*6),i.visible=!0}))}const kp=[];function y3(){const n=new qt;return Gt.add(n),n}for(let n=0;n<26;n++){const t=n>=20&&n<=22,e=n>=16&&n<20,i=n===23,s=n%3===0,r=y3(),o=t?14165281:e?1204176:i?6422321:[13453657,6790587,14911267,3236937][n%4],a=(l,h,f,d,u,m,x)=>D(r,l,h,f,d,u,m,x);a(0,.68,0,2,.81,4.35,o),a(0,1.31,-.23,1.83,s||t?1:.69,i?1:s||t?3:2.41,2572633),i||a(0,s||t?1.83:1.69,-.23,1.91,.12,s||t?3:2.44,o);const c=[];for(const l of[-1,1]){for(const h of[-1,1])D(r,l*.95,.42,h*1.41,.4,.83,.83,1645603,new en(.5,.5,1,10).rotateZ(H/2));if(a(l*.65,.78,2.2,.46,.21,.08,16776363),t||e){a(l*1.02,.92,0,.08,.3,3.8,15204179),Dt(r,t?"FEUERWEHR":"POLIZEI",l*1.06,1.1,0,2.6,.47,l*H/2);const h=a(l*.48,2.05,.74,.58,.25,.42,1465305);t&&(h.position.y=2.78),h.material=h.material.clone(),c.push(h)}if(t){a(0,1.66,-.81,2,1.65,2.68,o),a(l*1.01,1.71,-.81,.06,1,2.2,11188158),a(l*.4,2.56,0,.1,.1,4,11583178);for(let h=0;h<9;h++)a(0,2.54,h*.44-1.8,.82,.1,.09,16777215)}if(i){const h=a(l*1.22,1.52,-1.34,.16,1.64,1.97,7615146);h.rotation.z=-l*.62;for(let f=0;f<3;f++)a(l*1.23,1.56,-2.14+f*.73,.21,1.76,.08,13004799).rotation.z=-l*.62}}if(i){r.name="Dr. Funke";const l=new Cn(.5,14,10),h=new Gn(.5,1,8),f=2569296,d=15307098,u=3734271,m=16774874,x=(p,g,M,v,_,y,E)=>D(r,p,g,M,v,_,y,E,l);x(0,1.72,-.17,1.06,1.03,.86,15526647),x(0,2.38,-.1,1.14,1.23,1,d),x(0,2.57,-.36,1.31,1.15,.88,15133951),x(0,2.28,.431,.204,.188,.225,16559221),x(0,2.075,.326,.44,.17,.092,5251890),x(0,2.11,.368,.325,.061,.05,m),a(0,2.47,.428,.21,.076,.073,f),x(0,1.755,.298,.137,.157,.151,u);for(const p of[-1,1]){x(p*.55,2.32,-.052,.22,.33,.23,d),x(p*.55,2.42,-.105,.18,.43,.43,f),x(p*.63,2.43,-.11,.07,.29,.26,u);for(let g=0;g<5;g++)D(r,p*(.16+g*.126),3.12-g*.122,-.27,.41,.88-g*.065,.56,g%2?13358843:16383231,h).rotation.set(-.35-g*.11,0,-p*(.23+g*.245));x(p*.251,2.455,.361,.528,.457,.187,f),x(p*.251,2.46,.419,.43,.36,.15,u),x(p*.246,2.465,.475,.315,.268,.07,738155),x(p*.216,2.45,.511,.115,.162,.042,793140),x(p*.264,2.518,.518,.086,.073,.035,16777215),x(p*.283,2.697,.367,.472,.114,.166,16185343).rotation.z=p*.31,x(p*.113,2.176,.431,.303,.107,.099,m).rotation.z=p*.23,a(p*.24,1.807,.201,.18,.43,.107,11189212).rotation.z=-p*.69,x(p*.152,1.76,.268,.263,.171,.101,8862136).rotation.z=p*.22,x(p*.524,1.638,.214,.306,.346,.83,15725823).rotation.x=.26,x(p*.385,1.54,.588,.282,.242,.25,f),x(p*.405,1.56,1.923,.42,.283,.44,f),x(p*.406,1.607,2.012,.29,.173,.315,16738340),x(p*.402,1.632,2.147,.09,.13,.076,1382693),D(r,p*.53,1.72,1.46,.223,.812,.3,m,h).rotation.set(-.7,0,-p*.34),x(p*.31,1.26,2.585,.139,.095,.137,f);for(let g=0;g<4;g++)D(r,p*(.096+g*.142),.83,2.552,.126,.205,.117,m,h).rotation.x=H}D(r,0,1.5,.57,1,1,1,f,new Hn(.38,.053,6,16)).rotation.x=-.44,x(0,1.167,1.78,1.63,.83,1.75,3713604),x(0,1.118,2.338,1.47,.55,.72,o),x(0,.758,2.34,1.39,.31,.627,f);for(let p=0;p<8;p++)a(0,1+p*.14,-2-p*.25,.74-p*.07,.51,.55,o),a(0,1.35+p*.14,-2-p*.25,.24,.35,.29,16736529)}if(ye(r),n===22){r.position.set(-75,0,-198.5);continue}g6(r,n===20?c:[],n)}function S3(n){const t=y3(),e=n?4543280:15620223;D(t,0,1.08,0,.48,.66,.33,e),D(t,0,1.61,0,.39,.45,.39,15907458),D(t,0,1.85,0,.46,.16,.45,n?e:6305314),D(t,0,1.68,-.22,.42,n?.12:.62,.17,n?e:6305314),n&&D(t,0,1.81,0,.66,.07,.63,e);const i=[],s=[];for(const r of[-1,1])i.push(D(t,r*.31,1.18,.18,.15,.65,.16,e)),s.push(D(t,r*.14,.41,0,.21,.8,.23,2572117)),D(t,r*.095,1.65,.2,.045,.05,.02,2106155);return{g:t,arms:i,legs:s}}for(let n=0;n<6;n++){const t=t3(0,"",[11494188,15459545,4404010][n%3],3678240,16499538,16514542),e=n<3?27:58,i=66+n%3*6,s=n%3===0?S3(!1):null;s&&(s.g.position.set(i+1.1,0,e+2),s.g.rotation.y=-H/2,D(s.g,0,1.24,.62,.18,.16,.34,16749602)),kp.push((r,o)=>{const a=r*.32+n,c=s?0:Math.sin(a);t.root.position.set(i+1.4*c,0,e+6*c),t.root.rotation.y=s?0:.22+H*(1-Math.tanh(6*Math.cos(a)))/2,t.animate(o,s?0:Math.abs(Math.cos(a))*.45,!1),t.head.rotation.x=s?.34+.12*Math.sin(r*2):.89*Math.pow(c,8),s?.arms.forEach((l,h)=>l.rotation.x=-1.38+.35*Math.sin(3*r+h))})}const pu=S3(!0);kp.push(n=>{const t=n*.22;pu.g.position.set(87+Math.sin(t)*4,0,116+Math.cos(t)*1.5),pu.g.rotation.y=Math.atan2(4*Math.cos(t),-1.5*Math.sin(t)),pu.legs.forEach((e,i)=>e.rotation.x=.35*Math.sin(4*n+i*H))});let Gm=0;function S6(n){Gm+=n;for(const t of kp)t(Gm,n)}const Pd=[wr.filter(n=>!n.truck),wr.filter(n=>n.truck),ph,e3],rs=n=>document.getElementById(n),mu=rs("showroom"),mc=rs("turntable"),gc=rs("list");function b6(n,t){const e=new Ba,i=new ii(36,1,.1,80);e.background=new Vt(1055788);const s=new mo(16773080,2.4),r=new mo(11922175,3);s.position.set(4,8,5),r.position.set(-5,3,-4),e.add(s,r,new Al(16775935,9018048,2.1));const o=new te(new en(3.38,3.55,.21,64),new Le({color:3426657}));o.position.y=-.12;const a=new te(new Hn(3.31,.04,8,80),new pn);a.rotation.x=Math.PI/2,e.add(o,a);let c=1,l=!1,h=0,f=0;const d=[0,0,0,0],u=()=>Pd[f][d[f]];function m(M){d[f]=M,c=.98;const v=u();a.material.color.setHex(v.accent),rs("modelName").textContent=v.name,rs("detail").textContent="index"in v?["Pferd · Reiten","Einhorn · Zauberflug","Alihorn · Reiten & Fliegen","Pegasus · Reiten & Fliegen","Hubschrauber · 115 km/h"][v.index]:(v.root.userData.bigster?"Offroad-SUV":v.truck?"Monstertruck":"Stadtflitzer")+" · "+Math.round(v.max*3.6)+" km/h",rs("choose").textContent="index"in v?v.index===4?"Einsteigen  ›":"Losreiten  ›":"Losfahren  ›",Array.from(gc.children).forEach((_,y)=>_.setAttribute("aria-pressed",String(M===y)))}function x(M){f=M,mu.hidden=!1,document.body.classList.add("selecting"),Array.from(rs("tabs").children).forEach((v,_)=>v.setAttribute("aria-pressed",String(_===M))),gc.dataset.tab=String(M),gc.replaceChildren(),Pd[M].forEach((v,_)=>{const y=document.createElement("button"),E=document.createElement("span"),A=C=>"#"+C.toString(16).padStart(6,"0");if(E.style.background="linear-gradient(115deg,"+A(v.color)+" 56%,"+A(v.accent)+" 57%)",v.name==="PRISMA"&&(E.style.background="linear-gradient(120deg,#ff3a8b,#ffdd25,#22edc0,#795aff)"),y.append(E,v.name),"index"in v){const C=document.createElement("small");C.textContent=["Pferd","Einhorn","Alihorn","Pegasus","Hubschrauber"][v.index],y.append(C)}y.onclick=()=>m(_),gc.append(y)}),m(d[M]),gc.scrollTop=0}function p(){mu.hidden=!0,document.body.classList.remove("selecting"),l=!1}Array.from(rs("tabs").children).forEach((M,v)=>M.addEventListener("click",()=>x(v))),rs("cancel").onclick=p,rs("choose").onclick=()=>{p(),t(u())},mc.onpointerdown=M=>{l=!0,h=M.clientX,mc.setPointerCapture(M.pointerId)},mc.onpointermove=M=>{l&&(c+=(M.clientX-h)*.015,h=M.clientX)},mc.onlostpointercapture=()=>l=!1;function g(M){const v=u(),_=v.root,y=mc.getBoundingClientRect(),E=_.parent,A=_.position.clone(),C=_.rotation.clone(),w=St.visible;St.visible=!1,e.add(_),_.position.set(0,0,0),l||(c+=M*.32),_.rotation.set(0,c,0);const S="index"in v,P=S?1.54:v.truck?1.66:1;i.aspect=y.width/y.height,i.updateProjectionMatrix();const N=S&&v.index===4?Math.max(10,14/i.aspect):Math.max(S?7:v.truck?9:7.1,(S?7.4:10.4)/i.aspect);i.position.set(0,P+.26*N,N),i.lookAt(0,P,0),n.setViewport(y.x,innerHeight-y.bottom,y.width,y.height),n.render(e,i),n.setViewport(0,0,innerWidth,innerHeight),_.removeFromParent(),E?.add(_),_.position.copy(A),_.rotation.copy(C),St.visible=w}return{show:x,close:p,render:g,get open(){return!mu.hidden}}}const{route:os,lap:ur}=Ia,w6=(n,t)=>Ia.nearest(n,t,!0),jn=new qt;Gt.add(jn);const E6=3291460,Ld=15021365,wa=16118504,Pi=1254201,gu=Math.ceil(ur/3.5),b3=[];for(let n=0;n<gu;n++){const t=n*ur/gu,e=(n+1)*ur/gu,[i,s]=os(t),[r,o]=os(t,-12.6),[a,c]=os(t,12.6),[l,h]=os(e,-12.6),[f,d]=os(e,12.6);b3.push(r,.026,o,l,.026,h,a,.026,c,a,.026,c,l,.026,h,f,.026,d);for(const u of[-1,1])for(const m of[11,13]){if(u===1&&i>420&&s>-460&&s<-316)continue;const[x,p]=os(t,u*m),[g,M]=os(e,u*m),v=m===11;D(jn,(x+g)/2,v?.048:.52,(p+M)/2,v?1.4:.48,v?.042:1,Math.hypot(x-g,p-M)+.14,v?n%2?wa:Ld:n%6?Pi:Ld).rotation.y=Math.atan2(g-x,M-p)}}const Hp=new an;Hp.setAttribute("position",new oe(b3,3));Hp.computeVertexNormals();const w3=new te(Hp,new Le({color:E6,side:Ln,roughness:.87}));w3.receiveShadow=!0;Gt.add(w3);D(jn,443,.01,-390,20,.02,132,6581882);for(let n=0;n<20;n++)for(let t=0;t<2;t++)D(jn,415.5+n,.045,-350+t,1,.05,1,(n+t)%2?wa:Pi);for(const n of[413,437])D(jn,n,3.8,-350,.6,7.6,.6,Pi);D(jn,425,7,-350,25,2,.75,Pi);for(const n of[0,H])Dt(jn,"NORDRING   •   START / ZIEL",425,7,-350+.4*Math.cos(n),21,1.7,n);for(let n=0;n<6;n++){const t=-441+n*12;D(jn,455,2.4,t,1,4.8,11,Pi),D(jn,451,4.8,t,10,.4,12,n%2?Ld:wa),D(jn,451,2.4,t-5.8,9,4.8,.24,Pi),Dt(jn,"BOX 0"+(n+1),446,4.5,t,7,1,-H/2)}D(jn,448,.75,-429,1.3,1.5,2.6,Pi);D(jn,448,2,-429,.32,1.45,3.1,54988);Dt(jn,"RENNEN",447.8,2,-429,2.9,1,-H/2);ye(jn);const Vp=[16725033,442792,2515711,16751891,13446399,15331317,16533652,7400726,16768019,5267573];function T6(n){const t=new qt,e=Vp[n],i=[],s=(r,o,a,c,l,h,f)=>D(t,r,o,a,c,l,h,f);s(0,.29,0,1.36,.2,4.5,Pi),s(0,.52,-.65,1.13,.53,2.66,e),s(0,.47,1.25,.47,.35,2.2,e),s(0,.25,2.22,2.18,.15,.55,Pi),s(0,.87,-1.15,.52,.73,1.06,e),s(0,1.1,-2.05,2,.22,.52,e),s(0,.78,-2,.23,.7,.12,Pi),D(t,0,.94,0,.29,.32,.29,wa,new Cn(1,12,9)),s(0,.98,.2,.47,.13,.19,Pi);for(const r of[-1,1]){s(r*.69,.51,-.26,.42,.46,1.45,e),s(r*.73,.76,-.28,.19,.04,1.12,wa),s(r*.98,.4,2.24,.09,.38,.72,e);for(const o of[-1,1]){s(r*.61,.38,o*1.49,.89,.11,.21,Pi);const a=D(t,r*1.02,.405,o*1.49,.46,.81,.81,1119516,new en(.5,.5,1,16).rotateZ(H/2)),c=new qt;c.position.copy(a.position),t.add(c),c.add(a),a.position.set(0,0,0),i.push(c),D(t,r*1.26,.405,o*1.49,.06,.47,.47,9805226,new en(.5,.5,1,14).rotateZ(H/2))}}return Dt(t,"MW  "+(n+1),0,1.11,-2.32,1.66,.25,H),t.visible=!1,Gt.add(t),{root:t,wheels:i,yaw:0,r:.405,truck:!1,radius:1.75,home:new I(443,0,-429),color:e,accent:wa,max:54,name:"Formel "+(n+1)}}const gl=Vp.map((n,t)=>T6(t));for(let n=0;n<6;n++){const t=gl[n].root.clone();t.visible=!0,t.position.set(451,0,-441+n*12),t.rotation.y=-H/2,Gt.add(t)}let Gp=[];const Pt={phase:"",time:0,s:0,laps:1,rank:1,elapsed:0,car:gl[0]};function E3(){gl.forEach(n=>n.root.visible=!1),document.getElementById("celebrate")?.remove(),Pt.phase="",Gp=[]}function A6(n,t){E3(),Object.assign(Pt,{phase:"pit",time:0,s:0,laps:t?3:1,rank:1,elapsed:0,car:gl[n]});const e=Pt.car;if(e.root.visible=!0,e.root.position.copy(e.home),e.yaw=0,e.root.rotation.set(0,0,0,"YXZ"),t)for(let i=0;i<3;i++){const s=gl[(n+i+1)%10],r=i%2?-4:4,o=-7-i*7;s.root.visible=!0,s.root.position.set(425+r,0,-350+o),s.root.rotation.set(0,0,0),Gp.push({car:s,s:o,lane:r,offset:0,pace:21+i*2})}return e}function R6(n){const t=Pt.car;if(Pt.phase==="finish"){Pt.elapsed+=n;return}if(Pt.time+=n,Pt.phase==="pit"){const e=Math.min(1,Pt.time/5),i=e*e*(3-2*e);t.root.position.set(443-18*i,0,-429+79*e),t.root.rotation.y=t.yaw=Math.atan2(-108*e*(1-e),79),t.wheels.forEach(s=>s.rotation.x+=n*39),e===1&&(Pt.time=0,Pt.phase="count")}else Pt.phase==="count"&&Pt.time>=3&&(Pt.phase="go",Pt.time=0)}function C6(n){const t=Pt.car.root.position;Pt.time+=n;const e=w6(t.x,t.z),i=he.euclideanModulo(e-Pt.s+ur/2,ur)-ur/2;Pt.s+=i;const s=ur*Pt.laps,r=Pt.s>=s&&i>0?Re((s-Pt.s+i)/i,0,1):1;Pt.rank=1;for(const o of Gp){const a=os(o.s+25)[2]-os(o.s)[2],c=o.pace/(1+.85*Math.abs(Math.sin(a/2)));if(o.s<s&&(o.s+=n*c*r),(o.s>=s||o.s>Pt.s)&&Pt.rank++,o.s>=s){o.car.root.visible=!1;continue}o.offset*=Math.exp(-n*1.8);const[l,h,f]=os(o.s,o.lane+o.offset),d=o.car.root;d.position.set(l,0,h),d.rotation.y=f,o.car.wheels.forEach(x=>x.rotation.x+=c*n/.405);const u=(l-t.x)*Math.cos(f)-(h-t.z)*Math.sin(f),m=(l-t.x)*Math.sin(f)+(h-t.z)*Math.cos(f);if(Pt.s<s&&Math.abs(m)<4.6&&Math.abs(u)<2.65){const x=(u<0?-1:1)*Math.min(.36,(2.65-Math.abs(u))*.56);o.offset=Re(o.offset+x,-10-o.lane,10-o.lane);const p=t.x-x*Math.cos(f),g=t.z+x*Math.sin(f);T3(p,g)&&(t.x=p,t.z=g)}}Pt.s>=s&&(Pt.phase="finish",Pt.time-=n*(1-r),Pt.laps===3&&Pt.rank===1&&P6())}function P6(){const n=document.createElement("div");n.id="celebrate",n.setAttribute("role","status"),n.innerHTML=`<div class="flag"><span></span></div>
  <svg class="champion" viewBox="0 0 420 340" role="img" aria-label="Siegerpokal für Platz eins">
    <defs>
      <linearGradient id="cupGold"><stop stop-color="#b64705"/><stop offset=".14" stop-color="#ffbc0c"/><stop offset=".31" stop-color="#fff5a2"/><stop offset=".48" stop-color="#ffcb22"/><stop offset=".75" stop-color="#e87900"/><stop offset=".92" stop-color="#ffdb39"/><stop offset="1" stop-color="#9b3c05"/></linearGradient>
      <linearGradient id="cupFire" x2="0" y2="1"><stop stop-color="#ff2932"/><stop offset=".58" stop-color="#ff7d00"/><stop offset="1" stop-color="#ffe63f"/></linearGradient>
      <linearGradient id="rubber"><stop stop-color="#080c1a"/><stop offset=".4" stop-color="#485166"/><stop offset=".8" stop-color="#161931"/><stop offset="1" stop-color="#080d18"/></linearGradient>
      <g id="wing">
        <path d="M139 175Q73 167 57 112L74 121Q61 87 13 39Q75 49 94 87L83 43Q149 88 139 175Z" fill="url(#cupFire)" stroke="#521230" stroke-width="6"/>
        <path d="M131 155Q91 150 86 120L101 128L70 78Q98 95 108 112L106 89Q131 111 131 155Z" fill="#fff276"/>
        <path d="M126 91Q45 61 113 139L151 162" fill="none" stroke="url(#cupGold)" stroke-width="13"/>
      </g>
      <path id="glint" fill="#fff" d="M0 -22L4 -4L22 0L4 4L0 22L-4 4L-22 0L-4 -4Z"/>
    </defs>
    <use href="#wing"/><use href="#wing" transform="translate(420) scale(-1 1)"/>
    <g fill="url(#cupGold)" stroke="#692407" stroke-width="5" stroke-linejoin="round">
      <path d="M190 179H230Q219 231 264 244V257H156V244Q201 231 190 179Z"/>
      <path d="M111 49H309Q299 186 210 206Q121 186 111 49Z"/>
      <rect x="101" y="36" width="218" height="23" rx="10"/>
      <rect x="181" y="199" width="58" height="14" rx="6"/>
      <rect x="142" y="246" width="136" height="16" rx="6"/>
      <path d="M137 70Q145 141 183 166" stroke="#fffbc5" stroke-width="7" fill="none"/>
      <circle cx="210" cy="122" r="52" fill="#1e2544" stroke="#fded89"/>
      <path d="M179 106L207 83H235L223 145H237L233 161H177L180 145H196L204 109L188 119Z" stroke="#fc9014" stroke-width="2"/>
    </g>
    <rect x="119" y="260" width="182" height="57" rx="20" fill="url(#rubber)" stroke="#090b15" stroke-width="6"/>
    <path d="M131 274H289M131 302H289" stroke="#080819" stroke-width="11" stroke-dasharray="14 6"/>
    <rect x="146" y="269" width="128" height="38" rx="6" fill="url(#cupGold)"/>
    <text x="210" y="296" text-anchor="middle" fill="#381627" font-size="24" font-weight="1000" font-style="italic">SIEGER</text>
    <use href="#glint" x="143" y="42"/><use href="#glint" x="275" y="144"/><use href="#glint" x="167" y="246"/>
  </svg>`;for(let t=0;t<145;t++){const e=document.createElement("i");e.style.cssText="left:"+Math.random()*100+"%;background:hsl("+Math.random()*360+" 100% 63%);animation-duration:"+(1.3+Math.random()*1.8)+"s;animation-delay:"+-Math.random()*2+"s",n.append(e)}document.body.append(n)}function T3(n,t){return Ia.nearest(n,t)<11.2}function L6(){const n=Pt.time.toFixed(3).replace(".",",")+" s";return Pt.phase==="pit"?"Zur Startlinie …":Pt.phase==="count"?String(Math.ceil(3-Pt.time)):Pt.phase==="finish"?(Pt.laps===1?"Zeit":Pt.rank===1?"Gewonnen! · Platz 1":"Platz "+Pt.rank)+" · "+n:Pt.time<.9?"LOS!":"Runde "+Math.max(1,1+Math.floor(Pt.s/ur))+"/"+Pt.laps+(Pt.laps===3?" · Platz "+Pt.rank+"/4":"")+" · "+n}function I6(n,t){const e=Qb(),i=a=>a.samples.filter((c,l)=>!(l%2)).map(c=>c.x.toFixed(1)+","+c.z.toFixed(1)).join(" ");function s(a,c,l,h="#ffbd51",f=!1){return`<circle cx="${a}" cy="${c}" r="8" fill="${h}" stroke="#0a1a2a" stroke-width="3"/><text x="${a+(f?-14:14)}" y="${c+8}" text-anchor="${f?"end":"start"}">${l}</text>`}let r="";for(let a=-200;a<=200;a+=50)r+="M"+a+" -650V-15";for(let a=-630;a<0;a+=40)r+="M-200 "+a+"H200";const o=Array.from({length:160},(a,c)=>{const l=c*Math.PI/80;return[140+Math.sin(l)*Sr(l),706+Math.cos(l)*Sr(l)].join(",")}).join(" ");return`<svg class="atlas" role="img" aria-label="${t?"Stadt und Nordring mit Zufahrt":"Offroad, Wald und Bergsee"}" viewBox="${t?"-530 -680 1015 745":"-245 -30 730 940"}">
 <rect x="-230" y="-653" width="690" height="1553" fill="#204039" rx="14"/>
 <rect x="-225" y="-650" width="450" height="666" fill="#20354b"/>
 <path d="${r}" stroke="#52657a" stroke-width="10"/>
 <polygon points="${i(Ia)}" stroke="#f4f4ea" stroke-width="17" stroke-linejoin="round" fill="none"/>
 <polygon points="${i(Ia)}" stroke="#ec6239" stroke-width="6" stroke-dasharray="14 12" fill="none"/>
 <path d="M0 0V-70H444V-429" stroke="#22e8ee" stroke-width="10" stroke-linejoin="round" fill="none"/>
 <path d="M122 -83l19 13 -19 13M431 -226l13 -19 13 19" fill="none" stroke="white" stroke-width="7"/>
 <polygon points="${i(qs)}" fill="none" stroke="#d8934a" stroke-width="17" stroke-linejoin="round"/>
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
 ${s(-117,-130,"Krankenhaus","#ff6252",!0)}
 ${s(-75,-210,"Feuerwehr","#ffbd51",!0)}${s(-33,-210,"Leitstelle","#53eaff")}${s(83,-170,"Spielhalle","#ff47cf",!0)}${s(75,-490,"Polizei")}
 ${s(125,-170,"Mode")}${s(-25,-410,"Labor")}
 ${Ga.map(([a,c],l)=>s(a,c,"Imbiss "+(l+1),"#ff8238")).join("")}`:`
 ${s(13,316,"Camp","#ffd335",!0)}${s(38,25,"Reitstall")}${s(88,119,"REVIER")}
 <text x="-210" y="586">Offroad</text><text x="55" y="328">Wald</text><text x="275" y="178">Berge</text>
 ${s(120,529,"Aquarium","#21eced",!0)}${s(146,535,"See-Shop")}
 <text x="89" y="714">Bergsee</text>`}
 ${e&&t?s(e[0],e[1],"Einsatz","#ff3a27",e[0]>100):""}
 </g>
 <circle cx="${n.x}" cy="${n.z}" r="13" fill="#00a0ff" stroke="white" stroke-width="6"/></svg>`}const bh=document.createElement("canvas");bh.width=bh.height=256;const ma=bh.getContext("2d");ma.fillStyle="#000";ma.fillRect(0,0,256,256);let Wm=491;function aa(){return(Wm=Wm*16807%2147483647)/2147483647}for(let n=0;n<1150;n++){const t=aa()*256,e=aa()*256,i=n<90?6+aa()*19:1+aa()*4;ma.fillStyle="hsl(0 0% "+(20+aa()*80)+"%)";for(const s of[-256,0,256])for(const r of[-256,0,256])t+s+i<0||t+s-i>256||e+r+i<0||e+r-i>256||(ma.beginPath(),ma.ellipse(t+s,e+r,i*.8,i,aa(),0,Math.PI*2),ma.fill())}const Id=new Ji(bh);Id.wrapS=Id.wrapT=qc;function D6(n,t,e){const i={value:0},s={value:new Me},r=new Map;function o(a){if(a!==t){if(a instanceof te&&a.material instanceof Le){const c=a.material;if(!r.has(c)){const l=c.clone();l.customProgramCacheKey=()=>"patina:"+c.customProgramCacheKey(),l.onBeforeCompile=(h,f)=>{c.onBeforeCompile(h,f),Object.assign(h.uniforms,{dirtLevel:i,bodyInverse:s,spots:{value:Id},bodyHeight:{value:e}}),h.vertexShader=`uniform mat4 bodyInverse; varying vec3 localBody;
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
 }`)},r.set(c,l)}a.material=r.get(c)}a.children.forEach(o)}}return o(n),a=>{i.value=Math.floor(a*10+1e-8)/10,i.value&&(n.updateWorldMatrix(!0,!1),s.value.copy(n.matrixWorld).invert())}}const wh=document.createElement("canvas");wh.width=wh.height=64;const Wp=wh.getContext("2d"),af=Wp.createRadialGradient(32,32,1,32,32,32);af.addColorStop(0,"#fff");af.addColorStop(.45,"#ffffffaa");af.addColorStop(1,"#ffffff00");Wp.fillStyle=af;Wp.fillRect(0,0,64,64);const U6=new Ji(wh),Dd=Array.from({length:80},()=>{const n=new Jd(new Nh({map:U6,transparent:!0,depthWrite:!1}));return n.visible=!1,Gt.add(n),{sprite:n,v:new I,age:0,life:0,kind:0,size:0}});let N6=0,xu=0,_u=0;function vu(n,t,e,i,s,r){const o=Dd[N6++%Dd.length],a=o.sprite,c=Math.random();o.kind=n,o.age=0,o.life=n===2?1.18:n===1?.55:.82,o.size=n===1?.09+.18*c:.6+.58*c,a.visible=!0,a.position.set(e,i,s).applyMatrix4(t.matrixWorld),n!==2&&(a.position.y=Jt(a.position.x,a.position.z)+.12),a.material.color.setHex(n===2?4540756:n===1?c>.5?5844503:8933936:14200443),a.material.opacity=0,o.v.set(n===2?.35:Math.sign(e)*(.45+c*2),n===2?1.8:n===1?1.9+c*3:.4+c*.62,n===2?-.4:-r*(1+c*3)).applyQuaternion(t.quaternion)}function F6(n,t,e,i,s,r,o){if(t){const{x:a,y:c,z:l}=t.position;if(t.updateWorldMatrix(!0,!1),s&&i>=.8)for(xu+=n;xu>=.064;)xu-=.064,vu(2,t,Math.random()*.54-.27,r?2.2:1.04,1.55,1);if(!o&&Math.abs(e)>.55&&l>10&&c<Jt(a,l)+.48&&!Va(a,l)&&Rr(a,l)>0){_u+=Math.abs(e)*n;const h=s?.43:.66;for(;_u>=h;){_u-=h;for(const f of[-1,1]){const d=f*(s?r?1.4:.91:.245),u=-Math.sign(e)*(s?r?1.54:1.39:.615),m=new I(d,0,u).applyMatrix4(t.matrixWorld),x=vo(m.x,m.z)>.008;(x||Ll(m.x,m.z)||m.z>15&&($s(m.x,m.z)<8||Math.abs(m.x)<9&&m.z<55)||m.x>24&&m.x<52&&m.z>14&&m.z<48)&&(vu(x?1:0,t,d,0,u,Math.sign(e)),x&&vu(1,t,d,0,u,Math.sign(e)))}}}}for(const a of Dd){const c=a.sprite;if(!c.visible)continue;const l=(a.age+=n)/a.life;if(l>=1){c.visible=!1;continue}if(a.kind===1&&(a.v.y-=15*n),c.position.addScaledVector(a.v,n),a.kind===1&&c.position.y<Jt(c.position.x,c.position.z)){c.visible=!1;continue}c.scale.setScalar(a.size*(a.kind===1?1:.32+l*1.75)),c.material.opacity=(a.kind===1?1:a.kind===2?.73:.45)*(1-l)}}function z6(n,t,e,i,s){const r=new Ba,o=t.clone();o.position.set(0,0,0),o.rotation.set(0,0,0),o.visible=!0;const a=t.children.indexOf(e);a>=0&&(o.children[a].visible=!1);const c=new mo(16772557,2.4);c.position.set(4,6,3),r.background=new Vt(1389642),r.add(o,c,new Al(15793151,13934732,1.95));const l=i?6.6:6.25,h=i?s?1.55:1:1.66,f=new Rl(-l/2,l/2,l*.3,-l*.3,.1,40);f.position.set(-10,h+1.6,1.8),f.lookAt(0,h,0);const d=new Ws(800,480);d.texture.colorSpace=fn;const u=n.getRenderTarget();n.setRenderTarget(d),n.render(r,f);const m=new Uint8Array(800*480*4);n.readRenderTargetPixels(d,0,0,800,480,m),n.setRenderTarget(u),d.dispose(),o.traverse(p=>{p instanceof Mi&&p.dispose()});const x=new ImageData(800,480);for(let p=0;p<480;p++)x.data.set(m.subarray(p*3200,(p+1)*3200),(479-p)*3200);return x}function O6(n,t,e,i,s,r,o,a,c,l){const h=r?"dirt":"damage",f=s[h],d=r?["🧽 Schwamm","🪥 Bürste"]:[o?"🪛 Schraubenzieher":"💉 Spritze"],u=r?"Schmutz":o?"Defekt":"Krankheit";n.innerHTML='<div class="job"><strong></strong><progress max="100"></progress><div class="tools"></div><canvas width="800" height="480"></canvas><div class="hint"></div><button class="done">Schließen</button></div>';const m=n.querySelector("canvas"),x=m.getContext("2d"),p=n.querySelector(".hint"),g=n.querySelector("progress"),M=n.querySelector("strong"),v=n.querySelector(".done");v.onclick=l;let _=0;d.forEach((B,F)=>{const W=document.createElement("button");W.textContent=B,W.classList.toggle("picked",F===0),W.onclick=()=>{_=F,n.querySelector(".picked")?.classList.remove("picked"),W.classList.add("picked"),N()},n.querySelector(".tools").append(W)}),s.coat(0);const y=z6(t,e,i,o,a);s.coat(s.dirt);const E=o?[[230,310],[565,310],[396,265],[290,246],[485,239],[156,269],[645,265],[350,216],[446,207],[514,286]]:[[313,265],[473,273],[393,233],[505,191],[324,343],[472,356],[315,213],[392,291],[464,222],[489,320]],A=Math.max(1,Math.ceil(f*(r?10:5))),C=E.slice(0,A).map(([B,F])=>({x:B,y:F+(a?-24:0),left:r?3:1}));let w=-1,S=-100,P=-100;p.textContent=r?"Wische über alle Flecken.":o?"Tippe die markierten Schrauben an.":"Tippe auf die Herzen, um dein Tier zu behandeln.";function N(){x.putImageData(y,0,0);for(const B of C)if(B.left){if(x.save(),x.translate(B.x,B.y),r){x.globalAlpha=.35+.21*B.left,x.rotate(Math.sin(B.x)*.65);for(let F=0;F<42;F++){x.fillStyle=["#704527","#986239","#57321f"][F%3];const W=F*2.39+B.y,q=F<9?21-F:2+F%5;x.beginPath(),x.ellipse(Math.cos(W)*Math.sqrt(F)*8,Math.sin(W)*Math.sqrt(F)*6,q*1.2,q*.78,.3,0,Math.PI*2),x.fill()}}else x.fillStyle=o?"#ff9b27":"#ed4a78",x.lineWidth=5,x.strokeStyle="white",x.beginPath(),x.arc(0,0,33,0,Math.PI*2),x.fill(),x.stroke(),x.fillStyle="white",x.font="bold 44px sans-serif",x.textAlign="center",o?(x.fillStyle="#445568",x.beginPath(),x.arc(0,0,23,0,Math.PI*2),x.fill(),x.rotate(.45),x.fillStyle="white",x.fillRect(-15,-4,30,8),x.fillRect(-4,-15,8,30)):x.fillText("♥",0,15);x.restore()}w!==-1&&(x.font="60px sans-serif",x.fillText(d[_].split(" ")[0],S-18,P-5)),M.textContent=u+" · "+Math.ceil(s[h]*100)+" %",g.value=100*(1-s[h]/f)}function O(B){if(w!==B.pointerId||!s[h])return;const F=m.getBoundingClientRect(),W=(B.clientX-F.left)*800/F.width,q=(B.clientY-F.top)*480/F.height;if(B.type==="pointermove"&&Math.hypot(W-S,q-P)<9)return;S=W,P=q;const X=C.filter(ct=>ct.left&&Math.hypot(ct.x-S,ct.y-P)<(_?53:64)).sort((ct,_t)=>Math.hypot(ct.x-S,ct.y-P)-Math.hypot(_t.x-S,_t.y-P))[0];if(X){X.left=Math.max(0,X.left-(_?2:1));const ct=C.reduce((_t,Rt)=>_t+Rt.left,0);s[h]=f*ct/(A*(r?3:1)),c(),ct||(w=-1,p.textContent=r?"✨ Blitzsauber!":o?"✓ Alles repariert!":"♥ Wieder gesund!",v.textContent="Weiter",v.classList.add("picked"))}N()}m.onpointerdown=B=>{w!==-1||!s[h]||(w=B.pointerId,m.setPointerCapture(w),O(B))},m.onpointermove=O,m.onlostpointercapture=()=>{w=-1,N()},N()}let Ze=!1;function A3(){return Va(St.position.x,St.position.z)&&St.position.z>=557}function xl(){return Math.hypot(Jn.position.x-140,Jn.position.z-562)<9}const dt=n=>document.getElementById(n);function B6(){const n=s=>s.preventDefault(),t={capture:!0,passive:!1};for(const s of["gesturestart","gesturechange","dblclick"])document.addEventListener(s,n,t);document.addEventListener("touchmove",s=>{s.touches.length>1&&s.preventDefault()},t);let e,i;document.addEventListener("touchstart",s=>{e=s.touches.length===1?s.touches[0]:void 0,e||(i=void 0)},{capture:!0,passive:!0}),document.addEventListener("touchcancel",()=>{e=i=void 0},!0),document.addEventListener("touchend",s=>{const r=s.changedTouches[0];if(!e||!r||s.touches.length||r.identifier!==e.identifier||Math.hypot(r.clientX-e.clientX,r.clientY-e.clientY)>10){i=void 0;return}e=void 0;const o=s.target;if(!(o instanceof Element)||o.closest("input,select,textarea,label,a")){i=void 0;return}const a=i;if(i={x:r.clientX,y:r.clientY,time:s.timeStamp},!a||!s.cancelable||s.defaultPrevented||s.timeStamp-a.time>400||Math.hypot(a.x-r.clientX,a.y-r.clientY)>36)return;s.preventDefault();const c=o.closest("button");c&&c.contains(document.elementFromPoint(r.clientX,r.clientY))&&c.click()},t)}B6();const In=new rS({antialias:!0}),wo=In.domElement;document.body.append(wo);const xn=new ii(62,1,.06,360);let Wc=0;function Ol(){xn.aspect=innerWidth/innerHeight;const n=Wc===2||Wc===0&&!matchMedia("(pointer:coarse)").matches;xn.far=n?360:260,xn.updateProjectionMatrix(),In.shadowMap.type=Qm,In.shadowMap.enabled=n,In.setPixelRatio(Math.min(devicePixelRatio,n?1.6:1)),In.setSize(innerWidth,innerHeight),dt("quality").textContent="Grafik · "+["Auto","Akku","Hoch"][Wc]}dt("quality").onclick=()=>{Wc=(Wc+1)%3,Ol()};window.onresize=Ol;Ol();const li=new Set,za=dt("pad"),R3=za.firstElementChild;let Eh=0,Th=0,Pn=0,oi=.21,Zt=0,Xm=0,mt=0,Ti=0,j,xt,pe=!1,Vs=!1;const An=()=>xt===yn,Ve=()=>xt?.index===4;let Ah=0,Rh=!1,Mu=0,oo=!1,hn="",Eo=!1,ns;const Rn=dt("panel"),k6=dt("radio"),Xp=()=>j?.name==="REEF",Bl=()=>Xp()&&!!j&&Rr(j.root.position.x,j.root.position.z)<0,Do=()=>j||xt||(Ze?{root:Jn}:void 0);function _l(){if(oo=!0,Rh)return;const n=Do(),t=n&&To.get(n.root);t&&(t.damage=Math.min(1,t.damage+.05)),Rh=!0}function Sn(){Rn.hidden=!0,li.clear(),Ki(),Kn=-1}function Bs(n){k6.hidden=!0,li.clear(),Ki(),Kn=-1,Rn.innerHTML="<h2>"+n+"</h2>",Rn.hidden=!1}function vn(n,t){const e=document.createElement("button");return e.innerHTML=n,e.onclick=t,Rn.append(e),e}function qp(n,t,e=0){Sn(),Ss(),St.position.set(n,Jt(n,t)+.05,t),St.rotation.y=Zt=e}function H6(){Bs("Nordring · Wagen wählen");let n=0;const t=document.createElement("div");t.className="bolids",Rn.append(t),Vp.forEach((i,s)=>{const r=vn('<svg width="66" height="32" viewBox="0 0 90 40"><path fill="#09121b" d="M4 3H21V37H4ZM62 5H76V35H62Z"/><path fill="#'+i.toString(16).padStart(6,"0")+'" d="M1 1H7V14L32 8L52 15L80 17V6H87V34H80V23L52 25L32 32L7 26V39H1Z"/><ellipse cx="40" cy="20" rx="8" ry="5" fill="#192432"/></svg><br>'+String(s+1).padStart(2,"0"),()=>{n=s,t.querySelectorAll("button").forEach(o=>o.classList.toggle("picked",o===r))});t.append(r),s||(r.className="picked")});function e(i){Sn(),Ss(),j=A6(n,i),St.visible=!1,Zt=0,oi=.28}vn(VS,()=>e(!1)).setAttribute("aria-label","Zeitrennen · 1 Runde"),vn(GS,()=>e(!0)).setAttribute("aria-label","Gegen 3 Fahrer · 3 Runden"),vn("Zurück",Sn)}function V6(){Bs("Imbiss · Was möchtest du?");for(const n of["🌭 Hotdog","🍔 Hamburger","🍟 Pommes","🍗 Nuggets","🥪 Sandwich","🥗 Salat"])vn(n,()=>{Ah=0,Sn()});vn("Zurück",Sn)}function C3(){if(Pt.phase){qp(443,-429,H/2);return}if(hn==="🧚 Feenbaum"){Bs("Wer fliegt mit dir?"),sb(Rn,Sn),vn("Zurück",Sn);return}if(hn==="Hund auswählen"){Bs("Hund für den Reitstall"),Mb(In,Rn,Sn),Rn.scrollTop=0;return}if(hn==="Spielhalle"&&(Bs("Neon Arcade"),["Bowling","Basketball","Turbo Sprint"].forEach((n,t)=>vn(n,()=>Kg(Rn,t,Sn))),vn("Zurück",Sn)),hn==="Leitstelle"){Bs("Einsatzleitstelle");for(const n of[Ii,Zs])vn(n===Ii?"Feuerwehr · Brand löschen":"Polizei · Unfallhilfe",()=>{Ss(),j=n,St.visible=!1,Zt=n.yaw,oi=.28,t6(n)});vn("Zurück",Sn)}hn==="Imbiss"&&V6(),hn==="Boxencomputer"&&H6(),hn==="Mode & Haare"&&(Eo=!0,dt("avatar").classList.remove("picker"),li.clear(),Ki(),ps.hidden=!1,$p.observe(ni),Uo=!0,dt("submit").textContent="Übernehmen & zurück")}function Yp(n){Bs(n?"Stadt & Nordring":"Offroad & Bergsee"),vn("Weiter",Sn),vn(n?"Süden":"Norden",()=>Yp(!n)),vn("Schnellreise",G6);const t=(Do()?.root||St).position;Rn.insertAdjacentHTML("beforeend",I6(t,n)+'<div class="guide">'+(n?"Von der Garage geradeaus in die Stadt. An der 7. Kreuzung links zur Militärbasis. Zur Boxengasse an der 2. Kreuzung rechts und am Ende links.":"Die orange Strecke beginnt hinter der Garage.")+"</div>"),Rn.scrollTop=0}dt("places").onclick=()=>Yp((Do()?.root||St).position.z<=15);function G6(){Bs("Schnellreise");for(const[n,t,e,i]of[["🏁 Boxengasse",442,-429,H/2],["Militärbasis · Haupttor",-255,-270,-H/2],["Eurofighter · Startbahn",-445,-329,H],["🧚 Feenbaum · Reitstall",xo-5,_o,H/2],["Spielhalle",83,-166,H],["Einsatzleitstelle",-33,-206,H],["WKST",-25,-317,H],["Gruselhaus",23,-41,H],["✦ Mode & Haare",125,-158,H],["Pfadfinderlager",13,329,H],["Aquarium",120,547,H],["See-Shop",146,537,H],["🚑 Krankenhaus",-117.55,-121.4,H/2],["Feuerwehr",-68,-196,H],["Polizei",75,-476,H],["Labor",-25,-396,H],["Garage · Spirale",-20,17,H],["Tribüne ansehen",0,72,H],...Ga.map(([s,r],o)=>["Imbiss "+(o+1),s,r+6,H])])vn(n,()=>{qp(t,e,i),n==="Tribüne ansehen"&&(oi=-.27)});vn("Zur Karte",()=>Yp(!0)),vn("Zurück",Sn)}dt("interact").onclick=C3;function W6(n){const t=Math.abs(mt)<.85&&!pe&&!Ze&&!bn;hn="",t&&!Pt.phase&&!Ge&&(!j&&!xt&&!Ze&&(Math.hypot(n.x-26.7,n.z-4.6)<4.8&&n.y<2&&(hn="Hund auswählen"),Math.hypot(n.x-xo,n.z-_o)<5.5&&n.y<2&&(hn="🧚 Feenbaum"),Math.abs(n.x-83)<6.9&&Math.abs(n.z+170)<8.7&&(hn="Spielhalle"),Math.abs(n.x+33)<6.9&&Math.abs(n.z+210)<8.7&&(hn="Leitstelle")),Ga.some(([s,r])=>Math.hypot(n.x-s,n.z-r-4)<6)&&(hn="Imbiss"),Math.hypot(n.x-125,n.z+159)<7&&!xt&&(hn="Mode & Haare"),Math.hypot(n.x-448,n.z+429)<9&&!j&&!xt&&(hn="Boxencomputer"));const e=dt("interact");e.hidden=!hn&&!Pt.phase||Pt.phase==="finish",e.textContent=Pt.phase?Pt.phase==="finish"?"Zur Boxengasse":"Rennen verlassen":"E · "+hn,dt("timer").hidden=!Pt.phase,dt("timer").textContent=Pt.phase?L6():"",Pt.phase?(dt("action").hidden=!0,dt("zone").textContent="Nordring"):n.x>230&&n.z<0?dt("zone").textContent=n.x>436&&n.z<-318?"Boxengasse":n.z>-92||n.x>436?"Zufahrt Nordring":"Nordring":Math.abs(n.x-120)<14.2&&Math.abs(n.z-529)<15.2?dt("zone").textContent="Aquarium":Math.abs(n.x-146)<5&&Math.abs(n.z-529)<5?dt("zone").textContent="See-Shop":Math.abs(n.x)<16&&Math.abs(n.z)<13&&!ve&&(dt("zone").textContent="Ultimative Garage"),Bl()&&(dt("action").hidden=!0);const i=Math.floor(Ah*100);dt("food").textContent="Hunger "+i+" %",dt("food").style.background="linear-gradient(90deg,#bd5922 "+i+"%,#132331 "+i+"%)",n.x<-274&&n.x>=-475&&Math.abs(n.z+270)<105&&(dt("zone").textContent="Militärbasis"),ns&&(dt("status").textContent="Notlandung · zum Tierarzt")}const qm=[["Dutt","M9 19Q20 0 39 19ZM16 8a8 7 0 1 0 16 0a8 7 0 1 0-16 0"],["Pferdeschwanz","M7 20Q8 1 26 6Q42 3 44 43L37 39L34 16Z"],["Lockenkopf","M6 22Q0 6 13 9Q13 0 24 5Q38 0 37 10Q51 10 41 23L24 15Z"],["Irokesenschnitt","M10 19L19 12L19 2H29L29 12L38 19Z"],["Seitenzopf","M10 17Q18 0 36 10L45 23L39 29L46 36L40 46L34 35L37 24L28 14Z"],["Seitenscheitel","M6 25Q6 1 33 5L42 18L32 10Q22 25 6 25"],["Doppeldutt","M6 20Q24 1 42 20ZM2 9a8 8 0 1 0 16 0a8 8 0 1 0-16 0M30 9a8 8 0 1 0 16 0a8 8 0 1 0-16 0"],["Bob","M5 36L7 14Q23 -5 41 14L43 36H35V17H13V36Z"],["Wilder Kamm","M8 20L2 7L13 12L12 3L22 11L24 0L29 10L38 3L36 12L46 8L39 20Z"],["Wellen","M3 43Q14 32 6 23Q3 0 24 5Q49 4 41 25Q35 33 45 44L33 41V16H15V43Z"]],Ym=[["Bikerjacke","M16 11V40M32 11V40M24 13V40"],["Tennistunika","M15 10L24 19L33 10M13 38H35"],["Warnweste","M17 11V30M31 11V30M13 32H35"],["Space-Rüstung","M24 16L32 24L24 32L16 24ZM6 14H16M33 14H42"],["Safari-Jacke","M15 20H21V25H15ZM27 20H33V25H27ZM14 10H34"],["Rallyetrikot","M19 11V40M29 11V40M14 34H34"],["Werkzeuggurt","M17 12V24H31V12M15 24H33V35H15Z"],["Sakko","M16 10L24 25L32 10M24 12V19"],["Glockenkleid","M14 28H34L40 42H8Z"],["Fliegerjacke","M14 17L24 23L34 17M16 9H32"]];function X6(){for(const n of["hair","suit"]){const t=dt(n),e=document.createElement("div");for(const[i]of n==="hair"?qm:Ym)t.add(new Option(i));e.className="tiles shopChoice",t.parentElement.after(e),Array.from(t.options).forEach((i,s)=>{const r=document.createElement("button");r.type="button",r.title=i.text,r.setAttribute("aria-label",i.text);const a=n==="hair"?'<ellipse fill="#ebb187" cx="24" cy="24" rx="13" ry="16"/><path stroke="#30231a" stroke-width="3" d="M18 23v3M30 23v3"/><g fill="#703b21">'+(['<path d="M7 22Q7 3 23 5Q39 5 39 22ZM18 21H47V25H18Z"/>','<path d="M8 46V19Q8 2 24 2Q41 2 41 19V46H34V18L17 13V46Z"/>','<path d="M11 19Q11 2 24 3Q37 3 37 19L24 12Z"/><circle cx="7" cy="24" r="7"/><circle cx="41" cy="24" r="7"/><circle cx="7" cy="36" r="5"/><circle cx="41" cy="36" r="5"/>','<path d="M10 19L7 5L18 9L25 1L30 8L39 4L37 19L21 13Z"/>'][s]??'<path d="'+qm[s-4][1]+'"/>')+"</g>":'<path fill="#42a6df" d="M17 7L4 13V32H11L14 22V42H34V22L37 32H44V13L31 7Q24 14 17 7Z"/>'+['<path stroke="white" stroke-width="4" d="M19 11V41M28 11V41"/>','<ellipse cx="24" cy="9" rx="11" ry="8" fill="#16406e"/><path fill="#113258" d="M19 26H29L33 35H15Z"/>','<path fill="#122f57" d="M14 9H19V18H29V9H34V44H25V35H23V44H14Z"/>'].concat(Ym.map(([,c])=>'<path stroke="#ffdf80" stroke-width="3.5" fill="none" d="'+c+'"/>'))[s];r.innerHTML='<svg viewBox="0 0 48 48">'+a+"</svg>",r.onclick=()=>{t.selectedIndex=s,kl()},e.append(r)})}}X6();const gs=dt("portal"),ps=dt("start");let ao=!1;const yu=n=>dt(n).selectedIndex,Zm=n=>parseInt(dt(n).value.slice(1),16);function kl(){Vb(!!yu("figure"),Zm("tone"),yu("hair"),Zm("paint"),yu("suit")),Uo=!0}const ni=dt("portrait"),vl=new Ba,xc=new Rl,P3=new mo(16773338,2.2),L3=new mo(8839167,3);P3.position.set(-3,5,4);L3.position.set(3,3,-3);vl.add(P3,L3,new Al(16777215,11322848,1.65));vl.background=new Vt(2309461);const I3=new te(new en(.74,.78,.065,64),new Le({color:1319990}));I3.position.y=-.04;const D3=new te(new Hn(.73,.012,8,64),new pn({color:16743222}));D3.rotation.x=H/2;vl.add(I3,D3);let Uo=!0,Zp=-.36,Ud=0;function q6(){const n=ni.clientWidth,t=ni.clientHeight;if(!n||!t)return;Uo=!1;const e=Math.min(devicePixelRatio,2);ni.width=Math.round(n*e),ni.height=Math.round(t*e),In.setPixelRatio(e),In.setSize(n,t,!1);const i=Math.max(2.56,1.65*t/n),s=i*n/t;Object.assign(xc,{left:-s/2,right:s/2,top:i/2,bottom:-i/2}),xc.position.set(0,2.18,7),xc.lookAt(0,1.04,0),xc.updateProjectionMatrix();const r=St.position.clone(),o=St.rotation.y,a=St.parent,c=St.visible;St.visible=!0,vl.add(St),St.position.set(0,.025,0),St.rotation.y=Zp,In.render(vl,xc),ni.getContext("2d").drawImage(wo,0,0,ni.width,ni.height),a.add(St),St.visible=c,St.position.copy(r),St.rotation.y=o}ni.onpointerdown=n=>{ni.setPointerCapture(n.pointerId),Ud=n.clientX};ni.onpointermove=n=>{ni.hasPointerCapture(n.pointerId)&&(Zp+=(n.clientX-Ud)*.015,Ud=n.clientX,Uo=!0)};ni.onkeydown=n=>{(n.key==="ArrowLeft"||n.key==="ArrowRight")&&(Zp+=n.key==="ArrowLeft"?-.4:.4,Uo=!0)};const $p=new ResizeObserver(()=>Uo=!0);$p.observe(ni);dt("avatar").oninput=dt("avatar").onchange=kl;kl();dt("avatar").onsubmit=n=>{n.preventDefault(),kl(),c3(),$p.disconnect(),!Eo&&!q3&&(dt("loading").hidden=!1,Od=!0),Eo=!1,ps.hidden=!0,Ol(),Xc=performance.now()};dt("view").onclick=()=>{ao=!ao,dt("view").textContent=ao?"Verfolger":"Ich-Sicht"};dt("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{document.body.classList.toggle("compact"),Ol()}};const Y6=[{name:"Gruselhaus · Kids",x:23,z:-42,url:"./kids.html"},{name:"REVIER",x:88,z:119,url:"https://thronluemmel-cmyk.github.io/revier-spiel/"},{name:"WKST · Kollektion",x:-25,z:-319,url:"./shop.html"}];let ri;function jp(){if(!ri||!gs.hidden)return;xr(),li.clear(),Ki(),Kn=-1,mt=0;const n=document.createElement("iframe");n.title=ri.name,n.sandbox.add("allow-scripts","allow-same-origin","allow-pointer-lock"),n.src=ri.url,gs.hidden=!1,Fa(),gs.append(n),n.focus()}dt("visit").onclick=jp;function U3(){gs.querySelector("iframe")?.remove(),gs.hidden=!0,window.focus(),li.clear(),Ki(),Xc=performance.now()}dt("back").onclick=U3;window.addEventListener("message",n=>{n.source===gs.querySelector("iframe")?.contentWindow&&n.data==="mw-return"&&U3()});const N3=wr.find(n=>n.name==="KRALLENKÖNIG");let we;const Ml=new WeakMap;let Ge,ai=!1,ve=!1,$i=!1,cf=!1,dr=!1;function yl(n,t){return Cl(n,t,0)!==void 0}function Ns(n){return Ge?Ge.y:ve?cp(n.x,n.z,n.y)??n.y:Jt(n.x,n.z)}function F3(n,t){if(ve){if(n.y<.5&&n.z>=9&&Math.abs(n.x+20)<4.2){ve=$i=ai=!1;return}}else{if(t<9||n.z>=9||Math.abs(n.x+20)>cr||n.y>1)return;ve=!0}const e=Ns(n);ai=e>=19.79,$i=e>=13.99}function Z6(n,t,e,i){return Ge?pp(Ge,t,e,i+.1):ve?n.y<.5&&Math.abs(t+20)<4.1-i&&e>=9&&n.z<9?!0:oS(t,e,n.y,i+.08):Math.abs(e)<3.3+i&&[52.05,59.95,62.05,69.95].some(s=>Math.abs(s-t)<.65+i)?!1:n.z>=9&&e<=9&&Math.abs(t+20)<=4.02-i?!0:lp(t,e,0,i<.6?2.16:xt?3.1:j?.truck?3.55:2.05)}const ji=new Set;let $m;function z3(n,t=!0){if($m)return;const e=(Do()?.root||St).position,i=eb(n,e,[...xi,...Er,...ji,...ys,{root:St,radius:.52}]),s=$m=tb(),r=wr[0].root.children.find(o=>o instanceof te&&o.geometry instanceof Un);if(r&&s.root.add(r.clone()),Pd[1].push(s),i&&(s.root.position.copy(i.pos),s.root.rotation.y=s.yaw=i.yaw,ji.add(s),Gt.add(s.root)),t){const o=document.createElement("div");o.className="prize",o.setAttribute("role","status"),o.textContent="★ Dacia Bigster freigeschaltet!  ·  Auswahl › Monstertrucks",document.body.append(o),setTimeout(()=>o.remove(),5200)}}const Kp=xi.map((n,t)=>{const e=new qt;Gt.add(e),e.position.set(n.home.x,4,n.home.z),D(e,0,-.16,0,4.6,.24,5.4,16738342);const i=wr[[12,13,4,5][t]].root.clone();i.position.set(0,0,0),i.rotation.y=n.yaw,e.add(i);for(const s of[-1,1])D(Gt,n.home.x+s*2.35,3.8,n.home.z,.16,7.6,.25,3490901);return e});let bn;function $6(n){const t=xi.indexOf(n);bn={car:n,t:0,i:t},St.position.set(0,.05,0),Kp[t].children[1].visible=!1,n.root.position.y=4}function j6(n){if(!bn)return;const{car:t,i:e}=bn,i=bn.t+=n,s=Kp[e];s.position.y=4*Re(1-i/2,0,1),t.root.position.y=s.position.y,t.root.position.z=t.home.z+(t.truck?1:-1)*Re((i-2)*4,0,5),i>3.25&&(St.position.copy(t.root.position),St.position.x-=Math.sign(t.home.x)*3.1,bn=void 0,s.position.y=4,s.children[1].visible=!0)}const To=new Map;let Ch,Ph="",Jp="";function Lh(){Ch=void 0,Ph=Jp="",cf=!1}function jm(n,t,e,i=!1){const s=!!j,r=!!j?.truck,o=e?"dirt":"damage",a=i?e?"Waschzelt":"Reparaturplatz":s?e?"Waschhalle":"Werkstatt":e?"Pflegeplatz":"Tierarztpraxis";if(Ch===n&&Ph===a)return;Lh(),Ch=n,Ph=a,mt=0;const c=()=>{t[o]||(cf=s&&e,Jp="✓ "+(e?s?"Sauber":"Gepflegt":s?"Repariert":"Gesund")),O3()};Bs(a+" · "+Math.floor(t[o]*100)+" % "+(e?"Schmutz":s?"Defekt":"Krankheit")),vn(WS+" Automatisch",()=>{t[o]=0,c(),Sn()}),vn(XS(e,s)+" Selber machen",()=>{if(!t[o]){c(),Sn();return}O6(Rn,In,n,St,t,e,s,r,c,Sn)}),vn("Weiter",Sn)}function K6(n){const t=Do();if(!t||An()){Lh();return}const e=t.root.position;let i=To.get(t.root);i||(i={dirt:0,damage:0,coat:Ze||Ve()?()=>{}:D6(t.root,St,j?.truck?2.45:j?1.32:2.1)},To.set(t.root,i));const s=Pt.phase==="pit"?0:Math.abs(mt)*n,r=c=>Math.abs(e.x-c)<2.78&&Math.abs(e.z)<3.25;if(j&&Math.abs(e.x+350)<2.6&&e.y<1){const c=Math.abs(e.z+254)<3.15;if(c||Math.abs(e.z+230)<3.15){jm(t.root,i,c,!0);return}}const o=j?ve&&!$i&&r(-7.5):!pe&&r(56),a=j?$i&&!ai&&r(-8):Ze?xl()&&Math.abs(mt)<1:Ve()?!pe&&Math.hypot(e.x+29,e.z+5)<6:!pe&&r(66);if((j||xt&&!Ve())&&(o||a)){jm(t.root,i,o),xt&&i.damage>=1&&(mt=Re(mt,-3,6));return}if(Lh(),!pe||!Ve()){const c=e.z>15&&(Math.abs($s(e.x,e.z))<8||Math.abs(e.x)<9&&e.z<55);i.dirt=o?0:Math.min(1,i.dirt+HS(s,!!xt&&xt.index>0&&!Ve(),pe,c,e.z>15)),i.damage=a?0:Math.min(1,i.damage+s/25e3)}xt&&!pe&&i.damage>=1&&(mt=Re(mt,-3,6))}function O3(){const n=Do(),t=n?To.get(n.root):void 0;if(dt("meters").hidden=!t,TS(performance.now()/1e3,!!j&&cf,Ph==="Waschzelt"),!t||!n){dt("status").textContent="";return}t.coat(t.dirt);const e=Ch===n.root?Jp:"";dt("status").textContent=e||(t.damage>=1?Ve()?"Zum Heliport":Ze?"Zum Steg":j?"Zur Werkstatt":"Zum Tierarzt":"");for(const i of["dirt","damage"]){const s=Math.floor(t[i]*100),r=dt(i);r.value!==s&&(r.value=s,dt(i+"Value").textContent=s+" %")}dt("faultLabel").textContent=j||Ze||Ve()?"Defekt":"Krankheit"}function B3(){xt?.index===1&&(Vs=!0)}dt("magic").onclick=B3;function Ss(n=!1){we&&j&&!we.onRoof&&(we.distance=0,we.pose(j)),we=void 0,n&&Ml.delete(N3),xr(),Ge=void 0,kg(xt?.root),Lh(),zp(),E3(),ns=void 0,Rh=!1,Sn(),Fa(),Ze=!1,Ug(),ai=$i=!1,cf=!1,ve=!1,dr=!1,bn=void 0,Kp.forEach(t=>{t.position.y=4,t.children[1].visible=!0}),Vs=!1,Bp(0),xt=void 0,pe=!1,Gt.add(St),wc(!1);for(const t of ys)t.root.position.copy(t.home),t.root.rotation.y=t.yaw=t===Ys?H/2:0,t.animate(0,0,!1);if($h(),n){for(const t of ji)t.root.removeFromParent();ji.clear()}if(n)for(const t of[...xi,...Er])t.root.position.copy(t.home),t.yaw=t.root.userData.army?H/2:t.truck||Er.includes(t)?0:H,t.root.rotation.set(0,t.yaw,0,"YXZ");j=void 0,St.visible=!0,St.rotation.y=0,St.position.set(0,.05,-1),mt=Ti=Zt=Pn=0,oi=.21}dt("reset").onclick=()=>Ss(!Pt.phase);dt("lake").onclick=()=>{Ss(),St.position.set(140,.4,558),Zt=St.rotation.y=0,oi=.3};dt("stable").onclick=()=>{Ss(),St.position.set(38,.05,6.7),Zt=St.rotation.y=H,oi=.29};function Li(n,t,e,i=!1){const s=(j?.root||xt?.root||St).position,r=Ge?.y??(ve?s.y:i?Jt(n,t):s.y);return Z6(s,n,t,e)&&(Pt.phase!=="go"||T3(n,t))&&!Gi(n,t,e,ve?12:r,!!j?.truck,i,Xp())&&[...xi,...Er,...ji,...ys].every(o=>o===j||o===xt||Math.hypot(n-o.root.position.x,t-o.root.position.z,r-o.root.position.y)>e+o.radius)}function Qp(){return[...xi,...Er,...ji].find(n=>St.position.distanceTo(n.root.position)<n.radius+1.6)}let Mn=0;function k3(){return ys.find(n=>St.position.distanceTo(n.root.position)<n.radius+1.66)}function t1(){if(!(we&&!we.onRoof)){if(An()&&Qe!=="parked"){cb();return}if(!(fh()||Pt.phase||Bl())){if(Ze){if(!xl()||Math.abs(mt)>2){Mn=performance.now()+1400;return}Ug(),Ze=!1,wc(!1),St.position.set(140,.4,562),Zt=St.rotation.y=H,mt=Pn=Mn=0;return}if(!j&&!xt&&A3()&&xl()){xr(),Ze=!0,Zt=Jn.rotation.y,mt=Pn=Mn=0,wc(!0),St.position.copy(Jn.position),St.position.y+=.21,St.rotation.y=Zt;return}if(!bn){if(xt){if(pe||Math.abs(mt)>1){Mn=performance.now()+1500;return}const n=xt.root.position;for(let t=0;t<16;t++){const e=Zt+H/2+t*H/8,i=n.x+(xt.radius+.83)*Math.sin(e),s=n.z+(xt.radius+.83)*Math.cos(e);if(!(!Li(i,s,.43)||Math.abs(Ns(new I(i,n.y,s))-n.y)>1)){xt.animate(0,0,!1),Gt.add(St),St.visible=!0,wc(!1),St.position.set(i,Ns(new I(i,n.y,s))+.05,s),St.rotation.y=Zt,Vs=!1,Bp(0),xt=void 0,Pn=mt=Mn=0;return}}Mn=performance.now()+1500;return}if(!j&&(xt=k3())){Ge&&xt.index===1&&(Vs=!0),xr(),An()&&ab(),St.visible=!Ve()&&!An(),xt.root.add(St),St.position.set(0,.94,0),St.rotation.y=0,wc(!0),Zt=xt.yaw,mt=Pn=Mn=0,oi=.27;return}if(j){if(Math.abs(mt)>1||j.root.position.y>Ns(j.root.position)+.1){Mn=performance.now()+1400;return}const n=j.root.position;for(let t=0;t<16;t++){const e=j.yaw+H/2+t*H/8,i=n.x+Math.sin(e)*(j.radius+.94),s=n.z+Math.cos(e)*(j.radius+.94);if(!(!Li(i,s,.41)||Math.abs(Ns(new I(i,n.y,s))-n.y)>1.25)){St.position.set(i,Ns(new I(i,n.y,s))+.05,s),St.visible=!0,Fa(),we=void 0,j=void 0,Zt+=Pn,Pn=0,Mn=0;return}}Mn=performance.now()+1400}else{if(j=Qp(),!j)return;xr();const n=j.root.position;we=Ml.get(j),Ge=we?.deck,ve=!we&&n.y>.001&&Math.abs((cp(n.x,n.z,n.y)??-2)-n.y)<.2,ai=ve&&n.y>=19.79,$i=ve&&n.y>=13.99,St.visible=!1,Zt=j.yaw,Pn=0,mt=Ti=0}}}}}const ls=b6(In,n=>{if(Ss(),Mn=0,"index"in n){const t=n.index;ys[t].root.removeFromParent(),ys[t]=n,Gt.add(n.root)}else{const t=xi.includes(n)?xi.indexOf(n):n.truck?0:2;Ml.delete(n);const e=xi[t];e!==n&&e.root.position.distanceTo(e.home)>5.5?ji.add(e):e.root.removeFromParent(),ji.delete(n),xi[t]=n,Gt.add(n.root)}if(Ss(),!("index"in n)){n.root.position.copy(n.home),n.yaw=n.truck?0:H,n.root.rotation.set(0,n.yaw,0,"YXZ"),$6(n);return}St.position.copy(n.home),St.position.z+=n.radius+.96,t1()});function H3(){if(An()&&Qe!=="parked"||Pt.phase||bn)return;li.clear(),Ki(),Kn=-1;const n=j||Qp();ls.show(Ve()?3:xt||Math.abs(St.position.x-38)<15&&Math.abs(St.position.z+3)<12&&!j?2:n?Number(n.truck):St.position.z>0?1:0)}dt("browse").onclick=H3;dt("action").onclick=t1;window.onkeydown=n=>{if(!(!ps.hidden||!gs.hidden||bn)){if(!Rn.hidden){n.code==="Escape"&&Sn();return}if(!ls.open&&n.code==="KeyE"&&!n.repeat&&(hn||Pt.phase)){C3();return}if(!ls.open&&n.code==="KeyC"&&!n.repeat&&dt("view").click(),!ls.open&&n.code==="KeyE"&&ri&&!n.repeat){jp();return}if(ls.open){n.code==="Escape"&&ls.close();return}if(n.code==="KeyM"){H3();return}n.code==="Space"&&n.preventDefault(),!n.repeat&&n.code==="KeyE"&&t1(),n.code==="KeyG"&&B3(),n.code==="KeyR"&&Ss(!Pt.phase),li.add(n.code)}};window.onkeyup=n=>li.delete(n.code);let V3=0,G3=0;wo.onpointerup=n=>{if(Kn!==n.pointerId||Math.hypot(n.clientX-V3,n.clientY-G3)>8||!ps.hidden||ls.open||!Rn.hidden||!gs.hidden||bn||KS(xn,n.clientX,n.clientY,z3)||!ri)return;const t=new Sv;t.setFromCamera(new ot(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),xn);const e=new I(ri.x,3,ri.z+(ri.x===88?6:-7));t.ray.intersectsBox(new Ar().setFromCenterAndSize(e,new I(ri.x<0?28:16,9,13)))&&jp()};let Kn=-1,Nd=0,Fd=0,Ih=-1;wo.onpointerdown=n=>{V3=n.clientX,G3=n.clientY,Kn=n.pointerId,wo.setPointerCapture(Kn),Nd=n.clientX,Fd=n.clientY};wo.onpointermove=n=>{if(Kn!==n.pointerId)return;const t=(n.clientX-Nd)*.006;j||xt||Ze?Pn-=t:Zt-=t,oi=Re(oi+(n.clientY-Fd)*.004,-.31,.55),Nd=n.clientX,Fd=n.clientY};wo.onlostpointercapture=()=>Kn=-1;function W3(n){if(n.pointerId!==Ih)return;const t=za.getBoundingClientRect(),e=n.clientX-t.left-t.width/2,i=n.clientY-t.top-t.height/2,s=Math.max(38,Math.hypot(e,i));Eh=e/s,Th=-i/s,R3.style.transform="translate("+Eh*38+"px,"+-Th*38+"px)"}za.onpointerdown=n=>{Ih=n.pointerId,za.setPointerCapture(Ih),W3(n)};za.onpointermove=W3;function Ki(){Ih=-1,Eh=Th=0,R3.style.transform=""}za.onlostpointercapture=Ki;for(const[n,t]of[["rise","Space"],["lower","KeyF"]]){const e=dt(n);e.onpointerdown=i=>{e.setPointerCapture(i.pointerId),li.add(t)},e.onlostpointercapture=()=>li.delete(t)}window.onblur=()=>{li.clear(),Ki(),Kn=-1};const Ei=n=>Number(li.has(n)),zd=1.12;function J6(n,t){if(!Li(n.x,n.z,zd,!0))for(let e=1;e<=18;e++)for(let i=0;i<32;i++){const s=t+(i%2?1:-1)*Math.ceil(i/2)*H/16,r=.18*Math.sin(s),o=.18*Math.cos(s),a=n.x+e*r,c=n.z+e*o;if(!Li(a,c,zd,!0))continue;let l=!0;for(let h=1;h<e;h++){const f=n.x+h*r,d=n.z+h*o;if(Gi(f,d,.12,Jt(f,d),!0)){l=!1;break}}if(l){n.set(a,Jt(a,c),c);return}}}function Q6(n,t,e){if(!xt)return;const i=xt.root.position;if(Ve()&&pe&&Eb(i)){const u=[[2,-26],[-4,-25],[-11,-24],[-17,-25],[0,-30],[6,-30],[-5,-32]].map(([m,x])=>new I(m,Jt(m,x),x)).find(m=>!Gi(m.x,m.z,xt.radius,m.y)&&[...xi,...Er,...ji,...ys].every(x=>x===xt||x.root.position.distanceTo(m)>xt.radius+x.radius));if(u){Tb(i,u),li.clear(),Ki(),Kn=-1,mt=Ti=Pn=Mn=0;return}}const s=!Ve()&&(To.get(xt.root)?.damage??0)>=1;let r=Ei("Space")-Ei("KeyF");if(s){if(Ge&&(Ge=void 0,pe=!0),r=0,pe){if(!ns)for(let u=0;u<=210&&!ns;u+=2)for(let m=0;m<48;m++){const x=m*H/24,p=i.x+u*Math.sin(x),g=i.z+u*Math.cos(x);if(!pd(p,g)&&!$r(p,g,2)&&!yl(p,g)&&!Va(p,g)&&Li(p,g,1.65,!0)){ns=new I(p,Jt(p,g),g);break}}if(e=t=mt=0,ns){const u=ns.x-i.x,m=ns.z-i.z,x=Math.hypot(u,m);if(x>.15){const p=Math.min(x,n*10),g=i.x+u*p/x,M=i.z+m*p/x;Gi(g,M,xt.radius,i.y)||$r(g,M,1.5)&&i.y<39||i.y<Jt(g,M)+1?i.y+=n*8:(i.x=g,i.z=M,xt.yaw=Math.atan2(u,m))}else r=-.55}}}else ns=void 0;if((xt.canFly||Vs)&&r>0&&!pe){if(!Ge&&(ve&&!ai||yl(i.x,i.z))){mt=0,Mn=performance.now()+900,xt.animate(n,0,!1);return}!Ge&&!ai&&$r(i.x,i.z,.65)?Mn=performance.now()+1200:(Ge=void 0,pe=!0,ve=$i=ai=!1)}Zt=xt.root.rotation.y=xt.yaw-=t*n*(pe?1.65:2.26),Kn<0&&(Pn*=Math.exp(-4*n));const o=s&&!pe?6:Ve()?pe?32:0:pe?23:11;Ve()&&!pe&&(e=0),mt=he.damp(mt,e<0?e*4:e*o,6,n);const a=i.x+Math.sin(Zt)*mt*n,c=i.z+Math.cos(Zt)*mt*n;function l(u,m,x){return lp(u,m,x,3.45)&&!Gi(u,m,xt.radius,x)&&(!$r(u,m,Ve()?3.72:.65)||x>=(Math.abs(u)<19&&Math.abs(m)<16?19.8:9.5))&&(x>Jt(u,m)+3.5||Li(u,m,xt.radius))}if(!pe&&!Ve()){if(e*mt<0){mt=0;return}!ve&&!Ge&&J6(i,Zt+(mt<0?H:0));const u=i.x,m=i.z;X3(i,Math.sin(Zt)*mt*n,Math.cos(Zt)*mt*n,zd,!0),Ge||F3(i,m),Math.hypot(i.x-u,i.z-m)<1e-5&&(mt=0)}else(pe?l(a,c,i.y):Li(a,c,xt.radius))?(i.x=a,i.z=c):(Math.abs(mt)>2?_l():oo=!0,mt=0);const h=pe?pd(i.x,i.z):void 0,f=h&&i.y>=h.y-.001,d=f?h.y:pe?Jt(i.x,i.z):Ns(i);if(pe){let u=Re(i.y+r*10*n,d,100);if(h&&f&&u<=h.y+.001&&r<=0){const m=Ve()?h.garage?3.2:3.35:xt.radius+.25;if(!s&&pp(h,i.x,i.z,m)&&[...xi,...Er,...ji,...ys].every(p=>p===xt||p.root.position.distanceTo(i)>xt.radius+p.radius)){Ge=h,i.y=h.y,pe=ve=$i=ai=!1,mt=Ti=Mn=0,Ki(),xt.animate(n,0,!1);return}Mn=performance.now()+900,u=Math.max(h.y+.22,i.y)}u>=i.y||l(i.x,i.z,u)?i.y=u:r<0&&(Mn=performance.now()+900,Gi(i.x,i.z,xt.radius,u)&&_l()),i.y<=d+.001&&r<=0&&!f&&!$r(i.x,i.z,.65)&&Li(i.x,i.z,xt.radius,!Ve())&&(pe=ve=!1,ns=void 0)}pe||(i.y=d),xt.animate(n,Math.abs(mt)/Math.max(1,o),pe),Bp(n,Vs&&pe?i:void 0,Zt)}function X3(n,t,e,i,s=!1){if(!t&&!e)return;if(Li(n.x+t,n.z+e,i,s)){n.x+=t,n.z+=e,s||(dr=!1);return}const r=Math.hypot(t,e);let o=0,a=0,c=0;function l(f,d){const u=t*f+e*d;u>c&&Li(n.x+f,n.z+d,i,s)&&(c=u,o=f,a=d)}l(t,0),l(0,e);for(let f=1;(j||s)&&f<=5;f++){const d=f*H/12,u=Math.cos(d),m=Math.sin(d);if(u*u*r*r<=c)break;for(const x of[-1,1])l((t*u-e*m*x)*u,(t*m*x+e*u)*u)}const h=Math.sqrt(c)/r;if(h>.035&&(n.x+=o,n.z+=a),(j||s&&!Ge)&&h<.65&&(Math.abs(mt)>2.2?_l():oo=!0),j&&(h<=.035?mt=0:dr||(mt*=Math.max(.35,h)),h>.035)){const f=Math.atan2(o*Math.sign(mt),a*Math.sign(mt)),d=Math.atan2(Math.sin(f-Zt),Math.cos(f-Zt));j.yaw+=Re(d,-.012,.012)}s||(dr=!0)}function tw(n){if(fh()&&xt&&Ve()){const E=Ab(n,xt.root);xt.animate(n,0,!E),Zt=xt.yaw=xt.root.rotation.y,E&&(pe=ve=$i=ai=!1,mt=Ti=Pn=0,oi=.27,li.clear(),Ki());return}if(bn){j6(n);return}Mu=oo?0:Mu+n,Mu>.18&&(Rh=!1),oo=!1;const t=(xt?.root||j?.root||St).position;if(x6(n,t,!!j&&!ve&&!we,Li,i6(j)?Zt:void 0)&&(Math.abs(mt)>2?_l():oo=!0,mt*=.965),n6(n,j,mt),Pt.phase&&Pt.phase!=="go"){if(R6(n),Pt.phase==="finish"&&Pt.elapsed>=(Pt.laps===1?3:5)){qp(446.9,-334,0);return}Zt=Pt.car.yaw,mt=0;return}if(y6(n,(xt?.root||j?.root||St).position,!!j&&!we,Li),K6(n),!Rn.hidden)return;const e=Re(Eh+Ei("KeyD")-Ei("KeyA"),-1,1),i=Re(Th+Ei("KeyW")-Ei("KeyS"),-1,1),s=t.z>15&&(Math.abs($s(t.x,t.z))<8||Math.abs(t.x)<9&&t.z<55),r=j||xt||Ze?Math.abs(mt):Math.min(1,Math.hypot(e,i))*5.7,o=4*(s?520:t.z>15?960:3800);if(Ah=Math.min(1,Ah+r*n/o),Ze){Kn<0&&(Pn*=Math.exp(-4*n)),Zt-=e*n*1.72,mt=he.damp(mt,Ei("Space")?0:i*(i<0?6:20),Ei("Space")?7:2.4,n),bb(Zt,mt,n)||(Math.abs(mt)>2?_l():oo=!0,mt=0),St.position.copy(Jn.position),St.position.y+=.21,St.rotation.y=Zt;return}if(An()){mt=hb(n,e,i,Ei("Space")-Ei("KeyF")),Zt=yn.yaw,pe=yn.root.position.y>.1,Kn<0&&(Pn*=Math.exp(-n*4));return}if(xt){Q6(n,e,i);return}const a=(j?.root||St).position;if(j===N3&&!ve&&!Pt.phase){if(!we&&!Ge&&i>.1&&mt>=0&&(we=YS(j,E=>[...xi,...Er,...ji,...ys].some(A=>A!==j&&A.root.position.distanceTo(E)<2.36+A.radius)),we)){we.velocity=Math.min(10,mt),Fa(),dr=!1,Pn=Ti=0;for(const E of j.wheels)E.position.y=j.r,E.userData.bump=0}if(we){we.step(j,n,i,!!Ei("Space")),Zt=j.yaw,mt=we.velocity,Ge=we.onRoof?we.deck:void 0,we.onRoof?Ml.set(j,we):Ml.delete(j),we.distance||(we=void 0,dr=!1);return}}let c=0,l=0;if(j){const E=a.y<=Ns(a)+.08+(j.truck?Math.max(...j.wheels.map(w=>w.userData.bump||0)):0);if(E){const w=To.get(j.root)?.damage??0,S=1-.5*w*w,P=Math.min(ve?9:1/0,j.max*(a.z>15&&!j.truck?.61:1))*S,N=pg(mt,i,!!Ei("Space"));N?mt=Math.sign(mt)*Math.max(0,Math.abs(mt)-N*n):mt+=i*n*(j.truck?10:13),mt=Re(mt,-9*S,P),mt*=Math.exp(-vo(a.x,a.z)*n*1.5),j.yaw-=e*n*(dr&&Math.abs(mt)<2?(i||Math.sign(mt)||1)*.65:Re(mt/4,-1,1))*(2.2-Math.abs(mt)*.025)}if(ve&&Math.abs(e)<.16)if(ai&&a.x>13&&a.z>=-4.4&&a.z<6&&mt>0&&Math.cos(j.yaw)>-.28){const w=Math.atan2(10-a.x,-a.z)-j.yaw;j.yaw+=Re(Math.atan2(Math.sin(w),Math.cos(w)),-2.14*n,2.14*n)}else j.yaw=aS(a,j.yaw,mt,n);Zt=j.yaw,Kn<0&&(Pn*=Math.exp(-4*n));const A=E&&!ve&&!j.truck&&a.z<-15&&a.x<230&&!yl(a.x,a.z),C=Zt+r6(n,e,mt,A);c=Math.sin(C)*mt*n,l=Math.cos(C)*mt*n;for(const w of j.wheels)w.rotation.x+=mt*n/j.r}else{const E=Math.min(1,Math.hypot(e,i)),A=n*5.7/Math.max(1,Math.hypot(e,i));c=(i*Math.sin(Zt)-e*Math.cos(Zt))*A,l=(i*Math.cos(Zt)+e*Math.sin(Zt))*A,E>.01&&(St.rotation.y=Math.atan2(c,l)),Xm+=n*11*E,Jg(Xm,E)}const h=j?.radius??.39,f=a.z;if(X3(a,c,l,h),Pt.phase==="go"&&(C6(n),String(Pt.phase)==="finish"&&(mt=0)),Bl()&&j){const E=he.smoothstep(-Rr(a.x,a.z),0,4);a.y=E*(-1.14+.09*Math.sin(performance.now()*.003)),Ti=0,mt=Re(mt,-7,16),j.root.rotation.set(.035*E*Math.sin(performance.now()*.002),Zt,.05*E*Math.cos(performance.now()*.003),"YXZ");return}if(j&&(dr||a.z>=-15||a.x>=230?Fa():o6(a,Zt,j.wheels)),Ge&&!j){a.y=Ge.y+.05;return}const d=ve;F3(a,f);let u=Ns(a);if(!j){const E=vo(a.x,a.z);a.y=Va(a.x,a.z)?.4:u+.05+E;return}const m=j.wheels.map(E=>{const{x:A,z:C}=E.position,w=j.truck?vS(a.x+A*Math.cos(Zt)+C*Math.sin(Zt),a.z-A*Math.sin(Zt)+C*Math.cos(Zt)):0;return E.userData.bump=w,w}),x=m.reduce((E,A)=>E+A)/4;u+=x;const p=a.y;Ti-=22*n,a.y+=Ti*n,ve||d?(a.y=u,Ti=0):a.y<=u&&(a.y=u,Ti=x>0?0:Re((u-p)/n,0,10));const g=Math.sin(Zt),M=Math.cos(Zt),v=(E,A)=>ve?cp(E,A,a.y)??u:Jt(E,A),_=(E,A)=>Math.atan2(v(a.x+E,a.z+A)-v(a.x-E,a.z-A),2),y=j.root.rotation;y.y=Zt,y.x=he.damp(y.x,a.y>u+.05?-Math.atan2(Ti,Math.abs(mt)+1):-_(g,M)+Math.atan2(m[0]+m[2]-m[1]-m[3],6.16),10,n),y.z=he.damp(y.z,_(M,-g)+Math.atan2(m[2]+m[3]-m[0]-m[1],5.6),10,n),j.wheels.forEach((E,A)=>{const C=m[A]-x+E.position.z*Math.sin(y.x)-E.position.x*Math.sin(y.z);E.position.y=he.damp(E.position.y,j.r+(x?Re(C,-.42,.52):0),35,n)})}function ew(){O3();const n=(xt?.root||j?.root||St).position,t=Zt+Pn,e=j===Ii||j===bo||j===Zs||!!j?.root.userData.army,i=n.clone();i.y+=e?2.45:Ze?1.35:xt?1.85:j?j.root.userData.bigster?1.53:j.truck?1.55:1:1.23;const s=An()?22:e?10:Ze?8.3:ve?7.2:Ve()?11:xt?7:j?8.6:4.7,r=new I(-Math.sin(t),(e?Math.max(.56,Math.tan(oi)):Math.tan(oi))+(ve&&yl(n.x,n.z)?.08:0),-Math.cos(t));xn.position.copy(i).addScaledVector(r,.25);for(let m=.3;m<=s+.01;m+=.2){const x=i.clone().addScaledVector(r,m);if(ve&&!ai&&Math.abs(x.x)<15&&Math.abs(x.z)<12&&x.y>($i?19.23:13.45)||!lp(x.x,x.z,x.y-.28,.48)||Gi(x.x,x.z,.18,x.y,!1,!1,Xp())||pe&&$r(x.x,x.z)&&x.y<(Math.abs(x.x)<19?21:9.5)||x.y<Jt(x.x,x.z)+.25)break;xn.position.copy(x)}if(e&&!ao){const m=xn.position.distanceTo(i);m<6&&(xn.position.y+=6-m)}An()&&(xn.position.set(n.x-22*Math.sin(t),n.y+5+Math.tan(oi)*12,n.z-22*Math.cos(t)),i.y+=1.3),xn.lookAt(i),bn&&(xn.position.set(0,3.8,0),xn.lookAt(bn.car.root.position.clone().add(new I(0,1.3,0)))),ao&&!bn&&(xn.position.copy(n),xn.position.y+=j?j.root.userData.bigster?1.53:j.truck?2.45:1.32:xt?An()?3.2:Ve()?1.85:2.68:1.81,xn.rotation.set(.16-oi-(An()?yn.root.rotation.x:j?.root.rotation.x||0),t+H,0,"YXZ")),ri=Ge||pe||bn?void 0:Y6.find(m=>Math.hypot(n.x-m.x,n.z-m.z)<9),dt("visit").hidden=!ri,dt("visit").textContent=ri?"E · "+ri.name:"",gS(n);const o=performance.now()*.001;Zb(n),lg(o,n),jS(o,n),rb(o,n,Zt,An()?8:Ve()?4:j||Ze?3:xt?2:1.35,An()?4:Ve()?3.6:j?.truck||xt?2.8:j||Ze?1.95:1.65),_b(Gt,o,n,!j&&!Ze&&!xt&&!pe&&!bn&&!Ge&&!ve&&!Pt.phase),Sb(o,Ze?mt:0,Bl()?n:void 0,Zt,mt),IS(o),_3(o,n),Wg(o,n),Yg(o,n),p6(o,j,mt),zg(o,n),dt("zone").textContent=n.z>526&&Rr(n.x,n.z)<55?Ze?"Bergsee":Va(n.x,n.z)?"Bootssteg":"Strand":n.x>230&&n.z<=15?"Stadtpark":n.x>230&&n.z>15&&n.z<460?"Bergpass":ve&&yl(n.x,n.z)?th(n.y)<0?"Spiralrampe":["Waschstraße","Service","Auto-Show"][th(n.y)]+(Math.cos(Zt)>0?" →":" ←"):ai?"3. OG · Autoausstellung":$i?"2. OG · Werkstatt":ve?"1. OG · Waschstraße":Math.abs(n.z)<6&&n.x>51&&n.x<71?n.x<61?"Pflegeplatz":"Tierarztpraxis":Math.abs(n.x-25)<18&&Math.abs(n.z+50)<17?"Gruselhaus Albersdorf":n.x>53&&n.z>78?"Hüttenwald":n.x>58&&n.x<86&&n.z>14&&n.z<71?"Koppeln":n.x>24&&n.x<52&&n.z>14&&n.z<48?"Reitplatz":Math.abs(n.x+29)<9&&Math.abs(n.z+5)<9?"Heliport":Math.abs(n.x-38)<15&&Math.abs(n.z+3)<12?"Reitstall":Math.abs(n.z)<13&&Math.abs(n.x)<16?"Ultimative Garage":n.z>15?"Offroad":"City",dt("speed").textContent=j?j.name+"  ·  "+Math.round(Math.abs(mt)*3.6)+" km/h":"";const a=Qp(),c=dt("action");c.hidden=!j&&!a,c.textContent=j?performance.now()<Mn?"Anhalten und Platz suchen":"Aussteigen":"Einsteigen · "+(a?.name??"");const l=xt||!j&&k3();if(l&&(c.hidden=!1,c.textContent=xt?pe?"Flug · "+Math.round(n.y-Jt(n.x,n.z))+" m":Ve()?"Aussteigen":"Absteigen":(l.index>=4?"Einsteigen · ":"Aufsteigen · ")+l.name,xt&&performance.now()<Mn&&(c.textContent=pe?"Freie Landefläche suchen":!Ge&&!ai&&$r(n.x,n.z,.65)?"Erst ins Freie reiten":"Anhalten und Platz suchen")),xt&&(dt("speed").textContent=xt.name+" · "+Math.round(Math.abs(mt)*3.6)+" km/h"),dt("magic").hidden=xt?.index!==1||Vs,dt("flight").hidden=!xt?.canFly&&!Vs,document.querySelector("footer").textContent=xt?(Ve()?"WASD · Fliegen   /   E · Aussteigen":"WASD · Reiten   /   E · Absteigen")+(xt.canFly||Vs?"   /   Leertaste · Steigen   /   F · Sinken & landen":xt.index===1?"   /   G · Zauber erwecken":""):"WASD · Bewegen   /   Maus ziehen · Umsehen   /   E · Ein- & Aufsteigen   /   Leertaste · Handbremse",Ze||!j&&!xt&&A3()){if(c.hidden=Ze&&!xl(),c.textContent=Ze?xl()?Math.abs(mt)>2?"Zum Anlegen bremsen":"Am Steg aussteigen":"Zum Steg zurück":"Einsteigen · Motorboot",Ze){const m=140-n.x,x=562-n.z,p=Math.atan2(m,x)-Zt,g=["↑","↖","←","↙","↓","↘","→","↗"][(Math.round(p*4/H)%8+8)%8];dt("speed").textContent=Math.round(Math.abs(mt)*3.6)+" km/h · "+g+" Steg "+Math.round(Math.hypot(m,x))+" m"}document.querySelector("footer").textContent="WASD · Boot steuern   /   Leertaste · Bremsen   /   E · Am Steg ein- und aussteigen"}W6(n);const h=An()?"↓ Sinken":"↓ Landen",f=An()?"↑ Steigen":"↑ Fliegen";dt("lower").textContent!==h&&(dt("lower").textContent=h,dt("rise").textContent=f),An()&&(dt("zone").textContent={parked:"Militärbasis",roll:"Startlauf",climb:"Steigflug",cruise:"Eurofighter",return:"Rückflug",approach:"Landeanflug",brake:"Ausrollen",taxi:"Zur Parkposition"}[Qe],dt("flight").hidden=Qe!=="cruise",c.hidden=Qe!=="cruise"&&Qe!=="parked",c.textContent=Qe==="parked"?"Aussteigen":"✈ Zur Landebahn",dt("speed").textContent=Math.round(mt*3.6)+" km/h · "+Math.round(n.y)+" m",document.querySelector("footer").textContent="A/D · Kurve   /   W/S · Tempo   /   Leertaste/F · Höhe   /   E · Rückflug oder aussteigen"),Ge&&(dt("zone").textContent=Ge.garage?"Garagendach":"Hochhausdach"),Math.hypot(n.x-13,n.z-316)<17&&(dt("zone").textContent="Pfadfinderlager"),Math.hypot(n.x+117,n.z+128)<13&&(dt("zone").textContent="Krankenhaus"),(hn==="Spielhalle"||hn==="Leitstelle")&&(dt("zone").textContent=hn);const d=xt?.root||j?.root||St,u=d.visible;fh()&&(Rb(xn,n),dt("zone").textContent="Dino-Rutsche",dt("status").textContent="Dino-Rutsche",dt("speed").textContent="",c.hidden=dt("flight").hidden=dt("interact").hidden=!0),we&&(we.camera(xn,n,ao),dt("zone").textContent=we.onRoof?we.deck.garage?"Garagendach":"Hochhausdach":"Wandfahrt",dt("status").textContent=we.onRoof?"↓ Rückwärts zur Straße":"↑ Hoch · ↓ Runter",dt("interact").hidden=dt("visit").hidden=!0,c.hidden=!we.onRoof,ri=void 0,hn=""),ao&&!bn&&!fh()&&(d.visible=!1),In.render(Gt,xn),d.visible=u}Ss(!0);const Km=JS();Km&&z3(Km,!1);let q3=!1,Od=!1;const Su=()=>new Promise(n=>requestAnimationFrame(()=>n()));async function nw(){if(await Su(),await Su(),ps.hidden||Eo)return;const n=xn.clone();n.position.set(0,2.6,-5.7),n.lookAt(0,1.25,0),n.updateMatrixWorld();const t=St.position;zg(0,t),lg(0,t),_3(0,t),Wg(0,t),Yg(0,t),jg(0,0,t),Gt.updateMatrixWorld();const e=new Fh().setFromProjectionMatrix(new Me().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),i=new Ba;if(Gt.traverseVisible(r=>{r instanceof te&&e.intersectsObject(r)&&i.children.push(r)}),await In.compileAsync(i,n,Gt),await Su(),ps.hidden||Eo)return;const s=In.getViewport(new Ue);try{In.setViewport(0,0,128,80),In.render(Gt,n),q3=!0}finally{In.setViewport(s)}}const Y3=[["Ben",0,0,"#633824",0,"#e7352e","driver0"],["Noah",0,3,"#e1a553",1,"#008dae","driver1"],["Finn",0,6,"#342133",2,"#f78a12","driver2"],["Emma",1,2,"#a05a2e",2,"#ff00c8","lina"],["Mia",1,13,"#f4bd63",3,"#00ac81","driver4"],["Zoe",1,10,"#281c28",11,"#f23485","driver5"]];function iw(n){const[,t,e,i,s,r]=Y3[n];dt("figure").selectedIndex=t,dt("hair").selectedIndex=e,dt("suit").selectedIndex=s,dt("tone").value=i,dt("paint").value=r,kl()}Y3.forEach(([n,t,,,,e,i],s)=>{const r=document.createElement("button"),o=new Image;o.alt="",o.src="./"+i+".webp",r.type="button",r.style.setProperty("--team",e),r.setAttribute("aria-label",n+(t?" · Mädchen":" · Junge")),r.append(o,n),dt("drivers").append(r),r.onclick=()=>{iw(s),dt("avatar").requestSubmit()}});nw().catch(()=>{});let Xc=performance.now();function fa(n){if(Od){Od=!1,Xc=n,requestAnimationFrame(fa);return}let t=Math.min(.1,(n-Xc)/1e3);if(Xc=n,ps.hidden||Eo){const s=!ps.hidden||ls.open||!gs.hidden||!!bn||!Rn.hidden;e6(j,s),jb("city",Math.abs(ba),s),Jb(Pt.phase?"f1":Ze?"marine":j?j.truck&&!j.root.userData.bigster?"v8":"auto":An()?"jet":Ve()?"rotor":xt&&!pe?"pony":void 0,mt,s,!!xt&&!Ve()&&!An())}if(!Rn.hidden){requestAnimationFrame(fa);return}if(!ps.hidden&&Eo&&Uo&&q6(),!ps.hidden||!gs.hidden){requestAnimationFrame(fa);return}const e=t;if(S6(t),jg(n*.001,t,(Do()?.root||St).position),ls.open){ls.render(t),requestAnimationFrame(fa);return}for(;t>0&&Rn.hidden;){const s=Math.min(t,.008333333333333333);tw(s),t-=s}const i=j||(!Ve()&&!An()?xt:void 0);F6(e,i?.root,mt,i?To.get(i.root)?.damage??0:0,!!j,!!j?.truck,pe||ve||!!we||Bl()),ew(),dt("loading").hidden||(dt("loading").hidden=!0),requestAnimationFrame(fa)}requestAnimationFrame(fa);
