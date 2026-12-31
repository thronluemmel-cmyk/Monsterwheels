(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ou="180",g2=0,ed=1,x2=2,Fp=1,zp=2,ns=3,ps=0,Wn=1,In=2,Ds=0,po=1,cl=2,nd=3,id=4,_2=5,cr=100,v2=101,M2=102,y2=103,S2=104,b2=200,E2=201,w2=202,T2=203,Pf=204,Lf=205,A2=206,R2=207,C2=208,P2=209,L2=210,I2=211,D2=212,U2=213,N2=214,If=0,Df=1,Uf=2,wo=3,Nf=4,Ff=5,zf=6,Of=7,Bu=0,F2=1,z2=2,Us=0,O2=1,B2=2,k2=3,H2=4,V2=5,G2=6,W2=7,Op=300,To=301,Ao=302,ll=303,Bf=304,Vl=306,Aa=1e3,ur=1001,kf=1002,ti=1003,X2=1004,fc=1005,yi=1006,Sh=1007,dr=1008,q2=1008,Gi=1009,Bp=1010,kp=1011,Ra=1012,ku=1013,yr=1014,Bi=1015,$a=1016,Hu=1017,Vu=1018,Ca=1020,Hp=35902,Vp=35899,Gp=1021,Wp=1022,Si=1023,Pa=1026,La=1027,Gl=1028,Gu=1029,Xp=1030,Wu=1031,Xu=1033,$c=33776,jc=33777,Kc=33778,Jc=33779,Hf=35840,Vf=35841,Gf=35842,Wf=35843,Xf=36196,qf=37492,Yf=37496,Zf=37808,$f=37809,jf=37810,Kf=37811,Jf=37812,Qf=37813,tu=37814,eu=37815,nu=37816,iu=37817,su=37818,ru=37819,ou=37820,au=37821,cu=36492,lu=36494,hu=36495,fu=36283,uu=36284,du=36285,pu=36286,Y2=3200,Z2=3201,qu=0,$2=1,Cs="",dn="srgb",Ro="srgb-linear",hl="linear",Pe="srgb",Or=7680,sd=519,j2=512,K2=513,J2=514,qp=515,Q2=516,tg=517,eg=518,ng=519,mu=35044,Wl=35048,rd="300 es",ki=2e3,fl=2001;class Fo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let od=1234567;const da=Math.PI/180,Ia=180/Math.PI;function Vi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function Yu(n,t){return(n%t+t)%t}function ig(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function sg(n,t,e){return n!==t?(e-n)/(t-n):0}function pa(n,t,e){return(1-e)*n+e*t}function rg(n,t,e,i){return pa(n,t,1-Math.exp(-e*i))}function og(n,t=1){return t-Math.abs(Yu(n,t*2)-t)}function ag(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function cg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function lg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function hg(n,t){return n+Math.random()*(t-n)}function fg(n){return n*(.5-Math.random())}function ug(n){n!==void 0&&(od=n);let t=od+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dg(n){return n*da}function pg(n){return n*Ia}function mg(n){return(n&n-1)===0&&n!==0}function gg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function xg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _g(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*u,a*l);break;case"YXY":n.set(c*u,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function we(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ue={DEG2RAD:da,RAD2DEG:Ia,generateUUID:Vi,clamp:ce,euclideanModulo:Yu,mapLinear:ig,inverseLerp:sg,lerp:pa,damp:rg,pingpong:og,smoothstep:ag,smootherstep:cg,randInt:lg,randFloat:hg,randFloatSpread:fg,seededRandom:ug,degToRad:dg,radToDeg:pg,isPowerOfTwo:mg,ceilPowerOfTwo:gg,floorPowerOfTwo:xg,setQuaternionFromProperEuler:_g,normalize:we,denormalize:vi};class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ir{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3];const d=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==d||l!==u||h!==g){let p=1-a;const m=c*d+l*u+h*g+f*x,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const y=Math.sqrt(v),T=Math.atan2(y,m*M);p=Math.sin(p*T)/y,a=Math.sin(a*T)/y}const _=a*M;if(c=c*p+d*_,l=l*p+u*_,h=h*p+g*_,f=f*p+x*_,p===1-a){const y=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=y,l*=y,h*=y,f*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*u-l*d,t[e+1]=c*g+h*d+l*f-a*u,t[e+2]=l*g+h*u+a*d-c*f,t[e+3]=h*g-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),d=c(i/2),u=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"YZX":this._x=d*h*f+l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f-d*u*g;break;case"XZY":this._x=d*h*f-l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>f){const u=2*Math.sqrt(1+i-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){const u=2*Math.sqrt(1+a-i-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,i=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ad.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return bh.copy(this).projectOnVector(t),this.sub(bh)}reflect(t){return this.sub(bh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const bh=new I,ad=new Ir;class oe{constructor(t,e,i,s,r,o,a,c,l){oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],u=i[5],g=i[8],x=s[0],p=s[3],m=s[6],M=s[1],v=s[4],_=s[7],y=s[2],T=s[5],R=s[8];return r[0]=o*x+a*M+c*y,r[3]=o*p+a*v+c*T,r[6]=o*m+a*_+c*R,r[1]=l*x+h*M+f*y,r[4]=l*p+h*v+f*T,r[7]=l*m+h*_+f*R,r[2]=d*x+u*M+g*y,r[5]=d*p+u*v+g*T,r[8]=d*m+u*_+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,u=l*r-o*c,g=e*f+i*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=f*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Eh.makeScale(t,e)),this}rotate(t){return this.premultiply(Eh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Eh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Eh=new oe;function Yp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vg(){const n=Da("canvas");return n.style.display="block",n}const cd={};function Ua(n){n in cd||(cd[n]=!0,console.warn(n))}function Mg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const ld=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hd=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yg(){const n={enabled:!0,workingColorSpace:Ro,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(s.r=mo(s.r),s.g=mo(s.g),s.b=mo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cs?hl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ua("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ua("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ro]:{primaries:t,whitePoint:i,transfer:hl,toXYZ:ld,fromXYZ:hd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:i,transfer:Pe,toXYZ:ld,fromXYZ:hd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),n}const ve=yg();function fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Br;class Sg{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Br===void 0&&(Br=Da("canvas")),Br.width=t.width,Br.height=t.height;const s=Br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Br}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Da("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fs(e[i]/255)*255):e[i]=fs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let bg=0;class Zu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wh(s[o].image)):r.push(wh(s[o]))}else r=wh(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function wh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Sg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Eg=0;const Th=new I;class Mn extends Fo{constructor(t=Mn.DEFAULT_IMAGE,e=Mn.DEFAULT_MAPPING,i=ur,s=ur,r=yi,o=dr,a=Si,c=Gi,l=Mn.DEFAULT_ANISOTROPY,h=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Vi(),this.name="",this.source=new Zu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Th).x}get height(){return this.source.getSize(Th).y}get depth(){return this.source.getSize(Th).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Op)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Aa:t.x=t.x-Math.floor(t.x);break;case ur:t.x=t.x<0?0:1;break;case kf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Aa:t.y=t.y-Math.floor(t.y);break;case ur:t.y=t.y<0?0:1;break;case kf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Op;Mn.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,i=0,s=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,_=(u+1)/2,y=(m+1)/2,T=(h+d)/4,R=(f+x)/4,C=(g+p)/4;return v>_&&v>y?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=R/i):_>y?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=T/s,r=C/s):y<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),i=R/r,s=C/r),this.set(i,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(f-x)/M,this.z=(d-h)/M,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wg extends Fo{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Mn(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:yi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zu(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bs extends wg{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Zp extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tg extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zs{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),uc.copy(i.boundingBox)),uc.applyMatrix4(t.matrixWorld),this.union(uc)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xo),dc.subVectors(this.max,Xo),kr.subVectors(t.a,Xo),Hr.subVectors(t.b,Xo),Vr.subVectors(t.c,Xo),Ss.subVectors(Hr,kr),bs.subVectors(Vr,Hr),tr.subVectors(kr,Vr);let e=[0,-Ss.z,Ss.y,0,-bs.z,bs.y,0,-tr.z,tr.y,Ss.z,0,-Ss.x,bs.z,0,-bs.x,tr.z,0,-tr.x,-Ss.y,Ss.x,0,-bs.y,bs.x,0,-tr.y,tr.x,0];return!Ah(e,kr,Hr,Vr,dc)||(e=[1,0,0,0,1,0,0,0,1],!Ah(e,kr,Hr,Vr,dc))?!1:(pc.crossVectors(Ss,bs),e=[pc.x,pc.y,pc.z],Ah(e,kr,Hr,Vr,dc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ki=[new I,new I,new I,new I,new I,new I,new I,new I],pi=new I,uc=new Zs,kr=new I,Hr=new I,Vr=new I,Ss=new I,bs=new I,tr=new I,Xo=new I,dc=new I,pc=new I,er=new I;function Ah(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){er.fromArray(n,r);const a=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),c=t.dot(er),l=e.dot(er),h=i.dot(er);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Ag=new Zs,qo=new I,Rh=new I;class zo{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Ag.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qo.subVectors(t,this.center);const e=qo.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(qo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qo.copy(t.center).add(Rh)),this.expandByPoint(qo.copy(t.center).sub(Rh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Ji=new I,Ch=new I,mc=new I,Es=new I,Ph=new I,gc=new I,Lh=new I;class $u{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ch.copy(t).add(e).multiplyScalar(.5),mc.copy(e).sub(t).normalize(),Es.copy(this.origin).sub(Ch);const r=t.distanceTo(e)*.5,o=-this.direction.dot(mc),a=Es.dot(this.direction),c=-Es.dot(mc),l=Es.lengthSq(),h=Math.abs(1-o*o);let f,d,u,g;if(h>0)if(f=o*c-a,d=o*a-c,g=r*h,f>=0)if(d>=-g)if(d<=g){const x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ch).addScaledVector(mc,d),u}intersectSphere(t,e){Ji.subVectors(t.center,this.origin);const i=Ji.dot(this.direction),s=Ji.dot(Ji)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,i,s,r){Ph.subVectors(e,t),gc.subVectors(i,t),Lh.crossVectors(Ph,gc);let o=this.direction.dot(Lh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Es.subVectors(this.origin,t);const c=a*this.direction.dot(gc.crossVectors(Es,gc));if(c<0)return null;const l=a*this.direction.dot(Ph.cross(Es));if(l<0||c+l>o)return null;const h=-a*Es.dot(Lh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,i,s,r,o,a,c,l,h,f,d,u,g,x,p){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,d,u,g,x,p)}set(t,e,i,s,r,o,a,c,l,h,f,d,u,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Gr.setFromMatrixColumn(t,0).length(),r=1/Gr.setFromMatrixColumn(t,1).length(),o=1/Gr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=o*h,u=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+u*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,u=c*f,g=l*h,x=l*f;e[0]=d+x*a,e[4]=g*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,u=c*f,g=l*h,x=l*f;e[0]=d-x*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,u=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=g*l-u,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,u=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+g,e[10]=d-x*f}else if(t.order==="XZY"){const d=o*c,u=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rg,t,Cg)}lookAt(t,e,i){const s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),ws.crossVectors(i,$n),ws.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),ws.crossVectors(i,$n)),ws.normalize(),xc.crossVectors($n,ws),s[0]=ws.x,s[4]=xc.x,s[8]=$n.x,s[1]=ws.y,s[5]=xc.y,s[9]=$n.y,s[2]=ws.z,s[6]=xc.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],u=i[13],g=i[2],x=i[6],p=i[10],m=i[14],M=i[3],v=i[7],_=i[11],y=i[15],T=s[0],R=s[4],C=s[8],S=s[12],b=s[1],P=s[5],N=s[9],V=s[13],k=s[2],z=s[6],X=s[10],q=s[14],G=s[3],ct=s[7],yt=s[11],Ct=s[15];return r[0]=o*T+a*b+c*k+l*G,r[4]=o*R+a*P+c*z+l*ct,r[8]=o*C+a*N+c*X+l*yt,r[12]=o*S+a*V+c*q+l*Ct,r[1]=h*T+f*b+d*k+u*G,r[5]=h*R+f*P+d*z+u*ct,r[9]=h*C+f*N+d*X+u*yt,r[13]=h*S+f*V+d*q+u*Ct,r[2]=g*T+x*b+p*k+m*G,r[6]=g*R+x*P+p*z+m*ct,r[10]=g*C+x*N+p*X+m*yt,r[14]=g*S+x*V+p*q+m*Ct,r[3]=M*T+v*b+_*k+y*G,r[7]=M*R+v*P+_*z+y*ct,r[11]=M*C+v*N+_*X+y*yt,r[15]=M*S+v*V+_*q+y*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*c*f-s*l*f-r*a*d+i*l*d+s*a*u-i*c*u)+x*(+e*c*u-e*l*d+r*o*d-s*o*u+s*l*h-r*c*h)+p*(+e*l*f-e*a*u-r*o*f+i*o*u+r*a*h-i*l*h)+m*(-s*a*h-e*c*f+e*a*d+s*o*f-i*o*d+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],x=t[13],p=t[14],m=t[15],M=f*p*l-x*d*l+x*c*u-a*p*u-f*c*m+a*d*m,v=g*d*l-h*p*l-g*c*u+o*p*u+h*c*m-o*d*m,_=h*x*l-g*f*l+g*a*u-o*x*u-h*a*m+o*f*m,y=g*f*c-h*x*c-g*a*d+o*x*d+h*a*p-o*f*p,T=e*M+i*v+s*_+r*y;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return t[0]=M*R,t[1]=(x*d*r-f*p*r-x*s*u+i*p*u+f*s*m-i*d*m)*R,t[2]=(a*p*r-x*c*r+x*s*l-i*p*l-a*s*m+i*c*m)*R,t[3]=(f*c*r-a*d*r-f*s*l+i*d*l+a*s*u-i*c*u)*R,t[4]=v*R,t[5]=(h*p*r-g*d*r+g*s*u-e*p*u-h*s*m+e*d*m)*R,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*R,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*u+e*c*u)*R,t[8]=_*R,t[9]=(g*f*r-h*x*r-g*i*u+e*x*u+h*i*m-e*f*m)*R,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*m+e*a*m)*R,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*u-e*a*u)*R,t[12]=y*R,t[13]=(h*x*s-g*f*s+g*i*d-e*x*d-h*i*p+e*f*p)*R,t[14]=(g*a*s-o*x*s-g*i*c+e*x*c+o*i*p-e*a*p)*R,t[15]=(o*f*s-h*a*s+h*i*c-e*f*c-o*i*d+e*a*d)*R,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,u=r*h,g=r*f,x=o*h,p=o*f,m=a*f,M=c*l,v=c*h,_=c*f,y=i.x,T=i.y,R=i.z;return s[0]=(1-(x+m))*y,s[1]=(u+_)*y,s[2]=(g-v)*y,s[3]=0,s[4]=(u-_)*T,s[5]=(1-(d+m))*T,s[6]=(p+M)*T,s[7]=0,s[8]=(g+v)*R,s[9]=(p-M)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Gr.set(s[0],s[1],s[2]).length();const o=Gr.set(s[4],s[5],s[6]).length(),a=Gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mi.copy(this);const l=1/r,h=1/o,f=1/a;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,e.setFromRotationMatrix(mi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ki,c=!1){const l=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s);let g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===ki)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===fl)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ki,c=!1){const l=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s);let g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===ki)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===fl)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Gr=new I,mi=new pe,Rg=new I(0,0,0),Cg=new I(1,1,1),ws=new I,xc=new I,$n=new I,fd=new pe,ud=new Ir;class Ti{constructor(t=0,e=0,i=0,s=Ti.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return fd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ud.setFromEuler(this),this.setFromQuaternion(ud,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ti.DEFAULT_ORDER="XYZ";class ju{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Pg=0;const dd=new I,Wr=new Ir,Qi=new pe,_c=new I,Yo=new I,Lg=new I,Ig=new Ir,pd=new I(1,0,0),md=new I(0,1,0),gd=new I(0,0,1),xd={type:"added"},Dg={type:"removed"},Xr={type:"childadded",child:null},Ih={type:"childremoved",child:null};class We extends Fo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=We.DEFAULT_UP.clone();const t=new I,e=new Ti,i=new Ir,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new oe}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=We.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ju,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.premultiply(Wr),this}rotateX(t){return this.rotateOnAxis(pd,t)}rotateY(t){return this.rotateOnAxis(md,t)}rotateZ(t){return this.rotateOnAxis(gd,t)}translateOnAxis(t,e){return dd.copy(t).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pd,t)}translateY(t){return this.translateOnAxis(md,t)}translateZ(t){return this.translateOnAxis(gd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_c.copy(t):_c.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Yo,_c,this.up):Qi.lookAt(_c,Yo,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(Qi),this.quaternion.premultiply(Wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xd),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dg),Ih.child=t,this.dispatchEvent(Ih),Ih.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xd),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,t,Lg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,Ig,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}We.DEFAULT_UP=new I(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gi=new I,ts=new I,Dh=new I,es=new I,qr=new I,Yr=new I,_d=new I,Uh=new I,Nh=new I,Fh=new I,zh=new Te,Oh=new Te,Bh=new Te;class hi{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),gi.subVectors(t,e),s.cross(gi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){gi.subVectors(s,e),ts.subVectors(i,e),Dh.subVectors(t,e);const o=gi.dot(gi),a=gi.dot(ts),c=gi.dot(Dh),l=ts.dot(ts),h=ts.dot(Dh),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,u=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,es)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,es.x),c.addScaledVector(o,es.y),c.addScaledVector(a,es.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return zh.setScalar(0),Oh.setScalar(0),Bh.setScalar(0),zh.fromBufferAttribute(t,e),Oh.fromBufferAttribute(t,i),Bh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(zh,r.x),o.addScaledVector(Oh,r.y),o.addScaledVector(Bh,r.z),o}static isFrontFacing(t,e,i,s){return gi.subVectors(i,e),ts.subVectors(t,e),gi.cross(ts).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),gi.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return hi.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return hi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;qr.subVectors(s,i),Yr.subVectors(r,i),Uh.subVectors(t,i);const c=qr.dot(Uh),l=Yr.dot(Uh);if(c<=0&&l<=0)return e.copy(i);Nh.subVectors(t,s);const h=qr.dot(Nh),f=Yr.dot(Nh);if(h>=0&&f<=h)return e.copy(s);const d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(qr,o);Fh.subVectors(t,r);const u=qr.dot(Fh),g=Yr.dot(Fh);if(g>=0&&u<=g)return e.copy(r);const x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Yr,a);const p=h*g-u*f;if(p<=0&&f-h>=0&&u-g>=0)return _d.subVectors(r,s),a=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(_d,a);const m=1/(p+x+d);return o=x*m,a=d*m,e.copy(i).addScaledVector(qr,o).addScaledVector(Yr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},vc={h:0,s:0,l:0};function kh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Gt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ve.workingColorSpace){if(t=Yu(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=kh(o,r,t+1/3),this.g=kh(o,r,t),this.b=kh(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){const i=$p[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=mo(t.r),this.g=mo(t.g),this.b=mo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return ve.workingToColorSpace(Sn.copy(this),t),Math.round(ce(Sn.r*255,0,255))*65536+Math.round(ce(Sn.g*255,0,255))*256+Math.round(ce(Sn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(Sn.copy(this),e);const i=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=dn){ve.workingToColorSpace(Sn.copy(this),t);const e=Sn.r,i=Sn.g,s=Sn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ts),this.setHSL(Ts.h+t,Ts.s+e,Ts.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ts),t.getHSL(vc);const i=pa(Ts.h,vc.h,e),s=pa(Ts.s,vc.s,e),r=pa(Ts.l,vc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Sn=new Gt;Gt.NAMES=$p;let Ug=0;class $s extends Fo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=po,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pf,this.blendDst=Lf,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==po&&(i.blending=this.blending),this.side!==ps&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pf&&(i.blendSrc=this.blendSrc),this.blendDst!==Lf&&(i.blendDst=this.blendDst),this.blendEquation!==cr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==wo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Or&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Or&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Or&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class mn extends $s{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const nn=new I,Mc=new at;let Ng=0;class An{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ng++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=mu,this.updateRanges=[],this.gpuType=Bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Mc.fromBufferAttribute(this,e),Mc.applyMatrix3(t),this.setXY(e,Mc.x,Mc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=vi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mu&&(t.usage=this.usage),t}}class jp extends An{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Kp extends An{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class le extends An{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Fg=0;const ai=new pe,Hh=new We,Zr=new I,jn=new Zs,Zo=new Zs,un=new I;class Qe extends Fo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yp(t)?Kp:jp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new oe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,i){return ai.makeTranslation(t,e,i),this.applyMatrix4(ai),this}scale(t,e,i){return ai.makeScale(t,e,i),this.applyMatrix4(ai),this}lookAt(t){return Hh.lookAt(t),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(jn.min,Zo.min),jn.expandByPoint(un),un.addVectors(jn.max,Zo.max),jn.expandByPoint(un)):(jn.expandByPoint(Zo.min),jn.expandByPoint(Zo.max))}jn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)un.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(un));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)un.fromBufferAttribute(a,l),c&&(Zr.fromBufferAttribute(t,l),un.add(Zr)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new I,c[C]=new I;const l=new I,h=new I,f=new I,d=new at,u=new at,g=new at,x=new I,p=new I;function m(C,S,b){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,b),d.fromBufferAttribute(r,C),u.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),h.sub(l),f.sub(l),u.sub(d),g.sub(d);const P=1/(u.x*g.y-g.x*u.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(P),p.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(x),a[S].add(x),a[b].add(x),c[C].add(p),c[S].add(p),c[b].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,S=M.length;C<S;++C){const b=M[C],P=b.start,N=b.count;for(let V=P,k=P+N;V<k;V+=3)m(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const v=new I,_=new I,y=new I,T=new I;function R(C){y.fromBufferAttribute(s,C),T.copy(y);const S=a[C];v.copy(S),v.sub(y.multiplyScalar(y.dot(S))).normalize(),_.crossVectors(T,S);const P=_.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,P)}for(let C=0,S=M.length;C<S;++C){const b=M[C],P=b.start,N=b.count;for(let V=P,k=P+N;V<k;V+=3)R(t.getX(V+0)),R(t.getX(V+1)),R(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);const s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,f=new I;if(t)for(let d=0,u=t.count;d<u;d+=3){const g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h);let u=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let m=0;m<h;m++)d[g++]=l[u++]}return new An(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Qe,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){const d=l[h],u=t(d,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){const u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vd=new pe,nr=new $u,yc=new zo,Md=new I,Sc=new I,bc=new I,Ec=new I,Vh=new I,wc=new I,yd=new I,Tc=new I;class ue extends We{constructor(t=new Qe,e=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){wc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],f=r[c];h!==0&&(Vh.fromBufferAttribute(f,t),o?wc.addScaledVector(Vh,h):wc.addScaledVector(Vh.sub(e),h))}e.add(wc)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yc.copy(i.boundingSphere),yc.applyMatrix4(r),nr.copy(t.ray).recast(t.near),!(yc.containsPoint(nr.origin)===!1&&(nr.intersectSphere(yc,Md)===null||nr.origin.distanceToSquared(Md)>(t.far-t.near)**2))&&(vd.copy(r).invert(),nr.copy(t.ray).applyMatrix4(vd),!(i.boundingBox!==null&&nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,nr)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=o[p.materialIndex],M=Math.max(p.start,u.start),v=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let _=M,y=v;_<y;_+=3){const T=a.getX(_),R=a.getX(_+1),C=a.getX(_+2);s=Ac(this,m,t,i,l,h,f,T,R,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let p=g,m=x;p<m;p+=3){const M=a.getX(p),v=a.getX(p+1),_=a.getX(p+2);s=Ac(this,o,t,i,l,h,f,M,v,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=o[p.materialIndex],M=Math.max(p.start,u.start),v=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let _=M,y=v;_<y;_+=3){const T=_,R=_+1,C=_+2;s=Ac(this,m,t,i,l,h,f,T,R,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let p=g,m=x;p<m;p+=3){const M=p,v=p+1,_=p+2;s=Ac(this,o,t,i,l,h,f,M,v,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function zg(n,t,e,i,s,r,o,a){let c;if(t.side===Wn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===ps,a),c===null)return null;Tc.copy(a),Tc.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Tc);return l<e.near||l>e.far?null:{distance:l,point:Tc.clone(),object:n}}function Ac(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Sc),n.getVertexPosition(c,bc),n.getVertexPosition(l,Ec);const h=zg(n,t,e,i,Sc,bc,Ec,yd);if(h){const f=new I;hi.getBarycoord(yd,Sc,bc,Ec,f),s&&(h.uv=hi.getInterpolatedAttribute(s,a,c,l,f,new at)),r&&(h.uv1=hi.getInterpolatedAttribute(r,a,c,l,f,new at)),o&&(h.normal=hi.getInterpolatedAttribute(o,a,c,l,f,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new I,materialIndex:0};hi.getNormal(Sc,bc,Ec,d.normal),h.face=d,h.barycoord=f}return h}class Zi extends Qe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],f=[];let d=0,u=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(f,2));function g(x,p,m,M,v,_,y,T,R,C,S){const b=_/R,P=y/C,N=_/2,V=y/2,k=T/2,z=R+1,X=C+1;let q=0,G=0;const ct=new I;for(let yt=0;yt<X;yt++){const Ct=yt*P-V;for(let ie=0;ie<z;ie++){const me=ie*b-N;ct[x]=me*M,ct[p]=Ct*v,ct[m]=k,l.push(ct.x,ct.y,ct.z),ct[x]=0,ct[p]=0,ct[m]=T>0?1:-1,h.push(ct.x,ct.y,ct.z),f.push(ie/R),f.push(1-yt/C),q+=1}}for(let yt=0;yt<C;yt++)for(let Ct=0;Ct<R;Ct++){const ie=d+Ct+z*yt,me=d+Ct+z*(yt+1),Ee=d+(Ct+1)+z*(yt+1),ge=d+(Ct+1)+z*yt;c.push(ie,me,ge),c.push(me,Ee,ge),G+=6}a.addGroup(u,G,S),u+=G,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Co(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Pn(n){const t={};for(let e=0;e<n.length;e++){const i=Co(n[e]);for(const s in i)t[s]=i[s]}return t}function Og(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Jp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}const Bg={clone:Co,merge:Pn};var kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ms extends $s{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kg,this.fragmentShader=Hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Co(t.uniforms),this.uniformsGroups=Og(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Qp extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const As=new I,Sd=new at,bd=new at;class Hn extends Qp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ia*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(As.x,As.y).multiplyScalar(-t/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(As.x,As.y).multiplyScalar(-t/As.z)}getViewSize(t,e){return this.getViewBounds(t,Sd,bd),e.subVectors(bd,Sd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(da*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const $r=-90,jr=1;class Vg extends We{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Hn($r,jr,t,e);s.layers=this.layers,this.add(s);const r=new Hn($r,jr,t,e);r.layers=this.layers,this.add(r);const o=new Hn($r,jr,t,e);o.layers=this.layers,this.add(o);const a=new Hn($r,jr,t,e);a.layers=this.layers,this.add(a);const c=new Hn($r,jr,t,e);c.layers=this.layers,this.add(c);const l=new Hn($r,jr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===fl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class t1 extends Mn{constructor(t=[],e=To,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Gg extends Bs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new t1(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zi(5,5,5),r=new ms({name:"CubemapFromEquirect",uniforms:Co(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wn,blending:Ds});r.uniforms.tEquirect.value=e;const o=new ue(s,r),a=e.minFilter;return e.minFilter===dr&&(e.minFilter=yi),new Vg(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class ne extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wg={type:"move"};class Gh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,i),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ne;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Ku{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new Ku(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ja extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Xg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mu,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Cn=new I;class ul{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=vi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=vi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=vi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=vi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=vi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array),r=we(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new An(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ul(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class e1 extends $s{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Kr;const $o=new I,Jr=new I,Qr=new I,to=new at,jo=new at,n1=new pe,Rc=new I,Ko=new I,Cc=new I,Ed=new at,Wh=new at,wd=new at;class qg extends We{constructor(t=new e1){if(super(),this.isSprite=!0,this.type="Sprite",Kr===void 0){Kr=new Qe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Xg(e,5);Kr.setIndex([0,1,2,0,2,3]),Kr.setAttribute("position",new ul(i,3,0,!1)),Kr.setAttribute("uv",new ul(i,2,3,!1))}this.geometry=Kr,this.material=t,this.center=new at(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Jr.setFromMatrixScale(this.matrixWorld),n1.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Jr.multiplyScalar(-Qr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Pc(Rc.set(-.5,-.5,0),Qr,o,Jr,s,r),Pc(Ko.set(.5,-.5,0),Qr,o,Jr,s,r),Pc(Cc.set(.5,.5,0),Qr,o,Jr,s,r),Ed.set(0,0),Wh.set(1,0),wd.set(1,1);let a=t.ray.intersectTriangle(Rc,Ko,Cc,!1,$o);if(a===null&&(Pc(Ko.set(-.5,.5,0),Qr,o,Jr,s,r),Wh.set(0,1),a=t.ray.intersectTriangle(Rc,Cc,Ko,!1,$o),a===null))return;const c=t.ray.origin.distanceTo($o);c<t.near||c>t.far||e.push({distance:c,point:$o.clone(),uv:hi.getInterpolation($o,Rc,Ko,Cc,Ed,Wh,wd,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Pc(n,t,e,i,s,r){to.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(jo.x=r*to.x-s*to.y,jo.y=s*to.x+r*to.y):jo.copy(to),n.copy(t),n.x+=jo.x,n.y+=jo.y,n.applyMatrix4(n1)}class i1 extends Mn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=ti,h=ti,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Td extends An{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const eo=new pe,Ad=new pe,Lc=[],Rd=new Zs,Yg=new pe,Jo=new ue,Qo=new zo;class Ai extends ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Td(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Yg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,eo),Rd.copy(t.boundingBox).applyMatrix4(eo),this.boundingBox.union(Rd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,eo),Qo.copy(t.boundingSphere).applyMatrix4(eo),this.boundingSphere.union(Qo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(i),t.ray.intersectsSphere(Qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,eo),Ad.multiplyMatrices(i,eo),Jo.matrixWorld=Ad,Jo.raycast(t,Lc);for(let o=0,a=Lc.length;o<a;o++){const c=Lc[o];c.instanceId=r,c.object=this,e.push(c)}Lc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Td(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new i1(new Float32Array(s*this.count),s,this.count,Gl,Bi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Xh=new I,Zg=new I,$g=new oe;class or{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Xh.subVectors(i,e).cross(Zg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Xh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||$g.getNormalMatrix(t),s=this.coplanarPoint(Xh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ir=new zo,jg=new at(.5,.5),Ic=new I;class Xl{constructor(t=new or,e=new or,i=new or,s=new or,r=new or,o=new or){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ki,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],x=r[9],p=r[10],m=r[11],M=r[12],v=r[13],_=r[14],y=r[15];if(s[0].setComponents(l-o,u-h,m-g,y-M).normalize(),s[1].setComponents(l+o,u+h,m+g,y+M).normalize(),s[2].setComponents(l+a,u+f,m+x,y+v).normalize(),s[3].setComponents(l-a,u-f,m-x,y-v).normalize(),i)s[4].setComponents(c,d,p,_).normalize(),s[5].setComponents(l-c,u-d,m-p,y-_).normalize();else if(s[4].setComponents(l-c,u-d,m-p,y-_).normalize(),e===ki)s[5].setComponents(l+c,u+d,m+p,y+_).normalize();else if(e===fl)s[5].setComponents(c,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(t){ir.center.set(0,0,0);const e=jg.distanceTo(t.center);return ir.radius=.7071067811865476+e,ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ic.x=s.normal.x>0?t.max.x:t.min.x,Ic.y=s.normal.y>0?t.max.y:t.min.y,Ic.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ic)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class s1 extends $s{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Cd=new pe,gu=new $u,Dc=new zo,Uc=new I;class Kg extends We{constructor(t=new Qe,e=new s1){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dc.copy(i.boundingSphere),Dc.applyMatrix4(s),Dc.radius+=r,t.ray.intersectsSphere(Dc)===!1)return;Cd.copy(s).invert(),gu.copy(t.ray).applyMatrix4(Cd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){const d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let g=d,x=u;g<x;g++){const p=l.getX(g);Uc.fromBufferAttribute(f,p),Pd(Uc,p,c,s,t,e,this)}}else{const d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let g=d,x=u;g<x;g++)Uc.fromBufferAttribute(f,g),Pd(Uc,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Pd(n,t,e,i,s,r,o){const a=gu.distanceSqToPoint(n);if(a<e){const c=new I;gu.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class js extends Mn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class r1 extends Mn{constructor(t,e,i=yr,s,r,o,a=ti,c=ti,l,h=Pa,f=1){if(h!==Pa&&h!==La)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:f};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class o1 extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ju extends Qe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new I,h=new at;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){const u=i+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ju(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class on extends Qe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],d=[],u=[];let g=0;const x=[],p=i/2;let m=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new le(f,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(u,2));function M(){const _=new I,y=new I;let T=0;const R=(e-t)/i;for(let C=0;C<=r;C++){const S=[],b=C/r,P=b*(e-t)+t;for(let N=0;N<=s;N++){const V=N/s,k=V*c+a,z=Math.sin(k),X=Math.cos(k);y.x=P*z,y.y=-b*i+p,y.z=P*X,f.push(y.x,y.y,y.z),_.set(z,R,X).normalize(),d.push(_.x,_.y,_.z),u.push(V,1-b),S.push(g++)}x.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){const b=x[S][C],P=x[S+1][C],N=x[S+1][C+1],V=x[S][C+1];(t>0||S!==0)&&(h.push(b,P,V),T+=3),(e>0||S!==r-1)&&(h.push(P,N,V),T+=3)}l.addGroup(m,T,0),m+=T}function v(_){const y=g,T=new at,R=new I;let C=0;const S=_===!0?t:e,b=_===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,p*b,0),d.push(0,b,0),u.push(.5,.5),g++;const P=g;for(let N=0;N<=s;N++){const k=N/s*c+a,z=Math.cos(k),X=Math.sin(k);R.x=S*X,R.y=p*b,R.z=S*z,f.push(R.x,R.y,R.z),d.push(0,b,0),T.x=z*.5+.5,T.y=X*.5*b+.5,u.push(T.x,T.y),g++}for(let N=0;N<s;N++){const V=y+N,k=P+N;_===!0?h.push(k,k+1,V):h.push(k+1,k,V),C+=3}l.addGroup(m,C,_===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zn extends on{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new zn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ql extends Qe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const v=new I,_=new I,y=new I;for(let T=0;T<e.length;T+=3)u(e[T+0],v),u(e[T+1],_),u(e[T+2],y),c(v,_,y,M)}function c(M,v,_,y){const T=y+1,R=[];for(let C=0;C<=T;C++){R[C]=[];const S=M.clone().lerp(_,C/T),b=v.clone().lerp(_,C/T),P=T-C;for(let N=0;N<=P;N++)N===0&&C===T?R[C][N]=S:R[C][N]=S.clone().lerp(b,N/P)}for(let C=0;C<T;C++)for(let S=0;S<2*(T-C)-1;S++){const b=Math.floor(S/2);S%2===0?(d(R[C][b+1]),d(R[C+1][b]),d(R[C][b])):(d(R[C][b+1]),d(R[C+1][b+1]),d(R[C+1][b]))}}function l(M){const v=new I;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){const M=new I;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const _=p(M)/2/Math.PI+.5,y=m(M)/Math.PI+.5;o.push(_,1-y)}g(),f()}function f(){for(let M=0;M<o.length;M+=6){const v=o[M+0],_=o[M+2],y=o[M+4],T=Math.max(v,_,y),R=Math.min(v,_,y);T>.9&&R<.1&&(v<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),y<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function u(M,v){const _=M*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){const M=new I,v=new I,_=new I,y=new I,T=new at,R=new at,C=new at;for(let S=0,b=0;S<r.length;S+=9,b+=6){M.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),y.copy(M).add(v).add(_).divideScalar(3);const P=p(y);x(T,b+0,M,P),x(R,b+2,v,P),x(C,b+4,_,P)}}function x(M,v,_,y){y<0&&M.x===1&&(o[v]=M.x-1),_.x===0&&_.z===0&&(o[v]=y/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ql(t.vertices,t.indices,t.radius,t.details)}}class Ka extends ql{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ka(t.radius,t.detail)}}class $i{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new at:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new I,s=[],r=[],o=[],a=new I,c=new pe;for(let u=0;u<=t;u++){const g=u/t;s[u]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ce(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ce(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Qu extends $i{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new at){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Jg extends Qu{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function t0(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Nc=new I,qh=new t0,Yh=new t0,Zh=new t0;class Ja extends $i{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Nc.subVectors(s[0],s[1]).add(s[0]),l=Nc);const f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Nc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nc),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),qh.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,x,p),Yh.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,x,p),Zh.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Yh.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Zh.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(qh.calc(c),Yh.calc(c),Zh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ld(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Qg(n,t){const e=1-n;return e*e*t}function tx(n,t){return 2*(1-n)*n*t}function ex(n,t){return n*n*t}function ma(n,t,e,i){return Qg(n,t)+tx(n,e)+ex(n,i)}function nx(n,t){const e=1-n;return e*e*e*t}function ix(n,t){const e=1-n;return 3*e*e*n*t}function sx(n,t){return 3*(1-n)*n*n*t}function rx(n,t){return n*n*n*t}function ga(n,t,e,i,s){return nx(n,t)+ix(n,e)+sx(n,i)+rx(n,s)}class e0 extends $i{constructor(t=new at,e=new at,i=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new at){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ga(t,s.x,r.x,o.x,a.x),ga(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ox extends $i{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ga(t,s.x,r.x,o.x,a.x),ga(t,s.y,r.y,o.y,a.y),ga(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class a1 extends $i{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ax extends $i{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class c1 extends $i{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ma(t,s.x,r.x,o.x),ma(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class l1 extends $i{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ma(t,s.x,r.x,o.x),ma(t,s.y,r.y,o.y),ma(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class h1 extends $i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Ld(a,c.x,l.x,h.x,f.x),Ld(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new at().fromArray(s))}return this}}var dl=Object.freeze({__proto__:null,ArcCurve:Jg,CatmullRomCurve3:Ja,CubicBezierCurve:e0,CubicBezierCurve3:ox,EllipseCurve:Qu,LineCurve:a1,LineCurve3:ax,QuadraticBezierCurve:c1,QuadraticBezierCurve3:l1,SplineCurve:h1});class cx extends $i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dl[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new dl[s.type]().fromJSON(s))}return this}}class Id extends cx{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new a1(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new c1(this.currentPoint.clone(),new at(t,e),new at(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new e0(this.currentPoint.clone(),new at(t,e),new at(i,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new h1(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){const l=new Qu(t,e,i,s,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Yl extends Id{constructor(t){super(t),this.uuid=Vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Id().fromJSON(s))}return this}}function lx(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=f1(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=px(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let d=e;d<s;d+=e){const u=n[d],g=n[d+1];u<a&&(a=u),g<c&&(c=g),u>h&&(h=u),g>f&&(f=g)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return Na(r,o,e,a,c,l,0),o}function f1(n,t,e,i,s){let r;if(s===wx(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Dd(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Dd(o/i|0,n[o],n[o+1],r);return r&&Po(r,r.next)&&(za(r),r=r.next),r}function Sr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Po(e,e.next)||je(e.prev,e,e.next)===0)){if(za(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Na(n,t,e,i,s,r,o){if(!n)return;!o&&r&&vx(n,i,s,r);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?fx(n,i,s,r):hx(n)){t.push(c.i,n.i,l.i),za(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=ux(Sr(n),t),Na(n,t,e,i,s,r,2)):o===2&&dx(n,t,e,i,s,r):Na(Sr(n),t,e,i,s,r,1);break}}}function hx(n){const t=n.prev,e=n,i=n.next;if(je(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),f=Math.min(a,c,l),d=Math.max(s,r,o),u=Math.max(a,c,l);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&ca(s,a,r,c,o,l,g.x,g.y)&&je(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function fx(n,t,e,i){const s=n.prev,r=n,o=n.next;if(je(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,d=o.y,u=Math.min(a,c,l),g=Math.min(h,f,d),x=Math.max(a,c,l),p=Math.max(h,f,d),m=xu(u,g,t,e,i),M=xu(x,p,t,e,i);let v=n.prevZ,_=n.nextZ;for(;v&&v.z>=m&&_&&_.z<=M;){if(v.x>=u&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&ca(a,h,c,f,l,d,v.x,v.y)&&je(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=u&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&ca(a,h,c,f,l,d,_.x,_.y)&&je(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=m;){if(v.x>=u&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&ca(a,h,c,f,l,d,v.x,v.y)&&je(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=u&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&ca(a,h,c,f,l,d,_.x,_.y)&&je(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ux(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Po(i,s)&&d1(i,e,e.next,s)&&Fa(i,s)&&Fa(s,i)&&(t.push(i.i,e.i,s.i),za(e),za(e.next),e=n=s),e=e.next}while(e!==n);return Sr(e)}function dx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sx(o,a)){let c=p1(o,a);o=Sr(o,o.next),c=Sr(c,c.next),Na(o,t,e,i,s,r,0),Na(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function px(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=f1(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(yx(l))}s.sort(mx);for(let r=0;r<s.length;r++)e=gx(s[r],e);return e}function mx(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function gx(n,t){const e=xx(n,t);if(!e)return t;const i=p1(e,n);return Sr(i,i.next),Sr(e,e.next)}function xx(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(Po(n,e))return e;do{if(Po(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&u1(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){const f=Math.abs(s-e.y)/(i-e.x);Fa(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&_x(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function _x(n,t){return je(n.prev,n,t.prev)<0&&je(t.next,n,n.next)<0}function vx(n,t,e,i){let s=n;do s.z===0&&(s.z=xu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Mx(s)}function Mx(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function xu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function yx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function u1(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ca(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&u1(n,t,e,i,s,r,o,a)}function Sx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!bx(n,t)&&(Fa(n,t)&&Fa(t,n)&&Ex(n,t)&&(je(n.prev,n,t.prev)||je(n,t.prev,t))||Po(n,t)&&je(n.prev,n,n.next)>0&&je(t.prev,t,t.next)>0)}function je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Po(n,t){return n.x===t.x&&n.y===t.y}function d1(n,t,e,i){const s=zc(je(n,t,e)),r=zc(je(n,t,i)),o=zc(je(e,i,n)),a=zc(je(e,i,t));return!!(s!==r&&o!==a||s===0&&Fc(n,e,t)||r===0&&Fc(n,i,t)||o===0&&Fc(e,n,i)||a===0&&Fc(e,t,i))}function Fc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function zc(n){return n>0?1:n<0?-1:0}function bx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&d1(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Fa(n,t){return je(n.prev,n,n.next)<0?je(n,t,n.next)>=0&&je(n,n.prev,t)>=0:je(n,t,n.prev)<0||je(n,n.next,t)<0}function Ex(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function p1(n,t){const e=_u(n.i,n.x,n.y),i=_u(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Dd(n,t,e,i){const s=_u(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function za(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _u(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class Tx{static triangulate(t,e,i=2){return lx(t,e,i)}}class as{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return as.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Ud(t),Nd(i,t);let o=t.length;e.forEach(Ud);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Nd(i,e[c]);const a=Tx.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Ud(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Nd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class n0 extends Qe{constructor(t=new Yl([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Ax;let v,_=!1,y,T,R,C;m&&(v=m.getSpacedPoints(h),_=!0,d=!1,y=m.computeFrenetFrames(h,!1),T=new I,R=new I,C=new I),d||(p=0,u=0,g=0,x=0);const S=a.extractPoints(l);let b=S.shape;const P=S.holes;if(!as.isClockWise(b)){b=b.reverse();for(let rt=0,tt=P.length;rt<tt;rt++){const Q=P[rt];as.isClockWise(Q)&&(P[rt]=Q.reverse())}}function V(rt){const Q=10000000000000001e-36;let J=rt[0];for(let xt=1;xt<=rt.length;xt++){const ht=xt%rt.length,_t=rt[ht],te=_t.x-J.x,Jt=_t.y-J.y,L=te*te+Jt*Jt,w=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(J.x),Math.abs(J.y)),H=Q*w*w;if(L<=H){rt.splice(ht,1),xt--;continue}J=_t}}V(b),P.forEach(V);const k=P.length,z=b;for(let rt=0;rt<k;rt++){const tt=P[rt];b=b.concat(tt)}function X(rt,tt,Q){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(tt,Q)}const q=b.length;function G(rt,tt,Q){let J,xt,ht;const _t=rt.x-tt.x,te=rt.y-tt.y,Jt=Q.x-rt.x,L=Q.y-rt.y,w=_t*_t+te*te,H=_t*L-te*Jt;if(Math.abs(H)>Number.EPSILON){const $=Math.sqrt(w),st=Math.sqrt(Jt*Jt+L*L),j=tt.x-te/$,kt=tt.y+_t/$,mt=Q.x-L/st,zt=Q.y+Jt/st,Ot=((mt-j)*L-(zt-kt)*Jt)/(_t*L-te*Jt);J=j+_t*Ot-rt.x,xt=kt+te*Ot-rt.y;const ft=J*J+xt*xt;if(ft<=2)return new at(J,xt);ht=Math.sqrt(ft/2)}else{let $=!1;_t>Number.EPSILON?Jt>Number.EPSILON&&($=!0):_t<-Number.EPSILON?Jt<-Number.EPSILON&&($=!0):Math.sign(te)===Math.sign(L)&&($=!0),$?(J=-te,xt=_t,ht=Math.sqrt(w)):(J=_t,xt=te,ht=Math.sqrt(w/2))}return new at(J/ht,xt/ht)}const ct=[];for(let rt=0,tt=z.length,Q=tt-1,J=rt+1;rt<tt;rt++,Q++,J++)Q===tt&&(Q=0),J===tt&&(J=0),ct[rt]=G(z[rt],z[Q],z[J]);const yt=[];let Ct,ie=ct.concat();for(let rt=0,tt=k;rt<tt;rt++){const Q=P[rt];Ct=[];for(let J=0,xt=Q.length,ht=xt-1,_t=J+1;J<xt;J++,ht++,_t++)ht===xt&&(ht=0),_t===xt&&(_t=0),Ct[J]=G(Q[J],Q[ht],Q[_t]);yt.push(Ct),ie=ie.concat(Ct)}let me;if(p===0)me=as.triangulateShape(z,P);else{const rt=[],tt=[];for(let Q=0;Q<p;Q++){const J=Q/p,xt=u*Math.cos(J*Math.PI/2),ht=g*Math.sin(J*Math.PI/2)+x;for(let _t=0,te=z.length;_t<te;_t++){const Jt=X(z[_t],ct[_t],ht);Vt(Jt.x,Jt.y,-xt),J===0&&rt.push(Jt)}for(let _t=0,te=k;_t<te;_t++){const Jt=P[_t];Ct=yt[_t];const L=[];for(let w=0,H=Jt.length;w<H;w++){const $=X(Jt[w],Ct[w],ht);Vt($.x,$.y,-xt),J===0&&L.push($)}J===0&&tt.push(L)}}me=as.triangulateShape(rt,tt)}const Ee=me.length,ge=g+x;for(let rt=0;rt<q;rt++){const tt=d?X(b[rt],ie[rt],ge):b[rt];_?(R.copy(y.normals[0]).multiplyScalar(tt.x),T.copy(y.binormals[0]).multiplyScalar(tt.y),C.copy(v[0]).add(R).add(T),Vt(C.x,C.y,C.z)):Vt(tt.x,tt.y,0)}for(let rt=1;rt<=h;rt++)for(let tt=0;tt<q;tt++){const Q=d?X(b[tt],ie[tt],ge):b[tt];_?(R.copy(y.normals[rt]).multiplyScalar(Q.x),T.copy(y.binormals[rt]).multiplyScalar(Q.y),C.copy(v[rt]).add(R).add(T),Vt(C.x,C.y,C.z)):Vt(Q.x,Q.y,f/h*rt)}for(let rt=p-1;rt>=0;rt--){const tt=rt/p,Q=u*Math.cos(tt*Math.PI/2),J=g*Math.sin(tt*Math.PI/2)+x;for(let xt=0,ht=z.length;xt<ht;xt++){const _t=X(z[xt],ct[xt],J);Vt(_t.x,_t.y,f+Q)}for(let xt=0,ht=P.length;xt<ht;xt++){const _t=P[xt];Ct=yt[xt];for(let te=0,Jt=_t.length;te<Jt;te++){const L=X(_t[te],Ct[te],J);_?Vt(L.x,L.y+v[h-1].y,v[h-1].x+Q):Vt(L.x,L.y,f+Q)}}}K(),ot();function K(){const rt=s.length/3;if(d){let tt=0,Q=q*tt;for(let J=0;J<Ee;J++){const xt=me[J];Ft(xt[2]+Q,xt[1]+Q,xt[0]+Q)}tt=h+p*2,Q=q*tt;for(let J=0;J<Ee;J++){const xt=me[J];Ft(xt[0]+Q,xt[1]+Q,xt[2]+Q)}}else{for(let tt=0;tt<Ee;tt++){const Q=me[tt];Ft(Q[2],Q[1],Q[0])}for(let tt=0;tt<Ee;tt++){const Q=me[tt];Ft(Q[0]+q*h,Q[1]+q*h,Q[2]+q*h)}}i.addGroup(rt,s.length/3-rt,0)}function ot(){const rt=s.length/3;let tt=0;It(z,tt),tt+=z.length;for(let Q=0,J=P.length;Q<J;Q++){const xt=P[Q];It(xt,tt),tt+=xt.length}i.addGroup(rt,s.length/3-rt,1)}function It(rt,tt){let Q=rt.length;for(;--Q>=0;){const J=Q;let xt=Q-1;xt<0&&(xt=rt.length-1);for(let ht=0,_t=h+p*2;ht<_t;ht++){const te=q*ht,Jt=q*(ht+1),L=tt+J+te,w=tt+xt+te,H=tt+xt+Jt,$=tt+J+Jt;he(L,w,H,$)}}}function Vt(rt,tt,Q){c.push(rt),c.push(tt),c.push(Q)}function Ft(rt,tt,Q){Ne(rt),Ne(tt),Ne(Q);const J=s.length/3,xt=M.generateTopUV(i,s,J-3,J-2,J-1);U(xt[0]),U(xt[1]),U(xt[2])}function he(rt,tt,Q,J){Ne(rt),Ne(tt),Ne(J),Ne(tt),Ne(Q),Ne(J);const xt=s.length/3,ht=M.generateSideWallUV(i,s,xt-6,xt-3,xt-2,xt-1);U(ht[0]),U(ht[1]),U(ht[3]),U(ht[1]),U(ht[2]),U(ht[3])}function Ne(rt){s.push(c[rt*3+0]),s.push(c[rt*3+1]),s.push(c[rt*3+2])}function U(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Rx(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new dl[s.type]().fromJSON(s)),new n0(i,t.options)}}const Ax={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new at(r,o),new at(a,c),new at(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[s*3],u=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new at(o,1-c),new at(l,1-f),new at(d,1-g),new at(x,1-m)]:[new at(a,1-c),new at(h,1-f),new at(u,1-g),new at(p,1-m)]}};function Rx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Qa extends ql{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Qa(t.radius,t.detail)}}class ii extends Qe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,u=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const M=m*d-o;for(let v=0;v<l;v++){const _=v*f-r;g.push(_,-M,0),x.push(0,0,1),p.push(v/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const v=M+l*m,_=M+l*(m+1),y=M+1+l*(m+1),T=M+1+l*m;u.push(v,_,T),u.push(_,y,T)}this.setIndex(u),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ii(t.width,t.height,t.widthSegments,t.heightSegments)}}class i0 extends Qe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let f=t;const d=(e-t)/s,u=new I,g=new at;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){const m=r+p/i*o;u.x=f*Math.cos(m),u.y=f*Math.sin(m),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}f+=d}for(let x=0;x<s;x++){const p=x*(i+1);for(let m=0;m<i;m++){const M=m+p,v=M,_=M+i+1,y=M+i+2,T=M+1;a.push(v,_,T),a.push(_,y,T)}}this.setIndex(a),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i0(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class s0 extends Qe{constructor(t=new Yl([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new le(s,3)),this.setAttribute("normal",new le(r,3)),this.setAttribute("uv",new le(o,2));function l(h){const f=s.length/3,d=h.extractPoints(e);let u=d.shape;const g=d.holes;as.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,m=g.length;p<m;p++){const M=g[p];as.isClockWise(M)===!0&&(g[p]=M.reverse())}const x=as.triangulateShape(u,g);for(let p=0,m=g.length;p<m;p++){const M=g[p];u=u.concat(M)}for(let p=0,m=u.length;p<m;p++){const M=u[p];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let p=0,m=x.length;p<m;p++){const M=x[p],v=M[0]+f,_=M[1]+f,y=M[2]+f;i.push(v,_,y),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Cx(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new s0(i,t.curveSegments)}}function Cx(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class si extends Qe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],f=new I,d=new I,u=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){const M=[],v=m/i;let _=0;m===0&&o===0?_=.5/e:m===i&&c===Math.PI&&(_=-.5/e);for(let y=0;y<=e;y++){const T=y/e;f.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),p.push(T+_,1-v),M.push(l++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){const v=h[m][M+1],_=h[m][M],y=h[m+1][M],T=h[m+1][M+1];(m!==0||o>0)&&u.push(v,_,T),(m!==i-1||c<Math.PI)&&u.push(_,y,T)}this.setIndex(u),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Un extends Qe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new I,f=new I,d=new I;for(let u=0;u<=i;u++)for(let g=0;g<=s;g++){const x=g/s*r,p=u/i*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=s;g++){const x=(s+1)*u+g-1,p=(s+1)*(u-1)+g-1,m=(s+1)*(u-1)+g,M=(s+1)*u+g;o.push(x,p,M),o.push(p,m,M)}this.setIndex(o),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Zl extends Qe{constructor(t=new l1(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,c=new I,l=new at;let h=new I;const f=[],d=[],u=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new le(f,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(u,2));function x(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),M(),m()}function p(v){h=t.getPointAt(v/e,h);const _=o.normals[v],y=o.binormals[v];for(let T=0;T<=s;T++){const R=T/s*Math.PI*2,C=Math.sin(R),S=-Math.cos(R);c.x=S*_.x+C*y.x,c.y=S*_.y+C*y.y,c.z=S*_.z+C*y.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){const y=(s+1)*(v-1)+(_-1),T=(s+1)*v+(_-1),R=(s+1)*v+_,C=(s+1)*(v-1)+_;g.push(y,T,C),g.push(T,R,C)}}function M(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)l.x=v/e,l.y=_/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Zl(new dl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class tn extends $s{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qu,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class m1 extends tn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Px extends $s{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qu,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Lx extends $s{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Y2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ix extends $s{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const $h={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Dx{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){const u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Ux=new Dx;class r0{constructor(t){this.manager=t!==void 0?t:Ux,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}r0.DEFAULT_MATERIAL_NAME="__DEFAULT";const no=new WeakMap;class Nx extends r0{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=$h.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=no.get(o);f===void 0&&(f=[],no.set(o,f)),f.push({onLoad:e,onError:s})}return o}const a=Da("img");function c(){h(),e&&e(this);const f=no.get(this)||[];for(let d=0;d<f.length;d++){const u=f[d];u.onLoad&&u.onLoad(this)}no.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),$h.remove(`image:${t}`);const d=no.get(this)||[];for(let u=0;u<d.length;u++){const g=d[u];g.onError&&g.onError(f)}no.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),$h.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class g1 extends r0{constructor(t){super(t)}load(t,e,i,s){const r=new Mn,o=new Nx(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class o0 extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class $l extends o0{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const jh=new pe,Fd=new I,zd=new I;class x1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Gi,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xl,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Fd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fd),zd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zd),e.updateMatrixWorld(),jh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Od=new pe,ta=new I,Kh=new I;class Fx extends x1{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ta.setFromMatrixPosition(t.matrixWorld),i.position.copy(ta),Kh.copy(i.position),Kh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Kh),i.updateMatrixWorld(),s.makeTranslation(-ta.x,-ta.y,-ta.z),Od.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Od,i.coordinateSystem,i.reversedDepth)}}class _1 extends o0{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Fx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class jl extends Qp{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class zx extends x1{constructor(){super(new jl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Lo extends o0{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new zx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ox extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Bd=new pe;class Bx{constructor(t,e,i=0,s=1/0){this.ray=new $u(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ju,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bd),this}intersectObject(t,e=!0,i=[]){return vu(t,this,i,e),i.sort(kd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)vu(t[s],this,i,e);return i.sort(kd),i}}function kd(n,t){return n.distance-t.distance}function vu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)vu(r[o],t,e,!0)}}function Hd(n,t,e,i){const s=kx(i);switch(e){case Gp:return n*t;case Gl:return n*t/s.components*s.byteLength;case Gu:return n*t/s.components*s.byteLength;case Xp:return n*t*2/s.components*s.byteLength;case Wu:return n*t*2/s.components*s.byteLength;case Wp:return n*t*3/s.components*s.byteLength;case Si:return n*t*4/s.components*s.byteLength;case Xu:return n*t*4/s.components*s.byteLength;case $c:case jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kc:case Jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vf:case Wf:return Math.max(n,16)*Math.max(t,8)/4;case Hf:case Gf:return Math.max(n,8)*Math.max(t,8)/2;case Xf:case qf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $f:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case jf:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Kf:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Jf:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Qf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case tu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case eu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case nu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case iu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case su:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ru:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ou:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case au:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case cu:case lu:case hu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case fu:case uu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case du:case pu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kx(n){switch(n){case Gi:case Bp:return{byteLength:1,components:1};case Ra:case kp:case $a:return{byteLength:2,components:1};case Hu:case Vu:return{byteLength:2,components:4};case yr:case ku:case Bi:return{byteLength:4,components:1};case Hp:case Vp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ou}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ou);function v1(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Hx(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){const g=f[d],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){const x=f[u];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gx=`#ifdef USE_ALPHAHASH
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
#endif`,Wx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zx=`#ifdef USE_AOMAP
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
#endif`,$x=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jx=`#ifdef USE_BATCHING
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
#endif`,Kx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e_=`#ifdef USE_IRIDESCENCE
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
#endif`,n_=`#ifdef USE_BUMPMAP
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
#endif`,i_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,h_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,f_=`#define PI 3.141592653589793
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
} // validated`,u_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d_=`vec3 transformedNormal = objectNormal;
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
#endif`,p_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,__="gl_FragColor = linearToOutputTexel( gl_FragColor );",v_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M_=`#ifdef USE_ENVMAP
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
#endif`,y_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,S_=`#ifdef USE_ENVMAP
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
#endif`,b_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E_=`#ifdef USE_ENVMAP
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
#endif`,w_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C_=`#ifdef USE_GRADIENTMAP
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
}`,P_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D_=`uniform bool receiveShadow;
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
#endif`,U_=`#ifdef USE_ENVMAP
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
#endif`,N_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B_=`PhysicalMaterial material;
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
#endif`,k_=`struct PhysicalMaterial {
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
}`,H_=`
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
#endif`,V_=`#if defined( RE_IndirectDiffuse )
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
#endif`,G_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K_=`#if defined( USE_POINTS_UV )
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
#endif`,J_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ev=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iv=`#ifdef USE_MORPHTARGETS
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
#endif`,sv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ov=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hv=`#ifdef USE_NORMALMAP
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
#endif`,fv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_v=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tv=`float getShadowMask() {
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
}`,Av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rv=`#ifdef USE_SKINNING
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
#endif`,Cv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pv=`#ifdef USE_SKINNING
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
#endif`,Lv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nv=`#ifdef USE_TRANSMISSION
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
#endif`,Fv=`#ifdef USE_TRANSMISSION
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
#endif`,zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vv=`uniform sampler2D t2D;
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yv=`#include <common>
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
}`,Zv=`#if DEPTH_PACKING == 3200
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
}`,$v=`#define DISTANCE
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
}`,jv=`#define DISTANCE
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
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qv=`uniform float scale;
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
}`,t3=`uniform vec3 diffuse;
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
}`,e3=`#include <common>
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
}`,n3=`uniform vec3 diffuse;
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
}`,i3=`#define LAMBERT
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
}`,s3=`#define LAMBERT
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
}`,r3=`#define MATCAP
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
}`,o3=`#define MATCAP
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
}`,a3=`#define NORMAL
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
}`,c3=`#define NORMAL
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
}`,l3=`#define PHONG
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
}`,h3=`#define PHONG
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
}`,f3=`#define STANDARD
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
}`,u3=`#define STANDARD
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
}`,d3=`#define TOON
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
}`,p3=`#define TOON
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
}`,m3=`uniform float size;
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
}`,g3=`uniform vec3 diffuse;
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
}`,x3=`#include <common>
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
}`,_3=`uniform vec3 color;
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
}`,v3=`uniform float rotation;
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
}`,M3=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Vx,alphahash_pars_fragment:Gx,alphamap_fragment:Wx,alphamap_pars_fragment:Xx,alphatest_fragment:qx,alphatest_pars_fragment:Yx,aomap_fragment:Zx,aomap_pars_fragment:$x,batching_pars_vertex:jx,batching_vertex:Kx,begin_vertex:Jx,beginnormal_vertex:Qx,bsdfs:t_,iridescence_fragment:e_,bumpmap_pars_fragment:n_,clipping_planes_fragment:i_,clipping_planes_pars_fragment:s_,clipping_planes_pars_vertex:r_,clipping_planes_vertex:o_,color_fragment:a_,color_pars_fragment:c_,color_pars_vertex:l_,color_vertex:h_,common:f_,cube_uv_reflection_fragment:u_,defaultnormal_vertex:d_,displacementmap_pars_vertex:p_,displacementmap_vertex:m_,emissivemap_fragment:g_,emissivemap_pars_fragment:x_,colorspace_fragment:__,colorspace_pars_fragment:v_,envmap_fragment:M_,envmap_common_pars_fragment:y_,envmap_pars_fragment:S_,envmap_pars_vertex:b_,envmap_physical_pars_fragment:U_,envmap_vertex:E_,fog_vertex:w_,fog_pars_vertex:T_,fog_fragment:A_,fog_pars_fragment:R_,gradientmap_pars_fragment:C_,lightmap_pars_fragment:P_,lights_lambert_fragment:L_,lights_lambert_pars_fragment:I_,lights_pars_begin:D_,lights_toon_fragment:N_,lights_toon_pars_fragment:F_,lights_phong_fragment:z_,lights_phong_pars_fragment:O_,lights_physical_fragment:B_,lights_physical_pars_fragment:k_,lights_fragment_begin:H_,lights_fragment_maps:V_,lights_fragment_end:G_,logdepthbuf_fragment:W_,logdepthbuf_pars_fragment:X_,logdepthbuf_pars_vertex:q_,logdepthbuf_vertex:Y_,map_fragment:Z_,map_pars_fragment:$_,map_particle_fragment:j_,map_particle_pars_fragment:K_,metalnessmap_fragment:J_,metalnessmap_pars_fragment:Q_,morphinstance_vertex:tv,morphcolor_vertex:ev,morphnormal_vertex:nv,morphtarget_pars_vertex:iv,morphtarget_vertex:sv,normal_fragment_begin:rv,normal_fragment_maps:ov,normal_pars_fragment:av,normal_pars_vertex:cv,normal_vertex:lv,normalmap_pars_fragment:hv,clearcoat_normal_fragment_begin:fv,clearcoat_normal_fragment_maps:uv,clearcoat_pars_fragment:dv,iridescence_pars_fragment:pv,opaque_fragment:mv,packing:gv,premultiplied_alpha_fragment:xv,project_vertex:_v,dithering_fragment:vv,dithering_pars_fragment:Mv,roughnessmap_fragment:yv,roughnessmap_pars_fragment:Sv,shadowmap_pars_fragment:bv,shadowmap_pars_vertex:Ev,shadowmap_vertex:wv,shadowmask_pars_fragment:Tv,skinbase_vertex:Av,skinning_pars_vertex:Rv,skinning_vertex:Cv,skinnormal_vertex:Pv,specularmap_fragment:Lv,specularmap_pars_fragment:Iv,tonemapping_fragment:Dv,tonemapping_pars_fragment:Uv,transmission_fragment:Nv,transmission_pars_fragment:Fv,uv_pars_fragment:zv,uv_pars_vertex:Ov,uv_vertex:Bv,worldpos_vertex:kv,background_vert:Hv,background_frag:Vv,backgroundCube_vert:Gv,backgroundCube_frag:Wv,cube_vert:Xv,cube_frag:qv,depth_vert:Yv,depth_frag:Zv,distanceRGBA_vert:$v,distanceRGBA_frag:jv,equirect_vert:Kv,equirect_frag:Jv,linedashed_vert:Qv,linedashed_frag:t3,meshbasic_vert:e3,meshbasic_frag:n3,meshlambert_vert:i3,meshlambert_frag:s3,meshmatcap_vert:r3,meshmatcap_frag:o3,meshnormal_vert:a3,meshnormal_frag:c3,meshphong_vert:l3,meshphong_frag:h3,meshphysical_vert:f3,meshphysical_frag:u3,meshtoon_vert:d3,meshtoon_frag:p3,points_vert:m3,points_frag:g3,shadow_vert:x3,shadow_frag:_3,sprite_vert:v3,sprite_frag:M3},wt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},zi={basic:{uniforms:Pn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Pn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Pn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Pn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Pn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Pn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Pn([wt.points,wt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Pn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Pn([wt.common,wt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Pn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Pn([wt.sprite,wt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:Pn([wt.common,wt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:Pn([wt.lights,wt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};zi.physical={uniforms:Pn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const Oc={r:0,b:0,g:0},sr=new Ti,y3=new pe;function S3(n,t,e,i,s,r,o){const a=new Gt(0);let c=r===!0?0:1,l,h,f=null,d=0,u=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1;const y=g(v);y===null?m(a,c):y&&y.isColor&&(m(y,1),_=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(v,_){const y=g(_);y&&(y.isCubeTexture||y.mapping===Vl)?(h===void 0&&(h=new ue(new Zi(1,1,1),new ms({name:"BackgroundCubeMaterial",uniforms:Co(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),sr.copy(_.backgroundRotation),sr.x*=-1,sr.y*=-1,sr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(y3.makeRotationFromEuler(sr)),h.material.toneMapped=ve.getTransfer(y.colorSpace)!==Pe,(f!==y||d!==y.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=y,d=y.version,u=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ue(new ii(2,2),new ms({name:"BackgroundMaterial",uniforms:Co(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ve.getTransfer(y.colorSpace)!==Pe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,_){v.getRGB(Oc,Jp(n)),i.buffers.color.setClear(Oc.r,Oc.g,Oc.b,_,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:x,addToRenderList:p,dispose:M}}function b3(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(b,P,N,V,k){let z=!1;const X=f(V,N,P);r!==X&&(r=X,l(r.object)),z=u(b,V,N,k),z&&g(b,V,N,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(b,P,N,V),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function f(b,P,N){const V=N.wireframe===!0;let k=i[b.id];k===void 0&&(k={},i[b.id]=k);let z=k[P.id];z===void 0&&(z={},k[P.id]=z);let X=z[V];return X===void 0&&(X=d(c()),z[V]=X),X}function d(b){const P=[],N=[],V=[];for(let k=0;k<e;k++)P[k]=0,N[k]=0,V[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:V,object:b,attributes:{},index:null}}function u(b,P,N,V){const k=r.attributes,z=P.attributes;let X=0;const q=N.getAttributes();for(const G in q)if(q[G].location>=0){const yt=k[G];let Ct=z[G];if(Ct===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(Ct=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(Ct=b.instanceColor)),yt===void 0||yt.attribute!==Ct||Ct&&yt.data!==Ct.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function g(b,P,N,V){const k={},z=P.attributes;let X=0;const q=N.getAttributes();for(const G in q)if(q[G].location>=0){let yt=z[G];yt===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(yt=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(yt=b.instanceColor));const Ct={};Ct.attribute=yt,yt&&yt.data&&(Ct.data=yt.data),k[G]=Ct,X++}r.attributes=k,r.attributesNum=X,r.index=V}function x(){const b=r.newAttributes;for(let P=0,N=b.length;P<N;P++)b[P]=0}function p(b){m(b,0)}function m(b,P){const N=r.newAttributes,V=r.enabledAttributes,k=r.attributeDivisors;N[b]=1,V[b]===0&&(n.enableVertexAttribArray(b),V[b]=1),k[b]!==P&&(n.vertexAttribDivisor(b,P),k[b]=P)}function M(){const b=r.newAttributes,P=r.enabledAttributes;for(let N=0,V=P.length;N<V;N++)P[N]!==b[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function v(b,P,N,V,k,z,X){X===!0?n.vertexAttribIPointer(b,P,N,k,z):n.vertexAttribPointer(b,P,N,V,k,z)}function _(b,P,N,V){x();const k=V.attributes,z=N.getAttributes(),X=P.defaultAttributeValues;for(const q in z){const G=z[q];if(G.location>=0){let ct=k[q];if(ct===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(ct=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(ct=b.instanceColor)),ct!==void 0){const yt=ct.normalized,Ct=ct.itemSize,ie=t.get(ct);if(ie===void 0)continue;const me=ie.buffer,Ee=ie.type,ge=ie.bytesPerElement,K=Ee===n.INT||Ee===n.UNSIGNED_INT||ct.gpuType===ku;if(ct.isInterleavedBufferAttribute){const ot=ct.data,It=ot.stride,Vt=ct.offset;if(ot.isInstancedInterleavedBuffer){for(let Ft=0;Ft<G.locationSize;Ft++)m(G.location+Ft,ot.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ft=0;Ft<G.locationSize;Ft++)p(G.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,me);for(let Ft=0;Ft<G.locationSize;Ft++)v(G.location+Ft,Ct/G.locationSize,Ee,yt,It*ge,(Vt+Ct/G.locationSize*Ft)*ge,K)}else{if(ct.isInstancedBufferAttribute){for(let ot=0;ot<G.locationSize;ot++)m(G.location+ot,ct.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ot=0;ot<G.locationSize;ot++)p(G.location+ot);n.bindBuffer(n.ARRAY_BUFFER,me);for(let ot=0;ot<G.locationSize;ot++)v(G.location+ot,Ct/G.locationSize,Ee,yt,Ct*ge,Ct/G.locationSize*ot*ge,K)}}else if(X!==void 0){const yt=X[q];if(yt!==void 0)switch(yt.length){case 2:n.vertexAttrib2fv(G.location,yt);break;case 3:n.vertexAttrib3fv(G.location,yt);break;case 4:n.vertexAttrib4fv(G.location,yt);break;default:n.vertexAttrib1fv(G.location,yt)}}}}M()}function y(){C();for(const b in i){const P=i[b];for(const N in P){const V=P[N];for(const k in V)h(V[k].object),delete V[k];delete P[N]}delete i[b]}}function T(b){if(i[b.id]===void 0)return;const P=i[b.id];for(const N in P){const V=P[N];for(const k in V)h(V[k].object),delete V[k];delete P[N]}delete i[b.id]}function R(b){for(const P in i){const N=i[P];if(N[b.id]===void 0)continue;const V=N[b.id];for(const k in V)h(V[k].object),delete V[k];delete N[b.id]}}function C(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:y,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function E3(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,i,1)}function c(l,h,f,d){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function w3(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Si&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const C=R===$a&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Gi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Bi&&!C)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:y,maxSamples:T}}function T3(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new or,a=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){const g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const M=r?0:i,v=M*4;let _=m.clippingState||null;c.value=_,_=h(g,d,v,u);for(let y=0;y!==v;++y)_[y]=e[y];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,g){const x=f!==null?f.length:0;let p=null;if(x!==0){if(p=c.value,g!==!0||p===null){const m=u+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,_=u;v!==x;++v,_+=4)o.copy(f[v]).applyMatrix4(M,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function A3(n){let t=new WeakMap;function e(o,a){return a===ll?o.mapping=To:a===Bf&&(o.mapping=Ao),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ll||a===Bf)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Gg(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const ho=4,Vd=[.125,.215,.35,.446,.526,.582],lr=20,Jh=new jl,Gd=new Gt;let Qh=null,tf=0,ef=0,nf=!1;const ar=(1+Math.sqrt(5))/2,io=1/ar,Wd=[new I(-ar,io,0),new I(ar,io,0),new I(-io,0,ar),new I(io,0,ar),new I(0,ar,-io),new I(0,ar,io),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],R3=new I;class Xd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=R3}=r;Qh=this._renderer.getRenderTarget(),tf=this._renderer.getActiveCubeFace(),ef=this._renderer.getActiveMipmapLevel(),nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qh,tf,ef),this._renderer.xr.enabled=nf,t.scissorTest=!1,Bc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===To||t.mapping===Ao?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qh=this._renderer.getRenderTarget(),tf=this._renderer.getActiveCubeFace(),ef=this._renderer.getActiveMipmapLevel(),nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:yi,minFilter:yi,generateMipmaps:!1,type:$a,format:Si,colorSpace:Ro,depthBuffer:!1},s=qd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qd(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C3(r)),this._blurMaterial=P3(r,t,e)}return s}_compileMaterial(t){const e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,Jh)}_sceneToCubeUV(t,e,i,s,r){const c=new Hn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(Gd),f.toneMapping=Us,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const x=new mn({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),p=new ue(new Zi,x);let m=!1;const M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,m=!0):(x.color.copy(Gd),m=!0);for(let v=0;v<6;v++){const _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));const y=this._cubeSize;Bc(s,_*y,v>2?y:0,y,y),f.setRenderTarget(s),m&&f.render(p,c),f.render(t,c)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===To||t.mapping===Ao;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yd());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Bc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Jh)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wd[(s-r-1)%Wd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new ue(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*lr-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):lr;p>lr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${lr}`);const m=[];let M=0;for(let R=0;R<lr;++R){const C=R/x,S=Math.exp(-C*C/2);m.push(S),R===0?M+=S:R<p&&(M+=2*S)}for(let R=0;R<m.length;R++)m[R]=m[R]/M;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;const _=this._sizeLods[s],y=3*_*(s>v-ho?s-v+ho:0),T=4*(this._cubeSize-_);Bc(e,y,T,3*_,2*_),c.setRenderTarget(e),c.render(f,Jh)}}function C3(n){const t=[],e=[],i=[];let s=n;const r=n-ho+1+Vd.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-ho?c=Vd[o-n+ho-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,p=2,m=1,M=new Float32Array(x*g*u),v=new Float32Array(p*g*u),_=new Float32Array(m*g*u);for(let T=0;T<u;T++){const R=T%3*2/3-1,C=T>2?0:-1,S=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];M.set(S,x*g*T),v.set(d,p*g*T);const b=[T,T,T,T,T,T];_.set(b,m*g*T)}const y=new Qe;y.setAttribute("position",new An(M,x)),y.setAttribute("uv",new An(v,p)),y.setAttribute("faceIndex",new An(_,m)),t.push(y),s>ho&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function qd(n,t,e){const i=new Bs(n,t,e);return i.texture.mapping=Vl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Bc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function P3(n,t,e){const i=new Float32Array(lr),s=new I(0,1,0);return new ms({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:a0(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function Yd(){return new ms({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:a0(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function Zd(){return new ms({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:a0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function a0(){return`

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
	`}function L3(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===ll||c===Bf,h=c===To||c===Ao;if(l||h){let f=t.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Xd(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Xd(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function I3(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ua("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function D3(n,t,e,i){const s={},r=new WeakMap;function o(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){const d=f.attributes;for(const u in d)t.update(d[u],n.ARRAY_BUFFER)}function l(f){const d=[],u=f.index,g=f.attributes.position;let x=0;if(u!==null){const M=u.array;x=u.version;for(let v=0,_=M.length;v<_;v+=3){const y=M[v+0],T=M[v+1],R=M[v+2];d.push(y,T,T,R,R,y)}}else if(g!==void 0){const M=g.array;x=g.version;for(let v=0,_=M.length/3-1;v<_;v+=3){const y=v+0,T=v+1,R=v+2;d.push(y,T,T,R,R,y)}}else return;const p=new(Yp(d)?Kp:jp)(d,1);p.version=x;const m=r.get(f);m&&t.remove(m),r.set(f,p)}function h(f){const d=r.get(f);if(d){const u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function U3(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*o),e.update(u,i,1)}function l(d,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,d*o,g),e.update(u,i,g))}function h(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=u[m];e.update(p,i,1)}function f(d,u,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/o,u[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(i,u,0,r,d,0,x,0,g);let m=0;for(let M=0;M<g;M++)m+=u[M]*x[M];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function N3(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function F3(n,t,e){const i=new WeakMap,s=new Te;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let b=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var u=b;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),p===!0&&(_=3);let y=a.attributes.position.count*_,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const R=new Float32Array(y*T*4*f),C=new Zp(R,y,T,f);C.type=Bi,C.needsUpdate=!0;const S=_*4;for(let P=0;P<f;P++){const N=m[P],V=M[P],k=v[P],z=y*T*4*P;for(let X=0;X<N.count;X++){const q=X*S;g===!0&&(s.fromBufferAttribute(N,X),R[z+q+0]=s.x,R[z+q+1]=s.y,R[z+q+2]=s.z,R[z+q+3]=0),x===!0&&(s.fromBufferAttribute(V,X),R[z+q+4]=s.x,R[z+q+5]=s.y,R[z+q+6]=s.z,R[z+q+7]=0),p===!0&&(s.fromBufferAttribute(k,X),R[z+q+8]=s.x,R[z+q+9]=s.y,R[z+q+10]=s.z,R[z+q+11]=k.itemSize===4?s.w:1)}}d={count:f,texture:C,size:new at(y,T)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function z3(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const M1=new Mn,$d=new r1(1,1),y1=new Zp,S1=new Tg,b1=new t1,jd=[],Kd=[],Jd=new Float32Array(16),Qd=new Float32Array(9),tp=new Float32Array(4);function Oo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=jd[s];if(r===void 0&&(r=new Float32Array(s),jd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function hn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function fn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Kl(n,t){let e=Kd[t];e===void 0&&(e=new Int32Array(t),Kd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function O3(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function B3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2fv(this.addr,t),fn(e,t)}}function k3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;n.uniform3fv(this.addr,t),fn(e,t)}}function H3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4fv(this.addr,t),fn(e,t)}}function V3(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(hn(e,i))return;tp.set(i),n.uniformMatrix2fv(this.addr,!1,tp),fn(e,i)}}function G3(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(hn(e,i))return;Qd.set(i),n.uniformMatrix3fv(this.addr,!1,Qd),fn(e,i)}}function W3(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(hn(e,i))return;Jd.set(i),n.uniformMatrix4fv(this.addr,!1,Jd),fn(e,i)}}function X3(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function q3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2iv(this.addr,t),fn(e,t)}}function Y3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;n.uniform3iv(this.addr,t),fn(e,t)}}function Z3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4iv(this.addr,t),fn(e,t)}}function $3(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function j3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2uiv(this.addr,t),fn(e,t)}}function K3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;n.uniform3uiv(this.addr,t),fn(e,t)}}function J3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4uiv(this.addr,t),fn(e,t)}}function Q3(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?($d.compareFunction=qp,r=$d):r=M1,e.setTexture2D(t||r,s)}function tM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||S1,s)}function eM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||b1,s)}function nM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||y1,s)}function iM(n){switch(n){case 5126:return O3;case 35664:return B3;case 35665:return k3;case 35666:return H3;case 35674:return V3;case 35675:return G3;case 35676:return W3;case 5124:case 35670:return X3;case 35667:case 35671:return q3;case 35668:case 35672:return Y3;case 35669:case 35673:return Z3;case 5125:return $3;case 36294:return j3;case 36295:return K3;case 36296:return J3;case 35678:case 36198:case 36298:case 36306:case 35682:return Q3;case 35679:case 36299:case 36307:return tM;case 35680:case 36300:case 36308:case 36293:return eM;case 36289:case 36303:case 36311:case 36292:return nM}}function sM(n,t){n.uniform1fv(this.addr,t)}function rM(n,t){const e=Oo(t,this.size,2);n.uniform2fv(this.addr,e)}function oM(n,t){const e=Oo(t,this.size,3);n.uniform3fv(this.addr,e)}function aM(n,t){const e=Oo(t,this.size,4);n.uniform4fv(this.addr,e)}function cM(n,t){const e=Oo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function lM(n,t){const e=Oo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function hM(n,t){const e=Oo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function fM(n,t){n.uniform1iv(this.addr,t)}function uM(n,t){n.uniform2iv(this.addr,t)}function dM(n,t){n.uniform3iv(this.addr,t)}function pM(n,t){n.uniform4iv(this.addr,t)}function mM(n,t){n.uniform1uiv(this.addr,t)}function gM(n,t){n.uniform2uiv(this.addr,t)}function xM(n,t){n.uniform3uiv(this.addr,t)}function _M(n,t){n.uniform4uiv(this.addr,t)}function vM(n,t,e){const i=this.cache,s=t.length,r=Kl(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||M1,r[o])}function MM(n,t,e){const i=this.cache,s=t.length,r=Kl(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||S1,r[o])}function yM(n,t,e){const i=this.cache,s=t.length,r=Kl(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||b1,r[o])}function SM(n,t,e){const i=this.cache,s=t.length,r=Kl(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||y1,r[o])}function bM(n){switch(n){case 5126:return sM;case 35664:return rM;case 35665:return oM;case 35666:return aM;case 35674:return cM;case 35675:return lM;case 35676:return hM;case 5124:case 35670:return fM;case 35667:case 35671:return uM;case 35668:case 35672:return dM;case 35669:case 35673:return pM;case 5125:return mM;case 36294:return gM;case 36295:return xM;case 36296:return _M;case 35678:case 36198:case 36298:case 36306:case 35682:return vM;case 35679:case 36299:case 36307:return MM;case 35680:case 36300:case 36308:case 36293:return yM;case 36289:case 36303:case 36311:case 36292:return SM}}class EM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=iM(e.type)}}class wM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bM(e.type)}}class TM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const sf=/(\w+)(\])?(\[|\.)?/g;function ep(n,t){n.seq.push(t),n.map[t.id]=t}function AM(n,t,e){const i=n.name,s=i.length;for(sf.lastIndex=0;;){const r=sf.exec(i),o=sf.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ep(e,l===void 0?new EM(a,n,t):new wM(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new TM(a),ep(e,f)),e=f}}}class Qc{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);AM(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function np(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const RM=37297;let CM=0;function PM(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const ip=new oe;function LM(n){ve._getMatrix(ip,ve.workingColorSpace,n);const t=`mat3( ${ip.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(n)){case hl:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function sp(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+PM(n.getShaderSource(t),a)}else return r}function IM(n,t){const e=LM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function DM(n,t){let e;switch(t){case O2:e="Linear";break;case B2:e="Reinhard";break;case k2:e="Cineon";break;case H2:e="ACESFilmic";break;case G2:e="AgX";break;case W2:e="Neutral";break;case V2:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const kc=new I;function UM(){ve.getLuminanceCoefficients(kc);const n=kc.x.toFixed(4),t=kc.y.toFixed(4),e=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function FM(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function zM(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function la(n){return n!==""}function rp(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function op(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const OM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(n){return n.replace(OM,kM)}const BM=new Map;function kM(n,t){let e=ae[t];if(e===void 0){const i=BM.get(t);if(i!==void 0)e=ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Mu(e)}const HM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ap(n){return n.replace(HM,VM)}function VM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function GM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Fp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===zp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ns&&(t="SHADOWMAP_TYPE_VSM"),t}function WM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case To:case Ao:t="ENVMAP_TYPE_CUBE";break;case Vl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function XM(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ao&&(t="ENVMAP_MODE_REFRACTION"),t}function qM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bu:t="ENVMAP_BLENDING_MULTIPLY";break;case F2:t="ENVMAP_BLENDING_MIX";break;case z2:t="ENVMAP_BLENDING_ADD";break}return t}function YM(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ZM(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=GM(e),l=WM(e),h=XM(e),f=qM(e),d=YM(e),u=NM(e),g=FM(r),x=s.createProgram();let p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(la).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(la).join(`
`),m.length>0&&(m+=`
`)):(p=[cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),m=[cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Us?"#define TONE_MAPPING":"",e.toneMapping!==Us?ae.tonemapping_pars_fragment:"",e.toneMapping!==Us?DM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,IM("linearToOutputTexel",e.outputColorSpace),UM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(la).join(`
`)),o=Mu(o),o=rp(o,e),o=op(o,e),a=Mu(a),a=rp(a,e),a=op(a,e),o=ap(o),a=ap(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=M+p+o,_=M+m+a,y=np(s,s.VERTEX_SHADER,v),T=np(s,s.FRAGMENT_SHADER,_);s.attachShader(x,y),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(P){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(x)||"",V=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(T)||"",z=N.trim(),X=V.trim(),q=k.trim();let G=!0,ct=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,y,T);else{const yt=sp(s,y,"vertex"),Ct=sp(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+yt+`
`+Ct)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(X===""||q==="")&&(ct=!1);ct&&(P.diagnostics={runnable:G,programLog:z,vertexShader:{log:X,prefix:p},fragmentShader:{log:q,prefix:m}})}s.deleteShader(y),s.deleteShader(T),C=new Qc(s,x),S=zM(s,x)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,RM)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=CM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=T,this}let $M=0;class jM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new KM(t),e.set(t,i)),i}}class KM{constructor(t){this.id=$M++,this.code=t,this.usedTimes=0}}function JM(n,t,e,i,s,r,o){const a=new ju,c=new jM,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let u=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,b,P,N,V){const k=N.fog,z=V.geometry,X=S.isMeshStandardMaterial?N.environment:null,q=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),G=q&&q.mapping===Vl?q.image.height:null,ct=g[S.type];S.precision!==null&&(u=s.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));const yt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Ct=yt!==void 0?yt.length:0;let ie=0;z.morphAttributes.position!==void 0&&(ie=1),z.morphAttributes.normal!==void 0&&(ie=2),z.morphAttributes.color!==void 0&&(ie=3);let me,Ee,ge,K;if(ct){const Me=zi[ct];me=Me.vertexShader,Ee=Me.fragmentShader}else me=S.vertexShader,Ee=S.fragmentShader,c.update(S),ge=c.getVertexShaderID(S),K=c.getFragmentShaderID(S);const ot=n.getRenderTarget(),It=n.state.buffers.depth.getReversed(),Vt=V.isInstancedMesh===!0,Ft=V.isBatchedMesh===!0,he=!!S.map,Ne=!!S.matcap,U=!!q,rt=!!S.aoMap,tt=!!S.lightMap,Q=!!S.bumpMap,J=!!S.normalMap,xt=!!S.displacementMap,ht=!!S.emissiveMap,_t=!!S.metalnessMap,te=!!S.roughnessMap,Jt=S.anisotropy>0,L=S.clearcoat>0,w=S.dispersion>0,H=S.iridescence>0,$=S.sheen>0,st=S.transmission>0,j=Jt&&!!S.anisotropyMap,kt=L&&!!S.clearcoatMap,mt=L&&!!S.clearcoatNormalMap,zt=L&&!!S.clearcoatRoughnessMap,Ot=H&&!!S.iridescenceMap,ft=H&&!!S.iridescenceThicknessMap,Rt=$&&!!S.sheenColorMap,$t=$&&!!S.sheenRoughnessMap,Ht=!!S.specularMap,Tt=!!S.specularColorMap,re=!!S.specularIntensityMap,F=st&&!!S.transmissionMap,pt=st&&!!S.thicknessMap,Mt=!!S.gradientMap,Dt=!!S.alphaMap,ut=S.alphaTest>0,et=!!S.alphaHash,Bt=!!S.extensions;let ee=Us;S.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ee=n.toneMapping);const Fe={shaderID:ct,shaderType:S.type,shaderName:S.name,vertexShader:me,fragmentShader:Ee,defines:S.defines,customVertexShaderID:ge,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:Ft,batchingColor:Ft&&V._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&V.instanceColor!==null,instancingMorph:Vt&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?n.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ro,alphaToCoverage:!!S.alphaToCoverage,map:he,matcap:Ne,envMap:U,envMapMode:U&&q.mapping,envMapCubeUVHeight:G,aoMap:rt,lightMap:tt,bumpMap:Q,normalMap:J,displacementMap:d&&xt,emissiveMap:ht,normalMapObjectSpace:J&&S.normalMapType===$2,normalMapTangentSpace:J&&S.normalMapType===qu,metalnessMap:_t,roughnessMap:te,anisotropy:Jt,anisotropyMap:j,clearcoat:L,clearcoatMap:kt,clearcoatNormalMap:mt,clearcoatRoughnessMap:zt,dispersion:w,iridescence:H,iridescenceMap:Ot,iridescenceThicknessMap:ft,sheen:$,sheenColorMap:Rt,sheenRoughnessMap:$t,specularMap:Ht,specularColorMap:Tt,specularIntensityMap:re,transmission:st,transmissionMap:F,thicknessMap:pt,gradientMap:Mt,opaque:S.transparent===!1&&S.blending===po&&S.alphaToCoverage===!1,alphaMap:Dt,alphaTest:ut,alphaHash:et,combine:S.combine,mapUv:he&&x(S.map.channel),aoMapUv:rt&&x(S.aoMap.channel),lightMapUv:tt&&x(S.lightMap.channel),bumpMapUv:Q&&x(S.bumpMap.channel),normalMapUv:J&&x(S.normalMap.channel),displacementMapUv:xt&&x(S.displacementMap.channel),emissiveMapUv:ht&&x(S.emissiveMap.channel),metalnessMapUv:_t&&x(S.metalnessMap.channel),roughnessMapUv:te&&x(S.roughnessMap.channel),anisotropyMapUv:j&&x(S.anisotropyMap.channel),clearcoatMapUv:kt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:mt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:$t&&x(S.sheenRoughnessMap.channel),specularMapUv:Ht&&x(S.specularMap.channel),specularColorMapUv:Tt&&x(S.specularColorMap.channel),specularIntensityMapUv:re&&x(S.specularIntensityMap.channel),transmissionMapUv:F&&x(S.transmissionMap.channel),thicknessMapUv:pt&&x(S.thicknessMap.channel),alphaMapUv:Dt&&x(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(J||Jt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!z.attributes.uv&&(he||Dt),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:It,skinning:V.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:ie,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ee,decodeVideoTexture:he&&S.map.isVideoTexture===!0&&ve.getTransfer(S.map.colorSpace)===Pe,decodeVideoTextureEmissive:ht&&S.emissiveMap.isVideoTexture===!0&&ve.getTransfer(S.emissiveMap.colorSpace)===Pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===In,flipSided:S.side===Wn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Bt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&S.extensions.multiDraw===!0||Ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function m(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)b.push(P),b.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(M(b,S),v(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function M(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function v(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const b=g[S.type];let P;if(b){const N=zi[b];P=Bg.clone(N.uniforms)}else P=S.uniforms;return P}function y(S,b){let P;for(let N=0,V=h.length;N<V;N++){const k=h[N];if(k.cacheKey===b){P=k,++P.usedTimes;break}}return P===void 0&&(P=new ZM(n,b,S,r),h.push(P)),P}function T(S){if(--S.usedTimes===0){const b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:y,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:C}}function QM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ty(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function lp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function hp(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,d,u,g,x,p){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:p},n[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=u,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=x,m.group=p),t++,m}function a(f,d,u,g,x,p){const m=o(f,d,u,g,x,p);u.transmission>0?i.push(m):u.transparent===!0?s.push(m):e.push(m)}function c(f,d,u,g,x,p){const m=o(f,d,u,g,x,p);u.transmission>0?i.unshift(m):u.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,d){e.length>1&&e.sort(f||ty),i.length>1&&i.sort(d||lp),s.length>1&&s.sort(d||lp)}function h(){for(let f=t,d=n.length;f<d;f++){const u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function ey(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new hp,n.set(i,[o])):s>=r.length?(o=new hp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ny(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Gt};break;case"SpotLight":e={position:new I,direction:new I,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function iy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let sy=0;function ry(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function oy(n){const t=new ny,e=iy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);const s=new I,r=new pe,o=new pe;function a(l){let h=0,f=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let u=0,g=0,x=0,p=0,m=0,M=0,v=0,_=0,y=0,T=0,R=0;l.sort(ry);for(let S=0,b=l.length;S<b;S++){const P=l[S],N=P.color,V=P.intensity,k=P.distance,z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*V,f+=N.g*V,d+=N.b*V;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],V);R++}else if(P.isDirectionalLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const q=P.shadow,G=e.get(P);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,i.directionalShadow[u]=G,i.directionalShadowMap[u]=z,i.directionalShadowMatrix[u]=P.shadow.matrix,M++}i.directional[u]=X,u++}else if(P.isSpotLight){const X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(N).multiplyScalar(V),X.distance=k,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[x]=X;const q=P.shadow;if(P.map&&(i.spotLightMap[y]=P.map,y++,q.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[x]=q.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=z,_++}x++}else if(P.isRectAreaLight){const X=t.get(P);X.color.copy(N).multiplyScalar(V),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[p]=X,p++}else if(P.isPointLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const q=P.shadow,G=e.get(P);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=P.shadow.matrix,v++}i.point[g]=X,g++}else if(P.isHemisphereLight){const X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(V),X.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[m]=X,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==u||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==M||C.numPointShadows!==v||C.numSpotShadows!==_||C.numSpotMaps!==y||C.numLightProbes!==R)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+y-T,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=R,C.directionalLength=u,C.pointLength=g,C.spotLength=x,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=M,C.numPointShadows=v,C.numSpotShadows=_,C.numSpotMaps=y,C.numLightProbes=R,i.version=sy++)}function c(l,h){let f=0,d=0,u=0,g=0,x=0;const p=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const v=l[m];if(v.isDirectionalLight){const _=i.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(v.isSpotLight){const _=i.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(v.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const _=i.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:i}}function fp(n){const t=new oy(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ay(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new fp(n),t.set(s,[a])):r>=o.length?(a=new fp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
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
}`;function hy(n,t,e){let i=new Xl;const s=new at,r=new at,o=new Te,a=new Lx({depthPacking:Z2}),c=new Ix,l={},h=e.maxTextureSize,f={[ps]:Wn,[Wn]:ps,[In]:In},d=new ms({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:cy,fragmentShader:ly}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const g=new Qe;g.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ue(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fp;let m=this.type;this.render=function(T,R,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const S=n.getRenderTarget(),b=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Ds),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const V=m!==ns&&this.type===ns,k=m===ns&&this.type!==ns;for(let z=0,X=T.length;z<X;z++){const q=T[z],G=q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ct=G.getFrameExtents();if(s.multiply(ct),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,G.mapSize.y=r.y)),G.map===null||V===!0||k===!0){const Ct=this.type!==ns?{minFilter:ti,magFilter:ti}:{};G.map!==null&&G.map.dispose(),G.map=new Bs(s.x,s.y,Ct),G.map.texture.name=q.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const yt=G.getViewportCount();for(let Ct=0;Ct<yt;Ct++){const ie=G.getViewport(Ct);o.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),N.viewport(o),G.updateMatrices(q,Ct),i=G.getFrustum(),_(R,C,G.camera,q,this.type)}G.isPointLightShadow!==!0&&this.type===ns&&M(G,C),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(S,b,P)};function M(T,R){const C=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Bs(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(R,null,C,d,x,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(R,null,C,u,x,null)}function v(T,R,C,S){let b=null;const P=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)b=P;else if(b=C.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const N=b.uuid,V=R.uuid;let k=l[N];k===void 0&&(k={},l[N]=k);let z=k[V];z===void 0&&(z=b.clone(),k[V]=z,R.addEventListener("dispose",y)),b=z}if(b.visible=R.visible,b.wireframe=R.wireframe,S===ns?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:f[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const N=n.properties.get(b);N.light=C}return b}function _(T,R,C,S,b){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===ns)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const V=t.update(T),k=T.material;if(Array.isArray(k)){const z=V.groups;for(let X=0,q=z.length;X<q;X++){const G=z[X],ct=k[G.materialIndex];if(ct&&ct.visible){const yt=v(T,ct,S,b);T.onBeforeShadow(n,T,R,C,V,yt,G),n.renderBufferDirect(C,null,V,yt,T,G),T.onAfterShadow(n,T,R,C,V,yt,G)}}}else if(k.visible){const z=v(T,k,S,b);T.onBeforeShadow(n,T,R,C,V,z,null),n.renderBufferDirect(C,null,V,z,T,null),T.onAfterShadow(n,T,R,C,V,z,null)}}const N=T.children;for(let V=0,k=N.length;V<k;V++)_(N[V],R,C,S,b)}function y(T){T.target.removeEventListener("dispose",y);for(const C in l){const S=l[C],b=T.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const fy={[If]:Df,[Uf]:zf,[Nf]:Of,[wo]:Ff,[Df]:If,[zf]:Uf,[Of]:Nf,[Ff]:wo};function uy(n,t){function e(){let F=!1;const pt=new Te;let Mt=null;const Dt=new Te(0,0,0,0);return{setMask:function(ut){Mt!==ut&&!F&&(n.colorMask(ut,ut,ut,ut),Mt=ut)},setLocked:function(ut){F=ut},setClear:function(ut,et,Bt,ee,Fe){Fe===!0&&(ut*=ee,et*=ee,Bt*=ee),pt.set(ut,et,Bt,ee),Dt.equals(pt)===!1&&(n.clearColor(ut,et,Bt,ee),Dt.copy(pt))},reset:function(){F=!1,Mt=null,Dt.set(-1,0,0,0)}}}function i(){let F=!1,pt=!1,Mt=null,Dt=null,ut=null;return{setReversed:function(et){if(pt!==et){const Bt=t.get("EXT_clip_control");et?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),pt=et;const ee=ut;ut=null,this.setClear(ee)}},getReversed:function(){return pt},setTest:function(et){et?ot(n.DEPTH_TEST):It(n.DEPTH_TEST)},setMask:function(et){Mt!==et&&!F&&(n.depthMask(et),Mt=et)},setFunc:function(et){if(pt&&(et=fy[et]),Dt!==et){switch(et){case If:n.depthFunc(n.NEVER);break;case Df:n.depthFunc(n.ALWAYS);break;case Uf:n.depthFunc(n.LESS);break;case wo:n.depthFunc(n.LEQUAL);break;case Nf:n.depthFunc(n.EQUAL);break;case Ff:n.depthFunc(n.GEQUAL);break;case zf:n.depthFunc(n.GREATER);break;case Of:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Dt=et}},setLocked:function(et){F=et},setClear:function(et){ut!==et&&(pt&&(et=1-et),n.clearDepth(et),ut=et)},reset:function(){F=!1,Mt=null,Dt=null,ut=null,pt=!1}}}function s(){let F=!1,pt=null,Mt=null,Dt=null,ut=null,et=null,Bt=null,ee=null,Fe=null;return{setTest:function(Me){F||(Me?ot(n.STENCIL_TEST):It(n.STENCIL_TEST))},setMask:function(Me){pt!==Me&&!F&&(n.stencilMask(Me),pt=Me)},setFunc:function(Me,ji,Pi){(Mt!==Me||Dt!==ji||ut!==Pi)&&(n.stencilFunc(Me,ji,Pi),Mt=Me,Dt=ji,ut=Pi)},setOp:function(Me,ji,Pi){(et!==Me||Bt!==ji||ee!==Pi)&&(n.stencilOp(Me,ji,Pi),et=Me,Bt=ji,ee=Pi)},setLocked:function(Me){F=Me},setClear:function(Me){Fe!==Me&&(n.clearStencil(Me),Fe=Me)},reset:function(){F=!1,pt=null,Mt=null,Dt=null,ut=null,et=null,Bt=null,ee=null,Fe=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},f={},d=new WeakMap,u=[],g=null,x=!1,p=null,m=null,M=null,v=null,_=null,y=null,T=null,R=new Gt(0,0,0),C=0,S=!1,b=null,P=null,N=null,V=null,k=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,q=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=q>=2);let ct=null,yt={};const Ct=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),me=new Te().fromArray(Ct),Ee=new Te().fromArray(ie);function ge(F,pt,Mt,Dt){const ut=new Uint8Array(4),et=n.createTexture();n.bindTexture(F,et),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<Mt;Bt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,Dt,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(pt+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return et}const K={};K[n.TEXTURE_2D]=ge(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(n.DEPTH_TEST),o.setFunc(wo),Q(!1),J(ed),ot(n.CULL_FACE),rt(Ds);function ot(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function It(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Vt(F,pt){return f[F]!==pt?(n.bindFramebuffer(F,pt),f[F]=pt,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=pt),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function Ft(F,pt){let Mt=u,Dt=!1;if(F){Mt=d.get(pt),Mt===void 0&&(Mt=[],d.set(pt,Mt));const ut=F.textures;if(Mt.length!==ut.length||Mt[0]!==n.COLOR_ATTACHMENT0){for(let et=0,Bt=ut.length;et<Bt;et++)Mt[et]=n.COLOR_ATTACHMENT0+et;Mt.length=ut.length,Dt=!0}}else Mt[0]!==n.BACK&&(Mt[0]=n.BACK,Dt=!0);Dt&&n.drawBuffers(Mt)}function he(F){return g!==F?(n.useProgram(F),g=F,!0):!1}const Ne={[cr]:n.FUNC_ADD,[v2]:n.FUNC_SUBTRACT,[M2]:n.FUNC_REVERSE_SUBTRACT};Ne[y2]=n.MIN,Ne[S2]=n.MAX;const U={[b2]:n.ZERO,[E2]:n.ONE,[w2]:n.SRC_COLOR,[Pf]:n.SRC_ALPHA,[L2]:n.SRC_ALPHA_SATURATE,[C2]:n.DST_COLOR,[A2]:n.DST_ALPHA,[T2]:n.ONE_MINUS_SRC_COLOR,[Lf]:n.ONE_MINUS_SRC_ALPHA,[P2]:n.ONE_MINUS_DST_COLOR,[R2]:n.ONE_MINUS_DST_ALPHA,[I2]:n.CONSTANT_COLOR,[D2]:n.ONE_MINUS_CONSTANT_COLOR,[U2]:n.CONSTANT_ALPHA,[N2]:n.ONE_MINUS_CONSTANT_ALPHA};function rt(F,pt,Mt,Dt,ut,et,Bt,ee,Fe,Me){if(F===Ds){x===!0&&(It(n.BLEND),x=!1);return}if(x===!1&&(ot(n.BLEND),x=!0),F!==_2){if(F!==p||Me!==S){if((m!==cr||_!==cr)&&(n.blendEquation(n.FUNC_ADD),m=cr,_=cr),Me)switch(F){case po:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cl:n.blendFunc(n.ONE,n.ONE);break;case nd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case id:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case po:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case id:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,v=null,y=null,T=null,R.set(0,0,0),C=0,p=F,S=Me}return}ut=ut||pt,et=et||Mt,Bt=Bt||Dt,(pt!==m||ut!==_)&&(n.blendEquationSeparate(Ne[pt],Ne[ut]),m=pt,_=ut),(Mt!==M||Dt!==v||et!==y||Bt!==T)&&(n.blendFuncSeparate(U[Mt],U[Dt],U[et],U[Bt]),M=Mt,v=Dt,y=et,T=Bt),(ee.equals(R)===!1||Fe!==C)&&(n.blendColor(ee.r,ee.g,ee.b,Fe),R.copy(ee),C=Fe),p=F,S=!1}function tt(F,pt){F.side===In?It(n.CULL_FACE):ot(n.CULL_FACE);let Mt=F.side===Wn;pt&&(Mt=!Mt),Q(Mt),F.blending===po&&F.transparent===!1?rt(Ds):rt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const Dt=F.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ht(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ot(n.SAMPLE_ALPHA_TO_COVERAGE):It(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(F){b!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),b=F)}function J(F){F!==g2?(ot(n.CULL_FACE),F!==P&&(F===ed?n.cullFace(n.BACK):F===x2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):It(n.CULL_FACE),P=F}function xt(F){F!==N&&(X&&n.lineWidth(F),N=F)}function ht(F,pt,Mt){F?(ot(n.POLYGON_OFFSET_FILL),(V!==pt||k!==Mt)&&(n.polygonOffset(pt,Mt),V=pt,k=Mt)):It(n.POLYGON_OFFSET_FILL)}function _t(F){F?ot(n.SCISSOR_TEST):It(n.SCISSOR_TEST)}function te(F){F===void 0&&(F=n.TEXTURE0+z-1),ct!==F&&(n.activeTexture(F),ct=F)}function Jt(F,pt,Mt){Mt===void 0&&(ct===null?Mt=n.TEXTURE0+z-1:Mt=ct);let Dt=yt[Mt];Dt===void 0&&(Dt={type:void 0,texture:void 0},yt[Mt]=Dt),(Dt.type!==F||Dt.texture!==pt)&&(ct!==Mt&&(n.activeTexture(Mt),ct=Mt),n.bindTexture(F,pt||K[F]),Dt.type=F,Dt.texture=pt)}function L(){const F=yt[ct];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function zt(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ot(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(F){me.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),me.copy(F))}function $t(F){Ee.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Ee.copy(F))}function Ht(F,pt){let Mt=l.get(pt);Mt===void 0&&(Mt=new WeakMap,l.set(pt,Mt));let Dt=Mt.get(F);Dt===void 0&&(Dt=n.getUniformBlockIndex(pt,F.name),Mt.set(F,Dt))}function Tt(F,pt){const Dt=l.get(pt).get(F);c.get(pt)!==Dt&&(n.uniformBlockBinding(pt,Dt,F.__bindingPointIndex),c.set(pt,Dt))}function re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ct=null,yt={},f={},d=new WeakMap,u=[],g=null,x=!1,p=null,m=null,M=null,v=null,_=null,y=null,T=null,R=new Gt(0,0,0),C=0,S=!1,b=null,P=null,N=null,V=null,k=null,me.set(0,0,n.canvas.width,n.canvas.height),Ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:It,bindFramebuffer:Vt,drawBuffers:Ft,useProgram:he,setBlending:rt,setMaterial:tt,setFlipSided:Q,setCullFace:J,setLineWidth:xt,setPolygonOffset:ht,setScissorTest:_t,activeTexture:te,bindTexture:Jt,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:H,texImage2D:Ot,texImage3D:ft,updateUBOMapping:Ht,uniformBlockBinding:Tt,texStorage2D:mt,texStorage3D:zt,texSubImage2D:$,texSubImage3D:st,compressedTexSubImage2D:j,compressedTexSubImage3D:kt,scissor:Rt,viewport:$t,reset:re}}function dy(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,h=new WeakMap;let f;const d=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return u?new OffscreenCanvas(L,w):Da("canvas")}function x(L,w,H){let $=1;const st=Jt(L);if((st.width>H||st.height>H)&&($=H/Math.max(st.width,st.height)),$<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const j=Math.floor($*st.width),kt=Math.floor($*st.height);f===void 0&&(f=g(j,kt));const mt=w?g(j,kt):f;return mt.width=j,mt.height=kt,mt.getContext("2d").drawImage(L,0,0,j,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+j+"x"+kt+")."),mt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),L;return L}function p(L){return L.generateMipmaps}function m(L){n.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(L,w,H,$,st=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let j=w;if(w===n.RED&&(H===n.FLOAT&&(j=n.R32F),H===n.HALF_FLOAT&&(j=n.R16F),H===n.UNSIGNED_BYTE&&(j=n.R8)),w===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.R8UI),H===n.UNSIGNED_SHORT&&(j=n.R16UI),H===n.UNSIGNED_INT&&(j=n.R32UI),H===n.BYTE&&(j=n.R8I),H===n.SHORT&&(j=n.R16I),H===n.INT&&(j=n.R32I)),w===n.RG&&(H===n.FLOAT&&(j=n.RG32F),H===n.HALF_FLOAT&&(j=n.RG16F),H===n.UNSIGNED_BYTE&&(j=n.RG8)),w===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RG8UI),H===n.UNSIGNED_SHORT&&(j=n.RG16UI),H===n.UNSIGNED_INT&&(j=n.RG32UI),H===n.BYTE&&(j=n.RG8I),H===n.SHORT&&(j=n.RG16I),H===n.INT&&(j=n.RG32I)),w===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGB8UI),H===n.UNSIGNED_SHORT&&(j=n.RGB16UI),H===n.UNSIGNED_INT&&(j=n.RGB32UI),H===n.BYTE&&(j=n.RGB8I),H===n.SHORT&&(j=n.RGB16I),H===n.INT&&(j=n.RGB32I)),w===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),H===n.UNSIGNED_INT&&(j=n.RGBA32UI),H===n.BYTE&&(j=n.RGBA8I),H===n.SHORT&&(j=n.RGBA16I),H===n.INT&&(j=n.RGBA32I)),w===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),w===n.RGBA){const kt=st?hl:ve.getTransfer($);H===n.FLOAT&&(j=n.RGBA32F),H===n.HALF_FLOAT&&(j=n.RGBA16F),H===n.UNSIGNED_BYTE&&(j=kt===Pe?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(L,w){let H;return L?w===null||w===yr||w===Ca?H=n.DEPTH24_STENCIL8:w===Bi?H=n.DEPTH32F_STENCIL8:w===Ra&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===yr||w===Ca?H=n.DEPTH_COMPONENT24:w===Bi?H=n.DEPTH_COMPONENT32F:w===Ra&&(H=n.DEPTH_COMPONENT16),H}function y(L,w){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==ti&&L.minFilter!==yi?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function T(L){const w=L.target;w.removeEventListener("dispose",T),C(w),w.isVideoTexture&&h.delete(w)}function R(L){const w=L.target;w.removeEventListener("dispose",R),b(w)}function C(L){const w=i.get(L);if(w.__webglInit===void 0)return;const H=L.source,$=d.get(H);if($){const st=$[w.__cacheKey];st.usedTimes--,st.usedTimes===0&&S(L),Object.keys($).length===0&&d.delete(H)}i.remove(L)}function S(L){const w=i.get(L);n.deleteTexture(w.__webglTexture);const H=L.source,$=d.get(H);delete $[w.__cacheKey],o.memory.textures--}function b(L){const w=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let st=0;st<w.__webglFramebuffer[$].length;st++)n.deleteFramebuffer(w.__webglFramebuffer[$][st]);else n.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)n.deleteFramebuffer(w.__webglFramebuffer[$]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const H=L.textures;for(let $=0,st=H.length;$<st;$++){const j=i.get(H[$]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(H[$])}i.remove(L)}let P=0;function N(){P=0}function V(){const L=P;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function k(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function z(L,w){const H=i.get(L);if(L.isVideoTexture&&_t(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&H.__version!==L.version){const $=L.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,L,w);return}}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+w)}function X(L,w){const H=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){K(H,L,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+w)}function q(L,w){const H=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){K(H,L,w);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+w)}function G(L,w){const H=i.get(L);if(L.version>0&&H.__version!==L.version){ot(H,L,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+w)}const ct={[Aa]:n.REPEAT,[ur]:n.CLAMP_TO_EDGE,[kf]:n.MIRRORED_REPEAT},yt={[ti]:n.NEAREST,[X2]:n.NEAREST_MIPMAP_NEAREST,[fc]:n.NEAREST_MIPMAP_LINEAR,[yi]:n.LINEAR,[Sh]:n.LINEAR_MIPMAP_NEAREST,[dr]:n.LINEAR_MIPMAP_LINEAR},Ct={[j2]:n.NEVER,[ng]:n.ALWAYS,[K2]:n.LESS,[qp]:n.LEQUAL,[J2]:n.EQUAL,[eg]:n.GEQUAL,[Q2]:n.GREATER,[tg]:n.NOTEQUAL};function ie(L,w){if(w.type===Bi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===yi||w.magFilter===Sh||w.magFilter===fc||w.magFilter===dr||w.minFilter===yi||w.minFilter===Sh||w.minFilter===fc||w.minFilter===dr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ct[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ct[w.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ct[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,yt[w.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,yt[w.minFilter]),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Ct[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ti||w.minFilter!==fc&&w.minFilter!==dr||w.type===Bi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function me(L,w){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",T));const $=w.source;let st=d.get($);st===void 0&&(st={},d.set($,st));const j=k(w);if(j!==L.__cacheKey){st[j]===void 0&&(st[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),st[j].usedTimes++;const kt=st[L.__cacheKey];kt!==void 0&&(st[L.__cacheKey].usedTimes--,kt.usedTimes===0&&S(w)),L.__cacheKey=j,L.__webglTexture=st[j].texture}return H}function Ee(L,w,H){return Math.floor(Math.floor(L/H)/w)}function ge(L,w,H,$){const j=L.updateRanges;if(j.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,H,$,w.data);else{j.sort((ft,Rt)=>ft.start-Rt.start);let kt=0;for(let ft=1;ft<j.length;ft++){const Rt=j[kt],$t=j[ft],Ht=Rt.start+Rt.count,Tt=Ee($t.start,w.width,4),re=Ee(Rt.start,w.width,4);$t.start<=Ht+1&&Tt===re&&Ee($t.start+$t.count-1,w.width,4)===Tt?Rt.count=Math.max(Rt.count,$t.start+$t.count-Rt.start):(++kt,j[kt]=$t)}j.length=kt+1;const mt=n.getParameter(n.UNPACK_ROW_LENGTH),zt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ot=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let ft=0,Rt=j.length;ft<Rt;ft++){const $t=j[ft],Ht=Math.floor($t.start/4),Tt=Math.ceil($t.count/4),re=Ht%w.width,F=Math.floor(Ht/w.width),pt=Tt,Mt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,re),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),e.texSubImage2D(n.TEXTURE_2D,0,re,F,pt,Mt,H,$,w.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,mt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,zt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ot)}}function K(L,w,H){let $=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=n.TEXTURE_3D);const st=me(L,w),j=w.source;e.bindTexture($,L.__webglTexture,n.TEXTURE0+H);const kt=i.get(j);if(j.version!==kt.__version||st===!0){e.activeTexture(n.TEXTURE0+H);const mt=ve.getPrimaries(ve.workingColorSpace),zt=w.colorSpace===Cs?null:ve.getPrimaries(w.colorSpace),Ot=w.colorSpace===Cs||mt===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let ft=x(w.image,!1,s.maxTextureSize);ft=te(w,ft);const Rt=r.convert(w.format,w.colorSpace),$t=r.convert(w.type);let Ht=v(w.internalFormat,Rt,$t,w.colorSpace,w.isVideoTexture);ie($,w);let Tt;const re=w.mipmaps,F=w.isVideoTexture!==!0,pt=kt.__version===void 0||st===!0,Mt=j.dataReady,Dt=y(w,ft);if(w.isDepthTexture)Ht=_(w.format===La,w.type),pt&&(F?e.texStorage2D(n.TEXTURE_2D,1,Ht,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,Ht,ft.width,ft.height,0,Rt,$t,null));else if(w.isDataTexture)if(re.length>0){F&&pt&&e.texStorage2D(n.TEXTURE_2D,Dt,Ht,re[0].width,re[0].height);for(let ut=0,et=re.length;ut<et;ut++)Tt=re[ut],F?Mt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Tt.width,Tt.height,Rt,$t,Tt.data):e.texImage2D(n.TEXTURE_2D,ut,Ht,Tt.width,Tt.height,0,Rt,$t,Tt.data);w.generateMipmaps=!1}else F?(pt&&e.texStorage2D(n.TEXTURE_2D,Dt,Ht,ft.width,ft.height),Mt&&ge(w,ft,Rt,$t)):e.texImage2D(n.TEXTURE_2D,0,Ht,ft.width,ft.height,0,Rt,$t,ft.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){F&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,Ht,re[0].width,re[0].height,ft.depth);for(let ut=0,et=re.length;ut<et;ut++)if(Tt=re[ut],w.format!==Si)if(Rt!==null)if(F){if(Mt)if(w.layerUpdates.size>0){const Bt=Hd(Tt.width,Tt.height,w.format,w.type);for(const ee of w.layerUpdates){const Fe=Tt.data.subarray(ee*Bt/Tt.data.BYTES_PER_ELEMENT,(ee+1)*Bt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,ee,Tt.width,Tt.height,1,Rt,Fe)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,Tt.width,Tt.height,ft.depth,Rt,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,Ht,Tt.width,Tt.height,ft.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,Tt.width,Tt.height,ft.depth,Rt,$t,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,Ht,Tt.width,Tt.height,ft.depth,0,Rt,$t,Tt.data)}else{F&&pt&&e.texStorage2D(n.TEXTURE_2D,Dt,Ht,re[0].width,re[0].height);for(let ut=0,et=re.length;ut<et;ut++)Tt=re[ut],w.format!==Si?Rt!==null?F?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,Tt.width,Tt.height,Rt,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,Ht,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Mt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Tt.width,Tt.height,Rt,$t,Tt.data):e.texImage2D(n.TEXTURE_2D,ut,Ht,Tt.width,Tt.height,0,Rt,$t,Tt.data)}else if(w.isDataArrayTexture)if(F){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,Ht,ft.width,ft.height,ft.depth),Mt)if(w.layerUpdates.size>0){const ut=Hd(ft.width,ft.height,w.format,w.type);for(const et of w.layerUpdates){const Bt=ft.data.subarray(et*ut/ft.data.BYTES_PER_ELEMENT,(et+1)*ut/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,ft.width,ft.height,1,Rt,$t,Bt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Rt,$t,ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ht,ft.width,ft.height,ft.depth,0,Rt,$t,ft.data);else if(w.isData3DTexture)F?(pt&&e.texStorage3D(n.TEXTURE_3D,Dt,Ht,ft.width,ft.height,ft.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Rt,$t,ft.data)):e.texImage3D(n.TEXTURE_3D,0,Ht,ft.width,ft.height,ft.depth,0,Rt,$t,ft.data);else if(w.isFramebufferTexture){if(pt)if(F)e.texStorage2D(n.TEXTURE_2D,Dt,Ht,ft.width,ft.height);else{let ut=ft.width,et=ft.height;for(let Bt=0;Bt<Dt;Bt++)e.texImage2D(n.TEXTURE_2D,Bt,Ht,ut,et,0,Rt,$t,null),ut>>=1,et>>=1}}else if(re.length>0){if(F&&pt){const ut=Jt(re[0]);e.texStorage2D(n.TEXTURE_2D,Dt,Ht,ut.width,ut.height)}for(let ut=0,et=re.length;ut<et;ut++)Tt=re[ut],F?Mt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Rt,$t,Tt):e.texImage2D(n.TEXTURE_2D,ut,Ht,Rt,$t,Tt);w.generateMipmaps=!1}else if(F){if(pt){const ut=Jt(ft);e.texStorage2D(n.TEXTURE_2D,Dt,Ht,ut.width,ut.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,$t,ft)}else e.texImage2D(n.TEXTURE_2D,0,Ht,Rt,$t,ft);p(w)&&m($),kt.__version=j.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ot(L,w,H){if(w.image.length!==6)return;const $=me(L,w),st=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+H);const j=i.get(st);if(st.version!==j.__version||$===!0){e.activeTexture(n.TEXTURE0+H);const kt=ve.getPrimaries(ve.workingColorSpace),mt=w.colorSpace===Cs?null:ve.getPrimaries(w.colorSpace),zt=w.colorSpace===Cs||kt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const Ot=w.isCompressedTexture||w.image[0].isCompressedTexture,ft=w.image[0]&&w.image[0].isDataTexture,Rt=[];for(let et=0;et<6;et++)!Ot&&!ft?Rt[et]=x(w.image[et],!0,s.maxCubemapSize):Rt[et]=ft?w.image[et].image:w.image[et],Rt[et]=te(w,Rt[et]);const $t=Rt[0],Ht=r.convert(w.format,w.colorSpace),Tt=r.convert(w.type),re=v(w.internalFormat,Ht,Tt,w.colorSpace),F=w.isVideoTexture!==!0,pt=j.__version===void 0||$===!0,Mt=st.dataReady;let Dt=y(w,$t);ie(n.TEXTURE_CUBE_MAP,w);let ut;if(Ot){F&&pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,re,$t.width,$t.height);for(let et=0;et<6;et++){ut=Rt[et].mipmaps;for(let Bt=0;Bt<ut.length;Bt++){const ee=ut[Bt];w.format!==Si?Ht!==null?F?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt,0,0,ee.width,ee.height,Ht,ee.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt,re,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt,0,0,ee.width,ee.height,Ht,Tt,ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt,re,ee.width,ee.height,0,Ht,Tt,ee.data)}}}else{if(ut=w.mipmaps,F&&pt){ut.length>0&&Dt++;const et=Jt(Rt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,re,et.width,et.height)}for(let et=0;et<6;et++)if(ft){F?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Rt[et].width,Rt[et].height,Ht,Tt,Rt[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,re,Rt[et].width,Rt[et].height,0,Ht,Tt,Rt[et].data);for(let Bt=0;Bt<ut.length;Bt++){const Fe=ut[Bt].image[et].image;F?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt+1,0,0,Fe.width,Fe.height,Ht,Tt,Fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt+1,re,Fe.width,Fe.height,0,Ht,Tt,Fe.data)}}else{F?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ht,Tt,Rt[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,re,Ht,Tt,Rt[et]);for(let Bt=0;Bt<ut.length;Bt++){const ee=ut[Bt];F?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt+1,0,0,Ht,Tt,ee.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt+1,re,Ht,Tt,ee.image[et])}}}p(w)&&m(n.TEXTURE_CUBE_MAP),j.__version=st.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function It(L,w,H,$,st,j){const kt=r.convert(H.format,H.colorSpace),mt=r.convert(H.type),zt=v(H.internalFormat,kt,mt,H.colorSpace),Ot=i.get(w),ft=i.get(H);if(ft.__renderTarget=w,!Ot.__hasExternalTextures){const Rt=Math.max(1,w.width>>j),$t=Math.max(1,w.height>>j);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,j,zt,Rt,$t,w.depth,0,kt,mt,null):e.texImage2D(st,j,zt,Rt,$t,0,kt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),ht(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,st,ft.__webglTexture,0,xt(w)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,st,ft.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Vt(L,w,H){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer){const $=w.depthTexture,st=$&&$.isDepthTexture?$.type:null,j=_(w.stencilBuffer,st),kt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=xt(w);ht(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,j,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,j,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,j,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,L)}else{const $=w.textures;for(let st=0;st<$.length;st++){const j=$[st],kt=r.convert(j.format,j.colorSpace),mt=r.convert(j.type),zt=v(j.internalFormat,kt,mt,j.colorSpace),Ot=xt(w);H&&ht(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,zt,w.width,w.height):ht(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot,zt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,zt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),z(w.depthTexture,0);const st=$.__webglTexture,j=xt(w);if(w.depthTexture.format===Pa)ht(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(w.depthTexture.format===La)ht(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function he(L){const w=i.get(L),H=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const $=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){const st=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",st)};$.addEventListener("dispose",st),w.__depthDisposeCallback=st}w.__boundDepthTexture=$}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const $=L.texture.mipmaps;$&&$.length>0?Ft(w.__webglFramebuffer[0],L):Ft(w.__webglFramebuffer,L)}else if(H){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=n.createRenderbuffer(),Vt(w.__webglDepthbuffer[$],L,!1);else{const st=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,j)}}else{const $=L.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Vt(w.__webglDepthbuffer,L,!1);else{const st=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,j)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(L,w,H){const $=i.get(L);w!==void 0&&It($.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&he(L)}function U(L){const w=L.texture,H=i.get(L),$=i.get(w);L.addEventListener("dispose",R);const st=L.textures,j=L.isWebGLCubeRenderTarget===!0,kt=st.length>1;if(kt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=w.version,o.memory.textures++),j){H.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[mt]=[];for(let zt=0;zt<w.mipmaps.length;zt++)H.__webglFramebuffer[mt][zt]=n.createFramebuffer()}else H.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let mt=0;mt<w.mipmaps.length;mt++)H.__webglFramebuffer[mt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(kt)for(let mt=0,zt=st.length;mt<zt;mt++){const Ot=i.get(st[mt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&ht(L)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let mt=0;mt<st.length;mt++){const zt=st[mt];H.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[mt]);const Ot=r.convert(zt.format,zt.colorSpace),ft=r.convert(zt.type),Rt=v(zt.internalFormat,Ot,ft,zt.colorSpace,L.isXRRenderTarget===!0),$t=xt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,Rt,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,H.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Vt(H.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),ie(n.TEXTURE_CUBE_MAP,w);for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let zt=0;zt<w.mipmaps.length;zt++)It(H.__webglFramebuffer[mt][zt],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt);else It(H.__webglFramebuffer[mt],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);p(w)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let mt=0,zt=st.length;mt<zt;mt++){const Ot=st[mt],ft=i.get(Ot);let Rt=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Rt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Rt,ft.__webglTexture),ie(Rt,Ot),It(H.__webglFramebuffer,L,Ot,n.COLOR_ATTACHMENT0+mt,Rt,0),p(Ot)&&m(Rt)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(mt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,$.__webglTexture),ie(mt,w),w.mipmaps&&w.mipmaps.length>0)for(let zt=0;zt<w.mipmaps.length;zt++)It(H.__webglFramebuffer[zt],L,w,n.COLOR_ATTACHMENT0,mt,zt);else It(H.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,mt,0);p(w)&&m(mt),e.unbindTexture()}L.depthBuffer&&he(L)}function rt(L){const w=L.textures;for(let H=0,$=w.length;H<$;H++){const st=w[H];if(p(st)){const j=M(L),kt=i.get(st).__webglTexture;e.bindTexture(j,kt),m(j),e.unbindTexture()}}}const tt=[],Q=[];function J(L){if(L.samples>0){if(ht(L)===!1){const w=L.textures,H=L.width,$=L.height;let st=n.COLOR_BUFFER_BIT;const j=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(L),mt=w.length>1;if(mt)for(let Ot=0;Ot<w.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);const zt=L.texture.mipmaps;zt&&zt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Ot=0;Ot<w.length;Ot++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Ot]);const ft=i.get(w[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ft,0)}n.blitFramebuffer(0,0,H,$,0,0,H,$,st,n.NEAREST),c===!0&&(tt.length=0,Q.length=0,tt.push(n.COLOR_ATTACHMENT0+Ot),L.depthBuffer&&L.resolveDepthBuffer===!1&&(tt.push(j),Q.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let Ot=0;Ot<w.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Ot]);const ft=i.get(w[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const w=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function xt(L){return Math.min(s.maxSamples,L.samples)}function ht(L){const w=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function _t(L){const w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function te(L,w){const H=L.colorSpace,$=L.format,st=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==Ro&&H!==Cs&&(ve.getTransfer(H)===Pe?($!==Si||st!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function Jt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=N,this.setTexture2D=z,this.setTexture2DArray=X,this.setTexture3D=q,this.setTextureCube=G,this.rebindTextures=Ne,this.setupRenderTarget=U,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=It,this.useMultisampledRTT=ht}function py(n,t){function e(i,s=Cs){let r;const o=ve.getTransfer(s);if(i===Gi)return n.UNSIGNED_BYTE;if(i===Hu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bp)return n.BYTE;if(i===kp)return n.SHORT;if(i===Ra)return n.UNSIGNED_SHORT;if(i===ku)return n.INT;if(i===yr)return n.UNSIGNED_INT;if(i===Bi)return n.FLOAT;if(i===$a)return n.HALF_FLOAT;if(i===Gp)return n.ALPHA;if(i===Wp)return n.RGB;if(i===Si)return n.RGBA;if(i===Pa)return n.DEPTH_COMPONENT;if(i===La)return n.DEPTH_STENCIL;if(i===Gl)return n.RED;if(i===Gu)return n.RED_INTEGER;if(i===Xp)return n.RG;if(i===Wu)return n.RG_INTEGER;if(i===Xu)return n.RGBA_INTEGER;if(i===$c||i===jc||i===Kc||i===Jc)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$c)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$c)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hf||i===Vf||i===Gf||i===Wf)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xf||i===qf||i===Yf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xf||i===qf)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yf)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Zf||i===$f||i===jf||i===Kf||i===Jf||i===Qf||i===tu||i===eu||i===nu||i===iu||i===su||i===ru||i===ou||i===au)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zf)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$f)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jf)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kf)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jf)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qf)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===eu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===iu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===su)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ru)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ou)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===au)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cu||i===lu||i===hu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===cu)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fu||i===uu||i===du||i===pu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===fu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===uu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===du)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ca?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const my=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gy=`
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

}`;class xy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new o1(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ms({vertexShader:my,fragmentShader:gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _y extends Fo{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,g=null;const x=typeof XRWebGLBinding<"u",p=new xy,m={},M=e.getContextAttributes();let v=null,_=null;const y=[],T=[],R=new at;let C=null;const S=new Hn;S.viewport=new Te;const b=new Hn;b.viewport=new Te;const P=[S,b],N=new Ox;let V=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ot=y[K];return ot===void 0&&(ot=new Gh,y[K]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(K){let ot=y[K];return ot===void 0&&(ot=new Gh,y[K]=ot),ot.getGripSpace()},this.getHand=function(K){let ot=y[K];return ot===void 0&&(ot=new Gh,y[K]=ot),ot.getHandSpace()};function z(K){const ot=T.indexOf(K.inputSource);if(ot===-1)return;const It=y[ot];It!==void 0&&(It.update(K.inputSource,K.frame,l||o),It.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",q);for(let K=0;K<y.length;K++){const ot=T[K];ot!==null&&(T[K]=null,y[K].disconnect(ot))}V=null,k=null,p.reset();for(const K in m)delete m[K];t.setRenderTarget(v),u=null,d=null,f=null,s=null,_=null,ge.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",q),M.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Vt=null,Ft=null;M.depth&&(Ft=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=M.stencil?La:Pa,Vt=M.stencil?Ca:yr);const he={colorFormat:e.RGBA8,depthFormat:Ft,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(he),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Bs(d.textureWidth,d.textureHeight,{format:Si,type:Gi,depthTexture:new r1(d.textureWidth,d.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const It={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Bs(u.framebufferWidth,u.framebufferHeight,{format:Si,type:Gi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ge.setContext(s),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(K){for(let ot=0;ot<K.removed.length;ot++){const It=K.removed[ot],Vt=T.indexOf(It);Vt>=0&&(T[Vt]=null,y[Vt].disconnect(It))}for(let ot=0;ot<K.added.length;ot++){const It=K.added[ot];let Vt=T.indexOf(It);if(Vt===-1){for(let he=0;he<y.length;he++)if(he>=T.length){T.push(It),Vt=he;break}else if(T[he]===null){T[he]=It,Vt=he;break}if(Vt===-1)break}const Ft=y[Vt];Ft&&Ft.connect(It)}}const G=new I,ct=new I;function yt(K,ot,It){G.setFromMatrixPosition(ot.matrixWorld),ct.setFromMatrixPosition(It.matrixWorld);const Vt=G.distanceTo(ct),Ft=ot.projectionMatrix.elements,he=It.projectionMatrix.elements,Ne=Ft[14]/(Ft[10]-1),U=Ft[14]/(Ft[10]+1),rt=(Ft[9]+1)/Ft[5],tt=(Ft[9]-1)/Ft[5],Q=(Ft[8]-1)/Ft[0],J=(he[8]+1)/he[0],xt=Ne*Q,ht=Ne*J,_t=Vt/(-Q+J),te=_t*-Q;if(ot.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(te),K.translateZ(_t),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ft[10]===-1)K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const Jt=Ne+_t,L=U+_t,w=xt-te,H=ht+(Vt-te),$=rt*U/L*Jt,st=tt*U/L*Jt;K.projectionMatrix.makePerspective(w,H,$,st,Jt,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Ct(K,ot){ot===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ot.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ot=K.near,It=K.far;p.texture!==null&&(p.depthNear>0&&(ot=p.depthNear),p.depthFar>0&&(It=p.depthFar)),N.near=b.near=S.near=ot,N.far=b.far=S.far=It,(V!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),V=N.near,k=N.far),N.layers.mask=K.layers.mask|6,S.layers.mask=N.layers.mask&3,b.layers.mask=N.layers.mask&5;const Vt=K.parent,Ft=N.cameras;Ct(N,Vt);for(let he=0;he<Ft.length;he++)Ct(Ft[he],Vt);Ft.length===2?yt(N,S,b):N.projectionMatrix.copy(S.projectionMatrix),ie(K,N,Vt)};function ie(K,ot,It){It===null?K.matrix.copy(ot.matrixWorld):(K.matrix.copy(It.matrixWorld),K.matrix.invert(),K.matrix.multiply(ot.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ia*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(K){return m[K]};let me=null;function Ee(K,ot){if(h=ot.getViewerPose(l||o),g=ot,h!==null){const It=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let Vt=!1;It.length!==N.cameras.length&&(N.cameras.length=0,Vt=!0);for(let U=0;U<It.length;U++){const rt=It[U];let tt=null;if(u!==null)tt=u.getViewport(rt);else{const J=f.getViewSubImage(d,rt);tt=J.viewport,U===0&&(t.setRenderTargetTextures(_,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(_))}let Q=P[U];Q===void 0&&(Q=new Hn,Q.layers.enable(U),Q.viewport=new Te,P[U]=Q),Q.matrix.fromArray(rt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(rt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(tt.x,tt.y,tt.width,tt.height),U===0&&(N.matrix.copy(Q.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Vt===!0&&N.cameras.push(Q)}const Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const U=f.getDepthInformation(It[0]);U&&U.isValid&&U.texture&&p.init(U,s.renderState)}if(Ft&&Ft.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let U=0;U<It.length;U++){const rt=It[U].camera;if(rt){let tt=m[rt];tt||(tt=new o1,m[rt]=tt);const Q=f.getCameraImage(rt);tt.sourceTexture=Q}}}}for(let It=0;It<y.length;It++){const Vt=T[It],Ft=y[It];Vt!==null&&Ft!==void 0&&Ft.update(Vt,ot,l||o)}me&&me(K,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),g=null}const ge=new v1;ge.setAnimationLoop(Ee),this.setAnimationLoop=function(K){me=K},this.dispose=function(){}}}const rr=new Ti,vy=new pe;function My(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Jp(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,v,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&u(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,v):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Wn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Wn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=t.get(m),v=M.envMap,_=M.envMapRotation;v&&(p.envMap.value=v,rr.copy(_),rr.x*=-1,rr.y*=-1,rr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),p.envMapRotation.value.setFromMatrix4(vy.makeRotationFromEuler(rr)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yy(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const _=v.program;i.uniformBlockBinding(M,_)}function l(M,v){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",p));const y=v.program;i.updateUBOMapping(M,y);const T=t.render.frame;r[M.id]!==T&&(d(M),r[M.id]=T)}function h(M){const v=f();M.__bindingPointIndex=v;const _=n.createBuffer(),y=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const v=s[M.id],_=M.uniforms,y=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,R=_.length;T<R;T++){const C=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,b=C.length;S<b;S++){const P=C[S];if(u(P,T,S,y)===!0){const N=P.__offset,V=Array.isArray(P.value)?P.value:[P.value];let k=0;for(let z=0;z<V.length;z++){const X=V[z],q=x(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,N+k,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,k),k+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,v,_,y){const T=M.value,R=v+"_"+_;if(y[R]===void 0)return typeof T=="number"||typeof T=="boolean"?y[R]=T:y[R]=T.clone(),!0;{const C=y[R];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return y[R]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(M){const v=M.uniforms;let _=0;const y=16;for(let R=0,C=v.length;R<C;R++){const S=Array.isArray(v[R])?v[R]:[v[R]];for(let b=0,P=S.length;b<P;b++){const N=S[b],V=Array.isArray(N.value)?N.value:[N.value];for(let k=0,z=V.length;k<z;k++){const X=V[k],q=x(X),G=_%y,ct=G%q.boundary,yt=G+ct;_+=ct,yt!==0&&y-yt<q.storage&&(_+=y-yt),N.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=q.storage}}}const T=_%y;return T>0&&(_+=y-T),M.__size=_,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){const v=M.target;v.removeEventListener("dispose",p);const _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class Sy{constructor(t={}){const{canvas:e=vg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let y=!1;this._outputColorSpace=dn;let T=0,R=0,C=null,S=-1,b=null;const P=new Te,N=new Te;let V=null;const k=new Gt(0);let z=0,X=e.width,q=e.height,G=1,ct=null,yt=null;const Ct=new Te(0,0,X,q),ie=new Te(0,0,X,q);let me=!1;const Ee=new Xl;let ge=!1,K=!1;const ot=new pe,It=new I,Vt=new Te,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let he=!1;function Ne(){return C===null?G:1}let U=i;function rt(A,O){return e.getContext(A,O)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ou}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),U===null){const O="webgl2";if(U=rt(O,A),U===null)throw rt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let tt,Q,J,xt,ht,_t,te,Jt,L,w,H,$,st,j,kt,mt,zt,Ot,ft,Rt,$t,Ht,Tt,re;function F(){tt=new I3(U),tt.init(),Ht=new py(U,tt),Q=new w3(U,tt,t,Ht),J=new uy(U,tt),Q.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),xt=new N3(U),ht=new QM,_t=new dy(U,tt,J,ht,Q,Ht,xt),te=new A3(_),Jt=new L3(_),L=new Hx(U),Tt=new b3(U,L),w=new D3(U,L,xt,Tt),H=new z3(U,w,L,xt),ft=new F3(U,Q,_t),mt=new T3(ht),$=new JM(_,te,Jt,tt,Q,Tt,mt),st=new My(_,ht),j=new ey,kt=new ay(tt),Ot=new S3(_,te,Jt,J,H,u,c),zt=new hy(_,H,Q),re=new yy(U,xt,Q,J),Rt=new E3(U,tt,xt),$t=new U3(U,tt,xt),xt.programs=$.programs,_.capabilities=Q,_.extensions=tt,_.properties=ht,_.renderLists=j,_.shadowMap=zt,_.state=J,_.info=xt}F();const pt=new _y(_,U);this.xr=pt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const A=tt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=tt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(A){A!==void 0&&(G=A,this.setSize(X,q,!1))},this.getSize=function(A){return A.set(X,q)},this.setSize=function(A,O,Y=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=A,q=O,e.width=Math.floor(A*G),e.height=Math.floor(O*G),Y===!0&&(e.style.width=A+"px",e.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(X*G,q*G).floor()},this.setDrawingBufferSize=function(A,O,Y){X=A,q=O,G=Y,e.width=Math.floor(A*Y),e.height=Math.floor(O*Y),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(Ct)},this.setViewport=function(A,O,Y,Z){A.isVector4?Ct.set(A.x,A.y,A.z,A.w):Ct.set(A,O,Y,Z),J.viewport(P.copy(Ct).multiplyScalar(G).round())},this.getScissor=function(A){return A.copy(ie)},this.setScissor=function(A,O,Y,Z){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,O,Y,Z),J.scissor(N.copy(ie).multiplyScalar(G).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(A){J.setScissorTest(me=A)},this.setOpaqueSort=function(A){ct=A},this.setTransparentSort=function(A){yt=A},this.getClearColor=function(A){return A.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,Y=!0){let Z=0;if(A){let B=!1;if(C!==null){const dt=C.texture.format;B=dt===Xu||dt===Wu||dt===Gu}if(B){const dt=C.texture.type,At=dt===Gi||dt===yr||dt===Ra||dt===Ca||dt===Hu||dt===Vu,Ut=Ot.getClearColor(),Lt=Ot.getClearAlpha(),Zt=Ut.r,Kt=Ut.g,Wt=Ut.b;At?(g[0]=Zt,g[1]=Kt,g[2]=Wt,g[3]=Lt,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Zt,x[1]=Kt,x[2]=Wt,x[3]=Lt,U.clearBufferiv(U.COLOR,0,x))}else Z|=U.COLOR_BUFFER_BIT}O&&(Z|=U.DEPTH_BUFFER_BIT),Y&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Ot.dispose(),j.dispose(),kt.dispose(),ht.dispose(),te.dispose(),Jt.dispose(),H.dispose(),Tt.dispose(),re.dispose(),$.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Pi),pt.removeEventListener("sessionend",$0),Js.stop()};function Mt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const A=xt.autoReset,O=zt.enabled,Y=zt.autoUpdate,Z=zt.needsUpdate,B=zt.type;F(),xt.autoReset=A,zt.enabled=O,zt.autoUpdate=Y,zt.needsUpdate=Z,zt.type=B}function ut(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function et(A){const O=A.target;O.removeEventListener("dispose",et),Bt(O)}function Bt(A){ee(A),ht.remove(A)}function ee(A){const O=ht.get(A).programs;O!==void 0&&(O.forEach(function(Y){$.releaseProgram(Y)}),A.isShaderMaterial&&$.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,Y,Z,B,dt){O===null&&(O=Ft);const At=B.isMesh&&B.matrixWorld.determinant()<0,Ut=h2(A,O,Y,Z,B);J.setMaterial(Z,At);let Lt=Y.index,Zt=1;if(Z.wireframe===!0){if(Lt=w.getWireframeAttribute(Y),Lt===void 0)return;Zt=2}const Kt=Y.drawRange,Wt=Y.attributes.position;let fe=Kt.start*Zt,Ce=(Kt.start+Kt.count)*Zt;dt!==null&&(fe=Math.max(fe,dt.start*Zt),Ce=Math.min(Ce,(dt.start+dt.count)*Zt)),Lt!==null?(fe=Math.max(fe,0),Ce=Math.min(Ce,Lt.count)):Wt!=null&&(fe=Math.max(fe,0),Ce=Math.min(Ce,Wt.count));const Ke=Ce-fe;if(Ke<0||Ke===1/0)return;Tt.setup(B,Z,Ut,Y,Lt);let ze,De=Rt;if(Lt!==null&&(ze=L.get(Lt),De=$t,De.setIndex(ze)),B.isMesh)Z.wireframe===!0?(J.setLineWidth(Z.wireframeLinewidth*Ne()),De.setMode(U.LINES)):De.setMode(U.TRIANGLES);else if(B.isLine){let qt=Z.linewidth;qt===void 0&&(qt=1),J.setLineWidth(qt*Ne()),B.isLineSegments?De.setMode(U.LINES):B.isLineLoop?De.setMode(U.LINE_LOOP):De.setMode(U.LINE_STRIP)}else B.isPoints?De.setMode(U.POINTS):B.isSprite&&De.setMode(U.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Ua("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))De.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const qt=B._multiDrawStarts,qe=B._multiDrawCounts,_e=B._multiDrawCount,Yn=Lt?L.get(Lt).bytesPerElement:1,zr=ht.get(Z).currentProgram.getUniforms();for(let Zn=0;Zn<_e;Zn++)zr.setValue(U,"_gl_DrawID",Zn),De.render(qt[Zn]/Yn,qe[Zn])}else if(B.isInstancedMesh)De.renderInstances(fe,Ke,B.count);else if(Y.isInstancedBufferGeometry){const qt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,qe=Math.min(Y.instanceCount,qt);De.renderInstances(fe,Ke,qe)}else De.render(fe,Ke)};function Fe(A,O,Y){A.transparent===!0&&A.side===In&&A.forceSinglePass===!1?(A.side=Wn,A.needsUpdate=!0,hc(A,O,Y),A.side=ps,A.needsUpdate=!0,hc(A,O,Y),A.side=In):hc(A,O,Y)}this.compile=function(A,O,Y=null){Y===null&&(Y=A),m=kt.get(Y),m.init(O),v.push(m),Y.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),A!==Y&&A.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();const Z=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const dt=B.material;if(dt)if(Array.isArray(dt))for(let At=0;At<dt.length;At++){const Ut=dt[At];Fe(Ut,Y,B),Z.add(Ut)}else Fe(dt,Y,B),Z.add(dt)}),m=v.pop(),Z},this.compileAsync=function(A,O,Y=null){const Z=this.compile(A,O,Y);return new Promise(B=>{function dt(){if(Z.forEach(function(At){ht.get(At).currentProgram.isReady()&&Z.delete(At)}),Z.size===0){B(A);return}setTimeout(dt,10)}tt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Me=null;function ji(A){Me&&Me(A)}function Pi(){Js.stop()}function $0(){Js.start()}const Js=new v1;Js.setAnimationLoop(ji),typeof self<"u"&&Js.setContext(self),this.setAnimationLoop=function(A){Me=A,pt.setAnimationLoop(A),A===null?Js.stop():Js.start()},pt.addEventListener("sessionstart",Pi),pt.addEventListener("sessionend",$0),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(O),O=pt.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,O,C),m=kt.get(A,v.length),m.init(O),v.push(m),ot.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Ee.setFromProjectionMatrix(ot,ki,O.reversedDepth),K=this.localClippingEnabled,ge=mt.init(this.clippingPlanes,K),p=j.get(A,M.length),p.init(),M.push(p),pt.enabled===!0&&pt.isPresenting===!0){const dt=_.xr.getDepthSensingMesh();dt!==null&&Mh(dt,O,-1/0,_.sortObjects)}Mh(A,O,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(ct,yt),he=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,he&&Ot.addToRenderList(p,A),this.info.render.frame++,ge===!0&&mt.beginShadows();const Y=m.state.shadowsArray;zt.render(Y,A,O),ge===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=p.opaque,B=p.transmissive;if(m.setupLights(),O.isArrayCamera){const dt=O.cameras;if(B.length>0)for(let At=0,Ut=dt.length;At<Ut;At++){const Lt=dt[At];K0(Z,B,A,Lt)}he&&Ot.render(A);for(let At=0,Ut=dt.length;At<Ut;At++){const Lt=dt[At];j0(p,A,Lt,Lt.viewport)}}else B.length>0&&K0(Z,B,A,O),he&&Ot.render(A),j0(p,A,O);C!==null&&R===0&&(_t.updateMultisampleRenderTarget(C),_t.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(_,A,O),Tt.resetDefaultState(),S=-1,b=null,v.pop(),v.length>0?(m=v[v.length-1],ge===!0&&mt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function Mh(A,O,Y,Z){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ee.intersectsSprite(A)){Z&&Vt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ot);const At=H.update(A),Ut=A.material;Ut.visible&&p.push(A,At,Ut,Y,Vt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ee.intersectsObject(A))){const At=H.update(A),Ut=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Vt.copy(A.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Vt.copy(At.boundingSphere.center)),Vt.applyMatrix4(A.matrixWorld).applyMatrix4(ot)),Array.isArray(Ut)){const Lt=At.groups;for(let Zt=0,Kt=Lt.length;Zt<Kt;Zt++){const Wt=Lt[Zt],fe=Ut[Wt.materialIndex];fe&&fe.visible&&p.push(A,At,fe,Y,Vt.z,Wt)}}else Ut.visible&&p.push(A,At,Ut,Y,Vt.z,null)}}const dt=A.children;for(let At=0,Ut=dt.length;At<Ut;At++)Mh(dt[At],O,Y,Z)}function j0(A,O,Y,Z){const B=A.opaque,dt=A.transmissive,At=A.transparent;m.setupLightsView(Y),ge===!0&&mt.setGlobalState(_.clippingPlanes,Y),Z&&J.viewport(P.copy(Z)),B.length>0&&lc(B,O,Y),dt.length>0&&lc(dt,O,Y),At.length>0&&lc(At,O,Y),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function K0(A,O,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Z.id]===void 0&&(m.state.transmissionRenderTarget[Z.id]=new Bs(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?$a:Gi,minFilter:dr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));const dt=m.state.transmissionRenderTarget[Z.id],At=Z.viewport||P;dt.setSize(At.z*_.transmissionResolutionScale,At.w*_.transmissionResolutionScale);const Ut=_.getRenderTarget(),Lt=_.getActiveCubeFace(),Zt=_.getActiveMipmapLevel();_.setRenderTarget(dt),_.getClearColor(k),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),he&&Ot.render(Y);const Kt=_.toneMapping;_.toneMapping=Us;const Wt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),m.setupLightsView(Z),ge===!0&&mt.setGlobalState(_.clippingPlanes,Z),lc(A,Y,Z),_t.updateMultisampleRenderTarget(dt),_t.updateRenderTargetMipmap(dt),tt.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let Ce=0,Ke=O.length;Ce<Ke;Ce++){const ze=O[Ce],De=ze.object,qt=ze.geometry,qe=ze.material,_e=ze.group;if(qe.side===In&&De.layers.test(Z.layers)){const Yn=qe.side;qe.side=Wn,qe.needsUpdate=!0,J0(De,Y,Z,qt,qe,_e),qe.side=Yn,qe.needsUpdate=!0,fe=!0}}fe===!0&&(_t.updateMultisampleRenderTarget(dt),_t.updateRenderTargetMipmap(dt))}_.setRenderTarget(Ut,Lt,Zt),_.setClearColor(k,z),Wt!==void 0&&(Z.viewport=Wt),_.toneMapping=Kt}function lc(A,O,Y){const Z=O.isScene===!0?O.overrideMaterial:null;for(let B=0,dt=A.length;B<dt;B++){const At=A[B],Ut=At.object,Lt=At.geometry,Zt=At.group;let Kt=At.material;Kt.allowOverride===!0&&Z!==null&&(Kt=Z),Ut.layers.test(Y.layers)&&J0(Ut,O,Y,Lt,Kt,Zt)}}function J0(A,O,Y,Z,B,dt){A.onBeforeRender(_,O,Y,Z,B,dt),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(_,O,Y,Z,A,dt),B.transparent===!0&&B.side===In&&B.forceSinglePass===!1?(B.side=Wn,B.needsUpdate=!0,_.renderBufferDirect(Y,O,Z,B,A,dt),B.side=ps,B.needsUpdate=!0,_.renderBufferDirect(Y,O,Z,B,A,dt),B.side=In):_.renderBufferDirect(Y,O,Z,B,A,dt),A.onAfterRender(_,O,Y,Z,B,dt)}function hc(A,O,Y){O.isScene!==!0&&(O=Ft);const Z=ht.get(A),B=m.state.lights,dt=m.state.shadowsArray,At=B.state.version,Ut=$.getParameters(A,B.state,dt,O,Y),Lt=$.getProgramCacheKey(Ut);let Zt=Z.programs;Z.environment=A.isMeshStandardMaterial?O.environment:null,Z.fog=O.fog,Z.envMap=(A.isMeshStandardMaterial?Jt:te).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Zt===void 0&&(A.addEventListener("dispose",et),Zt=new Map,Z.programs=Zt);let Kt=Zt.get(Lt);if(Kt!==void 0){if(Z.currentProgram===Kt&&Z.lightsStateVersion===At)return td(A,Ut),Kt}else Ut.uniforms=$.getUniforms(A),A.onBeforeCompile(Ut,_),Kt=$.acquireProgram(Ut,Lt),Zt.set(Lt,Kt),Z.uniforms=Ut.uniforms;const Wt=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Wt.clippingPlanes=mt.uniform),td(A,Ut),Z.needsLights=u2(A),Z.lightsStateVersion=At,Z.needsLights&&(Wt.ambientLightColor.value=B.state.ambient,Wt.lightProbe.value=B.state.probe,Wt.directionalLights.value=B.state.directional,Wt.directionalLightShadows.value=B.state.directionalShadow,Wt.spotLights.value=B.state.spot,Wt.spotLightShadows.value=B.state.spotShadow,Wt.rectAreaLights.value=B.state.rectArea,Wt.ltc_1.value=B.state.rectAreaLTC1,Wt.ltc_2.value=B.state.rectAreaLTC2,Wt.pointLights.value=B.state.point,Wt.pointLightShadows.value=B.state.pointShadow,Wt.hemisphereLights.value=B.state.hemi,Wt.directionalShadowMap.value=B.state.directionalShadowMap,Wt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Wt.spotShadowMap.value=B.state.spotShadowMap,Wt.spotLightMatrix.value=B.state.spotLightMatrix,Wt.spotLightMap.value=B.state.spotLightMap,Wt.pointShadowMap.value=B.state.pointShadowMap,Wt.pointShadowMatrix.value=B.state.pointShadowMatrix),Z.currentProgram=Kt,Z.uniformsList=null,Kt}function Q0(A){if(A.uniformsList===null){const O=A.currentProgram.getUniforms();A.uniformsList=Qc.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function td(A,O){const Y=ht.get(A);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function h2(A,O,Y,Z,B){O.isScene!==!0&&(O=Ft),_t.resetTextureUnits();const dt=O.fog,At=Z.isMeshStandardMaterial?O.environment:null,Ut=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ro,Lt=(Z.isMeshStandardMaterial?Jt:te).get(Z.envMap||At),Zt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Kt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Wt=!!Y.morphAttributes.position,fe=!!Y.morphAttributes.normal,Ce=!!Y.morphAttributes.color;let Ke=Us;Z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ke=_.toneMapping);const ze=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,De=ze!==void 0?ze.length:0,qt=ht.get(Z),qe=m.state.lights;if(ge===!0&&(K===!0||A!==b)){const Rn=A===b&&Z.id===S;mt.setState(Z,A,Rn)}let _e=!1;Z.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==qe.state.version||qt.outputColorSpace!==Ut||B.isBatchedMesh&&qt.batching===!1||!B.isBatchedMesh&&qt.batching===!0||B.isBatchedMesh&&qt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&qt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&qt.instancing===!1||!B.isInstancedMesh&&qt.instancing===!0||B.isSkinnedMesh&&qt.skinning===!1||!B.isSkinnedMesh&&qt.skinning===!0||B.isInstancedMesh&&qt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&qt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&qt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&qt.instancingMorph===!1&&B.morphTexture!==null||qt.envMap!==Lt||Z.fog===!0&&qt.fog!==dt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==mt.numPlanes||qt.numIntersection!==mt.numIntersection)||qt.vertexAlphas!==Zt||qt.vertexTangents!==Kt||qt.morphTargets!==Wt||qt.morphNormals!==fe||qt.morphColors!==Ce||qt.toneMapping!==Ke||qt.morphTargetsCount!==De)&&(_e=!0):(_e=!0,qt.__version=Z.version);let Yn=qt.currentProgram;_e===!0&&(Yn=hc(Z,O,B));let zr=!1,Zn=!1,Wo=!1;const Ye=Yn.getUniforms(),ri=qt.uniforms;if(J.useProgram(Yn.program)&&(zr=!0,Zn=!0,Wo=!0),Z.id!==S&&(S=Z.id,Zn=!0),zr||b!==A){J.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ye.setValue(U,"projectionMatrix",A.projectionMatrix),Ye.setValue(U,"viewMatrix",A.matrixWorldInverse);const Bn=Ye.map.cameraPosition;Bn!==void 0&&Bn.setValue(U,It.setFromMatrixPosition(A.matrixWorld)),Q.logarithmicDepthBuffer&&Ye.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ye.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,Zn=!0,Wo=!0)}if(B.isSkinnedMesh){Ye.setOptional(U,B,"bindMatrix"),Ye.setOptional(U,B,"bindMatrixInverse");const Rn=B.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Ye.setValue(U,"boneTexture",Rn.boneTexture,_t))}B.isBatchedMesh&&(Ye.setOptional(U,B,"batchingTexture"),Ye.setValue(U,"batchingTexture",B._matricesTexture,_t),Ye.setOptional(U,B,"batchingIdTexture"),Ye.setValue(U,"batchingIdTexture",B._indirectTexture,_t),Ye.setOptional(U,B,"batchingColorTexture"),B._colorsTexture!==null&&Ye.setValue(U,"batchingColorTexture",B._colorsTexture,_t));const oi=Y.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&ft.update(B,Y,Yn),(Zn||qt.receiveShadow!==B.receiveShadow)&&(qt.receiveShadow=B.receiveShadow,Ye.setValue(U,"receiveShadow",B.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(ri.envMap.value=Lt,ri.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&O.environment!==null&&(ri.envMapIntensity.value=O.environmentIntensity),Zn&&(Ye.setValue(U,"toneMappingExposure",_.toneMappingExposure),qt.needsLights&&f2(ri,Wo),dt&&Z.fog===!0&&st.refreshFogUniforms(ri,dt),st.refreshMaterialUniforms(ri,Z,G,q,m.state.transmissionRenderTarget[A.id]),Qc.upload(U,Q0(qt),ri,_t)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Qc.upload(U,Q0(qt),ri,_t),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ye.setValue(U,"center",B.center),Ye.setValue(U,"modelViewMatrix",B.modelViewMatrix),Ye.setValue(U,"normalMatrix",B.normalMatrix),Ye.setValue(U,"modelMatrix",B.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Rn=Z.uniformsGroups;for(let Bn=0,yh=Rn.length;Bn<yh;Bn++){const Qs=Rn[Bn];re.update(Qs,Yn),re.bind(Qs,Yn)}}return Yn}function f2(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function u2(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,O,Y){const Z=ht.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ht.get(A.texture).__webglTexture=O,ht.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){const Y=ht.get(A);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0};const d2=U.createFramebuffer();this.setRenderTarget=function(A,O=0,Y=0){C=A,T=O,R=Y;let Z=!0,B=null,dt=!1,At=!1;if(A){const Lt=ht.get(A);if(Lt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(U.FRAMEBUFFER,null),Z=!1;else if(Lt.__webglFramebuffer===void 0)_t.setupRenderTarget(A);else if(Lt.__hasExternalTextures)_t.rebindTextures(A,ht.get(A.texture).__webglTexture,ht.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Wt=A.depthTexture;if(Lt.__boundDepthTexture!==Wt){if(Wt!==null&&ht.has(Wt)&&(A.width!==Wt.image.width||A.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(A)}}const Zt=A.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(At=!0);const Kt=ht.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Kt[O])?B=Kt[O][Y]:B=Kt[O],dt=!0):A.samples>0&&_t.useMultisampledRTT(A)===!1?B=ht.get(A).__webglMultisampledFramebuffer:Array.isArray(Kt)?B=Kt[Y]:B=Kt,P.copy(A.viewport),N.copy(A.scissor),V=A.scissorTest}else P.copy(Ct).multiplyScalar(G).floor(),N.copy(ie).multiplyScalar(G).floor(),V=me;if(Y!==0&&(B=d2),J.bindFramebuffer(U.FRAMEBUFFER,B)&&Z&&J.drawBuffers(A,B),J.viewport(P),J.scissor(N),J.setScissorTest(V),dt){const Lt=ht.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,Lt.__webglTexture,Y)}else if(At){const Lt=O;for(let Zt=0;Zt<A.textures.length;Zt++){const Kt=ht.get(A.textures[Zt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Zt,Kt.__webglTexture,Y,Lt)}}else if(A!==null&&Y!==0){const Lt=ht.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Lt.__webglTexture,Y)}S=-1},this.readRenderTargetPixels=function(A,O,Y,Z,B,dt,At,Ut=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt){J.bindFramebuffer(U.FRAMEBUFFER,Lt);try{const Zt=A.textures[Ut],Kt=Zt.format,Wt=Zt.type;if(!Q.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-Z&&Y>=0&&Y<=A.height-B&&(A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ut),U.readPixels(O,Y,Z,B,Ht.convert(Kt),Ht.convert(Wt),dt))}finally{const Zt=C!==null?ht.get(C).__webglFramebuffer:null;J.bindFramebuffer(U.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(A,O,Y,Z,B,dt,At,Ut=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt)if(O>=0&&O<=A.width-Z&&Y>=0&&Y<=A.height-B){J.bindFramebuffer(U.FRAMEBUFFER,Lt);const Zt=A.textures[Ut],Kt=Zt.format,Wt=Zt.type;if(!Q.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const fe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,fe),U.bufferData(U.PIXEL_PACK_BUFFER,dt.byteLength,U.STREAM_READ),A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ut),U.readPixels(O,Y,Z,B,Ht.convert(Kt),Ht.convert(Wt),0);const Ce=C!==null?ht.get(C).__webglFramebuffer:null;J.bindFramebuffer(U.FRAMEBUFFER,Ce);const Ke=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Mg(U,Ke,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,fe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,dt),U.deleteBuffer(fe),U.deleteSync(Ke),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,Y=0){const Z=Math.pow(2,-Y),B=Math.floor(A.image.width*Z),dt=Math.floor(A.image.height*Z),At=O!==null?O.x:0,Ut=O!==null?O.y:0;_t.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,At,Ut,B,dt),J.unbindTexture()};const p2=U.createFramebuffer(),m2=U.createFramebuffer();this.copyTextureToTexture=function(A,O,Y=null,Z=null,B=0,dt=null){dt===null&&(B!==0?(Ua("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),dt=B,B=0):dt=0);let At,Ut,Lt,Zt,Kt,Wt,fe,Ce,Ke;const ze=A.isCompressedTexture?A.mipmaps[dt]:A.image;if(Y!==null)At=Y.max.x-Y.min.x,Ut=Y.max.y-Y.min.y,Lt=Y.isBox3?Y.max.z-Y.min.z:1,Zt=Y.min.x,Kt=Y.min.y,Wt=Y.isBox3?Y.min.z:0;else{const oi=Math.pow(2,-B);At=Math.floor(ze.width*oi),Ut=Math.floor(ze.height*oi),A.isDataArrayTexture?Lt=ze.depth:A.isData3DTexture?Lt=Math.floor(ze.depth*oi):Lt=1,Zt=0,Kt=0,Wt=0}Z!==null?(fe=Z.x,Ce=Z.y,Ke=Z.z):(fe=0,Ce=0,Ke=0);const De=Ht.convert(O.format),qt=Ht.convert(O.type);let qe;O.isData3DTexture?(_t.setTexture3D(O,0),qe=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(_t.setTexture2DArray(O,0),qe=U.TEXTURE_2D_ARRAY):(_t.setTexture2D(O,0),qe=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);const _e=U.getParameter(U.UNPACK_ROW_LENGTH),Yn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),zr=U.getParameter(U.UNPACK_SKIP_PIXELS),Zn=U.getParameter(U.UNPACK_SKIP_ROWS),Wo=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ze.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ze.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Zt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Kt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Wt);const Ye=A.isDataArrayTexture||A.isData3DTexture,ri=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){const oi=ht.get(A),Rn=ht.get(O),Bn=ht.get(oi.__renderTarget),yh=ht.get(Rn.__renderTarget);J.bindFramebuffer(U.READ_FRAMEBUFFER,Bn.__webglFramebuffer),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,yh.__webglFramebuffer);for(let Qs=0;Qs<Lt;Qs++)Ye&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ht.get(A).__webglTexture,B,Wt+Qs),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ht.get(O).__webglTexture,dt,Ke+Qs)),U.blitFramebuffer(Zt,Kt,At,Ut,fe,Ce,At,Ut,U.DEPTH_BUFFER_BIT,U.NEAREST);J.bindFramebuffer(U.READ_FRAMEBUFFER,null),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(B!==0||A.isRenderTargetTexture||ht.has(A)){const oi=ht.get(A),Rn=ht.get(O);J.bindFramebuffer(U.READ_FRAMEBUFFER,p2),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,m2);for(let Bn=0;Bn<Lt;Bn++)Ye?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,oi.__webglTexture,B,Wt+Bn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,oi.__webglTexture,B),ri?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rn.__webglTexture,dt,Ke+Bn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Rn.__webglTexture,dt),B!==0?U.blitFramebuffer(Zt,Kt,At,Ut,fe,Ce,At,Ut,U.COLOR_BUFFER_BIT,U.NEAREST):ri?U.copyTexSubImage3D(qe,dt,fe,Ce,Ke+Bn,Zt,Kt,At,Ut):U.copyTexSubImage2D(qe,dt,fe,Ce,Zt,Kt,At,Ut);J.bindFramebuffer(U.READ_FRAMEBUFFER,null),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ri?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(qe,dt,fe,Ce,Ke,At,Ut,Lt,De,qt,ze.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(qe,dt,fe,Ce,Ke,At,Ut,Lt,De,ze.data):U.texSubImage3D(qe,dt,fe,Ce,Ke,At,Ut,Lt,De,qt,ze):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,dt,fe,Ce,At,Ut,De,qt,ze.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,dt,fe,Ce,ze.width,ze.height,De,ze.data):U.texSubImage2D(U.TEXTURE_2D,dt,fe,Ce,At,Ut,De,qt,ze);U.pixelStorei(U.UNPACK_ROW_LENGTH,_e),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Yn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,zr),U.pixelStorei(U.UNPACK_SKIP_ROWS,Zn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Wo),dt===0&&O.generateMipmaps&&U.generateMipmap(qe),J.unbindTexture()},this.initRenderTarget=function(A){ht.get(A).__webglFramebuffer===void 0&&_t.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?_t.setTextureCube(A,0):A.isData3DTexture?_t.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?_t.setTexture2DArray(A,0):_t.setTexture2D(A,0),J.unbindTexture()},this.resetState=function(){T=0,R=0,C=null,J.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}}const ea=new I;function ci(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ea.copy(t),ea[i]=0,ea.normalize();const l=.5*o/(o+a),h=1-ea.angleTo(n)/c;return Math.sign(ea[e])===1?h*l:a/(o+a)+l+l*(1-h)}class tc extends Zi{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new I,l=new I,h=new I(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,x=new I,p=.5/o;for(let m=0,M=0;m<f.length;m+=3,M+=2)switch(c.fromArray(f,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),f[m+0]=h.x*Math.sign(c.x)+l.x*r,f[m+1]=h.y*Math.sign(c.y)+l.y*r,f[m+2]=h.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/g)){case 0:x.set(1,0,0),u[M+0]=ci(x,l,"z","y",r,i),u[M+1]=1-ci(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),u[M+0]=1-ci(x,l,"z","y",r,i),u[M+1]=1-ci(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),u[M+0]=1-ci(x,l,"x","z",r,t),u[M+1]=ci(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),u[M+0]=1-ci(x,l,"x","z",r,t),u[M+1]=1-ci(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),u[M+0]=1-ci(x,l,"x","y",r,t),u[M+1]=1-ci(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),u[M+0]=ci(x,l,"x","y",r,t),u[M+1]=1-ci(x,l,"y","x",r,e);break}}static fromJSON(t){return new tc(t.width,t.height,t.depth,t.segments,t.radius)}}const xa=[];function by(n,t){const e=xa.length,i=["woman","man","pram","dog","kid","man","dog","woman","kid","pram","man"][e%11];xa.push({x:n,z:t,y:.235,axis:0,length:i==="pram"?5.7:6.5,id:e,kind:i})}function Ey(n){const t=(f,d,u,g,x="army")=>xa.push({x:d-275,z:-270-f,y:.055,axis:g,length:u,id:xa.length,kind:x});t(-12,-6.8,0,0,"guard");for(const f of[-9,9])t(f,-23,10,Math.PI/2);for(const f of[-54,-26,4])t(f,-112,10,0);t(-68,-69,47,Math.PI/2),t(21,-62,21,Math.PI/2),t(-30,-46,14,0),t(31,-97,11,0);const e=[new Zi,new si(.5,8,6),new tc(1,1,1,1,.22)].map((f,d)=>{const u=new Ai(f,new tn({roughness:.72}),[2400,1600,800][d]);return u.instanceMatrix.setUsage(Wl),u.frustumCulled=!1,u.setColorAt(0,new Gt),n.add(u),u}),i=new We,s=new We,r=new pe,o=new Gt,a=2106676,c=3484202,l=5661758;function h(f,d,u,g,x,p,m,M=0,v=0,_=0){s.position.set(f,d,u),s.scale.set(g,x,p),s.rotation.set(v,0,_),s.updateMatrix();const y=e[M],T=y.count++;y.setMatrixAt(T,r.multiplyMatrices(i.matrix,s.matrix)),y.setColorAt(T,o.setHex(m))}return(f,d)=>{for(const u of e)u.count=0;for(const{x:u,y:g,z:x,axis:p,length:m,id:M,kind:v}of xa){if((u-d.x)**2+(x-d.z)**2>(m+83)**2)continue;const _=v==="guard",y=_||v==="army",T=v==="pram",R=v==="dog",C=v==="kid",S=T||v==="woman"||R&&M%2===0,b=(f*(1.12+.09*(M%4))+M*5.73)%(4*m||1),P=m-Math.abs(b-2*m),N=_?0:Math.sin(f*5.3+M),V=[16760713,12153157,15901293,8735541][M%4],k=[7552551,3284768,16760147,2696757,10701611][M%5],z=y?l:[16021046,3172296,12858982,1219987,16761660,8802230][M%6],X=y?3622707:2571095;if(i.position.set(u+Math.sin(p)*P,g+(_?.18:.033*Math.abs(N)),x+Math.cos(p)*P),i.rotation.y=_?.86+.46*Math.sin(f*.83):p+(b>2*m?Math.PI:0),i.scale.setScalar(C?.69:y?1.06:S?.97:1),i.updateMatrix(),h(0,1.05,0,.51,.69,.36,z,2),h(0,1.55,0,.46,.5,.44,V,1),h(0,1.73,-.04,.5,.24,.49,y?l:k,1),S&&h(0,1.5,-.17,.48,.56,.23,k,2),y){h(0,1.71,.19,.44,.05,.27,l),h(0,1.08,.16,.44,.43,.09,3687471),h(0,.82,0,.53,.095,.38,a);for(let q=0;q<3;q++)h((q-1)*.142,1,.23,.125,.18,.07,7831900)}C&&h(0,1.15,-.22,.44,.51,.24,16734259,2),h(0,1.46,.209,.081,.017,.02,c);for(const q of[-1,1]){h(q*.088,1.56,.207,.043,.063,.029,a,1);const G=_||T?-.39:R&&q===1?-.22:q*N*.2;h(q*.329,1.1,-G*.52,.157,.53,.18,z,0,G*2),h(q*.329,.86+Math.abs(G)*.37,-G,.16,.18,.16,V,1),h(.135*q,_?.74:.43,_?.29:q*N*.153,.204,_?.52:.75,.23,X,0,_?Math.PI/2:-q*N*.4),h(.135*q,_?.48:.099,_?.49:.06+q*N*.29,.222,_?.53:.16,.32,c)}if(T){h(0,1,.43,.73,.056,.06,a),h(0,.67,.95,.72,.44,.85,1934745,2),h(0,.92,1.2,.74,.53,.54,3761573,1),h(0,.89,.86,.27,.25,.27,V,1);for(const q of[-1,1]){h(q*.33,.68,.67,.042,.86,.045,a,0,-.7);for(const G of[-1,1])h(q*.34,.154,.93+G*.35,.105,.32,.32,a,1)}}if(R){const q=M%2?10706227:15381361;h(.43,.664,.49,.027,.79,.026,a,0,-.97,.25),h(.55,.35,.82,.32,.36,.71,q,1),h(.55,.56,1.15,.37,.38,.38,q,1),h(.55,.51,1.35,.17,.13,.14,a,1),h(.55,.47,1.04,.36,.073,.29,15155250),h(.55,.49,.44,.081,.39,.083,q,0,-.8,N*.45);for(const G of[-1,1]){h(.55+G*.167,.575,1.13,.098,.28,.16,c,1);for(const ct of[-1,1])h(.55+G*.1,.164,.82+ct*.224,.09,.31,.095,q,0,N*ct*G*.44)}}}for(const u of e)u.instanceMatrix.needsUpdate=!0,u.instanceColor.needsUpdate=!0}}function wy(n,t,e){const i=[];let s=812;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=new Px({vertexColors:!0,side:In}),a=[16763444,16746560,16772597,11835135].map(h=>new Gt(h)),c=new Gt(3429929),l=new Gt(10144328);for(let h=55;h<226;h+=60)for(let f=80;f<530;f+=60){const d=[],u=[];for(let p=0;p<78;p++){const m=h+r()*60,M=f+r()*60,v=a[Math.floor(r()*4)],_=r()<.28;for(let y=0;y<12;y++){const T=m+r()*4,R=M+r()*3;if(T>105&&T<135&&R>513||T>227||R>529||e(T,R)||Math.hypot(T-88,R-122)<10)continue;const C=t(T,R)-.02,S=.16+r()*.32;for(let b=0;b<3;b++){const P=b*2+y,N=Math.sin(P)*.09,V=Math.cos(P)*.09;d.push(T-N,C,R-V,T+N,C,R+V,T+V*2,C+S,R-N*2),u.push(c.r,c.g,c.b,c.r,c.g,c.b,l.r,l.g,l.b)}if(_&&y%2===0){const b=C+S+.04;d.push(T-.12,b,R,T,b-.16,R,T+.12,b,R,T,b,R+.12,T,b-.16,R,T,b,R-.12);for(let P=0;P<6;P++)u.push(v.r,v.g,v.b)}}}const g=new Qe;g.setAttribute("position",new le(d,3)),g.setAttribute("color",new le(u,3)),g.computeVertexNormals(),g.computeBoundingSphere();const x=new ue(g,o);n.add(x),i.push(x)}return h=>{for(const f of i)f.visible=h.distanceToSquared(f.geometry.boundingSphere.center)<11025}}function Ty(n){const t=document.createElement("canvas");t.width=1024,t.height=512;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,512);for(const[o,a]of[[0,"#2452a2"],[.28,"#54a5ea"],[.415,"#90cdf8"],[.475,"#cce4f6"],[.5,"#ffdfad"],[.54,"#d3e6ee"],[.72,"#bed0ce"],[1,"#485746"]])i.addColorStop(o,a);e.fillStyle=i,e.fillRect(0,0,1024,512);for(let o=0;o<42;o++){const a=o*173%1024,c=95+o*47%144;for(let l=0;l<7;l++){const h=a+10*l,f=9+9*Math.sin(l*.5)+5*Math.sin(o+3*l),d=e.createRadialGradient(h,c,1,h,c,f);d.addColorStop(0,"#ffffffe0"),d.addColorStop(.52,"#fff9ec96"),d.addColorStop(1,"#ffffff00"),e.fillStyle=d,e.globalAlpha=.44,e.fillRect(h-f,c-f,2*f,2*f)}}e.globalAlpha=1;for(let o=0;o<16;o++){const a=o*317%950+28,c=140+o*43%84,l=e.createLinearGradient(0,c-9,0,c+7);l.addColorStop(0,"#fff8ed94"),l.addColorStop(1,"#dae3ff00"),e.fillStyle=l;for(let h=0;h<6;h++)e.beginPath(),e.ellipse(a+h*7,c-Math.sin(h*.8)*3,12+h,4+Math.sin(h)*2,0,0,Math.PI*2),e.fill()}const s=e.createRadialGradient(108,112,3,108,112,80);s.addColorStop(0,"#fffffa"),s.addColorStop(.14,"#fffde6"),s.addColorStop(.19,"#fff6cab0"),s.addColorStop(.47,"#ffeabe47"),s.addColorStop(1,"#ffffef00"),e.fillStyle=s,e.fillRect(28,32,160,160);for(let o=0;o<3;o++){const a=e.createLinearGradient(0,226+o*10,0,274);a.addColorStop(0,["#9bb2cb","#8daaba","#739698"][o]),a.addColorStop(1,"#d3e6ee"),e.fillStyle=a,e.beginPath(),e.moveTo(0,276);for(let c=0;c<=1024;c++){const l=c*Math.PI/512+o*2.3,h=6*Math.sin(6*l)+3*Math.cos(13*l)+2*Math.sin(32*l)+Math.cos(55*l);e.lineTo(c,243+o*9+h*(1-o*.26))}if(e.lineTo(1024,276),e.fill(),o===0)for(let c=0;c<21;c++){const l=c*173%1024,h=217+Math.sin(c*12.23)*8;for(const f of[-1024,0,1024]){const d=l+f;for(const u of[-1,1]){const g=e.createLinearGradient(0,h,0,255);g.addColorStop(0,u<0?"#c9dded":"#89accd"),g.addColorStop(1,"#dae9f2"),e.fillStyle=g,e.beginPath(),e.moveTo(d,h),e.lineTo(d+u*54,255),e.lineTo(d-3,255),e.fill(),e.fillStyle=u<0?"#f6fbff":"#d6e8f5",e.beginPath(),e.moveTo(d,h),e.lineTo(d+u*11,h+7.8),e.lineTo(d+u*6,h+6),e.lineTo(d+u*3,h+8),e.lineTo(d,h+5),e.fill()}}}}const r=new js(t);r.mapping=ll,r.colorSpace=dn,n.background=n.environment=r,n.environmentIntensity=.72}function Ay(){const n=new Uint8Array(65536);let t=19;for(let s=0;s<n.length;s++)t=t*16807%2147483647,n[s]=t%256;const e=new i1(n,256,256,Gl);e.wrapS=e.wrapT=Aa,e.minFilter=q2,e.generateMipmaps=!0,e.magFilter=yi,e.needsUpdate=!0;const i=new tn({vertexColors:!0,roughness:.89});return i.onBeforeCompile=s=>{s.uniforms.lightMask={value:E1},s.uniforms.grain={value:e},s.vertexShader=`attribute float rut; varying float trail; varying vec3 land;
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
 `)},i}const ks=document.createElement("canvas");ks.width=1024;ks.height=2048;const ke=ks.getContext("2d");ke.fillStyle="#fff";ke.fillRect(0,0,ks.width,ks.height);ke.scale(ks.width/720,ks.height/1560);ke.translate(240,660);const E1=new js(ks);E1.flipY=!1;function w1(n,t,e,i){ke.save(),ke.translate(n,t),ke.rotate(-.66),ke.fillStyle="rgba(35,58,87,.39)",ke.beginPath(),ke.ellipse(e*.34,0,e*.4+i*.35,i,0,0,Math.PI*2),ke.fill(),ke.fillStyle="rgba(17,35,55,.52)",ke.beginPath(),ke.arc(0,0,i*.64,0,Math.PI*2),ke.fill(),ke.restore()}function Ry(n,t,e,i,s){const r=n+e*.64,o=t-e*.5;ke.fillStyle="rgba(46,66,103,.38)",ke.beginPath(),ke.moveTo(n-i,t+s),ke.lineTo(n-i,t-s),ke.lineTo(r-i,o-s),ke.lineTo(r+i,o-s),ke.lineTo(r+i,o+s),ke.lineTo(n+i,t+s),ke.fill()}function T1(n){n=n.flatMap(([h,f],d)=>{const[u,g]=n[(d+n.length-1)%n.length],[x,p]=n[(d+1)%n.length];return[[(u+4*h+x)/6,(g+4*f+p)/6],[(h+x)/2,(f+p)/2]]});const t=new Ja(n.map(([h,f])=>new I(h,0,f)),!0);t.arcLengthDivisions=4096;const e=t.getLength(),i=Math.ceil(e/2),s=e/i,r=t.getSpacedPoints(i),o=new Map,a=h=>Math.floor(h/20);for(let h=0;h<i;h++){const f=r[h],d=r[h+1];for(let u=a(Math.min(f.x,d.x)-16);u<=a(Math.max(f.x,d.x)+16);u++)for(let g=a(Math.min(f.z,d.z)-16);g<=a(Math.max(f.z,d.z)+16);g++){const x=u*256+g;o.has(x)||o.set(x,[]),o.get(x).push(h)}}function c(h,f,d=!1){const u=o.get(a(h)*256+a(f));if(!u)return 1e3;let g=1/0,x=0;for(const p of u){const m=r[p],M=r[p+1],v=M.x-m.x,_=M.z-m.z,y=h-m.x,T=f-m.z,R=Math.max(0,Math.min(1,(y*v+T*_)/(v*v+_*_))),C=(y-v*R)**2+(T-_*R)**2;C<g&&(g=C,x=(p+R)*s)}return d?x:Math.sqrt(g)}function l(h,f=0){const d=Ue.euclideanModulo(h,e)/s,u=Math.min(i-1,Math.floor(d)),g=d-u,x=r[u],p=r[u+1],m=r[(u+i-1)%i],M=r[(u+2)%i],v=Math.atan2((p.x-m.x)*(1-g)+(M.x-x.x)*g,(p.z-m.z)*(1-g)+(M.z-x.z)*g);return[x.x+(p.x-x.x)*g+f*Math.cos(v),x.z+(p.z-x.z)*g-f*Math.sin(v),v]}return{lap:e,route:l,nearest:c,samples:r}}const Io=T1([[425,-350],[425,-300],[407,-252],[360,-222],[368,-173],[400,-139],[375,-103],[304,-110],[251,-154],[258,-217],[311,-262],[315,-300],[258,-343],[248,-403],[294,-438],[347,-414],[360,-464],[283,-513],[261,-567],[300,-602],[391,-589],[425,-531],[425,-469],[425,-400]]),gs=T1([[0,48],[0,66],[0,107],[-28,148],[-62,188],[-51,224],[-19,267],[-34,307],[-92,343],[-84,387],[-30,433],[-30,500],[-93,553],[-174,530],[-203,472],[-161,406],[-170,363],[-206,321],[-186,264],[-125,236],[-120,191],[-184,139],[-193,77],[-151,34],[-102,57],[-81,112],[-50,103],[-46,54],[-28,29],[0,30]]),Yt=new ja,Nt=new ne;Ty(Yt);const Cy=Ay();Yt.fog=new Ku(13887214,.00565);Yt.add(Nt,new $l(14807807,15318172,1.43));const Wi=new Lo(16773079,3.02);Wi.position.set(-45,70,35);Yt.add(Wi,Wi.target);Wi.castShadow=!0;Object.assign(Wi.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:160});Wi.shadow.mapSize.set(2048,2048);Wi.shadow.normalBias=.035;Wi.shadow.radius=2;function Py(n){Ky(n),Wi.target.position.copy(n),Wi.position.copy(n).add(new I(-45,70,35))}const W=Math.PI,Se=Ue.clamp,lt=2700352,Et=1119516,nt=16184287,se=16734497,Je=2247016,Ly=new Zi,rf=new Map;function D(n,t,e,i,s,r,o,a,c=Ly){const l=n===Nt?a+16777216:a;rf.has(l)||rf.set(l,new tn({color:a,roughness:a===Je?.16:a===lt?.36:a===Et?.89:n===Nt?.72:.38,metalness:a===Je?.56:a===lt?.54:.12}));const h=rf.get(l);h.userData.finish||(h.userData.finish=!0,h.onBeforeCompile=d=>{d.vertexShader=`varying float edgeLight;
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
        #include <opaque_fragment>`)});const f=new ue(c,h);return f.position.set(t,e,i),f.scale.set(s,r,o),f.castShadow=f.receiveShadow=!0,n.add(f),f}const c0=new g1().load("./monster-wheels.webp");c0.colorSpace=dn;c0.anisotropy=4;const Iy=new mn({map:c0,alphaTest:.32});function A1(n,t,e,i,s,r=0){const o=new ue(new ii(s,s/2),Iy);o.position.set(t,e,i),o.rotation.y=r,n.add(o)}function Xt(n,t,e,i,s,r,o,a=0,c="#132032"){const l=document.createElement("canvas");l.width=1024,l.height=192;const h=l.getContext("2d");h.fillStyle=c,h.fillRect(0,0,1024,192),h.fillStyle="#ff702e",h.fillRect(0,170,1024,22),h.font="italic 1000 130px Arial",h.textAlign="center",h.fillStyle="white",h.fillText(t,512,138,950);const f=new js(l);f.colorSpace=dn;const d=new ue(new ii(r,o),new mn({map:f}));d.position.set(e,i,s),d.rotation.y=a,n.add(d)}const On=[];function be(n,t,e,i,s,r,o=0){return On.push([n,t,e/2,i/2,o+s+1]),D(Nt,n,o+s/2,t,e,s,i,r)}const Jl=[];function Dy(n,t){let e=0;for(const[i,s,r,o,a,c,l]of K1(n,t)){const h=n-i,f=t-s;if(Math.abs(h)>5||Math.abs(f)>5)continue;const d=Math.max(0,Math.abs(h*c-f*l)-r),u=Math.max(0,Math.abs(h*l+f*c)-o);e=Math.max(e,a*Math.max(0,1-Math.hypot(d,u)/1.12))}return e}const Vn={west:-230,east:460,north:-653,south:900};function cs(n,t,e,i=0,s=!1,r=!1,o=!1){return Math.abs(n-120)<14.2+e&&Math.abs(t-529)<15+e&&i>5.9&&i<10.2||!o&&t>500&&i<1&&Dr(n,t)<e&&!Bo(n,t)||!s&&(r||i<1)&&K1(n,t).some(([a,c,l,h,f,d,u])=>Math.hypot(Math.max(0,Math.abs((n-a)*d-(t-c)*u)-l),Math.max(0,Math.abs((n-a)*u+(t-c)*d)-h))<e)||t>-426&&t<-394&&i>42&&i<55&&(Math.hypot(n+25,t+406)<5.2+e||Math.hypot(Math.abs(n+25)-6,t+410)<.9+e)||Math.abs(n+275)<e+.6&&Math.abs(t+270)<8+e&&i>2.65&&i<8.5||Math.abs(n+350)<9+e&&Math.abs(t+254)<7+e&&i>1.3&&i<8.3||Math.abs(n+417)<12+e&&[-217,-245,-273].some(a=>Math.abs(t-a)<11+e)&&i>3.1&&i<10.5||n<Vn.west+e&&(n<-505+e||t<-413+e||t>-128-e)||n>Vn.east-e||t<Vn.north+e||t>Vn.south-e||Jy(n,t).some(([a,c,l,h,f=10])=>i<=f&&Math.hypot(Math.max(0,Math.abs(a-n)-l),Math.max(0,Math.abs(c-t)-h))<e)}const vs=(n,t)=>gs.nearest(n,t),ls={x:140,z:706,radius:Math.sqrt(172*450/W)};function Hs(n){const t=Ue.smoothstep(1+Math.cos(n),.045,.33),e=22*Math.sin(3*n+.6)+12*Math.cos(5*n-.8)+7*Math.sin(9*n)+3*Math.cos(16*n);return ls.radius+t*Se(e,-36,Math.cos(n)>.8?20:34)}function Dr(n,t){return Math.hypot(n-ls.x,t-ls.z)-Hs(Math.atan2(n-ls.x,t-ls.z))}function Bo(n,t){return Math.abs(n-140)<1.9&&t>=544&&t<=565}function Oa(n){return f0(n)+Math.sin((n-220)*.049)*Se((n-220)/40,0,1)*9}function Ql(n){return 235+7*Math.sin((n-350)*.05)}function ec(n,t){if(n<=350)return Math.min(Math.abs(t-Oa(n)),Math.abs(t-Ql(n)));const e=(Oa(350)+235)/2;return Math.abs(Math.hypot(n-350,t-e)-(235-e))}function l0(n){return 140+12*Math.sin((n-540)*.039)*Se((540-n)/40,0,1)}const th=[[-118,302,26,19],[-112,462,24,16],[-121,347,12,16],[-108,417,15,12],[-145,284,12,13]];function R1(n,t){return th.slice(0,2).some(([e,i,s,r])=>Math.hypot((n-e)/s,(t-i)/r)<1.07)}const C1=[...th,[0,35,5.6,6.4],[0,96,6,9],...Array.from({length:18},(n,t)=>{const[e,i]=gs.route(105+t*(gs.lap-160)/18);return[e,i,5+t%2,5+t%3]})];function pl(n,t){return 1+.09*Math.sin(3*n+t)+.065*Math.cos(7*n-t)}function br(n,t){if(n>9||n<-225||t<16||t>565)return 0;for(const[e,i,s,r]of C1){if(Math.abs(n-e)>s*1.2||Math.abs(t-i)>r*1.2)continue;const o=(n-e)/s,a=(t-i)/r;if(!(Math.hypot(o,a)/pl(Math.atan2(a,o),e)>=1.08))return .36*(1-Ue.smoothstep(Math.hypot(o,a)/pl(Math.atan2(a,o),e),.45,1.08))}return 0}function P1(n,t){return h0(n,t)-br(n,t)}const L1=new Map;function Qt(n,t){if(n>=-240&&n<120&&t>=15&&t<580){const e=Math.floor(n/120),i=Math.floor((t+60)/120),s=L1.get(i*4+e);if(s){const r=(n-e*120)/1.5,o=(t+60-i*120)/1.5,a=Math.min(79,Math.floor(r)),c=Math.min(79,Math.floor(o)),l=r-a,h=o-c,f=c*81+a,d=s.getY(f+1),u=s.getY(f+81);return I1(n,t)+(l+h<=1?(1-l-h)*s.getY(f)+l*d+h*u:(l+h-1)*s.getY(f+82)+(1-l)*u+(1-h)*d)}}return P1(n,t)}function h0(n,t){if(n>230&&t>15&&t<460){const a=Ue.smoothstep,c=a(n,230,395)*a(t,15,105)*(1-a(t,260,460)),l=12*Math.sin(.071*n)*Math.cos(.051*t)+5*Math.sin(.14*t+.08*n);return c*(39+a(ec(n,t),5,36)*(7+l))}if(t<20||t>573||n>12||n<-225)return 0;const e=vs(n,t);if(e>13)return 0;const i=(1-Ue.smoothstep(e,6,13))*Ue.smoothstep(t,20,32),s=i*Ue.smoothstep(e,4,10)*1.5;if(t>156||n<-85){const a=2.3*(1-Math.cos((t-265)*W/19.5)),c=Ue.smoothstep(t,265,280)*(1-Ue.smoothstep(t,445,460));return s+i*(a*c+2.6*Math.sin(t*.09+n*.035)**2*(1-c))}const r=Se((t-54)/13,0,1)*Se((71-t)/4,0,1)*3.6*Se((11-Math.abs(n))/4,0,1),o=Se((18-Math.abs(n+52))/9,0,1)*Math.max(0,1+Math.cos((t-82)*.074))*3.2;return s+r+o*i}let of=42;function Ae(){return of=of*16807%2147483647,of/2147483647}function f0(n){return 115+3*Math.sin((n-18)*.1)}function nc(n,t){return n>15&&t>20&&Math.abs(Math.hypot((n-114)*1.3,t-157)-120)<4||n>=38&&ec(n,t)<4.4||t>=229&&t<544&&Math.abs(n-l0(t))<4||Math.abs(n-38)<3&&t>116&&t<245||t>13&&t<117&&Math.abs(n-(16+2*Math.sin(t*.12)))<2.8||t>46&&t<117&&Math.abs(n-38+3*Math.sin((t-46)*.11))<3||n>14&&n<93&&Math.abs(t-f0(n))<3||t>10&&t<15&&n>15&&n<39}for(let n=-240;n<460;n+=120)for(let t=-660;t<900;t+=120){const e=t<-60||t===-60&&n>=0?8:t>=540?48:80,i=n<=0&&t>=-60&&t<=540,s=i?80:e,r=new ii(120,120,s,s).rotateX(-W/2).translate(n+60,0,t+60),o=r.attributes.position,a=new Float32Array(o.count),c=[];for(let h=0;h<o.count;h++){const f=o.getX(h),d=o.getZ(h),u=vs(f,d);a[h]=Math.min(16,u),o.setY(h,P1(f,d));const g=d>516&&Dr(f,d)<(d<580&&Math.abs(f-140)<80?23:5)?15913106:nc(f,d)?12554332:f>230&&d>15&&d<460&&Qt(f,d)>15?Qt(f,d)>50?15398394:7832968:d<15&&f<231?5331302:u<8||Math.abs(f)<9&&d<55?u<5&&u>3?7358513:10974800:8557652;h<(e+1)**2&&Ae(),c.push(...new Gt(g).multiplyScalar(.96+.08*Math.sin(f*12.98+d*2.675)).toArray())}i&&L1.set((t+60)/120*4+n/120,o),r.setAttribute("rut",new An(a,1)),r.setAttribute("color",new le(c,3)),r.computeVertexNormals();const l=new ue(r,Cy);l.receiveShadow=!0,Yt.add(l)}const E=(...n)=>D(Nt,...n);function I1(n,t){const e=t-45;if(e<-1.5||e>9.5||Math.abs(n)>8)return 0;const i=Se(8-Math.abs(n),0,1);return(e<0?.4*(e+1.5):e>8?.4*(9.5-e):.6+.35*Math.min(1,Math.min(e,8-e)/.86)+.09*Math.sin(e*W/2)**2)*i}const up=new on(.5,.5,1,12).rotateX(W/2);for(let n=0;n<4;n++)for(let t=-1;t<=1;t++){const e=n*3+t+1,i=t*4.68,s=46+n*2,r=[12600882,13144118,3565978,8622711,9189197][e%5],o=Qt(i,s)-I1(i,s),a=(c,l,h,f,d,u,g)=>E(i+c,o+l,s+h*.78,f,d,u*.78,g);a(0,.37,0,4.59,.48,2.38,r);for(const c of[-1,1])a(c*1.52,.38,0,1.05,.44,2.44,Et),a(c*.58,.42,0,.045,.36,2.397,5515810),a(c*.48,.549,0,.16,.056,2.404,lt),a(c*1.31,.799,0,.07,.319,1.94,Je).rotation.z=c*.5,a(c*1.8,.776,0,.094,.035,2.02,6963497).rotation.y=.22*e;a(0,.61,0,4.42,.15,2.32,6830116),a(0,.79,0,2.65,.38,2.13,2110013),a(0,.956,0,2.41,.12,2.18,r).rotation.z=.041*Math.sin(e+1);for(const c of[-1,1]){a(c*1.72,.69,0,1.05,.14,2.31,r).rotation.z=-c*.19,a(c*2.26,.3,0,.12,.19,2.39,lt),a(c*1.28,.8,0,.13,.43,2.16,r).rotation.z=c*.53,a(.08,.81,1.078*c,.11,.31,.06,r);for(const l of[-1,1])E(i+l*1.53,o+.32,s+c*.897,.65,.65,.145,Et,up),E(i+l*1.53,o+.32,s+c*.974,.32,.32,.024,lt,up),a(l*2.27,.53,.74*c,.085,.14,.36,l>0?16768421:12067864),a(l*.69,.82,c*1.071,.032,.24,.02,10071220).rotation.z=c*.51}for(let c=0;c<5;c++)a(Math.sin(e+c)*.94,1.017,.34*(c-2),.36,.034,.12,7419680).rotation.y=c}for(const n of[-1,1]){const t=49+n*4.75;for(let e=-7;e<=7;e++){if(e%2===0)continue;const i=e*.934;E(i,Qt(i,t)-.06,t,.96,.13,1.63,Math.abs(e)>5?se:lt).rotation.x=n*.381;for(const s of[-.49,0,.49])E(i,Qt(i,t+s)+.017,t+s,.88,.036,.105,Et).rotation.x=n*.381}}const pn=new Ka(.5);for(let n=0;n<78;n++){const t=n*2*W/78,e=24+Ae()*55;E(115+620*Math.cos(t),-5,120+1250*Math.sin(t),80,e*2,76,6781315,pn)}function Ms(n,t){const e=Qt(n,t);w1(n,t,6,2.1),be(n,t,.55,.55,4,6635565,e),On.push([n,t,1.65,1.65,e+8]);for(let i=0;i<3;i++)E(n+Math.sin(i*3+n)*.54,e+3+i*.98,t+Math.cos(i*2+t)*.48,4-i,3.8,4-i,[2187336,5345352,9878348][i],pn)}for(let n=0;n<220;n++){const t=Ae()*224-112,e=22+Ae()*127;if(!(t>9&&(e<123||t>51||Math.abs(t-38)<8))&&!(Math.abs(vs(t,e))<11||Math.abs(t)<13&&e<58))if(n%3===0)Ms(t,e);else{const i=1+Ae()*4;Jl.push([t,e,i*.24,i*.24,i*.29,1,0]),E(t,Qt(t,e),e,i,i*.58,i,7826274,pn).rotation.y=n}}for(let n=0;n<Math.floor(gs.lap/6);n++)for(const t of[-1,1]){const[e,i,s]=gs.route(n*6,t*9.3);if(i<50&&e>-16||vs(e,i)<7)continue;const r=n%8>=5,o=r?.55:.26,a=r?4.7:.26;E(e,Qt(e,i)+.49,i,o,.98,a,n%2?nt:se).rotation.y=s,r||E(e,Qt(e,i)+.91,i,.29,.2,.29,n%2?se:nt),Jl.push([e,i,o/2,a/2,1,Math.cos(s),Math.sin(s)])}Xt(Nt,"AIR TIME",-10,3,51,6,1.2,W);for(let n=0;n<5;n++)for(const t of[-1,1])E(t*1.3,Qt(1,56+n*2)+.08,56+n*2,3,.04,.45,nt).rotation.set(-.26,t*.45,0,"XYZ");const Uy={x:0,z:0,y:19.8,w:11.3,d:11.9,garage:!0},tl=new Map,Ny=(n,t)=>Math.floor(n/32)*128+Math.floor(t/32);function D1(n){const{x:t,z:e,w:i,d:s}=n;for(let r=Math.floor((t-i)/32);r<=Math.floor((t+i)/32);r++)for(let o=Math.floor((e-s)/32);o<=Math.floor((e+s)/32);o++){const a=r*128+o;tl.has(a)||tl.set(a,[]),tl.get(a).push(n)}}D1(Uy);function Fy(n,t){return tl.get(Ny(n,t))?.find(e=>Math.abs(n-e.x)<=e.w&&Math.abs(t-e.z)<=e.d)}function U1(n,t,e,i){return!(Math.abs(t-n.x)>n.w-i||Math.abs(e-n.z)>n.d-i||n.garage&&Math.abs(t)<4.1+i&&Math.abs(e)<4.6+i||n.x===-25&&n.z===-410&&(Math.hypot(t+25,e+406)<5.2+i||Math.hypot(Math.abs(t+25)-6,e+410)<.9+i))}function yu(n,t,e,i=6.5,s=8.5){Ry(n,t,e,i,s);const r=e+1.04;D1({x:n,z:t,y:r,w:i,d:s,garage:!1}),E(n,e+.52,t,i*2,1.04,s*2,lt);const o=16761180;for(const a of[-1,1])E(n+a*(i-.2),r+.015,t,.14,.026,s*2,o),E(n,r+.015,t+a*(s-.2),i*2,.026,.14,o),E(n+a*(i-.08),r+.21,t,.16,.42,s*2,lt),E(n,r+.21,t+a*(s-.08),i*2,.42,.16,lt)}const zy=new Un(2.84,.086,5,32).rotateX(W/2);function N1(n,t,e){E(n,t+.033,e,1,.28,1,nt,zy);for(const i of[-1,1])E(n+i,t+.027,e,.47,.04,3.43,nt);E(n,t+.027,e,2,.04,.47,nt)}const ko=[[-125,-90],[125,-290],[-75,-530]],F1=[[-75,-210,"FEUERWEHR",15157046,10],[75,-490,"POLIZEI",1336782,13],[125,-170,"STUDIO • MODE",16205736,32],[-25,-410,"DR. FUNKE",7874237,43]],z1=new tn({color:2573928,roughness:.22,metalness:.36});z1.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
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
    #include <opaque_fragment>`)};for(let n=-200;n<=200;n+=50){for(let t=-646;t<-15;t+=6)Math.abs((t+30)%40)>6&&Math.abs((t+30)%40)<34&&E(n,.025,t,.18,.025,3,nt);if(n!==200)for(let t=-610;t<=-50;t+=40){const e=n+25;if([...ko,...F1,[-25,-330],[25,-50]].some(([r,o])=>e===r&&t===o))continue;const i=e===75&&t===-170;if(i||e===-25&&t===-210){const r=i?83:-33,o=i?67:-17;be(o,t,13,17,17,5531783);for(let l=2;l<17;l+=3)E(o,l,t,13.2,1.5,17.2,Je);yu(o,t,17);const a=i?16722330:16728883,c=2612223;E(r,.02,t,15,.04,19,2109514),be(r,t-9,15,.5,7,lt);for(const l of[-1,1]){be(r+l*7.25,t,.5,18,7,1646904),be(r+l*4.9,t+8.8,5.1,.42,6,1581880),E(r+l*4.9,2.8,t+9.04,4.6,3.8,.1,Je),E(r+l*2.45,2.5,t+9.08,.22,5,.22,a);for(let h=-8;h<=8;h+=2)E(r+l*6.92,2.8,t+h,.12,5.6,.15,h%4?c:a)}for(let l=-6;l<=6;l+=2)E(r+l,.057,t,.04,.018,17,c),E(r,.057,t+l,14,.018,.04,c);E(r,7,t,15,.38,19,lt);for(const l of[5.1,7.2])E(r,l,t+9.35,15,.16,.18,l>6?c:a);if(Xt(Nt,i?"NEON ARCADE":"EINSATZLEITSTELLE",r,6.12,t+9.53,14.9,1.92,0,i?"#61228b":"#0759a6"),i)for(let l=-1;l<=1;l++){const h=r+l*4,f=[a,se,c][l+1];be(h,t-6,3,2.65,3.7,1316396),E(h,2.4,t-4.64,2.62,1.87,.15,f),E(h,1.32,t-4.26,3,.32,1,lt),Xt(Nt,["BOWLING","BASKETBALL","TURBO"][l+1],h,3.95,t-4.6,3.5,.7);for(let d=-1;d<=1;d++)E(h+.63*d,1.58,t-4.1,.25,.24,.25,d?f:nt,pn);if(l===0)E(h,2.42,t-4.48,1.32,1.32,.42,se,pn);else if(l<0)for(let d=-1;d<=1;d++)E(h+.6*d,2.4,t-4.48,.33,1.34,.2,nt,pn);else for(let d=0;d<4;d++)for(let u=0;u<6;u++)E(h+(u-2.5)*.38,1.82+d*.38,t-4.5,.38,.38,.1,(d+u)%2?nt:lt)}else{be(r,t-4,9,2,1.3,lt);for(const l of[-1,1])E(r+l*2,2.2,t-4,3.6,1.8,.3,Je),Xt(Nt,l<0?"POLIZEI":"FEUERWEHR",r+l*2,2.2,t-3.8,3.5,.72),E(r+l*4.8,8,t,.3,2,.3,lt),E(r+l*4.8,9,t,.8,.7,.8,c)}continue}by(e+((e+t/2)%4===0?16.25:-16.25),t),E(e,.115,t,34,.23,24,10988208),On.push([e,t,16.3,11.25,1.3]);for(const r of[-1,1]){const o=e+r*7.7,a=8+Math.floor(Ae()*10)*3;be(o,t,13,17,a,[12618600,9610928,6583944,13878694][Math.floor(Ae()*4)]),yu(o,t,a),E(o,a,t,13.43,.44,17.42,14803151);for(const c of[-1,1]){E(o,1.52,t+c*8.74,4.7,3.04,.2,lt);for(const l of[-1,1])E(o+l*1.12,1.41,t+c*8.88,2.1,2.73,.14,4617877),E(o+l*.27,1.29,t+c*9,.08,.75,.09,nt);E(o,3.05,t+c*9.55,5.51,.19,2.1,1911867)}for(let c=-6;c<=6;c+=3)E(o+r*6.58,a/2,t+c,.16,a,.14,lt);for(let c=2;c<a;c+=3)E(o,c,t,13.12,1.65,17.1,Je).material=z1,E(o,c+.84,t,13.2,.09,17.22,11324122);for(let c=-5;c<=5;c+=2.5)E(o+c,a/2,t,.24,a,17.3,13290188);E(o,3.3,t,14,.32,19,r===1?se:lt),Ms(e+14.5*r,t+9*r),E(e+15*r,2.7,t-10*r,.17,5.4,.17,lt),E(e+15*r,5.4,t-10*r,1.7,.2,.6,nt)}Xt(Nt,["TURBO","APEX","MOTOR CO."][(-t-50)/40%3],e+7,4.7,t+8.7,8,1.5)}}for(let n=-630;n<-15;n+=40)for(let t=-194;t<200;t+=6)Math.abs(t%50)>6&&Math.abs(t%50)<44&&E(t,.025,n,3,.025,.18,nt);E(327,.015,-70,254,.03,20,3752529);E(444,.015,-202,20,.03,266,3752529);for(let n=208;n<432;n+=8)E(n,.047,-70,4,.02,.23,nt);for(let n=-83;n>-328;n-=8)E(444,.047,n,.23,.02,4,nt);for(const n of[-1,1])E(318,.046,-70+n*9,232,.02,.26,se),E(444+n*9,.046,-206,.24,.02,254,se);for(const[n,t,e,i]of[[452,-70,-W/2,"←  BOXENGASSE"],[444,-313,0,"BOXEN  ↑"],[444,-92,W,"CITY  →"]]){for(const s of[-1,1])E(n+s*7.6*Math.cos(e),3.7,t-s*7.6*Math.sin(e),.25,7.4,.25,lt);Xt(Nt,i,n,6.6,t,15.6,2.4,e,"#114677")}E(0,.02,0,30,.04,24,7437442);E(0,8.2,0,30,.4,24,lt);const dp=new tn({color:12779519,emissive:3202303});for(const n of[-1,1]){for(const t of[.45,6.85])E(n*14.12,t,0,.11,.105,23.8,nt).material=dp;E(0,5.91,n*12,17.8,.12,.48,nt).material=dp;for(let t=-16;t<16;t++)for(let e=0;e<2;e++)E((t+.5)*.54,.067,n*(10.65+e*.54),.54,.016,.54,(t+e)%2?Et:nt);for(const t of[-1,1]){for(let e=0;e<9;e++)E(n*9,.52+e*.57,t*12,.39,.2,.6,Et).rotation.z=n*.38;for(let e=-3;e<=3;e++)E(n*6+e*.54,.043,t*6,.048,.014,5.7,3753561);for(let e=0;e<5;e++)E(n*12,2.4+e*.52,t*12,4,.22,.52,2635591)}}for(const n of[-1,1]){be(15*n,0,.4,24,8,lt),E(14.75*n,1.4,0,.12,.55,24,se),A1(Nt,14.12*n,5.25,0,8.75,-n*W/2);for(let t=-10;t<=10;t+=5)E(14.5*n,4,t,.6,8,.5,5595507),E(0,7.8,t,30,.45,.4,Et),E(n*6,7.5,t,8,.13,.38,16777214).material.emissive.setHex(nt);for(const t of[-1,1]){be(t*12,n*12,6,.45,8,lt),E(t*9,3,n*12,.35,6,.55,se);for(const e of[-2.4,2.4])E(t*6+e,.055,n*6,.12,.025,6,nt);E(t*6,.06,n*3,4.9,.025,.16,se)}E(0,7,n*12,18,2,.5,lt);for(const t of[-1,1])Xt(Nt,n>0?"02   /   OFFROAD":"01   /   CITY",0,6.94,n*12+t*.28,10,1.78,t>0?0:W)}function Ve(n){const t=i=>n===Nt&&i.material instanceof tn&&i.material.userData.finish&&!i.material.transparent&&!i.material.emissive.getHex()&&i.material.side===ps&&i.material.roughness===.72,e=new Map;for(const i of n.children)if(i instanceof ue&&!i.material.map){const s=i.geometry===eh?80:200,r=n===Nt?[Math.floor(i.position.x/s),Math.floor(i.position.z/s)].join("/"):"",o=i.geometry.uuid+(t(i)?"tint":i.material.uuid)+r;e.has(o)||e.set(o,[]),e.get(o).push(i)}for(const i of e.values()){if(i.length<2)continue;const s=i[0].material,r=t(i[0]),o=r?s.clone():s;r&&(o.color.setHex(16777215),o.onBeforeCompile=s.onBeforeCompile);const a=new Ai(i[0].geometry,o,i.length);i.forEach((c,l)=>{c.updateMatrix(),a.setMatrixAt(l,c.matrix),r&&a.setColorAt(l,c.material.color),n.remove(c)}),a.castShadow=a.receiveShadow=!0,n.add(a)}}const Xe=9982512,Vs=16113578;E(38,.018,-2,28,.035,21,12884325);be(38,-12,24,.4,4,Xe);for(const n of[26,32,38,44,50]){be(n,-8,.22,8,1.54,Xe);for(const t of[-12,-4])be(n,t,.35,.35,4.2,Vs);for(const t of[.4,1.4])E(n,t,-8,.27,.12,8,Vs)}for(const n of[-1,1])E(38,4.88,-8+n*2.35,25,.24,5.25,7942953).rotation.x=n*.37,E(38,4,-8+n*4.8,25,.24,.25,Vs);Xt(Nt,"REITSTALL",38,5.18,-3,6,1.18);for(const[n,t]of["PFERD","EINHORN","PEGASUS","ALIHORN"].entries()){const e=29+n*6;Xt(Nt,t,e,3.55,-3.6,3.7,.76);for(const i of[-1,1])E(e+i*2.13,.36,-5,1.1,.72,1.4,15051846),E(e+i*2.13,.375,-5,.14,.76,1.42,Xe)}function hr(n,t,e=0){return Math.abs(n-120)<14.2+e&&Math.abs(t-529)<15+e||Math.abs(n+350)<9+e&&Math.abs(t+254)<7+e?!0:Math.abs(n+417)<12+e&&[-217,-245,-273].some(i=>Math.abs(t-i)<11+e)||Math.abs(n+275)<1+e&&Math.abs(t+270)<8+e||Math.abs(n-83)<7.5+e&&Math.abs(t+170)<9.5+e||Math.abs(n+33)<7.5+e&&Math.abs(t+210)<9.5+e||Math.abs(n)<15+e&&Math.abs(t)<12+e||n>50-e&&n<72+e&&Math.abs(t)<6.4+e||Math.abs(n-38)<12.6+e&&Math.abs(t+8)<5+e}function Oy(){E(25,.015,-50,34,.028,24,5858378),be(22,-50,12.9,8.2,3.83,15985631);for(let s=1;s<20;s++)E(22,s*.19,-50+4.106,12.9,.012,.014,12828083);for(const s of[-1,1]){for(let r=0;r<20;r++)E(22,3.85+.165*r,-50,12.88,.17,8.2-r*.41,15985631);E(22,5.38,-50+s*2.18,13.55,.18,5.59,3289652).rotation.x=s*.65;for(let r=0;r<37;r++)E(22-6.55+r*.363,5.46,-50+s*2.18,.052,.09,5.61,4670530).rotation.x=s*.65}On.push([22,-50,6.65,4.35,8.4]),E(22-3.6,7.14,-51,.78,1.42,.8,3289652),E(22-3.6,7.9,-51,.96,.15,.98,Et);for(const[s,r]of[[-4.28,2.42],[2.42,.83],[4.37,.92]])E(22+s,1.95,-50+4.16,r+.22,1.84,.16,Et),E(22+s,1.95,-50+4.25,r,1.64,.055,12211485),E(22+s,1.95,-50+4.3,.09,1.69,.06,3289652),E(22+s,2.1,-50+4.3,r,.08,.06,3289652),E(22+s,1,-50+4.3,r+.35,.1,.4,nt);E(22-.9,1.4,-50+4.22,2.48,2.76,.22,Et),E(22-.52,1.28,-50+4.36,1.02,2.53,.1,3488830),E(22-.52,1.77,-50+4.44,.78,1.25,.04,Je);for(let s=0;s<3;s++)E(22-.9,.08+s*.12,-50+5.25-s*.34,3,.16+s*.24,.44,12566198);be(31,-50,5,8,3.1,15985631);for(let s=0;s<14;s++)E(31,.12+.193*s,-50+4.12,4.48,.174,.14,lt);E(31,3.14,-50,5.25,.15,8.5,3289652),Xt(Nt,"GRUSELHAUS ALBERSDORF",23,3.41,-50+4.39,9.2,1.03,0,"#561416");for(let s=0;s<8;s++){const r=16.2+s*2.23,o=-50+5.9+s%2*.48;E(r,.31,o,.74,.62,.7,se,pn),E(r,.65,o,.1,.18,.1,Xe);for(const a of[-1,1])E(r+a*.105,.38,o+.311,.09,.11,.08,Et).rotation.z=a*.48;E(r,.23,o+.312,.21,.05,.06,Et)}for(const s of[-1,1])Ms(25+s*14,-51)}Oy();E(-29,.025,-5,15,.05,15,lt);for(let n=0;n<48;n++){const t=n*W/24;E(-29+6*Math.cos(t),.067,-5+6*Math.sin(t),.3,.025,.78,nt).rotation.y=-t}for(const n of[-1,1])E(-29+n*1.6,.062,-5,.74,.025,5,16762165);E(-29,.063,-5,3.6,.026,.72,16762165);function pp(n,t,e,i=!1){const s=Math.ceil(e/3);for(let r=0;r<=s;r++){const o=e*(r/s-.5);E(n+(i?0:o),.7,t+(i?o:0),.18,1.4,.18,Xe)}for(const r of[.5,1.09])E(n,r,t,i?.12:e,.17,i?e:.12,Vs);On.push([n,t,i?.1:e/2,i?e/2:.1,1.5])}for(const[n,t,e,i]of[[38,31,26,32],[72,27,26,24],[72,58,26,24]]){const s=(e-8)/2;for(const r of[-1,1]){pp(n+r*e/2,t,i,!0);for(const o of[-1,1])pp(n+r*(s+8)/2,t+o*i/2,s)}if(n===38){E(n,.02,t,e,.04,i,15121283),Xt(Nt,"REITPLATZ",n+8,1.55,14.86,5,1,W);for(const r of[-1,1])for(let o=0;o<5;o++)E(n+r*8,.09,25+o*2,3,.14,.18,o%2?nt:se)}else{for(let r=0;r<4;r++)E(n+9,.39,t+r*1.4,1.5,.78,1.2,14656316);E(n-9,.31,t,1.36,.62,3.25,Xe),E(n-9,.64,t,1.16,.05,3,5548751)}}Xt(Nt,"TRUCKS  /  REITWEG",20,2,23,7,1.16,W);for(let n=32;n<121;n+=8)E(11,.7,n,.17,1.4,.17,Xe),E(11,1.18,n,.21,.22,.21,se);Xt(Nt,"JAGDHÜTTE",45,2,116,6,1.1,W/2);const eh=new zn(.5,1,12).toNonIndexed(),Hc=eh.attributes.position;for(let n=0;n<Hc.count;n++){const t=Hc.getX(n),e=Hc.getZ(n);if(Math.hypot(t,e)<.1)continue;const i=Math.round(Math.atan2(t,e)*6/W)%2;Hc.setXYZ(n,t*(i?1.12:.72),i?-.54:-.24,e*(i?1.12:.72))}eh.computeVertexNormals();for(let n=0;n<1780;n++){const t=55+Ae()*172,e=80+Ae()*450;if(t>102&&t<174&&e>510||nc(t,e)||ec(t,e)<7||e>222&&Math.abs(t-l0(e))<7||Math.hypot(t-88,e-122)<13||Math.abs(e-f0(t))<6||t<60&&e<107)continue;const i=5+Ae()*7;w1(t,e,i,2.55),be(t,e,.49,.5,i*.65,6305312),On.push([t,e,1.4,1.4,i+1]);for(let s=0;s<3;s++)E(t,i*(.42+.18*s),e,4.8-s,i*.52,4.8-s,(n%3?[1196851,2319165,4556104]:[1590337,2385753,5478245])[s],eh).rotation.y=n+s*.46}be(88,125,10,7,3.7,Xe);for(let n=0;n<16;n++)E(88,.13+n*.23,125,10.26,.19,7.22,n%2?7684136:8865316);for(const n of[-1,1])E(88,4.57,125+n*2.16,11.5,.27,5.04,3622707).rotation.x=n*.49,E(88+n*3,2,121.31,1.74,1.55,.24,Vs),E(88+n*3,2,121.16,1.52,1.31,.1,16756802),E(88+n*3,2,121.09,.1,1.32,.08,Xe),E(88+n*3,2,121.09,1.52,.1,.08,Xe);for(let n=0;n<12;n++)E(88,3.7+n*.16,125,10,.16,7-n*.56,Xe);On.push([88,125,5.7,4.5,6.5]);E(88,1.38,121.26,1.65,2.76,.22,4203545);E(88.56,1.26,121.12,.12,.12,.14,16764525);E(88,.09,120.66,3,.18,1.58,Xe);E(91.4,5.51,125,.78,2.17,.9,lt);Xt(Nt,"JAGDHÜTTE",88,3,121,4.2,.78,W,"#164937");Xt(Nt,"JAGDHÜTTE",45,2,116,6,1.1,-W/2);for(const[n,t]of[[45,116],[20,23]])E(n,1,t,.16,2,.16,Xe);function u0(n,t,e,i){const s=Qt(n,t);E(n,s+.51,t,i?.22:e,1.1,i?e:.22,lt),E(n,s+1.09,t,i?.28:e,.13,i?e:.28,se),E(n,s+.67,t,i?.3:1.55,.28,i?1.55:.3,nt)}for(const n of[Vn.west,Vn.east])for(let t=Vn.north;t<Vn.south;t+=5)u0(n===Vn.west&&t>=-413&&t<-128?-505:n,t+2.5,5,!0);for(const n of[Vn.north,Vn.south])for(let t=Vn.west;t<Vn.east;t+=5)u0(t+2.5,n,5,!1);for(const n of[-413,-128])for(let t=-505;t<Vn.west;t+=5)u0(t+2.5,n,5,!1);function nh(n,t,e,i=!1){for(let s=-e/2;s<=e/2;s+=2)E(n+(i?0:s),8.94,t+(i?s:0),.16,1.08,.16,lt);for(const s of[.3,1.06])E(n,8.4+s,t,i?.18:e,.16,i?e:.18,se)}nh(-15,-4.5,15,!0);nh(15,0,24,!0);nh(0,12,30);nh(0,-12,30);const _r=2280424,Ri=15157046,ih=1476477,sh=5.6,rh=9,d0=Math.atan(sh/rh);E(-5.5,13.83,0,19,.34,24,lt);for(const n of[-1,1]){E(9.5,13.83,n*8.25,11,.34,7.5,lt),n>0?E(n*14.8,14,0,.32,11.2,24,4216422):(E(-14.8,14,-4.5,.32,11.2,15,4216422),E(-14.8,16.8,7,.32,5.6,10,4216422));for(const t of[-11.8,-5,n>0?5:3,11.8])E(n*14.5,14,t,.52,11.2,.52,1780793);for(const t of[n>0?8.7:14,14.3,19.5])E(n*15,t,0,.25,.32,24,se);for(const t of[-7,0,7])for(const e of[-9,-2,9])(t||e!==-2)&&E(e,19.32,t,5,.09,.36,nt),(e<0||t!==0)&&E(e,13.57,t,5,.09,.36,nt);E(0,14.53,n*11.9,30,1.06,.22,lt),E(0,15.08,n*11.9,30,.1,.24,se),E(0,19.1,n*11.9,30,1,.42,lt),Xt(Nt,"02  /  SERVICE",0,19.1,n*12.14,10,1.22,n<0?W:0),Xt(Nt,"01  /  WASCHHALLE",0,13.33,n*12.14,10,1.22,n<0?W:0)}N1(-7.65,19.8,0);N1(7.65,19.8,0);for(const n of[-1,1])E(n*9.625,19.6,0,11.25,.4,24.5,lt),E(0,19.6,n*8.375,8,.4,7.75,lt),E(n*4,17.42,0,.14,.83,Math.hypot(9,5.8),se).rotation.x=-Math.atan2(5.8,9),E(n*4,20.23,0,.16,.86,9,lt),E(n*4,20.7,0,.2,.1,9,_r);E(0,16.71,0,8,.32,Math.hypot(9,5.8),5400188).rotation.x=-Math.atan2(5.8,9);E(0,20.25,-4.5,8,.9,.16,se);Xt(Nt,"↑  AUTO-SHOW",0,18.55,-4.68,7,1.1,W);for(let n=-3;n<=3;n+=2)for(const t of[-1,1])E(.65*t,16.94+n*5.8/9,n,1.6,.035,.23,16764980).rotation.set(-Math.atan2(5.8,9),t*.46,0);E(13.45,13.83,0,3.1,.34,9,lt);E(8,11.04,0,8,.32,Math.hypot(rh,sh),6518918).rotation.x=d0;for(const n of[4,12])E(n,11.2,0,.18,5.6,9,lt),E(n,11.9,0,.2,.22,Math.hypot(rh,sh),se).rotation.x=d0,E(n,14.56,0,.19,1.12,9,lt),E(n,15.15,0,.22,.11,9,se);E(8,14.55,4.5,8,1.1,.22,lt);Xt(Nt,"↑  SERVICE",8,13.35,4.74,7.5,1.2);Xt(Nt,"↓  WÄSCHE",8,18.3,-4.55,7,1,W);for(let n=-3;n<=3;n++)for(const t of[6.6,9.4])E(t,11.24-n*sh/rh,n,.25,.05,.79,nt).rotation.x=d0;Xt(Nt,"←  ZUM SERVICE",-7.5,11.38,11.65,7,1.12,W);Xt(Nt,"WERKSTATT  ←",8,16.75,-11.65,7,1.12);Xt(Nt,"ZUR AUSFAHRT  →",8,11.38,11.65,7,1.12,W);for(const n of[-7.5,8])for(const t of[-1,1])E(n+t*3,10.05,11.77,.12,3.3,.12,lt);for(const n of[-1,1])E(8+n*3,15.4,-11.77,.12,2.8,.12,lt);const O1=[],oo=new on(.5,.5,1,20);for(const n of[-1,1]){for(const e of[-3,3])E(-7.5+n*3.1,10.55,e,.46,4.3,.55,_r),E(-7.5,12.67,e,6.65,.45,.6,_r),Xt(Nt,"WASCHEN",-7.5,12.65,e+n*.34,5,.83,n<0?W:0,"#075266");E(-7.5+n*2.7,8.48,0,.15,.16,7,nt);const t=new ne;Yt.add(t),O1.push(t),t.position.set(-7.5+n*2.34,10.32,0);for(let e=0;e<14;e++){const i=-1.52+e*.235;D(t,0,i,0,1.42,.235,1.42,e%2?_r:1465506,oo);for(let s=0;s<6;s++){const r=s*W/3+e*.26;D(t,Math.sin(r)*.74,i,Math.cos(r)*.74,.22,.21,.38,e%3?5499133:nt).rotation.y=r}}Ve(t)}const pr=new ne;Yt.add(pr);pr.visible=!1;const B1=new Qa(.5,0),p0=new Ai(B1,new mn({color:15138047}),90),ml=new Ai(B1,new mn({color:4377343}),110);p0.frustumCulled=ml.frustumCulled=!1;pr.add(p0,ml);const Vc=new We;function By(n,t,e=!1){if(pr.visible=t,!!t){pr.rotation.y=e?W/2:0,e?pr.position.set(-350,-8.4,-261.5):pr.position.set(0,0,0),O1.forEach((i,s)=>i.rotation.y=(s?1:-1)*n*6);for(const i of[p0,ml]){for(let s=0;s<i.count;s++){const r=i===ml,o=(s*.618+n*(r?1.45:.66))%1,a=s%2?1:-1,c=s*19.7,l=.12+.14*Math.abs(Math.sin(c));Vc.position.set(-7.5+a*(r?2.65-o*1.5:1.91+.48*Math.sin(c)),r?12.32-3.85*o:8.6+.77*Math.sin(W*o),(r?2.88:3.26)*Math.cos(s*3.7)),Vc.scale.set(r?.067:l,r?.41:l,r?.067:l),Vc.updateMatrix(),i.setMatrixAt(s,Vc.matrix)}i.instanceMatrix.needsUpdate=!0}}}for(const n of[-1,1]){const t=-8+n*3.1;E(t,16,0,.52,4,.72,se),E(t,14.24,0,1,.48,1.22,lt),E(t,15.7,.39,.27,.54,.11,Et),E(t,15.79,.46,.12,.12,.06,5635970),E(-8+n*1.4,14.08,0,1.12,.16,6.4,15225386);for(let e=-3;e<=3;e++)E(-8+n*1.4,14.17,e,.92,.035,.16,3423044);E(-8,18.27,n*2.4,6.6,.94,.18,lt),Xt(Nt,"HEBEBÜHNE",-8,18.27,2.52*n,6,.84,n<0?W:0)}E(-13.65,14.75,0,1.5,1.5,10,Ri);E(-13.65,15.56,0,1.8,.16,10.4,12635090);E(-14.35,17,0,.18,2.55,10,1648691);for(let n=-4;n<=4;n++){for(let t=0;t<3;t++)E(-12.86,14.34+.42*t,n,.1,.1,.73,nt);E(-14.14,17,n,.14,1.35,.14,12045786),E(-14.14,16.37,n,.18,.54,.24,n%2?Ri:se),n%2?E(-14.11,17.64,n,.27,.27,.68,9742779):E(-14.11,17.65,n,.42,.42,.14,nt,new Un(.5,.15,5,10)).rotation.y=W/2}for(const n of[56,66]){const t=n===66,e=t?ih:2651821;E(n,.04,0,10,.08,12,t?12704726:11244405);for(const i of[-1,1]){be(n+i*4.8,0,.3,11.8,4.25,t?15789786:Xe),E(n,4.27,3*i,10.4,.28,6.28,9322800).rotation.x=i*.14,Xt(Nt,t?"TIERARZT":"PFLEGEPLATZ",n,3.54,i*6.32,7,.83,i<0?W:0,t?"#10665b":"#294e68"),E(n+i*3.95,.65,0,1.22,1.3,6.4,e),E(n+i*3.95,1.35,0,1.39,.14,6.6,Vs);for(let s=-2;s<=2;s++){E(n+i*3.29,.78,s,.07,.07,.68,nt);const r=n+i*3.94;D(Nt,r,1.65,s,.31,.48,.31,s%2?nt:e,oo),D(Nt,r,1.94,s,.18,.14,.18,s%2?e:nt,oo)}}if(t){for(const i of[-1,1])E(n+3.99,2.55,i*6,.42,1.56,.14,Ri),E(n+3.99,2.55,i*6,1.56,.42,.14,Ri);E(n-4.5,2.75,0,.21,1.7,2.9,Et);for(let i=0;i<13;i++)E(n-4.37,2.7+.26*Math.sin(i*1.7),-1.2+i*.2,.04,.08,.23,7864233).rotation.x=.93*Math.cos(i*1.7);for(let i=0;i<4;i++)D(Nt,n+3.92,1.56+i*.28,2.65,.59,.27,.59,nt,oo)}else{for(const i of[-1,1]){D(Nt,n+i*3.65,.44,4,.92,.88,.92,3235462,oo),D(Nt,n+i*3.65,.89,4,.83,.03,.83,5293564,oo);for(let s=0;s<4;s++){E(n+i*4.45,2.66,s-1.6,.17,1.05,.17,Vs),E(n+i*4.32,2.15,s-1.6,.33,.31,.71,se);for(let r=0;r<6;r++)E(n+i*4.05,2.1,s-1.9+r*.11,.29,.26,.055,5452840)}}for(let i=0;i<4;i++)E(n-3.9,1.51+i*.17,2.68,.88,.16,.68,i%2?nt:_r);D(Nt,n+4.43,2.6,3.83,1.3,1.3,.22,2538907,new Un(.5,.088,7,22)).rotation.y=W/2}}for(let n=0;n<90;n++){const t=105+Ae()*117,e=17+Ae()*58;nc(t,e)||Ms(t,e)}for(let n=0;n<4;n++){const t=29+n*6;E(t,4.5,-16,6.1,.3,7,7942953),be(t,-19,.3,.3,4.5,Xe),be(t-3,-16,.25,6,1.5,Xe)}be(-25,-331,28,14,7,2435622);E(-25,6,-322,29,.45,5,Et);for(let n=-14;n<=14;n++)E(-25+n,3.2,-323.9,.11,6.4,.21,4344384);for(const n of[-39,-28,-22,-11])E(n,3,-321,.5,6,.5,lt);Xt(Nt,"WKST   /   WÄCHTERKASTE",-25,5.25,-320,15,1.4,0,"#191f19");for(const[n,t]of[2,3,5,1,7,8,10].entries()){const e=-37+n*4,i=new g1().load("./"+t+".webp");i.colorSpace=dn;const s=new ue(new ii(3.35,3.35),new mn({map:i,transparent:!0}));s.position.set(e,2.52,-321.8),Nt.add(s),E(e,.52,-322,3.6,.98,2,lt),E(e,4.43,-322,3.2,.08,.28,nt)}for(const n of[-33,-17]){const t=new ue(new ii(10.7,4.4),new m1({color:12381439,transparent:!0,opacity:.13,depthWrite:!1}));t.position.set(n,2.3,-320.65),Nt.add(t)}On.push([-25,-322,14,1.5,7]);for(let n=0;n<750;n++){const t=234+Ae()*218,e=28+Ae()*408;if(ec(t,e)<8)continue;const i=Qt(t,e);if(i<29)Ms(t,e);else{const s=2+Ae()*7;E(t,i,e,s,s*1.35,s,6911610,pn).rotation.y=n,On.push([t,e,s*.38,s*.38,i+s*.7])}}function Xi(n,t,e="",i=0){const s=Qt(n,t);E(n,s+1,t,.2,2,.2,Xe),E(n,s+1.65,t,.24,.34,.24,nt),E(n,s+1.65,t,.25,.16,.25,Ri),e&&Xt(Nt,e,n,s+2.35,t,5.4,.95,i,"#154f44")}for(let n=65;n<350;n+=16)Xi(n,Oa(n)-4.5),Xi(n,Ql(n)+4.5);for(let n=249;n<532;n+=17)Xi(l0(n)+4.6,n);for(let n=-W/2;n<W/2;n+=.23){const t=(Oa(350)+235)/2;Xi(350+(240-t)*Math.cos(n),t+(240-t)*Math.sin(n))}Xi(98,Oa(98)+4.8,"BERGPASS ↑",-W/2);Xi(143,Ql(143)+5,"← SEE   •   STALL ↑",W/2);Xi(42,Ql(42)+5,"STALL →",W/2);Xi(151,244,"SEE ↑",W);Xi(420,175,"GIPFELWEG",W);for(let n=0;n<130;n++){const t=-208+Ae()*184,e=163+Ae()*357;vs(t,e)>15&&!th.some(([i,s,r,o])=>Math.hypot((t-i)/r,(e-s)/o)<1.4)&&Ms(t,e)}for(let n=0;n<400;n++){const t=Ae()*2*W,e=Hs(t)+8+Ae()*38,i=140+e*Math.sin(t),s=706+e*Math.cos(t);vs(i,s)<13||s>893||s<590&&Math.abs(i-140)<88||Ms(i,s)}for(const n of[3,11]){for(let t=-39;t<=-15;t+=3)E(t,(t+39)*.35+.53,n,.15,1.06,.15,lt);for(const t of[.3,1])E(-27,4.2+t,n,25.44,.15,.16,se).rotation.z=Math.atan(.35)}E(-27,4.04,7,25.44,.32,8,lt).rotation.z=Math.atan(.35);Xt(Nt,"WÄSCHE ↑",-38,5.7,7,7,1,-W/2);const oh=document.createElement("canvas");oh.width=2048;oh.height=320;const rn=oh.getContext("2d");rn.lineJoin="round";const m0=new Path2D("M 25 40 Q240 130 390 42 L2000 24 L1890 255 L455 302 Q300 302 68 189 L304 210 Q167 177 25 40 Z");rn.lineWidth=25;rn.strokeStyle="#13182f";rn.stroke(m0);rn.fillStyle="#ce2535";rn.fill(m0);rn.lineWidth=9;rn.strokeStyle="#ff9f20";rn.stroke(m0);rn.fillStyle="#ffbf23";rn.fill(new Path2D("M140 90 Q290 160 500 81 L390 153 L460 240 L188 154 L324 174Z"));rn.transform(1,-.018,-.22,1,0,0);rn.font="1000 193px Arial, sans-serif";rn.textAlign="center";const ic=rn.createLinearGradient(0,100,0,255);ic.addColorStop(0,"#fffde3");ic.addColorStop(.51,"#fff19c");ic.addColorStop(.52,"#ffbf1e");ic.addColorStop(1,"#ff832a");for(let n=12;n>=0;n-=3)rn.lineWidth=19,rn.strokeStyle="#351740",rn.strokeText("ULTIMATIVE GARAGE",1194,245+n,1420),rn.fillStyle=n?"#8b2c33":ic,rn.fillText("ULTIMATIVE GARAGE",1194,245+n,1420);const g0=new js(oh);g0.colorSpace=dn;g0.anisotropy=4;for(const n of[-1,1]){const t=new ue(new ii(29,4.35),new mn({map:g0,alphaTest:.35}));t.position.set(0,20.4,n*18.87),t.rotation.y=n>0?0:W,Nt.add(t),E(0,20.4,n*18.4,22,2.3,.46,lt)}On.push([-75,-198.5,1.2,2.4,3],...Array.from({length:6},(n,t)=>[451,-441+t*12,2.4,1.15,1.4]),[448,-429,.7,1.4,3],[455,-411,.55,36,5]);for(const n of[-1,1]){E(0,19.6,n*13.7,30.5,.4,2.9,lt);for(const[t,e]of[[13.52,20.25],[16.65,22.7]])E(0,(e+19.36)/2,n*t,23,e-19.36,3.2,Et),E(0,e-.09,n*(t-1.62),23,.15,.06,_r);E(n*13.34,20,0,4,.45,24,Et),E(n*11.32,20.12,0,.06,.18,24,se)}const el=16205736,qi=2549471;for(const[n,t,e,i,s]of F1){be(n,t,27,15,s,i),yu(n,t,s,13.5,7.5);for(let r=8;r<s;r+=3)E(n,r,t,27.34,1.84,15.4,Je),E(n,r+.96,t,27.6,.15,15.55,n===-25?qi:nt);for(let r=-1;r<=1;r++){E(n+r*8,2.72,t+7.61,7.36,5.44,.18,lt);for(let o=0;o<5;o++)E(n+r*8,.68+o,t+7.73,6.87,.78,.12,r===0?Je:7506074)}if(Xt(Nt,e,n,6.5,t+7.95,21,1.96),i===el)for(const r of[-1,1])E(n+8*r,3,t+7.93,2.3,3.8,.26,el),E(n+8*r,4,t+7.93,4.1,1.3,.28,el)}for(const n of[-1,1]){const t=new Ja(Array.from({length:42},(e,i)=>new I(-25+n*(10+2*Math.cos(i*.52)),6+i,-400+1.2*Math.sin(i*.52))));Yt.add(new ue(new Zl(t,92,.64,9),new tn({color:qi,emissive:549988}))),E(-25+6*n,47,-410,.32,10,.32,lt),E(-25+6*n,52,-410,2,2,2,qi,pn)}const gl=new ne;Yt.add(gl);const ky=new si(.5,16,12);function Be(n,t,e,i,s,r,o,a){return D(n,t,e,i,s,r,o,a,ky)}function Er(n,t,e,i=gl){const s=new ne;return i.add(s),s.position.set(n,t,e),s}const bi=Er(-25,48,-406);bi.rotation.x=.32;Be(bi,0,0,0,10,10,8,16759938);Be(bi,0,-1,4,2,1.45,1.36,16291673);Be(bi,0,-2.16,3.55,3.55,1.12,.51,Et);Be(bi,0,-2,3.78,2.77,.5,.21,nt);D(bi,0,.62,3.8,2,.61,.8,lt);const li=Er(-25,18,-400),_a=4404577,va=9532308;Be(li,0,0,0,4.2,4.6,2.6,_a);Be(li,0,-.17,1,3.1,3.1,1.2,va);Be(li,0,1.85,.54,3.18,3.25,2.64,_a);Be(li,0,1.42,1.82,2.33,1.43,1.14,va);const k1=[],Ba=Er(-32,18,-400);Be(Ba,0,-.62,0,3.25,3,2.7,16021526);Be(Ba,0,.69,.28,2.4,2.34,2.6,16758072);const H1=[],V1=Er(-18,20,-400),G1=Array.from({length:23},(n,t)=>{const e=Er(0,-t*.49,0,V1),i=t===0?2.36:1.55-t*.058;return Be(e,0,0,0,i,t===0?2.12:.96,i,t%4?1292930:12184888),e});for(const n of[-1,1]){const t=n*2.15;Be(bi,t,.65,3.66,4.72,4.32,1.57,lt),Be(bi,t,.65,4.15,3.92,3.47,1.04,qi),Be(bi,t-.55,1.38,4.59,1.46,.56,.25,nt).rotation.z=.62;for(let i=0;i<5;i++)D(bi,n*(.66+i*1.14),4.31-i*.49,0,2.7,6,3.7,nt,new zn(.5,1,7)).rotation.z=-n*(.11+.28*i);Be(li,n*1.5,2,.49,.79,.93,.6,va),Be(li,n*.62,2.32,1.71,.76,.72,.44,nt),Be(li,n*.56,2.31,1.91,.37,.45,.18,Et),Be(li,n*.33,1.53,2.35,.27,.19,.12,Et),Be(li,n*.96,-2,0,1.48,1.88,1.68,_a),Be(li,n*1.13,-2.83,.21,1.55,.88,1.52,va);const e=Er(n*1.45,.78,0,li);k1.push(e),Be(e,n*.66,.63,0,1.96,2.76,1.83,_a).rotation.z=-n*.59,Be(e,n*1.32,2.04,-.35,1.42,2.26,1.53,_a),Be(e,n*1.32,3.35,-.65,1.45,1.48,1.39,va);for(const i of[Ba,G1[0]])Be(i,n*.54,.53,1.16,.94,1,.65,nt),Be(i,n*.51,.51,1.46,.45,.53,.27,Et);for(let i=0;i<4;i++){const s=Er(n,1-i*.77,0,Ba);H1.push(s),D(s,n*.74,.33,0,1.72,.28,.31,Et).rotation.z=n*.42,D(s,n*1.82,.31,-.18,1.19,.28,.35,16683564).rotation.z=-n*.57}}Ve(bi);function Hy(n,t){gl.visible=Math.hypot(t.x+25,t.z+410)<230,gl.visible&&(Ba.position.y=24+11*Math.sin(n*.38),H1.forEach((e,i)=>e.rotation.z=.31*Math.sin(n*5+i*2)),li.position.y=24+12*Math.sin(n*.29+2)+.18*Math.cos(6*n),k1.forEach((e,i)=>e.rotation.z=(i?1:-1)*.48+.65*Math.sin(3*n)),V1.position.y=30+9*Math.sin(n*.37+4),G1.forEach((e,i)=>{e.position.x=1.08*Math.sin(2.4*n-i*.38),e.rotation.z=-.52*Math.cos(2.4*n-i*.38)}))}for(const[n,t]of ko){E(n,.008,t,34,.016,24,6581882);for(const e of[-1,1]){Ms(n+e*13,t-8);for(let i=0;i<4;i++)E(n+e*(6+i*3),.028,t+5,.12,.02,6,nt)}be(n,t,8,4,3.65,16754233),E(n,2,t+2.06,6.9,2.5,.18,lt),E(n,1.24,t+2.45,7.6,.24,1.2,nt);for(let e=-4;e<=4;e++)E(n+e,3.52,t+1.5,1,.29,3.6,e%2?Ri:nt).rotation.x=.15;Xt(Nt,"POMMES • BURGER",n,4.26,t+2,8,1.21);for(let e=-2;e<=2;e++)E(n+e,1.56,t+2.42,.51,.36,.53,16765532,pn),E(n+e,1.57,t+2.42,.54,.11,.58,Ri)}function W1(n,t){E(n,1.18,t,.61,.8,.42,ih),E(n,1.85,t,.52,.56,.52,16760195),E(n,2.16,t,.63,.16,.71,Ri);for(const e of[-1,1])E(n+.13*e,1.88,t+.27,.06,.07,.05,Et),E(n+.36*e,1.28,t+.18,.19,.53,.2,16760195)}ko.forEach(([n,t])=>W1(n,t+2.08));const ka=new ne;Yt.add(ka);const X1=new m1({color:4775679,transparent:!0,opacity:.18,depthWrite:!1,side:In}),q1=[],Su=new tn({color:12582911,emissive:1424343}),Vy=new on(.29,.5,1,6);for(const n of[-1,1]){be(120+n*4.5,529,.15,30,7,2126491).material=X1,be(120+n*14,529,.36,30,10,802907),E(120+n*9.25,.12,529,9.4,.24,30,13741686);for(let t=0;t<40;t++){const e=120+n*(5.6+Ae()*7),i=515+Ae()*28,s=.68+Ae()*1.34,r=Ae()-.5;E(e,.42,i,1.9,1,1.52,3764588,pn);const o=[3196840,11987814,16742763,13461999][t%4];for(const a of[-1,0,1]){const c=E(e+a*.26,.74+s*.36,i+a*.12,.24,a?s*.68:s,.23,o,Vy);c.rotation.z=r-a*.42}}for(let t=0;t<=10;t++)E(120+n*4.5,3.5,514+t*3,.22,7,.25,lt),E(120+n*4.35,3.5,514+t*3,.065,7,.09,qi).material=Su;for(const t of[.24,6.83])E(120+n*4.32,t,529,.14,.12,30,qi).material=Su;E(120+n*3.82,.076,529,.22,.025,30,16760384)}for(const n of[514,544]){for(const e of[-1,1])be(120+e*9.25,n,9.5,.28,10,1141897);E(120,8.5,n,9,3,.34,lt);const t=n===514?-1:1;Xt(Nt,"AQUARIUM",120,8.35,n+t*.25,16,2.1,t<0?W:0);for(const e of[-1,1]){for(let i=0;i<4;i++)E(120+e*(6+i*2.1),3.6,n+t*.2,1.76,5.7,.1,1414825);E(120+e*9.2,6.75,n+t*.24,9.4,.13,.14,qi).material=Su}}E(120,10,529,28.5,.3,30.5,1197672);E(120,7,529,9,.1,30,qi).material=X1;for(let n=0;n<10;n++)E(120,6.94,514+n*3,9,.12,.19,lt),E(120,.02,515.5+n*3,8.98,.08,2.965,n%2?7510950:8039096);for(let n=0;n<80;n++){const t=new ne,e=[se,qi,el,16772198,6396412][n%5];if(ka.add(t),q1.push(t),n%7===0){D(t,0,0,0,.92,.6,.92,e,new si(.5,12,8,0,2*W,0,W/2));for(let i=-2;i<=2;i++)D(t,i*.14,-.38,0,.045,.84,.06,e)}else{D(t,0,0,0,.37,.52,1.09,e,pn),D(t,0,0,-.52,.16,.54,.38,e,pn);for(const i of[-1,1])D(t,i*.12,.07,.29,.098,.1,.1,Et,pn)}Ve(t)}const xl=new Ai(new si(.055,6,4),new mn({color:12779519}),110);ka.add(xl);xl.frustumCulled=!1;const Gy=new pe;function Y1(n,t){if(Hy(n,t),jy(n,t),ka.visible=Math.hypot(t.x-120,t.z-529)<95,!!ka.visible){q1.forEach((e,i)=>{const s=n*(.26+i%4*.048)+i*2.39,r=i%6===1;e.position.set(r?10*Math.sin(s):(i%2?1:-1)*(9+3.2*Math.cos(s)),r?8.67:3.75+1.33*Math.sin(i+n*.64),r?10*Math.cos(s):13*Math.sin(s)),e.position.x+=120,e.position.z+=529,e.rotation.y=r?s+W/2:Math.atan2((i%2?-1:1)*3.2*Math.sin(s),13*Math.cos(s)),i%7===0&&(e.scale.y=.94+.15*Math.sin(n*3+i))});for(let e=0;e<110;e++)xl.setMatrixAt(e,Gy.makeTranslation(120+(e%2?1:-1)*(5.18+e%8),.55+(n*.92+e*.29)%6.68,515+e*13%28));xl.instanceMatrix.needsUpdate=!0}}for(const n of[-1,1]){be(146+n*5,529,.25,9,4.5,Xe),be(146+n*3.6,533.5,2.8,.28,4.5,Xe);for(let t=0;t<3;t++){E(146+n*4.5,1+t,529,1,.16,6,Vs);for(let e=0;e<5;e++)E(146+n*4.4,1.36+t,527+e,.56,.55,.48,e%2?se:ih)}}be(146,524.5,10,.3,4.5,Xe);E(146,4.6,529,11,.4,10,ih);be(146,527.8,5,1.2,1.26,Xe);W1(146,526.8);Xt(Nt,"SEE-SHOP",146,3.74,533.8,8,1.32);for(const n of[-1,1])for(let t=546;t<=565;t+=4)E(140+n*1.93,.44,t,.25,.9,.25,Xe);for(let n=0;n<44;n++)E(140,.21,544+n*.49,4,.28,.46,n%2?11036224:12815451);for(const n of[545,563])E(138,1,n,1.1,1.1,.22,se,new Un(.45,.095,8,20));Xi(143,545,"BOOT ↑",W);for(let n=0;n<6;n++){const t=153+n*8,e=538+n*1.1;E(t,1.28,e,.12,2.56,.12,Xe),E(t,2.64,e,4.4,1.12,4.4,n%2?se:_r,new zn(.5,1,10)),E(t,.08,e+2,1.5,.1,3,n%2?nt:16756797)}const x0=new tn({color:6698781,roughness:.19,metalness:.18}),Z1={value:0};function Wy(n){Z1.value=n}x0.onBeforeCompile=n=>{n.uniforms.mudTime=Z1,n.vertexShader=`varying vec2 clay;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
clay=position.xz;`),n.fragmentShader=`varying vec2 clay; uniform float mudTime;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float drift=sin(clay.x*2.7+sin(clay.y*2.2)+mudTime*.65);
 float streak=sin(clay.y*13.+drift+mudTime)+sin(clay.y*8.-clay.x*2.-mudTime*.7);
 float shine=smoothstep(1.69,2.,streak);
 diffuseColor.rgb*=.88+.12*drift+.08*streak;
 diffuseColor.rgb+=vec3(.18,.13,.09)*shine;`)};const Xy=new tn({color:4269849,roughness:.73}),$1=new tn({color:3575196,roughness:.18,metalness:.29});$1.onBeforeCompile=x0.onBeforeCompile;for(const[n,t,e,i]of C1)for(const[s,r]of[[1.14,Xy],[1,R1(n,t)?$1:x0]]){const o=new i0(1e-4,s,48,9).rotateX(-W/2),a=o.attributes.position;for(let l=0;l<a.count;l++){const h=a.getX(l),f=a.getZ(l),d=pl(Math.atan2(f,h),n),u=n+e*d*h,g=t+i*d*f;a.setXYZ(l,u,h0(u,g)+(s===1?.06:.018),g)}o.computeVertexNormals();const c=new ue(o,r);c.receiveShadow=!0,Yt.add(c)}function qy(n,t,e){if(br(n,t)>.02)return;const i=.42+1.04*Ae(),s=i*(.48+.38*Ae()),r=E(n,Qt(n,t)-.06,t,i*2,s*2.2,i*1.78,[7954763,6575953,9797997,5786690][e%4],pn);r.rotation.y=e*1.82,Jl.push([n,t,.35*i,.32*i,s,1,0])}for(let n=0;n<236;n++){const[t,e]=gs.route(n*gs.lap/236,6*Math.sin(n*2.14));Math.abs(t)<8&&e<82||qy(t,e,n)}for(const[n,t]of[[-9,-6],[0,-10],[9,-6],[-10,4],[10,4]])On.push([13+n,316+t,1.84,1.84,3.25]);On.push([13,316,1.35,1.35,2],[18,315,1,.6,1.5],[8,314,.5,.5,1.3]);for(const[n,t,e,i]of th){for(let s=0;s<20;s++){const r=s*2.4,o=pl(r,n)*1.13,a=n+e*o*Math.cos(r),c=t+i*o*Math.sin(r);E(a,.07,c,.47,.29,.45,7427653,pn);for(let l=-1;l<=1;l++)E(a+l*.12,.3,c-.22,.056,.67+.22*Math.sin(s),.068,7504179).rotation.z=l*.34}for(const s of[-1,1])for(let r=0;r<22;r++){const o=t-i-12+r*.8,a=n+s*1.35+1.6*Math.sin(r*.14);br(a,o)>.04||(E(a,h0(a,o)+.058,o,.54,.04,.91,r%3?5716004:7357996).rotation.y=.26*Math.cos(r*.14))}}const Yy=(n,t)=>n>248&&n<408&&t<-100&&t>-600&&!(n>380&&t>-418&&t<-295)&&Io.samples.every(e=>(e.x-n)**2+(e.z-t)**2>21**2),Zy=new Un(.44,.16,6,12).rotateX(W/2);for(let n=0;n<260;n++){const t=247+Ae()*164,e=-600+Ae()*498;if(Yy(t,e))if(n%4===0)Ms(t,e);else if(n%11===0){for(let i=0;i<6;i++)for(let s=0;s<3;s++)E(t+i-2.5,.18+.33*s,e,1,1,1,i%2?Et:Ri,Zy);E(t,3,e,.1,6,.1,nt),E(t+1.3,5.2,e,2.6,1.3,.12,Ri),E(t+1.6,1,e+1,.63,.94,.46,se),E(t+1.6,1.7,e+1,.52,.52,.52,nt,pn);for(const i of[-1,1])E(t+1.6+i*.17,.32,e+1,.2,.65,.26,lt)}else for(let i=0;i<15;i++){const s=t+Ae()*5-2.5,r=e+Ae()*4-2;E(s,.26,r,.08,.51,.08,3564080),E(s,.57,r,.33,.32,.32,[nt,16763443,15355252][i%3],pn)}}for(const[n,t,e,i,s]of[[400,-355,6,44,12],[235,-384,4,16,9],[235,-174,4,16,9],[331,-623,22,4,11]])On.push([n,t,e,i,s]);E(-373,-.12,-270.5,266,.24,285,8557652);E(-240,.022,-270,80,.035,18,4345430);for(const n of[-1,1])E(-240,.054,-270+n*8,80,.018,.17,nt);for(let n=-208;n>=-265;n-=8)E(n,.055,-270,4,.02,.22,nt);function $y(){const n=Nt.children.length,t=5334343,e=2635577,i=9542031,s=16762169;E(0,.01,-100,210,.02,200,7504209),E(0,.027,-48,18,.024,168,4345430),E(-25,.028,-73,82,.03,115,7963016),E(17,.028,-62,80,.031,46,7963016);const r=(h,f,d,u,g)=>On.push([f-275,-270-h,u/2,d/2,g]);function o(h,f,d,u=!1){r(h,f,u?.36:d,u?d:.36,3.8);const g=Math.ceil(d/5);for(let x=0;x<=g;x++){const p=d*(x/g-.5);E(h+(u?0:p),1.85,f+(u?p:0),.21,3.7,.21,e)}for(let x=0;x<10;x++)E(h,.31+x*.36,f,u?.09:d,x===0?.58:.063,u?d:.09,x===0?i:e);for(let x=0;x<d;x++)E(h+(u?0:x-d/2),1.9,f+(u?x-d/2:0),.045,3.1,.045,e)}o(0,-200,210);for(const h of[-1,1]){o(h*105,-100,200,!0),o(h*56.5,0,97),r(h*8,0,1,1,8),E(h*8,4,0,1,8,1,t);for(let f=0;f<4;f++)E(h*8,1+f*.7,0,1.04,.34,1.04,s);E(h*8,8.35,0,.48,.6,.48,se),E(h*6,.06,-17,.16,.03,52,s)}E(0,7.36,0,17,2,1.15,e),Xt(Nt,"MILITÄRBASIS",0,7.36,.63,15,1.95,0,"#354830"),Xt(Nt,"AUSFAHRT",0,7.36,-.63,14,1.9,W),E(-14,.48,-7,6,.96,6,i),E(-14,1.95,-9.88,6,2.4,.22,t),E(-16.88,1.95,-7,.22,2.4,6,t);for(const h of[-1,1])E(-14+h*2.88,2,-4.14,.24,2.4,.24,e),E(-11.1,2,-7+h*2.88,.24,2.4,.24,e);E(-11.15,1,-7,.63,.1,6,e),E(-14,1,-4.1,6,.1,.63,e),E(-12.4,1.05,-5.7,2.6,.1,1.34,Xe),E(-12.8,1.38,-5.42,.72,.56,.11,e),E(-12.8,1.38,-5.485,.66,.48,.035,6863580),E(-12,.83,-6.84,.77,.25,.83,e),E(-12,1.2,-7.2,.77,1,.18,e),Xt(Nt,"WACHE",-10.44,3.28,-7,4.6,.88,W/2,"#243631"),Xt(Nt,"WACHE",-14,3.28,-3.44,4.6,.88,0,"#243631"),E(-14,3.4,-7,7,.4,7,t),r(-14,-7,6,6,3.6),E(12,5,-5,.15,10,.15,nt),[Et,14231845,s].forEach((h,f)=>E(14,9.5-f*.8,-5,4,.8,.09,h));for(const[h,f]of[-53,-25,3].entries()){for(const u of[-1,1]){E(f+u*11,4,-142,.7,8,24,t),r(f+u*11,-142,.7,24,8),E(f+u*5.7,9,-142,11.9,.45,25,e).rotation.z=-u*.18;for(let g=0;g<7;g++)E(f+u*11,4,-153+g*3.7,1,8,.35,e);E(f+u*10,3.7,-130,1.7,7.4,.5,i)}E(f,4,-154,22,8,.65,t),r(f,-154,22,.65,8),E(f,7.6,-130,22,1.25,.7,t),E(f,.035,-142,22,.025,24,i),Xt(Nt,"HALLE 0"+(h+1),f,7.6,-142+12.39,8,1.22);for(let u=0;u<5;u++)E(f,6.85,-151+u*4,7,.12,.4,nt)}for(const[h,f]of[-32,-75,-118].entries()){const d=new on(1,1,1,18,1,!1,0,W).rotateZ(W/2);E(-86,0,f,21,9,9,t,d),E(-86,2,f,19,4,16,i),r(-86,f,21,18,9),E(-75.48,2.2,f,.36,4.4,8,e);for(let u=0;u<6;u++)E(-75.24,.52+u*.64,f,.16,.08,7.9,lt);Xt(Nt,"B 0"+(h+1),-75.1,3.1,f,4,1.2,W/2)}for(const h of[-39,-27,-15]){for(const f of[-1,1])E(h+f*4,.065,-31,.16,.03,11,nt);E(h,.065,-36.5,8,.03,.16,nt);for(let f=0;f<6;f++)E(h-2.5+f,.18,-35.6,1,.28,.44,f%2?s:e)}for(const h of[-53,-25,3]){for(let f=0;f<6;f++)E(h,.067,-126+f*5,.18,.025,3,s);for(const f of[-1,1])E(h+f*8,.067,-130,1.3,.025,21,s)}for(const h of[-54,-92])for(let f=0;f<5;f++){const d=-62+f*2.35;r(d,h,2.25,5,2.24),E(d,1.13,h,2.25,2.2,5,f%2?t:10851431);for(const u of[-1,1])E(d+u*.91,1.13,h,.13,2.25,5.1,e)}for(const[h,f]of[[-16,!0],[-40,!1]]){const u=f?2807295:s;E(h,.055,-75,16,.035,20,4476754);for(const g of[-1,1]){E(h+g*4.4,.083,-75,.19,.02,20,u);for(const x of[-1,1]){E(h+g*7,3,-75+x*9,.34,6,.34,e),r(h+g*7,-75+x*9,.34,.34,6);for(let p=0;p<4;p++)E(h+g*7,.5+p*.55,-75+x*9,.37,.24,.37,u)}if(E(h,5.75,-75+g*9,14.4,1.42,.3,e),Xt(Nt,f?"WASCHZELT":"REPARATUR",h,5.75,-75+g*9.18,11,1.34,g<0?W:0,f?"#135474":"#744314"),E(h,4.97,-75+g*9,12,.1,.28,u),f){E(h+g*7,2.95,-75,.15,5.9,18,t),r(h+g*7,-75,.35,18,6),E(h+g*3.6,7,-75,7.65,.2,19,t).rotation.z=-g*.29;for(let p=-2;p<=2;p++)E(h+g*3.6,7.1,-75+p*4.55,7.66,.14,.16,3557165).rotation.z=-g*.29;E(h+g*2.7,4.58,-75,.17,.19,7,lt);for(let p=-3;p<=3;p++)E(h+g*2.7,4.39,-75+p,.29,.26,.23,u);E(h+g*3.9,.095,-75,.5,.04,13,Et);for(let p=-15;p<=15;p++)E(h+g*3.9,.122,-75+p*.4,.5,.03,.12,lt);E(h+g*5.96,1.5,-78,1.65,3,2.8,2716815),r(h+g*5.96,-78,1.65,2.8,3);for(const p of[.36,2.6])E(h+g*5.96,p,-78,1.69,.2,2.86,lt);const x=new Un(.8,.087,6,24).rotateY(W/2);for(let p=0;p<4;p++)E(h+g*(6.38-.16*p),1.6,-72,1,1,1,1481683,x);E(h+g*5.8,1.58,-75+3.83,.16,1.68,.16,1481683),E(h+g*5.8,2.58,-75+3.8,.26,.7,.25,Et).rotation.x=.25,E(h+g*5.8,2.92,-75+3.92,.21,.23,.22,s)}else{E(h+g*5.6,2,-75,.68,4,.72,se),E(h+g*4.8,.19,-75,2.3,.28,.8,lt),r(h+g*5.6,-75,.7,.8,4),E(h+g*1.53,.1,-75,1.15,.06,8,lt);for(let x=-4;x<=4;x++)E(h+g*1.53,.14,-75+x,1,.04,.16,s);E(h+g*6.45,.88,-71,1.6,1.76,4,11875625),r(h+g*6.45,-71,1.6,4,3.8);for(let x=0;x<4;x++)E(h+g*5.62,.38+x*.36,-71,.08,.08,3.5,nt);E(h+g*6.45,1.82,-71,1.8,.15,4.2,lt),E(h+g*7,2.9,-71,.2,2.15,4,e);for(let x=0;x<4;x++){const p=-72.3+x*.86;if(E(h+g*6.8,2.85,p,.14,1.04,.12,nt),x<2)for(const m of[-1,1])E(h+g*6.8,3.42,p+m*.15,.15,.38,.14,nt).rotation.x=m*.52;else x===2?E(h+g*6.8,3.43,p,.22,.28,.67,i):E(h+g*6.8,2.47,p,.24,.57,.24,se)}for(let x=0;x<3;x++)E(h+g*6.25,.33+x*.64,-79,1,1,1,Et,new Un(.87,.31,7,20).rotateX(W/2));r(h+g*6.25,-79,2.3,2.3,2)}}}for(const[h,f,d]of[[0,0,3.5],[-2,3,1.6],[2,-3,1.9]])E(-16+h,.088,-75+f,d,.015,d*.74,4231086,new on(1,1,1,24));const a=new on(10,10,.055,48);E(30,0,-61,1,2,1,e,a),E(30,.09,-61,1,1,1,s,new Un(8.7,.19,5,64).rotateX(W/2));for(const h of[-1,1]){E(30+h*2.7,.084,-61,1.3,.04,10,nt),E(72+h*12,.068,-100,.23,.04,174,nt);for(let f=0;f<18;f++)E(72+h*14,.24,-185+f*10,.42,.46,.42,qi);for(let f=-4;f<=4;f++)E(72+f*2.4,.064,-100+h*80,1.24,.04,10,nt)}E(30,.084,-61,6,.04,1.36,nt),E(72,.025,-100,27,.05,178,3752529);for(let h=0;h<15;h++)E(72,.066,-170+10*h,.48,.03,5,nt);E(33,7,-118,7,14,7,i),E(33,14,-118,11,1,11,t),E(33,16,-118,9,3,9,Je),E(33,18,-118,11,1,11,e),E(33,20,-118,.3,5,.3,nt),E(33,22.7,-118,.65,.65,.65,Ri),r(33,-118,10,10,23);const c=new Ir().setFromAxisAngle(new I(0,1,0),W/2),l=new I(-275,0,-270);for(const h of Nt.children.slice(n))h.position.applyQuaternion(c).add(l),h.quaternion.premultiply(c)}$y();Ve(Nt);const jy=Ey(Yt),Ky=wy(Nt,Qt,nc);function j1(n){const t=new Map;for(const e of n){const[i,s,r,o]=e;for(let a=Math.floor((i-r-6)/16);a<=Math.floor((i+r+6)/16);a++)for(let c=Math.floor((s-o-6)/16);c<=Math.floor((s+o+6)/16);c++){const l=a*256+c;t.has(l)||t.set(l,[]),t.get(l).push(e)}}return(e,i)=>t.get(Math.floor(e/16)*256+Math.floor(i/16))||[]}const Jy=j1(On),K1=j1(Jl),J1=new Ju(1,512).rotateX(-Math.PI/2),Gc=J1.attributes.position;for(let n=1;n<Gc.count;n++){const t=Gc.getX(n),e=Gc.getZ(n),i=Hs(Math.atan2(t,e));Gc.setXYZ(n,t*i,0,e*i)}const _0=new ue(J1,new ms({uniforms:{time:{value:0}},vertexShader:`varying vec2 p;varying float radius;varying vec3 eye;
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
 }`}));_0.position.set(ls.x,.12,ls.z);Yt.add(_0);const Fn=new ne;Yt.add(Fn);const wn=new ne;Fn.add(wn);const v0=16732701,ah=1060424,go=16775132,Ur=new Yl;Ur.moveTo(-1,-2);Ur.lineTo(1,-2);Ur.lineTo(1,.75);Ur.quadraticCurveTo(.85,1.9,0,2.5);Ur.quadraticCurveTo(-.85,1.9,-1,.75);Ur.closePath();for(const[n,t,e]of[[-.17,.41,ah],[.24,.15,v0],[.39,.09,go]]){const i=new n0(Ur,{depth:t,bevelSize:.04,bevelThickness:.03,bevelSegments:2}).rotateX(Math.PI/2);D(wn,0,n+t,0,1,1,1,e,i)}for(const n of[-1,1])D(wn,n*.95,.58,-.54,.14,.26,3,go),D(wn,n*.87,.58,1.2,.13,.26,.78,go).rotation.y=-n*.28,D(wn,n*.54,.58,1.89,.13,.26,1.05,go).rotation.y=-n*.74,D(wn,n*.83,.81,.76,.14,.11,.21,n<0?65409:16720418);D(wn,0,.68,-.08,1.29,.34,.65,ah);D(wn,0,.95,-.43,1.32,.71,.18,v0);D(wn,0,.72,.68,1.58,.44,.3,ah);D(wn,0,1.08,.82,1.66,.44,.08,6667996).rotation.x=-.3;D(wn,0,.55,-2.16,.63,1.08,.52,ah);D(wn,0,.89,-2.16,.67,.12,.55,v0);Ve(wn);const Kn=new ne;Fn.add(Kn);const Qy=new Ka(.5);for(let n=0;n<32;n++)D(Kn,0,0,0,.4,.06,.65,14680063,Qy);function Q1(){Fn.position.set(145,.12,562),Fn.rotation.set(0,0,0),Kn.visible=!1}function t5(n,t,e,i=0,s=0){e?(Yt.add(Kn),Kn.position.set(e.x,.16,e.z),Kn.rotation.y=i,t=s):Kn.parent!==Fn&&(Fn.add(Kn),Kn.position.set(0,0,0),Kn.rotation.y=0),_0.material.uniforms.time.value=n,wn.position.y=.033*Math.sin(n*2.7),wn.rotation.z=.025*Math.sin(n*1.8),wn.rotation.x=-t*.002,Kn.visible=Math.abs(t)>2,Kn.visible&&Kn.children.forEach((r,o)=>{const a=(o/32+n*.84)%1;r.position.set((o%2?1:-1)*(.87+a*1.85+.14*Math.sin(o)),.035,-Math.sign(t)*(1.6+a*6)),r.scale.set(.74*(1-a),.07,1-a)})}function e5(n,t,e){const i=Fn.position,s=i.x+Math.sin(n)*t*e,r=i.z+Math.cos(n)*t*e;return Fn.rotation.y=n,Dr(s,r)>-2.65||Math.abs(s-140)<4.65&&r<568?!1:(i.set(s,.12,r),!0)}const us=new ne;Yt.add(us);const M0=33609,wr=7405332,nl=473140,_l=new Ja([[-11,3,-16],[-17,7,-15],[-19,13,-5],[-19,15,8],[-15,16,16],[0,15,20],[17,15,16],[19,16,1],[19,22,-16],[0,25,-23],[-18,24,-20],[-20,22,-4],[-19,22,12],[-13,23,19],[-6,24,20],[0,25,17]].map((n,t)=>new I(n[0],n[1]+Math.max(0,Math.min(11,(t-8)*3)),n[2]))),n5=new Qa(1,1),Ma=new zn(1,1,7),y0=new tn({color:wr,emissive:5635840,emissiveIntensity:1.75});function xn(n,t,e,i,s,r,o,a,c=n5){const l=D(n,t,e,i,s,r,o,a,c);return a===wr&&(l.material=y0),l}for(let n=0;n<=106;n++){const t=n/106,e=_l.getPointAt(t),i=.21+1.62*Se(t*4,0,1),s=new Ir().setFromUnitVectors(new I(0,0,1),_l.getTangentAt(t));if(xn(us,e.x,e.y,e.z,i,i,i+1,n%3===0?2149177:M0).quaternion.copy(s),n%2===0){xn(us,e.x,e.y+i*1.27,e.z,i*.54,i*1.78,i*.52,wr,Ma).quaternion.copy(s);for(const r of[-1,1]){const o=new I(r*i*.92,0,0).applyQuaternion(s).add(e);xn(us,o.x,o.y,o.z,.23*i,.34*i,.85*i,wr).quaternion.copy(s)}}}const Ze=new ne;Ze.position.set(0,36,18);Ze.rotation.x=.39;us.add(Ze);xn(Ze,0,0,0,3.8,3.35,3.9,M0);xn(Ze,0,.13,3,3,1.45,3.24,2284359);xn(Ze,0,-1.23,2.7,2.8,.72,2.8,nl);const ys=new ne;ys.position.set(0,-1.62,0);Ze.add(ys);xn(ys,0,-.63,2.75,2.8,.66,3,wr);xn(ys,0,-.24,2.92,2.29,.34,2.56,11018837);for(const n of[-1,1])for(let t=0;t<4;t++)xn(ys,n*(2.22-t*.17),.06,2.1+t*.84,.23,.95,.23,go,Ma);Ve(ys);for(const n of[-1,1]){xn(Ze,n*2.78,1.28,1.9,1.13,.91,1.1,nl),xn(Ze,n*2.79,1.29,2.32,.97,.68,1,wr),xn(Ze,n*2.8,1.28,3.27,.14,.54,.11,nl),xn(Ze,n*2.52,2.1,1.87,1.75,.48,1.32,M0).rotation.z=n*.39,xn(Ze,n*1.39,.94,5.19,.47,.29,.49,nl),xn(Ze,n*3.1,3.4,-1.2,1.15,6,1.15,wr,Ma).rotation.set(-.72,0,-n*.44);for(let e=0;e<4;e++)xn(Ze,n*(2.5-.14*e),-.94,2+e*.93,.37,1.43,.37,go,Ma).rotation.x=Math.PI,xn(Ze,n*3.47,1-e*.89,-.48,.78,3.72,.88,2743376,Ma).rotation.z=-n*1.16}Ve(Ze);Ve(us);const ch=new _1(7470873,135,18);ch.position.set(0,32,17);us.add(ch);function tm(n,t){us.visible=t.lengthSq()<57600,ch.visible=t.lengthSq()<4225,!(Tr>=0)&&(ys.rotation.x=0,Ze.rotation.x=.39+.045*Math.sin(n*1.3),Ze.rotation.y=.18*Math.sin(n*.72),y0.emissiveIntensity=1.6+.37*Math.sin(n*2))}const vl=document.createElement("canvas");vl.width=vl.height=64;const S0=vl.getContext("2d"),lh=S0.createRadialGradient(32,32,0,32,32,32);lh.addColorStop(0,"rgba(125,255,36,.66)");lh.addColorStop(.4,"rgba(65,255,12,.26)");lh.addColorStop(1,"rgba(45,255,0,0)");S0.fillStyle=lh;S0.fillRect(0,0,64,64);const em=[];for(let n=8;n<107;n+=2){const t=_l.getPointAt(n/106);t.y+=2.75*Se(n/26,0,1),em.push(t)}us.add(new Kg(new Qe().setFromPoints(em),new s1({map:new js(vl),size:7,blending:cl,transparent:!0,depthWrite:!1})));const bu=new I(0,31.9,22.4),nm=new I,ya=new I,Ps=new ne;Yt.add(Ps);const im=new mn({color:12255043,transparent:!0,opacity:.8,depthWrite:!1});for(let n=0;n<2;n++){const t=new ue(new Un(1.82,.043,6,40),im);t.rotation.x=n*Math.PI/2,Ps.add(t)}Ps.visible=!1;let Tr=-1;const bn=Ue.smoothstep;function i5(n){return n.distanceToSquared(bu)<5.4**2||n.distanceToSquared(Ze.position)<5.2**2}function sm(n){Tr>=0&&n&&(n.scale.setScalar(1),n.rotation.z=0),Tr=-1,Ps.visible=!1,ys.rotation.x=0}function Ml(){return Tr>=0}function s5(n,t){Tr=0,nm.copy(n),ya.copy(t)}function na(n){const t=_l.getPointAt(n),e=new I(t.x,0,t.z).normalize();return t.addScaledVector(e,2.85*bn(n,0,.24)).add(new I(0,.27,0))}function r5(n,t){const e=Tr+=n,i=t.position;Ze.rotation.y=0,Ze.rotation.x=.39-.18*bn(e,0,.38)+.18*bn(e,.72,1.05),ys.rotation.x=1.04*(bn(e,0,.32)-bn(e,.63,.89)),ch.visible=!0,y0.emissiveIntensity=1.9+.36*Math.sin(6*e);const s=1-.78*bn(e,0,.69)+.78*bn(e,8.48,9.52);t.scale.setScalar(s);const r=new I;if(e<.68)i.lerpVectors(nm,bu,bn(e,0,.68)),r.copy(Ze.position);else if(e<1.17)i.lerpVectors(bu,na(1),bn(e,.68,1.17)),r.copy(na(.99));else if(e<8.48){const c=(e-1.17)/7.31,l=1-c*(.52+.48*c);i.copy(na(l)),r.copy(na(Math.max(0,l-.012)))}else{const c=bn(e,8.48,9.52);i.lerpVectors(na(0),ya,c),i.y+=1.55*Math.sin(c*Math.PI),r.copy(ya)}const a=Math.atan2(r.x-i.x,r.z-i.z)-t.rotation.y;return t.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-n*12)),t.rotation.z=.16*Math.sin(3*e)*bn(e,1,1.6)*(1-bn(e,8.18,8.65)),Ps.visible=e>.86&&e<9.5,Ps.position.copy(i),Ps.position.y+=s*1.35,Ps.rotation.set(e*1.7,e*2,0),im.opacity=.76*(1-bn(e,8.65,9.48)),e>=9.52?(i.copy(ya),t.rotation.set(0,Math.PI,0),sm(t),!0):!1}function o5(n,t){const e=Tr,i=new I(t.x,0,t.z).normalize(),s=1-bn(e,.9,1.72);i.multiplyScalar(10+4*s),i.x+=7*s,i.y=5.8+3*bn(e,7.6,8.8);const r=t.clone().add(i);r.lerp(ya.clone().add(new I(0,5,11)),bn(e,8.65,9.52)),n.position.copy(r);const o=t.clone();o.y+=.75,o.lerp(Ze.position,.48*s),n.lookAt(o)}function a5(n,t,e){return e?54:n*t<0?10+38*Math.min(1,Math.abs(t)/.7):t===0?5:0}function c5(n,t,e,i,s){return t&&e?n/19e3:n/(i?520:s?960:3800)/(t?4:1)}function hh(n){return'<svg aria-hidden="true" width="48" height="44" viewBox="0 0 52 48" style="vertical-align:middle" fill="none" stroke="#122039" stroke-width="2.4" stroke-linejoin="round">'+n+"</svg>"}const l5=hh('<path d="M20 3h12M26 3v6M39 13l5-5" stroke="currentColor" stroke-width="4"/><circle cx="26" cy="27" r="19" fill="#ffb629"/><circle cx="26" cy="27" r="15" fill="white"/><path d="M26 15v12l9 5M14 27h3m18 0h3m-12 9v3" stroke-width="3"/>'),h5=["#ff553c","#48cffa","#ffc139"].map(n=>hh('<path fill="'+n+'" d="M4 34Q0 6 24 5Q42 4 46 26L49 39H16L5 34Z"/><path fill="#213354" d="M19 18L44 16L47 28H27Z"/><path d="M26 21l15-1M8 28l7 3" stroke="white"/><circle cx="17" cy="20" r="4" fill="silver"/>')).join(""),f5=hh('<path fill="#97dfff" d="M21 7h10l2 5 6-1 5 8-4 5 4 6-5 8-7-1-2 5h-9l-2-6-6 1-5-8 4-5-4-6 5-7 6 1Z"/><circle cx="26" cy="24" r="8" fill="#153252"/><path stroke="#ffb323" stroke-width="3" d="M3 21Q6 1 32 3L28 0M49 27Q44 47 20 45l5 2"/>');function u5(n,t){return hh((n?'<path fill="#52dcec" d="M17 25h28v14H17z"/><path d="M23 27v12m7-12v12m7-12v12"/><rect x="12" y="16" width="36" height="11" rx="4" fill="#ffbd45"/><circle cx="39" cy="8" r="5" fill="white"/>':t?'<path fill="#cee7fa" d="M9 35L29 16Q27 3 39 4L34 11L40 17L48 11Q49 24 36 23L16 43Z"/>':'<path d="M10 40L46 4M8 29l13 13M18 18l14 14"/><path fill="#75e8f5" d="M16 33L32 10L40 18L23 40Z"/>')+'<path fill="#ffcb91" d="M4 43V26Q4 21 9 23V12Q12 8 15 12V25L24 23Q30 24 28 31L24 43Z"/>')}const Ie=new ne;Yt.add(Ie);Ie.position.set(13,0,316);const Gs=8868140,Ar=2697003,yl=11770473,mp=15710850,Ha=new on(.5,.5,1,10),sc=new si(.5,9,6),rm=new zn(.5,1,7),om=[],am=[];function fh(n,t,e,i=0,s=2.6){const r=D(Ie,n,t,e,.45,s,.45,Gs,Ha);return r.rotation.order="YXZ",r.rotation.set(W/2,i,0),r}for(const[n,t,e]of[[-9,-6,15244087],[0,-10,2192472],[9,-6,13460539],[-10,4,2652814],[10,4,13867041]]){const i=new ne;Ie.add(i),i.position.set(n,0,t),i.rotation.y=Math.atan2(-n,-t);const s=new on(2.15,2.15,4.2,3).rotateX(W/2).rotateZ(W);D(i,0,1.08,0,1,1,1,e,s),D(i,0,.78,2.12,.54,.73,.02,2498603,s);for(const r of[-1,1])D(i,r*.93,1.63,2.15,.095,3.8,.095,16113578).rotation.z=r*.525,D(i,r*1.65,.42,2.65,.62,.9,.51,r<0?yl:Ar),D(i,r*1.65,.44,2.93,.48,.41,.13,Gs)}for(let n=0;n<20;n++){const t=n*W/10;D(Ie,Math.cos(t)*1.48,.21,Math.sin(t)*1.48,.61,.48,.6,8812905,sc)}for(let n=0;n<5;n++)fh(0,.24+n*.08,0,n*1.2,2);for(let n=0;n<8;n++){const t=D(Ie,Math.cos(n)*.45,.88,Math.sin(n)*.46,.72,1.4,.74,16746530,rm);t.material=new mn({color:n%2?16737063:16768336}),om.push(t)}const b0=new _1(16748855,9,7);b0.position.set(0,1.7,0);Ie.add(b0);for(let n=0;n<12;n++)fh(-6+n%3*.51,.21+Math.floor(n/3)*.43,1,0,1.4);D(Ie,-5,.43,-2,.96,.85,.96,Gs,Ha);D(Ie,-5,1.06,-2,.4,.45,.4,yl,Ha);for(const n of[-3,3])fh(n,.32,0);fh(0,.32,3,W/2);D(Ie,5,1,-1,1.8,.57,1,Ar);for(const n of[-1,1])D(Ie,5+n*.72,.5,-1,.12,1,.12,Ar);for(let n=-3;n<=3;n++)D(Ie,5+n*.23,1.33,-1,.07,.07,1.06,12038828),n%2&&D(Ie,5+n*.23,1.47,-1,.17,.17,.72,11158308,sc);D(Ie,-4,3.5,8,.13,7,.13,Gs);D(Ie,-2.8,6.12,8,2.4,1.35,.1,2522474);Xt(Ie,"CAMP",-2.8,6.15,8.07,2.18,.74);for(const n of[-1,1])D(Ie,n*4,1.25,8,.17,2.5,.17,Gs),D(Ie,n*4,2.52,8,.46,.64,.46,16763976),D(Ie,n*4,2.94,8,.74,.36,.74,Ar,rm);for(const[n,[t,e,i]]of[[-5,-3,0],[5,-2,0],[0,2.9,W],[-3,0,W/2],[3,0,-W/2],[-5,2,0]].entries()){const s=new ne,r=[],o=[];Ie.add(s);const a=n>=2&&n<5;s.position.set(t,a?-.14:0,e),s.rotation.y=i,D(s,0,1.14,0,.56,.67,.4,yl),D(s,0,1.74,0,.49,.5,.49,mp,sc),D(s,0,1.94,0,.65,.2,.62,2643524,Ha),D(s,0,1.44,.05,.54,.11,.44,13647395),D(s,0,1.27,.25,.13,.31,.06,13647395);for(const c of[-1,1]){D(s,c*.096,1.78,.224,.046,.054,.03,Ar);const l=new ne;s.add(l),l.position.set(.35*c,1.4,0),D(l,0,-.17,0,.16,.34,.2,yl),D(l,0,-.51,0,.15,.4,.16,mp),r.push(l);const h=D(s,c*.154,a?.75:.43,a?.31:0,.23,.84,.29,2115382);o.push(h),a&&(h.rotation.x=-1.52,D(s,c*.154,.49,.68,.22,.7,.23,2115382))}n===0&&(D(r[0],.23,-.88,0,.12,1.03,.12,Gs),D(r[0],.23,-1.34,.04,.16,.3,.49,Ar)),n===1&&D(r[1],0,-.97,0,.07,.79,.07,13290701),n===5&&(D(s,0,1.12,.55,.42,1.36,.41,Gs,Ha).rotation.z=W/2),am.push({root:s,arms:r,legs:o})}for(let n=-8;n<=8;n++){const t=3.65+.011*n*n;D(Ie,n*.5,t,8,.53,.034,.034,Ar).rotation.z=.044*n;const e=D(Ie,n*.5,t-.1,8,.145,.2,.145,16767603,sc);e.castShadow=!1}for(const n of[-1,1])D(Ie,n*4,3.4,8,.095,2.02,.09,Gs);for(let n=0;n<35;n++){const t=n*2.4,e=4+Math.sin(n)*.91;D(Ie,Math.cos(t)*e,.016,Math.sin(t)*e,.46,.05,.31,n%2?10718309:12759696,sc)}Ve(Ie);function cm(n,t){Ie.visible=Ie.position.distanceToSquared(t)<150**2,Ie.visible&&(b0.intensity=10+2*Math.sin(n*13),om.forEach((e,i)=>{e.scale.y=1.42+.47*Math.sin(i+n*9),e.position.y=.48+e.scale.y*.5,e.rotation.z=Math.sin(i+n*6)*.23}),am.forEach(({root:e,arms:i,legs:s},r)=>{const o=n*3+r;r===5&&(e.position.z=3+3*Math.sin(n*.6),e.rotation.y=1.57*(1-Math.tanh(10*Math.cos(n*.6))),s.forEach((a,c)=>a.rotation.x=.46*Math.sin(n*6+c*W))),i.forEach((a,c)=>{a.rotation.x=r===0?-1.98+.78*Math.sin(o):r===1?-1.45+.22*Math.sin(o):r===5?-1.19:-.72+.34*Math.sin(o+c),a.rotation.z=r===0?c?-.36:.36:0})}))}const lm=[],af=[16727349,2412261,16762145,2317516,16777215,1779779],hm=[],d5=new Zi,ia=new We,cf=2110027;function uh(n,t,e,i,s){const r=new ne;Yt.add(r),r.position.set(n,0,t),r.rotation.y=e;const o=i*1.35,a=[];for(let f=0;f<s;f++){const d=1.6+f*1.07,u=-f*1.72;D(r,0,d/2,u,o,d,1.77,cf),D(r,0,d,u+.83,o,.12,.1,f%2?15746870:16777215);for(let g=0;g<i;g++){const x=(g-(i-1)/2)*1.35,p=f*i+g;if(D(r,x,d+.21,u,1,.42,.89,af[(f+g)%2?0:3]),p%11===5)continue;const m=[16762519,10445377,14851438][p%3];D(r,x,d+.8,u,.62,.75,.45,af[(p*7+f)%6]),D(r,x,d+1.39,u,.44,.44,.43,m),D(r,x,d+1.64,u,.5,.13,.58,p%3?cf:16730419);for(const M of[-1,1])D(r,x+M*.17,d+.47,u+.37,.22,.21,.56,3687260);a.push({x,y:d+1.04,z:u,i:p})}}const c=s*1.07+4.4;for(const f of[-1,1])D(r,f*(o/2-.2),c/2,2-s*1.72,.38,c,.38,cf);D(r,0,c,-s*.8,o+1,.4,s*1.72+3,16118495).rotation.x=.075,Xt(r,"NORDRING",0,c+.5,1.83,Math.min(o*.5,12),1.6);for(const f of[-1,1])A1(r,f*o*.37,c+1,1.9,Math.min(o*.23,5.6));Ve(r);const l=new Ai(d5,new tn,a.length*2+2*a.filter(f=>f.i%6===0).length);l.frustumCulled=!1,l.instanceMatrix.setUsage(Wl);let h=0;for(const f of a){for(let d=0;d<2;d++)l.setColorAt(h++,new Gt(16167552));f.i%6===0&&(l.setColorAt(h++,new Gt(16777215)),l.setColorAt(h++,new Gt(af[Math.floor(f.i/6)%5])))}r.add(l),lm.push(r),hm.push(a)}uh(405,-355,Math.PI/2,65,6);uh(238,-384,Math.PI/2,23,4);uh(237,-174,Math.PI/2,22,4);uh(331,-620,0,31,5);function fm(n,t){lm.forEach((e,i)=>{const s=Math.hypot(t.x-e.position.x,t.z-e.position.z);if(e.visible=s<275,!e.visible)return;const r=e.children[e.children.length-1];let o=0;function a(c,l,h,f,d,u,g){ia.position.set(c,l,h),ia.scale.set(f,d,u),ia.rotation.z=g,ia.updateMatrix(),r.setMatrixAt(o++,ia.matrix)}if(!(s>112&&r.userData.ready)){for(const c of hm[i]){const l=.43*Math.sin(n*5+c.i*1.71),h=s<67?.24:.73;for(const f of[-1,1]){const d=f*h+l;a(c.x+f*.34-Math.sin(d)*.34,c.y+Math.cos(d)*.34,c.z+.1,.15,.78,.17,d)}if(c.i%6===0){const f=c.x+.37-Math.sin(l)*1.4,d=c.y+Math.cos(l)*1.4;a((f+c.x+.37)/2,(d+c.y)/2,c.z+.15,.05,1.44,.05,l),a(f+.37,d-.2,c.z+.15,.81,.53,.06,l*.64)}}r.instanceMatrix.needsUpdate=!0,r.userData.ready=!0}})}const Li=new si(.5,10,7),lf=new zn(.5,1,7),um=[],dm=[];function E0(n,t,e,i){const s=n==="goat",r=n==="boar",o=new ne,a=new ne,c=[];Yt.add(o),o.add(a),o.name=n;const l=r?5783347:s?14931906:i%2?11098408:13074500,h=3417374,f=r?.67:s?.84:1;D(o,0,f,0,r?.87:.65,r?.87:.71,1.52,l,Li),D(o,0,f-.13,-.03,.54,.56,1.28,r?5321769:15781277,Li),D(o,0,f+.09,-.74,.19,.28,.2,r?h:16777215,Li),a.position.set(0,f+.08,.45),D(a,0,r?.03:.24,.23,.42,r?.52:.83,.46,l,Li).rotation.x=.48;const d=r?0:.57;D(a,0,d,.45,.48,.44,.72,l,Li),D(a,0,d-.09,.76,r?.38:.27,.25,.33,r?10185563:l,Li),D(a,0,d-.07,.92,r?.26:.18,.14,.08,r?6570807:h,Li);for(const y of[-1,1]){D(a,y*.19,d+.08,.59,.08,.09,.08,1382176,Li),D(a,y*.2,d+.24,.29,.16,.34,.15,l,Li).rotation.z=-y*.55,(s||!r&&i%3===0)&&(D(a,y*.12,d+.37,.38,.12,.54,.12,h,lf).rotation.x=-.48,s||(D(a,y*.16,d+.34,.42,.068,.28,.068,h,lf).rotation.x=.67)),s&&D(a,0,d-.27,.68,.12,.32,.13,h,Li),r&&D(a,y*.165,-.06,.79,.09,.18,.1,16183262,lf);for(const T of[-1,1]){const R=D(o,y*.2,f*.45,T*.46,r?.17:.11,f*.88,r?.2:.13,l);c.push(R),D(R,0,-.45,0,1.1,.2,1.15,h)}}Ve(a);const u=.84+.06*(i%4);o.scale.setScalar(u);const g=(y,T)=>Math.hypot(y-t,T-e)<32&&(s?y>248&&y<427&&ec(y,T)>5.5:y>56&&y<223&&T>81&&T<515)&&!cs(y,T,1.25,Qt(y,T));let x=t,p=e;for(let y=0;y<180&&!g(x,p);y++)x=t+Math.cos(y*2.4)*Math.sqrt(y),p=e+Math.sin(y*2.4)*Math.sqrt(y);if(!g(x,p))return;um.push(o),o.position.set(x,Qt(x,p),p);let m=i%4,M=0,v=i*2.4,_=0;dm.push((y,T)=>{const R=o.position;if(m>0){m-=y,a.rotation.x=.45+.48*Math.sin(T*2+i);return}if(M<=0){for(let b=0;b<18;b++){const P=Math.random()*W*2,N=3+Math.random()*12;let V=!0,k=R.y;for(let z=.45;z<N+.46;z+=.45){const X=R.x+z*Math.sin(P),q=R.z+z*Math.cos(P),G=Qt(X,q);if(!g(X,q)||Math.abs(k-G)>.42){V=!1;break}k=G}if(V){v=P,M=N;break}}if(M<=0){m=.8;return}}const C=Math.atan2(Math.sin(v-o.rotation.y),Math.cos(v-o.rotation.y));if(o.rotation.y+=Ue.clamp(C,-3*y,3*y),Math.abs(C)>.14)return;const S=Math.min(M,y*(r?1.03:1.55));R.x+=S*Math.sin(v),R.z+=S*Math.cos(v),R.y=Qt(R.x,R.z),M-=S,_+=S*4,a.rotation.x=(r?.32:.08)+.07*Math.sin(_),c.forEach((b,P)=>b.rotation.x=.4*Math.sin(_+(P===0||P===3?0:W))),M<=0&&(m=1+Math.random()*4)})}for(const[n,[t,e]]of[[78,112],[98,138],[186,102],[124,192],[196,235],[72,264],[97,313],[184,337],[166,359],[201,401],[77,419],[144,454],[192,493],[94,482]].entries())E0("deer",t,e,n);for(const[n,[t,e]]of[[165,141],[179,169],[91,219],[189,288],[76,371],[166,429],[99,499]].entries())E0("boar",t,e,n);for(const[n,[t,e]]of[[281,131],[309,102],[346,144],[370,186],[330,252],[300,221],[266,249]].entries())E0("goat",t,e,n);function pm(n,t,e){dm.forEach((i,s)=>{const r=um[s];r.visible=r.position.distanceToSquared(e)<12100,r.visible?i(t,n):(r.userData.wait=(r.userData.wait||0)+t,r.userData.wait>.48&&(i(r.userData.wait,n),r.userData.wait=0))})}const p5=["Bowling","Basketball","Turbo Sprint"];function mm(n,t,e){n.innerHTML="<h2>"+p5[t]+'</h2><canvas width="640" height="420" id="cabinet"></canvas><div class="guide"></div><button id="leaveGame">Zur Halle</button>';const i=n.querySelector("canvas"),s=i.getContext("2d"),r=n.querySelector(".guide");n.querySelector("#leaveGame").onclick=e,r.textContent=["Auf die Bahn tippen und alle zehn Pins in zwei Würfen abräumen.","Tippe zum Werfen, wenn der Ball mittig unter dem Korb ist. Fünf Versuche!","Tippe auf eine Spur und weiche 15 Autos aus."][t];const o=(C,S,b,P,N)=>{s.fillStyle=N,s.fillRect(C,S,b,P)},a=(C,S,b,P)=>{s.fillStyle=P,s.beginPath(),s.arc(C,S,b,0,Math.PI*2),s.fill(),s.strokeStyle="#151632",s.lineWidth=3,s.stroke()},c=(C,S)=>{s.font="bold 26px Arial",s.fillStyle="white",s.textAlign="center",s.fillText(C,320,S)};let l=0,h=performance.now(),f=0,d=0,u=320,g=320,x=-1,p=1,m=0,M=0,v="";const _=Array.from({length:10},(C,S)=>{const b=Math.floor((Math.sqrt(1+8*S)-1)/2);return{x:320+(S-b*(b+1)/2-b/2)*58,y:197-b*35,up:!0}});function y(C){if(v){mm(n,t,e);return}t===2?p=Math.min(2,Math.max(0,Math.floor((C-95)/150))):x<0&&(g=t===0?Math.max(130,Math.min(510,C)):u,x=0,d++)}i.onpointerdown=C=>{const S=i.getBoundingClientRect();y((C.clientX-S.left)*640/S.width)};function T(C,S,b){for(const P of[-1,1])for(const N of[-1,1])o(C+P*30-7,S+N*27-12,14,24,"#060a17");o(C-30,S-47,60,94,b),o(C-21,S-20,42,37,"#1a2243"),o(C-4,S-47,8,27,"white")}function R(C){if(!i.isConnected||n.hidden)return;const S=Math.max(0,Math.min(.05,(C-h)/1e3));h=C,v||(l+=S,x>=0&&(x+=S));const b=s.createLinearGradient(0,0,0,420);b.addColorStop(0,"#301963"),b.addColorStop(1,"#070b26"),s.fillStyle=b,s.fillRect(0,0,640,420);for(let P=0;P<16;P++)o(P*43,0,2,420,"#41357e");if(t===0){o(95,48,450,372,"#ff6eaf"),o(104,48,432,372,"#b77542");for(let k=0;k<12;k++)o(104+k*36,48,34,372,k%2?"#eca868":"#ffd894");const P=x<0?0:Math.min(1,x/.8),N=320+(g-320)*Math.min(1,P*1.35),V=366-340*P;for(const k of _)if(k.up){if(x>=0&&Math.hypot(k.x-N,k.y-V)<42)for(const z of _)z.up&&z.y<=k.y&&Math.abs(z.x-k.x)<31+(k.y-z.y)*.78&&(z.up=!1,f++);k.up&&(a(k.x,k.y,14,"white"),o(k.x-6,k.y-21,12,16,"#fa4550"),a(k.x,k.y-22,8,"white"))}a(N,V,25,"#7d39de"),a(N+4,V-9,4,"#252243"),x>.88&&(x=-1,(d===2||f===10)&&(v=f===10?d===1?"Strike!":"Spare!":"Pins · "+f+"/10")),c("Pins "+f+" / 10     Wurf "+Math.min(2,d+(x<0?1:0))+"/2",32)}else if(t===1){o(223,55,194,88,"#f4fcff"),o(264,73,112,64,"#eb5b37"),o(271,80,98,57,"#292448");for(let N=0;N<9;N++)o(273+N*11,143,3,44,"#defafa");x<0&&(u=320+224*Math.sin(l*2.35));const P=x<0?0:x;a(u,356-1150*P+1190*P*P,26,"#ff862e"),o(u-25,354-1150*P+1190*P*P,50,4,"#632b21"),o(259,138,122,10,"#ff5124"),x>1&&(Math.abs(g-320)<41&&f++,x=-1,d===5&&(v="Treffer · "+f+"/5")),c("Treffer "+f+"     Würfe "+d+"/5",33)}else{o(89,0,462,420,"#2ae3dc"),o(95,0,450,420,"#232c45"),M+=v?0:S*(265+f*14);for(let P=-1;P<7;P++)for(const N of[245,395])o(N-3,P*80+M%80,6,40,"#9aaaca");M>535&&(M=0,f++,m=(m+1+Math.floor(Math.random()*2))%3,f>=15&&(v="Ziel erreicht!")),T(170+m*150,M-55,"#ff4767"),T(170+p*150,345,"#24ebea"),Math.abs(M-400)<90&&p===m&&(v="Crash · "+f+"/15"),c("Überholt "+f+" / 15",34)}if(v){o(62,155,516,114,"#10162aef"),c(v,201),c("Tippen für eine neue Runde",242);return}requestAnimationFrame(R)}requestAnimationFrame(R)}const m5=new si(.5,16,12),hf=new zn(.5,1,16),ff=16759842,Wc=13952497,gp=[16726153,16737586,16767288,3402129,2277372,8929278];function g5(n,t){const e=(s,r,o,a,c,l,h)=>D(n,s,r,o,a,c,l,h,m5),i=(s,r,o)=>{const a=new Ja(s.map(([c,l,h])=>new I(c,l,h)));return D(n,0,0,0,1,1,1,o,new Zl(a,14,r,7))};if(t){e(0,2.18,1.28,1.69,1.54,1.57,16774907),e(0,1.84,2.04,1.57,.82,1.05,16747969),D(n,0,3.15,1.2,.43,1.13,.43,ff,hf).rotation.x=.18,i(Array.from({length:44},(s,r)=>{const o=r/43,a=.222*(1-o);return[a*Math.cos(o*20),2.62+o*1.04,1.1+.19*o+a*Math.sin(o*20)]}),.031,16776170);for(const s of[-1,1]){e(s*.595,2.31,1.76,.39,.5,.32,3216217),e(s*.61,2.33,1.805,.33,.41,.32,4381695),e(s*.61,2.36,1.86,.238,.32,.26,1249842),e(s*.61,2.44,1.962,.083,.086,.073,nt),e(s*.37,1.9,2.49,.14,.1,.064,9842794),e(s*.66,2.85,.94,.39,.86,.27,nt).rotation.z=-s*.35,e(s*.66,2.86,1.035,.21,.56,.12,16735659).rotation.z=-s*.35;for(let r=0;r<6;r++){const o=1.38+r*.095;i([[s*1.067,o,1.65],[s*1.086,o+.04,.45],[s*1.08,o+.47,-.55],[s*1.08,o+.16,-1.62]],.055,gp[r])}for(const r of[0,Math.PI/2])e(s*1.114,1.94,.26,.05,.44,.105,ff).rotation.x=r}for(let s=0;s<6;s++){const r=(s-2.5)*.167;i([[r,2.69,1.09],[r*.86,2.94,.28],[r,2.78,-.67],[r+.22,2.55,-1.3],[r-.06,2.28,-2],[r-.3,1.96,-2.62]],.123,gp[s])}}else{e(0,1.97,2.32,1.34,1.16,.83,16772035),e(0,1.46,2.47,.94,.52,.52,Wc),e(0,1.55,2.67,.85,.31,.16,Et),D(n,0,1.77,2.739,.19,.24,.08,Et,hf);for(let r=-2;r<=2;r++)D(n,r*.15,1.61,2.75,.121,.155,.07,16772035),D(n,r*.15,1.43,2.74,.116,.115,.065,16772035);for(const r of[-1,1]){e(r*.289,2.01,2.628,.52,.42,.25,Et).rotation.z=r*.32,e(r*.29,2.005,2.745,.29,.12,.064,16730893).rotation.z=r*.28,e(r*.29,2.008,2.777,.124,.082,.046,ff),e(r*.325,2.225,2.6,.69,.156,.23,16772035).rotation.z=r*.29,e(r*.512,1.779,2.48,.37,.31,.37,16772035),e(r*.91,1.47,2.38,.58,.48,.42,lt);for(let o=0;o<3;o++){const a=r*(.72+o*.206),c=1.59-.072*o;e(a,c,2.52,.194,.234,.235,Wc),i([[a,c,2.51],[a*1.07,c+.03,2.79],[a*1.09,c-.1,2.95]],.076,16772035),D(n,a*1.09,c-.23,2.91,.176,.39,.18,Wc,hf).rotation.x=Math.PI+.34,D(n,r*1.08,2.04,-.83-o*.29,.16,1.02+o*.16,.16,Wc,new on(.5,.5,1,12)).rotation.x=-.19,e(r*1.08,2.546+o*.08,-.925-o*.305,.154,.052,.154,Et)}for(let o=0;o<3;o++){const a=new Yl;a.moveTo(0,0),a.bezierCurveTo(.65,.47,.86,.04,1.6,.67),a.quadraticCurveTo(1.35,.27,1.18,.24),a.bezierCurveTo(1.96,.21,2.08,.61,3.46,.44),a.bezierCurveTo(2.42,.48,2.44,-.13,1.73,.02),a.quadraticCurveTo(2.06,-.17,2.52,-.23),a.bezierCurveTo(1.62,-.52,.89,-.21,0,0);const c=D(n,r*(1.105+.009*o),1.69,1.77,1-.21*o,.84-.23*o,1,[15017241,16741386,16764985][o],new s0(a));c.rotation.y=Math.PI/2,c.material=c.material.clone(),c.material.side=In}}}}const xe=new tc(1,1,1,2,.14),is=new on(.5,.5,1,20),sn=11977164;function Ge(n,t=0,e=0,i=0){const s=new ne;return n.add(s),s.position.set(t,e,i),s}const bt=Ge(Yt),vr=2109510,Re=Ge(bt,0,.92,0);D(Re,0,.34,0,.51,.66,.31,vr,xe);D(Re,0,.48,0,.53,.15,.33,se,xe);D(Re,0,.86,0,.41,.45,.43,nt,xe);D(Re,0,.86,.077,.425,.19,.39,Et,xe);D(Re,0,.88,0,.093,.45,.45,se,xe);Xt(Re,"MW",0,.29,-.16,.33,.13,W);const w0=[-1,1].map(n=>{const t=Ge(Re,n*.33,.56),e=Ge(bt,n*.145,.94),i=Ge(e,0,-.415);return D(t,0,-.18,0,.16,.43,.21,se,xe),D(t,0,-.49,.07,.155,.31,.17,vr,xe).rotation.x=-.42,D(t,0,-.65,.15,.17,.18,.18,Et,xe),D(e,0,-.2,0,.22,.46,.25,vr,xe),D(i,0,-.2,0,.2,.44,.215,vr,xe),D(i,0,-.43,.05,.22,.16,.34,Et,xe),{arm:t,leg:e,knee:i,s:n}});function gm(n,t){Re.position.y=.92+Math.abs(Math.sin(n))*.05*t;for(const{arm:e,leg:i,knee:s,s:r}of w0)e.rotation.x=r*Math.sin(n)*.6*t,i.rotation.x=-e.rotation.x,s.rotation.x=Math.max(0,-r*Math.cos(n))*.85*t}const Mi=new si(.5,16,12),Eu=new zn(.5,1,16);function T0(n,t,e,i,s,r){const o=e>0,a=Ge(Yt,t,0,e),c=Ge(a),l=[],h=o?0:W,f=o?.88:.41,d=o?1.54:1.39,u=o?1.4:.91,g=o?1.49:.53;a.rotation.order="YXZ",a.rotation.y=h;const x=new tn({color:i,roughness:.24,metalness:.31});x.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 sight=normalize(vViewPosition);
      vec3 mirrorRay=(vec4(reflect(-sight,normal),0.)*viewMatrix).xyz;
      float horizon=1.-smoothstep(.015,.14,abs(mirrorRay.y-.21));
      float sheen=pow(1.-clamp(dot(normal,sight),0.,1.),3.);
      outgoingLight+=vec3(.48,.75,1.)*(.25*horizon+.34*sheen);
      outgoingLight+=vec3(1.,.86,.63)*pow(max(dot(mirrorRay,normalize(vec3(-.64,1.,.5))),0.),72.);
      #include <opaque_fragment>`)};for(const _ of[-1,1]){D(c,_*.67,g-.23,-2.422,.17,.092,.03,Et);for(let y=0;y<3;y++)D(c,_*(.09+y*.148),g-.245,-2.214,.05,.18,.27,Et)}const p=(_,y,T,R,C,S,b=i)=>{const P=D(c,_,g+y,T,R,C,S,b,xe);return b===i&&(P.material=x),P};for(const _ of[-1,1])p(_*1.14,.47,.86,.27,.15,.25,sn),p(_*1.14,.47,.735,.216,.12,.04,Je),p(_*.82,.04,-2.283,.39,.17,.08,16722234),p(_*.82,.082,-2.33,.33,.041,.018,16755840),p(_*.67,-.23,-2.26,.24,.15,.31,sn);p(0,-.21,0,1.9,.32,4.36,Et),p(0,.1,0,2.1,o?.72:.51,4.54);const m=[2,4,5,6,7,9,10,11,13,19].includes(r);if([2,4,5,9,13,19].includes(r)){const _=r===4?1.12:r===5?1.82:1.55,y=o?1.58:r===2?.82:1.17,T=r===4?.22:-.14;D(c,0,g+(o?.48:.31),T,_,y,2.77,Je,Mi),D(c,0,g+(o?.48:.31),T-.25,_+.04,y+.06,2.38,i,Mi);for(const R of[-1,1])D(c,R*.92,g+.19,1.42,.51,o?.98:.71,1.97,i,Mi),p(R*1.04,.22,-.43,.17,.42,1.37,s).rotation.x=.17}if(r===10||r===6){const _=xe.clone(),y=_.attributes.position;for(let T=0;T<y.count;T++){const R=y.getY(T)+.5;y.setX(T,y.getX(T)*(1-R*.23)),y.setZ(T,y.getZ(T)*(1-R*.52)-R*.085)}_.computeVertexNormals(),D(c,0,g+.66,r===6?-.78:-.15,1.94,r===6?1.05:.63,r===6?1.65:2.86,Je,_),p(0,r===6?1.18:.97,r===6?-.94:-.39,1.56,.11,r===6?.87:1.45,s)}m||(p(0,.49,-.22,1.83,o?.88:r===2?.51:.66,2.13,Je),p(0,o?.97:r===2?.77:.84,-.29,1.86,.13,1.94)),p(0,.05,2.27,1.15,.29,.12,Et),p(0,-.19,2.29,2.08,.14,.15,lt);for(const _ of[-1,1]){p(.76*_,.11,2.27,.45,.18,.09,16776144).material.emissive.setHex(16772533),p(.69*_,.08,-2.27,.63,.17,.1,15209250).material.emissive.setHex(10160136),p(.24*_,o?.47:.36,1.52,.23,.04,1.36,s),p(_*1.05,.08,0,.05,.13,4.12,s),m||(p(_*.87,.58,-1.15,.15,o?.8:.51,.19),p(_*.86,.55,.72,.11,o?.84:.46,.14).rotation.x=-.27),p(_,.48,.42,.3,.11,.21,Et),p(.6*_,-.22,-2.32,.19,.19,.31,sn),o?(p(.9*_,.56,-1.48,.18,1.22,.19,sn),p(.9*_,1.14,-1.48,.2,.08,.2,Et),p(.76*_,-.46,0,.16,.15,3.8,s)):(p(.73*_,.55,-1.91,.1,r===2?.84:.55,.12,lt),p(_*1.05,-.16,0,.14,.09,4,s));for(const y of[-1,1]){let T=function(C,S,b,P){D(R,_*C,0,0,S,b,S,P,is).rotation.z=W/2};const R=Ge(a,_*u,f,y*d);l.push(R),T(o?.425:.19,f*1.34,.04,sn),T(o?.57:.33,f*.27,.055,sn),T(0,1.93*f,o?.86:.39,Et),T(o?.44:.2,f*1.15,.045,lt),T(o?.47:.23,f*.92,.05,s),T(o?.5:.26,f*.52,.06,Et);for(let C=0;C<20;C++){const S=C*W/10;o&&D(R,0,f*.95*Math.cos(S),f*.95*Math.sin(S),.92,.1,.18,2303275).rotation.set(S,.24*(C%2?1:-1),0),C%4===0&&(D(R,(o?.54:.3)*_,.33*f*Math.cos(S),.33*f*Math.sin(S),.04,f*.34,.08,sn).rotation.x=S)}Ve(R),o&&(p(_*.78,-.52,y*d,.21,.9,.21,s).rotation.z=_*.35,p(_,-.56,y*.86,.13,.12,1.9,sn).rotation.x=y*.31)}o&&p(0,f-g,_*d,2.9,.22,.22,lt)}if(o||p(0,r===2?.98:.8,-1.95,2.42,.09,.46,s),r===3&&p(0,.46,1.25,.78,.28,.7,Et),r===1)for(let _=-2;_<=2;_++)p(_*.32,1.16,.46,.26,.23,.19,16776144);const M=(_,y,T,R,C,S=0)=>{D(c,_,g+y,T,R*.39,R,R*.39,C,Eu).rotation.z=S},v=(_,y,T,R)=>{for(const[C,S,b]of[[0,1,lt],[-.65,.85,sn],[-.71,.66,s],[-.77,.38,nt]]){const P=D(c,_,g+y,T+C*R,R*S,C===0?1.32*R:.1,R*S,b,is);P.rotation.x=W/2}};for(const _ of[-1,1])switch(r){case 0:p(_*.94,.75,-1.34,.14,1.3,.16,Et).rotation.x=.55,p(_*.8,.58,-1.84,.22,.35,.85,Et);break;case 1:for(let y=0;y<4;y++)M(_*.98,.73,-1.8+y*.35,.7,s,-_*.55);break;case 2:p(_*1.04,.81,-1.86,.11,.62,.7,s).rotation.z=-_*.32;break;case 3:for(let y=0;y<3;y++)p(_*1.09,.22,-.92+y*.22,.12,.43,.09,Et).rotation.x=-.44;break;case 4:v(_*1.08,.54,-1.54,.9),p(_*1.19,.97,-1.8,.1,1.06,.86,s).rotation.z=-_*.33;break;case 5:p(_*1.21,.42,-.57,.92,.16,2.38,s).rotation.set(.21,-_*.35,_*.28),p(_*.67,.51,1.72,.44,.16,1.55).rotation.x=.19;break;case 6:for(let y=0;y<4;y++)p(_*(.55+y*.12),.76,.98+y*.27,.17,.94,.18,sn).rotation.z=-_*.5;p(_*1.13,.09,-.13,.2,.24,1.74,sn);break;case 7:D(c,_*.67,g+.25,-1.56,1.24,1.34,1.6,s,Mi),v(_*.7,.32,-1.99,.53);break;case 8:for(let y=0;y<2;y++)p(_*(.2+y*.4),.46,2.18,.35,.36,.25,16776144);p(_*.91,1.06,0,.09,.13,2.05,sn);break;case 9:for(let y=0;y<6;y++)M(_*.87,.53,-2+y*.38,.86-y*.07,s,-_*.85);break;case 10:for(let y=0;y<6;y++)p(_*1.09,.13,-1.08+y*.38,.12,.49,.15,s).rotation.x=.54;v(_*.84,.47,-1.79,.54);break;case 11:D(c,_*.5,g+.7,-.53,.1,.1,.1,sn,new Un(3.9,.7,6,20)),p(_*.52,.49,-.13,.59,.65,.3,Et);break;case 12:p(_*1.08,1.06,.2,.96,.29,.37,nt).rotation.z=_*.31,M(_*1.55,1.57,.2,1.05,nt,-_*.28),p(_*.83,.14,2.43,.22,.87,.19,lt);break;case 13:for(let y=0;y<7;y++)M(_*1.05,.05,-.27+y*.36,.41,nt,W);p(_*1.05,.43,1.58,.18,.21,.56,Et).rotation.x=.33,p(_*1.29,.53,-1.74,1.04,.11,.95,s).rotation.y=-_*.58;break;case 14:p(_*.59,1.25,.25,.83,.3,.43,_>0?2124799:16719904);for(let y=0;y<6;y++)p(_*1.05,.81,-2+y*.19,.12,.86,.06,sn);break;case 15:p(_*1.14,.28,2.25,.47,.54,.97,s).rotation.y=_*.39,M(_*.98,.36,2.73,.63,nt,W);break;case 16:for(let y=0;y<4;y++)M(_*.68,1.03,-2+y*.29,1.5-y*.24,y%2?nt:s,_*.31);break;case 17:p(_*.94,1.21,-.5,.1,.24,2.36,lt),p(_*.55,1.41,-.39,.83,.41,1.1,s),p(_*.91,.38,2.37,.17,1.16,.19,lt);break;case 18:for(let y=0;y<3;y++)p(_*.86,1.29,-1.67+y*.51,.17,1.61,.39,s).rotation.set(-.37,0,-_*.58);break;case 19:v(_*.89,1,-1.76,1.14),p(_*.89,.98,-.84,.49,.53,.9,lt)}switch(r){case 0:p(0,1.25,-1.05,2,.14,.15,Et);break;case 3:p(0,.69,1.26,.83,.25,.53,sn);break;case 6:p(0,.63,1.37,1,.57,1.2,Et);break;case 7:D(c,0,g+.56,.15,1.91,1.58,2.3,Je,Mi);break;case 8:p(0,.99,-.07,1.23,.22,.68,s);break;case 9:for(let _=0;_<5;_++)M(0,1.12,-1+_*.35,1-_*.12,s);break;case 10:p(0,.41,1.44,1.97,.1,1.46,Et).rotation.x=.13;break;case 11:p(0,.54,.68,1.85,.46,.12,Je).rotation.x=-.35;break;case 12:p(0,.26,2.48,1.79,.17,.15,lt);break;case 13:M(0,1.52,-.65,1.51,s);break;case 14:p(0,.81,-1.57,2.06,1.08,1.4),p(0,1.44,-1.52,1.95,.16,1.54,nt);break;case 15:for(let _=0;_<8;_++)p(0,.56+_*.29,-1.83-.46*Math.sin(_*.72),.39,.47,.47,_%2?s:Et);M(0,2.39,-1.13,.94,s,W);break;case 16:p(0,.09,2.54,2.95,.89,.23,sn).rotation.x=-.35;break;case 17:p(0,1.13,-.51,2.04,.14,2.42,lt);break;case 18:for(let _=0;_<3;_++)p(0,.49,1+_*.48,2.1,.07,.22,s);break;case 19:v(0,1.46,-1.63,.93)}if(r===28||r===29)g5(c,r===28);else if(r>=20){for(const _ of[-1,1])p(_*.83,1.22,-1.7,.1,.76,1,s).rotation.x=.4,r%2?v(_*.66,1,-1.9,.45):p(_*.97,.72,.26,.23,.19,3.8,s);r%4<2&&p(0,1.61,-1.85,2.4,.13,.65,s)}return Xt(c,n,0,g+.1,-2.29,.71,.18,W),Ve(c),{name:n,root:a,wheels:l,yaw:h,truck:o,r:f,radius:o?2.36:2.08,home:new I(t,0,e)}}const xm=[["TITAN",se,Et,25],["VORTEX",5846476,12648248,28],["PULSE",314843,16722032,40],["FURY",13506858,nt,35],["JETSTREAM",3162589,16751127,44],["MANTA",51603,5514924,41],["HELLFIRE",16728112,16763682,38],["BUBBLE GUM",16737468,4520444,34],["DUST DEVIL",16759314,Et,36],["DRAGON",3521381,16735010,39],["LASER",2630213,1370874,43],["SUNSET",14762370,16758304,37],["EL TORO",11148578,16758308,27],["REEF",1472718,8579836,29],["RESCUE",15738409,nt,26],["SKORPION",3352128,16726173,28],["FROST",6327020,9175030,24],["SAFARI",3567686,16759848,27],["HORNET",16759817,Et,30],["NOVA",6764252,4716287,32],["BISON",9983028,16763715,31],["VIPER",3305808,12451638,30],["TUNDRA",12904191,3373021,30],["RAVEN",3223628,15479791,33],["ORBIT",13465583,2293502,42],["BLITZ",16627734,2173235,46],["CORAL",15353661,16764330,38],["GECKO",6016309,862517,41],["PRISMA",16774655,16731054,29],["KRALLENKÖNIG",2169649,16735e3,30]],Do=xm.map(([n,t,e,i],s)=>{const r=s<2||s>=12&&s<24||s===28||s===29,o=T0(n,s===1||s===3?-6:6,r?6:-6,t,e,s);return s>=4&&o.root.removeFromParent(),{...o,max:i,color:t,accent:e}}),Ei=Do.slice(0,4),Sl=document.createElement("canvas");Sl.width=Sl.height=128;const A0=Sl.getContext("2d"),dh=A0.createRadialGradient(64,64,5,64,64,64);dh.addColorStop(0,"#000c");dh.addColorStop(.6,"#0008");dh.addColorStop(1,"#0000");A0.fillStyle=dh;A0.fillRect(0,0,128,128);const _m=new mn({map:new js(Sl),transparent:!0,depthWrite:!1});for(const n of[bt,...Do.map(t=>t.root)]){const t=new ue(new ii(n===bt?1.4:5,n===bt?1:6.4),_m);t.rotation.x=-W/2,t.position.y=n===bt?.022:.08,n.add(t)}function ha(n){gm(0,0);for(const{arm:t,leg:e,knee:i,s}of w0)e.position.x=s*(n?.31:.145),e.rotation.z=n?s*.38:0,e.rotation.x=n?-.75:0,i.rotation.x=n?1:0,t.rotation.x=n?-.84:0}function vm(n,t,e,i,s,r){const o=Ge(Yt,29+6*[0,1,3,2][n],0,-2.25),a=Ge(o),c=Ge(a,0,1.47,.53),l=16234291,h=2630187,f=6107166,d=new tn({color:e,roughness:.84,metalness:0}),u=(v,_,y,T,R,C,S,b)=>{const P=D(v,_,y,T,R,C,S,b,Mi);return b===e&&(P.material=d),P};u(a,0,1.31,0,.84,.83,1.99,e),u(a,0,1.35,-.61,.85,.85,.91,e),u(a,0,1.56,0,.94,.46,.91,s),D(a,0,1.77,0,.72,.15,.62,f,xe),u(c,0,.33,.28,.52,1.32,.66,e).rotation.x=.49,u(c,0,.85,.58,.47,.52,.67,e),u(c,0,.72,.84,.37,.38,.72,e).rotation.x=.48,u(c,0,.58,1.1,.39,.33,.34,n?15318999:5515808),u(c,0,.64,1,.415,.375,.095,f).rotation.x=.4,(n===1||n===2)&&(D(c,0,1.28,.92,.17,.73,.17,l,Eu).rotation.x=.52);for(let v=0;v<8;v++){const _=n?[i,s,r,16777215,r,s,i,r][v]:i;u(c,0,.15+v*.114,-.12+v*.071,.29,.45,.21,_).rotation.x=.28,u(a,(v%3-1)*.063,1.48-v*.12,-1-v*.047,.23,.49,.25,_).rotation.x=.32}const g=[],x=[];for(const v of[-1,1]){D(c,v*.15,1.17,.49,.15,.33,.15,e,Eu).rotation.z=-v*.18;for(let _=0;_<4;_++){const y=[i,s,r,nt][_];n?(u(c,v*.16,.18+_*.22,-.06+_*.098,.19,.53,.31,y).rotation.x=.44,D(a,v*.399,1.46,-.57-_*.084,.045,.12,.12,y,xe).rotation.x=.785):t==="Flocke"&&u(a,v*.378,1.4+_%2*.1,-.38-_*.13,.09,.15,.13,i)}u(c,v*.207,.907,.74,.087,.11,.11,Et),u(c,v*.227,.924,.782,.028,.032,.03,nt),u(c,v*.166,1.155,.548,.067,.135,.041,13142390),u(c,v*.113,.61,1.231,.055,.06,.053,h);for(const _ of[-1,1]){const y=Ge(o,v*.245,1.35,_*.615),T=Ge(y,0,-.64,0);u(y,0,-.22,0,.31,.89,_<0?.46:.34,e),u(T,0,-.28,0,.155,.74,.18,e),u(T,0,-.49,0,.17,.25,.19,nt),D(T,0,-.615,.035,.194,.17,.26,h,xe),g.push({leg:y,shin:T,s:v,t:_})}if(n>=2){const _=Ge(a,v*.35,1.55,.28);for(let y=0;y<10;y++){const T=u(_,v*(.42+.157*y),.03*y,-.56+y*.085,.44,.17,1.55-y*.045,[i,s,r,nt,s][y%5]);T.rotation.y=-v*(.12+y*.088)}u(_,v*.87,.17,.09,1.8,.33,.64,i).rotation.z=v*.16,Ve(_),x.push({wing:_,s:v})}}Ve(c),Ve(a);const p=new ue(new ii(2.2,3.2),_m);p.rotation.x=-W/2,p.position.y=.065,o.add(p);let m=0;function M(v,_,y){m+=v*(y?6:3+_*9),p.visible=!y,a.position.y=y?.065*Math.sin(m):.06*_*Math.abs(Math.sin(m)),c.rotation.x=.075*Math.cos(m)*_;for(const{leg:T,shin:R,s:C,t:S}of g){const b=Math.sin(m)*C*S;T.rotation.x=y?.4:.52*_*b,R.rotation.x=y?.62:Math.max(0,Math.cos(m)*C*S)*_*.67}for(const{wing:T,s:R}of x)T.scale.x=y?1:.48,T.rotation.z=R*(y?.56*Math.sin(m):.3),T.rotation.y=R*(y?0:1.26)}return M(0,0,!1),{name:t,root:o,animate:M,head:c,home:o.position.clone(),yaw:0,radius:1.49,canFly:n>=2}}const x5=[[0,"Karamell",12081961,4334377,15642195,16774352],[1,"Regenbogen",16775418,16721547,320506,16762402],[2,"Sternenwind",14281471,7823839,839660,16743111],[0,"Flocke",15656660,9071956,14591304,16777215],[0,"Mitternacht",2697280,1381925,7821720,13283839],[1,"Zuckerwatte",16750538,10367743,16775027,6750199],[1,"Meeresglanz",5237207,1334015,15547326,12975941],[1,"Sonnenfunke",16764230,16727334,16397749,7548415],[2,"Mondlicht",5849783,2748159,16735219,16770409],[2,"Morgenrot",16743796,16768563,15344782,9718781],[3,"Wolkenweiß",16776954,16107092,16772533,11460607],[3,"Gewitter",3290961,10520314,5676031,14011647],[3,"Koralle",16757147,11870296,16741972,16771714]],bl=x5.map(([n,t,e,i,s,r],o)=>{const a=vm(n,t,e,i,s,r);return o>=3&&a.root.removeFromParent(),{...a,index:n,color:e,accent:i}}),_5=[...bl.slice(0,3),bl[10]];Yt.add(bl[10].root);function il(n,t,e,i){const s=new ne,r=Ge(s),o=Ge(s,0,2.88,0),a=Ge(s,.18,1.9,-3.56),c=(h,f,d,u,g,x,p=t)=>D(r,h,f,d,u,g,x,p,xe);s.position.set(-29,0,-5),D(r,0,1.41,.4,2.04,1.93,3.8,t,Mi),D(r,0,1.56,1,1.98,1.6,2.84,Je,Mi),c(0,1.51,-1.96,.28,.33,3.42).rotation.x=.13,c(0,1.99,-3.48,.15,1.4,.58,e).rotation.x=-.25,c(0,1.64,-3,1.9,.12,.43,e),c(0,2.47,-.15,1.02,.37,1.92),c(0,2.66,0,.19,.52,.19,lt),c(0,1.66,2.29,.062,1.12,.08,lt).rotation.x=-.36,c(0,.84,1.81,.39,.2,.29,nt);for(const h of[-1,1]){c(h*.67,1.57,1.98,.061,1.12,.08,lt).rotation.x=-.26,c(h*1.013,1.29,-.08,.054,.064,.24,sn),c(h*.514,2.46,-.57,.045,.24,.71,lt);for(let f=0;f<4;f++)c(h*.542,2.46,-.8+f*.15,.028,.19,.04,sn).rotation.x=.32;c(h*.92,1.69,-3,.12,.1,.24,h<0?16728116:3470483),c(h*.152,1.66,-3.39,.025,.13,.38,nt).rotation.x=-.25,c(h*.92,.11,.31,.11,.16,3.14,lt),c(h*.92,.21,1.92,.11,.16,.51,lt).rotation.x=-.42;for(const f of[-1,1])c(h*.76,.45,.28+f*.83,.09,.91,.11,lt).rotation.z=h*.48;c(h*.946,1.42,.19,.09,1.08,1.24),c(h*.99,1.63,.19,.07,.56,.98,Je),c(h*1.01,1.14,.24,.055,.15,1.26,e),i===0?(c(h*1.08,1,-.38,.05,.54,.17,nt),c(h*1.08,1,-.38,.05,.17,.54,nt)):i===1?(c(h*1.13,.97,-.38,1.15,.12,.66,e).rotation.z=h*.28,D(r,h*1.33,1.19,-.4,.52,.56,1.8,t,Mi)):(D(r,h*.93,.24,.36,.53,.52,3.44,e,Mi),c(h*.51,2.42,-.45,.42,.48,1.68,lt))}for(let h=0;h<3+i;h++){const f=Ge(o);f.rotation.y=h*2*W/(3+i),D(f,1.56,0,0,3.09,.045,.18,Et),D(f,2.73,0,0,.066,.053,.188,nt),D(f,3,0,0,.27,.055,.19,e)}for(let h=0;h<2;h++)D(a,0,0,0,.06,1.36,.1,Et).rotation.x=h*W/2;c(0,2.58,-3.35,.17,.12,.36,nt).rotation.x=-.25,c(0,1.62,-1.43,.68,.26,.12,lt);for(const h of[-1,1])c(h*.22,1.62,-1.51,.19,.16,.08,16729648),c(h*.146,1.65,-2.62,.02,.16,.27,e).rotation.x=.13;Ve(r);function l(h,f,d){o.rotation.y+=h*(d?33:5),a.rotation.x+=h*(d?53:8)}return{root:s,home:s.position.clone(),yaw:0,name:n,color:t,accent:e,index:4,canFly:!0,radius:3.72,animate:l}}const Mm=[il("Lifeguard",15348518,nt,0),il("Falke",2109264,3996916,1),il("Seestern",16756001,1663660,2)],xs=il("Bundeswehr · Adler",5793855,2700073,1);xs.root.position.set(-336,0,-300);xs.yaw=xs.root.rotation.y=W/2;xs.home.copy(xs.root.position);sl(xs.root,1.05,1.56,-.22);Yt.add(xs.root);const Ws=[..._5,Mm[0],xs];Yt.add(Ws[4].root);function v5(n){const[t,e,i]=xm[[12,14,18][n]];return T0(t,6,6,e,i,[12,14,18][n])}function Hi(n){const t=n;return t.material=t.material.clone(),t.material.color}const ph=[Hi(Re.children[0])],ym=[],M5=Hi(Re.children[1]);for(const{arm:n,leg:t,knee:e}of w0)ph.push(Hi(n.children[0]),Hi(n.children[1])),ym.push(Hi(t.children[1]),Hi(e.children[0]));for(const n of Re.children.slice(2,5))n.visible=!1;D(Re,0,.86,0,.43,.45,.44,16039054,xe);D(Re,0,.775,.222,.086,.016,.012,8731690,xe);for(const n of[-1,1])D(Re,n*.219,.844,0,.065,.114,.095,16039054,xe),D(Re,n*.092,.93,.221,.079,.016,.018,6831921,xe).rotation.z=.085*n,D(Re,n*.17,.326,-.158,.032,.5,.026,1518403,xe);D(Re,0,.308,-.175,.273,.236,.05,1321018,xe);Xt(Re,"MW",0,.31,-.207,.236,.087,W);const R0=[];function El(n,t,e,i,s,r){const o=D(Re,n,t,e,i,s,r,Et,xe);return R0.push(Hi(o)),o}const y5=El(0,1.04,0,.47,.16,.48),xp=El(0,.92,-.19,.47,.34,.17),S5=[-1,1].map(n=>{D(Re,n*.092,.86,.22,.043,.063,.023,Et,xe),D(Re,n*.087,.877,.234,.012,.014,.006,nt);const t=El(n*.275,.77,-.085,.14,.53,.18);t.rotation.z=n*.16;const e=El(n*.204,.935,.111,.071,.18,.16),i=D(Re,n*.25,.965,-.085,.15,.07,.19,se,xe);return{braid:t,bang:e,tie:i}}),Sm=D(Re,0,1.112,0,.521,.183,.522,vr,xe),bm=D(Re,0,1.054,.285,.526,.055,.26,vr,xe),wu=D(Re,0,.615,-.117,.6,.24,.42,vr,xe),b5=D(Re,0,1.128,.261,.125,.076,.013,nt,xe),E5=[-1,1].map(n=>D(Re,n*.075,.457,.175,.017,.19,.02,nt));ph.push(...[Sm,bm,wu].map(Hi));function w5(n,t,e,i,s){Em.forEach((r,o)=>r.visible=e===4+o),wm.forEach((r,o)=>r.visible=s===3+o),ph.forEach(r=>r.setHex(i)),R0.forEach(r=>r.setHex(t)),ym.forEach(r=>r.setHex(s===2?i:2571349)),M5.setHex(s===1?i:s===2?nt:se),Sm.visible=bm.visible=b5.visible=e===0,wu.visible=s===1,E5.forEach(r=>r.visible=wu.visible),xp.scale.y=e===1?.73:.34,xp.position.y=e===1?.72:.92,y5.scale.x=n?.5:.47;for(const{braid:r,bang:o,tie:a}of S5)r.visible=a.visible=e===2,o.scale.y=e===1?.64:n?.36:.15,o.position.y=1.02-o.scale.y/2,o.position.x=Math.sign(o.position.x)*(n?.229:.205)}function C0(n,t,e,i,s){const r=T0(n,t,e,i,nt,s);return r.yaw=r.root.rotation.y=0,{...r,color:i,accent:nt,max:38}}const T5=C0("FLASH",450,-334,16738343,24),_s=C0("Polizei",-39,-198,1205716,3),di=C0("Feuerwehr",-26,-198,15020075,2),Ii=6123848,xi=3424305,uf=10851431;function sl(n,t,e,i){for(const s of[-1,1]){for(const[r,o,a]of[[0,.21,nt],[.014,.125,Et]])D(n,s*(t+r),e,i,.025,o,.61,a),D(n,s*(t+r),e,i,.025,.61,o,a);[Et,15218990,16763689].forEach((r,o)=>D(n,s*t,e+.1-o*.1,i-.65,.035,.1,.45,r))}}function df(n,t,e,i){const s=Ge(Yt,e,0,i),r=Ge(s),o=[];s.userData.army=!0,s.rotation.y=W/2;const a=n===0,c=n===2,l=a?.43:c?.61:.52,h=(u,g,x,p,m,M,v=Ii)=>D(r,u,g,x,p,m,M,v,xe),f=a?2:c?2.12:1.55,d=a?1.38:c?1.23:1;for(const u of[-1,1]){for(const g of[-1,1]){const x=Ge(s,u*d,l,g*f);o.push(x);for(const[p,m,M,v]of[[0,2*l,.55,Et],[.29,l*1.35,.1,Ii],[.35,l*.61,.07,xi]])D(x,u*p,0,0,m,M,m,v,is).rotation.z=W/2;if(!a)for(let p=0;p<14;p++){const m=p*W/7;D(x,0,l*Math.cos(m),l*Math.sin(m),.58,.075,.13,lt).rotation.x=m}Ve(x)}if(h(u*.84,1,a?2.71:c?2.99:2.26,.39,.2,.13,16774333),h(u*.88,1,a?-2.71:c?-3:-2.26,.26,.17,.1,16725540),a){h(u*d,.5,0,.68,.86,4.7,Et);for(let g=-3;g<=3;g++)D(r,u*1.69,.49,g*.57,.53,.1,.53,Ii,is).rotation.z=W/2,D(r,u*1.76,.49,g*.57,.25,.08,.25,xi,is).rotation.z=W/2;for(let g=-11;g<=11;g++)h(u*d,.092,g*.215,.76,.14,.145,lt);for(let g=-3;g<=3;g++)h(u*1.53,1.06,g*.68,.55,.44,.66,[xi,Ii,uf,Ii][(g+3)%4])}else h(u*d,1.24,c?2.1:1.55,.65,.16,1.42,xi),h(u*(d+.17),2.02,c?2.4:1.01,.22,.38,.2,Et),h(u*d,.75,0,.52,.15,1.52,lt)}if(a){h(0,1.02,0,2.85,.78,5.42),h(0,1.42,-.15,2.82,.38,4.42,xi),h(0,1.96,-.24,2.48,.89,2.85).rotation.y=.02,D(r,0,2.48,-.64,1,.22,1,xi,is),h(0,2.67,-.39,.51,.23,.27,Je),h(-.93,2.97,-1.34,.04,1.61,.04,Et);for(const[u,g,x,p]of[[2.55,.25,3.8,Ii],[1.51,.49,1.24,xi],[4.26,.4,.6,xi],[4.57,.26,.035,Et]])D(r,0,2,u,g,x,g,p,is).rotation.x=W/2;sl(r,1.275,1.99,0);for(let u=0;u<8;u++)h(0,1.435,-1.74-u*.11,1.8,.07,.07,Et)}else{const u=c?2.57:2.1,g=c?3:2.25;h(0,1.1,0,u,.83,2*g),h(0,.68,g,u+.2,.22,.18,Et),h(0,1.21,g,.99,.52,.11,Et);for(let M=-3;M<=3;M++)h(M*.137,1.21,g+.075,.065,.46,.05,Ii);const x=c?2.18:1.93,p=c?2:-.38,m=c?1.9:3.26;h(0,x,p,u-.19,c?1.25:.9,m,Je),h(0,x+(c?.68:.49),p,u,.2,m+.14);for(const M of[-1,1]){for(const v of[-1,0,1])h(M*(u/2-.07),x,p+v*(m/2-.06),.16,c?1.26:.96,.16);h(M*(u/2-.03),1.31,p,.14,.59,m-.25,xi)}if(c){h(0,2.12,-1.03,2.68,1.85,3.85,Ii);for(let M=0;M<6;M++)h(0,2.19,-2.81+M*.71,2.75,1.79,.1,xi);h(0,2.02,-2.99,2.19,1.67,.09,xi),sl(r,1.36,2.18,-.34)}else D(r,0,1.62,-2.26,1.04,.39,1.04,Et,is).rotation.x=W/2,D(r,0,1.62,-2.47,.65,.08,.65,Ii,is).rotation.x=W/2,h(0,2.51,-.61,1.92,.1,2.25,lt),h(0,2.71,-.89,1.54,.35,1.41,uf),sl(r,1.1,1.25,.28)}return Ve(r),{name:t,root:s,wheels:o,yaw:W/2,truck:a||c,r:l,radius:a||c?3.14:2.38,home:s.position.clone(),color:Ii,accent:uf,max:a?17:c?25:37}}const A5=[df(0,"Panzer",-306,-243),df(1,"Geländewagen",-306,-255),df(2,"Transport-LKW",-306,-231)],Uo=[T5,_s,di,...A5];for(const n of[di,_s]){const t=n.root,e=n===di;if(e){D(t,0,1.72,-.67,2.1,1.95,2.96,13182504);for(const i of[-1,1]){D(t,i*1.06,1.7,-.7,.06,1.46,2.44,sn);for(let s=0;s<7;s++)D(t,i*1.1,1.1+s*.2,-.7,.04,.034,2.4,lt);D(t,i*.4,2.8,-.25,.1,.1,3.8,nt)}for(let i=0;i<11;i++)D(t,0,2.8,-2+i*.34,.8,.08,.08,nt);D(t,0,1.77,1.26,2,1.62,1.03,15546927),D(t,0,2.05,1.8,1.9,.8,.08,Je)}for(const i of[-1,1]){D(t,i*1.12,1,0,.05,.38,3.7,e?16771584:nt),Xt(t,e?"112":"POLIZEI",i*1.16,1.05,0,1.76,.36,i*W/2);const s=D(t,i*.58,e?2.83:1.88,e?1.26:0,.74,.3,.44,2255850);s.name=i===1?"right":"left",s.material=new mn({color:2112175})}}const P0=Ge(Yt),fr=new Map,pf=new Zi,_p=new tc(1,1,1,1,.13);function mf(n,t,e,i,s,r){const o=Do[n].root;o.updateMatrixWorld(!0);const a=new pe().makeRotationY(s).scale(new I(r,r,r)).setPosition(t,e,i).multiply(o.matrixWorld.clone().invert());o.traverseVisible(c=>{if(!(c instanceof ue)||c.material.map||!c.material.color)return;const l=c.geometry===xe?_p:c.geometry;fr.has(l)||fr.set(l,[]);const h=a.clone().multiply(c.matrixWorld);for(let f=0;f<(c instanceof Ai?c.count:1);f++){const d=new pe;c instanceof Ai&&c.getMatrixAt(f,d);const u=h.clone().multiply(d),g=l===_p&&new I().setFromMatrixScale(u).length()<.58;g&&!fr.has(pf)&&fr.set(pf,[]),fr.get(g?pf:l).push([u,c.material.color])}})}let R5=0;for(const n of[-1,1])for(let t=-2;t<=2;t++)mf([2,4,28,9,6,5,7,29,8,11][R5++],n*13.35,20.23,t*4.65,-n*1.35,.68),mf(15+t+(n>0?5:0),t*4.5,20.25,n*13.5,n>0?W:0,.56),mf([3,24,10,25,26][t+2],t*4.5,22.7,n*16.65,(n>0?W:0)+.25,.56);const C5=new tn({roughness:.29,metalness:.28});for(const[n,t]of fr){const e=new Ai(n,C5,t.length);t.forEach(([i,s],r)=>{e.setMatrixAt(r,i),e.setColorAt(r,s)}),P0.add(e)}fr.clear();function P5(n){P0.visible=n.y>8&&Math.hypot(n.x,n.z)<100}P0.visible=!1;const Em=Array.from({length:10},()=>Ge(Re)),wm=Array.from({length:10},()=>Ge(Re));function wi(n,t,e,i,s,r,o,a=0){const c=D(Em[n],t,e,i,s,r,o,Et,Mi);R0.push(Hi(c)),c.rotation.z=a}wi(0,0,1.22,-.09,.36,.33,.36);wi(1,0,1.09,-.29,.21,.23,.22);wi(1,0,.81,-.32,.19,.59,.19,-.22);for(let n=0;n<7;n++){const t=n*W/6;wi(2,.258*Math.cos(t),.97+.19*Math.sin(t),.01,.22,.21,.49),wi(3,0,1.15,-.21+n*.07,.134,.21+.08*Math.sin(t),.14),wi(4,.26+.058*Math.sin(n*2),1-n*.081,.05,.15,.16,.17)}wi(5,-.05,1.06,.165,.54,.2,.24,.31);for(const n of[-1,1]){wi(6,n*.23,1.145,-.05,.26,.27,.25),wi(7,n*.231,.869,0,.143,.54,.44);for(let t=0;t<4;t++)wi(8,n*(.055+.06*t),1.1,.08,.113,.28-t*.026,.37,-n*.145*t);for(let t=0;t<5;t++)wi(9,n*(.225+.032*Math.sin(2*t)),.96-.098*t,-.045,.168,.22,.33)}function en(n,t,e,i,s,r,o,a,c=0){const l=D(wm[n],t,e,i,s,r,o,a??nt,xe);a===void 0&&ph.push(Hi(l)),l.rotation.z=c}for(let n=0;n<10;n++)en(n,0,.343,0,.548,.645,.362);for(const n of[-1,1])en(0,n*.188,.38,.187,.12,.58,.04,Et),en(1,n*.112,.56,.206,.07,.29,.042,nt,-n*.9),en(2,n*.185,.445,.203,.13,.43,.048,16763682),en(3,n*.263,.563,0,.245,.21,.448,lt,-n*.28),en(4,n*.15,.36,.197,.16,.17,.04,9659191),en(5,n*.16,.28,.198,.085,.61,.038,nt),en(6,n*.13,.5,.195,.11,.44,.037,Et),en(7,n*.13,.53,.2,.1,.41,.035,1582137,-n*.54),en(8,n*.218,.06,.02,.22,.39,.39,void 0,n*.26),en(9,n*.16,.48,.2,.27,.12,.05,se,n*.48);en(0,0,.36,.21,.034,.6,.03,sn);en(1,0,.035,0,.59,.21,.392);en(2,0,.22,.211,.56,.09,.04,nt);en(3,0,.4,.195,.27,.28,.055,3988974,.785);en(4,0,.649,0,.63,.128,.47,14042155);en(5,0,.14,.22,.557,.085,.03,Et);en(6,0,.253,.22,.42,.31,.045,2505043);en(7,0,.56,.224,.082,.23,.04,16725044);en(8,0,.203,0,.579,.088,.4,16764744);en(9,0,.685,0,.6,.096,.43,1651785);const Tm=["auto","v8","marine","rotor","pony","whinny","f1"],mh=new Map;let Gn,Ns=0,Tu="city",Au="";const wl=document.getElementById("sound");function gh(){const n=document.hidden||!document.getElementById("portal").hidden,t=Tu+Ns+n;if(Au!==t){Au=t;for(const[e,i]of mh){const s=!n&&Ns===0&&Tu===e?.53:0;i.gain.gain.setTargetAtTime(s,i.gain.context.currentTime,e==="skid"||Ns!==0||n?.035:.48)}}}async function L5(n,t){const e=await fetch("./audio/"+t+".mp3");if(!e.ok)throw Error(t);const i=await n.decodeAudioData(await e.arrayBuffer()),s=n.createBufferSource(),r=n.createGain();r.gain.value=0,s.buffer=i,s.loop=!0,s.connect(r).connect(n.destination),t!=="whinny"&&s.start(),mh.set(t,{source:s,gain:r}),Au="",gh()}function Am(){if(!window.AudioContext){wl.hidden=!0;return}if(!Gn){const n=Gn=new AudioContext;for(const t of["city","skid","metal","ride",...Tm])L5(n,t).catch(()=>{wl.title="Ton konnte nicht vollständig geladen werden"})}Gn.resume().catch(()=>{})}document.addEventListener("visibilitychange",()=>{document.hidden?Gn?.suspend():Gn&&Ns!==2&&Gn.resume().catch(()=>{}),gh()});function I5(n,t,e){gh();const i=mh.get("skid");if(!i)return;const s=i.gain.context.currentTime;i.gain.gain.setTargetAtTime(Ns===2||e||document.hidden?0:t*.65,s,.055),i.source.playbackRate.setTargetAtTime(.87+.25*t,s,.08)}let vp=0;function D5(n,t,e,i){if(!Gn)return;const s=Gn.currentTime;for(const r of Tm){const o=mh.get(r);if(!o)continue;const a=Ns!==2&&!e&&!document.hidden;if(r==="whinny"){if(a&&i&&s>vp){vp=s+12+Math.random()*22;const l=Gn.createBufferSource();l.buffer=o.source.buffer,l.connect(o.gain),l.start()}o.gain.gain.setTargetAtTime(a&&i?.34:0,s,.08);continue}const c=r==="pony"?.52+Math.abs(t)*.062:r==="rotor"?1:.66+Math.min(.94,Math.abs(t)/(r==="f1"?48:33));o.source.playbackRate.setTargetAtTime(c,s,.15),o.gain.gain.setTargetAtTime(a&&n===r&&(r!=="pony"||Math.abs(t)>.45)?.41:0,s,.08)}}const Tl=document.getElementById("radio");wl.onclick=()=>Tl.hidden=!Tl.hidden;["1 · City-Action","2 · Offroad-Metal","3 · Reitmusik","Nur Effekte","Ton aus"].forEach((n,t)=>{const e=document.createElement("button");e.textContent=n,Tl.append(e),e.onclick=()=>{Ns=t<3?0:t-2,t<3&&(Tu=["city","metal","ride"][t]),Tl.hidden=!0,wl.textContent=t<3?"♫ Radio "+(t+1):n,Am(),gh()}});let sa;function Rm(n){if(!Gn)return;if(n&&!sa){const e=Gn.createOscillator(),i=Gn.createGain();i.gain.value=0,e.type="triangle",e.connect(i).connect(Gn.destination),e.start(),sa={tone:e,level:i}}if(!sa)return;const t=Gn.currentTime;sa.tone.frequency.value=Math.floor(t*2)%2?440:585,sa.level.gain.setTargetAtTime(n&&!document.hidden&&Ns!==2?.18:0,t,.03)}const Xs=n=>document.getElementById(n),Ho=document.createElement("div");Ho.id="response";Ho.innerHTML='<div id="dispatch"></div><button id="beacon">Blaulicht</button><button id="horn">Martinshorn</button><button id="help"></button>';Xs("roadHud").append(Ho);Ho.hidden=!0;const Ks=new ne,qs=new ne,rs=new ne,Ls=new ne;Yt.add(Ks,Ls);Ks.add(qs,rs);D(qs,0,.7,0,4,1.1,2,15905059);D(qs,.36,1.52,0,2.1,.8,1.78,3490659);D(qs,-1.62,1.56,0,1.14,.12,2,16748050).rotation.z=.88;for(const n of[-1,1])for(const t of[-1,1])D(qs,n*1.35,.46,t*.98,.75,.75,.3,1185830,new on(.5,.5,1,14).rotateX(Math.PI/2));for(let n=0;n<5;n++)D(qs,n*1.8-3.6,.6,2,.75,1.2,.75,16737587,new zn(.5,1,10)),D(qs,n*1.8-3.6,.52,2,.47,.21,.47,16777215);for(let n=0;n<17;n++){const t=D(rs,Math.sin(n*8)*3,0,Math.cos(n*23)*1.5,1.7,1,1.7,16748312,new zn(.65,1,7));t.material=new mn({color:[16736294,16756244,16768312][n%3]})}for(let n=0;n<40;n++)D(Ls,0,0,0,.38,.38,.38,n%3?3788031:11534335,new Qa(.5));const xh=new ne;Ks.add(xh);D(xh,0,8,0,2,3,2,16760118,new zn(.5,1,8).rotateZ(Math.PI));for(let n=0;n<4;n++)Xt(xh,"EINSATZ",Math.sin(n*Math.PI/2)*1.6,10,Math.cos(n*Math.PI/2)*1.6,5.6,1,n*Math.PI/2);let fo,Fs=!1,zs=!1,xo=!1,ao=0,Sa=!1;const Va=Ks.position;function U5(){return Ks.visible?[Va.x,Va.z]:void 0}function L0(){Ks.visible=Ls.visible=!1,Ho.hidden=!0,fo=void 0,Fs=zs=xo=Sa=!1,ao=0,Rm(!1);for(const n of[di,_s])Cm(n,!1)}function Cm(n,t){for(const e of["left","right"]){const i=n.root.getObjectByName(e);i.material.color.setHex(t&&performance.now()%440<220==(e==="left")?6486783:1653180),i.scale.y=t?.46:.3}}L0();function N5(n){L0(),fo=n,Fs=!0,Ks.visible=!0;const[t,e]=[[-125,-150],[75,-270],[-175,-350],[125,-430],[25,-110],[175,-550]][Math.floor(Math.random()*6)];Va.set(t,0,e-5),rs.visible=n===di,qs.visible=!rs.visible}Xs("beacon").onclick=()=>Fs=!Fs;Xs("horn").onclick=()=>zs=!zs;Xs("help").onclick=()=>{Sa||(xo=!0)};function F5(n,t){const e=n===di||n===_s;Ho.hidden=!e||t,Rm(e&&zs&&!t);for(const i of[di,_s])Cm(i,i===n&&Fs);Xs("beacon").classList.toggle("on",Fs),Xs("horn").classList.toggle("on",zs),e||(Fs=zs=!1,xo=!1,Ls.visible=!1)}function z5(n,t,e){if(!fo&&t!==di&&t!==_s)return;const i=performance.now()/1e3;Ls.visible=!1;const s=Xs("dispatch"),r=Xs("help");if(r.hidden=!0,s.textContent=Sa?"Einsatz geschafft!":fo?"Anderes Einsatzfahrzeug benötigt":"Freie Fahrt · Aufträge in der Leitstelle",!fo||Sa||(xh.position.y=Math.sin(i*3)*.65,rs.children.forEach((d,u)=>{d.scale.y=(4+2*Math.sin(u+i*6))*(1-ao),d.position.y=d.scale.y/2}),t!==fo))return;const o=t.root.position,a=Va.x-o.x,c=Va.z-o.z,l=Math.hypot(a,c),h=["↑","↖","←","↙","↓","↘","→","↗"][Ue.euclideanModulo(Math.round((Math.atan2(a,c)-t.yaw)*4/Math.PI),8)],f=rs.visible?"Brand":"Unfall";if(s.textContent=f+" · "+h+" "+Math.round(l)+" m"+(l<19?" · Anhalten":""),l>=19||Math.abs(e)>1){xo=!1;return}r.hidden=!1,r.textContent=xo?Math.floor(ao*100)+" %":rs.visible?"Wasser marsch!":"Unfallhilfe",xo&&(s.textContent=rs.visible?"Lösche Brand …":"Sichere Unfallstelle …",ao=Math.min(1,ao+n/3),rs.visible&&(Ls.visible=!0,Ls.children.forEach((d,u)=>{const g=(i*1.72+u/40)%1;d.position.set(o.x+a*g,2.9+g*7-g*g*9,o.z+c*g+g*.36*Math.sin(16*i+u))})),ao>=1&&(Sa=!0,Ks.visible=Ls.visible=!1,r.hidden=!0,Fs=zs=!1,s.textContent="Einsatz geschafft!"))}function O5(n){return zs&&(n===di||n===_s)}const Pm='meta[name="game-version"]',Ga=document.querySelector(Pm).content,ba=document.querySelector("#checkUpdate"),Lm=document.querySelector("#updateNotice"),Mp=document.querySelector("#updateText"),Al=document.querySelector("#installUpdate"),Rl=document.querySelector("#later");ba.textContent=Ga+" · Nach Updates suchen";let rl="",Im="",ol=0;const _o=new URL(location.href),Dm=_o.searchParams.get("mwUpdate");Dm&&(_o.searchParams.delete("mwUpdate"),history.replaceState(history.state,"",_o));function fa(n,t=!1){if(Mp.textContent=n,n.includes("Monster Wheels")){const e=new Image;e.src="./monster-wheels.webp",e.alt="Monster Wheels",e.className="wordmark";const[i,s]=n.split("Monster Wheels");Mp.replaceChildren(i,e,s)}Lm.hidden=!1,Al.hidden=!t,Rl.textContent=t?"Später":"OK"}Dm===Ga&&fa("Update installiert · Monster Wheels "+Ga);function B5(n){if(!/^\d+\.\d+\.\d+$/.test(n))return!1;const t=n.split(".").map(Number),e=Ga.split(".").map(Number);return(t[0]-e[0]||t[1]-e[1]||t[2]-e[2])>0}async function Nr(n=!1,t=!1){if(ba.disabled||!n&&(document.hidden||Date.now()-ol<3e4))return;ol=Date.now(),ba.disabled=Al.disabled=Rl.disabled=!0,n&&fa(t?"Update wird vorbereitet …":"Suche nach Updates …");const e=new AbortController,i=setTimeout(()=>e.abort(),9e3);try{const s=new URL("./index.html",_o);s.searchParams.set("check",String(ol));const r=await fetch(s,{cache:"no-store",signal:e.signal});if(!r.ok)throw Error();const o=new DOMParser().parseFromString(await r.text(),"text/html"),a=o.querySelector(Pm)?.content;if(!a||!/^\d+\.\d+\.\d+$/.test(a))throw Error();if(!B5(a)){n&&fa("Monster Wheels "+Ga+" ist aktuell.");return}if(t&&a===rl){const c=Array.from(o.querySelectorAll("script[type=module][src],link[rel=stylesheet]"));if(!c.length)throw Error();await Promise.all(c.map(async l=>{const h=new URL(l.getAttribute("src")||l.getAttribute("href"),s);if(h.origin!==location.origin)throw Error();const f=await fetch(h,{signal:e.signal});if(!f.ok||f.headers.get("content-type")?.includes("text/html"))throw Error();await f.arrayBuffer()})),_o.searchParams.set("mwUpdate",a),location.replace(_o.href);return}rl=a,(n||a!==Im)&&fa("Update "+a+" verfügbar. Beim Installieren startet das Spiel neu.",!0)}catch{n&&fa("Update gerade nicht erreichbar. Du kannst weiterspielen und es später erneut versuchen.",!!rl)}finally{clearTimeout(i),ba.disabled=Al.disabled=Rl.disabled=!1}}Rl.onclick=()=>{Lm.hidden=!0,Im=rl};ba.onclick=()=>Nr(!0);Al.onclick=()=>Nr(!0,!0);window.addEventListener("online",()=>{ol=0,Nr()});document.addEventListener("visibilitychange",()=>Nr());window.addEventListener("pageshow",()=>Nr());setInterval(()=>Nr(),6e4);Nr();const Wa=1800,Vo=new Qe,Xa=new An(new Float32Array(Wa*12),3).setUsage(Wl),vo=new An(new Float32Array(Wa*16),4).setUsage(Wl);Vo.setAttribute("position",Xa);Vo.setAttribute("color",vo);const Um=[];for(let n=0;n<Wa*4;n+=4)Um.push(n,n+1,n+2,n+1,n+2,n+3);Vo.setIndex(Um);Vo.setDrawRange(0,0);const Nm=new ue(Vo,new mn({vertexColors:!0,transparent:!0,side:In,depthWrite:!1}));Nm.frustumCulled=!1;Yt.add(Nm);let gf=0,al=0;const xf=[new I,new I];let co=!1,Mo=0;function rc(){Mo=0,co=!1}function k5(n,t,e,i){if(!i||e<6)return rc(),0;const s=Ue.smoothstep(e,7,23)*t;return Mo=Ue.damp(Mo,s,s===0?9:6,n),Mo*.31}function H5(n,t,e){const i=Math.abs(Mo);if(i<.12){co=!1;return}const s=Math.cos(t),r=Math.sin(t);co&&Math.hypot(xf[0].x-n.x,xf[0].z-n.z)>6&&(co=!1);for(let o=0;o<2;o++){const a=e[o*2].position,c=n.x+s*a.x+r*a.z,l=n.z-r*a.x+s*a.z,h=xf[o];if(co){const f=Math.hypot(c-h.x,l-h.z);if(f<.16)continue;const d=.16*(l-h.z)/f,u=.16*(h.x-c)/f,g=gf*4;for(let x=0;x<4;x++){const p=x%2?1:-1;Xa.setXYZ(g+x,(x<2?h.x:c)+p*d,.048,(x<2?h.z:l)+p*u),vo.setXYZW(g+x,.009,.009,.012,.12+i*.65)}gf=(gf+1)%Wa,al=Math.min(al+1,Wa),Vo.setDrawRange(0,al*6),Xa.needsUpdate=vo.needsUpdate=!0}h.set(c,0,l)}co=!0}function V5(n,t){let e=0;for(let i=0;i<al*4;i+=4){if(!vo.getW(i))continue;const s=Xa.getX(i)-n,r=Xa.getZ(i)-t;if(!(s*s+r*r>10.24)){for(let o=0;o<4;o++)vo.setW(i+o,0);e++}}return e&&(vo.needsUpdate=!0),e}const G5=new si(1,14,10),_f=new zn(1,1,6);function Oe(n,t,e,i,s,r,o,a,c=G5){return D(n,t,e,i,s,r,o,a,c)}const Ea=1316377,yp=16772308;function W5(n,t){const e=new ne,i=new ne,s=new ne;e.add(i),i.add(s),Yt.add(e);const r=n?[7439507,9018020,5399410][t%3]:[12482880,10310697,12814670][t%3],o=n?13292759:13736543,a=[];if(Oe(i,0,.53,0,.52,.52,n?1.18:.82,r),Oe(i,0,.39,.2,.48,.38,.72,o),n){Oe(i,0,.43,-.82,.35,.32,.78,r),Oe(i,0,.78,.62,.44,.61,.45,r).rotation.x=.36;for(let l=0;l<12;l++){const h=l*2.4;Oe(i,.43*Math.sin(h),.53+.47*Math.cos(h),.55*Math.cos(l*4),.081,.065,.115,5399665)}}s.position.set(0,n?1.12:.94,.77),Oe(s,0,0,0,.42,.4,.46,r),Oe(s,0,-.08,.32,.36,.28,.3,n?o:8406819);for(const l of[-1,1]){if(!n)Oe(s,.26*l,.33,-.12,.112,.14,.08,5648412),Oe(s,.26*l,.35,-.06,.072,.089,.036,14850938),Oe(s,.12*l,-.04,.595,.05,.038,.03,Ea);else{Oe(s,.125*l,-.093,.51,.167,.137,.135,yp);for(let h=0;h<3;h++)Oe(s,.31*l,-.08-h*.046,.58,.24,.009,.012,yp).rotation.z=l*(.18-h*.18)}Oe(s,.296*l,.092,.298,.078,.082,.077,Ea),Oe(s,.299*l,.12,.362,.024,.024,.019,16777215);for(const h of[-1,1]){const f=n?Oe(e,l*(h===1?.59:.17),.16,h===1?.22:-1.55,.18,.09,.46,r):Oe(e,l*.305,.245,h*.48,.139,.275,.14,6501400);f.rotation.y=l*(n?-.55:.04),a.push(f)}}n&&Oe(s,0,.013,.62,.092,.066,.059,Ea),Ve(s),Ve(i);const c=(n?1.07:.96)*(t%4===2?.76:1);return e.scale.setScalar(c),{group:e,body:i,head:s,limbs:a,seal:n}}function Fm(){const n=new ne,t=new ne;Yt.add(n),n.add(t),t.position.z=-1.24;const e=3362665;Oe(n,0,0,.15,.61,.62,2.1,e),Oe(n,0,-.23,.42,.57,.45,1.81,13885664),Oe(n,0,.88,-.15,.12,1.25,.55,e,_f).rotation.x=-.33,Oe(t,0,0,-.63,.32,.33,1.18,e);for(const i of[-1,1]){Oe(t,0,i*.31,-1.62,.105,1.32,.37,e,_f).rotation.x=i>0?-.56:W+.56,Oe(n,i*.83,.04,.16,.24,1.63,.51,e,_f).rotation.z=-i*1.35,Oe(n,i*.362,.125,1.72,.071,.071,.086,Ea);for(let s=0;s<3;s++)Oe(n,i*.543,.04,.84+s*.125,.034,.21,.023,Ea)}return Ve(n),Ve(t),{g:n,tail:t}}const I0=(n,t)=>new I(ls.x+t*Math.sin(n),0,ls.z+t*Math.cos(n));function X5(n,t){for(let e=0;e<160;e++){const i=n+(e%2?1:-1)*Math.ceil(e/2)*.003;let s=!0;for(let r=0;r<200;r++){const o=r*W/100,a=i+.009*Math.sin(o),c=(t+14)*.5*Se(Math.cos(o)*1.24,-1,1)+(t-14)*.5;if(c<0)continue;const l=I0(a,Hs(a)+c);if(l.z>894||cs(l.x,l.z,1.2,1.1)){s=!1;break}}if(s)return i}return n}const q5=[3.09,3.24,2.82,3.48,2.31,2.08,1.41,1.29,.19,-.24,-1.1,-1.24,-2.05,-2.24].map((n,t)=>{const e=X5(n,t<4?5:21);return{...W5(t%2===1,t),angle:e,limit:t<4?5:21}}),Y5=Array.from({length:6},Fm),Z5=Array.from({length:6},Fm);function Sp(n,t){const e=t*(.048+n*.002)+n*1.08+W;return I0(e,Hs(e)*(.79+.073*Math.sin(3*e+n)))}let vf=0,Mf=0;function zm(n,t){const e=Math.hypot(t.x-120,t.z-529)<90;Y5.forEach(({g:s,tail:r},o)=>{if(s.visible=e,!e)return;const a=n*.22+o*2.09,c=o%2?1:-1,l=o>=4,h=l?9:2.52,f=l?10:11.6;s.scale.setScalar(.52+.06*(o%2)),s.position.set(120+(l?0:c*8.95)+h*Math.sin(a),(l?8.42:o<2?3.18:5.27)+.32*Math.sin(a*2),529+f*Math.cos(a)),s.rotation.y=Math.atan2(h*Math.cos(a),-f*Math.sin(a)),r.rotation.y=.4*Math.sin(n*5+o)});const i=t.z>246;q5.forEach(({group:s,head:r,body:o,limbs:a,seal:c,angle:l,limit:h},f)=>{if(!i){s.visible=!1;return}const d=n*(.104+.006*(f%4))+f*1.87,u=Se(Math.cos(d)*1.24,-1,1),g=(h+14)*.5*u+(h-14)*.5,x=l+.009*Math.sin(d),p=I0(x,Hs(x)+g);s.visible=p.distanceToSquared(t)<155**2,s.position.copy(p),s.rotation.y=l+Math.atan2(.115*Math.cos(d),-Math.sin(d));const m=Ue.smoothstep(-g,0,2.5),M=n*(c?4:8)+f,v=1-Ue.smoothstep(Math.abs(u),.9,1);s.position.y=m*(-.61+.048*Math.sin(n*3+f))+(c?-.085:.024)*(1-m)+v*.039*Math.sin(M),r.rotation.y=.27*Math.sin(n*1.48+f),r.rotation.x=(c?-.15:.24)+.17*Math.sin(n*1.84+f),o.rotation.x=c?.1*Math.sin(M)*v:0,a.forEach((_,y)=>{_.rotation.x=v*(y===0||y===3?1:-1)*.52*Math.sin(M),c&&(_.rotation.y=(y<2?1:-1)*(.51+.32*Math.sin(M)))})}),i&&n>vf+2&&(Mf=(Mf+1+Math.floor(Math.random()*5))%6,vf=n+3+Math.random()*7),Z5.forEach(({g:s,tail:r},o)=>{if(!i){s.visible=!1;return}const a=Sp(o,n),c=Sp(o,n+.05).sub(a);s.visible=a.distanceToSquared(t)<210**2,s.position.copy(a),s.position.y=-.19+.105*Math.sin(n*2+o),s.rotation.y=Math.atan2(c.x,c.z);const l=Se((n-vf)/1.7,0,1);s.rotation.x=0,o===Mf&&l>0&&l<1&&(s.position.y+=18*l*(1-l),s.rotation.x=.93*(2*l-1)*Math.min(1,12*l,12*(1-l))),r.rotation.y=.44*Math.sin(n*5+o),s.rotation.z=.07*Math.cos(n*3+o)})}const Ui=new Ai(new Ka(1),new tn({color:16777215}),120);Yt.add(Ui);Ui.frustumCulled=!1;Ui.count=0;const Rs=[],Xc=new We;let bp=0;function $5(n,t,e){const i=Math.min(.09,n-bp);if(bp=n,t&&Math.abs(e)>2){t.root.updateMatrixWorld(!0);for(const s of t.wheels){const r=s.getWorldPosition(new I);if(br(r.x,r.z)<.055||t.root.position.y>Qt(r.x,r.z)+1.2)continue;r.y=Qt(r.x,r.z)+.32;const o=Math.sign(s.position.x);for(let a=0;a<Math.ceil(i*46)&&Rs.length<120;a++){const c=new I(o*(1+Math.random()*4),1.2+Math.random()*Math.min(5,Math.abs(e)*.35),-e*(.08+Math.random()*.24)).applyQuaternion(t.root.quaternion);Rs.push({p:r.clone(),v:c,age:0,blue:R1(r.x,r.z),size:.045+Math.random()*.115})}}}for(let s=Rs.length-1;s>=0;s--){const r=Rs[s];r.age+=i,r.v.y-=16*i,r.p.addScaledVector(r.v,i),(r.age>.83||r.p.y<Qt(r.p.x,r.p.z))&&Rs.splice(s,1)}Rs.forEach((s,r)=>{Xc.position.copy(s.p),Xc.scale.set(s.size,s.size*1.32,s.size),Xc.updateMatrix(),Ui.setMatrixAt(r,Xc.matrix),Ui.setColorAt(r,new Gt(s.blue?8775423:6829591))}),Ui.instanceColor&&(Ui.instanceColor.needsUpdate=!0),Ui.count=Rs.length,Ui.visible=!!Rs.length,Ui.instanceMatrix.needsUpdate=!0}const Mr=Array.from({length:144},(n,t)=>new at(t%9*50-200,Math.floor(t/9)*40-630)),Cl=Mr.map((n,t)=>[t-9,t+9,t-1,t+1].filter(e=>Mr[e]&&Mr[e].distanceTo(n)<=50)),Ep=new Map,Ru=new Map;let Pl=0;const Cu=(n,t)=>n*144+t;function j5(){const n=Cl.map(i=>i.slice()),t=[0],e=[];for(;t.length;){const i=t[t.length-1],s=t[t.length-2],r=n[i];if(!r.length){e.push(t.pop());continue}const o=r.indexOf(i+i-s),a=r.findIndex(c=>c!==s);t.push(r.splice(Math.max(0,o>=0?o:a),1)[0])}return e.pop(),e}const mr=j5();function wp(n,t){const e=Mr[t].clone().sub(Mr[n]).normalize();return{dir:e,side:new at(-e.y,e.x).multiplyScalar(2.85)}}function Om(n,t,e){const i=wp(n,t),s=wp(t,e),r=Mr[t],o=Mr[n].clone().add(i.side).addScaledVector(i.dir,9),a=r.clone().add(i.side).addScaledVector(i.dir,-9),c=r.clone().add(s.side).addScaledVector(s.dir,9),l=new e0(a,a.clone().addScaledVector(i.dir,5),c.clone().addScaledVector(s.dir,-5),c);l.arcLengthDivisions=16;const h=a.distanceTo(o);return{start:o,dir:i.dir,turn:l,road:h,length:h+l.getLength()}}const Ll=[];function Bm(n,t){let e=1/0,i=n;for(const s of Cl[t]){if(s===n)continue;const r=Cu(t,s),a=Ll.filter(c=>c.a===t&&c.b===s||c.b===t&&c.c===s).length*6+Math.max(0,8-(Pl-(Ep.get(r)??-10)))+Math.random()*3+(Ru.get(r)??0)*.24;a<e&&(e=a,i=s)}return Ep.set(Cu(t,i),Pl),i}function K5(n,t,e){const i=e>=24?(e-24)*mr.length/2:-1,s=i>=0?mr[i]:(e*53+29)%144,r=i>=0?mr[i+1]:Cl[s][e%Cl[s].length],o=i>=0?mr[i+2]:Bm(s,r),a=[];if(i>=0){D(n,0,1.7,-.85,2.1,1.85,2.7,16029460),D(n,0,2.7,-.85,2.13,.14,2.73,13885662),Xt(n,"CITY CLEAN",0,1.78,-2.23,1.86,.52,Math.PI),D(n,0,2.32,1.4,.4,.42,.4,16759581);for(const c of[-1,1]){const l=new ne;n.add(l),l.position.set(c*1.25,.18,2),a.push(l),D(n,c*1.08,1.52,-.96,.08,.42,2.45,15988702),D(l,0,.2,0,1.95,.28,1.95,14714649,new on(.42,.5,1,16));for(let h=0;h<8;h++)D(l,.92*Math.cos(h*Math.PI/4),0,.92*Math.sin(h*Math.PI/4),.38,.29,.38,h%2?1581101:5397862)}}Ll.push({g:n,light:t,a:s,b:r,c:o,index:i,brush:a,leg:Om(s,r,o),dist:5+e%13,pace:i>=0?7:e===23?16:9+e%5,offset:0,yielding:!1,passed:!1,delay:0,clean:0})}const so=new at,qc=new at;function J5(n,t,e,i,s){Pl+=n;let r=!1;const o=e&&s!==void 0&&t.y<2.8,a=Math.sin(s??0),c=Math.cos(s??0);for(const l of Ll){let h=l.leg;const f=l.g.position.x-t.x,d=l.g.position.z-t.z,u=f*a+d*c,g=Math.abs(f*c-d*a),x=Math.abs(h.dir.x*a+h.dir.y*c)>.72;!o||g>24||u>12?l.passed=!1:l.yielding&&u<-10&&(l.passed=!0);const p=o&&!l.passed&&u>-4&&u<64&&g<(x?10:21),m=l.c-l.b===l.b-l.a,M=l.dist>h.road&&!m,v=p&&!M&&(x||g>8);l.yielding=v||l.yielding&&o&&!l.passed&&u>-10&&u<68&&g<22&&!M;const _=l.dist>=h.road-.35&&l.dist<=h.road,y=Ll.some(z=>z!==l&&(z.a===l.a&&z.b===l.b&&z.dist>l.dist&&z.dist-l.dist<6.7||_&&(z.b===l.b&&z.dist>z.leg.road||z.a===l.b&&z.b===l.c&&z.dist<7)));l.delay=Math.max(0,l.delay-n);const T=l.passed&&x&&g<5&&u<0&&u>-9;if(!y&&!l.delay&&!l.yielding&&!T&&(l.dist+=n*(l.dist>=h.road&&l.c-l.b!==l.b-l.a?Math.min(l.pace,7):l.pace)),l.dist>=h.length){l.dist-=h.length;const z=Cu(l.a,l.b);Ru.set(z,(Ru.get(z)??0)+1),l.a=l.b,l.b=l.c,l.index>=0?(l.index=(l.index+1)%mr.length,l.c=mr[(l.index+2)%mr.length]):l.c=Bm(l.a,l.b),l.leg=h=Om(l.a,l.b,l.c)}if(l.dist<=h.road)so.copy(h.start).addScaledVector(h.dir,l.dist),qc.copy(h.dir);else{const z=(l.dist-h.road)/(h.length-h.road);h.turn.getPointAt(z,so),h.turn.getTangentAt(z,qc)}const R=qc.x,C=qc.y,S=l.yielding?l.index>=0?-2.8:-3.45:0,b=S-l.offset;l.offset=Ue.damp(l.offset,S,l.yielding?5:2,n);const P=t.x-so.x-C*l.offset,N=t.z-so.y+R*l.offset,V=P*C-N*R,k=P*R+N*C;if(e&&t.y<2.8&&Math.abs(V)<2.44&&Math.abs(k)<4.4){const z=2.44-Math.abs(V),X=4.4-Math.abs(k),q=z<X?z*Math.sign(V||1):0,G=z>=X?X*Math.sign(k||1):0,ct=t.x+(q*C+G*R)*.45,yt=t.z+(-q*R+G*C)*.45,Ct=i(ct,yt,2.35);Ct&&(t.x=ct,t.z=yt),l.offset=Ue.clamp(l.offset-q*(Ct?.55:1),l.yielding?-3.6:-2.6,2.6),l.dist=Ue.clamp(l.dist-G*(Ct?.55:1),0,h.length-.001),l.delay=.32,r=!0}l.g.position.set(so.x+C*l.offset,0,so.y-R*l.offset),l.g.rotation.y=Math.atan2(R,C)+b*.065,l.index>=0&&(l.brush.forEach((z,X)=>z.rotation.y+=n*(X?11:-11)),(l.clean-=n)<=0&&(V5(l.g.position.x+R*2,l.g.position.z+C*2),l.clean=.09)),l.light.forEach((z,X)=>{z.material.emissive.setHex(Math.floor(Pl*6)%2===X?1085439:0),z.material.emissiveIntensity=4})}return r}const Q5=[0,1,2].map(v5),{lap:t4,route:e4}=gs;let Tp=0;function n4(n,t,e,i){Tp+=n*18,Q5.forEach((s,r)=>{let[o,a,c]=e4(Tp+t4*r/3+9);const l=t.x-o,h=t.z-a,f=l*Math.cos(c)-h*Math.sin(c),d=l*Math.sin(c)+h*Math.cos(c),u=Math.max(0,1-Math.abs(d)/16)*Math.max(0,1-Math.abs(f)/5.5),g=!e&&t.y<10?(f>0?-1:1)*5.5*u:0;o+=Math.cos(c)*g,a-=Math.sin(c)*g;const x=Math.abs(o)<8&&Math.abs(c)<.35&&a>67?Math.max(0,3.6+.27*(a-67)-.034*(a-67)**2):0,p=Math.max(Qt(o,a),x),m=s.root.userData.push??=new at;m.multiplyScalar(Math.exp(-n*2));const M=new at(t.x-o-m.x,t.z-a-m.y),v=M.length();e&&v<4.35&&Math.abs(t.y-p)<2&&(M.normalize().multiplyScalar(Math.min(.16,(4.35-v)*.48)),m.sub(M),i(t.x+M.x,t.z+M.y,2.4)&&(t.x+=M.x,t.z+=M.y)),s.root.position.set(o+m.x,p,a+m.y);const _=x>0?.27-.068*(a-67):(Qt(o+Math.sin(c),a+Math.cos(c))-Qt(o-Math.sin(c),a-Math.cos(c)))*.5;s.root.rotation.set(-Math.atan(_),c,Math.atan((Qt(o+Math.cos(c),a-Math.sin(c))-Qt(o-Math.cos(c),a+Math.sin(c)))*.5),"YXZ");for(const y of s.wheels)y.rotation.x+=n*18/s.r})}const ua=48,Ap=[16729258,16764470,3407871,10844927].map((n,t)=>{const e=new ii(1,1,1,ua-1),i=new Float32Array(ua*6);for(let r=0;r<ua*2;r++)new Gt(n).multiplyScalar((1-Math.floor(r/2)/ua)**1.4).toArray(i,3*r);e.setAttribute("color",new An(i,3));const s=new ue(e,new mn({vertexColors:!0,transparent:!0,side:In,depthWrite:!1,blending:cl}));return s.visible=!1,s.frustumCulled=!1,Yt.add(s),s});let Yc=0,Zc=0;function D0(n,t,e=0){if(!t){Zc=Yc=0;for(const i of Ap)i.visible=!1;return}Yc+=n,!(Yc<.022)&&(Yc%=.022,Zc=Math.min(ua,Zc+1),Ap.forEach((i,s)=>{const r=i.geometry.attributes.position,o=r.array;o.copyWithin(6,0,o.length-6);for(let a=0;a<2;a++){const c=(s-1.5)*.117+(a-.5)*.15;r.setXYZ(a,t.x-1.33*Math.sin(e)+c*Math.cos(e),t.y+1.23+c*.38,t.z-1.33*Math.cos(e)-c*Math.sin(e))}r.needsUpdate=!0,i.geometry.setDrawRange(0,(Zc-1)*6),i.visible=!0}))}const U0=[];function km(){const n=new ne;return Yt.add(n),n}for(let n=0;n<26;n++){const t=n>=20&&n<=22,e=n>=16&&n<20,i=n===23,s=n%3===0,r=km(),o=t?14165281:e?1204176:i?6422321:[13453657,6790587,14911267,3236937][n%4],a=(l,h,f,d,u,g,x)=>D(r,l,h,f,d,u,g,x);a(0,.68,0,2,.81,4.35,o),a(0,1.31,-.23,1.83,s||t?1:.69,i?1:s||t?3:2.41,2572633),i||a(0,s||t?1.83:1.69,-.23,1.91,.12,s||t?3:2.44,o);const c=[];for(const l of[-1,1]){for(const h of[-1,1])D(r,l*.95,.42,h*1.41,.4,.83,.83,1645603,new on(.5,.5,1,10).rotateZ(W/2));if(a(l*.65,.78,2.2,.46,.21,.08,16776363),t||e){a(l*1.02,.92,0,.08,.3,3.8,15204179),Xt(r,t?"FEUERWEHR":"POLIZEI",l*1.06,1.1,0,2.6,.47,l*W/2);const h=a(l*.48,2.05,.74,.58,.25,.42,1465305);t&&(h.position.y=2.78),h.material=h.material.clone(),c.push(h)}if(t){a(0,1.66,-.81,2,1.65,2.68,o),a(l*1.01,1.71,-.81,.06,1,2.2,11188158),a(l*.4,2.56,0,.1,.1,4,11583178);for(let h=0;h<9;h++)a(0,2.54,h*.44-1.8,.82,.1,.09,16777215)}if(i){const h=a(l*1.22,1.52,-1.34,.16,1.64,1.97,7615146);h.rotation.z=-l*.62;for(let f=0;f<3;f++)a(l*1.23,1.56,-2.14+f*.73,.21,1.76,.08,13004799).rotation.z=-l*.62}}if(i){r.name="Dr. Funke";const l=new si(.5,14,10),h=new zn(.5,1,8),f=2569296,d=15307098,u=3734271,g=16774874,x=(p,m,M,v,_,y,T)=>D(r,p,m,M,v,_,y,T,l);x(0,1.72,-.17,1.06,1.03,.86,15526647),x(0,2.38,-.1,1.14,1.23,1,d),x(0,2.57,-.36,1.31,1.15,.88,15133951),x(0,2.28,.431,.204,.188,.225,16559221),x(0,2.075,.326,.44,.17,.092,5251890),x(0,2.11,.368,.325,.061,.05,g),a(0,2.47,.428,.21,.076,.073,f),x(0,1.755,.298,.137,.157,.151,u);for(const p of[-1,1]){x(p*.55,2.32,-.052,.22,.33,.23,d),x(p*.55,2.42,-.105,.18,.43,.43,f),x(p*.63,2.43,-.11,.07,.29,.26,u);for(let m=0;m<5;m++)D(r,p*(.16+m*.126),3.12-m*.122,-.27,.41,.88-m*.065,.56,m%2?13358843:16383231,h).rotation.set(-.35-m*.11,0,-p*(.23+m*.245));x(p*.251,2.455,.361,.528,.457,.187,f),x(p*.251,2.46,.419,.43,.36,.15,u),x(p*.246,2.465,.475,.315,.268,.07,738155),x(p*.216,2.45,.511,.115,.162,.042,793140),x(p*.264,2.518,.518,.086,.073,.035,16777215),x(p*.283,2.697,.367,.472,.114,.166,16185343).rotation.z=p*.31,x(p*.113,2.176,.431,.303,.107,.099,g).rotation.z=p*.23,a(p*.24,1.807,.201,.18,.43,.107,11189212).rotation.z=-p*.69,x(p*.152,1.76,.268,.263,.171,.101,8862136).rotation.z=p*.22,x(p*.524,1.638,.214,.306,.346,.83,15725823).rotation.x=.26,x(p*.385,1.54,.588,.282,.242,.25,f),x(p*.405,1.56,1.923,.42,.283,.44,f),x(p*.406,1.607,2.012,.29,.173,.315,16738340),x(p*.402,1.632,2.147,.09,.13,.076,1382693),D(r,p*.53,1.72,1.46,.223,.812,.3,g,h).rotation.set(-.7,0,-p*.34),x(p*.31,1.26,2.585,.139,.095,.137,f);for(let m=0;m<4;m++)D(r,p*(.096+m*.142),.83,2.552,.126,.205,.117,g,h).rotation.x=W}D(r,0,1.5,.57,1,1,1,f,new Un(.38,.053,6,16)).rotation.x=-.44,x(0,1.167,1.78,1.63,.83,1.75,3713604),x(0,1.118,2.338,1.47,.55,.72,o),x(0,.758,2.34,1.39,.31,.627,f);for(let p=0;p<8;p++)a(0,1+p*.14,-2-p*.25,.74-p*.07,.51,.55,o),a(0,1.35+p*.14,-2-p*.25,.24,.35,.29,16736529)}if(Ve(r),n===22){r.position.set(-75,0,-198.5);continue}K5(r,n===20?c:[],n)}function Hm(n){const t=km(),e=n?4543280:15620223;D(t,0,1.08,0,.48,.66,.33,e),D(t,0,1.61,0,.39,.45,.39,15907458),D(t,0,1.85,0,.46,.16,.45,n?e:6305314),D(t,0,1.68,-.22,.42,n?.12:.62,.17,n?e:6305314),n&&D(t,0,1.81,0,.66,.07,.63,e);const i=[],s=[];for(const r of[-1,1])i.push(D(t,r*.31,1.18,.18,.15,.65,.16,e)),s.push(D(t,r*.14,.41,0,.21,.8,.23,2572117)),D(t,r*.095,1.65,.2,.045,.05,.02,2106155);return{g:t,arms:i,legs:s}}for(let n=0;n<6;n++){const t=vm(0,"",[11494188,15459545,4404010][n%3],3678240,16499538,16514542),e=n<3?27:58,i=66+n%3*6,s=n%3===0?Hm(!1):null;s&&(s.g.position.set(i+1.1,0,e+2),s.g.rotation.y=-W/2,D(s.g,0,1.24,.62,.18,.16,.34,16749602)),U0.push((r,o)=>{const a=r*.32+n,c=s?0:Math.sin(a);t.root.position.set(i+1.4*c,0,e+6*c),t.root.rotation.y=s?0:.22+W*(1-Math.tanh(6*Math.cos(a)))/2,t.animate(o,s?0:Math.abs(Math.cos(a))*.45,!1),t.head.rotation.x=s?.34+.12*Math.sin(r*2):.89*Math.pow(c,8),s?.arms.forEach((l,h)=>l.rotation.x=-1.38+.35*Math.sin(3*r+h))})}const yf=Hm(!0);U0.push(n=>{const t=n*.22;yf.g.position.set(87+Math.sin(t)*4,0,116+Math.cos(t)*1.5),yf.g.rotation.y=Math.atan2(4*Math.cos(t),-1.5*Math.sin(t)),yf.legs.forEach((e,i)=>e.rotation.x=.35*Math.sin(4*n+i*W))});let Rp=0;function i4(n){Rp+=n;for(const t of U0)t(Rp,n)}const Cp=[Do.filter(n=>!n.truck),Do.filter(n=>n.truck),bl,Mm],Ni=n=>document.getElementById(n),Sf=Ni("showroom"),ra=Ni("turntable"),oa=Ni("list");function s4(n,t){const e=new ja,i=new Hn(36,1,.1,80);e.background=new Gt(1055788);const s=new Lo(16773080,2.4),r=new Lo(11922175,3);s.position.set(4,8,5),r.position.set(-5,3,-4),e.add(s,r,new $l(16775935,9018048,2.1));const o=new ue(new on(3.38,3.55,.21,64),new tn({color:3426657}));o.position.y=-.12;const a=new ue(new Un(3.31,.04,8,80),new mn);a.rotation.x=Math.PI/2,e.add(o,a);let c=1,l=!1,h=0,f=0;const d=[0,0,0,0],u=()=>Cp[f][d[f]];function g(M){d[f]=M,c=.98;const v=u();a.material.color.setHex(v.accent),Ni("modelName").textContent=v.name,Ni("detail").textContent="index"in v?["Pferd · Reiten","Einhorn · Zauberflug","Alihorn · Reiten & Fliegen","Pegasus · Reiten & Fliegen","Hubschrauber · 115 km/h"][v.index]:(v.truck?"Monstertruck":"Stadtflitzer")+" · "+Math.round(v.max*3.6)+" km/h",Ni("choose").textContent="index"in v?v.index===4?"Einsteigen  ›":"Losreiten  ›":"Losfahren  ›",Array.from(oa.children).forEach((_,y)=>_.setAttribute("aria-pressed",String(M===y)))}function x(M){f=M,Sf.hidden=!1,document.body.classList.add("selecting"),Array.from(Ni("tabs").children).forEach((v,_)=>v.setAttribute("aria-pressed",String(_===M))),oa.dataset.tab=String(M),oa.replaceChildren(),Cp[M].forEach((v,_)=>{const y=document.createElement("button"),T=document.createElement("span"),R=C=>"#"+C.toString(16).padStart(6,"0");if(T.style.background="linear-gradient(115deg,"+R(v.color)+" 56%,"+R(v.accent)+" 57%)",v.name==="PRISMA"&&(T.style.background="linear-gradient(120deg,#ff3a8b,#ffdd25,#22edc0,#795aff)"),y.append(T,v.name),"index"in v){const C=document.createElement("small");C.textContent=["Pferd","Einhorn","Alihorn","Pegasus","Hubschrauber"][v.index],y.append(C)}y.onclick=()=>g(_),oa.append(y)}),g(d[M]),oa.scrollTop=0}function p(){Sf.hidden=!0,document.body.classList.remove("selecting"),l=!1}Array.from(Ni("tabs").children).forEach((M,v)=>M.addEventListener("click",()=>x(v))),Ni("cancel").onclick=p,Ni("choose").onclick=()=>{p(),t(u())},ra.onpointerdown=M=>{l=!0,h=M.clientX,ra.setPointerCapture(M.pointerId)},ra.onpointermove=M=>{l&&(c+=(M.clientX-h)*.015,h=M.clientX)},ra.onlostpointercapture=()=>l=!1;function m(M){const v=u(),_=v.root,y=ra.getBoundingClientRect(),T=_.parent,R=_.position.clone(),C=_.rotation.clone(),S=bt.visible;bt.visible=!1,e.add(_),_.position.set(0,0,0),l||(c+=M*.32),_.rotation.set(0,c,0);const b="index"in v,P=b?1.54:v.truck?1.66:1;i.aspect=y.width/y.height,i.updateProjectionMatrix();const N=b&&v.index===4?Math.max(10,14/i.aspect):Math.max(b?7:v.truck?9:7.1,(b?7.4:10.4)/i.aspect);i.position.set(0,P+.26*N,N),i.lookAt(0,P,0),n.setViewport(y.x,innerHeight-y.bottom,y.width,y.height),n.render(e,i),n.setViewport(0,0,innerWidth,innerHeight),_.removeFromParent(),T?.add(_),_.position.copy(R),_.rotation.copy(C),bt.visible=S}return{show:x,close:p,render:m,get open(){return!Sf.hidden}}}const{route:Fi,lap:Is}=Io,r4=(n,t)=>Io.nearest(n,t,!0),Dn=new ne;Yt.add(Dn);const o4=3291460,Pu=15021365,yo=16118504,fi=1254201,bf=Math.ceil(Is/3.5),Vm=[];for(let n=0;n<bf;n++){const t=n*Is/bf,e=(n+1)*Is/bf,[i,s]=Fi(t),[r,o]=Fi(t,-12.6),[a,c]=Fi(t,12.6),[l,h]=Fi(e,-12.6),[f,d]=Fi(e,12.6);Vm.push(r,.026,o,l,.026,h,a,.026,c,a,.026,c,l,.026,h,f,.026,d);for(const u of[-1,1])for(const g of[11,13]){if(u===1&&i>420&&s>-460&&s<-316)continue;const[x,p]=Fi(t,u*g),[m,M]=Fi(e,u*g),v=g===11;D(Dn,(x+m)/2,v?.048:.52,(p+M)/2,v?1.4:.48,v?.042:1,Math.hypot(x-m,p-M)+.14,v?n%2?yo:Pu:n%6?fi:Pu).rotation.y=Math.atan2(m-x,M-p)}}const N0=new Qe;N0.setAttribute("position",new le(Vm,3));N0.computeVertexNormals();const Gm=new ue(N0,new tn({color:o4,side:In,roughness:.87}));Gm.receiveShadow=!0;Yt.add(Gm);D(Dn,443,.01,-390,20,.02,132,6581882);for(let n=0;n<20;n++)for(let t=0;t<2;t++)D(Dn,415.5+n,.045,-350+t,1,.05,1,(n+t)%2?yo:fi);for(const n of[413,437])D(Dn,n,3.8,-350,.6,7.6,.6,fi);D(Dn,425,7,-350,25,2,.75,fi);for(const n of[0,W])Xt(Dn,"NORDRING   •   START / ZIEL",425,7,-350+.4*Math.cos(n),21,1.7,n);for(let n=0;n<6;n++){const t=-441+n*12;D(Dn,455,2.4,t,1,4.8,11,fi),D(Dn,451,4.8,t,10,.4,12,n%2?Pu:yo),D(Dn,451,2.4,t-5.8,9,4.8,.24,fi),Xt(Dn,"BOX 0"+(n+1),446,4.5,t,7,1,-W/2)}D(Dn,448,.75,-429,1.3,1.5,2.6,fi);D(Dn,448,2,-429,.32,1.45,3.1,54988);Xt(Dn,"RENNEN",447.8,2,-429,2.9,1,-W/2);Ve(Dn);const F0=[16725033,442792,2515711,16751891,13446399,15331317,16533652,7400726,16768019,5267573];function a4(n){const t=new ne,e=F0[n],i=[],s=(r,o,a,c,l,h,f)=>D(t,r,o,a,c,l,h,f);s(0,.29,0,1.36,.2,4.5,fi),s(0,.52,-.65,1.13,.53,2.66,e),s(0,.47,1.25,.47,.35,2.2,e),s(0,.25,2.22,2.18,.15,.55,fi),s(0,.87,-1.15,.52,.73,1.06,e),s(0,1.1,-2.05,2,.22,.52,e),s(0,.78,-2,.23,.7,.12,fi),D(t,0,.94,0,.29,.32,.29,yo,new si(1,12,9)),s(0,.98,.2,.47,.13,.19,fi);for(const r of[-1,1]){s(r*.69,.51,-.26,.42,.46,1.45,e),s(r*.73,.76,-.28,.19,.04,1.12,yo),s(r*.98,.4,2.24,.09,.38,.72,e);for(const o of[-1,1]){s(r*.61,.38,o*1.49,.89,.11,.21,fi);const a=D(t,r*1.02,.405,o*1.49,.46,.81,.81,1119516,new on(.5,.5,1,16).rotateZ(W/2)),c=new ne;c.position.copy(a.position),t.add(c),c.add(a),a.position.set(0,0,0),i.push(c),D(t,r*1.26,.405,o*1.49,.06,.47,.47,9805226,new on(.5,.5,1,14).rotateZ(W/2))}}return Xt(t,"MW  "+(n+1),0,1.11,-2.32,1.66,.25,W),t.visible=!1,Yt.add(t),{root:t,wheels:i,yaw:0,r:.405,truck:!1,radius:1.75,home:new I(443,0,-429),color:e,accent:yo,max:54,name:"Formel "+(n+1)}}const qa=F0.map((n,t)=>a4(t));for(let n=0;n<6;n++){const t=qa[n].root.clone();t.visible=!0,t.position.set(451,0,-441+n*12),t.rotation.y=-W/2,Yt.add(t)}let z0=[];const Pt={phase:"",time:0,s:0,laps:1,rank:1,elapsed:0,car:qa[0]};function Wm(){qa.forEach(n=>n.root.visible=!1),document.getElementById("celebrate")?.remove(),Pt.phase="",z0=[]}function c4(n,t){Wm(),Object.assign(Pt,{phase:"pit",time:0,s:0,laps:t?3:1,rank:1,elapsed:0,car:qa[n]});const e=Pt.car;if(e.root.visible=!0,e.root.position.copy(e.home),e.yaw=0,e.root.rotation.set(0,0,0,"YXZ"),t)for(let i=0;i<3;i++){const s=qa[(n+i+1)%10],r=i%2?-4:4,o=-7-i*7;s.root.visible=!0,s.root.position.set(425+r,0,-350+o),s.root.rotation.set(0,0,0),z0.push({car:s,s:o,lane:r,offset:0,pace:21+i*2})}return e}function l4(n){const t=Pt.car;if(Pt.phase==="finish"){Pt.elapsed+=n;return}if(Pt.time+=n,Pt.phase==="pit"){const e=Math.min(1,Pt.time/5),i=e*e*(3-2*e);t.root.position.set(443-18*i,0,-429+79*e),t.root.rotation.y=t.yaw=Math.atan2(-108*e*(1-e),79),t.wheels.forEach(s=>s.rotation.x+=n*39),e===1&&(Pt.time=0,Pt.phase="count")}else Pt.phase==="count"&&Pt.time>=3&&(Pt.phase="go",Pt.time=0)}function h4(n){const t=Pt.car.root.position;Pt.time+=n;const e=r4(t.x,t.z),i=Ue.euclideanModulo(e-Pt.s+Is/2,Is)-Is/2;Pt.s+=i;const s=Is*Pt.laps,r=Pt.s>=s&&i>0?Se((s-Pt.s+i)/i,0,1):1;Pt.rank=1;for(const o of z0){const a=Fi(o.s+25)[2]-Fi(o.s)[2],c=o.pace/(1+.85*Math.abs(Math.sin(a/2)));if(o.s<s&&(o.s+=n*c*r),(o.s>=s||o.s>Pt.s)&&Pt.rank++,o.s>=s){o.car.root.visible=!1;continue}o.offset*=Math.exp(-n*1.8);const[l,h,f]=Fi(o.s,o.lane+o.offset),d=o.car.root;d.position.set(l,0,h),d.rotation.y=f,o.car.wheels.forEach(x=>x.rotation.x+=c*n/.405);const u=(l-t.x)*Math.cos(f)-(h-t.z)*Math.sin(f),g=(l-t.x)*Math.sin(f)+(h-t.z)*Math.cos(f);if(Pt.s<s&&Math.abs(g)<4.6&&Math.abs(u)<2.65){const x=(u<0?-1:1)*Math.min(.36,(2.65-Math.abs(u))*.56);o.offset=Se(o.offset+x,-10-o.lane,10-o.lane);const p=t.x-x*Math.cos(f),m=t.z+x*Math.sin(f);Xm(p,m)&&(t.x=p,t.z=m)}}Pt.s>=s&&(Pt.phase="finish",Pt.time-=n*(1-r),Pt.laps===3&&Pt.rank===1&&f4())}function f4(){const n=document.createElement("div");n.id="celebrate",n.setAttribute("role","status"),n.innerHTML=`<div class="flag"><span></span></div>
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
  </svg>`;for(let t=0;t<145;t++){const e=document.createElement("i");e.style.cssText="left:"+Math.random()*100+"%;background:hsl("+Math.random()*360+" 100% 63%);animation-duration:"+(1.3+Math.random()*1.8)+"s;animation-delay:"+-Math.random()*2+"s",n.append(e)}document.body.append(n)}function Xm(n,t){return Io.nearest(n,t)<11.2}function u4(){const n=Pt.time.toFixed(3).replace(".",",")+" s";return Pt.phase==="pit"?"Zur Startlinie …":Pt.phase==="count"?String(Math.ceil(3-Pt.time)):Pt.phase==="finish"?(Pt.laps===1?"Zeit":Pt.rank===1?"Gewonnen! · Platz 1":"Platz "+Pt.rank)+" · "+n:Pt.time<.9?"LOS!":"Runde "+Math.max(1,1+Math.floor(Pt.s/Is))+"/"+Pt.laps+(Pt.laps===3?" · Platz "+Pt.rank+"/4":"")+" · "+n}function d4(n,t){const e=U5(),i=a=>a.samples.filter((c,l)=>!(l%2)).map(c=>c.x.toFixed(1)+","+c.z.toFixed(1)).join(" ");function s(a,c,l,h="#ffbd51",f=!1){return`<circle cx="${a}" cy="${c}" r="8" fill="${h}" stroke="#0a1a2a" stroke-width="3"/><text x="${a+(f?-14:14)}" y="${c+8}" text-anchor="${f?"end":"start"}">${l}</text>`}let r="";for(let a=-200;a<=200;a+=50)r+="M"+a+" -650V-15";for(let a=-630;a<0;a+=40)r+="M-200 "+a+"H200";const o=Array.from({length:160},(a,c)=>{const l=c*Math.PI/80;return[140+Math.sin(l)*Hs(l),706+Math.cos(l)*Hs(l)].join(",")}).join(" ");return`<svg class="atlas" role="img" aria-label="${t?"Stadt und Nordring mit Zufahrt":"Offroad, Wald und Bergsee"}" viewBox="${t?"-530 -680 1015 745":"-245 -30 730 940"}">
 <rect x="-230" y="-653" width="690" height="1553" fill="#204039" rx="14"/>
 <rect x="-225" y="-650" width="450" height="666" fill="#20354b"/>
 <path d="${r}" stroke="#52657a" stroke-width="10"/>
 <polygon points="${i(Io)}" stroke="#f4f4ea" stroke-width="17" stroke-linejoin="round" fill="none"/>
 <polygon points="${i(Io)}" stroke="#ec6239" stroke-width="6" stroke-dasharray="14 12" fill="none"/>
 <path d="M0 0V-70H444V-429" stroke="#22e8ee" stroke-width="10" stroke-linejoin="round" fill="none"/>
 <path d="M122 -83l19 13 -19 13M431 -226l13 -19 13 19" fill="none" stroke="white" stroke-width="7"/>
 <polygon points="${i(gs)}" fill="none" stroke="#d8934a" stroke-width="17" stroke-linejoin="round"/>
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
 ${ko.map(([a,c],l)=>s(a,c,"Imbiss "+(l+1),"#ff8238")).join("")}`:`
 ${s(13,316,"Camp","#ffd335",!0)}${s(38,25,"Reitstall")}${s(88,119,"REVIER")}
 <text x="-210" y="586">Offroad</text><text x="55" y="328">Wald</text><text x="275" y="178">Berge</text>
 ${s(120,529,"Aquarium","#21eced",!0)}${s(146,535,"See-Shop")}
 <text x="89" y="714">Bergsee</text>`}
 ${e&&t?s(e[0],e[1],"Einsatz","#ff3a27",e[0]>100):""}
 </g>
 <circle cx="${n.x}" cy="${n.z}" r="13" fill="#00a0ff" stroke="white" stroke-width="6"/></svg>`}const Il=document.createElement("canvas");Il.width=Il.height=256;const uo=Il.getContext("2d");uo.fillStyle="#000";uo.fillRect(0,0,256,256);let Pp=491;function ro(){return(Pp=Pp*16807%2147483647)/2147483647}for(let n=0;n<1150;n++){const t=ro()*256,e=ro()*256,i=n<90?6+ro()*19:1+ro()*4;uo.fillStyle="hsl(0 0% "+(20+ro()*80)+"%)";for(const s of[-256,0,256])for(const r of[-256,0,256])t+s+i<0||t+s-i>256||e+r+i<0||e+r-i>256||(uo.beginPath(),uo.ellipse(t+s,e+r,i*.8,i,ro(),0,Math.PI*2),uo.fill())}const Lu=new js(Il);Lu.wrapS=Lu.wrapT=Aa;function p4(n,t,e){const i={value:0},s={value:new pe},r=new Map;function o(a){if(a!==t){if(a instanceof ue&&a.material instanceof tn){const c=a.material;if(!r.has(c)){const l=c.clone();l.customProgramCacheKey=()=>"patina:"+c.customProgramCacheKey(),l.onBeforeCompile=(h,f)=>{c.onBeforeCompile(h,f),Object.assign(h.uniforms,{dirtLevel:i,bodyInverse:s,spots:{value:Lu},bodyHeight:{value:e}}),h.vertexShader=`uniform mat4 bodyInverse; varying vec3 localBody;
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
 }`)},r.set(c,l)}a.material=r.get(c)}a.children.forEach(o)}}return o(n),a=>{i.value=Math.floor(a*10+1e-8)/10,i.value&&(n.updateWorldMatrix(!0,!1),s.value.copy(n.matrixWorld).invert())}}const Dl=document.createElement("canvas");Dl.width=Dl.height=64;const O0=Dl.getContext("2d"),_h=O0.createRadialGradient(32,32,1,32,32,32);_h.addColorStop(0,"#fff");_h.addColorStop(.45,"#ffffffaa");_h.addColorStop(1,"#ffffff00");O0.fillStyle=_h;O0.fillRect(0,0,64,64);const m4=new js(Dl),Iu=Array.from({length:80},()=>{const n=new qg(new e1({map:m4,transparent:!0,depthWrite:!1}));return n.visible=!1,Yt.add(n),{sprite:n,v:new I,age:0,life:0,kind:0,size:0}});let g4=0,Ef=0,wf=0;function Tf(n,t,e,i,s,r){const o=Iu[g4++%Iu.length],a=o.sprite,c=Math.random();o.kind=n,o.age=0,o.life=n===2?1.18:n===1?.55:.82,o.size=n===1?.09+.18*c:.6+.58*c,a.visible=!0,a.position.set(e,i,s).applyMatrix4(t.matrixWorld),n!==2&&(a.position.y=Qt(a.position.x,a.position.z)+.12),a.material.color.setHex(n===2?4540756:n===1?c>.5?5844503:8933936:14200443),a.material.opacity=0,o.v.set(n===2?.35:Math.sign(e)*(.45+c*2),n===2?1.8:n===1?1.9+c*3:.4+c*.62,n===2?-.4:-r*(1+c*3)).applyQuaternion(t.quaternion)}function x4(n,t,e,i,s,r,o){if(t){const{x:a,y:c,z:l}=t.position;if(t.updateWorldMatrix(!0,!1),s&&i>=.8)for(Ef+=n;Ef>=.064;)Ef-=.064,Tf(2,t,Math.random()*.54-.27,r?2.2:1.04,1.55,1);if(!o&&Math.abs(e)>.55&&l>10&&c<Qt(a,l)+.48&&!Bo(a,l)&&Dr(a,l)>0){wf+=Math.abs(e)*n;const h=s?.43:.66;for(;wf>=h;){wf-=h;for(const f of[-1,1]){const d=f*(s?r?1.4:.91:.245),u=-Math.sign(e)*(s?r?1.54:1.39:.615),g=new I(d,0,u).applyMatrix4(t.matrixWorld),x=br(g.x,g.z)>.008;(x||nc(g.x,g.z)||g.z>15&&(vs(g.x,g.z)<8||Math.abs(g.x)<9&&g.z<55)||g.x>24&&g.x<52&&g.z>14&&g.z<48)&&(Tf(x?1:0,t,d,0,u,Math.sign(e)),x&&Tf(1,t,d,0,u,Math.sign(e)))}}}}for(const a of Iu){const c=a.sprite;if(!c.visible)continue;const l=(a.age+=n)/a.life;if(l>=1){c.visible=!1;continue}if(a.kind===1&&(a.v.y-=15*n),c.position.addScaledVector(a.v,n),a.kind===1&&c.position.y<Qt(c.position.x,c.position.z)){c.visible=!1;continue}c.scale.setScalar(a.size*(a.kind===1?1:.32+l*1.75)),c.material.opacity=(a.kind===1?1:a.kind===2?.73:.45)*(1-l)}}function _4(n,t,e,i,s){const r=new ja,o=t.clone();o.position.set(0,0,0),o.rotation.set(0,0,0),o.visible=!0;const a=t.children.indexOf(e);a>=0&&(o.children[a].visible=!1);const c=new Lo(16772557,2.4);c.position.set(4,6,3),r.background=new Gt(1389642),r.add(o,c,new $l(15793151,13934732,1.95));const l=i?6.6:6.25,h=i?s?1.55:1:1.66,f=new jl(-l/2,l/2,l*.3,-l*.3,.1,40);f.position.set(-10,h+1.6,1.8),f.lookAt(0,h,0);const d=new Bs(800,480);d.texture.colorSpace=dn;const u=n.getRenderTarget();n.setRenderTarget(d),n.render(r,f);const g=new Uint8Array(800*480*4);n.readRenderTargetPixels(d,0,0,800,480,g),n.setRenderTarget(u),d.dispose(),o.traverse(p=>{p instanceof Ai&&p.dispose()});const x=new ImageData(800,480);for(let p=0;p<480;p++)x.data.set(g.subarray(p*3200,(p+1)*3200),(479-p)*3200);return x}function v4(n,t,e,i,s,r,o,a,c,l){const h=r?"dirt":"damage",f=s[h],d=r?["🧽 Schwamm","🪥 Bürste"]:[o?"🪛 Schraubenzieher":"💉 Spritze"],u=r?"Schmutz":o?"Defekt":"Krankheit";n.innerHTML='<div class="job"><strong></strong><progress max="100"></progress><div class="tools"></div><canvas width="800" height="480"></canvas><div class="hint"></div><button class="done">Schließen</button></div>';const g=n.querySelector("canvas"),x=g.getContext("2d"),p=n.querySelector(".hint"),m=n.querySelector("progress"),M=n.querySelector("strong"),v=n.querySelector(".done");v.onclick=l;let _=0;d.forEach((k,z)=>{const X=document.createElement("button");X.textContent=k,X.classList.toggle("picked",z===0),X.onclick=()=>{_=z,n.querySelector(".picked")?.classList.remove("picked"),X.classList.add("picked"),N()},n.querySelector(".tools").append(X)}),s.coat(0);const y=_4(t,e,i,o,a);s.coat(s.dirt);const T=o?[[230,310],[565,310],[396,265],[290,246],[485,239],[156,269],[645,265],[350,216],[446,207],[514,286]]:[[313,265],[473,273],[393,233],[505,191],[324,343],[472,356],[315,213],[392,291],[464,222],[489,320]],R=Math.max(1,Math.ceil(f*(r?10:5))),C=T.slice(0,R).map(([k,z])=>({x:k,y:z+(a?-24:0),left:r?3:1}));let S=-1,b=-100,P=-100;p.textContent=r?"Wische über alle Flecken.":o?"Tippe die markierten Schrauben an.":"Tippe auf die Herzen, um dein Tier zu behandeln.";function N(){x.putImageData(y,0,0);for(const k of C)if(k.left){if(x.save(),x.translate(k.x,k.y),r){x.globalAlpha=.35+.21*k.left,x.rotate(Math.sin(k.x)*.65);for(let z=0;z<42;z++){x.fillStyle=["#704527","#986239","#57321f"][z%3];const X=z*2.39+k.y,q=z<9?21-z:2+z%5;x.beginPath(),x.ellipse(Math.cos(X)*Math.sqrt(z)*8,Math.sin(X)*Math.sqrt(z)*6,q*1.2,q*.78,.3,0,Math.PI*2),x.fill()}}else x.fillStyle=o?"#ff9b27":"#ed4a78",x.lineWidth=5,x.strokeStyle="white",x.beginPath(),x.arc(0,0,33,0,Math.PI*2),x.fill(),x.stroke(),x.fillStyle="white",x.font="bold 44px sans-serif",x.textAlign="center",o?(x.fillStyle="#445568",x.beginPath(),x.arc(0,0,23,0,Math.PI*2),x.fill(),x.rotate(.45),x.fillStyle="white",x.fillRect(-15,-4,30,8),x.fillRect(-4,-15,8,30)):x.fillText("♥",0,15);x.restore()}S!==-1&&(x.font="60px sans-serif",x.fillText(d[_].split(" ")[0],b-18,P-5)),M.textContent=u+" · "+Math.ceil(s[h]*100)+" %",m.value=100*(1-s[h]/f)}function V(k){if(S!==k.pointerId||!s[h])return;const z=g.getBoundingClientRect(),X=(k.clientX-z.left)*800/z.width,q=(k.clientY-z.top)*480/z.height;if(k.type==="pointermove"&&Math.hypot(X-b,q-P)<9)return;b=X,P=q;const G=C.filter(ct=>ct.left&&Math.hypot(ct.x-b,ct.y-P)<(_?53:64)).sort((ct,yt)=>Math.hypot(ct.x-b,ct.y-P)-Math.hypot(yt.x-b,yt.y-P))[0];if(G){G.left=Math.max(0,G.left-(_?2:1));const ct=C.reduce((yt,Ct)=>yt+Ct.left,0);s[h]=f*ct/(R*(r?3:1)),c(),ct||(S=-1,p.textContent=r?"✨ Blitzsauber!":o?"✓ Alles repariert!":"♥ Wieder gesund!",v.textContent="Weiter",v.classList.add("picked"))}N()}g.onpointerdown=k=>{S!==-1||!s[h]||(S=k.pointerId,g.setPointerCapture(S),V(k))},g.onpointermove=V,g.onlostpointercapture=()=>{S=-1,N()},N()}let $e=!1;function qm(){return Bo(bt.position.x,bt.position.z)&&bt.position.z>=557}function Ya(){return Math.hypot(Fn.position.x-140,Fn.position.z-562)<9}const St=n=>document.getElementById(n);function M4(){const n=s=>s.preventDefault(),t={capture:!0,passive:!1};for(const s of["gesturestart","gesturechange","dblclick"])document.addEventListener(s,n,t);document.addEventListener("touchmove",s=>{s.touches.length>1&&s.preventDefault()},t);let e,i;document.addEventListener("touchstart",s=>{e=s.touches.length===1?s.touches[0]:void 0,e||(i=void 0)},{capture:!0,passive:!0}),document.addEventListener("touchcancel",()=>{e=i=void 0},!0),document.addEventListener("touchend",s=>{const r=s.changedTouches[0];if(!e||!r||s.touches.length||r.identifier!==e.identifier||Math.hypot(r.clientX-e.clientX,r.clientY-e.clientY)>10){i=void 0;return}e=void 0;const o=s.target;if(!(o instanceof Element)||o.closest("input,select,textarea,label,a")){i=void 0;return}const a=i;if(i={x:r.clientX,y:r.clientY,time:s.timeStamp},!a||!s.cancelable||s.defaultPrevented||s.timeStamp-a.time>400||Math.hypot(a.x-r.clientX,a.y-r.clientY)>36)return;s.preventDefault();const c=o.closest("button");c&&c.contains(document.elementFromPoint(r.clientX,r.clientY))&&c.click()},t)}M4();const En=new Sy({antialias:!0}),Rr=En.domElement;document.body.append(Rr);const gn=new Hn(62,1,.06,360);let wa=0;function oc(){gn.aspect=innerWidth/innerHeight;const n=wa===2||wa===0&&!matchMedia("(pointer:coarse)").matches;gn.far=n?360:260,gn.updateProjectionMatrix(),En.shadowMap.type=zp,En.shadowMap.enabled=n,En.setPixelRatio(Math.min(devicePixelRatio,n?1.6:1)),En.setSize(innerWidth,innerHeight),St("quality").textContent="Grafik · "+["Auto","Akku","Hoch"][wa]}St("quality").onclick=()=>{wa=(wa+1)%3,oc()};window.onresize=oc;oc();const qn=new Set,No=St("pad"),Ym=No.firstElementChild;let Ul=0,Nl=0,Ln=0,ei=.21,jt=0,Lp=0,vt=0,_i=0,it,gt,de=!1,Os=!1;const He=()=>gt?.index===4;let Fl=0,zl=!1,Af=0,gr=!1,_n="",Cr=!1,Di;const Xn=St("panel"),y4=St("radio"),B0=()=>it?.name==="REEF",ac=()=>B0()&&!!it&&Dr(it.root.position.x,it.root.position.z)<0,Go=()=>it||gt||($e?{root:Fn}:void 0);function So(){if(gr=!0,zl)return;const n=Go(),t=n&&Lr.get(n.root);t&&(t.damage=Math.min(1,t.damage+.05)),zl=!0}function Tn(){Xn.hidden=!0,qn.clear(),Ci(),ni=-1}function Pr(n){y4.hidden=!0,qn.clear(),Ci(),ni=-1,Xn.innerHTML="<h2>"+n+"</h2>",Xn.hidden=!1}function ln(n,t){const e=document.createElement("button");return e.innerHTML=n,e.onclick=t,Xn.append(e),e}function k0(n,t,e=0){Tn(),Yi(),bt.position.set(n,Qt(n,t)+.05,t),bt.rotation.y=jt=e}function S4(){Pr("Nordring · Wagen wählen");let n=0;const t=document.createElement("div");t.className="bolids",Xn.append(t),F0.forEach((i,s)=>{const r=ln('<svg width="66" height="32" viewBox="0 0 90 40"><path fill="#09121b" d="M4 3H21V37H4ZM62 5H76V35H62Z"/><path fill="#'+i.toString(16).padStart(6,"0")+'" d="M1 1H7V14L32 8L52 15L80 17V6H87V34H80V23L52 25L32 32L7 26V39H1Z"/><ellipse cx="40" cy="20" rx="8" ry="5" fill="#192432"/></svg><br>'+String(s+1).padStart(2,"0"),()=>{n=s,t.querySelectorAll("button").forEach(o=>o.classList.toggle("picked",o===r))});t.append(r),s||(r.className="picked")});function e(i){Tn(),Yi(),it=c4(n,i),bt.visible=!1,jt=0,ei=.28}ln(l5,()=>e(!1)).setAttribute("aria-label","Zeitrennen · 1 Runde"),ln(h5,()=>e(!0)).setAttribute("aria-label","Gegen 3 Fahrer · 3 Runden"),ln("Zurück",Tn)}function b4(){Pr("Imbiss · Was möchtest du?");for(const n of["🌭 Hotdog","🍔 Hamburger","🍟 Pommes","🍗 Nuggets","🥪 Sandwich","🥗 Salat"])ln(n,()=>{Fl=0,Tn()});ln("Zurück",Tn)}function Zm(){if(Pt.phase){k0(443,-429,W/2);return}if(_n==="Spielhalle"&&(Pr("Neon Arcade"),["Bowling","Basketball","Turbo Sprint"].forEach((n,t)=>ln(n,()=>mm(Xn,t,Tn))),ln("Zurück",Tn)),_n==="Leitstelle"){Pr("Einsatzleitstelle");for(const n of[di,_s])ln(n===di?"Feuerwehr · Brand löschen":"Polizei · Unfallhilfe",()=>{Yi(),it=n,bt.visible=!1,jt=n.yaw,ei=.28,N5(n)});ln("Zurück",Tn)}_n==="Imbiss"&&b4(),_n==="Boxencomputer"&&S4(),_n==="Mode & Haare"&&(Cr=!0,St("avatar").classList.remove("picker"),qn.clear(),Ci(),hs.hidden=!1,G0.observe(kn),Fr=!0,St("submit").textContent="Übernehmen & zurück")}function H0(n){Pr(n?"Stadt & Nordring":"Offroad & Bergsee"),ln("Weiter",Tn),ln(n?"Süden":"Norden",()=>H0(!n)),ln("Schnellreise",E4);const t=(Go()?.root||bt).position;Xn.insertAdjacentHTML("beforeend",d4(t,n)+'<div class="guide">'+(n?"Von der Garage geradeaus in die Stadt. An der 7. Kreuzung links zur Militärbasis. Zur Boxengasse an der 2. Kreuzung rechts und am Ende links.":"Die orange Strecke beginnt hinter der Garage.")+"</div>"),Xn.scrollTop=0}St("places").onclick=()=>H0((Go()?.root||bt).position.z<=15);function E4(){Pr("Schnellreise");for(const[n,t,e,i]of[["🏁 Boxengasse",442,-429,W/2],["Militärbasis · Haupttor",-255,-270,-W/2],["Spielhalle",83,-166,W],["Einsatzleitstelle",-33,-206,W],["WKST",-25,-317,W],["Gruselhaus",23,-41,W],["✦ Mode & Haare",125,-158,W],["Pfadfinderlager",13,329,W],["Aquarium",120,547,W],["See-Shop",146,537,W],["Feuerwehr",-68,-196,W],["Polizei",75,-476,W],["Labor",-25,-396,W],["Garage · Rampe",-44,7,W/2],["Tribüne ansehen",0,72,W],...ko.map(([s,r],o)=>["Imbiss "+(o+1),s,r+6,W])])ln(n,()=>{k0(t,e,i),n==="Tribüne ansehen"&&(ei=-.27)});ln("Zur Karte",()=>H0(!0)),ln("Zurück",Tn)}St("interact").onclick=Zm;function w4(n){const t=Math.abs(vt)<.85&&!de&&!$e&&!vn;_n="",t&&!Pt.phase&&!Nn&&(!it&&!gt&&!$e&&(Math.abs(n.x-83)<6.9&&Math.abs(n.z+170)<8.7&&(_n="Spielhalle"),Math.abs(n.x+33)<6.9&&Math.abs(n.z+210)<8.7&&(_n="Leitstelle")),ko.some(([s,r])=>Math.hypot(n.x-s,n.z-r-4)<6)&&(_n="Imbiss"),Math.hypot(n.x-125,n.z+159)<7&&!gt&&(_n="Mode & Haare"),Math.hypot(n.x-448,n.z+429)<9&&!it&&!gt&&(_n="Boxencomputer"));const e=St("interact");e.hidden=!_n&&!Pt.phase||Pt.phase==="finish",e.textContent=Pt.phase?Pt.phase==="finish"?"Zur Boxengasse":"Rennen verlassen":"E · "+_n,St("timer").hidden=!Pt.phase,St("timer").textContent=Pt.phase?u4():"",Pt.phase?(St("action").hidden=!0,St("zone").textContent="Nordring"):n.x>230&&n.z<0?St("zone").textContent=n.x>436&&n.z<-318?"Boxengasse":n.z>-92||n.x>436?"Zufahrt Nordring":"Nordring":Math.abs(n.x-120)<14.2&&Math.abs(n.z-529)<15.2?St("zone").textContent="Aquarium":Math.abs(n.x-146)<5&&Math.abs(n.z-529)<5?St("zone").textContent="See-Shop":Math.abs(n.x)<16&&Math.abs(n.z)<13&&!ye&&(St("zone").textContent="Ultimative Garage"),ac()&&(St("action").hidden=!0);const i=Math.floor(Fl*100);St("food").textContent="Hunger "+i+" %",St("food").style.background="linear-gradient(90deg,#bd5922 "+i+"%,#132331 "+i+"%)",n.x<-274&&n.x>=-475&&Math.abs(n.z+270)<105&&(St("zone").textContent="Militärbasis"),Di&&(St("status").textContent="Notlandung · zum Tierarzt")}const Ip=[["Dutt","M9 19Q20 0 39 19ZM16 8a8 7 0 1 0 16 0a8 7 0 1 0-16 0"],["Pferdeschwanz","M7 20Q8 1 26 6Q42 3 44 43L37 39L34 16Z"],["Lockenkopf","M6 22Q0 6 13 9Q13 0 24 5Q38 0 37 10Q51 10 41 23L24 15Z"],["Irokesenschnitt","M10 19L19 12L19 2H29L29 12L38 19Z"],["Seitenzopf","M10 17Q18 0 36 10L45 23L39 29L46 36L40 46L34 35L37 24L28 14Z"],["Seitenscheitel","M6 25Q6 1 33 5L42 18L32 10Q22 25 6 25"],["Doppeldutt","M6 20Q24 1 42 20ZM2 9a8 8 0 1 0 16 0a8 8 0 1 0-16 0M30 9a8 8 0 1 0 16 0a8 8 0 1 0-16 0"],["Bob","M5 36L7 14Q23 -5 41 14L43 36H35V17H13V36Z"],["Wilder Kamm","M8 20L2 7L13 12L12 3L22 11L24 0L29 10L38 3L36 12L46 8L39 20Z"],["Wellen","M3 43Q14 32 6 23Q3 0 24 5Q49 4 41 25Q35 33 45 44L33 41V16H15V43Z"]],Dp=[["Bikerjacke","M16 11V40M32 11V40M24 13V40"],["Tennistunika","M15 10L24 19L33 10M13 38H35"],["Warnweste","M17 11V30M31 11V30M13 32H35"],["Space-Rüstung","M24 16L32 24L24 32L16 24ZM6 14H16M33 14H42"],["Safari-Jacke","M15 20H21V25H15ZM27 20H33V25H27ZM14 10H34"],["Rallyetrikot","M19 11V40M29 11V40M14 34H34"],["Werkzeuggurt","M17 12V24H31V12M15 24H33V35H15Z"],["Sakko","M16 10L24 25L32 10M24 12V19"],["Glockenkleid","M14 28H34L40 42H8Z"],["Fliegerjacke","M14 17L24 23L34 17M16 9H32"]];function T4(){for(const n of["hair","suit"]){const t=St(n),e=document.createElement("div");for(const[i]of n==="hair"?Ip:Dp)t.add(new Option(i));e.className="tiles shopChoice",t.parentElement.after(e),Array.from(t.options).forEach((i,s)=>{const r=document.createElement("button");r.type="button",r.title=i.text,r.setAttribute("aria-label",i.text);const a=n==="hair"?'<ellipse fill="#ebb187" cx="24" cy="24" rx="13" ry="16"/><path stroke="#30231a" stroke-width="3" d="M18 23v3M30 23v3"/><g fill="#703b21">'+(['<path d="M7 22Q7 3 23 5Q39 5 39 22ZM18 21H47V25H18Z"/>','<path d="M8 46V19Q8 2 24 2Q41 2 41 19V46H34V18L17 13V46Z"/>','<path d="M11 19Q11 2 24 3Q37 3 37 19L24 12Z"/><circle cx="7" cy="24" r="7"/><circle cx="41" cy="24" r="7"/><circle cx="7" cy="36" r="5"/><circle cx="41" cy="36" r="5"/>','<path d="M10 19L7 5L18 9L25 1L30 8L39 4L37 19L21 13Z"/>'][s]??'<path d="'+Ip[s-4][1]+'"/>')+"</g>":'<path fill="#42a6df" d="M17 7L4 13V32H11L14 22V42H34V22L37 32H44V13L31 7Q24 14 17 7Z"/>'+['<path stroke="white" stroke-width="4" d="M19 11V41M28 11V41"/>','<ellipse cx="24" cy="9" rx="11" ry="8" fill="#16406e"/><path fill="#113258" d="M19 26H29L33 35H15Z"/>','<path fill="#122f57" d="M14 9H19V18H29V9H34V44H25V35H23V44H14Z"/>'].concat(Dp.map(([,c])=>'<path stroke="#ffdf80" stroke-width="3.5" fill="none" d="'+c+'"/>'))[s];r.innerHTML='<svg viewBox="0 0 48 48">'+a+"</svg>",r.onclick=()=>{t.selectedIndex=s,cc()},e.append(r)})}}T4();const ds=St("portal"),hs=St("start");let bo=!1;const Rf=n=>St(n).selectedIndex,Up=n=>parseInt(St(n).value.slice(1),16);function cc(){w5(!!Rf("figure"),Up("tone"),Rf("hair"),Up("paint"),Rf("suit")),Fr=!0}const kn=St("portrait"),Za=new ja,aa=new jl,$m=new Lo(16773338,2.2),jm=new Lo(8839167,3);$m.position.set(-3,5,4);jm.position.set(3,3,-3);Za.add($m,jm,new $l(16777215,11322848,1.65));Za.background=new Gt(2309461);const Km=new ue(new on(.74,.78,.065,64),new tn({color:1319990}));Km.position.y=-.04;const Jm=new ue(new Un(.73,.012,8,64),new mn({color:16743222}));Jm.rotation.x=W/2;Za.add(Km,Jm);let Fr=!0,V0=-.36,Du=0;function A4(){const n=kn.clientWidth,t=kn.clientHeight;if(!n||!t)return;Fr=!1;const e=Math.min(devicePixelRatio,2);kn.width=Math.round(n*e),kn.height=Math.round(t*e),En.setPixelRatio(e),En.setSize(n,t,!1);const i=Math.max(2.56,1.65*t/n),s=i*n/t;Object.assign(aa,{left:-s/2,right:s/2,top:i/2,bottom:-i/2}),aa.position.set(0,2.18,7),aa.lookAt(0,1.04,0),aa.updateProjectionMatrix();const r=bt.position.clone(),o=bt.rotation.y,a=bt.parent,c=bt.visible;bt.visible=!0,Za.add(bt),bt.position.set(0,.025,0),bt.rotation.y=V0,En.render(Za,aa),kn.getContext("2d").drawImage(Rr,0,0,kn.width,kn.height),a.add(bt),bt.visible=c,bt.position.copy(r),bt.rotation.y=o}kn.onpointerdown=n=>{kn.setPointerCapture(n.pointerId),Du=n.clientX};kn.onpointermove=n=>{kn.hasPointerCapture(n.pointerId)&&(V0+=(n.clientX-Du)*.015,Du=n.clientX,Fr=!0)};kn.onkeydown=n=>{(n.key==="ArrowLeft"||n.key==="ArrowRight")&&(V0+=n.key==="ArrowLeft"?-.4:.4,Fr=!0)};const G0=new ResizeObserver(()=>Fr=!0);G0.observe(kn);St("avatar").oninput=St("avatar").onchange=cc;cc();St("avatar").onsubmit=n=>{n.preventDefault(),cc(),Am(),G0.disconnect(),!Cr&&!c2&&(St("loading").hidden=!1,zu=!0),Cr=!1,hs.hidden=!0,oc(),Ta=performance.now()};St("view").onclick=()=>{bo=!bo,St("view").textContent=bo?"Verfolger":"Ich-Sicht"};St("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{document.body.classList.toggle("compact"),oc()}};const R4=[{name:"Gruselhaus · Kids",x:23,z:-42,url:"./kids.html"},{name:"REVIER",x:88,z:119,url:"https://thronluemmel-cmyk.github.io/revier-spiel/"},{name:"WKST · Kollektion",x:-25,z:-319,url:"./shop.html"}];let Qn;function W0(){if(!Qn||!ds.hidden)return;qn.clear(),Ci(),ni=-1,vt=0;const n=document.createElement("iframe");n.title=Qn.name,n.sandbox.add("allow-scripts","allow-same-origin","allow-pointer-lock"),n.src=Qn.url,ds.hidden=!1,rc(),ds.append(n),n.focus()}St("visit").onclick=W0;function Qm(){ds.querySelector("iframe")?.remove(),ds.hidden=!0,window.focus(),qn.clear(),Ci(),Ta=performance.now()}St("back").onclick=Qm;window.addEventListener("message",n=>{n.source===ds.querySelector("iframe")?.contentWindow&&n.data==="mw-return"&&Qm()});let Nn,cn=!1,ye=!1,Le=!1,vh=!1,Eo=!1;function Oi(n){return Se((n+39)*.35,0,8.4)}function Jn(n,t){return n>=-39&&n<-15&&t>=3&&t<=11}function xr(n){return Nn?Nn.y:ye?cn?19.8:Le&&Math.abs(n.x)<=4&&Math.abs(n.z)<=4.5?14+(n.z+4.5)*5.8/9:Le?14:n.x>=4&&n.x<=12&&Math.abs(n.z)<=4.5?8.4+(4.5-n.z)*5.6/9:Oi(n.x):Qt(n.x,n.z)}function C4(n,t,e,i){if(Nn)return U1(Nn,t,e,i+.1);const s=i+.13,r=Math.abs(e-7)<=4-s;if(ye){if(Le&&Math.abs(t)<4+s&&Math.abs(e)<4.5+s&&(Math.hypot(Math.abs(Math.abs(t)-4),Math.max(0,Math.abs(e)-4.5))<s||cn&&e<4.5+s&&(n.z<4.5||Math.abs(t)>4-s)||!cn&&n.z>4.5&&e<4.5+s))return!1;if(cn)return Math.abs(t)<=11.3-s&&Math.abs(e)<=11.9-s;if(e<-12+s)return!1;if(t<-15+s)return!Le&&r;const a=Math.abs(t-8)<=4-s;if(Math.abs(t-8)<4+s&&Math.abs(e)<4.5+s){if(a){if(Le&&n.z>4.5&&e<4.5+s||!Le&&e<-4.5+s&&n.z<-4.5)return!1}else if(Math.hypot(Math.max(0,Math.abs(t-8)-4),Math.max(0,Math.abs(e)-4.5))<s)return!1}if(Le&&t<-12.8+i)return!1;for(const c of[-1,1]){const l=(Le?-8:-7.5)+3.1*c;if(Math.hypot(t-l,Math.abs(e)-(Le?0:3))<i+.25)return!1}return!(Math.abs(t)>15-s||e>12-s)}if(Math.abs(e)<3.3+i&&[52.05,59.95,62.05,69.95].some(a=>Math.abs(a-t)<.65+i))return!1;if(t<-39||t>=-15||Math.abs(e-7)>4+i||n.x<-39&&r)return!0;const o=i<.6?2.16:gt?3.1:it?.truck?3.55:2.05;return Oi(t-i)>=o+.36}const Ys=new Set,X0=Ei.map((n,t)=>{const e=new ne;Yt.add(e),e.position.set(n.home.x,4,n.home.z),D(e,0,-.16,0,4.6,.24,5.4,16738342);const i=Do[[12,13,4,5][t]].root.clone();i.position.set(0,0,0),i.rotation.y=n.yaw,e.add(i);for(const s of[-1,1])D(Yt,n.home.x+s*2.35,3.8,n.home.z,.16,7.6,.25,3490901);return e});let vn;function P4(n){const t=Ei.indexOf(n);vn={car:n,t:0,i:t},bt.position.set(0,.05,0),X0[t].children[1].visible=!1,n.root.position.y=4}function L4(n){if(!vn)return;const{car:t,i:e}=vn,i=vn.t+=n,s=X0[e];s.position.y=4*Se(1-i/2,0,1),t.root.position.y=s.position.y,t.root.position.z=t.home.z+(t.truck?1:-1)*Se((i-2)*4,0,5),i>3.25&&(bt.position.copy(t.root.position),bt.position.x-=Math.sign(t.home.x)*3.1,vn=void 0,s.position.y=4,s.children[1].visible=!0)}const Lr=new Map;let Ol,Bl="",q0="";function kl(){Ol=void 0,Bl=q0="",vh=!1}function Np(n,t,e,i=!1){const s=!!it,r=!!it?.truck,o=e?"dirt":"damage",a=i?e?"Waschzelt":"Reparaturplatz":s?e?"Waschhalle":"Werkstatt":e?"Pflegeplatz":"Tierarztpraxis";if(Ol===n&&Bl===a)return;kl(),Ol=n,Bl=a,vt=0;const c=()=>{t[o]||(vh=s&&e,q0="✓ "+(e?s?"Sauber":"Gepflegt":s?"Repariert":"Gesund")),t2()};Pr(a+" · "+Math.floor(t[o]*100)+" % "+(e?"Schmutz":s?"Defekt":"Krankheit")),ln(f5+" Automatisch",()=>{t[o]=0,c(),Tn()}),ln(u5(e,s)+" Selber machen",()=>{if(!t[o]){c(),Tn();return}v4(Xn,En,n,bt,t,e,s,r,c,Tn)}),ln("Weiter",Tn)}function I4(n){const t=Go();if(!t){kl();return}const e=t.root.position;let i=Lr.get(t.root);i||(i={dirt:0,damage:0,coat:$e||He()?()=>{}:p4(t.root,bt,it?.truck?2.45:it?1.32:2.1)},Lr.set(t.root,i));const s=Pt.phase==="pit"?0:Math.abs(vt)*n,r=c=>Math.abs(e.x-c)<2.78&&Math.abs(e.z)<3.25;if(it&&Math.abs(e.x+350)<2.6&&e.y<1){const c=Math.abs(e.z+254)<3.15;if(c||Math.abs(e.z+230)<3.15){Np(t.root,i,c,!0);return}}const o=it?ye&&!Le&&r(-7.5):!de&&r(56),a=it?Le&&!cn&&r(-8):$e?Ya()&&Math.abs(vt)<1:He()?!de&&Math.hypot(e.x+29,e.z+5)<6:!de&&r(66);if((it||gt&&!He())&&(o||a)){Np(t.root,i,o),gt&&i.damage>=1&&(vt=Se(vt,-3,6));return}if(kl(),!de||!He()){const c=e.z>15&&(Math.abs(vs(e.x,e.z))<8||Math.abs(e.x)<9&&e.z<55);i.dirt=o?0:Math.min(1,i.dirt+c5(s,!!gt&&gt.index>0&&!He(),de,c,e.z>15)),i.damage=a?0:Math.min(1,i.damage+s/25e3)}gt&&!de&&i.damage>=1&&(vt=Se(vt,-3,6))}function t2(){const n=Go(),t=n?Lr.get(n.root):void 0;if(St("meters").hidden=!t,By(performance.now()/1e3,!!it&&vh,Bl==="Waschzelt"),!t||!n){St("status").textContent="";return}t.coat(t.dirt);const e=Ol===n.root?q0:"";St("status").textContent=e||(t.damage>=1?He()?"Zum Heliport":$e?"Zum Steg":it?"Zur Werkstatt":"Zum Tierarzt":"");for(const i of["dirt","damage"]){const s=Math.floor(t[i]*100),r=St(i);r.value!==s&&(r.value=s,St(i+"Value").textContent=s+" %")}St("faultLabel").textContent=it||$e||He()?"Defekt":"Krankheit"}function e2(){gt?.index===1&&(Os=!0)}St("magic").onclick=e2;function Yi(n=!1){Nn=void 0,sm(gt?.root),kl(),L0(),Wm(),Di=void 0,zl=!1,Tn(),rc(),$e=!1,Q1(),cn=Le=!1,vh=!1,ye=!1,Eo=!1,vn=void 0,X0.forEach(t=>{t.position.y=4,t.children[1].visible=!0}),Os=!1,D0(0),gt=void 0,de=!1,Yt.add(bt),ha(!1);for(const t of Ws)t.root.position.copy(t.home),t.root.rotation.y=t.yaw=t===xs?W/2:0,t.animate(0,0,!1);if(n){for(const t of Ys)t.root.removeFromParent();Ys.clear()}if(n)for(const t of[...Ei,...Uo])t.root.position.copy(t.home),t.yaw=t.root.userData.army?W/2:t.truck||Uo.includes(t)?0:W,t.root.rotation.set(0,t.yaw,0,"YXZ");it=void 0,bt.visible=!0,bt.rotation.y=0,bt.position.set(0,.05,-1),vt=_i=jt=Ln=0,ei=.21}St("reset").onclick=()=>Yi(!Pt.phase);St("lake").onclick=()=>{Yi(),bt.position.set(140,.4,558),jt=bt.rotation.y=0,ei=.3};St("stable").onclick=()=>{Yi(),bt.position.set(38,.05,6.7),jt=bt.rotation.y=W,ei=.29};function ui(n,t,e,i=!1){const s=(it?.root||gt?.root||bt).position,r=i?Qt(n,t):s.y;return C4(s,n,t,e)&&(Pt.phase!=="go"||Xm(n,t))&&!cs(n,t,e,ye?12:r,!!it?.truck,i,B0())&&[...Ei,...Uo,...Ys,...Ws].every(o=>o===it||o===gt||Math.hypot(n-o.root.position.x,t-o.root.position.z,r-o.root.position.y)>e+o.radius)}function Y0(){return[...Ei,...Uo,...Ys].find(n=>bt.position.distanceTo(n.root.position)<n.radius+1.6)}let an=0;function n2(){return Ws.find(n=>bt.position.distanceTo(n.root.position)<n.radius+1.66)}function Z0(){if(!(Ml()||Pt.phase||ac())){if($e){if(!Ya()||Math.abs(vt)>2){an=performance.now()+1400;return}Q1(),$e=!1,ha(!1),bt.position.set(140,.4,562),jt=bt.rotation.y=W,vt=Ln=an=0;return}if(!it&&!gt&&qm()&&Ya()){$e=!0,jt=Fn.rotation.y,vt=Ln=an=0,ha(!0),bt.position.copy(Fn.position),bt.position.y+=.21,bt.rotation.y=jt;return}if(!vn){if(gt){if(de||Math.abs(vt)>1){an=performance.now()+1500;return}const n=gt.root.position;for(let t=0;t<16;t++){const e=jt+W/2+t*W/8,i=n.x+(gt.radius+.83)*Math.sin(e),s=n.z+(gt.radius+.83)*Math.cos(e);if(!(!ui(i,s,.43)||Math.abs((Nn?.y??Qt(i,s))-n.y)>1)){gt.animate(0,0,!1),Yt.add(bt),bt.visible=!0,ha(!1),bt.position.set(i,xr(new I(i,n.y,s))+.05,s),bt.rotation.y=jt,Os=!1,D0(0),gt=void 0,Ln=vt=an=0;return}}an=performance.now()+1500;return}if(!it&&(gt=n2())){ye=Jn(gt.root.position.x,gt.root.position.z)&&gt.root.position.y>=Oi(gt.root.position.x)-.05,bt.visible=!He(),gt.root.add(bt),bt.position.set(0,.94,0),bt.rotation.y=0,ha(!0),jt=gt.yaw,vt=Ln=an=0,ei=.27;return}if(it){if(Math.abs(vt)>1||it.root.position.y>xr(it.root.position)+.1){an=performance.now()+1400;return}const n=it.root.position;for(let t=0;t<16;t++){const e=it.yaw+W/2+t*W/8,i=n.x+Math.sin(e)*(it.radius+.94),s=n.z+Math.cos(e)*(it.radius+.94);if(!(!ui(i,s,.41)||Math.abs(xr(new I(i,n.y,s))-n.y)>1.25)){bt.position.set(i,xr(new I(i,n.y,s))+.05,s),bt.visible=!0,rc(),it=void 0,jt+=Ln,Ln=0,an=0;return}}an=performance.now()+1400}else{if(it=Y0(),!it)return;const n=it.root.position;cn=n.y>=19.79&&Math.abs(n.x)<=15&&Math.abs(n.z)<=12,Le=n.y>=13.99&&Math.abs(n.x)<15&&Math.abs(n.z)<=12,ye=n.y>0&&(Jn(n.x,n.z)&&Math.abs(n.y-Oi(n.x))<.2||n.y>=8.39&&Math.abs(n.x)<=15&&Math.abs(n.z)<=12),bt.visible=!1,jt=it.yaw,Ln=0,vt=_i=0}}}}const os=s4(En,n=>{if(Yi(),an=0,"index"in n){const t=n.index;Ws[t].root.removeFromParent(),Ws[t]=n,Yt.add(n.root)}else{const t=Ei.includes(n)?Ei.indexOf(n):n.truck?0:2,e=Ei[t];e!==n&&e.root.position.distanceTo(e.home)>5.5?Ys.add(e):e.root.removeFromParent(),Ys.delete(n),Ei[t]=n,Yt.add(n.root)}if(Yi(),!("index"in n)){n.root.position.copy(n.home),n.yaw=n.truck?0:W,n.root.rotation.set(0,n.yaw,0,"YXZ"),P4(n);return}bt.position.copy(n.home),bt.position.z+=n.radius+.96,Z0()});function i2(){if(Pt.phase||vn)return;qn.clear(),Ci(),ni=-1;const n=it||Y0();os.show(He()?3:gt||Math.abs(bt.position.x-38)<15&&Math.abs(bt.position.z+3)<12&&!it?2:n?Number(n.truck):bt.position.z>0?1:0)}St("browse").onclick=i2;St("action").onclick=Z0;window.onkeydown=n=>{if(!(!hs.hidden||!ds.hidden||vn)){if(!Xn.hidden){n.code==="Escape"&&Tn();return}if(!os.open&&n.code==="KeyE"&&!n.repeat&&(_n||Pt.phase)){Zm();return}if(!os.open&&n.code==="KeyC"&&!n.repeat&&St("view").click(),!os.open&&n.code==="KeyE"&&Qn&&!n.repeat){W0();return}if(os.open){n.code==="Escape"&&os.close();return}if(n.code==="KeyM"){i2();return}n.code==="Space"&&n.preventDefault(),!n.repeat&&n.code==="KeyE"&&Z0(),n.code==="KeyG"&&e2(),n.code==="KeyR"&&Yi(!Pt.phase),qn.add(n.code)}};window.onkeyup=n=>qn.delete(n.code);let s2=0,r2=0;Rr.onpointerup=n=>{if(!Qn||Math.hypot(n.clientX-s2,n.clientY-r2)>8)return;const t=new Bx;t.setFromCamera(new at(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),gn);const e=new I(Qn.x,3,Qn.z+(Qn.x===88?6:-7));t.ray.intersectsBox(new Zs().setFromCenterAndSize(e,new I(Qn.x<0?28:16,9,13)))&&W0()};let ni=-1,Uu=0,Nu=0,Hl=-1;Rr.onpointerdown=n=>{s2=n.clientX,r2=n.clientY,ni=n.pointerId,Rr.setPointerCapture(ni),Uu=n.clientX,Nu=n.clientY};Rr.onpointermove=n=>{if(ni!==n.pointerId)return;const t=(n.clientX-Uu)*.006;it||gt||$e?Ln-=t:jt-=t,ei=Se(ei+(n.clientY-Nu)*.004,-.31,.55),Uu=n.clientX,Nu=n.clientY};Rr.onlostpointercapture=()=>ni=-1;function o2(n){if(n.pointerId!==Hl)return;const t=No.getBoundingClientRect(),e=n.clientX-t.left-t.width/2,i=n.clientY-t.top-t.height/2,s=Math.max(38,Math.hypot(e,i));Ul=e/s,Nl=-i/s,Ym.style.transform="translate("+Ul*38+"px,"+-Nl*38+"px)"}No.onpointerdown=n=>{Hl=n.pointerId,No.setPointerCapture(Hl),o2(n)};No.onpointermove=o2;function Ci(){Hl=-1,Ul=Nl=0,Ym.style.transform=""}No.onlostpointercapture=Ci;for(const[n,t]of[["rise","Space"],["lower","KeyF"]]){const e=St(n);e.onpointerdown=i=>{e.setPointerCapture(i.pointerId),qn.add(t)},e.onlostpointercapture=()=>qn.delete(t)}window.onblur=()=>{qn.clear(),Ci(),ni=-1};const ss=n=>Number(qn.has(n)),Fu=1.12;function D4(n,t){if(!ui(n.x,n.z,Fu,!0))for(let e=1;e<=18;e++)for(let i=0;i<32;i++){const s=t+(i%2?1:-1)*Math.ceil(i/2)*W/16,r=.18*Math.sin(s),o=.18*Math.cos(s),a=n.x+e*r,c=n.z+e*o;if(!ui(a,c,Fu,!0))continue;let l=!0;for(let h=1;h<e;h++){const f=n.x+h*r,d=n.z+h*o;if(cs(f,d,.12,Qt(f,d),!0)){l=!1;break}}if(l){n.set(a,Qt(a,c),c);return}}}function U4(n,t,e){if(!gt)return;const i=gt.root.position;if(He()&&de&&i5(i)){const m=[[-4,-23],[3,-23],[-11,-23],[-17,-25],[0,-30],[6,-30],[-5,-32]].map(([M,v])=>new I(M,Qt(M,v),v)).find(M=>!cs(M.x,M.z,gt.radius,M.y)&&[...Ei,...Uo,...Ys,...Ws].every(v=>v===gt||v.root.position.distanceTo(M)>gt.radius+v.radius));if(m){s5(i,m),qn.clear(),Ci(),ni=-1,vt=_i=Ln=an=0;return}}const s=!He()&&(Lr.get(gt.root)?.damage??0)>=1;let r=ss("Space")-ss("KeyF");if(s){if(r=0,de){if(!Di)for(let m=0;m<=210&&!Di;m+=2)for(let M=0;M<48;M++){const v=M*W/24,_=i.x+m*Math.sin(v),y=i.z+m*Math.cos(v);if(!hr(_,y,2)&&!Jn(_,y)&&!Bo(_,y)&&ui(_,y,1.65,!0)){Di=new I(_,Qt(_,y),y);break}}if(e=t=vt=0,Di){const m=Di.x-i.x,M=Di.z-i.z,v=Math.hypot(m,M);if(v>.15){const _=Math.min(v,n*10),y=i.x+m*_/v,T=i.z+M*_/v;cs(y,T,gt.radius,i.y)||hr(y,T,1.5)&&i.y<39||i.y<Qt(y,T)+1?i.y+=n*8:(i.x=y,i.z=T,gt.yaw=Math.atan2(m,M))}else r=-.55}}}else Di=void 0;const o=Jn(i.x,i.z)&&i.y>=Oi(i.x)-.08;if((gt.canFly||Os)&&r>0&&!de){if(Jn(i.x,i.z)&&!o){vt=0,an=performance.now()+900,gt.animate(n,0,!1);return}!Nn&&hr(i.x,i.z,.65)?an=performance.now()+1200:(Nn=void 0,de=!0,ye=Le=cn=!1)}jt=gt.root.rotation.y=gt.yaw-=t*n*(de?1.65:2.26),ni<0&&(Ln*=Math.exp(-4*n));const a=s&&!de?6:He()?de?32:0:de?23:11;He()&&!de&&(e=0),vt=Ue.damp(vt,e<0?e*4:e*a,6,n);const c=i.x+Math.sin(jt)*vt*n,l=i.z+Math.cos(jt)*vt*n;function h(m,M,v){return!(Jn(m,M)&&v<Oi(m)-.001&&v+3.45>Oi(m))&&!cs(m,M,gt.radius,v)&&(!hr(m,M,He()?3.72:.65)||v>=(Math.abs(m)<19&&Math.abs(M)<16?19.8:9.5))&&(Jn(m,M)&&v>=Oi(m)-.001||v>Qt(m,M)+3.5||ui(m,M,gt.radius))}if(!de&&!He()){if(e*vt<0){vt=0;return}ye||D4(i,jt+(vt<0?W:0));const m=i.x,M=i.z;a2(i,Math.sin(jt)*vt*n,Math.cos(jt)*vt*n,Fu,!0),m<-39&&Jn(i.x,i.z)&&(ye=!0),i.x<-39&&(ye=!1),Math.hypot(i.x-m,i.z-M)<1e-5&&(vt=0)}else(de?h(c,l,i.y):ui(c,l,gt.radius))?(i.x=c,i.z=l):(Math.abs(vt)>2?So():gr=!0,vt=0);const f=Jn(i.x,i.z),d=Oi(i.x),u=f&&i.y>=d-.001,g=de&&He()?Fy(i.x,i.z):void 0,x=g&&i.y>=g.y-.001,p=x?g.y:de?u?d:Qt(i.x,i.z):xr(i);if(de){let m=Se(i.y+r*10*n,p,100);if(f&&!u&&m+3.45>d&&(m=i.y,r>0&&So()),g&&x&&m<=g.y+.001&&r<=0){if(U1(g,i.x,i.z,g.garage?3.2:3.35)&&[...Ei,...Uo,...Ys,...Ws].every(v=>v===gt||v.root.position.distanceTo(i)>gt.radius+v.radius)){Nn=g,i.y=g.y,de=ye=Le=cn=!1,vt=_i=an=0,Ci(),gt.animate(n,0,!1);return}an=performance.now()+900,m=Math.max(g.y+.22,i.y)}m>=i.y||h(i.x,i.z,m)?i.y=m:r<0&&(an=performance.now()+900,cs(i.x,i.z,gt.radius,m)&&So()),i.y<=p+.001&&r<=0&&!x&&!hr(i.x,i.z,.65)&&(u&&Math.abs(i.z-7)<=4-gt.radius||!u&&ui(i.x,i.z,gt.radius,!He()))&&(de=!1,ye=u,Di=void 0)}de||(i.y=p),gt.animate(n,Math.abs(vt)/Math.max(1,a),de),D0(n,Os&&de?i:void 0,jt)}function a2(n,t,e,i,s=!1){if(!t&&!e)return;if(ui(n.x+t,n.z+e,i,s)){n.x+=t,n.z+=e,s||(Eo=!1);return}const r=Math.hypot(t,e);let o=0,a=0,c=0;function l(f,d){const u=t*f+e*d;u>c&&ui(n.x+f,n.z+d,i,s)&&(c=u,o=f,a=d)}l(t,0),l(0,e);for(let f=1;(it||s)&&f<=5;f++){const d=f*W/12,u=Math.cos(d),g=Math.sin(d);if(u*u*r*r<=c)break;for(const x of[-1,1])l((t*u-e*g*x)*u,(t*g*x+e*u)*u)}const h=Math.sqrt(c)/r;if(h>.035&&(n.x+=o,n.z+=a),(it||s)&&h<.65&&(Math.abs(vt)>2.2?So():gr=!0),it&&(h<=.035?vt=0:Eo||(vt*=Math.max(.35,h)),h>.035)){const f=Math.atan2(o*Math.sign(vt),a*Math.sign(vt)),d=Math.atan2(Math.sin(f-jt),Math.cos(f-jt));it.yaw+=Se(d,-.012,.012)}s||(Eo=!0)}function N4(n){if(Ml()&&gt&&He()){const C=r5(n,gt.root);gt.animate(n,0,!C),jt=gt.yaw=gt.root.rotation.y,C&&(de=ye=Le=cn=!1,vt=_i=Ln=0,ei=.27,qn.clear(),Ci());return}if(vn){L4(n);return}Af=gr?0:Af+n,Af>.18&&(zl=!1),gr=!1;const t=(gt?.root||it?.root||bt).position;if(J5(n,t,!!it&&!ye,ui,O5(it)?jt:void 0)&&(Math.abs(vt)>2?So():gr=!0,vt*=.965),z5(n,it,vt),Pt.phase&&Pt.phase!=="go"){if(l4(n),Pt.phase==="finish"&&Pt.elapsed>=(Pt.laps===1?3:5)){k0(446.9,-334,0);return}jt=Pt.car.yaw,vt=0;return}if(n4(n,(gt?.root||it?.root||bt).position,!!it,ui),I4(n),!Xn.hidden)return;const e=Se(Ul+ss("KeyD")-ss("KeyA"),-1,1),i=Se(Nl+ss("KeyW")-ss("KeyS"),-1,1),s=t.z>15&&(Math.abs(vs(t.x,t.z))<8||Math.abs(t.x)<9&&t.z<55),r=it||gt||$e?Math.abs(vt):Math.min(1,Math.hypot(e,i))*5.7,o=4*(s?520:t.z>15?960:3800);if(Fl=Math.min(1,Fl+r*n/o),$e){ni<0&&(Ln*=Math.exp(-4*n)),jt-=e*n*1.72,vt=Ue.damp(vt,ss("Space")?0:i*(i<0?6:20),ss("Space")?7:2.4,n),e5(jt,vt,n)||(Math.abs(vt)>2?So():gr=!0,vt=0),bt.position.copy(Fn.position),bt.position.y+=.21,bt.rotation.y=jt;return}if(gt){U4(n,e,i);return}const a=(it?.root||bt).position;let c=0,l=0;if(it){const C=a.y<=xr(a)+.08+(it.truck?Math.max(...it.wheels.map(P=>P.userData.bump||0)):0);if(C){const P=Lr.get(it.root)?.damage??0,N=1-.5*P*P,V=Math.min(ye?9:1/0,it.max*(a.z>15&&!it.truck?.61:1))*N,k=a5(vt,i,!!ss("Space"));k?vt=Math.sign(vt)*Math.max(0,Math.abs(vt)-k*n):vt+=i*n*(it.truck?10:13),vt=Se(vt,-9*N,V),vt*=Math.exp(-br(a.x,a.z)*n*1.5),it.yaw-=e*n*(Eo&&Math.abs(vt)<2?(i||Math.sign(vt)||1)*.65:Se(vt/4,-1,1))*(2.2-Math.abs(vt)*.025)}jt=it.yaw,ni<0&&(Ln*=Math.exp(-4*n));const S=C&&!ye&&!it.truck&&a.z<-15&&a.x<230&&!Jn(a.x,a.z),b=jt+k5(n,e,vt,S);c=Math.sin(b)*vt*n,l=Math.cos(b)*vt*n;for(const P of it.wheels)P.rotation.x+=vt*n/it.r}else{const C=Math.min(1,Math.hypot(e,i)),S=n*5.7/Math.max(1,Math.hypot(e,i));c=(i*Math.sin(jt)-e*Math.cos(jt))*S,l=(i*Math.cos(jt)+e*Math.sin(jt))*S,C>.01&&(bt.rotation.y=Math.atan2(c,l)),Lp+=n*11*C,gm(Lp,C)}const h=it?.radius??.39,f=a.x,d=a.z;if(a2(a,c,l,h),Pt.phase==="go"&&(h4(n),String(Pt.phase)==="finish"&&(vt=0)),ac()&&it){const C=Ue.smoothstep(-Dr(a.x,a.z),0,4);a.y=C*(-1.14+.09*Math.sin(performance.now()*.003)),_i=0,vt=Se(vt,-7,16),it.root.rotation.set(.035*C*Math.sin(performance.now()*.002),jt,.05*C*Math.cos(performance.now()*.003),"YXZ");return}if(it&&(Eo||a.z>=-15||a.x>=230?rc():H5(a,jt,it.wheels)),Nn&&!it){a.y=Nn.y+.05;return}f<-39&&Jn(a.x,a.z)&&(ye=!0),a.x<-39&&(ye=!1),Le&&Math.abs(a.x)<=4&&(!cn&&d<=4.5&&a.z>4.5?cn=!0:cn&&d>4.5&&a.z<=4.5&&(cn=!1)),ye&&!cn&&a.x>=4&&a.x<=12&&(!Le&&d>=-4.5&&a.z<-4.5?Le=!0:Le&&d<-4.5&&a.z>=-4.5&&(Le=!1));let u=xr(a);if(!it){const C=br(a.x,a.z);a.y=Bo(a.x,a.z)?.4:u+.05+C;return}const g=it.wheels.map(C=>{const{x:S,z:b}=C.position,P=it.truck?Dy(a.x+S*Math.cos(jt)+b*Math.sin(jt),a.z-S*Math.sin(jt)+b*Math.cos(jt)):0;return C.userData.bump=P,P}),x=g.reduce((C,S)=>C+S)/4;u+=x;const p=a.y;_i-=22*n,a.y+=_i*n,ye||f>=-39&&a.x<-39&&Math.abs(a.z-7)<4?(a.y=u,_i=0):a.y<=u&&(a.y=u,_i=x>0?0:Se((u-p)/n,0,10));const m=Math.sin(jt),M=Math.cos(jt),v=(C,S)=>Math.atan2(Qt(a.x+C,a.z+S)-Qt(a.x-C,a.z-S),2),y=ye&&!Le&&Math.abs(a.x-8)<=4&&Math.abs(a.z)<=4.5?Math.atan(5.6/9):Le&&!cn&&Math.abs(a.x)<=4&&Math.abs(a.z)<=4.5?-Math.atan(5.8/9):0,T=ye&&Jn(a.x,a.z)?.337:0,R=it.root.rotation;R.y=jt,R.x=Ue.damp(R.x,a.y>u+.05?-Math.atan2(_i,Math.abs(vt)+1):-v(m,M)+Math.atan2(g[0]+g[2]-g[1]-g[3],6.16)+M*y-m*T,10,n),R.z=Ue.damp(R.z,v(M,-m)+m*y+M*T+Math.atan2(g[2]+g[3]-g[0]-g[1],5.6),10,n),it.wheels.forEach((C,S)=>{const b=g[S]-x+C.position.z*Math.sin(R.x)-C.position.x*Math.sin(R.z);C.position.y=Ue.damp(C.position.y,it.r+(x?Se(b,-.42,.52):0),35,n)})}function F4(){t2();const n=(gt?.root||it?.root||bt).position,t=jt+Ln,e=it===di||it===_s||!!it?.root.userData.army,i=n.clone();i.y+=e?2.45:$e?1.35:gt?1.85:it?it.truck?1.55:1:1.23;const s=e?10:$e?8.3:ye?7.2:He()?11:gt?7:it?8.6:4.7,r=new I(-Math.sin(t),(e?Math.max(.56,Math.tan(ei)):Math.tan(ei))+(Le&&!cn&&Math.abs(n.x)<4&&Math.abs(n.z)<5?Math.max(0,-Math.cos(t)*.55):ye&&!Le&&Math.abs(n.x-8)<4&&Math.abs(n.z)<5?Math.max(0,Math.cos(t)*.55):0),-Math.cos(t));gn.position.copy(i).addScaledVector(r,.25);for(let d=.3;d<=s+.01;d+=.2){const u=i.clone().addScaledVector(r,d);if(ye&&!cn&&(u.y>19.12&&!(Le&&Math.abs(u.x)<4&&(Math.abs(u.z)<4.5||n.y>17))||!Le&&u.y>13.45&&!(Math.abs(u.x-8)<4&&Math.abs(u.z)<4.5)&&n.y<11||Math.abs(u.x-8)<4&&Math.abs(u.z)<4.5&&u.y<8.6+(4.5-u.z)*5.6/9)||!ye&&Jn(u.x,u.z)&&Math.abs(u.y-Oi(u.x)+.16)<.36||cs(u.x,u.z,.18,u.y,!1,!1,B0())||de&&hr(u.x,u.z)&&u.y<(Math.abs(u.x)<19?21:9.5)||u.y<Qt(u.x,u.z)+.25)break;gn.position.copy(u)}if(e&&!bo){const d=gn.position.distanceTo(i);d<6&&(gn.position.y+=6-d)}gn.lookAt(i),vn&&(gn.position.set(0,3.8,0),gn.lookAt(vn.car.root.position.clone().add(new I(0,1.3,0)))),bo&&!vn&&(gn.position.copy(n),gn.position.y+=it?it.truck?2.45:1.32:gt?He()?1.85:2.68:1.81,gn.rotation.set(.16-ei-(it?.root.rotation.x||0),t+W,0,"YXZ")),Qn=Nn||de||vn?void 0:R4.find(d=>Math.hypot(n.x-d.x,n.z-d.z)<9),St("visit").hidden=!Qn,St("visit").textContent=Qn?"E · "+Qn.name:"",Py(n);const o=performance.now()*.001;P5(n),Y1(o,n),t5(o,$e?vt:0,ac()?n:void 0,jt,vt),Wy(o),zm(o,n),cm(o,n),fm(o,n),$5(o,it,vt),tm(o,n),St("zone").textContent=n.z>526&&Dr(n.x,n.z)<55?$e?"Bergsee":Bo(n.x,n.z)?"Bootssteg":"Strand":n.x>230&&n.z<=15?"Stadtpark":n.x>230&&n.z>15&&n.z<460?"Bergpass":cn?"3. OG · Autoausstellung":Le?"2. OG · Werkstatt":ye?Math.abs(n.x-8)<4&&Math.abs(n.z)<=4.5?"Rampe · Service":"1. OG · Waschhalle":Math.abs(n.z)<6&&n.x>51&&n.x<71?n.x<61?"Pflegeplatz":"Tierarztpraxis":Math.abs(n.x-25)<18&&Math.abs(n.z+50)<17?"Gruselhaus Albersdorf":n.x>53&&n.z>78?"Hüttenwald":n.x>58&&n.x<86&&n.z>14&&n.z<71?"Koppeln":n.x>24&&n.x<52&&n.z>14&&n.z<48?"Reitplatz":Math.abs(n.x+29)<9&&Math.abs(n.z+5)<9?"Heliport":Math.abs(n.x-38)<15&&Math.abs(n.z+3)<12?"Reitstall":Math.abs(n.z)<13&&Math.abs(n.x)<16?"Ultimative Garage":n.z>15?"Offroad":"City",St("speed").textContent=it?it.name+"  ·  "+Math.round(Math.abs(vt)*3.6)+" km/h":"";const a=Y0(),c=St("action");c.hidden=!it&&!a,c.textContent=it?performance.now()<an?"Anhalten und Platz suchen":"Aussteigen":"Einsteigen · "+(a?.name??"");const l=gt||!it&&n2();if(l&&(c.hidden=!1,c.textContent=gt?de?"Flug · "+Math.round(n.y-Qt(n.x,n.z))+" m":He()?"Aussteigen":"Absteigen":(l.index===4?"Einsteigen · ":"Aufsteigen · ")+l.name,gt&&performance.now()<an&&(c.textContent=de?"Freie Landefläche suchen":hr(n.x,n.z,.65)?"Erst ins Freie reiten":"Anhalten und Platz suchen")),gt&&(St("speed").textContent=gt.name+" · "+Math.round(Math.abs(vt)*3.6)+" km/h"),St("magic").hidden=gt?.index!==1||Os,St("flight").hidden=!gt?.canFly&&!Os,document.querySelector("footer").textContent=gt?(He()?"WASD · Fliegen   /   E · Aussteigen":"WASD · Reiten   /   E · Absteigen")+(gt.canFly||Os?"   /   Leertaste · Steigen   /   F · Sinken & landen":gt.index===1?"   /   G · Zauber erwecken":""):"WASD · Bewegen   /   Maus ziehen · Umsehen   /   E · Ein- & Aufsteigen   /   Leertaste · Handbremse",$e||!it&&!gt&&qm()){if(c.hidden=$e&&!Ya(),c.textContent=$e?Ya()?Math.abs(vt)>2?"Zum Anlegen bremsen":"Am Steg aussteigen":"Zum Steg zurück":"Einsteigen · Motorboot",$e){const d=140-n.x,u=562-n.z,g=Math.atan2(d,u)-jt,x=["↑","↖","←","↙","↓","↘","→","↗"][(Math.round(g*4/W)%8+8)%8];St("speed").textContent=Math.round(Math.abs(vt)*3.6)+" km/h · "+x+" Steg "+Math.round(Math.hypot(d,u))+" m"}document.querySelector("footer").textContent="WASD · Boot steuern   /   Leertaste · Bremsen   /   E · Am Steg ein- und aussteigen"}w4(n),Nn&&(St("zone").textContent=Nn.garage?"Garagendach":"Hochhausdach"),Math.hypot(n.x-13,n.z-316)<17&&(St("zone").textContent="Pfadfinderlager"),(_n==="Spielhalle"||_n==="Leitstelle")&&(St("zone").textContent=_n);const h=gt?.root||it?.root||bt,f=h.visible;Ml()&&(o5(gn,n),St("zone").textContent="Drachenrutsche",St("status").textContent="Drachenrutsche",St("speed").textContent="",c.hidden=St("flight").hidden=St("interact").hidden=!0),bo&&!vn&&!Ml()&&(h.visible=!1),En.render(Yt,gn),h.visible=f}Yi(!0);let c2=!1,zu=!1;const Cf=()=>new Promise(n=>requestAnimationFrame(()=>n()));async function z4(){if(await Cf(),await Cf(),hs.hidden||Cr)return;const n=gn.clone();n.position.set(0,2.6,-5.7),n.lookAt(0,1.25,0),n.updateMatrixWorld();const t=bt.position;tm(0,t),Y1(0,t),zm(0,t),cm(0,t),fm(0,t),pm(0,0,t),Yt.updateMatrixWorld();const e=new Xl().setFromProjectionMatrix(new pe().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),i=new ja;if(Yt.traverseVisible(r=>{r instanceof ue&&e.intersectsObject(r)&&i.children.push(r)}),await En.compileAsync(i,n,Yt),await Cf(),hs.hidden||Cr)return;const s=En.getViewport(new Te);try{En.setViewport(0,0,128,80),En.render(Yt,n),c2=!0}finally{En.setViewport(s)}}const l2=[["Ben",0,0,"#633824",0,"#e7352e","driver0"],["Noah",0,3,"#e1a553",1,"#008dae","driver1"],["Finn",0,6,"#342133",2,"#f78a12","driver2"],["Emma",1,2,"#a05a2e",2,"#ff00c8","lina"],["Mia",1,13,"#f4bd63",3,"#00ac81","driver4"],["Zoe",1,10,"#281c28",11,"#f23485","driver5"]];function O4(n){const[,t,e,i,s,r]=l2[n];St("figure").selectedIndex=t,St("hair").selectedIndex=e,St("suit").selectedIndex=s,St("tone").value=i,St("paint").value=r,cc()}l2.forEach(([n,t,,,,e,i],s)=>{const r=document.createElement("button"),o=new Image;o.alt="",o.src="./"+i+".webp",r.type="button",r.style.setProperty("--team",e),r.setAttribute("aria-label",n+(t?" · Mädchen":" · Junge")),r.append(o,n),St("drivers").append(r),r.onclick=()=>{O4(s),St("avatar").requestSubmit()}});z4().catch(()=>{});let Ta=performance.now();function lo(n){if(zu){zu=!1,Ta=n,requestAnimationFrame(lo);return}let t=Math.min(.1,(n-Ta)/1e3);if(Ta=n,hs.hidden||Cr){const s=!hs.hidden||os.open||!ds.hidden||!!vn||!Xn.hidden;F5(it,s),I5("city",Math.abs(Mo),s),D5(Pt.phase?"f1":$e?"marine":it?it.truck?"v8":"auto":He()?"rotor":gt&&!de?"pony":void 0,vt,s,!!gt&&!He())}if(!Xn.hidden){requestAnimationFrame(lo);return}if(!hs.hidden&&Cr&&Fr&&A4(),!hs.hidden||!ds.hidden){requestAnimationFrame(lo);return}const e=t;if(i4(t),pm(n*.001,t,(Go()?.root||bt).position),os.open){os.render(t),requestAnimationFrame(lo);return}for(;t>0&&Xn.hidden;){const s=Math.min(t,.008333333333333333);N4(s),t-=s}const i=it||(He()?void 0:gt);x4(e,i?.root,vt,i?Lr.get(i.root)?.damage??0:0,!!it,!!it?.truck,de||ye||ac()),F4(),St("loading").hidden||(St("loading").hidden=!0),requestAnimationFrame(lo)}requestAnimationFrame(lo);
