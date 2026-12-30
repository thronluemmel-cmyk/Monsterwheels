(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Lu="180",e2=0,Y0=1,n2=2,wp=1,Tp=2,Qi=3,Ns=0,Hn=1,On=2,Cs=0,ho=1,nl=2,Z0=3,$0=4,i2=5,sr=100,s2=101,r2=102,o2=103,a2=104,c2=200,l2=201,h2=202,f2=203,Ef=204,wf=205,u2=206,d2=207,p2=208,m2=209,g2=210,_2=211,x2=212,v2=213,M2=214,Tf=0,Af=1,Rf=2,So=3,Cf=4,Pf=5,Lf=6,Df=7,Ap=0,y2=1,S2=2,Ps=0,b2=1,E2=2,w2=3,T2=4,A2=5,R2=6,C2=7,Rp=300,bo=301,Eo=302,il=303,If=304,zl=306,Ea=1e3,ar=1001,Uf=1002,Qn=1003,P2=1004,oc=1005,vi=1006,_h=1007,cr=1008,L2=1008,ki=1009,Cp=1010,Pp=1011,wa=1012,Du=1013,gr=1014,Fi=1015,qa=1016,Iu=1017,Uu=1018,Ta=1020,Lp=35902,Dp=35899,Ip=1021,Up=1022,Mi=1023,Aa=1026,Ra=1027,Ol=1028,Nu=1029,Np=1030,Fu=1031,zu=1033,Gc=33776,Wc=33777,Xc=33778,qc=33779,Nf=35840,Ff=35841,zf=35842,Of=35843,Bf=36196,kf=37492,Hf=37496,Vf=37808,Gf=37809,Wf=37810,Xf=37811,qf=37812,Yf=37813,Zf=37814,$f=37815,jf=37816,Kf=37817,Jf=37818,Qf=37819,tu=37820,eu=37821,nu=36492,iu=36494,su=36495,ru=36283,ou=36284,au=36285,cu=36286,D2=3200,I2=3201,Fp=0,U2=1,ws="",hn="srgb",wo="srgb-linear",sl="linear",Pe="srgb",Nr=7680,j0=519,N2=512,F2=513,z2=514,zp=515,O2=516,B2=517,k2=518,H2=519,lu=35044,Ou=35048,K0="300 es",zi=2e3,rl=2001;class Io{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let J0=1234567;const ha=Math.PI/180,Ca=180/Math.PI;function Bi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function Bu(n,t){return(n%t+t)%t}function V2(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function G2(n,t,e){return n!==t?(e-n)/(t-n):0}function fa(n,t,e){return(1-e)*n+e*t}function W2(n,t,e,i){return fa(n,t,1-Math.exp(-e*i))}function X2(n,t=1){return t-Math.abs(Bu(n,t*2)-t)}function q2(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Y2(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Z2(n,t){return n+Math.floor(Math.random()*(t-n+1))}function $2(n,t){return n+Math.random()*(t-n)}function j2(n){return n*(.5-Math.random())}function K2(n){n!==void 0&&(J0=n);let t=J0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function J2(n){return n*ha}function Q2(n){return n*Ca}function tg(n){return(n&n-1)===0&&n!==0}function eg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ng(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ig(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*u,a*l);break;case"YXY":n.set(c*u,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _i(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ee(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ue={DEG2RAD:ha,RAD2DEG:Ca,generateUUID:Bi,clamp:ce,euclideanModulo:Bu,mapLinear:V2,inverseLerp:G2,lerp:fa,damp:W2,pingpong:X2,smoothstep:q2,smootherstep:Y2,randInt:Z2,randFloat:$2,randFloatSpread:j2,seededRandom:K2,degToRad:J2,radToDeg:Q2,isPowerOfTwo:tg,ceilPowerOfTwo:eg,floorPowerOfTwo:ng,setQuaternionFromProperEuler:ig,normalize:Ee,denormalize:_i};class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ar{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3];const d=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==d||l!==u||h!==g){let p=1-a;const m=c*d+l*u+h*g+f*x,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const y=Math.sqrt(v),A=Math.atan2(y,m*M);p=Math.sin(p*A)/y,a=Math.sin(a*A)/y}const _=a*M;if(c=c*p+d*_,l=l*p+u*_,h=h*p+g*_,f=f*p+x*_,p===1-a){const y=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=y,l*=y,h*=y,f*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*u-l*d,t[e+1]=c*g+h*d+l*f-a*u,t[e+2]=l*g+h*u+a*d-c*f,t[e+3]=h*g-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),d=c(i/2),u=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"YZX":this._x=d*h*f+l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f-d*u*g;break;case"XZY":this._x=d*h*f-l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>f){const u=2*Math.sqrt(1+i-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){const u=2*Math.sqrt(1+a-i-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Q0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Q0.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xh.copy(this).projectOnVector(t),this.sub(xh)}reflect(t){return this.sub(xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xh=new D,Q0=new Ar;class se{constructor(t,e,i,s,r,o,a,c,l){se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],u=i[5],g=i[8],x=s[0],p=s[3],m=s[6],M=s[1],v=s[4],_=s[7],y=s[2],A=s[5],C=s[8];return r[0]=o*x+a*M+c*y,r[3]=o*p+a*v+c*A,r[6]=o*m+a*_+c*C,r[1]=l*x+h*M+f*y,r[4]=l*p+h*v+f*A,r[7]=l*m+h*_+f*C,r[2]=d*x+u*M+g*y,r[5]=d*p+u*v+g*A,r[8]=d*m+u*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,u=l*r-o*c,g=e*f+i*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=f*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(vh.makeScale(t,e)),this}rotate(t){return this.premultiply(vh.makeRotation(-t)),this}translate(t,e){return this.premultiply(vh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const vh=new se;function Op(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Pa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sg(){const n=Pa("canvas");return n.style.display="block",n}const td={};function La(n){n in td||(td[n]=!0,console.warn(n))}function rg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const ed=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nd=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function og(){const n={enabled:!0,workingColorSpace:wo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(s.r=fo(s.r),s.g=fo(s.g),s.b=fo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ws?sl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return La("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return La("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wo]:{primaries:t,whitePoint:i,transfer:sl,toXYZ:ed,fromXYZ:nd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:i,transfer:Pe,toXYZ:ed,fromXYZ:nd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),n}const ve=og();function cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Fr;class ag{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Fr===void 0&&(Fr=Pa("canvas")),Fr.width=t.width,Fr.height=t.height;const s=Fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Fr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Pa("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=cs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(cs(e[i]/255)*255):e[i]=cs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let cg=0;class ku{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mh(s[o].image)):r.push(Mh(s[o]))}else r=Mh(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Mh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ag.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lg=0;const yh=new D;class xn extends Io{constructor(t=xn.DEFAULT_IMAGE,e=xn.DEFAULT_MAPPING,i=ar,s=ar,r=vi,o=cr,a=Mi,c=ki,l=xn.DEFAULT_ANISOTROPY,h=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Bi(),this.name="",this.source=new ku(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yh).x}get height(){return this.source.getSize(yh).y}get depth(){return this.source.getSize(yh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ea:t.x=t.x-Math.floor(t.x);break;case ar:t.x=t.x<0?0:1;break;case Uf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ea:t.y=t.y-Math.floor(t.y);break;case ar:t.y=t.y<0?0:1;break;case Uf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Rp;xn.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,i=0,s=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,_=(u+1)/2,y=(m+1)/2,A=(h+d)/4,C=(f+x)/4,R=(g+p)/4;return v>_&&v>y?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=A/i,r=C/i):_>y?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=R/s):y<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),i=C/r,s=R/r),this.set(i,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(f-x)/M,this.z=(d-h)/M,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hg extends Io{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new xn(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:vi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ku(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fs extends hg{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Bp extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class fg extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xs{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ac.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ac.copy(i.boundingBox)),ac.applyMatrix4(t.matrixWorld),this.union(ac)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vo),cc.subVectors(this.max,Vo),zr.subVectors(t.a,Vo),Or.subVectors(t.b,Vo),Br.subVectors(t.c,Vo),xs.subVectors(Or,zr),vs.subVectors(Br,Or),js.subVectors(zr,Br);let e=[0,-xs.z,xs.y,0,-vs.z,vs.y,0,-js.z,js.y,xs.z,0,-xs.x,vs.z,0,-vs.x,js.z,0,-js.x,-xs.y,xs.x,0,-vs.y,vs.x,0,-js.y,js.x,0];return!Sh(e,zr,Or,Br,cc)||(e=[1,0,0,0,1,0,0,0,1],!Sh(e,zr,Or,Br,cc))?!1:(lc.crossVectors(xs,vs),e=[lc.x,lc.y,lc.z],Sh(e,zr,Or,Br,cc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Zi=[new D,new D,new D,new D,new D,new D,new D,new D],ui=new D,ac=new Xs,zr=new D,Or=new D,Br=new D,xs=new D,vs=new D,js=new D,Vo=new D,cc=new D,lc=new D,Ks=new D;function Sh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ks.fromArray(n,r);const a=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),c=t.dot(Ks),l=e.dot(Ks),h=i.dot(Ks);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const ug=new Xs,Go=new D,bh=new D;class Uo{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):ug.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Go.subVectors(t,this.center);const e=Go.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Go,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Go.copy(t.center).add(bh)),this.expandByPoint(Go.copy(t.center).sub(bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const $i=new D,Eh=new D,hc=new D,Ms=new D,wh=new D,fc=new D,Th=new D;class Hu{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Eh.copy(t).add(e).multiplyScalar(.5),hc.copy(e).sub(t).normalize(),Ms.copy(this.origin).sub(Eh);const r=t.distanceTo(e)*.5,o=-this.direction.dot(hc),a=Ms.dot(this.direction),c=-Ms.dot(hc),l=Ms.lengthSq(),h=Math.abs(1-o*o);let f,d,u,g;if(h>0)if(f=o*c-a,d=o*a-c,g=r*h,f>=0)if(d>=-g)if(d<=g){const x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Eh).addScaledVector(hc,d),u}intersectSphere(t,e){$i.subVectors(t.center,this.origin);const i=$i.dot(this.direction),s=$i.dot($i)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,i,s,r){wh.subVectors(e,t),fc.subVectors(i,t),Th.crossVectors(wh,fc);let o=this.direction.dot(Th),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ms.subVectors(this.origin,t);const c=a*this.direction.dot(fc.crossVectors(Ms,fc));if(c<0)return null;const l=a*this.direction.dot(wh.cross(Ms));if(l<0||c+l>o)return null;const h=-a*Ms.dot(Th);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,i,s,r,o,a,c,l,h,f,d,u,g,x,p){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,d,u,g,x,p)}set(t,e,i,s,r,o,a,c,l,h,f,d,u,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/kr.setFromMatrixColumn(t,0).length(),r=1/kr.setFromMatrixColumn(t,1).length(),o=1/kr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=o*h,u=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+u*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,u=c*f,g=l*h,x=l*f;e[0]=d+x*a,e[4]=g*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,u=c*f,g=l*h,x=l*f;e[0]=d-x*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,u=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=g*l-u,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,u=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+g,e[10]=d-x*f}else if(t.order==="XZY"){const d=o*c,u=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dg,t,pg)}lookAt(t,e,i){const s=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),ys.crossVectors(i,Zn),ys.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),ys.crossVectors(i,Zn)),ys.normalize(),uc.crossVectors(Zn,ys),s[0]=ys.x,s[4]=uc.x,s[8]=Zn.x,s[1]=ys.y,s[5]=uc.y,s[9]=Zn.y,s[2]=ys.z,s[6]=uc.z,s[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],u=i[13],g=i[2],x=i[6],p=i[10],m=i[14],M=i[3],v=i[7],_=i[11],y=i[15],A=s[0],C=s[4],R=s[8],S=s[12],b=s[1],P=s[5],F=s[9],V=s[13],k=s[2],z=s[6],W=s[10],j=s[14],X=s[3],ct=s[7],yt=s[11],Ct=s[15];return r[0]=o*A+a*b+c*k+l*X,r[4]=o*C+a*P+c*z+l*ct,r[8]=o*R+a*F+c*W+l*yt,r[12]=o*S+a*V+c*j+l*Ct,r[1]=h*A+f*b+d*k+u*X,r[5]=h*C+f*P+d*z+u*ct,r[9]=h*R+f*F+d*W+u*yt,r[13]=h*S+f*V+d*j+u*Ct,r[2]=g*A+x*b+p*k+m*X,r[6]=g*C+x*P+p*z+m*ct,r[10]=g*R+x*F+p*W+m*yt,r[14]=g*S+x*V+p*j+m*Ct,r[3]=M*A+v*b+_*k+y*X,r[7]=M*C+v*P+_*z+y*ct,r[11]=M*R+v*F+_*W+y*yt,r[15]=M*S+v*V+_*j+y*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*c*f-s*l*f-r*a*d+i*l*d+s*a*u-i*c*u)+x*(+e*c*u-e*l*d+r*o*d-s*o*u+s*l*h-r*c*h)+p*(+e*l*f-e*a*u-r*o*f+i*o*u+r*a*h-i*l*h)+m*(-s*a*h-e*c*f+e*a*d+s*o*f-i*o*d+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],x=t[13],p=t[14],m=t[15],M=f*p*l-x*d*l+x*c*u-a*p*u-f*c*m+a*d*m,v=g*d*l-h*p*l-g*c*u+o*p*u+h*c*m-o*d*m,_=h*x*l-g*f*l+g*a*u-o*x*u-h*a*m+o*f*m,y=g*f*c-h*x*c-g*a*d+o*x*d+h*a*p-o*f*p,A=e*M+i*v+s*_+r*y;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=M*C,t[1]=(x*d*r-f*p*r-x*s*u+i*p*u+f*s*m-i*d*m)*C,t[2]=(a*p*r-x*c*r+x*s*l-i*p*l-a*s*m+i*c*m)*C,t[3]=(f*c*r-a*d*r-f*s*l+i*d*l+a*s*u-i*c*u)*C,t[4]=v*C,t[5]=(h*p*r-g*d*r+g*s*u-e*p*u-h*s*m+e*d*m)*C,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*C,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*u+e*c*u)*C,t[8]=_*C,t[9]=(g*f*r-h*x*r-g*i*u+e*x*u+h*i*m-e*f*m)*C,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*m+e*a*m)*C,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*u-e*a*u)*C,t[12]=y*C,t[13]=(h*x*s-g*f*s+g*i*d-e*x*d-h*i*p+e*f*p)*C,t[14]=(g*a*s-o*x*s-g*i*c+e*x*c+o*i*p-e*a*p)*C,t[15]=(o*f*s-h*a*s+h*i*c-e*f*c-o*i*d+e*a*d)*C,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,u=r*h,g=r*f,x=o*h,p=o*f,m=a*f,M=c*l,v=c*h,_=c*f,y=i.x,A=i.y,C=i.z;return s[0]=(1-(x+m))*y,s[1]=(u+_)*y,s[2]=(g-v)*y,s[3]=0,s[4]=(u-_)*A,s[5]=(1-(d+m))*A,s[6]=(p+M)*A,s[7]=0,s[8]=(g+v)*C,s[9]=(p-M)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=kr.set(s[0],s[1],s[2]).length();const o=kr.set(s[4],s[5],s[6]).length(),a=kr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],di.copy(this);const l=1/r,h=1/o,f=1/a;return di.elements[0]*=l,di.elements[1]*=l,di.elements[2]*=l,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=f,di.elements[9]*=f,di.elements[10]*=f,e.setFromRotationMatrix(di),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=zi,c=!1){const l=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s);let g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===zi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===rl)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=zi,c=!1){const l=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s);let g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===zi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===rl)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const kr=new D,di=new me,dg=new D(0,0,0),pg=new D(1,1,1),ys=new D,uc=new D,Zn=new D,id=new me,sd=new Ar;class Hi{constructor(t=0,e=0,i=0,s=Hi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return id.makeRotationFromQuaternion(t),this.setFromRotationMatrix(id,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sd.setFromEuler(this),this.setFromQuaternion(sd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hi.DEFAULT_ORDER="XYZ";class Vu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let mg=0;const rd=new D,Hr=new Ar,ji=new me,dc=new D,Wo=new D,gg=new D,_g=new Ar,od=new D(1,0,0),ad=new D(0,1,0),cd=new D(0,0,1),ld={type:"added"},xg={type:"removed"},Vr={type:"childadded",child:null},Ah={type:"childremoved",child:null};class Ke extends Io{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();const t=new D,e=new Hi,i=new Ar,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new se}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hr.setFromAxisAngle(t,e),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(t,e){return Hr.setFromAxisAngle(t,e),this.quaternion.premultiply(Hr),this}rotateX(t){return this.rotateOnAxis(od,t)}rotateY(t){return this.rotateOnAxis(ad,t)}rotateZ(t){return this.rotateOnAxis(cd,t)}translateOnAxis(t,e){return rd.copy(t).applyQuaternion(this.quaternion),this.position.add(rd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(od,t)}translateY(t){return this.translateOnAxis(ad,t)}translateZ(t){return this.translateOnAxis(cd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?dc.copy(t):dc.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Wo,dc,this.up):ji.lookAt(dc,Wo,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),Hr.setFromRotationMatrix(ji),this.quaternion.premultiply(Hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ld),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xg),Ah.child=t,this.dispatchEvent(Ah),Ah.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ld),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,t,gg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,_g,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ke.DEFAULT_UP=new D(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pi=new D,Ki=new D,Rh=new D,Ji=new D,Gr=new D,Wr=new D,hd=new D,Ch=new D,Ph=new D,Lh=new D,Dh=new Te,Ih=new Te,Uh=new Te;class ci{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),pi.subVectors(t,e),s.cross(pi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){pi.subVectors(s,e),Ki.subVectors(i,e),Rh.subVectors(t,e);const o=pi.dot(pi),a=pi.dot(Ki),c=pi.dot(Rh),l=Ki.dot(Ki),h=Ki.dot(Rh),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,u=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ji.x),c.addScaledVector(o,Ji.y),c.addScaledVector(a,Ji.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Dh.setScalar(0),Ih.setScalar(0),Uh.setScalar(0),Dh.fromBufferAttribute(t,e),Ih.fromBufferAttribute(t,i),Uh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Dh,r.x),o.addScaledVector(Ih,r.y),o.addScaledVector(Uh,r.z),o}static isFrontFacing(t,e,i,s){return pi.subVectors(i,e),Ki.subVectors(t,e),pi.cross(Ki).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),pi.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ci.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ci.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return ci.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return ci.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ci.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Gr.subVectors(s,i),Wr.subVectors(r,i),Ch.subVectors(t,i);const c=Gr.dot(Ch),l=Wr.dot(Ch);if(c<=0&&l<=0)return e.copy(i);Ph.subVectors(t,s);const h=Gr.dot(Ph),f=Wr.dot(Ph);if(h>=0&&f<=h)return e.copy(s);const d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Gr,o);Lh.subVectors(t,r);const u=Gr.dot(Lh),g=Wr.dot(Lh);if(g>=0&&u<=g)return e.copy(r);const x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Wr,a);const p=h*g-u*f;if(p<=0&&f-h>=0&&u-g>=0)return hd.subVectors(r,s),a=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(hd,a);const m=1/(p+x+d);return o=x*m,a=d*m,e.copy(i).addScaledVector(Gr,o).addScaledVector(Wr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},pc={h:0,s:0,l:0};function Nh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Kt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ve.workingColorSpace){if(t=Bu(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Nh(o,r,t+1/3),this.g=Nh(o,r,t),this.b=Nh(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=hn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){const i=kp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}copyLinearToSRGB(t){return this.r=fo(t.r),this.g=fo(t.g),this.b=fo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return ve.workingToColorSpace(yn.copy(this),t),Math.round(ce(yn.r*255,0,255))*65536+Math.round(ce(yn.g*255,0,255))*256+Math.round(ce(yn.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(yn.copy(this),e);const i=yn.r,s=yn.g,r=yn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=hn){ve.workingToColorSpace(yn.copy(this),t);const e=yn.r,i=yn.g,s=yn.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ss),this.setHSL(Ss.h+t,Ss.s+e,Ss.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ss),t.getHSL(pc);const i=fa(Ss.h,pc.h,e),s=fa(Ss.s,pc.s,e),r=fa(Ss.l,pc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new Kt;Kt.NAMES=kp;let vg=0;class Rr extends Io{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=ho,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ef,this.blendDst=wf,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=So,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=j0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nr,this.stencilZFail=Nr,this.stencilZPass=Nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ho&&(i.blending=this.blending),this.side!==Ns&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ef&&(i.blendSrc=this.blendSrc),this.blendDst!==wf&&(i.blendDst=this.blendDst),this.blendEquation!==sr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==So&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==j0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Nr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Nr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Nr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class dn extends Rr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Ap,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const tn=new D,mc=new at;let Mg=0;class Ln{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=lu,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)mc.fromBufferAttribute(this,e),mc.applyMatrix3(t),this.setXY(e,mc.x,mc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=_i(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_i(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_i(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_i(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==lu&&(t.usage=this.usage),t}}class Hp extends Ln{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Vp extends Ln{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class de extends Ln{constructor(t,e,i){super(new Float32Array(t),e,i)}}let yg=0;const ri=new me,Fh=new Ke,Xr=new D,$n=new Xs,Xo=new Xs,cn=new D;class Qe extends Io{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Op(t)?Vp:Hp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,i){return ri.makeTranslation(t,e,i),this.applyMatrix4(ri),this}scale(t,e,i){return ri.makeScale(t,e,i),this.applyMatrix4(ri),this}lookAt(t){return Fh.lookAt(t),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Uo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors($n.min,Xo.min),$n.expandByPoint(cn),cn.addVectors($n.max,Xo.max),$n.expandByPoint(cn)):($n.expandByPoint(Xo.min),$n.expandByPoint(Xo.max))}$n.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(cn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)cn.fromBufferAttribute(a,l),c&&(Xr.fromBufferAttribute(t,l),cn.add(Xr)),s=Math.max(s,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ln(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new D,c[R]=new D;const l=new D,h=new D,f=new D,d=new at,u=new at,g=new at,x=new D,p=new D;function m(R,S,b){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,b),d.fromBufferAttribute(r,R),u.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),h.sub(l),f.sub(l),u.sub(d),g.sub(d);const P=1/(u.x*g.y-g.x*u.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(P),p.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(P),a[R].add(x),a[S].add(x),a[b].add(x),c[R].add(p),c[S].add(p),c[b].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,S=M.length;R<S;++R){const b=M[R],P=b.start,F=b.count;for(let V=P,k=P+F;V<k;V+=3)m(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const v=new D,_=new D,y=new D,A=new D;function C(R){y.fromBufferAttribute(s,R),A.copy(y);const S=a[R];v.copy(S),v.sub(y.multiplyScalar(y.dot(S))).normalize(),_.crossVectors(A,S);const P=_.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,P)}for(let R=0,S=M.length;R<S;++R){const b=M[R],P=b.start,F=b.count;for(let V=P,k=P+F;V<k;V+=3)C(t.getX(V+0)),C(t.getX(V+1)),C(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ln(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);const s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,f=new D;if(t)for(let d=0,u=t.count;d<u;d+=3){const g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h);let u=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let m=0;m<h;m++)d[g++]=l[u++]}return new Ln(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Qe,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){const d=l[h],u=t(d,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){const u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fd=new me,Js=new Hu,gc=new Uo,ud=new D,_c=new D,xc=new D,vc=new D,zh=new D,Mc=new D,dd=new D,yc=new D;class ue extends Ke{constructor(t=new Qe,e=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Mc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],f=r[c];h!==0&&(zh.fromBufferAttribute(f,t),o?Mc.addScaledVector(zh,h):Mc.addScaledVector(zh.sub(e),h))}e.add(Mc)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gc.copy(i.boundingSphere),gc.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(gc.containsPoint(Js.origin)===!1&&(Js.intersectSphere(gc,ud)===null||Js.origin.distanceToSquared(ud)>(t.far-t.near)**2))&&(fd.copy(r).invert(),Js.copy(t.ray).applyMatrix4(fd),!(i.boundingBox!==null&&Js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=o[p.materialIndex],M=Math.max(p.start,u.start),v=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let _=M,y=v;_<y;_+=3){const A=a.getX(_),C=a.getX(_+1),R=a.getX(_+2);s=Sc(this,m,t,i,l,h,f,A,C,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let p=g,m=x;p<m;p+=3){const M=a.getX(p),v=a.getX(p+1),_=a.getX(p+2);s=Sc(this,o,t,i,l,h,f,M,v,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=o[p.materialIndex],M=Math.max(p.start,u.start),v=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let _=M,y=v;_<y;_+=3){const A=_,C=_+1,R=_+2;s=Sc(this,m,t,i,l,h,f,A,C,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let p=g,m=x;p<m;p+=3){const M=p,v=p+1,_=p+2;s=Sc(this,o,t,i,l,h,f,M,v,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Sg(n,t,e,i,s,r,o,a){let c;if(t.side===Hn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ns,a),c===null)return null;yc.copy(a),yc.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(yc);return l<e.near||l>e.far?null:{distance:l,point:yc.clone(),object:n}}function Sc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,_c),n.getVertexPosition(c,xc),n.getVertexPosition(l,vc);const h=Sg(n,t,e,i,_c,xc,vc,dd);if(h){const f=new D;ci.getBarycoord(dd,_c,xc,vc,f),s&&(h.uv=ci.getInterpolatedAttribute(s,a,c,l,f,new at)),r&&(h.uv1=ci.getInterpolatedAttribute(r,a,c,l,f,new at)),o&&(h.normal=ci.getInterpolatedAttribute(o,a,c,l,f,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new D,materialIndex:0};ci.getNormal(_c,xc,vc,d.normal),h.face=d,h.barycoord=f}return h}class qs extends Qe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],f=[];let d=0,u=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(f,2));function g(x,p,m,M,v,_,y,A,C,R,S){const b=_/C,P=y/R,F=_/2,V=y/2,k=A/2,z=C+1,W=R+1;let j=0,X=0;const ct=new D;for(let yt=0;yt<W;yt++){const Ct=yt*P-V;for(let ne=0;ne<z;ne++){const pe=ne*b-F;ct[x]=pe*M,ct[p]=Ct*v,ct[m]=k,l.push(ct.x,ct.y,ct.z),ct[x]=0,ct[p]=0,ct[m]=A>0?1:-1,h.push(ct.x,ct.y,ct.z),f.push(ne/C),f.push(1-yt/R),j+=1}}for(let yt=0;yt<R;yt++)for(let Ct=0;Ct<C;Ct++){const ne=d+Ct+z*yt,pe=d+Ct+z*(yt+1),be=d+(Ct+1)+z*(yt+1),ge=d+(Ct+1)+z*yt;c.push(ne,pe,ge),c.push(pe,be,ge),X+=6}a.addGroup(u,X,S),u+=X,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function To(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Rn(n){const t={};for(let e=0;e<n.length;e++){const i=To(n[e]);for(const s in i)t[s]=i[s]}return t}function bg(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Gp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}const Eg={clone:To,merge:Rn};var wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fs extends Rr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wg,this.fragmentShader=Tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=To(t.uniforms),this.uniformsGroups=bg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Wp extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bs=new D,pd=new at,md=new at;class zn extends Wp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ca*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,pd,md),e.subVectors(md,pd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ha*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const qr=-90,Yr=1;class Ag extends Ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new zn(qr,Yr,t,e);s.layers=this.layers,this.add(s);const r=new zn(qr,Yr,t,e);r.layers=this.layers,this.add(r);const o=new zn(qr,Yr,t,e);o.layers=this.layers,this.add(o);const a=new zn(qr,Yr,t,e);a.layers=this.layers,this.add(a);const c=new zn(qr,Yr,t,e);c.layers=this.layers,this.add(c);const l=new zn(qr,Yr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===rl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Xp extends xn{constructor(t=[],e=bo,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rg extends Fs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Xp(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qs(5,5,5),r=new fs({name:"CubemapFromEquirect",uniforms:To(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hn,blending:Cs});r.uniforms.tEquirect.value=e;const o=new ue(s,r),a=e.minFilter;return e.minFilter===cr&&(e.minFilter=vi),new Ag(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class ee extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cg={type:"move"};class Oh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,i),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ee;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Gu{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new Gu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ya extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Pg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=lu,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const An=new D;class ol{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=_i(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_i(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_i(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_i(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_i(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ol(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class qp extends Rr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Zr;const qo=new D,$r=new D,jr=new D,Kr=new at,Yo=new at,Yp=new me,bc=new D,Zo=new D,Ec=new D,gd=new at,Bh=new at,_d=new at;class Lg extends Ke{constructor(t=new qp){if(super(),this.isSprite=!0,this.type="Sprite",Zr===void 0){Zr=new Qe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Pg(e,5);Zr.setIndex([0,1,2,0,2,3]),Zr.setAttribute("position",new ol(i,3,0,!1)),Zr.setAttribute("uv",new ol(i,2,3,!1))}this.geometry=Zr,this.material=t,this.center=new at(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$r.setFromMatrixScale(this.matrixWorld),Yp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),jr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$r.multiplyScalar(-jr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;wc(bc.set(-.5,-.5,0),jr,o,$r,s,r),wc(Zo.set(.5,-.5,0),jr,o,$r,s,r),wc(Ec.set(.5,.5,0),jr,o,$r,s,r),gd.set(0,0),Bh.set(1,0),_d.set(1,1);let a=t.ray.intersectTriangle(bc,Zo,Ec,!1,qo);if(a===null&&(wc(Zo.set(-.5,.5,0),jr,o,$r,s,r),Bh.set(0,1),a=t.ray.intersectTriangle(bc,Ec,Zo,!1,qo),a===null))return;const c=t.ray.origin.distanceTo(qo);c<t.near||c>t.far||e.push({distance:c,point:qo.clone(),uv:ci.getInterpolation(qo,bc,Zo,Ec,gd,Bh,_d,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function wc(n,t,e,i,s,r){Kr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Yo.x=r*Kr.x-s*Kr.y,Yo.y=s*Kr.x+r*Kr.y):Yo.copy(Kr),n.copy(t),n.x+=Yo.x,n.y+=Yo.y,n.applyMatrix4(Yp)}class Zp extends xn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Qn,h=Qn,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xd extends Ln{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Jr=new me,vd=new me,Tc=[],Md=new Xs,Dg=new me,$o=new ue,jo=new Uo;class Vi extends ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xd(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Dg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Jr),Md.copy(t.boundingBox).applyMatrix4(Jr),this.boundingBox.union(Md)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Uo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Jr),jo.copy(t.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if($o.geometry=this.geometry,$o.material=this.material,$o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(i),t.ray.intersectsSphere(jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Jr),vd.multiplyMatrices(i,Jr),$o.matrixWorld=vd,$o.raycast(t,Tc);for(let o=0,a=Tc.length;o<a;o++){const c=Tc[o];c.instanceId=r,c.object=this,e.push(c)}Tc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zp(new Float32Array(s*this.count),s,this.count,Ol,Fi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const kh=new D,Ig=new D,Ug=new se;class nr{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=kh.subVectors(i,e).cross(Ig.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(kh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Ug.getNormalMatrix(t),s=this.coplanarPoint(kh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qs=new Uo,Ng=new at(.5,.5),Ac=new D;class Bl{constructor(t=new nr,e=new nr,i=new nr,s=new nr,r=new nr,o=new nr){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zi,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],x=r[9],p=r[10],m=r[11],M=r[12],v=r[13],_=r[14],y=r[15];if(s[0].setComponents(l-o,u-h,m-g,y-M).normalize(),s[1].setComponents(l+o,u+h,m+g,y+M).normalize(),s[2].setComponents(l+a,u+f,m+x,y+v).normalize(),s[3].setComponents(l-a,u-f,m-x,y-v).normalize(),i)s[4].setComponents(c,d,p,_).normalize(),s[5].setComponents(l-c,u-d,m-p,y-_).normalize();else if(s[4].setComponents(l-c,u-d,m-p,y-_).normalize(),e===zi)s[5].setComponents(l+c,u+d,m+p,y+_).normalize();else if(e===rl)s[5].setComponents(c,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(t){Qs.center.set(0,0,0);const e=Ng.distanceTo(t.center);return Qs.radius=.7071067811865476+e,Qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ac.x=s.normal.x>0?t.max.x:t.min.x,Ac.y=s.normal.y>0?t.max.y:t.min.y,Ac.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ac)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $p extends Rr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const yd=new me,hu=new Hu,Rc=new Uo,Cc=new D;class Fg extends Ke{constructor(t=new Qe,e=new $p){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rc.copy(i.boundingSphere),Rc.applyMatrix4(s),Rc.radius+=r,t.ray.intersectsSphere(Rc)===!1)return;yd.copy(s).invert(),hu.copy(t.ray).applyMatrix4(yd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){const d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let g=d,x=u;g<x;g++){const p=l.getX(g);Cc.fromBufferAttribute(f,p),Sd(Cc,p,c,s,t,e,this)}}else{const d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let g=d,x=u;g<x;g++)Cc.fromBufferAttribute(f,g),Sd(Cc,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Sd(n,t,e,i,s,r,o){const a=hu.distanceSqToPoint(n);if(a<e){const c=new D;hu.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Cr extends xn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class jp extends xn{constructor(t,e,i=gr,s,r,o,a=Qn,c=Qn,l,h=Aa,f=1){if(h!==Aa&&h!==Ra)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:f};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ku(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Kp extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Wu extends Qe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new D,h=new at;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){const u=i+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wu(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class fn extends Qe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],d=[],u=[];let g=0;const x=[],p=i/2;let m=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new de(f,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(u,2));function M(){const _=new D,y=new D;let A=0;const C=(e-t)/i;for(let R=0;R<=r;R++){const S=[],b=R/r,P=b*(e-t)+t;for(let F=0;F<=s;F++){const V=F/s,k=V*c+a,z=Math.sin(k),W=Math.cos(k);y.x=P*z,y.y=-b*i+p,y.z=P*W,f.push(y.x,y.y,y.z),_.set(z,C,W).normalize(),d.push(_.x,_.y,_.z),u.push(V,1-b),S.push(g++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){const b=x[S][R],P=x[S+1][R],F=x[S+1][R+1],V=x[S][R+1];(t>0||S!==0)&&(h.push(b,P,V),A+=3),(e>0||S!==r-1)&&(h.push(P,F,V),A+=3)}l.addGroup(m,A,0),m+=A}function v(_){const y=g,A=new at,C=new D;let R=0;const S=_===!0?t:e,b=_===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,p*b,0),d.push(0,b,0),u.push(.5,.5),g++;const P=g;for(let F=0;F<=s;F++){const k=F/s*c+a,z=Math.cos(k),W=Math.sin(k);C.x=S*W,C.y=p*b,C.z=S*z,f.push(C.x,C.y,C.z),d.push(0,b,0),A.x=z*.5+.5,A.y=W*.5*b+.5,u.push(A.x,A.y),g++}for(let F=0;F<s;F++){const V=y+F,k=P+F;_===!0?h.push(k,k+1,V):h.push(k+1,k,V),R+=3}l.addGroup(m,R,_===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xn extends fn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Xn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class kl extends Qe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const v=new D,_=new D,y=new D;for(let A=0;A<e.length;A+=3)u(e[A+0],v),u(e[A+1],_),u(e[A+2],y),c(v,_,y,M)}function c(M,v,_,y){const A=y+1,C=[];for(let R=0;R<=A;R++){C[R]=[];const S=M.clone().lerp(_,R/A),b=v.clone().lerp(_,R/A),P=A-R;for(let F=0;F<=P;F++)F===0&&R===A?C[R][F]=S:C[R][F]=S.clone().lerp(b,F/P)}for(let R=0;R<A;R++)for(let S=0;S<2*(A-R)-1;S++){const b=Math.floor(S/2);S%2===0?(d(C[R][b+1]),d(C[R+1][b]),d(C[R][b])):(d(C[R][b+1]),d(C[R+1][b+1]),d(C[R+1][b]))}}function l(M){const v=new D;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){const M=new D;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const _=p(M)/2/Math.PI+.5,y=m(M)/Math.PI+.5;o.push(_,1-y)}g(),f()}function f(){for(let M=0;M<o.length;M+=6){const v=o[M+0],_=o[M+2],y=o[M+4],A=Math.max(v,_,y),C=Math.min(v,_,y);A>.9&&C<.1&&(v<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),y<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function u(M,v){const _=M*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){const M=new D,v=new D,_=new D,y=new D,A=new at,C=new at,R=new at;for(let S=0,b=0;S<r.length;S+=9,b+=6){M.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),A.set(o[b+0],o[b+1]),C.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),y.copy(M).add(v).add(_).divideScalar(3);const P=p(y);x(A,b+0,M,P),x(C,b+2,v,P),x(R,b+4,_,P)}}function x(M,v,_,y){y<0&&M.x===1&&(o[v]=M.x-1),_.x===0&&_.z===0&&(o[v]=y/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kl(t.vertices,t.indices,t.radius,t.details)}}class Za extends kl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Za(t.radius,t.detail)}}class qi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new at:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new D,s=[],r=[],o=[],a=new D,c=new me;for(let u=0;u<=t;u++){const g=u/t;s[u]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ce(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ce(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Xu extends qi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new at){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class zg extends Xu{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function qu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Pc=new D,Hh=new qu,Vh=new qu,Gh=new qu;class $a extends qi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Pc.subVectors(s[0],s[1]).add(s[0]),l=Pc);const f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Pc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pc),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Hh.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,x,p),Vh.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,x,p),Gh.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Hh.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Vh.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Gh.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(Hh.calc(c),Vh.calc(c),Gh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function bd(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Og(n,t){const e=1-n;return e*e*t}function Bg(n,t){return 2*(1-n)*n*t}function kg(n,t){return n*n*t}function ua(n,t,e,i){return Og(n,t)+Bg(n,e)+kg(n,i)}function Hg(n,t){const e=1-n;return e*e*e*t}function Vg(n,t){const e=1-n;return 3*e*e*n*t}function Gg(n,t){return 3*(1-n)*n*n*t}function Wg(n,t){return n*n*n*t}function da(n,t,e,i,s){return Hg(n,t)+Vg(n,e)+Gg(n,i)+Wg(n,s)}class Yu extends qi{constructor(t=new at,e=new at,i=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new at){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(da(t,s.x,r.x,o.x,a.x),da(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xg extends qi{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(da(t,s.x,r.x,o.x,a.x),da(t,s.y,r.y,o.y,a.y),da(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Jp extends qi{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qg extends qi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qp extends qi{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ua(t,s.x,r.x,o.x),ua(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class t1 extends qi{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ua(t,s.x,r.x,o.x),ua(t,s.y,r.y,o.y),ua(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class e1 extends qi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(bd(a,c.x,l.x,h.x,f.x),bd(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new at().fromArray(s))}return this}}var al=Object.freeze({__proto__:null,ArcCurve:zg,CatmullRomCurve3:$a,CubicBezierCurve:Yu,CubicBezierCurve3:Xg,EllipseCurve:Xu,LineCurve:Jp,LineCurve3:qg,QuadraticBezierCurve:Qp,QuadraticBezierCurve3:t1,SplineCurve:e1});class Yg extends qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new al[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new al[s.type]().fromJSON(s))}return this}}class Ed extends Yg{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Jp(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Qp(this.currentPoint.clone(),new at(t,e),new at(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new Yu(this.currentPoint.clone(),new at(t,e),new at(i,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new e1(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){const l=new Xu(t,e,i,s,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Hl extends Ed{constructor(t){super(t),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Ed().fromJSON(s))}return this}}function Zg(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=n1(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Qg(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let d=e;d<s;d+=e){const u=n[d],g=n[d+1];u<a&&(a=u),g<c&&(c=g),u>h&&(h=u),g>f&&(f=g)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return Da(r,o,e,a,c,l,0),o}function n1(n,t,e,i,s){let r;if(s===h_(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=wd(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=wd(o/i|0,n[o],n[o+1],r);return r&&Ao(r,r.next)&&(Ua(r),r=r.next),r}function _r(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ao(e,e.next)||Ye(e.prev,e,e.next)===0)){if(Ua(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Da(n,t,e,i,s,r,o){if(!n)return;!o&&r&&s_(n,i,s,r);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?jg(n,i,s,r):$g(n)){t.push(c.i,n.i,l.i),Ua(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Kg(_r(n),t),Da(n,t,e,i,s,r,2)):o===2&&Jg(n,t,e,i,s,r):Da(_r(n),t,e,i,s,r,1);break}}}function $g(n){const t=n.prev,e=n,i=n.next;if(Ye(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),f=Math.min(a,c,l),d=Math.max(s,r,o),u=Math.max(a,c,l);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&ra(s,a,r,c,o,l,g.x,g.y)&&Ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jg(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Ye(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,d=o.y,u=Math.min(a,c,l),g=Math.min(h,f,d),x=Math.max(a,c,l),p=Math.max(h,f,d),m=fu(u,g,t,e,i),M=fu(x,p,t,e,i);let v=n.prevZ,_=n.nextZ;for(;v&&v.z>=m&&_&&_.z<=M;){if(v.x>=u&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&ra(a,h,c,f,l,d,v.x,v.y)&&Ye(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=u&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&ra(a,h,c,f,l,d,_.x,_.y)&&Ye(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=m;){if(v.x>=u&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&ra(a,h,c,f,l,d,v.x,v.y)&&Ye(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=u&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&ra(a,h,c,f,l,d,_.x,_.y)&&Ye(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Kg(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Ao(i,s)&&s1(i,e,e.next,s)&&Ia(i,s)&&Ia(s,i)&&(t.push(i.i,e.i,s.i),Ua(e),Ua(e.next),e=n=s),e=e.next}while(e!==n);return _r(e)}function Jg(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&a_(o,a)){let c=r1(o,a);o=_r(o,o.next),c=_r(c,c.next),Da(o,t,e,i,s,r,0),Da(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Qg(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=n1(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(o_(l))}s.sort(t_);for(let r=0;r<s.length;r++)e=e_(s[r],e);return e}function t_(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function e_(n,t){const e=n_(n,t);if(!e)return t;const i=r1(e,n);return _r(i,i.next),_r(e,e.next)}function n_(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(Ao(n,e))return e;do{if(Ao(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&i1(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){const f=Math.abs(s-e.y)/(i-e.x);Ia(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&i_(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function i_(n,t){return Ye(n.prev,n,t.prev)<0&&Ye(t.next,n,n.next)<0}function s_(n,t,e,i){let s=n;do s.z===0&&(s.z=fu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,r_(s)}function r_(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function fu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function o_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function i1(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ra(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&i1(n,t,e,i,s,r,o,a)}function a_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!c_(n,t)&&(Ia(n,t)&&Ia(t,n)&&l_(n,t)&&(Ye(n.prev,n,t.prev)||Ye(n,t.prev,t))||Ao(n,t)&&Ye(n.prev,n,n.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ao(n,t){return n.x===t.x&&n.y===t.y}function s1(n,t,e,i){const s=Dc(Ye(n,t,e)),r=Dc(Ye(n,t,i)),o=Dc(Ye(e,i,n)),a=Dc(Ye(e,i,t));return!!(s!==r&&o!==a||s===0&&Lc(n,e,t)||r===0&&Lc(n,i,t)||o===0&&Lc(e,n,i)||a===0&&Lc(e,t,i))}function Lc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Dc(n){return n>0?1:n<0?-1:0}function c_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&s1(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ia(n,t){return Ye(n.prev,n,n.next)<0?Ye(n,t,n.next)>=0&&Ye(n,n.prev,t)>=0:Ye(n,t,n.prev)<0||Ye(n,n.next,t)<0}function l_(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function r1(n,t){const e=uu(n.i,n.x,n.y),i=uu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function wd(n,t,e,i){const s=uu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ua(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function uu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function h_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class f_{static triangulate(t,e,i=2){return Zg(t,e,i)}}class ss{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return ss.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Td(t),Ad(i,t);let o=t.length;e.forEach(Td);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Ad(i,e[c]);const a=f_.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Td(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ad(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Zu extends Qe{constructor(t=new Hl([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:u_;let v,_=!1,y,A,C,R;m&&(v=m.getSpacedPoints(h),_=!0,d=!1,y=m.computeFrenetFrames(h,!1),A=new D,C=new D,R=new D),d||(p=0,u=0,g=0,x=0);const S=a.extractPoints(l);let b=S.shape;const P=S.holes;if(!ss.isClockWise(b)){b=b.reverse();for(let st=0,tt=P.length;st<tt;st++){const Q=P[st];ss.isClockWise(Q)&&(P[st]=Q.reverse())}}function V(st){const Q=10000000000000001e-36;let J=st[0];for(let _t=1;_t<=st.length;_t++){const lt=_t%st.length,xt=st[lt],Qt=xt.x-J.x,Jt=xt.y-J.y,L=Qt*Qt+Jt*Jt,E=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(J.x),Math.abs(J.y)),H=Q*E*E;if(L<=H){st.splice(lt,1),_t--;continue}J=xt}}V(b),P.forEach(V);const k=P.length,z=b;for(let st=0;st<k;st++){const tt=P[st];b=b.concat(tt)}function W(st,tt,Q){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(tt,Q)}const j=b.length;function X(st,tt,Q){let J,_t,lt;const xt=st.x-tt.x,Qt=st.y-tt.y,Jt=Q.x-st.x,L=Q.y-st.y,E=xt*xt+Qt*Qt,H=xt*L-Qt*Jt;if(Math.abs(H)>Number.EPSILON){const Z=Math.sqrt(E),it=Math.sqrt(Jt*Jt+L*L),$=tt.x-Qt/Z,Bt=tt.y+xt/Z,mt=Q.x-L/it,Ft=Q.y+Jt/it,zt=((mt-$)*L-(Ft-Bt)*Jt)/(xt*L-Qt*Jt);J=$+xt*zt-st.x,_t=Bt+Qt*zt-st.y;const ht=J*J+_t*_t;if(ht<=2)return new at(J,_t);lt=Math.sqrt(ht/2)}else{let Z=!1;xt>Number.EPSILON?Jt>Number.EPSILON&&(Z=!0):xt<-Number.EPSILON?Jt<-Number.EPSILON&&(Z=!0):Math.sign(Qt)===Math.sign(L)&&(Z=!0),Z?(J=-Qt,_t=xt,lt=Math.sqrt(E)):(J=xt,_t=Qt,lt=Math.sqrt(E/2))}return new at(J/lt,_t/lt)}const ct=[];for(let st=0,tt=z.length,Q=tt-1,J=st+1;st<tt;st++,Q++,J++)Q===tt&&(Q=0),J===tt&&(J=0),ct[st]=X(z[st],z[Q],z[J]);const yt=[];let Ct,ne=ct.concat();for(let st=0,tt=k;st<tt;st++){const Q=P[st];Ct=[];for(let J=0,_t=Q.length,lt=_t-1,xt=J+1;J<_t;J++,lt++,xt++)lt===_t&&(lt=0),xt===_t&&(xt=0),Ct[J]=X(Q[J],Q[lt],Q[xt]);yt.push(Ct),ne=ne.concat(Ct)}let pe;if(p===0)pe=ss.triangulateShape(z,P);else{const st=[],tt=[];for(let Q=0;Q<p;Q++){const J=Q/p,_t=u*Math.cos(J*Math.PI/2),lt=g*Math.sin(J*Math.PI/2)+x;for(let xt=0,Qt=z.length;xt<Qt;xt++){const Jt=W(z[xt],ct[xt],lt);Vt(Jt.x,Jt.y,-_t),J===0&&st.push(Jt)}for(let xt=0,Qt=k;xt<Qt;xt++){const Jt=P[xt];Ct=yt[xt];const L=[];for(let E=0,H=Jt.length;E<H;E++){const Z=W(Jt[E],Ct[E],lt);Vt(Z.x,Z.y,-_t),J===0&&L.push(Z)}J===0&&tt.push(L)}}pe=ss.triangulateShape(st,tt)}const be=pe.length,ge=g+x;for(let st=0;st<j;st++){const tt=d?W(b[st],ne[st],ge):b[st];_?(C.copy(y.normals[0]).multiplyScalar(tt.x),A.copy(y.binormals[0]).multiplyScalar(tt.y),R.copy(v[0]).add(C).add(A),Vt(R.x,R.y,R.z)):Vt(tt.x,tt.y,0)}for(let st=1;st<=h;st++)for(let tt=0;tt<j;tt++){const Q=d?W(b[tt],ne[tt],ge):b[tt];_?(C.copy(y.normals[st]).multiplyScalar(Q.x),A.copy(y.binormals[st]).multiplyScalar(Q.y),R.copy(v[st]).add(C).add(A),Vt(R.x,R.y,R.z)):Vt(Q.x,Q.y,f/h*st)}for(let st=p-1;st>=0;st--){const tt=st/p,Q=u*Math.cos(tt*Math.PI/2),J=g*Math.sin(tt*Math.PI/2)+x;for(let _t=0,lt=z.length;_t<lt;_t++){const xt=W(z[_t],ct[_t],J);Vt(xt.x,xt.y,f+Q)}for(let _t=0,lt=P.length;_t<lt;_t++){const xt=P[_t];Ct=yt[_t];for(let Qt=0,Jt=xt.length;Qt<Jt;Qt++){const L=W(xt[Qt],Ct[Qt],J);_?Vt(L.x,L.y+v[h-1].y,v[h-1].x+Q):Vt(L.x,L.y,f+Q)}}}K(),ot();function K(){const st=s.length/3;if(d){let tt=0,Q=j*tt;for(let J=0;J<be;J++){const _t=pe[J];Nt(_t[2]+Q,_t[1]+Q,_t[0]+Q)}tt=h+p*2,Q=j*tt;for(let J=0;J<be;J++){const _t=pe[J];Nt(_t[0]+Q,_t[1]+Q,_t[2]+Q)}}else{for(let tt=0;tt<be;tt++){const Q=pe[tt];Nt(Q[2],Q[1],Q[0])}for(let tt=0;tt<be;tt++){const Q=pe[tt];Nt(Q[0]+j*h,Q[1]+j*h,Q[2]+j*h)}}i.addGroup(st,s.length/3-st,0)}function ot(){const st=s.length/3;let tt=0;Dt(z,tt),tt+=z.length;for(let Q=0,J=P.length;Q<J;Q++){const _t=P[Q];Dt(_t,tt),tt+=_t.length}i.addGroup(st,s.length/3-st,1)}function Dt(st,tt){let Q=st.length;for(;--Q>=0;){const J=Q;let _t=Q-1;_t<0&&(_t=st.length-1);for(let lt=0,xt=h+p*2;lt<xt;lt++){const Qt=j*lt,Jt=j*(lt+1),L=tt+J+Qt,E=tt+_t+Qt,H=tt+_t+Jt,Z=tt+J+Jt;le(L,E,H,Z)}}}function Vt(st,tt,Q){c.push(st),c.push(tt),c.push(Q)}function Nt(st,tt,Q){Ne(st),Ne(tt),Ne(Q);const J=s.length/3,_t=M.generateTopUV(i,s,J-3,J-2,J-1);I(_t[0]),I(_t[1]),I(_t[2])}function le(st,tt,Q,J){Ne(st),Ne(tt),Ne(J),Ne(tt),Ne(Q),Ne(J);const _t=s.length/3,lt=M.generateSideWallUV(i,s,_t-6,_t-3,_t-2,_t-1);I(lt[0]),I(lt[1]),I(lt[3]),I(lt[1]),I(lt[2]),I(lt[3])}function Ne(st){s.push(c[st*3+0]),s.push(c[st*3+1]),s.push(c[st*3+2])}function I(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return d_(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new al[s.type]().fromJSON(s)),new Zu(i,t.options)}}const u_={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new at(r,o),new at(a,c),new at(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[s*3],u=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new at(o,1-c),new at(l,1-f),new at(d,1-g),new at(x,1-m)]:[new at(a,1-c),new at(h,1-f),new at(u,1-g),new at(p,1-m)]}};function d_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ja extends kl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ja(t.radius,t.detail)}}class ni extends Qe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,u=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const M=m*d-o;for(let v=0;v<l;v++){const _=v*f-r;g.push(_,-M,0),x.push(0,0,1),p.push(v/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const v=M+l*m,_=M+l*(m+1),y=M+1+l*(m+1),A=M+1+l*m;u.push(v,_,A),u.push(_,y,A)}this.setIndex(u),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.width,t.height,t.widthSegments,t.heightSegments)}}class $u extends Qe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let f=t;const d=(e-t)/s,u=new D,g=new at;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){const m=r+p/i*o;u.x=f*Math.cos(m),u.y=f*Math.sin(m),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}f+=d}for(let x=0;x<s;x++){const p=x*(i+1);for(let m=0;m<i;m++){const M=m+p,v=M,_=M+i+1,y=M+i+2,A=M+1;a.push(v,_,A),a.push(_,y,A)}}this.setIndex(a),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $u(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ju extends Qe{constructor(t=new Hl([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(r,3)),this.setAttribute("uv",new de(o,2));function l(h){const f=s.length/3,d=h.extractPoints(e);let u=d.shape;const g=d.holes;ss.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,m=g.length;p<m;p++){const M=g[p];ss.isClockWise(M)===!0&&(g[p]=M.reverse())}const x=ss.triangulateShape(u,g);for(let p=0,m=g.length;p<m;p++){const M=g[p];u=u.concat(M)}for(let p=0,m=u.length;p<m;p++){const M=u[p];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let p=0,m=x.length;p<m;p++){const M=x[p],v=M[0]+f,_=M[1]+f,y=M[2]+f;i.push(v,_,y),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return p_(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new ju(i,t.curveSegments)}}function p_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Ti extends Qe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],f=new D,d=new D,u=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){const M=[],v=m/i;let _=0;m===0&&o===0?_=.5/e:m===i&&c===Math.PI&&(_=-.5/e);for(let y=0;y<=e;y++){const A=y/e;f.x=-t*Math.cos(s+A*r)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(s+A*r)*Math.sin(o+v*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),p.push(A+_,1-v),M.push(l++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){const v=h[m][M+1],_=h[m][M],y=h[m+1][M],A=h[m+1][M+1];(m!==0||o>0)&&u.push(v,_,A),(m!==i-1||c<Math.PI)&&u.push(_,y,A)}this.setIndex(u),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Vn extends Qe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new D,f=new D,d=new D;for(let u=0;u<=i;u++)for(let g=0;g<=s;g++){const x=g/s*r,p=u/i*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=s;g++){const x=(s+1)*u+g-1,p=(s+1)*(u-1)+g-1,m=(s+1)*(u-1)+g,M=(s+1)*u+g;o.push(x,p,M),o.push(p,m,M)}this.setIndex(o),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Vl extends Qe{constructor(t=new t1(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,c=new D,l=new at;let h=new D;const f=[],d=[],u=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new de(f,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(u,2));function x(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),M(),m()}function p(v){h=t.getPointAt(v/e,h);const _=o.normals[v],y=o.binormals[v];for(let A=0;A<=s;A++){const C=A/s*Math.PI*2,R=Math.sin(C),S=-Math.cos(C);c.x=S*_.x+R*y.x,c.y=S*_.y+R*y.y,c.z=S*_.z+R*y.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){const y=(s+1)*(v-1)+(_-1),A=(s+1)*v+(_-1),C=(s+1)*v+_,R=(s+1)*(v-1)+_;g.push(y,A,R),g.push(A,C,R)}}function M(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)l.x=v/e,l.y=_/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Vl(new al[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class vn extends Rr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fp,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class o1 extends vn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class m_ extends Rr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=D2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class g_ extends Rr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Wh={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class __{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){const u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const x_=new __;class Ku{constructor(t){this.manager=t!==void 0?t:x_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Ku.DEFAULT_MATERIAL_NAME="__DEFAULT";const Qr=new WeakMap;class v_ extends Ku{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Wh.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Qr.get(o);f===void 0&&(f=[],Qr.set(o,f)),f.push({onLoad:e,onError:s})}return o}const a=Pa("img");function c(){h(),e&&e(this);const f=Qr.get(this)||[];for(let d=0;d<f.length;d++){const u=f[d];u.onLoad&&u.onLoad(this)}Qr.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),Wh.remove(`image:${t}`);const d=Qr.get(this)||[];for(let u=0;u<d.length;u++){const g=d[u];g.onError&&g.onError(f)}Qr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Wh.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class a1 extends Ku{constructor(t){super(t)}load(t,e,i,s){const r=new xn,o=new v_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Ju extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Gl extends Ju{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Xh=new me,Rd=new D,Cd=new D;class c1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=ki,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bl,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Rd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rd),Cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cd),e.updateMatrixWorld(),Xh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Xh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Pd=new me,Ko=new D,qh=new D;class M_ extends c1{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ko.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ko),qh.copy(i.position),qh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(qh),i.updateMatrixWorld(),s.makeTranslation(-Ko.x,-Ko.y,-Ko.z),Pd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pd,i.coordinateSystem,i.reversedDepth)}}class l1 extends Ju{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new M_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Wl extends Wp{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class y_ extends c1{constructor(){super(new Wl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ro extends Ju{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new y_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class S_ extends zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Ld=new me;class b_{constructor(t,e,i=0,s=1/0){this.ray=new Hu(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Vu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ld.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ld),this}intersectObject(t,e=!0,i=[]){return du(t,this,i,e),i.sort(Dd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)du(t[s],this,i,e);return i.sort(Dd),i}}function Dd(n,t){return n.distance-t.distance}function du(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)du(r[o],t,e,!0)}}function Id(n,t,e,i){const s=E_(i);switch(e){case Ip:return n*t;case Ol:return n*t/s.components*s.byteLength;case Nu:return n*t/s.components*s.byteLength;case Np:return n*t*2/s.components*s.byteLength;case Fu:return n*t*2/s.components*s.byteLength;case Up:return n*t*3/s.components*s.byteLength;case Mi:return n*t*4/s.components*s.byteLength;case zu:return n*t*4/s.components*s.byteLength;case Gc:case Wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xc:case qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ff:case Of:return Math.max(n,16)*Math.max(t,8)/4;case Nf:case zf:return Math.max(n,8)*Math.max(t,8)/2;case Bf:case kf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gf:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Wf:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Xf:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case qf:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Yf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Zf:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $f:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case jf:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Kf:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Jf:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Qf:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case tu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case eu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case nu:case iu:case su:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ru:case ou:return Math.ceil(n/4)*Math.ceil(t/4)*8;case au:case cu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function E_(n){switch(n){case ki:case Cp:return{byteLength:1,components:1};case wa:case Pp:case qa:return{byteLength:2,components:1};case Iu:case Uu:return{byteLength:2,components:4};case gr:case Du:case Fi:return{byteLength:4,components:1};case Lp:case Dp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lu);function h1(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function w_(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){const g=f[d],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){const x=f[u];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var T_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A_=`#ifdef USE_ALPHAHASH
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
#endif`,R_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D_=`#ifdef USE_AOMAP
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
#endif`,I_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U_=`#ifdef USE_BATCHING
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
#endif`,N_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B_=`#ifdef USE_IRIDESCENCE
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
#endif`,k_=`#ifdef USE_BUMPMAP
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
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,q_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Y_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Z_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$_=`#define PI 3.141592653589793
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
} // validated`,j_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,K_=`vec3 transformedNormal = objectNormal;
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
#endif`,J_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ox=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ux=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dx=`#ifdef USE_GRADIENTMAP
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
}`,px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_x=`uniform bool receiveShadow;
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
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bx=`PhysicalMaterial material;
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
#endif`,Ex=`struct PhysicalMaterial {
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
}`,wx=`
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
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ux=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nx=`#if defined( USE_POINTS_UV )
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
#endif`,Fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hx=`#ifdef USE_MORPHTARGETS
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
#endif`,Vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zx=`#ifdef USE_NORMALMAP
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
#endif`,$x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ev=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ov=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hv=`float getShadowMask() {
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
}`,fv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uv=`#ifdef USE_SKINNING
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
#endif`,dv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pv=`#ifdef USE_SKINNING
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
#endif`,mv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_v=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vv=`#ifdef USE_TRANSMISSION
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
#endif`,Mv=`#ifdef USE_TRANSMISSION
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tv=`uniform sampler2D t2D;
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
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`#include <common>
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
}`,Dv=`#if DEPTH_PACKING == 3200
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
}`,Iv=`#define DISTANCE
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
}`,Uv=`#define DISTANCE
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zv=`uniform float scale;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Bv=`#include <common>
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
}`,kv=`uniform vec3 diffuse;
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
}`,Hv=`#define LAMBERT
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
}`,Vv=`#define LAMBERT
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
}`,Gv=`#define MATCAP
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
}`,Wv=`#define MATCAP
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
}`,Xv=`#define NORMAL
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
}`,qv=`#define NORMAL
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
}`,Yv=`#define PHONG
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
}`,Zv=`#define PHONG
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
}`,$v=`#define STANDARD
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
}`,jv=`#define STANDARD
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
}`,Kv=`#define TOON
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
}`,Jv=`#define TOON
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
}`,Qv=`uniform float size;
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
}`,tM=`uniform vec3 diffuse;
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
}`,eM=`#include <common>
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
}`,nM=`uniform vec3 color;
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
}`,iM=`uniform float rotation;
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
}`,sM=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:T_,alphahash_pars_fragment:A_,alphamap_fragment:R_,alphamap_pars_fragment:C_,alphatest_fragment:P_,alphatest_pars_fragment:L_,aomap_fragment:D_,aomap_pars_fragment:I_,batching_pars_vertex:U_,batching_vertex:N_,begin_vertex:F_,beginnormal_vertex:z_,bsdfs:O_,iridescence_fragment:B_,bumpmap_pars_fragment:k_,clipping_planes_fragment:H_,clipping_planes_pars_fragment:V_,clipping_planes_pars_vertex:G_,clipping_planes_vertex:W_,color_fragment:X_,color_pars_fragment:q_,color_pars_vertex:Y_,color_vertex:Z_,common:$_,cube_uv_reflection_fragment:j_,defaultnormal_vertex:K_,displacementmap_pars_vertex:J_,displacementmap_vertex:Q_,emissivemap_fragment:tx,emissivemap_pars_fragment:ex,colorspace_fragment:nx,colorspace_pars_fragment:ix,envmap_fragment:sx,envmap_common_pars_fragment:rx,envmap_pars_fragment:ox,envmap_pars_vertex:ax,envmap_physical_pars_fragment:xx,envmap_vertex:cx,fog_vertex:lx,fog_pars_vertex:hx,fog_fragment:fx,fog_pars_fragment:ux,gradientmap_pars_fragment:dx,lightmap_pars_fragment:px,lights_lambert_fragment:mx,lights_lambert_pars_fragment:gx,lights_pars_begin:_x,lights_toon_fragment:vx,lights_toon_pars_fragment:Mx,lights_phong_fragment:yx,lights_phong_pars_fragment:Sx,lights_physical_fragment:bx,lights_physical_pars_fragment:Ex,lights_fragment_begin:wx,lights_fragment_maps:Tx,lights_fragment_end:Ax,logdepthbuf_fragment:Rx,logdepthbuf_pars_fragment:Cx,logdepthbuf_pars_vertex:Px,logdepthbuf_vertex:Lx,map_fragment:Dx,map_pars_fragment:Ix,map_particle_fragment:Ux,map_particle_pars_fragment:Nx,metalnessmap_fragment:Fx,metalnessmap_pars_fragment:zx,morphinstance_vertex:Ox,morphcolor_vertex:Bx,morphnormal_vertex:kx,morphtarget_pars_vertex:Hx,morphtarget_vertex:Vx,normal_fragment_begin:Gx,normal_fragment_maps:Wx,normal_pars_fragment:Xx,normal_pars_vertex:qx,normal_vertex:Yx,normalmap_pars_fragment:Zx,clearcoat_normal_fragment_begin:$x,clearcoat_normal_fragment_maps:jx,clearcoat_pars_fragment:Kx,iridescence_pars_fragment:Jx,opaque_fragment:Qx,packing:tv,premultiplied_alpha_fragment:ev,project_vertex:nv,dithering_fragment:iv,dithering_pars_fragment:sv,roughnessmap_fragment:rv,roughnessmap_pars_fragment:ov,shadowmap_pars_fragment:av,shadowmap_pars_vertex:cv,shadowmap_vertex:lv,shadowmask_pars_fragment:hv,skinbase_vertex:fv,skinning_pars_vertex:uv,skinning_vertex:dv,skinnormal_vertex:pv,specularmap_fragment:mv,specularmap_pars_fragment:gv,tonemapping_fragment:_v,tonemapping_pars_fragment:xv,transmission_fragment:vv,transmission_pars_fragment:Mv,uv_pars_fragment:yv,uv_pars_vertex:Sv,uv_vertex:bv,worldpos_vertex:Ev,background_vert:wv,background_frag:Tv,backgroundCube_vert:Av,backgroundCube_frag:Rv,cube_vert:Cv,cube_frag:Pv,depth_vert:Lv,depth_frag:Dv,distanceRGBA_vert:Iv,distanceRGBA_frag:Uv,equirect_vert:Nv,equirect_frag:Fv,linedashed_vert:zv,linedashed_frag:Ov,meshbasic_vert:Bv,meshbasic_frag:kv,meshlambert_vert:Hv,meshlambert_frag:Vv,meshmatcap_vert:Gv,meshmatcap_frag:Wv,meshnormal_vert:Xv,meshnormal_frag:qv,meshphong_vert:Yv,meshphong_frag:Zv,meshphysical_vert:$v,meshphysical_frag:jv,meshtoon_vert:Kv,meshtoon_frag:Jv,points_vert:Qv,points_frag:tM,shadow_vert:eM,shadow_frag:nM,sprite_vert:iM,sprite_frag:sM},Et={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Ui={basic:{uniforms:Rn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Rn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Rn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Rn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Rn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Rn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Rn([Et.points,Et.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Rn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Rn([Et.common,Et.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Rn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Rn([Et.sprite,Et.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:Rn([Et.common,Et.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:Rn([Et.lights,Et.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Ui.physical={uniforms:Rn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const Ic={r:0,b:0,g:0},tr=new Hi,rM=new me;function oM(n,t,e,i,s,r,o){const a=new Kt(0);let c=r===!0?0:1,l,h,f=null,d=0,u=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1;const y=g(v);y===null?m(a,c):y&&y.isColor&&(m(y,1),_=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(v,_){const y=g(_);y&&(y.isCubeTexture||y.mapping===zl)?(h===void 0&&(h=new ue(new qs(1,1,1),new fs({name:"BackgroundCubeMaterial",uniforms:To(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),tr.copy(_.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rM.makeRotationFromEuler(tr)),h.material.toneMapped=ve.getTransfer(y.colorSpace)!==Pe,(f!==y||d!==y.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=y,d=y.version,u=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ue(new ni(2,2),new fs({name:"BackgroundMaterial",uniforms:To(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ve.getTransfer(y.colorSpace)!==Pe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,_){v.getRGB(Ic,Gp(n)),i.buffers.color.setClear(Ic.r,Ic.g,Ic.b,_,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:x,addToRenderList:p,dispose:M}}function aM(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(b,P,F,V,k){let z=!1;const W=f(V,F,P);r!==W&&(r=W,l(r.object)),z=u(b,V,F,k),z&&g(b,V,F,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(b,P,F,V),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function f(b,P,F){const V=F.wireframe===!0;let k=i[b.id];k===void 0&&(k={},i[b.id]=k);let z=k[P.id];z===void 0&&(z={},k[P.id]=z);let W=z[V];return W===void 0&&(W=d(c()),z[V]=W),W}function d(b){const P=[],F=[],V=[];for(let k=0;k<e;k++)P[k]=0,F[k]=0,V[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:V,object:b,attributes:{},index:null}}function u(b,P,F,V){const k=r.attributes,z=P.attributes;let W=0;const j=F.getAttributes();for(const X in j)if(j[X].location>=0){const yt=k[X];let Ct=z[X];if(Ct===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(Ct=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(Ct=b.instanceColor)),yt===void 0||yt.attribute!==Ct||Ct&&yt.data!==Ct.data)return!0;W++}return r.attributesNum!==W||r.index!==V}function g(b,P,F,V){const k={},z=P.attributes;let W=0;const j=F.getAttributes();for(const X in j)if(j[X].location>=0){let yt=z[X];yt===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(yt=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(yt=b.instanceColor));const Ct={};Ct.attribute=yt,yt&&yt.data&&(Ct.data=yt.data),k[X]=Ct,W++}r.attributes=k,r.attributesNum=W,r.index=V}function x(){const b=r.newAttributes;for(let P=0,F=b.length;P<F;P++)b[P]=0}function p(b){m(b,0)}function m(b,P){const F=r.newAttributes,V=r.enabledAttributes,k=r.attributeDivisors;F[b]=1,V[b]===0&&(n.enableVertexAttribArray(b),V[b]=1),k[b]!==P&&(n.vertexAttribDivisor(b,P),k[b]=P)}function M(){const b=r.newAttributes,P=r.enabledAttributes;for(let F=0,V=P.length;F<V;F++)P[F]!==b[F]&&(n.disableVertexAttribArray(F),P[F]=0)}function v(b,P,F,V,k,z,W){W===!0?n.vertexAttribIPointer(b,P,F,k,z):n.vertexAttribPointer(b,P,F,V,k,z)}function _(b,P,F,V){x();const k=V.attributes,z=F.getAttributes(),W=P.defaultAttributeValues;for(const j in z){const X=z[j];if(X.location>=0){let ct=k[j];if(ct===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(ct=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(ct=b.instanceColor)),ct!==void 0){const yt=ct.normalized,Ct=ct.itemSize,ne=t.get(ct);if(ne===void 0)continue;const pe=ne.buffer,be=ne.type,ge=ne.bytesPerElement,K=be===n.INT||be===n.UNSIGNED_INT||ct.gpuType===Du;if(ct.isInterleavedBufferAttribute){const ot=ct.data,Dt=ot.stride,Vt=ct.offset;if(ot.isInstancedInterleavedBuffer){for(let Nt=0;Nt<X.locationSize;Nt++)m(X.location+Nt,ot.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Nt=0;Nt<X.locationSize;Nt++)p(X.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let Nt=0;Nt<X.locationSize;Nt++)v(X.location+Nt,Ct/X.locationSize,be,yt,Dt*ge,(Vt+Ct/X.locationSize*Nt)*ge,K)}else{if(ct.isInstancedBufferAttribute){for(let ot=0;ot<X.locationSize;ot++)m(X.location+ot,ct.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ot=0;ot<X.locationSize;ot++)p(X.location+ot);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let ot=0;ot<X.locationSize;ot++)v(X.location+ot,Ct/X.locationSize,be,yt,Ct*ge,Ct/X.locationSize*ot*ge,K)}}else if(W!==void 0){const yt=W[j];if(yt!==void 0)switch(yt.length){case 2:n.vertexAttrib2fv(X.location,yt);break;case 3:n.vertexAttrib3fv(X.location,yt);break;case 4:n.vertexAttrib4fv(X.location,yt);break;default:n.vertexAttrib1fv(X.location,yt)}}}}M()}function y(){R();for(const b in i){const P=i[b];for(const F in P){const V=P[F];for(const k in V)h(V[k].object),delete V[k];delete P[F]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;const P=i[b.id];for(const F in P){const V=P[F];for(const k in V)h(V[k].object),delete V[k];delete P[F]}delete i[b.id]}function C(b){for(const P in i){const F=i[P];if(F[b.id]===void 0)continue;const V=F[b.id];for(const k in V)h(V[k].object),delete V[k];delete F[b.id]}}function R(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:y,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function cM(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,i,1)}function c(l,h,f,d){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function lM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Mi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const R=C===qa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ki&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Fi&&!R)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:y,maxSamples:A}}function hM(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new nr,a=new se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){const g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const M=r?0:i,v=M*4;let _=m.clippingState||null;c.value=_,_=h(g,d,v,u);for(let y=0;y!==v;++y)_[y]=e[y];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,g){const x=f!==null?f.length:0;let p=null;if(x!==0){if(p=c.value,g!==!0||p===null){const m=u+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,_=u;v!==x;++v,_+=4)o.copy(f[v]).applyMatrix4(M,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function fM(n){let t=new WeakMap;function e(o,a){return a===il?o.mapping=bo:a===If&&(o.mapping=Eo),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===il||a===If)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Rg(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const ao=4,Ud=[.125,.215,.35,.446,.526,.582],rr=20,Yh=new Wl,Nd=new Kt;let Zh=null,$h=0,jh=0,Kh=!1;const ir=(1+Math.sqrt(5))/2,to=1/ir,Fd=[new D(-ir,to,0),new D(ir,to,0),new D(-to,0,ir),new D(to,0,ir),new D(0,ir,-to),new D(0,ir,to),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],uM=new D;class zd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=uM}=r;Zh=this._renderer.getRenderTarget(),$h=this._renderer.getActiveCubeFace(),jh=this._renderer.getActiveMipmapLevel(),Kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zh,$h,jh),this._renderer.xr.enabled=Kh,t.scissorTest=!1,Uc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bo||t.mapping===Eo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zh=this._renderer.getRenderTarget(),$h=this._renderer.getActiveCubeFace(),jh=this._renderer.getActiveMipmapLevel(),Kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:qa,format:Mi,colorSpace:wo,depthBuffer:!1},s=Od(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Od(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dM(r)),this._blurMaterial=pM(r,t,e)}return s}_compileMaterial(t){const e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,Yh)}_sceneToCubeUV(t,e,i,s,r){const c=new zn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(Nd),f.toneMapping=Ps,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const x=new dn({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),p=new ue(new qs,x);let m=!1;const M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,m=!0):(x.color.copy(Nd),m=!0);for(let v=0;v<6;v++){const _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));const y=this._cubeSize;Uc(s,_*y,v>2?y:0,y,y),f.setRenderTarget(s),m&&f.render(p,c),f.render(t,c)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===bo||t.mapping===Eo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bd());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Uc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Yh)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Fd[(s-r-1)%Fd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new ue(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*rr-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):rr;p>rr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${rr}`);const m=[];let M=0;for(let C=0;C<rr;++C){const R=C/x,S=Math.exp(-R*R/2);m.push(S),C===0?M+=S:C<p&&(M+=2*S)}for(let C=0;C<m.length;C++)m[C]=m[C]/M;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;const _=this._sizeLods[s],y=3*_*(s>v-ao?s-v+ao:0),A=4*(this._cubeSize-_);Uc(e,y,A,3*_,2*_),c.setRenderTarget(e),c.render(f,Yh)}}function dM(n){const t=[],e=[],i=[];let s=n;const r=n-ao+1+Ud.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-ao?c=Ud[o-n+ao-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,p=2,m=1,M=new Float32Array(x*g*u),v=new Float32Array(p*g*u),_=new Float32Array(m*g*u);for(let A=0;A<u;A++){const C=A%3*2/3-1,R=A>2?0:-1,S=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];M.set(S,x*g*A),v.set(d,p*g*A);const b=[A,A,A,A,A,A];_.set(b,m*g*A)}const y=new Qe;y.setAttribute("position",new Ln(M,x)),y.setAttribute("uv",new Ln(v,p)),y.setAttribute("faceIndex",new Ln(_,m)),t.push(y),s>ao&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Od(n,t,e){const i=new Fs(n,t,e);return i.texture.mapping=zl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Uc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function pM(n,t,e){const i=new Float32Array(rr),s=new D(0,1,0);return new fs({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qu(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function Bd(){return new fs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qu(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function kd(){return new fs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function Qu(){return`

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
	`}function mM(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===il||c===If,h=c===bo||c===Eo;if(l||h){let f=t.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new zd(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new zd(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function gM(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&La("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function _M(n,t,e,i){const s={},r=new WeakMap;function o(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){const d=f.attributes;for(const u in d)t.update(d[u],n.ARRAY_BUFFER)}function l(f){const d=[],u=f.index,g=f.attributes.position;let x=0;if(u!==null){const M=u.array;x=u.version;for(let v=0,_=M.length;v<_;v+=3){const y=M[v+0],A=M[v+1],C=M[v+2];d.push(y,A,A,C,C,y)}}else if(g!==void 0){const M=g.array;x=g.version;for(let v=0,_=M.length/3-1;v<_;v+=3){const y=v+0,A=v+1,C=v+2;d.push(y,A,A,C,C,y)}}else return;const p=new(Op(d)?Vp:Hp)(d,1);p.version=x;const m=r.get(f);m&&t.remove(m),r.set(f,p)}function h(f){const d=r.get(f);if(d){const u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function xM(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*o),e.update(u,i,1)}function l(d,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,d*o,g),e.update(u,i,g))}function h(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=u[m];e.update(p,i,1)}function f(d,u,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/o,u[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(i,u,0,r,d,0,x,0,g);let m=0;for(let M=0;M<g;M++)m+=u[M]*x[M];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function vM(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function MM(n,t,e){const i=new WeakMap,s=new Te;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let b=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var u=b;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),p===!0&&(_=3);let y=a.attributes.position.count*_,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const C=new Float32Array(y*A*4*f),R=new Bp(C,y,A,f);R.type=Fi,R.needsUpdate=!0;const S=_*4;for(let P=0;P<f;P++){const F=m[P],V=M[P],k=v[P],z=y*A*4*P;for(let W=0;W<F.count;W++){const j=W*S;g===!0&&(s.fromBufferAttribute(F,W),C[z+j+0]=s.x,C[z+j+1]=s.y,C[z+j+2]=s.z,C[z+j+3]=0),x===!0&&(s.fromBufferAttribute(V,W),C[z+j+4]=s.x,C[z+j+5]=s.y,C[z+j+6]=s.z,C[z+j+7]=0),p===!0&&(s.fromBufferAttribute(k,W),C[z+j+8]=s.x,C[z+j+9]=s.y,C[z+j+10]=s.z,C[z+j+11]=k.itemSize===4?s.w:1)}}d={count:f,texture:R,size:new at(y,A)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function yM(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const f1=new xn,Hd=new jp(1,1),u1=new Bp,d1=new fg,p1=new Xp,Vd=[],Gd=[],Wd=new Float32Array(16),Xd=new Float32Array(9),qd=new Float32Array(4);function No(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Vd[s];if(r===void 0&&(r=new Float32Array(s),Vd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function on(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function an(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Xl(n,t){let e=Gd[t];e===void 0&&(e=new Int32Array(t),Gd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function SM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function bM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2fv(this.addr,t),an(e,t)}}function EM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;n.uniform3fv(this.addr,t),an(e,t)}}function wM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4fv(this.addr,t),an(e,t)}}function TM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;qd.set(i),n.uniformMatrix2fv(this.addr,!1,qd),an(e,i)}}function AM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;Xd.set(i),n.uniformMatrix3fv(this.addr,!1,Xd),an(e,i)}}function RM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;Wd.set(i),n.uniformMatrix4fv(this.addr,!1,Wd),an(e,i)}}function CM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function PM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2iv(this.addr,t),an(e,t)}}function LM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3iv(this.addr,t),an(e,t)}}function DM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4iv(this.addr,t),an(e,t)}}function IM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function UM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2uiv(this.addr,t),an(e,t)}}function NM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3uiv(this.addr,t),an(e,t)}}function FM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4uiv(this.addr,t),an(e,t)}}function zM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Hd.compareFunction=zp,r=Hd):r=f1,e.setTexture2D(t||r,s)}function OM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||d1,s)}function BM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||p1,s)}function kM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||u1,s)}function HM(n){switch(n){case 5126:return SM;case 35664:return bM;case 35665:return EM;case 35666:return wM;case 35674:return TM;case 35675:return AM;case 35676:return RM;case 5124:case 35670:return CM;case 35667:case 35671:return PM;case 35668:case 35672:return LM;case 35669:case 35673:return DM;case 5125:return IM;case 36294:return UM;case 36295:return NM;case 36296:return FM;case 35678:case 36198:case 36298:case 36306:case 35682:return zM;case 35679:case 36299:case 36307:return OM;case 35680:case 36300:case 36308:case 36293:return BM;case 36289:case 36303:case 36311:case 36292:return kM}}function VM(n,t){n.uniform1fv(this.addr,t)}function GM(n,t){const e=No(t,this.size,2);n.uniform2fv(this.addr,e)}function WM(n,t){const e=No(t,this.size,3);n.uniform3fv(this.addr,e)}function XM(n,t){const e=No(t,this.size,4);n.uniform4fv(this.addr,e)}function qM(n,t){const e=No(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function YM(n,t){const e=No(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ZM(n,t){const e=No(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function $M(n,t){n.uniform1iv(this.addr,t)}function jM(n,t){n.uniform2iv(this.addr,t)}function KM(n,t){n.uniform3iv(this.addr,t)}function JM(n,t){n.uniform4iv(this.addr,t)}function QM(n,t){n.uniform1uiv(this.addr,t)}function t3(n,t){n.uniform2uiv(this.addr,t)}function e3(n,t){n.uniform3uiv(this.addr,t)}function n3(n,t){n.uniform4uiv(this.addr,t)}function i3(n,t,e){const i=this.cache,s=t.length,r=Xl(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||f1,r[o])}function s3(n,t,e){const i=this.cache,s=t.length,r=Xl(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||d1,r[o])}function r3(n,t,e){const i=this.cache,s=t.length,r=Xl(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||p1,r[o])}function o3(n,t,e){const i=this.cache,s=t.length,r=Xl(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||u1,r[o])}function a3(n){switch(n){case 5126:return VM;case 35664:return GM;case 35665:return WM;case 35666:return XM;case 35674:return qM;case 35675:return YM;case 35676:return ZM;case 5124:case 35670:return $M;case 35667:case 35671:return jM;case 35668:case 35672:return KM;case 35669:case 35673:return JM;case 5125:return QM;case 36294:return t3;case 36295:return e3;case 36296:return n3;case 35678:case 36198:case 36298:case 36306:case 35682:return i3;case 35679:case 36299:case 36307:return s3;case 35680:case 36300:case 36308:case 36293:return r3;case 36289:case 36303:case 36311:case 36292:return o3}}class c3{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=HM(e.type)}}class l3{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a3(e.type)}}class h3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Jh=/(\w+)(\])?(\[|\.)?/g;function Yd(n,t){n.seq.push(t),n.map[t.id]=t}function f3(n,t,e){const i=n.name,s=i.length;for(Jh.lastIndex=0;;){const r=Jh.exec(i),o=Jh.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Yd(e,l===void 0?new c3(a,n,t):new l3(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new h3(a),Yd(e,f)),e=f}}}class Yc{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);f3(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Zd(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const u3=37297;let d3=0;function p3(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const $d=new se;function m3(n){ve._getMatrix($d,ve.workingColorSpace,n);const t=`mat3( ${$d.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(n)){case sl:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function jd(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+p3(n.getShaderSource(t),a)}else return r}function g3(n,t){const e=m3(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function _3(n,t){let e;switch(t){case b2:e="Linear";break;case E2:e="Reinhard";break;case w2:e="Cineon";break;case T2:e="ACESFilmic";break;case R2:e="AgX";break;case C2:e="Neutral";break;case A2:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Nc=new D;function x3(){ve.getLuminanceCoefficients(Nc);const n=Nc.x.toFixed(4),t=Nc.y.toFixed(4),e=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function M3(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function y3(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function oa(n){return n!==""}function Kd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const S3=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(n){return n.replace(S3,E3)}const b3=new Map;function E3(n,t){let e=ae[t];if(e===void 0){const i=b3.get(t);if(i!==void 0)e=ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return pu(e)}const w3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(n){return n.replace(w3,T3)}function T3(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function A3(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Tp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Qi&&(t="SHADOWMAP_TYPE_VSM"),t}function R3(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case bo:case Eo:t="ENVMAP_TYPE_CUBE";break;case zl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function C3(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Eo&&(t="ENVMAP_MODE_REFRACTION"),t}function P3(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ap:t="ENVMAP_BLENDING_MULTIPLY";break;case y2:t="ENVMAP_BLENDING_MIX";break;case S2:t="ENVMAP_BLENDING_ADD";break}return t}function L3(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function D3(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=A3(e),l=R3(e),h=C3(e),f=P3(e),d=L3(e),u=v3(e),g=M3(r),x=s.createProgram();let p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(oa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(oa).join(`
`),m.length>0&&(m+=`
`)):(p=[tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),m=[tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ps?"#define TONE_MAPPING":"",e.toneMapping!==Ps?ae.tonemapping_pars_fragment:"",e.toneMapping!==Ps?_3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,g3("linearToOutputTexel",e.outputColorSpace),x3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oa).join(`
`)),o=pu(o),o=Kd(o,e),o=Jd(o,e),a=pu(a),a=Kd(a,e),a=Jd(a,e),o=Qd(o),a=Qd(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===K0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===K0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=M+p+o,_=M+m+a,y=Zd(s,s.VERTEX_SHADER,v),A=Zd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,y),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(P){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(x)||"",V=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(A)||"",z=F.trim(),W=V.trim(),j=k.trim();let X=!0,ct=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,y,A);else{const yt=jd(s,y,"vertex"),Ct=jd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+yt+`
`+Ct)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(W===""||j==="")&&(ct=!1);ct&&(P.diagnostics={runnable:X,programLog:z,vertexShader:{log:W,prefix:p},fragmentShader:{log:j,prefix:m}})}s.deleteShader(y),s.deleteShader(A),R=new Yc(s,x),S=y3(s,x)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,u3)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d3++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=A,this}let I3=0;class U3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new N3(t),e.set(t,i)),i}}class N3{constructor(t){this.id=I3++,this.code=t,this.usedTimes=0}}function F3(n,t,e,i,s,r,o){const a=new Vu,c=new U3,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let u=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,b,P,F,V){const k=F.fog,z=V.geometry,W=S.isMeshStandardMaterial?F.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),X=j&&j.mapping===zl?j.image.height:null,ct=g[S.type];S.precision!==null&&(u=s.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));const yt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Ct=yt!==void 0?yt.length:0;let ne=0;z.morphAttributes.position!==void 0&&(ne=1),z.morphAttributes.normal!==void 0&&(ne=2),z.morphAttributes.color!==void 0&&(ne=3);let pe,be,ge,K;if(ct){const Me=Ui[ct];pe=Me.vertexShader,be=Me.fragmentShader}else pe=S.vertexShader,be=S.fragmentShader,c.update(S),ge=c.getVertexShaderID(S),K=c.getFragmentShaderID(S);const ot=n.getRenderTarget(),Dt=n.state.buffers.depth.getReversed(),Vt=V.isInstancedMesh===!0,Nt=V.isBatchedMesh===!0,le=!!S.map,Ne=!!S.matcap,I=!!j,st=!!S.aoMap,tt=!!S.lightMap,Q=!!S.bumpMap,J=!!S.normalMap,_t=!!S.displacementMap,lt=!!S.emissiveMap,xt=!!S.metalnessMap,Qt=!!S.roughnessMap,Jt=S.anisotropy>0,L=S.clearcoat>0,E=S.dispersion>0,H=S.iridescence>0,Z=S.sheen>0,it=S.transmission>0,$=Jt&&!!S.anisotropyMap,Bt=L&&!!S.clearcoatMap,mt=L&&!!S.clearcoatNormalMap,Ft=L&&!!S.clearcoatRoughnessMap,zt=H&&!!S.iridescenceMap,ht=H&&!!S.iridescenceThicknessMap,At=Z&&!!S.sheenColorMap,Zt=Z&&!!S.sheenRoughnessMap,kt=!!S.specularMap,wt=!!S.specularColorMap,ie=!!S.specularIntensityMap,N=it&&!!S.transmissionMap,dt=it&&!!S.thicknessMap,Mt=!!S.gradientMap,It=!!S.alphaMap,ft=S.alphaTest>0,et=!!S.alphaHash,Ot=!!S.extensions;let te=Ps;S.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(te=n.toneMapping);const Fe={shaderID:ct,shaderType:S.type,shaderName:S.name,vertexShader:pe,fragmentShader:be,defines:S.defines,customVertexShaderID:ge,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:Nt,batchingColor:Nt&&V._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&V.instanceColor!==null,instancingMorph:Vt&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?n.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:wo,alphaToCoverage:!!S.alphaToCoverage,map:le,matcap:Ne,envMap:I,envMapMode:I&&j.mapping,envMapCubeUVHeight:X,aoMap:st,lightMap:tt,bumpMap:Q,normalMap:J,displacementMap:d&&_t,emissiveMap:lt,normalMapObjectSpace:J&&S.normalMapType===U2,normalMapTangentSpace:J&&S.normalMapType===Fp,metalnessMap:xt,roughnessMap:Qt,anisotropy:Jt,anisotropyMap:$,clearcoat:L,clearcoatMap:Bt,clearcoatNormalMap:mt,clearcoatRoughnessMap:Ft,dispersion:E,iridescence:H,iridescenceMap:zt,iridescenceThicknessMap:ht,sheen:Z,sheenColorMap:At,sheenRoughnessMap:Zt,specularMap:kt,specularColorMap:wt,specularIntensityMap:ie,transmission:it,transmissionMap:N,thicknessMap:dt,gradientMap:Mt,opaque:S.transparent===!1&&S.blending===ho&&S.alphaToCoverage===!1,alphaMap:It,alphaTest:ft,alphaHash:et,combine:S.combine,mapUv:le&&x(S.map.channel),aoMapUv:st&&x(S.aoMap.channel),lightMapUv:tt&&x(S.lightMap.channel),bumpMapUv:Q&&x(S.bumpMap.channel),normalMapUv:J&&x(S.normalMap.channel),displacementMapUv:_t&&x(S.displacementMap.channel),emissiveMapUv:lt&&x(S.emissiveMap.channel),metalnessMapUv:xt&&x(S.metalnessMap.channel),roughnessMapUv:Qt&&x(S.roughnessMap.channel),anisotropyMapUv:$&&x(S.anisotropyMap.channel),clearcoatMapUv:Bt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:mt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:At&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&x(S.sheenRoughnessMap.channel),specularMapUv:kt&&x(S.specularMap.channel),specularColorMapUv:wt&&x(S.specularColorMap.channel),specularIntensityMapUv:ie&&x(S.specularIntensityMap.channel),transmissionMapUv:N&&x(S.transmissionMap.channel),thicknessMapUv:dt&&x(S.thicknessMap.channel),alphaMapUv:It&&x(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(J||Jt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!z.attributes.uv&&(le||It),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Dt,skinning:V.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:ne,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:te,decodeVideoTexture:le&&S.map.isVideoTexture===!0&&ve.getTransfer(S.map.colorSpace)===Pe,decodeVideoTextureEmissive:lt&&S.emissiveMap.isVideoTexture===!0&&ve.getTransfer(S.emissiveMap.colorSpace)===Pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===On,flipSided:S.side===Hn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ot&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&S.extensions.multiDraw===!0||Nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function m(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)b.push(P),b.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(M(b,S),v(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function M(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function v(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const b=g[S.type];let P;if(b){const F=Ui[b];P=Eg.clone(F.uniforms)}else P=S.uniforms;return P}function y(S,b){let P;for(let F=0,V=h.length;F<V;F++){const k=h[F];if(k.cacheKey===b){P=k,++P.usedTimes;break}}return P===void 0&&(P=new D3(n,b,S,r),h.push(P)),P}function A(S){if(--S.usedTimes===0){const b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function C(S){c.remove(S)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:y,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:R}}function z3(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function O3(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ep(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function np(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,d,u,g,x,p){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:p},n[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=u,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=x,m.group=p),t++,m}function a(f,d,u,g,x,p){const m=o(f,d,u,g,x,p);u.transmission>0?i.push(m):u.transparent===!0?s.push(m):e.push(m)}function c(f,d,u,g,x,p){const m=o(f,d,u,g,x,p);u.transmission>0?i.unshift(m):u.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,d){e.length>1&&e.sort(f||O3),i.length>1&&i.sort(d||ep),s.length>1&&s.sort(d||ep)}function h(){for(let f=t,d=n.length;f<d;f++){const u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function B3(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new np,n.set(i,[o])):s>=r.length?(o=new np,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function k3(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Kt};break;case"SpotLight":e={position:new D,direction:new D,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function H3(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let V3=0;function G3(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function W3(n){const t=new k3,e=H3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);const s=new D,r=new me,o=new me;function a(l){let h=0,f=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let u=0,g=0,x=0,p=0,m=0,M=0,v=0,_=0,y=0,A=0,C=0;l.sort(G3);for(let S=0,b=l.length;S<b;S++){const P=l[S],F=P.color,V=P.intensity,k=P.distance,z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*V,f+=F.g*V,d+=F.b*V;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],V);C++}else if(P.isDirectionalLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,X=e.get(P);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,i.directionalShadow[u]=X,i.directionalShadowMap[u]=z,i.directionalShadowMatrix[u]=P.shadow.matrix,M++}i.directional[u]=W,u++}else if(P.isSpotLight){const W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(F).multiplyScalar(V),W.distance=k,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[x]=W;const j=P.shadow;if(P.map&&(i.spotLightMap[y]=P.map,y++,j.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[x]=j.matrix,P.castShadow){const X=e.get(P);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=z,_++}x++}else if(P.isRectAreaLight){const W=t.get(P);W.color.copy(F).multiplyScalar(V),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[p]=W,p++}else if(P.isPointLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const j=P.shadow,X=e.get(P);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,X.shadowCameraNear=j.camera.near,X.shadowCameraFar=j.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=P.shadow.matrix,v++}i.point[g]=W,g++}else if(P.isHemisphereLight){const W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(V),W.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[m]=W,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==u||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==M||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==y||R.numLightProbes!==C)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+y-A,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,R.directionalLength=u,R.pointLength=g,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=M,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=y,R.numLightProbes=C,i.version=V3++)}function c(l,h){let f=0,d=0,u=0,g=0,x=0;const p=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const v=l[m];if(v.isDirectionalLight){const _=i.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(v.isSpotLight){const _=i.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(v.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const _=i.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:i}}function ip(n){const t=new W3(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function X3(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new ip(n),t.set(s,[a])):r>=o.length?(a=new ip(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const q3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y3=`uniform sampler2D shadow_pass;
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
}`;function Z3(n,t,e){let i=new Bl;const s=new at,r=new at,o=new Te,a=new m_({depthPacking:I2}),c=new g_,l={},h=e.maxTextureSize,f={[Ns]:Hn,[Hn]:Ns,[On]:On},d=new fs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:q3,fragmentShader:Y3}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const g=new Qe;g.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ue(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wp;let m=this.type;this.render=function(A,C,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const S=n.getRenderTarget(),b=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Cs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const V=m!==Qi&&this.type===Qi,k=m===Qi&&this.type!==Qi;for(let z=0,W=A.length;z<W;z++){const j=A[z],X=j.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const ct=X.getFrameExtents();if(s.multiply(ct),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,X.mapSize.y=r.y)),X.map===null||V===!0||k===!0){const Ct=this.type!==Qi?{minFilter:Qn,magFilter:Qn}:{};X.map!==null&&X.map.dispose(),X.map=new Fs(s.x,s.y,Ct),X.map.texture.name=j.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const yt=X.getViewportCount();for(let Ct=0;Ct<yt;Ct++){const ne=X.getViewport(Ct);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),F.viewport(o),X.updateMatrices(j,Ct),i=X.getFrustum(),_(C,R,X.camera,j,this.type)}X.isPointLightShadow!==!0&&this.type===Qi&&M(X,R),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(S,b,P)};function M(A,C){const R=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Fs(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,R,d,x,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,R,u,x,null)}function v(A,C,R,S){let b=null;const P=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)b=P;else if(b=R.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const F=b.uuid,V=C.uuid;let k=l[F];k===void 0&&(k={},l[F]=k);let z=k[V];z===void 0&&(z=b.clone(),k[V]=z,C.addEventListener("dispose",y)),b=z}if(b.visible=C.visible,b.wireframe=C.wireframe,S===Qi?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:f[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const F=n.properties.get(b);F.light=R}return b}function _(A,C,R,S,b){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Qi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const V=t.update(A),k=A.material;if(Array.isArray(k)){const z=V.groups;for(let W=0,j=z.length;W<j;W++){const X=z[W],ct=k[X.materialIndex];if(ct&&ct.visible){const yt=v(A,ct,S,b);A.onBeforeShadow(n,A,C,R,V,yt,X),n.renderBufferDirect(R,null,V,yt,A,X),A.onAfterShadow(n,A,C,R,V,yt,X)}}}else if(k.visible){const z=v(A,k,S,b);A.onBeforeShadow(n,A,C,R,V,z,null),n.renderBufferDirect(R,null,V,z,A,null),A.onAfterShadow(n,A,C,R,V,z,null)}}const F=A.children;for(let V=0,k=F.length;V<k;V++)_(F[V],C,R,S,b)}function y(A){A.target.removeEventListener("dispose",y);for(const R in l){const S=l[R],b=A.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const $3={[Tf]:Af,[Rf]:Lf,[Cf]:Df,[So]:Pf,[Af]:Tf,[Lf]:Rf,[Df]:Cf,[Pf]:So};function j3(n,t){function e(){let N=!1;const dt=new Te;let Mt=null;const It=new Te(0,0,0,0);return{setMask:function(ft){Mt!==ft&&!N&&(n.colorMask(ft,ft,ft,ft),Mt=ft)},setLocked:function(ft){N=ft},setClear:function(ft,et,Ot,te,Fe){Fe===!0&&(ft*=te,et*=te,Ot*=te),dt.set(ft,et,Ot,te),It.equals(dt)===!1&&(n.clearColor(ft,et,Ot,te),It.copy(dt))},reset:function(){N=!1,Mt=null,It.set(-1,0,0,0)}}}function i(){let N=!1,dt=!1,Mt=null,It=null,ft=null;return{setReversed:function(et){if(dt!==et){const Ot=t.get("EXT_clip_control");et?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),dt=et;const te=ft;ft=null,this.setClear(te)}},getReversed:function(){return dt},setTest:function(et){et?ot(n.DEPTH_TEST):Dt(n.DEPTH_TEST)},setMask:function(et){Mt!==et&&!N&&(n.depthMask(et),Mt=et)},setFunc:function(et){if(dt&&(et=$3[et]),It!==et){switch(et){case Tf:n.depthFunc(n.NEVER);break;case Af:n.depthFunc(n.ALWAYS);break;case Rf:n.depthFunc(n.LESS);break;case So:n.depthFunc(n.LEQUAL);break;case Cf:n.depthFunc(n.EQUAL);break;case Pf:n.depthFunc(n.GEQUAL);break;case Lf:n.depthFunc(n.GREATER);break;case Df:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}It=et}},setLocked:function(et){N=et},setClear:function(et){ft!==et&&(dt&&(et=1-et),n.clearDepth(et),ft=et)},reset:function(){N=!1,Mt=null,It=null,ft=null,dt=!1}}}function s(){let N=!1,dt=null,Mt=null,It=null,ft=null,et=null,Ot=null,te=null,Fe=null;return{setTest:function(Me){N||(Me?ot(n.STENCIL_TEST):Dt(n.STENCIL_TEST))},setMask:function(Me){dt!==Me&&!N&&(n.stencilMask(Me),dt=Me)},setFunc:function(Me,Yi,Ai){(Mt!==Me||It!==Yi||ft!==Ai)&&(n.stencilFunc(Me,Yi,Ai),Mt=Me,It=Yi,ft=Ai)},setOp:function(Me,Yi,Ai){(et!==Me||Ot!==Yi||te!==Ai)&&(n.stencilOp(Me,Yi,Ai),et=Me,Ot=Yi,te=Ai)},setLocked:function(Me){N=Me},setClear:function(Me){Fe!==Me&&(n.clearStencil(Me),Fe=Me)},reset:function(){N=!1,dt=null,Mt=null,It=null,ft=null,et=null,Ot=null,te=null,Fe=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},f={},d=new WeakMap,u=[],g=null,x=!1,p=null,m=null,M=null,v=null,_=null,y=null,A=null,C=new Kt(0,0,0),R=0,S=!1,b=null,P=null,F=null,V=null,k=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,j=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=j>=2);let ct=null,yt={};const Ct=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),pe=new Te().fromArray(Ct),be=new Te().fromArray(ne);function ge(N,dt,Mt,It){const ft=new Uint8Array(4),et=n.createTexture();n.bindTexture(N,et),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<Mt;Ot++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(dt,0,n.RGBA,1,1,It,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(dt+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return et}const K={};K[n.TEXTURE_2D]=ge(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(n.DEPTH_TEST),o.setFunc(So),Q(!1),J(Y0),ot(n.CULL_FACE),st(Cs);function ot(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Dt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Vt(N,dt){return f[N]!==dt?(n.bindFramebuffer(N,dt),f[N]=dt,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=dt),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=dt),!0):!1}function Nt(N,dt){let Mt=u,It=!1;if(N){Mt=d.get(dt),Mt===void 0&&(Mt=[],d.set(dt,Mt));const ft=N.textures;if(Mt.length!==ft.length||Mt[0]!==n.COLOR_ATTACHMENT0){for(let et=0,Ot=ft.length;et<Ot;et++)Mt[et]=n.COLOR_ATTACHMENT0+et;Mt.length=ft.length,It=!0}}else Mt[0]!==n.BACK&&(Mt[0]=n.BACK,It=!0);It&&n.drawBuffers(Mt)}function le(N){return g!==N?(n.useProgram(N),g=N,!0):!1}const Ne={[sr]:n.FUNC_ADD,[s2]:n.FUNC_SUBTRACT,[r2]:n.FUNC_REVERSE_SUBTRACT};Ne[o2]=n.MIN,Ne[a2]=n.MAX;const I={[c2]:n.ZERO,[l2]:n.ONE,[h2]:n.SRC_COLOR,[Ef]:n.SRC_ALPHA,[g2]:n.SRC_ALPHA_SATURATE,[p2]:n.DST_COLOR,[u2]:n.DST_ALPHA,[f2]:n.ONE_MINUS_SRC_COLOR,[wf]:n.ONE_MINUS_SRC_ALPHA,[m2]:n.ONE_MINUS_DST_COLOR,[d2]:n.ONE_MINUS_DST_ALPHA,[_2]:n.CONSTANT_COLOR,[x2]:n.ONE_MINUS_CONSTANT_COLOR,[v2]:n.CONSTANT_ALPHA,[M2]:n.ONE_MINUS_CONSTANT_ALPHA};function st(N,dt,Mt,It,ft,et,Ot,te,Fe,Me){if(N===Cs){x===!0&&(Dt(n.BLEND),x=!1);return}if(x===!1&&(ot(n.BLEND),x=!0),N!==i2){if(N!==p||Me!==S){if((m!==sr||_!==sr)&&(n.blendEquation(n.FUNC_ADD),m=sr,_=sr),Me)switch(N){case ho:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nl:n.blendFunc(n.ONE,n.ONE);break;case Z0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ho:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Z0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,v=null,y=null,A=null,C.set(0,0,0),R=0,p=N,S=Me}return}ft=ft||dt,et=et||Mt,Ot=Ot||It,(dt!==m||ft!==_)&&(n.blendEquationSeparate(Ne[dt],Ne[ft]),m=dt,_=ft),(Mt!==M||It!==v||et!==y||Ot!==A)&&(n.blendFuncSeparate(I[Mt],I[It],I[et],I[Ot]),M=Mt,v=It,y=et,A=Ot),(te.equals(C)===!1||Fe!==R)&&(n.blendColor(te.r,te.g,te.b,Fe),C.copy(te),R=Fe),p=N,S=!1}function tt(N,dt){N.side===On?Dt(n.CULL_FACE):ot(n.CULL_FACE);let Mt=N.side===Hn;dt&&(Mt=!Mt),Q(Mt),N.blending===ho&&N.transparent===!1?st(Cs):st(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const It=N.stencilWrite;a.setTest(It),It&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),lt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ot(n.SAMPLE_ALPHA_TO_COVERAGE):Dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(N){b!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),b=N)}function J(N){N!==e2?(ot(n.CULL_FACE),N!==P&&(N===Y0?n.cullFace(n.BACK):N===n2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Dt(n.CULL_FACE),P=N}function _t(N){N!==F&&(W&&n.lineWidth(N),F=N)}function lt(N,dt,Mt){N?(ot(n.POLYGON_OFFSET_FILL),(V!==dt||k!==Mt)&&(n.polygonOffset(dt,Mt),V=dt,k=Mt)):Dt(n.POLYGON_OFFSET_FILL)}function xt(N){N?ot(n.SCISSOR_TEST):Dt(n.SCISSOR_TEST)}function Qt(N){N===void 0&&(N=n.TEXTURE0+z-1),ct!==N&&(n.activeTexture(N),ct=N)}function Jt(N,dt,Mt){Mt===void 0&&(ct===null?Mt=n.TEXTURE0+z-1:Mt=ct);let It=yt[Mt];It===void 0&&(It={type:void 0,texture:void 0},yt[Mt]=It),(It.type!==N||It.texture!==dt)&&(ct!==Mt&&(n.activeTexture(Mt),ct=Mt),n.bindTexture(N,dt||K[N]),It.type=N,It.texture=dt)}function L(){const N=yt[ct];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Bt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ft(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function zt(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(N){pe.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),pe.copy(N))}function Zt(N){be.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),be.copy(N))}function kt(N,dt){let Mt=l.get(dt);Mt===void 0&&(Mt=new WeakMap,l.set(dt,Mt));let It=Mt.get(N);It===void 0&&(It=n.getUniformBlockIndex(dt,N.name),Mt.set(N,It))}function wt(N,dt){const It=l.get(dt).get(N);c.get(dt)!==It&&(n.uniformBlockBinding(dt,It,N.__bindingPointIndex),c.set(dt,It))}function ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ct=null,yt={},f={},d=new WeakMap,u=[],g=null,x=!1,p=null,m=null,M=null,v=null,_=null,y=null,A=null,C=new Kt(0,0,0),R=0,S=!1,b=null,P=null,F=null,V=null,k=null,pe.set(0,0,n.canvas.width,n.canvas.height),be.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Dt,bindFramebuffer:Vt,drawBuffers:Nt,useProgram:le,setBlending:st,setMaterial:tt,setFlipSided:Q,setCullFace:J,setLineWidth:_t,setPolygonOffset:lt,setScissorTest:xt,activeTexture:Qt,bindTexture:Jt,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:H,texImage2D:zt,texImage3D:ht,updateUBOMapping:kt,uniformBlockBinding:wt,texStorage2D:mt,texStorage3D:Ft,texSubImage2D:Z,texSubImage3D:it,compressedTexSubImage2D:$,compressedTexSubImage3D:Bt,scissor:At,viewport:Zt,reset:ie}}function K3(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,h=new WeakMap;let f;const d=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return u?new OffscreenCanvas(L,E):Pa("canvas")}function x(L,E,H){let Z=1;const it=Jt(L);if((it.width>H||it.height>H)&&(Z=H/Math.max(it.width,it.height)),Z<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const $=Math.floor(Z*it.width),Bt=Math.floor(Z*it.height);f===void 0&&(f=g($,Bt));const mt=E?g($,Bt):f;return mt.width=$,mt.height=Bt,mt.getContext("2d").drawImage(L,0,0,$,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+$+"x"+Bt+")."),mt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),L;return L}function p(L){return L.generateMipmaps}function m(L){n.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(L,E,H,Z,it=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let $=E;if(E===n.RED&&(H===n.FLOAT&&($=n.R32F),H===n.HALF_FLOAT&&($=n.R16F),H===n.UNSIGNED_BYTE&&($=n.R8)),E===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.R8UI),H===n.UNSIGNED_SHORT&&($=n.R16UI),H===n.UNSIGNED_INT&&($=n.R32UI),H===n.BYTE&&($=n.R8I),H===n.SHORT&&($=n.R16I),H===n.INT&&($=n.R32I)),E===n.RG&&(H===n.FLOAT&&($=n.RG32F),H===n.HALF_FLOAT&&($=n.RG16F),H===n.UNSIGNED_BYTE&&($=n.RG8)),E===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RG8UI),H===n.UNSIGNED_SHORT&&($=n.RG16UI),H===n.UNSIGNED_INT&&($=n.RG32UI),H===n.BYTE&&($=n.RG8I),H===n.SHORT&&($=n.RG16I),H===n.INT&&($=n.RG32I)),E===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGB8UI),H===n.UNSIGNED_SHORT&&($=n.RGB16UI),H===n.UNSIGNED_INT&&($=n.RGB32UI),H===n.BYTE&&($=n.RGB8I),H===n.SHORT&&($=n.RGB16I),H===n.INT&&($=n.RGB32I)),E===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGBA8UI),H===n.UNSIGNED_SHORT&&($=n.RGBA16UI),H===n.UNSIGNED_INT&&($=n.RGBA32UI),H===n.BYTE&&($=n.RGBA8I),H===n.SHORT&&($=n.RGBA16I),H===n.INT&&($=n.RGBA32I)),E===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),E===n.RGBA){const Bt=it?sl:ve.getTransfer(Z);H===n.FLOAT&&($=n.RGBA32F),H===n.HALF_FLOAT&&($=n.RGBA16F),H===n.UNSIGNED_BYTE&&($=Bt===Pe?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(L,E){let H;return L?E===null||E===gr||E===Ta?H=n.DEPTH24_STENCIL8:E===Fi?H=n.DEPTH32F_STENCIL8:E===wa&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===gr||E===Ta?H=n.DEPTH_COMPONENT24:E===Fi?H=n.DEPTH_COMPONENT32F:E===wa&&(H=n.DEPTH_COMPONENT16),H}function y(L,E){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==Qn&&L.minFilter!==vi?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function A(L){const E=L.target;E.removeEventListener("dispose",A),R(E),E.isVideoTexture&&h.delete(E)}function C(L){const E=L.target;E.removeEventListener("dispose",C),b(E)}function R(L){const E=i.get(L);if(E.__webglInit===void 0)return;const H=L.source,Z=d.get(H);if(Z){const it=Z[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(L),Object.keys(Z).length===0&&d.delete(H)}i.remove(L)}function S(L){const E=i.get(L);n.deleteTexture(E.__webglTexture);const H=L.source,Z=d.get(H);delete Z[E.__cacheKey],o.memory.textures--}function b(L){const E=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let it=0;it<E.__webglFramebuffer[Z].length;it++)n.deleteFramebuffer(E.__webglFramebuffer[Z][it]);else n.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)n.deleteFramebuffer(E.__webglFramebuffer[Z]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const H=L.textures;for(let Z=0,it=H.length;Z<it;Z++){const $=i.get(H[Z]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(H[Z])}i.remove(L)}let P=0;function F(){P=0}function V(){const L=P;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function k(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function z(L,E){const H=i.get(L);if(L.isVideoTexture&&xt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&H.__version!==L.version){const Z=L.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,L,E);return}}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+E)}function W(L,E){const H=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){K(H,L,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+E)}function j(L,E){const H=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){K(H,L,E);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+E)}function X(L,E){const H=i.get(L);if(L.version>0&&H.__version!==L.version){ot(H,L,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+E)}const ct={[Ea]:n.REPEAT,[ar]:n.CLAMP_TO_EDGE,[Uf]:n.MIRRORED_REPEAT},yt={[Qn]:n.NEAREST,[P2]:n.NEAREST_MIPMAP_NEAREST,[oc]:n.NEAREST_MIPMAP_LINEAR,[vi]:n.LINEAR,[_h]:n.LINEAR_MIPMAP_NEAREST,[cr]:n.LINEAR_MIPMAP_LINEAR},Ct={[N2]:n.NEVER,[H2]:n.ALWAYS,[F2]:n.LESS,[zp]:n.LEQUAL,[z2]:n.EQUAL,[k2]:n.GEQUAL,[O2]:n.GREATER,[B2]:n.NOTEQUAL};function ne(L,E){if(E.type===Fi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===vi||E.magFilter===_h||E.magFilter===oc||E.magFilter===cr||E.minFilter===vi||E.minFilter===_h||E.minFilter===oc||E.minFilter===cr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ct[E.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ct[E.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ct[E.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,yt[E.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,yt[E.minFilter]),E.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Ct[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Qn||E.minFilter!==oc&&E.minFilter!==cr||E.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function pe(L,E){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",A));const Z=E.source;let it=d.get(Z);it===void 0&&(it={},d.set(Z,it));const $=k(E);if($!==L.__cacheKey){it[$]===void 0&&(it[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),it[$].usedTimes++;const Bt=it[L.__cacheKey];Bt!==void 0&&(it[L.__cacheKey].usedTimes--,Bt.usedTimes===0&&S(E)),L.__cacheKey=$,L.__webglTexture=it[$].texture}return H}function be(L,E,H){return Math.floor(Math.floor(L/H)/E)}function ge(L,E,H,Z){const $=L.updateRanges;if($.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,H,Z,E.data);else{$.sort((ht,At)=>ht.start-At.start);let Bt=0;for(let ht=1;ht<$.length;ht++){const At=$[Bt],Zt=$[ht],kt=At.start+At.count,wt=be(Zt.start,E.width,4),ie=be(At.start,E.width,4);Zt.start<=kt+1&&wt===ie&&be(Zt.start+Zt.count-1,E.width,4)===wt?At.count=Math.max(At.count,Zt.start+Zt.count-At.start):(++Bt,$[Bt]=Zt)}$.length=Bt+1;const mt=n.getParameter(n.UNPACK_ROW_LENGTH),Ft=n.getParameter(n.UNPACK_SKIP_PIXELS),zt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ht=0,At=$.length;ht<At;ht++){const Zt=$[ht],kt=Math.floor(Zt.start/4),wt=Math.ceil(Zt.count/4),ie=kt%E.width,N=Math.floor(kt/E.width),dt=wt,Mt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,ie,N,dt,Mt,H,Z,E.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,mt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ft),n.pixelStorei(n.UNPACK_SKIP_ROWS,zt)}}function K(L,E,H){let Z=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=n.TEXTURE_3D);const it=pe(L,E),$=E.source;e.bindTexture(Z,L.__webglTexture,n.TEXTURE0+H);const Bt=i.get($);if($.version!==Bt.__version||it===!0){e.activeTexture(n.TEXTURE0+H);const mt=ve.getPrimaries(ve.workingColorSpace),Ft=E.colorSpace===ws?null:ve.getPrimaries(E.colorSpace),zt=E.colorSpace===ws||mt===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let ht=x(E.image,!1,s.maxTextureSize);ht=Qt(E,ht);const At=r.convert(E.format,E.colorSpace),Zt=r.convert(E.type);let kt=v(E.internalFormat,At,Zt,E.colorSpace,E.isVideoTexture);ne(Z,E);let wt;const ie=E.mipmaps,N=E.isVideoTexture!==!0,dt=Bt.__version===void 0||it===!0,Mt=$.dataReady,It=y(E,ht);if(E.isDepthTexture)kt=_(E.format===Ra,E.type),dt&&(N?e.texStorage2D(n.TEXTURE_2D,1,kt,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,kt,ht.width,ht.height,0,At,Zt,null));else if(E.isDataTexture)if(ie.length>0){N&&dt&&e.texStorage2D(n.TEXTURE_2D,It,kt,ie[0].width,ie[0].height);for(let ft=0,et=ie.length;ft<et;ft++)wt=ie[ft],N?Mt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,wt.width,wt.height,At,Zt,wt.data):e.texImage2D(n.TEXTURE_2D,ft,kt,wt.width,wt.height,0,At,Zt,wt.data);E.generateMipmaps=!1}else N?(dt&&e.texStorage2D(n.TEXTURE_2D,It,kt,ht.width,ht.height),Mt&&ge(E,ht,At,Zt)):e.texImage2D(n.TEXTURE_2D,0,kt,ht.width,ht.height,0,At,Zt,ht.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){N&&dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,kt,ie[0].width,ie[0].height,ht.depth);for(let ft=0,et=ie.length;ft<et;ft++)if(wt=ie[ft],E.format!==Mi)if(At!==null)if(N){if(Mt)if(E.layerUpdates.size>0){const Ot=Id(wt.width,wt.height,E.format,E.type);for(const te of E.layerUpdates){const Fe=wt.data.subarray(te*Ot/wt.data.BYTES_PER_ELEMENT,(te+1)*Ot/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,te,wt.width,wt.height,1,At,Fe)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,wt.width,wt.height,ht.depth,At,wt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,kt,wt.width,wt.height,ht.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,wt.width,wt.height,ht.depth,At,Zt,wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,kt,wt.width,wt.height,ht.depth,0,At,Zt,wt.data)}else{N&&dt&&e.texStorage2D(n.TEXTURE_2D,It,kt,ie[0].width,ie[0].height);for(let ft=0,et=ie.length;ft<et;ft++)wt=ie[ft],E.format!==Mi?At!==null?N?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,wt.width,wt.height,At,wt.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,kt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?Mt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,wt.width,wt.height,At,Zt,wt.data):e.texImage2D(n.TEXTURE_2D,ft,kt,wt.width,wt.height,0,At,Zt,wt.data)}else if(E.isDataArrayTexture)if(N){if(dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,kt,ht.width,ht.height,ht.depth),Mt)if(E.layerUpdates.size>0){const ft=Id(ht.width,ht.height,E.format,E.type);for(const et of E.layerUpdates){const Ot=ht.data.subarray(et*ft/ht.data.BYTES_PER_ELEMENT,(et+1)*ft/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,ht.width,ht.height,1,At,Zt,Ot)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,At,Zt,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,ht.width,ht.height,ht.depth,0,At,Zt,ht.data);else if(E.isData3DTexture)N?(dt&&e.texStorage3D(n.TEXTURE_3D,It,kt,ht.width,ht.height,ht.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,At,Zt,ht.data)):e.texImage3D(n.TEXTURE_3D,0,kt,ht.width,ht.height,ht.depth,0,At,Zt,ht.data);else if(E.isFramebufferTexture){if(dt)if(N)e.texStorage2D(n.TEXTURE_2D,It,kt,ht.width,ht.height);else{let ft=ht.width,et=ht.height;for(let Ot=0;Ot<It;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,kt,ft,et,0,At,Zt,null),ft>>=1,et>>=1}}else if(ie.length>0){if(N&&dt){const ft=Jt(ie[0]);e.texStorage2D(n.TEXTURE_2D,It,kt,ft.width,ft.height)}for(let ft=0,et=ie.length;ft<et;ft++)wt=ie[ft],N?Mt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,At,Zt,wt):e.texImage2D(n.TEXTURE_2D,ft,kt,At,Zt,wt);E.generateMipmaps=!1}else if(N){if(dt){const ft=Jt(ht);e.texStorage2D(n.TEXTURE_2D,It,kt,ft.width,ft.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,Zt,ht)}else e.texImage2D(n.TEXTURE_2D,0,kt,At,Zt,ht);p(E)&&m(Z),Bt.__version=$.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function ot(L,E,H){if(E.image.length!==6)return;const Z=pe(L,E),it=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+H);const $=i.get(it);if(it.version!==$.__version||Z===!0){e.activeTexture(n.TEXTURE0+H);const Bt=ve.getPrimaries(ve.workingColorSpace),mt=E.colorSpace===ws?null:ve.getPrimaries(E.colorSpace),Ft=E.colorSpace===ws||Bt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const zt=E.isCompressedTexture||E.image[0].isCompressedTexture,ht=E.image[0]&&E.image[0].isDataTexture,At=[];for(let et=0;et<6;et++)!zt&&!ht?At[et]=x(E.image[et],!0,s.maxCubemapSize):At[et]=ht?E.image[et].image:E.image[et],At[et]=Qt(E,At[et]);const Zt=At[0],kt=r.convert(E.format,E.colorSpace),wt=r.convert(E.type),ie=v(E.internalFormat,kt,wt,E.colorSpace),N=E.isVideoTexture!==!0,dt=$.__version===void 0||Z===!0,Mt=it.dataReady;let It=y(E,Zt);ne(n.TEXTURE_CUBE_MAP,E);let ft;if(zt){N&&dt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,ie,Zt.width,Zt.height);for(let et=0;et<6;et++){ft=At[et].mipmaps;for(let Ot=0;Ot<ft.length;Ot++){const te=ft[Ot];E.format!==Mi?kt!==null?N?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot,0,0,te.width,te.height,kt,te.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot,ie,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot,0,0,te.width,te.height,kt,wt,te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot,ie,te.width,te.height,0,kt,wt,te.data)}}}else{if(ft=E.mipmaps,N&&dt){ft.length>0&&It++;const et=Jt(At[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,ie,et.width,et.height)}for(let et=0;et<6;et++)if(ht){N?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,At[et].width,At[et].height,kt,wt,At[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ie,At[et].width,At[et].height,0,kt,wt,At[et].data);for(let Ot=0;Ot<ft.length;Ot++){const Fe=ft[Ot].image[et].image;N?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot+1,0,0,Fe.width,Fe.height,kt,wt,Fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot+1,ie,Fe.width,Fe.height,0,kt,wt,Fe.data)}}else{N?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,kt,wt,At[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ie,kt,wt,At[et]);for(let Ot=0;Ot<ft.length;Ot++){const te=ft[Ot];N?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot+1,0,0,kt,wt,te.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot+1,ie,kt,wt,te.image[et])}}}p(E)&&m(n.TEXTURE_CUBE_MAP),$.__version=it.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Dt(L,E,H,Z,it,$){const Bt=r.convert(H.format,H.colorSpace),mt=r.convert(H.type),Ft=v(H.internalFormat,Bt,mt,H.colorSpace),zt=i.get(E),ht=i.get(H);if(ht.__renderTarget=E,!zt.__hasExternalTextures){const At=Math.max(1,E.width>>$),Zt=Math.max(1,E.height>>$);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,$,Ft,At,Zt,E.depth,0,Bt,mt,null):e.texImage2D(it,$,Ft,At,Zt,0,Bt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),lt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,it,ht.__webglTexture,0,_t(E)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,it,ht.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Vt(L,E,H){if(n.bindRenderbuffer(n.RENDERBUFFER,L),E.depthBuffer){const Z=E.depthTexture,it=Z&&Z.isDepthTexture?Z.type:null,$=_(E.stencilBuffer,it),Bt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=_t(E);lt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,$,E.width,E.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,$,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,$,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Bt,n.RENDERBUFFER,L)}else{const Z=E.textures;for(let it=0;it<Z.length;it++){const $=Z[it],Bt=r.convert($.format,$.colorSpace),mt=r.convert($.type),Ft=v($.internalFormat,Bt,mt,$.colorSpace),zt=_t(E);H&&lt(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,Ft,E.width,E.height):lt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt,Ft,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ft,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),z(E.depthTexture,0);const it=Z.__webglTexture,$=_t(E);if(E.depthTexture.format===Aa)lt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(E.depthTexture.format===Ra)lt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function le(L){const E=i.get(L),H=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const Z=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){const it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",it)};Z.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=Z}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const Z=L.texture.mipmaps;Z&&Z.length>0?Nt(E.__webglFramebuffer[0],L):Nt(E.__webglFramebuffer,L)}else if(H){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=n.createRenderbuffer(),Vt(E.__webglDepthbuffer[Z],L,!1);else{const it=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,$)}}else{const Z=L.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Vt(E.__webglDepthbuffer,L,!1);else{const it=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,$)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(L,E,H){const Z=i.get(L);E!==void 0&&Dt(Z.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&le(L)}function I(L){const E=L.texture,H=i.get(L),Z=i.get(E);L.addEventListener("dispose",C);const it=L.textures,$=L.isWebGLCubeRenderTarget===!0,Bt=it.length>1;if(Bt||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=E.version,o.memory.textures++),$){H.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[mt]=[];for(let Ft=0;Ft<E.mipmaps.length;Ft++)H.__webglFramebuffer[mt][Ft]=n.createFramebuffer()}else H.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let mt=0;mt<E.mipmaps.length;mt++)H.__webglFramebuffer[mt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Bt)for(let mt=0,Ft=it.length;mt<Ft;mt++){const zt=i.get(it[mt]);zt.__webglTexture===void 0&&(zt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&lt(L)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let mt=0;mt<it.length;mt++){const Ft=it[mt];H.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[mt]);const zt=r.convert(Ft.format,Ft.colorSpace),ht=r.convert(Ft.type),At=v(Ft.internalFormat,zt,ht,Ft.colorSpace,L.isXRRenderTarget===!0),Zt=_t(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt,At,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,H.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Vt(H.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),ne(n.TEXTURE_CUBE_MAP,E);for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ft=0;Ft<E.mipmaps.length;Ft++)Dt(H.__webglFramebuffer[mt][Ft],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ft);else Dt(H.__webglFramebuffer[mt],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);p(E)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let mt=0,Ft=it.length;mt<Ft;mt++){const zt=it[mt],ht=i.get(zt);let At=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(At=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(At,ht.__webglTexture),ne(At,zt),Dt(H.__webglFramebuffer,L,zt,n.COLOR_ATTACHMENT0+mt,At,0),p(zt)&&m(At)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(mt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,Z.__webglTexture),ne(mt,E),E.mipmaps&&E.mipmaps.length>0)for(let Ft=0;Ft<E.mipmaps.length;Ft++)Dt(H.__webglFramebuffer[Ft],L,E,n.COLOR_ATTACHMENT0,mt,Ft);else Dt(H.__webglFramebuffer,L,E,n.COLOR_ATTACHMENT0,mt,0);p(E)&&m(mt),e.unbindTexture()}L.depthBuffer&&le(L)}function st(L){const E=L.textures;for(let H=0,Z=E.length;H<Z;H++){const it=E[H];if(p(it)){const $=M(L),Bt=i.get(it).__webglTexture;e.bindTexture($,Bt),m($),e.unbindTexture()}}}const tt=[],Q=[];function J(L){if(L.samples>0){if(lt(L)===!1){const E=L.textures,H=L.width,Z=L.height;let it=n.COLOR_BUFFER_BIT;const $=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=i.get(L),mt=E.length>1;if(mt)for(let zt=0;zt<E.length;zt++)e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer);const Ft=L.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let zt=0;zt<E.length;zt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[zt]);const ht=i.get(E[zt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ht,0)}n.blitFramebuffer(0,0,H,Z,0,0,H,Z,it,n.NEAREST),c===!0&&(tt.length=0,Q.length=0,tt.push(n.COLOR_ATTACHMENT0+zt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(tt.push($),Q.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let zt=0;zt<E.length;zt++){e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[zt]);const ht=i.get(E[zt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.TEXTURE_2D,ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const E=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function _t(L){return Math.min(s.maxSamples,L.samples)}function lt(L){const E=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function xt(L){const E=o.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function Qt(L,E){const H=L.colorSpace,Z=L.format,it=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==wo&&H!==ws&&(ve.getTransfer(H)===Pe?(Z!==Mi||it!==ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}function Jt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=F,this.setTexture2D=z,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=X,this.rebindTextures=Ne,this.setupRenderTarget=I,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=lt}function J3(n,t){function e(i,s=ws){let r;const o=ve.getTransfer(s);if(i===ki)return n.UNSIGNED_BYTE;if(i===Iu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Uu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Lp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cp)return n.BYTE;if(i===Pp)return n.SHORT;if(i===wa)return n.UNSIGNED_SHORT;if(i===Du)return n.INT;if(i===gr)return n.UNSIGNED_INT;if(i===Fi)return n.FLOAT;if(i===qa)return n.HALF_FLOAT;if(i===Ip)return n.ALPHA;if(i===Up)return n.RGB;if(i===Mi)return n.RGBA;if(i===Aa)return n.DEPTH_COMPONENT;if(i===Ra)return n.DEPTH_STENCIL;if(i===Ol)return n.RED;if(i===Nu)return n.RED_INTEGER;if(i===Np)return n.RG;if(i===Fu)return n.RG_INTEGER;if(i===zu)return n.RGBA_INTEGER;if(i===Gc||i===Wc||i===Xc||i===qc)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Gc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Gc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nf||i===Ff||i===zf||i===Of)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ff)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Of)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bf||i===kf||i===Hf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bf||i===kf)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hf)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vf||i===Gf||i===Wf||i===Xf||i===qf||i===Yf||i===Zf||i===$f||i===jf||i===Kf||i===Jf||i===Qf||i===tu||i===eu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vf)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gf)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wf)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xf)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qf)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yf)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zf)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$f)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jf)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kf)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jf)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qf)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===eu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nu||i===iu||i===su)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===nu)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===iu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===su)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ru||i===ou||i===au||i===cu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ru)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ou)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===au)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ta?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Q3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ty=`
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

}`;class ey{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Kp(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new fs({vertexShader:Q3,fragmentShader:ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ny extends Io{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,g=null;const x=typeof XRWebGLBinding<"u",p=new ey,m={},M=e.getContextAttributes();let v=null,_=null;const y=[],A=[],C=new at;let R=null;const S=new zn;S.viewport=new Te;const b=new zn;b.viewport=new Te;const P=[S,b],F=new S_;let V=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ot=y[K];return ot===void 0&&(ot=new Oh,y[K]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(K){let ot=y[K];return ot===void 0&&(ot=new Oh,y[K]=ot),ot.getGripSpace()},this.getHand=function(K){let ot=y[K];return ot===void 0&&(ot=new Oh,y[K]=ot),ot.getHandSpace()};function z(K){const ot=A.indexOf(K.inputSource);if(ot===-1)return;const Dt=y[ot];Dt!==void 0&&(Dt.update(K.inputSource,K.frame,l||o),Dt.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",j);for(let K=0;K<y.length;K++){const ot=A[K];ot!==null&&(A[K]=null,y[K].disconnect(ot))}V=null,k=null,p.reset();for(const K in m)delete m[K];t.setRenderTarget(v),u=null,d=null,f=null,s=null,_=null,ge.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,Vt=null,Nt=null;M.depth&&(Nt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=M.stencil?Ra:Aa,Vt=M.stencil?Ta:gr);const le={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(le),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Fs(d.textureWidth,d.textureHeight,{format:Mi,type:ki,depthTexture:new jp(d.textureWidth,d.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Dt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Fs(u.framebufferWidth,u.framebufferHeight,{format:Mi,type:ki,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ge.setContext(s),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(K){for(let ot=0;ot<K.removed.length;ot++){const Dt=K.removed[ot],Vt=A.indexOf(Dt);Vt>=0&&(A[Vt]=null,y[Vt].disconnect(Dt))}for(let ot=0;ot<K.added.length;ot++){const Dt=K.added[ot];let Vt=A.indexOf(Dt);if(Vt===-1){for(let le=0;le<y.length;le++)if(le>=A.length){A.push(Dt),Vt=le;break}else if(A[le]===null){A[le]=Dt,Vt=le;break}if(Vt===-1)break}const Nt=y[Vt];Nt&&Nt.connect(Dt)}}const X=new D,ct=new D;function yt(K,ot,Dt){X.setFromMatrixPosition(ot.matrixWorld),ct.setFromMatrixPosition(Dt.matrixWorld);const Vt=X.distanceTo(ct),Nt=ot.projectionMatrix.elements,le=Dt.projectionMatrix.elements,Ne=Nt[14]/(Nt[10]-1),I=Nt[14]/(Nt[10]+1),st=(Nt[9]+1)/Nt[5],tt=(Nt[9]-1)/Nt[5],Q=(Nt[8]-1)/Nt[0],J=(le[8]+1)/le[0],_t=Ne*Q,lt=Ne*J,xt=Vt/(-Q+J),Qt=xt*-Q;if(ot.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Qt),K.translateZ(xt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Nt[10]===-1)K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const Jt=Ne+xt,L=I+xt,E=_t-Qt,H=lt+(Vt-Qt),Z=st*I/L*Jt,it=tt*I/L*Jt;K.projectionMatrix.makePerspective(E,H,Z,it,Jt,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Ct(K,ot){ot===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ot.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ot=K.near,Dt=K.far;p.texture!==null&&(p.depthNear>0&&(ot=p.depthNear),p.depthFar>0&&(Dt=p.depthFar)),F.near=b.near=S.near=ot,F.far=b.far=S.far=Dt,(V!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,k=F.far),F.layers.mask=K.layers.mask|6,S.layers.mask=F.layers.mask&3,b.layers.mask=F.layers.mask&5;const Vt=K.parent,Nt=F.cameras;Ct(F,Vt);for(let le=0;le<Nt.length;le++)Ct(Nt[le],Vt);Nt.length===2?yt(F,S,b):F.projectionMatrix.copy(S.projectionMatrix),ne(K,F,Vt)};function ne(K,ot,Dt){Dt===null?K.matrix.copy(ot.matrixWorld):(K.matrix.copy(Dt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ot.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ca*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(K){return m[K]};let pe=null;function be(K,ot){if(h=ot.getViewerPose(l||o),g=ot,h!==null){const Dt=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let Vt=!1;Dt.length!==F.cameras.length&&(F.cameras.length=0,Vt=!0);for(let I=0;I<Dt.length;I++){const st=Dt[I];let tt=null;if(u!==null)tt=u.getViewport(st);else{const J=f.getViewSubImage(d,st);tt=J.viewport,I===0&&(t.setRenderTargetTextures(_,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(_))}let Q=P[I];Q===void 0&&(Q=new zn,Q.layers.enable(I),Q.viewport=new Te,P[I]=Q),Q.matrix.fromArray(st.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(st.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(tt.x,tt.y,tt.width,tt.height),I===0&&(F.matrix.copy(Q.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Vt===!0&&F.cameras.push(Q)}const Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const I=f.getDepthInformation(Dt[0]);I&&I.isValid&&I.texture&&p.init(I,s.renderState)}if(Nt&&Nt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let I=0;I<Dt.length;I++){const st=Dt[I].camera;if(st){let tt=m[st];tt||(tt=new Kp,m[st]=tt);const Q=f.getCameraImage(st);tt.sourceTexture=Q}}}}for(let Dt=0;Dt<y.length;Dt++){const Vt=A[Dt],Nt=y[Dt];Vt!==null&&Nt!==void 0&&Nt.update(Vt,ot,l||o)}pe&&pe(K,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),g=null}const ge=new h1;ge.setAnimationLoop(be),this.setAnimationLoop=function(K){pe=K},this.dispose=function(){}}}const er=new Hi,iy=new me;function sy(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Gp(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,v,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&u(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,v):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Hn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Hn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=t.get(m),v=M.envMap,_=M.envMapRotation;v&&(p.envMap.value=v,er.copy(_),er.x*=-1,er.y*=-1,er.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),p.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(er)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Hn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ry(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const _=v.program;i.uniformBlockBinding(M,_)}function l(M,v){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",p));const y=v.program;i.updateUBOMapping(M,y);const A=t.render.frame;r[M.id]!==A&&(d(M),r[M.id]=A)}function h(M){const v=f();M.__bindingPointIndex=v;const _=n.createBuffer(),y=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const v=s[M.id],_=M.uniforms,y=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let A=0,C=_.length;A<C;A++){const R=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,b=R.length;S<b;S++){const P=R[S];if(u(P,A,S,y)===!0){const F=P.__offset,V=Array.isArray(P.value)?P.value:[P.value];let k=0;for(let z=0;z<V.length;z++){const W=V[z],j=x(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,F+k,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,v,_,y){const A=M.value,C=v+"_"+_;if(y[C]===void 0)return typeof A=="number"||typeof A=="boolean"?y[C]=A:y[C]=A.clone(),!0;{const R=y[C];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return y[C]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(M){const v=M.uniforms;let _=0;const y=16;for(let C=0,R=v.length;C<R;C++){const S=Array.isArray(v[C])?v[C]:[v[C]];for(let b=0,P=S.length;b<P;b++){const F=S[b],V=Array.isArray(F.value)?F.value:[F.value];for(let k=0,z=V.length;k<z;k++){const W=V[k],j=x(W),X=_%y,ct=X%j.boundary,yt=X+ct;_+=ct,yt!==0&&y-yt<j.storage&&(_+=y-yt),F.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=j.storage}}}const A=_%y;return A>0&&(_+=y-A),M.__size=_,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){const v=M.target;v.removeEventListener("dispose",p);const _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class oy{constructor(t={}){const{canvas:e=sg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let y=!1;this._outputColorSpace=hn;let A=0,C=0,R=null,S=-1,b=null;const P=new Te,F=new Te;let V=null;const k=new Kt(0);let z=0,W=e.width,j=e.height,X=1,ct=null,yt=null;const Ct=new Te(0,0,W,j),ne=new Te(0,0,W,j);let pe=!1;const be=new Bl;let ge=!1,K=!1;const ot=new me,Dt=new D,Vt=new Te,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function Ne(){return R===null?X:1}let I=i;function st(T,O){return e.getContext(T,O)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Lu}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",ft,!1),I===null){const O="webgl2";if(I=st(O,T),I===null)throw st(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let tt,Q,J,_t,lt,xt,Qt,Jt,L,E,H,Z,it,$,Bt,mt,Ft,zt,ht,At,Zt,kt,wt,ie;function N(){tt=new gM(I),tt.init(),kt=new J3(I,tt),Q=new lM(I,tt,t,kt),J=new j3(I,tt),Q.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),_t=new vM(I),lt=new z3,xt=new K3(I,tt,J,lt,Q,kt,_t),Qt=new fM(_),Jt=new mM(_),L=new w_(I),wt=new aM(I,L),E=new _M(I,L,_t,wt),H=new yM(I,E,L,_t),ht=new MM(I,Q,xt),mt=new hM(lt),Z=new F3(_,Qt,Jt,tt,Q,wt,mt),it=new sy(_,lt),$=new B3,Bt=new X3(tt),zt=new oM(_,Qt,Jt,J,H,u,c),Ft=new Z3(_,H,Q),ie=new ry(I,_t,Q,J),At=new cM(I,tt,_t),Zt=new xM(I,tt,_t),_t.programs=Z.programs,_.capabilities=Q,_.extensions=tt,_.properties=lt,_.renderLists=$,_.shadowMap=Ft,_.state=J,_.info=_t}N();const dt=new ny(_,I);this.xr=dt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const T=tt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=tt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(W,j,!1))},this.getSize=function(T){return T.set(W,j)},this.setSize=function(T,O,q=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,j=O,e.width=Math.floor(T*X),e.height=Math.floor(O*X),q===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(W*X,j*X).floor()},this.setDrawingBufferSize=function(T,O,q){W=T,j=O,X=q,e.width=Math.floor(T*q),e.height=Math.floor(O*q),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(Ct)},this.setViewport=function(T,O,q,Y){T.isVector4?Ct.set(T.x,T.y,T.z,T.w):Ct.set(T,O,q,Y),J.viewport(P.copy(Ct).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(ne)},this.setScissor=function(T,O,q,Y){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,O,q,Y),J.scissor(F.copy(ne).multiplyScalar(X).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(T){J.setScissorTest(pe=T)},this.setOpaqueSort=function(T){ct=T},this.setTransparentSort=function(T){yt=T},this.getClearColor=function(T){return T.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,q=!0){let Y=0;if(T){let B=!1;if(R!==null){const ut=R.texture.format;B=ut===zu||ut===Fu||ut===Nu}if(B){const ut=R.texture.type,Tt=ut===ki||ut===gr||ut===wa||ut===Ta||ut===Iu||ut===Uu,Ut=zt.getClearColor(),Lt=zt.getClearAlpha(),Yt=Ut.r,jt=Ut.g,Gt=Ut.b;Tt?(g[0]=Yt,g[1]=jt,g[2]=Gt,g[3]=Lt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Yt,x[1]=jt,x[2]=Gt,x[3]=Lt,I.clearBufferiv(I.COLOR,0,x))}else Y|=I.COLOR_BUFFER_BIT}O&&(Y|=I.DEPTH_BUFFER_BIT),q&&(Y|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),zt.dispose(),$.dispose(),Bt.dispose(),lt.dispose(),Qt.dispose(),Jt.dispose(),H.dispose(),wt.dispose(),ie.dispose(),Z.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Ai),dt.removeEventListener("sessionend",H0),Zs.stop()};function Mt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const T=_t.autoReset,O=Ft.enabled,q=Ft.autoUpdate,Y=Ft.needsUpdate,B=Ft.type;N(),_t.autoReset=T,Ft.enabled=O,Ft.autoUpdate=q,Ft.needsUpdate=Y,Ft.type=B}function ft(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function et(T){const O=T.target;O.removeEventListener("dispose",et),Ot(O)}function Ot(T){te(T),lt.remove(T)}function te(T){const O=lt.get(T).programs;O!==void 0&&(O.forEach(function(q){Z.releaseProgram(q)}),T.isShaderMaterial&&Z.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,q,Y,B,ut){O===null&&(O=Nt);const Tt=B.isMesh&&B.matrixWorld.determinant()<0,Ut=$m(T,O,q,Y,B);J.setMaterial(Y,Tt);let Lt=q.index,Yt=1;if(Y.wireframe===!0){if(Lt=E.getWireframeAttribute(q),Lt===void 0)return;Yt=2}const jt=q.drawRange,Gt=q.attributes.position;let he=jt.start*Yt,Ce=(jt.start+jt.count)*Yt;ut!==null&&(he=Math.max(he,ut.start*Yt),Ce=Math.min(Ce,(ut.start+ut.count)*Yt)),Lt!==null?(he=Math.max(he,0),Ce=Math.min(Ce,Lt.count)):Gt!=null&&(he=Math.max(he,0),Ce=Math.min(Ce,Gt.count));const $e=Ce-he;if($e<0||$e===1/0)return;wt.setup(B,Y,Ut,q,Lt);let ze,Ie=At;if(Lt!==null&&(ze=L.get(Lt),Ie=Zt,Ie.setIndex(ze)),B.isMesh)Y.wireframe===!0?(J.setLineWidth(Y.wireframeLinewidth*Ne()),Ie.setMode(I.LINES)):Ie.setMode(I.TRIANGLES);else if(B.isLine){let Wt=Y.linewidth;Wt===void 0&&(Wt=1),J.setLineWidth(Wt*Ne()),B.isLineSegments?Ie.setMode(I.LINES):B.isLineLoop?Ie.setMode(I.LINE_LOOP):Ie.setMode(I.LINE_STRIP)}else B.isPoints?Ie.setMode(I.POINTS):B.isSprite&&Ie.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)La("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ie.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))Ie.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Wt=B._multiDrawStarts,Ge=B._multiDrawCounts,xe=B._multiDrawCount,qn=Lt?L.get(Lt).bytesPerElement:1,Ur=lt.get(Y).currentProgram.getUniforms();for(let Yn=0;Yn<xe;Yn++)Ur.setValue(I,"_gl_DrawID",Yn),Ie.render(Wt[Yn]/qn,Ge[Yn])}else if(B.isInstancedMesh)Ie.renderInstances(he,$e,B.count);else if(q.isInstancedBufferGeometry){const Wt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ge=Math.min(q.instanceCount,Wt);Ie.renderInstances(he,$e,Ge)}else Ie.render(he,$e)};function Fe(T,O,q){T.transparent===!0&&T.side===On&&T.forceSinglePass===!1?(T.side=Hn,T.needsUpdate=!0,rc(T,O,q),T.side=Ns,T.needsUpdate=!0,rc(T,O,q),T.side=On):rc(T,O,q)}this.compile=function(T,O,q=null){q===null&&(q=T),m=Bt.get(q),m.init(O),v.push(m),q.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),T!==q&&T.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();const Y=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ut=B.material;if(ut)if(Array.isArray(ut))for(let Tt=0;Tt<ut.length;Tt++){const Ut=ut[Tt];Fe(Ut,q,B),Y.add(Ut)}else Fe(ut,q,B),Y.add(ut)}),m=v.pop(),Y},this.compileAsync=function(T,O,q=null){const Y=this.compile(T,O,q);return new Promise(B=>{function ut(){if(Y.forEach(function(Tt){lt.get(Tt).currentProgram.isReady()&&Y.delete(Tt)}),Y.size===0){B(T);return}setTimeout(ut,10)}tt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Me=null;function Yi(T){Me&&Me(T)}function Ai(){Zs.stop()}function H0(){Zs.start()}const Zs=new h1;Zs.setAnimationLoop(Yi),typeof self<"u"&&Zs.setContext(self),this.setAnimationLoop=function(T){Me=T,dt.setAnimationLoop(T),T===null?Zs.stop():Zs.start()},dt.addEventListener("sessionstart",Ai),dt.addEventListener("sessionend",H0),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(O),O=dt.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,O,R),m=Bt.get(T,v.length),m.init(O),v.push(m),ot.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),be.setFromProjectionMatrix(ot,zi,O.reversedDepth),K=this.localClippingEnabled,ge=mt.init(this.clippingPlanes,K),p=$.get(T,M.length),p.init(),M.push(p),dt.enabled===!0&&dt.isPresenting===!0){const ut=_.xr.getDepthSensingMesh();ut!==null&&mh(ut,O,-1/0,_.sortObjects)}mh(T,O,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(ct,yt),le=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,le&&zt.addToRenderList(p,T),this.info.render.frame++,ge===!0&&mt.beginShadows();const q=m.state.shadowsArray;Ft.render(q,T,O),ge===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=p.opaque,B=p.transmissive;if(m.setupLights(),O.isArrayCamera){const ut=O.cameras;if(B.length>0)for(let Tt=0,Ut=ut.length;Tt<Ut;Tt++){const Lt=ut[Tt];G0(Y,B,T,Lt)}le&&zt.render(T);for(let Tt=0,Ut=ut.length;Tt<Ut;Tt++){const Lt=ut[Tt];V0(p,T,Lt,Lt.viewport)}}else B.length>0&&G0(Y,B,T,O),le&&zt.render(T),V0(p,T,O);R!==null&&C===0&&(xt.updateMultisampleRenderTarget(R),xt.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(_,T,O),wt.resetDefaultState(),S=-1,b=null,v.pop(),v.length>0?(m=v[v.length-1],ge===!0&&mt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function mh(T,O,q,Y){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||be.intersectsSprite(T)){Y&&Vt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ot);const Tt=H.update(T),Ut=T.material;Ut.visible&&p.push(T,Tt,Ut,q,Vt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||be.intersectsObject(T))){const Tt=H.update(T),Ut=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Vt.copy(T.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Vt.copy(Tt.boundingSphere.center)),Vt.applyMatrix4(T.matrixWorld).applyMatrix4(ot)),Array.isArray(Ut)){const Lt=Tt.groups;for(let Yt=0,jt=Lt.length;Yt<jt;Yt++){const Gt=Lt[Yt],he=Ut[Gt.materialIndex];he&&he.visible&&p.push(T,Tt,he,q,Vt.z,Gt)}}else Ut.visible&&p.push(T,Tt,Ut,q,Vt.z,null)}}const ut=T.children;for(let Tt=0,Ut=ut.length;Tt<Ut;Tt++)mh(ut[Tt],O,q,Y)}function V0(T,O,q,Y){const B=T.opaque,ut=T.transmissive,Tt=T.transparent;m.setupLightsView(q),ge===!0&&mt.setGlobalState(_.clippingPlanes,q),Y&&J.viewport(P.copy(Y)),B.length>0&&sc(B,O,q),ut.length>0&&sc(ut,O,q),Tt.length>0&&sc(Tt,O,q),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function G0(T,O,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new Fs(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?qa:ki,minFilter:cr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));const ut=m.state.transmissionRenderTarget[Y.id],Tt=Y.viewport||P;ut.setSize(Tt.z*_.transmissionResolutionScale,Tt.w*_.transmissionResolutionScale);const Ut=_.getRenderTarget(),Lt=_.getActiveCubeFace(),Yt=_.getActiveMipmapLevel();_.setRenderTarget(ut),_.getClearColor(k),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),le&&zt.render(q);const jt=_.toneMapping;_.toneMapping=Ps;const Gt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),ge===!0&&mt.setGlobalState(_.clippingPlanes,Y),sc(T,q,Y),xt.updateMultisampleRenderTarget(ut),xt.updateRenderTargetMipmap(ut),tt.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Ce=0,$e=O.length;Ce<$e;Ce++){const ze=O[Ce],Ie=ze.object,Wt=ze.geometry,Ge=ze.material,xe=ze.group;if(Ge.side===On&&Ie.layers.test(Y.layers)){const qn=Ge.side;Ge.side=Hn,Ge.needsUpdate=!0,W0(Ie,q,Y,Wt,Ge,xe),Ge.side=qn,Ge.needsUpdate=!0,he=!0}}he===!0&&(xt.updateMultisampleRenderTarget(ut),xt.updateRenderTargetMipmap(ut))}_.setRenderTarget(Ut,Lt,Yt),_.setClearColor(k,z),Gt!==void 0&&(Y.viewport=Gt),_.toneMapping=jt}function sc(T,O,q){const Y=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ut=T.length;B<ut;B++){const Tt=T[B],Ut=Tt.object,Lt=Tt.geometry,Yt=Tt.group;let jt=Tt.material;jt.allowOverride===!0&&Y!==null&&(jt=Y),Ut.layers.test(q.layers)&&W0(Ut,O,q,Lt,jt,Yt)}}function W0(T,O,q,Y,B,ut){T.onBeforeRender(_,O,q,Y,B,ut),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(_,O,q,Y,T,ut),B.transparent===!0&&B.side===On&&B.forceSinglePass===!1?(B.side=Hn,B.needsUpdate=!0,_.renderBufferDirect(q,O,Y,B,T,ut),B.side=Ns,B.needsUpdate=!0,_.renderBufferDirect(q,O,Y,B,T,ut),B.side=On):_.renderBufferDirect(q,O,Y,B,T,ut),T.onAfterRender(_,O,q,Y,B,ut)}function rc(T,O,q){O.isScene!==!0&&(O=Nt);const Y=lt.get(T),B=m.state.lights,ut=m.state.shadowsArray,Tt=B.state.version,Ut=Z.getParameters(T,B.state,ut,O,q),Lt=Z.getProgramCacheKey(Ut);let Yt=Y.programs;Y.environment=T.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(T.isMeshStandardMaterial?Jt:Qt).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Yt===void 0&&(T.addEventListener("dispose",et),Yt=new Map,Y.programs=Yt);let jt=Yt.get(Lt);if(jt!==void 0){if(Y.currentProgram===jt&&Y.lightsStateVersion===Tt)return q0(T,Ut),jt}else Ut.uniforms=Z.getUniforms(T),T.onBeforeCompile(Ut,_),jt=Z.acquireProgram(Ut,Lt),Yt.set(Lt,jt),Y.uniforms=Ut.uniforms;const Gt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Gt.clippingPlanes=mt.uniform),q0(T,Ut),Y.needsLights=Km(T),Y.lightsStateVersion=Tt,Y.needsLights&&(Gt.ambientLightColor.value=B.state.ambient,Gt.lightProbe.value=B.state.probe,Gt.directionalLights.value=B.state.directional,Gt.directionalLightShadows.value=B.state.directionalShadow,Gt.spotLights.value=B.state.spot,Gt.spotLightShadows.value=B.state.spotShadow,Gt.rectAreaLights.value=B.state.rectArea,Gt.ltc_1.value=B.state.rectAreaLTC1,Gt.ltc_2.value=B.state.rectAreaLTC2,Gt.pointLights.value=B.state.point,Gt.pointLightShadows.value=B.state.pointShadow,Gt.hemisphereLights.value=B.state.hemi,Gt.directionalShadowMap.value=B.state.directionalShadowMap,Gt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Gt.spotShadowMap.value=B.state.spotShadowMap,Gt.spotLightMatrix.value=B.state.spotLightMatrix,Gt.spotLightMap.value=B.state.spotLightMap,Gt.pointShadowMap.value=B.state.pointShadowMap,Gt.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=jt,Y.uniformsList=null,jt}function X0(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=Yc.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function q0(T,O){const q=lt.get(T);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function $m(T,O,q,Y,B){O.isScene!==!0&&(O=Nt),xt.resetTextureUnits();const ut=O.fog,Tt=Y.isMeshStandardMaterial?O.environment:null,Ut=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:wo,Lt=(Y.isMeshStandardMaterial?Jt:Qt).get(Y.envMap||Tt),Yt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,jt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Gt=!!q.morphAttributes.position,he=!!q.morphAttributes.normal,Ce=!!q.morphAttributes.color;let $e=Ps;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&($e=_.toneMapping);const ze=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ie=ze!==void 0?ze.length:0,Wt=lt.get(Y),Ge=m.state.lights;if(ge===!0&&(K===!0||T!==b)){const Tn=T===b&&Y.id===S;mt.setState(Y,T,Tn)}let xe=!1;Y.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Ge.state.version||Wt.outputColorSpace!==Ut||B.isBatchedMesh&&Wt.batching===!1||!B.isBatchedMesh&&Wt.batching===!0||B.isBatchedMesh&&Wt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Wt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Wt.instancing===!1||!B.isInstancedMesh&&Wt.instancing===!0||B.isSkinnedMesh&&Wt.skinning===!1||!B.isSkinnedMesh&&Wt.skinning===!0||B.isInstancedMesh&&Wt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Wt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Wt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Wt.instancingMorph===!1&&B.morphTexture!==null||Wt.envMap!==Lt||Y.fog===!0&&Wt.fog!==ut||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==mt.numPlanes||Wt.numIntersection!==mt.numIntersection)||Wt.vertexAlphas!==Yt||Wt.vertexTangents!==jt||Wt.morphTargets!==Gt||Wt.morphNormals!==he||Wt.morphColors!==Ce||Wt.toneMapping!==$e||Wt.morphTargetsCount!==Ie)&&(xe=!0):(xe=!0,Wt.__version=Y.version);let qn=Wt.currentProgram;xe===!0&&(qn=rc(Y,O,B));let Ur=!1,Yn=!1,Ho=!1;const We=qn.getUniforms(),ii=Wt.uniforms;if(J.useProgram(qn.program)&&(Ur=!0,Yn=!0,Ho=!0),Y.id!==S&&(S=Y.id,Yn=!0),Ur||b!==T){J.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),We.setValue(I,"projectionMatrix",T.projectionMatrix),We.setValue(I,"viewMatrix",T.matrixWorldInverse);const Nn=We.map.cameraPosition;Nn!==void 0&&Nn.setValue(I,Dt.setFromMatrixPosition(T.matrixWorld)),Q.logarithmicDepthBuffer&&We.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&We.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,Yn=!0,Ho=!0)}if(B.isSkinnedMesh){We.setOptional(I,B,"bindMatrix"),We.setOptional(I,B,"bindMatrixInverse");const Tn=B.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),We.setValue(I,"boneTexture",Tn.boneTexture,xt))}B.isBatchedMesh&&(We.setOptional(I,B,"batchingTexture"),We.setValue(I,"batchingTexture",B._matricesTexture,xt),We.setOptional(I,B,"batchingIdTexture"),We.setValue(I,"batchingIdTexture",B._indirectTexture,xt),We.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&We.setValue(I,"batchingColorTexture",B._colorsTexture,xt));const si=q.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&ht.update(B,q,qn),(Yn||Wt.receiveShadow!==B.receiveShadow)&&(Wt.receiveShadow=B.receiveShadow,We.setValue(I,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(ii.envMap.value=Lt,ii.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(ii.envMapIntensity.value=O.environmentIntensity),Yn&&(We.setValue(I,"toneMappingExposure",_.toneMappingExposure),Wt.needsLights&&jm(ii,Ho),ut&&Y.fog===!0&&it.refreshFogUniforms(ii,ut),it.refreshMaterialUniforms(ii,Y,X,j,m.state.transmissionRenderTarget[T.id]),Yc.upload(I,X0(Wt),ii,xt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Yc.upload(I,X0(Wt),ii,xt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&We.setValue(I,"center",B.center),We.setValue(I,"modelViewMatrix",B.modelViewMatrix),We.setValue(I,"normalMatrix",B.normalMatrix),We.setValue(I,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Tn=Y.uniformsGroups;for(let Nn=0,gh=Tn.length;Nn<gh;Nn++){const $s=Tn[Nn];ie.update($s,qn),ie.bind($s,qn)}}return qn}function jm(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Km(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,O,q){const Y=lt.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),lt.get(T.texture).__webglTexture=O,lt.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){const q=lt.get(T);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};const Jm=I.createFramebuffer();this.setRenderTarget=function(T,O=0,q=0){R=T,A=O,C=q;let Y=!0,B=null,ut=!1,Tt=!1;if(T){const Lt=lt.get(T);if(Lt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(I.FRAMEBUFFER,null),Y=!1;else if(Lt.__webglFramebuffer===void 0)xt.setupRenderTarget(T);else if(Lt.__hasExternalTextures)xt.rebindTextures(T,lt.get(T.texture).__webglTexture,lt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Gt=T.depthTexture;if(Lt.__boundDepthTexture!==Gt){if(Gt!==null&&lt.has(Gt)&&(T.width!==Gt.image.width||T.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(T)}}const Yt=T.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Tt=!0);const jt=lt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(jt[O])?B=jt[O][q]:B=jt[O],ut=!0):T.samples>0&&xt.useMultisampledRTT(T)===!1?B=lt.get(T).__webglMultisampledFramebuffer:Array.isArray(jt)?B=jt[q]:B=jt,P.copy(T.viewport),F.copy(T.scissor),V=T.scissorTest}else P.copy(Ct).multiplyScalar(X).floor(),F.copy(ne).multiplyScalar(X).floor(),V=pe;if(q!==0&&(B=Jm),J.bindFramebuffer(I.FRAMEBUFFER,B)&&Y&&J.drawBuffers(T,B),J.viewport(P),J.scissor(F),J.setScissorTest(V),ut){const Lt=lt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,Lt.__webglTexture,q)}else if(Tt){const Lt=O;for(let Yt=0;Yt<T.textures.length;Yt++){const jt=lt.get(T.textures[Yt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Yt,jt.__webglTexture,q,Lt)}}else if(T!==null&&q!==0){const Lt=lt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Lt.__webglTexture,q)}S=-1},this.readRenderTargetPixels=function(T,O,q,Y,B,ut,Tt,Ut=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){J.bindFramebuffer(I.FRAMEBUFFER,Lt);try{const Yt=T.textures[Ut],jt=Yt.format,Gt=Yt.type;if(!Q.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-Y&&q>=0&&q<=T.height-B&&(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ut),I.readPixels(O,q,Y,B,kt.convert(jt),kt.convert(Gt),ut))}finally{const Yt=R!==null?lt.get(R).__webglFramebuffer:null;J.bindFramebuffer(I.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(T,O,q,Y,B,ut,Tt,Ut=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt)if(O>=0&&O<=T.width-Y&&q>=0&&q<=T.height-B){J.bindFramebuffer(I.FRAMEBUFFER,Lt);const Yt=T.textures[Ut],jt=Yt.format,Gt=Yt.type;if(!Q.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const he=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,he),I.bufferData(I.PIXEL_PACK_BUFFER,ut.byteLength,I.STREAM_READ),T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ut),I.readPixels(O,q,Y,B,kt.convert(jt),kt.convert(Gt),0);const Ce=R!==null?lt.get(R).__webglFramebuffer:null;J.bindFramebuffer(I.FRAMEBUFFER,Ce);const $e=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await rg(I,$e,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,he),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ut),I.deleteBuffer(he),I.deleteSync($e),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,q=0){const Y=Math.pow(2,-q),B=Math.floor(T.image.width*Y),ut=Math.floor(T.image.height*Y),Tt=O!==null?O.x:0,Ut=O!==null?O.y:0;xt.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,Tt,Ut,B,ut),J.unbindTexture()};const Qm=I.createFramebuffer(),t2=I.createFramebuffer();this.copyTextureToTexture=function(T,O,q=null,Y=null,B=0,ut=null){ut===null&&(B!==0?(La("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=B,B=0):ut=0);let Tt,Ut,Lt,Yt,jt,Gt,he,Ce,$e;const ze=T.isCompressedTexture?T.mipmaps[ut]:T.image;if(q!==null)Tt=q.max.x-q.min.x,Ut=q.max.y-q.min.y,Lt=q.isBox3?q.max.z-q.min.z:1,Yt=q.min.x,jt=q.min.y,Gt=q.isBox3?q.min.z:0;else{const si=Math.pow(2,-B);Tt=Math.floor(ze.width*si),Ut=Math.floor(ze.height*si),T.isDataArrayTexture?Lt=ze.depth:T.isData3DTexture?Lt=Math.floor(ze.depth*si):Lt=1,Yt=0,jt=0,Gt=0}Y!==null?(he=Y.x,Ce=Y.y,$e=Y.z):(he=0,Ce=0,$e=0);const Ie=kt.convert(O.format),Wt=kt.convert(O.type);let Ge;O.isData3DTexture?(xt.setTexture3D(O,0),Ge=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(xt.setTexture2DArray(O,0),Ge=I.TEXTURE_2D_ARRAY):(xt.setTexture2D(O,0),Ge=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);const xe=I.getParameter(I.UNPACK_ROW_LENGTH),qn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ur=I.getParameter(I.UNPACK_SKIP_PIXELS),Yn=I.getParameter(I.UNPACK_SKIP_ROWS),Ho=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ze.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ze.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Yt),I.pixelStorei(I.UNPACK_SKIP_ROWS,jt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Gt);const We=T.isDataArrayTexture||T.isData3DTexture,ii=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const si=lt.get(T),Tn=lt.get(O),Nn=lt.get(si.__renderTarget),gh=lt.get(Tn.__renderTarget);J.bindFramebuffer(I.READ_FRAMEBUFFER,Nn.__webglFramebuffer),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,gh.__webglFramebuffer);for(let $s=0;$s<Lt;$s++)We&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,lt.get(T).__webglTexture,B,Gt+$s),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,lt.get(O).__webglTexture,ut,$e+$s)),I.blitFramebuffer(Yt,jt,Tt,Ut,he,Ce,Tt,Ut,I.DEPTH_BUFFER_BIT,I.NEAREST);J.bindFramebuffer(I.READ_FRAMEBUFFER,null),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||T.isRenderTargetTexture||lt.has(T)){const si=lt.get(T),Tn=lt.get(O);J.bindFramebuffer(I.READ_FRAMEBUFFER,Qm),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,t2);for(let Nn=0;Nn<Lt;Nn++)We?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,si.__webglTexture,B,Gt+Nn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,si.__webglTexture,B),ii?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tn.__webglTexture,ut,$e+Nn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Tn.__webglTexture,ut),B!==0?I.blitFramebuffer(Yt,jt,Tt,Ut,he,Ce,Tt,Ut,I.COLOR_BUFFER_BIT,I.NEAREST):ii?I.copyTexSubImage3D(Ge,ut,he,Ce,$e+Nn,Yt,jt,Tt,Ut):I.copyTexSubImage2D(Ge,ut,he,Ce,Yt,jt,Tt,Ut);J.bindFramebuffer(I.READ_FRAMEBUFFER,null),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ii?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(Ge,ut,he,Ce,$e,Tt,Ut,Lt,Ie,Wt,ze.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(Ge,ut,he,Ce,$e,Tt,Ut,Lt,Ie,ze.data):I.texSubImage3D(Ge,ut,he,Ce,$e,Tt,Ut,Lt,Ie,Wt,ze):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ut,he,Ce,Tt,Ut,Ie,Wt,ze.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ut,he,Ce,ze.width,ze.height,Ie,ze.data):I.texSubImage2D(I.TEXTURE_2D,ut,he,Ce,Tt,Ut,Ie,Wt,ze);I.pixelStorei(I.UNPACK_ROW_LENGTH,xe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,qn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ur),I.pixelStorei(I.UNPACK_SKIP_ROWS,Yn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ho),ut===0&&O.generateMipmaps&&I.generateMipmap(Ge),J.unbindTexture()},this.initRenderTarget=function(T){lt.get(T).__webglFramebuffer===void 0&&xt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?xt.setTextureCube(T,0):T.isData3DTexture?xt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?xt.setTexture2DArray(T,0):xt.setTexture2D(T,0),J.unbindTexture()},this.resetState=function(){A=0,C=0,R=null,J.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}}function ay(n){const t=document.createElement("canvas");t.width=1024,t.height=512;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,512);for(const[o,a]of[[0,"#2452a2"],[.28,"#54a5ea"],[.415,"#90cdf8"],[.475,"#cce4f6"],[.5,"#ffdfad"],[.54,"#d3e6ee"],[.72,"#bed0ce"],[1,"#485746"]])i.addColorStop(o,a);e.fillStyle=i,e.fillRect(0,0,1024,512);for(let o=0;o<42;o++){const a=o*173%1024,c=95+o*47%144;for(let l=0;l<7;l++){const h=a+10*l,f=9+9*Math.sin(l*.5)+5*Math.sin(o+3*l),d=e.createRadialGradient(h,c,1,h,c,f);d.addColorStop(0,"#ffffffe0"),d.addColorStop(.52,"#fff9ec96"),d.addColorStop(1,"#ffffff00"),e.fillStyle=d,e.globalAlpha=.44,e.fillRect(h-f,c-f,2*f,2*f)}}e.globalAlpha=1;for(let o=0;o<16;o++){const a=o*317%950+28,c=140+o*43%84,l=e.createLinearGradient(0,c-9,0,c+7);l.addColorStop(0,"#fff8ed94"),l.addColorStop(1,"#dae3ff00"),e.fillStyle=l;for(let h=0;h<6;h++)e.beginPath(),e.ellipse(a+h*7,c-Math.sin(h*.8)*3,12+h,4+Math.sin(h)*2,0,0,Math.PI*2),e.fill()}const s=e.createRadialGradient(108,112,3,108,112,80);s.addColorStop(0,"#fffffa"),s.addColorStop(.14,"#fffde6"),s.addColorStop(.19,"#fff6cab0"),s.addColorStop(.47,"#ffeabe47"),s.addColorStop(1,"#ffffef00"),e.fillStyle=s,e.fillRect(28,32,160,160);for(let o=0;o<3;o++){const a=e.createLinearGradient(0,226+o*10,0,274);a.addColorStop(0,["#9bb2cb","#8daaba","#739698"][o]),a.addColorStop(1,"#d3e6ee"),e.fillStyle=a,e.beginPath(),e.moveTo(0,276);for(let c=0;c<=1024;c++){const l=c*Math.PI/512+o*2.3,h=6*Math.sin(6*l)+3*Math.cos(13*l)+2*Math.sin(32*l)+Math.cos(55*l);e.lineTo(c,243+o*9+h*(1-o*.26))}e.lineTo(1024,276),e.fill()}const r=new Cr(t);r.mapping=il,r.colorSpace=hn,n.background=n.environment=r,n.environmentIntensity=.72}function cy(){const n=new Uint8Array(65536);let t=19;for(let s=0;s<n.length;s++)t=t*16807%2147483647,n[s]=t%256;const e=new Zp(n,256,256,Ol);e.wrapS=e.wrapT=Ea,e.minFilter=L2,e.generateMipmaps=!0,e.magFilter=vi,e.needsUpdate=!0;const i=new vn({vertexColors:!0,roughness:.89});return i.onBeforeCompile=s=>{s.uniforms.grain={value:e},s.vertexShader=`varying vec3 land;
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
 } else {
   float moss=smoothstep(.02,.2,diffuseColor.g-diffuseColor.r);
   diffuseColor.rgb*=1.+patches*vec3(.11,.28,.09)*moss;
   diffuseColor.rgb+=vec3(.043,.029,.012)*smoothstep(.3,.48,detail)*(1.-moss);
   if(land.y>21.)diffuseColor.rgb*=1.+.06*sin(land.y*3.+patches*4.);
 }
 `)},i}function m1(n){n=n.flatMap(([h,f],d)=>{const[u,g]=n[(d+n.length-1)%n.length],[x,p]=n[(d+1)%n.length];return[[(u+4*h+x)/6,(g+4*f+p)/6],[(h+x)/2,(f+p)/2]]});const t=new $a(n.map(([h,f])=>new D(h,0,f)),!0);t.arcLengthDivisions=4096;const e=t.getLength(),i=Math.ceil(e/2),s=e/i,r=t.getSpacedPoints(i),o=new Map,a=h=>Math.floor(h/20);for(let h=0;h<i;h++){const f=r[h],d=r[h+1];for(let u=a(Math.min(f.x,d.x)-16);u<=a(Math.max(f.x,d.x)+16);u++)for(let g=a(Math.min(f.z,d.z)-16);g<=a(Math.max(f.z,d.z)+16);g++){const x=u*256+g;o.has(x)||o.set(x,[]),o.get(x).push(h)}}function c(h,f,d=!1){const u=o.get(a(h)*256+a(f));if(!u)return 1e3;let g=1/0,x=0;for(const p of u){const m=r[p],M=r[p+1],v=M.x-m.x,_=M.z-m.z,y=h-m.x,A=f-m.z,C=Math.max(0,Math.min(1,(y*v+A*_)/(v*v+_*_))),R=(y-v*C)**2+(A-_*C)**2;R<g&&(g=R,x=(p+C)*s)}return d?x:Math.sqrt(g)}function l(h,f=0){const d=Ue.euclideanModulo(h,e)/s,u=Math.min(i-1,Math.floor(d)),g=d-u,x=r[u],p=r[u+1],m=r[(u+i-1)%i],M=r[(u+2)%i],v=Math.atan2((p.x-m.x)*(1-g)+(M.x-x.x)*g,(p.z-m.z)*(1-g)+(M.z-x.z)*g);return[x.x+(p.x-x.x)*g+f*Math.cos(v),x.z+(p.z-x.z)*g-f*Math.sin(v),v]}return{lap:e,route:l,nearest:c,samples:r}}const Co=m1([[425,-350],[425,-300],[407,-252],[360,-222],[368,-173],[400,-139],[375,-103],[304,-110],[251,-154],[258,-217],[311,-262],[315,-300],[258,-343],[248,-403],[294,-438],[347,-414],[360,-464],[283,-513],[261,-567],[300,-602],[391,-589],[425,-531],[425,-469],[425,-400]]),us=m1([[0,48],[0,66],[0,107],[-28,148],[-62,188],[-51,224],[-19,267],[-34,307],[-92,343],[-84,387],[-30,433],[-30,500],[-93,553],[-174,530],[-203,472],[-161,406],[-170,363],[-206,321],[-186,264],[-125,236],[-120,191],[-184,139],[-193,77],[-151,34],[-102,57],[-81,112],[-50,103],[-46,54],[-28,29],[0,30]]),qt=new Ya,Ht=new ee;ay(qt);const ly=cy();qt.fog=new Gu(13887214,.00565);qt.add(Ht,new Gl(15069951,15317649,1.33));const Gi=new Ro(16772825,2.95);Gi.position.set(-45,70,35);qt.add(Gi,Gi.target);Gi.castShadow=!0;Object.assign(Gi.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:160});Gi.shadow.mapSize.set(2048,2048);Gi.shadow.normalBias=.035;Gi.shadow.radius=2;function hy(n){Gi.target.position.copy(n),Gi.position.copy(n).add(new D(-45,70,35))}const G=Math.PI,we=Ue.clamp,pt=2700352,Rt=1119516,rt=16184287,oe=16734497,je=2247016,fy=new qs,Qh=new Map;function U(n,t,e,i,s,r,o,a,c=fy){const l=n===Ht?a+16777216:a;Qh.has(l)||Qh.set(l,new vn({color:a,roughness:a===je?.16:a===pt?.36:a===Rt?.89:n===Ht?.72:.38,metalness:a===je?.56:a===pt?.54:.12}));const h=Qh.get(l);h.userData.finish||(h.userData.finish=!0,h.onBeforeCompile=d=>{d.vertexShader=`varying float edgeLight;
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
        #include <opaque_fragment>`)});const f=new ue(c,h);return f.position.set(t,e,i),f.scale.set(s,r,o),f.castShadow=f.receiveShadow=!0,n.add(f),f}const t0=new a1().load("./monster-wheels.webp");t0.colorSpace=hn;t0.anisotropy=4;const uy=new dn({map:t0,alphaTest:.32});function g1(n,t,e,i,s,r=0){const o=new ue(new ni(s,s/2),uy);o.position.set(t,e,i),o.rotation.y=r,n.add(o)}function Xt(n,t,e,i,s,r,o,a=0,c="#132032"){const l=document.createElement("canvas");l.width=1024,l.height=192;const h=l.getContext("2d");h.fillStyle=c,h.fillRect(0,0,1024,192),h.fillStyle="#ff702e",h.fillRect(0,170,1024,22),h.font="italic 1000 130px Arial",h.textAlign="center",h.fillStyle="white",h.fillText(t,512,138,950);const f=new Cr(l);f.colorSpace=hn;const d=new ue(new ni(r,o),new dn({map:f}));d.position.set(e,i,s),d.rotation.y=a,n.add(d)}const Un=[];function Se(n,t,e,i,s,r,o=0){return Un.push([n,t,e/2,i/2,o+s+1]),U(Ht,n,o+s/2,t,e,s,i,r)}const ql=[];function dy(n,t){let e=0;for(const[i,s,r,o,a,c,l]of z1(n,t)){const h=n-i,f=t-s;if(Math.abs(h)>5||Math.abs(f)>5)continue;const d=Math.max(0,Math.abs(h*c-f*l)-r),u=Math.max(0,Math.abs(h*l+f*c)-o);e=Math.max(e,a*Math.max(0,1-Math.hypot(d,u)/1.12))}return e}const Bn={west:-230,east:460,north:-653,south:900};function rs(n,t,e,i=0,s=!1,r=!1,o=!1){return!o&&t>500&&i<1&&Pr(n,t)<e&&!Fo(n,t)||!s&&(r||i<1)&&z1(n,t).some(([a,c,l,h,f,d,u])=>Math.hypot(Math.max(0,Math.abs((n-a)*d-(t-c)*u)-l),Math.max(0,Math.abs((n-a)*u+(t-c)*d)-h))<e)||t>-426&&t<-394&&i>42&&i<55&&(Math.hypot(n+25,t+406)<5.2+e||Math.hypot(Math.abs(n+25)-6,t+410)<.9+e)||Math.abs(n+275)<e+.6&&Math.abs(t+270)<8+e&&i>2.65&&i<8.5||Math.abs(n+350)<9+e&&Math.abs(t+254)<7+e&&i>1.3&&i<8.3||Math.abs(n+417)<12+e&&[-217,-245,-273].some(a=>Math.abs(t-a)<11+e)&&i>3.1&&i<10.5||n<Bn.west+e&&(n<-505+e||t<-413+e||t>-128-e)||n>Bn.east-e||t<Bn.north+e||t>Bn.south-e||Py(n,t).some(([a,c,l,h,f=10])=>i<=f&&Math.hypot(Math.max(0,Math.abs(a-n)-l),Math.max(0,Math.abs(c-t)-h))<e)}const ms=(n,t)=>us.nearest(n,t),os={x:140,z:706,radius:Math.sqrt(172*450/G)};function zs(n){const t=Ue.smoothstep(1+Math.cos(n),.045,.33),e=22*Math.sin(3*n+.6)+12*Math.cos(5*n-.8)+7*Math.sin(9*n)+3*Math.cos(16*n);return os.radius+t*we(e,-36,Math.cos(n)>.8?20:34)}function Pr(n,t){return Math.hypot(n-os.x,t-os.z)-zs(Math.atan2(n-os.x,t-os.z))}function Fo(n,t){return Math.abs(n-140)<1.9&&t>=544&&t<=565}function Na(n){return i0(n)+Math.sin((n-220)*.049)*we((n-220)/40,0,1)*9}function Yl(n){return 235+7*Math.sin((n-350)*.05)}function Ka(n,t){if(n<=350)return Math.min(Math.abs(t-Na(n)),Math.abs(t-Yl(n)));const e=(Na(350)+235)/2;return Math.abs(Math.hypot(n-350,t-e)-(235-e))}function e0(n){return 140+12*Math.sin((n-540)*.039)*we((540-n)/40,0,1)}const Zl=[[-118,302,26,19],[-112,462,24,16],[-121,347,12,16],[-108,417,15,12],[-145,284,12,13]];function _1(n,t){return Zl.slice(0,2).some(([e,i,s,r])=>Math.hypot((n-e)/s,(t-i)/r)<1.07)}const x1=[...Zl,[0,36,5.6,7],[0,96,6,9],...Array.from({length:18},(n,t)=>{const[e,i]=us.route(105+t*(us.lap-160)/18);return[e,i,5+t%2,5+t%3]})];function cl(n,t){return 1+.09*Math.sin(3*n+t)+.065*Math.cos(7*n-t)}function xr(n,t){if(n>9||n<-225||t<16||t>565)return 0;for(const[e,i,s,r]of x1){if(Math.abs(n-e)>s*1.2||Math.abs(t-i)>r*1.2)continue;const o=(n-e)/s,a=(t-i)/r;if(!(Math.hypot(o,a)/cl(Math.atan2(a,o),e)>=1.08))return .36*(1-Ue.smoothstep(Math.hypot(o,a)/cl(Math.atan2(a,o),e),.45,1.08))}return 0}function v1(n,t){return n0(n,t)-xr(n,t)}const M1=new Map;function re(n,t){if(n>=-240&&n<120&&t>=15&&t<580){const e=Math.floor(n/120),i=Math.floor((t+60)/120),s=M1.get(i*4+e);if(s){const r=(n-e*120)/1.5,o=(t+60-i*120)/1.5,a=Math.min(79,Math.floor(r)),c=Math.min(79,Math.floor(o)),l=r-a,h=o-c,f=c*81+a,d=s.getY(f+1),u=s.getY(f+81);return l+h<=1?(1-l-h)*s.getY(f)+l*d+h*u:(l+h-1)*s.getY(f+82)+(1-l)*u+(1-h)*d}}return v1(n,t)}function n0(n,t){if(n>230&&t>15&&t<460){const a=Ue.smoothstep,c=a(n,230,395)*a(t,15,105)*(1-a(t,260,460)),l=12*Math.sin(.071*n)*Math.cos(.051*t)+5*Math.sin(.14*t+.08*n);return c*(39+a(Ka(n,t),5,36)*(7+l))}if(t<20||t>573||n>12||n<-225)return 0;const e=ms(n,t);if(e>13)return 0;const i=(1-Ue.smoothstep(e,6,13))*Ue.smoothstep(t,20,32),s=i*Ue.smoothstep(e,4,10)*1.5;if(t>156||n<-85){const a=2.3*(1-Math.cos((t-265)*G/19.5)),c=Ue.smoothstep(t,265,280)*(1-Ue.smoothstep(t,445,460));return s+i*(a*c+2.6*Math.sin(t*.09+n*.035)**2*(1-c))}const r=we((t-54)/13,0,1)*we((71-t)/4,0,1)*3.6*we((11-Math.abs(n))/4,0,1),o=we((18-Math.abs(n+52))/9,0,1)*Math.max(0,1+Math.cos((t-82)*.074))*3.2;return s+r+o*i}let tf=42;function Ae(){return tf=tf*16807%2147483647,tf/2147483647}function i0(n){return 115+3*Math.sin((n-18)*.1)}function $l(n,t){return n>15&&t>20&&Math.abs(Math.hypot((n-114)*1.3,t-157)-120)<4||n>=38&&Ka(n,t)<4.4||t>=229&&t<544&&Math.abs(n-e0(t))<4||Math.abs(n-38)<3&&t>116&&t<245||t>13&&t<117&&Math.abs(n-(16+2*Math.sin(t*.12)))<2.8||t>46&&t<117&&Math.abs(n-38+3*Math.sin((t-46)*.11))<3||n>14&&n<93&&Math.abs(t-i0(n))<3||t>10&&t<15&&n>15&&n<39}for(let n=-240;n<460;n+=120)for(let t=-660;t<900;t+=120){const e=t<-60||t===-60&&n>=0?8:t>=540?48:80,i=n<=0&&t>=-60&&t<=540,s=i?80:e,r=new ni(120,120,s,s).rotateX(-G/2).translate(n+60,0,t+60),o=r.attributes.position,a=[];for(let l=0;l<o.count;l++){const h=o.getX(l),f=o.getZ(l),d=ms(h,f);o.setY(l,v1(h,f));const u=f>516&&Pr(h,f)<(f<580&&Math.abs(h-140)<80?23:5)?15913106:$l(h,f)?12554332:h>230&&f>15&&f<460&&re(h,f)>15?re(h,f)>50?15398394:7832968:f<15&&h<231?5331302:d<8||Math.abs(h)<9&&f<55?d<5&&d>3?7358513:10974800:8557652;l<(e+1)**2&&Ae(),a.push(...new Kt(u).multiplyScalar(.96+.08*Math.sin(h*12.98+f*2.675)).toArray())}i&&M1.set((t+60)/120*4+n/120,o),r.setAttribute("color",new de(a,3)),r.computeVertexNormals();const c=new ue(r,ly);c.receiveShadow=!0,qt.add(c)}const w=(...n)=>U(Ht,...n),un=new Za(.5);for(let n=0;n<78;n++){const t=n*2*G/78,e=24+Ae()*55;w(115+620*Math.cos(t),-5,120+1250*Math.sin(t),80,e*2,76,6781315,un)}function gs(n,t){const e=re(n,t);Se(n,t,.55,.55,4,6635565,e),Un.push([n,t,1.65,1.65,e+8]);for(let i=0;i<3;i++)w(n,e+3+i,t,4-i,3.8,4-i,[2380613,3436634,6656084][i],un)}for(let n=0;n<220;n++){const t=Ae()*224-112,e=22+Ae()*127;if(!(t>9&&(e<123||t>51||Math.abs(t-38)<8))&&!(Math.abs(ms(t,e))<11||Math.abs(t)<13&&e<58))if(n%3===0)gs(t,e);else{const i=1+Ae()*4;ql.push([t,e,i*.24,i*.24,i*.29,1,0]),w(t,re(t,e),e,i,i*.58,i,7826274,un).rotation.y=n}}for(let n=0;n<Math.floor(us.lap/6);n++)for(const t of[-1,1]){const[e,i,s]=us.route(n*6,t*9.3);if(i<50&&e>-16||ms(e,i)<7)continue;const r=n%8>=5,o=r?.55:.26,a=r?4.7:.26;w(e,re(e,i)+.49,i,o,.98,a,n%2?rt:oe).rotation.y=s,r||w(e,re(e,i)+.91,i,.29,.2,.29,n%2?oe:rt),ql.push([e,i,o/2,a/2,1,Math.cos(s),Math.sin(s)])}Xt(Ht,"AIR TIME",-10,3,51,6,1.2,G);for(let n=0;n<5;n++)for(const t of[-1,1])w(t*1.3,re(1,56+n*2)+.08,56+n*2,3,.04,.45,rt).rotation.set(-.26,t*.45,0,"XYZ");const py={x:0,z:0,y:19.8,w:11.3,d:11.9,garage:!0},Zc=new Map,my=(n,t)=>Math.floor(n/32)*128+Math.floor(t/32);function y1(n){const{x:t,z:e,w:i,d:s}=n;for(let r=Math.floor((t-i)/32);r<=Math.floor((t+i)/32);r++)for(let o=Math.floor((e-s)/32);o<=Math.floor((e+s)/32);o++){const a=r*128+o;Zc.has(a)||Zc.set(a,[]),Zc.get(a).push(n)}}y1(py);function gy(n,t){return Zc.get(my(n,t))?.find(e=>Math.abs(n-e.x)<=e.w&&Math.abs(t-e.z)<=e.d)}function S1(n,t,e,i){return!(Math.abs(t-n.x)>n.w-i||Math.abs(e-n.z)>n.d-i||n.garage&&Math.abs(t)<4.1+i&&Math.abs(e)<4.6+i||n.x===-25&&n.z===-410&&(Math.hypot(t+25,e+406)<5.2+i||Math.hypot(Math.abs(t+25)-6,e+410)<.9+i))}function mu(n,t,e,i=6.5,s=8.5){const r=e+1.04;y1({x:n,z:t,y:r,w:i,d:s,garage:!1}),w(n,e+.52,t,i*2,1.04,s*2,pt);const o=16761180;for(const a of[-1,1])w(n+a*(i-.2),r+.015,t,.14,.026,s*2,o),w(n,r+.015,t+a*(s-.2),i*2,.026,.14,o),w(n+a*(i-.08),r+.21,t,.16,.42,s*2,pt),w(n,r+.21,t+a*(s-.08),i*2,.42,.16,pt);n===-25&&t===-410?ll(n-10,r,t-3.3):ll(n,r,t)}const _y=new Vn(2.84,.086,5,32).rotateX(G/2);function ll(n,t,e){w(n,t+.033,e,1,.28,1,rt,_y);for(const i of[-1,1])w(n+i,t+.027,e,.47,.04,3.43,rt);w(n,t+.027,e,2,.04,.47,rt)}const zo=[[-125,-90],[125,-290],[-75,-530]],b1=[[-75,-210,"FEUERWEHR",15157046,10],[75,-490,"POLIZEI",1336782,13],[125,-170,"STUDIO • MODE",16205736,32],[-25,-410,"DR. FUNKE",7874237,43]];for(let n=-200;n<=200;n+=50){for(let t=-646;t<-15;t+=6)Math.abs((t+30)%40)>6&&Math.abs((t+30)%40)<34&&w(n,.025,t,.18,.025,3,rt);if(n!==200)for(let t=-610;t<=-50;t+=40){const e=n+25;if([...zo,...b1,[-25,-330],[25,-50]].some(([r,o])=>e===r&&t===o))continue;const i=e===75&&t===-170;if(i||e===-25&&t===-210){const r=i?83:-33,o=i?67:-17;Se(o,t,13,17,17,5531783);for(let l=2;l<17;l+=3)w(o,l,t,13.2,1.5,17.2,je);mu(o,t,17);const a=i?16722330:16728883,c=2612223;w(r,.02,t,15,.04,19,2109514),Se(r,t-9,15,.5,7,pt);for(const l of[-1,1]){Se(r+l*7.25,t,.5,18,7,1646904),Se(r+l*4.9,t+8.8,5.1,.42,6,1581880),w(r+l*4.9,2.8,t+9.04,4.6,3.8,.1,je),w(r+l*2.45,2.5,t+9.08,.22,5,.22,a);for(let h=-8;h<=8;h+=2)w(r+l*6.92,2.8,t+h,.12,5.6,.15,h%4?c:a)}for(let l=-6;l<=6;l+=2)w(r+l,.057,t,.04,.018,17,c),w(r,.057,t+l,14,.018,.04,c);w(r,7,t,15,.38,19,pt);for(const l of[5.1,7.2])w(r,l,t+9.35,15,.16,.18,l>6?c:a);if(Xt(Ht,i?"NEON ARCADE":"EINSATZLEITSTELLE",r,6.12,t+9.53,14.9,1.92,0,i?"#61228b":"#0759a6"),i)for(let l=-1;l<=1;l++){const h=r+l*4,f=[a,oe,c][l+1];Se(h,t-6,3,2.65,3.7,1316396),w(h,2.4,t-4.64,2.62,1.87,.15,f),w(h,1.32,t-4.26,3,.32,1,pt),Xt(Ht,["BOWLING","BASKETBALL","TURBO"][l+1],h,3.95,t-4.6,3.5,.7);for(let d=-1;d<=1;d++)w(h+.63*d,1.58,t-4.1,.25,.24,.25,d?f:rt,un);if(l===0)w(h,2.42,t-4.48,1.32,1.32,.42,oe,un);else if(l<0)for(let d=-1;d<=1;d++)w(h+.6*d,2.4,t-4.48,.33,1.34,.2,rt,un);else for(let d=0;d<4;d++)for(let u=0;u<6;u++)w(h+(u-2.5)*.38,1.82+d*.38,t-4.5,.38,.38,.1,(d+u)%2?rt:pt)}else{Se(r,t-4,9,2,1.3,pt);for(const l of[-1,1])w(r+l*2,2.2,t-4,3.6,1.8,.3,je),Xt(Ht,l<0?"POLIZEI":"FEUERWEHR",r+l*2,2.2,t-3.8,3.5,.72),w(r+l*4.8,8,t,.3,2,.3,pt),w(r+l*4.8,9,t,.8,.7,.8,c)}continue}w(e,.115,t,34,.23,24,10988208),Un.push([e,t,16.3,11.25,1.3]);for(const r of[-1,1]){const o=e+r*7.7,a=8+Math.floor(Ae()*10)*3;Se(o,t,13,17,a,[12618600,9610928,6583944,13878694][Math.floor(Ae()*4)]),mu(o,t,a),w(o,a,t,13.43,.44,17.42,14803151);for(const c of[-1,1]){w(o,1.52,t+c*8.74,4.7,3.04,.2,pt);for(const l of[-1,1])w(o+l*1.12,1.41,t+c*8.88,2.1,2.73,.14,4617877),w(o+l*.27,1.29,t+c*9,.08,.75,.09,rt);w(o,3.05,t+c*9.55,5.51,.19,2.1,1911867)}for(let c=-6;c<=6;c+=3)w(o+r*6.58,a/2,t+c,.16,a,.14,pt);for(let c=2;c<a;c+=3)w(o,c,t,13.12,1.65,17.1,je),w(o,c+.84,t,13.2,.09,17.22,11324122);for(let c=-5;c<=5;c+=2.5)w(o+c,a/2,t,.24,a,17.3,13290188);w(o,3.3,t,14,.32,19,r===1?oe:pt),gs(e+14.5*r,t+9*r),w(e+15*r,2.7,t-10*r,.17,5.4,.17,pt),w(e+15*r,5.4,t-10*r,1.7,.2,.6,rt)}Xt(Ht,["TURBO","APEX","MOTOR CO."][(-t-50)/40%3],e+7,4.7,t+8.7,8,1.5)}}for(let n=-630;n<-15;n+=40)for(let t=-194;t<200;t+=6)Math.abs(t%50)>6&&Math.abs(t%50)<44&&w(t,.025,n,3,.025,.18,rt);w(327,.015,-70,254,.03,20,3752529);w(444,.015,-202,20,.03,266,3752529);for(let n=208;n<432;n+=8)w(n,.047,-70,4,.02,.23,rt);for(let n=-83;n>-328;n-=8)w(444,.047,n,.23,.02,4,rt);for(const n of[-1,1])w(318,.046,-70+n*9,232,.02,.26,oe),w(444+n*9,.046,-206,.24,.02,254,oe);for(const[n,t,e,i]of[[452,-70,-G/2,"←  BOXENGASSE"],[444,-313,0,"BOXEN  ↑"],[444,-92,G,"CITY  →"]]){for(const s of[-1,1])w(n+s*7.6*Math.cos(e),3.7,t-s*7.6*Math.sin(e),.25,7.4,.25,pt);Xt(Ht,i,n,6.6,t,15.6,2.4,e,"#114677")}w(0,.02,0,30,.04,24,7437442);w(0,8.2,0,30,.4,24,pt);for(const n of[-1,1]){Se(15*n,0,.4,24,8,pt),w(14.75*n,1.4,0,.12,.55,24,oe),g1(Ht,14.12*n,5.25,0,8.75,-n*G/2);for(let t=-10;t<=10;t+=5)w(14.5*n,4,t,.6,8,.5,5595507),w(0,7.8,t,30,.45,.4,Rt),w(n*6,7.5,t,8,.13,.38,16777214).material.emissive.setHex(rt);for(const t of[-1,1]){Se(t*12,n*12,6,.45,8,pt),w(t*9,3,n*12,.35,6,.55,oe);for(const e of[-2.4,2.4])w(t*6+e,.055,n*6,.12,.025,6,rt);w(t*6,.06,n*3,4.9,.025,.16,oe)}w(0,7,n*12,18,2,.5,pt);for(const t of[-1,1])Xt(Ht,n>0?"02   /   OFFROAD":"01   /   CITY",0,6.94,n*12+t*.28,10,1.78,t>0?0:G)}function He(n){const t=new Map;for(const e of n.children)if(e instanceof ue&&!e.material.map){const i=n===Ht?[Math.floor(e.position.x/200),Math.floor(e.position.z/200)].join("/"):"",s=e.geometry.uuid+e.material.uuid+i;t.has(s)||t.set(s,[]),t.get(s).push(e)}for(const e of t.values()){if(e.length<2)continue;const i=new Vi(e[0].geometry,e[0].material,e.length);e.forEach((s,r)=>{s.updateMatrix(),i.setMatrixAt(r,s.matrix),n.remove(s)}),i.castShadow=i.receiveShadow=!0,n.add(i)}}const Ze=9982512,Os=16113578;w(38,.018,-2,28,.035,21,12884325);Se(38,-12,24,.4,4,Ze);for(const n of[26,32,38,44,50]){Se(n,-8,.22,8,1.54,Ze);for(const t of[-12,-4])Se(n,t,.35,.35,4.2,Os);for(const t of[.4,1.4])w(n,t,-8,.27,.12,8,Os)}for(const n of[-1,1])w(38,4.88,-8+n*2.35,25,.24,5.25,7942953).rotation.x=n*.37,w(38,4,-8+n*4.8,25,.24,.25,Os);Xt(Ht,"REITSTALL",38,5.18,-3,6,1.18);for(const[n,t]of["PFERD","EINHORN","PEGASUS","ALIHORN"].entries()){const e=29+n*6;Xt(Ht,t,e,3.55,-3.6,3.7,.76);for(const i of[-1,1])w(e+i*2.13,.36,-5,1.1,.72,1.4,15051846),w(e+i*2.13,.375,-5,.14,.76,1.42,Ze)}function or(n,t,e=0){return Math.abs(n+350)<9+e&&Math.abs(t+254)<7+e?!0:Math.abs(n+417)<12+e&&[-217,-245,-273].some(i=>Math.abs(t-i)<11+e)||Math.abs(n+275)<1+e&&Math.abs(t+270)<8+e||Math.abs(n-83)<7.5+e&&Math.abs(t+170)<9.5+e||Math.abs(n+33)<7.5+e&&Math.abs(t+210)<9.5+e||Math.abs(n)<15+e&&Math.abs(t)<12+e||n>50-e&&n<72+e&&Math.abs(t)<6.4+e||Math.abs(n-38)<12.6+e&&Math.abs(t+8)<5+e}function xy(){w(25,.015,-50,34,.028,24,5858378),Se(22,-50,12.9,8.2,3.83,15985631);for(let s=1;s<20;s++)w(22,s*.19,-50+4.106,12.9,.012,.014,12828083);for(const s of[-1,1]){for(let r=0;r<20;r++)w(22,3.85+.165*r,-50,12.88,.17,8.2-r*.41,15985631);w(22,5.38,-50+s*2.18,13.55,.18,5.59,3289652).rotation.x=s*.65;for(let r=0;r<37;r++)w(22-6.55+r*.363,5.46,-50+s*2.18,.052,.09,5.61,4670530).rotation.x=s*.65}Un.push([22,-50,6.65,4.35,8.4]),w(22-3.6,7.14,-51,.78,1.42,.8,3289652),w(22-3.6,7.9,-51,.96,.15,.98,Rt);for(const[s,r]of[[-4.28,2.42],[2.42,.83],[4.37,.92]])w(22+s,1.95,-50+4.16,r+.22,1.84,.16,Rt),w(22+s,1.95,-50+4.25,r,1.64,.055,12211485),w(22+s,1.95,-50+4.3,.09,1.69,.06,3289652),w(22+s,2.1,-50+4.3,r,.08,.06,3289652),w(22+s,1,-50+4.3,r+.35,.1,.4,rt);w(22-.9,1.4,-50+4.22,2.48,2.76,.22,Rt),w(22-.52,1.28,-50+4.36,1.02,2.53,.1,3488830),w(22-.52,1.77,-50+4.44,.78,1.25,.04,je);for(let s=0;s<3;s++)w(22-.9,.08+s*.12,-50+5.25-s*.34,3,.16+s*.24,.44,12566198);Se(31,-50,5,8,3.1,15985631);for(let s=0;s<14;s++)w(31,.12+.193*s,-50+4.12,4.48,.174,.14,pt);w(31,3.14,-50,5.25,.15,8.5,3289652),Xt(Ht,"GRUSELHAUS ALBERSDORF",23,3.41,-50+4.39,9.2,1.03,0,"#561416");for(let s=0;s<8;s++){const r=16.2+s*2.23,o=-50+5.9+s%2*.48;w(r,.31,o,.74,.62,.7,oe,un),w(r,.65,o,.1,.18,.1,Ze);for(const a of[-1,1])w(r+a*.105,.38,o+.311,.09,.11,.08,Rt).rotation.z=a*.48;w(r,.23,o+.312,.21,.05,.06,Rt)}for(const s of[-1,1])gs(25+s*14,-51)}xy();w(-29,.025,-5,15,.05,15,pt);for(let n=0;n<48;n++){const t=n*G/24;w(-29+6*Math.cos(t),.067,-5+6*Math.sin(t),.3,.025,.78,rt).rotation.y=-t}for(const n of[-1,1])w(-29+n*1.6,.062,-5,.74,.025,5,16762165);w(-29,.063,-5,3.6,.026,.72,16762165);function sp(n,t,e,i=!1){const s=Math.ceil(e/3);for(let r=0;r<=s;r++){const o=e*(r/s-.5);w(n+(i?0:o),.7,t+(i?o:0),.18,1.4,.18,Ze)}for(const r of[.5,1.09])w(n,r,t,i?.12:e,.17,i?e:.12,Os);Un.push([n,t,i?.1:e/2,i?e/2:.1,1.5])}for(const[n,t,e,i]of[[38,31,26,32],[72,27,26,24],[72,58,26,24]]){const s=(e-8)/2;for(const r of[-1,1]){sp(n+r*e/2,t,i,!0);for(const o of[-1,1])sp(n+r*(s+8)/2,t+o*i/2,s)}if(n===38){w(n,.02,t,e,.04,i,15121283),Xt(Ht,"REITPLATZ",n+8,1.55,14.86,5,1,G);for(const r of[-1,1])for(let o=0;o<5;o++)w(n+r*8,.09,25+o*2,3,.14,.18,o%2?rt:oe)}else{for(let r=0;r<4;r++)w(n+9,.39,t+r*1.4,1.5,.78,1.2,14656316);w(n-9,.31,t,1.36,.62,3.25,Ze),w(n-9,.64,t,1.16,.05,3,5548751)}}Xt(Ht,"TRUCKS  /  REITWEG",20,2,23,7,1.16,G);for(let n=32;n<121;n+=8)w(11,.7,n,.17,1.4,.17,Ze),w(11,1.18,n,.21,.22,.21,oe);Xt(Ht,"JAGDHÜTTE",45,2,116,6,1.1,G/2);const vy=new Xn(.5,1,9);for(let n=0;n<1780;n++){const t=55+Ae()*172,e=80+Ae()*450;if(t>102&&t<174&&e>510||$l(t,e)||Ka(t,e)<7||e>222&&Math.abs(t-e0(e))<7||Math.hypot(t-88,e-122)<13||Math.abs(e-i0(t))<6||t<60&&e<107)continue;const i=5+Ae()*7;Se(t,e,.49,.5,i*.65,6305312),Un.push([t,e,1.4,1.4,i+1]);for(let s=0;s<3;s++)w(t,i*(.42+.18*s),e,4.8-s,i*.52,4.8-s,[1590324,2512958,3699531][s],vy)}Se(88,125,10,7,3.7,Ze);for(let n=0;n<16;n++)w(88,.13+n*.23,125,10.26,.19,7.22,n%2?7684136:8865316);for(const n of[-1,1])w(88,4.57,125+n*2.16,11.5,.27,5.04,3622707).rotation.x=n*.49,w(88+n*3,2,121.31,1.74,1.55,.24,Os),w(88+n*3,2,121.16,1.52,1.31,.1,16756802),w(88+n*3,2,121.09,.1,1.32,.08,Ze),w(88+n*3,2,121.09,1.52,.1,.08,Ze);for(let n=0;n<12;n++)w(88,3.7+n*.16,125,10,.16,7-n*.56,Ze);Un.push([88,125,5.7,4.5,6.5]);w(88,1.38,121.26,1.65,2.76,.22,4203545);w(88.56,1.26,121.12,.12,.12,.14,16764525);w(88,.09,120.66,3,.18,1.58,Ze);w(91.4,5.51,125,.78,2.17,.9,pt);Xt(Ht,"JAGDHÜTTE",88,3,121,4.2,.78,G,"#164937");Xt(Ht,"JAGDHÜTTE",45,2,116,6,1.1,-G/2);for(const[n,t]of[[45,116],[20,23]])w(n,1,t,.16,2,.16,Ze);function s0(n,t,e,i){const s=re(n,t);w(n,s+.51,t,i?.22:e,1.1,i?e:.22,pt),w(n,s+1.09,t,i?.28:e,.13,i?e:.28,oe),w(n,s+.67,t,i?.3:1.55,.28,i?1.55:.3,rt)}for(const n of[Bn.west,Bn.east])for(let t=Bn.north;t<Bn.south;t+=5)s0(n===Bn.west&&t>=-413&&t<-128?-505:n,t+2.5,5,!0);for(const n of[Bn.north,Bn.south])for(let t=Bn.west;t<Bn.east;t+=5)s0(t+2.5,n,5,!1);for(const n of[-413,-128])for(let t=-505;t<Bn.west;t+=5)s0(t+2.5,n,5,!1);function jl(n,t,e,i=!1){for(let s=-e/2;s<=e/2;s+=2)w(n+(i?0:s),8.94,t+(i?s:0),.16,1.08,.16,pt);for(const s of[.3,1.06])w(n,8.4+s,t,i?.18:e,.16,i?e:.18,oe)}jl(-15,-4.5,15,!0);jl(15,0,24,!0);jl(0,12,30);jl(0,-12,30);const dr=2280424,Ei=15157046,Kl=1476477,Jl=5.6,Ql=9,r0=Math.atan(Jl/Ql);w(-5.5,13.83,0,19,.34,24,pt);for(const n of[-1,1]){w(9.5,13.83,n*8.25,11,.34,7.5,pt),n>0?w(n*14.8,14,0,.32,11.2,24,4216422):(w(-14.8,14,-4.5,.32,11.2,15,4216422),w(-14.8,16.8,7,.32,5.6,10,4216422));for(const t of[-11.8,-5,n>0?5:3,11.8])w(n*14.5,14,t,.52,11.2,.52,1780793);for(const t of[n>0?8.7:14,14.3,19.5])w(n*15,t,0,.25,.32,24,oe);for(const t of[-7,0,7])for(const e of[-9,-2,9])(t||e!==-2)&&w(e,19.32,t,5,.09,.36,rt),(e<0||t!==0)&&w(e,13.57,t,5,.09,.36,rt);w(0,14.53,n*11.9,30,1.06,.22,pt),w(0,15.08,n*11.9,30,.1,.24,oe),w(0,19.1,n*11.9,30,1,.42,pt),Xt(Ht,"02  /  SERVICE",0,19.1,n*12.14,10,1.22,n<0?G:0),Xt(Ht,"01  /  WASCHHALLE",0,13.33,n*12.14,10,1.22,n<0?G:0)}ll(-7.65,19.8,0);ll(7.65,19.8,0);for(const n of[-1,1])w(n*9.625,19.6,0,11.25,.4,24.5,pt),w(0,19.6,n*8.375,8,.4,7.75,pt),w(n*4,17.42,0,.14,.83,Math.hypot(9,5.8),oe).rotation.x=-Math.atan2(5.8,9),w(n*4,20.23,0,.16,.86,9,pt),w(n*4,20.7,0,.2,.1,9,dr);w(0,16.71,0,8,.32,Math.hypot(9,5.8),5400188).rotation.x=-Math.atan2(5.8,9);w(0,20.25,-4.5,8,.9,.16,oe);Xt(Ht,"↑  AUTO-SHOW",0,18.55,-4.68,7,1.1,G);for(let n=-3;n<=3;n+=2)for(const t of[-1,1])w(.65*t,16.94+n*5.8/9,n,1.6,.035,.23,16764980).rotation.set(-Math.atan2(5.8,9),t*.46,0);w(13.45,13.83,0,3.1,.34,9,pt);w(8,11.04,0,8,.32,Math.hypot(Ql,Jl),6518918).rotation.x=r0;for(const n of[4,12])w(n,11.2,0,.18,5.6,9,pt),w(n,11.9,0,.2,.22,Math.hypot(Ql,Jl),oe).rotation.x=r0,w(n,14.56,0,.19,1.12,9,pt),w(n,15.15,0,.22,.11,9,oe);w(8,14.55,4.5,8,1.1,.22,pt);Xt(Ht,"↑  SERVICE",8,13.35,4.74,7.5,1.2);Xt(Ht,"↓  WÄSCHE",8,18.3,-4.55,7,1,G);for(let n=-3;n<=3;n++)for(const t of[6.6,9.4])w(t,11.24-n*Jl/Ql,n,.25,.05,.79,rt).rotation.x=r0;Xt(Ht,"←  ZUM SERVICE",-7.5,11.38,11.65,7,1.12,G);Xt(Ht,"WERKSTATT  ←",8,16.75,-11.65,7,1.12);Xt(Ht,"ZUR AUSFAHRT  →",8,11.38,11.65,7,1.12,G);for(const n of[-7.5,8])for(const t of[-1,1])w(n+t*3,10.05,11.77,.12,3.3,.12,pt);for(const n of[-1,1])w(8+n*3,15.4,-11.77,.12,2.8,.12,pt);const E1=[],io=new fn(.5,.5,1,20);for(const n of[-1,1]){for(const e of[-3,3])w(-7.5+n*3.1,10.55,e,.46,4.3,.55,dr),w(-7.5,12.67,e,6.65,.45,.6,dr),Xt(Ht,"WASCHEN",-7.5,12.65,e+n*.34,5,.83,n<0?G:0,"#075266");w(-7.5+n*2.7,8.48,0,.15,.16,7,rt);const t=new ee;qt.add(t),E1.push(t),t.position.set(-7.5+n*2.34,10.32,0);for(let e=0;e<14;e++){const i=-1.52+e*.235;U(t,0,i,0,1.42,.235,1.42,e%2?dr:1465506,io);for(let s=0;s<6;s++){const r=s*G/3+e*.26;U(t,Math.sin(r)*.74,i,Math.cos(r)*.74,.22,.21,.38,e%3?5499133:rt).rotation.y=r}}He(t)}const lr=new ee;qt.add(lr);lr.visible=!1;const w1=new ja(.5,0),o0=new Vi(w1,new dn({color:15138047}),90),hl=new Vi(w1,new dn({color:4377343}),110);o0.frustumCulled=hl.frustumCulled=!1;lr.add(o0,hl);const Fc=new Ke;function My(n,t,e=!1){if(lr.visible=t,!!t){lr.rotation.y=e?G/2:0,e?lr.position.set(-350,-8.4,-261.5):lr.position.set(0,0,0),E1.forEach((i,s)=>i.rotation.y=(s?1:-1)*n*6);for(const i of[o0,hl]){for(let s=0;s<i.count;s++){const r=i===hl,o=(s*.618+n*(r?1.45:.66))%1,a=s%2?1:-1,c=s*19.7,l=.12+.14*Math.abs(Math.sin(c));Fc.position.set(-7.5+a*(r?2.65-o*1.5:1.91+.48*Math.sin(c)),r?12.32-3.85*o:8.6+.77*Math.sin(G*o),(r?2.88:3.26)*Math.cos(s*3.7)),Fc.scale.set(r?.067:l,r?.41:l,r?.067:l),Fc.updateMatrix(),i.setMatrixAt(s,Fc.matrix)}i.instanceMatrix.needsUpdate=!0}}}for(const n of[-1,1]){const t=-8+n*3.1;w(t,16,0,.52,4,.72,oe),w(t,14.24,0,1,.48,1.22,pt),w(t,15.7,.39,.27,.54,.11,Rt),w(t,15.79,.46,.12,.12,.06,5635970),w(-8+n*1.4,14.08,0,1.12,.16,6.4,15225386);for(let e=-3;e<=3;e++)w(-8+n*1.4,14.17,e,.92,.035,.16,3423044);w(-8,18.27,n*2.4,6.6,.94,.18,pt),Xt(Ht,"HEBEBÜHNE",-8,18.27,2.52*n,6,.84,n<0?G:0)}w(-13.65,14.75,0,1.5,1.5,10,Ei);w(-13.65,15.56,0,1.8,.16,10.4,12635090);w(-14.35,17,0,.18,2.55,10,1648691);for(let n=-4;n<=4;n++){for(let t=0;t<3;t++)w(-12.86,14.34+.42*t,n,.1,.1,.73,rt);w(-14.14,17,n,.14,1.35,.14,12045786),w(-14.14,16.37,n,.18,.54,.24,n%2?Ei:oe),n%2?w(-14.11,17.64,n,.27,.27,.68,9742779):w(-14.11,17.65,n,.42,.42,.14,rt,new Vn(.5,.15,5,10)).rotation.y=G/2}for(const n of[56,66]){const t=n===66,e=t?Kl:2651821;w(n,.04,0,10,.08,12,t?12704726:11244405);for(const i of[-1,1]){Se(n+i*4.8,0,.3,11.8,4.25,t?15789786:Ze),w(n,4.27,3*i,10.4,.28,6.28,9322800).rotation.x=i*.14,Xt(Ht,t?"TIERARZT":"PFLEGEPLATZ",n,3.54,i*6.32,7,.83,i<0?G:0,t?"#10665b":"#294e68"),w(n+i*3.95,.65,0,1.22,1.3,6.4,e),w(n+i*3.95,1.35,0,1.39,.14,6.6,Os);for(let s=-2;s<=2;s++){w(n+i*3.29,.78,s,.07,.07,.68,rt);const r=n+i*3.94;U(Ht,r,1.65,s,.31,.48,.31,s%2?rt:e,io),U(Ht,r,1.94,s,.18,.14,.18,s%2?e:rt,io)}}if(t){for(const i of[-1,1])w(n+3.99,2.55,i*6,.42,1.56,.14,Ei),w(n+3.99,2.55,i*6,1.56,.42,.14,Ei);w(n-4.5,2.75,0,.21,1.7,2.9,Rt);for(let i=0;i<13;i++)w(n-4.37,2.7+.26*Math.sin(i*1.7),-1.2+i*.2,.04,.08,.23,7864233).rotation.x=.93*Math.cos(i*1.7);for(let i=0;i<4;i++)U(Ht,n+3.92,1.56+i*.28,2.65,.59,.27,.59,rt,io)}else{for(const i of[-1,1]){U(Ht,n+i*3.65,.44,4,.92,.88,.92,3235462,io),U(Ht,n+i*3.65,.89,4,.83,.03,.83,5293564,io);for(let s=0;s<4;s++){w(n+i*4.45,2.66,s-1.6,.17,1.05,.17,Os),w(n+i*4.32,2.15,s-1.6,.33,.31,.71,oe);for(let r=0;r<6;r++)w(n+i*4.05,2.1,s-1.9+r*.11,.29,.26,.055,5452840)}}for(let i=0;i<4;i++)w(n-3.9,1.51+i*.17,2.68,.88,.16,.68,i%2?rt:dr);U(Ht,n+4.43,2.6,3.83,1.3,1.3,.22,2538907,new Vn(.5,.088,7,22)).rotation.y=G/2}}for(let n=0;n<90;n++){const t=105+Ae()*117,e=17+Ae()*58;$l(t,e)||gs(t,e)}for(let n=0;n<4;n++){const t=29+n*6;w(t,4.5,-16,6.1,.3,7,7942953),Se(t,-19,.3,.3,4.5,Ze),Se(t-3,-16,.25,6,1.5,Ze)}Se(-25,-331,28,14,7,2435622);w(-25,6,-322,29,.45,5,Rt);for(let n=-14;n<=14;n++)w(-25+n,3.2,-323.9,.11,6.4,.21,4344384);for(const n of[-39,-28,-22,-11])w(n,3,-321,.5,6,.5,pt);Xt(Ht,"WKST   /   WÄCHTERKASTE",-25,5.25,-320,15,1.4,0,"#191f19");for(const[n,t]of[2,3,5,1,7,8,10].entries()){const e=-37+n*4,i=new a1().load("./"+t+".webp");i.colorSpace=hn;const s=new ue(new ni(3.35,3.35),new dn({map:i,transparent:!0}));s.position.set(e,2.52,-321.8),Ht.add(s),w(e,.52,-322,3.6,.98,2,pt),w(e,4.43,-322,3.2,.08,.28,rt)}for(const n of[-33,-17]){const t=new ue(new ni(10.7,4.4),new o1({color:12381439,transparent:!0,opacity:.13,depthWrite:!1}));t.position.set(n,2.3,-320.65),Ht.add(t)}Un.push([-25,-322,14,1.5,7]);for(let n=0;n<750;n++){const t=234+Ae()*218,e=28+Ae()*408;if(Ka(t,e)<8)continue;const i=re(t,e);if(i<29)gs(t,e);else{const s=2+Ae()*7;w(t,i,e,s,s*1.35,s,6911610,un).rotation.y=n,Un.push([t,e,s*.38,s*.38,i+s*.7])}}function Wi(n,t,e="",i=0){const s=re(n,t);w(n,s+1,t,.2,2,.2,Ze),w(n,s+1.65,t,.24,.34,.24,rt),w(n,s+1.65,t,.25,.16,.25,Ei),e&&Xt(Ht,e,n,s+2.35,t,5.4,.95,i,"#154f44")}for(let n=65;n<350;n+=16)Wi(n,Na(n)-4.5),Wi(n,Yl(n)+4.5);for(let n=249;n<532;n+=17)Wi(e0(n)+4.6,n);for(let n=-G/2;n<G/2;n+=.23){const t=(Na(350)+235)/2;Wi(350+(240-t)*Math.cos(n),t+(240-t)*Math.sin(n))}Wi(98,Na(98)+4.8,"BERGPASS ↑",-G/2);Wi(143,Yl(143)+5,"← SEE   •   STALL ↑",G/2);Wi(42,Yl(42)+5,"STALL →",G/2);Wi(151,244,"SEE ↑",G);Wi(420,175,"GIPFELWEG",G);for(let n=0;n<130;n++){const t=-208+Ae()*184,e=163+Ae()*357;ms(t,e)>15&&!Zl.some(([i,s,r,o])=>Math.hypot((t-i)/r,(e-s)/o)<1.4)&&gs(t,e)}for(let n=0;n<400;n++){const t=Ae()*2*G,e=zs(t)+8+Ae()*38,i=140+e*Math.sin(t),s=706+e*Math.cos(t);ms(i,s)<13||s>893||s<590&&Math.abs(i-140)<88||gs(i,s)}for(const n of[3,11]){for(let t=-39;t<=-15;t+=3)w(t,(t+39)*.35+.53,n,.15,1.06,.15,pt);for(const t of[.3,1])w(-27,4.2+t,n,25.44,.15,.16,oe).rotation.z=Math.atan(.35)}w(-27,4.04,7,25.44,.32,8,pt).rotation.z=Math.atan(.35);Xt(Ht,"WÄSCHE ↑",-38,5.7,7,7,1,-G/2);const th=document.createElement("canvas");th.width=2048;th.height=320;const en=th.getContext("2d");en.lineJoin="round";const a0=new Path2D("M 25 40 Q240 130 390 42 L2000 24 L1890 255 L455 302 Q300 302 68 189 L304 210 Q167 177 25 40 Z");en.lineWidth=25;en.strokeStyle="#13182f";en.stroke(a0);en.fillStyle="#ce2535";en.fill(a0);en.lineWidth=9;en.strokeStyle="#ff9f20";en.stroke(a0);en.fillStyle="#ffbf23";en.fill(new Path2D("M140 90 Q290 160 500 81 L390 153 L460 240 L188 154 L324 174Z"));en.transform(1,-.018,-.22,1,0,0);en.font="1000 193px Arial, sans-serif";en.textAlign="center";const Ja=en.createLinearGradient(0,100,0,255);Ja.addColorStop(0,"#fffde3");Ja.addColorStop(.51,"#fff19c");Ja.addColorStop(.52,"#ffbf1e");Ja.addColorStop(1,"#ff832a");for(let n=12;n>=0;n-=3)en.lineWidth=19,en.strokeStyle="#351740",en.strokeText("ULTIMATIVE GARAGE",1194,245+n,1420),en.fillStyle=n?"#8b2c33":Ja,en.fillText("ULTIMATIVE GARAGE",1194,245+n,1420);const c0=new Cr(th);c0.colorSpace=hn;c0.anisotropy=4;for(const n of[-1,1]){const t=new ue(new ni(29,4.35),new dn({map:c0,alphaTest:.35}));t.position.set(0,20.4,n*18.87),t.rotation.y=n>0?0:G,Ht.add(t),w(0,20.4,n*18.4,22,2.3,.46,pt)}Un.push([-75,-198.5,1.2,2.4,3],...Array.from({length:6},(n,t)=>[451,-441+t*12,2.4,1.15,1.4]),[448,-429,.7,1.4,3],[455,-411,.55,36,5]);for(const n of[-1,1]){w(0,19.6,n*13.7,30.5,.4,2.9,pt);for(const[t,e]of[[13.52,20.25],[16.65,22.7]])w(0,(e+19.36)/2,n*t,23,e-19.36,3.2,Rt),w(0,e-.09,n*(t-1.62),23,.15,.06,dr);w(n*13.34,20,0,4,.45,24,Rt),w(n*11.32,20.12,0,.06,.18,24,oe)}const $c=16205736,Bs=2549471;for(const[n,t,e,i,s]of b1){Se(n,t,27,15,s,i),mu(n,t,s,13.5,7.5);for(let r=8;r<s;r+=3)w(n,r,t,27.34,1.84,15.4,je),w(n,r+.96,t,27.6,.15,15.55,n===-25?Bs:rt);for(let r=-1;r<=1;r++){w(n+r*8,2.72,t+7.61,7.36,5.44,.18,pt);for(let o=0;o<5;o++)w(n+r*8,.68+o,t+7.73,6.87,.78,.12,r===0?je:7506074)}if(Xt(Ht,e,n,6.5,t+7.95,21,1.96),i===$c)for(const r of[-1,1])w(n+8*r,3,t+7.93,2.3,3.8,.26,$c),w(n+8*r,4,t+7.93,4.1,1.3,.28,$c)}for(const n of[-1,1]){const t=new $a(Array.from({length:42},(e,i)=>new D(-25+n*(10+2*Math.cos(i*.52)),6+i,-400+1.2*Math.sin(i*.52))));qt.add(new ue(new Vl(t,92,.64,9),new vn({color:Bs,emissive:549988}))),w(-25+6*n,47,-410,.32,10,.32,pt),w(-25+6*n,52,-410,2,2,2,Bs,un)}const fl=new ee;qt.add(fl);const yy=new Ti(.5,16,12);function Be(n,t,e,i,s,r,o,a){return U(n,t,e,i,s,r,o,a,yy)}function vr(n,t,e,i=fl){const s=new ee;return i.add(s),s.position.set(n,t,e),s}const yi=vr(-25,48,-406);yi.rotation.x=.32;Be(yi,0,0,0,10,10,8,16759938);Be(yi,0,-1,4,2,1.45,1.36,16291673);Be(yi,0,-2.16,3.55,3.55,1.12,.51,Rt);Be(yi,0,-2,3.78,2.77,.5,.21,rt);U(yi,0,.62,3.8,2,.61,.8,pt);const ai=vr(-25,18,-400),pa=4404577,ma=9532308;Be(ai,0,0,0,4.2,4.6,2.6,pa);Be(ai,0,-.17,1,3.1,3.1,1.2,ma);Be(ai,0,1.85,.54,3.18,3.25,2.64,pa);Be(ai,0,1.42,1.82,2.33,1.43,1.14,ma);const T1=[],Fa=vr(-32,18,-400);Be(Fa,0,-.62,0,3.25,3,2.7,16021526);Be(Fa,0,.69,.28,2.4,2.34,2.6,16758072);const A1=[],R1=vr(-18,20,-400),C1=Array.from({length:23},(n,t)=>{const e=vr(0,-t*.49,0,R1),i=t===0?2.36:1.55-t*.058;return Be(e,0,0,0,i,t===0?2.12:.96,i,t%4?1292930:12184888),e});for(const n of[-1,1]){const t=n*2.15;Be(yi,t,.65,3.66,4.72,4.32,1.57,pt),Be(yi,t,.65,4.15,3.92,3.47,1.04,Bs),Be(yi,t-.55,1.38,4.59,1.46,.56,.25,rt).rotation.z=.62;for(let i=0;i<5;i++)U(yi,n*(.66+i*1.14),4.31-i*.49,0,2.7,6,3.7,rt,new Xn(.5,1,7)).rotation.z=-n*(.11+.28*i);Be(ai,n*1.5,2,.49,.79,.93,.6,ma),Be(ai,n*.62,2.32,1.71,.76,.72,.44,rt),Be(ai,n*.56,2.31,1.91,.37,.45,.18,Rt),Be(ai,n*.33,1.53,2.35,.27,.19,.12,Rt),Be(ai,n*.96,-2,0,1.48,1.88,1.68,pa),Be(ai,n*1.13,-2.83,.21,1.55,.88,1.52,ma);const e=vr(n*1.45,.78,0,ai);T1.push(e),Be(e,n*.66,.63,0,1.96,2.76,1.83,pa).rotation.z=-n*.59,Be(e,n*1.32,2.04,-.35,1.42,2.26,1.53,pa),Be(e,n*1.32,3.35,-.65,1.45,1.48,1.39,ma);for(const i of[Fa,C1[0]])Be(i,n*.54,.53,1.16,.94,1,.65,rt),Be(i,n*.51,.51,1.46,.45,.53,.27,Rt);for(let i=0;i<4;i++){const s=vr(n,1-i*.77,0,Fa);A1.push(s),U(s,n*.74,.33,0,1.72,.28,.31,Rt).rotation.z=n*.42,U(s,n*1.82,.31,-.18,1.19,.28,.35,16683564).rotation.z=-n*.57}}He(yi);function Sy(n,t){fl.visible=Math.hypot(t.x+25,t.z+410)<230,fl.visible&&(Fa.position.y=24+11*Math.sin(n*.38),A1.forEach((e,i)=>e.rotation.z=.31*Math.sin(n*5+i*2)),ai.position.y=24+12*Math.sin(n*.29+2)+.18*Math.cos(6*n),T1.forEach((e,i)=>e.rotation.z=(i?1:-1)*.48+.65*Math.sin(3*n)),R1.position.y=30+9*Math.sin(n*.37+4),C1.forEach((e,i)=>{e.position.x=1.08*Math.sin(2.4*n-i*.38),e.rotation.z=-.52*Math.cos(2.4*n-i*.38)}))}for(const[n,t]of zo){w(n,.008,t,34,.016,24,6581882);for(const e of[-1,1]){gs(n+e*13,t-8);for(let i=0;i<4;i++)w(n+e*(6+i*3),.028,t+5,.12,.02,6,rt)}Se(n,t,8,4,3.65,16754233),w(n,2,t+2.06,6.9,2.5,.18,pt),w(n,1.24,t+2.45,7.6,.24,1.2,rt);for(let e=-4;e<=4;e++)w(n+e,3.52,t+1.5,1,.29,3.6,e%2?Ei:rt).rotation.x=.15;Xt(Ht,"POMMES • BURGER",n,4.26,t+2,8,1.21);for(let e=-2;e<=2;e++)w(n+e,1.56,t+2.42,.51,.36,.53,16765532,un),w(n+e,1.57,t+2.42,.54,.11,.58,Ei)}function P1(n,t){w(n,1.18,t,.61,.8,.42,Kl),w(n,1.85,t,.52,.56,.52,16760195),w(n,2.16,t,.63,.16,.71,Ei);for(const e of[-1,1])w(n+.13*e,1.88,t+.27,.06,.07,.05,Rt),w(n+.36*e,1.28,t+.18,.19,.53,.2,16760195)}zo.forEach(([n,t])=>P1(n,t+2.08));const za=new ee;qt.add(za);const L1=new o1({color:4775679,transparent:!0,opacity:.18,depthWrite:!1,side:On}),D1=[];for(const n of[-1,1]){Se(120+n*3.1,535,.15,18,6,2126491).material=L1,Se(120+n*9,535,.36,18,8,1134193),w(120+n*6,.15,535,5.8,.28,18,13741686);for(let t=0;t<40;t++){const e=120+n*(4+Ae()*4),i=527+Ae()*16;w(e,.42,i,1.4,.9,1.2,3764588,un),w(e,1.1,i,.23,1.3+Ae()*2,.18,[4241046,9688677,16154993][t%3]).rotation.z=Ae()-.5}for(let t=0;t<8;t++)w(120+n*3,3,527+t*2.4,.18,6,.22,pt)}for(const n of[526,544]){for(const t of[-1,1])Se(120+t*6,n,6,.28,8,1141897);w(120,7,n,6,2,.34,pt),Xt(Ht,"AQUARIUM",120,5.4,n+(n===526?-.25:.25),11,1.55,n===526?G:0)}w(120,8,535,18,.3,18,1197672);w(120,5.98,535,6,.1,18,Bs).material=L1;for(let n=0;n<8;n++)w(120,5.85,527+n*2.4,6,.12,.17,Bs),w(120,.02,527+n*2.4,5.94,.04,2.34,8829380);for(let n=0;n<80;n++){const t=new ee,e=[oe,Bs,$c,16772198,6396412][n%5];if(za.add(t),D1.push(t),n%7===0){U(t,0,0,0,.92,.6,.92,e,new Ti(.5,12,8,0,2*G,0,G/2));for(let i=-2;i<=2;i++)U(t,i*.14,-.38,0,.045,.84,.06,e)}else{U(t,0,0,0,.37,.52,1.09,e,un),U(t,0,0,-.52,.16,.54,.38,e,un);for(const i of[-1,1])U(t,i*.12,.07,.29,.098,.1,.1,Rt,un)}He(t)}const ul=new Vi(new Ti(.055,6,4),new dn({color:12779519}),110);za.add(ul);ul.frustumCulled=!1;const by=new me;function I1(n,t){if(Sy(n,t),za.visible=Math.hypot(t.x-120,t.z-535)<95,!!za.visible){D1.forEach((e,i)=>{const s=n*(.26+i%4*.048)+i*2.39,r=i%6===1;e.position.set(r?6*Math.sin(s):(i%2?1:-1)*(5.9+1.52*Math.cos(s)),r?6.99:3.3+1.33*Math.sin(i+n*.64),r?5*Math.cos(s):6.91*Math.sin(s)),e.position.x+=120,e.position.z+=535,e.rotation.y=r?s+G/2:Math.atan2((i%2?-1:1)*1.52*Math.sin(s),6.91*Math.cos(s)),i%7===0&&(e.scale.y=.94+.15*Math.sin(n*3+i))});for(let e=0;e<110;e++)ul.setMatrixAt(e,by.makeTranslation(120+(e%2?1:-1)*(3.58+e%5),.55+(n*.92+e*.29)%6.68,527+e*13%16));ul.instanceMatrix.needsUpdate=!0}}for(const n of[-1,1]){Se(146+n*5,529,.25,9,4.5,Ze),Se(146+n*3.6,533.5,2.8,.28,4.5,Ze);for(let t=0;t<3;t++){w(146+n*4.5,1+t,529,1,.16,6,Os);for(let e=0;e<5;e++)w(146+n*4.4,1.36+t,527+e,.56,.55,.48,e%2?oe:Kl)}}Se(146,524.5,10,.3,4.5,Ze);w(146,4.6,529,11,.4,10,Kl);Se(146,527.8,5,1.2,1.26,Ze);P1(146,526.8);Xt(Ht,"SEE-SHOP",146,3.74,533.8,8,1.32);for(const n of[-1,1])for(let t=546;t<=565;t+=4)w(140+n*1.93,.44,t,.25,.9,.25,Ze);for(let n=0;n<44;n++)w(140,.21,544+n*.49,4,.28,.46,n%2?11036224:12815451);for(const n of[545,563])w(138,1,n,1.1,1.1,.22,oe,new Vn(.45,.095,8,20));Wi(143,545,"BOOT ↑",G);for(let n=0;n<6;n++){const t=153+n*8,e=538+n*1.1;w(t,1.28,e,.12,2.56,.12,Ze),w(t,2.64,e,4.4,1.12,4.4,n%2?oe:dr,new Xn(.5,1,10)),w(t,.08,e+2,1.5,.1,3,n%2?rt:16756797)}const l0=new vn({color:6698781,roughness:.19,metalness:.18}),U1={value:0};function Ey(n){U1.value=n}l0.onBeforeCompile=n=>{n.uniforms.mudTime=U1,n.vertexShader=`varying vec2 clay;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
clay=position.xz;`),n.fragmentShader=`varying vec2 clay; uniform float mudTime;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float drift=sin(clay.x*2.7+sin(clay.y*2.2)+mudTime*.65);
 float streak=sin(clay.y*13.+drift+mudTime)+sin(clay.y*8.-clay.x*2.-mudTime*.7);
 float shine=smoothstep(1.69,2.,streak);
 diffuseColor.rgb*=.88+.12*drift+.08*streak;
 diffuseColor.rgb+=vec3(.18,.13,.09)*shine;`)};const wy=new vn({color:4269849,roughness:.73}),N1=new vn({color:3575196,roughness:.18,metalness:.29});N1.onBeforeCompile=l0.onBeforeCompile;for(const[n,t,e,i]of x1)for(const[s,r]of[[1.14,wy],[1,_1(n,t)?N1:l0]]){const o=new $u(1e-4,s,48,9).rotateX(-G/2),a=o.attributes.position;for(let l=0;l<a.count;l++){const h=a.getX(l),f=a.getZ(l),d=cl(Math.atan2(f,h),n),u=n+e*d*h,g=t+i*d*f;a.setXYZ(l,u,n0(u,g)+(s===1?.06:.018),g)}o.computeVertexNormals();const c=new ue(o,r);c.receiveShadow=!0,qt.add(c)}function Ty(n,t,e){if(xr(n,t)>.02)return;const i=.42+1.04*Ae(),s=i*(.48+.38*Ae()),r=w(n,re(n,t)-.06,t,i*2,s*2.2,i*1.78,[7954763,6575953,9797997,5786690][e%4],un);r.rotation.y=e*1.82,ql.push([n,t,.35*i,.32*i,s,1,0])}for(let n=0;n<236;n++){const[t,e]=us.route(n*us.lap/236,6*Math.sin(n*2.14));Math.abs(t)<8&&e<82||Ty(t,e,n)}for(const[n,t]of[[-9,-6],[0,-10],[9,-6],[-10,4],[10,4]])Un.push([13+n,316+t,1.84,1.84,3.25]);Un.push([13,316,1.35,1.35,2],[18,315,1,.6,1.5],[8,314,.5,.5,1.3]);for(const[n,t,e,i]of Zl){for(let s=0;s<20;s++){const r=s*2.4,o=cl(r,n)*1.13,a=n+e*o*Math.cos(r),c=t+i*o*Math.sin(r);w(a,.07,c,.47,.29,.45,7427653,un);for(let l=-1;l<=1;l++)w(a+l*.12,.3,c-.22,.056,.67+.22*Math.sin(s),.068,7504179).rotation.z=l*.34}for(const s of[-1,1])for(let r=0;r<22;r++){const o=t-i-12+r*.8,a=n+s*1.35+1.6*Math.sin(r*.14);xr(a,o)>.04||(w(a,n0(a,o)+.058,o,.54,.04,.91,r%3?5716004:7357996).rotation.y=.26*Math.cos(r*.14))}}const Ay=(n,t)=>n>248&&n<408&&t<-100&&t>-600&&!(n>380&&t>-418&&t<-295)&&Co.samples.every(e=>(e.x-n)**2+(e.z-t)**2>21**2),Ry=new Vn(.44,.16,6,12).rotateX(G/2);for(let n=0;n<260;n++){const t=247+Ae()*164,e=-600+Ae()*498;if(Ay(t,e))if(n%4===0)gs(t,e);else if(n%11===0){for(let i=0;i<6;i++)for(let s=0;s<3;s++)w(t+i-2.5,.18+.33*s,e,1,1,1,i%2?Rt:Ei,Ry);w(t,3,e,.1,6,.1,rt),w(t+1.3,5.2,e,2.6,1.3,.12,Ei),w(t+1.6,1,e+1,.63,.94,.46,oe),w(t+1.6,1.7,e+1,.52,.52,.52,rt,un);for(const i of[-1,1])w(t+1.6+i*.17,.32,e+1,.2,.65,.26,pt)}else for(let i=0;i<15;i++){const s=t+Ae()*5-2.5,r=e+Ae()*4-2;w(s,.26,r,.08,.51,.08,3564080),w(s,.57,r,.33,.32,.32,[rt,16763443,15355252][i%3],un)}}for(const[n,t,e,i,s]of[[400,-355,6,44,12],[235,-384,4,16,9],[235,-174,4,16,9],[331,-623,22,4,11]])Un.push([n,t,e,i,s]);w(-373,-.12,-270.5,266,.24,285,8557652);w(-240,.022,-270,80,.035,18,4345430);for(const n of[-1,1])w(-240,.054,-270+n*8,80,.018,.17,rt);for(let n=-208;n>=-265;n-=8)w(n,.055,-270,4,.02,.22,rt);function Cy(){const n=Ht.children.length,t=5334343,e=2635577,i=9542031,s=16762169;w(0,.01,-100,210,.02,200,7504209),w(0,.027,-48,18,.024,168,4345430),w(-25,.028,-73,82,.03,115,7963016),w(17,.028,-62,80,.031,46,7963016);const r=(h,f,d,u,g)=>Un.push([f-275,-270-h,u/2,d/2,g]);function o(h,f,d,u=!1){r(h,f,u?.36:d,u?d:.36,3.8);const g=Math.ceil(d/5);for(let x=0;x<=g;x++){const p=d*(x/g-.5);w(h+(u?0:p),1.85,f+(u?p:0),.21,3.7,.21,e)}for(let x=0;x<10;x++)w(h,.31+x*.36,f,u?.09:d,x===0?.58:.063,u?d:.09,x===0?i:e);for(let x=0;x<d;x++)w(h+(u?0:x-d/2),1.9,f+(u?x-d/2:0),.045,3.1,.045,e)}o(0,-200,210);for(const h of[-1,1]){o(h*105,-100,200,!0),o(h*56.5,0,97),r(h*8,0,1,1,8),w(h*8,4,0,1,8,1,t);for(let f=0;f<4;f++)w(h*8,1+f*.7,0,1.04,.34,1.04,s);w(h*8,8.35,0,.48,.6,.48,oe),w(h*6,.06,-17,.16,.03,52,s)}w(0,7.36,0,17,2,1.15,e),Xt(Ht,"MILITÄRBASIS",0,7.36,.63,15,1.95,0,"#354830"),Xt(Ht,"AUSFAHRT",0,7.36,-.63,14,1.9,G),w(-14,1.6,-7,6,3.2,6,i),w(-14,2.4,-7,6.1,1.2,6.1,je),w(-14,3.4,-7,7,.4,7,t),r(-14,-7,6,6,3.6),w(12,5,-5,.15,10,.15,rt),[Rt,14231845,s].forEach((h,f)=>w(14,9.5-f*.8,-5,4,.8,.09,h));for(const[h,f]of[-53,-25,3].entries()){for(const u of[-1,1]){w(f+u*11,4,-142,.7,8,24,t),r(f+u*11,-142,.7,24,8),w(f+u*5.7,9,-142,11.9,.45,25,e).rotation.z=-u*.18;for(let g=0;g<7;g++)w(f+u*11,4,-153+g*3.7,1,8,.35,e);w(f+u*10,3.7,-130,1.7,7.4,.5,i)}w(f,4,-154,22,8,.65,t),r(f,-154,22,.65,8),w(f,7.6,-130,22,1.25,.7,t),w(f,.035,-142,22,.025,24,i),Xt(Ht,"HALLE 0"+(h+1),f,7.6,-142+12.39,8,1.22);for(let u=0;u<5;u++)w(f,6.85,-151+u*4,7,.12,.4,rt)}for(const[h,f]of[-32,-75,-118].entries()){const d=new fn(1,1,1,18,1,!1,0,G).rotateZ(G/2);w(-86,0,f,21,9,9,t,d),w(-86,2,f,19,4,16,i),r(-86,f,21,18,9),w(-75.48,2.2,f,.36,4.4,8,e);for(let u=0;u<6;u++)w(-75.24,.52+u*.64,f,.16,.08,7.9,pt);Xt(Ht,"B 0"+(h+1),-75.1,3.1,f,4,1.2,G/2)}for(const h of[-39,-27,-15]){for(const f of[-1,1])w(h+f*4,.065,-31,.16,.03,11,rt);w(h,.065,-36.5,8,.03,.16,rt);for(let f=0;f<6;f++)w(h-2.5+f,.18,-35.6,1,.28,.44,f%2?s:e)}for(const h of[-53,-25,3]){for(let f=0;f<6;f++)w(h,.067,-126+f*5,.18,.025,3,s);for(const f of[-1,1])w(h+f*8,.067,-130,1.3,.025,21,s)}for(const h of[-54,-92])for(let f=0;f<5;f++){const d=-62+f*2.35;r(d,h,2.25,5,2.24),w(d,1.13,h,2.25,2.2,5,f%2?t:10851431);for(const u of[-1,1])w(d+u*.91,1.13,h,.13,2.25,5.1,e)}for(const[h,f]of[[-16,!0],[-40,!1]]){const u=f?2807295:s;w(h,.055,-75,16,.035,20,4476754);for(const g of[-1,1]){w(h+g*4.4,.083,-75,.19,.02,20,u);for(const x of[-1,1]){w(h+g*7,3,-75+x*9,.34,6,.34,e),r(h+g*7,-75+x*9,.34,.34,6);for(let p=0;p<4;p++)w(h+g*7,.5+p*.55,-75+x*9,.37,.24,.37,u)}if(w(h,5.75,-75+g*9,14.4,1.42,.3,e),Xt(Ht,f?"WASCHZELT":"REPARATUR",h,5.75,-75+g*9.18,11,1.34,g<0?G:0,f?"#135474":"#744314"),w(h,4.97,-75+g*9,12,.1,.28,u),f){w(h+g*7,2.95,-75,.15,5.9,18,t),r(h+g*7,-75,.35,18,6),w(h+g*3.6,7,-75,7.65,.2,19,t).rotation.z=-g*.29;for(let p=-2;p<=2;p++)w(h+g*3.6,7.1,-75+p*4.55,7.66,.14,.16,3557165).rotation.z=-g*.29;w(h+g*2.7,4.58,-75,.17,.19,7,pt);for(let p=-3;p<=3;p++)w(h+g*2.7,4.39,-75+p,.29,.26,.23,u);w(h+g*3.9,.095,-75,.5,.04,13,Rt);for(let p=-15;p<=15;p++)w(h+g*3.9,.122,-75+p*.4,.5,.03,.12,pt);w(h+g*5.96,1.5,-78,1.65,3,2.8,2716815),r(h+g*5.96,-78,1.65,2.8,3);for(const p of[.36,2.6])w(h+g*5.96,p,-78,1.69,.2,2.86,pt);const x=new Vn(.8,.087,6,24).rotateY(G/2);for(let p=0;p<4;p++)w(h+g*(6.38-.16*p),1.6,-72,1,1,1,1481683,x);w(h+g*5.8,1.58,-75+3.83,.16,1.68,.16,1481683),w(h+g*5.8,2.58,-75+3.8,.26,.7,.25,Rt).rotation.x=.25,w(h+g*5.8,2.92,-75+3.92,.21,.23,.22,s)}else{w(h+g*5.6,2,-75,.68,4,.72,oe),w(h+g*4.8,.19,-75,2.3,.28,.8,pt),r(h+g*5.6,-75,.7,.8,4),w(h+g*1.53,.1,-75,1.15,.06,8,pt);for(let x=-4;x<=4;x++)w(h+g*1.53,.14,-75+x,1,.04,.16,s);w(h+g*6.45,.88,-71,1.6,1.76,4,11875625),r(h+g*6.45,-71,1.6,4,3.8);for(let x=0;x<4;x++)w(h+g*5.62,.38+x*.36,-71,.08,.08,3.5,rt);w(h+g*6.45,1.82,-71,1.8,.15,4.2,pt),w(h+g*7,2.9,-71,.2,2.15,4,e);for(let x=0;x<4;x++){const p=-72.3+x*.86;if(w(h+g*6.8,2.85,p,.14,1.04,.12,rt),x<2)for(const m of[-1,1])w(h+g*6.8,3.42,p+m*.15,.15,.38,.14,rt).rotation.x=m*.52;else x===2?w(h+g*6.8,3.43,p,.22,.28,.67,i):w(h+g*6.8,2.47,p,.24,.57,.24,oe)}for(let x=0;x<3;x++)w(h+g*6.25,.33+x*.64,-79,1,1,1,Rt,new Vn(.87,.31,7,20).rotateX(G/2));r(h+g*6.25,-79,2.3,2.3,2)}}}for(const[h,f,d]of[[0,0,3.5],[-2,3,1.6],[2,-3,1.9]])w(-16+h,.088,-75+f,d,.015,d*.74,4231086,new fn(1,1,1,24));const a=new fn(10,10,.055,48);w(30,0,-61,1,2,1,e,a),w(30,.09,-61,1,1,1,s,new Vn(8.7,.19,5,64).rotateX(G/2));for(const h of[-1,1]){w(30+h*2.7,.084,-61,1.3,.04,10,rt),w(72+h*12,.068,-100,.23,.04,174,rt);for(let f=0;f<18;f++)w(72+h*14,.24,-185+f*10,.42,.46,.42,Bs);for(let f=-4;f<=4;f++)w(72+f*2.4,.064,-100+h*80,1.24,.04,10,rt)}w(30,.084,-61,6,.04,1.36,rt),w(72,.025,-100,27,.05,178,3752529);for(let h=0;h<15;h++)w(72,.066,-170+10*h,.48,.03,5,rt);w(33,7,-118,7,14,7,i),w(33,14,-118,11,1,11,t),w(33,16,-118,9,3,9,je),w(33,18,-118,11,1,11,e),w(33,20,-118,.3,5,.3,rt),w(33,22.7,-118,.65,.65,.65,Ei),r(33,-118,10,10,23);const c=new Ar().setFromAxisAngle(new D(0,1,0),G/2),l=new D(-275,0,-270);for(const h of Ht.children.slice(n))h.position.applyQuaternion(c).add(l),h.quaternion.premultiply(c)}Cy();He(Ht);function F1(n){const t=new Map;for(const e of n){const[i,s,r,o]=e;for(let a=Math.floor((i-r-6)/16);a<=Math.floor((i+r+6)/16);a++)for(let c=Math.floor((s-o-6)/16);c<=Math.floor((s+o+6)/16);c++){const l=a*256+c;t.has(l)||t.set(l,[]),t.get(l).push(e)}}return(e,i)=>t.get(Math.floor(e/16)*256+Math.floor(i/16))||[]}const Py=F1(Un),z1=F1(ql),O1=new Wu(1,512).rotateX(-Math.PI/2),zc=O1.attributes.position;for(let n=1;n<zc.count;n++){const t=zc.getX(n),e=zc.getZ(n),i=zs(Math.atan2(t,e));zc.setXYZ(n,t*i,0,e*i)}const h0=new ue(O1,new fs({uniforms:{time:{value:0}},vertexShader:`varying vec2 p;varying float radius;varying vec3 eye;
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
 float skyBand=smoothstep(-.55,.65,ripple*.63+waves*.19);
 c=mix(c,mix(vec3(.29,.57,.88),vec3(.84,.92,1.),skyBand),.58*fresnel);
 c+=vec3(.9,.95,1.)*.23*smoothstep(2.42,2.95,glint)*smoothstep(.24,.91,rim);
 c+=vec3(.96,.81,.56)*pow(max(0.,dot(reflect(-viewDir,normalWave),normalize(vec3(-.6,.88,.44)))),140.);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));h0.position.set(os.x,.12,os.z);qt.add(h0);const In=new ee;qt.add(In);const En=new ee;In.add(En);const f0=16732701,eh=1060424,uo=16775132,Lr=new Hl;Lr.moveTo(-1,-2);Lr.lineTo(1,-2);Lr.lineTo(1,.75);Lr.quadraticCurveTo(.85,1.9,0,2.5);Lr.quadraticCurveTo(-.85,1.9,-1,.75);Lr.closePath();for(const[n,t,e]of[[-.17,.41,eh],[.24,.15,f0],[.39,.09,uo]]){const i=new Zu(Lr,{depth:t,bevelSize:.04,bevelThickness:.03,bevelSegments:2}).rotateX(Math.PI/2);U(En,0,n+t,0,1,1,1,e,i)}for(const n of[-1,1])U(En,n*.95,.58,-.54,.14,.26,3,uo),U(En,n*.87,.58,1.2,.13,.26,.78,uo).rotation.y=-n*.28,U(En,n*.54,.58,1.89,.13,.26,1.05,uo).rotation.y=-n*.74,U(En,n*.83,.81,.76,.14,.11,.21,n<0?65409:16720418);U(En,0,.68,-.08,1.29,.34,.65,eh);U(En,0,.95,-.43,1.32,.71,.18,f0);U(En,0,.72,.68,1.58,.44,.3,eh);U(En,0,1.08,.82,1.66,.44,.08,6667996).rotation.x=-.3;U(En,0,.55,-2.16,.63,1.08,.52,eh);U(En,0,.89,-2.16,.67,.12,.55,f0);He(En);const jn=new ee;In.add(jn);const Ly=new Za(.5);for(let n=0;n<32;n++)U(jn,0,0,0,.4,.06,.65,14680063,Ly);function B1(){In.position.set(145,.12,562),In.rotation.set(0,0,0),jn.visible=!1}function Dy(n,t,e,i=0,s=0){e?(qt.add(jn),jn.position.set(e.x,.16,e.z),jn.rotation.y=i,t=s):jn.parent!==In&&(In.add(jn),jn.position.set(0,0,0),jn.rotation.y=0),h0.material.uniforms.time.value=n,En.position.y=.033*Math.sin(n*2.7),En.rotation.z=.025*Math.sin(n*1.8),En.rotation.x=-t*.002,jn.visible=Math.abs(t)>2,jn.visible&&jn.children.forEach((r,o)=>{const a=(o/32+n*.84)%1;r.position.set((o%2?1:-1)*(.87+a*1.85+.14*Math.sin(o)),.035,-Math.sign(t)*(1.6+a*6)),r.scale.set(.74*(1-a),.07,1-a)})}function Iy(n,t,e){const i=In.position,s=i.x+Math.sin(n)*t*e,r=i.z+Math.cos(n)*t*e;return In.rotation.y=n,Pr(s,r)>-2.65||Math.abs(s-140)<4.65&&r<568?!1:(i.set(s,.12,r),!0)}const ls=new ee;qt.add(ls);const u0=33609,Mr=7405332,jc=473140,dl=new $a([[-11,3,-16],[-17,7,-15],[-19,13,-5],[-19,15,8],[-15,16,16],[0,15,20],[17,15,16],[19,16,1],[19,22,-16],[0,25,-23],[-18,24,-20],[-20,22,-4],[-19,22,12],[-13,23,19],[-6,24,20],[0,25,17]].map((n,t)=>new D(n[0],n[1]+Math.max(0,Math.min(11,(t-8)*3)),n[2]))),Uy=new ja(1,1),ga=new Xn(1,1,7),d0=new vn({color:Mr,emissive:5635840,emissiveIntensity:1.75});function mn(n,t,e,i,s,r,o,a,c=Uy){const l=U(n,t,e,i,s,r,o,a,c);return a===Mr&&(l.material=d0),l}for(let n=0;n<=106;n++){const t=n/106,e=dl.getPointAt(t),i=.21+1.62*we(t*4,0,1),s=new Ar().setFromUnitVectors(new D(0,0,1),dl.getTangentAt(t));if(mn(ls,e.x,e.y,e.z,i,i,i+1,n%3===0?2149177:u0).quaternion.copy(s),n%2===0){mn(ls,e.x,e.y+i*1.27,e.z,i*.54,i*1.78,i*.52,Mr,ga).quaternion.copy(s);for(const r of[-1,1]){const o=new D(r*i*.92,0,0).applyQuaternion(s).add(e);mn(ls,o.x,o.y,o.z,.23*i,.34*i,.85*i,Mr).quaternion.copy(s)}}}const Xe=new ee;Xe.position.set(0,36,18);Xe.rotation.x=.39;ls.add(Xe);mn(Xe,0,0,0,3.8,3.35,3.9,u0);mn(Xe,0,.13,3,3,1.45,3.24,2284359);mn(Xe,0,-1.23,2.7,2.8,.72,2.8,jc);const _s=new ee;_s.position.set(0,-1.62,0);Xe.add(_s);mn(_s,0,-.63,2.75,2.8,.66,3,Mr);mn(_s,0,-.24,2.92,2.29,.34,2.56,11018837);for(const n of[-1,1])for(let t=0;t<4;t++)mn(_s,n*(2.22-t*.17),.06,2.1+t*.84,.23,.95,.23,uo,ga);He(_s);for(const n of[-1,1]){mn(Xe,n*2.78,1.28,1.9,1.13,.91,1.1,jc),mn(Xe,n*2.79,1.29,2.32,.97,.68,1,Mr),mn(Xe,n*2.8,1.28,3.27,.14,.54,.11,jc),mn(Xe,n*2.52,2.1,1.87,1.75,.48,1.32,u0).rotation.z=n*.39,mn(Xe,n*1.39,.94,5.19,.47,.29,.49,jc),mn(Xe,n*3.1,3.4,-1.2,1.15,6,1.15,Mr,ga).rotation.set(-.72,0,-n*.44);for(let e=0;e<4;e++)mn(Xe,n*(2.5-.14*e),-.94,2+e*.93,.37,1.43,.37,uo,ga).rotation.x=Math.PI,mn(Xe,n*3.47,1-e*.89,-.48,.78,3.72,.88,2743376,ga).rotation.z=-n*1.16}He(Xe);He(ls);const nh=new l1(7470873,135,18);nh.position.set(0,32,17);ls.add(nh);function k1(n,t){ls.visible=t.lengthSq()<57600,nh.visible=t.lengthSq()<4225,!(yr>=0)&&(_s.rotation.x=0,Xe.rotation.x=.39+.045*Math.sin(n*1.3),Xe.rotation.y=.18*Math.sin(n*.72),d0.emissiveIntensity=1.6+.37*Math.sin(n*2))}const pl=document.createElement("canvas");pl.width=pl.height=64;const p0=pl.getContext("2d"),ih=p0.createRadialGradient(32,32,0,32,32,32);ih.addColorStop(0,"rgba(125,255,36,.66)");ih.addColorStop(.4,"rgba(65,255,12,.26)");ih.addColorStop(1,"rgba(45,255,0,0)");p0.fillStyle=ih;p0.fillRect(0,0,64,64);const H1=[];for(let n=8;n<107;n+=2){const t=dl.getPointAt(n/106);t.y+=2.75*we(n/26,0,1),H1.push(t)}ls.add(new Fg(new Qe().setFromPoints(H1),new $p({map:new Cr(pl),size:7,blending:nl,transparent:!0,depthWrite:!1})));const gu=new D(0,31.9,22.4),V1=new D,_a=new D,Ts=new ee;qt.add(Ts);const G1=new dn({color:12255043,transparent:!0,opacity:.8,depthWrite:!1});for(let n=0;n<2;n++){const t=new ue(new Vn(1.82,.043,6,40),G1);t.rotation.x=n*Math.PI/2,Ts.add(t)}Ts.visible=!1;let yr=-1;const Sn=Ue.smoothstep;function Ny(n){return n.distanceToSquared(gu)<5.4**2||n.distanceToSquared(Xe.position)<5.2**2}function W1(n){yr>=0&&n&&(n.scale.setScalar(1),n.rotation.z=0),yr=-1,Ts.visible=!1,_s.rotation.x=0}function ml(){return yr>=0}function Fy(n,t){yr=0,V1.copy(n),_a.copy(t)}function Jo(n){const t=dl.getPointAt(n),e=new D(t.x,0,t.z).normalize();return t.addScaledVector(e,2.85*Sn(n,0,.24)).add(new D(0,.27,0))}function zy(n,t){const e=yr+=n,i=t.position;Xe.rotation.y=0,Xe.rotation.x=.39-.18*Sn(e,0,.38)+.18*Sn(e,.72,1.05),_s.rotation.x=1.04*(Sn(e,0,.32)-Sn(e,.63,.89)),nh.visible=!0,d0.emissiveIntensity=1.9+.36*Math.sin(6*e);const s=1-.78*Sn(e,0,.69)+.78*Sn(e,8.48,9.52);t.scale.setScalar(s);const r=new D;if(e<.68)i.lerpVectors(V1,gu,Sn(e,0,.68)),r.copy(Xe.position);else if(e<1.17)i.lerpVectors(gu,Jo(1),Sn(e,.68,1.17)),r.copy(Jo(.99));else if(e<8.48){const c=(e-1.17)/7.31,l=1-c*(.52+.48*c);i.copy(Jo(l)),r.copy(Jo(Math.max(0,l-.012)))}else{const c=Sn(e,8.48,9.52);i.lerpVectors(Jo(0),_a,c),i.y+=1.55*Math.sin(c*Math.PI),r.copy(_a)}const a=Math.atan2(r.x-i.x,r.z-i.z)-t.rotation.y;return t.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-n*12)),t.rotation.z=.16*Math.sin(3*e)*Sn(e,1,1.6)*(1-Sn(e,8.18,8.65)),Ts.visible=e>.86&&e<9.5,Ts.position.copy(i),Ts.position.y+=s*1.35,Ts.rotation.set(e*1.7,e*2,0),G1.opacity=.76*(1-Sn(e,8.65,9.48)),e>=9.52?(i.copy(_a),t.rotation.set(0,Math.PI,0),W1(t),!0):!1}function Oy(n,t){const e=yr,i=new D(t.x,0,t.z).normalize(),s=1-Sn(e,.9,1.72);i.multiplyScalar(10+4*s),i.x+=7*s,i.y=5.8+3*Sn(e,7.6,8.8);const r=t.clone().add(i);r.lerp(_a.clone().add(new D(0,5,11)),Sn(e,8.65,9.52)),n.position.copy(r);const o=t.clone();o.y+=.75,o.lerp(Xe.position,.48*s),n.lookAt(o)}function By(n,t,e){return e?54:n*t<0?10+38*Math.min(1,Math.abs(t)/.7):t===0?5:0}function ky(n,t,e,i,s){return t&&e?n/19e3:n/(i?520:s?960:3800)/(t?4:1)}function sh(n){return'<svg aria-hidden="true" width="48" height="44" viewBox="0 0 52 48" style="vertical-align:middle" fill="none" stroke="#122039" stroke-width="2.4" stroke-linejoin="round">'+n+"</svg>"}const Hy=sh('<path d="M20 3h12M26 3v6M39 13l5-5" stroke="currentColor" stroke-width="4"/><circle cx="26" cy="27" r="19" fill="#ffb629"/><circle cx="26" cy="27" r="15" fill="white"/><path d="M26 15v12l9 5M14 27h3m18 0h3m-12 9v3" stroke-width="3"/>'),Vy=["#ff553c","#48cffa","#ffc139"].map(n=>sh('<path fill="'+n+'" d="M4 34Q0 6 24 5Q42 4 46 26L49 39H16L5 34Z"/><path fill="#213354" d="M19 18L44 16L47 28H27Z"/><path d="M26 21l15-1M8 28l7 3" stroke="white"/><circle cx="17" cy="20" r="4" fill="silver"/>')).join(""),Gy=sh('<path fill="#97dfff" d="M21 7h10l2 5 6-1 5 8-4 5 4 6-5 8-7-1-2 5h-9l-2-6-6 1-5-8 4-5-4-6 5-7 6 1Z"/><circle cx="26" cy="24" r="8" fill="#153252"/><path stroke="#ffb323" stroke-width="3" d="M3 21Q6 1 32 3L28 0M49 27Q44 47 20 45l5 2"/>');function Wy(n,t){return sh((n?'<path fill="#52dcec" d="M17 25h28v14H17z"/><path d="M23 27v12m7-12v12m7-12v12"/><rect x="12" y="16" width="36" height="11" rx="4" fill="#ffbd45"/><circle cx="39" cy="8" r="5" fill="white"/>':t?'<path fill="#cee7fa" d="M9 35L29 16Q27 3 39 4L34 11L40 17L48 11Q49 24 36 23L16 43Z"/>':'<path d="M10 40L46 4M8 29l13 13M18 18l14 14"/><path fill="#75e8f5" d="M16 33L32 10L40 18L23 40Z"/>')+'<path fill="#ffcb91" d="M4 43V26Q4 21 9 23V12Q12 8 15 12V25L24 23Q30 24 28 31L24 43Z"/>')}const De=new ee;qt.add(De);De.position.set(13,0,316);const ks=8868140,Sr=2697003,gl=11770473,rp=15710850,Oa=new fn(.5,.5,1,10),Qa=new Ti(.5,9,6),X1=new Xn(.5,1,7),q1=[],Y1=[];function rh(n,t,e,i=0,s=2.6){const r=U(De,n,t,e,.45,s,.45,ks,Oa);return r.rotation.order="YXZ",r.rotation.set(G/2,i,0),r}for(const[n,t,e]of[[-9,-6,15244087],[0,-10,2192472],[9,-6,13460539],[-10,4,2652814],[10,4,13867041]]){const i=new ee;De.add(i),i.position.set(n,0,t),i.rotation.y=Math.atan2(-n,-t);const s=new fn(2.15,2.15,4.2,3).rotateX(G/2).rotateZ(G);U(i,0,1.08,0,1,1,1,e,s),U(i,0,.78,2.12,.54,.73,.02,2498603,s);for(const r of[-1,1])U(i,r*.93,1.63,2.15,.095,3.8,.095,16113578).rotation.z=r*.525,U(i,r*1.65,.42,2.65,.62,.9,.51,r<0?gl:Sr),U(i,r*1.65,.44,2.93,.48,.41,.13,ks)}for(let n=0;n<20;n++){const t=n*G/10;U(De,Math.cos(t)*1.48,.21,Math.sin(t)*1.48,.61,.48,.6,8812905,Qa)}for(let n=0;n<5;n++)rh(0,.24+n*.08,0,n*1.2,2);for(let n=0;n<8;n++){const t=U(De,Math.cos(n)*.45,.88,Math.sin(n)*.46,.72,1.4,.74,16746530,X1);t.material=new dn({color:n%2?16737063:16768336}),q1.push(t)}const m0=new l1(16748855,9,7);m0.position.set(0,1.7,0);De.add(m0);for(let n=0;n<12;n++)rh(-6+n%3*.51,.21+Math.floor(n/3)*.43,1,0,1.4);U(De,-5,.43,-2,.96,.85,.96,ks,Oa);U(De,-5,1.06,-2,.4,.45,.4,gl,Oa);for(const n of[-3,3])rh(n,.32,0);rh(0,.32,3,G/2);U(De,5,1,-1,1.8,.57,1,Sr);for(const n of[-1,1])U(De,5+n*.72,.5,-1,.12,1,.12,Sr);for(let n=-3;n<=3;n++)U(De,5+n*.23,1.33,-1,.07,.07,1.06,12038828),n%2&&U(De,5+n*.23,1.47,-1,.17,.17,.72,11158308,Qa);U(De,-4,3.5,8,.13,7,.13,ks);U(De,-2.8,6.12,8,2.4,1.35,.1,2522474);Xt(De,"CAMP",-2.8,6.15,8.07,2.18,.74);for(const n of[-1,1])U(De,n*4,1.25,8,.17,2.5,.17,ks),U(De,n*4,2.52,8,.46,.64,.46,16763976),U(De,n*4,2.94,8,.74,.36,.74,Sr,X1);for(const[n,[t,e,i]]of[[-5,-3,0],[5,-2,0],[0,2.9,G],[-3,0,G/2],[3,0,-G/2],[-5,2,0]].entries()){const s=new ee,r=[],o=[];De.add(s);const a=n>=2&&n<5;s.position.set(t,a?-.14:0,e),s.rotation.y=i,U(s,0,1.14,0,.56,.67,.4,gl),U(s,0,1.74,0,.49,.5,.49,rp,Qa),U(s,0,1.94,0,.65,.2,.62,2643524,Oa),U(s,0,1.44,.05,.54,.11,.44,13647395),U(s,0,1.27,.25,.13,.31,.06,13647395);for(const c of[-1,1]){U(s,c*.096,1.78,.224,.046,.054,.03,Sr);const l=new ee;s.add(l),l.position.set(.35*c,1.4,0),U(l,0,-.17,0,.16,.34,.2,gl),U(l,0,-.51,0,.15,.4,.16,rp),r.push(l);const h=U(s,c*.154,a?.75:.43,a?.31:0,.23,.84,.29,2115382);o.push(h),a&&(h.rotation.x=-1.52,U(s,c*.154,.49,.68,.22,.7,.23,2115382))}n===0&&(U(r[0],.23,-.88,0,.12,1.03,.12,ks),U(r[0],.23,-1.34,.04,.16,.3,.49,Sr)),n===1&&U(r[1],0,-.97,0,.07,.79,.07,13290701),n===5&&(U(s,0,1.12,.55,.42,1.36,.41,ks,Oa).rotation.z=G/2),Y1.push({root:s,arms:r,legs:o})}for(let n=-8;n<=8;n++){const t=3.65+.011*n*n;U(De,n*.5,t,8,.53,.034,.034,Sr).rotation.z=.044*n;const e=U(De,n*.5,t-.1,8,.145,.2,.145,16767603,Qa);e.castShadow=!1}for(const n of[-1,1])U(De,n*4,3.4,8,.095,2.02,.09,ks);for(let n=0;n<35;n++){const t=n*2.4,e=4+Math.sin(n)*.91;U(De,Math.cos(t)*e,.016,Math.sin(t)*e,.46,.05,.31,n%2?10718309:12759696,Qa)}He(De);function Z1(n,t){De.visible=De.position.distanceToSquared(t)<150**2,De.visible&&(m0.intensity=10+2*Math.sin(n*13),q1.forEach((e,i)=>{e.scale.y=1.42+.47*Math.sin(i+n*9),e.position.y=.48+e.scale.y*.5,e.rotation.z=Math.sin(i+n*6)*.23}),Y1.forEach(({root:e,arms:i,legs:s},r)=>{const o=n*3+r;r===5&&(e.position.z=3+3*Math.sin(n*.6),e.rotation.y=1.57*(1-Math.tanh(10*Math.cos(n*.6))),s.forEach((a,c)=>a.rotation.x=.46*Math.sin(n*6+c*G))),i.forEach((a,c)=>{a.rotation.x=r===0?-1.98+.78*Math.sin(o):r===1?-1.45+.22*Math.sin(o):r===5?-1.19:-.72+.34*Math.sin(o+c),a.rotation.z=r===0?c?-.36:.36:0})}))}const $1=[],ef=[16727349,2412261,16762145,2317516,16777215,1779779],j1=[],Xy=new qs,Qo=new Ke,nf=2110027;function oh(n,t,e,i,s){const r=new ee;qt.add(r),r.position.set(n,0,t),r.rotation.y=e;const o=i*1.35,a=[];for(let f=0;f<s;f++){const d=1.6+f*1.07,u=-f*1.72;U(r,0,d/2,u,o,d,1.77,nf),U(r,0,d,u+.83,o,.12,.1,f%2?15746870:16777215);for(let g=0;g<i;g++){const x=(g-(i-1)/2)*1.35,p=f*i+g;if(U(r,x,d+.21,u,1,.42,.89,ef[(f+g)%2?0:3]),p%11===5)continue;const m=[16762519,10445377,14851438][p%3];U(r,x,d+.8,u,.62,.75,.45,ef[(p*7+f)%6]),U(r,x,d+1.39,u,.44,.44,.43,m),U(r,x,d+1.64,u,.5,.13,.58,p%3?nf:16730419);for(const M of[-1,1])U(r,x+M*.17,d+.47,u+.37,.22,.21,.56,3687260);a.push({x,y:d+1.04,z:u,i:p})}}const c=s*1.07+4.4;for(const f of[-1,1])U(r,f*(o/2-.2),c/2,2-s*1.72,.38,c,.38,nf);U(r,0,c,-s*.8,o+1,.4,s*1.72+3,16118495).rotation.x=.075,Xt(r,"NORDRING",0,c+.5,1.83,Math.min(o*.5,12),1.6);for(const f of[-1,1])g1(r,f*o*.37,c+1,1.9,Math.min(o*.23,5.6));He(r);const l=new Vi(Xy,new vn,a.length*2+2*a.filter(f=>f.i%6===0).length);l.frustumCulled=!1,l.instanceMatrix.setUsage(Ou);let h=0;for(const f of a){for(let d=0;d<2;d++)l.setColorAt(h++,new Kt(16167552));f.i%6===0&&(l.setColorAt(h++,new Kt(16777215)),l.setColorAt(h++,new Kt(ef[Math.floor(f.i/6)%5])))}r.add(l),$1.push(r),j1.push(a)}oh(405,-355,Math.PI/2,65,6);oh(238,-384,Math.PI/2,23,4);oh(237,-174,Math.PI/2,22,4);oh(331,-620,0,31,5);function K1(n,t){$1.forEach((e,i)=>{const s=Math.hypot(t.x-e.position.x,t.z-e.position.z);if(e.visible=s<275,!e.visible)return;const r=e.children[e.children.length-1];let o=0;function a(c,l,h,f,d,u,g){Qo.position.set(c,l,h),Qo.scale.set(f,d,u),Qo.rotation.z=g,Qo.updateMatrix(),r.setMatrixAt(o++,Qo.matrix)}if(!(s>112&&r.userData.ready)){for(const c of j1[i]){const l=.43*Math.sin(n*5+c.i*1.71),h=s<67?.24:.73;for(const f of[-1,1]){const d=f*h+l;a(c.x+f*.34-Math.sin(d)*.34,c.y+Math.cos(d)*.34,c.z+.1,.15,.78,.17,d)}if(c.i%6===0){const f=c.x+.37-Math.sin(l)*1.4,d=c.y+Math.cos(l)*1.4;a((f+c.x+.37)/2,(d+c.y)/2,c.z+.15,.05,1.44,.05,l),a(f+.37,d-.2,c.z+.15,.81,.53,.06,l*.64)}}r.instanceMatrix.needsUpdate=!0,r.userData.ready=!0}})}const Ri=new Ti(.5,10,7),sf=new Xn(.5,1,7),J1=[],Q1=[];function g0(n,t,e,i){const s=n==="goat",r=n==="boar",o=new ee,a=new ee,c=[];qt.add(o),o.add(a),o.name=n;const l=r?5783347:s?14931906:i%2?11098408:13074500,h=3417374,f=r?.67:s?.84:1;U(o,0,f,0,r?.87:.65,r?.87:.71,1.52,l,Ri),U(o,0,f-.13,-.03,.54,.56,1.28,r?5321769:15781277,Ri),U(o,0,f+.09,-.74,.19,.28,.2,r?h:16777215,Ri),a.position.set(0,f+.08,.45),U(a,0,r?.03:.24,.23,.42,r?.52:.83,.46,l,Ri).rotation.x=.48;const d=r?0:.57;U(a,0,d,.45,.48,.44,.72,l,Ri),U(a,0,d-.09,.76,r?.38:.27,.25,.33,r?10185563:l,Ri),U(a,0,d-.07,.92,r?.26:.18,.14,.08,r?6570807:h,Ri);for(const y of[-1,1]){U(a,y*.19,d+.08,.59,.08,.09,.08,1382176,Ri),U(a,y*.2,d+.24,.29,.16,.34,.15,l,Ri).rotation.z=-y*.55,(s||!r&&i%3===0)&&(U(a,y*.12,d+.37,.38,.12,.54,.12,h,sf).rotation.x=-.48,s||(U(a,y*.16,d+.34,.42,.068,.28,.068,h,sf).rotation.x=.67)),s&&U(a,0,d-.27,.68,.12,.32,.13,h,Ri),r&&U(a,y*.165,-.06,.79,.09,.18,.1,16183262,sf);for(const A of[-1,1]){const C=U(o,y*.2,f*.45,A*.46,r?.17:.11,f*.88,r?.2:.13,l);c.push(C),U(C,0,-.45,0,1.1,.2,1.15,h)}}He(a);const u=.84+.06*(i%4);o.scale.setScalar(u);const g=(y,A)=>Math.hypot(y-t,A-e)<32&&(s?y>248&&y<427&&Ka(y,A)>5.5:y>56&&y<223&&A>81&&A<515)&&!rs(y,A,1.25,re(y,A));let x=t,p=e;for(let y=0;y<180&&!g(x,p);y++)x=t+Math.cos(y*2.4)*Math.sqrt(y),p=e+Math.sin(y*2.4)*Math.sqrt(y);if(!g(x,p))return;J1.push(o),o.position.set(x,re(x,p),p);let m=i%4,M=0,v=i*2.4,_=0;Q1.push((y,A)=>{const C=o.position;if(m>0){m-=y,a.rotation.x=.45+.48*Math.sin(A*2+i);return}if(M<=0){for(let b=0;b<18;b++){const P=Math.random()*G*2,F=3+Math.random()*12;let V=!0,k=C.y;for(let z=.45;z<F+.46;z+=.45){const W=C.x+z*Math.sin(P),j=C.z+z*Math.cos(P),X=re(W,j);if(!g(W,j)||Math.abs(k-X)>.42){V=!1;break}k=X}if(V){v=P,M=F;break}}if(M<=0){m=.8;return}}const R=Math.atan2(Math.sin(v-o.rotation.y),Math.cos(v-o.rotation.y));if(o.rotation.y+=Ue.clamp(R,-3*y,3*y),Math.abs(R)>.14)return;const S=Math.min(M,y*(r?1.03:1.55));C.x+=S*Math.sin(v),C.z+=S*Math.cos(v),C.y=re(C.x,C.z),M-=S,_+=S*4,a.rotation.x=(r?.32:.08)+.07*Math.sin(_),c.forEach((b,P)=>b.rotation.x=.4*Math.sin(_+(P===0||P===3?0:G))),M<=0&&(m=1+Math.random()*4)})}for(const[n,[t,e]]of[[78,112],[98,138],[186,102],[124,192],[196,235],[72,264],[97,313],[184,337],[166,359],[201,401],[77,419],[144,454],[192,493],[94,482]].entries())g0("deer",t,e,n);for(const[n,[t,e]]of[[165,141],[179,169],[91,219],[189,288],[76,371],[166,429],[99,499]].entries())g0("boar",t,e,n);for(const[n,[t,e]]of[[281,131],[309,102],[346,144],[370,186],[330,252],[300,221],[266,249]].entries())g0("goat",t,e,n);function tm(n,t,e){Q1.forEach((i,s)=>{const r=J1[s];r.visible=r.position.distanceToSquared(e)<12100,r.visible?i(t,n):(r.userData.wait=(r.userData.wait||0)+t,r.userData.wait>.48&&(i(r.userData.wait,n),r.userData.wait=0))})}const qy=["Bowling","Basketball","Turbo Sprint"];function em(n,t,e){n.innerHTML="<h2>"+qy[t]+'</h2><canvas width="640" height="420" id="cabinet"></canvas><div class="guide"></div><button id="leaveGame">Zur Halle</button>';const i=n.querySelector("canvas"),s=i.getContext("2d"),r=n.querySelector(".guide");n.querySelector("#leaveGame").onclick=e,r.textContent=["Auf die Bahn tippen und alle zehn Pins in zwei Würfen abräumen.","Tippe zum Werfen, wenn der Ball mittig unter dem Korb ist. Fünf Versuche!","Tippe auf eine Spur und weiche 15 Autos aus."][t];const o=(R,S,b,P,F)=>{s.fillStyle=F,s.fillRect(R,S,b,P)},a=(R,S,b,P)=>{s.fillStyle=P,s.beginPath(),s.arc(R,S,b,0,Math.PI*2),s.fill(),s.strokeStyle="#151632",s.lineWidth=3,s.stroke()},c=(R,S)=>{s.font="bold 26px Arial",s.fillStyle="white",s.textAlign="center",s.fillText(R,320,S)};let l=0,h=performance.now(),f=0,d=0,u=320,g=320,x=-1,p=1,m=0,M=0,v="";const _=Array.from({length:10},(R,S)=>{const b=Math.floor((Math.sqrt(1+8*S)-1)/2);return{x:320+(S-b*(b+1)/2-b/2)*58,y:197-b*35,up:!0}});function y(R){if(v){em(n,t,e);return}t===2?p=Math.min(2,Math.max(0,Math.floor((R-95)/150))):x<0&&(g=t===0?Math.max(130,Math.min(510,R)):u,x=0,d++)}i.onpointerdown=R=>{const S=i.getBoundingClientRect();y((R.clientX-S.left)*640/S.width)};function A(R,S,b){for(const P of[-1,1])for(const F of[-1,1])o(R+P*30-7,S+F*27-12,14,24,"#060a17");o(R-30,S-47,60,94,b),o(R-21,S-20,42,37,"#1a2243"),o(R-4,S-47,8,27,"white")}function C(R){if(!i.isConnected||n.hidden)return;const S=Math.max(0,Math.min(.05,(R-h)/1e3));h=R,v||(l+=S,x>=0&&(x+=S));const b=s.createLinearGradient(0,0,0,420);b.addColorStop(0,"#301963"),b.addColorStop(1,"#070b26"),s.fillStyle=b,s.fillRect(0,0,640,420);for(let P=0;P<16;P++)o(P*43,0,2,420,"#41357e");if(t===0){o(95,48,450,372,"#ff6eaf"),o(104,48,432,372,"#b77542");for(let k=0;k<12;k++)o(104+k*36,48,34,372,k%2?"#eca868":"#ffd894");const P=x<0?0:Math.min(1,x/.8),F=320+(g-320)*Math.min(1,P*1.35),V=366-340*P;for(const k of _)if(k.up){if(x>=0&&Math.hypot(k.x-F,k.y-V)<42)for(const z of _)z.up&&z.y<=k.y&&Math.abs(z.x-k.x)<31+(k.y-z.y)*.78&&(z.up=!1,f++);k.up&&(a(k.x,k.y,14,"white"),o(k.x-6,k.y-21,12,16,"#fa4550"),a(k.x,k.y-22,8,"white"))}a(F,V,25,"#7d39de"),a(F+4,V-9,4,"#252243"),x>.88&&(x=-1,(d===2||f===10)&&(v=f===10?d===1?"Strike!":"Spare!":"Pins · "+f+"/10")),c("Pins "+f+" / 10     Wurf "+Math.min(2,d+(x<0?1:0))+"/2",32)}else if(t===1){o(223,55,194,88,"#f4fcff"),o(264,73,112,64,"#eb5b37"),o(271,80,98,57,"#292448");for(let F=0;F<9;F++)o(273+F*11,143,3,44,"#defafa");x<0&&(u=320+224*Math.sin(l*2.35));const P=x<0?0:x;a(u,356-1150*P+1190*P*P,26,"#ff862e"),o(u-25,354-1150*P+1190*P*P,50,4,"#632b21"),o(259,138,122,10,"#ff5124"),x>1&&(Math.abs(g-320)<41&&f++,x=-1,d===5&&(v="Treffer · "+f+"/5")),c("Treffer "+f+"     Würfe "+d+"/5",33)}else{o(89,0,462,420,"#2ae3dc"),o(95,0,450,420,"#232c45"),M+=v?0:S*(265+f*14);for(let P=-1;P<7;P++)for(const F of[245,395])o(F-3,P*80+M%80,6,40,"#9aaaca");M>535&&(M=0,f++,m=(m+1+Math.floor(Math.random()*2))%3,f>=15&&(v="Ziel erreicht!")),A(170+m*150,M-55,"#ff4767"),A(170+p*150,345,"#24ebea"),Math.abs(M-400)<90&&p===m&&(v="Crash · "+f+"/15"),c("Überholt "+f+" / 15",34)}if(v){o(62,155,516,114,"#10162aef"),c(v,201),c("Tippen für eine neue Runde",242);return}requestAnimationFrame(C)}requestAnimationFrame(C)}const Yy=new Ti(.5,16,12),rf=new Xn(.5,1,16),of=16759842,Oc=13952497,op=[16726153,16737586,16767288,3402129,2277372,8929278];function Zy(n,t){const e=(s,r,o,a,c,l,h)=>U(n,s,r,o,a,c,l,h,Yy),i=(s,r,o)=>{const a=new $a(s.map(([c,l,h])=>new D(c,l,h)));return U(n,0,0,0,1,1,1,o,new Vl(a,14,r,7))};if(t){e(0,2.18,1.28,1.69,1.54,1.57,16774907),e(0,1.84,2.04,1.57,.82,1.05,16747969),U(n,0,3.15,1.2,.43,1.13,.43,of,rf).rotation.x=.18,i(Array.from({length:44},(s,r)=>{const o=r/43,a=.222*(1-o);return[a*Math.cos(o*20),2.62+o*1.04,1.1+.19*o+a*Math.sin(o*20)]}),.031,16776170);for(const s of[-1,1]){e(s*.595,2.31,1.76,.39,.5,.32,3216217),e(s*.61,2.33,1.805,.33,.41,.32,4381695),e(s*.61,2.36,1.86,.238,.32,.26,1249842),e(s*.61,2.44,1.962,.083,.086,.073,rt),e(s*.37,1.9,2.49,.14,.1,.064,9842794),e(s*.66,2.85,.94,.39,.86,.27,rt).rotation.z=-s*.35,e(s*.66,2.86,1.035,.21,.56,.12,16735659).rotation.z=-s*.35;for(let r=0;r<6;r++){const o=1.38+r*.095;i([[s*1.067,o,1.65],[s*1.086,o+.04,.45],[s*1.08,o+.47,-.55],[s*1.08,o+.16,-1.62]],.055,op[r])}for(const r of[0,Math.PI/2])e(s*1.114,1.94,.26,.05,.44,.105,of).rotation.x=r}for(let s=0;s<6;s++){const r=(s-2.5)*.167;i([[r,2.69,1.09],[r*.86,2.94,.28],[r,2.78,-.67],[r+.22,2.55,-1.3],[r-.06,2.28,-2],[r-.3,1.96,-2.62]],.123,op[s])}}else{e(0,1.97,2.32,1.34,1.16,.83,16772035),e(0,1.46,2.47,.94,.52,.52,Oc),e(0,1.55,2.67,.85,.31,.16,Rt),U(n,0,1.77,2.739,.19,.24,.08,Rt,rf);for(let r=-2;r<=2;r++)U(n,r*.15,1.61,2.75,.121,.155,.07,16772035),U(n,r*.15,1.43,2.74,.116,.115,.065,16772035);for(const r of[-1,1]){e(r*.289,2.01,2.628,.52,.42,.25,Rt).rotation.z=r*.32,e(r*.29,2.005,2.745,.29,.12,.064,16730893).rotation.z=r*.28,e(r*.29,2.008,2.777,.124,.082,.046,of),e(r*.325,2.225,2.6,.69,.156,.23,16772035).rotation.z=r*.29,e(r*.512,1.779,2.48,.37,.31,.37,16772035),e(r*.91,1.47,2.38,.58,.48,.42,pt);for(let o=0;o<3;o++){const a=r*(.72+o*.206),c=1.59-.072*o;e(a,c,2.52,.194,.234,.235,Oc),i([[a,c,2.51],[a*1.07,c+.03,2.79],[a*1.09,c-.1,2.95]],.076,16772035),U(n,a*1.09,c-.23,2.91,.176,.39,.18,Oc,rf).rotation.x=Math.PI+.34,U(n,r*1.08,2.04,-.83-o*.29,.16,1.02+o*.16,.16,Oc,new fn(.5,.5,1,12)).rotation.x=-.19,e(r*1.08,2.546+o*.08,-.925-o*.305,.154,.052,.154,Rt)}for(let o=0;o<3;o++){const a=new Hl;a.moveTo(0,0),a.bezierCurveTo(.65,.47,.86,.04,1.6,.67),a.quadraticCurveTo(1.35,.27,1.18,.24),a.bezierCurveTo(1.96,.21,2.08,.61,3.46,.44),a.bezierCurveTo(2.42,.48,2.44,-.13,1.73,.02),a.quadraticCurveTo(2.06,-.17,2.52,-.23),a.bezierCurveTo(1.62,-.52,.89,-.21,0,0);const c=U(n,r*(1.105+.009*o),1.69,1.77,1-.21*o,.84-.23*o,1,[15017241,16741386,16764985][o],new ju(a));c.rotation.y=Math.PI/2,c.material=c.material.clone(),c.material.side=On}}}}const ta=new D;function oi(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ta.copy(t),ta[i]=0,ta.normalize();const l=.5*o/(o+a),h=1-ta.angleTo(n)/c;return Math.sign(ta[e])===1?h*l:a/(o+a)+l+l*(1-h)}class ah extends qs{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new D,l=new D,h=new D(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,x=new D,p=.5/o;for(let m=0,M=0;m<f.length;m+=3,M+=2)switch(c.fromArray(f,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),f[m+0]=h.x*Math.sign(c.x)+l.x*r,f[m+1]=h.y*Math.sign(c.y)+l.y*r,f[m+2]=h.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/g)){case 0:x.set(1,0,0),u[M+0]=oi(x,l,"z","y",r,i),u[M+1]=1-oi(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),u[M+0]=1-oi(x,l,"z","y",r,i),u[M+1]=1-oi(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),u[M+0]=1-oi(x,l,"x","z",r,t),u[M+1]=oi(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),u[M+0]=1-oi(x,l,"x","z",r,t),u[M+1]=1-oi(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),u[M+0]=1-oi(x,l,"x","y",r,t),u[M+1]=1-oi(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),u[M+0]=oi(x,l,"x","y",r,t),u[M+1]=1-oi(x,l,"y","x",r,e);break}}static fromJSON(t){return new ah(t.width,t.height,t.depth,t.segments,t.radius)}}const _e=new ah(1,1,1,2,.14),ts=new fn(.5,.5,1,24),ln=11977164;function Ve(n,t=0,e=0,i=0){const s=new ee;return n.add(s),s.position.set(t,e,i),s}const bt=Ve(qt),pr=2109510,Re=Ve(bt,0,.92,0);U(Re,0,.34,0,.51,.66,.31,pr,_e);U(Re,0,.48,0,.53,.15,.33,oe,_e);U(Re,0,.86,0,.41,.45,.43,rt,_e);U(Re,0,.86,.077,.425,.19,.39,Rt,_e);U(Re,0,.88,0,.093,.45,.45,oe,_e);Xt(Re,"MW",0,.29,-.16,.33,.13,G);const _0=[-1,1].map(n=>{const t=Ve(Re,n*.33,.56),e=Ve(bt,n*.145,.94),i=Ve(e,0,-.415);return U(t,0,-.18,0,.16,.43,.21,oe,_e),U(t,0,-.49,.07,.155,.31,.17,pr,_e).rotation.x=-.42,U(t,0,-.65,.15,.17,.18,.18,Rt,_e),U(e,0,-.2,0,.22,.46,.25,pr,_e),U(i,0,-.2,0,.2,.44,.215,pr,_e),U(i,0,-.43,.05,.22,.16,.34,Rt,_e),{arm:t,leg:e,knee:i,s:n}});function nm(n,t){Re.position.y=.92+Math.abs(Math.sin(n))*.05*t;for(const{arm:e,leg:i,knee:s,s:r}of _0)e.rotation.x=r*Math.sin(n)*.6*t,i.rotation.x=-e.rotation.x,s.rotation.x=Math.max(0,-r*Math.cos(n))*.85*t}const xi=new Ti(.5,16,12),_u=new Xn(.5,1,16);function x0(n,t,e,i,s,r){const o=e>0,a=Ve(qt,t,0,e),c=Ve(a),l=[],h=o?0:G,f=o?.88:.41,d=o?1.54:1.39,u=o?1.4:.91,g=o?1.49:.53;a.rotation.order="YXZ",a.rotation.y=h;const x=new vn({color:i,roughness:.24,metalness:.31}),p=(_,y,A,C,R,S,b=i)=>{const P=U(c,_,g+y,A,C,R,S,b,_e);return b===i&&(P.material=x),P};for(const _ of[-1,1])p(_*1.14,.47,.86,.27,.15,.25,ln),p(_*1.14,.47,.735,.216,.12,.04,je),p(_*.82,.04,-2.283,.39,.17,.08,16722234),p(_*.82,.082,-2.33,.33,.041,.018,16755840),p(_*.67,-.23,-2.26,.24,.15,.31,ln);p(0,-.21,0,1.9,.32,4.36,Rt),p(0,.1,0,2.1,o?.72:.51,4.54);const m=[2,4,5,6,7,9,10,11,13,19].includes(r);if([2,4,5,9,13,19].includes(r)){const _=r===4?1.12:r===5?1.82:1.55,y=o?1.58:r===2?.82:1.17,A=r===4?.22:-.14;U(c,0,g+(o?.48:.31),A,_,y,2.77,je,xi),U(c,0,g+(o?.48:.31),A-.25,_+.04,y+.06,2.38,i,xi);for(const C of[-1,1])U(c,C*.92,g+.19,1.42,.51,o?.98:.71,1.97,i,xi),p(C*1.04,.22,-.43,.17,.42,1.37,s).rotation.x=.17}if(r===10||r===6){const _=_e.clone(),y=_.attributes.position;for(let A=0;A<y.count;A++){const C=y.getY(A)+.5;y.setX(A,y.getX(A)*(1-C*.23)),y.setZ(A,y.getZ(A)*(1-C*.52)-C*.085)}_.computeVertexNormals(),U(c,0,g+.66,r===6?-.78:-.15,1.94,r===6?1.05:.63,r===6?1.65:2.86,je,_),p(0,r===6?1.18:.97,r===6?-.94:-.39,1.56,.11,r===6?.87:1.45,s)}m||(p(0,.49,-.22,1.83,o?.88:r===2?.51:.66,2.13,je),p(0,o?.97:r===2?.77:.84,-.29,1.86,.13,1.94)),p(0,.05,2.27,1.15,.29,.12,Rt),p(0,-.19,2.29,2.08,.14,.15,pt);for(const _ of[-1,1]){p(.76*_,.11,2.27,.45,.18,.09,16776144).material.emissive.setHex(16772533),p(.69*_,.08,-2.27,.63,.17,.1,15209250).material.emissive.setHex(10160136),p(.24*_,o?.47:.36,1.52,.23,.04,1.36,s),p(_*1.05,.08,0,.05,.13,4.12,s),m||(p(_*.87,.58,-1.15,.15,o?.8:.51,.19),p(_*.86,.55,.72,.11,o?.84:.46,.14).rotation.x=-.27),p(_,.48,.42,.3,.11,.21,Rt),p(.6*_,-.22,-2.32,.19,.19,.31,ln),o?(p(.9*_,.56,-1.48,.18,1.22,.19,ln),p(.9*_,1.14,-1.48,.2,.08,.2,Rt),p(.76*_,-.46,0,.16,.15,3.8,s)):(p(.73*_,.55,-1.91,.1,r===2?.84:.55,.12,pt),p(_*1.05,-.16,0,.14,.09,4,s));for(const y of[-1,1]){let A=function(R,S,b,P){U(C,_*R,0,0,S,b,S,P,ts).rotation.z=G/2};const C=Ve(a,_*u,f,y*d);l.push(C),A(0,1.93*f,o?.86:.39,Rt),A(o?.44:.2,f*1.15,.045,pt),A(o?.47:.23,f*.92,.05,s),A(o?.5:.26,f*.52,.06,Rt);for(let R=0;R<20;R++){const S=R*G/10;o&&U(C,0,f*.95*Math.cos(S),f*.95*Math.sin(S),.92,.1,.18,2303275).rotation.set(S,.24*(R%2?1:-1),0),R%4===0&&(U(C,(o?.54:.3)*_,.33*f*Math.cos(S),.33*f*Math.sin(S),.04,f*.34,.08,ln).rotation.x=S)}He(C),o&&(p(_*.78,-.52,y*d,.21,.9,.21,s).rotation.z=_*.35,p(_,-.56,y*.86,.13,.12,1.9,ln).rotation.x=y*.31)}o&&p(0,f-g,_*d,2.9,.22,.22,pt)}if(o||p(0,r===2?.98:.8,-1.95,2.42,.09,.46,s),r===3&&p(0,.46,1.25,.78,.28,.7,Rt),r===1)for(let _=-2;_<=2;_++)p(_*.32,1.16,.46,.26,.23,.19,16776144);const M=(_,y,A,C,R,S=0)=>{U(c,_,g+y,A,C*.39,C,C*.39,R,_u).rotation.z=S},v=(_,y,A,C)=>{for(const[R,S,b]of[[0,1,pt],[-.65,.85,ln],[-.71,.66,s],[-.77,.38,rt]]){const P=U(c,_,g+y,A+R*C,C*S,R===0?1.32*C:.1,C*S,b,ts);P.rotation.x=G/2}};for(const _ of[-1,1])switch(r){case 0:p(_*.94,.75,-1.34,.14,1.3,.16,Rt).rotation.x=.55,p(_*.8,.58,-1.84,.22,.35,.85,Rt);break;case 1:for(let y=0;y<4;y++)M(_*.98,.73,-1.8+y*.35,.7,s,-_*.55);break;case 2:p(_*1.04,.81,-1.86,.11,.62,.7,s).rotation.z=-_*.32;break;case 3:for(let y=0;y<3;y++)p(_*1.09,.22,-.92+y*.22,.12,.43,.09,Rt).rotation.x=-.44;break;case 4:v(_*1.08,.54,-1.54,.9),p(_*1.19,.97,-1.8,.1,1.06,.86,s).rotation.z=-_*.33;break;case 5:p(_*1.21,.42,-.57,.92,.16,2.38,s).rotation.set(.21,-_*.35,_*.28),p(_*.67,.51,1.72,.44,.16,1.55).rotation.x=.19;break;case 6:for(let y=0;y<4;y++)p(_*(.55+y*.12),.76,.98+y*.27,.17,.94,.18,ln).rotation.z=-_*.5;p(_*1.13,.09,-.13,.2,.24,1.74,ln);break;case 7:U(c,_*.67,g+.25,-1.56,1.24,1.34,1.6,s,xi),v(_*.7,.32,-1.99,.53);break;case 8:for(let y=0;y<2;y++)p(_*(.2+y*.4),.46,2.18,.35,.36,.25,16776144);p(_*.91,1.06,0,.09,.13,2.05,ln);break;case 9:for(let y=0;y<6;y++)M(_*.87,.53,-2+y*.38,.86-y*.07,s,-_*.85);break;case 10:for(let y=0;y<6;y++)p(_*1.09,.13,-1.08+y*.38,.12,.49,.15,s).rotation.x=.54;v(_*.84,.47,-1.79,.54);break;case 11:U(c,_*.5,g+.7,-.53,.1,.1,.1,ln,new Vn(3.9,.7,6,20)),p(_*.52,.49,-.13,.59,.65,.3,Rt);break;case 12:p(_*1.08,1.06,.2,.96,.29,.37,rt).rotation.z=_*.31,M(_*1.55,1.57,.2,1.05,rt,-_*.28),p(_*.83,.14,2.43,.22,.87,.19,pt);break;case 13:for(let y=0;y<7;y++)M(_*1.05,.05,-.27+y*.36,.41,rt,G);p(_*1.05,.43,1.58,.18,.21,.56,Rt).rotation.x=.33,p(_*1.29,.53,-1.74,1.04,.11,.95,s).rotation.y=-_*.58;break;case 14:p(_*.59,1.25,.25,.83,.3,.43,_>0?2124799:16719904);for(let y=0;y<6;y++)p(_*1.05,.81,-2+y*.19,.12,.86,.06,ln);break;case 15:p(_*1.14,.28,2.25,.47,.54,.97,s).rotation.y=_*.39,M(_*.98,.36,2.73,.63,rt,G);break;case 16:for(let y=0;y<4;y++)M(_*.68,1.03,-2+y*.29,1.5-y*.24,y%2?rt:s,_*.31);break;case 17:p(_*.94,1.21,-.5,.1,.24,2.36,pt),p(_*.55,1.41,-.39,.83,.41,1.1,s),p(_*.91,.38,2.37,.17,1.16,.19,pt);break;case 18:for(let y=0;y<3;y++)p(_*.86,1.29,-1.67+y*.51,.17,1.61,.39,s).rotation.set(-.37,0,-_*.58);break;case 19:v(_*.89,1,-1.76,1.14),p(_*.89,.98,-.84,.49,.53,.9,pt)}switch(r){case 0:p(0,1.25,-1.05,2,.14,.15,Rt);break;case 3:p(0,.69,1.26,.83,.25,.53,ln);break;case 6:p(0,.63,1.37,1,.57,1.2,Rt);break;case 7:U(c,0,g+.56,.15,1.91,1.58,2.3,je,xi);break;case 8:p(0,.99,-.07,1.23,.22,.68,s);break;case 9:for(let _=0;_<5;_++)M(0,1.12,-1+_*.35,1-_*.12,s);break;case 10:p(0,.41,1.44,1.97,.1,1.46,Rt).rotation.x=.13;break;case 11:p(0,.54,.68,1.85,.46,.12,je).rotation.x=-.35;break;case 12:p(0,.26,2.48,1.79,.17,.15,pt);break;case 13:M(0,1.52,-.65,1.51,s);break;case 14:p(0,.81,-1.57,2.06,1.08,1.4),p(0,1.44,-1.52,1.95,.16,1.54,rt);break;case 15:for(let _=0;_<8;_++)p(0,.56+_*.29,-1.83-.46*Math.sin(_*.72),.39,.47,.47,_%2?s:Rt);M(0,2.39,-1.13,.94,s,G);break;case 16:p(0,.09,2.54,2.95,.89,.23,ln).rotation.x=-.35;break;case 17:p(0,1.13,-.51,2.04,.14,2.42,pt);break;case 18:for(let _=0;_<3;_++)p(0,.49,1+_*.48,2.1,.07,.22,s);break;case 19:v(0,1.46,-1.63,.93)}if(r===28||r===29)Zy(c,r===28);else if(r>=20){for(const _ of[-1,1])p(_*.83,1.22,-1.7,.1,.76,1,s).rotation.x=.4,r%2?v(_*.66,1,-1.9,.45):p(_*.97,.72,.26,.23,.19,3.8,s);r%4<2&&p(0,1.61,-1.85,2.4,.13,.65,s)}return Xt(c,n,0,g+.1,-2.29,.71,.18,G),He(c),{name:n,root:a,wheels:l,yaw:h,truck:o,r:f,radius:o?2.36:2.08,home:new D(t,0,e)}}const im=[["TITAN",oe,Rt,25],["VORTEX",5846476,12648248,28],["PULSE",314843,16722032,40],["FURY",13506858,rt,35],["JETSTREAM",3162589,16751127,44],["MANTA",51603,5514924,41],["HELLFIRE",16728112,16763682,38],["BUBBLE GUM",16737468,4520444,34],["DUST DEVIL",16759314,Rt,36],["DRAGON",3521381,16735010,39],["LASER",2630213,1370874,43],["SUNSET",14762370,16758304,37],["EL TORO",11148578,16758308,27],["REEF",1472718,8579836,29],["RESCUE",15738409,rt,26],["SKORPION",3352128,16726173,28],["FROST",6327020,9175030,24],["SAFARI",3567686,16759848,27],["HORNET",16759817,Rt,30],["NOVA",6764252,4716287,32],["BISON",9983028,16763715,31],["VIPER",3305808,12451638,30],["TUNDRA",12904191,3373021,30],["RAVEN",3223628,15479791,33],["ORBIT",13465583,2293502,42],["BLITZ",16627734,2173235,46],["CORAL",15353661,16764330,38],["GECKO",6016309,862517,41],["PRISMA",16774655,16731054,29],["KRALLENKÖNIG",2169649,16735e3,30]],Po=im.map(([n,t,e,i],s)=>{const r=s<2||s>=12&&s<24||s===28||s===29,o=x0(n,s===1||s===3?-6:6,r?6:-6,t,e,s);return s>=4&&o.root.removeFromParent(),{...o,max:i,color:t,accent:e}}),Si=Po.slice(0,4),_l=document.createElement("canvas");_l.width=_l.height=128;const v0=_l.getContext("2d"),ch=v0.createRadialGradient(64,64,5,64,64,64);ch.addColorStop(0,"#000c");ch.addColorStop(.6,"#0008");ch.addColorStop(1,"#0000");v0.fillStyle=ch;v0.fillRect(0,0,128,128);const sm=new dn({map:new Cr(_l),transparent:!0,depthWrite:!1});for(const n of[bt,...Po.map(t=>t.root)]){const t=new ue(new ni(n===bt?1.4:5,n===bt?1:6.4),sm);t.rotation.x=-G/2,t.position.y=n===bt?.022:.08,n.add(t)}function aa(n){nm(0,0);for(const{arm:t,leg:e,knee:i,s}of _0)e.position.x=s*(n?.31:.145),e.rotation.z=n?s*.38:0,e.rotation.x=n?-.75:0,i.rotation.x=n?1:0,t.rotation.x=n?-.84:0}function rm(n,t,e,i,s,r){const o=Ve(qt,29+6*[0,1,3,2][n],0,-2.25),a=Ve(o),c=Ve(a,0,1.47,.53),l=16234291,h=2630187,f=6107166,d=new vn({color:e,roughness:.84,metalness:0}),u=(v,_,y,A,C,R,S,b)=>{const P=U(v,_,y,A,C,R,S,b,xi);return b===e&&(P.material=d),P};u(a,0,1.31,0,.84,.83,1.99,e),u(a,0,1.35,-.61,.85,.85,.91,e),u(a,0,1.56,0,.94,.46,.91,s),U(a,0,1.77,0,.72,.15,.62,f,_e),u(c,0,.33,.28,.52,1.32,.66,e).rotation.x=.49,u(c,0,.85,.58,.47,.52,.67,e),u(c,0,.72,.84,.37,.38,.72,e).rotation.x=.48,u(c,0,.58,1.1,.39,.33,.34,n?15318999:5515808),u(c,0,.64,1,.415,.375,.095,f).rotation.x=.4,(n===1||n===2)&&(U(c,0,1.28,.92,.17,.73,.17,l,_u).rotation.x=.52);for(let v=0;v<8;v++){const _=n?[i,s,r,16777215,r,s,i,r][v]:i;u(c,0,.15+v*.114,-.12+v*.071,.29,.45,.21,_).rotation.x=.28,u(a,(v%3-1)*.063,1.48-v*.12,-1-v*.047,.23,.49,.25,_).rotation.x=.32}const g=[],x=[];for(const v of[-1,1]){U(c,v*.15,1.17,.49,.15,.33,.15,e,_u).rotation.z=-v*.18;for(let _=0;_<4;_++){const y=[i,s,r,rt][_];n?(u(c,v*.16,.18+_*.22,-.06+_*.098,.19,.53,.31,y).rotation.x=.44,U(a,v*.399,1.46,-.57-_*.084,.045,.12,.12,y,_e).rotation.x=.785):t==="Flocke"&&u(a,v*.378,1.4+_%2*.1,-.38-_*.13,.09,.15,.13,i)}u(c,v*.207,.907,.74,.087,.11,.11,Rt),u(c,v*.227,.924,.782,.028,.032,.03,rt),u(c,v*.166,1.155,.548,.067,.135,.041,13142390),u(c,v*.113,.61,1.231,.055,.06,.053,h);for(const _ of[-1,1]){const y=Ve(o,v*.245,1.35,_*.615),A=Ve(y,0,-.64,0);u(y,0,-.22,0,.31,.89,_<0?.46:.34,e),u(A,0,-.28,0,.155,.74,.18,e),u(A,0,-.49,0,.17,.25,.19,rt),U(A,0,-.615,.035,.194,.17,.26,h,_e),g.push({leg:y,shin:A,s:v,t:_})}if(n>=2){const _=Ve(a,v*.35,1.55,.28);for(let y=0;y<10;y++){const A=u(_,v*(.42+.157*y),.03*y,-.56+y*.085,.44,.17,1.55-y*.045,[i,s,r,rt,s][y%5]);A.rotation.y=-v*(.12+y*.088)}u(_,v*.87,.17,.09,1.8,.33,.64,i).rotation.z=v*.16,He(_),x.push({wing:_,s:v})}}He(c),He(a);const p=new ue(new ni(2.2,3.2),sm);p.rotation.x=-G/2,p.position.y=.065,o.add(p);let m=0;function M(v,_,y){m+=v*(y?6:3+_*9),p.visible=!y,a.position.y=y?.065*Math.sin(m):.06*_*Math.abs(Math.sin(m)),c.rotation.x=.075*Math.cos(m)*_;for(const{leg:A,shin:C,s:R,t:S}of g){const b=Math.sin(m)*R*S;A.rotation.x=y?.4:.52*_*b,C.rotation.x=y?.62:Math.max(0,Math.cos(m)*R*S)*_*.67}for(const{wing:A,s:C}of x)A.scale.x=y?1:.48,A.rotation.z=C*(y?.56*Math.sin(m):.3),A.rotation.y=C*(y?0:1.26)}return M(0,0,!1),{name:t,root:o,animate:M,head:c,home:o.position.clone(),yaw:0,radius:1.49,canFly:n>=2}}const $y=[[0,"Karamell",12081961,4334377,15642195,16774352],[1,"Regenbogen",16775418,16721547,320506,16762402],[2,"Sternenwind",14281471,7823839,839660,16743111],[0,"Flocke",15656660,9071956,14591304,16777215],[0,"Mitternacht",2697280,1381925,7821720,13283839],[1,"Zuckerwatte",16750538,10367743,16775027,6750199],[1,"Meeresglanz",5237207,1334015,15547326,12975941],[1,"Sonnenfunke",16764230,16727334,16397749,7548415],[2,"Mondlicht",5849783,2748159,16735219,16770409],[2,"Morgenrot",16743796,16768563,15344782,9718781],[3,"Wolkenweiß",16776954,16107092,16772533,11460607],[3,"Gewitter",3290961,10520314,5676031,14011647],[3,"Koralle",16757147,11870296,16741972,16771714]],xl=$y.map(([n,t,e,i,s,r],o)=>{const a=rm(n,t,e,i,s,r);return o>=3&&a.root.removeFromParent(),{...a,index:n,color:e,accent:i}}),jy=[...xl.slice(0,3),xl[10]];qt.add(xl[10].root);function Kc(n,t,e,i){const s=new ee,r=Ve(s),o=Ve(s,0,2.88,0),a=Ve(s,.18,1.9,-3.56),c=(h,f,d,u,g,x,p=t)=>U(r,h,f,d,u,g,x,p,_e);s.position.set(-29,0,-5),U(r,0,1.41,.4,2.04,1.93,3.8,t,xi),U(r,0,1.56,1,1.98,1.6,2.84,je,xi),c(0,1.51,-1.96,.28,.33,3.42).rotation.x=.13,c(0,1.99,-3.48,.15,1.4,.58,e).rotation.x=-.25,c(0,1.64,-3,1.9,.12,.43,e),c(0,2.47,-.15,1.02,.37,1.92),c(0,2.66,0,.19,.52,.19,pt),c(0,1.66,2.29,.062,1.12,.08,pt).rotation.x=-.36,c(0,.84,1.81,.39,.2,.29,rt);for(const h of[-1,1]){c(h*.67,1.57,1.98,.061,1.12,.08,pt).rotation.x=-.26,c(h*1.013,1.29,-.08,.054,.064,.24,ln),c(h*.514,2.46,-.57,.045,.24,.71,pt);for(let f=0;f<4;f++)c(h*.542,2.46,-.8+f*.15,.028,.19,.04,ln).rotation.x=.32;c(h*.92,1.69,-3,.12,.1,.24,h<0?16728116:3470483),c(h*.152,1.66,-3.39,.025,.13,.38,rt).rotation.x=-.25,c(h*.92,.11,.31,.11,.16,3.14,pt),c(h*.92,.21,1.92,.11,.16,.51,pt).rotation.x=-.42;for(const f of[-1,1])c(h*.76,.45,.28+f*.83,.09,.91,.11,pt).rotation.z=h*.48;c(h*.946,1.42,.19,.09,1.08,1.24),c(h*.99,1.63,.19,.07,.56,.98,je),c(h*1.01,1.14,.24,.055,.15,1.26,e),i===0?(c(h*1.08,1,-.38,.05,.54,.17,rt),c(h*1.08,1,-.38,.05,.17,.54,rt)):i===1?(c(h*1.13,.97,-.38,1.15,.12,.66,e).rotation.z=h*.28,U(r,h*1.33,1.19,-.4,.52,.56,1.8,t,xi)):(U(r,h*.93,.24,.36,.53,.52,3.44,e,xi),c(h*.51,2.42,-.45,.42,.48,1.68,pt))}for(let h=0;h<3+i;h++){const f=Ve(o);f.rotation.y=h*2*G/(3+i),U(f,1.56,0,0,3.09,.045,.18,Rt),U(f,2.73,0,0,.066,.053,.188,rt),U(f,3,0,0,.27,.055,.19,e)}for(let h=0;h<2;h++)U(a,0,0,0,.06,1.36,.1,Rt).rotation.x=h*G/2;c(0,2.58,-3.35,.17,.12,.36,rt).rotation.x=-.25,c(0,1.62,-1.43,.68,.26,.12,pt);for(const h of[-1,1])c(h*.22,1.62,-1.51,.19,.16,.08,16729648),c(h*.146,1.65,-2.62,.02,.16,.27,e).rotation.x=.13;He(r);function l(h,f,d){o.rotation.y+=h*(d?33:5),a.rotation.x+=h*(d?53:8)}return{root:s,home:s.position.clone(),yaw:0,name:n,color:t,accent:e,index:4,canFly:!0,radius:3.72,animate:l}}const om=[Kc("Lifeguard",15348518,rt,0),Kc("Falke",2109264,3996916,1),Kc("Seestern",16756001,1663660,2)],ds=Kc("Bundeswehr · Adler",5793855,2700073,1);ds.root.position.set(-336,0,-300);ds.yaw=ds.root.rotation.y=G/2;ds.home.copy(ds.root.position);Jc(ds.root,1.05,1.56,-.22);qt.add(ds.root);const Hs=[...jy,om[0],ds];qt.add(Hs[4].root);function Ky(n){const[t,e,i]=im[[12,14,18][n]];return x0(t,6,6,e,i,[12,14,18][n])}function Oi(n){const t=n;return t.material=t.material.clone(),t.material.color}const lh=[Oi(Re.children[0])],am=[],Jy=Oi(Re.children[1]);for(const{arm:n,leg:t,knee:e}of _0)lh.push(Oi(n.children[0]),Oi(n.children[1])),am.push(Oi(t.children[1]),Oi(e.children[0]));for(const n of Re.children.slice(2,5))n.visible=!1;U(Re,0,.86,0,.43,.45,.44,16039054,_e);U(Re,0,.775,.222,.086,.016,.012,8731690,_e);for(const n of[-1,1])U(Re,n*.219,.844,0,.065,.114,.095,16039054,_e),U(Re,n*.092,.93,.221,.079,.016,.018,6831921,_e).rotation.z=.085*n,U(Re,n*.17,.326,-.158,.032,.5,.026,1518403,_e);U(Re,0,.308,-.175,.273,.236,.05,1321018,_e);Xt(Re,"MW",0,.31,-.207,.236,.087,G);const M0=[];function vl(n,t,e,i,s,r){const o=U(Re,n,t,e,i,s,r,Rt,_e);return M0.push(Oi(o)),o}const Qy=vl(0,1.04,0,.47,.16,.48),ap=vl(0,.92,-.19,.47,.34,.17),tS=[-1,1].map(n=>{U(Re,n*.092,.86,.22,.043,.063,.023,Rt,_e),U(Re,n*.087,.877,.234,.012,.014,.006,rt);const t=vl(n*.275,.77,-.085,.14,.53,.18);t.rotation.z=n*.16;const e=vl(n*.204,.935,.111,.071,.18,.16),i=U(Re,n*.25,.965,-.085,.15,.07,.19,oe,_e);return{braid:t,bang:e,tie:i}}),cm=U(Re,0,1.112,0,.521,.183,.522,pr,_e),lm=U(Re,0,1.054,.285,.526,.055,.26,pr,_e),xu=U(Re,0,.615,-.117,.6,.24,.42,pr,_e),eS=U(Re,0,1.128,.261,.125,.076,.013,rt,_e),nS=[-1,1].map(n=>U(Re,n*.075,.457,.175,.017,.19,.02,rt));lh.push(...[cm,lm,xu].map(Oi));function iS(n,t,e,i,s){hm.forEach((r,o)=>r.visible=e===4+o),fm.forEach((r,o)=>r.visible=s===3+o),lh.forEach(r=>r.setHex(i)),M0.forEach(r=>r.setHex(t)),am.forEach(r=>r.setHex(s===2?i:2571349)),Jy.setHex(s===1?i:s===2?rt:oe),cm.visible=lm.visible=eS.visible=e===0,xu.visible=s===1,nS.forEach(r=>r.visible=xu.visible),ap.scale.y=e===1?.73:.34,ap.position.y=e===1?.72:.92,Qy.scale.x=n?.5:.47;for(const{braid:r,bang:o,tie:a}of tS)r.visible=a.visible=e===2,o.scale.y=e===1?.64:n?.36:.15,o.position.y=1.02-o.scale.y/2,o.position.x=Math.sign(o.position.x)*(n?.229:.205)}function y0(n,t,e,i,s){const r=x0(n,t,e,i,rt,s);return r.yaw=r.root.rotation.y=0,{...r,color:i,accent:rt,max:38}}const sS=y0("FLASH",450,-334,16738343,24),ps=y0("Polizei",-39,-198,1205716,3),fi=y0("Feuerwehr",-26,-198,15020075,2),Ci=6123848,mi=3424305,af=10851431;function Jc(n,t,e,i){for(const s of[-1,1]){for(const[r,o,a]of[[0,.21,rt],[.014,.125,Rt]])U(n,s*(t+r),e,i,.025,o,.61,a),U(n,s*(t+r),e,i,.025,.61,o,a);[Rt,15218990,16763689].forEach((r,o)=>U(n,s*t,e+.1-o*.1,i-.65,.035,.1,.45,r))}}function cf(n,t,e,i){const s=Ve(qt,e,0,i),r=Ve(s),o=[];s.userData.army=!0,s.rotation.y=G/2;const a=n===0,c=n===2,l=a?.43:c?.61:.52,h=(u,g,x,p,m,M,v=Ci)=>U(r,u,g,x,p,m,M,v,_e),f=a?2:c?2.12:1.55,d=a?1.38:c?1.23:1;for(const u of[-1,1]){for(const g of[-1,1]){const x=Ve(s,u*d,l,g*f);o.push(x);for(const[p,m,M,v]of[[0,2*l,.55,Rt],[.29,l*1.35,.1,Ci],[.35,l*.61,.07,mi]])U(x,u*p,0,0,m,M,m,v,ts).rotation.z=G/2;if(!a)for(let p=0;p<14;p++){const m=p*G/7;U(x,0,l*Math.cos(m),l*Math.sin(m),.58,.075,.13,pt).rotation.x=m}He(x)}if(h(u*.84,1,a?2.71:c?2.99:2.26,.39,.2,.13,16774333),h(u*.88,1,a?-2.71:c?-3:-2.26,.26,.17,.1,16725540),a){h(u*d,.5,0,.68,.86,4.7,Rt);for(let g=-3;g<=3;g++)U(r,u*1.69,.49,g*.57,.53,.1,.53,Ci,ts).rotation.z=G/2,U(r,u*1.76,.49,g*.57,.25,.08,.25,mi,ts).rotation.z=G/2;for(let g=-11;g<=11;g++)h(u*d,.092,g*.215,.76,.14,.145,pt);for(let g=-3;g<=3;g++)h(u*1.53,1.06,g*.68,.55,.44,.66,[mi,Ci,af,Ci][(g+3)%4])}else h(u*d,1.24,c?2.1:1.55,.65,.16,1.42,mi),h(u*(d+.17),2.02,c?2.4:1.01,.22,.38,.2,Rt),h(u*d,.75,0,.52,.15,1.52,pt)}if(a){h(0,1.02,0,2.85,.78,5.42),h(0,1.42,-.15,2.82,.38,4.42,mi),h(0,1.96,-.24,2.48,.89,2.85).rotation.y=.02,U(r,0,2.48,-.64,1,.22,1,mi,ts),h(0,2.67,-.39,.51,.23,.27,je),h(-.93,2.97,-1.34,.04,1.61,.04,Rt);for(const[u,g,x,p]of[[2.55,.25,3.8,Ci],[1.51,.49,1.24,mi],[4.26,.4,.6,mi],[4.57,.26,.035,Rt]])U(r,0,2,u,g,x,g,p,ts).rotation.x=G/2;Jc(r,1.275,1.99,0);for(let u=0;u<8;u++)h(0,1.435,-1.74-u*.11,1.8,.07,.07,Rt)}else{const u=c?2.57:2.1,g=c?3:2.25;h(0,1.1,0,u,.83,2*g),h(0,.68,g,u+.2,.22,.18,Rt),h(0,1.21,g,.99,.52,.11,Rt);for(let M=-3;M<=3;M++)h(M*.137,1.21,g+.075,.065,.46,.05,Ci);const x=c?2.18:1.93,p=c?2:-.38,m=c?1.9:3.26;h(0,x,p,u-.19,c?1.25:.9,m,je),h(0,x+(c?.68:.49),p,u,.2,m+.14);for(const M of[-1,1]){for(const v of[-1,0,1])h(M*(u/2-.07),x,p+v*(m/2-.06),.16,c?1.26:.96,.16);h(M*(u/2-.03),1.31,p,.14,.59,m-.25,mi)}if(c){h(0,2.12,-1.03,2.68,1.85,3.85,Ci);for(let M=0;M<6;M++)h(0,2.19,-2.81+M*.71,2.75,1.79,.1,mi);h(0,2.02,-2.99,2.19,1.67,.09,mi),Jc(r,1.36,2.18,-.34)}else U(r,0,1.62,-2.26,1.04,.39,1.04,Rt,ts).rotation.x=G/2,U(r,0,1.62,-2.47,.65,.08,.65,Ci,ts).rotation.x=G/2,h(0,2.51,-.61,1.92,.1,2.25,pt),h(0,2.71,-.89,1.54,.35,1.41,af),Jc(r,1.1,1.25,.28)}return He(r),{name:t,root:s,wheels:o,yaw:G/2,truck:a||c,r:l,radius:a||c?3.14:2.38,home:s.position.clone(),color:Ci,accent:af,max:a?17:c?25:37}}const rS=[cf(0,"Panzer",-306,-243),cf(1,"Geländewagen",-306,-255),cf(2,"Transport-LKW",-306,-231)],Lo=[sS,ps,fi,...rS];for(const n of[fi,ps]){const t=n.root,e=n===fi;if(e){U(t,0,1.72,-.67,2.1,1.95,2.96,13182504);for(const i of[-1,1]){U(t,i*1.06,1.7,-.7,.06,1.46,2.44,ln);for(let s=0;s<7;s++)U(t,i*1.1,1.1+s*.2,-.7,.04,.034,2.4,pt);U(t,i*.4,2.8,-.25,.1,.1,3.8,rt)}for(let i=0;i<11;i++)U(t,0,2.8,-2+i*.34,.8,.08,.08,rt);U(t,0,1.77,1.26,2,1.62,1.03,15546927),U(t,0,2.05,1.8,1.9,.8,.08,je)}for(const i of[-1,1]){U(t,i*1.12,1,0,.05,.38,3.7,e?16771584:rt),Xt(t,e?"112":"POLIZEI",i*1.16,1.05,0,1.76,.36,i*G/2);const s=U(t,i*.58,e?2.83:1.88,e?1.26:0,.74,.3,.44,2255850);s.name=i===1?"right":"left",s.material=new dn({color:2112175})}}const S0=Ve(qt),xa=new Map,oS=new ah(1,1,1,1,.13);function lf(n,t,e,i,s,r){const o=Po[n].root;o.updateMatrixWorld(!0);const a=new me().makeRotationY(s).scale(new D(r,r,r)).setPosition(t,e,i).multiply(o.matrixWorld.clone().invert());o.traverseVisible(c=>{if(!(c instanceof ue)||c.material.map||!c.material.color)return;const l=c.geometry===_e?oS:c.geometry;xa.has(l)||xa.set(l,[]);const h=a.clone().multiply(c.matrixWorld);for(let f=0;f<(c instanceof Vi?c.count:1);f++){const d=new me;c instanceof Vi&&c.getMatrixAt(f,d),xa.get(l).push([h.clone().multiply(d),c.material.color])}})}let aS=0;for(const n of[-1,1])for(let t=-2;t<=2;t++)lf([2,4,28,9,6,5,7,29,8,11][aS++],n*13.35,20.23,t*4.65,-n*1.35,.68),lf(15+t+(n>0?5:0),t*4.5,20.25,n*13.5,n>0?G:0,.56),lf([3,24,10,25,26][t+2],t*4.5,22.7,n*16.65,(n>0?G:0)+.25,.56);const cS=new vn({roughness:.29,metalness:.28});for(const[n,t]of xa){const e=new Vi(n,cS,t.length);t.forEach(([i,s],r)=>{e.setMatrixAt(r,i),e.setColorAt(r,s)}),S0.add(e)}xa.clear();function lS(n){S0.visible=n.y>8&&Math.hypot(n.x,n.z)<100}S0.visible=!1;const hm=Array.from({length:10},()=>Ve(Re)),fm=Array.from({length:10},()=>Ve(Re));function bi(n,t,e,i,s,r,o,a=0){const c=U(hm[n],t,e,i,s,r,o,Rt,xi);M0.push(Oi(c)),c.rotation.z=a}bi(0,0,1.22,-.09,.36,.33,.36);bi(1,0,1.09,-.29,.21,.23,.22);bi(1,0,.81,-.32,.19,.59,.19,-.22);for(let n=0;n<7;n++){const t=n*G/6;bi(2,.258*Math.cos(t),.97+.19*Math.sin(t),.01,.22,.21,.49),bi(3,0,1.15,-.21+n*.07,.134,.21+.08*Math.sin(t),.14),bi(4,.26+.058*Math.sin(n*2),1-n*.081,.05,.15,.16,.17)}bi(5,-.05,1.06,.165,.54,.2,.24,.31);for(const n of[-1,1]){bi(6,n*.23,1.145,-.05,.26,.27,.25),bi(7,n*.231,.869,0,.143,.54,.44);for(let t=0;t<4;t++)bi(8,n*(.055+.06*t),1.1,.08,.113,.28-t*.026,.37,-n*.145*t);for(let t=0;t<5;t++)bi(9,n*(.225+.032*Math.sin(2*t)),.96-.098*t,-.045,.168,.22,.33)}function Je(n,t,e,i,s,r,o,a,c=0){const l=U(fm[n],t,e,i,s,r,o,a??rt,_e);a===void 0&&lh.push(Oi(l)),l.rotation.z=c}for(let n=0;n<10;n++)Je(n,0,.343,0,.548,.645,.362);for(const n of[-1,1])Je(0,n*.188,.38,.187,.12,.58,.04,Rt),Je(1,n*.112,.56,.206,.07,.29,.042,rt,-n*.9),Je(2,n*.185,.445,.203,.13,.43,.048,16763682),Je(3,n*.263,.563,0,.245,.21,.448,pt,-n*.28),Je(4,n*.15,.36,.197,.16,.17,.04,9659191),Je(5,n*.16,.28,.198,.085,.61,.038,rt),Je(6,n*.13,.5,.195,.11,.44,.037,Rt),Je(7,n*.13,.53,.2,.1,.41,.035,1582137,-n*.54),Je(8,n*.218,.06,.02,.22,.39,.39,void 0,n*.26),Je(9,n*.16,.48,.2,.27,.12,.05,oe,n*.48);Je(0,0,.36,.21,.034,.6,.03,ln);Je(1,0,.035,0,.59,.21,.392);Je(2,0,.22,.211,.56,.09,.04,rt);Je(3,0,.4,.195,.27,.28,.055,3988974,.785);Je(4,0,.649,0,.63,.128,.47,14042155);Je(5,0,.14,.22,.557,.085,.03,Rt);Je(6,0,.253,.22,.42,.31,.045,2505043);Je(7,0,.56,.224,.082,.23,.04,16725044);Je(8,0,.203,0,.579,.088,.4,16764744);Je(9,0,.685,0,.6,.096,.43,1651785);const um=["auto","v8","marine","rotor","pony","whinny","f1"],hh=new Map;let kn,Ls=0,vu="city",Mu="";const Ml=document.getElementById("sound");function fh(){const n=document.hidden||!document.getElementById("portal").hidden,t=vu+Ls+n;if(Mu!==t){Mu=t;for(const[e,i]of hh){const s=!n&&Ls===0&&vu===e?.53:0;i.gain.gain.setTargetAtTime(s,i.gain.context.currentTime,e==="skid"||Ls!==0||n?.035:.48)}}}async function hS(n,t){const e=await fetch("./audio/"+t+".mp3");if(!e.ok)throw Error(t);const i=await n.decodeAudioData(await e.arrayBuffer()),s=n.createBufferSource(),r=n.createGain();r.gain.value=0,s.buffer=i,s.loop=!0,s.connect(r).connect(n.destination),t!=="whinny"&&s.start(),hh.set(t,{source:s,gain:r}),Mu="",fh()}function dm(){if(!window.AudioContext){Ml.hidden=!0;return}if(!kn){const n=kn=new AudioContext;for(const t of["city","skid","metal","ride",...um])hS(n,t).catch(()=>{Ml.title="Ton konnte nicht vollständig geladen werden"})}kn.resume().catch(()=>{})}document.addEventListener("visibilitychange",()=>{document.hidden?kn?.suspend():kn&&Ls!==2&&kn.resume().catch(()=>{}),fh()});function fS(n,t,e){fh();const i=hh.get("skid");if(!i)return;const s=i.gain.context.currentTime;i.gain.gain.setTargetAtTime(Ls===2||e||document.hidden?0:t*.65,s,.055),i.source.playbackRate.setTargetAtTime(.87+.25*t,s,.08)}let cp=0;function uS(n,t,e,i){if(!kn)return;const s=kn.currentTime;for(const r of um){const o=hh.get(r);if(!o)continue;const a=Ls!==2&&!e&&!document.hidden;if(r==="whinny"){if(a&&i&&s>cp){cp=s+12+Math.random()*22;const l=kn.createBufferSource();l.buffer=o.source.buffer,l.connect(o.gain),l.start()}o.gain.gain.setTargetAtTime(a&&i?.34:0,s,.08);continue}const c=r==="pony"?.52+Math.abs(t)*.062:r==="rotor"?1:.66+Math.min(.94,Math.abs(t)/(r==="f1"?48:33));o.source.playbackRate.setTargetAtTime(c,s,.15),o.gain.gain.setTargetAtTime(a&&n===r&&(r!=="pony"||Math.abs(t)>.45)?.41:0,s,.08)}}const yl=document.getElementById("radio");Ml.onclick=()=>yl.hidden=!yl.hidden;["1 · City-Action","2 · Offroad-Metal","3 · Reitmusik","Nur Effekte","Ton aus"].forEach((n,t)=>{const e=document.createElement("button");e.textContent=n,yl.append(e),e.onclick=()=>{Ls=t<3?0:t-2,t<3&&(vu=["city","metal","ride"][t]),yl.hidden=!0,Ml.textContent=t<3?"♫ Radio "+(t+1):n,dm(),fh()}});let ea;function pm(n){if(!kn)return;if(n&&!ea){const e=kn.createOscillator(),i=kn.createGain();i.gain.value=0,e.type="triangle",e.connect(i).connect(kn.destination),e.start(),ea={tone:e,level:i}}if(!ea)return;const t=kn.currentTime;ea.tone.frequency.value=Math.floor(t*2)%2?440:585,ea.level.gain.setTargetAtTime(n&&!document.hidden&&Ls!==2?.18:0,t,.03)}const Vs=n=>document.getElementById(n),Oo=document.createElement("div");Oo.id="response";Oo.innerHTML='<div id="dispatch"></div><button id="beacon">Blaulicht</button><button id="horn">Martinshorn</button><button id="help"></button>';Vs("roadHud").append(Oo);Oo.hidden=!0;const Ys=new ee,Gs=new ee,ns=new ee,As=new ee;qt.add(Ys,As);Ys.add(Gs,ns);U(Gs,0,.7,0,4,1.1,2,15905059);U(Gs,.36,1.52,0,2.1,.8,1.78,3490659);U(Gs,-1.62,1.56,0,1.14,.12,2,16748050).rotation.z=.88;for(const n of[-1,1])for(const t of[-1,1])U(Gs,n*1.35,.46,t*.98,.75,.75,.3,1185830,new fn(.5,.5,1,14).rotateX(Math.PI/2));for(let n=0;n<5;n++)U(Gs,n*1.8-3.6,.6,2,.75,1.2,.75,16737587,new Xn(.5,1,10)),U(Gs,n*1.8-3.6,.52,2,.47,.21,.47,16777215);for(let n=0;n<17;n++){const t=U(ns,Math.sin(n*8)*3,0,Math.cos(n*23)*1.5,1.7,1,1.7,16748312,new Xn(.65,1,7));t.material=new dn({color:[16736294,16756244,16768312][n%3]})}for(let n=0;n<40;n++)U(As,0,0,0,.38,.38,.38,n%3?3788031:11534335,new ja(.5));const uh=new ee;Ys.add(uh);U(uh,0,8,0,2,3,2,16760118,new Xn(.5,1,8).rotateZ(Math.PI));for(let n=0;n<4;n++)Xt(uh,"EINSATZ",Math.sin(n*Math.PI/2)*1.6,10,Math.cos(n*Math.PI/2)*1.6,5.6,1,n*Math.PI/2);let co,Ds=!1,Is=!1,po=!1,so=0,va=!1;const Ba=Ys.position;function dS(){return Ys.visible?[Ba.x,Ba.z]:void 0}function b0(){Ys.visible=As.visible=!1,Oo.hidden=!0,co=void 0,Ds=Is=po=va=!1,so=0,pm(!1);for(const n of[fi,ps])mm(n,!1)}function mm(n,t){for(const e of["left","right"]){const i=n.root.getObjectByName(e);i.material.color.setHex(t&&performance.now()%440<220==(e==="left")?6486783:1653180),i.scale.y=t?.46:.3}}b0();function pS(n){b0(),co=n,Ds=!0,Ys.visible=!0;const[t,e]=[[-125,-150],[75,-270],[-175,-350],[125,-430],[25,-110],[175,-550]][Math.floor(Math.random()*6)];Ba.set(t,0,e-5),ns.visible=n===fi,Gs.visible=!ns.visible}Vs("beacon").onclick=()=>Ds=!Ds;Vs("horn").onclick=()=>Is=!Is;Vs("help").onclick=()=>{va||(po=!0)};function mS(n,t){const e=n===fi||n===ps;Oo.hidden=!e||t,pm(e&&Is&&!t);for(const i of[fi,ps])mm(i,i===n&&Ds);Vs("beacon").classList.toggle("on",Ds),Vs("horn").classList.toggle("on",Is),e||(Ds=Is=!1,po=!1,As.visible=!1)}function gS(n,t,e){if(!co&&t!==fi&&t!==ps)return;const i=performance.now()/1e3;As.visible=!1;const s=Vs("dispatch"),r=Vs("help");if(r.hidden=!0,s.textContent=va?"Einsatz geschafft!":co?"Anderes Einsatzfahrzeug benötigt":"Freie Fahrt · Aufträge in der Leitstelle",!co||va||(uh.position.y=Math.sin(i*3)*.65,ns.children.forEach((d,u)=>{d.scale.y=(4+2*Math.sin(u+i*6))*(1-so),d.position.y=d.scale.y/2}),t!==co))return;const o=t.root.position,a=Ba.x-o.x,c=Ba.z-o.z,l=Math.hypot(a,c),h=["↑","↖","←","↙","↓","↘","→","↗"][Ue.euclideanModulo(Math.round((Math.atan2(a,c)-t.yaw)*4/Math.PI),8)],f=ns.visible?"Brand":"Unfall";if(s.textContent=f+" · "+h+" "+Math.round(l)+" m"+(l<19?" · Anhalten":""),l>=19||Math.abs(e)>1){po=!1;return}r.hidden=!1,r.textContent=po?Math.floor(so*100)+" %":ns.visible?"Wasser marsch!":"Unfallhilfe",po&&(s.textContent=ns.visible?"Lösche Brand …":"Sichere Unfallstelle …",so=Math.min(1,so+n/3),ns.visible&&(As.visible=!0,As.children.forEach((d,u)=>{const g=(i*1.72+u/40)%1;d.position.set(o.x+a*g,2.9+g*7-g*g*9,o.z+c*g+g*.36*Math.sin(16*i+u))})),so>=1&&(va=!0,Ys.visible=As.visible=!1,r.hidden=!0,Ds=Is=!1,s.textContent="Einsatz geschafft!"))}function _S(n){return Is&&(n===fi||n===ps)}const gm='meta[name="game-version"]',ka=document.querySelector(gm).content,Ma=document.querySelector("#checkUpdate"),_m=document.querySelector("#updateNotice"),lp=document.querySelector("#updateText"),Sl=document.querySelector("#installUpdate"),bl=document.querySelector("#later");Ma.textContent=ka+" · Nach Updates suchen";let Qc="",xm="",tl=0;const mo=new URL(location.href),vm=mo.searchParams.get("mwUpdate");vm&&(mo.searchParams.delete("mwUpdate"),history.replaceState(history.state,"",mo));function ca(n,t=!1){if(lp.textContent=n,n.includes("Monster Wheels")){const e=new Image;e.src="./monster-wheels.webp",e.alt="Monster Wheels",e.className="wordmark";const[i,s]=n.split("Monster Wheels");lp.replaceChildren(i,e,s)}_m.hidden=!1,Sl.hidden=!t,bl.textContent=t?"Später":"OK"}vm===ka&&ca("Update installiert · Monster Wheels "+ka);function xS(n){if(!/^\d+\.\d+\.\d+$/.test(n))return!1;const t=n.split(".").map(Number),e=ka.split(".").map(Number);return(t[0]-e[0]||t[1]-e[1]||t[2]-e[2])>0}async function Dr(n=!1,t=!1){if(Ma.disabled||!n&&(document.hidden||Date.now()-tl<3e4))return;tl=Date.now(),Ma.disabled=Sl.disabled=bl.disabled=!0,n&&ca(t?"Update wird vorbereitet …":"Suche nach Updates …");const e=new AbortController,i=setTimeout(()=>e.abort(),9e3);try{const s=new URL("./index.html",mo);s.searchParams.set("check",String(tl));const r=await fetch(s,{cache:"no-store",signal:e.signal});if(!r.ok)throw Error();const o=new DOMParser().parseFromString(await r.text(),"text/html"),a=o.querySelector(gm)?.content;if(!a||!/^\d+\.\d+\.\d+$/.test(a))throw Error();if(!xS(a)){n&&ca("Monster Wheels "+ka+" ist aktuell.");return}if(t&&a===Qc){const c=Array.from(o.querySelectorAll("script[type=module][src],link[rel=stylesheet]"));if(!c.length)throw Error();await Promise.all(c.map(async l=>{const h=new URL(l.getAttribute("src")||l.getAttribute("href"),s);if(h.origin!==location.origin)throw Error();const f=await fetch(h,{signal:e.signal});if(!f.ok||f.headers.get("content-type")?.includes("text/html"))throw Error();await f.arrayBuffer()})),mo.searchParams.set("mwUpdate",a),location.replace(mo.href);return}Qc=a,(n||a!==xm)&&ca("Update "+a+" verfügbar. Beim Installieren startet das Spiel neu.",!0)}catch{n&&ca("Update gerade nicht erreichbar. Du kannst weiterspielen und es später erneut versuchen.",!!Qc)}finally{clearTimeout(i),Ma.disabled=Sl.disabled=bl.disabled=!1}}bl.onclick=()=>{_m.hidden=!0,xm=Qc};Ma.onclick=()=>Dr(!0);Sl.onclick=()=>Dr(!0,!0);window.addEventListener("online",()=>{tl=0,Dr()});document.addEventListener("visibilitychange",()=>Dr());window.addEventListener("pageshow",()=>Dr());setInterval(()=>Dr(),6e4);Dr();const Ha=1800,Bo=new Qe,Va=new Ln(new Float32Array(Ha*12),3).setUsage(Ou),go=new Ln(new Float32Array(Ha*16),4).setUsage(Ou);Bo.setAttribute("position",Va);Bo.setAttribute("color",go);const Mm=[];for(let n=0;n<Ha*4;n+=4)Mm.push(n,n+1,n+2,n+1,n+2,n+3);Bo.setIndex(Mm);Bo.setDrawRange(0,0);const ym=new ue(Bo,new dn({vertexColors:!0,transparent:!0,side:On,depthWrite:!1}));ym.frustumCulled=!1;qt.add(ym);let hf=0,el=0;const ff=[new D,new D];let ro=!1,_o=0;function tc(){_o=0,ro=!1}function vS(n,t,e,i){if(!i||e<6)return tc(),0;const s=Ue.smoothstep(e,7,23)*t;return _o=Ue.damp(_o,s,s===0?9:6,n),_o*.31}function MS(n,t,e){const i=Math.abs(_o);if(i<.12){ro=!1;return}const s=Math.cos(t),r=Math.sin(t);ro&&Math.hypot(ff[0].x-n.x,ff[0].z-n.z)>6&&(ro=!1);for(let o=0;o<2;o++){const a=e[o*2].position,c=n.x+s*a.x+r*a.z,l=n.z-r*a.x+s*a.z,h=ff[o];if(ro){const f=Math.hypot(c-h.x,l-h.z);if(f<.16)continue;const d=.16*(l-h.z)/f,u=.16*(h.x-c)/f,g=hf*4;for(let x=0;x<4;x++){const p=x%2?1:-1;Va.setXYZ(g+x,(x<2?h.x:c)+p*d,.048,(x<2?h.z:l)+p*u),go.setXYZW(g+x,.009,.009,.012,.12+i*.65)}hf=(hf+1)%Ha,el=Math.min(el+1,Ha),Bo.setDrawRange(0,el*6),Va.needsUpdate=go.needsUpdate=!0}h.set(c,0,l)}ro=!0}function yS(n,t){let e=0;for(let i=0;i<el*4;i+=4){if(!go.getW(i))continue;const s=Va.getX(i)-n,r=Va.getZ(i)-t;if(!(s*s+r*r>10.24)){for(let o=0;o<4;o++)go.setW(i+o,0);e++}}return e&&(go.needsUpdate=!0),e}const SS=new Ti(1,14,10),uf=new Xn(1,1,6);function Oe(n,t,e,i,s,r,o,a,c=SS){return U(n,t,e,i,s,r,o,a,c)}const ya=1316377,hp=16772308;function bS(n,t){const e=new ee,i=new ee,s=new ee;e.add(i),i.add(s),qt.add(e);const r=n?[7439507,9018020,5399410][t%3]:[12482880,10310697,12814670][t%3],o=n?13292759:13736543,a=[];if(Oe(i,0,.53,0,.52,.52,n?1.18:.82,r),Oe(i,0,.39,.2,.48,.38,.72,o),n){Oe(i,0,.43,-.82,.35,.32,.78,r),Oe(i,0,.78,.62,.44,.61,.45,r).rotation.x=.36;for(let l=0;l<12;l++){const h=l*2.4;Oe(i,.43*Math.sin(h),.53+.47*Math.cos(h),.55*Math.cos(l*4),.081,.065,.115,5399665)}}s.position.set(0,n?1.12:.94,.77),Oe(s,0,0,0,.42,.4,.46,r),Oe(s,0,-.08,.32,.36,.28,.3,n?o:8406819);for(const l of[-1,1]){if(!n)Oe(s,.26*l,.33,-.12,.112,.14,.08,5648412),Oe(s,.26*l,.35,-.06,.072,.089,.036,14850938),Oe(s,.12*l,-.04,.595,.05,.038,.03,ya);else{Oe(s,.125*l,-.093,.51,.167,.137,.135,hp);for(let h=0;h<3;h++)Oe(s,.31*l,-.08-h*.046,.58,.24,.009,.012,hp).rotation.z=l*(.18-h*.18)}Oe(s,.296*l,.092,.298,.078,.082,.077,ya),Oe(s,.299*l,.12,.362,.024,.024,.019,16777215);for(const h of[-1,1]){const f=n?Oe(e,l*(h===1?.59:.17),.16,h===1?.22:-1.55,.18,.09,.46,r):Oe(e,l*.305,.245,h*.48,.139,.275,.14,6501400);f.rotation.y=l*(n?-.55:.04),a.push(f)}}n&&Oe(s,0,.013,.62,.092,.066,.059,ya),He(s),He(i);const c=(n?1.07:.96)*(t%4===2?.76:1);return e.scale.setScalar(c),{group:e,body:i,head:s,limbs:a,seal:n}}function ES(){const n=new ee,t=new ee;qt.add(n),n.add(t),t.position.z=-1.24;const e=3362665;Oe(n,0,0,.15,.61,.62,2.1,e),Oe(n,0,-.23,.42,.57,.45,1.81,13885664),Oe(n,0,.88,-.15,.12,1.25,.55,e,uf).rotation.x=-.33,Oe(t,0,0,-.63,.32,.33,1.18,e);for(const i of[-1,1]){Oe(t,0,i*.31,-1.62,.105,1.32,.37,e,uf).rotation.x=i>0?-.56:G+.56,Oe(n,i*.83,.04,.16,.24,1.63,.51,e,uf).rotation.z=-i*1.35,Oe(n,i*.362,.125,1.72,.071,.071,.086,ya);for(let s=0;s<3;s++)Oe(n,i*.543,.04,.84+s*.125,.034,.21,.023,ya)}return He(n),He(t),{g:n,tail:t}}const E0=(n,t)=>new D(os.x+t*Math.sin(n),0,os.z+t*Math.cos(n));function wS(n,t){for(let e=0;e<160;e++){const i=n+(e%2?1:-1)*Math.ceil(e/2)*.003;let s=!0;for(let r=0;r<200;r++){const o=r*G/100,a=i+.009*Math.sin(o),c=(t+14)*.5*we(Math.cos(o)*1.24,-1,1)+(t-14)*.5;if(c<0)continue;const l=E0(a,zs(a)+c);if(l.z>894||rs(l.x,l.z,1.2,1.1)){s=!1;break}}if(s)return i}return n}const TS=[3.09,3.24,2.82,3.48,2.31,2.08,1.41,1.29,.19,-.24,-1.1,-1.24,-2.05,-2.24].map((n,t)=>{const e=wS(n,t<4?5:21);return{...bS(t%2===1,t),angle:e,limit:t<4?5:21}}),AS=Array.from({length:6},ES);function fp(n,t){const e=t*(.048+n*.002)+n*1.08+G;return E0(e,zs(e)*(.79+.073*Math.sin(3*e+n)))}let df=0,pf=0;function Sm(n,t){const e=t.z>246;TS.forEach(({group:i,head:s,body:r,limbs:o,seal:a,angle:c,limit:l},h)=>{if(!e){i.visible=!1;return}const f=n*(.104+.006*(h%4))+h*1.87,d=we(Math.cos(f)*1.24,-1,1),u=(l+14)*.5*d+(l-14)*.5,g=c+.009*Math.sin(f),x=E0(g,zs(g)+u);i.visible=x.distanceToSquared(t)<155**2,i.position.copy(x),i.rotation.y=c+Math.atan2(.115*Math.cos(f),-Math.sin(f));const p=Ue.smoothstep(-u,0,2.5),m=n*(a?4:8)+h,M=1-Ue.smoothstep(Math.abs(d),.9,1);i.position.y=p*(-.61+.048*Math.sin(n*3+h))+(a?-.085:.024)*(1-p)+M*.039*Math.sin(m),s.rotation.y=.27*Math.sin(n*1.48+h),s.rotation.x=(a?-.15:.24)+.17*Math.sin(n*1.84+h),r.rotation.x=a?.1*Math.sin(m)*M:0,o.forEach((v,_)=>{v.rotation.x=M*(_===0||_===3?1:-1)*.52*Math.sin(m),a&&(v.rotation.y=(_<2?1:-1)*(.51+.32*Math.sin(m)))})}),e&&n>df+2&&(pf=(pf+1+Math.floor(Math.random()*5))%6,df=n+3+Math.random()*7),AS.forEach(({g:i,tail:s},r)=>{if(!e){i.visible=!1;return}const o=fp(r,n),a=fp(r,n+.05).sub(o);i.visible=o.distanceToSquared(t)<210**2,i.position.copy(o),i.position.y=-.19+.105*Math.sin(n*2+r),i.rotation.y=Math.atan2(a.x,a.z);const c=we((n-df)/1.7,0,1);i.rotation.x=0,r===pf&&c>0&&c<1&&(i.position.y+=18*c*(1-c),i.rotation.x=.93*(2*c-1)*Math.min(1,12*c,12*(1-c))),s.rotation.y=.44*Math.sin(n*5+r),i.rotation.z=.07*Math.cos(n*3+r)})}const Li=new Vi(new Za(1),new vn({color:16777215}),120);qt.add(Li);Li.frustumCulled=!1;Li.count=0;const Es=[],Bc=new Ke;let up=0;function RS(n,t,e){const i=Math.min(.09,n-up);if(up=n,t&&Math.abs(e)>2){t.root.updateMatrixWorld(!0);for(const s of t.wheels){const r=s.getWorldPosition(new D);if(xr(r.x,r.z)<.055||t.root.position.y>re(r.x,r.z)+1.2)continue;r.y=re(r.x,r.z)+.32;const o=Math.sign(s.position.x);for(let a=0;a<Math.ceil(i*46)&&Es.length<120;a++){const c=new D(o*(1+Math.random()*4),1.2+Math.random()*Math.min(5,Math.abs(e)*.35),-e*(.08+Math.random()*.24)).applyQuaternion(t.root.quaternion);Es.push({p:r.clone(),v:c,age:0,blue:_1(r.x,r.z),size:.045+Math.random()*.115})}}}for(let s=Es.length-1;s>=0;s--){const r=Es[s];r.age+=i,r.v.y-=16*i,r.p.addScaledVector(r.v,i),(r.age>.83||r.p.y<re(r.p.x,r.p.z))&&Es.splice(s,1)}Es.forEach((s,r)=>{Bc.position.copy(s.p),Bc.scale.set(s.size,s.size*1.32,s.size),Bc.updateMatrix(),Li.setMatrixAt(r,Bc.matrix),Li.setColorAt(r,new Kt(s.blue?8775423:6829591))}),Li.instanceColor&&(Li.instanceColor.needsUpdate=!0),Li.count=Es.length,Li.visible=!!Es.length,Li.instanceMatrix.needsUpdate=!0}const mr=Array.from({length:144},(n,t)=>new at(t%9*50-200,Math.floor(t/9)*40-630)),El=mr.map((n,t)=>[t-9,t+9,t-1,t+1].filter(e=>mr[e]&&mr[e].distanceTo(n)<=50)),dp=new Map,yu=new Map;let wl=0;const Su=(n,t)=>n*144+t;function CS(){const n=El.map(i=>i.slice()),t=[0],e=[];for(;t.length;){const i=t[t.length-1],s=t[t.length-2],r=n[i];if(!r.length){e.push(t.pop());continue}const o=r.indexOf(i+i-s),a=r.findIndex(c=>c!==s);t.push(r.splice(Math.max(0,o>=0?o:a),1)[0])}return e.pop(),e}const hr=CS();function pp(n,t){const e=mr[t].clone().sub(mr[n]).normalize();return{dir:e,side:new at(-e.y,e.x).multiplyScalar(2.85)}}function bm(n,t,e){const i=pp(n,t),s=pp(t,e),r=mr[t],o=mr[n].clone().add(i.side).addScaledVector(i.dir,9),a=r.clone().add(i.side).addScaledVector(i.dir,-9),c=r.clone().add(s.side).addScaledVector(s.dir,9),l=new Yu(a,a.clone().addScaledVector(i.dir,5),c.clone().addScaledVector(s.dir,-5),c);l.arcLengthDivisions=16;const h=a.distanceTo(o);return{start:o,dir:i.dir,turn:l,road:h,length:h+l.getLength()}}const Tl=[];function Em(n,t){let e=1/0,i=n;for(const s of El[t]){if(s===n)continue;const r=Su(t,s),a=Tl.filter(c=>c.a===t&&c.b===s||c.b===t&&c.c===s).length*6+Math.max(0,8-(wl-(dp.get(r)??-10)))+Math.random()*3+(yu.get(r)??0)*.24;a<e&&(e=a,i=s)}return dp.set(Su(t,i),wl),i}function PS(n,t,e){const i=e>=24?(e-24)*hr.length/2:-1,s=i>=0?hr[i]:(e*53+29)%144,r=i>=0?hr[i+1]:El[s][e%El[s].length],o=i>=0?hr[i+2]:Em(s,r),a=[];if(i>=0){U(n,0,1.7,-.85,2.1,1.85,2.7,16029460),U(n,0,2.7,-.85,2.13,.14,2.73,13885662),Xt(n,"CITY CLEAN",0,1.78,-2.23,1.86,.52,Math.PI),U(n,0,2.32,1.4,.4,.42,.4,16759581);for(const c of[-1,1]){const l=new ee;n.add(l),l.position.set(c*1.25,.18,2),a.push(l),U(n,c*1.08,1.52,-.96,.08,.42,2.45,15988702),U(l,0,.2,0,1.95,.28,1.95,14714649,new fn(.42,.5,1,16));for(let h=0;h<8;h++)U(l,.92*Math.cos(h*Math.PI/4),0,.92*Math.sin(h*Math.PI/4),.38,.29,.38,h%2?1581101:5397862)}}Tl.push({g:n,light:t,a:s,b:r,c:o,index:i,brush:a,leg:bm(s,r,o),dist:5+e%13,pace:i>=0?7:e===23?16:9+e%5,offset:0,yielding:!1,passed:!1,delay:0,clean:0})}const eo=new at,kc=new at;function LS(n,t,e,i,s){wl+=n;let r=!1;const o=e&&s!==void 0&&t.y<2.8,a=Math.sin(s??0),c=Math.cos(s??0);for(const l of Tl){let h=l.leg;const f=l.g.position.x-t.x,d=l.g.position.z-t.z,u=f*a+d*c,g=Math.abs(f*c-d*a),x=Math.abs(h.dir.x*a+h.dir.y*c)>.72;!o||g>24||u>12?l.passed=!1:l.yielding&&u<-10&&(l.passed=!0);const p=o&&!l.passed&&u>-4&&u<64&&g<(x?10:21),m=l.c-l.b===l.b-l.a,M=l.dist>h.road&&!m,v=p&&!M&&(x||g>8);l.yielding=v||l.yielding&&o&&!l.passed&&u>-10&&u<68&&g<22&&!M;const _=l.dist>=h.road-.35&&l.dist<=h.road,y=Tl.some(z=>z!==l&&(z.a===l.a&&z.b===l.b&&z.dist>l.dist&&z.dist-l.dist<6.7||_&&(z.b===l.b&&z.dist>z.leg.road||z.a===l.b&&z.b===l.c&&z.dist<7)));l.delay=Math.max(0,l.delay-n);const A=l.passed&&x&&g<5&&u<0&&u>-9;if(!y&&!l.delay&&!l.yielding&&!A&&(l.dist+=n*(l.dist>=h.road&&l.c-l.b!==l.b-l.a?Math.min(l.pace,7):l.pace)),l.dist>=h.length){l.dist-=h.length;const z=Su(l.a,l.b);yu.set(z,(yu.get(z)??0)+1),l.a=l.b,l.b=l.c,l.index>=0?(l.index=(l.index+1)%hr.length,l.c=hr[(l.index+2)%hr.length]):l.c=Em(l.a,l.b),l.leg=h=bm(l.a,l.b,l.c)}if(l.dist<=h.road)eo.copy(h.start).addScaledVector(h.dir,l.dist),kc.copy(h.dir);else{const z=(l.dist-h.road)/(h.length-h.road);h.turn.getPointAt(z,eo),h.turn.getTangentAt(z,kc)}const C=kc.x,R=kc.y,S=l.yielding?l.index>=0?-2.8:-3.45:0,b=S-l.offset;l.offset=Ue.damp(l.offset,S,l.yielding?5:2,n);const P=t.x-eo.x-R*l.offset,F=t.z-eo.y+C*l.offset,V=P*R-F*C,k=P*C+F*R;if(e&&t.y<2.8&&Math.abs(V)<2.44&&Math.abs(k)<4.4){const z=2.44-Math.abs(V),W=4.4-Math.abs(k),j=z<W?z*Math.sign(V||1):0,X=z>=W?W*Math.sign(k||1):0,ct=t.x+(j*R+X*C)*.45,yt=t.z+(-j*C+X*R)*.45,Ct=i(ct,yt,2.35);Ct&&(t.x=ct,t.z=yt),l.offset=Ue.clamp(l.offset-j*(Ct?.55:1),l.yielding?-3.6:-2.6,2.6),l.dist=Ue.clamp(l.dist-X*(Ct?.55:1),0,h.length-.001),l.delay=.32,r=!0}l.g.position.set(eo.x+R*l.offset,0,eo.y-C*l.offset),l.g.rotation.y=Math.atan2(C,R)+b*.065,l.index>=0&&(l.brush.forEach((z,W)=>z.rotation.y+=n*(W?11:-11)),(l.clean-=n)<=0&&(yS(l.g.position.x+C*2,l.g.position.z+R*2),l.clean=.09)),l.light.forEach((z,W)=>{z.material.emissive.setHex(Math.floor(wl*6)%2===W?1085439:0),z.material.emissiveIntensity=4})}return r}const DS=[0,1,2].map(Ky),{lap:IS,route:US}=us;let mp=0;function NS(n,t,e,i){mp+=n*18,DS.forEach((s,r)=>{let[o,a,c]=US(mp+IS*r/3+9);const l=t.x-o,h=t.z-a,f=l*Math.cos(c)-h*Math.sin(c),d=l*Math.sin(c)+h*Math.cos(c),u=Math.max(0,1-Math.abs(d)/16)*Math.max(0,1-Math.abs(f)/5.5),g=!e&&t.y<10?(f>0?-1:1)*5.5*u:0;o+=Math.cos(c)*g,a-=Math.sin(c)*g;const x=Math.abs(o)<8&&Math.abs(c)<.35&&a>67?Math.max(0,3.6+.27*(a-67)-.034*(a-67)**2):0,p=Math.max(re(o,a),x),m=s.root.userData.push??=new at;m.multiplyScalar(Math.exp(-n*2));const M=new at(t.x-o-m.x,t.z-a-m.y),v=M.length();e&&v<4.35&&Math.abs(t.y-p)<2&&(M.normalize().multiplyScalar(Math.min(.16,(4.35-v)*.48)),m.sub(M),i(t.x+M.x,t.z+M.y,2.4)&&(t.x+=M.x,t.z+=M.y)),s.root.position.set(o+m.x,p,a+m.y);const _=x>0?.27-.068*(a-67):(re(o+Math.sin(c),a+Math.cos(c))-re(o-Math.sin(c),a-Math.cos(c)))*.5;s.root.rotation.set(-Math.atan(_),c,Math.atan((re(o+Math.cos(c),a-Math.sin(c))-re(o-Math.cos(c),a+Math.sin(c)))*.5),"YXZ");for(const y of s.wheels)y.rotation.x+=n*18/s.r})}const la=48,gp=[16729258,16764470,3407871,10844927].map((n,t)=>{const e=new ni(1,1,1,la-1),i=new Float32Array(la*6);for(let r=0;r<la*2;r++)new Kt(n).multiplyScalar((1-Math.floor(r/2)/la)**1.4).toArray(i,3*r);e.setAttribute("color",new Ln(i,3));const s=new ue(e,new dn({vertexColors:!0,transparent:!0,side:On,depthWrite:!1,blending:nl}));return s.visible=!1,s.frustumCulled=!1,qt.add(s),s});let Hc=0,Vc=0;function w0(n,t,e=0){if(!t){Vc=Hc=0;for(const i of gp)i.visible=!1;return}Hc+=n,!(Hc<.022)&&(Hc%=.022,Vc=Math.min(la,Vc+1),gp.forEach((i,s)=>{const r=i.geometry.attributes.position,o=r.array;o.copyWithin(6,0,o.length-6);for(let a=0;a<2;a++){const c=(s-1.5)*.117+(a-.5)*.15;r.setXYZ(a,t.x-1.33*Math.sin(e)+c*Math.cos(e),t.y+1.23+c*.38,t.z-1.33*Math.cos(e)-c*Math.sin(e))}r.needsUpdate=!0,i.geometry.setDrawRange(0,(Vc-1)*6),i.visible=!0}))}const T0=[];function wm(){const n=new ee;return qt.add(n),n}for(let n=0;n<26;n++){const t=n>=20&&n<=22,e=n>=16&&n<20,i=n===23,s=n%3===0,r=wm(),o=t?14165281:e?1204176:i?6422321:[13453657,6790587,14911267,3236937][n%4],a=(l,h,f,d,u,g,x)=>U(r,l,h,f,d,u,g,x);a(0,.68,0,2,.81,4.35,o),a(0,1.31,-.23,1.83,s||t?1:.69,i?1:s||t?3:2.41,2572633),i||a(0,s||t?1.83:1.69,-.23,1.91,.12,s||t?3:2.44,o);const c=[];for(const l of[-1,1]){for(const h of[-1,1])U(r,l*.95,.42,h*1.41,.4,.83,.83,1645603,new fn(.5,.5,1,10).rotateZ(G/2));if(a(l*.65,.78,2.2,.46,.21,.08,16776363),t||e){a(l*1.02,.92,0,.08,.3,3.8,15204179),Xt(r,t?"FEUERWEHR":"POLIZEI",l*1.06,1.1,0,2.6,.47,l*G/2);const h=a(l*.48,2.05,.74,.58,.25,.42,1465305);t&&(h.position.y=2.78),h.material=h.material.clone(),c.push(h)}if(t){a(0,1.66,-.81,2,1.65,2.68,o),a(l*1.01,1.71,-.81,.06,1,2.2,11188158),a(l*.4,2.56,0,.1,.1,4,11583178);for(let h=0;h<9;h++)a(0,2.54,h*.44-1.8,.82,.1,.09,16777215)}if(i){a(l*1.25,1.44,-1.34,.23,1.6,2,9583816).rotation.z=-l*.63,a(l*.22,2.17,.29,.39,.29,.15,195327),a(l*.49,1.28,1.99,.23,.22,.21,16726302);for(let h=0;h<4;h++)a(l*(.15+h*.11),2.64,-.17,.24,.63,.53,16777215).rotation.z=-l*.25*h}}if(i){a(0,1.56,0,.86,.81,.62,16777215),a(0,2.14,-.08,.82,.76,.66,16759938),a(0,1.07,1.74,1.44,.68,1.63,o),a(0,.89,2.5,1.27,.13,.22,2569280);for(let l=0;l<8;l++)a(0,1+l*.14,-2-l*.25,.74-l*.07,.51,.55,o),a(0,1.35+l*.14,-2-l*.25,.24,.35,.29,16736529)}if(He(r),n===22){r.position.set(-75,0,-198.5);continue}PS(r,n===20?c:[],n)}function Tm(n){const t=wm(),e=n?4543280:15620223;U(t,0,1.08,0,.48,.66,.33,e),U(t,0,1.61,0,.39,.45,.39,15907458),U(t,0,1.85,0,.46,.16,.45,n?e:6305314),U(t,0,1.68,-.22,.42,n?.12:.62,.17,n?e:6305314),n&&U(t,0,1.81,0,.66,.07,.63,e);const i=[],s=[];for(const r of[-1,1])i.push(U(t,r*.31,1.18,.18,.15,.65,.16,e)),s.push(U(t,r*.14,.41,0,.21,.8,.23,2572117)),U(t,r*.095,1.65,.2,.045,.05,.02,2106155);return{g:t,arms:i,legs:s}}for(let n=0;n<6;n++){const t=rm(0,"",[11494188,15459545,4404010][n%3],3678240,16499538,16514542),e=n<3?27:58,i=66+n%3*6,s=n%3===0?Tm(!1):null;s&&(s.g.position.set(i+1.1,0,e+2),s.g.rotation.y=-G/2,U(s.g,0,1.24,.62,.18,.16,.34,16749602)),T0.push((r,o)=>{const a=r*.32+n,c=s?0:Math.sin(a);t.root.position.set(i+1.4*c,0,e+6*c),t.root.rotation.y=s?0:.22+G*(1-Math.tanh(6*Math.cos(a)))/2,t.animate(o,s?0:Math.abs(Math.cos(a))*.45,!1),t.head.rotation.x=s?.34+.12*Math.sin(r*2):.89*Math.pow(c,8),s?.arms.forEach((l,h)=>l.rotation.x=-1.38+.35*Math.sin(3*r+h))})}const mf=Tm(!0);T0.push(n=>{const t=n*.22;mf.g.position.set(87+Math.sin(t)*4,0,116+Math.cos(t)*1.5),mf.g.rotation.y=Math.atan2(4*Math.cos(t),-1.5*Math.sin(t)),mf.legs.forEach((e,i)=>e.rotation.x=.35*Math.sin(4*n+i*G))});let _p=0;function FS(n){_p+=n;for(const t of T0)t(_p,n)}const xp=[Po.filter(n=>!n.truck),Po.filter(n=>n.truck),xl,om],Di=n=>document.getElementById(n),gf=Di("showroom"),na=Di("turntable"),ia=Di("list");function zS(n,t){const e=new Ya,i=new zn(36,1,.1,80);e.background=new Kt(1055788);const s=new Ro(16773080,2.4),r=new Ro(11922175,3);s.position.set(4,8,5),r.position.set(-5,3,-4),e.add(s,r,new Gl(16775935,9018048,2.1));const o=new ue(new fn(3.38,3.55,.21,64),new vn({color:3426657}));o.position.y=-.12;const a=new ue(new Vn(3.31,.04,8,80),new dn);a.rotation.x=Math.PI/2,e.add(o,a);let c=1,l=!1,h=0,f=0;const d=[0,0,0,0],u=()=>xp[f][d[f]];function g(M){d[f]=M,c=.98;const v=u();a.material.color.setHex(v.accent),Di("modelName").textContent=v.name,Di("detail").textContent="index"in v?["Pferd · Reiten","Einhorn · Zauberflug","Alihorn · Reiten & Fliegen","Pegasus · Reiten & Fliegen","Hubschrauber · 115 km/h"][v.index]:(v.truck?"Monstertruck":"Stadtflitzer")+" · "+Math.round(v.max*3.6)+" km/h",Di("choose").textContent="index"in v?v.index===4?"Einsteigen  ›":"Losreiten  ›":"Losfahren  ›",Array.from(ia.children).forEach((_,y)=>_.setAttribute("aria-pressed",String(M===y)))}function x(M){f=M,gf.hidden=!1,document.body.classList.add("selecting"),Array.from(Di("tabs").children).forEach((v,_)=>v.setAttribute("aria-pressed",String(_===M))),ia.dataset.tab=String(M),ia.replaceChildren(),xp[M].forEach((v,_)=>{const y=document.createElement("button"),A=document.createElement("span"),C=R=>"#"+R.toString(16).padStart(6,"0");if(A.style.background="linear-gradient(115deg,"+C(v.color)+" 56%,"+C(v.accent)+" 57%)",v.name==="PRISMA"&&(A.style.background="linear-gradient(120deg,#ff3a8b,#ffdd25,#22edc0,#795aff)"),y.append(A,v.name),"index"in v){const R=document.createElement("small");R.textContent=["Pferd","Einhorn","Alihorn","Pegasus","Hubschrauber"][v.index],y.append(R)}y.onclick=()=>g(_),ia.append(y)}),g(d[M]),ia.scrollTop=0}function p(){gf.hidden=!0,document.body.classList.remove("selecting"),l=!1}Array.from(Di("tabs").children).forEach((M,v)=>M.addEventListener("click",()=>x(v))),Di("cancel").onclick=p,Di("choose").onclick=()=>{p(),t(u())},na.onpointerdown=M=>{l=!0,h=M.clientX,na.setPointerCapture(M.pointerId)},na.onpointermove=M=>{l&&(c+=(M.clientX-h)*.015,h=M.clientX)},na.onlostpointercapture=()=>l=!1;function m(M){const v=u(),_=v.root,y=na.getBoundingClientRect(),A=_.parent,C=_.position.clone(),R=_.rotation.clone(),S=bt.visible;bt.visible=!1,e.add(_),_.position.set(0,0,0),l||(c+=M*.32),_.rotation.set(0,c,0);const b="index"in v,P=b?1.54:v.truck?1.66:1;i.aspect=y.width/y.height,i.updateProjectionMatrix();const F=b&&v.index===4?Math.max(10,14/i.aspect):Math.max(b?7:v.truck?9:7.1,(b?7.4:10.4)/i.aspect);i.position.set(0,P+.26*F,F),i.lookAt(0,P,0),n.setViewport(y.x,innerHeight-y.bottom,y.width,y.height),n.render(e,i),n.setViewport(0,0,innerWidth,innerHeight),_.removeFromParent(),A?.add(_),_.position.copy(C),_.rotation.copy(R),bt.visible=S}return{show:x,close:p,render:m,get open(){return!gf.hidden}}}const{route:Ii,lap:Rs}=Co,OS=(n,t)=>Co.nearest(n,t,!0),Pn=new ee;qt.add(Pn);const BS=3291460,bu=15021365,xo=16118504,li=1254201,_f=Math.ceil(Rs/3.5),Am=[];for(let n=0;n<_f;n++){const t=n*Rs/_f,e=(n+1)*Rs/_f,[i,s]=Ii(t),[r,o]=Ii(t,-12.6),[a,c]=Ii(t,12.6),[l,h]=Ii(e,-12.6),[f,d]=Ii(e,12.6);Am.push(r,.026,o,l,.026,h,a,.026,c,a,.026,c,l,.026,h,f,.026,d);for(const u of[-1,1])for(const g of[11,13]){if(u===1&&i>420&&s>-460&&s<-316)continue;const[x,p]=Ii(t,u*g),[m,M]=Ii(e,u*g),v=g===11;U(Pn,(x+m)/2,v?.048:.52,(p+M)/2,v?1.4:.48,v?.042:1,Math.hypot(x-m,p-M)+.14,v?n%2?xo:bu:n%6?li:bu).rotation.y=Math.atan2(m-x,M-p)}}const A0=new Qe;A0.setAttribute("position",new de(Am,3));A0.computeVertexNormals();const Rm=new ue(A0,new vn({color:BS,side:On,roughness:.87}));Rm.receiveShadow=!0;qt.add(Rm);U(Pn,443,.01,-390,20,.02,132,6581882);for(let n=0;n<20;n++)for(let t=0;t<2;t++)U(Pn,415.5+n,.045,-350+t,1,.05,1,(n+t)%2?xo:li);for(const n of[413,437])U(Pn,n,3.8,-350,.6,7.6,.6,li);U(Pn,425,7,-350,25,2,.75,li);for(const n of[0,G])Xt(Pn,"NORDRING   •   START / ZIEL",425,7,-350+.4*Math.cos(n),21,1.7,n);for(let n=0;n<6;n++){const t=-441+n*12;U(Pn,455,2.4,t,1,4.8,11,li),U(Pn,451,4.8,t,10,.4,12,n%2?bu:xo),U(Pn,451,2.4,t-5.8,9,4.8,.24,li),Xt(Pn,"BOX 0"+(n+1),446,4.5,t,7,1,-G/2)}U(Pn,448,.75,-429,1.3,1.5,2.6,li);U(Pn,448,2,-429,.32,1.45,3.1,54988);Xt(Pn,"RENNEN",447.8,2,-429,2.9,1,-G/2);He(Pn);const R0=[16725033,442792,2515711,16751891,13446399,15331317,16533652,7400726,16768019,5267573];function kS(n){const t=new ee,e=R0[n],i=[],s=(r,o,a,c,l,h,f)=>U(t,r,o,a,c,l,h,f);s(0,.29,0,1.36,.2,4.5,li),s(0,.52,-.65,1.13,.53,2.66,e),s(0,.47,1.25,.47,.35,2.2,e),s(0,.25,2.22,2.18,.15,.55,li),s(0,.87,-1.15,.52,.73,1.06,e),s(0,1.1,-2.05,2,.22,.52,e),s(0,.78,-2,.23,.7,.12,li),U(t,0,.94,0,.29,.32,.29,xo,new Ti(1,12,9)),s(0,.98,.2,.47,.13,.19,li);for(const r of[-1,1]){s(r*.69,.51,-.26,.42,.46,1.45,e),s(r*.73,.76,-.28,.19,.04,1.12,xo),s(r*.98,.4,2.24,.09,.38,.72,e);for(const o of[-1,1]){s(r*.61,.38,o*1.49,.89,.11,.21,li);const a=U(t,r*1.02,.405,o*1.49,.46,.81,.81,1119516,new fn(.5,.5,1,16).rotateZ(G/2)),c=new ee;c.position.copy(a.position),t.add(c),c.add(a),a.position.set(0,0,0),i.push(c),U(t,r*1.26,.405,o*1.49,.06,.47,.47,9805226,new fn(.5,.5,1,14).rotateZ(G/2))}}return Xt(t,"MW  "+(n+1),0,1.11,-2.32,1.66,.25,G),t.visible=!1,qt.add(t),{root:t,wheels:i,yaw:0,r:.405,truck:!1,radius:1.75,home:new D(443,0,-429),color:e,accent:xo,max:54,name:"Formel "+(n+1)}}const Ga=R0.map((n,t)=>kS(t));for(let n=0;n<6;n++){const t=Ga[n].root.clone();t.visible=!0,t.position.set(451,0,-441+n*12),t.rotation.y=-G/2,qt.add(t)}let C0=[];const Pt={phase:"",time:0,s:0,laps:1,rank:1,elapsed:0,car:Ga[0]};function Cm(){Ga.forEach(n=>n.root.visible=!1),document.getElementById("celebrate")?.remove(),Pt.phase="",C0=[]}function HS(n,t){Cm(),Object.assign(Pt,{phase:"pit",time:0,s:0,laps:t?3:1,rank:1,elapsed:0,car:Ga[n]});const e=Pt.car;if(e.root.visible=!0,e.root.position.copy(e.home),e.yaw=0,e.root.rotation.set(0,0,0,"YXZ"),t)for(let i=0;i<3;i++){const s=Ga[(n+i+1)%10],r=i%2?-4:4,o=-7-i*7;s.root.visible=!0,s.root.position.set(425+r,0,-350+o),s.root.rotation.set(0,0,0),C0.push({car:s,s:o,lane:r,offset:0,pace:21+i*2})}return e}function VS(n){const t=Pt.car;if(Pt.phase==="finish"){Pt.elapsed+=n;return}if(Pt.time+=n,Pt.phase==="pit"){const e=Math.min(1,Pt.time/5),i=e*e*(3-2*e);t.root.position.set(443-18*i,0,-429+79*e),t.root.rotation.y=t.yaw=Math.atan2(-108*e*(1-e),79),t.wheels.forEach(s=>s.rotation.x+=n*39),e===1&&(Pt.time=0,Pt.phase="count")}else Pt.phase==="count"&&Pt.time>=3&&(Pt.phase="go",Pt.time=0)}function GS(n){const t=Pt.car.root.position;Pt.time+=n;const e=OS(t.x,t.z),i=Ue.euclideanModulo(e-Pt.s+Rs/2,Rs)-Rs/2;Pt.s+=i;const s=Rs*Pt.laps,r=Pt.s>=s&&i>0?we((s-Pt.s+i)/i,0,1):1;Pt.rank=1;for(const o of C0){const a=Ii(o.s+25)[2]-Ii(o.s)[2],c=o.pace/(1+.85*Math.abs(Math.sin(a/2)));if(o.s<s&&(o.s+=n*c*r),(o.s>=s||o.s>Pt.s)&&Pt.rank++,o.s>=s){o.car.root.visible=!1;continue}o.offset*=Math.exp(-n*1.8);const[l,h,f]=Ii(o.s,o.lane+o.offset),d=o.car.root;d.position.set(l,0,h),d.rotation.y=f,o.car.wheels.forEach(x=>x.rotation.x+=c*n/.405);const u=(l-t.x)*Math.cos(f)-(h-t.z)*Math.sin(f),g=(l-t.x)*Math.sin(f)+(h-t.z)*Math.cos(f);if(Pt.s<s&&Math.abs(g)<4.6&&Math.abs(u)<2.65){const x=(u<0?-1:1)*Math.min(.36,(2.65-Math.abs(u))*.56);o.offset=we(o.offset+x,-10-o.lane,10-o.lane);const p=t.x-x*Math.cos(f),m=t.z+x*Math.sin(f);Pm(p,m)&&(t.x=p,t.z=m)}}Pt.s>=s&&(Pt.phase="finish",Pt.time-=n*(1-r),Pt.laps===3&&Pt.rank===1&&WS())}function WS(){const n=document.createElement("div");n.id="celebrate",n.setAttribute("role","status"),n.innerHTML=`<div class="flag"><span></span></div>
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
  </svg>`;for(let t=0;t<145;t++){const e=document.createElement("i");e.style.cssText="left:"+Math.random()*100+"%;background:hsl("+Math.random()*360+" 100% 63%);animation-duration:"+(1.3+Math.random()*1.8)+"s;animation-delay:"+-Math.random()*2+"s",n.append(e)}document.body.append(n)}function Pm(n,t){return Co.nearest(n,t)<11.2}function XS(){const n=Pt.time.toFixed(3).replace(".",",")+" s";return Pt.phase==="pit"?"Zur Startlinie …":Pt.phase==="count"?String(Math.ceil(3-Pt.time)):Pt.phase==="finish"?(Pt.laps===1?"Zeit":Pt.rank===1?"Gewonnen! · Platz 1":"Platz "+Pt.rank)+" · "+n:Pt.time<.9?"LOS!":"Runde "+Math.max(1,1+Math.floor(Pt.s/Rs))+"/"+Pt.laps+(Pt.laps===3?" · Platz "+Pt.rank+"/4":"")+" · "+n}function qS(n,t){const e=dS(),i=a=>a.samples.filter((c,l)=>!(l%2)).map(c=>c.x.toFixed(1)+","+c.z.toFixed(1)).join(" ");function s(a,c,l,h="#ffbd51",f=!1){return`<circle cx="${a}" cy="${c}" r="8" fill="${h}" stroke="#0a1a2a" stroke-width="3"/><text x="${a+(f?-14:14)}" y="${c+8}" text-anchor="${f?"end":"start"}">${l}</text>`}let r="";for(let a=-200;a<=200;a+=50)r+="M"+a+" -650V-15";for(let a=-630;a<0;a+=40)r+="M-200 "+a+"H200";const o=Array.from({length:160},(a,c)=>{const l=c*Math.PI/80;return[140+Math.sin(l)*zs(l),706+Math.cos(l)*zs(l)].join(",")}).join(" ");return`<svg class="atlas" role="img" aria-label="${t?"Stadt und Nordring mit Zufahrt":"Offroad, Wald und Bergsee"}" viewBox="${t?"-530 -680 1015 745":"-245 -30 730 940"}">
 <rect x="-230" y="-653" width="690" height="1553" fill="#204039" rx="14"/>
 <rect x="-225" y="-650" width="450" height="666" fill="#20354b"/>
 <path d="${r}" stroke="#52657a" stroke-width="10"/>
 <polygon points="${i(Co)}" stroke="#f4f4ea" stroke-width="17" stroke-linejoin="round" fill="none"/>
 <polygon points="${i(Co)}" stroke="#ec6239" stroke-width="6" stroke-dasharray="14 12" fill="none"/>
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
 ${zo.map(([a,c],l)=>s(a,c,"Imbiss "+(l+1),"#ff8238")).join("")}`:`
 ${s(13,316,"Camp","#ffd335",!0)}${s(38,25,"Reitstall")}${s(88,119,"REVIER")}
 <text x="-210" y="586">Offroad</text><text x="55" y="328">Wald</text><text x="275" y="178">Berge</text>
 ${s(120,535,"Aquarium","#21eced",!0)}${s(146,535,"See-Shop")}
 <text x="89" y="714">Bergsee</text>`}
 ${e&&t?s(e[0],e[1],"Einsatz","#ff3a27",e[0]>100):""}
 </g>
 <circle cx="${n.x}" cy="${n.z}" r="13" fill="#00a0ff" stroke="white" stroke-width="6"/></svg>`}const Al=document.createElement("canvas");Al.width=Al.height=256;const lo=Al.getContext("2d");lo.fillStyle="#000";lo.fillRect(0,0,256,256);let vp=491;function no(){return(vp=vp*16807%2147483647)/2147483647}for(let n=0;n<1150;n++){const t=no()*256,e=no()*256,i=n<90?6+no()*19:1+no()*4;lo.fillStyle="hsl(0 0% "+(20+no()*80)+"%)";for(const s of[-256,0,256])for(const r of[-256,0,256])t+s+i<0||t+s-i>256||e+r+i<0||e+r-i>256||(lo.beginPath(),lo.ellipse(t+s,e+r,i*.8,i,no(),0,Math.PI*2),lo.fill())}const Eu=new Cr(Al);Eu.wrapS=Eu.wrapT=Ea;function YS(n,t,e){const i={value:0},s={value:new me},r=new Map;function o(a){if(a!==t){if(a instanceof ue&&a.material instanceof vn){const c=a.material;if(!r.has(c)){const l=c.clone();l.onBeforeCompile=(h,f)=>{c.onBeforeCompile(h,f),Object.assign(h.uniforms,{dirtLevel:i,bodyInverse:s,spots:{value:Eu},bodyHeight:{value:e}}),h.vertexShader=`uniform mat4 bodyInverse; varying vec3 localBody;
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
 }`)},r.set(c,l)}a.material=r.get(c)}a.children.forEach(o)}}return o(n),a=>{i.value=Math.floor(a*10+1e-8)/10,i.value&&(n.updateWorldMatrix(!0,!1),s.value.copy(n.matrixWorld).invert())}}const Rl=document.createElement("canvas");Rl.width=Rl.height=64;const P0=Rl.getContext("2d"),dh=P0.createRadialGradient(32,32,1,32,32,32);dh.addColorStop(0,"#fff");dh.addColorStop(.45,"#ffffffaa");dh.addColorStop(1,"#ffffff00");P0.fillStyle=dh;P0.fillRect(0,0,64,64);const ZS=new Cr(Rl),wu=Array.from({length:80},()=>{const n=new Lg(new qp({map:ZS,transparent:!0,depthWrite:!1}));return n.visible=!1,qt.add(n),{sprite:n,v:new D,age:0,life:0,kind:0,size:0}});let $S=0,xf=0,vf=0;function Mf(n,t,e,i,s,r){const o=wu[$S++%wu.length],a=o.sprite,c=Math.random();o.kind=n,o.age=0,o.life=n===2?1.18:n===1?.55:.82,o.size=n===1?.09+.18*c:.6+.58*c,a.visible=!0,a.position.set(e,i,s).applyMatrix4(t.matrixWorld),n!==2&&(a.position.y=re(a.position.x,a.position.z)+.12),a.material.color.setHex(n===2?4540756:n===1?c>.5?5844503:8933936:14200443),a.material.opacity=0,o.v.set(n===2?.35:Math.sign(e)*(.45+c*2),n===2?1.8:n===1?1.9+c*3:.4+c*.62,n===2?-.4:-r*(1+c*3)).applyQuaternion(t.quaternion)}function jS(n,t,e,i,s,r,o){if(t){const{x:a,y:c,z:l}=t.position;if(t.updateWorldMatrix(!0,!1),s&&i>=.8)for(xf+=n;xf>=.064;)xf-=.064,Mf(2,t,Math.random()*.54-.27,r?2.2:1.04,1.55,1);if(!o&&Math.abs(e)>.55&&l>10&&c<re(a,l)+.48&&!Fo(a,l)&&Pr(a,l)>0){vf+=Math.abs(e)*n;const h=s?.43:.66;for(;vf>=h;){vf-=h;for(const f of[-1,1]){const d=f*(s?r?1.4:.91:.245),u=-Math.sign(e)*(s?r?1.54:1.39:.615),g=new D(d,0,u).applyMatrix4(t.matrixWorld),x=xr(g.x,g.z)>.008;(x||$l(g.x,g.z)||g.z>15&&(ms(g.x,g.z)<8||Math.abs(g.x)<9&&g.z<55)||g.x>24&&g.x<52&&g.z>14&&g.z<48)&&(Mf(x?1:0,t,d,0,u,Math.sign(e)),x&&Mf(1,t,d,0,u,Math.sign(e)))}}}}for(const a of wu){const c=a.sprite;if(!c.visible)continue;const l=(a.age+=n)/a.life;if(l>=1){c.visible=!1;continue}if(a.kind===1&&(a.v.y-=15*n),c.position.addScaledVector(a.v,n),a.kind===1&&c.position.y<re(c.position.x,c.position.z)){c.visible=!1;continue}c.scale.setScalar(a.size*(a.kind===1?1:.32+l*1.75)),c.material.opacity=(a.kind===1?1:a.kind===2?.73:.45)*(1-l)}}function KS(n,t,e,i,s){const r=new Ya,o=t.clone();o.position.set(0,0,0),o.rotation.set(0,0,0),o.visible=!0;const a=t.children.indexOf(e);a>=0&&(o.children[a].visible=!1);const c=new Ro(16772557,2.4);c.position.set(4,6,3),r.background=new Kt(1389642),r.add(o,c,new Gl(15793151,13934732,1.95));const l=i?6.6:6.25,h=i?s?1.55:1:1.66,f=new Wl(-l/2,l/2,l*.3,-l*.3,.1,40);f.position.set(-10,h+1.6,1.8),f.lookAt(0,h,0);const d=new Fs(800,480);d.texture.colorSpace=hn;const u=n.getRenderTarget();n.setRenderTarget(d),n.render(r,f);const g=new Uint8Array(800*480*4);n.readRenderTargetPixels(d,0,0,800,480,g),n.setRenderTarget(u),d.dispose(),o.traverse(p=>{p instanceof Vi&&p.dispose()});const x=new ImageData(800,480);for(let p=0;p<480;p++)x.data.set(g.subarray(p*3200,(p+1)*3200),(479-p)*3200);return x}function JS(n,t,e,i,s,r,o,a,c,l){const h=r?"dirt":"damage",f=s[h],d=r?["🧽 Schwamm","🪥 Bürste"]:[o?"🪛 Schraubenzieher":"💉 Spritze"],u=r?"Schmutz":o?"Defekt":"Krankheit";n.innerHTML='<div class="job"><strong></strong><progress max="100"></progress><div class="tools"></div><canvas width="800" height="480"></canvas><div class="hint"></div><button class="done">Schließen</button></div>';const g=n.querySelector("canvas"),x=g.getContext("2d"),p=n.querySelector(".hint"),m=n.querySelector("progress"),M=n.querySelector("strong"),v=n.querySelector(".done");v.onclick=l;let _=0;d.forEach((k,z)=>{const W=document.createElement("button");W.textContent=k,W.classList.toggle("picked",z===0),W.onclick=()=>{_=z,n.querySelector(".picked")?.classList.remove("picked"),W.classList.add("picked"),F()},n.querySelector(".tools").append(W)}),s.coat(0);const y=KS(t,e,i,o,a);s.coat(s.dirt);const A=o?[[230,310],[565,310],[396,265],[290,246],[485,239],[156,269],[645,265],[350,216],[446,207],[514,286]]:[[313,265],[473,273],[393,233],[505,191],[324,343],[472,356],[315,213],[392,291],[464,222],[489,320]],C=Math.max(1,Math.ceil(f*(r?10:5))),R=A.slice(0,C).map(([k,z])=>({x:k,y:z+(a?-24:0),left:r?3:1}));let S=-1,b=-100,P=-100;p.textContent=r?"Wische über alle Flecken.":o?"Tippe die markierten Schrauben an.":"Tippe auf die Herzen, um dein Tier zu behandeln.";function F(){x.putImageData(y,0,0);for(const k of R)if(k.left){if(x.save(),x.translate(k.x,k.y),r){x.globalAlpha=.35+.21*k.left,x.rotate(Math.sin(k.x)*.65);for(let z=0;z<42;z++){x.fillStyle=["#704527","#986239","#57321f"][z%3];const W=z*2.39+k.y,j=z<9?21-z:2+z%5;x.beginPath(),x.ellipse(Math.cos(W)*Math.sqrt(z)*8,Math.sin(W)*Math.sqrt(z)*6,j*1.2,j*.78,.3,0,Math.PI*2),x.fill()}}else x.fillStyle=o?"#ff9b27":"#ed4a78",x.lineWidth=5,x.strokeStyle="white",x.beginPath(),x.arc(0,0,33,0,Math.PI*2),x.fill(),x.stroke(),x.fillStyle="white",x.font="bold 44px sans-serif",x.textAlign="center",o?(x.fillStyle="#445568",x.beginPath(),x.arc(0,0,23,0,Math.PI*2),x.fill(),x.rotate(.45),x.fillStyle="white",x.fillRect(-15,-4,30,8),x.fillRect(-4,-15,8,30)):x.fillText("♥",0,15);x.restore()}S!==-1&&(x.font="60px sans-serif",x.fillText(d[_].split(" ")[0],b-18,P-5)),M.textContent=u+" · "+Math.ceil(s[h]*100)+" %",m.value=100*(1-s[h]/f)}function V(k){if(S!==k.pointerId||!s[h])return;const z=g.getBoundingClientRect(),W=(k.clientX-z.left)*800/z.width,j=(k.clientY-z.top)*480/z.height;if(k.type==="pointermove"&&Math.hypot(W-b,j-P)<9)return;b=W,P=j;const X=R.filter(ct=>ct.left&&Math.hypot(ct.x-b,ct.y-P)<(_?53:64)).sort((ct,yt)=>Math.hypot(ct.x-b,ct.y-P)-Math.hypot(yt.x-b,yt.y-P))[0];if(X){X.left=Math.max(0,X.left-(_?2:1));const ct=R.reduce((yt,Ct)=>yt+Ct.left,0);s[h]=f*ct/(C*(r?3:1)),c(),ct||(S=-1,p.textContent=r?"✨ Blitzsauber!":o?"✓ Alles repariert!":"♥ Wieder gesund!",v.textContent="Weiter",v.classList.add("picked"))}F()}g.onpointerdown=k=>{S!==-1||!s[h]||(S=k.pointerId,g.setPointerCapture(S),V(k))},g.onpointermove=V,g.onlostpointercapture=()=>{S=-1,F()},F()}let qe=!1;function Lm(){return Fo(bt.position.x,bt.position.z)&&bt.position.z>=557}function Wa(){return Math.hypot(In.position.x-140,In.position.z-562)<9}const St=n=>document.getElementById(n);function QS(){const n=s=>s.preventDefault(),t={capture:!0,passive:!1};for(const s of["gesturestart","gesturechange","dblclick"])document.addEventListener(s,n,t);document.addEventListener("touchmove",s=>{s.touches.length>1&&s.preventDefault()},t);let e,i;document.addEventListener("touchstart",s=>{e=s.touches.length===1?s.touches[0]:void 0,e||(i=void 0)},{capture:!0,passive:!0}),document.addEventListener("touchcancel",()=>{e=i=void 0},!0),document.addEventListener("touchend",s=>{const r=s.changedTouches[0];if(!e||!r||s.touches.length||r.identifier!==e.identifier||Math.hypot(r.clientX-e.clientX,r.clientY-e.clientY)>10){i=void 0;return}e=void 0;const o=s.target;if(!(o instanceof Element)||o.closest("input,select,textarea,label,a")){i=void 0;return}const a=i;if(i={x:r.clientX,y:r.clientY,time:s.timeStamp},!a||!s.cancelable||s.defaultPrevented||s.timeStamp-a.time>400||Math.hypot(a.x-r.clientX,a.y-r.clientY)>36)return;s.preventDefault();const c=o.closest("button");c&&c.contains(document.elementFromPoint(r.clientX,r.clientY))&&c.click()},t)}QS();const bn=new oy({antialias:!0}),br=bn.domElement;document.body.append(br);const pn=new zn(62,1,.06,360);let Sa=0;function ec(){pn.aspect=innerWidth/innerHeight;const n=Sa===2||Sa===0&&!matchMedia("(pointer:coarse)").matches;pn.far=n?360:260,pn.updateProjectionMatrix(),bn.shadowMap.type=Tp,bn.shadowMap.enabled=n,bn.setPixelRatio(Math.min(devicePixelRatio,n?1.6:1)),bn.setSize(innerWidth,innerHeight),St("quality").textContent="Grafik · "+["Auto","Akku","Hoch"][Sa]}St("quality").onclick=()=>{Sa=(Sa+1)%3,ec()};window.onresize=ec;ec();const Wn=new Set,Do=St("pad"),Dm=Do.firstElementChild;let Cl=0,Pl=0,Cn=0,ti=.21,$t=0,Mp=0,vt=0,gi=0,nt,gt,fe=!1,Us=!1;const ke=()=>gt?.index===4;let Ll=0,Dl=!1,yf=0,fr=!1,gn="",Er=!1,Pi;const Gn=St("panel"),t5=St("radio"),L0=()=>nt?.name==="REEF",nc=()=>L0()&&!!nt&&Pr(nt.root.position.x,nt.root.position.z)<0,ko=()=>nt||gt||(qe?{root:In}:void 0);function vo(){if(fr=!0,Dl)return;const n=ko(),t=n&&Tr.get(n.root);t&&(t.damage=Math.min(1,t.damage+.05)),Dl=!0}function wn(){Gn.hidden=!0,Wn.clear(),wi(),ei=-1}function wr(n){t5.hidden=!0,Wn.clear(),wi(),ei=-1,Gn.innerHTML="<h2>"+n+"</h2>",Gn.hidden=!1}function rn(n,t){const e=document.createElement("button");return e.innerHTML=n,e.onclick=t,Gn.append(e),e}function D0(n,t,e=0){wn(),Xi(),bt.position.set(n,re(n,t)+.05,t),bt.rotation.y=$t=e}function e5(){wr("Nordring · Wagen wählen");let n=0;const t=document.createElement("div");t.className="bolids",Gn.append(t),R0.forEach((i,s)=>{const r=rn('<svg width="66" height="32" viewBox="0 0 90 40"><path fill="#09121b" d="M4 3H21V37H4ZM62 5H76V35H62Z"/><path fill="#'+i.toString(16).padStart(6,"0")+'" d="M1 1H7V14L32 8L52 15L80 17V6H87V34H80V23L52 25L32 32L7 26V39H1Z"/><ellipse cx="40" cy="20" rx="8" ry="5" fill="#192432"/></svg><br>'+String(s+1).padStart(2,"0"),()=>{n=s,t.querySelectorAll("button").forEach(o=>o.classList.toggle("picked",o===r))});t.append(r),s||(r.className="picked")});function e(i){wn(),Xi(),nt=HS(n,i),bt.visible=!1,$t=0,ti=.28}rn(Hy,()=>e(!1)).setAttribute("aria-label","Zeitrennen · 1 Runde"),rn(Vy,()=>e(!0)).setAttribute("aria-label","Gegen 3 Fahrer · 3 Runden"),rn("Zurück",wn)}function n5(){wr("Imbiss · Was möchtest du?");for(const n of["🌭 Hotdog","🍔 Hamburger","🍟 Pommes","🍗 Nuggets","🥪 Sandwich","🥗 Salat"])rn(n,()=>{Ll=0,wn()});rn("Zurück",wn)}function Im(){if(Pt.phase){D0(443,-429,G/2);return}if(gn==="Spielhalle"&&(wr("Neon Arcade"),["Bowling","Basketball","Turbo Sprint"].forEach((n,t)=>rn(n,()=>em(Gn,t,wn))),rn("Zurück",wn)),gn==="Leitstelle"){wr("Einsatzleitstelle");for(const n of[fi,ps])rn(n===fi?"Feuerwehr · Brand löschen":"Polizei · Unfallhilfe",()=>{Xi(),nt=n,bt.visible=!1,$t=n.yaw,ti=.28,pS(n)});rn("Zurück",wn)}gn==="Imbiss"&&n5(),gn==="Boxencomputer"&&e5(),gn==="Mode & Haare"&&(Er=!0,St("avatar").classList.remove("picker"),Wn.clear(),wi(),as.hidden=!1,N0.observe(Fn),Ir=!0,St("submit").textContent="Übernehmen & zurück")}function I0(n){wr(n?"Stadt & Nordring":"Offroad & Bergsee"),rn("Weiter",wn),rn(n?"Süden":"Norden",()=>I0(!n)),rn("Schnellreise",i5);const t=(ko()?.root||bt).position;Gn.insertAdjacentHTML("beforeend",qS(t,n)+'<div class="guide">'+(n?"Von der Garage geradeaus in die Stadt. An der 7. Kreuzung links zur Militärbasis. Zur Boxengasse an der 2. Kreuzung rechts und am Ende links.":"Die orange Strecke beginnt hinter der Garage.")+"</div>"),Gn.scrollTop=0}St("places").onclick=()=>I0((ko()?.root||bt).position.z<=15);function i5(){wr("Schnellreise");for(const[n,t,e,i]of[["🏁 Boxengasse",442,-429,G/2],["Militärbasis · Haupttor",-255,-270,-G/2],["Spielhalle",83,-166,G],["Einsatzleitstelle",-33,-206,G],["WKST",-25,-317,G],["Gruselhaus",23,-41,G],["✦ Mode & Haare",125,-158,G],["Pfadfinderlager",13,329,G],["Aquarium",120,547,G],["See-Shop",146,537,G],["Feuerwehr",-68,-196,G],["Polizei",75,-476,G],["Labor",-25,-396,G],["Garage · Rampe",-44,7,G/2],["Tribüne ansehen",0,72,G],...zo.map(([s,r],o)=>["Imbiss "+(o+1),s,r+6,G])])rn(n,()=>{D0(t,e,i),n==="Tribüne ansehen"&&(ti=-.27)});rn("Zur Karte",()=>I0(!0)),rn("Zurück",wn)}St("interact").onclick=Im;function s5(n){const t=Math.abs(vt)<.85&&!fe&&!qe&&!_n;gn="",t&&!Pt.phase&&!Dn&&(!nt&&!gt&&!qe&&(Math.abs(n.x-83)<6.9&&Math.abs(n.z+170)<8.7&&(gn="Spielhalle"),Math.abs(n.x+33)<6.9&&Math.abs(n.z+210)<8.7&&(gn="Leitstelle")),zo.some(([s,r])=>Math.hypot(n.x-s,n.z-r-4)<6)&&(gn="Imbiss"),Math.hypot(n.x-125,n.z+159)<7&&!gt&&(gn="Mode & Haare"),Math.hypot(n.x-448,n.z+429)<9&&!nt&&!gt&&(gn="Boxencomputer"));const e=St("interact");e.hidden=!gn&&!Pt.phase||Pt.phase==="finish",e.textContent=Pt.phase?Pt.phase==="finish"?"Zur Boxengasse":"Rennen verlassen":"E · "+gn,St("timer").hidden=!Pt.phase,St("timer").textContent=Pt.phase?XS():"",Pt.phase?(St("action").hidden=!0,St("zone").textContent="Nordring"):n.x>230&&n.z<0?St("zone").textContent=n.x>436&&n.z<-318?"Boxengasse":n.z>-92||n.x>436?"Zufahrt Nordring":"Nordring":Math.abs(n.x-120)<9&&Math.abs(n.z-535)<10?St("zone").textContent="Aquarium":Math.abs(n.x-146)<5&&Math.abs(n.z-529)<5?St("zone").textContent="See-Shop":Math.abs(n.x)<16&&Math.abs(n.z)<13&&!ye&&(St("zone").textContent="Ultimative Garage"),nc()&&(St("action").hidden=!0);const i=Math.floor(Ll*100);St("food").textContent="Hunger "+i+" %",St("food").style.background="linear-gradient(90deg,#bd5922 "+i+"%,#132331 "+i+"%)",n.x<-274&&n.x>=-475&&Math.abs(n.z+270)<105&&(St("zone").textContent="Militärbasis"),Pi&&(St("status").textContent="Notlandung · zum Tierarzt")}const yp=[["Dutt","M9 19Q20 0 39 19ZM16 8a8 7 0 1 0 16 0a8 7 0 1 0-16 0"],["Pferdeschwanz","M7 20Q8 1 26 6Q42 3 44 43L37 39L34 16Z"],["Lockenkopf","M6 22Q0 6 13 9Q13 0 24 5Q38 0 37 10Q51 10 41 23L24 15Z"],["Irokesenschnitt","M10 19L19 12L19 2H29L29 12L38 19Z"],["Seitenzopf","M10 17Q18 0 36 10L45 23L39 29L46 36L40 46L34 35L37 24L28 14Z"],["Seitenscheitel","M6 25Q6 1 33 5L42 18L32 10Q22 25 6 25"],["Doppeldutt","M6 20Q24 1 42 20ZM2 9a8 8 0 1 0 16 0a8 8 0 1 0-16 0M30 9a8 8 0 1 0 16 0a8 8 0 1 0-16 0"],["Bob","M5 36L7 14Q23 -5 41 14L43 36H35V17H13V36Z"],["Wilder Kamm","M8 20L2 7L13 12L12 3L22 11L24 0L29 10L38 3L36 12L46 8L39 20Z"],["Wellen","M3 43Q14 32 6 23Q3 0 24 5Q49 4 41 25Q35 33 45 44L33 41V16H15V43Z"]],Sp=[["Bikerjacke","M16 11V40M32 11V40M24 13V40"],["Tennistunika","M15 10L24 19L33 10M13 38H35"],["Warnweste","M17 11V30M31 11V30M13 32H35"],["Space-Rüstung","M24 16L32 24L24 32L16 24ZM6 14H16M33 14H42"],["Safari-Jacke","M15 20H21V25H15ZM27 20H33V25H27ZM14 10H34"],["Rallyetrikot","M19 11V40M29 11V40M14 34H34"],["Werkzeuggurt","M17 12V24H31V12M15 24H33V35H15Z"],["Sakko","M16 10L24 25L32 10M24 12V19"],["Glockenkleid","M14 28H34L40 42H8Z"],["Fliegerjacke","M14 17L24 23L34 17M16 9H32"]];function r5(){for(const n of["hair","suit"]){const t=St(n),e=document.createElement("div");for(const[i]of n==="hair"?yp:Sp)t.add(new Option(i));e.className="tiles shopChoice",t.parentElement.after(e),Array.from(t.options).forEach((i,s)=>{const r=document.createElement("button");r.type="button",r.title=i.text,r.setAttribute("aria-label",i.text);const a=n==="hair"?'<ellipse fill="#ebb187" cx="24" cy="24" rx="13" ry="16"/><path stroke="#30231a" stroke-width="3" d="M18 23v3M30 23v3"/><g fill="#703b21">'+(['<path d="M7 22Q7 3 23 5Q39 5 39 22ZM18 21H47V25H18Z"/>','<path d="M8 46V19Q8 2 24 2Q41 2 41 19V46H34V18L17 13V46Z"/>','<path d="M11 19Q11 2 24 3Q37 3 37 19L24 12Z"/><circle cx="7" cy="24" r="7"/><circle cx="41" cy="24" r="7"/><circle cx="7" cy="36" r="5"/><circle cx="41" cy="36" r="5"/>','<path d="M10 19L7 5L18 9L25 1L30 8L39 4L37 19L21 13Z"/>'][s]??'<path d="'+yp[s-4][1]+'"/>')+"</g>":'<path fill="#42a6df" d="M17 7L4 13V32H11L14 22V42H34V22L37 32H44V13L31 7Q24 14 17 7Z"/>'+['<path stroke="white" stroke-width="4" d="M19 11V41M28 11V41"/>','<ellipse cx="24" cy="9" rx="11" ry="8" fill="#16406e"/><path fill="#113258" d="M19 26H29L33 35H15Z"/>','<path fill="#122f57" d="M14 9H19V18H29V9H34V44H25V35H23V44H14Z"/>'].concat(Sp.map(([,c])=>'<path stroke="#ffdf80" stroke-width="3.5" fill="none" d="'+c+'"/>'))[s];r.innerHTML='<svg viewBox="0 0 48 48">'+a+"</svg>",r.onclick=()=>{t.selectedIndex=s,ic()},e.append(r)})}}r5();const hs=St("portal"),as=St("start");let Mo=!1;const Sf=n=>St(n).selectedIndex,bp=n=>parseInt(St(n).value.slice(1),16);function ic(){iS(!!Sf("figure"),bp("tone"),Sf("hair"),bp("paint"),Sf("suit")),Ir=!0}const Fn=St("portrait"),Xa=new Ya,sa=new Wl,Um=new Ro(16773338,2.2),Nm=new Ro(8839167,3);Um.position.set(-3,5,4);Nm.position.set(3,3,-3);Xa.add(Um,Nm,new Gl(16777215,11322848,1.65));Xa.background=new Kt(2309461);const Fm=new ue(new fn(.74,.78,.065,64),new vn({color:1319990}));Fm.position.y=-.04;const zm=new ue(new Vn(.73,.012,8,64),new dn({color:16743222}));zm.rotation.x=G/2;Xa.add(Fm,zm);let Ir=!0,U0=-.36,Tu=0;function o5(){const n=Fn.clientWidth,t=Fn.clientHeight;if(!n||!t)return;Ir=!1;const e=Math.min(devicePixelRatio,2);Fn.width=Math.round(n*e),Fn.height=Math.round(t*e),bn.setPixelRatio(e),bn.setSize(n,t,!1);const i=Math.max(2.56,1.65*t/n),s=i*n/t;Object.assign(sa,{left:-s/2,right:s/2,top:i/2,bottom:-i/2}),sa.position.set(0,2.18,7),sa.lookAt(0,1.04,0),sa.updateProjectionMatrix();const r=bt.position.clone(),o=bt.rotation.y,a=bt.parent,c=bt.visible;bt.visible=!0,Xa.add(bt),bt.position.set(0,.025,0),bt.rotation.y=U0,bn.render(Xa,sa),Fn.getContext("2d").drawImage(br,0,0,Fn.width,Fn.height),a.add(bt),bt.visible=c,bt.position.copy(r),bt.rotation.y=o}Fn.onpointerdown=n=>{Fn.setPointerCapture(n.pointerId),Tu=n.clientX};Fn.onpointermove=n=>{Fn.hasPointerCapture(n.pointerId)&&(U0+=(n.clientX-Tu)*.015,Tu=n.clientX,Ir=!0)};Fn.onkeydown=n=>{(n.key==="ArrowLeft"||n.key==="ArrowRight")&&(U0+=n.key==="ArrowLeft"?-.4:.4,Ir=!0)};const N0=new ResizeObserver(()=>Ir=!0);N0.observe(Fn);St("avatar").oninput=St("avatar").onchange=ic;ic();St("avatar").onsubmit=n=>{n.preventDefault(),ic(),dm(),N0.disconnect(),!Er&&!Ym&&(St("loading").hidden=!1,Pu=!0),Er=!1,as.hidden=!0,ec(),ba=performance.now()};St("view").onclick=()=>{Mo=!Mo,St("view").textContent=Mo?"Verfolger":"Ich-Sicht"};St("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{document.body.classList.toggle("compact"),ec()}};const a5=[{name:"Gruselhaus · Kids",x:23,z:-42,url:"./kids.html"},{name:"REVIER",x:88,z:119,url:"https://thronluemmel-cmyk.github.io/revier-spiel/"},{name:"WKST · Kollektion",x:-25,z:-319,url:"./shop.html"}];let Jn;function F0(){if(!Jn||!hs.hidden)return;Wn.clear(),wi(),ei=-1,vt=0;const n=document.createElement("iframe");n.title=Jn.name,n.sandbox.add("allow-scripts","allow-same-origin","allow-pointer-lock"),n.src=Jn.url,hs.hidden=!1,tc(),hs.append(n),n.focus()}St("visit").onclick=F0;function Om(){hs.querySelector("iframe")?.remove(),hs.hidden=!0,window.focus(),Wn.clear(),wi(),ba=performance.now()}St("back").onclick=Om;window.addEventListener("message",n=>{n.source===hs.querySelector("iframe")?.contentWindow&&n.data==="mw-return"&&Om()});let Dn,sn=!1,ye=!1,Le=!1,ph=!1,yo=!1;function Ni(n){return we((n+39)*.35,0,8.4)}function Kn(n,t){return n>=-39&&n<-15&&t>=3&&t<=11}function ur(n){return Dn?Dn.y:ye?sn?19.8:Le&&Math.abs(n.x)<=4&&Math.abs(n.z)<=4.5?14+(n.z+4.5)*5.8/9:Le?14:n.x>=4&&n.x<=12&&Math.abs(n.z)<=4.5?8.4+(4.5-n.z)*5.6/9:Ni(n.x):re(n.x,n.z)}function c5(n,t,e,i){if(Dn)return S1(Dn,t,e,i+.1);const s=i+.13,r=Math.abs(e-7)<=4-s;if(ye){if(Le&&Math.abs(t)<4+s&&Math.abs(e)<4.5+s&&(Math.hypot(Math.abs(Math.abs(t)-4),Math.max(0,Math.abs(e)-4.5))<s||sn&&e<4.5+s&&(n.z<4.5||Math.abs(t)>4-s)||!sn&&n.z>4.5&&e<4.5+s))return!1;if(sn)return Math.abs(t)<=11.3-s&&Math.abs(e)<=11.9-s;if(e<-12+s)return!1;if(t<-15+s)return!Le&&r;const a=Math.abs(t-8)<=4-s;if(Math.abs(t-8)<4+s&&Math.abs(e)<4.5+s){if(a){if(Le&&n.z>4.5&&e<4.5+s||!Le&&e<-4.5+s&&n.z<-4.5)return!1}else if(Math.hypot(Math.max(0,Math.abs(t-8)-4),Math.max(0,Math.abs(e)-4.5))<s)return!1}if(Le&&t<-12.8+i)return!1;for(const c of[-1,1]){const l=(Le?-8:-7.5)+3.1*c;if(Math.hypot(t-l,Math.abs(e)-(Le?0:3))<i+.25)return!1}return!(Math.abs(t)>15-s||e>12-s)}if(Math.abs(e)<3.3+i&&[52.05,59.95,62.05,69.95].some(a=>Math.abs(a-t)<.65+i))return!1;if(t<-39||t>=-15||Math.abs(e-7)>4+i||n.x<-39&&r)return!0;const o=i<.6?2.16:gt?3.1:nt?.truck?3.55:2.05;return Ni(t-i)>=o+.36}const Ws=new Set,z0=Si.map((n,t)=>{const e=new ee;qt.add(e),e.position.set(n.home.x,4,n.home.z),U(e,0,-.16,0,4.6,.24,5.4,16738342);const i=Po[[12,13,4,5][t]].root.clone();i.position.set(0,0,0),i.rotation.y=n.yaw,e.add(i);for(const s of[-1,1])U(qt,n.home.x+s*2.35,3.8,n.home.z,.16,7.6,.25,3490901);return e});let _n;function l5(n){const t=Si.indexOf(n);_n={car:n,t:0,i:t},bt.position.set(0,.05,0),z0[t].children[1].visible=!1,n.root.position.y=4}function h5(n){if(!_n)return;const{car:t,i:e}=_n,i=_n.t+=n,s=z0[e];s.position.y=4*we(1-i/2,0,1),t.root.position.y=s.position.y,t.root.position.z=t.home.z+(t.truck?1:-1)*we((i-2)*4,0,5),i>3.25&&(bt.position.copy(t.root.position),bt.position.x-=Math.sign(t.home.x)*3.1,_n=void 0,s.position.y=4,s.children[1].visible=!0)}const Tr=new Map;let Il,Ul="",O0="";function Nl(){Il=void 0,Ul=O0="",ph=!1}function Ep(n,t,e,i=!1){const s=!!nt,r=!!nt?.truck,o=e?"dirt":"damage",a=i?e?"Waschzelt":"Reparaturplatz":s?e?"Waschhalle":"Werkstatt":e?"Pflegeplatz":"Tierarztpraxis";if(Il===n&&Ul===a)return;Nl(),Il=n,Ul=a,vt=0;const c=()=>{t[o]||(ph=s&&e,O0="✓ "+(e?s?"Sauber":"Gepflegt":s?"Repariert":"Gesund")),Bm()};wr(a+" · "+Math.floor(t[o]*100)+" % "+(e?"Schmutz":s?"Defekt":"Krankheit")),rn(Gy+" Automatisch",()=>{t[o]=0,c(),wn()}),rn(Wy(e,s)+" Selber machen",()=>{if(!t[o]){c(),wn();return}JS(Gn,bn,n,bt,t,e,s,r,c,wn)}),rn("Weiter",wn)}function f5(n){const t=ko();if(!t){Nl();return}const e=t.root.position;let i=Tr.get(t.root);i||(i={dirt:0,damage:0,coat:qe||ke()?()=>{}:YS(t.root,bt,nt?.truck?2.45:nt?1.32:2.1)},Tr.set(t.root,i));const s=Pt.phase==="pit"?0:Math.abs(vt)*n,r=c=>Math.abs(e.x-c)<2.78&&Math.abs(e.z)<3.25;if(nt&&Math.abs(e.x+350)<2.6&&e.y<1){const c=Math.abs(e.z+254)<3.15;if(c||Math.abs(e.z+230)<3.15){Ep(t.root,i,c,!0);return}}const o=nt?ye&&!Le&&r(-7.5):!fe&&r(56),a=nt?Le&&!sn&&r(-8):qe?Wa()&&Math.abs(vt)<1:ke()?!fe&&Math.hypot(e.x+29,e.z+5)<6:!fe&&r(66);if((nt||gt&&!ke())&&(o||a)){Ep(t.root,i,o),gt&&i.damage>=1&&(vt=we(vt,-3,6));return}if(Nl(),!fe||!ke()){const c=e.z>15&&(Math.abs(ms(e.x,e.z))<8||Math.abs(e.x)<9&&e.z<55);i.dirt=o?0:Math.min(1,i.dirt+ky(s,!!gt&&gt.index>0&&!ke(),fe,c,e.z>15)),i.damage=a?0:Math.min(1,i.damage+s/25e3)}gt&&!fe&&i.damage>=1&&(vt=we(vt,-3,6))}function Bm(){const n=ko(),t=n?Tr.get(n.root):void 0;if(St("meters").hidden=!t,My(performance.now()/1e3,!!nt&&ph,Ul==="Waschzelt"),!t||!n){St("status").textContent="";return}t.coat(t.dirt);const e=Il===n.root?O0:"";St("status").textContent=e||(t.damage>=1?ke()?"Zum Heliport":qe?"Zum Steg":nt?"Zur Werkstatt":"Zum Tierarzt":"");for(const i of["dirt","damage"]){const s=Math.floor(t[i]*100),r=St(i);r.value!==s&&(r.value=s,St(i+"Value").textContent=s+" %")}St("faultLabel").textContent=nt||qe||ke()?"Defekt":"Krankheit"}function km(){gt?.index===1&&(Us=!0)}St("magic").onclick=km;function Xi(n=!1){Dn=void 0,W1(gt?.root),Nl(),b0(),Cm(),Pi=void 0,Dl=!1,wn(),tc(),qe=!1,B1(),sn=Le=!1,ph=!1,ye=!1,yo=!1,_n=void 0,z0.forEach(t=>{t.position.y=4,t.children[1].visible=!0}),Us=!1,w0(0),gt=void 0,fe=!1,qt.add(bt),aa(!1);for(const t of Hs)t.root.position.copy(t.home),t.root.rotation.y=t.yaw=t===ds?G/2:0,t.animate(0,0,!1);if(n){for(const t of Ws)t.root.removeFromParent();Ws.clear()}if(n)for(const t of[...Si,...Lo])t.root.position.copy(t.home),t.yaw=t.root.userData.army?G/2:t.truck||Lo.includes(t)?0:G,t.root.rotation.set(0,t.yaw,0,"YXZ");nt=void 0,bt.visible=!0,bt.rotation.y=0,bt.position.set(0,.05,-1),vt=gi=$t=Cn=0,ti=.21}St("reset").onclick=()=>Xi(!Pt.phase);St("lake").onclick=()=>{Xi(),bt.position.set(140,.4,558),$t=bt.rotation.y=0,ti=.3};St("stable").onclick=()=>{Xi(),bt.position.set(38,.05,6.7),$t=bt.rotation.y=G,ti=.29};function hi(n,t,e,i=!1){const s=(nt?.root||gt?.root||bt).position,r=i?re(n,t):s.y;return c5(s,n,t,e)&&(Pt.phase!=="go"||Pm(n,t))&&!rs(n,t,e,ye?12:r,!!nt?.truck,i,L0())&&[...Si,...Lo,...Ws,...Hs].every(o=>o===nt||o===gt||Math.hypot(n-o.root.position.x,t-o.root.position.z,r-o.root.position.y)>e+o.radius)}function B0(){return[...Si,...Lo,...Ws].find(n=>bt.position.distanceTo(n.root.position)<n.radius+1.6)}let nn=0;function Hm(){return Hs.find(n=>bt.position.distanceTo(n.root.position)<n.radius+1.66)}function k0(){if(!(ml()||Pt.phase||nc())){if(qe){if(!Wa()||Math.abs(vt)>2){nn=performance.now()+1400;return}B1(),qe=!1,aa(!1),bt.position.set(140,.4,562),$t=bt.rotation.y=G,vt=Cn=nn=0;return}if(!nt&&!gt&&Lm()&&Wa()){qe=!0,$t=In.rotation.y,vt=Cn=nn=0,aa(!0),bt.position.copy(In.position),bt.position.y+=.21,bt.rotation.y=$t;return}if(!_n){if(gt){if(fe||Math.abs(vt)>1){nn=performance.now()+1500;return}const n=gt.root.position;for(let t=0;t<16;t++){const e=$t+G/2+t*G/8,i=n.x+(gt.radius+.83)*Math.sin(e),s=n.z+(gt.radius+.83)*Math.cos(e);if(!(!hi(i,s,.43)||Math.abs((Dn?.y??re(i,s))-n.y)>1)){gt.animate(0,0,!1),qt.add(bt),bt.visible=!0,aa(!1),bt.position.set(i,ur(new D(i,n.y,s))+.05,s),bt.rotation.y=$t,Us=!1,w0(0),gt=void 0,Cn=vt=nn=0;return}}nn=performance.now()+1500;return}if(!nt&&(gt=Hm())){ye=Kn(gt.root.position.x,gt.root.position.z)&&gt.root.position.y>=Ni(gt.root.position.x)-.05,bt.visible=!ke(),gt.root.add(bt),bt.position.set(0,.94,0),bt.rotation.y=0,aa(!0),$t=gt.yaw,vt=Cn=nn=0,ti=.27;return}if(nt){if(Math.abs(vt)>1||nt.root.position.y>ur(nt.root.position)+.1){nn=performance.now()+1400;return}const n=nt.root.position;for(let t=0;t<16;t++){const e=nt.yaw+G/2+t*G/8,i=n.x+Math.sin(e)*(nt.radius+.94),s=n.z+Math.cos(e)*(nt.radius+.94);if(!(!hi(i,s,.41)||Math.abs(ur(new D(i,n.y,s))-n.y)>1.25)){bt.position.set(i,ur(new D(i,n.y,s))+.05,s),bt.visible=!0,tc(),nt=void 0,$t+=Cn,Cn=0,nn=0;return}}nn=performance.now()+1400}else{if(nt=B0(),!nt)return;const n=nt.root.position;sn=n.y>=19.79&&Math.abs(n.x)<=15&&Math.abs(n.z)<=12,Le=n.y>=13.99&&Math.abs(n.x)<15&&Math.abs(n.z)<=12,ye=n.y>0&&(Kn(n.x,n.z)&&Math.abs(n.y-Ni(n.x))<.2||n.y>=8.39&&Math.abs(n.x)<=15&&Math.abs(n.z)<=12),bt.visible=!1,$t=nt.yaw,Cn=0,vt=gi=0}}}}const is=zS(bn,n=>{if(Xi(),nn=0,"index"in n){const t=n.index;Hs[t].root.removeFromParent(),Hs[t]=n,qt.add(n.root)}else{const t=Si.includes(n)?Si.indexOf(n):n.truck?0:2,e=Si[t];e!==n&&e.root.position.distanceTo(e.home)>5.5?Ws.add(e):e.root.removeFromParent(),Ws.delete(n),Si[t]=n,qt.add(n.root)}if(Xi(),!("index"in n)){n.root.position.copy(n.home),n.yaw=n.truck?0:G,n.root.rotation.set(0,n.yaw,0,"YXZ"),l5(n);return}bt.position.copy(n.home),bt.position.z+=n.radius+.96,k0()});function Vm(){if(Pt.phase||_n)return;Wn.clear(),wi(),ei=-1;const n=nt||B0();is.show(ke()?3:gt||Math.abs(bt.position.x-38)<15&&Math.abs(bt.position.z+3)<12&&!nt?2:n?Number(n.truck):bt.position.z>0?1:0)}St("browse").onclick=Vm;St("action").onclick=k0;window.onkeydown=n=>{if(!(!as.hidden||!hs.hidden||_n)){if(!Gn.hidden){n.code==="Escape"&&wn();return}if(!is.open&&n.code==="KeyE"&&!n.repeat&&(gn||Pt.phase)){Im();return}if(!is.open&&n.code==="KeyC"&&!n.repeat&&St("view").click(),!is.open&&n.code==="KeyE"&&Jn&&!n.repeat){F0();return}if(is.open){n.code==="Escape"&&is.close();return}if(n.code==="KeyM"){Vm();return}n.code==="Space"&&n.preventDefault(),!n.repeat&&n.code==="KeyE"&&k0(),n.code==="KeyG"&&km(),n.code==="KeyR"&&Xi(!Pt.phase),Wn.add(n.code)}};window.onkeyup=n=>Wn.delete(n.code);let Gm=0,Wm=0;br.onpointerup=n=>{if(!Jn||Math.hypot(n.clientX-Gm,n.clientY-Wm)>8)return;const t=new b_;t.setFromCamera(new at(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),pn);const e=new D(Jn.x,3,Jn.z+(Jn.x===88?6:-7));t.ray.intersectsBox(new Xs().setFromCenterAndSize(e,new D(Jn.x<0?28:16,9,13)))&&F0()};let ei=-1,Au=0,Ru=0,Fl=-1;br.onpointerdown=n=>{Gm=n.clientX,Wm=n.clientY,ei=n.pointerId,br.setPointerCapture(ei),Au=n.clientX,Ru=n.clientY};br.onpointermove=n=>{if(ei!==n.pointerId)return;const t=(n.clientX-Au)*.006;nt||gt||qe?Cn-=t:$t-=t,ti=we(ti+(n.clientY-Ru)*.004,-.31,.55),Au=n.clientX,Ru=n.clientY};br.onlostpointercapture=()=>ei=-1;function Xm(n){if(n.pointerId!==Fl)return;const t=Do.getBoundingClientRect(),e=n.clientX-t.left-t.width/2,i=n.clientY-t.top-t.height/2,s=Math.max(38,Math.hypot(e,i));Cl=e/s,Pl=-i/s,Dm.style.transform="translate("+Cl*38+"px,"+-Pl*38+"px)"}Do.onpointerdown=n=>{Fl=n.pointerId,Do.setPointerCapture(Fl),Xm(n)};Do.onpointermove=Xm;function wi(){Fl=-1,Cl=Pl=0,Dm.style.transform=""}Do.onlostpointercapture=wi;for(const[n,t]of[["rise","Space"],["lower","KeyF"]]){const e=St(n);e.onpointerdown=i=>{e.setPointerCapture(i.pointerId),Wn.add(t)},e.onlostpointercapture=()=>Wn.delete(t)}window.onblur=()=>{Wn.clear(),wi(),ei=-1};const es=n=>Number(Wn.has(n)),Cu=1.12;function u5(n,t){if(!hi(n.x,n.z,Cu,!0))for(let e=1;e<=18;e++)for(let i=0;i<32;i++){const s=t+(i%2?1:-1)*Math.ceil(i/2)*G/16,r=.18*Math.sin(s),o=.18*Math.cos(s),a=n.x+e*r,c=n.z+e*o;if(!hi(a,c,Cu,!0))continue;let l=!0;for(let h=1;h<e;h++){const f=n.x+h*r,d=n.z+h*o;if(rs(f,d,.12,re(f,d),!0)){l=!1;break}}if(l){n.set(a,re(a,c),c);return}}}function d5(n,t,e){if(!gt)return;const i=gt.root.position;if(ke()&&fe&&Ny(i)){const m=[[-4,-23],[3,-23],[-11,-23],[-17,-25],[0,-30],[6,-30],[-5,-32]].map(([M,v])=>new D(M,re(M,v),v)).find(M=>!rs(M.x,M.z,gt.radius,M.y)&&[...Si,...Lo,...Ws,...Hs].every(v=>v===gt||v.root.position.distanceTo(M)>gt.radius+v.radius));if(m){Fy(i,m),Wn.clear(),wi(),ei=-1,vt=gi=Cn=nn=0;return}}const s=!ke()&&(Tr.get(gt.root)?.damage??0)>=1;let r=es("Space")-es("KeyF");if(s){if(r=0,fe){if(!Pi)for(let m=0;m<=210&&!Pi;m+=2)for(let M=0;M<48;M++){const v=M*G/24,_=i.x+m*Math.sin(v),y=i.z+m*Math.cos(v);if(!or(_,y,2)&&!Kn(_,y)&&!Fo(_,y)&&hi(_,y,1.65,!0)){Pi=new D(_,re(_,y),y);break}}if(e=t=vt=0,Pi){const m=Pi.x-i.x,M=Pi.z-i.z,v=Math.hypot(m,M);if(v>.15){const _=Math.min(v,n*10),y=i.x+m*_/v,A=i.z+M*_/v;rs(y,A,gt.radius,i.y)||or(y,A,1.5)&&i.y<39||i.y<re(y,A)+1?i.y+=n*8:(i.x=y,i.z=A,gt.yaw=Math.atan2(m,M))}else r=-.55}}}else Pi=void 0;const o=Kn(i.x,i.z)&&i.y>=Ni(i.x)-.08;if((gt.canFly||Us)&&r>0&&!fe){if(Kn(i.x,i.z)&&!o){vt=0,nn=performance.now()+900,gt.animate(n,0,!1);return}!Dn&&or(i.x,i.z,.65)?nn=performance.now()+1200:(Dn=void 0,fe=!0,ye=Le=sn=!1)}$t=gt.root.rotation.y=gt.yaw-=t*n*(fe?1.65:2.26),ei<0&&(Cn*=Math.exp(-4*n));const a=s&&!fe?6:ke()?fe?32:0:fe?23:11;ke()&&!fe&&(e=0),vt=Ue.damp(vt,e<0?e*4:e*a,6,n);const c=i.x+Math.sin($t)*vt*n,l=i.z+Math.cos($t)*vt*n;function h(m,M,v){return!(Kn(m,M)&&v<Ni(m)-.001&&v+3.45>Ni(m))&&!rs(m,M,gt.radius,v)&&(!or(m,M,ke()?3.72:.65)||v>=(Math.abs(m)<19&&Math.abs(M)<16?19.8:9.5))&&(Kn(m,M)&&v>=Ni(m)-.001||v>re(m,M)+3.5||hi(m,M,gt.radius))}if(!fe&&!ke()){if(e*vt<0){vt=0;return}ye||u5(i,$t+(vt<0?G:0));const m=i.x,M=i.z;qm(i,Math.sin($t)*vt*n,Math.cos($t)*vt*n,Cu,!0),m<-39&&Kn(i.x,i.z)&&(ye=!0),i.x<-39&&(ye=!1),Math.hypot(i.x-m,i.z-M)<1e-5&&(vt=0)}else(fe?h(c,l,i.y):hi(c,l,gt.radius))?(i.x=c,i.z=l):(Math.abs(vt)>2?vo():fr=!0,vt=0);const f=Kn(i.x,i.z),d=Ni(i.x),u=f&&i.y>=d-.001,g=fe&&ke()?gy(i.x,i.z):void 0,x=g&&i.y>=g.y-.001,p=x?g.y:fe?u?d:re(i.x,i.z):ur(i);if(fe){let m=we(i.y+r*10*n,p,100);if(f&&!u&&m+3.45>d&&(m=i.y,r>0&&vo()),g&&x&&m<=g.y+.001&&r<=0){if(S1(g,i.x,i.z,g.garage?3.2:3.35)&&[...Si,...Lo,...Ws,...Hs].every(v=>v===gt||v.root.position.distanceTo(i)>gt.radius+v.radius)){Dn=g,i.y=g.y,fe=ye=Le=sn=!1,vt=gi=nn=0,wi(),gt.animate(n,0,!1);return}nn=performance.now()+900,m=Math.max(g.y+.22,i.y)}m>=i.y||h(i.x,i.z,m)?i.y=m:r<0&&(nn=performance.now()+900,rs(i.x,i.z,gt.radius,m)&&vo()),i.y<=p+.001&&r<=0&&!x&&!or(i.x,i.z,.65)&&(u&&Math.abs(i.z-7)<=4-gt.radius||!u&&hi(i.x,i.z,gt.radius,!ke()))&&(fe=!1,ye=u,Pi=void 0)}fe||(i.y=p),gt.animate(n,Math.abs(vt)/Math.max(1,a),fe),w0(n,Us&&fe?i:void 0,$t)}function qm(n,t,e,i,s=!1){if(!t&&!e)return;if(hi(n.x+t,n.z+e,i,s)){n.x+=t,n.z+=e,s||(yo=!1);return}const r=Math.hypot(t,e);let o=0,a=0,c=0;function l(f,d){const u=t*f+e*d;u>c&&hi(n.x+f,n.z+d,i,s)&&(c=u,o=f,a=d)}l(t,0),l(0,e);for(let f=1;(nt||s)&&f<=5;f++){const d=f*G/12,u=Math.cos(d),g=Math.sin(d);if(u*u*r*r<=c)break;for(const x of[-1,1])l((t*u-e*g*x)*u,(t*g*x+e*u)*u)}const h=Math.sqrt(c)/r;if(h>.035&&(n.x+=o,n.z+=a),(nt||s)&&h<.65&&(Math.abs(vt)>2.2?vo():fr=!0),nt&&(h<=.035?vt=0:yo||(vt*=Math.max(.35,h)),h>.035)){const f=Math.atan2(o*Math.sign(vt),a*Math.sign(vt)),d=Math.atan2(Math.sin(f-$t),Math.cos(f-$t));nt.yaw+=we(d,-.012,.012)}s||(yo=!0)}function p5(n){if(ml()&&gt&&ke()){const R=zy(n,gt.root);gt.animate(n,0,!R),$t=gt.yaw=gt.root.rotation.y,R&&(fe=ye=Le=sn=!1,vt=gi=Cn=0,ti=.27,Wn.clear(),wi());return}if(_n){h5(n);return}yf=fr?0:yf+n,yf>.18&&(Dl=!1),fr=!1;const t=(gt?.root||nt?.root||bt).position;if(LS(n,t,!!nt&&!ye,hi,_S(nt)?$t:void 0)&&(Math.abs(vt)>2?vo():fr=!0,vt*=.965),gS(n,nt,vt),Pt.phase&&Pt.phase!=="go"){if(VS(n),Pt.phase==="finish"&&Pt.elapsed>=(Pt.laps===1?3:5)){D0(446.9,-334,0);return}$t=Pt.car.yaw,vt=0;return}if(NS(n,(gt?.root||nt?.root||bt).position,!!nt,hi),f5(n),!Gn.hidden)return;const e=we(Cl+es("KeyD")-es("KeyA"),-1,1),i=we(Pl+es("KeyW")-es("KeyS"),-1,1),s=t.z>15&&(Math.abs(ms(t.x,t.z))<8||Math.abs(t.x)<9&&t.z<55),r=nt||gt||qe?Math.abs(vt):Math.min(1,Math.hypot(e,i))*5.7,o=4*(s?520:t.z>15?960:3800);if(Ll=Math.min(1,Ll+r*n/o),qe){ei<0&&(Cn*=Math.exp(-4*n)),$t-=e*n*1.72,vt=Ue.damp(vt,es("Space")?0:i*(i<0?6:20),es("Space")?7:2.4,n),Iy($t,vt,n)||(Math.abs(vt)>2?vo():fr=!0,vt=0),bt.position.copy(In.position),bt.position.y+=.21,bt.rotation.y=$t;return}if(gt){d5(n,e,i);return}const a=(nt?.root||bt).position;let c=0,l=0;if(nt){const R=a.y<=ur(a)+.08+(nt.truck?Math.max(...nt.wheels.map(P=>P.userData.bump||0)):0);if(R){const P=Tr.get(nt.root)?.damage??0,F=1-.5*P*P,V=Math.min(ye?9:1/0,nt.max*(a.z>15&&!nt.truck?.61:1))*F,k=By(vt,i,!!es("Space"));k?vt=Math.sign(vt)*Math.max(0,Math.abs(vt)-k*n):vt+=i*n*(nt.truck?10:13),vt=we(vt,-9*F,V),vt*=Math.exp(-xr(a.x,a.z)*n*1.5),nt.yaw-=e*n*(yo&&Math.abs(vt)<2?(i||Math.sign(vt)||1)*.65:we(vt/4,-1,1))*(2.2-Math.abs(vt)*.025)}$t=nt.yaw,ei<0&&(Cn*=Math.exp(-4*n));const S=R&&!ye&&!nt.truck&&a.z<-15&&a.x<230&&!Kn(a.x,a.z),b=$t+vS(n,e,vt,S);c=Math.sin(b)*vt*n,l=Math.cos(b)*vt*n;for(const P of nt.wheels)P.rotation.x+=vt*n/nt.r}else{const R=Math.min(1,Math.hypot(e,i)),S=n*5.7/Math.max(1,Math.hypot(e,i));c=(i*Math.sin($t)-e*Math.cos($t))*S,l=(i*Math.cos($t)+e*Math.sin($t))*S,R>.01&&(bt.rotation.y=Math.atan2(c,l)),Mp+=n*11*R,nm(Mp,R)}const h=nt?.radius??.39,f=a.x,d=a.z;if(qm(a,c,l,h),Pt.phase==="go"&&(GS(n),String(Pt.phase)==="finish"&&(vt=0)),nc()&&nt){const R=Ue.smoothstep(-Pr(a.x,a.z),0,4);a.y=R*(-1.14+.09*Math.sin(performance.now()*.003)),gi=0,vt=we(vt,-7,16),nt.root.rotation.set(.035*R*Math.sin(performance.now()*.002),$t,.05*R*Math.cos(performance.now()*.003),"YXZ");return}if(nt&&(yo||a.z>=-15||a.x>=230?tc():MS(a,$t,nt.wheels)),Dn&&!nt){a.y=Dn.y+.05;return}f<-39&&Kn(a.x,a.z)&&(ye=!0),a.x<-39&&(ye=!1),Le&&Math.abs(a.x)<=4&&(!sn&&d<=4.5&&a.z>4.5?sn=!0:sn&&d>4.5&&a.z<=4.5&&(sn=!1)),ye&&!sn&&a.x>=4&&a.x<=12&&(!Le&&d>=-4.5&&a.z<-4.5?Le=!0:Le&&d<-4.5&&a.z>=-4.5&&(Le=!1));let u=ur(a);if(!nt){const R=xr(a.x,a.z);a.y=Fo(a.x,a.z)?.4:u+.05+R;return}const g=nt.wheels.map(R=>{const{x:S,z:b}=R.position,P=nt.truck?dy(a.x+S*Math.cos($t)+b*Math.sin($t),a.z-S*Math.sin($t)+b*Math.cos($t)):0;return R.userData.bump=P,P}),x=g.reduce((R,S)=>R+S)/4;u+=x;const p=a.y;gi-=22*n,a.y+=gi*n,ye||f>=-39&&a.x<-39&&Math.abs(a.z-7)<4?(a.y=u,gi=0):a.y<=u&&(a.y=u,gi=x>0?0:we((u-p)/n,0,10));const m=Math.sin($t),M=Math.cos($t),v=(R,S)=>Math.atan2(re(a.x+R,a.z+S)-re(a.x-R,a.z-S),2),y=ye&&!Le&&Math.abs(a.x-8)<=4&&Math.abs(a.z)<=4.5?Math.atan(5.6/9):Le&&!sn&&Math.abs(a.x)<=4&&Math.abs(a.z)<=4.5?-Math.atan(5.8/9):0,A=ye&&Kn(a.x,a.z)?.337:0,C=nt.root.rotation;C.y=$t,C.x=Ue.damp(C.x,a.y>u+.05?-Math.atan2(gi,Math.abs(vt)+1):-v(m,M)+Math.atan2(g[0]+g[2]-g[1]-g[3],6.16)+M*y-m*A,10,n),C.z=Ue.damp(C.z,v(M,-m)+m*y+M*A+Math.atan2(g[2]+g[3]-g[0]-g[1],5.6),10,n),nt.wheels.forEach((R,S)=>{const b=g[S]-x+R.position.z*Math.sin(C.x)-R.position.x*Math.sin(C.z);R.position.y=Ue.damp(R.position.y,nt.r+(x?we(b,-.42,.52):0),35,n)})}function m5(){Bm();const n=(gt?.root||nt?.root||bt).position,t=$t+Cn,e=nt===fi||nt===ps||!!nt?.root.userData.army,i=n.clone();i.y+=e?2.45:qe?1.35:gt?1.85:nt?nt.truck?1.55:1:1.23;const s=e?10:qe?8.3:ye?7.2:ke()?11:gt?7:nt?8.6:4.7,r=new D(-Math.sin(t),(e?Math.max(.56,Math.tan(ti)):Math.tan(ti))+(Le&&!sn&&Math.abs(n.x)<4&&Math.abs(n.z)<5?Math.max(0,-Math.cos(t)*.55):ye&&!Le&&Math.abs(n.x-8)<4&&Math.abs(n.z)<5?Math.max(0,Math.cos(t)*.55):0),-Math.cos(t));pn.position.copy(i).addScaledVector(r,.25);for(let d=.3;d<=s+.01;d+=.2){const u=i.clone().addScaledVector(r,d);if(ye&&!sn&&(u.y>19.12&&!(Le&&Math.abs(u.x)<4&&(Math.abs(u.z)<4.5||n.y>17))||!Le&&u.y>13.45&&!(Math.abs(u.x-8)<4&&Math.abs(u.z)<4.5)&&n.y<11||Math.abs(u.x-8)<4&&Math.abs(u.z)<4.5&&u.y<8.6+(4.5-u.z)*5.6/9)||!ye&&Kn(u.x,u.z)&&Math.abs(u.y-Ni(u.x)+.16)<.36||rs(u.x,u.z,.18,u.y,!1,!1,L0())||fe&&or(u.x,u.z)&&u.y<(Math.abs(u.x)<19?21:9.5)||u.y<re(u.x,u.z)+.25)break;pn.position.copy(u)}if(e&&!Mo){const d=pn.position.distanceTo(i);d<6&&(pn.position.y+=6-d)}pn.lookAt(i),_n&&(pn.position.set(0,3.8,0),pn.lookAt(_n.car.root.position.clone().add(new D(0,1.3,0)))),Mo&&!_n&&(pn.position.copy(n),pn.position.y+=nt?nt.truck?2.45:1.32:gt?ke()?1.85:2.68:1.81,pn.rotation.set(.16-ti-(nt?.root.rotation.x||0),t+G,0,"YXZ")),Jn=Dn||fe||_n?void 0:a5.find(d=>Math.hypot(n.x-d.x,n.z-d.z)<9),St("visit").hidden=!Jn,St("visit").textContent=Jn?"E · "+Jn.name:"",hy(n);const o=performance.now()*.001;lS(n),I1(o,n),Dy(o,qe?vt:0,nc()?n:void 0,$t,vt),Ey(o),Sm(o,n),Z1(o,n),K1(o,n),RS(o,nt,vt),k1(o,n),St("zone").textContent=n.z>526&&Pr(n.x,n.z)<55?qe?"Bergsee":Fo(n.x,n.z)?"Bootssteg":"Strand":n.x>230&&n.z<=15?"Stadtpark":n.x>230&&n.z>15&&n.z<460?"Bergpass":sn?"3. OG · Autoausstellung":Le?"2. OG · Werkstatt":ye?Math.abs(n.x-8)<4&&Math.abs(n.z)<=4.5?"Rampe · Service":"1. OG · Waschhalle":Math.abs(n.z)<6&&n.x>51&&n.x<71?n.x<61?"Pflegeplatz":"Tierarztpraxis":Math.abs(n.x-25)<18&&Math.abs(n.z+50)<17?"Gruselhaus Albersdorf":n.x>53&&n.z>78?"Hüttenwald":n.x>58&&n.x<86&&n.z>14&&n.z<71?"Koppeln":n.x>24&&n.x<52&&n.z>14&&n.z<48?"Reitplatz":Math.abs(n.x+29)<9&&Math.abs(n.z+5)<9?"Heliport":Math.abs(n.x-38)<15&&Math.abs(n.z+3)<12?"Reitstall":Math.abs(n.z)<13&&Math.abs(n.x)<16?"Ultimative Garage":n.z>15?"Offroad":"City",St("speed").textContent=nt?nt.name+"  ·  "+Math.round(Math.abs(vt)*3.6)+" km/h":"";const a=B0(),c=St("action");c.hidden=!nt&&!a,c.textContent=nt?performance.now()<nn?"Anhalten und Platz suchen":"Aussteigen":"Einsteigen · "+(a?.name??"");const l=gt||!nt&&Hm();if(l&&(c.hidden=!1,c.textContent=gt?fe?"Flug · "+Math.round(n.y-re(n.x,n.z))+" m":ke()?"Aussteigen":"Absteigen":(l.index===4?"Einsteigen · ":"Aufsteigen · ")+l.name,gt&&performance.now()<nn&&(c.textContent=fe?"Freie Landefläche suchen":or(n.x,n.z,.65)?"Erst ins Freie reiten":"Anhalten und Platz suchen")),gt&&(St("speed").textContent=gt.name+" · "+Math.round(Math.abs(vt)*3.6)+" km/h"),St("magic").hidden=gt?.index!==1||Us,St("flight").hidden=!gt?.canFly&&!Us,document.querySelector("footer").textContent=gt?(ke()?"WASD · Fliegen   /   E · Aussteigen":"WASD · Reiten   /   E · Absteigen")+(gt.canFly||Us?"   /   Leertaste · Steigen   /   F · Sinken & landen":gt.index===1?"   /   G · Zauber erwecken":""):"WASD · Bewegen   /   Maus ziehen · Umsehen   /   E · Ein- & Aufsteigen   /   Leertaste · Handbremse",qe||!nt&&!gt&&Lm()){if(c.hidden=qe&&!Wa(),c.textContent=qe?Wa()?Math.abs(vt)>2?"Zum Anlegen bremsen":"Am Steg aussteigen":"Zum Steg zurück":"Einsteigen · Motorboot",qe){const d=140-n.x,u=562-n.z,g=Math.atan2(d,u)-$t,x=["↑","↖","←","↙","↓","↘","→","↗"][(Math.round(g*4/G)%8+8)%8];St("speed").textContent=Math.round(Math.abs(vt)*3.6)+" km/h · "+x+" Steg "+Math.round(Math.hypot(d,u))+" m"}document.querySelector("footer").textContent="WASD · Boot steuern   /   Leertaste · Bremsen   /   E · Am Steg ein- und aussteigen"}s5(n),Dn&&(St("zone").textContent=Dn.garage?"Garagendach":"Hochhausdach"),Math.hypot(n.x-13,n.z-316)<17&&(St("zone").textContent="Pfadfinderlager"),(gn==="Spielhalle"||gn==="Leitstelle")&&(St("zone").textContent=gn);const h=gt?.root||nt?.root||bt,f=h.visible;ml()&&(Oy(pn,n),St("zone").textContent="Drachenrutsche",St("status").textContent="Drachenrutsche",St("speed").textContent="",c.hidden=St("flight").hidden=St("interact").hidden=!0),Mo&&!_n&&!ml()&&(h.visible=!1),bn.render(qt,pn),h.visible=f}Xi(!0);let Ym=!1,Pu=!1;const bf=()=>new Promise(n=>requestAnimationFrame(()=>n()));async function g5(){if(await bf(),await bf(),as.hidden||Er)return;const n=pn.clone();n.position.set(0,2.6,-5.7),n.lookAt(0,1.25,0),n.updateMatrixWorld();const t=bt.position;k1(0,t),I1(0,t),Sm(0,t),Z1(0,t),K1(0,t),tm(0,0,t),qt.updateMatrixWorld();const e=new Bl().setFromProjectionMatrix(new me().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),i=new Ya;if(qt.traverseVisible(r=>{r instanceof ue&&e.intersectsObject(r)&&i.children.push(r)}),await bn.compileAsync(i,n,qt),await bf(),as.hidden||Er)return;const s=bn.getViewport(new Te);try{bn.setViewport(0,0,128,80),bn.render(qt,n),Ym=!0}finally{bn.setViewport(s)}}const Zm=[["Ben",0,0,"#633824",0,"#e7352e","driver0"],["Noah",0,3,"#e1a553",1,"#008dae","driver1"],["Finn",0,6,"#342133",2,"#f78a12","driver2"],["Emma",1,2,"#a05a2e",2,"#ff00c8","lina"],["Mia",1,13,"#f4bd63",3,"#00ac81","driver4"],["Zoe",1,10,"#281c28",11,"#f23485","driver5"]];function _5(n){const[,t,e,i,s,r]=Zm[n];St("figure").selectedIndex=t,St("hair").selectedIndex=e,St("suit").selectedIndex=s,St("tone").value=i,St("paint").value=r,ic()}Zm.forEach(([n,t,,,,e,i],s)=>{const r=document.createElement("button"),o=new Image;o.alt="",o.src="./"+i+".webp",r.type="button",r.style.setProperty("--team",e),r.setAttribute("aria-label",n+(t?" · Mädchen":" · Junge")),r.append(o,n),St("drivers").append(r),r.onclick=()=>{_5(s),St("avatar").requestSubmit()}});g5().catch(()=>{});let ba=performance.now();function oo(n){if(Pu){Pu=!1,ba=n,requestAnimationFrame(oo);return}let t=Math.min(.1,(n-ba)/1e3);if(ba=n,as.hidden||Er){const s=!as.hidden||is.open||!hs.hidden||!!_n||!Gn.hidden;mS(nt,s),fS("city",Math.abs(_o),s),uS(Pt.phase?"f1":qe?"marine":nt?nt.truck?"v8":"auto":ke()?"rotor":gt&&!fe?"pony":void 0,vt,s,!!gt&&!ke())}if(!Gn.hidden){requestAnimationFrame(oo);return}if(!as.hidden&&Er&&Ir&&o5(),!as.hidden||!hs.hidden){requestAnimationFrame(oo);return}const e=t;if(FS(t),tm(n*.001,t,(ko()?.root||bt).position),is.open){is.render(t),requestAnimationFrame(oo);return}for(;t>0&&Gn.hidden;){const s=Math.min(t,.008333333333333333);p5(s),t-=s}const i=nt||(ke()?void 0:gt);jS(e,i?.root,vt,i?Tr.get(i.root)?.damage??0:0,!!nt,!!nt?.truck,fe||ye||nc()),m5(),St("loading").hidden||(St("loading").hidden=!0),requestAnimationFrame(oo)}requestAnimationFrame(oo);
