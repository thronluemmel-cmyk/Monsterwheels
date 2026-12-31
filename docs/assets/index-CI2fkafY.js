(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const tu="180",H2=0,Md=1,V2=2,r1=1,o1=2,rs=3,xs=0,Yn=1,zn=2,Os=0,yo=1,Sl=2,yd=3,Sd=4,G2=5,pr=100,W2=101,X2=102,q2=103,Y2=104,Z2=200,$2=201,j2=202,K2=203,Wf=204,Xf=205,J2=206,Q2=207,tg=208,eg=209,ng=210,ig=211,sg=212,rg=213,og=214,qf=0,Yf=1,Zf=2,Do=3,$f=4,jf=5,Kf=6,Jf=7,eu=0,ag=1,cg=2,Bs=0,lg=1,hg=2,fg=3,ug=4,dg=5,pg=6,mg=7,a1=300,Uo=301,No=302,bl=303,Qf=304,sh=306,ka=1e3,_r=1001,t0=1002,si=1003,gg=1004,wc=1005,wi=1006,Nh=1007,vr=1008,xg=1008,qi=1009,c1=1010,l1=1011,Ha=1012,nu=1013,Ar=1014,Vi=1015,cc=1016,iu=1017,su=1018,Va=1020,h1=35902,f1=35899,u1=1021,d1=1022,Ti=1023,Ga=1026,Wa=1027,rh=1028,ru=1029,p1=1030,ou=1031,au=1033,ll=33776,hl=33777,fl=33778,ul=33779,e0=35840,n0=35841,i0=35842,s0=35843,r0=36196,o0=37492,a0=37496,c0=37808,l0=37809,h0=37810,f0=37811,u0=37812,d0=37813,p0=37814,m0=37815,g0=37816,x0=37817,_0=37818,v0=37819,M0=37820,y0=37821,S0=36492,b0=36494,E0=36495,w0=36283,T0=36284,A0=36285,R0=36286,_g=3200,vg=3201,cu=0,Mg=1,Us="",un="srgb",Fo="srgb-linear",El="linear",Pe="srgb",Wr=7680,bd=519,yg=512,Sg=513,bg=514,m1=515,Eg=516,wg=517,Tg=518,Ag=519,C0=35044,lc=35048,Ed="300 es",Gi=2e3,wl=2001;class Go{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wd=1234567;const Ea=Math.PI/180,Xa=180/Math.PI;function Xi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function le(n,t,e){return Math.max(t,Math.min(e,n))}function lu(n,t){return(n%t+t)%t}function Rg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Cg(n,t,e){return n!==t?(e-n)/(t-n):0}function wa(n,t,e){return(1-e)*n+e*t}function Pg(n,t,e,i){return wa(n,t,1-Math.exp(-e*i))}function Lg(n,t=1){return t-Math.abs(lu(n,t*2)-t)}function Ig(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Dg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ug(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ng(n,t){return n+Math.random()*(t-n)}function Fg(n){return n*(.5-Math.random())}function zg(n){n!==void 0&&(wd=n);let t=wd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Og(n){return n*Ea}function Bg(n){return n*Xa}function kg(n){return(n&n-1)===0&&n!==0}function Hg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Vg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Gg(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*u,a*l);break;case"YXY":n.set(c*u,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function we(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ie={DEG2RAD:Ea,RAD2DEG:Xa,generateUUID:Xi,clamp:le,euclideanModulo:lu,mapLinear:Rg,inverseLerp:Cg,lerp:wa,damp:Pg,pingpong:Lg,smoothstep:Ig,smootherstep:Dg,randInt:Ug,randFloat:Ng,randFloatSpread:Fg,seededRandom:zg,degToRad:Og,radToDeg:Bg,isPowerOfTwo:kg,ceilPowerOfTwo:Hg,floorPowerOfTwo:Vg,setQuaternionFromProperEuler:Gg,normalize:we,denormalize:bi};class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Or{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3];const d=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==d||l!==u||h!==g){let p=1-a;const m=c*d+l*u+h*g+f*x,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const y=Math.sqrt(v),T=Math.atan2(y,m*M);p=Math.sin(p*T)/y,a=Math.sin(a*T)/y}const _=a*M;if(c=c*p+d*_,l=l*p+u*_,h=h*p+g*_,f=f*p+x*_,p===1-a){const y=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=y,l*=y,h*=y,f*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*u-l*d,t[e+1]=c*g+h*d+l*f-a*u,t[e+2]=l*g+h*u+a*d-c*f,t[e+3]=h*g-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),d=c(i/2),u=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"YZX":this._x=d*h*f+l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f-d*u*g;break;case"XZY":this._x=d*h*f-l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>f){const u=2*Math.sqrt(1+i-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){const u=2*Math.sqrt(1+a-i-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,i=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Td.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Td.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fh.copy(this).projectOnVector(t),this.sub(Fh)}reflect(t){return this.sub(Fh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fh=new I,Td=new Or;class oe{constructor(t,e,i,s,r,o,a,c,l){oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],u=i[5],g=i[8],x=s[0],p=s[3],m=s[6],M=s[1],v=s[4],_=s[7],y=s[2],T=s[5],R=s[8];return r[0]=o*x+a*M+c*y,r[3]=o*p+a*v+c*T,r[6]=o*m+a*_+c*R,r[1]=l*x+h*M+f*y,r[4]=l*p+h*v+f*T,r[7]=l*m+h*_+f*R,r[2]=d*x+u*M+g*y,r[5]=d*p+u*v+g*T,r[8]=d*m+u*_+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,u=l*r-o*c,g=e*f+i*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=f*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zh.makeScale(t,e)),this}rotate(t){return this.premultiply(zh.makeRotation(-t)),this}translate(t,e){return this.premultiply(zh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zh=new oe;function g1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wg(){const n=qa("canvas");return n.style.display="block",n}const Ad={};function Ya(n){n in Ad||(Ad[n]=!0,console.warn(n))}function Xg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Rd=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cd=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qg(){const n={enabled:!0,workingColorSpace:Fo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(s.r=So(s.r),s.g=So(s.g),s.b=So(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Us?El:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ya("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ya("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fo]:{primaries:t,whitePoint:i,transfer:El,toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:i,transfer:Pe,toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),n}const ve=qg();function ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function So(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Xr;class Yg{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Xr===void 0&&(Xr=qa("canvas")),Xr.width=t.width,Xr.height=t.height;const s=Xr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Xr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=qa("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ps(e[i]/255)*255):e[i]=ps(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zg=0;class hu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oh(s[o].image)):r.push(Oh(s[o]))}else r=Oh(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Oh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $g=0;const Bh=new I;class En extends Go{constructor(t=En.DEFAULT_IMAGE,e=En.DEFAULT_MAPPING,i=_r,s=_r,r=wi,o=vr,a=Ti,c=qi,l=En.DEFAULT_ANISOTROPY,h=Us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Xi(),this.name="",this.source=new hu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bh).x}get height(){return this.source.getSize(Bh).y}get depth(){return this.source.getSize(Bh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==a1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ka:t.x=t.x-Math.floor(t.x);break;case _r:t.x=t.x<0?0:1;break;case t0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ka:t.y=t.y-Math.floor(t.y);break;case _r:t.y=t.y<0?0:1;break;case t0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=a1;En.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,i=0,s=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,_=(u+1)/2,y=(m+1)/2,T=(h+d)/4,R=(f+x)/4,C=(g+p)/4;return v>_&&v>y?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=R/i):_>y?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=T/s,r=C/s):y<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),i=R/r,s=C/r),this.set(i,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(f-x)/M,this.z=(d-h)/M,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jg extends Go{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new En(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:wi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new hu(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _s extends jg{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class x1 extends En{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kg extends En{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Js{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tc.copy(i.boundingBox)),Tc.applyMatrix4(t.matrixWorld),this.union(Tc)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ta),Ac.subVectors(this.max,ta),qr.subVectors(t.a,ta),Yr.subVectors(t.b,ta),Zr.subVectors(t.c,ta),As.subVectors(Yr,qr),Rs.subVectors(Zr,Yr),ir.subVectors(qr,Zr);let e=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-ir.z,ir.y,As.z,0,-As.x,Rs.z,0,-Rs.x,ir.z,0,-ir.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-ir.y,ir.x,0];return!kh(e,qr,Yr,Zr,Ac)||(e=[1,0,0,0,1,0,0,0,1],!kh(e,qr,Yr,Zr,Ac))?!1:(Rc.crossVectors(As,Rs),e=[Rc.x,Rc.y,Rc.z],kh(e,qr,Yr,Zr,Ac))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ts=[new I,new I,new I,new I,new I,new I,new I,new I],_i=new I,Tc=new Js,qr=new I,Yr=new I,Zr=new I,As=new I,Rs=new I,ir=new I,ta=new I,Ac=new I,Rc=new I,sr=new I;function kh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){sr.fromArray(n,r);const a=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),c=t.dot(sr),l=e.dot(sr),h=i.dot(sr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Jg=new Js,ea=new I,Hh=new I;class Wo{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Jg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ea.subVectors(t,this.center);const e=ea.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ea,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ea.copy(t.center).add(Hh)),this.expandByPoint(ea.copy(t.center).sub(Hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const es=new I,Vh=new I,Cc=new I,Cs=new I,Gh=new I,Pc=new I,Wh=new I;class fu{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,e),es.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Vh.copy(t).add(e).multiplyScalar(.5),Cc.copy(e).sub(t).normalize(),Cs.copy(this.origin).sub(Vh);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Cc),a=Cs.dot(this.direction),c=-Cs.dot(Cc),l=Cs.lengthSq(),h=Math.abs(1-o*o);let f,d,u,g;if(h>0)if(f=o*c-a,d=o*a-c,g=r*h,f>=0)if(d>=-g)if(d<=g){const x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Vh).addScaledVector(Cc,d),u}intersectSphere(t,e){es.subVectors(t.center,this.origin);const i=es.dot(this.direction),s=es.dot(es)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,e,i,s,r){Gh.subVectors(e,t),Pc.subVectors(i,t),Wh.crossVectors(Gh,Pc);let o=this.direction.dot(Wh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cs.subVectors(this.origin,t);const c=a*this.direction.dot(Pc.crossVectors(Cs,Pc));if(c<0)return null;const l=a*this.direction.dot(Gh.cross(Cs));if(l<0||c+l>o)return null;const h=-a*Cs.dot(Wh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,i,s,r,o,a,c,l,h,f,d,u,g,x,p){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,d,u,g,x,p)}set(t,e,i,s,r,o,a,c,l,h,f,d,u,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/$r.setFromMatrixColumn(t,0).length(),r=1/$r.setFromMatrixColumn(t,1).length(),o=1/$r.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=o*h,u=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+u*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,u=c*f,g=l*h,x=l*f;e[0]=d+x*a,e[4]=g*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,u=c*f,g=l*h,x=l*f;e[0]=d-x*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,u=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=g*l-u,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,u=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+g,e[10]=d-x*f}else if(t.order==="XZY"){const d=o*c,u=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qg,t,tx)}lookAt(t,e,i){const s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Ps.crossVectors(i,Qn),Ps.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Ps.crossVectors(i,Qn)),Ps.normalize(),Lc.crossVectors(Qn,Ps),s[0]=Ps.x,s[4]=Lc.x,s[8]=Qn.x,s[1]=Ps.y,s[5]=Lc.y,s[9]=Qn.y,s[2]=Ps.z,s[6]=Lc.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],u=i[13],g=i[2],x=i[6],p=i[10],m=i[14],M=i[3],v=i[7],_=i[11],y=i[15],T=s[0],R=s[4],C=s[8],b=s[12],S=s[1],P=s[5],N=s[9],z=s[13],B=s[2],F=s[6],G=s[10],q=s[14],W=s[3],ct=s[7],xt=s[11],Rt=s[15];return r[0]=o*T+a*S+c*B+l*W,r[4]=o*R+a*P+c*F+l*ct,r[8]=o*C+a*N+c*G+l*xt,r[12]=o*b+a*z+c*q+l*Rt,r[1]=h*T+f*S+d*B+u*W,r[5]=h*R+f*P+d*F+u*ct,r[9]=h*C+f*N+d*G+u*xt,r[13]=h*b+f*z+d*q+u*Rt,r[2]=g*T+x*S+p*B+m*W,r[6]=g*R+x*P+p*F+m*ct,r[10]=g*C+x*N+p*G+m*xt,r[14]=g*b+x*z+p*q+m*Rt,r[3]=M*T+v*S+_*B+y*W,r[7]=M*R+v*P+_*F+y*ct,r[11]=M*C+v*N+_*G+y*xt,r[15]=M*b+v*z+_*q+y*Rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*c*f-s*l*f-r*a*d+i*l*d+s*a*u-i*c*u)+x*(+e*c*u-e*l*d+r*o*d-s*o*u+s*l*h-r*c*h)+p*(+e*l*f-e*a*u-r*o*f+i*o*u+r*a*h-i*l*h)+m*(-s*a*h-e*c*f+e*a*d+s*o*f-i*o*d+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],x=t[13],p=t[14],m=t[15],M=f*p*l-x*d*l+x*c*u-a*p*u-f*c*m+a*d*m,v=g*d*l-h*p*l-g*c*u+o*p*u+h*c*m-o*d*m,_=h*x*l-g*f*l+g*a*u-o*x*u-h*a*m+o*f*m,y=g*f*c-h*x*c-g*a*d+o*x*d+h*a*p-o*f*p,T=e*M+i*v+s*_+r*y;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return t[0]=M*R,t[1]=(x*d*r-f*p*r-x*s*u+i*p*u+f*s*m-i*d*m)*R,t[2]=(a*p*r-x*c*r+x*s*l-i*p*l-a*s*m+i*c*m)*R,t[3]=(f*c*r-a*d*r-f*s*l+i*d*l+a*s*u-i*c*u)*R,t[4]=v*R,t[5]=(h*p*r-g*d*r+g*s*u-e*p*u-h*s*m+e*d*m)*R,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*R,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*u+e*c*u)*R,t[8]=_*R,t[9]=(g*f*r-h*x*r-g*i*u+e*x*u+h*i*m-e*f*m)*R,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*m+e*a*m)*R,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*u-e*a*u)*R,t[12]=y*R,t[13]=(h*x*s-g*f*s+g*i*d-e*x*d-h*i*p+e*f*p)*R,t[14]=(g*a*s-o*x*s-g*i*c+e*x*c+o*i*p-e*a*p)*R,t[15]=(o*f*s-h*a*s+h*i*c-e*f*c-o*i*d+e*a*d)*R,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,u=r*h,g=r*f,x=o*h,p=o*f,m=a*f,M=c*l,v=c*h,_=c*f,y=i.x,T=i.y,R=i.z;return s[0]=(1-(x+m))*y,s[1]=(u+_)*y,s[2]=(g-v)*y,s[3]=0,s[4]=(u-_)*T,s[5]=(1-(d+m))*T,s[6]=(p+M)*T,s[7]=0,s[8]=(g+v)*R,s[9]=(p-M)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=$r.set(s[0],s[1],s[2]).length();const o=$r.set(s[4],s[5],s[6]).length(),a=$r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vi.copy(this);const l=1/r,h=1/o,f=1/a;return vi.elements[0]*=l,vi.elements[1]*=l,vi.elements[2]*=l,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=f,vi.elements[9]*=f,vi.elements[10]*=f,e.setFromRotationMatrix(vi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Gi,c=!1){const l=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s);let g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Gi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===wl)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Gi,c=!1){const l=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s);let g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Gi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===wl)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const $r=new I,vi=new me,Qg=new I(0,0,0),tx=new I(1,1,1),Ps=new I,Lc=new I,Qn=new I,Pd=new me,Ld=new Or;class Pi{constructor(t=0,e=0,i=0,s=Pi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ld.setFromEuler(this),this.setFromQuaternion(Ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pi.DEFAULT_ORDER="XYZ";class uu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ex=0;const Id=new I,jr=new Or,ns=new me,Ic=new I,na=new I,nx=new I,ix=new Or,Dd=new I(1,0,0),Ud=new I(0,1,0),Nd=new I(0,0,1),Fd={type:"added"},sx={type:"removed"},Kr={type:"childadded",child:null},Xh={type:"childremoved",child:null};class De extends Go{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=De.DEFAULT_UP.clone();const t=new I,e=new Pi,i=new Or,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new oe}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=De.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.multiply(jr),this}rotateOnWorldAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.premultiply(jr),this}rotateX(t){return this.rotateOnAxis(Dd,t)}rotateY(t){return this.rotateOnAxis(Ud,t)}rotateZ(t){return this.rotateOnAxis(Nd,t)}translateOnAxis(t,e){return Id.copy(t).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dd,t)}translateY(t){return this.translateOnAxis(Ud,t)}translateZ(t){return this.translateOnAxis(Nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ic.copy(t):Ic.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(na,Ic,this.up):ns.lookAt(Ic,na,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),jr.setFromRotationMatrix(ns),this.quaternion.premultiply(jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fd),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sx),Xh.child=t,this.dispatchEvent(Xh),Xh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fd),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,t,nx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,ix,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}De.DEFAULT_UP=new I(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mi=new I,is=new I,qh=new I,ss=new I,Jr=new I,Qr=new I,zd=new I,Yh=new I,Zh=new I,$h=new I,jh=new Te,Kh=new Te,Jh=new Te;class pi{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Mi.subVectors(t,e),s.cross(Mi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Mi.subVectors(s,e),is.subVectors(i,e),qh.subVectors(t,e);const o=Mi.dot(Mi),a=Mi.dot(is),c=Mi.dot(qh),l=is.dot(is),h=is.dot(qh),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,u=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ss)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ss.x),c.addScaledVector(o,ss.y),c.addScaledVector(a,ss.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return jh.setScalar(0),Kh.setScalar(0),Jh.setScalar(0),jh.fromBufferAttribute(t,e),Kh.fromBufferAttribute(t,i),Jh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jh,r.x),o.addScaledVector(Kh,r.y),o.addScaledVector(Jh,r.z),o}static isFrontFacing(t,e,i,s){return Mi.subVectors(i,e),is.subVectors(t,e),Mi.cross(is).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Mi.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return pi.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return pi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Jr.subVectors(s,i),Qr.subVectors(r,i),Yh.subVectors(t,i);const c=Jr.dot(Yh),l=Qr.dot(Yh);if(c<=0&&l<=0)return e.copy(i);Zh.subVectors(t,s);const h=Jr.dot(Zh),f=Qr.dot(Zh);if(h>=0&&f<=h)return e.copy(s);const d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Jr,o);$h.subVectors(t,r);const u=Jr.dot($h),g=Qr.dot($h);if(g>=0&&u<=g)return e.copy(r);const x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Qr,a);const p=h*g-u*f;if(p<=0&&f-h>=0&&u-g>=0)return zd.subVectors(r,s),a=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(zd,a);const m=1/(p+x+d);return o=x*m,a=d*m,e.copy(i).addScaledVector(Jr,o).addScaledVector(Qr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const _1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},Dc={h:0,s:0,l:0};function Qh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Vt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ve.workingColorSpace){if(t=lu(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Qh(o,r,t+1/3),this.g=Qh(o,r,t),this.b=Qh(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=un){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){const i=_1[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}copyLinearToSRGB(t){return this.r=So(t.r),this.g=So(t.g),this.b=So(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return ve.workingToColorSpace(Tn.copy(this),t),Math.round(le(Tn.r*255,0,255))*65536+Math.round(le(Tn.g*255,0,255))*256+Math.round(le(Tn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(Tn.copy(this),e);const i=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=un){ve.workingToColorSpace(Tn.copy(this),t);const e=Tn.r,i=Tn.g,s=Tn.b;return t!==un?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ls),this.setHSL(Ls.h+t,Ls.s+e,Ls.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ls),t.getHSL(Dc);const i=wa(Ls.h,Dc.h,e),s=wa(Ls.s,Dc.s,e),r=wa(Ls.l,Dc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new Vt;Vt.NAMES=_1;let rx=0;class Qs extends Go{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=yo,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wf,this.blendDst=Xf,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Do,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yo&&(i.blending=this.blending),this.side!==xs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wf&&(i.blendSrc=this.blendSrc),this.blendDst!==Xf&&(i.blendDst=this.blendDst),this.blendEquation!==pr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Do&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class xn extends Qs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const on=new I,Uc=new at;let ox=0;class Cn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ox++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=C0,this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Uc.fromBufferAttribute(this,e),Uc.applyMatrix3(t),this.setXY(e,Uc.x,Uc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=bi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bi(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bi(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bi(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==C0&&(t.usage=this.usage),t}}class v1 extends Cn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class M1 extends Cn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class fe extends Cn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let ax=0;const fi=new me,tf=new De,to=new I,ti=new Js,ia=new Js,_n=new I;class nn extends Go{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(g1(t)?M1:v1)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new oe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,i){return fi.makeTranslation(t,e,i),this.applyMatrix4(fi),this}scale(t,e,i){return fi.makeScale(t,e,i),this.applyMatrix4(fi),this}lookAt(t){return tf.lookAt(t),tf.updateMatrix(),this.applyMatrix4(tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Js);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ia.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(ti.min,ia.min),ti.expandByPoint(_n),_n.addVectors(ti.max,ia.max),ti.expandByPoint(_n)):(ti.expandByPoint(ia.min),ti.expandByPoint(ia.max))}ti.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)_n.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(_n));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)_n.fromBufferAttribute(a,l),c&&(to.fromBufferAttribute(t,l),_n.add(to)),s=Math.max(s,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Cn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new I,c[C]=new I;const l=new I,h=new I,f=new I,d=new at,u=new at,g=new at,x=new I,p=new I;function m(C,b,S){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,S),d.fromBufferAttribute(r,C),u.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),h.sub(l),f.sub(l),u.sub(d),g.sub(d);const P=1/(u.x*g.y-g.x*u.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(P),p.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(x),a[b].add(x),a[S].add(x),c[C].add(p),c[b].add(p),c[S].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,b=M.length;C<b;++C){const S=M[C],P=S.start,N=S.count;for(let z=P,B=P+N;z<B;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const v=new I,_=new I,y=new I,T=new I;function R(C){y.fromBufferAttribute(s,C),T.copy(y);const b=a[C];v.copy(b),v.sub(y.multiplyScalar(y.dot(b))).normalize(),_.crossVectors(T,b);const P=_.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,P)}for(let C=0,b=M.length;C<b;++C){const S=M[C],P=S.start,N=S.count;for(let z=P,B=P+N;z<B;z+=3)R(t.getX(z+0)),R(t.getX(z+1)),R(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);const s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,f=new I;if(t)for(let d=0,u=t.count;d<u;d+=3){const g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h);let u=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let m=0;m<h;m++)d[g++]=l[u++]}return new Cn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new nn,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){const d=l[h],u=t(d,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){const u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Od=new me,rr=new fu,Nc=new Wo,Bd=new I,Fc=new I,zc=new I,Oc=new I,ef=new I,Bc=new I,kd=new I,kc=new I;class he extends De{constructor(t=new nn,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Bc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],f=r[c];h!==0&&(ef.fromBufferAttribute(f,t),o?Bc.addScaledVector(ef,h):Bc.addScaledVector(ef.sub(e),h))}e.add(Bc)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nc.copy(i.boundingSphere),Nc.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(Nc.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Nc,Bd)===null||rr.origin.distanceToSquared(Bd)>(t.far-t.near)**2))&&(Od.copy(r).invert(),rr.copy(t.ray).applyMatrix4(Od),!(i.boundingBox!==null&&rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=o[p.materialIndex],M=Math.max(p.start,u.start),v=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let _=M,y=v;_<y;_+=3){const T=a.getX(_),R=a.getX(_+1),C=a.getX(_+2);s=Hc(this,m,t,i,l,h,f,T,R,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let p=g,m=x;p<m;p+=3){const M=a.getX(p),v=a.getX(p+1),_=a.getX(p+2);s=Hc(this,o,t,i,l,h,f,M,v,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=o[p.materialIndex],M=Math.max(p.start,u.start),v=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let _=M,y=v;_<y;_+=3){const T=_,R=_+1,C=_+2;s=Hc(this,m,t,i,l,h,f,T,R,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let p=g,m=x;p<m;p+=3){const M=p,v=p+1,_=p+2;s=Hc(this,o,t,i,l,h,f,M,v,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function cx(n,t,e,i,s,r,o,a){let c;if(t.side===Yn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===xs,a),c===null)return null;kc.copy(a),kc.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(kc);return l<e.near||l>e.far?null:{distance:l,point:kc.clone(),object:n}}function Hc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Fc),n.getVertexPosition(c,zc),n.getVertexPosition(l,Oc);const h=cx(n,t,e,i,Fc,zc,Oc,kd);if(h){const f=new I;pi.getBarycoord(kd,Fc,zc,Oc,f),s&&(h.uv=pi.getInterpolatedAttribute(s,a,c,l,f,new at)),r&&(h.uv1=pi.getInterpolatedAttribute(r,a,c,l,f,new at)),o&&(h.normal=pi.getInterpolatedAttribute(o,a,c,l,f,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new I,materialIndex:0};pi.getNormal(Fc,zc,Oc,d.normal),h.face=d,h.barycoord=f}return h}class Ki extends nn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],f=[];let d=0,u=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(f,2));function g(x,p,m,M,v,_,y,T,R,C,b){const S=_/R,P=y/C,N=_/2,z=y/2,B=T/2,F=R+1,G=C+1;let q=0,W=0;const ct=new I;for(let xt=0;xt<G;xt++){const Rt=xt*P-z;for(let te=0;te<F;te++){const ce=te*S-N;ct[x]=ce*M,ct[p]=Rt*v,ct[m]=B,l.push(ct.x,ct.y,ct.z),ct[x]=0,ct[p]=0,ct[m]=T>0?1:-1,h.push(ct.x,ct.y,ct.z),f.push(te/R),f.push(1-xt/C),q+=1}}for(let xt=0;xt<C;xt++)for(let Rt=0;Rt<R;Rt++){const te=d+Rt+F*xt,ce=d+Rt+F*(xt+1),Ee=d+(Rt+1)+F*(xt+1),ge=d+(Rt+1)+F*xt;c.push(te,ce,ge),c.push(ce,Ee,ge),W+=6}a.addGroup(u,W,b),u+=W,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ki(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zo(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Nn(n){const t={};for(let e=0;e<n.length;e++){const i=zo(n[e]);for(const s in i)t[s]=i[s]}return t}function lx(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function y1(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}const hx={clone:zo,merge:Nn};var fx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ux=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vs extends Qs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fx,this.fragmentShader=ux,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zo(t.uniforms),this.uniformsGroups=lx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class S1 extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Is=new I,Hd=new at,Vd=new at;class Wn extends S1{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ea*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(Ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Is.x,Is.y).multiplyScalar(-t/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Is.x,Is.y).multiplyScalar(-t/Is.z)}getViewSize(t,e){return this.getViewBounds(t,Hd,Vd),e.subVectors(Vd,Hd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ea*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const eo=-90,no=1;class dx extends De{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Wn(eo,no,t,e);s.layers=this.layers,this.add(s);const r=new Wn(eo,no,t,e);r.layers=this.layers,this.add(r);const o=new Wn(eo,no,t,e);o.layers=this.layers,this.add(o);const a=new Wn(eo,no,t,e);a.layers=this.layers,this.add(a);const c=new Wn(eo,no,t,e);c.layers=this.layers,this.add(c);const l=new Wn(eo,no,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===wl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class b1 extends En{constructor(t=[],e=Uo,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class px extends _s{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new b1(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ki(5,5,5),r=new vs({name:"CubemapFromEquirect",uniforms:zo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yn,blending:Os});r.uniforms.tEquirect.value=e;const o=new he(s,r),a=e.minFilter;return e.minFilter===vr&&(e.minFilter=wi),new dx(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class ee extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mx={type:"move"};class nf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,i),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ee;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class du{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new du(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Xo extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class gx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=C0,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Un=new I;class Tl{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=bi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array),r=we(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Tl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class E1 extends Qs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let io;const sa=new I,so=new I,ro=new I,oo=new at,ra=new at,w1=new me,Vc=new I,oa=new I,Gc=new I,Gd=new at,sf=new at,Wd=new at;class xx extends De{constructor(t=new E1){if(super(),this.isSprite=!0,this.type="Sprite",io===void 0){io=new nn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new gx(e,5);io.setIndex([0,1,2,0,2,3]),io.setAttribute("position",new Tl(i,3,0,!1)),io.setAttribute("uv",new Tl(i,2,3,!1))}this.geometry=io,this.material=t,this.center=new at(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),so.setFromMatrixScale(this.matrixWorld),w1.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ro.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&so.multiplyScalar(-ro.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Wc(Vc.set(-.5,-.5,0),ro,o,so,s,r),Wc(oa.set(.5,-.5,0),ro,o,so,s,r),Wc(Gc.set(.5,.5,0),ro,o,so,s,r),Gd.set(0,0),sf.set(1,0),Wd.set(1,1);let a=t.ray.intersectTriangle(Vc,oa,Gc,!1,sa);if(a===null&&(Wc(oa.set(-.5,.5,0),ro,o,so,s,r),sf.set(0,1),a=t.ray.intersectTriangle(Vc,Gc,oa,!1,sa),a===null))return;const c=t.ray.origin.distanceTo(sa);c<t.near||c>t.far||e.push({distance:c,point:sa.clone(),uv:pi.getInterpolation(sa,Vc,oa,Gc,Gd,sf,Wd,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Wc(n,t,e,i,s,r){oo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ra.x=r*oo.x-s*oo.y,ra.y=s*oo.x+r*oo.y):ra.copy(oo),n.copy(t),n.x+=ra.x,n.y+=ra.y,n.applyMatrix4(w1)}class T1 extends En{constructor(t=null,e=1,i=1,s,r,o,a,c,l=si,h=si,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xd extends Cn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ao=new me,qd=new me,Xc=[],Yd=new Js,_x=new me,aa=new he,ca=new Wo;class ai extends he{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xd(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_x)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Js),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ao),Yd.copy(t.boundingBox).applyMatrix4(ao),this.boundingBox.union(Yd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ao),ca.copy(t.boundingSphere).applyMatrix4(ao),this.boundingSphere.union(ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(i),t.ray.intersectsSphere(ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ao),qd.multiplyMatrices(i,ao),aa.matrixWorld=qd,aa.raycast(t,Xc);for(let o=0,a=Xc.length;o<a;o++){const c=Xc[o];c.instanceId=r,c.object=this,e.push(c)}Xc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new T1(new Float32Array(s*this.count),s,this.count,rh,Vi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const rf=new I,vx=new I,Mx=new oe;class ur{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=rf.subVectors(i,e).cross(vx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(rf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Mx.getNormalMatrix(t),s=this.coplanarPoint(rf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const or=new Wo,yx=new at(.5,.5),qc=new I;class oh{constructor(t=new ur,e=new ur,i=new ur,s=new ur,r=new ur,o=new ur){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gi,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],x=r[9],p=r[10],m=r[11],M=r[12],v=r[13],_=r[14],y=r[15];if(s[0].setComponents(l-o,u-h,m-g,y-M).normalize(),s[1].setComponents(l+o,u+h,m+g,y+M).normalize(),s[2].setComponents(l+a,u+f,m+x,y+v).normalize(),s[3].setComponents(l-a,u-f,m-x,y-v).normalize(),i)s[4].setComponents(c,d,p,_).normalize(),s[5].setComponents(l-c,u-d,m-p,y-_).normalize();else if(s[4].setComponents(l-c,u-d,m-p,y-_).normalize(),e===Gi)s[5].setComponents(l+c,u+d,m+p,y+_).normalize();else if(e===wl)s[5].setComponents(c,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(t){or.center.set(0,0,0);const e=yx.distanceTo(t.center);return or.radius=.7071067811865476+e,or.applyMatrix4(t.matrixWorld),this.intersectsSphere(or)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(qc.x=s.normal.x>0?t.max.x:t.min.x,qc.y=s.normal.y>0?t.max.y:t.min.y,qc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class A1 extends Qs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Zd=new me,P0=new fu,Yc=new Wo,Zc=new I;class Sx extends De{constructor(t=new nn,e=new A1){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yc.copy(i.boundingSphere),Yc.applyMatrix4(s),Yc.radius+=r,t.ray.intersectsSphere(Yc)===!1)return;Zd.copy(s).invert(),P0.copy(t.ray).applyMatrix4(Zd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){const d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let g=d,x=u;g<x;g++){const p=l.getX(g);Zc.fromBufferAttribute(f,p),$d(Zc,p,c,s,t,e,this)}}else{const d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let g=d,x=u;g<x;g++)Zc.fromBufferAttribute(f,g),$d(Zc,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function $d(n,t,e,i,s,r,o){const a=P0.distanceSqToPoint(n);if(a<e){const c=new I;P0.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class bs extends En{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class R1 extends En{constructor(t,e,i=Ar,s,r,o,a=si,c=si,l,h=Ga,f=1){if(h!==Ga&&h!==Wa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:f};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class C1 extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class pu extends nn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new I,h=new at;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){const u=i+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pu(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class rn extends nn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],d=[],u=[];let g=0;const x=[],p=i/2;let m=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(u,2));function M(){const _=new I,y=new I;let T=0;const R=(e-t)/i;for(let C=0;C<=r;C++){const b=[],S=C/r,P=S*(e-t)+t;for(let N=0;N<=s;N++){const z=N/s,B=z*c+a,F=Math.sin(B),G=Math.cos(B);y.x=P*F,y.y=-S*i+p,y.z=P*G,f.push(y.x,y.y,y.z),_.set(F,R,G).normalize(),d.push(_.x,_.y,_.z),u.push(z,1-S),b.push(g++)}x.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){const S=x[b][C],P=x[b+1][C],N=x[b+1][C+1],z=x[b][C+1];(t>0||b!==0)&&(h.push(S,P,z),T+=3),(e>0||b!==r-1)&&(h.push(P,N,z),T+=3)}l.addGroup(m,T,0),m+=T}function v(_){const y=g,T=new at,R=new I;let C=0;const b=_===!0?t:e,S=_===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,p*S,0),d.push(0,S,0),u.push(.5,.5),g++;const P=g;for(let N=0;N<=s;N++){const B=N/s*c+a,F=Math.cos(B),G=Math.sin(B);R.x=b*G,R.y=p*S,R.z=b*F,f.push(R.x,R.y,R.z),d.push(0,S,0),T.x=F*.5+.5,T.y=G*.5*S+.5,u.push(T.x,T.y),g++}for(let N=0;N<s;N++){const z=y+N,B=P+N;_===!0?h.push(B,B+1,z):h.push(B+1,B,z),C+=3}l.addGroup(m,C,_===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class In extends rn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new In(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ah extends nn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const v=new I,_=new I,y=new I;for(let T=0;T<e.length;T+=3)u(e[T+0],v),u(e[T+1],_),u(e[T+2],y),c(v,_,y,M)}function c(M,v,_,y){const T=y+1,R=[];for(let C=0;C<=T;C++){R[C]=[];const b=M.clone().lerp(_,C/T),S=v.clone().lerp(_,C/T),P=T-C;for(let N=0;N<=P;N++)N===0&&C===T?R[C][N]=b:R[C][N]=b.clone().lerp(S,N/P)}for(let C=0;C<T;C++)for(let b=0;b<2*(T-C)-1;b++){const S=Math.floor(b/2);b%2===0?(d(R[C][S+1]),d(R[C+1][S]),d(R[C][S])):(d(R[C][S+1]),d(R[C+1][S+1]),d(R[C+1][S]))}}function l(M){const v=new I;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){const M=new I;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const _=p(M)/2/Math.PI+.5,y=m(M)/Math.PI+.5;o.push(_,1-y)}g(),f()}function f(){for(let M=0;M<o.length;M+=6){const v=o[M+0],_=o[M+2],y=o[M+4],T=Math.max(v,_,y),R=Math.min(v,_,y);T>.9&&R<.1&&(v<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),y<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function u(M,v){const _=M*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){const M=new I,v=new I,_=new I,y=new I,T=new at,R=new at,C=new at;for(let b=0,S=0;b<r.length;b+=9,S+=6){M.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),T.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),y.copy(M).add(v).add(_).divideScalar(3);const P=p(y);x(T,S+0,M,P),x(R,S+2,v,P),x(C,S+4,_,P)}}function x(M,v,_,y){y<0&&M.x===1&&(o[v]=M.x-1),_.x===0&&_.z===0&&(o[v]=y/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ah(t.vertices,t.indices,t.radius,t.details)}}class hc extends ah{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new hc(t.radius,t.detail)}}class Ji{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new at:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new I,s=[],r=[],o=[],a=new I,c=new me;for(let u=0;u<=t;u++){const g=u/t;s[u]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(le(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(le(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class mu extends Ji{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new at){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class bx extends mu{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function gu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const $c=new I,of=new gu,af=new gu,cf=new gu;class qo extends Ji{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:($c.subVectors(s[0],s[1]).add(s[0]),l=$c);const f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($c.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$c),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),of.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,x,p),af.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,x,p),cf.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(of.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),af.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),cf.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(of.calc(c),af.calc(c),cf.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jd(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Ex(n,t){const e=1-n;return e*e*t}function wx(n,t){return 2*(1-n)*n*t}function Tx(n,t){return n*n*t}function Ta(n,t,e,i){return Ex(n,t)+wx(n,e)+Tx(n,i)}function Ax(n,t){const e=1-n;return e*e*e*t}function Rx(n,t){const e=1-n;return 3*e*e*n*t}function Cx(n,t){return 3*(1-n)*n*n*t}function Px(n,t){return n*n*n*t}function Aa(n,t,e,i,s){return Ax(n,t)+Rx(n,e)+Cx(n,i)+Px(n,s)}class xu extends Ji{constructor(t=new at,e=new at,i=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new at){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Aa(t,s.x,r.x,o.x,a.x),Aa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Lx extends Ji{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Aa(t,s.x,r.x,o.x,a.x),Aa(t,s.y,r.y,o.y,a.y),Aa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class P1 extends Ji{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ix extends Ji{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class L1 extends Ji{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ta(t,s.x,r.x,o.x),Ta(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class I1 extends Ji{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ta(t,s.x,r.x,o.x),Ta(t,s.y,r.y,o.y),Ta(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class D1 extends Ji{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(jd(a,c.x,l.x,h.x,f.x),jd(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new at().fromArray(s))}return this}}var Al=Object.freeze({__proto__:null,ArcCurve:bx,CatmullRomCurve3:qo,CubicBezierCurve:xu,CubicBezierCurve3:Lx,EllipseCurve:mu,LineCurve:P1,LineCurve3:Ix,QuadraticBezierCurve:L1,QuadraticBezierCurve3:I1,SplineCurve:D1});class Dx extends Ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Al[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Al[s.type]().fromJSON(s))}return this}}class Kd extends Dx{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new P1(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new L1(this.currentPoint.clone(),new at(t,e),new at(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new xu(this.currentPoint.clone(),new at(t,e),new at(i,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new D1(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){const l=new mu(t,e,i,s,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ch extends Kd{constructor(t){super(t),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Kd().fromJSON(s))}return this}}function Ux(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=U1(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Bx(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let d=e;d<s;d+=e){const u=n[d],g=n[d+1];u<a&&(a=u),g<c&&(c=g),u>h&&(h=u),g>f&&(f=g)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return Za(r,o,e,a,c,l,0),o}function U1(n,t,e,i,s){let r;if(s===jx(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Jd(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Jd(o/i|0,n[o],n[o+1],r);return r&&Oo(r,r.next)&&(ja(r),r=r.next),r}function Rr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Oo(e,e.next)||Je(e.prev,e,e.next)===0)){if(ja(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Za(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Wx(n,i,s,r);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?Fx(n,i,s,r):Nx(n)){t.push(c.i,n.i,l.i),ja(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=zx(Rr(n),t),Za(n,t,e,i,s,r,2)):o===2&&Ox(n,t,e,i,s,r):Za(Rr(n),t,e,i,s,r,1);break}}}function Nx(n){const t=n.prev,e=n,i=n.next;if(Je(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),f=Math.min(a,c,l),d=Math.max(s,r,o),u=Math.max(a,c,l);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&_a(s,a,r,c,o,l,g.x,g.y)&&Je(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Fx(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Je(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,d=o.y,u=Math.min(a,c,l),g=Math.min(h,f,d),x=Math.max(a,c,l),p=Math.max(h,f,d),m=L0(u,g,t,e,i),M=L0(x,p,t,e,i);let v=n.prevZ,_=n.nextZ;for(;v&&v.z>=m&&_&&_.z<=M;){if(v.x>=u&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&_a(a,h,c,f,l,d,v.x,v.y)&&Je(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=u&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&_a(a,h,c,f,l,d,_.x,_.y)&&Je(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=m;){if(v.x>=u&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&_a(a,h,c,f,l,d,v.x,v.y)&&Je(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=u&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&_a(a,h,c,f,l,d,_.x,_.y)&&Je(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function zx(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Oo(i,s)&&F1(i,e,e.next,s)&&$a(i,s)&&$a(s,i)&&(t.push(i.i,e.i,s.i),ja(e),ja(e.next),e=n=s),e=e.next}while(e!==n);return Rr(e)}function Ox(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Yx(o,a)){let c=z1(o,a);o=Rr(o,o.next),c=Rr(c,c.next),Za(o,t,e,i,s,r,0),Za(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Bx(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=U1(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(qx(l))}s.sort(kx);for(let r=0;r<s.length;r++)e=Hx(s[r],e);return e}function kx(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Hx(n,t){const e=Vx(n,t);if(!e)return t;const i=z1(e,n);return Rr(i,i.next),Rr(e,e.next)}function Vx(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(Oo(n,e))return e;do{if(Oo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&N1(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){const f=Math.abs(s-e.y)/(i-e.x);$a(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Gx(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Gx(n,t){return Je(n.prev,n,t.prev)<0&&Je(t.next,n,n.next)<0}function Wx(n,t,e,i){let s=n;do s.z===0&&(s.z=L0(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Xx(s)}function Xx(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function L0(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function qx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function N1(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function _a(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&N1(n,t,e,i,s,r,o,a)}function Yx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Zx(n,t)&&($a(n,t)&&$a(t,n)&&$x(n,t)&&(Je(n.prev,n,t.prev)||Je(n,t.prev,t))||Oo(n,t)&&Je(n.prev,n,n.next)>0&&Je(t.prev,t,t.next)>0)}function Je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Oo(n,t){return n.x===t.x&&n.y===t.y}function F1(n,t,e,i){const s=Kc(Je(n,t,e)),r=Kc(Je(n,t,i)),o=Kc(Je(e,i,n)),a=Kc(Je(e,i,t));return!!(s!==r&&o!==a||s===0&&jc(n,e,t)||r===0&&jc(n,i,t)||o===0&&jc(e,n,i)||a===0&&jc(e,t,i))}function jc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Kc(n){return n>0?1:n<0?-1:0}function Zx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&F1(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function $a(n,t){return Je(n.prev,n,n.next)<0?Je(n,t,n.next)>=0&&Je(n,n.prev,t)>=0:Je(n,t,n.prev)<0||Je(n,n.next,t)<0}function $x(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function z1(n,t){const e=I0(n.i,n.x,n.y),i=I0(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Jd(n,t,e,i){const s=I0(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ja(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function I0(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class Kx{static triangulate(t,e,i=2){return Ux(t,e,i)}}class hs{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return hs.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Qd(t),tp(i,t);let o=t.length;e.forEach(Qd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,tp(i,e[c]);const a=Kx.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Qd(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function tp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class _u extends nn{constructor(t=new ch([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Jx;let v,_=!1,y,T,R,C;m&&(v=m.getSpacedPoints(h),_=!0,d=!1,y=m.computeFrenetFrames(h,!1),T=new I,R=new I,C=new I),d||(p=0,u=0,g=0,x=0);const b=a.extractPoints(l);let S=b.shape;const P=b.holes;if(!hs.isClockWise(S)){S=S.reverse();for(let rt=0,tt=P.length;rt<tt;rt++){const Q=P[rt];hs.isClockWise(Q)&&(P[rt]=Q.reverse())}}function z(rt){const Q=10000000000000001e-36;let J=rt[0];for(let _t=1;_t<=rt.length;_t++){const ht=_t%rt.length,vt=rt[ht],ne=vt.x-J.x,Jt=vt.y-J.y,L=ne*ne+Jt*Jt,w=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(J.x),Math.abs(J.y)),V=Q*w*w;if(L<=V){rt.splice(ht,1),_t--;continue}J=vt}}z(S),P.forEach(z);const B=P.length,F=S;for(let rt=0;rt<B;rt++){const tt=P[rt];S=S.concat(tt)}function G(rt,tt,Q){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(tt,Q)}const q=S.length;function W(rt,tt,Q){let J,_t,ht;const vt=rt.x-tt.x,ne=rt.y-tt.y,Jt=Q.x-rt.x,L=Q.y-rt.y,w=vt*vt+ne*ne,V=vt*L-ne*Jt;if(Math.abs(V)>Number.EPSILON){const $=Math.sqrt(w),st=Math.sqrt(Jt*Jt+L*L),j=tt.x-ne/$,kt=tt.y+vt/$,mt=Q.x-L/st,zt=Q.y+Jt/st,Ot=((mt-j)*L-(zt-kt)*Jt)/(vt*L-ne*Jt);J=j+vt*Ot-rt.x,_t=kt+ne*Ot-rt.y;const ft=J*J+_t*_t;if(ft<=2)return new at(J,_t);ht=Math.sqrt(ft/2)}else{let $=!1;vt>Number.EPSILON?Jt>Number.EPSILON&&($=!0):vt<-Number.EPSILON?Jt<-Number.EPSILON&&($=!0):Math.sign(ne)===Math.sign(L)&&($=!0),$?(J=-ne,_t=vt,ht=Math.sqrt(w)):(J=vt,_t=ne,ht=Math.sqrt(w/2))}return new at(J/ht,_t/ht)}const ct=[];for(let rt=0,tt=F.length,Q=tt-1,J=rt+1;rt<tt;rt++,Q++,J++)Q===tt&&(Q=0),J===tt&&(J=0),ct[rt]=W(F[rt],F[Q],F[J]);const xt=[];let Rt,te=ct.concat();for(let rt=0,tt=B;rt<tt;rt++){const Q=P[rt];Rt=[];for(let J=0,_t=Q.length,ht=_t-1,vt=J+1;J<_t;J++,ht++,vt++)ht===_t&&(ht=0),vt===_t&&(vt=0),Rt[J]=W(Q[J],Q[ht],Q[vt]);xt.push(Rt),te=te.concat(Rt)}let ce;if(p===0)ce=hs.triangulateShape(F,P);else{const rt=[],tt=[];for(let Q=0;Q<p;Q++){const J=Q/p,_t=u*Math.cos(J*Math.PI/2),ht=g*Math.sin(J*Math.PI/2)+x;for(let vt=0,ne=F.length;vt<ne;vt++){const Jt=G(F[vt],ct[vt],ht);Gt(Jt.x,Jt.y,-_t),J===0&&rt.push(Jt)}for(let vt=0,ne=B;vt<ne;vt++){const Jt=P[vt];Rt=xt[vt];const L=[];for(let w=0,V=Jt.length;w<V;w++){const $=G(Jt[w],Rt[w],ht);Gt($.x,$.y,-_t),J===0&&L.push($)}J===0&&tt.push(L)}}ce=hs.triangulateShape(rt,tt)}const Ee=ce.length,ge=g+x;for(let rt=0;rt<q;rt++){const tt=d?G(S[rt],te[rt],ge):S[rt];_?(R.copy(y.normals[0]).multiplyScalar(tt.x),T.copy(y.binormals[0]).multiplyScalar(tt.y),C.copy(v[0]).add(R).add(T),Gt(C.x,C.y,C.z)):Gt(tt.x,tt.y,0)}for(let rt=1;rt<=h;rt++)for(let tt=0;tt<q;tt++){const Q=d?G(S[tt],te[tt],ge):S[tt];_?(R.copy(y.normals[rt]).multiplyScalar(Q.x),T.copy(y.binormals[rt]).multiplyScalar(Q.y),C.copy(v[rt]).add(R).add(T),Gt(C.x,C.y,C.z)):Gt(Q.x,Q.y,f/h*rt)}for(let rt=p-1;rt>=0;rt--){const tt=rt/p,Q=u*Math.cos(tt*Math.PI/2),J=g*Math.sin(tt*Math.PI/2)+x;for(let _t=0,ht=F.length;_t<ht;_t++){const vt=G(F[_t],ct[_t],J);Gt(vt.x,vt.y,f+Q)}for(let _t=0,ht=P.length;_t<ht;_t++){const vt=P[_t];Rt=xt[_t];for(let ne=0,Jt=vt.length;ne<Jt;ne++){const L=G(vt[ne],Rt[ne],J);_?Gt(L.x,L.y+v[h-1].y,v[h-1].x+Q):Gt(L.x,L.y,f+Q)}}}K(),ot();function K(){const rt=s.length/3;if(d){let tt=0,Q=q*tt;for(let J=0;J<Ee;J++){const _t=ce[J];Ft(_t[2]+Q,_t[1]+Q,_t[0]+Q)}tt=h+p*2,Q=q*tt;for(let J=0;J<Ee;J++){const _t=ce[J];Ft(_t[0]+Q,_t[1]+Q,_t[2]+Q)}}else{for(let tt=0;tt<Ee;tt++){const Q=ce[tt];Ft(Q[2],Q[1],Q[0])}for(let tt=0;tt<Ee;tt++){const Q=ce[tt];Ft(Q[0]+q*h,Q[1]+q*h,Q[2]+q*h)}}i.addGroup(rt,s.length/3-rt,0)}function ot(){const rt=s.length/3;let tt=0;It(F,tt),tt+=F.length;for(let Q=0,J=P.length;Q<J;Q++){const _t=P[Q];It(_t,tt),tt+=_t.length}i.addGroup(rt,s.length/3-rt,1)}function It(rt,tt){let Q=rt.length;for(;--Q>=0;){const J=Q;let _t=Q-1;_t<0&&(_t=rt.length-1);for(let ht=0,vt=h+p*2;ht<vt;ht++){const ne=q*ht,Jt=q*(ht+1),L=tt+J+ne,w=tt+_t+ne,V=tt+_t+Jt,$=tt+J+Jt;ue(L,w,V,$)}}}function Gt(rt,tt,Q){c.push(rt),c.push(tt),c.push(Q)}function Ft(rt,tt,Q){ze(rt),ze(tt),ze(Q);const J=s.length/3,_t=M.generateTopUV(i,s,J-3,J-2,J-1);U(_t[0]),U(_t[1]),U(_t[2])}function ue(rt,tt,Q,J){ze(rt),ze(tt),ze(J),ze(tt),ze(Q),ze(J);const _t=s.length/3,ht=M.generateSideWallUV(i,s,_t-6,_t-3,_t-2,_t-1);U(ht[0]),U(ht[1]),U(ht[3]),U(ht[1]),U(ht[2]),U(ht[3])}function ze(rt){s.push(c[rt*3+0]),s.push(c[rt*3+1]),s.push(c[rt*3+2])}function U(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Qx(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Al[s.type]().fromJSON(s)),new _u(i,t.options)}}const Jx={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new at(r,o),new at(a,c),new at(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[s*3],u=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new at(o,1-c),new at(l,1-f),new at(d,1-g),new at(x,1-m)]:[new at(a,1-c),new at(h,1-f),new at(u,1-g),new at(p,1-m)]}};function Qx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class fc extends ah{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fc(t.radius,t.detail)}}class $n extends nn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,u=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const M=m*d-o;for(let v=0;v<l;v++){const _=v*f-r;g.push(_,-M,0),x.push(0,0,1),p.push(v/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const v=M+l*m,_=M+l*(m+1),y=M+1+l*(m+1),T=M+1+l*m;u.push(v,_,T),u.push(_,y,T)}this.setIndex(u),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.width,t.height,t.widthSegments,t.heightSegments)}}class vu extends nn{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let f=t;const d=(e-t)/s,u=new I,g=new at;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){const m=r+p/i*o;u.x=f*Math.cos(m),u.y=f*Math.sin(m),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}f+=d}for(let x=0;x<s;x++){const p=x*(i+1);for(let m=0;m<i;m++){const M=m+p,v=M,_=M+i+1,y=M+i+2,T=M+1;a.push(v,_,T),a.push(_,y,T)}}this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Mu extends nn{constructor(t=new ch([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(o,2));function l(h){const f=s.length/3,d=h.extractPoints(e);let u=d.shape;const g=d.holes;hs.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,m=g.length;p<m;p++){const M=g[p];hs.isClockWise(M)===!0&&(g[p]=M.reverse())}const x=hs.triangulateShape(u,g);for(let p=0,m=g.length;p<m;p++){const M=g[p];u=u.concat(M)}for(let p=0,m=u.length;p<m;p++){const M=u[p];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let p=0,m=x.length;p<m;p++){const M=x[p],v=M[0]+f,_=M[1]+f,y=M[2]+f;i.push(v,_,y),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return t_(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new Mu(i,t.curveSegments)}}function t_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class jn extends nn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],f=new I,d=new I,u=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){const M=[],v=m/i;let _=0;m===0&&o===0?_=.5/e:m===i&&c===Math.PI&&(_=-.5/e);for(let y=0;y<=e;y++){const T=y/e;f.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),p.push(T+_,1-v),M.push(l++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){const v=h[m][M+1],_=h[m][M],y=h[m+1][M],T=h[m+1][M+1];(m!==0||o>0)&&u.push(v,_,T),(m!==i-1||c<Math.PI)&&u.push(_,y,T)}this.setIndex(u),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pn extends nn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new I,f=new I,d=new I;for(let u=0;u<=i;u++)for(let g=0;g<=s;g++){const x=g/s*r,p=u/i*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=s;g++){const x=(s+1)*u+g-1,p=(s+1)*(u-1)+g-1,m=(s+1)*(u-1)+g,M=(s+1)*u+g;o.push(x,p,M),o.push(p,m,M)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class lh extends nn{constructor(t=new I1(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,c=new I,l=new at;let h=new I;const f=[],d=[],u=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(u,2));function x(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),M(),m()}function p(v){h=t.getPointAt(v/e,h);const _=o.normals[v],y=o.binormals[v];for(let T=0;T<=s;T++){const R=T/s*Math.PI*2,C=Math.sin(R),b=-Math.cos(R);c.x=b*_.x+C*y.x,c.y=b*_.y+C*y.y,c.z=b*_.z+C*y.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){const y=(s+1)*(v-1)+(_-1),T=(s+1)*v+(_-1),R=(s+1)*v+_,C=(s+1)*(v-1)+_;g.push(y,T,C),g.push(T,R,C)}}function M(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)l.x=v/e,l.y=_/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new lh(new Al[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Qe extends Qs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cu,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class O1 extends Qe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class e_ extends Qs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cu,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class n_ extends Qs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_g,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class i_ extends Qs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const lf={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class s_{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){const u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const r_=new s_;class yu{constructor(t){this.manager=t!==void 0?t:r_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}yu.DEFAULT_MATERIAL_NAME="__DEFAULT";const co=new WeakMap;class o_ extends yu{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=lf.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=co.get(o);f===void 0&&(f=[],co.set(o,f)),f.push({onLoad:e,onError:s})}return o}const a=qa("img");function c(){h(),e&&e(this);const f=co.get(this)||[];for(let d=0;d<f.length;d++){const u=f[d];u.onLoad&&u.onLoad(this)}co.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),lf.remove(`image:${t}`);const d=co.get(this)||[];for(let u=0;u<d.length;u++){const g=d[u];g.onError&&g.onError(f)}co.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),lf.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class B1 extends yu{constructor(t){super(t)}load(t,e,i,s){const r=new En,o=new o_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Su extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class uc extends Su{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const hf=new me,ep=new I,np=new I;class k1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=qi,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oh,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;ep.setFromMatrixPosition(t.matrixWorld),e.position.copy(ep),np.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(np),e.updateMatrixWorld(),hf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hf,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(hf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ip=new me,la=new I,ff=new I;class a_ extends k1{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),la.setFromMatrixPosition(t.matrixWorld),i.position.copy(la),ff.copy(i.position),ff.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ff),i.updateMatrixWorld(),s.makeTranslation(-la.x,-la.y,-la.z),ip.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ip,i.coordinateSystem,i.reversedDepth)}}class H1 extends Su{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new a_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class dc extends S1{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class c_ extends k1{constructor(){super(new dc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cr extends Su{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new c_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class l_ extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const sp=new me;class h_{constructor(t,e,i=0,s=1/0){this.ray=new fu(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new uu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sp),this}intersectObject(t,e=!0,i=[]){return D0(t,this,i,e),i.sort(rp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)D0(t[s],this,i,e);return i.sort(rp),i}}function rp(n,t){return n.distance-t.distance}function D0(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)D0(r[o],t,e,!0)}}function op(n,t,e,i){const s=f_(i);switch(e){case u1:return n*t;case rh:return n*t/s.components*s.byteLength;case ru:return n*t/s.components*s.byteLength;case p1:return n*t*2/s.components*s.byteLength;case ou:return n*t*2/s.components*s.byteLength;case d1:return n*t*3/s.components*s.byteLength;case Ti:return n*t*4/s.components*s.byteLength;case au:return n*t*4/s.components*s.byteLength;case ll:case hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fl:case ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case n0:case s0:return Math.max(n,16)*Math.max(t,8)/4;case e0:case i0:return Math.max(n,8)*Math.max(t,8)/2;case r0:case o0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case a0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case c0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case l0:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case h0:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case f0:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case u0:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case d0:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case p0:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case m0:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case g0:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case x0:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case _0:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case v0:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case M0:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case y0:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case S0:case b0:case E0:return Math.ceil(n/4)*Math.ceil(t/4)*16;case w0:case T0:return Math.ceil(n/4)*Math.ceil(t/4)*8;case A0:case R0:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function f_(n){switch(n){case qi:case c1:return{byteLength:1,components:1};case Ha:case l1:case cc:return{byteLength:2,components:1};case iu:case su:return{byteLength:2,components:4};case Ar:case nu:case Vi:return{byteLength:4,components:1};case h1:case f1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tu);function V1(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function u_(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){const g=f[d],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){const x=f[u];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var d_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p_=`#ifdef USE_ALPHAHASH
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
#endif`,m_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,__=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v_=`#ifdef USE_AOMAP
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
#endif`,M_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y_=`#ifdef USE_BATCHING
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
#endif`,S_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T_=`#ifdef USE_IRIDESCENCE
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
#endif`,A_=`#ifdef USE_BUMPMAP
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
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,D_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,U_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,N_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,F_=`#define PI 3.141592653589793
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
} // validated`,z_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,O_=`vec3 transformedNormal = objectNormal;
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
#endif`,B_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G_="gl_FragColor = linearToOutputTexel( gl_FragColor );",W_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X_=`#ifdef USE_ENVMAP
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
#endif`,q_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Y_=`#ifdef USE_ENVMAP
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
#endif`,Z_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$_=`#ifdef USE_ENVMAP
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
#endif`,j_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t3=`#ifdef USE_GRADIENTMAP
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
}`,e3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s3=`uniform bool receiveShadow;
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
#endif`,r3=`#ifdef USE_ENVMAP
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
#endif`,o3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h3=`PhysicalMaterial material;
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
#endif`,f3=`struct PhysicalMaterial {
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
}`,u3=`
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
#endif`,d3=`#if defined( RE_IndirectDiffuse )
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
#endif`,p3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S3=`#if defined( USE_POINTS_UV )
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
#endif`,b3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R3=`#ifdef USE_MORPHTARGETS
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
#endif`,C3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N3=`#ifdef USE_NORMALMAP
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
#endif`,F3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K3=`float getShadowMask() {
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
}`,J3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q3=`#ifdef USE_SKINNING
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
#endif`,tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ev=`#ifdef USE_SKINNING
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
#endif`,nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ov=`#ifdef USE_TRANSMISSION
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
#endif`,av=`#ifdef USE_TRANSMISSION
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const uv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dv=`uniform sampler2D t2D;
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`#include <common>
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
}`,vv=`#if DEPTH_PACKING == 3200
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
}`,Mv=`#define DISTANCE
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
}`,yv=`#define DISTANCE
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`uniform float scale;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Tv=`#include <common>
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
}`,Av=`uniform vec3 diffuse;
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
}`,Rv=`#define LAMBERT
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
}`,Cv=`#define LAMBERT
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
}`,Pv=`#define MATCAP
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
}`,Lv=`#define MATCAP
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
}`,Iv=`#define NORMAL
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
}`,Dv=`#define NORMAL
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
}`,Uv=`#define PHONG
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
}`,Nv=`#define PHONG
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
}`,Fv=`#define STANDARD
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
}`,zv=`#define STANDARD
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
}`,Ov=`#define TOON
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
}`,Bv=`#define TOON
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
}`,kv=`uniform float size;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Vv=`#include <common>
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
}`,Gv=`uniform vec3 color;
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
}`,Wv=`uniform float rotation;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:d_,alphahash_pars_fragment:p_,alphamap_fragment:m_,alphamap_pars_fragment:g_,alphatest_fragment:x_,alphatest_pars_fragment:__,aomap_fragment:v_,aomap_pars_fragment:M_,batching_pars_vertex:y_,batching_vertex:S_,begin_vertex:b_,beginnormal_vertex:E_,bsdfs:w_,iridescence_fragment:T_,bumpmap_pars_fragment:A_,clipping_planes_fragment:R_,clipping_planes_pars_fragment:C_,clipping_planes_pars_vertex:P_,clipping_planes_vertex:L_,color_fragment:I_,color_pars_fragment:D_,color_pars_vertex:U_,color_vertex:N_,common:F_,cube_uv_reflection_fragment:z_,defaultnormal_vertex:O_,displacementmap_pars_vertex:B_,displacementmap_vertex:k_,emissivemap_fragment:H_,emissivemap_pars_fragment:V_,colorspace_fragment:G_,colorspace_pars_fragment:W_,envmap_fragment:X_,envmap_common_pars_fragment:q_,envmap_pars_fragment:Y_,envmap_pars_vertex:Z_,envmap_physical_pars_fragment:r3,envmap_vertex:$_,fog_vertex:j_,fog_pars_vertex:K_,fog_fragment:J_,fog_pars_fragment:Q_,gradientmap_pars_fragment:t3,lightmap_pars_fragment:e3,lights_lambert_fragment:n3,lights_lambert_pars_fragment:i3,lights_pars_begin:s3,lights_toon_fragment:o3,lights_toon_pars_fragment:a3,lights_phong_fragment:c3,lights_phong_pars_fragment:l3,lights_physical_fragment:h3,lights_physical_pars_fragment:f3,lights_fragment_begin:u3,lights_fragment_maps:d3,lights_fragment_end:p3,logdepthbuf_fragment:m3,logdepthbuf_pars_fragment:g3,logdepthbuf_pars_vertex:x3,logdepthbuf_vertex:_3,map_fragment:v3,map_pars_fragment:M3,map_particle_fragment:y3,map_particle_pars_fragment:S3,metalnessmap_fragment:b3,metalnessmap_pars_fragment:E3,morphinstance_vertex:w3,morphcolor_vertex:T3,morphnormal_vertex:A3,morphtarget_pars_vertex:R3,morphtarget_vertex:C3,normal_fragment_begin:P3,normal_fragment_maps:L3,normal_pars_fragment:I3,normal_pars_vertex:D3,normal_vertex:U3,normalmap_pars_fragment:N3,clearcoat_normal_fragment_begin:F3,clearcoat_normal_fragment_maps:z3,clearcoat_pars_fragment:O3,iridescence_pars_fragment:B3,opaque_fragment:k3,packing:H3,premultiplied_alpha_fragment:V3,project_vertex:G3,dithering_fragment:W3,dithering_pars_fragment:X3,roughnessmap_fragment:q3,roughnessmap_pars_fragment:Y3,shadowmap_pars_fragment:Z3,shadowmap_pars_vertex:$3,shadowmap_vertex:j3,shadowmask_pars_fragment:K3,skinbase_vertex:J3,skinning_pars_vertex:Q3,skinning_vertex:tv,skinnormal_vertex:ev,specularmap_fragment:nv,specularmap_pars_fragment:iv,tonemapping_fragment:sv,tonemapping_pars_fragment:rv,transmission_fragment:ov,transmission_pars_fragment:av,uv_pars_fragment:cv,uv_pars_vertex:lv,uv_vertex:hv,worldpos_vertex:fv,background_vert:uv,background_frag:dv,backgroundCube_vert:pv,backgroundCube_frag:mv,cube_vert:gv,cube_frag:xv,depth_vert:_v,depth_frag:vv,distanceRGBA_vert:Mv,distanceRGBA_frag:yv,equirect_vert:Sv,equirect_frag:bv,linedashed_vert:Ev,linedashed_frag:wv,meshbasic_vert:Tv,meshbasic_frag:Av,meshlambert_vert:Rv,meshlambert_frag:Cv,meshmatcap_vert:Pv,meshmatcap_frag:Lv,meshnormal_vert:Iv,meshnormal_frag:Dv,meshphong_vert:Uv,meshphong_frag:Nv,meshphysical_vert:Fv,meshphysical_frag:zv,meshtoon_vert:Ov,meshtoon_frag:Bv,points_vert:kv,points_frag:Hv,shadow_vert:Vv,shadow_frag:Gv,sprite_vert:Wv,sprite_frag:Xv},wt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},ki={basic:{uniforms:Nn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Nn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Nn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Nn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Nn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Nn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Nn([wt.points,wt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Nn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Nn([wt.common,wt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Nn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Nn([wt.sprite,wt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:Nn([wt.common,wt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:Nn([wt.lights,wt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};ki.physical={uniforms:Nn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const Jc={r:0,b:0,g:0},ar=new Pi,qv=new me;function Yv(n,t,e,i,s,r,o){const a=new Vt(0);let c=r===!0?0:1,l,h,f=null,d=0,u=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1;const y=g(v);y===null?m(a,c):y&&y.isColor&&(m(y,1),_=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(v,_){const y=g(_);y&&(y.isCubeTexture||y.mapping===sh)?(h===void 0&&(h=new he(new Ki(1,1,1),new vs({name:"BackgroundCubeMaterial",uniforms:zo(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ar.copy(_.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qv.makeRotationFromEuler(ar)),h.material.toneMapped=ve.getTransfer(y.colorSpace)!==Pe,(f!==y||d!==y.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=y,d=y.version,u=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new he(new $n(2,2),new vs({name:"BackgroundMaterial",uniforms:zo(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ve.getTransfer(y.colorSpace)!==Pe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,_){v.getRGB(Jc,y1(n)),i.buffers.color.setClear(Jc.r,Jc.g,Jc.b,_,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:x,addToRenderList:p,dispose:M}}function Zv(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(S,P,N,z,B){let F=!1;const G=f(z,N,P);r!==G&&(r=G,l(r.object)),F=u(S,z,N,B),F&&g(S,z,N,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(S,P,N,z),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,P,N){const z=N.wireframe===!0;let B=i[S.id];B===void 0&&(B={},i[S.id]=B);let F=B[P.id];F===void 0&&(F={},B[P.id]=F);let G=F[z];return G===void 0&&(G=d(c()),F[z]=G),G}function d(S){const P=[],N=[],z=[];for(let B=0;B<e;B++)P[B]=0,N[B]=0,z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:z,object:S,attributes:{},index:null}}function u(S,P,N,z){const B=r.attributes,F=P.attributes;let G=0;const q=N.getAttributes();for(const W in q)if(q[W].location>=0){const xt=B[W];let Rt=F[W];if(Rt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Rt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Rt=S.instanceColor)),xt===void 0||xt.attribute!==Rt||Rt&&xt.data!==Rt.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function g(S,P,N,z){const B={},F=P.attributes;let G=0;const q=N.getAttributes();for(const W in q)if(q[W].location>=0){let xt=F[W];xt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(xt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(xt=S.instanceColor));const Rt={};Rt.attribute=xt,xt&&xt.data&&(Rt.data=xt.data),B[W]=Rt,G++}r.attributes=B,r.attributesNum=G,r.index=z}function x(){const S=r.newAttributes;for(let P=0,N=S.length;P<N;P++)S[P]=0}function p(S){m(S,0)}function m(S,P){const N=r.newAttributes,z=r.enabledAttributes,B=r.attributeDivisors;N[S]=1,z[S]===0&&(n.enableVertexAttribArray(S),z[S]=1),B[S]!==P&&(n.vertexAttribDivisor(S,P),B[S]=P)}function M(){const S=r.newAttributes,P=r.enabledAttributes;for(let N=0,z=P.length;N<z;N++)P[N]!==S[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function v(S,P,N,z,B,F,G){G===!0?n.vertexAttribIPointer(S,P,N,B,F):n.vertexAttribPointer(S,P,N,z,B,F)}function _(S,P,N,z){x();const B=z.attributes,F=N.getAttributes(),G=P.defaultAttributeValues;for(const q in F){const W=F[q];if(W.location>=0){let ct=B[q];if(ct===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(ct=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(ct=S.instanceColor)),ct!==void 0){const xt=ct.normalized,Rt=ct.itemSize,te=t.get(ct);if(te===void 0)continue;const ce=te.buffer,Ee=te.type,ge=te.bytesPerElement,K=Ee===n.INT||Ee===n.UNSIGNED_INT||ct.gpuType===nu;if(ct.isInterleavedBufferAttribute){const ot=ct.data,It=ot.stride,Gt=ct.offset;if(ot.isInstancedInterleavedBuffer){for(let Ft=0;Ft<W.locationSize;Ft++)m(W.location+Ft,ot.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ft=0;Ft<W.locationSize;Ft++)p(W.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let Ft=0;Ft<W.locationSize;Ft++)v(W.location+Ft,Rt/W.locationSize,Ee,xt,It*ge,(Gt+Rt/W.locationSize*Ft)*ge,K)}else{if(ct.isInstancedBufferAttribute){for(let ot=0;ot<W.locationSize;ot++)m(W.location+ot,ct.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ot=0;ot<W.locationSize;ot++)p(W.location+ot);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let ot=0;ot<W.locationSize;ot++)v(W.location+ot,Rt/W.locationSize,Ee,xt,Rt*ge,Rt/W.locationSize*ot*ge,K)}}else if(G!==void 0){const xt=G[q];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(W.location,xt);break;case 3:n.vertexAttrib3fv(W.location,xt);break;case 4:n.vertexAttrib4fv(W.location,xt);break;default:n.vertexAttrib1fv(W.location,xt)}}}}M()}function y(){C();for(const S in i){const P=i[S];for(const N in P){const z=P[N];for(const B in z)h(z[B].object),delete z[B];delete P[N]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const N in P){const z=P[N];for(const B in z)h(z[B].object),delete z[B];delete P[N]}delete i[S.id]}function R(S){for(const P in i){const N=i[P];if(N[S.id]===void 0)continue;const z=N[S.id];for(const B in z)h(z[B].object),delete z[B];delete N[S.id]}}function C(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:y,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function $v(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,i,1)}function c(l,h,f,d){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function jv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Ti&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const C=R===cc&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==qi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Vi&&!C)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:y,maxSamples:T}}function Kv(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new ur,a=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){const g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const M=r?0:i,v=M*4;let _=m.clippingState||null;c.value=_,_=h(g,d,v,u);for(let y=0;y!==v;++y)_[y]=e[y];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,g){const x=f!==null?f.length:0;let p=null;if(x!==0){if(p=c.value,g!==!0||p===null){const m=u+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,_=u;v!==x;++v,_+=4)o.copy(f[v]).applyMatrix4(M,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Jv(n){let t=new WeakMap;function e(o,a){return a===bl?o.mapping=Uo:a===Qf&&(o.mapping=No),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===bl||a===Qf)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new px(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const _o=4,ap=[.125,.215,.35,.446,.526,.582],mr=20,uf=new dc,cp=new Vt;let df=null,pf=0,mf=0,gf=!1;const dr=(1+Math.sqrt(5))/2,lo=1/dr,lp=[new I(-dr,lo,0),new I(dr,lo,0),new I(-lo,0,dr),new I(lo,0,dr),new I(0,dr,-lo),new I(0,dr,lo),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Qv=new I;class hp{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=Qv}=r;df=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=up(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(df,pf,mf),this._renderer.xr.enabled=gf,t.scissorTest=!1,Qc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Uo||t.mapping===No?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),df=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:cc,format:Ti,colorSpace:Fo,depthBuffer:!1},s=fp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fp(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tM(r)),this._blurMaterial=eM(r,t,e)}return s}_compileMaterial(t){const e=new he(this._lodPlanes[0],t);this._renderer.compile(e,uf)}_sceneToCubeUV(t,e,i,s,r){const c=new Wn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(cp),f.toneMapping=Bs,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const x=new xn({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1}),p=new he(new Ki,x);let m=!1;const M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,m=!0):(x.color.copy(cp),m=!0);for(let v=0;v<6;v++){const _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));const y=this._cubeSize;Qc(s,_*y,v>2?y:0,y,y),f.setRenderTarget(s),m&&f.render(p,c),f.render(t,c)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Uo||t.mapping===No;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=up());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new he(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Qc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,uf)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=lp[(s-r-1)%lp.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new he(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*mr-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):mr;p>mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${mr}`);const m=[];let M=0;for(let R=0;R<mr;++R){const C=R/x,b=Math.exp(-C*C/2);m.push(b),R===0?M+=b:R<p&&(M+=2*b)}for(let R=0;R<m.length;R++)m[R]=m[R]/M;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;const _=this._sizeLods[s],y=3*_*(s>v-_o?s-v+_o:0),T=4*(this._cubeSize-_);Qc(e,y,T,3*_,2*_),c.setRenderTarget(e),c.render(f,uf)}}function tM(n){const t=[],e=[],i=[];let s=n;const r=n-_o+1+ap.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-_o?c=ap[o-n+_o-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,p=2,m=1,M=new Float32Array(x*g*u),v=new Float32Array(p*g*u),_=new Float32Array(m*g*u);for(let T=0;T<u;T++){const R=T%3*2/3-1,C=T>2?0:-1,b=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];M.set(b,x*g*T),v.set(d,p*g*T);const S=[T,T,T,T,T,T];_.set(S,m*g*T)}const y=new nn;y.setAttribute("position",new Cn(M,x)),y.setAttribute("uv",new Cn(v,p)),y.setAttribute("faceIndex",new Cn(_,m)),t.push(y),s>_o&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function fp(n,t,e){const i=new _s(n,t,e);return i.texture.mapping=sh,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function eM(n,t,e){const i=new Float32Array(mr),s=new I(0,1,0);return new vs({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bu(),fragmentShader:`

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
		`,blending:Os,depthTest:!1,depthWrite:!1})}function up(){return new vs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bu(),fragmentShader:`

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
		`,blending:Os,depthTest:!1,depthWrite:!1})}function dp(){return new vs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Os,depthTest:!1,depthWrite:!1})}function bu(){return`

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
	`}function nM(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===bl||c===Qf,h=c===Uo||c===No;if(l||h){let f=t.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new hp(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new hp(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function iM(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ya("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function sM(n,t,e,i){const s={},r=new WeakMap;function o(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){const d=f.attributes;for(const u in d)t.update(d[u],n.ARRAY_BUFFER)}function l(f){const d=[],u=f.index,g=f.attributes.position;let x=0;if(u!==null){const M=u.array;x=u.version;for(let v=0,_=M.length;v<_;v+=3){const y=M[v+0],T=M[v+1],R=M[v+2];d.push(y,T,T,R,R,y)}}else if(g!==void 0){const M=g.array;x=g.version;for(let v=0,_=M.length/3-1;v<_;v+=3){const y=v+0,T=v+1,R=v+2;d.push(y,T,T,R,R,y)}}else return;const p=new(g1(d)?M1:v1)(d,1);p.version=x;const m=r.get(f);m&&t.remove(m),r.set(f,p)}function h(f){const d=r.get(f);if(d){const u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function rM(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*o),e.update(u,i,1)}function l(d,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,d*o,g),e.update(u,i,g))}function h(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=u[m];e.update(p,i,1)}function f(d,u,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/o,u[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(i,u,0,r,d,0,x,0,g);let m=0;for(let M=0;M<g;M++)m+=u[M]*x[M];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function oM(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function aM(n,t,e){const i=new WeakMap,s=new Te;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let S=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var u=S;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),p===!0&&(_=3);let y=a.attributes.position.count*_,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const R=new Float32Array(y*T*4*f),C=new x1(R,y,T,f);C.type=Vi,C.needsUpdate=!0;const b=_*4;for(let P=0;P<f;P++){const N=m[P],z=M[P],B=v[P],F=y*T*4*P;for(let G=0;G<N.count;G++){const q=G*b;g===!0&&(s.fromBufferAttribute(N,G),R[F+q+0]=s.x,R[F+q+1]=s.y,R[F+q+2]=s.z,R[F+q+3]=0),x===!0&&(s.fromBufferAttribute(z,G),R[F+q+4]=s.x,R[F+q+5]=s.y,R[F+q+6]=s.z,R[F+q+7]=0),p===!0&&(s.fromBufferAttribute(B,G),R[F+q+8]=s.x,R[F+q+9]=s.y,R[F+q+10]=s.z,R[F+q+11]=B.itemSize===4?s.w:1)}}d={count:f,texture:C,size:new at(y,T)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function cM(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const G1=new En,pp=new R1(1,1),W1=new x1,X1=new Kg,q1=new b1,mp=[],gp=[],xp=new Float32Array(16),_p=new Float32Array(9),vp=new Float32Array(4);function Yo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=mp[s];if(r===void 0&&(r=new Float32Array(s),mp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function gn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function hh(n,t){let e=gp[t];e===void 0&&(e=new Int32Array(t),gp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function lM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function hM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2fv(this.addr,t),gn(e,t)}}function fM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;n.uniform3fv(this.addr,t),gn(e,t)}}function uM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4fv(this.addr,t),gn(e,t)}}function dM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;vp.set(i),n.uniformMatrix2fv(this.addr,!1,vp),gn(e,i)}}function pM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;_p.set(i),n.uniformMatrix3fv(this.addr,!1,_p),gn(e,i)}}function mM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;xp.set(i),n.uniformMatrix4fv(this.addr,!1,xp),gn(e,i)}}function gM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function xM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2iv(this.addr,t),gn(e,t)}}function _M(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3iv(this.addr,t),gn(e,t)}}function vM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4iv(this.addr,t),gn(e,t)}}function MM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function yM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2uiv(this.addr,t),gn(e,t)}}function SM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3uiv(this.addr,t),gn(e,t)}}function bM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4uiv(this.addr,t),gn(e,t)}}function EM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(pp.compareFunction=m1,r=pp):r=G1,e.setTexture2D(t||r,s)}function wM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||X1,s)}function TM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||q1,s)}function AM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||W1,s)}function RM(n){switch(n){case 5126:return lM;case 35664:return hM;case 35665:return fM;case 35666:return uM;case 35674:return dM;case 35675:return pM;case 35676:return mM;case 5124:case 35670:return gM;case 35667:case 35671:return xM;case 35668:case 35672:return _M;case 35669:case 35673:return vM;case 5125:return MM;case 36294:return yM;case 36295:return SM;case 36296:return bM;case 35678:case 36198:case 36298:case 36306:case 35682:return EM;case 35679:case 36299:case 36307:return wM;case 35680:case 36300:case 36308:case 36293:return TM;case 36289:case 36303:case 36311:case 36292:return AM}}function CM(n,t){n.uniform1fv(this.addr,t)}function PM(n,t){const e=Yo(t,this.size,2);n.uniform2fv(this.addr,e)}function LM(n,t){const e=Yo(t,this.size,3);n.uniform3fv(this.addr,e)}function IM(n,t){const e=Yo(t,this.size,4);n.uniform4fv(this.addr,e)}function DM(n,t){const e=Yo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function UM(n,t){const e=Yo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function NM(n,t){const e=Yo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function FM(n,t){n.uniform1iv(this.addr,t)}function zM(n,t){n.uniform2iv(this.addr,t)}function OM(n,t){n.uniform3iv(this.addr,t)}function BM(n,t){n.uniform4iv(this.addr,t)}function kM(n,t){n.uniform1uiv(this.addr,t)}function HM(n,t){n.uniform2uiv(this.addr,t)}function VM(n,t){n.uniform3uiv(this.addr,t)}function GM(n,t){n.uniform4uiv(this.addr,t)}function WM(n,t,e){const i=this.cache,s=t.length,r=hh(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||G1,r[o])}function XM(n,t,e){const i=this.cache,s=t.length,r=hh(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||X1,r[o])}function qM(n,t,e){const i=this.cache,s=t.length,r=hh(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||q1,r[o])}function YM(n,t,e){const i=this.cache,s=t.length,r=hh(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||W1,r[o])}function ZM(n){switch(n){case 5126:return CM;case 35664:return PM;case 35665:return LM;case 35666:return IM;case 35674:return DM;case 35675:return UM;case 35676:return NM;case 5124:case 35670:return FM;case 35667:case 35671:return zM;case 35668:case 35672:return OM;case 35669:case 35673:return BM;case 5125:return kM;case 36294:return HM;case 36295:return VM;case 36296:return GM;case 35678:case 36198:case 36298:case 36306:case 35682:return WM;case 35679:case 36299:case 36307:return XM;case 35680:case 36300:case 36308:case 36293:return qM;case 36289:case 36303:case 36311:case 36292:return YM}}class $M{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=RM(e.type)}}class jM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ZM(e.type)}}class KM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const xf=/(\w+)(\])?(\[|\.)?/g;function Mp(n,t){n.seq.push(t),n.map[t.id]=t}function JM(n,t,e){const i=n.name,s=i.length;for(xf.lastIndex=0;;){const r=xf.exec(i),o=xf.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Mp(e,l===void 0?new $M(a,n,t):new jM(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new KM(a),Mp(e,f)),e=f}}}class dl{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);JM(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function yp(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const QM=37297;let ty=0;function ey(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Sp=new oe;function ny(n){ve._getMatrix(Sp,ve.workingColorSpace,n);const t=`mat3( ${Sp.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(n)){case El:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function bp(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ey(n.getShaderSource(t),a)}else return r}function iy(n,t){const e=ny(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function sy(n,t){let e;switch(t){case lg:e="Linear";break;case hg:e="Reinhard";break;case fg:e="Cineon";break;case ug:e="ACESFilmic";break;case pg:e="AgX";break;case mg:e="Neutral";break;case dg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const tl=new I;function ry(){ve.getLuminanceCoefficients(tl);const n=tl.x.toFixed(4),t=tl.y.toFixed(4),e=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function ay(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function cy(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function va(n){return n!==""}function Ep(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ly=/^[ \t]*#include +<([\w\d./]+)>/gm;function U0(n){return n.replace(ly,fy)}const hy=new Map;function fy(n,t){let e=ae[t];if(e===void 0){const i=hy.get(t);if(i!==void 0)e=ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return U0(e)}const uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tp(n){return n.replace(uy,dy)}function dy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ap(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function py(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===r1?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===o1?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===rs&&(t="SHADOWMAP_TYPE_VSM"),t}function my(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Uo:case No:t="ENVMAP_TYPE_CUBE";break;case sh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gy(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===No&&(t="ENVMAP_MODE_REFRACTION"),t}function xy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case eu:t="ENVMAP_BLENDING_MULTIPLY";break;case ag:t="ENVMAP_BLENDING_MIX";break;case cg:t="ENVMAP_BLENDING_ADD";break}return t}function _y(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function vy(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=py(e),l=my(e),h=gy(e),f=xy(e),d=_y(e),u=oy(e),g=ay(r),x=s.createProgram();let p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(va).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(va).join(`
`),m.length>0&&(m+=`
`)):(p=[Ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),m=[Ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bs?"#define TONE_MAPPING":"",e.toneMapping!==Bs?ae.tonemapping_pars_fragment:"",e.toneMapping!==Bs?sy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,iy("linearToOutputTexel",e.outputColorSpace),ry(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(va).join(`
`)),o=U0(o),o=Ep(o,e),o=wp(o,e),a=U0(a),a=Ep(a,e),a=wp(a,e),o=Tp(o),a=Tp(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=M+p+o,_=M+m+a,y=yp(s,s.VERTEX_SHADER,v),T=yp(s,s.FRAGMENT_SHADER,_);s.attachShader(x,y),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(P){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(y)||"",B=s.getShaderInfoLog(T)||"",F=N.trim(),G=z.trim(),q=B.trim();let W=!0,ct=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,y,T);else{const xt=bp(s,y,"vertex"),Rt=bp(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+xt+`
`+Rt)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(G===""||q==="")&&(ct=!1);ct&&(P.diagnostics={runnable:W,programLog:F,vertexShader:{log:G,prefix:p},fragmentShader:{log:q,prefix:m}})}s.deleteShader(y),s.deleteShader(T),C=new dl(s,x),b=cy(s,x)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,QM)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ty++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=T,this}let My=0;class yy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Sy(t),e.set(t,i)),i}}class Sy{constructor(t){this.id=My++,this.code=t,this.usedTimes=0}}function by(n,t,e,i,s,r,o){const a=new uu,c=new yy,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let u=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,S,P,N,z){const B=N.fog,F=z.geometry,G=b.isMeshStandardMaterial?N.environment:null,q=(b.isMeshStandardMaterial?e:t).get(b.envMap||G),W=q&&q.mapping===sh?q.image.height:null,ct=g[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));const xt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Rt=xt!==void 0?xt.length:0;let te=0;F.morphAttributes.position!==void 0&&(te=1),F.morphAttributes.normal!==void 0&&(te=2),F.morphAttributes.color!==void 0&&(te=3);let ce,Ee,ge,K;if(ct){const ye=ki[ct];ce=ye.vertexShader,Ee=ye.fragmentShader}else ce=b.vertexShader,Ee=b.fragmentShader,c.update(b),ge=c.getVertexShaderID(b),K=c.getFragmentShaderID(b);const ot=n.getRenderTarget(),It=n.state.buffers.depth.getReversed(),Gt=z.isInstancedMesh===!0,Ft=z.isBatchedMesh===!0,ue=!!b.map,ze=!!b.matcap,U=!!q,rt=!!b.aoMap,tt=!!b.lightMap,Q=!!b.bumpMap,J=!!b.normalMap,_t=!!b.displacementMap,ht=!!b.emissiveMap,vt=!!b.metalnessMap,ne=!!b.roughnessMap,Jt=b.anisotropy>0,L=b.clearcoat>0,w=b.dispersion>0,V=b.iridescence>0,$=b.sheen>0,st=b.transmission>0,j=Jt&&!!b.anisotropyMap,kt=L&&!!b.clearcoatMap,mt=L&&!!b.clearcoatNormalMap,zt=L&&!!b.clearcoatRoughnessMap,Ot=V&&!!b.iridescenceMap,ft=V&&!!b.iridescenceThicknessMap,Ct=$&&!!b.sheenColorMap,$t=$&&!!b.sheenRoughnessMap,Ht=!!b.specularMap,Tt=!!b.specularColorMap,re=!!b.specularIntensityMap,O=st&&!!b.transmissionMap,pt=st&&!!b.thicknessMap,yt=!!b.gradientMap,Dt=!!b.alphaMap,ut=b.alphaTest>0,et=!!b.alphaHash,Bt=!!b.extensions;let ie=Bs;b.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ie=n.toneMapping);const Oe={shaderID:ct,shaderType:b.type,shaderName:b.name,vertexShader:ce,fragmentShader:Ee,defines:b.defines,customVertexShaderID:ge,customFragmentShaderID:K,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Ft,batchingColor:Ft&&z._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&z.instanceColor!==null,instancingMorph:Gt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?n.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Fo,alphaToCoverage:!!b.alphaToCoverage,map:ue,matcap:ze,envMap:U,envMapMode:U&&q.mapping,envMapCubeUVHeight:W,aoMap:rt,lightMap:tt,bumpMap:Q,normalMap:J,displacementMap:d&&_t,emissiveMap:ht,normalMapObjectSpace:J&&b.normalMapType===Mg,normalMapTangentSpace:J&&b.normalMapType===cu,metalnessMap:vt,roughnessMap:ne,anisotropy:Jt,anisotropyMap:j,clearcoat:L,clearcoatMap:kt,clearcoatNormalMap:mt,clearcoatRoughnessMap:zt,dispersion:w,iridescence:V,iridescenceMap:Ot,iridescenceThicknessMap:ft,sheen:$,sheenColorMap:Ct,sheenRoughnessMap:$t,specularMap:Ht,specularColorMap:Tt,specularIntensityMap:re,transmission:st,transmissionMap:O,thicknessMap:pt,gradientMap:yt,opaque:b.transparent===!1&&b.blending===yo&&b.alphaToCoverage===!1,alphaMap:Dt,alphaTest:ut,alphaHash:et,combine:b.combine,mapUv:ue&&x(b.map.channel),aoMapUv:rt&&x(b.aoMap.channel),lightMapUv:tt&&x(b.lightMap.channel),bumpMapUv:Q&&x(b.bumpMap.channel),normalMapUv:J&&x(b.normalMap.channel),displacementMapUv:_t&&x(b.displacementMap.channel),emissiveMapUv:ht&&x(b.emissiveMap.channel),metalnessMapUv:vt&&x(b.metalnessMap.channel),roughnessMapUv:ne&&x(b.roughnessMap.channel),anisotropyMapUv:j&&x(b.anisotropyMap.channel),clearcoatMapUv:kt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:mt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:$t&&x(b.sheenRoughnessMap.channel),specularMapUv:Ht&&x(b.specularMap.channel),specularColorMapUv:Tt&&x(b.specularColorMap.channel),specularIntensityMapUv:re&&x(b.specularIntensityMap.channel),transmissionMapUv:O&&x(b.transmissionMap.channel),thicknessMapUv:pt&&x(b.thicknessMap.channel),alphaMapUv:Dt&&x(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(J||Jt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!F.attributes.uv&&(ue||Dt),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:It,skinning:z.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:te,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:ue&&b.map.isVideoTexture===!0&&ve.getTransfer(b.map.colorSpace)===Pe,decodeVideoTextureEmissive:ht&&b.emissiveMap.isVideoTexture===!0&&ve.getTransfer(b.emissiveMap.colorSpace)===Pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===zn,flipSided:b.side===Yn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Bt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&b.extensions.multiDraw===!0||Ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function m(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)S.push(P),S.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(M(S,b),v(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function M(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function v(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){const S=g[b.type];let P;if(S){const N=ki[S];P=hx.clone(N.uniforms)}else P=b.uniforms;return P}function y(b,S){let P;for(let N=0,z=h.length;N<z;N++){const B=h[N];if(B.cacheKey===S){P=B,++P.usedTimes;break}}return P===void 0&&(P=new vy(n,S,b,r),h.push(P)),P}function T(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function R(b){c.remove(b)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:y,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:C}}function Ey(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function wy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Rp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Cp(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,d,u,g,x,p){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:p},n[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=u,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=x,m.group=p),t++,m}function a(f,d,u,g,x,p){const m=o(f,d,u,g,x,p);u.transmission>0?i.push(m):u.transparent===!0?s.push(m):e.push(m)}function c(f,d,u,g,x,p){const m=o(f,d,u,g,x,p);u.transmission>0?i.unshift(m):u.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,d){e.length>1&&e.sort(f||wy),i.length>1&&i.sort(d||Rp),s.length>1&&s.sort(d||Rp)}function h(){for(let f=t,d=n.length;f<d;f++){const u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Ty(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Cp,n.set(i,[o])):s>=r.length?(o=new Cp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ay(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Vt};break;case"SpotLight":e={position:new I,direction:new I,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function Ry(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Cy=0;function Py(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ly(n){const t=new Ay,e=Ry(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);const s=new I,r=new me,o=new me;function a(l){let h=0,f=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let u=0,g=0,x=0,p=0,m=0,M=0,v=0,_=0,y=0,T=0,R=0;l.sort(Py);for(let b=0,S=l.length;b<S;b++){const P=l[b],N=P.color,z=P.intensity,B=P.distance,F=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*z,f+=N.g*z,d+=N.b*z;else if(P.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(P.sh.coefficients[G],z);R++}else if(P.isDirectionalLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const q=P.shadow,W=e.get(P);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,i.directionalShadow[u]=W,i.directionalShadowMap[u]=F,i.directionalShadowMatrix[u]=P.shadow.matrix,M++}i.directional[u]=G,u++}else if(P.isSpotLight){const G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(N).multiplyScalar(z),G.distance=B,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[x]=G;const q=P.shadow;if(P.map&&(i.spotLightMap[y]=P.map,y++,q.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[x]=q.matrix,P.castShadow){const W=e.get(P);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=F,_++}x++}else if(P.isRectAreaLight){const G=t.get(P);G.color.copy(N).multiplyScalar(z),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[p]=G,p++}else if(P.isPointLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const q=P.shadow,W=e.get(P);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,W.shadowCameraNear=q.camera.near,W.shadowCameraFar=q.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=P.shadow.matrix,v++}i.point[g]=G,g++}else if(P.isHemisphereLight){const G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(z),G.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[m]=G,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==u||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==M||C.numPointShadows!==v||C.numSpotShadows!==_||C.numSpotMaps!==y||C.numLightProbes!==R)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+y-T,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=R,C.directionalLength=u,C.pointLength=g,C.spotLength=x,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=M,C.numPointShadows=v,C.numSpotShadows=_,C.numSpotMaps=y,C.numLightProbes=R,i.version=Cy++)}function c(l,h){let f=0,d=0,u=0,g=0,x=0;const p=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const v=l[m];if(v.isDirectionalLight){const _=i.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(v.isSpotLight){const _=i.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(v.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const _=i.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:i}}function Pp(n){const t=new Ly(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Iy(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Pp(n),t.set(s,[a])):r>=o.length?(a=new Pp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const Dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uy=`uniform sampler2D shadow_pass;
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
}`;function Ny(n,t,e){let i=new oh;const s=new at,r=new at,o=new Te,a=new n_({depthPacking:vg}),c=new i_,l={},h=e.maxTextureSize,f={[xs]:Yn,[Yn]:xs,[zn]:zn},d=new vs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Dy,fragmentShader:Uy}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const g=new nn;g.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new he(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=r1;let m=this.type;this.render=function(T,R,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const b=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Os),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const z=m!==rs&&this.type===rs,B=m===rs&&this.type!==rs;for(let F=0,G=T.length;F<G;F++){const q=T[F],W=q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ct=W.getFrameExtents();if(s.multiply(ct),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,W.mapSize.y=r.y)),W.map===null||z===!0||B===!0){const Rt=this.type!==rs?{minFilter:si,magFilter:si}:{};W.map!==null&&W.map.dispose(),W.map=new _s(s.x,s.y,Rt),W.map.texture.name=q.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const xt=W.getViewportCount();for(let Rt=0;Rt<xt;Rt++){const te=W.getViewport(Rt);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),N.viewport(o),W.updateMatrices(q,Rt),i=W.getFrustum(),_(R,C,W.camera,q,this.type)}W.isPointLightShadow!==!0&&this.type===rs&&M(W,C),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(b,S,P)};function M(T,R){const C=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new _s(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(R,null,C,d,x,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(R,null,C,u,x,null)}function v(T,R,C,b){let S=null;const P=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)S=P;else if(S=C.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const N=S.uuid,z=R.uuid;let B=l[N];B===void 0&&(B={},l[N]=B);let F=B[z];F===void 0&&(F=S.clone(),B[z]=F,R.addEventListener("dispose",y)),S=F}if(S.visible=R.visible,S.wireframe=R.wireframe,b===rs?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:f[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const N=n.properties.get(S);N.light=C}return S}function _(T,R,C,b,S){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===rs)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const z=t.update(T),B=T.material;if(Array.isArray(B)){const F=z.groups;for(let G=0,q=F.length;G<q;G++){const W=F[G],ct=B[W.materialIndex];if(ct&&ct.visible){const xt=v(T,ct,b,S);T.onBeforeShadow(n,T,R,C,z,xt,W),n.renderBufferDirect(C,null,z,xt,T,W),T.onAfterShadow(n,T,R,C,z,xt,W)}}}else if(B.visible){const F=v(T,B,b,S);T.onBeforeShadow(n,T,R,C,z,F,null),n.renderBufferDirect(C,null,z,F,T,null),T.onAfterShadow(n,T,R,C,z,F,null)}}const N=T.children;for(let z=0,B=N.length;z<B;z++)_(N[z],R,C,b,S)}function y(T){T.target.removeEventListener("dispose",y);for(const C in l){const b=l[C],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const Fy={[qf]:Yf,[Zf]:Kf,[$f]:Jf,[Do]:jf,[Yf]:qf,[Kf]:Zf,[Jf]:$f,[jf]:Do};function zy(n,t){function e(){let O=!1;const pt=new Te;let yt=null;const Dt=new Te(0,0,0,0);return{setMask:function(ut){yt!==ut&&!O&&(n.colorMask(ut,ut,ut,ut),yt=ut)},setLocked:function(ut){O=ut},setClear:function(ut,et,Bt,ie,Oe){Oe===!0&&(ut*=ie,et*=ie,Bt*=ie),pt.set(ut,et,Bt,ie),Dt.equals(pt)===!1&&(n.clearColor(ut,et,Bt,ie),Dt.copy(pt))},reset:function(){O=!1,yt=null,Dt.set(-1,0,0,0)}}}function i(){let O=!1,pt=!1,yt=null,Dt=null,ut=null;return{setReversed:function(et){if(pt!==et){const Bt=t.get("EXT_clip_control");et?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),pt=et;const ie=ut;ut=null,this.setClear(ie)}},getReversed:function(){return pt},setTest:function(et){et?ot(n.DEPTH_TEST):It(n.DEPTH_TEST)},setMask:function(et){yt!==et&&!O&&(n.depthMask(et),yt=et)},setFunc:function(et){if(pt&&(et=Fy[et]),Dt!==et){switch(et){case qf:n.depthFunc(n.NEVER);break;case Yf:n.depthFunc(n.ALWAYS);break;case Zf:n.depthFunc(n.LESS);break;case Do:n.depthFunc(n.LEQUAL);break;case $f:n.depthFunc(n.EQUAL);break;case jf:n.depthFunc(n.GEQUAL);break;case Kf:n.depthFunc(n.GREATER);break;case Jf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Dt=et}},setLocked:function(et){O=et},setClear:function(et){ut!==et&&(pt&&(et=1-et),n.clearDepth(et),ut=et)},reset:function(){O=!1,yt=null,Dt=null,ut=null,pt=!1}}}function s(){let O=!1,pt=null,yt=null,Dt=null,ut=null,et=null,Bt=null,ie=null,Oe=null;return{setTest:function(ye){O||(ye?ot(n.STENCIL_TEST):It(n.STENCIL_TEST))},setMask:function(ye){pt!==ye&&!O&&(n.stencilMask(ye),pt=ye)},setFunc:function(ye,Qi,Di){(yt!==ye||Dt!==Qi||ut!==Di)&&(n.stencilFunc(ye,Qi,Di),yt=ye,Dt=Qi,ut=Di)},setOp:function(ye,Qi,Di){(et!==ye||Bt!==Qi||ie!==Di)&&(n.stencilOp(ye,Qi,Di),et=ye,Bt=Qi,ie=Di)},setLocked:function(ye){O=ye},setClear:function(ye){Oe!==ye&&(n.clearStencil(ye),Oe=ye)},reset:function(){O=!1,pt=null,yt=null,Dt=null,ut=null,et=null,Bt=null,ie=null,Oe=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},f={},d=new WeakMap,u=[],g=null,x=!1,p=null,m=null,M=null,v=null,_=null,y=null,T=null,R=new Vt(0,0,0),C=0,b=!1,S=null,P=null,N=null,z=null,B=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,q=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=q>=2);let ct=null,xt={};const Rt=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),ce=new Te().fromArray(Rt),Ee=new Te().fromArray(te);function ge(O,pt,yt,Dt){const ut=new Uint8Array(4),et=n.createTexture();n.bindTexture(O,et),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<yt;Bt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,Dt,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(pt+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return et}const K={};K[n.TEXTURE_2D]=ge(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(n.DEPTH_TEST),o.setFunc(Do),Q(!1),J(Md),ot(n.CULL_FACE),rt(Os);function ot(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function It(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Gt(O,pt){return f[O]!==pt?(n.bindFramebuffer(O,pt),f[O]=pt,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=pt),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function Ft(O,pt){let yt=u,Dt=!1;if(O){yt=d.get(pt),yt===void 0&&(yt=[],d.set(pt,yt));const ut=O.textures;if(yt.length!==ut.length||yt[0]!==n.COLOR_ATTACHMENT0){for(let et=0,Bt=ut.length;et<Bt;et++)yt[et]=n.COLOR_ATTACHMENT0+et;yt.length=ut.length,Dt=!0}}else yt[0]!==n.BACK&&(yt[0]=n.BACK,Dt=!0);Dt&&n.drawBuffers(yt)}function ue(O){return g!==O?(n.useProgram(O),g=O,!0):!1}const ze={[pr]:n.FUNC_ADD,[W2]:n.FUNC_SUBTRACT,[X2]:n.FUNC_REVERSE_SUBTRACT};ze[q2]=n.MIN,ze[Y2]=n.MAX;const U={[Z2]:n.ZERO,[$2]:n.ONE,[j2]:n.SRC_COLOR,[Wf]:n.SRC_ALPHA,[ng]:n.SRC_ALPHA_SATURATE,[tg]:n.DST_COLOR,[J2]:n.DST_ALPHA,[K2]:n.ONE_MINUS_SRC_COLOR,[Xf]:n.ONE_MINUS_SRC_ALPHA,[eg]:n.ONE_MINUS_DST_COLOR,[Q2]:n.ONE_MINUS_DST_ALPHA,[ig]:n.CONSTANT_COLOR,[sg]:n.ONE_MINUS_CONSTANT_COLOR,[rg]:n.CONSTANT_ALPHA,[og]:n.ONE_MINUS_CONSTANT_ALPHA};function rt(O,pt,yt,Dt,ut,et,Bt,ie,Oe,ye){if(O===Os){x===!0&&(It(n.BLEND),x=!1);return}if(x===!1&&(ot(n.BLEND),x=!0),O!==G2){if(O!==p||ye!==b){if((m!==pr||_!==pr)&&(n.blendEquation(n.FUNC_ADD),m=pr,_=pr),ye)switch(O){case yo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sl:n.blendFunc(n.ONE,n.ONE);break;case yd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case yo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,v=null,y=null,T=null,R.set(0,0,0),C=0,p=O,b=ye}return}ut=ut||pt,et=et||yt,Bt=Bt||Dt,(pt!==m||ut!==_)&&(n.blendEquationSeparate(ze[pt],ze[ut]),m=pt,_=ut),(yt!==M||Dt!==v||et!==y||Bt!==T)&&(n.blendFuncSeparate(U[yt],U[Dt],U[et],U[Bt]),M=yt,v=Dt,y=et,T=Bt),(ie.equals(R)===!1||Oe!==C)&&(n.blendColor(ie.r,ie.g,ie.b,Oe),R.copy(ie),C=Oe),p=O,b=!1}function tt(O,pt){O.side===zn?It(n.CULL_FACE):ot(n.CULL_FACE);let yt=O.side===Yn;pt&&(yt=!yt),Q(yt),O.blending===yo&&O.transparent===!1?rt(Os):rt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const Dt=O.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ht(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ot(n.SAMPLE_ALPHA_TO_COVERAGE):It(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(O){S!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),S=O)}function J(O){O!==H2?(ot(n.CULL_FACE),O!==P&&(O===Md?n.cullFace(n.BACK):O===V2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):It(n.CULL_FACE),P=O}function _t(O){O!==N&&(G&&n.lineWidth(O),N=O)}function ht(O,pt,yt){O?(ot(n.POLYGON_OFFSET_FILL),(z!==pt||B!==yt)&&(n.polygonOffset(pt,yt),z=pt,B=yt)):It(n.POLYGON_OFFSET_FILL)}function vt(O){O?ot(n.SCISSOR_TEST):It(n.SCISSOR_TEST)}function ne(O){O===void 0&&(O=n.TEXTURE0+F-1),ct!==O&&(n.activeTexture(O),ct=O)}function Jt(O,pt,yt){yt===void 0&&(ct===null?yt=n.TEXTURE0+F-1:yt=ct);let Dt=xt[yt];Dt===void 0&&(Dt={type:void 0,texture:void 0},xt[yt]=Dt),(Dt.type!==O||Dt.texture!==pt)&&(ct!==yt&&(n.activeTexture(yt),ct=yt),n.bindTexture(O,pt||K[O]),Dt.type=O,Dt.texture=pt)}function L(){const O=xt[ct];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function kt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ot(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(O){ce.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),ce.copy(O))}function $t(O){Ee.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Ee.copy(O))}function Ht(O,pt){let yt=l.get(pt);yt===void 0&&(yt=new WeakMap,l.set(pt,yt));let Dt=yt.get(O);Dt===void 0&&(Dt=n.getUniformBlockIndex(pt,O.name),yt.set(O,Dt))}function Tt(O,pt){const Dt=l.get(pt).get(O);c.get(pt)!==Dt&&(n.uniformBlockBinding(pt,Dt,O.__bindingPointIndex),c.set(pt,Dt))}function re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ct=null,xt={},f={},d=new WeakMap,u=[],g=null,x=!1,p=null,m=null,M=null,v=null,_=null,y=null,T=null,R=new Vt(0,0,0),C=0,b=!1,S=null,P=null,N=null,z=null,B=null,ce.set(0,0,n.canvas.width,n.canvas.height),Ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:It,bindFramebuffer:Gt,drawBuffers:Ft,useProgram:ue,setBlending:rt,setMaterial:tt,setFlipSided:Q,setCullFace:J,setLineWidth:_t,setPolygonOffset:ht,setScissorTest:vt,activeTexture:ne,bindTexture:Jt,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:V,texImage2D:Ot,texImage3D:ft,updateUBOMapping:Ht,uniformBlockBinding:Tt,texStorage2D:mt,texStorage3D:zt,texSubImage2D:$,texSubImage3D:st,compressedTexSubImage2D:j,compressedTexSubImage3D:kt,scissor:Ct,viewport:$t,reset:re}}function Oy(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,h=new WeakMap;let f;const d=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return u?new OffscreenCanvas(L,w):qa("canvas")}function x(L,w,V){let $=1;const st=Jt(L);if((st.width>V||st.height>V)&&($=V/Math.max(st.width,st.height)),$<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const j=Math.floor($*st.width),kt=Math.floor($*st.height);f===void 0&&(f=g(j,kt));const mt=w?g(j,kt):f;return mt.width=j,mt.height=kt,mt.getContext("2d").drawImage(L,0,0,j,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+j+"x"+kt+")."),mt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),L;return L}function p(L){return L.generateMipmaps}function m(L){n.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(L,w,V,$,st=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let j=w;if(w===n.RED&&(V===n.FLOAT&&(j=n.R32F),V===n.HALF_FLOAT&&(j=n.R16F),V===n.UNSIGNED_BYTE&&(j=n.R8)),w===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.R8UI),V===n.UNSIGNED_SHORT&&(j=n.R16UI),V===n.UNSIGNED_INT&&(j=n.R32UI),V===n.BYTE&&(j=n.R8I),V===n.SHORT&&(j=n.R16I),V===n.INT&&(j=n.R32I)),w===n.RG&&(V===n.FLOAT&&(j=n.RG32F),V===n.HALF_FLOAT&&(j=n.RG16F),V===n.UNSIGNED_BYTE&&(j=n.RG8)),w===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RG8UI),V===n.UNSIGNED_SHORT&&(j=n.RG16UI),V===n.UNSIGNED_INT&&(j=n.RG32UI),V===n.BYTE&&(j=n.RG8I),V===n.SHORT&&(j=n.RG16I),V===n.INT&&(j=n.RG32I)),w===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGB8UI),V===n.UNSIGNED_SHORT&&(j=n.RGB16UI),V===n.UNSIGNED_INT&&(j=n.RGB32UI),V===n.BYTE&&(j=n.RGB8I),V===n.SHORT&&(j=n.RGB16I),V===n.INT&&(j=n.RGB32I)),w===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),V===n.UNSIGNED_INT&&(j=n.RGBA32UI),V===n.BYTE&&(j=n.RGBA8I),V===n.SHORT&&(j=n.RGBA16I),V===n.INT&&(j=n.RGBA32I)),w===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),w===n.RGBA){const kt=st?El:ve.getTransfer($);V===n.FLOAT&&(j=n.RGBA32F),V===n.HALF_FLOAT&&(j=n.RGBA16F),V===n.UNSIGNED_BYTE&&(j=kt===Pe?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(L,w){let V;return L?w===null||w===Ar||w===Va?V=n.DEPTH24_STENCIL8:w===Vi?V=n.DEPTH32F_STENCIL8:w===Ha&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ar||w===Va?V=n.DEPTH_COMPONENT24:w===Vi?V=n.DEPTH_COMPONENT32F:w===Ha&&(V=n.DEPTH_COMPONENT16),V}function y(L,w){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==si&&L.minFilter!==wi?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function T(L){const w=L.target;w.removeEventListener("dispose",T),C(w),w.isVideoTexture&&h.delete(w)}function R(L){const w=L.target;w.removeEventListener("dispose",R),S(w)}function C(L){const w=i.get(L);if(w.__webglInit===void 0)return;const V=L.source,$=d.get(V);if($){const st=$[w.__cacheKey];st.usedTimes--,st.usedTimes===0&&b(L),Object.keys($).length===0&&d.delete(V)}i.remove(L)}function b(L){const w=i.get(L);n.deleteTexture(w.__webglTexture);const V=L.source,$=d.get(V);delete $[w.__cacheKey],o.memory.textures--}function S(L){const w=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let st=0;st<w.__webglFramebuffer[$].length;st++)n.deleteFramebuffer(w.__webglFramebuffer[$][st]);else n.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)n.deleteFramebuffer(w.__webglFramebuffer[$]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=L.textures;for(let $=0,st=V.length;$<st;$++){const j=i.get(V[$]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(V[$])}i.remove(L)}let P=0;function N(){P=0}function z(){const L=P;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function B(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function F(L,w){const V=i.get(L);if(L.isVideoTexture&&vt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){const $=L.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(V,L,w);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+w)}function G(L,w){const V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){K(V,L,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+w)}function q(L,w){const V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){K(V,L,w);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+w)}function W(L,w){const V=i.get(L);if(L.version>0&&V.__version!==L.version){ot(V,L,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+w)}const ct={[ka]:n.REPEAT,[_r]:n.CLAMP_TO_EDGE,[t0]:n.MIRRORED_REPEAT},xt={[si]:n.NEAREST,[gg]:n.NEAREST_MIPMAP_NEAREST,[wc]:n.NEAREST_MIPMAP_LINEAR,[wi]:n.LINEAR,[Nh]:n.LINEAR_MIPMAP_NEAREST,[vr]:n.LINEAR_MIPMAP_LINEAR},Rt={[yg]:n.NEVER,[Ag]:n.ALWAYS,[Sg]:n.LESS,[m1]:n.LEQUAL,[bg]:n.EQUAL,[Tg]:n.GEQUAL,[Eg]:n.GREATER,[wg]:n.NOTEQUAL};function te(L,w){if(w.type===Vi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===wi||w.magFilter===Nh||w.magFilter===wc||w.magFilter===vr||w.minFilter===wi||w.minFilter===Nh||w.minFilter===wc||w.minFilter===vr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ct[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ct[w.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ct[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,xt[w.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,xt[w.minFilter]),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Rt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===si||w.minFilter!==wc&&w.minFilter!==vr||w.type===Vi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ce(L,w){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",T));const $=w.source;let st=d.get($);st===void 0&&(st={},d.set($,st));const j=B(w);if(j!==L.__cacheKey){st[j]===void 0&&(st[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),st[j].usedTimes++;const kt=st[L.__cacheKey];kt!==void 0&&(st[L.__cacheKey].usedTimes--,kt.usedTimes===0&&b(w)),L.__cacheKey=j,L.__webglTexture=st[j].texture}return V}function Ee(L,w,V){return Math.floor(Math.floor(L/V)/w)}function ge(L,w,V,$){const j=L.updateRanges;if(j.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,V,$,w.data);else{j.sort((ft,Ct)=>ft.start-Ct.start);let kt=0;for(let ft=1;ft<j.length;ft++){const Ct=j[kt],$t=j[ft],Ht=Ct.start+Ct.count,Tt=Ee($t.start,w.width,4),re=Ee(Ct.start,w.width,4);$t.start<=Ht+1&&Tt===re&&Ee($t.start+$t.count-1,w.width,4)===Tt?Ct.count=Math.max(Ct.count,$t.start+$t.count-Ct.start):(++kt,j[kt]=$t)}j.length=kt+1;const mt=n.getParameter(n.UNPACK_ROW_LENGTH),zt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ot=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let ft=0,Ct=j.length;ft<Ct;ft++){const $t=j[ft],Ht=Math.floor($t.start/4),Tt=Math.ceil($t.count/4),re=Ht%w.width,O=Math.floor(Ht/w.width),pt=Tt,yt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,re),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),e.texSubImage2D(n.TEXTURE_2D,0,re,O,pt,yt,V,$,w.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,mt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,zt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ot)}}function K(L,w,V){let $=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=n.TEXTURE_3D);const st=ce(L,w),j=w.source;e.bindTexture($,L.__webglTexture,n.TEXTURE0+V);const kt=i.get(j);if(j.version!==kt.__version||st===!0){e.activeTexture(n.TEXTURE0+V);const mt=ve.getPrimaries(ve.workingColorSpace),zt=w.colorSpace===Us?null:ve.getPrimaries(w.colorSpace),Ot=w.colorSpace===Us||mt===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let ft=x(w.image,!1,s.maxTextureSize);ft=ne(w,ft);const Ct=r.convert(w.format,w.colorSpace),$t=r.convert(w.type);let Ht=v(w.internalFormat,Ct,$t,w.colorSpace,w.isVideoTexture);te($,w);let Tt;const re=w.mipmaps,O=w.isVideoTexture!==!0,pt=kt.__version===void 0||st===!0,yt=j.dataReady,Dt=y(w,ft);if(w.isDepthTexture)Ht=_(w.format===Wa,w.type),pt&&(O?e.texStorage2D(n.TEXTURE_2D,1,Ht,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,Ht,ft.width,ft.height,0,Ct,$t,null));else if(w.isDataTexture)if(re.length>0){O&&pt&&e.texStorage2D(n.TEXTURE_2D,Dt,Ht,re[0].width,re[0].height);for(let ut=0,et=re.length;ut<et;ut++)Tt=re[ut],O?yt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Tt.width,Tt.height,Ct,$t,Tt.data):e.texImage2D(n.TEXTURE_2D,ut,Ht,Tt.width,Tt.height,0,Ct,$t,Tt.data);w.generateMipmaps=!1}else O?(pt&&e.texStorage2D(n.TEXTURE_2D,Dt,Ht,ft.width,ft.height),yt&&ge(w,ft,Ct,$t)):e.texImage2D(n.TEXTURE_2D,0,Ht,ft.width,ft.height,0,Ct,$t,ft.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){O&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,Ht,re[0].width,re[0].height,ft.depth);for(let ut=0,et=re.length;ut<et;ut++)if(Tt=re[ut],w.format!==Ti)if(Ct!==null)if(O){if(yt)if(w.layerUpdates.size>0){const Bt=op(Tt.width,Tt.height,w.format,w.type);for(const ie of w.layerUpdates){const Oe=Tt.data.subarray(ie*Bt/Tt.data.BYTES_PER_ELEMENT,(ie+1)*Bt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,ie,Tt.width,Tt.height,1,Ct,Oe)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,Tt.width,Tt.height,ft.depth,Ct,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,Ht,Tt.width,Tt.height,ft.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,Tt.width,Tt.height,ft.depth,Ct,$t,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,Ht,Tt.width,Tt.height,ft.depth,0,Ct,$t,Tt.data)}else{O&&pt&&e.texStorage2D(n.TEXTURE_2D,Dt,Ht,re[0].width,re[0].height);for(let ut=0,et=re.length;ut<et;ut++)Tt=re[ut],w.format!==Ti?Ct!==null?O?yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,Tt.width,Tt.height,Ct,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,Ht,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?yt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Tt.width,Tt.height,Ct,$t,Tt.data):e.texImage2D(n.TEXTURE_2D,ut,Ht,Tt.width,Tt.height,0,Ct,$t,Tt.data)}else if(w.isDataArrayTexture)if(O){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,Ht,ft.width,ft.height,ft.depth),yt)if(w.layerUpdates.size>0){const ut=op(ft.width,ft.height,w.format,w.type);for(const et of w.layerUpdates){const Bt=ft.data.subarray(et*ut/ft.data.BYTES_PER_ELEMENT,(et+1)*ut/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,ft.width,ft.height,1,Ct,$t,Bt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Ct,$t,ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ht,ft.width,ft.height,ft.depth,0,Ct,$t,ft.data);else if(w.isData3DTexture)O?(pt&&e.texStorage3D(n.TEXTURE_3D,Dt,Ht,ft.width,ft.height,ft.depth),yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Ct,$t,ft.data)):e.texImage3D(n.TEXTURE_3D,0,Ht,ft.width,ft.height,ft.depth,0,Ct,$t,ft.data);else if(w.isFramebufferTexture){if(pt)if(O)e.texStorage2D(n.TEXTURE_2D,Dt,Ht,ft.width,ft.height);else{let ut=ft.width,et=ft.height;for(let Bt=0;Bt<Dt;Bt++)e.texImage2D(n.TEXTURE_2D,Bt,Ht,ut,et,0,Ct,$t,null),ut>>=1,et>>=1}}else if(re.length>0){if(O&&pt){const ut=Jt(re[0]);e.texStorage2D(n.TEXTURE_2D,Dt,Ht,ut.width,ut.height)}for(let ut=0,et=re.length;ut<et;ut++)Tt=re[ut],O?yt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Ct,$t,Tt):e.texImage2D(n.TEXTURE_2D,ut,Ht,Ct,$t,Tt);w.generateMipmaps=!1}else if(O){if(pt){const ut=Jt(ft);e.texStorage2D(n.TEXTURE_2D,Dt,Ht,ut.width,ut.height)}yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,$t,ft)}else e.texImage2D(n.TEXTURE_2D,0,Ht,Ct,$t,ft);p(w)&&m($),kt.__version=j.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ot(L,w,V){if(w.image.length!==6)return;const $=ce(L,w),st=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+V);const j=i.get(st);if(st.version!==j.__version||$===!0){e.activeTexture(n.TEXTURE0+V);const kt=ve.getPrimaries(ve.workingColorSpace),mt=w.colorSpace===Us?null:ve.getPrimaries(w.colorSpace),zt=w.colorSpace===Us||kt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const Ot=w.isCompressedTexture||w.image[0].isCompressedTexture,ft=w.image[0]&&w.image[0].isDataTexture,Ct=[];for(let et=0;et<6;et++)!Ot&&!ft?Ct[et]=x(w.image[et],!0,s.maxCubemapSize):Ct[et]=ft?w.image[et].image:w.image[et],Ct[et]=ne(w,Ct[et]);const $t=Ct[0],Ht=r.convert(w.format,w.colorSpace),Tt=r.convert(w.type),re=v(w.internalFormat,Ht,Tt,w.colorSpace),O=w.isVideoTexture!==!0,pt=j.__version===void 0||$===!0,yt=st.dataReady;let Dt=y(w,$t);te(n.TEXTURE_CUBE_MAP,w);let ut;if(Ot){O&&pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,re,$t.width,$t.height);for(let et=0;et<6;et++){ut=Ct[et].mipmaps;for(let Bt=0;Bt<ut.length;Bt++){const ie=ut[Bt];w.format!==Ti?Ht!==null?O?yt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt,0,0,ie.width,ie.height,Ht,ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt,re,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt,0,0,ie.width,ie.height,Ht,Tt,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt,re,ie.width,ie.height,0,Ht,Tt,ie.data)}}}else{if(ut=w.mipmaps,O&&pt){ut.length>0&&Dt++;const et=Jt(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,re,et.width,et.height)}for(let et=0;et<6;et++)if(ft){O?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ct[et].width,Ct[et].height,Ht,Tt,Ct[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,re,Ct[et].width,Ct[et].height,0,Ht,Tt,Ct[et].data);for(let Bt=0;Bt<ut.length;Bt++){const Oe=ut[Bt].image[et].image;O?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt+1,0,0,Oe.width,Oe.height,Ht,Tt,Oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt+1,re,Oe.width,Oe.height,0,Ht,Tt,Oe.data)}}else{O?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ht,Tt,Ct[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,re,Ht,Tt,Ct[et]);for(let Bt=0;Bt<ut.length;Bt++){const ie=ut[Bt];O?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt+1,0,0,Ht,Tt,ie.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt+1,re,Ht,Tt,ie.image[et])}}}p(w)&&m(n.TEXTURE_CUBE_MAP),j.__version=st.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function It(L,w,V,$,st,j){const kt=r.convert(V.format,V.colorSpace),mt=r.convert(V.type),zt=v(V.internalFormat,kt,mt,V.colorSpace),Ot=i.get(w),ft=i.get(V);if(ft.__renderTarget=w,!Ot.__hasExternalTextures){const Ct=Math.max(1,w.width>>j),$t=Math.max(1,w.height>>j);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,j,zt,Ct,$t,w.depth,0,kt,mt,null):e.texImage2D(st,j,zt,Ct,$t,0,kt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),ht(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,st,ft.__webglTexture,0,_t(w)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,st,ft.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(L,w,V){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer){const $=w.depthTexture,st=$&&$.isDepthTexture?$.type:null,j=_(w.stencilBuffer,st),kt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=_t(w);ht(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,j,w.width,w.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,j,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,j,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,L)}else{const $=w.textures;for(let st=0;st<$.length;st++){const j=$[st],kt=r.convert(j.format,j.colorSpace),mt=r.convert(j.type),zt=v(j.internalFormat,kt,mt,j.colorSpace),Ot=_t(w);V&&ht(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,zt,w.width,w.height):ht(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot,zt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,zt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),F(w.depthTexture,0);const st=$.__webglTexture,j=_t(w);if(w.depthTexture.format===Ga)ht(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(w.depthTexture.format===Wa)ht(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function ue(L){const w=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const $=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){const st=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",st)};$.addEventListener("dispose",st),w.__depthDisposeCallback=st}w.__boundDepthTexture=$}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const $=L.texture.mipmaps;$&&$.length>0?Ft(w.__webglFramebuffer[0],L):Ft(w.__webglFramebuffer,L)}else if(V){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=n.createRenderbuffer(),Gt(w.__webglDepthbuffer[$],L,!1);else{const st=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,j)}}else{const $=L.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Gt(w.__webglDepthbuffer,L,!1);else{const st=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,j)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(L,w,V){const $=i.get(L);w!==void 0&&It($.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ue(L)}function U(L){const w=L.texture,V=i.get(L),$=i.get(w);L.addEventListener("dispose",R);const st=L.textures,j=L.isWebGLCubeRenderTarget===!0,kt=st.length>1;if(kt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=w.version,o.memory.textures++),j){V.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[mt]=[];for(let zt=0;zt<w.mipmaps.length;zt++)V.__webglFramebuffer[mt][zt]=n.createFramebuffer()}else V.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let mt=0;mt<w.mipmaps.length;mt++)V.__webglFramebuffer[mt]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(kt)for(let mt=0,zt=st.length;mt<zt;mt++){const Ot=i.get(st[mt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&ht(L)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let mt=0;mt<st.length;mt++){const zt=st[mt];V.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[mt]);const Ot=r.convert(zt.format,zt.colorSpace),ft=r.convert(zt.type),Ct=v(zt.internalFormat,Ot,ft,zt.colorSpace,L.isXRRenderTarget===!0),$t=_t(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,Ct,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,V.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Gt(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),te(n.TEXTURE_CUBE_MAP,w);for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let zt=0;zt<w.mipmaps.length;zt++)It(V.__webglFramebuffer[mt][zt],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt);else It(V.__webglFramebuffer[mt],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);p(w)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let mt=0,zt=st.length;mt<zt;mt++){const Ot=st[mt],ft=i.get(Ot);let Ct=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ct=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ct,ft.__webglTexture),te(Ct,Ot),It(V.__webglFramebuffer,L,Ot,n.COLOR_ATTACHMENT0+mt,Ct,0),p(Ot)&&m(Ct)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(mt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,$.__webglTexture),te(mt,w),w.mipmaps&&w.mipmaps.length>0)for(let zt=0;zt<w.mipmaps.length;zt++)It(V.__webglFramebuffer[zt],L,w,n.COLOR_ATTACHMENT0,mt,zt);else It(V.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,mt,0);p(w)&&m(mt),e.unbindTexture()}L.depthBuffer&&ue(L)}function rt(L){const w=L.textures;for(let V=0,$=w.length;V<$;V++){const st=w[V];if(p(st)){const j=M(L),kt=i.get(st).__webglTexture;e.bindTexture(j,kt),m(j),e.unbindTexture()}}}const tt=[],Q=[];function J(L){if(L.samples>0){if(ht(L)===!1){const w=L.textures,V=L.width,$=L.height;let st=n.COLOR_BUFFER_BIT;const j=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(L),mt=w.length>1;if(mt)for(let Ot=0;Ot<w.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);const zt=L.texture.mipmaps;zt&&zt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Ot=0;Ot<w.length;Ot++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Ot]);const ft=i.get(w[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ft,0)}n.blitFramebuffer(0,0,V,$,0,0,V,$,st,n.NEAREST),c===!0&&(tt.length=0,Q.length=0,tt.push(n.COLOR_ATTACHMENT0+Ot),L.depthBuffer&&L.resolveDepthBuffer===!1&&(tt.push(j),Q.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let Ot=0;Ot<w.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Ot]);const ft=i.get(w[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const w=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function _t(L){return Math.min(s.maxSamples,L.samples)}function ht(L){const w=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function vt(L){const w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function ne(L,w){const V=L.colorSpace,$=L.format,st=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Fo&&V!==Us&&(ve.getTransfer(V)===Pe?($!==Ti||st!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function Jt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=F,this.setTexture2DArray=G,this.setTexture3D=q,this.setTextureCube=W,this.rebindTextures=ze,this.setupRenderTarget=U,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=It,this.useMultisampledRTT=ht}function By(n,t){function e(i,s=Us){let r;const o=ve.getTransfer(s);if(i===qi)return n.UNSIGNED_BYTE;if(i===iu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===su)return n.UNSIGNED_SHORT_5_5_5_1;if(i===h1)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===f1)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===c1)return n.BYTE;if(i===l1)return n.SHORT;if(i===Ha)return n.UNSIGNED_SHORT;if(i===nu)return n.INT;if(i===Ar)return n.UNSIGNED_INT;if(i===Vi)return n.FLOAT;if(i===cc)return n.HALF_FLOAT;if(i===u1)return n.ALPHA;if(i===d1)return n.RGB;if(i===Ti)return n.RGBA;if(i===Ga)return n.DEPTH_COMPONENT;if(i===Wa)return n.DEPTH_STENCIL;if(i===rh)return n.RED;if(i===ru)return n.RED_INTEGER;if(i===p1)return n.RG;if(i===ou)return n.RG_INTEGER;if(i===au)return n.RGBA_INTEGER;if(i===ll||i===hl||i===fl||i===ul)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ll)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ll)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ul)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===e0||i===n0||i===i0||i===s0)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===e0)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===n0)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===i0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===s0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===r0||i===o0||i===a0)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===r0||i===o0)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===a0)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===c0||i===l0||i===h0||i===f0||i===u0||i===d0||i===p0||i===m0||i===g0||i===x0||i===_0||i===v0||i===M0||i===y0)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===c0)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===l0)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===h0)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===f0)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===u0)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===d0)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===p0)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===m0)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===g0)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===x0)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_0)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===v0)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===M0)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===y0)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===S0||i===b0||i===E0)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===S0)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===b0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===E0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===w0||i===T0||i===A0||i===R0)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===w0)return r.COMPRESSED_RED_RGTC1_EXT;if(i===T0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===A0)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===R0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Va?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hy=`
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

}`;class Vy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new C1(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new vs({vertexShader:ky,fragmentShader:Hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new $n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gy extends Go{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,g=null;const x=typeof XRWebGLBinding<"u",p=new Vy,m={},M=e.getContextAttributes();let v=null,_=null;const y=[],T=[],R=new at;let C=null;const b=new Wn;b.viewport=new Te;const S=new Wn;S.viewport=new Te;const P=[b,S],N=new l_;let z=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ot=y[K];return ot===void 0&&(ot=new nf,y[K]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(K){let ot=y[K];return ot===void 0&&(ot=new nf,y[K]=ot),ot.getGripSpace()},this.getHand=function(K){let ot=y[K];return ot===void 0&&(ot=new nf,y[K]=ot),ot.getHandSpace()};function F(K){const ot=T.indexOf(K.inputSource);if(ot===-1)return;const It=y[ot];It!==void 0&&(It.update(K.inputSource,K.frame,l||o),It.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",q);for(let K=0;K<y.length;K++){const ot=T[K];ot!==null&&(T[K]=null,y[K].disconnect(ot))}z=null,B=null,p.reset();for(const K in m)delete m[K];t.setRenderTarget(v),u=null,d=null,f=null,s=null,_=null,ge.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",G),s.addEventListener("inputsourceschange",q),M.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Gt=null,Ft=null;M.depth&&(Ft=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=M.stencil?Wa:Ga,Gt=M.stencil?Va:Ar);const ue={colorFormat:e.RGBA8,depthFormat:Ft,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(ue),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new _s(d.textureWidth,d.textureHeight,{format:Ti,type:qi,depthTexture:new R1(d.textureWidth,d.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const It={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new _s(u.framebufferWidth,u.framebufferHeight,{format:Ti,type:qi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ge.setContext(s),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(K){for(let ot=0;ot<K.removed.length;ot++){const It=K.removed[ot],Gt=T.indexOf(It);Gt>=0&&(T[Gt]=null,y[Gt].disconnect(It))}for(let ot=0;ot<K.added.length;ot++){const It=K.added[ot];let Gt=T.indexOf(It);if(Gt===-1){for(let ue=0;ue<y.length;ue++)if(ue>=T.length){T.push(It),Gt=ue;break}else if(T[ue]===null){T[ue]=It,Gt=ue;break}if(Gt===-1)break}const Ft=y[Gt];Ft&&Ft.connect(It)}}const W=new I,ct=new I;function xt(K,ot,It){W.setFromMatrixPosition(ot.matrixWorld),ct.setFromMatrixPosition(It.matrixWorld);const Gt=W.distanceTo(ct),Ft=ot.projectionMatrix.elements,ue=It.projectionMatrix.elements,ze=Ft[14]/(Ft[10]-1),U=Ft[14]/(Ft[10]+1),rt=(Ft[9]+1)/Ft[5],tt=(Ft[9]-1)/Ft[5],Q=(Ft[8]-1)/Ft[0],J=(ue[8]+1)/ue[0],_t=ze*Q,ht=ze*J,vt=Gt/(-Q+J),ne=vt*-Q;if(ot.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ne),K.translateZ(vt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ft[10]===-1)K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const Jt=ze+vt,L=U+vt,w=_t-ne,V=ht+(Gt-ne),$=rt*U/L*Jt,st=tt*U/L*Jt;K.projectionMatrix.makePerspective(w,V,$,st,Jt,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Rt(K,ot){ot===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ot.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ot=K.near,It=K.far;p.texture!==null&&(p.depthNear>0&&(ot=p.depthNear),p.depthFar>0&&(It=p.depthFar)),N.near=S.near=b.near=ot,N.far=S.far=b.far=It,(z!==N.near||B!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,B=N.far),N.layers.mask=K.layers.mask|6,b.layers.mask=N.layers.mask&3,S.layers.mask=N.layers.mask&5;const Gt=K.parent,Ft=N.cameras;Rt(N,Gt);for(let ue=0;ue<Ft.length;ue++)Rt(Ft[ue],Gt);Ft.length===2?xt(N,b,S):N.projectionMatrix.copy(b.projectionMatrix),te(K,N,Gt)};function te(K,ot,It){It===null?K.matrix.copy(ot.matrixWorld):(K.matrix.copy(It.matrixWorld),K.matrix.invert(),K.matrix.multiply(ot.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Xa*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(K){return m[K]};let ce=null;function Ee(K,ot){if(h=ot.getViewerPose(l||o),g=ot,h!==null){const It=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let Gt=!1;It.length!==N.cameras.length&&(N.cameras.length=0,Gt=!0);for(let U=0;U<It.length;U++){const rt=It[U];let tt=null;if(u!==null)tt=u.getViewport(rt);else{const J=f.getViewSubImage(d,rt);tt=J.viewport,U===0&&(t.setRenderTargetTextures(_,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(_))}let Q=P[U];Q===void 0&&(Q=new Wn,Q.layers.enable(U),Q.viewport=new Te,P[U]=Q),Q.matrix.fromArray(rt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(rt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(tt.x,tt.y,tt.width,tt.height),U===0&&(N.matrix.copy(Q.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Gt===!0&&N.cameras.push(Q)}const Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const U=f.getDepthInformation(It[0]);U&&U.isValid&&U.texture&&p.init(U,s.renderState)}if(Ft&&Ft.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let U=0;U<It.length;U++){const rt=It[U].camera;if(rt){let tt=m[rt];tt||(tt=new C1,m[rt]=tt);const Q=f.getCameraImage(rt);tt.sourceTexture=Q}}}}for(let It=0;It<y.length;It++){const Gt=T[It],Ft=y[It];Gt!==null&&Ft!==void 0&&Ft.update(Gt,ot,l||o)}ce&&ce(K,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),g=null}const ge=new V1;ge.setAnimationLoop(Ee),this.setAnimationLoop=function(K){ce=K},this.dispose=function(){}}}const cr=new Pi,Wy=new me;function Xy(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,y1(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,v,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&u(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,v):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Yn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Yn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=t.get(m),v=M.envMap,_=M.envMapRotation;v&&(p.envMap.value=v,cr.copy(_),cr.x*=-1,cr.y*=-1,cr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),p.envMapRotation.value.setFromMatrix4(Wy.makeRotationFromEuler(cr)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function qy(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const _=v.program;i.uniformBlockBinding(M,_)}function l(M,v){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",p));const y=v.program;i.updateUBOMapping(M,y);const T=t.render.frame;r[M.id]!==T&&(d(M),r[M.id]=T)}function h(M){const v=f();M.__bindingPointIndex=v;const _=n.createBuffer(),y=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const v=s[M.id],_=M.uniforms,y=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,R=_.length;T<R;T++){const C=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,S=C.length;b<S;b++){const P=C[b];if(u(P,T,b,y)===!0){const N=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let B=0;for(let F=0;F<z.length;F++){const G=z[F],q=x(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,N+B,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,B),B+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,v,_,y){const T=M.value,R=v+"_"+_;if(y[R]===void 0)return typeof T=="number"||typeof T=="boolean"?y[R]=T:y[R]=T.clone(),!0;{const C=y[R];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return y[R]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(M){const v=M.uniforms;let _=0;const y=16;for(let R=0,C=v.length;R<C;R++){const b=Array.isArray(v[R])?v[R]:[v[R]];for(let S=0,P=b.length;S<P;S++){const N=b[S],z=Array.isArray(N.value)?N.value:[N.value];for(let B=0,F=z.length;B<F;B++){const G=z[B],q=x(G),W=_%y,ct=W%q.boundary,xt=W+ct;_+=ct,xt!==0&&y-xt<q.storage&&(_+=y-xt),N.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=q.storage}}}const T=_%y;return T>0&&(_+=y-T),M.__size=_,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){const v=M.target;v.removeEventListener("dispose",p);const _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class Yy{constructor(t={}){const{canvas:e=Wg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let y=!1;this._outputColorSpace=un;let T=0,R=0,C=null,b=-1,S=null;const P=new Te,N=new Te;let z=null;const B=new Vt(0);let F=0,G=e.width,q=e.height,W=1,ct=null,xt=null;const Rt=new Te(0,0,G,q),te=new Te(0,0,G,q);let ce=!1;const Ee=new oh;let ge=!1,K=!1;const ot=new me,It=new I,Gt=new Te,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ue=!1;function ze(){return C===null?W:1}let U=i;function rt(A,k){return e.getContext(A,k)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${tu}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),U===null){const k="webgl2";if(U=rt(k,A),U===null)throw rt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let tt,Q,J,_t,ht,vt,ne,Jt,L,w,V,$,st,j,kt,mt,zt,Ot,ft,Ct,$t,Ht,Tt,re;function O(){tt=new iM(U),tt.init(),Ht=new By(U,tt),Q=new jv(U,tt,t,Ht),J=new zy(U,tt),Q.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),_t=new oM(U),ht=new Ey,vt=new Oy(U,tt,J,ht,Q,Ht,_t),ne=new Jv(_),Jt=new nM(_),L=new u_(U),Tt=new Zv(U,L),w=new sM(U,L,_t,Tt),V=new cM(U,w,L,_t),ft=new aM(U,Q,vt),mt=new Kv(ht),$=new by(_,ne,Jt,tt,Q,Tt,mt),st=new Xy(_,ht),j=new Ty,kt=new Iy(tt),Ot=new Yv(_,ne,Jt,J,V,u,c),zt=new Ny(_,V,Q),re=new qy(U,_t,Q,J),Ct=new $v(U,tt,_t),$t=new rM(U,tt,_t),_t.programs=$.programs,_.capabilities=Q,_.extensions=tt,_.properties=ht,_.renderLists=j,_.shadowMap=zt,_.state=J,_.info=_t}O();const pt=new Gy(_,U);this.xr=pt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const A=tt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=tt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(G,q,!1))},this.getSize=function(A){return A.set(G,q)},this.setSize=function(A,k,Y=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,q=k,e.width=Math.floor(A*W),e.height=Math.floor(k*W),Y===!0&&(e.style.width=A+"px",e.style.height=k+"px"),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(G*W,q*W).floor()},this.setDrawingBufferSize=function(A,k,Y){G=A,q=k,W=Y,e.width=Math.floor(A*Y),e.height=Math.floor(k*Y),this.setViewport(0,0,A,k)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(Rt)},this.setViewport=function(A,k,Y,Z){A.isVector4?Rt.set(A.x,A.y,A.z,A.w):Rt.set(A,k,Y,Z),J.viewport(P.copy(Rt).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(te)},this.setScissor=function(A,k,Y,Z){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,k,Y,Z),J.scissor(N.copy(te).multiplyScalar(W).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(A){J.setScissorTest(ce=A)},this.setOpaqueSort=function(A){ct=A},this.setTransparentSort=function(A){xt=A},this.getClearColor=function(A){return A.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,Y=!0){let Z=0;if(A){let H=!1;if(C!==null){const dt=C.texture.format;H=dt===au||dt===ou||dt===ru}if(H){const dt=C.texture.type,At=dt===qi||dt===Ar||dt===Ha||dt===Va||dt===iu||dt===su,Nt=Ot.getClearColor(),Lt=Ot.getClearAlpha(),Zt=Nt.r,Kt=Nt.g,Xt=Nt.b;At?(g[0]=Zt,g[1]=Kt,g[2]=Xt,g[3]=Lt,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Zt,x[1]=Kt,x[2]=Xt,x[3]=Lt,U.clearBufferiv(U.COLOR,0,x))}else Z|=U.COLOR_BUFFER_BIT}k&&(Z|=U.DEPTH_BUFFER_BIT),Y&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Ot.dispose(),j.dispose(),kt.dispose(),ht.dispose(),ne.dispose(),Jt.dispose(),V.dispose(),Tt.dispose(),re.dispose(),$.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Di),pt.removeEventListener("sessionend",pd),er.stop()};function yt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const A=_t.autoReset,k=zt.enabled,Y=zt.autoUpdate,Z=zt.needsUpdate,H=zt.type;O(),_t.autoReset=A,zt.enabled=k,zt.autoUpdate=Y,zt.needsUpdate=Z,zt.type=H}function ut(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function et(A){const k=A.target;k.removeEventListener("dispose",et),Bt(k)}function Bt(A){ie(A),ht.remove(A)}function ie(A){const k=ht.get(A).programs;k!==void 0&&(k.forEach(function(Y){$.releaseProgram(Y)}),A.isShaderMaterial&&$.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,Y,Z,H,dt){k===null&&(k=Ft);const At=H.isMesh&&H.matrixWorld.determinant()<0,Nt=N2(A,k,Y,Z,H);J.setMaterial(Z,At);let Lt=Y.index,Zt=1;if(Z.wireframe===!0){if(Lt=w.getWireframeAttribute(Y),Lt===void 0)return;Zt=2}const Kt=Y.drawRange,Xt=Y.attributes.position;let de=Kt.start*Zt,Ce=(Kt.start+Kt.count)*Zt;dt!==null&&(de=Math.max(de,dt.start*Zt),Ce=Math.min(Ce,(dt.start+dt.count)*Zt)),Lt!==null?(de=Math.max(de,0),Ce=Math.min(Ce,Lt.count)):Xt!=null&&(de=Math.max(de,0),Ce=Math.min(Ce,Xt.count));const tn=Ce-de;if(tn<0||tn===1/0)return;Tt.setup(H,Z,Nt,Y,Lt);let ke,Ne=Ct;if(Lt!==null&&(ke=L.get(Lt),Ne=$t,Ne.setIndex(ke)),H.isMesh)Z.wireframe===!0?(J.setLineWidth(Z.wireframeLinewidth*ze()),Ne.setMode(U.LINES)):Ne.setMode(U.TRIANGLES);else if(H.isLine){let Yt=Z.linewidth;Yt===void 0&&(Yt=1),J.setLineWidth(Yt*ze()),H.isLineSegments?Ne.setMode(U.LINES):H.isLineLoop?Ne.setMode(U.LINE_LOOP):Ne.setMode(U.LINE_STRIP)}else H.isPoints?Ne.setMode(U.POINTS):H.isSprite&&Ne.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ya("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ne.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))Ne.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Yt=H._multiDrawStarts,Ze=H._multiDrawCounts,_e=H._multiDrawCount,Kn=Lt?L.get(Lt).bytesPerElement:1,Gr=ht.get(Z).currentProgram.getUniforms();for(let Jn=0;Jn<_e;Jn++)Gr.setValue(U,"_gl_DrawID",Jn),Ne.render(Yt[Jn]/Kn,Ze[Jn])}else if(H.isInstancedMesh)Ne.renderInstances(de,tn,H.count);else if(Y.isInstancedBufferGeometry){const Yt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ze=Math.min(Y.instanceCount,Yt);Ne.renderInstances(de,tn,Ze)}else Ne.render(de,tn)};function Oe(A,k,Y){A.transparent===!0&&A.side===zn&&A.forceSinglePass===!1?(A.side=Yn,A.needsUpdate=!0,Ec(A,k,Y),A.side=xs,A.needsUpdate=!0,Ec(A,k,Y),A.side=zn):Ec(A,k,Y)}this.compile=function(A,k,Y=null){Y===null&&(Y=A),m=kt.get(Y),m.init(k),v.push(m),Y.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),A!==Y&&A.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();const Z=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const dt=H.material;if(dt)if(Array.isArray(dt))for(let At=0;At<dt.length;At++){const Nt=dt[At];Oe(Nt,Y,H),Z.add(Nt)}else Oe(dt,Y,H),Z.add(dt)}),m=v.pop(),Z},this.compileAsync=function(A,k,Y=null){const Z=this.compile(A,k,Y);return new Promise(H=>{function dt(){if(Z.forEach(function(At){ht.get(At).currentProgram.isReady()&&Z.delete(At)}),Z.size===0){H(A);return}setTimeout(dt,10)}tt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let ye=null;function Qi(A){ye&&ye(A)}function Di(){er.stop()}function pd(){er.start()}const er=new V1;er.setAnimationLoop(Qi),typeof self<"u"&&er.setContext(self),this.setAnimationLoop=function(A){ye=A,pt.setAnimationLoop(A),A===null?er.stop():er.start()},pt.addEventListener("sessionstart",Di),pt.addEventListener("sessionend",pd),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(k),k=pt.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,k,C),m=kt.get(A,v.length),m.init(k),v.push(m),ot.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Ee.setFromProjectionMatrix(ot,Gi,k.reversedDepth),K=this.localClippingEnabled,ge=mt.init(this.clippingPlanes,K),p=j.get(A,M.length),p.init(),M.push(p),pt.enabled===!0&&pt.isPresenting===!0){const dt=_.xr.getDepthSensingMesh();dt!==null&&Dh(dt,k,-1/0,_.sortObjects)}Dh(A,k,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(ct,xt),ue=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,ue&&Ot.addToRenderList(p,A),this.info.render.frame++,ge===!0&&mt.beginShadows();const Y=m.state.shadowsArray;zt.render(Y,A,k),ge===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=p.opaque,H=p.transmissive;if(m.setupLights(),k.isArrayCamera){const dt=k.cameras;if(H.length>0)for(let At=0,Nt=dt.length;At<Nt;At++){const Lt=dt[At];gd(Z,H,A,Lt)}ue&&Ot.render(A);for(let At=0,Nt=dt.length;At<Nt;At++){const Lt=dt[At];md(p,A,Lt,Lt.viewport)}}else H.length>0&&gd(Z,H,A,k),ue&&Ot.render(A),md(p,A,k);C!==null&&R===0&&(vt.updateMultisampleRenderTarget(C),vt.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(_,A,k),Tt.resetDefaultState(),b=-1,S=null,v.pop(),v.length>0?(m=v[v.length-1],ge===!0&&mt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function Dh(A,k,Y,Z){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ee.intersectsSprite(A)){Z&&Gt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ot);const At=V.update(A),Nt=A.material;Nt.visible&&p.push(A,At,Nt,Y,Gt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ee.intersectsObject(A))){const At=V.update(A),Nt=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Gt.copy(A.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Gt.copy(At.boundingSphere.center)),Gt.applyMatrix4(A.matrixWorld).applyMatrix4(ot)),Array.isArray(Nt)){const Lt=At.groups;for(let Zt=0,Kt=Lt.length;Zt<Kt;Zt++){const Xt=Lt[Zt],de=Nt[Xt.materialIndex];de&&de.visible&&p.push(A,At,de,Y,Gt.z,Xt)}}else Nt.visible&&p.push(A,At,Nt,Y,Gt.z,null)}}const dt=A.children;for(let At=0,Nt=dt.length;At<Nt;At++)Dh(dt[At],k,Y,Z)}function md(A,k,Y,Z){const H=A.opaque,dt=A.transmissive,At=A.transparent;m.setupLightsView(Y),ge===!0&&mt.setGlobalState(_.clippingPlanes,Y),Z&&J.viewport(P.copy(Z)),H.length>0&&bc(H,k,Y),dt.length>0&&bc(dt,k,Y),At.length>0&&bc(At,k,Y),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function gd(A,k,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Z.id]===void 0&&(m.state.transmissionRenderTarget[Z.id]=new _s(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?cc:qi,minFilter:vr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));const dt=m.state.transmissionRenderTarget[Z.id],At=Z.viewport||P;dt.setSize(At.z*_.transmissionResolutionScale,At.w*_.transmissionResolutionScale);const Nt=_.getRenderTarget(),Lt=_.getActiveCubeFace(),Zt=_.getActiveMipmapLevel();_.setRenderTarget(dt),_.getClearColor(B),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),ue&&Ot.render(Y);const Kt=_.toneMapping;_.toneMapping=Bs;const Xt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),m.setupLightsView(Z),ge===!0&&mt.setGlobalState(_.clippingPlanes,Z),bc(A,Y,Z),vt.updateMultisampleRenderTarget(dt),vt.updateRenderTargetMipmap(dt),tt.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let Ce=0,tn=k.length;Ce<tn;Ce++){const ke=k[Ce],Ne=ke.object,Yt=ke.geometry,Ze=ke.material,_e=ke.group;if(Ze.side===zn&&Ne.layers.test(Z.layers)){const Kn=Ze.side;Ze.side=Yn,Ze.needsUpdate=!0,xd(Ne,Y,Z,Yt,Ze,_e),Ze.side=Kn,Ze.needsUpdate=!0,de=!0}}de===!0&&(vt.updateMultisampleRenderTarget(dt),vt.updateRenderTargetMipmap(dt))}_.setRenderTarget(Nt,Lt,Zt),_.setClearColor(B,F),Xt!==void 0&&(Z.viewport=Xt),_.toneMapping=Kt}function bc(A,k,Y){const Z=k.isScene===!0?k.overrideMaterial:null;for(let H=0,dt=A.length;H<dt;H++){const At=A[H],Nt=At.object,Lt=At.geometry,Zt=At.group;let Kt=At.material;Kt.allowOverride===!0&&Z!==null&&(Kt=Z),Nt.layers.test(Y.layers)&&xd(Nt,k,Y,Lt,Kt,Zt)}}function xd(A,k,Y,Z,H,dt){A.onBeforeRender(_,k,Y,Z,H,dt),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(_,k,Y,Z,A,dt),H.transparent===!0&&H.side===zn&&H.forceSinglePass===!1?(H.side=Yn,H.needsUpdate=!0,_.renderBufferDirect(Y,k,Z,H,A,dt),H.side=xs,H.needsUpdate=!0,_.renderBufferDirect(Y,k,Z,H,A,dt),H.side=zn):_.renderBufferDirect(Y,k,Z,H,A,dt),A.onAfterRender(_,k,Y,Z,H,dt)}function Ec(A,k,Y){k.isScene!==!0&&(k=Ft);const Z=ht.get(A),H=m.state.lights,dt=m.state.shadowsArray,At=H.state.version,Nt=$.getParameters(A,H.state,dt,k,Y),Lt=$.getProgramCacheKey(Nt);let Zt=Z.programs;Z.environment=A.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=(A.isMeshStandardMaterial?Jt:ne).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Zt===void 0&&(A.addEventListener("dispose",et),Zt=new Map,Z.programs=Zt);let Kt=Zt.get(Lt);if(Kt!==void 0){if(Z.currentProgram===Kt&&Z.lightsStateVersion===At)return vd(A,Nt),Kt}else Nt.uniforms=$.getUniforms(A),A.onBeforeCompile(Nt,_),Kt=$.acquireProgram(Nt,Lt),Zt.set(Lt,Kt),Z.uniforms=Nt.uniforms;const Xt=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xt.clippingPlanes=mt.uniform),vd(A,Nt),Z.needsLights=z2(A),Z.lightsStateVersion=At,Z.needsLights&&(Xt.ambientLightColor.value=H.state.ambient,Xt.lightProbe.value=H.state.probe,Xt.directionalLights.value=H.state.directional,Xt.directionalLightShadows.value=H.state.directionalShadow,Xt.spotLights.value=H.state.spot,Xt.spotLightShadows.value=H.state.spotShadow,Xt.rectAreaLights.value=H.state.rectArea,Xt.ltc_1.value=H.state.rectAreaLTC1,Xt.ltc_2.value=H.state.rectAreaLTC2,Xt.pointLights.value=H.state.point,Xt.pointLightShadows.value=H.state.pointShadow,Xt.hemisphereLights.value=H.state.hemi,Xt.directionalShadowMap.value=H.state.directionalShadowMap,Xt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Xt.spotShadowMap.value=H.state.spotShadowMap,Xt.spotLightMatrix.value=H.state.spotLightMatrix,Xt.spotLightMap.value=H.state.spotLightMap,Xt.pointShadowMap.value=H.state.pointShadowMap,Xt.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=Kt,Z.uniformsList=null,Kt}function _d(A){if(A.uniformsList===null){const k=A.currentProgram.getUniforms();A.uniformsList=dl.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function vd(A,k){const Y=ht.get(A);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function N2(A,k,Y,Z,H){k.isScene!==!0&&(k=Ft),vt.resetTextureUnits();const dt=k.fog,At=Z.isMeshStandardMaterial?k.environment:null,Nt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Fo,Lt=(Z.isMeshStandardMaterial?Jt:ne).get(Z.envMap||At),Zt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Kt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Xt=!!Y.morphAttributes.position,de=!!Y.morphAttributes.normal,Ce=!!Y.morphAttributes.color;let tn=Bs;Z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(tn=_.toneMapping);const ke=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ne=ke!==void 0?ke.length:0,Yt=ht.get(Z),Ze=m.state.lights;if(ge===!0&&(K===!0||A!==S)){const Dn=A===S&&Z.id===b;mt.setState(Z,A,Dn)}let _e=!1;Z.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Ze.state.version||Yt.outputColorSpace!==Nt||H.isBatchedMesh&&Yt.batching===!1||!H.isBatchedMesh&&Yt.batching===!0||H.isBatchedMesh&&Yt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Yt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Yt.instancing===!1||!H.isInstancedMesh&&Yt.instancing===!0||H.isSkinnedMesh&&Yt.skinning===!1||!H.isSkinnedMesh&&Yt.skinning===!0||H.isInstancedMesh&&Yt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Yt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Yt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Yt.instancingMorph===!1&&H.morphTexture!==null||Yt.envMap!==Lt||Z.fog===!0&&Yt.fog!==dt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==mt.numPlanes||Yt.numIntersection!==mt.numIntersection)||Yt.vertexAlphas!==Zt||Yt.vertexTangents!==Kt||Yt.morphTargets!==Xt||Yt.morphNormals!==de||Yt.morphColors!==Ce||Yt.toneMapping!==tn||Yt.morphTargetsCount!==Ne)&&(_e=!0):(_e=!0,Yt.__version=Z.version);let Kn=Yt.currentProgram;_e===!0&&(Kn=Ec(Z,k,H));let Gr=!1,Jn=!1,Qo=!1;const $e=Kn.getUniforms(),li=Yt.uniforms;if(J.useProgram(Kn.program)&&(Gr=!0,Jn=!0,Qo=!0),Z.id!==b&&(b=Z.id,Jn=!0),Gr||S!==A){J.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),$e.setValue(U,"projectionMatrix",A.projectionMatrix),$e.setValue(U,"viewMatrix",A.matrixWorldInverse);const Vn=$e.map.cameraPosition;Vn!==void 0&&Vn.setValue(U,It.setFromMatrixPosition(A.matrixWorld)),Q.logarithmicDepthBuffer&&$e.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&$e.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,Jn=!0,Qo=!0)}if(H.isSkinnedMesh){$e.setOptional(U,H,"bindMatrix"),$e.setOptional(U,H,"bindMatrixInverse");const Dn=H.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),$e.setValue(U,"boneTexture",Dn.boneTexture,vt))}H.isBatchedMesh&&($e.setOptional(U,H,"batchingTexture"),$e.setValue(U,"batchingTexture",H._matricesTexture,vt),$e.setOptional(U,H,"batchingIdTexture"),$e.setValue(U,"batchingIdTexture",H._indirectTexture,vt),$e.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&$e.setValue(U,"batchingColorTexture",H._colorsTexture,vt));const hi=Y.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&ft.update(H,Y,Kn),(Jn||Yt.receiveShadow!==H.receiveShadow)&&(Yt.receiveShadow=H.receiveShadow,$e.setValue(U,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(li.envMap.value=Lt,li.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&k.environment!==null&&(li.envMapIntensity.value=k.environmentIntensity),Jn&&($e.setValue(U,"toneMappingExposure",_.toneMappingExposure),Yt.needsLights&&F2(li,Qo),dt&&Z.fog===!0&&st.refreshFogUniforms(li,dt),st.refreshMaterialUniforms(li,Z,W,q,m.state.transmissionRenderTarget[A.id]),dl.upload(U,_d(Yt),li,vt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(dl.upload(U,_d(Yt),li,vt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&$e.setValue(U,"center",H.center),$e.setValue(U,"modelViewMatrix",H.modelViewMatrix),$e.setValue(U,"normalMatrix",H.normalMatrix),$e.setValue(U,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Dn=Z.uniformsGroups;for(let Vn=0,Uh=Dn.length;Vn<Uh;Vn++){const nr=Dn[Vn];re.update(nr,Kn),re.bind(nr,Kn)}}return Kn}function F2(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function z2(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,k,Y){const Z=ht.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ht.get(A.texture).__webglTexture=k,ht.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){const Y=ht.get(A);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0};const O2=U.createFramebuffer();this.setRenderTarget=function(A,k=0,Y=0){C=A,T=k,R=Y;let Z=!0,H=null,dt=!1,At=!1;if(A){const Lt=ht.get(A);if(Lt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(U.FRAMEBUFFER,null),Z=!1;else if(Lt.__webglFramebuffer===void 0)vt.setupRenderTarget(A);else if(Lt.__hasExternalTextures)vt.rebindTextures(A,ht.get(A.texture).__webglTexture,ht.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Xt=A.depthTexture;if(Lt.__boundDepthTexture!==Xt){if(Xt!==null&&ht.has(Xt)&&(A.width!==Xt.image.width||A.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(A)}}const Zt=A.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(At=!0);const Kt=ht.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Kt[k])?H=Kt[k][Y]:H=Kt[k],dt=!0):A.samples>0&&vt.useMultisampledRTT(A)===!1?H=ht.get(A).__webglMultisampledFramebuffer:Array.isArray(Kt)?H=Kt[Y]:H=Kt,P.copy(A.viewport),N.copy(A.scissor),z=A.scissorTest}else P.copy(Rt).multiplyScalar(W).floor(),N.copy(te).multiplyScalar(W).floor(),z=ce;if(Y!==0&&(H=O2),J.bindFramebuffer(U.FRAMEBUFFER,H)&&Z&&J.drawBuffers(A,H),J.viewport(P),J.scissor(N),J.setScissorTest(z),dt){const Lt=ht.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Lt.__webglTexture,Y)}else if(At){const Lt=k;for(let Zt=0;Zt<A.textures.length;Zt++){const Kt=ht.get(A.textures[Zt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Zt,Kt.__webglTexture,Y,Lt)}}else if(A!==null&&Y!==0){const Lt=ht.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Lt.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(A,k,Y,Z,H,dt,At,Nt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt){J.bindFramebuffer(U.FRAMEBUFFER,Lt);try{const Zt=A.textures[Nt],Kt=Zt.format,Xt=Zt.type;if(!Q.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-Z&&Y>=0&&Y<=A.height-H&&(A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Nt),U.readPixels(k,Y,Z,H,Ht.convert(Kt),Ht.convert(Xt),dt))}finally{const Zt=C!==null?ht.get(C).__webglFramebuffer:null;J.bindFramebuffer(U.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(A,k,Y,Z,H,dt,At,Nt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt)if(k>=0&&k<=A.width-Z&&Y>=0&&Y<=A.height-H){J.bindFramebuffer(U.FRAMEBUFFER,Lt);const Zt=A.textures[Nt],Kt=Zt.format,Xt=Zt.type;if(!Q.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const de=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,de),U.bufferData(U.PIXEL_PACK_BUFFER,dt.byteLength,U.STREAM_READ),A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Nt),U.readPixels(k,Y,Z,H,Ht.convert(Kt),Ht.convert(Xt),0);const Ce=C!==null?ht.get(C).__webglFramebuffer:null;J.bindFramebuffer(U.FRAMEBUFFER,Ce);const tn=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Xg(U,tn,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,de),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,dt),U.deleteBuffer(de),U.deleteSync(tn),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,Y=0){const Z=Math.pow(2,-Y),H=Math.floor(A.image.width*Z),dt=Math.floor(A.image.height*Z),At=k!==null?k.x:0,Nt=k!==null?k.y:0;vt.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,At,Nt,H,dt),J.unbindTexture()};const B2=U.createFramebuffer(),k2=U.createFramebuffer();this.copyTextureToTexture=function(A,k,Y=null,Z=null,H=0,dt=null){dt===null&&(H!==0?(Ya("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),dt=H,H=0):dt=0);let At,Nt,Lt,Zt,Kt,Xt,de,Ce,tn;const ke=A.isCompressedTexture?A.mipmaps[dt]:A.image;if(Y!==null)At=Y.max.x-Y.min.x,Nt=Y.max.y-Y.min.y,Lt=Y.isBox3?Y.max.z-Y.min.z:1,Zt=Y.min.x,Kt=Y.min.y,Xt=Y.isBox3?Y.min.z:0;else{const hi=Math.pow(2,-H);At=Math.floor(ke.width*hi),Nt=Math.floor(ke.height*hi),A.isDataArrayTexture?Lt=ke.depth:A.isData3DTexture?Lt=Math.floor(ke.depth*hi):Lt=1,Zt=0,Kt=0,Xt=0}Z!==null?(de=Z.x,Ce=Z.y,tn=Z.z):(de=0,Ce=0,tn=0);const Ne=Ht.convert(k.format),Yt=Ht.convert(k.type);let Ze;k.isData3DTexture?(vt.setTexture3D(k,0),Ze=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(vt.setTexture2DArray(k,0),Ze=U.TEXTURE_2D_ARRAY):(vt.setTexture2D(k,0),Ze=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const _e=U.getParameter(U.UNPACK_ROW_LENGTH),Kn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Gr=U.getParameter(U.UNPACK_SKIP_PIXELS),Jn=U.getParameter(U.UNPACK_SKIP_ROWS),Qo=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ke.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ke.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Zt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Kt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Xt);const $e=A.isDataArrayTexture||A.isData3DTexture,li=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){const hi=ht.get(A),Dn=ht.get(k),Vn=ht.get(hi.__renderTarget),Uh=ht.get(Dn.__renderTarget);J.bindFramebuffer(U.READ_FRAMEBUFFER,Vn.__webglFramebuffer),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,Uh.__webglFramebuffer);for(let nr=0;nr<Lt;nr++)$e&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ht.get(A).__webglTexture,H,Xt+nr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ht.get(k).__webglTexture,dt,tn+nr)),U.blitFramebuffer(Zt,Kt,At,Nt,de,Ce,At,Nt,U.DEPTH_BUFFER_BIT,U.NEAREST);J.bindFramebuffer(U.READ_FRAMEBUFFER,null),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||ht.has(A)){const hi=ht.get(A),Dn=ht.get(k);J.bindFramebuffer(U.READ_FRAMEBUFFER,B2),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,k2);for(let Vn=0;Vn<Lt;Vn++)$e?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,hi.__webglTexture,H,Xt+Vn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,hi.__webglTexture,H),li?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dn.__webglTexture,dt,tn+Vn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Dn.__webglTexture,dt),H!==0?U.blitFramebuffer(Zt,Kt,At,Nt,de,Ce,At,Nt,U.COLOR_BUFFER_BIT,U.NEAREST):li?U.copyTexSubImage3D(Ze,dt,de,Ce,tn+Vn,Zt,Kt,At,Nt):U.copyTexSubImage2D(Ze,dt,de,Ce,Zt,Kt,At,Nt);J.bindFramebuffer(U.READ_FRAMEBUFFER,null),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else li?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Ze,dt,de,Ce,tn,At,Nt,Lt,Ne,Yt,ke.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Ze,dt,de,Ce,tn,At,Nt,Lt,Ne,ke.data):U.texSubImage3D(Ze,dt,de,Ce,tn,At,Nt,Lt,Ne,Yt,ke):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,dt,de,Ce,At,Nt,Ne,Yt,ke.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,dt,de,Ce,ke.width,ke.height,Ne,ke.data):U.texSubImage2D(U.TEXTURE_2D,dt,de,Ce,At,Nt,Ne,Yt,ke);U.pixelStorei(U.UNPACK_ROW_LENGTH,_e),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Kn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Gr),U.pixelStorei(U.UNPACK_SKIP_ROWS,Jn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Qo),dt===0&&k.generateMipmaps&&U.generateMipmap(Ze),J.unbindTexture()},this.initRenderTarget=function(A){ht.get(A).__webglFramebuffer===void 0&&vt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?vt.setTextureCube(A,0):A.isData3DTexture?vt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?vt.setTexture2DArray(A,0):vt.setTexture2D(A,0),J.unbindTexture()},this.resetState=function(){T=0,R=0,C=null,J.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}}const Eu=["Golden Retriever","Labrador","Schäferhund","Dalmatiner","Husky","Beagle","Dackel","Border Collie","Bernhardiner","Pudel","Corgi"],Y1="monster-wheels.stableDog";let bo=0,Ma=0;try{bo=Math.max(0,Eu.indexOf(localStorage.getItem(Y1)||""))}catch{}const Zy=15114558,Lp=16770730,lr=16775402,hr=2433322,Ip=11888689,$y=new jn(.5,12,8),jy=new In(.5,1,8),Z1=new Qe({roughness:.82}),Fe=new ee,Ra=new ai($y,Z1,128),Ca=new ai(jy,Z1,2);Fe.add(Ra,Ca);const Rl=document.createElement("canvas");Rl.width=Rl.height=64;const wu=Rl.getContext("2d"),Tu=wu.createRadialGradient(32,32,1,32,32,32);Tu.addColorStop(0,"#22150899");Tu.addColorStop(1,"#22150800");wu.fillStyle=Tu;wu.fillRect(0,0,64,64);const Cl=new he(new $n(1.25,2.1),new xn({map:new bs(Rl),transparent:!0,depthWrite:!1}));Cl.rotation.x=-Math.PI/2;Fe.add(Cl);for(const n of[Ra,Ca])n.frustumCulled=!1,n.castShadow=!0,n.setColorAt(0,new Vt),n.instanceMatrix.setUsage(lc);const ho=new De,Ky=new Vt,an=new De,ha=new De,fr=new De;function N0(n,t,e=!1){const i=n===0,s=n===1,r=n===2,o=n===3,a=n===4,c=n===5,l=n===6,h=n===7,f=n===8,d=n===9,u=n===10,g=l||u,x=r||a||u||h,p=[Zy,3680288,3353900,lr,5400188,Ip,10110499,hr,11752486,16107401,15108139][n],m=i?Lp:s||l||d?p:r?12748618:lr,M=i?13072936:c||l?7877411:u?p:d?12023626:s?2366748:hr,v=c||r?Ip:f?lr:p,_=g?.34:.59,y=l?.58:u?.445:.405,T=y+.09,R=e?0:Math.sin(t),C=e?0:.032*Math.abs(R),b=_+C;Fe.scale.setScalar([1.13,1.1,1.15,1.04,1.07,.83,.76,1,1.34,.9,.86][n]),Ra.count=Ca.count=0;function S(z,B,F,G,q,W,ct,xt,Rt=0,te=0,ce=Ra){ho.position.set(z,B,F),ho.rotation.set(Rt,0,te),ho.scale.set(G,q,W),ho.updateMatrix(),xt&&ho.matrix.premultiply(xt.matrix),ce.setMatrixAt(ce.count,ho.matrix),ce.setColorAt(ce.count++,Ky.setHex(ct))}if(S(0,b,0,.49,g?.41:.535,y*2+.48,p),S(0,b-.078,.07,.456,.385,y*2+.29,m),S(0,b+.031,y,.515,.59,.475,m),c&&S(0,b+.117,-.056,.504,.383,.797,hr),i||h||f)for(let z=-2;z<=2;z++)S(z*.084,b+.02,y+.18,.155,.51-.045*Math.abs(z),.166,m,void 0,.31,-z*.13);if(o)for(let z=0;z<15;z++){const B=z*2.39,F=.43*Math.sin(z*1.83),G=Math.sqrt(1-(F/.65)**2);S(.232*Math.sin(B)*G,b+.25*Math.cos(B)*G,F,.137,.134,.15,hr)}ha.position.set(0,b+.127,-y-.09),ha.rotation.set((u?.76:.27)+.13*Math.cos(t),.51*Math.sin(t*1.2),0),ha.updateMatrix();for(let z=0;z<=(u?4:12);z++){const B=z*.5,F=(i||h||a?.187:.125)-B*.009;S(0,(a?.016:.005)*B*B,-B*.095+(a?.009*B*B:0),F,F*1.35,.18,B>=5&&(c||h||a)?lr:p,ha,-.43)}d&&S(0,.19,-.58,.26,.26,.26,p,ha);for(const z of[-1,1])for(const B of[-1,1]){const F=z*B*R;fr.position.set(z*.149,b,B*y),fr.rotation.x=F*.5,fr.updateMatrix();const G=_-.053;S(0,-G*.315,0,.198,G*.87,.227,B===1?m:p,fr),S(0,-G*.73,0,.124,G*.59,.135,m,fr),S(0,-G,.052,.171,.133,.216,m,fr),d&&S(0,-G*.77,0,.204,.204,.195,p,fr)}an.position.set(0,b+(g?.312:.383),T+.055),an.rotation.set(.055+.046*Math.sin(t),.14*Math.sin(t*.36),e?.087:.049*Math.cos(t*.55)),an.updateMatrix(),S(0,-.17,-.082,.395,.5,.396,m,an,-.42),S(0,-.157,-.063,.45,.115,.45,h||s?2145229:14365749,an),S(0,-.216,.168,.112,.115,.043,16759593,an),S(0,.049,0,.531,.511,.512,v,an),d&&S(0,.25,-.02,.556,.323,.5,p,an),(c||h||u||a)&&S(0,.083,.194,.113,.36,.139,lr,an);for(const z of[-1,1])x?(S(z*.179,.325,-.026,.255,u?.431:.338,.204,p,an,-.16,-z*.238,Ca),S(z*.198,.309,.021,.108,.188,.079,u?16760468:10185563,an,-.17,-z*.23)):(S(z*.255,.019,-.034,.177,.434,.297,M,an,.16,-z*.19),S(z*.285,-.091,-.033,.172,.252,.252,M,an)),(a||f||r||o&&z===1)&&S(z*.137,.089,.171,.21,.227,.135,a?lr:hr,an),S(z*.117,.085,.23,.087,.096,.073,a?1674188:1183510,an),S(z*.114,.106,.262,.025,.026,.014,lr,an);const P=r||s?hr:i?Lp:m,N=l||r?.46:.383;S(0,-.066,.282,.252,.142,.252,hr,an),S(0,-.132,.341,.11,.14,.073,16085891,an,-.23),S(0,-.004,.279,.282,.167,2*(N-.222),P,an),S(0,.031,N,.148,.098,.109,1644059,an);for(const z of[Ra,Ca])z.instanceMatrix.needsUpdate=!0,z.instanceColor.needsUpdate=!0}const Dp=new qo([[29,4.6],[31,2],[39,.2],[47,.6],[49,4.1],[46,6.6],[36,7],[30.4,6.3]].map(([n,t])=>new I(n,.049,t)),!0),_f=new I;function Jy(n,t,e){if(Fe.parent||n.add(Fe),Fe.visible=(e.x-38)**2+(e.z-3)**2<93**2,!Fe.visible)return;const i=Math.max(0,t-Ma)/23%1;if(Dp.getPointAt(i,Fe.position),Dp.getTangentAt(i,_f),Fe.rotation.y=Math.atan2(_f.x,_f.z),t<Ma){const s=Math.atan2(e.x-Fe.position.x,e.z-Fe.position.z)-Fe.rotation.y;Fe.rotation.y+=Math.atan2(Math.sin(s),Math.cos(s))*Ie.smoothstep(Ma-t,0,.47)}N0(bo,t*9,t<Ma)}let F0=[];function Qy(n){const t=new Xo,e=new dc(-1.35,1.35,.95,-.95,.1,12);t.background=new Vt(13168362);const i=new Cr(16773081,2.1);i.position.set(-2,4,3),t.add(i,new uc(16777215,16762786,1.87));const s=Fe.parent,r=Fe.visible,o=Fe.position.clone(),a=Fe.rotation.y,c=new _s(216,152),l=n.getRenderTarget(),h=new Uint8Array(32832*4);c.texture.colorSpace=un;try{t.add(Fe),Fe.visible=!0,Cl.visible=!1,Fe.position.set(0,0,0),Fe.rotation.y=.78,n.setRenderTarget(c),F0=Eu.map((f,d)=>{N0(d,0,!0);const u=d===6||d===10?.56:.78;e.position.set(0,u+1.17,5),e.lookAt(0,u,0),e.zoom=1.04/Fe.scale.x,e.updateProjectionMatrix(),n.render(t,e),n.readRenderTargetPixels(c,0,0,216,152,h);const g=document.createElement("canvas");g.width=216,g.height=152;const x=g.getContext("2d"),p=x.createImageData(216,152);for(let m=0;m<152;m++)p.data.set(h.subarray(m*864,(m+1)*864),(151-m)*864);return x.putImageData(p,0,0),g})}finally{n.setRenderTarget(l),c.dispose(),Fe.removeFromParent(),s?.add(Fe),Fe.position.copy(o),Fe.rotation.y=a,Cl.visible=!0,Fe.visible=r,N0(bo,0)}}function t5(n,t,e){F0.length||Qy(n);const i=document.createElement("div");i.className="breeds",t.append(i),Eu.forEach((r,o)=>{const a=document.createElement("button");a.setAttribute("aria-pressed",String(o===bo)),a.append(F0[o],(o===bo?"✓ ":"")+r),a.onclick=()=>{bo=o,Ma=performance.now()*.001+1.4;try{localStorage.setItem(Y1,r)}catch{}e()},i.append(a)});const s=document.createElement("button");s.textContent="Zurück",s.className="dogBack",s.onclick=e,i.append(s)}const fa=new I;function ui(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;fa.copy(t),fa[i]=0,fa.normalize();const l=.5*o/(o+a),h=1-fa.angleTo(n)/c;return Math.sign(fa[e])===1?h*l:a/(o+a)+l+l*(1-h)}class pc extends Ki{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new I,l=new I,h=new I(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,x=new I,p=.5/o;for(let m=0,M=0;m<f.length;m+=3,M+=2)switch(c.fromArray(f,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),f[m+0]=h.x*Math.sign(c.x)+l.x*r,f[m+1]=h.y*Math.sign(c.y)+l.y*r,f[m+2]=h.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/g)){case 0:x.set(1,0,0),u[M+0]=ui(x,l,"z","y",r,i),u[M+1]=1-ui(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),u[M+0]=1-ui(x,l,"z","y",r,i),u[M+1]=1-ui(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),u[M+0]=1-ui(x,l,"x","z",r,t),u[M+1]=ui(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),u[M+0]=1-ui(x,l,"x","z",r,t),u[M+1]=1-ui(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),u[M+0]=1-ui(x,l,"x","y",r,t),u[M+1]=1-ui(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),u[M+0]=ui(x,l,"x","y",r,t),u[M+1]=1-ui(x,l,"y","x",r,e);break}}static fromJSON(t){return new pc(t.width,t.height,t.depth,t.segments,t.radius)}}const Pa=[];function e5(n,t){const e=Pa.length,i=["woman","man","pram","dog","kid","man","dog","woman","kid","pram","man"][e%11];Pa.push({x:n,z:t,y:.235,axis:0,length:i==="pram"?5.7:6.5,id:e,kind:i})}function n5(n){const t=(f,d,u,g,x="army")=>Pa.push({x:d-275,z:-270-f,y:.055,axis:g,length:u,id:Pa.length,kind:x});t(-12,-6.8,0,0,"guard");for(const f of[-9,9])t(f,-23,10,Math.PI/2);for(const f of[-54,-26,4])t(f,-112,10,0);t(-68,-69,47,Math.PI/2),t(21,-62,21,Math.PI/2),t(-30,-46,14,0),t(31,-97,11,0);const e=[new Ki,new jn(.5,8,6),new pc(1,1,1,1,.22)].map((f,d)=>{const u=new ai(f,new Qe({roughness:.72}),[2400,1600,800][d]);return u.instanceMatrix.setUsage(lc),u.frustumCulled=!1,u.setColorAt(0,new Vt),n.add(u),u}),i=new De,s=new De,r=new me,o=new Vt,a=2106676,c=3484202,l=5661758;function h(f,d,u,g,x,p,m,M=0,v=0,_=0){s.position.set(f,d,u),s.scale.set(g,x,p),s.rotation.set(v,0,_),s.updateMatrix();const y=e[M],T=y.count++;y.setMatrixAt(T,r.multiplyMatrices(i.matrix,s.matrix)),y.setColorAt(T,o.setHex(m))}return(f,d)=>{for(const u of e)u.count=0;for(const{x:u,y:g,z:x,axis:p,length:m,id:M,kind:v}of Pa){if((u-d.x)**2+(x-d.z)**2>(m+83)**2)continue;const _=v==="guard",y=_||v==="army",T=v==="pram",R=v==="dog",C=v==="kid",b=T||v==="woman"||R&&M%2===0,S=(f*(1.12+.09*(M%4))+M*5.73)%(4*m||1),P=m-Math.abs(S-2*m),N=_?0:Math.sin(f*5.3+M),z=[16760713,12153157,15901293,8735541][M%4],B=[7552551,3284768,16760147,2696757,10701611][M%5],F=y?l:[16021046,3172296,12858982,1219987,16761660,8802230][M%6],G=y?3622707:2571095;if(i.position.set(u+Math.sin(p)*P,g+(_?.18:.033*Math.abs(N)),x+Math.cos(p)*P),i.rotation.y=_?.86+.46*Math.sin(f*.83):p+(S>2*m?Math.PI:0),i.scale.setScalar(C?.69:y?1.06:b?.97:1),i.updateMatrix(),h(0,1.05,0,.51,.69,.36,F,2),h(0,1.55,0,.46,.5,.44,z,1),h(0,1.73,-.04,.5,.24,.49,y?l:B,1),b&&h(0,1.5,-.17,.48,.56,.23,B,2),y){h(0,1.71,.19,.44,.05,.27,l),h(0,1.08,.16,.44,.43,.09,3687471),h(0,.82,0,.53,.095,.38,a);for(let q=0;q<3;q++)h((q-1)*.142,1,.23,.125,.18,.07,7831900)}C&&h(0,1.15,-.22,.44,.51,.24,16734259,2),h(0,1.46,.209,.081,.017,.02,c);for(const q of[-1,1]){h(q*.088,1.56,.207,.043,.063,.029,a,1);const W=_||T?-.39:R&&q===1?-.22:q*N*.2;h(q*.329,1.1,-W*.52,.157,.53,.18,F,0,W*2),h(q*.329,.86+Math.abs(W)*.37,-W,.16,.18,.16,z,1),h(.135*q,_?.74:.43,_?.29:q*N*.153,.204,_?.52:.75,.23,G,0,_?Math.PI/2:-q*N*.4),h(.135*q,_?.48:.099,_?.49:.06+q*N*.29,.222,_?.53:.16,.32,c)}if(T){h(0,1,.43,.73,.056,.06,a),h(0,.67,.95,.72,.44,.85,1934745,2),h(0,.92,1.2,.74,.53,.54,3761573,1),h(0,.89,.86,.27,.25,.27,z,1);for(const q of[-1,1]){h(q*.33,.68,.67,.042,.86,.045,a,0,-.7);for(const W of[-1,1])h(q*.34,.154,.93+W*.35,.105,.32,.32,a,1)}}if(R){const q=M%2?10706227:15381361;h(.43,.664,.49,.027,.79,.026,a,0,-.97,.25),h(.55,.35,.82,.32,.36,.71,q,1),h(.55,.56,1.15,.37,.38,.38,q,1),h(.55,.51,1.35,.17,.13,.14,a,1),h(.55,.47,1.04,.36,.073,.29,15155250),h(.55,.49,.44,.081,.39,.083,q,0,-.8,N*.45);for(const W of[-1,1]){h(.55+W*.167,.575,1.13,.098,.28,.16,c,1);for(const ct of[-1,1])h(.55+W*.1,.164,.82+ct*.224,.09,.31,.095,q,0,N*ct*W*.44)}}}for(const u of e)u.instanceMatrix.needsUpdate=!0,u.instanceColor.needsUpdate=!0}}function i5(n,t,e){const i=[];let s=812;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=new e_({vertexColors:!0,side:zn}),a=[16763444,16746560,16772597,11835135].map(h=>new Vt(h)),c=new Vt(3429929),l=new Vt(10144328);for(let h=55;h<226;h+=60)for(let f=80;f<530;f+=60){const d=[],u=[];for(let p=0;p<78;p++){const m=h+r()*60,M=f+r()*60,v=a[Math.floor(r()*4)],_=r()<.28;for(let y=0;y<12;y++){const T=m+r()*4,R=M+r()*3;if(T>105&&T<135&&R>513||T>227||R>529||e(T,R)||Math.hypot(T-88,R-122)<10)continue;const C=t(T,R)-.02,b=.16+r()*.32;for(let S=0;S<3;S++){const P=S*2+y,N=Math.sin(P)*.09,z=Math.cos(P)*.09;d.push(T-N,C,R-z,T+N,C,R+z,T+z*2,C+b,R-N*2),u.push(c.r,c.g,c.b,c.r,c.g,c.b,l.r,l.g,l.b)}if(_&&y%2===0){const S=C+b+.04;d.push(T-.12,S,R,T,S-.16,R,T+.12,S,R,T,S,R+.12,T,S-.16,R,T,S,R-.12);for(let P=0;P<6;P++)u.push(v.r,v.g,v.b)}}}const g=new nn;g.setAttribute("position",new fe(d,3)),g.setAttribute("color",new fe(u,3)),g.computeVertexNormals(),g.computeBoundingSphere();const x=new he(g,o);n.add(x),i.push(x)}return h=>{for(const f of i)f.visible=h.distanceToSquared(f.geometry.boundingSphere.center)<11025}}function s5(n){const t=document.createElement("canvas");t.width=1024,t.height=512;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,512);for(const[o,a]of[[0,"#2452a2"],[.28,"#54a5ea"],[.415,"#90cdf8"],[.475,"#cce4f6"],[.5,"#ffdfad"],[.54,"#d3e6ee"],[.72,"#bed0ce"],[1,"#485746"]])i.addColorStop(o,a);e.fillStyle=i,e.fillRect(0,0,1024,512);for(let o=0;o<42;o++){const a=o*173%1024,c=95+o*47%144;for(let l=0;l<7;l++){const h=a+10*l,f=9+9*Math.sin(l*.5)+5*Math.sin(o+3*l),d=e.createRadialGradient(h,c,1,h,c,f);d.addColorStop(0,"#ffffffe0"),d.addColorStop(.52,"#fff9ec96"),d.addColorStop(1,"#ffffff00"),e.fillStyle=d,e.globalAlpha=.44,e.fillRect(h-f,c-f,2*f,2*f)}}e.globalAlpha=1;for(let o=0;o<16;o++){const a=o*317%950+28,c=140+o*43%84,l=e.createLinearGradient(0,c-9,0,c+7);l.addColorStop(0,"#fff8ed94"),l.addColorStop(1,"#dae3ff00"),e.fillStyle=l;for(let h=0;h<6;h++)e.beginPath(),e.ellipse(a+h*7,c-Math.sin(h*.8)*3,12+h,4+Math.sin(h)*2,0,0,Math.PI*2),e.fill()}const s=e.createRadialGradient(108,112,3,108,112,80);s.addColorStop(0,"#fffffa"),s.addColorStop(.14,"#fffde6"),s.addColorStop(.19,"#fff6cab0"),s.addColorStop(.47,"#ffeabe47"),s.addColorStop(1,"#ffffef00"),e.fillStyle=s,e.fillRect(28,32,160,160);for(let o=0;o<3;o++){const a=e.createLinearGradient(0,226+o*10,0,274);a.addColorStop(0,["#9bb2cb","#8daaba","#739698"][o]),a.addColorStop(1,"#d3e6ee"),e.fillStyle=a,e.beginPath(),e.moveTo(0,276);for(let c=0;c<=1024;c++){const l=c*Math.PI/512+o*2.3,h=6*Math.sin(6*l)+3*Math.cos(13*l)+2*Math.sin(32*l)+Math.cos(55*l);e.lineTo(c,243+o*9+h*(1-o*.26))}if(e.lineTo(1024,276),e.fill(),o===0)for(let c=0;c<21;c++){const l=c*173%1024,h=217+Math.sin(c*12.23)*8;for(const f of[-1024,0,1024]){const d=l+f;for(const u of[-1,1]){const g=e.createLinearGradient(0,h,0,255);g.addColorStop(0,u<0?"#c9dded":"#89accd"),g.addColorStop(1,"#dae9f2"),e.fillStyle=g,e.beginPath(),e.moveTo(d,h),e.lineTo(d+u*54,255),e.lineTo(d-3,255),e.fill(),e.fillStyle=u<0?"#f6fbff":"#d6e8f5",e.beginPath(),e.moveTo(d,h),e.lineTo(d+u*11,h+7.8),e.lineTo(d+u*6,h+6),e.lineTo(d+u*3,h+8),e.lineTo(d,h+5),e.fill()}}}}const r=new bs(t);r.mapping=bl,r.colorSpace=un,n.background=n.environment=r,n.environmentIntensity=.72}function r5(){const n=new Uint8Array(65536);let t=19;for(let s=0;s<n.length;s++)t=t*16807%2147483647,n[s]=t%256;const e=new T1(n,256,256,rh);e.wrapS=e.wrapT=ka,e.minFilter=xg,e.generateMipmaps=!0,e.magFilter=wi,e.needsUpdate=!0;const i=new Qe({vertexColors:!0,roughness:.89});return i.onBeforeCompile=s=>{s.uniforms.lightMask={value:$1},s.uniforms.grain={value:e},s.vertexShader=`attribute float rut; varying float trail; varying vec3 land;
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
 `)},i}const Xs=document.createElement("canvas");Xs.width=1024;Xs.height=2048;const Ge=Xs.getContext("2d");Ge.fillStyle="#fff";Ge.fillRect(0,0,Xs.width,Xs.height);Ge.scale(Xs.width/720,Xs.height/1560);Ge.translate(240,660);const $1=new bs(Xs);$1.flipY=!1;function j1(n,t,e,i){Ge.save(),Ge.translate(n,t),Ge.rotate(-.66),Ge.fillStyle="rgba(35,58,87,.39)",Ge.beginPath(),Ge.ellipse(e*.34,0,e*.4+i*.35,i,0,0,Math.PI*2),Ge.fill(),Ge.fillStyle="rgba(17,35,55,.52)",Ge.beginPath(),Ge.arc(0,0,i*.64,0,Math.PI*2),Ge.fill(),Ge.restore()}function o5(n,t,e,i,s){const r=n+e*.64,o=t-e*.5;Ge.fillStyle="rgba(46,66,103,.38)",Ge.beginPath(),Ge.moveTo(n-i,t+s),Ge.lineTo(n-i,t-s),Ge.lineTo(r-i,o-s),Ge.lineTo(r+i,o-s),Ge.lineTo(r+i,o+s),Ge.lineTo(n+i,t+s),Ge.fill()}function K1(n){n=n.flatMap(([h,f],d)=>{const[u,g]=n[(d+n.length-1)%n.length],[x,p]=n[(d+1)%n.length];return[[(u+4*h+x)/6,(g+4*f+p)/6],[(h+x)/2,(f+p)/2]]});const t=new qo(n.map(([h,f])=>new I(h,0,f)),!0);t.arcLengthDivisions=4096;const e=t.getLength(),i=Math.ceil(e/2),s=e/i,r=t.getSpacedPoints(i),o=new Map,a=h=>Math.floor(h/20);for(let h=0;h<i;h++){const f=r[h],d=r[h+1];for(let u=a(Math.min(f.x,d.x)-16);u<=a(Math.max(f.x,d.x)+16);u++)for(let g=a(Math.min(f.z,d.z)-16);g<=a(Math.max(f.z,d.z)+16);g++){const x=u*256+g;o.has(x)||o.set(x,[]),o.get(x).push(h)}}function c(h,f,d=!1){const u=o.get(a(h)*256+a(f));if(!u)return 1e3;let g=1/0,x=0;for(const p of u){const m=r[p],M=r[p+1],v=M.x-m.x,_=M.z-m.z,y=h-m.x,T=f-m.z,R=Math.max(0,Math.min(1,(y*v+T*_)/(v*v+_*_))),C=(y-v*R)**2+(T-_*R)**2;C<g&&(g=C,x=(p+R)*s)}return d?x:Math.sqrt(g)}function l(h,f=0){const d=Ie.euclideanModulo(h,e)/s,u=Math.min(i-1,Math.floor(d)),g=d-u,x=r[u],p=r[u+1],m=r[(u+i-1)%i],M=r[(u+2)%i],v=Math.atan2((p.x-m.x)*(1-g)+(M.x-x.x)*g,(p.z-m.z)*(1-g)+(M.z-x.z)*g);return[x.x+(p.x-x.x)*g+f*Math.cos(v),x.z+(p.z-x.z)*g-f*Math.sin(v),v]}return{lap:e,route:l,nearest:c,samples:r}}const Bo=K1([[425,-350],[425,-300],[407,-252],[360,-222],[368,-173],[400,-139],[375,-103],[304,-110],[251,-154],[258,-217],[311,-262],[315,-300],[258,-343],[248,-403],[294,-438],[347,-414],[360,-464],[283,-513],[261,-567],[300,-602],[391,-589],[425,-531],[425,-469],[425,-400]]),Ms=K1([[0,48],[0,66],[0,107],[-28,148],[-62,188],[-51,224],[-19,267],[-34,307],[-92,343],[-84,387],[-30,433],[-30,500],[-93,553],[-174,530],[-203,472],[-161,406],[-170,363],[-206,321],[-186,264],[-125,236],[-120,191],[-184,139],[-193,77],[-151,34],[-102,57],[-81,112],[-50,103],[-46,54],[-28,29],[0,30]]),qt=new Xo,Ut=new ee;s5(qt);const a5=r5();qt.fog=new du(13887214,.00565);qt.add(Ut,new uc(14807807,15318172,1.43));const Yi=new Cr(16773079,3.02);Yi.position.set(-45,70,35);qt.add(Yi,Yi.target);Yi.castShadow=!0;Object.assign(Yi.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:160});Yi.shadow.mapSize.set(2048,2048);Yi.shadow.normalBias=.035;Yi.shadow.radius=2;function c5(n){P5(n),Yi.target.position.copy(n),Yi.position.copy(n).add(new I(-45,70,35))}const X=Math.PI,be=Ie.clamp,lt=2700352,Et=1119516,nt=16184287,se=16734497,en=2247016,l5=new Ki,vf=new Map;function D(n,t,e,i,s,r,o,a,c=l5){const l=n===Ut?a+16777216:a;vf.has(l)||vf.set(l,new Qe({color:a,roughness:a===en?.16:a===lt?.36:a===Et?.89:n===Ut?.72:.38,metalness:a===en?.56:a===lt?.54:.12}));const h=vf.get(l);h.userData.finish||(h.userData.finish=!0,h.onBeforeCompile=d=>{d.vertexShader=`varying float edgeLight;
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
        #include <opaque_fragment>`)});const f=new he(c,h);return f.position.set(t,e,i),f.scale.set(s,r,o),f.castShadow=f.receiveShadow=!0,n.add(f),f}const Au=new B1().load("./monster-wheels.webp");Au.colorSpace=un;Au.anisotropy=4;const h5=new xn({map:Au,alphaTest:.32});function J1(n,t,e,i,s,r=0){const o=new he(new $n(s,s/2),h5);o.position.set(t,e,i),o.rotation.y=r,n.add(o)}function Wt(n,t,e,i,s,r,o,a=0,c="#132032"){const l=document.createElement("canvas");l.width=1024,l.height=192;const h=l.getContext("2d");h.fillStyle=c,h.fillRect(0,0,1024,192),h.fillStyle="#ff702e",h.fillRect(0,170,1024,22),h.font="italic 1000 130px Arial",h.textAlign="center",h.fillStyle="white",h.fillText(t,512,138,950);const f=new bs(l);f.colorSpace=un;const d=new he(new $n(r,o),new xn({map:f}));d.position.set(e,i,s),d.rotation.y=a,n.add(d)}const Hn=[];function Me(n,t,e,i,s,r,o=0){return Hn.push([n,t,e/2,i/2,o+s+1]),D(Ut,n,o+s/2,t,e,s,i,r)}const fh=[];function f5(n,t){let e=0;for(const[i,s,r,o,a,c,l]of Sm(n,t)){const h=n-i,f=t-s;if(Math.abs(h)>5||Math.abs(f)>5)continue;const d=Math.max(0,Math.abs(h*c-f*l)-r),u=Math.max(0,Math.abs(h*l+f*c)-o);e=Math.max(e,a*Math.max(0,1-Math.hypot(d,u)/1.12))}return e}const Xn={west:-230,east:460,north:-653,south:900};function fs(n,t,e,i=0,s=!1,r=!1,o=!1){return Math.abs(n-120)<14.2+e&&Math.abs(t-529)<15+e&&i>5.9&&i<10.2||!o&&t>500&&i<1&&Br(n,t)<e&&!Zo(n,t)||!s&&(r||i<1)&&Sm(n,t).some(([a,c,l,h,f,d,u])=>Math.hypot(Math.max(0,Math.abs((n-a)*d-(t-c)*u)-l),Math.max(0,Math.abs((n-a)*u+(t-c)*d)-h))<e)||t>-426&&t<-394&&i>42&&i<55&&(Math.hypot(n+25,t+406)<5.2+e||Math.hypot(Math.abs(n+25)-6,t+410)<.9+e)||Math.abs(n+275)<e+.6&&Math.abs(t+270)<8+e&&i>2.65&&i<8.5||Math.abs(n+350)<9+e&&Math.abs(t+254)<7+e&&i>1.3&&i<8.3||Math.abs(n+417)<12+e&&[-217,-245,-273].some(a=>Math.abs(t-a)<11+e)&&i>3.1&&i<10.5||n<Xn.west+e&&(n<-505+e||t<-413+e||t>-128-e)||n>Xn.east-e||t<Xn.north+e||t>Xn.south-e||L5(n,t).some(([a,c,l,h,f=10])=>i<=f&&Math.hypot(Math.max(0,Math.abs(a-n)-l),Math.max(0,Math.abs(c-t)-h))<e)}const Es=(n,t)=>Ms.nearest(n,t),us={x:140,z:706,radius:Math.sqrt(172*450/X)};function qs(n){const t=Ie.smoothstep(1+Math.cos(n),.045,.33),e=22*Math.sin(3*n+.6)+12*Math.cos(5*n-.8)+7*Math.sin(9*n)+3*Math.cos(16*n);return us.radius+t*be(e,-36,Math.cos(n)>.8?20:34)}function Br(n,t){return Math.hypot(n-us.x,t-us.z)-qs(Math.atan2(n-us.x,t-us.z))}function Zo(n,t){return Math.abs(n-140)<1.9&&t>=544&&t<=565}function Ka(n){return Pu(n)+Math.sin((n-220)*.049)*be((n-220)/40,0,1)*9}function uh(n){return 235+7*Math.sin((n-350)*.05)}function mc(n,t){if(n<=350)return Math.min(Math.abs(t-Ka(n)),Math.abs(t-uh(n)));const e=(Ka(350)+235)/2;return Math.abs(Math.hypot(n-350,t-e)-(235-e))}function Ru(n){return 140+12*Math.sin((n-540)*.039)*be((540-n)/40,0,1)}const dh=[[-118,302,26,19],[-112,462,24,16],[-121,347,12,16],[-108,417,15,12],[-145,284,12,13]];function Q1(n,t){return dh.slice(0,2).some(([e,i,s,r])=>Math.hypot((n-e)/s,(t-i)/r)<1.07)}const tm=[...dh,[0,35,5.6,6.4],[0,96,6,9],...Array.from({length:18},(n,t)=>{const[e,i]=Ms.route(105+t*(Ms.lap-160)/18);return[e,i,5+t%2,5+t%3]})];function Pl(n,t){return 1+.09*Math.sin(3*n+t)+.065*Math.cos(7*n-t)}function Pr(n,t){if(n>9||n<-225||t<16||t>565)return 0;for(const[e,i,s,r]of tm){if(Math.abs(n-e)>s*1.2||Math.abs(t-i)>r*1.2)continue;const o=(n-e)/s,a=(t-i)/r;if(!(Math.hypot(o,a)/Pl(Math.atan2(a,o),e)>=1.08))return .36*(1-Ie.smoothstep(Math.hypot(o,a)/Pl(Math.atan2(a,o),e),.45,1.08))}return 0}function em(n,t){return Cu(n,t)-Pr(n,t)}const nm=new Map;function Qt(n,t){if(n>=-240&&n<120&&t>=15&&t<580){const e=Math.floor(n/120),i=Math.floor((t+60)/120),s=nm.get(i*4+e);if(s){const r=(n-e*120)/1.5,o=(t+60-i*120)/1.5,a=Math.min(79,Math.floor(r)),c=Math.min(79,Math.floor(o)),l=r-a,h=o-c,f=c*81+a,d=s.getY(f+1),u=s.getY(f+81);return im(n,t)+(l+h<=1?(1-l-h)*s.getY(f)+l*d+h*u:(l+h-1)*s.getY(f+82)+(1-l)*u+(1-h)*d)}}return em(n,t)}function Cu(n,t){if(n>230&&t>15&&t<460){const a=Ie.smoothstep,c=a(n,230,395)*a(t,15,105)*(1-a(t,260,460)),l=12*Math.sin(.071*n)*Math.cos(.051*t)+5*Math.sin(.14*t+.08*n);return c*(39+a(mc(n,t),5,36)*(7+l))}if(t<20||t>573||n>12||n<-225)return 0;const e=Es(n,t);if(e>13)return 0;const i=(1-Ie.smoothstep(e,6,13))*Ie.smoothstep(t,20,32),s=i*Ie.smoothstep(e,4,10)*1.5;if(t>156||n<-85){const a=2.3*(1-Math.cos((t-265)*X/19.5)),c=Ie.smoothstep(t,265,280)*(1-Ie.smoothstep(t,445,460));return s+i*(a*c+2.6*Math.sin(t*.09+n*.035)**2*(1-c))}const r=be((t-54)/13,0,1)*be((71-t)/4,0,1)*3.6*be((11-Math.abs(n))/4,0,1),o=be((18-Math.abs(n+52))/9,0,1)*Math.max(0,1+Math.cos((t-82)*.074))*3.2;return s+r+o*i}let Mf=42;function Ae(){return Mf=Mf*16807%2147483647,Mf/2147483647}function Pu(n){return 115+3*Math.sin((n-18)*.1)}function gc(n,t){return n>15&&t>20&&Math.abs(Math.hypot((n-114)*1.3,t-157)-120)<4||n>=38&&mc(n,t)<4.4||t>=229&&t<544&&Math.abs(n-Ru(t))<4||Math.abs(n-38)<3&&t>116&&t<245||t>13&&t<117&&Math.abs(n-(16+2*Math.sin(t*.12)))<2.8||t>46&&t<117&&Math.abs(n-38+3*Math.sin((t-46)*.11))<3||n>14&&n<93&&Math.abs(t-Pu(n))<3||t>10&&t<15&&n>15&&n<39}for(let n=-240;n<460;n+=120)for(let t=-660;t<900;t+=120){const e=t<-60||t===-60&&n>=0?8:t>=540?48:80,i=n<=0&&t>=-60&&t<=540,s=i?80:e,r=new $n(120,120,s,s).rotateX(-X/2).translate(n+60,0,t+60),o=r.attributes.position,a=new Float32Array(o.count),c=[];for(let h=0;h<o.count;h++){const f=o.getX(h),d=o.getZ(h),u=Es(f,d);a[h]=Math.min(16,u),o.setY(h,em(f,d));const g=d>516&&Br(f,d)<(d<580&&Math.abs(f-140)<80?23:5)?15913106:gc(f,d)?12554332:f>230&&d>15&&d<460&&Qt(f,d)>15?Qt(f,d)>50?15398394:7832968:d<15&&f<231?5331302:u<8||Math.abs(f)<9&&d<55?u<5&&u>3?7358513:10974800:8557652;h<(e+1)**2&&Ae(),c.push(...new Vt(g).multiplyScalar(.96+.08*Math.sin(f*12.98+d*2.675)).toArray())}i&&nm.set((t+60)/120*4+n/120,o),r.setAttribute("rut",new Cn(a,1)),r.setAttribute("color",new fe(c,3)),r.computeVertexNormals();const l=new he(r,a5);l.receiveShadow=!0,qt.add(l)}const E=(...n)=>D(Ut,...n);function im(n,t){const e=t-45;if(e<-1.5||e>9.5||Math.abs(n)>8)return 0;const i=be(8-Math.abs(n),0,1);return(e<0?.4*(e+1.5):e>8?.4*(9.5-e):.6+.35*Math.min(1,Math.min(e,8-e)/.86)+.09*Math.sin(e*X/2)**2)*i}const Up=new rn(.5,.5,1,12).rotateX(X/2);for(let n=0;n<4;n++)for(let t=-1;t<=1;t++){const e=n*3+t+1,i=t*4.68,s=46+n*2,r=[12600882,13144118,3565978,8622711,9189197][e%5],o=Qt(i,s)-im(i,s),a=(c,l,h,f,d,u,g)=>E(i+c,o+l,s+h*.78,f,d,u*.78,g);a(0,.37,0,4.59,.48,2.38,r);for(const c of[-1,1])a(c*1.52,.38,0,1.05,.44,2.44,Et),a(c*.58,.42,0,.045,.36,2.397,5515810),a(c*.48,.549,0,.16,.056,2.404,lt),a(c*1.31,.799,0,.07,.319,1.94,en).rotation.z=c*.5,a(c*1.8,.776,0,.094,.035,2.02,6963497).rotation.y=.22*e;a(0,.61,0,4.42,.15,2.32,6830116),a(0,.79,0,2.65,.38,2.13,2110013),a(0,.956,0,2.41,.12,2.18,r).rotation.z=.041*Math.sin(e+1);for(const c of[-1,1]){a(c*1.72,.69,0,1.05,.14,2.31,r).rotation.z=-c*.19,a(c*2.26,.3,0,.12,.19,2.39,lt),a(c*1.28,.8,0,.13,.43,2.16,r).rotation.z=c*.53,a(.08,.81,1.078*c,.11,.31,.06,r);for(const l of[-1,1])E(i+l*1.53,o+.32,s+c*.897,.65,.65,.145,Et,Up),E(i+l*1.53,o+.32,s+c*.974,.32,.32,.024,lt,Up),a(l*2.27,.53,.74*c,.085,.14,.36,l>0?16768421:12067864),a(l*.69,.82,c*1.071,.032,.24,.02,10071220).rotation.z=c*.51}for(let c=0;c<5;c++)a(Math.sin(e+c)*.94,1.017,.34*(c-2),.36,.034,.12,7419680).rotation.y=c}for(const n of[-1,1]){const t=49+n*4.75;for(let e=-7;e<=7;e++){if(e%2===0)continue;const i=e*.934;E(i,Qt(i,t)-.06,t,.96,.13,1.63,Math.abs(e)>5?se:lt).rotation.x=n*.381;for(const s of[-.49,0,.49])E(i,Qt(i,t+s)+.017,t+s,.88,.036,.105,Et).rotation.x=n*.381}}const Ye=new hc(.5);for(let n=0;n<78;n++){const t=n*2*X/78,e=24+Ae()*55;E(115+620*Math.cos(t),-5,120+1250*Math.sin(t),80,e*2,76,6781315,Ye)}function ws(n,t){const e=Qt(n,t);j1(n,t,6,2.1),Me(n,t,.55,.55,4,6635565,e),Hn.push([n,t,1.65,1.65,e+8]);for(let i=0;i<3;i++)E(n+Math.sin(i*3+n)*.54,e+3+i*.98,t+Math.cos(i*2+t)*.48,4-i,3.8,4-i,[2187336,5345352,9878348][i],Ye)}for(let n=0;n<220;n++){const t=Ae()*224-112,e=22+Ae()*127;if(!(t>9&&(e<123||t>51||Math.abs(t-38)<8))&&!(Math.abs(Es(t,e))<11||Math.abs(t)<13&&e<58))if(n%3===0)ws(t,e);else{const i=1+Ae()*4;fh.push([t,e,i*.24,i*.24,i*.29,1,0]),E(t,Qt(t,e),e,i,i*.58,i,7826274,Ye).rotation.y=n}}for(let n=0;n<Math.floor(Ms.lap/6);n++)for(const t of[-1,1]){const[e,i,s]=Ms.route(n*6,t*9.3);if(i<50&&e>-16||Es(e,i)<7)continue;const r=n%8>=5,o=r?.55:.26,a=r?4.7:.26;E(e,Qt(e,i)+.49,i,o,.98,a,n%2?nt:se).rotation.y=s,r||E(e,Qt(e,i)+.91,i,.29,.2,.29,n%2?se:nt),fh.push([e,i,o/2,a/2,1,Math.cos(s),Math.sin(s)])}Wt(Ut,"AIR TIME",-10,3,51,6,1.2,X);for(let n=0;n<5;n++)for(const t of[-1,1])E(t*1.3,Qt(1,56+n*2)+.08,56+n*2,3,.04,.45,nt).rotation.set(-.26,t*.45,0,"XYZ");const u5={x:0,z:0,y:19.8,w:11.3,d:11.9,garage:!0},pl=new Map,d5=(n,t)=>Math.floor(n/32)*128+Math.floor(t/32);function sm(n){const{x:t,z:e,w:i,d:s}=n;for(let r=Math.floor((t-i)/32);r<=Math.floor((t+i)/32);r++)for(let o=Math.floor((e-s)/32);o<=Math.floor((e+s)/32);o++){const a=r*128+o;pl.has(a)||pl.set(a,[]),pl.get(a).push(n)}}sm(u5);function p5(n,t){return pl.get(d5(n,t))?.find(e=>Math.abs(n-e.x)<=e.w&&Math.abs(t-e.z)<=e.d)}function rm(n,t,e,i){return!(Math.abs(t-n.x)>n.w-i||Math.abs(e-n.z)>n.d-i||n.garage&&Math.abs(t)<4.1+i&&Math.abs(e)<4.6+i||n.x===-25&&n.z===-410&&(Math.hypot(t+25,e+406)<5.2+i||Math.hypot(Math.abs(t+25)-6,e+410)<.9+i))}function z0(n,t,e,i=6.5,s=8.5){o5(n,t,e,i,s);const r=e+1.04;sm({x:n,z:t,y:r,w:i,d:s,garage:!1}),E(n,e+.52,t,i*2,1.04,s*2,lt);const o=16761180;for(const a of[-1,1])E(n+a*(i-.2),r+.015,t,.14,.026,s*2,o),E(n,r+.015,t+a*(s-.2),i*2,.026,.14,o),E(n+a*(i-.08),r+.21,t,.16,.42,s*2,lt),E(n,r+.21,t+a*(s-.08),i*2,.42,.16,lt)}const m5=new Pn(2.84,.086,5,32).rotateX(X/2);function om(n,t,e){E(n,t+.033,e,1,.28,1,nt,m5);for(const i of[-1,1])E(n+i,t+.027,e,.47,.04,3.43,nt);E(n,t+.027,e,2,.04,.47,nt)}const $o=[[-125,-90],[125,-290],[-75,-530]],am=[[-75,-210,"FEUERWEHR",15157046,10],[75,-490,"POLIZEI",1336782,13],[125,-170,"STUDIO • MODE",16205736,32],[-25,-410,"DR. FUNKE",7874237,43]],cm=new Qe({color:2573928,roughness:.22,metalness:.36});cm.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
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
    #include <opaque_fragment>`)};for(let n=-200;n<=200;n+=50){for(let t=-646;t<-15;t+=6)Math.abs((t+30)%40)>6&&Math.abs((t+30)%40)<34&&E(n,.025,t,.18,.025,3,nt);if(n!==200)for(let t=-610;t<=-50;t+=40){const e=n+25;if([...$o,...am,[-25,-330],[25,-50]].some(([r,o])=>e===r&&t===o))continue;const i=e===75&&t===-170;if(i||e===-25&&t===-210){const r=i?83:-33,o=i?67:-17;Me(o,t,13,17,17,5531783);for(let l=2;l<17;l+=3)E(o,l,t,13.2,1.5,17.2,en);z0(o,t,17);const a=i?16722330:16728883,c=2612223;E(r,.02,t,15,.04,19,2109514),Me(r,t-9,15,.5,7,lt);for(const l of[-1,1]){Me(r+l*7.25,t,.5,18,7,1646904),Me(r+l*4.9,t+8.8,5.1,.42,6,1581880),E(r+l*4.9,2.8,t+9.04,4.6,3.8,.1,en),E(r+l*2.45,2.5,t+9.08,.22,5,.22,a);for(let h=-8;h<=8;h+=2)E(r+l*6.92,2.8,t+h,.12,5.6,.15,h%4?c:a)}for(let l=-6;l<=6;l+=2)E(r+l,.057,t,.04,.018,17,c),E(r,.057,t+l,14,.018,.04,c);E(r,7,t,15,.38,19,lt);for(const l of[5.1,7.2])E(r,l,t+9.35,15,.16,.18,l>6?c:a);if(Wt(Ut,i?"NEON ARCADE":"EINSATZLEITSTELLE",r,6.12,t+9.53,14.9,1.92,0,i?"#61228b":"#0759a6"),i)for(let l=-1;l<=1;l++){const h=r+l*4,f=[a,se,c][l+1];Me(h,t-6,3,2.65,3.7,1316396),E(h,2.4,t-4.64,2.62,1.87,.15,f),E(h,1.32,t-4.26,3,.32,1,lt),Wt(Ut,["BOWLING","BASKETBALL","TURBO"][l+1],h,3.95,t-4.6,3.5,.7);for(let d=-1;d<=1;d++)E(h+.63*d,1.58,t-4.1,.25,.24,.25,d?f:nt,Ye);if(l===0)E(h,2.42,t-4.48,1.32,1.32,.42,se,Ye);else if(l<0)for(let d=-1;d<=1;d++)E(h+.6*d,2.4,t-4.48,.33,1.34,.2,nt,Ye);else for(let d=0;d<4;d++)for(let u=0;u<6;u++)E(h+(u-2.5)*.38,1.82+d*.38,t-4.5,.38,.38,.1,(d+u)%2?nt:lt)}else{Me(r,t-4,9,2,1.3,lt);for(const l of[-1,1])E(r+l*2,2.2,t-4,3.6,1.8,.3,en),Wt(Ut,l<0?"POLIZEI":"FEUERWEHR",r+l*2,2.2,t-3.8,3.5,.72),E(r+l*4.8,8,t,.3,2,.3,lt),E(r+l*4.8,9,t,.8,.7,.8,c)}continue}e5(e+((e+t/2)%4===0?16.25:-16.25),t),E(e,.115,t,34,.23,24,10988208),Hn.push([e,t,16.3,11.25,1.3]);for(const r of[-1,1]){const o=e+r*7.7,a=8+Math.floor(Ae()*10)*3;Me(o,t,13,17,a,[12618600,9610928,6583944,13878694][Math.floor(Ae()*4)]),z0(o,t,a),E(o,a,t,13.43,.44,17.42,14803151);for(const c of[-1,1]){E(o,1.52,t+c*8.74,4.7,3.04,.2,lt);for(const l of[-1,1])E(o+l*1.12,1.41,t+c*8.88,2.1,2.73,.14,4617877),E(o+l*.27,1.29,t+c*9,.08,.75,.09,nt);E(o,3.05,t+c*9.55,5.51,.19,2.1,1911867)}for(let c=-6;c<=6;c+=3)E(o+r*6.58,a/2,t+c,.16,a,.14,lt);for(let c=2;c<a;c+=3)E(o,c,t,13.12,1.65,17.1,en).material=cm,E(o,c+.84,t,13.2,.09,17.22,11324122);for(let c=-5;c<=5;c+=2.5)E(o+c,a/2,t,.24,a,17.3,13290188);E(o,3.3,t,14,.32,19,r===1?se:lt),ws(e+14.5*r,t+9*r),E(e+15*r,2.7,t-10*r,.17,5.4,.17,lt),E(e+15*r,5.4,t-10*r,1.7,.2,.6,nt)}Wt(Ut,["TURBO","APEX","MOTOR CO."][(-t-50)/40%3],e+7,4.7,t+8.7,8,1.5)}}for(let n=-630;n<-15;n+=40)for(let t=-194;t<200;t+=6)Math.abs(t%50)>6&&Math.abs(t%50)<44&&E(t,.025,n,3,.025,.18,nt);E(327,.015,-70,254,.03,20,3752529);E(444,.015,-202,20,.03,266,3752529);for(let n=208;n<432;n+=8)E(n,.047,-70,4,.02,.23,nt);for(let n=-83;n>-328;n-=8)E(444,.047,n,.23,.02,4,nt);for(const n of[-1,1])E(318,.046,-70+n*9,232,.02,.26,se),E(444+n*9,.046,-206,.24,.02,254,se);for(const[n,t,e,i]of[[452,-70,-X/2,"←  BOXENGASSE"],[444,-313,0,"BOXEN  ↑"],[444,-92,X,"CITY  →"]]){for(const s of[-1,1])E(n+s*7.6*Math.cos(e),3.7,t-s*7.6*Math.sin(e),.25,7.4,.25,lt);Wt(Ut,i,n,6.6,t,15.6,2.4,e,"#114677")}E(0,.02,0,30,.04,24,7437442);E(0,8.2,0,30,.4,24,lt);const Np=new Qe({color:12779519,emissive:3202303});for(const n of[-1,1]){for(const t of[.45,6.85])E(n*14.12,t,0,.11,.105,23.8,nt).material=Np;E(0,5.91,n*12,17.8,.12,.48,nt).material=Np;for(let t=-16;t<16;t++)for(let e=0;e<2;e++)E((t+.5)*.54,.067,n*(10.65+e*.54),.54,.016,.54,(t+e)%2?Et:nt);for(const t of[-1,1]){for(let e=0;e<9;e++)E(n*9,.52+e*.57,t*12,.39,.2,.6,Et).rotation.z=n*.38;for(let e=-3;e<=3;e++)E(n*6+e*.54,.043,t*6,.048,.014,5.7,3753561);for(let e=0;e<5;e++)E(n*12,2.4+e*.52,t*12,4,.22,.52,2635591)}}for(const n of[-1,1]){Me(15*n,0,.4,24,8,lt),E(14.75*n,1.4,0,.12,.55,24,se),J1(Ut,14.12*n,5.25,0,8.75,-n*X/2);for(let t=-10;t<=10;t+=5)E(14.5*n,4,t,.6,8,.5,5595507),E(0,7.8,t,30,.45,.4,Et),E(n*6,7.5,t,8,.13,.38,16777214).material.emissive.setHex(nt);for(const t of[-1,1]){Me(t*12,n*12,6,.45,8,lt),E(t*9,3,n*12,.35,6,.55,se);for(const e of[-2.4,2.4])E(t*6+e,.055,n*6,.12,.025,6,nt);E(t*6,.06,n*3,4.9,.025,.16,se)}E(0,7,n*12,18,2,.5,lt);for(const t of[-1,1])Wt(Ut,n>0?"02   /   OFFROAD":"01   /   CITY",0,6.94,n*12+t*.28,10,1.78,t>0?0:X)}function Xe(n){const t=i=>n===Ut&&i.material instanceof Qe&&i.material.userData.finish&&!i.material.transparent&&!i.material.emissive.getHex()&&i.material.side===xs&&i.material.roughness===.72,e=new Map;for(const i of n.children)if(i instanceof he&&!i.material.map){const s=i.geometry===ph?80:200,r=n===Ut?[Math.floor(i.position.x/s),Math.floor(i.position.z/s)].join("/"):"",o=i.geometry.uuid+(t(i)?"tint":i.material.uuid)+r;e.has(o)||e.set(o,[]),e.get(o).push(i)}for(const i of e.values()){if(i.length<2)continue;const s=i[0].material,r=t(i[0]),o=r?s.clone():s;r&&(o.color.setHex(16777215),o.onBeforeCompile=s.onBeforeCompile);const a=new ai(i[0].geometry,o,i.length);i.forEach((c,l)=>{c.updateMatrix(),a.setMatrixAt(l,c.matrix),r&&a.setColorAt(l,c.material.color),n.remove(c)}),a.castShadow=a.receiveShadow=!0,n.add(a)}}const Be=9982512,ri=16113578;E(38,.018,-2,28,.035,21,12884325);Me(38,-12,24,.4,4,Be);for(const n of[26,32,38,44,50]){Me(n,-8,.22,8,1.54,Be);for(const t of[-12,-4])Me(n,t,.35,.35,4.2,ri);for(const t of[.4,1.4])E(n,t,-8,.27,.12,8,ri)}for(const n of[-1,1])E(38,4.88,-8+n*2.35,25,.24,5.25,7942953).rotation.x=n*.37,E(38,4,-8+n*4.8,25,.24,.25,ri);Wt(Ut,"REITSTALL",38,5.18,-3,6,1.18);for(const[n,t]of["PFERD","EINHORN","PEGASUS","ALIHORN"].entries()){const e=29+n*6;Wt(Ut,t,e,3.55,-3.6,3.7,.76);for(const i of[-1,1])E(e+i*2.13,.36,-5,1.1,.72,1.4,15051846),E(e+i*2.13,.375,-5,.14,.76,1.42,Be)}Me(26,4.6,2.52,2.7,1.55,5516578);E(26,.14,4.6,2.98,.22,3.18,Be);for(const n of[-1,1]){for(let t=0;t<7;t++){const e=t%2?11623216:13070653;E(26,.35+t*.21,4.6+n*1.35,2.58,.2,.08,e),E(27.27,.35+t*.21,4.6+n*1.015,.082,.2,.67,e)}for(const t of[24.72,27.28])E(t,.92,4.6+n*1.36,.129,1.55,.14,ri);E(27.334,.86,4.6+n*.641,.112,1.29,.135,ri),E(26,2.13,4.6+n*.824,3.25,.182,1.97,1200216).rotation.x=n*.532;for(let t=0;t<8;t++)E(24.59+t*.4,2.218,4.6+n*.824,.052,.054,1.97,2523783).rotation.x=n*.532;E(27.63,2.13,4.6+n*.824,.12,.199,1.97,ri).rotation.x=n*.532}for(let n=0;n<9;n++)E(26,1.62+n*.105,4.6,2.56,.107,2.87-n*.303,Be);E(26,2.64,4.6,3.36,.156,.162,2599589);E(27.327,.85,4.6,.062,1.265,1.146,2496538);E(27.394,1.481,4.6,.107,.115,1.38,ri);E(27.32,.267,4.6,.49,.105,1.16,3509907,Ye);Wt(Ut,"HUNDEHÜTTE",27.68,1.886,4.6,2.17,.515,X/2,"#124447");const Fp=new rn(.42,.5,1,18),g5=new Pn(.426,.061,6,20).rotateX(X/2);for(const n of[-1,1]){const t=4.6+n*1.54;if(E(27.77,.172,t,.79,.263,.79,n<0?13124401:1281994,Fp),E(27.77,.303,t,.794,.793,.794,15397096,g5),E(27.77,.292,t,.762,.025,.762,n<0?7485733:4975871,Fp),n<0)for(let e=0;e<28;e++){const i=Math.sqrt(e)*.052;E(27.77+Math.sin(e*2.4)*i,.39-.25*i,t+Math.cos(e*2.4)*i,.117,.091,.119,e%2?9194534:13533250,Ye)}else E(27.86,.312,t+.072,.064,.013,.26,nt,Ye)}E(26.56,.529,2.677,.82,1,.629,15308089,Ye);E(26.56,1,2.677,.16,.12,.59,ri);E(26.91,.54,2.677,.11,.43,.65,2321511);E(26.99,.53,2.677,.057,.12,.328,nt);for(const n of[-1,1])E(27,.53,2.677+n*.159,.07,.217,.132,nt,Ye);E(26.91,.201,6.51,.34,.34,.34,12315186,Ye);function gr(n,t,e=0){return Math.abs(n-120)<14.2+e&&Math.abs(t-529)<15+e||Math.abs(n+350)<9+e&&Math.abs(t+254)<7+e?!0:Math.abs(n+417)<12+e&&[-217,-245,-273].some(i=>Math.abs(t-i)<11+e)||Math.abs(n+275)<1+e&&Math.abs(t+270)<8+e||Math.abs(n-83)<7.5+e&&Math.abs(t+170)<9.5+e||Math.abs(n+33)<7.5+e&&Math.abs(t+210)<9.5+e||Math.abs(n)<15+e&&Math.abs(t)<12+e||n>50-e&&n<72+e&&Math.abs(t)<6.4+e||Math.abs(n-38)<12.6+e&&Math.abs(t+8)<5+e}function x5(){E(25,.015,-50,34,.028,24,5858378),Me(22,-50,12.9,8.2,3.83,15985631);for(let s=1;s<20;s++)E(22,s*.19,-50+4.106,12.9,.012,.014,12828083);for(const s of[-1,1]){for(let r=0;r<20;r++)E(22,3.85+.165*r,-50,12.88,.17,8.2-r*.41,15985631);E(22,5.38,-50+s*2.18,13.55,.18,5.59,3289652).rotation.x=s*.65;for(let r=0;r<37;r++)E(22-6.55+r*.363,5.46,-50+s*2.18,.052,.09,5.61,4670530).rotation.x=s*.65}Hn.push([22,-50,6.65,4.35,8.4]),E(22-3.6,7.14,-51,.78,1.42,.8,3289652),E(22-3.6,7.9,-51,.96,.15,.98,Et);for(const[s,r]of[[-4.28,2.42],[2.42,.83],[4.37,.92]])E(22+s,1.95,-50+4.16,r+.22,1.84,.16,Et),E(22+s,1.95,-50+4.25,r,1.64,.055,12211485),E(22+s,1.95,-50+4.3,.09,1.69,.06,3289652),E(22+s,2.1,-50+4.3,r,.08,.06,3289652),E(22+s,1,-50+4.3,r+.35,.1,.4,nt);E(22-.9,1.4,-50+4.22,2.48,2.76,.22,Et),E(22-.52,1.28,-50+4.36,1.02,2.53,.1,3488830),E(22-.52,1.77,-50+4.44,.78,1.25,.04,en);for(let s=0;s<3;s++)E(22-.9,.08+s*.12,-50+5.25-s*.34,3,.16+s*.24,.44,12566198);Me(31,-50,5,8,3.1,15985631);for(let s=0;s<14;s++)E(31,.12+.193*s,-50+4.12,4.48,.174,.14,lt);E(31,3.14,-50,5.25,.15,8.5,3289652),Wt(Ut,"GRUSELHAUS ALBERSDORF",23,3.41,-50+4.39,9.2,1.03,0,"#561416");for(let s=0;s<8;s++){const r=16.2+s*2.23,o=-50+5.9+s%2*.48;E(r,.31,o,.74,.62,.7,se,Ye),E(r,.65,o,.1,.18,.1,Be);for(const a of[-1,1])E(r+a*.105,.38,o+.311,.09,.11,.08,Et).rotation.z=a*.48;E(r,.23,o+.312,.21,.05,.06,Et)}for(const s of[-1,1])ws(25+s*14,-51)}x5();E(-29,.025,-5,15,.05,15,lt);for(let n=0;n<48;n++){const t=n*X/24;E(-29+6*Math.cos(t),.067,-5+6*Math.sin(t),.3,.025,.78,nt).rotation.y=-t}for(const n of[-1,1])E(-29+n*1.6,.062,-5,.74,.025,5,16762165);E(-29,.063,-5,3.6,.026,.72,16762165);function zp(n,t,e,i=!1){const s=Math.ceil(e/3);for(let r=0;r<=s;r++){const o=e*(r/s-.5);E(n+(i?0:o),.7,t+(i?o:0),.18,1.4,.18,Be)}for(const r of[.5,1.09])E(n,r,t,i?.12:e,.17,i?e:.12,ri);Hn.push([n,t,i?.1:e/2,i?e/2:.1,1.5])}for(const[n,t,e,i]of[[38,31,26,32],[72,27,26,24],[72,58,26,24]]){const s=(e-8)/2;for(const r of[-1,1]){zp(n+r*e/2,t,i,!0);for(const o of[-1,1])zp(n+r*(s+8)/2,t+o*i/2,s)}if(n===38){E(n,.02,t,e,.04,i,15121283),Wt(Ut,"REITPLATZ",n+8,1.55,14.86,5,1,X);for(const r of[-1,1])for(let o=0;o<5;o++)E(n+r*8,.09,25+o*2,3,.14,.18,o%2?nt:se)}else{for(let r=0;r<4;r++)E(n+9,.39,t+r*1.4,1.5,.78,1.2,14656316);E(n-9,.31,t,1.36,.62,3.25,Be),E(n-9,.64,t,1.16,.05,3,5548751)}}Wt(Ut,"TRUCKS  /  REITWEG",20,2,23,7,1.16,X);for(let n=32;n<121;n+=8)E(11,.7,n,.17,1.4,.17,Be),E(11,1.18,n,.21,.22,.21,se);Wt(Ut,"JAGDHÜTTE",45,2,116,6,1.1,X/2);const ph=new In(.5,1,12).toNonIndexed(),el=ph.attributes.position;for(let n=0;n<el.count;n++){const t=el.getX(n),e=el.getZ(n);if(Math.hypot(t,e)<.1)continue;const i=Math.round(Math.atan2(t,e)*6/X)%2;el.setXYZ(n,t*(i?1.12:.72),i?-.54:-.24,e*(i?1.12:.72))}ph.computeVertexNormals();for(let n=0;n<1780;n++){const t=55+Ae()*172,e=80+Ae()*450;if(t>102&&t<174&&e>510||gc(t,e)||mc(t,e)<7||e>222&&Math.abs(t-Ru(e))<7||Math.hypot(t-88,e-122)<13||Math.abs(e-Pu(t))<6||t<60&&e<107)continue;const i=5+Ae()*7;j1(t,e,i,2.55),Me(t,e,.49,.5,i*.65,6305312),Hn.push([t,e,1.4,1.4,i+1]);for(let s=0;s<3;s++)E(t,i*(.42+.18*s),e,4.8-s,i*.52,4.8-s,(n%3?[1196851,2319165,4556104]:[1590337,2385753,5478245])[s],ph).rotation.y=n+s*.46}Me(88,125,10,7,3.7,Be);for(let n=0;n<16;n++)E(88,.13+n*.23,125,10.26,.19,7.22,n%2?7684136:8865316);for(const n of[-1,1])E(88,4.57,125+n*2.16,11.5,.27,5.04,3622707).rotation.x=n*.49,E(88+n*3,2,121.31,1.74,1.55,.24,ri),E(88+n*3,2,121.16,1.52,1.31,.1,16756802),E(88+n*3,2,121.09,.1,1.32,.08,Be),E(88+n*3,2,121.09,1.52,.1,.08,Be);for(let n=0;n<12;n++)E(88,3.7+n*.16,125,10,.16,7-n*.56,Be);Hn.push([88,125,5.7,4.5,6.5]);E(88,1.38,121.26,1.65,2.76,.22,4203545);E(88.56,1.26,121.12,.12,.12,.14,16764525);E(88,.09,120.66,3,.18,1.58,Be);E(91.4,5.51,125,.78,2.17,.9,lt);Wt(Ut,"JAGDHÜTTE",88,3,121,4.2,.78,X,"#164937");Wt(Ut,"JAGDHÜTTE",45,2,116,6,1.1,-X/2);for(const[n,t]of[[45,116],[20,23]])E(n,1,t,.16,2,.16,Be);function Lu(n,t,e,i){const s=Qt(n,t);E(n,s+.51,t,i?.22:e,1.1,i?e:.22,lt),E(n,s+1.09,t,i?.28:e,.13,i?e:.28,se),E(n,s+.67,t,i?.3:1.55,.28,i?1.55:.3,nt)}for(const n of[Xn.west,Xn.east])for(let t=Xn.north;t<Xn.south;t+=5)Lu(n===Xn.west&&t>=-413&&t<-128?-505:n,t+2.5,5,!0);for(const n of[Xn.north,Xn.south])for(let t=Xn.west;t<Xn.east;t+=5)Lu(t+2.5,n,5,!1);for(const n of[-413,-128])for(let t=-505;t<Xn.west;t+=5)Lu(t+2.5,n,5,!1);function mh(n,t,e,i=!1){for(let s=-e/2;s<=e/2;s+=2)E(n+(i?0:s),8.94,t+(i?s:0),.16,1.08,.16,lt);for(const s of[.3,1.06])E(n,8.4+s,t,i?.18:e,.16,i?e:.18,se)}mh(-15,-4.5,15,!0);mh(15,0,24,!0);mh(0,12,30);mh(0,-12,30);const Er=2280424,Li=15157046,gh=1476477,xh=5.6,_h=9,Iu=Math.atan(xh/_h);E(-5.5,13.83,0,19,.34,24,lt);for(const n of[-1,1]){E(9.5,13.83,n*8.25,11,.34,7.5,lt),n>0?E(n*14.8,14,0,.32,11.2,24,4216422):(E(-14.8,14,-4.5,.32,11.2,15,4216422),E(-14.8,16.8,7,.32,5.6,10,4216422));for(const t of[-11.8,-5,n>0?5:3,11.8])E(n*14.5,14,t,.52,11.2,.52,1780793);for(const t of[n>0?8.7:14,14.3,19.5])E(n*15,t,0,.25,.32,24,se);for(const t of[-7,0,7])for(const e of[-9,-2,9])(t||e!==-2)&&E(e,19.32,t,5,.09,.36,nt),(e<0||t!==0)&&E(e,13.57,t,5,.09,.36,nt);E(0,14.53,n*11.9,30,1.06,.22,lt),E(0,15.08,n*11.9,30,.1,.24,se),E(0,19.1,n*11.9,30,1,.42,lt),Wt(Ut,"02  /  SERVICE",0,19.1,n*12.14,10,1.22,n<0?X:0),Wt(Ut,"01  /  WASCHHALLE",0,13.33,n*12.14,10,1.22,n<0?X:0)}om(-7.65,19.8,0);om(7.65,19.8,0);for(const n of[-1,1])E(n*9.625,19.6,0,11.25,.4,24.5,lt),E(0,19.6,n*8.375,8,.4,7.75,lt),E(n*4,17.42,0,.14,.83,Math.hypot(9,5.8),se).rotation.x=-Math.atan2(5.8,9),E(n*4,20.23,0,.16,.86,9,lt),E(n*4,20.7,0,.2,.1,9,Er);E(0,16.71,0,8,.32,Math.hypot(9,5.8),5400188).rotation.x=-Math.atan2(5.8,9);E(0,20.25,-4.5,8,.9,.16,se);Wt(Ut,"↑  AUTO-SHOW",0,18.55,-4.68,7,1.1,X);for(let n=-3;n<=3;n+=2)for(const t of[-1,1])E(.65*t,16.94+n*5.8/9,n,1.6,.035,.23,16764980).rotation.set(-Math.atan2(5.8,9),t*.46,0);E(13.45,13.83,0,3.1,.34,9,lt);E(8,11.04,0,8,.32,Math.hypot(_h,xh),6518918).rotation.x=Iu;for(const n of[4,12])E(n,11.2,0,.18,5.6,9,lt),E(n,11.9,0,.2,.22,Math.hypot(_h,xh),se).rotation.x=Iu,E(n,14.56,0,.19,1.12,9,lt),E(n,15.15,0,.22,.11,9,se);E(8,14.55,4.5,8,1.1,.22,lt);Wt(Ut,"↑  SERVICE",8,13.35,4.74,7.5,1.2);Wt(Ut,"↓  WÄSCHE",8,18.3,-4.55,7,1,X);for(let n=-3;n<=3;n++)for(const t of[6.6,9.4])E(t,11.24-n*xh/_h,n,.25,.05,.79,nt).rotation.x=Iu;Wt(Ut,"←  ZUM SERVICE",-7.5,11.38,11.65,7,1.12,X);Wt(Ut,"WERKSTATT  ←",8,16.75,-11.65,7,1.12);Wt(Ut,"ZUR AUSFAHRT  →",8,11.38,11.65,7,1.12,X);for(const n of[-7.5,8])for(const t of[-1,1])E(n+t*3,10.05,11.77,.12,3.3,.12,lt);for(const n of[-1,1])E(8+n*3,15.4,-11.77,.12,2.8,.12,lt);const lm=[],po=new rn(.5,.5,1,20);for(const n of[-1,1]){for(const e of[-3,3])E(-7.5+n*3.1,10.55,e,.46,4.3,.55,Er),E(-7.5,12.67,e,6.65,.45,.6,Er),Wt(Ut,"WASCHEN",-7.5,12.65,e+n*.34,5,.83,n<0?X:0,"#075266");E(-7.5+n*2.7,8.48,0,.15,.16,7,nt);const t=new ee;qt.add(t),lm.push(t),t.position.set(-7.5+n*2.34,10.32,0);for(let e=0;e<14;e++){const i=-1.52+e*.235;D(t,0,i,0,1.42,.235,1.42,e%2?Er:1465506,po);for(let s=0;s<6;s++){const r=s*X/3+e*.26;D(t,Math.sin(r)*.74,i,Math.cos(r)*.74,.22,.21,.38,e%3?5499133:nt).rotation.y=r}}Xe(t)}const Mr=new ee;qt.add(Mr);Mr.visible=!1;const hm=new fc(.5,0),Du=new ai(hm,new xn({color:15138047}),90),Ll=new ai(hm,new xn({color:4377343}),110);Du.frustumCulled=Ll.frustumCulled=!1;Mr.add(Du,Ll);const nl=new De;function _5(n,t,e=!1){if(Mr.visible=t,!!t){Mr.rotation.y=e?X/2:0,e?Mr.position.set(-350,-8.4,-261.5):Mr.position.set(0,0,0),lm.forEach((i,s)=>i.rotation.y=(s?1:-1)*n*6);for(const i of[Du,Ll]){for(let s=0;s<i.count;s++){const r=i===Ll,o=(s*.618+n*(r?1.45:.66))%1,a=s%2?1:-1,c=s*19.7,l=.12+.14*Math.abs(Math.sin(c));nl.position.set(-7.5+a*(r?2.65-o*1.5:1.91+.48*Math.sin(c)),r?12.32-3.85*o:8.6+.77*Math.sin(X*o),(r?2.88:3.26)*Math.cos(s*3.7)),nl.scale.set(r?.067:l,r?.41:l,r?.067:l),nl.updateMatrix(),i.setMatrixAt(s,nl.matrix)}i.instanceMatrix.needsUpdate=!0}}}for(const n of[-1,1]){const t=-8+n*3.1;E(t,16,0,.52,4,.72,se),E(t,14.24,0,1,.48,1.22,lt),E(t,15.7,.39,.27,.54,.11,Et),E(t,15.79,.46,.12,.12,.06,5635970),E(-8+n*1.4,14.08,0,1.12,.16,6.4,15225386);for(let e=-3;e<=3;e++)E(-8+n*1.4,14.17,e,.92,.035,.16,3423044);E(-8,18.27,n*2.4,6.6,.94,.18,lt),Wt(Ut,"HEBEBÜHNE",-8,18.27,2.52*n,6,.84,n<0?X:0)}E(-13.65,14.75,0,1.5,1.5,10,Li);E(-13.65,15.56,0,1.8,.16,10.4,12635090);E(-14.35,17,0,.18,2.55,10,1648691);for(let n=-4;n<=4;n++){for(let t=0;t<3;t++)E(-12.86,14.34+.42*t,n,.1,.1,.73,nt);E(-14.14,17,n,.14,1.35,.14,12045786),E(-14.14,16.37,n,.18,.54,.24,n%2?Li:se),n%2?E(-14.11,17.64,n,.27,.27,.68,9742779):E(-14.11,17.65,n,.42,.42,.14,nt,new Pn(.5,.15,5,10)).rotation.y=X/2}for(const n of[56,66]){const t=n===66,e=t?gh:2651821;E(n,.04,0,10,.08,12,t?12704726:11244405);for(const i of[-1,1]){Me(n+i*4.8,0,.3,11.8,4.25,t?15789786:Be),E(n,4.27,3*i,10.4,.28,6.28,9322800).rotation.x=i*.14,Wt(Ut,t?"TIERARZT":"PFLEGEPLATZ",n,3.54,i*6.32,7,.83,i<0?X:0,t?"#10665b":"#294e68"),E(n+i*3.95,.65,0,1.22,1.3,6.4,e),E(n+i*3.95,1.35,0,1.39,.14,6.6,ri);for(let s=-2;s<=2;s++){E(n+i*3.29,.78,s,.07,.07,.68,nt);const r=n+i*3.94;D(Ut,r,1.65,s,.31,.48,.31,s%2?nt:e,po),D(Ut,r,1.94,s,.18,.14,.18,s%2?e:nt,po)}}if(t){for(const i of[-1,1])E(n+3.99,2.55,i*6,.42,1.56,.14,Li),E(n+3.99,2.55,i*6,1.56,.42,.14,Li);E(n-4.5,2.75,0,.21,1.7,2.9,Et);for(let i=0;i<13;i++)E(n-4.37,2.7+.26*Math.sin(i*1.7),-1.2+i*.2,.04,.08,.23,7864233).rotation.x=.93*Math.cos(i*1.7);for(let i=0;i<4;i++)D(Ut,n+3.92,1.56+i*.28,2.65,.59,.27,.59,nt,po)}else{for(const i of[-1,1]){D(Ut,n+i*3.65,.44,4,.92,.88,.92,3235462,po),D(Ut,n+i*3.65,.89,4,.83,.03,.83,5293564,po);for(let s=0;s<4;s++){E(n+i*4.45,2.66,s-1.6,.17,1.05,.17,ri),E(n+i*4.32,2.15,s-1.6,.33,.31,.71,se);for(let r=0;r<6;r++)E(n+i*4.05,2.1,s-1.9+r*.11,.29,.26,.055,5452840)}}for(let i=0;i<4;i++)E(n-3.9,1.51+i*.17,2.68,.88,.16,.68,i%2?nt:Er);D(Ut,n+4.43,2.6,3.83,1.3,1.3,.22,2538907,new Pn(.5,.088,7,22)).rotation.y=X/2}}for(let n=0;n<90;n++){const t=105+Ae()*117,e=17+Ae()*58;gc(t,e)||ws(t,e)}for(let n=0;n<4;n++){const t=29+n*6;E(t,4.5,-16,6.1,.3,7,7942953),Me(t,-19,.3,.3,4.5,Be),Me(t-3,-16,.25,6,1.5,Be)}Me(-25,-331,28,14,7,2435622);E(-25,6,-322,29,.45,5,Et);for(let n=-14;n<=14;n++)E(-25+n,3.2,-323.9,.11,6.4,.21,4344384);for(const n of[-39,-28,-22,-11])E(n,3,-321,.5,6,.5,lt);Wt(Ut,"WKST   /   WÄCHTERKASTE",-25,5.25,-320,15,1.4,0,"#191f19");for(const[n,t]of[2,3,5,1,7,8,10].entries()){const e=-37+n*4,i=new B1().load("./"+t+".webp");i.colorSpace=un;const s=new he(new $n(3.35,3.35),new xn({map:i,transparent:!0}));s.position.set(e,2.52,-321.8),Ut.add(s),E(e,.52,-322,3.6,.98,2,lt),E(e,4.43,-322,3.2,.08,.28,nt)}for(const n of[-33,-17]){const t=new he(new $n(10.7,4.4),new O1({color:12381439,transparent:!0,opacity:.13,depthWrite:!1}));t.position.set(n,2.3,-320.65),Ut.add(t)}Hn.push([-25,-322,14,1.5,7]);for(let n=0;n<750;n++){const t=234+Ae()*218,e=28+Ae()*408;if(mc(t,e)<8)continue;const i=Qt(t,e);if(i<29)ws(t,e);else{const s=2+Ae()*7;E(t,i,e,s,s*1.35,s,6911610,Ye).rotation.y=n,Hn.push([t,e,s*.38,s*.38,i+s*.7])}}function Zi(n,t,e="",i=0){const s=Qt(n,t);E(n,s+1,t,.2,2,.2,Be),E(n,s+1.65,t,.24,.34,.24,nt),E(n,s+1.65,t,.25,.16,.25,Li),e&&Wt(Ut,e,n,s+2.35,t,5.4,.95,i,"#154f44")}for(let n=65;n<350;n+=16)Zi(n,Ka(n)-4.5),Zi(n,uh(n)+4.5);for(let n=249;n<532;n+=17)Zi(Ru(n)+4.6,n);for(let n=-X/2;n<X/2;n+=.23){const t=(Ka(350)+235)/2;Zi(350+(240-t)*Math.cos(n),t+(240-t)*Math.sin(n))}Zi(98,Ka(98)+4.8,"BERGPASS ↑",-X/2);Zi(143,uh(143)+5,"← SEE   •   STALL ↑",X/2);Zi(42,uh(42)+5,"STALL →",X/2);Zi(151,244,"SEE ↑",X);Zi(420,175,"GIPFELWEG",X);for(let n=0;n<130;n++){const t=-208+Ae()*184,e=163+Ae()*357;Es(t,e)>15&&!dh.some(([i,s,r,o])=>Math.hypot((t-i)/r,(e-s)/o)<1.4)&&ws(t,e)}for(let n=0;n<400;n++){const t=Ae()*2*X,e=qs(t)+8+Ae()*38,i=140+e*Math.sin(t),s=706+e*Math.cos(t);Es(i,s)<13||s>893||s<590&&Math.abs(i-140)<88||ws(i,s)}for(const n of[3,11]){for(let t=-39;t<=-15;t+=3)E(t,(t+39)*.35+.53,n,.15,1.06,.15,lt);for(const t of[.3,1])E(-27,4.2+t,n,25.44,.15,.16,se).rotation.z=Math.atan(.35)}E(-27,4.04,7,25.44,.32,8,lt).rotation.z=Math.atan(.35);Wt(Ut,"WÄSCHE ↑",-38,5.7,7,7,1,-X/2);const vh=document.createElement("canvas");vh.width=2048;vh.height=320;const ln=vh.getContext("2d");ln.lineJoin="round";const Uu=new Path2D("M 25 40 Q240 130 390 42 L2000 24 L1890 255 L455 302 Q300 302 68 189 L304 210 Q167 177 25 40 Z");ln.lineWidth=25;ln.strokeStyle="#13182f";ln.stroke(Uu);ln.fillStyle="#ce2535";ln.fill(Uu);ln.lineWidth=9;ln.strokeStyle="#ff9f20";ln.stroke(Uu);ln.fillStyle="#ffbf23";ln.fill(new Path2D("M140 90 Q290 160 500 81 L390 153 L460 240 L188 154 L324 174Z"));ln.transform(1,-.018,-.22,1,0,0);ln.font="1000 193px Arial, sans-serif";ln.textAlign="center";const xc=ln.createLinearGradient(0,100,0,255);xc.addColorStop(0,"#fffde3");xc.addColorStop(.51,"#fff19c");xc.addColorStop(.52,"#ffbf1e");xc.addColorStop(1,"#ff832a");for(let n=12;n>=0;n-=3)ln.lineWidth=19,ln.strokeStyle="#351740",ln.strokeText("ULTIMATIVE GARAGE",1194,245+n,1420),ln.fillStyle=n?"#8b2c33":xc,ln.fillText("ULTIMATIVE GARAGE",1194,245+n,1420);const Nu=new bs(vh);Nu.colorSpace=un;Nu.anisotropy=4;for(const n of[-1,1]){const t=new he(new $n(29,4.35),new xn({map:Nu,alphaTest:.35}));t.position.set(0,20.4,n*18.87),t.rotation.y=n>0?0:X,Ut.add(t),E(0,20.4,n*18.4,22,2.3,.46,lt)}Hn.push([-75,-198.5,1.2,2.4,3],...Array.from({length:6},(n,t)=>[451,-441+t*12,2.4,1.15,1.4]),[448,-429,.7,1.4,3],[455,-411,.55,36,5]);for(const n of[-1,1]){E(0,19.6,n*13.7,30.5,.4,2.9,lt);for(const[t,e]of[[13.52,20.25],[16.65,22.7]])E(0,(e+19.36)/2,n*t,23,e-19.36,3.2,Et),E(0,e-.09,n*(t-1.62),23,.15,.06,Er);E(n*13.34,20,0,4,.45,24,Et),E(n*11.32,20.12,0,.06,.18,24,se)}const ml=16205736,$i=2549471;for(const[n,t,e,i,s]of am){Me(n,t,27,15,s,i),z0(n,t,s,13.5,7.5);for(let r=8;r<s;r+=3)E(n,r,t,27.34,1.84,15.4,en),E(n,r+.96,t,27.6,.15,15.55,n===-25?$i:nt);for(let r=-1;r<=1;r++){E(n+r*8,2.72,t+7.61,7.36,5.44,.18,lt);for(let o=0;o<5;o++)E(n+r*8,.68+o,t+7.73,6.87,.78,.12,r===0?en:7506074)}if(Wt(Ut,e,n,6.5,t+7.95,21,1.96),i===ml)for(const r of[-1,1])E(n+8*r,3,t+7.93,2.3,3.8,.26,ml),E(n+8*r,4,t+7.93,4.1,1.3,.28,ml)}for(const n of[-1,1]){const t=new qo(Array.from({length:42},(e,i)=>new I(-25+n*(10+2*Math.cos(i*.52)),6+i,-400+1.2*Math.sin(i*.52))));qt.add(new he(new lh(t,92,.64,9),new Qe({color:$i,emissive:549988}))),E(-25+6*n,47,-410,.32,10,.32,lt),E(-25+6*n,52,-410,2,2,2,$i,Ye)}const Il=new ee;qt.add(Il);const v5=new jn(.5,16,12);function Ve(n,t,e,i,s,r,o,a){return D(n,t,e,i,s,r,o,a,v5)}function Lr(n,t,e,i=Il){const s=new ee;return i.add(s),s.position.set(n,t,e),s}const Ai=Lr(-25,48,-406);Ai.rotation.x=.32;Ve(Ai,0,0,0,10,10,8,16759938);Ve(Ai,0,-1,4,2,1.45,1.36,16291673);Ve(Ai,0,-2.16,3.55,3.55,1.12,.51,Et);Ve(Ai,0,-2,3.78,2.77,.5,.21,nt);D(Ai,0,.62,3.8,2,.61,.8,lt);const di=Lr(-25,18,-400),La=4404577,Ia=9532308;Ve(di,0,0,0,4.2,4.6,2.6,La);Ve(di,0,-.17,1,3.1,3.1,1.2,Ia);Ve(di,0,1.85,.54,3.18,3.25,2.64,La);Ve(di,0,1.42,1.82,2.33,1.43,1.14,Ia);const fm=[],Ja=Lr(-32,18,-400);Ve(Ja,0,-.62,0,3.25,3,2.7,16021526);Ve(Ja,0,.69,.28,2.4,2.34,2.6,16758072);const um=[],dm=Lr(-18,20,-400),pm=Array.from({length:23},(n,t)=>{const e=Lr(0,-t*.49,0,dm),i=t===0?2.36:1.55-t*.058;return Ve(e,0,0,0,i,t===0?2.12:.96,i,t%4?1292930:12184888),e});for(const n of[-1,1]){const t=n*2.15;Ve(Ai,t,.65,3.66,4.72,4.32,1.57,lt),Ve(Ai,t,.65,4.15,3.92,3.47,1.04,$i),Ve(Ai,t-.55,1.38,4.59,1.46,.56,.25,nt).rotation.z=.62;for(let i=0;i<5;i++)D(Ai,n*(.66+i*1.14),4.31-i*.49,0,2.7,6,3.7,nt,new In(.5,1,7)).rotation.z=-n*(.11+.28*i);Ve(di,n*1.5,2,.49,.79,.93,.6,Ia),Ve(di,n*.62,2.32,1.71,.76,.72,.44,nt),Ve(di,n*.56,2.31,1.91,.37,.45,.18,Et),Ve(di,n*.33,1.53,2.35,.27,.19,.12,Et),Ve(di,n*.96,-2,0,1.48,1.88,1.68,La),Ve(di,n*1.13,-2.83,.21,1.55,.88,1.52,Ia);const e=Lr(n*1.45,.78,0,di);fm.push(e),Ve(e,n*.66,.63,0,1.96,2.76,1.83,La).rotation.z=-n*.59,Ve(e,n*1.32,2.04,-.35,1.42,2.26,1.53,La),Ve(e,n*1.32,3.35,-.65,1.45,1.48,1.39,Ia);for(const i of[Ja,pm[0]])Ve(i,n*.54,.53,1.16,.94,1,.65,nt),Ve(i,n*.51,.51,1.46,.45,.53,.27,Et);for(let i=0;i<4;i++){const s=Lr(n,1-i*.77,0,Ja);um.push(s),D(s,n*.74,.33,0,1.72,.28,.31,Et).rotation.z=n*.42,D(s,n*1.82,.31,-.18,1.19,.28,.35,16683564).rotation.z=-n*.57}}Xe(Ai);function M5(n,t){Il.visible=Math.hypot(t.x+25,t.z+410)<230,Il.visible&&(Ja.position.y=24+11*Math.sin(n*.38),um.forEach((e,i)=>e.rotation.z=.31*Math.sin(n*5+i*2)),di.position.y=24+12*Math.sin(n*.29+2)+.18*Math.cos(6*n),fm.forEach((e,i)=>e.rotation.z=(i?1:-1)*.48+.65*Math.sin(3*n)),dm.position.y=30+9*Math.sin(n*.37+4),pm.forEach((e,i)=>{e.position.x=1.08*Math.sin(2.4*n-i*.38),e.rotation.z=-.52*Math.cos(2.4*n-i*.38)}))}for(const[n,t]of $o){E(n,.008,t,34,.016,24,6581882);for(const e of[-1,1]){ws(n+e*13,t-8);for(let i=0;i<4;i++)E(n+e*(6+i*3),.028,t+5,.12,.02,6,nt)}Me(n,t,8,4,3.65,16754233),E(n,2,t+2.06,6.9,2.5,.18,lt),E(n,1.24,t+2.45,7.6,.24,1.2,nt);for(let e=-4;e<=4;e++)E(n+e,3.52,t+1.5,1,.29,3.6,e%2?Li:nt).rotation.x=.15;Wt(Ut,"POMMES • BURGER",n,4.26,t+2,8,1.21);for(let e=-2;e<=2;e++)E(n+e,1.56,t+2.42,.51,.36,.53,16765532,Ye),E(n+e,1.57,t+2.42,.54,.11,.58,Li)}function mm(n,t){E(n,1.18,t,.61,.8,.42,gh),E(n,1.85,t,.52,.56,.52,16760195),E(n,2.16,t,.63,.16,.71,Li);for(const e of[-1,1])E(n+.13*e,1.88,t+.27,.06,.07,.05,Et),E(n+.36*e,1.28,t+.18,.19,.53,.2,16760195)}$o.forEach(([n,t])=>mm(n,t+2.08));const Qa=new ee;qt.add(Qa);const gm=new O1({color:4775679,transparent:!0,opacity:.18,depthWrite:!1,side:zn}),xm=[],O0=new Qe({color:12582911,emissive:1424343}),y5=new rn(.29,.5,1,6);for(const n of[-1,1]){Me(120+n*4.5,529,.15,30,7,2126491).material=gm,Me(120+n*14,529,.36,30,10,802907),E(120+n*9.25,.12,529,9.4,.24,30,13741686);for(let t=0;t<40;t++){const e=120+n*(5.6+Ae()*7),i=515+Ae()*28,s=.68+Ae()*1.34,r=Ae()-.5;E(e,.42,i,1.9,1,1.52,3764588,Ye);const o=[3196840,11987814,16742763,13461999][t%4];for(const a of[-1,0,1]){const c=E(e+a*.26,.74+s*.36,i+a*.12,.24,a?s*.68:s,.23,o,y5);c.rotation.z=r-a*.42}}for(let t=0;t<=10;t++)E(120+n*4.5,3.5,514+t*3,.22,7,.25,lt),E(120+n*4.35,3.5,514+t*3,.065,7,.09,$i).material=O0;for(const t of[.24,6.83])E(120+n*4.32,t,529,.14,.12,30,$i).material=O0;E(120+n*3.82,.076,529,.22,.025,30,16760384)}for(const n of[514,544]){for(const e of[-1,1])Me(120+e*9.25,n,9.5,.28,10,1141897);E(120,8.5,n,9,3,.34,lt);const t=n===514?-1:1;Wt(Ut,"AQUARIUM",120,8.35,n+t*.25,16,2.1,t<0?X:0);for(const e of[-1,1]){for(let i=0;i<4;i++)E(120+e*(6+i*2.1),3.6,n+t*.2,1.76,5.7,.1,1414825);E(120+e*9.2,6.75,n+t*.24,9.4,.13,.14,$i).material=O0}}E(120,10,529,28.5,.3,30.5,1197672);E(120,7,529,9,.1,30,$i).material=gm;for(let n=0;n<10;n++)E(120,6.94,514+n*3,9,.12,.19,lt),E(120,.02,515.5+n*3,8.98,.08,2.965,n%2?7510950:8039096);for(let n=0;n<80;n++){const t=new ee,e=[se,$i,ml,16772198,6396412][n%5];if(Qa.add(t),xm.push(t),n%7===0){D(t,0,0,0,.92,.6,.92,e,new jn(.5,12,8,0,2*X,0,X/2));for(let i=-2;i<=2;i++)D(t,i*.14,-.38,0,.045,.84,.06,e)}else{D(t,0,0,0,.37,.52,1.09,e,Ye),D(t,0,0,-.52,.16,.54,.38,e,Ye);for(const i of[-1,1])D(t,i*.12,.07,.29,.098,.1,.1,Et,Ye)}Xe(t)}const Dl=new ai(new jn(.055,6,4),new xn({color:12779519}),110);Qa.add(Dl);Dl.frustumCulled=!1;const S5=new me;function _m(n,t){if(M5(n,t),C5(n,t),Qa.visible=Math.hypot(t.x-120,t.z-529)<95,!!Qa.visible){xm.forEach((e,i)=>{const s=n*(.26+i%4*.048)+i*2.39,r=i%6===1;e.position.set(r?10*Math.sin(s):(i%2?1:-1)*(9+3.2*Math.cos(s)),r?8.67:3.75+1.33*Math.sin(i+n*.64),r?10*Math.cos(s):13*Math.sin(s)),e.position.x+=120,e.position.z+=529,e.rotation.y=r?s+X/2:Math.atan2((i%2?-1:1)*3.2*Math.sin(s),13*Math.cos(s)),i%7===0&&(e.scale.y=.94+.15*Math.sin(n*3+i))});for(let e=0;e<110;e++)Dl.setMatrixAt(e,S5.makeTranslation(120+(e%2?1:-1)*(5.18+e%8),.55+(n*.92+e*.29)%6.68,515+e*13%28));Dl.instanceMatrix.needsUpdate=!0}}for(const n of[-1,1]){Me(146+n*5,529,.25,9,4.5,Be),Me(146+n*3.6,533.5,2.8,.28,4.5,Be);for(let t=0;t<3;t++){E(146+n*4.5,1+t,529,1,.16,6,ri);for(let e=0;e<5;e++)E(146+n*4.4,1.36+t,527+e,.56,.55,.48,e%2?se:gh)}}Me(146,524.5,10,.3,4.5,Be);E(146,4.6,529,11,.4,10,gh);Me(146,527.8,5,1.2,1.26,Be);mm(146,526.8);Wt(Ut,"SEE-SHOP",146,3.74,533.8,8,1.32);for(const n of[-1,1])for(let t=546;t<=565;t+=4)E(140+n*1.93,.44,t,.25,.9,.25,Be);for(let n=0;n<44;n++)E(140,.21,544+n*.49,4,.28,.46,n%2?11036224:12815451);for(const n of[545,563])E(138,1,n,1.1,1.1,.22,se,new Pn(.45,.095,8,20));Zi(143,545,"BOOT ↑",X);for(let n=0;n<6;n++){const t=153+n*8,e=538+n*1.1;E(t,1.28,e,.12,2.56,.12,Be),E(t,2.64,e,4.4,1.12,4.4,n%2?se:Er,new In(.5,1,10)),E(t,.08,e+2,1.5,.1,3,n%2?nt:16756797)}const Fu=new Qe({color:6698781,roughness:.19,metalness:.18}),vm={value:0};function b5(n){vm.value=n}Fu.onBeforeCompile=n=>{n.uniforms.mudTime=vm,n.vertexShader=`varying vec2 clay;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
clay=position.xz;`),n.fragmentShader=`varying vec2 clay; uniform float mudTime;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float drift=sin(clay.x*2.7+sin(clay.y*2.2)+mudTime*.65);
 float streak=sin(clay.y*13.+drift+mudTime)+sin(clay.y*8.-clay.x*2.-mudTime*.7);
 float shine=smoothstep(1.69,2.,streak);
 diffuseColor.rgb*=.88+.12*drift+.08*streak;
 diffuseColor.rgb+=vec3(.18,.13,.09)*shine;`)};const E5=new Qe({color:4269849,roughness:.73}),Mm=new Qe({color:3575196,roughness:.18,metalness:.29});Mm.onBeforeCompile=Fu.onBeforeCompile;for(const[n,t,e,i]of tm)for(const[s,r]of[[1.14,E5],[1,Q1(n,t)?Mm:Fu]]){const o=new vu(1e-4,s,48,9).rotateX(-X/2),a=o.attributes.position;for(let l=0;l<a.count;l++){const h=a.getX(l),f=a.getZ(l),d=Pl(Math.atan2(f,h),n),u=n+e*d*h,g=t+i*d*f;a.setXYZ(l,u,Cu(u,g)+(s===1?.06:.018),g)}o.computeVertexNormals();const c=new he(o,r);c.receiveShadow=!0,qt.add(c)}function w5(n,t,e){if(Pr(n,t)>.02)return;const i=.42+1.04*Ae(),s=i*(.48+.38*Ae()),r=E(n,Qt(n,t)-.06,t,i*2,s*2.2,i*1.78,[7954763,6575953,9797997,5786690][e%4],Ye);r.rotation.y=e*1.82,fh.push([n,t,.35*i,.32*i,s,1,0])}for(let n=0;n<236;n++){const[t,e]=Ms.route(n*Ms.lap/236,6*Math.sin(n*2.14));Math.abs(t)<8&&e<82||w5(t,e,n)}for(const[n,t]of[[-9,-6],[0,-10],[9,-6],[-10,4],[10,4]])Hn.push([13+n,316+t,1.84,1.84,3.25]);Hn.push([13,316,1.35,1.35,2],[18,315,1,.6,1.5],[8,314,.5,.5,1.3]);for(const[n,t,e,i]of dh){for(let s=0;s<20;s++){const r=s*2.4,o=Pl(r,n)*1.13,a=n+e*o*Math.cos(r),c=t+i*o*Math.sin(r);E(a,.07,c,.47,.29,.45,7427653,Ye);for(let l=-1;l<=1;l++)E(a+l*.12,.3,c-.22,.056,.67+.22*Math.sin(s),.068,7504179).rotation.z=l*.34}for(const s of[-1,1])for(let r=0;r<22;r++){const o=t-i-12+r*.8,a=n+s*1.35+1.6*Math.sin(r*.14);Pr(a,o)>.04||(E(a,Cu(a,o)+.058,o,.54,.04,.91,r%3?5716004:7357996).rotation.y=.26*Math.cos(r*.14))}}const T5=(n,t)=>n>248&&n<408&&t<-100&&t>-600&&!(n>380&&t>-418&&t<-295)&&Bo.samples.every(e=>(e.x-n)**2+(e.z-t)**2>21**2),A5=new Pn(.44,.16,6,12).rotateX(X/2);for(let n=0;n<260;n++){const t=247+Ae()*164,e=-600+Ae()*498;if(T5(t,e))if(n%4===0)ws(t,e);else if(n%11===0){for(let i=0;i<6;i++)for(let s=0;s<3;s++)E(t+i-2.5,.18+.33*s,e,1,1,1,i%2?Et:Li,A5);E(t,3,e,.1,6,.1,nt),E(t+1.3,5.2,e,2.6,1.3,.12,Li),E(t+1.6,1,e+1,.63,.94,.46,se),E(t+1.6,1.7,e+1,.52,.52,.52,nt,Ye);for(const i of[-1,1])E(t+1.6+i*.17,.32,e+1,.2,.65,.26,lt)}else for(let i=0;i<15;i++){const s=t+Ae()*5-2.5,r=e+Ae()*4-2;E(s,.26,r,.08,.51,.08,3564080),E(s,.57,r,.33,.32,.32,[nt,16763443,15355252][i%3],Ye)}}for(const[n,t,e,i,s]of[[400,-355,6,44,12],[235,-384,4,16,9],[235,-174,4,16,9],[331,-623,22,4,11]])Hn.push([n,t,e,i,s]);E(-373,-.12,-270.5,266,.24,285,8557652);E(-240,.022,-270,80,.035,18,4345430);for(const n of[-1,1])E(-240,.054,-270+n*8,80,.018,.17,nt);for(let n=-208;n>=-265;n-=8)E(n,.055,-270,4,.02,.22,nt);function R5(){const n=Ut.children.length,t=5334343,e=2635577,i=9542031,s=16762169;E(0,.01,-100,210,.02,200,7504209),E(0,.027,-48,18,.024,168,4345430),E(-25,.028,-73,82,.03,115,7963016),E(17,.028,-62,80,.031,46,7963016);const r=(h,f,d,u,g)=>Hn.push([f-275,-270-h,u/2,d/2,g]);function o(h,f,d,u=!1){r(h,f,u?.36:d,u?d:.36,3.8);const g=Math.ceil(d/5);for(let x=0;x<=g;x++){const p=d*(x/g-.5);E(h+(u?0:p),1.85,f+(u?p:0),.21,3.7,.21,e)}for(let x=0;x<10;x++)E(h,.31+x*.36,f,u?.09:d,x===0?.58:.063,u?d:.09,x===0?i:e);for(let x=0;x<d;x++)E(h+(u?0:x-d/2),1.9,f+(u?x-d/2:0),.045,3.1,.045,e)}o(0,-200,210);for(const h of[-1,1]){o(h*105,-100,200,!0),o(h*56.5,0,97),r(h*8,0,1,1,8),E(h*8,4,0,1,8,1,t);for(let f=0;f<4;f++)E(h*8,1+f*.7,0,1.04,.34,1.04,s);E(h*8,8.35,0,.48,.6,.48,se),E(h*6,.06,-17,.16,.03,52,s)}E(0,7.36,0,17,2,1.15,e),Wt(Ut,"MILITÄRBASIS",0,7.36,.63,15,1.95,0,"#354830"),Wt(Ut,"AUSFAHRT",0,7.36,-.63,14,1.9,X),E(-14,.48,-7,6,.96,6,i),E(-14,1.95,-9.88,6,2.4,.22,t),E(-16.88,1.95,-7,.22,2.4,6,t);for(const h of[-1,1])E(-14+h*2.88,2,-4.14,.24,2.4,.24,e),E(-11.1,2,-7+h*2.88,.24,2.4,.24,e);E(-11.15,1,-7,.63,.1,6,e),E(-14,1,-4.1,6,.1,.63,e),E(-12.4,1.05,-5.7,2.6,.1,1.34,Be),E(-12.8,1.38,-5.42,.72,.56,.11,e),E(-12.8,1.38,-5.485,.66,.48,.035,6863580),E(-12,.83,-6.84,.77,.25,.83,e),E(-12,1.2,-7.2,.77,1,.18,e),Wt(Ut,"WACHE",-10.44,3.28,-7,4.6,.88,X/2,"#243631"),Wt(Ut,"WACHE",-14,3.28,-3.44,4.6,.88,0,"#243631"),E(-14,3.4,-7,7,.4,7,t),r(-14,-7,6,6,3.6),E(12,5,-5,.15,10,.15,nt),[Et,14231845,s].forEach((h,f)=>E(14,9.5-f*.8,-5,4,.8,.09,h));for(const[h,f]of[-53,-25,3].entries()){for(const u of[-1,1]){E(f+u*11,4,-142,.7,8,24,t),r(f+u*11,-142,.7,24,8),E(f+u*5.7,9,-142,11.9,.45,25,e).rotation.z=-u*.18;for(let g=0;g<7;g++)E(f+u*11,4,-153+g*3.7,1,8,.35,e);E(f+u*10,3.7,-130,1.7,7.4,.5,i)}E(f,4,-154,22,8,.65,t),r(f,-154,22,.65,8),E(f,7.6,-130,22,1.25,.7,t),E(f,.035,-142,22,.025,24,i),Wt(Ut,"HALLE 0"+(h+1),f,7.6,-142+12.39,8,1.22);for(let u=0;u<5;u++)E(f,6.85,-151+u*4,7,.12,.4,nt)}for(const[h,f]of[-32,-75,-118].entries()){const d=new rn(1,1,1,18,1,!1,0,X).rotateZ(X/2);E(-86,0,f,21,9,9,t,d),E(-86,2,f,19,4,16,i),r(-86,f,21,18,9),E(-75.48,2.2,f,.36,4.4,8,e);for(let u=0;u<6;u++)E(-75.24,.52+u*.64,f,.16,.08,7.9,lt);Wt(Ut,"B 0"+(h+1),-75.1,3.1,f,4,1.2,X/2)}for(const h of[-39,-27,-15]){for(const f of[-1,1])E(h+f*4,.065,-31,.16,.03,11,nt);E(h,.065,-36.5,8,.03,.16,nt);for(let f=0;f<6;f++)E(h-2.5+f,.18,-35.6,1,.28,.44,f%2?s:e)}for(const h of[-53,-25,3]){for(let f=0;f<6;f++)E(h,.067,-126+f*5,.18,.025,3,s);for(const f of[-1,1])E(h+f*8,.067,-130,1.3,.025,21,s)}for(const h of[-54,-92])for(let f=0;f<5;f++){const d=-62+f*2.35;r(d,h,2.25,5,2.24),E(d,1.13,h,2.25,2.2,5,f%2?t:10851431);for(const u of[-1,1])E(d+u*.91,1.13,h,.13,2.25,5.1,e)}for(const[h,f]of[[-16,!0],[-40,!1]]){const u=f?2807295:s;E(h,.055,-75,16,.035,20,4476754);for(const g of[-1,1]){E(h+g*4.4,.083,-75,.19,.02,20,u);for(const x of[-1,1]){E(h+g*7,3,-75+x*9,.34,6,.34,e),r(h+g*7,-75+x*9,.34,.34,6);for(let p=0;p<4;p++)E(h+g*7,.5+p*.55,-75+x*9,.37,.24,.37,u)}if(E(h,5.75,-75+g*9,14.4,1.42,.3,e),Wt(Ut,f?"WASCHZELT":"REPARATUR",h,5.75,-75+g*9.18,11,1.34,g<0?X:0,f?"#135474":"#744314"),E(h,4.97,-75+g*9,12,.1,.28,u),f){E(h+g*7,2.95,-75,.15,5.9,18,t),r(h+g*7,-75,.35,18,6),E(h+g*3.6,7,-75,7.65,.2,19,t).rotation.z=-g*.29;for(let p=-2;p<=2;p++)E(h+g*3.6,7.1,-75+p*4.55,7.66,.14,.16,3557165).rotation.z=-g*.29;E(h+g*2.7,4.58,-75,.17,.19,7,lt);for(let p=-3;p<=3;p++)E(h+g*2.7,4.39,-75+p,.29,.26,.23,u);E(h+g*3.9,.095,-75,.5,.04,13,Et);for(let p=-15;p<=15;p++)E(h+g*3.9,.122,-75+p*.4,.5,.03,.12,lt);E(h+g*5.96,1.5,-78,1.65,3,2.8,2716815),r(h+g*5.96,-78,1.65,2.8,3);for(const p of[.36,2.6])E(h+g*5.96,p,-78,1.69,.2,2.86,lt);const x=new Pn(.8,.087,6,24).rotateY(X/2);for(let p=0;p<4;p++)E(h+g*(6.38-.16*p),1.6,-72,1,1,1,1481683,x);E(h+g*5.8,1.58,-75+3.83,.16,1.68,.16,1481683),E(h+g*5.8,2.58,-75+3.8,.26,.7,.25,Et).rotation.x=.25,E(h+g*5.8,2.92,-75+3.92,.21,.23,.22,s)}else{E(h+g*5.6,2,-75,.68,4,.72,se),E(h+g*4.8,.19,-75,2.3,.28,.8,lt),r(h+g*5.6,-75,.7,.8,4),E(h+g*1.53,.1,-75,1.15,.06,8,lt);for(let x=-4;x<=4;x++)E(h+g*1.53,.14,-75+x,1,.04,.16,s);E(h+g*6.45,.88,-71,1.6,1.76,4,11875625),r(h+g*6.45,-71,1.6,4,3.8);for(let x=0;x<4;x++)E(h+g*5.62,.38+x*.36,-71,.08,.08,3.5,nt);E(h+g*6.45,1.82,-71,1.8,.15,4.2,lt),E(h+g*7,2.9,-71,.2,2.15,4,e);for(let x=0;x<4;x++){const p=-72.3+x*.86;if(E(h+g*6.8,2.85,p,.14,1.04,.12,nt),x<2)for(const m of[-1,1])E(h+g*6.8,3.42,p+m*.15,.15,.38,.14,nt).rotation.x=m*.52;else x===2?E(h+g*6.8,3.43,p,.22,.28,.67,i):E(h+g*6.8,2.47,p,.24,.57,.24,se)}for(let x=0;x<3;x++)E(h+g*6.25,.33+x*.64,-79,1,1,1,Et,new Pn(.87,.31,7,20).rotateX(X/2));r(h+g*6.25,-79,2.3,2.3,2)}}}for(const[h,f,d]of[[0,0,3.5],[-2,3,1.6],[2,-3,1.9]])E(-16+h,.088,-75+f,d,.015,d*.74,4231086,new rn(1,1,1,24));const a=new rn(10,10,.055,48);E(30,0,-61,1,2,1,e,a),E(30,.09,-61,1,1,1,s,new Pn(8.7,.19,5,64).rotateX(X/2));for(const h of[-1,1]){E(30+h*2.7,.084,-61,1.3,.04,10,nt),E(72+h*12,.068,-100,.23,.04,174,nt);for(let f=0;f<18;f++)E(72+h*14,.24,-185+f*10,.42,.46,.42,$i);for(let f=-4;f<=4;f++)E(72+f*2.4,.064,-100+h*80,1.24,.04,10,nt)}E(30,.084,-61,6,.04,1.36,nt),E(72,.025,-100,27,.05,178,3752529);for(let h=0;h<15;h++)E(72,.066,-170+10*h,.48,.03,5,nt);E(33,7,-118,7,14,7,i),E(33,14,-118,11,1,11,t),E(33,16,-118,9,3,9,en),E(33,18,-118,11,1,11,e),E(33,20,-118,.3,5,.3,nt),E(33,22.7,-118,.65,.65,.65,Li),r(33,-118,10,10,23);const c=new Or().setFromAxisAngle(new I(0,1,0),X/2),l=new I(-275,0,-270);for(const h of Ut.children.slice(n))h.position.applyQuaternion(c).add(l),h.quaternion.premultiply(c)}R5();Xe(Ut);const C5=n5(qt),P5=i5(Ut,Qt,gc);function ym(n){const t=new Map;for(const e of n){const[i,s,r,o]=e;for(let a=Math.floor((i-r-6)/16);a<=Math.floor((i+r+6)/16);a++)for(let c=Math.floor((s-o-6)/16);c<=Math.floor((s+o+6)/16);c++){const l=a*256+c;t.has(l)||t.set(l,[]),t.get(l).push(e)}}return(e,i)=>t.get(Math.floor(e/16)*256+Math.floor(i/16))||[]}const L5=ym(Hn),Sm=ym(fh),bm=new pu(1,512).rotateX(-Math.PI/2),il=bm.attributes.position;for(let n=1;n<il.count;n++){const t=il.getX(n),e=il.getZ(n),i=qs(Math.atan2(t,e));il.setXYZ(n,t*i,0,e*i)}const zu=new he(bm,new vs({uniforms:{time:{value:0}},vertexShader:`varying vec2 p;varying float radius;varying vec3 eye;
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
 }`}));zu.position.set(us.x,.12,us.z);qt.add(zu);const kn=new ee;qt.add(kn);const Rn=new ee;kn.add(Rn);const Ou=16732701,Mh=1060424,Eo=16775132,kr=new ch;kr.moveTo(-1,-2);kr.lineTo(1,-2);kr.lineTo(1,.75);kr.quadraticCurveTo(.85,1.9,0,2.5);kr.quadraticCurveTo(-.85,1.9,-1,.75);kr.closePath();for(const[n,t,e]of[[-.17,.41,Mh],[.24,.15,Ou],[.39,.09,Eo]]){const i=new _u(kr,{depth:t,bevelSize:.04,bevelThickness:.03,bevelSegments:2}).rotateX(Math.PI/2);D(Rn,0,n+t,0,1,1,1,e,i)}for(const n of[-1,1])D(Rn,n*.95,.58,-.54,.14,.26,3,Eo),D(Rn,n*.87,.58,1.2,.13,.26,.78,Eo).rotation.y=-n*.28,D(Rn,n*.54,.58,1.89,.13,.26,1.05,Eo).rotation.y=-n*.74,D(Rn,n*.83,.81,.76,.14,.11,.21,n<0?65409:16720418);D(Rn,0,.68,-.08,1.29,.34,.65,Mh);D(Rn,0,.95,-.43,1.32,.71,.18,Ou);D(Rn,0,.72,.68,1.58,.44,.3,Mh);D(Rn,0,1.08,.82,1.66,.44,.08,6667996).rotation.x=-.3;D(Rn,0,.55,-2.16,.63,1.08,.52,Mh);D(Rn,0,.89,-2.16,.67,.12,.55,Ou);Xe(Rn);const ei=new ee;kn.add(ei);const I5=new hc(.5);for(let n=0;n<32;n++)D(ei,0,0,0,.4,.06,.65,14680063,I5);function Em(){kn.position.set(145,.12,562),kn.rotation.set(0,0,0),ei.visible=!1}function D5(n,t,e,i=0,s=0){e?(qt.add(ei),ei.position.set(e.x,.16,e.z),ei.rotation.y=i,t=s):ei.parent!==kn&&(kn.add(ei),ei.position.set(0,0,0),ei.rotation.y=0),zu.material.uniforms.time.value=n,Rn.position.y=.033*Math.sin(n*2.7),Rn.rotation.z=.025*Math.sin(n*1.8),Rn.rotation.x=-t*.002,ei.visible=Math.abs(t)>2,ei.visible&&ei.children.forEach((r,o)=>{const a=(o/32+n*.84)%1;r.position.set((o%2?1:-1)*(.87+a*1.85+.14*Math.sin(o)),.035,-Math.sign(t)*(1.6+a*6)),r.scale.set(.74*(1-a),.07,1-a)})}function U5(n,t,e){const i=kn.position,s=i.x+Math.sin(n)*t*e,r=i.z+Math.cos(n)*t*e;return kn.rotation.y=n,Br(s,r)>-2.65||Math.abs(s-140)<4.65&&r<568?!1:(i.set(s,.12,r),!0)}const ms=new ee;qt.add(ms);const Bu=33609,Ir=7405332,gl=473140,Ul=new qo([[-11,3,-16],[-17,7,-15],[-19,13,-5],[-19,15,8],[-15,16,16],[0,15,20],[17,15,16],[19,16,1],[19,22,-16],[0,25,-23],[-18,24,-20],[-20,22,-4],[-19,22,12],[-13,23,19],[-6,24,20],[0,25,17]].map((n,t)=>new I(n[0],n[1]+Math.max(0,Math.min(11,(t-8)*3)),n[2]))),N5=new fc(1,1),Da=new In(1,1,7),ku=new Qe({color:Ir,emissive:5635840,emissiveIntensity:1.75});function Mn(n,t,e,i,s,r,o,a,c=N5){const l=D(n,t,e,i,s,r,o,a,c);return a===Ir&&(l.material=ku),l}for(let n=0;n<=106;n++){const t=n/106,e=Ul.getPointAt(t),i=.21+1.62*be(t*4,0,1),s=new Or().setFromUnitVectors(new I(0,0,1),Ul.getTangentAt(t));if(Mn(ms,e.x,e.y,e.z,i,i,i+1,n%3===0?2149177:Bu).quaternion.copy(s),n%2===0){Mn(ms,e.x,e.y+i*1.27,e.z,i*.54,i*1.78,i*.52,Ir,Da).quaternion.copy(s);for(const r of[-1,1]){const o=new I(r*i*.92,0,0).applyQuaternion(s).add(e);Mn(ms,o.x,o.y,o.z,.23*i,.34*i,.85*i,Ir).quaternion.copy(s)}}}const je=new ee;je.position.set(0,36,18);je.rotation.x=.39;ms.add(je);Mn(je,0,0,0,3.8,3.35,3.9,Bu);Mn(je,0,.13,3,3,1.45,3.24,2284359);Mn(je,0,-1.23,2.7,2.8,.72,2.8,gl);const Ts=new ee;Ts.position.set(0,-1.62,0);je.add(Ts);Mn(Ts,0,-.63,2.75,2.8,.66,3,Ir);Mn(Ts,0,-.24,2.92,2.29,.34,2.56,11018837);for(const n of[-1,1])for(let t=0;t<4;t++)Mn(Ts,n*(2.22-t*.17),.06,2.1+t*.84,.23,.95,.23,Eo,Da);Xe(Ts);for(const n of[-1,1]){Mn(je,n*2.78,1.28,1.9,1.13,.91,1.1,gl),Mn(je,n*2.79,1.29,2.32,.97,.68,1,Ir),Mn(je,n*2.8,1.28,3.27,.14,.54,.11,gl),Mn(je,n*2.52,2.1,1.87,1.75,.48,1.32,Bu).rotation.z=n*.39,Mn(je,n*1.39,.94,5.19,.47,.29,.49,gl),Mn(je,n*3.1,3.4,-1.2,1.15,6,1.15,Ir,Da).rotation.set(-.72,0,-n*.44);for(let e=0;e<4;e++)Mn(je,n*(2.5-.14*e),-.94,2+e*.93,.37,1.43,.37,Eo,Da).rotation.x=Math.PI,Mn(je,n*3.47,1-e*.89,-.48,.78,3.72,.88,2743376,Da).rotation.z=-n*1.16}Xe(je);Xe(ms);const yh=new H1(7470873,135,18);yh.position.set(0,32,17);ms.add(yh);function wm(n,t){ms.visible=t.lengthSq()<57600,yh.visible=t.lengthSq()<4225,!(Dr>=0)&&(Ts.rotation.x=0,je.rotation.x=.39+.045*Math.sin(n*1.3),je.rotation.y=.18*Math.sin(n*.72),ku.emissiveIntensity=1.6+.37*Math.sin(n*2))}const Nl=document.createElement("canvas");Nl.width=Nl.height=64;const Hu=Nl.getContext("2d"),Sh=Hu.createRadialGradient(32,32,0,32,32,32);Sh.addColorStop(0,"rgba(125,255,36,.66)");Sh.addColorStop(.4,"rgba(65,255,12,.26)");Sh.addColorStop(1,"rgba(45,255,0,0)");Hu.fillStyle=Sh;Hu.fillRect(0,0,64,64);const Tm=[];for(let n=8;n<107;n+=2){const t=Ul.getPointAt(n/106);t.y+=2.75*be(n/26,0,1),Tm.push(t)}ms.add(new Sx(new nn().setFromPoints(Tm),new A1({map:new bs(Nl),size:7,blending:Sl,transparent:!0,depthWrite:!1})));const B0=new I(0,31.9,22.4),Am=new I,Ua=new I,Ns=new ee;qt.add(Ns);const Rm=new xn({color:12255043,transparent:!0,opacity:.8,depthWrite:!1});for(let n=0;n<2;n++){const t=new he(new Pn(1.82,.043,6,40),Rm);t.rotation.x=n*Math.PI/2,Ns.add(t)}Ns.visible=!1;let Dr=-1;const An=Ie.smoothstep;function F5(n){return n.distanceToSquared(B0)<5.4**2||n.distanceToSquared(je.position)<5.2**2}function Cm(n){Dr>=0&&n&&(n.scale.setScalar(1),n.rotation.z=0),Dr=-1,Ns.visible=!1,Ts.rotation.x=0}function Fl(){return Dr>=0}function z5(n,t){Dr=0,Am.copy(n),Ua.copy(t)}function ua(n){const t=Ul.getPointAt(n),e=new I(t.x,0,t.z).normalize();return t.addScaledVector(e,2.85*An(n,0,.24)).add(new I(0,.27,0))}function O5(n,t){const e=Dr+=n,i=t.position;je.rotation.y=0,je.rotation.x=.39-.18*An(e,0,.38)+.18*An(e,.72,1.05),Ts.rotation.x=1.04*(An(e,0,.32)-An(e,.63,.89)),yh.visible=!0,ku.emissiveIntensity=1.9+.36*Math.sin(6*e);const s=1-.78*An(e,0,.69)+.78*An(e,8.48,9.52);t.scale.setScalar(s);const r=new I;if(e<.68)i.lerpVectors(Am,B0,An(e,0,.68)),r.copy(je.position);else if(e<1.17)i.lerpVectors(B0,ua(1),An(e,.68,1.17)),r.copy(ua(.99));else if(e<8.48){const c=(e-1.17)/7.31,l=1-c*(.52+.48*c);i.copy(ua(l)),r.copy(ua(Math.max(0,l-.012)))}else{const c=An(e,8.48,9.52);i.lerpVectors(ua(0),Ua,c),i.y+=1.55*Math.sin(c*Math.PI),r.copy(Ua)}const a=Math.atan2(r.x-i.x,r.z-i.z)-t.rotation.y;return t.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-n*12)),t.rotation.z=.16*Math.sin(3*e)*An(e,1,1.6)*(1-An(e,8.18,8.65)),Ns.visible=e>.86&&e<9.5,Ns.position.copy(i),Ns.position.y+=s*1.35,Ns.rotation.set(e*1.7,e*2,0),Rm.opacity=.76*(1-An(e,8.65,9.48)),e>=9.52?(i.copy(Ua),t.rotation.set(0,Math.PI,0),Cm(t),!0):!1}function B5(n,t){const e=Dr,i=new I(t.x,0,t.z).normalize(),s=1-An(e,.9,1.72);i.multiplyScalar(10+4*s),i.x+=7*s,i.y=5.8+3*An(e,7.6,8.8);const r=t.clone().add(i);r.lerp(Ua.clone().add(new I(0,5,11)),An(e,8.65,9.52)),n.position.copy(r);const o=t.clone();o.y+=.75,o.lerp(je.position,.48*s),n.lookAt(o)}function k5(n,t,e){return e?54:n*t<0?10+38*Math.min(1,Math.abs(t)/.7):t===0?5:0}function H5(n,t,e,i,s){return t&&e?n/19e3:n/(i?520:s?960:3800)/(t?4:1)}function bh(n){return'<svg aria-hidden="true" width="48" height="44" viewBox="0 0 52 48" style="vertical-align:middle" fill="none" stroke="#122039" stroke-width="2.4" stroke-linejoin="round">'+n+"</svg>"}const V5=bh('<path d="M20 3h12M26 3v6M39 13l5-5" stroke="currentColor" stroke-width="4"/><circle cx="26" cy="27" r="19" fill="#ffb629"/><circle cx="26" cy="27" r="15" fill="white"/><path d="M26 15v12l9 5M14 27h3m18 0h3m-12 9v3" stroke-width="3"/>'),G5=["#ff553c","#48cffa","#ffc139"].map(n=>bh('<path fill="'+n+'" d="M4 34Q0 6 24 5Q42 4 46 26L49 39H16L5 34Z"/><path fill="#213354" d="M19 18L44 16L47 28H27Z"/><path d="M26 21l15-1M8 28l7 3" stroke="white"/><circle cx="17" cy="20" r="4" fill="silver"/>')).join(""),W5=bh('<path fill="#97dfff" d="M21 7h10l2 5 6-1 5 8-4 5 4 6-5 8-7-1-2 5h-9l-2-6-6 1-5-8 4-5-4-6 5-7 6 1Z"/><circle cx="26" cy="24" r="8" fill="#153252"/><path stroke="#ffb323" stroke-width="3" d="M3 21Q6 1 32 3L28 0M49 27Q44 47 20 45l5 2"/>');function X5(n,t){return bh((n?'<path fill="#52dcec" d="M17 25h28v14H17z"/><path d="M23 27v12m7-12v12m7-12v12"/><rect x="12" y="16" width="36" height="11" rx="4" fill="#ffbd45"/><circle cx="39" cy="8" r="5" fill="white"/>':t?'<path fill="#cee7fa" d="M9 35L29 16Q27 3 39 4L34 11L40 17L48 11Q49 24 36 23L16 43Z"/>':'<path d="M10 40L46 4M8 29l13 13M18 18l14 14"/><path fill="#75e8f5" d="M16 33L32 10L40 18L23 40Z"/>')+'<path fill="#ffcb91" d="M4 43V26Q4 21 9 23V12Q12 8 15 12V25L24 23Q30 24 28 31L24 43Z"/>')}const Ue=new ee;qt.add(Ue);Ue.position.set(13,0,316);const Ys=8868140,Ur=2697003,zl=11770473,Op=15710850,tc=new rn(.5,.5,1,10),_c=new jn(.5,9,6),Pm=new In(.5,1,7),Lm=[],Im=[];function Eh(n,t,e,i=0,s=2.6){const r=D(Ue,n,t,e,.45,s,.45,Ys,tc);return r.rotation.order="YXZ",r.rotation.set(X/2,i,0),r}for(const[n,t,e]of[[-9,-6,15244087],[0,-10,2192472],[9,-6,13460539],[-10,4,2652814],[10,4,13867041]]){const i=new ee;Ue.add(i),i.position.set(n,0,t),i.rotation.y=Math.atan2(-n,-t);const s=new rn(2.15,2.15,4.2,3).rotateX(X/2).rotateZ(X);D(i,0,1.08,0,1,1,1,e,s),D(i,0,.78,2.12,.54,.73,.02,2498603,s);for(const r of[-1,1])D(i,r*.93,1.63,2.15,.095,3.8,.095,16113578).rotation.z=r*.525,D(i,r*1.65,.42,2.65,.62,.9,.51,r<0?zl:Ur),D(i,r*1.65,.44,2.93,.48,.41,.13,Ys)}for(let n=0;n<20;n++){const t=n*X/10;D(Ue,Math.cos(t)*1.48,.21,Math.sin(t)*1.48,.61,.48,.6,8812905,_c)}for(let n=0;n<5;n++)Eh(0,.24+n*.08,0,n*1.2,2);for(let n=0;n<8;n++){const t=D(Ue,Math.cos(n)*.45,.88,Math.sin(n)*.46,.72,1.4,.74,16746530,Pm);t.material=new xn({color:n%2?16737063:16768336}),Lm.push(t)}const Vu=new H1(16748855,9,7);Vu.position.set(0,1.7,0);Ue.add(Vu);for(let n=0;n<12;n++)Eh(-6+n%3*.51,.21+Math.floor(n/3)*.43,1,0,1.4);D(Ue,-5,.43,-2,.96,.85,.96,Ys,tc);D(Ue,-5,1.06,-2,.4,.45,.4,zl,tc);for(const n of[-3,3])Eh(n,.32,0);Eh(0,.32,3,X/2);D(Ue,5,1,-1,1.8,.57,1,Ur);for(const n of[-1,1])D(Ue,5+n*.72,.5,-1,.12,1,.12,Ur);for(let n=-3;n<=3;n++)D(Ue,5+n*.23,1.33,-1,.07,.07,1.06,12038828),n%2&&D(Ue,5+n*.23,1.47,-1,.17,.17,.72,11158308,_c);D(Ue,-4,3.5,8,.13,7,.13,Ys);D(Ue,-2.8,6.12,8,2.4,1.35,.1,2522474);Wt(Ue,"CAMP",-2.8,6.15,8.07,2.18,.74);for(const n of[-1,1])D(Ue,n*4,1.25,8,.17,2.5,.17,Ys),D(Ue,n*4,2.52,8,.46,.64,.46,16763976),D(Ue,n*4,2.94,8,.74,.36,.74,Ur,Pm);for(const[n,[t,e,i]]of[[-5,-3,0],[5,-2,0],[0,2.9,X],[-3,0,X/2],[3,0,-X/2],[-5,2,0]].entries()){const s=new ee,r=[],o=[];Ue.add(s);const a=n>=2&&n<5;s.position.set(t,a?-.14:0,e),s.rotation.y=i,D(s,0,1.14,0,.56,.67,.4,zl),D(s,0,1.74,0,.49,.5,.49,Op,_c),D(s,0,1.94,0,.65,.2,.62,2643524,tc),D(s,0,1.44,.05,.54,.11,.44,13647395),D(s,0,1.27,.25,.13,.31,.06,13647395);for(const c of[-1,1]){D(s,c*.096,1.78,.224,.046,.054,.03,Ur);const l=new ee;s.add(l),l.position.set(.35*c,1.4,0),D(l,0,-.17,0,.16,.34,.2,zl),D(l,0,-.51,0,.15,.4,.16,Op),r.push(l);const h=D(s,c*.154,a?.75:.43,a?.31:0,.23,.84,.29,2115382);o.push(h),a&&(h.rotation.x=-1.52,D(s,c*.154,.49,.68,.22,.7,.23,2115382))}n===0&&(D(r[0],.23,-.88,0,.12,1.03,.12,Ys),D(r[0],.23,-1.34,.04,.16,.3,.49,Ur)),n===1&&D(r[1],0,-.97,0,.07,.79,.07,13290701),n===5&&(D(s,0,1.12,.55,.42,1.36,.41,Ys,tc).rotation.z=X/2),Im.push({root:s,arms:r,legs:o})}for(let n=-8;n<=8;n++){const t=3.65+.011*n*n;D(Ue,n*.5,t,8,.53,.034,.034,Ur).rotation.z=.044*n;const e=D(Ue,n*.5,t-.1,8,.145,.2,.145,16767603,_c);e.castShadow=!1}for(const n of[-1,1])D(Ue,n*4,3.4,8,.095,2.02,.09,Ys);for(let n=0;n<35;n++){const t=n*2.4,e=4+Math.sin(n)*.91;D(Ue,Math.cos(t)*e,.016,Math.sin(t)*e,.46,.05,.31,n%2?10718309:12759696,_c)}Xe(Ue);function Dm(n,t){Ue.visible=Ue.position.distanceToSquared(t)<150**2,Ue.visible&&(Vu.intensity=10+2*Math.sin(n*13),Lm.forEach((e,i)=>{e.scale.y=1.42+.47*Math.sin(i+n*9),e.position.y=.48+e.scale.y*.5,e.rotation.z=Math.sin(i+n*6)*.23}),Im.forEach(({root:e,arms:i,legs:s},r)=>{const o=n*3+r;r===5&&(e.position.z=3+3*Math.sin(n*.6),e.rotation.y=1.57*(1-Math.tanh(10*Math.cos(n*.6))),s.forEach((a,c)=>a.rotation.x=.46*Math.sin(n*6+c*X))),i.forEach((a,c)=>{a.rotation.x=r===0?-1.98+.78*Math.sin(o):r===1?-1.45+.22*Math.sin(o):r===5?-1.19:-.72+.34*Math.sin(o+c),a.rotation.z=r===0?c?-.36:.36:0})}))}const Um=[],yf=[16727349,2412261,16762145,2317516,16777215,1779779],Nm=[],q5=new Ki,da=new De,Sf=2110027;function wh(n,t,e,i,s){const r=new ee;qt.add(r),r.position.set(n,0,t),r.rotation.y=e;const o=i*1.35,a=[];for(let f=0;f<s;f++){const d=1.6+f*1.07,u=-f*1.72;D(r,0,d/2,u,o,d,1.77,Sf),D(r,0,d,u+.83,o,.12,.1,f%2?15746870:16777215);for(let g=0;g<i;g++){const x=(g-(i-1)/2)*1.35,p=f*i+g;if(D(r,x,d+.21,u,1,.42,.89,yf[(f+g)%2?0:3]),p%11===5)continue;const m=[16762519,10445377,14851438][p%3];D(r,x,d+.8,u,.62,.75,.45,yf[(p*7+f)%6]),D(r,x,d+1.39,u,.44,.44,.43,m),D(r,x,d+1.64,u,.5,.13,.58,p%3?Sf:16730419);for(const M of[-1,1])D(r,x+M*.17,d+.47,u+.37,.22,.21,.56,3687260);a.push({x,y:d+1.04,z:u,i:p})}}const c=s*1.07+4.4;for(const f of[-1,1])D(r,f*(o/2-.2),c/2,2-s*1.72,.38,c,.38,Sf);D(r,0,c,-s*.8,o+1,.4,s*1.72+3,16118495).rotation.x=.075,Wt(r,"NORDRING",0,c+.5,1.83,Math.min(o*.5,12),1.6);for(const f of[-1,1])J1(r,f*o*.37,c+1,1.9,Math.min(o*.23,5.6));Xe(r);const l=new ai(q5,new Qe,a.length*2+2*a.filter(f=>f.i%6===0).length);l.frustumCulled=!1,l.instanceMatrix.setUsage(lc);let h=0;for(const f of a){for(let d=0;d<2;d++)l.setColorAt(h++,new Vt(16167552));f.i%6===0&&(l.setColorAt(h++,new Vt(16777215)),l.setColorAt(h++,new Vt(yf[Math.floor(f.i/6)%5])))}r.add(l),Um.push(r),Nm.push(a)}wh(405,-355,Math.PI/2,65,6);wh(238,-384,Math.PI/2,23,4);wh(237,-174,Math.PI/2,22,4);wh(331,-620,0,31,5);function Fm(n,t){Um.forEach((e,i)=>{const s=Math.hypot(t.x-e.position.x,t.z-e.position.z);if(e.visible=s<275,!e.visible)return;const r=e.children[e.children.length-1];let o=0;function a(c,l,h,f,d,u,g){da.position.set(c,l,h),da.scale.set(f,d,u),da.rotation.z=g,da.updateMatrix(),r.setMatrixAt(o++,da.matrix)}if(!(s>112&&r.userData.ready)){for(const c of Nm[i]){const l=.43*Math.sin(n*5+c.i*1.71),h=s<67?.24:.73;for(const f of[-1,1]){const d=f*h+l;a(c.x+f*.34-Math.sin(d)*.34,c.y+Math.cos(d)*.34,c.z+.1,.15,.78,.17,d)}if(c.i%6===0){const f=c.x+.37-Math.sin(l)*1.4,d=c.y+Math.cos(l)*1.4;a((f+c.x+.37)/2,(d+c.y)/2,c.z+.15,.05,1.44,.05,l),a(f+.37,d-.2,c.z+.15,.81,.53,.06,l*.64)}}r.instanceMatrix.needsUpdate=!0,r.userData.ready=!0}})}const Ui=new jn(.5,10,7),bf=new In(.5,1,7),zm=[],Om=[];function Gu(n,t,e,i){const s=n==="goat",r=n==="boar",o=new ee,a=new ee,c=[];qt.add(o),o.add(a),o.name=n;const l=r?5783347:s?14931906:i%2?11098408:13074500,h=3417374,f=r?.67:s?.84:1;D(o,0,f,0,r?.87:.65,r?.87:.71,1.52,l,Ui),D(o,0,f-.13,-.03,.54,.56,1.28,r?5321769:15781277,Ui),D(o,0,f+.09,-.74,.19,.28,.2,r?h:16777215,Ui),a.position.set(0,f+.08,.45),D(a,0,r?.03:.24,.23,.42,r?.52:.83,.46,l,Ui).rotation.x=.48;const d=r?0:.57;D(a,0,d,.45,.48,.44,.72,l,Ui),D(a,0,d-.09,.76,r?.38:.27,.25,.33,r?10185563:l,Ui),D(a,0,d-.07,.92,r?.26:.18,.14,.08,r?6570807:h,Ui);for(const y of[-1,1]){D(a,y*.19,d+.08,.59,.08,.09,.08,1382176,Ui),D(a,y*.2,d+.24,.29,.16,.34,.15,l,Ui).rotation.z=-y*.55,(s||!r&&i%3===0)&&(D(a,y*.12,d+.37,.38,.12,.54,.12,h,bf).rotation.x=-.48,s||(D(a,y*.16,d+.34,.42,.068,.28,.068,h,bf).rotation.x=.67)),s&&D(a,0,d-.27,.68,.12,.32,.13,h,Ui),r&&D(a,y*.165,-.06,.79,.09,.18,.1,16183262,bf);for(const T of[-1,1]){const R=D(o,y*.2,f*.45,T*.46,r?.17:.11,f*.88,r?.2:.13,l);c.push(R),D(R,0,-.45,0,1.1,.2,1.15,h)}}Xe(a);const u=.84+.06*(i%4);o.scale.setScalar(u);const g=(y,T)=>Math.hypot(y-t,T-e)<32&&(s?y>248&&y<427&&mc(y,T)>5.5:y>56&&y<223&&T>81&&T<515)&&!fs(y,T,1.25,Qt(y,T));let x=t,p=e;for(let y=0;y<180&&!g(x,p);y++)x=t+Math.cos(y*2.4)*Math.sqrt(y),p=e+Math.sin(y*2.4)*Math.sqrt(y);if(!g(x,p))return;zm.push(o),o.position.set(x,Qt(x,p),p);let m=i%4,M=0,v=i*2.4,_=0;Om.push((y,T)=>{const R=o.position;if(m>0){m-=y,a.rotation.x=.45+.48*Math.sin(T*2+i);return}if(M<=0){for(let S=0;S<18;S++){const P=Math.random()*X*2,N=3+Math.random()*12;let z=!0,B=R.y;for(let F=.45;F<N+.46;F+=.45){const G=R.x+F*Math.sin(P),q=R.z+F*Math.cos(P),W=Qt(G,q);if(!g(G,q)||Math.abs(B-W)>.42){z=!1;break}B=W}if(z){v=P,M=N;break}}if(M<=0){m=.8;return}}const C=Math.atan2(Math.sin(v-o.rotation.y),Math.cos(v-o.rotation.y));if(o.rotation.y+=Ie.clamp(C,-3*y,3*y),Math.abs(C)>.14)return;const b=Math.min(M,y*(r?1.03:1.55));R.x+=b*Math.sin(v),R.z+=b*Math.cos(v),R.y=Qt(R.x,R.z),M-=b,_+=b*4,a.rotation.x=(r?.32:.08)+.07*Math.sin(_),c.forEach((S,P)=>S.rotation.x=.4*Math.sin(_+(P===0||P===3?0:X))),M<=0&&(m=1+Math.random()*4)})}for(const[n,[t,e]]of[[78,112],[98,138],[186,102],[124,192],[196,235],[72,264],[97,313],[184,337],[166,359],[201,401],[77,419],[144,454],[192,493],[94,482]].entries())Gu("deer",t,e,n);for(const[n,[t,e]]of[[165,141],[179,169],[91,219],[189,288],[76,371],[166,429],[99,499]].entries())Gu("boar",t,e,n);for(const[n,[t,e]]of[[281,131],[309,102],[346,144],[370,186],[330,252],[300,221],[266,249]].entries())Gu("goat",t,e,n);function Bm(n,t,e){Om.forEach((i,s)=>{const r=zm[s];r.visible=r.position.distanceToSquared(e)<12100,r.visible?i(t,n):(r.userData.wait=(r.userData.wait||0)+t,r.userData.wait>.48&&(i(r.userData.wait,n),r.userData.wait=0))})}const Y5=["Bowling","Basketball","Turbo Sprint"];function km(n,t,e){n.innerHTML="<h2>"+Y5[t]+'</h2><canvas width="640" height="420" id="cabinet"></canvas><div class="guide"></div><button id="leaveGame">Zur Halle</button>';const i=n.querySelector("canvas"),s=i.getContext("2d"),r=n.querySelector(".guide");n.querySelector("#leaveGame").onclick=e,r.textContent=["Auf die Bahn tippen und alle zehn Pins in zwei Würfen abräumen.","Tippe zum Werfen, wenn der Ball mittig unter dem Korb ist. Fünf Versuche!","Tippe auf eine Spur und weiche 15 Autos aus."][t];const o=(C,b,S,P,N)=>{s.fillStyle=N,s.fillRect(C,b,S,P)},a=(C,b,S,P)=>{s.fillStyle=P,s.beginPath(),s.arc(C,b,S,0,Math.PI*2),s.fill(),s.strokeStyle="#151632",s.lineWidth=3,s.stroke()},c=(C,b)=>{s.font="bold 26px Arial",s.fillStyle="white",s.textAlign="center",s.fillText(C,320,b)};let l=0,h=performance.now(),f=0,d=0,u=320,g=320,x=-1,p=1,m=0,M=0,v="";const _=Array.from({length:10},(C,b)=>{const S=Math.floor((Math.sqrt(1+8*b)-1)/2);return{x:320+(b-S*(S+1)/2-S/2)*58,y:197-S*35,up:!0}});function y(C){if(v){km(n,t,e);return}t===2?p=Math.min(2,Math.max(0,Math.floor((C-95)/150))):x<0&&(g=t===0?Math.max(130,Math.min(510,C)):u,x=0,d++)}i.onpointerdown=C=>{const b=i.getBoundingClientRect();y((C.clientX-b.left)*640/b.width)};function T(C,b,S){for(const P of[-1,1])for(const N of[-1,1])o(C+P*30-7,b+N*27-12,14,24,"#060a17");o(C-30,b-47,60,94,S),o(C-21,b-20,42,37,"#1a2243"),o(C-4,b-47,8,27,"white")}function R(C){if(!i.isConnected||n.hidden)return;const b=Math.max(0,Math.min(.05,(C-h)/1e3));h=C,v||(l+=b,x>=0&&(x+=b));const S=s.createLinearGradient(0,0,0,420);S.addColorStop(0,"#301963"),S.addColorStop(1,"#070b26"),s.fillStyle=S,s.fillRect(0,0,640,420);for(let P=0;P<16;P++)o(P*43,0,2,420,"#41357e");if(t===0){o(95,48,450,372,"#ff6eaf"),o(104,48,432,372,"#b77542");for(let B=0;B<12;B++)o(104+B*36,48,34,372,B%2?"#eca868":"#ffd894");const P=x<0?0:Math.min(1,x/.8),N=320+(g-320)*Math.min(1,P*1.35),z=366-340*P;for(const B of _)if(B.up){if(x>=0&&Math.hypot(B.x-N,B.y-z)<42)for(const F of _)F.up&&F.y<=B.y&&Math.abs(F.x-B.x)<31+(B.y-F.y)*.78&&(F.up=!1,f++);B.up&&(a(B.x,B.y,14,"white"),o(B.x-6,B.y-21,12,16,"#fa4550"),a(B.x,B.y-22,8,"white"))}a(N,z,25,"#7d39de"),a(N+4,z-9,4,"#252243"),x>.88&&(x=-1,(d===2||f===10)&&(v=f===10?d===1?"Strike!":"Spare!":"Pins · "+f+"/10")),c("Pins "+f+" / 10     Wurf "+Math.min(2,d+(x<0?1:0))+"/2",32)}else if(t===1){o(223,55,194,88,"#f4fcff"),o(264,73,112,64,"#eb5b37"),o(271,80,98,57,"#292448");for(let N=0;N<9;N++)o(273+N*11,143,3,44,"#defafa");x<0&&(u=320+224*Math.sin(l*2.35));const P=x<0?0:x;a(u,356-1150*P+1190*P*P,26,"#ff862e"),o(u-25,354-1150*P+1190*P*P,50,4,"#632b21"),o(259,138,122,10,"#ff5124"),x>1&&(Math.abs(g-320)<41&&f++,x=-1,d===5&&(v="Treffer · "+f+"/5")),c("Treffer "+f+"     Würfe "+d+"/5",33)}else{o(89,0,462,420,"#2ae3dc"),o(95,0,450,420,"#232c45"),M+=v?0:b*(265+f*14);for(let P=-1;P<7;P++)for(const N of[245,395])o(N-3,P*80+M%80,6,40,"#9aaaca");M>535&&(M=0,f++,m=(m+1+Math.floor(Math.random()*2))%3,f>=15&&(v="Ziel erreicht!")),T(170+m*150,M-55,"#ff4767"),T(170+p*150,345,"#24ebea"),Math.abs(M-400)<90&&p===m&&(v="Crash · "+f+"/15"),c("Überholt "+f+" / 15",34)}if(v){o(62,155,516,114,"#10162aef"),c(v,201),c("Tippen für eine neue Runde",242);return}requestAnimationFrame(R)}requestAnimationFrame(R)}const Z5=new jn(.5,16,12),Ef=new In(.5,1,16),wf=16759842,sl=13952497,Bp=[16726153,16737586,16767288,3402129,2277372,8929278];function $5(n,t){const e=(s,r,o,a,c,l,h)=>D(n,s,r,o,a,c,l,h,Z5),i=(s,r,o)=>{const a=new qo(s.map(([c,l,h])=>new I(c,l,h)));return D(n,0,0,0,1,1,1,o,new lh(a,14,r,7))};if(t){e(0,2.18,1.28,1.69,1.54,1.57,16774907),e(0,1.84,2.04,1.57,.82,1.05,16747969),D(n,0,3.15,1.2,.43,1.13,.43,wf,Ef).rotation.x=.18,i(Array.from({length:44},(s,r)=>{const o=r/43,a=.222*(1-o);return[a*Math.cos(o*20),2.62+o*1.04,1.1+.19*o+a*Math.sin(o*20)]}),.031,16776170);for(const s of[-1,1]){e(s*.595,2.31,1.76,.39,.5,.32,3216217),e(s*.61,2.33,1.805,.33,.41,.32,4381695),e(s*.61,2.36,1.86,.238,.32,.26,1249842),e(s*.61,2.44,1.962,.083,.086,.073,nt),e(s*.37,1.9,2.49,.14,.1,.064,9842794),e(s*.66,2.85,.94,.39,.86,.27,nt).rotation.z=-s*.35,e(s*.66,2.86,1.035,.21,.56,.12,16735659).rotation.z=-s*.35;for(let r=0;r<6;r++){const o=1.38+r*.095;i([[s*1.067,o,1.65],[s*1.086,o+.04,.45],[s*1.08,o+.47,-.55],[s*1.08,o+.16,-1.62]],.055,Bp[r])}for(const r of[0,Math.PI/2])e(s*1.114,1.94,.26,.05,.44,.105,wf).rotation.x=r}for(let s=0;s<6;s++){const r=(s-2.5)*.167;i([[r,2.69,1.09],[r*.86,2.94,.28],[r,2.78,-.67],[r+.22,2.55,-1.3],[r-.06,2.28,-2],[r-.3,1.96,-2.62]],.123,Bp[s])}}else{e(0,1.97,2.32,1.34,1.16,.83,16772035),e(0,1.46,2.47,.94,.52,.52,sl),e(0,1.55,2.67,.85,.31,.16,Et),D(n,0,1.77,2.739,.19,.24,.08,Et,Ef);for(let r=-2;r<=2;r++)D(n,r*.15,1.61,2.75,.121,.155,.07,16772035),D(n,r*.15,1.43,2.74,.116,.115,.065,16772035);for(const r of[-1,1]){e(r*.289,2.01,2.628,.52,.42,.25,Et).rotation.z=r*.32,e(r*.29,2.005,2.745,.29,.12,.064,16730893).rotation.z=r*.28,e(r*.29,2.008,2.777,.124,.082,.046,wf),e(r*.325,2.225,2.6,.69,.156,.23,16772035).rotation.z=r*.29,e(r*.512,1.779,2.48,.37,.31,.37,16772035),e(r*.91,1.47,2.38,.58,.48,.42,lt);for(let o=0;o<3;o++){const a=r*(.72+o*.206),c=1.59-.072*o;e(a,c,2.52,.194,.234,.235,sl),i([[a,c,2.51],[a*1.07,c+.03,2.79],[a*1.09,c-.1,2.95]],.076,16772035),D(n,a*1.09,c-.23,2.91,.176,.39,.18,sl,Ef).rotation.x=Math.PI+.34,D(n,r*1.08,2.04,-.83-o*.29,.16,1.02+o*.16,.16,sl,new rn(.5,.5,1,12)).rotation.x=-.19,e(r*1.08,2.546+o*.08,-.925-o*.305,.154,.052,.154,Et)}for(let o=0;o<3;o++){const a=new ch;a.moveTo(0,0),a.bezierCurveTo(.65,.47,.86,.04,1.6,.67),a.quadraticCurveTo(1.35,.27,1.18,.24),a.bezierCurveTo(1.96,.21,2.08,.61,3.46,.44),a.bezierCurveTo(2.42,.48,2.44,-.13,1.73,.02),a.quadraticCurveTo(2.06,-.17,2.52,-.23),a.bezierCurveTo(1.62,-.52,.89,-.21,0,0);const c=D(n,r*(1.105+.009*o),1.69,1.77,1-.21*o,.84-.23*o,1,[15017241,16741386,16764985][o],new Mu(a));c.rotation.y=Math.PI/2,c.material=c.material.clone(),c.material.side=zn}}}}const xe=new pc(1,1,1,2,.14),os=new rn(.5,.5,1,20),cn=11977164;function qe(n,t=0,e=0,i=0){const s=new ee;return n.add(s),s.position.set(t,e,i),s}const bt=qe(qt),wr=2109510,Re=qe(bt,0,.92,0);D(Re,0,.34,0,.51,.66,.31,wr,xe);D(Re,0,.48,0,.53,.15,.33,se,xe);D(Re,0,.86,0,.41,.45,.43,nt,xe);D(Re,0,.86,.077,.425,.19,.39,Et,xe);D(Re,0,.88,0,.093,.45,.45,se,xe);Wt(Re,"MW",0,.29,-.16,.33,.13,X);const Wu=[-1,1].map(n=>{const t=qe(Re,n*.33,.56),e=qe(bt,n*.145,.94),i=qe(e,0,-.415);return D(t,0,-.18,0,.16,.43,.21,se,xe),D(t,0,-.49,.07,.155,.31,.17,wr,xe).rotation.x=-.42,D(t,0,-.65,.15,.17,.18,.18,Et,xe),D(e,0,-.2,0,.22,.46,.25,wr,xe),D(i,0,-.2,0,.2,.44,.215,wr,xe),D(i,0,-.43,.05,.22,.16,.34,Et,xe),{arm:t,leg:e,knee:i,s:n}});function Hm(n,t){Re.position.y=.92+Math.abs(Math.sin(n))*.05*t;for(const{arm:e,leg:i,knee:s,s:r}of Wu)e.rotation.x=r*Math.sin(n)*.6*t,i.rotation.x=-e.rotation.x,s.rotation.x=Math.max(0,-r*Math.cos(n))*.85*t}const Ei=new jn(.5,16,12),k0=new In(.5,1,16);function Xu(n,t,e,i,s,r){const o=e>0,a=qe(qt,t,0,e),c=qe(a),l=[],h=o?0:X,f=o?.88:.41,d=o?1.54:1.39,u=o?1.4:.91,g=o?1.49:.53;a.rotation.order="YXZ",a.rotation.y=h;const x=new Qe({color:i,roughness:.24,metalness:.31});x.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 sight=normalize(vViewPosition);
      vec3 mirrorRay=(vec4(reflect(-sight,normal),0.)*viewMatrix).xyz;
      float horizon=1.-smoothstep(.015,.14,abs(mirrorRay.y-.21));
      float sheen=pow(1.-clamp(dot(normal,sight),0.,1.),3.);
      outgoingLight+=vec3(.48,.75,1.)*(.25*horizon+.34*sheen);
      outgoingLight+=vec3(1.,.86,.63)*pow(max(dot(mirrorRay,normalize(vec3(-.64,1.,.5))),0.),72.);
      #include <opaque_fragment>`)};for(const _ of[-1,1]){D(c,_*.67,g-.23,-2.422,.17,.092,.03,Et);for(let y=0;y<3;y++)D(c,_*(.09+y*.148),g-.245,-2.214,.05,.18,.27,Et)}const p=(_,y,T,R,C,b,S=i)=>{const P=D(c,_,g+y,T,R,C,b,S,xe);return S===i&&(P.material=x),P};for(const _ of[-1,1])p(_*1.14,.47,.86,.27,.15,.25,cn),p(_*1.14,.47,.735,.216,.12,.04,en),p(_*.82,.04,-2.283,.39,.17,.08,16722234),p(_*.82,.082,-2.33,.33,.041,.018,16755840),p(_*.67,-.23,-2.26,.24,.15,.31,cn);p(0,-.21,0,1.9,.32,4.36,Et),p(0,.1,0,2.1,o?.72:.51,4.54);const m=[2,4,5,6,7,9,10,11,13,19].includes(r);if([2,4,5,9,13,19].includes(r)){const _=r===4?1.12:r===5?1.82:1.55,y=o?1.58:r===2?.82:1.17,T=r===4?.22:-.14;D(c,0,g+(o?.48:.31),T,_,y,2.77,en,Ei),D(c,0,g+(o?.48:.31),T-.25,_+.04,y+.06,2.38,i,Ei);for(const R of[-1,1])D(c,R*.92,g+.19,1.42,.51,o?.98:.71,1.97,i,Ei),p(R*1.04,.22,-.43,.17,.42,1.37,s).rotation.x=.17}if(r===10||r===6){const _=xe.clone(),y=_.attributes.position;for(let T=0;T<y.count;T++){const R=y.getY(T)+.5;y.setX(T,y.getX(T)*(1-R*.23)),y.setZ(T,y.getZ(T)*(1-R*.52)-R*.085)}_.computeVertexNormals(),D(c,0,g+.66,r===6?-.78:-.15,1.94,r===6?1.05:.63,r===6?1.65:2.86,en,_),p(0,r===6?1.18:.97,r===6?-.94:-.39,1.56,.11,r===6?.87:1.45,s)}m||(p(0,.49,-.22,1.83,o?.88:r===2?.51:.66,2.13,en),p(0,o?.97:r===2?.77:.84,-.29,1.86,.13,1.94)),p(0,.05,2.27,1.15,.29,.12,Et),p(0,-.19,2.29,2.08,.14,.15,lt);for(const _ of[-1,1]){p(.76*_,.11,2.27,.45,.18,.09,16776144).material.emissive.setHex(16772533),p(.69*_,.08,-2.27,.63,.17,.1,15209250).material.emissive.setHex(10160136),p(.24*_,o?.47:.36,1.52,.23,.04,1.36,s),p(_*1.05,.08,0,.05,.13,4.12,s),m||(p(_*.87,.58,-1.15,.15,o?.8:.51,.19),p(_*.86,.55,.72,.11,o?.84:.46,.14).rotation.x=-.27),p(_,.48,.42,.3,.11,.21,Et),p(.6*_,-.22,-2.32,.19,.19,.31,cn),o?(p(.9*_,.56,-1.48,.18,1.22,.19,cn),p(.9*_,1.14,-1.48,.2,.08,.2,Et),p(.76*_,-.46,0,.16,.15,3.8,s)):(p(.73*_,.55,-1.91,.1,r===2?.84:.55,.12,lt),p(_*1.05,-.16,0,.14,.09,4,s));for(const y of[-1,1]){let T=function(C,b,S,P){D(R,_*C,0,0,b,S,b,P,os).rotation.z=X/2};const R=qe(a,_*u,f,y*d);l.push(R),T(o?.425:.19,f*1.34,.04,cn),T(o?.57:.33,f*.27,.055,cn),T(0,1.93*f,o?.86:.39,Et),T(o?.44:.2,f*1.15,.045,lt),T(o?.47:.23,f*.92,.05,s),T(o?.5:.26,f*.52,.06,Et);for(let C=0;C<20;C++){const b=C*X/10;o&&D(R,0,f*.95*Math.cos(b),f*.95*Math.sin(b),.92,.1,.18,2303275).rotation.set(b,.24*(C%2?1:-1),0),C%4===0&&(D(R,(o?.54:.3)*_,.33*f*Math.cos(b),.33*f*Math.sin(b),.04,f*.34,.08,cn).rotation.x=b)}Xe(R),o&&(p(_*.78,-.52,y*d,.21,.9,.21,s).rotation.z=_*.35,p(_,-.56,y*.86,.13,.12,1.9,cn).rotation.x=y*.31)}o&&p(0,f-g,_*d,2.9,.22,.22,lt)}if(o||p(0,r===2?.98:.8,-1.95,2.42,.09,.46,s),r===3&&p(0,.46,1.25,.78,.28,.7,Et),r===1)for(let _=-2;_<=2;_++)p(_*.32,1.16,.46,.26,.23,.19,16776144);const M=(_,y,T,R,C,b=0)=>{D(c,_,g+y,T,R*.39,R,R*.39,C,k0).rotation.z=b},v=(_,y,T,R)=>{for(const[C,b,S]of[[0,1,lt],[-.65,.85,cn],[-.71,.66,s],[-.77,.38,nt]]){const P=D(c,_,g+y,T+C*R,R*b,C===0?1.32*R:.1,R*b,S,os);P.rotation.x=X/2}};for(const _ of[-1,1])switch(r){case 0:p(_*.94,.75,-1.34,.14,1.3,.16,Et).rotation.x=.55,p(_*.8,.58,-1.84,.22,.35,.85,Et);break;case 1:for(let y=0;y<4;y++)M(_*.98,.73,-1.8+y*.35,.7,s,-_*.55);break;case 2:p(_*1.04,.81,-1.86,.11,.62,.7,s).rotation.z=-_*.32;break;case 3:for(let y=0;y<3;y++)p(_*1.09,.22,-.92+y*.22,.12,.43,.09,Et).rotation.x=-.44;break;case 4:v(_*1.08,.54,-1.54,.9),p(_*1.19,.97,-1.8,.1,1.06,.86,s).rotation.z=-_*.33;break;case 5:p(_*1.21,.42,-.57,.92,.16,2.38,s).rotation.set(.21,-_*.35,_*.28),p(_*.67,.51,1.72,.44,.16,1.55).rotation.x=.19;break;case 6:for(let y=0;y<4;y++)p(_*(.55+y*.12),.76,.98+y*.27,.17,.94,.18,cn).rotation.z=-_*.5;p(_*1.13,.09,-.13,.2,.24,1.74,cn);break;case 7:D(c,_*.67,g+.25,-1.56,1.24,1.34,1.6,s,Ei),v(_*.7,.32,-1.99,.53);break;case 8:for(let y=0;y<2;y++)p(_*(.2+y*.4),.46,2.18,.35,.36,.25,16776144);p(_*.91,1.06,0,.09,.13,2.05,cn);break;case 9:for(let y=0;y<6;y++)M(_*.87,.53,-2+y*.38,.86-y*.07,s,-_*.85);break;case 10:for(let y=0;y<6;y++)p(_*1.09,.13,-1.08+y*.38,.12,.49,.15,s).rotation.x=.54;v(_*.84,.47,-1.79,.54);break;case 11:D(c,_*.5,g+.7,-.53,.1,.1,.1,cn,new Pn(3.9,.7,6,20)),p(_*.52,.49,-.13,.59,.65,.3,Et);break;case 12:p(_*1.08,1.06,.2,.96,.29,.37,nt).rotation.z=_*.31,M(_*1.55,1.57,.2,1.05,nt,-_*.28),p(_*.83,.14,2.43,.22,.87,.19,lt);break;case 13:for(let y=0;y<7;y++)M(_*1.05,.05,-.27+y*.36,.41,nt,X);p(_*1.05,.43,1.58,.18,.21,.56,Et).rotation.x=.33,p(_*1.29,.53,-1.74,1.04,.11,.95,s).rotation.y=-_*.58;break;case 14:p(_*.59,1.25,.25,.83,.3,.43,_>0?2124799:16719904);for(let y=0;y<6;y++)p(_*1.05,.81,-2+y*.19,.12,.86,.06,cn);break;case 15:p(_*1.14,.28,2.25,.47,.54,.97,s).rotation.y=_*.39,M(_*.98,.36,2.73,.63,nt,X);break;case 16:for(let y=0;y<4;y++)M(_*.68,1.03,-2+y*.29,1.5-y*.24,y%2?nt:s,_*.31);break;case 17:p(_*.94,1.21,-.5,.1,.24,2.36,lt),p(_*.55,1.41,-.39,.83,.41,1.1,s),p(_*.91,.38,2.37,.17,1.16,.19,lt);break;case 18:for(let y=0;y<3;y++)p(_*.86,1.29,-1.67+y*.51,.17,1.61,.39,s).rotation.set(-.37,0,-_*.58);break;case 19:v(_*.89,1,-1.76,1.14),p(_*.89,.98,-.84,.49,.53,.9,lt)}switch(r){case 0:p(0,1.25,-1.05,2,.14,.15,Et);break;case 3:p(0,.69,1.26,.83,.25,.53,cn);break;case 6:p(0,.63,1.37,1,.57,1.2,Et);break;case 7:D(c,0,g+.56,.15,1.91,1.58,2.3,en,Ei);break;case 8:p(0,.99,-.07,1.23,.22,.68,s);break;case 9:for(let _=0;_<5;_++)M(0,1.12,-1+_*.35,1-_*.12,s);break;case 10:p(0,.41,1.44,1.97,.1,1.46,Et).rotation.x=.13;break;case 11:p(0,.54,.68,1.85,.46,.12,en).rotation.x=-.35;break;case 12:p(0,.26,2.48,1.79,.17,.15,lt);break;case 13:M(0,1.52,-.65,1.51,s);break;case 14:p(0,.81,-1.57,2.06,1.08,1.4),p(0,1.44,-1.52,1.95,.16,1.54,nt);break;case 15:for(let _=0;_<8;_++)p(0,.56+_*.29,-1.83-.46*Math.sin(_*.72),.39,.47,.47,_%2?s:Et);M(0,2.39,-1.13,.94,s,X);break;case 16:p(0,.09,2.54,2.95,.89,.23,cn).rotation.x=-.35;break;case 17:p(0,1.13,-.51,2.04,.14,2.42,lt);break;case 18:for(let _=0;_<3;_++)p(0,.49,1+_*.48,2.1,.07,.22,s);break;case 19:v(0,1.46,-1.63,.93)}if(r===28||r===29)$5(c,r===28);else if(r>=20){for(const _ of[-1,1])p(_*.83,1.22,-1.7,.1,.76,1,s).rotation.x=.4,r%2?v(_*.66,1,-1.9,.45):p(_*.97,.72,.26,.23,.19,3.8,s);r%4<2&&p(0,1.61,-1.85,2.4,.13,.65,s)}return Wt(c,n,0,g+.1,-2.29,.71,.18,X),Xe(c),{name:n,root:a,wheels:l,yaw:h,truck:o,r:f,radius:o?2.36:2.08,home:new I(t,0,e)}}const Vm=[["TITAN",se,Et,25],["VORTEX",5846476,12648248,28],["PULSE",314843,16722032,40],["FURY",13506858,nt,35],["JETSTREAM",3162589,16751127,44],["MANTA",51603,5514924,41],["HELLFIRE",16728112,16763682,38],["BUBBLE GUM",16737468,4520444,34],["DUST DEVIL",16759314,Et,36],["DRAGON",3521381,16735010,39],["LASER",2630213,1370874,43],["SUNSET",14762370,16758304,37],["EL TORO",11148578,16758308,27],["REEF",1472718,8579836,29],["RESCUE",15738409,nt,26],["SKORPION",3352128,16726173,28],["FROST",6327020,9175030,24],["SAFARI",3567686,16759848,27],["HORNET",16759817,Et,30],["NOVA",6764252,4716287,32],["BISON",9983028,16763715,31],["VIPER",3305808,12451638,30],["TUNDRA",12904191,3373021,30],["RAVEN",3223628,15479791,33],["ORBIT",13465583,2293502,42],["BLITZ",16627734,2173235,46],["CORAL",15353661,16764330,38],["GECKO",6016309,862517,41],["PRISMA",16774655,16731054,29],["KRALLENKÖNIG",2169649,16735e3,30]],ko=Vm.map(([n,t,e,i],s)=>{const r=s<2||s>=12&&s<24||s===28||s===29,o=Xu(n,s===1||s===3?-6:6,r?6:-6,t,e,s);return s>=4&&o.root.removeFromParent(),{...o,max:i,color:t,accent:e}}),Ri=ko.slice(0,4),Ol=document.createElement("canvas");Ol.width=Ol.height=128;const qu=Ol.getContext("2d"),Th=qu.createRadialGradient(64,64,5,64,64,64);Th.addColorStop(0,"#000c");Th.addColorStop(.6,"#0008");Th.addColorStop(1,"#0000");qu.fillStyle=Th;qu.fillRect(0,0,128,128);const Gm=new xn({map:new bs(Ol),transparent:!0,depthWrite:!1});for(const n of[bt,...ko.map(t=>t.root)]){const t=new he(new $n(n===bt?1.4:5,n===bt?1:6.4),Gm);t.rotation.x=-X/2,t.position.y=n===bt?.022:.08,n.add(t)}function ya(n){Hm(0,0);for(const{arm:t,leg:e,knee:i,s}of Wu)e.position.x=s*(n?.31:.145),e.rotation.z=n?s*.38:0,e.rotation.x=n?-.75:0,i.rotation.x=n?1:0,t.rotation.x=n?-.84:0}function Wm(n,t,e,i,s,r){const o=qe(qt,29+6*[0,1,3,2][n],0,-2.25),a=qe(o),c=qe(a,0,1.47,.53),l=16234291,h=2630187,f=6107166,d=new Qe({color:e,roughness:.84,metalness:0}),u=(v,_,y,T,R,C,b,S)=>{const P=D(v,_,y,T,R,C,b,S,Ei);return S===e&&(P.material=d),P};u(a,0,1.31,0,.84,.83,1.99,e),u(a,0,1.35,-.61,.85,.85,.91,e),u(a,0,1.56,0,.94,.46,.91,s),D(a,0,1.77,0,.72,.15,.62,f,xe),u(c,0,.33,.28,.52,1.32,.66,e).rotation.x=.49,u(c,0,.85,.58,.47,.52,.67,e),u(c,0,.72,.84,.37,.38,.72,e).rotation.x=.48,u(c,0,.58,1.1,.39,.33,.34,n?15318999:5515808),u(c,0,.64,1,.415,.375,.095,f).rotation.x=.4,(n===1||n===2)&&(D(c,0,1.28,.92,.17,.73,.17,l,k0).rotation.x=.52);for(let v=0;v<8;v++){const _=n?[i,s,r,16777215,r,s,i,r][v]:i;u(c,0,.15+v*.114,-.12+v*.071,.29,.45,.21,_).rotation.x=.28,u(a,(v%3-1)*.063,1.48-v*.12,-1-v*.047,.23,.49,.25,_).rotation.x=.32}const g=[],x=[];for(const v of[-1,1]){D(c,v*.15,1.17,.49,.15,.33,.15,e,k0).rotation.z=-v*.18;for(let _=0;_<4;_++){const y=[i,s,r,nt][_];n?(u(c,v*.16,.18+_*.22,-.06+_*.098,.19,.53,.31,y).rotation.x=.44,D(a,v*.399,1.46,-.57-_*.084,.045,.12,.12,y,xe).rotation.x=.785):t==="Flocke"&&u(a,v*.378,1.4+_%2*.1,-.38-_*.13,.09,.15,.13,i)}u(c,v*.207,.907,.74,.087,.11,.11,Et),u(c,v*.227,.924,.782,.028,.032,.03,nt),u(c,v*.166,1.155,.548,.067,.135,.041,13142390),u(c,v*.113,.61,1.231,.055,.06,.053,h);for(const _ of[-1,1]){const y=qe(o,v*.245,1.35,_*.615),T=qe(y,0,-.64,0);u(y,0,-.22,0,.31,.89,_<0?.46:.34,e),u(T,0,-.28,0,.155,.74,.18,e),u(T,0,-.49,0,.17,.25,.19,nt),D(T,0,-.615,.035,.194,.17,.26,h,xe),g.push({leg:y,shin:T,s:v,t:_})}if(n>=2){const _=qe(a,v*.35,1.55,.28);for(let y=0;y<10;y++){const T=u(_,v*(.42+.157*y),.03*y,-.56+y*.085,.44,.17,1.55-y*.045,[i,s,r,nt,s][y%5]);T.rotation.y=-v*(.12+y*.088)}u(_,v*.87,.17,.09,1.8,.33,.64,i).rotation.z=v*.16,Xe(_),x.push({wing:_,s:v})}}Xe(c),Xe(a);const p=new he(new $n(2.2,3.2),Gm);p.rotation.x=-X/2,p.position.y=.065,o.add(p);let m=0;function M(v,_,y){m+=v*(y?6:3+_*9),p.visible=!y,a.position.y=y?.065*Math.sin(m):.06*_*Math.abs(Math.sin(m)),c.rotation.x=.075*Math.cos(m)*_;for(const{leg:T,shin:R,s:C,t:b}of g){const S=Math.sin(m)*C*b;T.rotation.x=y?.4:.52*_*S,R.rotation.x=y?.62:Math.max(0,Math.cos(m)*C*b)*_*.67}for(const{wing:T,s:R}of x)T.scale.x=y?1:.48,T.rotation.z=R*(y?.56*Math.sin(m):.3),T.rotation.y=R*(y?0:1.26)}return M(0,0,!1),{name:t,root:o,animate:M,head:c,home:o.position.clone(),yaw:0,radius:1.49,canFly:n>=2}}const j5=[[0,"Karamell",12081961,4334377,15642195,16774352],[1,"Regenbogen",16775418,16721547,320506,16762402],[2,"Sternenwind",14281471,7823839,839660,16743111],[0,"Flocke",15656660,9071956,14591304,16777215],[0,"Mitternacht",2697280,1381925,7821720,13283839],[1,"Zuckerwatte",16750538,10367743,16775027,6750199],[1,"Meeresglanz",5237207,1334015,15547326,12975941],[1,"Sonnenfunke",16764230,16727334,16397749,7548415],[2,"Mondlicht",5849783,2748159,16735219,16770409],[2,"Morgenrot",16743796,16768563,15344782,9718781],[3,"Wolkenweiß",16776954,16107092,16772533,11460607],[3,"Gewitter",3290961,10520314,5676031,14011647],[3,"Koralle",16757147,11870296,16741972,16771714]],Bl=j5.map(([n,t,e,i,s,r],o)=>{const a=Wm(n,t,e,i,s,r);return o>=3&&a.root.removeFromParent(),{...a,index:n,color:e,accent:i}}),K5=[...Bl.slice(0,3),Bl[10]];qt.add(Bl[10].root);function xl(n,t,e,i){const s=new ee,r=qe(s),o=qe(s,0,2.88,0),a=qe(s,.18,1.9,-3.56),c=(h,f,d,u,g,x,p=t)=>D(r,h,f,d,u,g,x,p,xe);s.position.set(-29,0,-5),D(r,0,1.41,.4,2.04,1.93,3.8,t,Ei),D(r,0,1.56,1,1.98,1.6,2.84,en,Ei),c(0,1.51,-1.96,.28,.33,3.42).rotation.x=.13,c(0,1.99,-3.48,.15,1.4,.58,e).rotation.x=-.25,c(0,1.64,-3,1.9,.12,.43,e),c(0,2.47,-.15,1.02,.37,1.92),c(0,2.66,0,.19,.52,.19,lt),c(0,1.66,2.29,.062,1.12,.08,lt).rotation.x=-.36,c(0,.84,1.81,.39,.2,.29,nt);for(const h of[-1,1]){c(h*.67,1.57,1.98,.061,1.12,.08,lt).rotation.x=-.26,c(h*1.013,1.29,-.08,.054,.064,.24,cn),c(h*.514,2.46,-.57,.045,.24,.71,lt);for(let f=0;f<4;f++)c(h*.542,2.46,-.8+f*.15,.028,.19,.04,cn).rotation.x=.32;c(h*.92,1.69,-3,.12,.1,.24,h<0?16728116:3470483),c(h*.152,1.66,-3.39,.025,.13,.38,nt).rotation.x=-.25,c(h*.92,.11,.31,.11,.16,3.14,lt),c(h*.92,.21,1.92,.11,.16,.51,lt).rotation.x=-.42;for(const f of[-1,1])c(h*.76,.45,.28+f*.83,.09,.91,.11,lt).rotation.z=h*.48;c(h*.946,1.42,.19,.09,1.08,1.24),c(h*.99,1.63,.19,.07,.56,.98,en),c(h*1.01,1.14,.24,.055,.15,1.26,e),i===0?(c(h*1.08,1,-.38,.05,.54,.17,nt),c(h*1.08,1,-.38,.05,.17,.54,nt)):i===1?(c(h*1.13,.97,-.38,1.15,.12,.66,e).rotation.z=h*.28,D(r,h*1.33,1.19,-.4,.52,.56,1.8,t,Ei)):(D(r,h*.93,.24,.36,.53,.52,3.44,e,Ei),c(h*.51,2.42,-.45,.42,.48,1.68,lt))}for(let h=0;h<3+i;h++){const f=qe(o);f.rotation.y=h*2*X/(3+i),D(f,1.56,0,0,3.09,.045,.18,Et),D(f,2.73,0,0,.066,.053,.188,nt),D(f,3,0,0,.27,.055,.19,e)}for(let h=0;h<2;h++)D(a,0,0,0,.06,1.36,.1,Et).rotation.x=h*X/2;c(0,2.58,-3.35,.17,.12,.36,nt).rotation.x=-.25,c(0,1.62,-1.43,.68,.26,.12,lt);for(const h of[-1,1])c(h*.22,1.62,-1.51,.19,.16,.08,16729648),c(h*.146,1.65,-2.62,.02,.16,.27,e).rotation.x=.13;Xe(r);function l(h,f,d){o.rotation.y+=h*(d?33:5),a.rotation.x+=h*(d?53:8)}return{root:s,home:s.position.clone(),yaw:0,name:n,color:t,accent:e,index:4,canFly:!0,radius:3.72,animate:l}}const Xm=[xl("Lifeguard",15348518,nt,0),xl("Falke",2109264,3996916,1),xl("Seestern",16756001,1663660,2)],ys=xl("Bundeswehr · Adler",5793855,2700073,1);ys.root.position.set(-336,0,-300);ys.yaw=ys.root.rotation.y=X/2;ys.home.copy(ys.root.position);_l(ys.root,1.05,1.56,-.22);qt.add(ys.root);const Zs=[...K5,Xm[0],ys];qt.add(Zs[4].root);function J5(n){const[t,e,i]=Vm[[12,14,18][n]];return Xu(t,6,6,e,i,[12,14,18][n])}function Wi(n){const t=n;return t.material=t.material.clone(),t.material.color}const Ah=[Wi(Re.children[0])],qm=[],Q5=Wi(Re.children[1]);for(const{arm:n,leg:t,knee:e}of Wu)Ah.push(Wi(n.children[0]),Wi(n.children[1])),qm.push(Wi(t.children[1]),Wi(e.children[0]));for(const n of Re.children.slice(2,5))n.visible=!1;D(Re,0,.86,0,.43,.45,.44,16039054,xe);D(Re,0,.775,.222,.086,.016,.012,8731690,xe);for(const n of[-1,1])D(Re,n*.219,.844,0,.065,.114,.095,16039054,xe),D(Re,n*.092,.93,.221,.079,.016,.018,6831921,xe).rotation.z=.085*n,D(Re,n*.17,.326,-.158,.032,.5,.026,1518403,xe);D(Re,0,.308,-.175,.273,.236,.05,1321018,xe);Wt(Re,"MW",0,.31,-.207,.236,.087,X);const Yu=[];function kl(n,t,e,i,s,r){const o=D(Re,n,t,e,i,s,r,Et,xe);return Yu.push(Wi(o)),o}const t4=kl(0,1.04,0,.47,.16,.48),kp=kl(0,.92,-.19,.47,.34,.17),e4=[-1,1].map(n=>{D(Re,n*.092,.86,.22,.043,.063,.023,Et,xe),D(Re,n*.087,.877,.234,.012,.014,.006,nt);const t=kl(n*.275,.77,-.085,.14,.53,.18);t.rotation.z=n*.16;const e=kl(n*.204,.935,.111,.071,.18,.16),i=D(Re,n*.25,.965,-.085,.15,.07,.19,se,xe);return{braid:t,bang:e,tie:i}}),Ym=D(Re,0,1.112,0,.521,.183,.522,wr,xe),Zm=D(Re,0,1.054,.285,.526,.055,.26,wr,xe),H0=D(Re,0,.615,-.117,.6,.24,.42,wr,xe),n4=D(Re,0,1.128,.261,.125,.076,.013,nt,xe),i4=[-1,1].map(n=>D(Re,n*.075,.457,.175,.017,.19,.02,nt));Ah.push(...[Ym,Zm,H0].map(Wi));function s4(n,t,e,i,s){$m.forEach((r,o)=>r.visible=e===4+o),jm.forEach((r,o)=>r.visible=s===3+o),Ah.forEach(r=>r.setHex(i)),Yu.forEach(r=>r.setHex(t)),qm.forEach(r=>r.setHex(s===2?i:2571349)),Q5.setHex(s===1?i:s===2?nt:se),Ym.visible=Zm.visible=n4.visible=e===0,H0.visible=s===1,i4.forEach(r=>r.visible=H0.visible),kp.scale.y=e===1?.73:.34,kp.position.y=e===1?.72:.92,t4.scale.x=n?.5:.47;for(const{braid:r,bang:o,tie:a}of e4)r.visible=a.visible=e===2,o.scale.y=e===1?.64:n?.36:.15,o.position.y=1.02-o.scale.y/2,o.position.x=Math.sign(o.position.x)*(n?.229:.205)}function Zu(n,t,e,i,s){const r=Xu(n,t,e,i,nt,s);return r.yaw=r.root.rotation.y=0,{...r,color:i,accent:nt,max:38}}const r4=Zu("FLASH",450,-334,16738343,24),Ss=Zu("Polizei",-39,-198,1205716,3),xi=Zu("Feuerwehr",-26,-198,15020075,2),Ni=6123848,yi=3424305,Tf=10851431;function _l(n,t,e,i){for(const s of[-1,1]){for(const[r,o,a]of[[0,.21,nt],[.014,.125,Et]])D(n,s*(t+r),e,i,.025,o,.61,a),D(n,s*(t+r),e,i,.025,.61,o,a);[Et,15218990,16763689].forEach((r,o)=>D(n,s*t,e+.1-o*.1,i-.65,.035,.1,.45,r))}}function Af(n,t,e,i){const s=qe(qt,e,0,i),r=qe(s),o=[];s.userData.army=!0,s.rotation.y=X/2;const a=n===0,c=n===2,l=a?.43:c?.61:.52,h=(u,g,x,p,m,M,v=Ni)=>D(r,u,g,x,p,m,M,v,xe),f=a?2:c?2.12:1.55,d=a?1.38:c?1.23:1;for(const u of[-1,1]){for(const g of[-1,1]){const x=qe(s,u*d,l,g*f);o.push(x);for(const[p,m,M,v]of[[0,2*l,.55,Et],[.29,l*1.35,.1,Ni],[.35,l*.61,.07,yi]])D(x,u*p,0,0,m,M,m,v,os).rotation.z=X/2;if(!a)for(let p=0;p<14;p++){const m=p*X/7;D(x,0,l*Math.cos(m),l*Math.sin(m),.58,.075,.13,lt).rotation.x=m}Xe(x)}if(h(u*.84,1,a?2.71:c?2.99:2.26,.39,.2,.13,16774333),h(u*.88,1,a?-2.71:c?-3:-2.26,.26,.17,.1,16725540),a){h(u*d,.5,0,.68,.86,4.7,Et);for(let g=-3;g<=3;g++)D(r,u*1.69,.49,g*.57,.53,.1,.53,Ni,os).rotation.z=X/2,D(r,u*1.76,.49,g*.57,.25,.08,.25,yi,os).rotation.z=X/2;for(let g=-11;g<=11;g++)h(u*d,.092,g*.215,.76,.14,.145,lt);for(let g=-3;g<=3;g++)h(u*1.53,1.06,g*.68,.55,.44,.66,[yi,Ni,Tf,Ni][(g+3)%4])}else h(u*d,1.24,c?2.1:1.55,.65,.16,1.42,yi),h(u*(d+.17),2.02,c?2.4:1.01,.22,.38,.2,Et),h(u*d,.75,0,.52,.15,1.52,lt)}if(a){h(0,1.02,0,2.85,.78,5.42),h(0,1.42,-.15,2.82,.38,4.42,yi),h(0,1.96,-.24,2.48,.89,2.85).rotation.y=.02,D(r,0,2.48,-.64,1,.22,1,yi,os),h(0,2.67,-.39,.51,.23,.27,en),h(-.93,2.97,-1.34,.04,1.61,.04,Et);for(const[u,g,x,p]of[[2.55,.25,3.8,Ni],[1.51,.49,1.24,yi],[4.26,.4,.6,yi],[4.57,.26,.035,Et]])D(r,0,2,u,g,x,g,p,os).rotation.x=X/2;_l(r,1.275,1.99,0);for(let u=0;u<8;u++)h(0,1.435,-1.74-u*.11,1.8,.07,.07,Et)}else{const u=c?2.57:2.1,g=c?3:2.25;h(0,1.1,0,u,.83,2*g),h(0,.68,g,u+.2,.22,.18,Et),h(0,1.21,g,.99,.52,.11,Et);for(let M=-3;M<=3;M++)h(M*.137,1.21,g+.075,.065,.46,.05,Ni);const x=c?2.18:1.93,p=c?2:-.38,m=c?1.9:3.26;h(0,x,p,u-.19,c?1.25:.9,m,en),h(0,x+(c?.68:.49),p,u,.2,m+.14);for(const M of[-1,1]){for(const v of[-1,0,1])h(M*(u/2-.07),x,p+v*(m/2-.06),.16,c?1.26:.96,.16);h(M*(u/2-.03),1.31,p,.14,.59,m-.25,yi)}if(c){h(0,2.12,-1.03,2.68,1.85,3.85,Ni);for(let M=0;M<6;M++)h(0,2.19,-2.81+M*.71,2.75,1.79,.1,yi);h(0,2.02,-2.99,2.19,1.67,.09,yi),_l(r,1.36,2.18,-.34)}else D(r,0,1.62,-2.26,1.04,.39,1.04,Et,os).rotation.x=X/2,D(r,0,1.62,-2.47,.65,.08,.65,Ni,os).rotation.x=X/2,h(0,2.51,-.61,1.92,.1,2.25,lt),h(0,2.71,-.89,1.54,.35,1.41,Tf),_l(r,1.1,1.25,.28)}return Xe(r),{name:t,root:s,wheels:o,yaw:X/2,truck:a||c,r:l,radius:a||c?3.14:2.38,home:s.position.clone(),color:Ni,accent:Tf,max:a?17:c?25:37}}const o4=[Af(0,"Panzer",-306,-243),Af(1,"Geländewagen",-306,-255),Af(2,"Transport-LKW",-306,-231)],Ho=[r4,Ss,xi,...o4];for(const n of[xi,Ss]){const t=n.root,e=n===xi;if(e){D(t,0,1.72,-.67,2.1,1.95,2.96,13182504);for(const i of[-1,1]){D(t,i*1.06,1.7,-.7,.06,1.46,2.44,cn);for(let s=0;s<7;s++)D(t,i*1.1,1.1+s*.2,-.7,.04,.034,2.4,lt);D(t,i*.4,2.8,-.25,.1,.1,3.8,nt)}for(let i=0;i<11;i++)D(t,0,2.8,-2+i*.34,.8,.08,.08,nt);D(t,0,1.77,1.26,2,1.62,1.03,15546927),D(t,0,2.05,1.8,1.9,.8,.08,en)}for(const i of[-1,1]){D(t,i*1.12,1,0,.05,.38,3.7,e?16771584:nt),Wt(t,e?"112":"POLIZEI",i*1.16,1.05,0,1.76,.36,i*X/2);const s=D(t,i*.58,e?2.83:1.88,e?1.26:0,.74,.3,.44,2255850);s.name=i===1?"right":"left",s.material=new xn({color:2112175})}}const $u=qe(qt),xr=new Map,Rf=new Ki,Hp=new pc(1,1,1,1,.13);function Cf(n,t,e,i,s,r){const o=ko[n].root;o.updateMatrixWorld(!0);const a=new me().makeRotationY(s).scale(new I(r,r,r)).setPosition(t,e,i).multiply(o.matrixWorld.clone().invert());o.traverseVisible(c=>{if(!(c instanceof he)||c.material.map||!c.material.color)return;const l=c.geometry===xe?Hp:c.geometry;xr.has(l)||xr.set(l,[]);const h=a.clone().multiply(c.matrixWorld);for(let f=0;f<(c instanceof ai?c.count:1);f++){const d=new me;c instanceof ai&&c.getMatrixAt(f,d);const u=h.clone().multiply(d),g=l===Hp&&new I().setFromMatrixScale(u).length()<.58;g&&!xr.has(Rf)&&xr.set(Rf,[]),xr.get(g?Rf:l).push([u,c.material.color])}})}let a4=0;for(const n of[-1,1])for(let t=-2;t<=2;t++)Cf([2,4,28,9,6,5,7,29,8,11][a4++],n*13.35,20.23,t*4.65,-n*1.35,.68),Cf(15+t+(n>0?5:0),t*4.5,20.25,n*13.5,n>0?X:0,.56),Cf([3,24,10,25,26][t+2],t*4.5,22.7,n*16.65,(n>0?X:0)+.25,.56);const c4=new Qe({roughness:.29,metalness:.28});for(const[n,t]of xr){const e=new ai(n,c4,t.length);t.forEach(([i,s],r)=>{e.setMatrixAt(r,i),e.setColorAt(r,s)}),$u.add(e)}xr.clear();function l4(n){$u.visible=n.y>8&&Math.hypot(n.x,n.z)<100}$u.visible=!1;const $m=Array.from({length:10},()=>qe(Re)),jm=Array.from({length:10},()=>qe(Re));function Ci(n,t,e,i,s,r,o,a=0){const c=D($m[n],t,e,i,s,r,o,Et,Ei);Yu.push(Wi(c)),c.rotation.z=a}Ci(0,0,1.22,-.09,.36,.33,.36);Ci(1,0,1.09,-.29,.21,.23,.22);Ci(1,0,.81,-.32,.19,.59,.19,-.22);for(let n=0;n<7;n++){const t=n*X/6;Ci(2,.258*Math.cos(t),.97+.19*Math.sin(t),.01,.22,.21,.49),Ci(3,0,1.15,-.21+n*.07,.134,.21+.08*Math.sin(t),.14),Ci(4,.26+.058*Math.sin(n*2),1-n*.081,.05,.15,.16,.17)}Ci(5,-.05,1.06,.165,.54,.2,.24,.31);for(const n of[-1,1]){Ci(6,n*.23,1.145,-.05,.26,.27,.25),Ci(7,n*.231,.869,0,.143,.54,.44);for(let t=0;t<4;t++)Ci(8,n*(.055+.06*t),1.1,.08,.113,.28-t*.026,.37,-n*.145*t);for(let t=0;t<5;t++)Ci(9,n*(.225+.032*Math.sin(2*t)),.96-.098*t,-.045,.168,.22,.33)}function sn(n,t,e,i,s,r,o,a,c=0){const l=D(jm[n],t,e,i,s,r,o,a??nt,xe);a===void 0&&Ah.push(Wi(l)),l.rotation.z=c}for(let n=0;n<10;n++)sn(n,0,.343,0,.548,.645,.362);for(const n of[-1,1])sn(0,n*.188,.38,.187,.12,.58,.04,Et),sn(1,n*.112,.56,.206,.07,.29,.042,nt,-n*.9),sn(2,n*.185,.445,.203,.13,.43,.048,16763682),sn(3,n*.263,.563,0,.245,.21,.448,lt,-n*.28),sn(4,n*.15,.36,.197,.16,.17,.04,9659191),sn(5,n*.16,.28,.198,.085,.61,.038,nt),sn(6,n*.13,.5,.195,.11,.44,.037,Et),sn(7,n*.13,.53,.2,.1,.41,.035,1582137,-n*.54),sn(8,n*.218,.06,.02,.22,.39,.39,void 0,n*.26),sn(9,n*.16,.48,.2,.27,.12,.05,se,n*.48);sn(0,0,.36,.21,.034,.6,.03,cn);sn(1,0,.035,0,.59,.21,.392);sn(2,0,.22,.211,.56,.09,.04,nt);sn(3,0,.4,.195,.27,.28,.055,3988974,.785);sn(4,0,.649,0,.63,.128,.47,14042155);sn(5,0,.14,.22,.557,.085,.03,Et);sn(6,0,.253,.22,.42,.31,.045,2505043);sn(7,0,.56,.224,.082,.23,.04,16725044);sn(8,0,.203,0,.579,.088,.4,16764744);sn(9,0,.685,0,.6,.096,.43,1651785);const Km=["auto","v8","marine","rotor","pony","whinny","f1"],Rh=new Map;let qn,ks=0,V0="city",G0="";const Hl=document.getElementById("sound");function Ch(){const n=document.hidden||!document.getElementById("portal").hidden,t=V0+ks+n;if(G0!==t){G0=t;for(const[e,i]of Rh){const s=!n&&ks===0&&V0===e?.53:0;i.gain.gain.setTargetAtTime(s,i.gain.context.currentTime,e==="skid"||ks!==0||n?.035:.48)}}}async function h4(n,t){const e=await fetch("./audio/"+t+".mp3");if(!e.ok)throw Error(t);const i=await n.decodeAudioData(await e.arrayBuffer()),s=n.createBufferSource(),r=n.createGain();r.gain.value=0,s.buffer=i,s.loop=!0,s.connect(r).connect(n.destination),t!=="whinny"&&s.start(),Rh.set(t,{source:s,gain:r}),G0="",Ch()}function Jm(){if(!window.AudioContext){Hl.hidden=!0;return}if(!qn){const n=qn=new AudioContext;for(const t of["city","skid","metal","ride",...Km])h4(n,t).catch(()=>{Hl.title="Ton konnte nicht vollständig geladen werden"})}qn.resume().catch(()=>{})}document.addEventListener("visibilitychange",()=>{document.hidden?qn?.suspend():qn&&ks!==2&&qn.resume().catch(()=>{}),Ch()});function f4(n,t,e){Ch();const i=Rh.get("skid");if(!i)return;const s=i.gain.context.currentTime;i.gain.gain.setTargetAtTime(ks===2||e||document.hidden?0:t*.65,s,.055),i.source.playbackRate.setTargetAtTime(.87+.25*t,s,.08)}let Vp=0;function u4(n,t,e,i){if(!qn)return;const s=qn.currentTime;for(const r of Km){const o=Rh.get(r);if(!o)continue;const a=ks!==2&&!e&&!document.hidden;if(r==="whinny"){if(a&&i&&s>Vp){Vp=s+12+Math.random()*22;const l=qn.createBufferSource();l.buffer=o.source.buffer,l.connect(o.gain),l.start()}o.gain.gain.setTargetAtTime(a&&i?.34:0,s,.08);continue}const c=r==="pony"?.52+Math.abs(t)*.062:r==="rotor"?1:.66+Math.min(.94,Math.abs(t)/(r==="f1"?48:33));o.source.playbackRate.setTargetAtTime(c,s,.15),o.gain.gain.setTargetAtTime(a&&n===r&&(r!=="pony"||Math.abs(t)>.45)?.41:0,s,.08)}}const Vl=document.getElementById("radio");Hl.onclick=()=>Vl.hidden=!Vl.hidden;["1 · City-Action","2 · Offroad-Metal","3 · Reitmusik","Nur Effekte","Ton aus"].forEach((n,t)=>{const e=document.createElement("button");e.textContent=n,Vl.append(e),e.onclick=()=>{ks=t<3?0:t-2,t<3&&(V0=["city","metal","ride"][t]),Vl.hidden=!0,Hl.textContent=t<3?"♫ Radio "+(t+1):n,Jm(),Ch()}});let pa;function Qm(n){if(!qn)return;if(n&&!pa){const e=qn.createOscillator(),i=qn.createGain();i.gain.value=0,e.type="triangle",e.connect(i).connect(qn.destination),e.start(),pa={tone:e,level:i}}if(!pa)return;const t=qn.currentTime;pa.tone.frequency.value=Math.floor(t*2)%2?440:585,pa.level.gain.setTargetAtTime(n&&!document.hidden&&ks!==2?.18:0,t,.03)}const $s=n=>document.getElementById(n),jo=document.createElement("div");jo.id="response";jo.innerHTML='<div id="dispatch"></div><button id="beacon">Blaulicht</button><button id="horn">Martinshorn</button><button id="help"></button>';$s("roadHud").append(jo);jo.hidden=!0;const tr=new ee,js=new ee,cs=new ee,Fs=new ee;qt.add(tr,Fs);tr.add(js,cs);D(js,0,.7,0,4,1.1,2,15905059);D(js,.36,1.52,0,2.1,.8,1.78,3490659);D(js,-1.62,1.56,0,1.14,.12,2,16748050).rotation.z=.88;for(const n of[-1,1])for(const t of[-1,1])D(js,n*1.35,.46,t*.98,.75,.75,.3,1185830,new rn(.5,.5,1,14).rotateX(Math.PI/2));for(let n=0;n<5;n++)D(js,n*1.8-3.6,.6,2,.75,1.2,.75,16737587,new In(.5,1,10)),D(js,n*1.8-3.6,.52,2,.47,.21,.47,16777215);for(let n=0;n<17;n++){const t=D(cs,Math.sin(n*8)*3,0,Math.cos(n*23)*1.5,1.7,1,1.7,16748312,new In(.65,1,7));t.material=new xn({color:[16736294,16756244,16768312][n%3]})}for(let n=0;n<40;n++)D(Fs,0,0,0,.38,.38,.38,n%3?3788031:11534335,new fc(.5));const Ph=new ee;tr.add(Ph);D(Ph,0,8,0,2,3,2,16760118,new In(.5,1,8).rotateZ(Math.PI));for(let n=0;n<4;n++)Wt(Ph,"EINSATZ",Math.sin(n*Math.PI/2)*1.6,10,Math.cos(n*Math.PI/2)*1.6,5.6,1,n*Math.PI/2);let vo,Hs=!1,Vs=!1,wo=!1,mo=0,Na=!1;const ec=tr.position;function d4(){return tr.visible?[ec.x,ec.z]:void 0}function ju(){tr.visible=Fs.visible=!1,jo.hidden=!0,vo=void 0,Hs=Vs=wo=Na=!1,mo=0,Qm(!1);for(const n of[xi,Ss])t2(n,!1)}function t2(n,t){for(const e of["left","right"]){const i=n.root.getObjectByName(e);i.material.color.setHex(t&&performance.now()%440<220==(e==="left")?6486783:1653180),i.scale.y=t?.46:.3}}ju();function p4(n){ju(),vo=n,Hs=!0,tr.visible=!0;const[t,e]=[[-125,-150],[75,-270],[-175,-350],[125,-430],[25,-110],[175,-550]][Math.floor(Math.random()*6)];ec.set(t,0,e-5),cs.visible=n===xi,js.visible=!cs.visible}$s("beacon").onclick=()=>Hs=!Hs;$s("horn").onclick=()=>Vs=!Vs;$s("help").onclick=()=>{Na||(wo=!0)};function m4(n,t){const e=n===xi||n===Ss;jo.hidden=!e||t,Qm(e&&Vs&&!t);for(const i of[xi,Ss])t2(i,i===n&&Hs);$s("beacon").classList.toggle("on",Hs),$s("horn").classList.toggle("on",Vs),e||(Hs=Vs=!1,wo=!1,Fs.visible=!1)}function g4(n,t,e){if(!vo&&t!==xi&&t!==Ss)return;const i=performance.now()/1e3;Fs.visible=!1;const s=$s("dispatch"),r=$s("help");if(r.hidden=!0,s.textContent=Na?"Einsatz geschafft!":vo?"Anderes Einsatzfahrzeug benötigt":"Freie Fahrt · Aufträge in der Leitstelle",!vo||Na||(Ph.position.y=Math.sin(i*3)*.65,cs.children.forEach((d,u)=>{d.scale.y=(4+2*Math.sin(u+i*6))*(1-mo),d.position.y=d.scale.y/2}),t!==vo))return;const o=t.root.position,a=ec.x-o.x,c=ec.z-o.z,l=Math.hypot(a,c),h=["↑","↖","←","↙","↓","↘","→","↗"][Ie.euclideanModulo(Math.round((Math.atan2(a,c)-t.yaw)*4/Math.PI),8)],f=cs.visible?"Brand":"Unfall";if(s.textContent=f+" · "+h+" "+Math.round(l)+" m"+(l<19?" · Anhalten":""),l>=19||Math.abs(e)>1){wo=!1;return}r.hidden=!1,r.textContent=wo?Math.floor(mo*100)+" %":cs.visible?"Wasser marsch!":"Unfallhilfe",wo&&(s.textContent=cs.visible?"Lösche Brand …":"Sichere Unfallstelle …",mo=Math.min(1,mo+n/3),cs.visible&&(Fs.visible=!0,Fs.children.forEach((d,u)=>{const g=(i*1.72+u/40)%1;d.position.set(o.x+a*g,2.9+g*7-g*g*9,o.z+c*g+g*.36*Math.sin(16*i+u))})),mo>=1&&(Na=!0,tr.visible=Fs.visible=!1,r.hidden=!0,Hs=Vs=!1,s.textContent="Einsatz geschafft!"))}function x4(n){return Vs&&(n===xi||n===Ss)}const e2='meta[name="game-version"]',nc=document.querySelector(e2).content,Fa=document.querySelector("#checkUpdate"),n2=document.querySelector("#updateNotice"),Gp=document.querySelector("#updateText"),Gl=document.querySelector("#installUpdate"),Wl=document.querySelector("#later");Fa.textContent=nc+" · Nach Updates suchen";let vl="",i2="",Ml=0;const To=new URL(location.href),s2=To.searchParams.get("mwUpdate");s2&&(To.searchParams.delete("mwUpdate"),history.replaceState(history.state,"",To));function Sa(n,t=!1){if(Gp.textContent=n,n.includes("Monster Wheels")){const e=new Image;e.src="./monster-wheels.webp",e.alt="Monster Wheels",e.className="wordmark";const[i,s]=n.split("Monster Wheels");Gp.replaceChildren(i,e,s)}n2.hidden=!1,Gl.hidden=!t,Wl.textContent=t?"Später":"OK"}s2===nc&&Sa("Update installiert · Monster Wheels "+nc);function _4(n){if(!/^\d+\.\d+\.\d+$/.test(n))return!1;const t=n.split(".").map(Number),e=nc.split(".").map(Number);return(t[0]-e[0]||t[1]-e[1]||t[2]-e[2])>0}async function Hr(n=!1,t=!1){if(Fa.disabled||!n&&(document.hidden||Date.now()-Ml<3e4))return;Ml=Date.now(),Fa.disabled=Gl.disabled=Wl.disabled=!0,n&&Sa(t?"Update wird vorbereitet …":"Suche nach Updates …");const e=new AbortController,i=setTimeout(()=>e.abort(),9e3);try{const s=new URL("./index.html",To);s.searchParams.set("check",String(Ml));const r=await fetch(s,{cache:"no-store",signal:e.signal});if(!r.ok)throw Error();const o=new DOMParser().parseFromString(await r.text(),"text/html"),a=o.querySelector(e2)?.content;if(!a||!/^\d+\.\d+\.\d+$/.test(a))throw Error();if(!_4(a)){n&&Sa("Monster Wheels "+nc+" ist aktuell.");return}if(t&&a===vl){const c=Array.from(o.querySelectorAll("script[type=module][src],link[rel=stylesheet]"));if(!c.length)throw Error();await Promise.all(c.map(async l=>{const h=new URL(l.getAttribute("src")||l.getAttribute("href"),s);if(h.origin!==location.origin)throw Error();const f=await fetch(h,{signal:e.signal});if(!f.ok||f.headers.get("content-type")?.includes("text/html"))throw Error();await f.arrayBuffer()})),To.searchParams.set("mwUpdate",a),location.replace(To.href);return}vl=a,(n||a!==i2)&&Sa("Update "+a+" verfügbar. Beim Installieren startet das Spiel neu.",!0)}catch{n&&Sa("Update gerade nicht erreichbar. Du kannst weiterspielen und es später erneut versuchen.",!!vl)}finally{clearTimeout(i),Fa.disabled=Gl.disabled=Wl.disabled=!1}}Wl.onclick=()=>{n2.hidden=!0,i2=vl};Fa.onclick=()=>Hr(!0);Gl.onclick=()=>Hr(!0,!0);window.addEventListener("online",()=>{Ml=0,Hr()});document.addEventListener("visibilitychange",()=>Hr());window.addEventListener("pageshow",()=>Hr());setInterval(()=>Hr(),6e4);Hr();const ic=1800,Ko=new nn,sc=new Cn(new Float32Array(ic*12),3).setUsage(lc),Ao=new Cn(new Float32Array(ic*16),4).setUsage(lc);Ko.setAttribute("position",sc);Ko.setAttribute("color",Ao);const r2=[];for(let n=0;n<ic*4;n+=4)r2.push(n,n+1,n+2,n+1,n+2,n+3);Ko.setIndex(r2);Ko.setDrawRange(0,0);const o2=new he(Ko,new xn({vertexColors:!0,transparent:!0,side:zn,depthWrite:!1}));o2.frustumCulled=!1;qt.add(o2);let Pf=0,yl=0;const Lf=[new I,new I];let go=!1,Ro=0;function vc(){Ro=0,go=!1}function v4(n,t,e,i){if(!i||e<6)return vc(),0;const s=Ie.smoothstep(e,7,23)*t;return Ro=Ie.damp(Ro,s,s===0?9:6,n),Ro*.31}function M4(n,t,e){const i=Math.abs(Ro);if(i<.12){go=!1;return}const s=Math.cos(t),r=Math.sin(t);go&&Math.hypot(Lf[0].x-n.x,Lf[0].z-n.z)>6&&(go=!1);for(let o=0;o<2;o++){const a=e[o*2].position,c=n.x+s*a.x+r*a.z,l=n.z-r*a.x+s*a.z,h=Lf[o];if(go){const f=Math.hypot(c-h.x,l-h.z);if(f<.16)continue;const d=.16*(l-h.z)/f,u=.16*(h.x-c)/f,g=Pf*4;for(let x=0;x<4;x++){const p=x%2?1:-1;sc.setXYZ(g+x,(x<2?h.x:c)+p*d,.048,(x<2?h.z:l)+p*u),Ao.setXYZW(g+x,.009,.009,.012,.12+i*.65)}Pf=(Pf+1)%ic,yl=Math.min(yl+1,ic),Ko.setDrawRange(0,yl*6),sc.needsUpdate=Ao.needsUpdate=!0}h.set(c,0,l)}go=!0}function y4(n,t){let e=0;for(let i=0;i<yl*4;i+=4){if(!Ao.getW(i))continue;const s=sc.getX(i)-n,r=sc.getZ(i)-t;if(!(s*s+r*r>10.24)){for(let o=0;o<4;o++)Ao.setW(i+o,0);e++}}return e&&(Ao.needsUpdate=!0),e}const S4=new jn(1,14,10),If=new In(1,1,6);function He(n,t,e,i,s,r,o,a,c=S4){return D(n,t,e,i,s,r,o,a,c)}const za=1316377,Wp=16772308;function b4(n,t){const e=new ee,i=new ee,s=new ee;e.add(i),i.add(s),qt.add(e);const r=n?[7439507,9018020,5399410][t%3]:[12482880,10310697,12814670][t%3],o=n?13292759:13736543,a=[];if(He(i,0,.53,0,.52,.52,n?1.18:.82,r),He(i,0,.39,.2,.48,.38,.72,o),n){He(i,0,.43,-.82,.35,.32,.78,r),He(i,0,.78,.62,.44,.61,.45,r).rotation.x=.36;for(let l=0;l<12;l++){const h=l*2.4;He(i,.43*Math.sin(h),.53+.47*Math.cos(h),.55*Math.cos(l*4),.081,.065,.115,5399665)}}s.position.set(0,n?1.12:.94,.77),He(s,0,0,0,.42,.4,.46,r),He(s,0,-.08,.32,.36,.28,.3,n?o:8406819);for(const l of[-1,1]){if(!n)He(s,.26*l,.33,-.12,.112,.14,.08,5648412),He(s,.26*l,.35,-.06,.072,.089,.036,14850938),He(s,.12*l,-.04,.595,.05,.038,.03,za);else{He(s,.125*l,-.093,.51,.167,.137,.135,Wp);for(let h=0;h<3;h++)He(s,.31*l,-.08-h*.046,.58,.24,.009,.012,Wp).rotation.z=l*(.18-h*.18)}He(s,.296*l,.092,.298,.078,.082,.077,za),He(s,.299*l,.12,.362,.024,.024,.019,16777215);for(const h of[-1,1]){const f=n?He(e,l*(h===1?.59:.17),.16,h===1?.22:-1.55,.18,.09,.46,r):He(e,l*.305,.245,h*.48,.139,.275,.14,6501400);f.rotation.y=l*(n?-.55:.04),a.push(f)}}n&&He(s,0,.013,.62,.092,.066,.059,za),Xe(s),Xe(i);const c=(n?1.07:.96)*(t%4===2?.76:1);return e.scale.setScalar(c),{group:e,body:i,head:s,limbs:a,seal:n}}function a2(){const n=new ee,t=new ee;qt.add(n),n.add(t),t.position.z=-1.24;const e=3362665;He(n,0,0,.15,.61,.62,2.1,e),He(n,0,-.23,.42,.57,.45,1.81,13885664),He(n,0,.88,-.15,.12,1.25,.55,e,If).rotation.x=-.33,He(t,0,0,-.63,.32,.33,1.18,e);for(const i of[-1,1]){He(t,0,i*.31,-1.62,.105,1.32,.37,e,If).rotation.x=i>0?-.56:X+.56,He(n,i*.83,.04,.16,.24,1.63,.51,e,If).rotation.z=-i*1.35,He(n,i*.362,.125,1.72,.071,.071,.086,za);for(let s=0;s<3;s++)He(n,i*.543,.04,.84+s*.125,.034,.21,.023,za)}return Xe(n),Xe(t),{g:n,tail:t}}const Ku=(n,t)=>new I(us.x+t*Math.sin(n),0,us.z+t*Math.cos(n));function E4(n,t){for(let e=0;e<160;e++){const i=n+(e%2?1:-1)*Math.ceil(e/2)*.003;let s=!0;for(let r=0;r<200;r++){const o=r*X/100,a=i+.009*Math.sin(o),c=(t+14)*.5*be(Math.cos(o)*1.24,-1,1)+(t-14)*.5;if(c<0)continue;const l=Ku(a,qs(a)+c);if(l.z>894||fs(l.x,l.z,1.2,1.1)){s=!1;break}}if(s)return i}return n}const w4=[3.09,3.24,2.82,3.48,2.31,2.08,1.41,1.29,.19,-.24,-1.1,-1.24,-2.05,-2.24].map((n,t)=>{const e=E4(n,t<4?5:21);return{...b4(t%2===1,t),angle:e,limit:t<4?5:21}}),T4=Array.from({length:6},a2),A4=Array.from({length:6},a2);function Xp(n,t){const e=t*(.048+n*.002)+n*1.08+X;return Ku(e,qs(e)*(.79+.073*Math.sin(3*e+n)))}let Df=0,Uf=0;function c2(n,t){const e=Math.hypot(t.x-120,t.z-529)<90;T4.forEach(({g:s,tail:r},o)=>{if(s.visible=e,!e)return;const a=n*.22+o*2.09,c=o%2?1:-1,l=o>=4,h=l?9:2.52,f=l?10:11.6;s.scale.setScalar(.52+.06*(o%2)),s.position.set(120+(l?0:c*8.95)+h*Math.sin(a),(l?8.42:o<2?3.18:5.27)+.32*Math.sin(a*2),529+f*Math.cos(a)),s.rotation.y=Math.atan2(h*Math.cos(a),-f*Math.sin(a)),r.rotation.y=.4*Math.sin(n*5+o)});const i=t.z>246;w4.forEach(({group:s,head:r,body:o,limbs:a,seal:c,angle:l,limit:h},f)=>{if(!i){s.visible=!1;return}const d=n*(.104+.006*(f%4))+f*1.87,u=be(Math.cos(d)*1.24,-1,1),g=(h+14)*.5*u+(h-14)*.5,x=l+.009*Math.sin(d),p=Ku(x,qs(x)+g);s.visible=p.distanceToSquared(t)<155**2,s.position.copy(p),s.rotation.y=l+Math.atan2(.115*Math.cos(d),-Math.sin(d));const m=Ie.smoothstep(-g,0,2.5),M=n*(c?4:8)+f,v=1-Ie.smoothstep(Math.abs(u),.9,1);s.position.y=m*(-.61+.048*Math.sin(n*3+f))+(c?-.085:.024)*(1-m)+v*.039*Math.sin(M),r.rotation.y=.27*Math.sin(n*1.48+f),r.rotation.x=(c?-.15:.24)+.17*Math.sin(n*1.84+f),o.rotation.x=c?.1*Math.sin(M)*v:0,a.forEach((_,y)=>{_.rotation.x=v*(y===0||y===3?1:-1)*.52*Math.sin(M),c&&(_.rotation.y=(y<2?1:-1)*(.51+.32*Math.sin(M)))})}),i&&n>Df+2&&(Uf=(Uf+1+Math.floor(Math.random()*5))%6,Df=n+3+Math.random()*7),A4.forEach(({g:s,tail:r},o)=>{if(!i){s.visible=!1;return}const a=Xp(o,n),c=Xp(o,n+.05).sub(a);s.visible=a.distanceToSquared(t)<210**2,s.position.copy(a),s.position.y=-.19+.105*Math.sin(n*2+o),s.rotation.y=Math.atan2(c.x,c.z);const l=be((n-Df)/1.7,0,1);s.rotation.x=0,o===Uf&&l>0&&l<1&&(s.position.y+=18*l*(1-l),s.rotation.x=.93*(2*l-1)*Math.min(1,12*l,12*(1-l))),r.rotation.y=.44*Math.sin(n*5+o),s.rotation.z=.07*Math.cos(n*3+o)})}const zi=new ai(new hc(1),new Qe({color:16777215}),120);qt.add(zi);zi.frustumCulled=!1;zi.count=0;const Ds=[],rl=new De;let qp=0;function R4(n,t,e){const i=Math.min(.09,n-qp);if(qp=n,t&&Math.abs(e)>2){t.root.updateMatrixWorld(!0);for(const s of t.wheels){const r=s.getWorldPosition(new I);if(Pr(r.x,r.z)<.055||t.root.position.y>Qt(r.x,r.z)+1.2)continue;r.y=Qt(r.x,r.z)+.32;const o=Math.sign(s.position.x);for(let a=0;a<Math.ceil(i*46)&&Ds.length<120;a++){const c=new I(o*(1+Math.random()*4),1.2+Math.random()*Math.min(5,Math.abs(e)*.35),-e*(.08+Math.random()*.24)).applyQuaternion(t.root.quaternion);Ds.push({p:r.clone(),v:c,age:0,blue:Q1(r.x,r.z),size:.045+Math.random()*.115})}}}for(let s=Ds.length-1;s>=0;s--){const r=Ds[s];r.age+=i,r.v.y-=16*i,r.p.addScaledVector(r.v,i),(r.age>.83||r.p.y<Qt(r.p.x,r.p.z))&&Ds.splice(s,1)}Ds.forEach((s,r)=>{rl.position.copy(s.p),rl.scale.set(s.size,s.size*1.32,s.size),rl.updateMatrix(),zi.setMatrixAt(r,rl.matrix),zi.setColorAt(r,new Vt(s.blue?8775423:6829591))}),zi.instanceColor&&(zi.instanceColor.needsUpdate=!0),zi.count=Ds.length,zi.visible=!!Ds.length,zi.instanceMatrix.needsUpdate=!0}const Tr=Array.from({length:144},(n,t)=>new at(t%9*50-200,Math.floor(t/9)*40-630)),Xl=Tr.map((n,t)=>[t-9,t+9,t-1,t+1].filter(e=>Tr[e]&&Tr[e].distanceTo(n)<=50)),Yp=new Map,W0=new Map;let ql=0;const X0=(n,t)=>n*144+t;function C4(){const n=Xl.map(i=>i.slice()),t=[0],e=[];for(;t.length;){const i=t[t.length-1],s=t[t.length-2],r=n[i];if(!r.length){e.push(t.pop());continue}const o=r.indexOf(i+i-s),a=r.findIndex(c=>c!==s);t.push(r.splice(Math.max(0,o>=0?o:a),1)[0])}return e.pop(),e}const yr=C4();function Zp(n,t){const e=Tr[t].clone().sub(Tr[n]).normalize();return{dir:e,side:new at(-e.y,e.x).multiplyScalar(2.85)}}function l2(n,t,e){const i=Zp(n,t),s=Zp(t,e),r=Tr[t],o=Tr[n].clone().add(i.side).addScaledVector(i.dir,9),a=r.clone().add(i.side).addScaledVector(i.dir,-9),c=r.clone().add(s.side).addScaledVector(s.dir,9),l=new xu(a,a.clone().addScaledVector(i.dir,5),c.clone().addScaledVector(s.dir,-5),c);l.arcLengthDivisions=16;const h=a.distanceTo(o);return{start:o,dir:i.dir,turn:l,road:h,length:h+l.getLength()}}const Yl=[];function h2(n,t){let e=1/0,i=n;for(const s of Xl[t]){if(s===n)continue;const r=X0(t,s),a=Yl.filter(c=>c.a===t&&c.b===s||c.b===t&&c.c===s).length*6+Math.max(0,8-(ql-(Yp.get(r)??-10)))+Math.random()*3+(W0.get(r)??0)*.24;a<e&&(e=a,i=s)}return Yp.set(X0(t,i),ql),i}function P4(n,t,e){const i=e>=24?(e-24)*yr.length/2:-1,s=i>=0?yr[i]:(e*53+29)%144,r=i>=0?yr[i+1]:Xl[s][e%Xl[s].length],o=i>=0?yr[i+2]:h2(s,r),a=[];if(i>=0){D(n,0,1.7,-.85,2.1,1.85,2.7,16029460),D(n,0,2.7,-.85,2.13,.14,2.73,13885662),Wt(n,"CITY CLEAN",0,1.78,-2.23,1.86,.52,Math.PI),D(n,0,2.32,1.4,.4,.42,.4,16759581);for(const c of[-1,1]){const l=new ee;n.add(l),l.position.set(c*1.25,.18,2),a.push(l),D(n,c*1.08,1.52,-.96,.08,.42,2.45,15988702),D(l,0,.2,0,1.95,.28,1.95,14714649,new rn(.42,.5,1,16));for(let h=0;h<8;h++)D(l,.92*Math.cos(h*Math.PI/4),0,.92*Math.sin(h*Math.PI/4),.38,.29,.38,h%2?1581101:5397862)}}Yl.push({g:n,light:t,a:s,b:r,c:o,index:i,brush:a,leg:l2(s,r,o),dist:5+e%13,pace:i>=0?7:e===23?16:9+e%5,offset:0,yielding:!1,passed:!1,delay:0,clean:0})}const fo=new at,ol=new at;function L4(n,t,e,i,s){ql+=n;let r=!1;const o=e&&s!==void 0&&t.y<2.8,a=Math.sin(s??0),c=Math.cos(s??0);for(const l of Yl){let h=l.leg;const f=l.g.position.x-t.x,d=l.g.position.z-t.z,u=f*a+d*c,g=Math.abs(f*c-d*a),x=Math.abs(h.dir.x*a+h.dir.y*c)>.72;!o||g>24||u>12?l.passed=!1:l.yielding&&u<-10&&(l.passed=!0);const p=o&&!l.passed&&u>-4&&u<64&&g<(x?10:21),m=l.c-l.b===l.b-l.a,M=l.dist>h.road&&!m,v=p&&!M&&(x||g>8);l.yielding=v||l.yielding&&o&&!l.passed&&u>-10&&u<68&&g<22&&!M;const _=l.dist>=h.road-.35&&l.dist<=h.road,y=Yl.some(F=>F!==l&&(F.a===l.a&&F.b===l.b&&F.dist>l.dist&&F.dist-l.dist<6.7||_&&(F.b===l.b&&F.dist>F.leg.road||F.a===l.b&&F.b===l.c&&F.dist<7)));l.delay=Math.max(0,l.delay-n);const T=l.passed&&x&&g<5&&u<0&&u>-9;if(!y&&!l.delay&&!l.yielding&&!T&&(l.dist+=n*(l.dist>=h.road&&l.c-l.b!==l.b-l.a?Math.min(l.pace,7):l.pace)),l.dist>=h.length){l.dist-=h.length;const F=X0(l.a,l.b);W0.set(F,(W0.get(F)??0)+1),l.a=l.b,l.b=l.c,l.index>=0?(l.index=(l.index+1)%yr.length,l.c=yr[(l.index+2)%yr.length]):l.c=h2(l.a,l.b),l.leg=h=l2(l.a,l.b,l.c)}if(l.dist<=h.road)fo.copy(h.start).addScaledVector(h.dir,l.dist),ol.copy(h.dir);else{const F=(l.dist-h.road)/(h.length-h.road);h.turn.getPointAt(F,fo),h.turn.getTangentAt(F,ol)}const R=ol.x,C=ol.y,b=l.yielding?l.index>=0?-2.8:-3.45:0,S=b-l.offset;l.offset=Ie.damp(l.offset,b,l.yielding?5:2,n);const P=t.x-fo.x-C*l.offset,N=t.z-fo.y+R*l.offset,z=P*C-N*R,B=P*R+N*C;if(e&&t.y<2.8&&Math.abs(z)<2.44&&Math.abs(B)<4.4){const F=2.44-Math.abs(z),G=4.4-Math.abs(B),q=F<G?F*Math.sign(z||1):0,W=F>=G?G*Math.sign(B||1):0,ct=t.x+(q*C+W*R)*.45,xt=t.z+(-q*R+W*C)*.45,Rt=i(ct,xt,2.35);Rt&&(t.x=ct,t.z=xt),l.offset=Ie.clamp(l.offset-q*(Rt?.55:1),l.yielding?-3.6:-2.6,2.6),l.dist=Ie.clamp(l.dist-W*(Rt?.55:1),0,h.length-.001),l.delay=.32,r=!0}l.g.position.set(fo.x+C*l.offset,0,fo.y-R*l.offset),l.g.rotation.y=Math.atan2(R,C)+S*.065,l.index>=0&&(l.brush.forEach((F,G)=>F.rotation.y+=n*(G?11:-11)),(l.clean-=n)<=0&&(y4(l.g.position.x+R*2,l.g.position.z+C*2),l.clean=.09)),l.light.forEach((F,G)=>{F.material.emissive.setHex(Math.floor(ql*6)%2===G?1085439:0),F.material.emissiveIntensity=4})}return r}const I4=[0,1,2].map(J5),{lap:D4,route:U4}=Ms;let $p=0;function N4(n,t,e,i){$p+=n*18,I4.forEach((s,r)=>{let[o,a,c]=U4($p+D4*r/3+9);const l=t.x-o,h=t.z-a,f=l*Math.cos(c)-h*Math.sin(c),d=l*Math.sin(c)+h*Math.cos(c),u=Math.max(0,1-Math.abs(d)/16)*Math.max(0,1-Math.abs(f)/5.5),g=!e&&t.y<10?(f>0?-1:1)*5.5*u:0;o+=Math.cos(c)*g,a-=Math.sin(c)*g;const x=Math.abs(o)<8&&Math.abs(c)<.35&&a>67?Math.max(0,3.6+.27*(a-67)-.034*(a-67)**2):0,p=Math.max(Qt(o,a),x),m=s.root.userData.push??=new at;m.multiplyScalar(Math.exp(-n*2));const M=new at(t.x-o-m.x,t.z-a-m.y),v=M.length();e&&v<4.35&&Math.abs(t.y-p)<2&&(M.normalize().multiplyScalar(Math.min(.16,(4.35-v)*.48)),m.sub(M),i(t.x+M.x,t.z+M.y,2.4)&&(t.x+=M.x,t.z+=M.y)),s.root.position.set(o+m.x,p,a+m.y);const _=x>0?.27-.068*(a-67):(Qt(o+Math.sin(c),a+Math.cos(c))-Qt(o-Math.sin(c),a-Math.cos(c)))*.5;s.root.rotation.set(-Math.atan(_),c,Math.atan((Qt(o+Math.cos(c),a-Math.sin(c))-Qt(o-Math.cos(c),a+Math.sin(c)))*.5),"YXZ");for(const y of s.wheels)y.rotation.x+=n*18/s.r})}const ba=48,jp=[16729258,16764470,3407871,10844927].map((n,t)=>{const e=new $n(1,1,1,ba-1),i=new Float32Array(ba*6);for(let r=0;r<ba*2;r++)new Vt(n).multiplyScalar((1-Math.floor(r/2)/ba)**1.4).toArray(i,3*r);e.setAttribute("color",new Cn(i,3));const s=new he(e,new xn({vertexColors:!0,transparent:!0,side:zn,depthWrite:!1,blending:Sl}));return s.visible=!1,s.frustumCulled=!1,qt.add(s),s});let al=0,cl=0;function Ju(n,t,e=0){if(!t){cl=al=0;for(const i of jp)i.visible=!1;return}al+=n,!(al<.022)&&(al%=.022,cl=Math.min(ba,cl+1),jp.forEach((i,s)=>{const r=i.geometry.attributes.position,o=r.array;o.copyWithin(6,0,o.length-6);for(let a=0;a<2;a++){const c=(s-1.5)*.117+(a-.5)*.15;r.setXYZ(a,t.x-1.33*Math.sin(e)+c*Math.cos(e),t.y+1.23+c*.38,t.z-1.33*Math.cos(e)-c*Math.sin(e))}r.needsUpdate=!0,i.geometry.setDrawRange(0,(cl-1)*6),i.visible=!0}))}const Qu=[];function f2(){const n=new ee;return qt.add(n),n}for(let n=0;n<26;n++){const t=n>=20&&n<=22,e=n>=16&&n<20,i=n===23,s=n%3===0,r=f2(),o=t?14165281:e?1204176:i?6422321:[13453657,6790587,14911267,3236937][n%4],a=(l,h,f,d,u,g,x)=>D(r,l,h,f,d,u,g,x);a(0,.68,0,2,.81,4.35,o),a(0,1.31,-.23,1.83,s||t?1:.69,i?1:s||t?3:2.41,2572633),i||a(0,s||t?1.83:1.69,-.23,1.91,.12,s||t?3:2.44,o);const c=[];for(const l of[-1,1]){for(const h of[-1,1])D(r,l*.95,.42,h*1.41,.4,.83,.83,1645603,new rn(.5,.5,1,10).rotateZ(X/2));if(a(l*.65,.78,2.2,.46,.21,.08,16776363),t||e){a(l*1.02,.92,0,.08,.3,3.8,15204179),Wt(r,t?"FEUERWEHR":"POLIZEI",l*1.06,1.1,0,2.6,.47,l*X/2);const h=a(l*.48,2.05,.74,.58,.25,.42,1465305);t&&(h.position.y=2.78),h.material=h.material.clone(),c.push(h)}if(t){a(0,1.66,-.81,2,1.65,2.68,o),a(l*1.01,1.71,-.81,.06,1,2.2,11188158),a(l*.4,2.56,0,.1,.1,4,11583178);for(let h=0;h<9;h++)a(0,2.54,h*.44-1.8,.82,.1,.09,16777215)}if(i){const h=a(l*1.22,1.52,-1.34,.16,1.64,1.97,7615146);h.rotation.z=-l*.62;for(let f=0;f<3;f++)a(l*1.23,1.56,-2.14+f*.73,.21,1.76,.08,13004799).rotation.z=-l*.62}}if(i){r.name="Dr. Funke";const l=new jn(.5,14,10),h=new In(.5,1,8),f=2569296,d=15307098,u=3734271,g=16774874,x=(p,m,M,v,_,y,T)=>D(r,p,m,M,v,_,y,T,l);x(0,1.72,-.17,1.06,1.03,.86,15526647),x(0,2.38,-.1,1.14,1.23,1,d),x(0,2.57,-.36,1.31,1.15,.88,15133951),x(0,2.28,.431,.204,.188,.225,16559221),x(0,2.075,.326,.44,.17,.092,5251890),x(0,2.11,.368,.325,.061,.05,g),a(0,2.47,.428,.21,.076,.073,f),x(0,1.755,.298,.137,.157,.151,u);for(const p of[-1,1]){x(p*.55,2.32,-.052,.22,.33,.23,d),x(p*.55,2.42,-.105,.18,.43,.43,f),x(p*.63,2.43,-.11,.07,.29,.26,u);for(let m=0;m<5;m++)D(r,p*(.16+m*.126),3.12-m*.122,-.27,.41,.88-m*.065,.56,m%2?13358843:16383231,h).rotation.set(-.35-m*.11,0,-p*(.23+m*.245));x(p*.251,2.455,.361,.528,.457,.187,f),x(p*.251,2.46,.419,.43,.36,.15,u),x(p*.246,2.465,.475,.315,.268,.07,738155),x(p*.216,2.45,.511,.115,.162,.042,793140),x(p*.264,2.518,.518,.086,.073,.035,16777215),x(p*.283,2.697,.367,.472,.114,.166,16185343).rotation.z=p*.31,x(p*.113,2.176,.431,.303,.107,.099,g).rotation.z=p*.23,a(p*.24,1.807,.201,.18,.43,.107,11189212).rotation.z=-p*.69,x(p*.152,1.76,.268,.263,.171,.101,8862136).rotation.z=p*.22,x(p*.524,1.638,.214,.306,.346,.83,15725823).rotation.x=.26,x(p*.385,1.54,.588,.282,.242,.25,f),x(p*.405,1.56,1.923,.42,.283,.44,f),x(p*.406,1.607,2.012,.29,.173,.315,16738340),x(p*.402,1.632,2.147,.09,.13,.076,1382693),D(r,p*.53,1.72,1.46,.223,.812,.3,g,h).rotation.set(-.7,0,-p*.34),x(p*.31,1.26,2.585,.139,.095,.137,f);for(let m=0;m<4;m++)D(r,p*(.096+m*.142),.83,2.552,.126,.205,.117,g,h).rotation.x=X}D(r,0,1.5,.57,1,1,1,f,new Pn(.38,.053,6,16)).rotation.x=-.44,x(0,1.167,1.78,1.63,.83,1.75,3713604),x(0,1.118,2.338,1.47,.55,.72,o),x(0,.758,2.34,1.39,.31,.627,f);for(let p=0;p<8;p++)a(0,1+p*.14,-2-p*.25,.74-p*.07,.51,.55,o),a(0,1.35+p*.14,-2-p*.25,.24,.35,.29,16736529)}if(Xe(r),n===22){r.position.set(-75,0,-198.5);continue}P4(r,n===20?c:[],n)}function u2(n){const t=f2(),e=n?4543280:15620223;D(t,0,1.08,0,.48,.66,.33,e),D(t,0,1.61,0,.39,.45,.39,15907458),D(t,0,1.85,0,.46,.16,.45,n?e:6305314),D(t,0,1.68,-.22,.42,n?.12:.62,.17,n?e:6305314),n&&D(t,0,1.81,0,.66,.07,.63,e);const i=[],s=[];for(const r of[-1,1])i.push(D(t,r*.31,1.18,.18,.15,.65,.16,e)),s.push(D(t,r*.14,.41,0,.21,.8,.23,2572117)),D(t,r*.095,1.65,.2,.045,.05,.02,2106155);return{g:t,arms:i,legs:s}}for(let n=0;n<6;n++){const t=Wm(0,"",[11494188,15459545,4404010][n%3],3678240,16499538,16514542),e=n<3?27:58,i=66+n%3*6,s=n%3===0?u2(!1):null;s&&(s.g.position.set(i+1.1,0,e+2),s.g.rotation.y=-X/2,D(s.g,0,1.24,.62,.18,.16,.34,16749602)),Qu.push((r,o)=>{const a=r*.32+n,c=s?0:Math.sin(a);t.root.position.set(i+1.4*c,0,e+6*c),t.root.rotation.y=s?0:.22+X*(1-Math.tanh(6*Math.cos(a)))/2,t.animate(o,s?0:Math.abs(Math.cos(a))*.45,!1),t.head.rotation.x=s?.34+.12*Math.sin(r*2):.89*Math.pow(c,8),s?.arms.forEach((l,h)=>l.rotation.x=-1.38+.35*Math.sin(3*r+h))})}const Nf=u2(!0);Qu.push(n=>{const t=n*.22;Nf.g.position.set(87+Math.sin(t)*4,0,116+Math.cos(t)*1.5),Nf.g.rotation.y=Math.atan2(4*Math.cos(t),-1.5*Math.sin(t)),Nf.legs.forEach((e,i)=>e.rotation.x=.35*Math.sin(4*n+i*X))});let Kp=0;function F4(n){Kp+=n;for(const t of Qu)t(Kp,n)}const Jp=[ko.filter(n=>!n.truck),ko.filter(n=>n.truck),Bl,Xm],Oi=n=>document.getElementById(n),Ff=Oi("showroom"),ma=Oi("turntable"),ga=Oi("list");function z4(n,t){const e=new Xo,i=new Wn(36,1,.1,80);e.background=new Vt(1055788);const s=new Cr(16773080,2.4),r=new Cr(11922175,3);s.position.set(4,8,5),r.position.set(-5,3,-4),e.add(s,r,new uc(16775935,9018048,2.1));const o=new he(new rn(3.38,3.55,.21,64),new Qe({color:3426657}));o.position.y=-.12;const a=new he(new Pn(3.31,.04,8,80),new xn);a.rotation.x=Math.PI/2,e.add(o,a);let c=1,l=!1,h=0,f=0;const d=[0,0,0,0],u=()=>Jp[f][d[f]];function g(M){d[f]=M,c=.98;const v=u();a.material.color.setHex(v.accent),Oi("modelName").textContent=v.name,Oi("detail").textContent="index"in v?["Pferd · Reiten","Einhorn · Zauberflug","Alihorn · Reiten & Fliegen","Pegasus · Reiten & Fliegen","Hubschrauber · 115 km/h"][v.index]:(v.truck?"Monstertruck":"Stadtflitzer")+" · "+Math.round(v.max*3.6)+" km/h",Oi("choose").textContent="index"in v?v.index===4?"Einsteigen  ›":"Losreiten  ›":"Losfahren  ›",Array.from(ga.children).forEach((_,y)=>_.setAttribute("aria-pressed",String(M===y)))}function x(M){f=M,Ff.hidden=!1,document.body.classList.add("selecting"),Array.from(Oi("tabs").children).forEach((v,_)=>v.setAttribute("aria-pressed",String(_===M))),ga.dataset.tab=String(M),ga.replaceChildren(),Jp[M].forEach((v,_)=>{const y=document.createElement("button"),T=document.createElement("span"),R=C=>"#"+C.toString(16).padStart(6,"0");if(T.style.background="linear-gradient(115deg,"+R(v.color)+" 56%,"+R(v.accent)+" 57%)",v.name==="PRISMA"&&(T.style.background="linear-gradient(120deg,#ff3a8b,#ffdd25,#22edc0,#795aff)"),y.append(T,v.name),"index"in v){const C=document.createElement("small");C.textContent=["Pferd","Einhorn","Alihorn","Pegasus","Hubschrauber"][v.index],y.append(C)}y.onclick=()=>g(_),ga.append(y)}),g(d[M]),ga.scrollTop=0}function p(){Ff.hidden=!0,document.body.classList.remove("selecting"),l=!1}Array.from(Oi("tabs").children).forEach((M,v)=>M.addEventListener("click",()=>x(v))),Oi("cancel").onclick=p,Oi("choose").onclick=()=>{p(),t(u())},ma.onpointerdown=M=>{l=!0,h=M.clientX,ma.setPointerCapture(M.pointerId)},ma.onpointermove=M=>{l&&(c+=(M.clientX-h)*.015,h=M.clientX)},ma.onlostpointercapture=()=>l=!1;function m(M){const v=u(),_=v.root,y=ma.getBoundingClientRect(),T=_.parent,R=_.position.clone(),C=_.rotation.clone(),b=bt.visible;bt.visible=!1,e.add(_),_.position.set(0,0,0),l||(c+=M*.32),_.rotation.set(0,c,0);const S="index"in v,P=S?1.54:v.truck?1.66:1;i.aspect=y.width/y.height,i.updateProjectionMatrix();const N=S&&v.index===4?Math.max(10,14/i.aspect):Math.max(S?7:v.truck?9:7.1,(S?7.4:10.4)/i.aspect);i.position.set(0,P+.26*N,N),i.lookAt(0,P,0),n.setViewport(y.x,innerHeight-y.bottom,y.width,y.height),n.render(e,i),n.setViewport(0,0,innerWidth,innerHeight),_.removeFromParent(),T?.add(_),_.position.copy(R),_.rotation.copy(C),bt.visible=b}return{show:x,close:p,render:m,get open(){return!Ff.hidden}}}const{route:Bi,lap:zs}=Bo,O4=(n,t)=>Bo.nearest(n,t,!0),On=new ee;qt.add(On);const B4=3291460,q0=15021365,Co=16118504,mi=1254201,zf=Math.ceil(zs/3.5),d2=[];for(let n=0;n<zf;n++){const t=n*zs/zf,e=(n+1)*zs/zf,[i,s]=Bi(t),[r,o]=Bi(t,-12.6),[a,c]=Bi(t,12.6),[l,h]=Bi(e,-12.6),[f,d]=Bi(e,12.6);d2.push(r,.026,o,l,.026,h,a,.026,c,a,.026,c,l,.026,h,f,.026,d);for(const u of[-1,1])for(const g of[11,13]){if(u===1&&i>420&&s>-460&&s<-316)continue;const[x,p]=Bi(t,u*g),[m,M]=Bi(e,u*g),v=g===11;D(On,(x+m)/2,v?.048:.52,(p+M)/2,v?1.4:.48,v?.042:1,Math.hypot(x-m,p-M)+.14,v?n%2?Co:q0:n%6?mi:q0).rotation.y=Math.atan2(m-x,M-p)}}const td=new nn;td.setAttribute("position",new fe(d2,3));td.computeVertexNormals();const p2=new he(td,new Qe({color:B4,side:zn,roughness:.87}));p2.receiveShadow=!0;qt.add(p2);D(On,443,.01,-390,20,.02,132,6581882);for(let n=0;n<20;n++)for(let t=0;t<2;t++)D(On,415.5+n,.045,-350+t,1,.05,1,(n+t)%2?Co:mi);for(const n of[413,437])D(On,n,3.8,-350,.6,7.6,.6,mi);D(On,425,7,-350,25,2,.75,mi);for(const n of[0,X])Wt(On,"NORDRING   •   START / ZIEL",425,7,-350+.4*Math.cos(n),21,1.7,n);for(let n=0;n<6;n++){const t=-441+n*12;D(On,455,2.4,t,1,4.8,11,mi),D(On,451,4.8,t,10,.4,12,n%2?q0:Co),D(On,451,2.4,t-5.8,9,4.8,.24,mi),Wt(On,"BOX 0"+(n+1),446,4.5,t,7,1,-X/2)}D(On,448,.75,-429,1.3,1.5,2.6,mi);D(On,448,2,-429,.32,1.45,3.1,54988);Wt(On,"RENNEN",447.8,2,-429,2.9,1,-X/2);Xe(On);const ed=[16725033,442792,2515711,16751891,13446399,15331317,16533652,7400726,16768019,5267573];function k4(n){const t=new ee,e=ed[n],i=[],s=(r,o,a,c,l,h,f)=>D(t,r,o,a,c,l,h,f);s(0,.29,0,1.36,.2,4.5,mi),s(0,.52,-.65,1.13,.53,2.66,e),s(0,.47,1.25,.47,.35,2.2,e),s(0,.25,2.22,2.18,.15,.55,mi),s(0,.87,-1.15,.52,.73,1.06,e),s(0,1.1,-2.05,2,.22,.52,e),s(0,.78,-2,.23,.7,.12,mi),D(t,0,.94,0,.29,.32,.29,Co,new jn(1,12,9)),s(0,.98,.2,.47,.13,.19,mi);for(const r of[-1,1]){s(r*.69,.51,-.26,.42,.46,1.45,e),s(r*.73,.76,-.28,.19,.04,1.12,Co),s(r*.98,.4,2.24,.09,.38,.72,e);for(const o of[-1,1]){s(r*.61,.38,o*1.49,.89,.11,.21,mi);const a=D(t,r*1.02,.405,o*1.49,.46,.81,.81,1119516,new rn(.5,.5,1,16).rotateZ(X/2)),c=new ee;c.position.copy(a.position),t.add(c),c.add(a),a.position.set(0,0,0),i.push(c),D(t,r*1.26,.405,o*1.49,.06,.47,.47,9805226,new rn(.5,.5,1,14).rotateZ(X/2))}}return Wt(t,"MW  "+(n+1),0,1.11,-2.32,1.66,.25,X),t.visible=!1,qt.add(t),{root:t,wheels:i,yaw:0,r:.405,truck:!1,radius:1.75,home:new I(443,0,-429),color:e,accent:Co,max:54,name:"Formel "+(n+1)}}const rc=ed.map((n,t)=>k4(t));for(let n=0;n<6;n++){const t=rc[n].root.clone();t.visible=!0,t.position.set(451,0,-441+n*12),t.rotation.y=-X/2,qt.add(t)}let nd=[];const Pt={phase:"",time:0,s:0,laps:1,rank:1,elapsed:0,car:rc[0]};function m2(){rc.forEach(n=>n.root.visible=!1),document.getElementById("celebrate")?.remove(),Pt.phase="",nd=[]}function H4(n,t){m2(),Object.assign(Pt,{phase:"pit",time:0,s:0,laps:t?3:1,rank:1,elapsed:0,car:rc[n]});const e=Pt.car;if(e.root.visible=!0,e.root.position.copy(e.home),e.yaw=0,e.root.rotation.set(0,0,0,"YXZ"),t)for(let i=0;i<3;i++){const s=rc[(n+i+1)%10],r=i%2?-4:4,o=-7-i*7;s.root.visible=!0,s.root.position.set(425+r,0,-350+o),s.root.rotation.set(0,0,0),nd.push({car:s,s:o,lane:r,offset:0,pace:21+i*2})}return e}function V4(n){const t=Pt.car;if(Pt.phase==="finish"){Pt.elapsed+=n;return}if(Pt.time+=n,Pt.phase==="pit"){const e=Math.min(1,Pt.time/5),i=e*e*(3-2*e);t.root.position.set(443-18*i,0,-429+79*e),t.root.rotation.y=t.yaw=Math.atan2(-108*e*(1-e),79),t.wheels.forEach(s=>s.rotation.x+=n*39),e===1&&(Pt.time=0,Pt.phase="count")}else Pt.phase==="count"&&Pt.time>=3&&(Pt.phase="go",Pt.time=0)}function G4(n){const t=Pt.car.root.position;Pt.time+=n;const e=O4(t.x,t.z),i=Ie.euclideanModulo(e-Pt.s+zs/2,zs)-zs/2;Pt.s+=i;const s=zs*Pt.laps,r=Pt.s>=s&&i>0?be((s-Pt.s+i)/i,0,1):1;Pt.rank=1;for(const o of nd){const a=Bi(o.s+25)[2]-Bi(o.s)[2],c=o.pace/(1+.85*Math.abs(Math.sin(a/2)));if(o.s<s&&(o.s+=n*c*r),(o.s>=s||o.s>Pt.s)&&Pt.rank++,o.s>=s){o.car.root.visible=!1;continue}o.offset*=Math.exp(-n*1.8);const[l,h,f]=Bi(o.s,o.lane+o.offset),d=o.car.root;d.position.set(l,0,h),d.rotation.y=f,o.car.wheels.forEach(x=>x.rotation.x+=c*n/.405);const u=(l-t.x)*Math.cos(f)-(h-t.z)*Math.sin(f),g=(l-t.x)*Math.sin(f)+(h-t.z)*Math.cos(f);if(Pt.s<s&&Math.abs(g)<4.6&&Math.abs(u)<2.65){const x=(u<0?-1:1)*Math.min(.36,(2.65-Math.abs(u))*.56);o.offset=be(o.offset+x,-10-o.lane,10-o.lane);const p=t.x-x*Math.cos(f),m=t.z+x*Math.sin(f);g2(p,m)&&(t.x=p,t.z=m)}}Pt.s>=s&&(Pt.phase="finish",Pt.time-=n*(1-r),Pt.laps===3&&Pt.rank===1&&W4())}function W4(){const n=document.createElement("div");n.id="celebrate",n.setAttribute("role","status"),n.innerHTML=`<div class="flag"><span></span></div>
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
  </svg>`;for(let t=0;t<145;t++){const e=document.createElement("i");e.style.cssText="left:"+Math.random()*100+"%;background:hsl("+Math.random()*360+" 100% 63%);animation-duration:"+(1.3+Math.random()*1.8)+"s;animation-delay:"+-Math.random()*2+"s",n.append(e)}document.body.append(n)}function g2(n,t){return Bo.nearest(n,t)<11.2}function X4(){const n=Pt.time.toFixed(3).replace(".",",")+" s";return Pt.phase==="pit"?"Zur Startlinie …":Pt.phase==="count"?String(Math.ceil(3-Pt.time)):Pt.phase==="finish"?(Pt.laps===1?"Zeit":Pt.rank===1?"Gewonnen! · Platz 1":"Platz "+Pt.rank)+" · "+n:Pt.time<.9?"LOS!":"Runde "+Math.max(1,1+Math.floor(Pt.s/zs))+"/"+Pt.laps+(Pt.laps===3?" · Platz "+Pt.rank+"/4":"")+" · "+n}function q4(n,t){const e=d4(),i=a=>a.samples.filter((c,l)=>!(l%2)).map(c=>c.x.toFixed(1)+","+c.z.toFixed(1)).join(" ");function s(a,c,l,h="#ffbd51",f=!1){return`<circle cx="${a}" cy="${c}" r="8" fill="${h}" stroke="#0a1a2a" stroke-width="3"/><text x="${a+(f?-14:14)}" y="${c+8}" text-anchor="${f?"end":"start"}">${l}</text>`}let r="";for(let a=-200;a<=200;a+=50)r+="M"+a+" -650V-15";for(let a=-630;a<0;a+=40)r+="M-200 "+a+"H200";const o=Array.from({length:160},(a,c)=>{const l=c*Math.PI/80;return[140+Math.sin(l)*qs(l),706+Math.cos(l)*qs(l)].join(",")}).join(" ");return`<svg class="atlas" role="img" aria-label="${t?"Stadt und Nordring mit Zufahrt":"Offroad, Wald und Bergsee"}" viewBox="${t?"-530 -680 1015 745":"-245 -30 730 940"}">
 <rect x="-230" y="-653" width="690" height="1553" fill="#204039" rx="14"/>
 <rect x="-225" y="-650" width="450" height="666" fill="#20354b"/>
 <path d="${r}" stroke="#52657a" stroke-width="10"/>
 <polygon points="${i(Bo)}" stroke="#f4f4ea" stroke-width="17" stroke-linejoin="round" fill="none"/>
 <polygon points="${i(Bo)}" stroke="#ec6239" stroke-width="6" stroke-dasharray="14 12" fill="none"/>
 <path d="M0 0V-70H444V-429" stroke="#22e8ee" stroke-width="10" stroke-linejoin="round" fill="none"/>
 <path d="M122 -83l19 13 -19 13M431 -226l13 -19 13 19" fill="none" stroke="white" stroke-width="7"/>
 <polygon points="${i(Ms)}" fill="none" stroke="#d8934a" stroke-width="17" stroke-linejoin="round"/>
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
 ${$o.map(([a,c],l)=>s(a,c,"Imbiss "+(l+1),"#ff8238")).join("")}`:`
 ${s(13,316,"Camp","#ffd335",!0)}${s(38,25,"Reitstall")}${s(88,119,"REVIER")}
 <text x="-210" y="586">Offroad</text><text x="55" y="328">Wald</text><text x="275" y="178">Berge</text>
 ${s(120,529,"Aquarium","#21eced",!0)}${s(146,535,"See-Shop")}
 <text x="89" y="714">Bergsee</text>`}
 ${e&&t?s(e[0],e[1],"Einsatz","#ff3a27",e[0]>100):""}
 </g>
 <circle cx="${n.x}" cy="${n.z}" r="13" fill="#00a0ff" stroke="white" stroke-width="6"/></svg>`}const Zl=document.createElement("canvas");Zl.width=Zl.height=256;const Mo=Zl.getContext("2d");Mo.fillStyle="#000";Mo.fillRect(0,0,256,256);let Qp=491;function uo(){return(Qp=Qp*16807%2147483647)/2147483647}for(let n=0;n<1150;n++){const t=uo()*256,e=uo()*256,i=n<90?6+uo()*19:1+uo()*4;Mo.fillStyle="hsl(0 0% "+(20+uo()*80)+"%)";for(const s of[-256,0,256])for(const r of[-256,0,256])t+s+i<0||t+s-i>256||e+r+i<0||e+r-i>256||(Mo.beginPath(),Mo.ellipse(t+s,e+r,i*.8,i,uo(),0,Math.PI*2),Mo.fill())}const Y0=new bs(Zl);Y0.wrapS=Y0.wrapT=ka;function Y4(n,t,e){const i={value:0},s={value:new me},r=new Map;function o(a){if(a!==t){if(a instanceof he&&a.material instanceof Qe){const c=a.material;if(!r.has(c)){const l=c.clone();l.customProgramCacheKey=()=>"patina:"+c.customProgramCacheKey(),l.onBeforeCompile=(h,f)=>{c.onBeforeCompile(h,f),Object.assign(h.uniforms,{dirtLevel:i,bodyInverse:s,spots:{value:Y0},bodyHeight:{value:e}}),h.vertexShader=`uniform mat4 bodyInverse; varying vec3 localBody;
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
 }`)},r.set(c,l)}a.material=r.get(c)}a.children.forEach(o)}}return o(n),a=>{i.value=Math.floor(a*10+1e-8)/10,i.value&&(n.updateWorldMatrix(!0,!1),s.value.copy(n.matrixWorld).invert())}}const $l=document.createElement("canvas");$l.width=$l.height=64;const id=$l.getContext("2d"),Lh=id.createRadialGradient(32,32,1,32,32,32);Lh.addColorStop(0,"#fff");Lh.addColorStop(.45,"#ffffffaa");Lh.addColorStop(1,"#ffffff00");id.fillStyle=Lh;id.fillRect(0,0,64,64);const Z4=new bs($l),Z0=Array.from({length:80},()=>{const n=new xx(new E1({map:Z4,transparent:!0,depthWrite:!1}));return n.visible=!1,qt.add(n),{sprite:n,v:new I,age:0,life:0,kind:0,size:0}});let $4=0,Of=0,Bf=0;function kf(n,t,e,i,s,r){const o=Z0[$4++%Z0.length],a=o.sprite,c=Math.random();o.kind=n,o.age=0,o.life=n===2?1.18:n===1?.55:.82,o.size=n===1?.09+.18*c:.6+.58*c,a.visible=!0,a.position.set(e,i,s).applyMatrix4(t.matrixWorld),n!==2&&(a.position.y=Qt(a.position.x,a.position.z)+.12),a.material.color.setHex(n===2?4540756:n===1?c>.5?5844503:8933936:14200443),a.material.opacity=0,o.v.set(n===2?.35:Math.sign(e)*(.45+c*2),n===2?1.8:n===1?1.9+c*3:.4+c*.62,n===2?-.4:-r*(1+c*3)).applyQuaternion(t.quaternion)}function j4(n,t,e,i,s,r,o){if(t){const{x:a,y:c,z:l}=t.position;if(t.updateWorldMatrix(!0,!1),s&&i>=.8)for(Of+=n;Of>=.064;)Of-=.064,kf(2,t,Math.random()*.54-.27,r?2.2:1.04,1.55,1);if(!o&&Math.abs(e)>.55&&l>10&&c<Qt(a,l)+.48&&!Zo(a,l)&&Br(a,l)>0){Bf+=Math.abs(e)*n;const h=s?.43:.66;for(;Bf>=h;){Bf-=h;for(const f of[-1,1]){const d=f*(s?r?1.4:.91:.245),u=-Math.sign(e)*(s?r?1.54:1.39:.615),g=new I(d,0,u).applyMatrix4(t.matrixWorld),x=Pr(g.x,g.z)>.008;(x||gc(g.x,g.z)||g.z>15&&(Es(g.x,g.z)<8||Math.abs(g.x)<9&&g.z<55)||g.x>24&&g.x<52&&g.z>14&&g.z<48)&&(kf(x?1:0,t,d,0,u,Math.sign(e)),x&&kf(1,t,d,0,u,Math.sign(e)))}}}}for(const a of Z0){const c=a.sprite;if(!c.visible)continue;const l=(a.age+=n)/a.life;if(l>=1){c.visible=!1;continue}if(a.kind===1&&(a.v.y-=15*n),c.position.addScaledVector(a.v,n),a.kind===1&&c.position.y<Qt(c.position.x,c.position.z)){c.visible=!1;continue}c.scale.setScalar(a.size*(a.kind===1?1:.32+l*1.75)),c.material.opacity=(a.kind===1?1:a.kind===2?.73:.45)*(1-l)}}function K4(n,t,e,i,s){const r=new Xo,o=t.clone();o.position.set(0,0,0),o.rotation.set(0,0,0),o.visible=!0;const a=t.children.indexOf(e);a>=0&&(o.children[a].visible=!1);const c=new Cr(16772557,2.4);c.position.set(4,6,3),r.background=new Vt(1389642),r.add(o,c,new uc(15793151,13934732,1.95));const l=i?6.6:6.25,h=i?s?1.55:1:1.66,f=new dc(-l/2,l/2,l*.3,-l*.3,.1,40);f.position.set(-10,h+1.6,1.8),f.lookAt(0,h,0);const d=new _s(800,480);d.texture.colorSpace=un;const u=n.getRenderTarget();n.setRenderTarget(d),n.render(r,f);const g=new Uint8Array(800*480*4);n.readRenderTargetPixels(d,0,0,800,480,g),n.setRenderTarget(u),d.dispose(),o.traverse(p=>{p instanceof ai&&p.dispose()});const x=new ImageData(800,480);for(let p=0;p<480;p++)x.data.set(g.subarray(p*3200,(p+1)*3200),(479-p)*3200);return x}function J4(n,t,e,i,s,r,o,a,c,l){const h=r?"dirt":"damage",f=s[h],d=r?["🧽 Schwamm","🪥 Bürste"]:[o?"🪛 Schraubenzieher":"💉 Spritze"],u=r?"Schmutz":o?"Defekt":"Krankheit";n.innerHTML='<div class="job"><strong></strong><progress max="100"></progress><div class="tools"></div><canvas width="800" height="480"></canvas><div class="hint"></div><button class="done">Schließen</button></div>';const g=n.querySelector("canvas"),x=g.getContext("2d"),p=n.querySelector(".hint"),m=n.querySelector("progress"),M=n.querySelector("strong"),v=n.querySelector(".done");v.onclick=l;let _=0;d.forEach((B,F)=>{const G=document.createElement("button");G.textContent=B,G.classList.toggle("picked",F===0),G.onclick=()=>{_=F,n.querySelector(".picked")?.classList.remove("picked"),G.classList.add("picked"),N()},n.querySelector(".tools").append(G)}),s.coat(0);const y=K4(t,e,i,o,a);s.coat(s.dirt);const T=o?[[230,310],[565,310],[396,265],[290,246],[485,239],[156,269],[645,265],[350,216],[446,207],[514,286]]:[[313,265],[473,273],[393,233],[505,191],[324,343],[472,356],[315,213],[392,291],[464,222],[489,320]],R=Math.max(1,Math.ceil(f*(r?10:5))),C=T.slice(0,R).map(([B,F])=>({x:B,y:F+(a?-24:0),left:r?3:1}));let b=-1,S=-100,P=-100;p.textContent=r?"Wische über alle Flecken.":o?"Tippe die markierten Schrauben an.":"Tippe auf die Herzen, um dein Tier zu behandeln.";function N(){x.putImageData(y,0,0);for(const B of C)if(B.left){if(x.save(),x.translate(B.x,B.y),r){x.globalAlpha=.35+.21*B.left,x.rotate(Math.sin(B.x)*.65);for(let F=0;F<42;F++){x.fillStyle=["#704527","#986239","#57321f"][F%3];const G=F*2.39+B.y,q=F<9?21-F:2+F%5;x.beginPath(),x.ellipse(Math.cos(G)*Math.sqrt(F)*8,Math.sin(G)*Math.sqrt(F)*6,q*1.2,q*.78,.3,0,Math.PI*2),x.fill()}}else x.fillStyle=o?"#ff9b27":"#ed4a78",x.lineWidth=5,x.strokeStyle="white",x.beginPath(),x.arc(0,0,33,0,Math.PI*2),x.fill(),x.stroke(),x.fillStyle="white",x.font="bold 44px sans-serif",x.textAlign="center",o?(x.fillStyle="#445568",x.beginPath(),x.arc(0,0,23,0,Math.PI*2),x.fill(),x.rotate(.45),x.fillStyle="white",x.fillRect(-15,-4,30,8),x.fillRect(-4,-15,8,30)):x.fillText("♥",0,15);x.restore()}b!==-1&&(x.font="60px sans-serif",x.fillText(d[_].split(" ")[0],S-18,P-5)),M.textContent=u+" · "+Math.ceil(s[h]*100)+" %",m.value=100*(1-s[h]/f)}function z(B){if(b!==B.pointerId||!s[h])return;const F=g.getBoundingClientRect(),G=(B.clientX-F.left)*800/F.width,q=(B.clientY-F.top)*480/F.height;if(B.type==="pointermove"&&Math.hypot(G-S,q-P)<9)return;S=G,P=q;const W=C.filter(ct=>ct.left&&Math.hypot(ct.x-S,ct.y-P)<(_?53:64)).sort((ct,xt)=>Math.hypot(ct.x-S,ct.y-P)-Math.hypot(xt.x-S,xt.y-P))[0];if(W){W.left=Math.max(0,W.left-(_?2:1));const ct=C.reduce((xt,Rt)=>xt+Rt.left,0);s[h]=f*ct/(R*(r?3:1)),c(),ct||(b=-1,p.textContent=r?"✨ Blitzsauber!":o?"✓ Alles repariert!":"♥ Wieder gesund!",v.textContent="Weiter",v.classList.add("picked"))}N()}g.onpointerdown=B=>{b!==-1||!s[h]||(b=B.pointerId,g.setPointerCapture(b),z(B))},g.onpointermove=z,g.onlostpointercapture=()=>{b=-1,N()},N()}let Ke=!1;function x2(){return Zo(bt.position.x,bt.position.z)&&bt.position.z>=557}function oc(){return Math.hypot(kn.position.x-140,kn.position.z-562)<9}const St=n=>document.getElementById(n);function Q4(){const n=s=>s.preventDefault(),t={capture:!0,passive:!1};for(const s of["gesturestart","gesturechange","dblclick"])document.addEventListener(s,n,t);document.addEventListener("touchmove",s=>{s.touches.length>1&&s.preventDefault()},t);let e,i;document.addEventListener("touchstart",s=>{e=s.touches.length===1?s.touches[0]:void 0,e||(i=void 0)},{capture:!0,passive:!0}),document.addEventListener("touchcancel",()=>{e=i=void 0},!0),document.addEventListener("touchend",s=>{const r=s.changedTouches[0];if(!e||!r||s.touches.length||r.identifier!==e.identifier||Math.hypot(r.clientX-e.clientX,r.clientY-e.clientY)>10){i=void 0;return}e=void 0;const o=s.target;if(!(o instanceof Element)||o.closest("input,select,textarea,label,a")){i=void 0;return}const a=i;if(i={x:r.clientX,y:r.clientY,time:s.timeStamp},!a||!s.cancelable||s.defaultPrevented||s.timeStamp-a.time>400||Math.hypot(a.x-r.clientX,a.y-r.clientY)>36)return;s.preventDefault();const c=o.closest("button");c&&c.contains(document.elementFromPoint(r.clientX,r.clientY))&&c.click()},t)}Q4();const yn=new Yy({antialias:!0}),Nr=yn.domElement;document.body.append(Nr);const vn=new Wn(62,1,.06,360);let Oa=0;function Mc(){vn.aspect=innerWidth/innerHeight;const n=Oa===2||Oa===0&&!matchMedia("(pointer:coarse)").matches;vn.far=n?360:260,vn.updateProjectionMatrix(),yn.shadowMap.type=o1,yn.shadowMap.enabled=n,yn.setPixelRatio(Math.min(devicePixelRatio,n?1.6:1)),yn.setSize(innerWidth,innerHeight),St("quality").textContent="Grafik · "+["Auto","Akku","Hoch"][Oa]}St("quality").onclick=()=>{Oa=(Oa+1)%3,Mc()};window.onresize=Mc;Mc();const Zn=new Set,Vo=St("pad"),_2=Vo.firstElementChild;let jl=0,Kl=0,Fn=0,oi=.21,jt=0,t1=0,Mt=0,Si=0,it,gt,pe=!1,Gs=!1;const We=()=>gt?.index===4;let Jl=0,Ql=!1,Hf=0,Sr=!1,fn="",Fr=!1,Fi;const Ln=St("panel"),tS=St("radio"),sd=()=>it?.name==="REEF",yc=()=>sd()&&!!it&&Br(it.root.position.x,it.root.position.z)<0,Jo=()=>it||gt||(Ke?{root:kn}:void 0);function Po(){if(Sr=!0,Ql)return;const n=Jo(),t=n&&zr.get(n.root);t&&(t.damage=Math.min(1,t.damage+.05)),Ql=!0}function bn(){Ln.hidden=!0,Zn.clear(),Ii(),ci=-1}function Ws(n){tS.hidden=!0,Zn.clear(),Ii(),ci=-1,Ln.innerHTML="<h2>"+n+"</h2>",Ln.hidden=!1}function pn(n,t){const e=document.createElement("button");return e.innerHTML=n,e.onclick=t,Ln.append(e),e}function rd(n,t,e=0){bn(),ji(),bt.position.set(n,Qt(n,t)+.05,t),bt.rotation.y=jt=e}function eS(){Ws("Nordring · Wagen wählen");let n=0;const t=document.createElement("div");t.className="bolids",Ln.append(t),ed.forEach((i,s)=>{const r=pn('<svg width="66" height="32" viewBox="0 0 90 40"><path fill="#09121b" d="M4 3H21V37H4ZM62 5H76V35H62Z"/><path fill="#'+i.toString(16).padStart(6,"0")+'" d="M1 1H7V14L32 8L52 15L80 17V6H87V34H80V23L52 25L32 32L7 26V39H1Z"/><ellipse cx="40" cy="20" rx="8" ry="5" fill="#192432"/></svg><br>'+String(s+1).padStart(2,"0"),()=>{n=s,t.querySelectorAll("button").forEach(o=>o.classList.toggle("picked",o===r))});t.append(r),s||(r.className="picked")});function e(i){bn(),ji(),it=H4(n,i),bt.visible=!1,jt=0,oi=.28}pn(V5,()=>e(!1)).setAttribute("aria-label","Zeitrennen · 1 Runde"),pn(G5,()=>e(!0)).setAttribute("aria-label","Gegen 3 Fahrer · 3 Runden"),pn("Zurück",bn)}function nS(){Ws("Imbiss · Was möchtest du?");for(const n of["🌭 Hotdog","🍔 Hamburger","🍟 Pommes","🍗 Nuggets","🥪 Sandwich","🥗 Salat"])pn(n,()=>{Jl=0,bn()});pn("Zurück",bn)}function v2(){if(Pt.phase){rd(443,-429,X/2);return}if(fn==="Hund auswählen"){Ws("Hund für den Reitstall"),t5(yn,Ln,bn),Ln.scrollTop=0;return}if(fn==="Spielhalle"&&(Ws("Neon Arcade"),["Bowling","Basketball","Turbo Sprint"].forEach((n,t)=>pn(n,()=>km(Ln,t,bn))),pn("Zurück",bn)),fn==="Leitstelle"){Ws("Einsatzleitstelle");for(const n of[xi,Ss])pn(n===xi?"Feuerwehr · Brand löschen":"Polizei · Unfallhilfe",()=>{ji(),it=n,bt.visible=!1,jt=n.yaw,oi=.28,p4(n)});pn("Zurück",bn)}fn==="Imbiss"&&nS(),fn==="Boxencomputer"&&eS(),fn==="Mode & Haare"&&(Fr=!0,St("avatar").classList.remove("picker"),Zn.clear(),Ii(),ds.hidden=!1,cd.observe(Gn),Vr=!0,St("submit").textContent="Übernehmen & zurück")}function od(n){Ws(n?"Stadt & Nordring":"Offroad & Bergsee"),pn("Weiter",bn),pn(n?"Süden":"Norden",()=>od(!n)),pn("Schnellreise",iS);const t=(Jo()?.root||bt).position;Ln.insertAdjacentHTML("beforeend",q4(t,n)+'<div class="guide">'+(n?"Von der Garage geradeaus in die Stadt. An der 7. Kreuzung links zur Militärbasis. Zur Boxengasse an der 2. Kreuzung rechts und am Ende links.":"Die orange Strecke beginnt hinter der Garage.")+"</div>"),Ln.scrollTop=0}St("places").onclick=()=>od((Jo()?.root||bt).position.z<=15);function iS(){Ws("Schnellreise");for(const[n,t,e,i]of[["🏁 Boxengasse",442,-429,X/2],["Militärbasis · Haupttor",-255,-270,-X/2],["Spielhalle",83,-166,X],["Einsatzleitstelle",-33,-206,X],["WKST",-25,-317,X],["Gruselhaus",23,-41,X],["✦ Mode & Haare",125,-158,X],["Pfadfinderlager",13,329,X],["Aquarium",120,547,X],["See-Shop",146,537,X],["Feuerwehr",-68,-196,X],["Polizei",75,-476,X],["Labor",-25,-396,X],["Garage · Rampe",-44,7,X/2],["Tribüne ansehen",0,72,X],...$o.map(([s,r],o)=>["Imbiss "+(o+1),s,r+6,X])])pn(n,()=>{rd(t,e,i),n==="Tribüne ansehen"&&(oi=-.27)});pn("Zur Karte",()=>od(!0)),pn("Zurück",bn)}St("interact").onclick=v2;function sS(n){const t=Math.abs(Mt)<.85&&!pe&&!Ke&&!Sn;fn="",t&&!Pt.phase&&!Bn&&(!it&&!gt&&!Ke&&(Math.hypot(n.x-26.7,n.z-4.6)<4.8&&n.y<2&&(fn="Hund auswählen"),Math.abs(n.x-83)<6.9&&Math.abs(n.z+170)<8.7&&(fn="Spielhalle"),Math.abs(n.x+33)<6.9&&Math.abs(n.z+210)<8.7&&(fn="Leitstelle")),$o.some(([s,r])=>Math.hypot(n.x-s,n.z-r-4)<6)&&(fn="Imbiss"),Math.hypot(n.x-125,n.z+159)<7&&!gt&&(fn="Mode & Haare"),Math.hypot(n.x-448,n.z+429)<9&&!it&&!gt&&(fn="Boxencomputer"));const e=St("interact");e.hidden=!fn&&!Pt.phase||Pt.phase==="finish",e.textContent=Pt.phase?Pt.phase==="finish"?"Zur Boxengasse":"Rennen verlassen":"E · "+fn,St("timer").hidden=!Pt.phase,St("timer").textContent=Pt.phase?X4():"",Pt.phase?(St("action").hidden=!0,St("zone").textContent="Nordring"):n.x>230&&n.z<0?St("zone").textContent=n.x>436&&n.z<-318?"Boxengasse":n.z>-92||n.x>436?"Zufahrt Nordring":"Nordring":Math.abs(n.x-120)<14.2&&Math.abs(n.z-529)<15.2?St("zone").textContent="Aquarium":Math.abs(n.x-146)<5&&Math.abs(n.z-529)<5?St("zone").textContent="See-Shop":Math.abs(n.x)<16&&Math.abs(n.z)<13&&!Se&&(St("zone").textContent="Ultimative Garage"),yc()&&(St("action").hidden=!0);const i=Math.floor(Jl*100);St("food").textContent="Hunger "+i+" %",St("food").style.background="linear-gradient(90deg,#bd5922 "+i+"%,#132331 "+i+"%)",n.x<-274&&n.x>=-475&&Math.abs(n.z+270)<105&&(St("zone").textContent="Militärbasis"),Fi&&(St("status").textContent="Notlandung · zum Tierarzt")}const e1=[["Dutt","M9 19Q20 0 39 19ZM16 8a8 7 0 1 0 16 0a8 7 0 1 0-16 0"],["Pferdeschwanz","M7 20Q8 1 26 6Q42 3 44 43L37 39L34 16Z"],["Lockenkopf","M6 22Q0 6 13 9Q13 0 24 5Q38 0 37 10Q51 10 41 23L24 15Z"],["Irokesenschnitt","M10 19L19 12L19 2H29L29 12L38 19Z"],["Seitenzopf","M10 17Q18 0 36 10L45 23L39 29L46 36L40 46L34 35L37 24L28 14Z"],["Seitenscheitel","M6 25Q6 1 33 5L42 18L32 10Q22 25 6 25"],["Doppeldutt","M6 20Q24 1 42 20ZM2 9a8 8 0 1 0 16 0a8 8 0 1 0-16 0M30 9a8 8 0 1 0 16 0a8 8 0 1 0-16 0"],["Bob","M5 36L7 14Q23 -5 41 14L43 36H35V17H13V36Z"],["Wilder Kamm","M8 20L2 7L13 12L12 3L22 11L24 0L29 10L38 3L36 12L46 8L39 20Z"],["Wellen","M3 43Q14 32 6 23Q3 0 24 5Q49 4 41 25Q35 33 45 44L33 41V16H15V43Z"]],n1=[["Bikerjacke","M16 11V40M32 11V40M24 13V40"],["Tennistunika","M15 10L24 19L33 10M13 38H35"],["Warnweste","M17 11V30M31 11V30M13 32H35"],["Space-Rüstung","M24 16L32 24L24 32L16 24ZM6 14H16M33 14H42"],["Safari-Jacke","M15 20H21V25H15ZM27 20H33V25H27ZM14 10H34"],["Rallyetrikot","M19 11V40M29 11V40M14 34H34"],["Werkzeuggurt","M17 12V24H31V12M15 24H33V35H15Z"],["Sakko","M16 10L24 25L32 10M24 12V19"],["Glockenkleid","M14 28H34L40 42H8Z"],["Fliegerjacke","M14 17L24 23L34 17M16 9H32"]];function rS(){for(const n of["hair","suit"]){const t=St(n),e=document.createElement("div");for(const[i]of n==="hair"?e1:n1)t.add(new Option(i));e.className="tiles shopChoice",t.parentElement.after(e),Array.from(t.options).forEach((i,s)=>{const r=document.createElement("button");r.type="button",r.title=i.text,r.setAttribute("aria-label",i.text);const a=n==="hair"?'<ellipse fill="#ebb187" cx="24" cy="24" rx="13" ry="16"/><path stroke="#30231a" stroke-width="3" d="M18 23v3M30 23v3"/><g fill="#703b21">'+(['<path d="M7 22Q7 3 23 5Q39 5 39 22ZM18 21H47V25H18Z"/>','<path d="M8 46V19Q8 2 24 2Q41 2 41 19V46H34V18L17 13V46Z"/>','<path d="M11 19Q11 2 24 3Q37 3 37 19L24 12Z"/><circle cx="7" cy="24" r="7"/><circle cx="41" cy="24" r="7"/><circle cx="7" cy="36" r="5"/><circle cx="41" cy="36" r="5"/>','<path d="M10 19L7 5L18 9L25 1L30 8L39 4L37 19L21 13Z"/>'][s]??'<path d="'+e1[s-4][1]+'"/>')+"</g>":'<path fill="#42a6df" d="M17 7L4 13V32H11L14 22V42H34V22L37 32H44V13L31 7Q24 14 17 7Z"/>'+['<path stroke="white" stroke-width="4" d="M19 11V41M28 11V41"/>','<ellipse cx="24" cy="9" rx="11" ry="8" fill="#16406e"/><path fill="#113258" d="M19 26H29L33 35H15Z"/>','<path fill="#122f57" d="M14 9H19V18H29V9H34V44H25V35H23V44H14Z"/>'].concat(n1.map(([,c])=>'<path stroke="#ffdf80" stroke-width="3.5" fill="none" d="'+c+'"/>'))[s];r.innerHTML='<svg viewBox="0 0 48 48">'+a+"</svg>",r.onclick=()=>{t.selectedIndex=s,Sc()},e.append(r)})}}rS();const gs=St("portal"),ds=St("start");let Lo=!1;const Vf=n=>St(n).selectedIndex,i1=n=>parseInt(St(n).value.slice(1),16);function Sc(){s4(!!Vf("figure"),i1("tone"),Vf("hair"),i1("paint"),Vf("suit")),Vr=!0}const Gn=St("portrait"),ac=new Xo,xa=new dc,M2=new Cr(16773338,2.2),y2=new Cr(8839167,3);M2.position.set(-3,5,4);y2.position.set(3,3,-3);ac.add(M2,y2,new uc(16777215,11322848,1.65));ac.background=new Vt(2309461);const S2=new he(new rn(.74,.78,.065,64),new Qe({color:1319990}));S2.position.y=-.04;const b2=new he(new Pn(.73,.012,8,64),new xn({color:16743222}));b2.rotation.x=X/2;ac.add(S2,b2);let Vr=!0,ad=-.36,$0=0;function oS(){const n=Gn.clientWidth,t=Gn.clientHeight;if(!n||!t)return;Vr=!1;const e=Math.min(devicePixelRatio,2);Gn.width=Math.round(n*e),Gn.height=Math.round(t*e),yn.setPixelRatio(e),yn.setSize(n,t,!1);const i=Math.max(2.56,1.65*t/n),s=i*n/t;Object.assign(xa,{left:-s/2,right:s/2,top:i/2,bottom:-i/2}),xa.position.set(0,2.18,7),xa.lookAt(0,1.04,0),xa.updateProjectionMatrix();const r=bt.position.clone(),o=bt.rotation.y,a=bt.parent,c=bt.visible;bt.visible=!0,ac.add(bt),bt.position.set(0,.025,0),bt.rotation.y=ad,yn.render(ac,xa),Gn.getContext("2d").drawImage(Nr,0,0,Gn.width,Gn.height),a.add(bt),bt.visible=c,bt.position.copy(r),bt.rotation.y=o}Gn.onpointerdown=n=>{Gn.setPointerCapture(n.pointerId),$0=n.clientX};Gn.onpointermove=n=>{Gn.hasPointerCapture(n.pointerId)&&(ad+=(n.clientX-$0)*.015,$0=n.clientX,Vr=!0)};Gn.onkeydown=n=>{(n.key==="ArrowLeft"||n.key==="ArrowRight")&&(ad+=n.key==="ArrowLeft"?-.4:.4,Vr=!0)};const cd=new ResizeObserver(()=>Vr=!0);cd.observe(Gn);St("avatar").oninput=St("avatar").onchange=Sc;Sc();St("avatar").onsubmit=n=>{n.preventDefault(),Sc(),Jm(),cd.disconnect(),!Fr&&!D2&&(St("loading").hidden=!1,Q0=!0),Fr=!1,ds.hidden=!0,Mc(),Ba=performance.now()};St("view").onclick=()=>{Lo=!Lo,St("view").textContent=Lo?"Verfolger":"Ich-Sicht"};St("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{document.body.classList.toggle("compact"),Mc()}};const aS=[{name:"Gruselhaus · Kids",x:23,z:-42,url:"./kids.html"},{name:"REVIER",x:88,z:119,url:"https://thronluemmel-cmyk.github.io/revier-spiel/"},{name:"WKST · Kollektion",x:-25,z:-319,url:"./shop.html"}];let ii;function ld(){if(!ii||!gs.hidden)return;Zn.clear(),Ii(),ci=-1,Mt=0;const n=document.createElement("iframe");n.title=ii.name,n.sandbox.add("allow-scripts","allow-same-origin","allow-pointer-lock"),n.src=ii.url,gs.hidden=!1,vc(),gs.append(n),n.focus()}St("visit").onclick=ld;function E2(){gs.querySelector("iframe")?.remove(),gs.hidden=!0,window.focus(),Zn.clear(),Ii(),Ba=performance.now()}St("back").onclick=E2;window.addEventListener("message",n=>{n.source===gs.querySelector("iframe")?.contentWindow&&n.data==="mw-return"&&E2()});let Bn,dn=!1,Se=!1,Le=!1,Ih=!1,Io=!1;function Hi(n){return be((n+39)*.35,0,8.4)}function ni(n,t){return n>=-39&&n<-15&&t>=3&&t<=11}function br(n){return Bn?Bn.y:Se?dn?19.8:Le&&Math.abs(n.x)<=4&&Math.abs(n.z)<=4.5?14+(n.z+4.5)*5.8/9:Le?14:n.x>=4&&n.x<=12&&Math.abs(n.z)<=4.5?8.4+(4.5-n.z)*5.6/9:Hi(n.x):Qt(n.x,n.z)}function cS(n,t,e,i){if(Bn)return rm(Bn,t,e,i+.1);const s=i+.13,r=Math.abs(e-7)<=4-s;if(Se){if(Le&&Math.abs(t)<4+s&&Math.abs(e)<4.5+s&&(Math.hypot(Math.abs(Math.abs(t)-4),Math.max(0,Math.abs(e)-4.5))<s||dn&&e<4.5+s&&(n.z<4.5||Math.abs(t)>4-s)||!dn&&n.z>4.5&&e<4.5+s))return!1;if(dn)return Math.abs(t)<=11.3-s&&Math.abs(e)<=11.9-s;if(e<-12+s)return!1;if(t<-15+s)return!Le&&r;const a=Math.abs(t-8)<=4-s;if(Math.abs(t-8)<4+s&&Math.abs(e)<4.5+s){if(a){if(Le&&n.z>4.5&&e<4.5+s||!Le&&e<-4.5+s&&n.z<-4.5)return!1}else if(Math.hypot(Math.max(0,Math.abs(t-8)-4),Math.max(0,Math.abs(e)-4.5))<s)return!1}if(Le&&t<-12.8+i)return!1;for(const c of[-1,1]){const l=(Le?-8:-7.5)+3.1*c;if(Math.hypot(t-l,Math.abs(e)-(Le?0:3))<i+.25)return!1}return!(Math.abs(t)>15-s||e>12-s)}if(Math.abs(e)<3.3+i&&[52.05,59.95,62.05,69.95].some(a=>Math.abs(a-t)<.65+i))return!1;if(t<-39||t>=-15||Math.abs(e-7)>4+i||n.x<-39&&r)return!0;const o=i<.6?2.16:gt?3.1:it?.truck?3.55:2.05;return Hi(t-i)>=o+.36}const Ks=new Set,hd=Ri.map((n,t)=>{const e=new ee;qt.add(e),e.position.set(n.home.x,4,n.home.z),D(e,0,-.16,0,4.6,.24,5.4,16738342);const i=ko[[12,13,4,5][t]].root.clone();i.position.set(0,0,0),i.rotation.y=n.yaw,e.add(i);for(const s of[-1,1])D(qt,n.home.x+s*2.35,3.8,n.home.z,.16,7.6,.25,3490901);return e});let Sn;function lS(n){const t=Ri.indexOf(n);Sn={car:n,t:0,i:t},bt.position.set(0,.05,0),hd[t].children[1].visible=!1,n.root.position.y=4}function hS(n){if(!Sn)return;const{car:t,i:e}=Sn,i=Sn.t+=n,s=hd[e];s.position.y=4*be(1-i/2,0,1),t.root.position.y=s.position.y,t.root.position.z=t.home.z+(t.truck?1:-1)*be((i-2)*4,0,5),i>3.25&&(bt.position.copy(t.root.position),bt.position.x-=Math.sign(t.home.x)*3.1,Sn=void 0,s.position.y=4,s.children[1].visible=!0)}const zr=new Map;let th,eh="",fd="";function nh(){th=void 0,eh=fd="",Ih=!1}function s1(n,t,e,i=!1){const s=!!it,r=!!it?.truck,o=e?"dirt":"damage",a=i?e?"Waschzelt":"Reparaturplatz":s?e?"Waschhalle":"Werkstatt":e?"Pflegeplatz":"Tierarztpraxis";if(th===n&&eh===a)return;nh(),th=n,eh=a,Mt=0;const c=()=>{t[o]||(Ih=s&&e,fd="✓ "+(e?s?"Sauber":"Gepflegt":s?"Repariert":"Gesund")),w2()};Ws(a+" · "+Math.floor(t[o]*100)+" % "+(e?"Schmutz":s?"Defekt":"Krankheit")),pn(W5+" Automatisch",()=>{t[o]=0,c(),bn()}),pn(X5(e,s)+" Selber machen",()=>{if(!t[o]){c(),bn();return}J4(Ln,yn,n,bt,t,e,s,r,c,bn)}),pn("Weiter",bn)}function fS(n){const t=Jo();if(!t){nh();return}const e=t.root.position;let i=zr.get(t.root);i||(i={dirt:0,damage:0,coat:Ke||We()?()=>{}:Y4(t.root,bt,it?.truck?2.45:it?1.32:2.1)},zr.set(t.root,i));const s=Pt.phase==="pit"?0:Math.abs(Mt)*n,r=c=>Math.abs(e.x-c)<2.78&&Math.abs(e.z)<3.25;if(it&&Math.abs(e.x+350)<2.6&&e.y<1){const c=Math.abs(e.z+254)<3.15;if(c||Math.abs(e.z+230)<3.15){s1(t.root,i,c,!0);return}}const o=it?Se&&!Le&&r(-7.5):!pe&&r(56),a=it?Le&&!dn&&r(-8):Ke?oc()&&Math.abs(Mt)<1:We()?!pe&&Math.hypot(e.x+29,e.z+5)<6:!pe&&r(66);if((it||gt&&!We())&&(o||a)){s1(t.root,i,o),gt&&i.damage>=1&&(Mt=be(Mt,-3,6));return}if(nh(),!pe||!We()){const c=e.z>15&&(Math.abs(Es(e.x,e.z))<8||Math.abs(e.x)<9&&e.z<55);i.dirt=o?0:Math.min(1,i.dirt+H5(s,!!gt&&gt.index>0&&!We(),pe,c,e.z>15)),i.damage=a?0:Math.min(1,i.damage+s/25e3)}gt&&!pe&&i.damage>=1&&(Mt=be(Mt,-3,6))}function w2(){const n=Jo(),t=n?zr.get(n.root):void 0;if(St("meters").hidden=!t,_5(performance.now()/1e3,!!it&&Ih,eh==="Waschzelt"),!t||!n){St("status").textContent="";return}t.coat(t.dirt);const e=th===n.root?fd:"";St("status").textContent=e||(t.damage>=1?We()?"Zum Heliport":Ke?"Zum Steg":it?"Zur Werkstatt":"Zum Tierarzt":"");for(const i of["dirt","damage"]){const s=Math.floor(t[i]*100),r=St(i);r.value!==s&&(r.value=s,St(i+"Value").textContent=s+" %")}St("faultLabel").textContent=it||Ke||We()?"Defekt":"Krankheit"}function T2(){gt?.index===1&&(Gs=!0)}St("magic").onclick=T2;function ji(n=!1){Bn=void 0,Cm(gt?.root),nh(),ju(),m2(),Fi=void 0,Ql=!1,bn(),vc(),Ke=!1,Em(),dn=Le=!1,Ih=!1,Se=!1,Io=!1,Sn=void 0,hd.forEach(t=>{t.position.y=4,t.children[1].visible=!0}),Gs=!1,Ju(0),gt=void 0,pe=!1,qt.add(bt),ya(!1);for(const t of Zs)t.root.position.copy(t.home),t.root.rotation.y=t.yaw=t===ys?X/2:0,t.animate(0,0,!1);if(n){for(const t of Ks)t.root.removeFromParent();Ks.clear()}if(n)for(const t of[...Ri,...Ho])t.root.position.copy(t.home),t.yaw=t.root.userData.army?X/2:t.truck||Ho.includes(t)?0:X,t.root.rotation.set(0,t.yaw,0,"YXZ");it=void 0,bt.visible=!0,bt.rotation.y=0,bt.position.set(0,.05,-1),Mt=Si=jt=Fn=0,oi=.21}St("reset").onclick=()=>ji(!Pt.phase);St("lake").onclick=()=>{ji(),bt.position.set(140,.4,558),jt=bt.rotation.y=0,oi=.3};St("stable").onclick=()=>{ji(),bt.position.set(38,.05,6.7),jt=bt.rotation.y=X,oi=.29};function gi(n,t,e,i=!1){const s=(it?.root||gt?.root||bt).position,r=i?Qt(n,t):s.y;return cS(s,n,t,e)&&(Pt.phase!=="go"||g2(n,t))&&!fs(n,t,e,Se?12:r,!!it?.truck,i,sd())&&[...Ri,...Ho,...Ks,...Zs].every(o=>o===it||o===gt||Math.hypot(n-o.root.position.x,t-o.root.position.z,r-o.root.position.y)>e+o.radius)}function ud(){return[...Ri,...Ho,...Ks].find(n=>bt.position.distanceTo(n.root.position)<n.radius+1.6)}let hn=0;function A2(){return Zs.find(n=>bt.position.distanceTo(n.root.position)<n.radius+1.66)}function dd(){if(!(Fl()||Pt.phase||yc())){if(Ke){if(!oc()||Math.abs(Mt)>2){hn=performance.now()+1400;return}Em(),Ke=!1,ya(!1),bt.position.set(140,.4,562),jt=bt.rotation.y=X,Mt=Fn=hn=0;return}if(!it&&!gt&&x2()&&oc()){Ke=!0,jt=kn.rotation.y,Mt=Fn=hn=0,ya(!0),bt.position.copy(kn.position),bt.position.y+=.21,bt.rotation.y=jt;return}if(!Sn){if(gt){if(pe||Math.abs(Mt)>1){hn=performance.now()+1500;return}const n=gt.root.position;for(let t=0;t<16;t++){const e=jt+X/2+t*X/8,i=n.x+(gt.radius+.83)*Math.sin(e),s=n.z+(gt.radius+.83)*Math.cos(e);if(!(!gi(i,s,.43)||Math.abs((Bn?.y??Qt(i,s))-n.y)>1)){gt.animate(0,0,!1),qt.add(bt),bt.visible=!0,ya(!1),bt.position.set(i,br(new I(i,n.y,s))+.05,s),bt.rotation.y=jt,Gs=!1,Ju(0),gt=void 0,Fn=Mt=hn=0;return}}hn=performance.now()+1500;return}if(!it&&(gt=A2())){Se=ni(gt.root.position.x,gt.root.position.z)&&gt.root.position.y>=Hi(gt.root.position.x)-.05,bt.visible=!We(),gt.root.add(bt),bt.position.set(0,.94,0),bt.rotation.y=0,ya(!0),jt=gt.yaw,Mt=Fn=hn=0,oi=.27;return}if(it){if(Math.abs(Mt)>1||it.root.position.y>br(it.root.position)+.1){hn=performance.now()+1400;return}const n=it.root.position;for(let t=0;t<16;t++){const e=it.yaw+X/2+t*X/8,i=n.x+Math.sin(e)*(it.radius+.94),s=n.z+Math.cos(e)*(it.radius+.94);if(!(!gi(i,s,.41)||Math.abs(br(new I(i,n.y,s))-n.y)>1.25)){bt.position.set(i,br(new I(i,n.y,s))+.05,s),bt.visible=!0,vc(),it=void 0,jt+=Fn,Fn=0,hn=0;return}}hn=performance.now()+1400}else{if(it=ud(),!it)return;const n=it.root.position;dn=n.y>=19.79&&Math.abs(n.x)<=15&&Math.abs(n.z)<=12,Le=n.y>=13.99&&Math.abs(n.x)<15&&Math.abs(n.z)<=12,Se=n.y>0&&(ni(n.x,n.z)&&Math.abs(n.y-Hi(n.x))<.2||n.y>=8.39&&Math.abs(n.x)<=15&&Math.abs(n.z)<=12),bt.visible=!1,jt=it.yaw,Fn=0,Mt=Si=0}}}}const ls=z4(yn,n=>{if(ji(),hn=0,"index"in n){const t=n.index;Zs[t].root.removeFromParent(),Zs[t]=n,qt.add(n.root)}else{const t=Ri.includes(n)?Ri.indexOf(n):n.truck?0:2,e=Ri[t];e!==n&&e.root.position.distanceTo(e.home)>5.5?Ks.add(e):e.root.removeFromParent(),Ks.delete(n),Ri[t]=n,qt.add(n.root)}if(ji(),!("index"in n)){n.root.position.copy(n.home),n.yaw=n.truck?0:X,n.root.rotation.set(0,n.yaw,0,"YXZ"),lS(n);return}bt.position.copy(n.home),bt.position.z+=n.radius+.96,dd()});function R2(){if(Pt.phase||Sn)return;Zn.clear(),Ii(),ci=-1;const n=it||ud();ls.show(We()?3:gt||Math.abs(bt.position.x-38)<15&&Math.abs(bt.position.z+3)<12&&!it?2:n?Number(n.truck):bt.position.z>0?1:0)}St("browse").onclick=R2;St("action").onclick=dd;window.onkeydown=n=>{if(!(!ds.hidden||!gs.hidden||Sn)){if(!Ln.hidden){n.code==="Escape"&&bn();return}if(!ls.open&&n.code==="KeyE"&&!n.repeat&&(fn||Pt.phase)){v2();return}if(!ls.open&&n.code==="KeyC"&&!n.repeat&&St("view").click(),!ls.open&&n.code==="KeyE"&&ii&&!n.repeat){ld();return}if(ls.open){n.code==="Escape"&&ls.close();return}if(n.code==="KeyM"){R2();return}n.code==="Space"&&n.preventDefault(),!n.repeat&&n.code==="KeyE"&&dd(),n.code==="KeyG"&&T2(),n.code==="KeyR"&&ji(!Pt.phase),Zn.add(n.code)}};window.onkeyup=n=>Zn.delete(n.code);let C2=0,P2=0;Nr.onpointerup=n=>{if(!ii||Math.hypot(n.clientX-C2,n.clientY-P2)>8)return;const t=new h_;t.setFromCamera(new at(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),vn);const e=new I(ii.x,3,ii.z+(ii.x===88?6:-7));t.ray.intersectsBox(new Js().setFromCenterAndSize(e,new I(ii.x<0?28:16,9,13)))&&ld()};let ci=-1,j0=0,K0=0,ih=-1;Nr.onpointerdown=n=>{C2=n.clientX,P2=n.clientY,ci=n.pointerId,Nr.setPointerCapture(ci),j0=n.clientX,K0=n.clientY};Nr.onpointermove=n=>{if(ci!==n.pointerId)return;const t=(n.clientX-j0)*.006;it||gt||Ke?Fn-=t:jt-=t,oi=be(oi+(n.clientY-K0)*.004,-.31,.55),j0=n.clientX,K0=n.clientY};Nr.onlostpointercapture=()=>ci=-1;function L2(n){if(n.pointerId!==ih)return;const t=Vo.getBoundingClientRect(),e=n.clientX-t.left-t.width/2,i=n.clientY-t.top-t.height/2,s=Math.max(38,Math.hypot(e,i));jl=e/s,Kl=-i/s,_2.style.transform="translate("+jl*38+"px,"+-Kl*38+"px)"}Vo.onpointerdown=n=>{ih=n.pointerId,Vo.setPointerCapture(ih),L2(n)};Vo.onpointermove=L2;function Ii(){ih=-1,jl=Kl=0,_2.style.transform=""}Vo.onlostpointercapture=Ii;for(const[n,t]of[["rise","Space"],["lower","KeyF"]]){const e=St(n);e.onpointerdown=i=>{e.setPointerCapture(i.pointerId),Zn.add(t)},e.onlostpointercapture=()=>Zn.delete(t)}window.onblur=()=>{Zn.clear(),Ii(),ci=-1};const as=n=>Number(Zn.has(n)),J0=1.12;function uS(n,t){if(!gi(n.x,n.z,J0,!0))for(let e=1;e<=18;e++)for(let i=0;i<32;i++){const s=t+(i%2?1:-1)*Math.ceil(i/2)*X/16,r=.18*Math.sin(s),o=.18*Math.cos(s),a=n.x+e*r,c=n.z+e*o;if(!gi(a,c,J0,!0))continue;let l=!0;for(let h=1;h<e;h++){const f=n.x+h*r,d=n.z+h*o;if(fs(f,d,.12,Qt(f,d),!0)){l=!1;break}}if(l){n.set(a,Qt(a,c),c);return}}}function dS(n,t,e){if(!gt)return;const i=gt.root.position;if(We()&&pe&&F5(i)){const m=[[-4,-23],[3,-23],[-11,-23],[-17,-25],[0,-30],[6,-30],[-5,-32]].map(([M,v])=>new I(M,Qt(M,v),v)).find(M=>!fs(M.x,M.z,gt.radius,M.y)&&[...Ri,...Ho,...Ks,...Zs].every(v=>v===gt||v.root.position.distanceTo(M)>gt.radius+v.radius));if(m){z5(i,m),Zn.clear(),Ii(),ci=-1,Mt=Si=Fn=hn=0;return}}const s=!We()&&(zr.get(gt.root)?.damage??0)>=1;let r=as("Space")-as("KeyF");if(s){if(r=0,pe){if(!Fi)for(let m=0;m<=210&&!Fi;m+=2)for(let M=0;M<48;M++){const v=M*X/24,_=i.x+m*Math.sin(v),y=i.z+m*Math.cos(v);if(!gr(_,y,2)&&!ni(_,y)&&!Zo(_,y)&&gi(_,y,1.65,!0)){Fi=new I(_,Qt(_,y),y);break}}if(e=t=Mt=0,Fi){const m=Fi.x-i.x,M=Fi.z-i.z,v=Math.hypot(m,M);if(v>.15){const _=Math.min(v,n*10),y=i.x+m*_/v,T=i.z+M*_/v;fs(y,T,gt.radius,i.y)||gr(y,T,1.5)&&i.y<39||i.y<Qt(y,T)+1?i.y+=n*8:(i.x=y,i.z=T,gt.yaw=Math.atan2(m,M))}else r=-.55}}}else Fi=void 0;const o=ni(i.x,i.z)&&i.y>=Hi(i.x)-.08;if((gt.canFly||Gs)&&r>0&&!pe){if(ni(i.x,i.z)&&!o){Mt=0,hn=performance.now()+900,gt.animate(n,0,!1);return}!Bn&&gr(i.x,i.z,.65)?hn=performance.now()+1200:(Bn=void 0,pe=!0,Se=Le=dn=!1)}jt=gt.root.rotation.y=gt.yaw-=t*n*(pe?1.65:2.26),ci<0&&(Fn*=Math.exp(-4*n));const a=s&&!pe?6:We()?pe?32:0:pe?23:11;We()&&!pe&&(e=0),Mt=Ie.damp(Mt,e<0?e*4:e*a,6,n);const c=i.x+Math.sin(jt)*Mt*n,l=i.z+Math.cos(jt)*Mt*n;function h(m,M,v){return!(ni(m,M)&&v<Hi(m)-.001&&v+3.45>Hi(m))&&!fs(m,M,gt.radius,v)&&(!gr(m,M,We()?3.72:.65)||v>=(Math.abs(m)<19&&Math.abs(M)<16?19.8:9.5))&&(ni(m,M)&&v>=Hi(m)-.001||v>Qt(m,M)+3.5||gi(m,M,gt.radius))}if(!pe&&!We()){if(e*Mt<0){Mt=0;return}Se||uS(i,jt+(Mt<0?X:0));const m=i.x,M=i.z;I2(i,Math.sin(jt)*Mt*n,Math.cos(jt)*Mt*n,J0,!0),m<-39&&ni(i.x,i.z)&&(Se=!0),i.x<-39&&(Se=!1),Math.hypot(i.x-m,i.z-M)<1e-5&&(Mt=0)}else(pe?h(c,l,i.y):gi(c,l,gt.radius))?(i.x=c,i.z=l):(Math.abs(Mt)>2?Po():Sr=!0,Mt=0);const f=ni(i.x,i.z),d=Hi(i.x),u=f&&i.y>=d-.001,g=pe&&We()?p5(i.x,i.z):void 0,x=g&&i.y>=g.y-.001,p=x?g.y:pe?u?d:Qt(i.x,i.z):br(i);if(pe){let m=be(i.y+r*10*n,p,100);if(f&&!u&&m+3.45>d&&(m=i.y,r>0&&Po()),g&&x&&m<=g.y+.001&&r<=0){if(rm(g,i.x,i.z,g.garage?3.2:3.35)&&[...Ri,...Ho,...Ks,...Zs].every(v=>v===gt||v.root.position.distanceTo(i)>gt.radius+v.radius)){Bn=g,i.y=g.y,pe=Se=Le=dn=!1,Mt=Si=hn=0,Ii(),gt.animate(n,0,!1);return}hn=performance.now()+900,m=Math.max(g.y+.22,i.y)}m>=i.y||h(i.x,i.z,m)?i.y=m:r<0&&(hn=performance.now()+900,fs(i.x,i.z,gt.radius,m)&&Po()),i.y<=p+.001&&r<=0&&!x&&!gr(i.x,i.z,.65)&&(u&&Math.abs(i.z-7)<=4-gt.radius||!u&&gi(i.x,i.z,gt.radius,!We()))&&(pe=!1,Se=u,Fi=void 0)}pe||(i.y=p),gt.animate(n,Math.abs(Mt)/Math.max(1,a),pe),Ju(n,Gs&&pe?i:void 0,jt)}function I2(n,t,e,i,s=!1){if(!t&&!e)return;if(gi(n.x+t,n.z+e,i,s)){n.x+=t,n.z+=e,s||(Io=!1);return}const r=Math.hypot(t,e);let o=0,a=0,c=0;function l(f,d){const u=t*f+e*d;u>c&&gi(n.x+f,n.z+d,i,s)&&(c=u,o=f,a=d)}l(t,0),l(0,e);for(let f=1;(it||s)&&f<=5;f++){const d=f*X/12,u=Math.cos(d),g=Math.sin(d);if(u*u*r*r<=c)break;for(const x of[-1,1])l((t*u-e*g*x)*u,(t*g*x+e*u)*u)}const h=Math.sqrt(c)/r;if(h>.035&&(n.x+=o,n.z+=a),(it||s)&&h<.65&&(Math.abs(Mt)>2.2?Po():Sr=!0),it&&(h<=.035?Mt=0:Io||(Mt*=Math.max(.35,h)),h>.035)){const f=Math.atan2(o*Math.sign(Mt),a*Math.sign(Mt)),d=Math.atan2(Math.sin(f-jt),Math.cos(f-jt));it.yaw+=be(d,-.012,.012)}s||(Io=!0)}function pS(n){if(Fl()&&gt&&We()){const C=O5(n,gt.root);gt.animate(n,0,!C),jt=gt.yaw=gt.root.rotation.y,C&&(pe=Se=Le=dn=!1,Mt=Si=Fn=0,oi=.27,Zn.clear(),Ii());return}if(Sn){hS(n);return}Hf=Sr?0:Hf+n,Hf>.18&&(Ql=!1),Sr=!1;const t=(gt?.root||it?.root||bt).position;if(L4(n,t,!!it&&!Se,gi,x4(it)?jt:void 0)&&(Math.abs(Mt)>2?Po():Sr=!0,Mt*=.965),g4(n,it,Mt),Pt.phase&&Pt.phase!=="go"){if(V4(n),Pt.phase==="finish"&&Pt.elapsed>=(Pt.laps===1?3:5)){rd(446.9,-334,0);return}jt=Pt.car.yaw,Mt=0;return}if(N4(n,(gt?.root||it?.root||bt).position,!!it,gi),fS(n),!Ln.hidden)return;const e=be(jl+as("KeyD")-as("KeyA"),-1,1),i=be(Kl+as("KeyW")-as("KeyS"),-1,1),s=t.z>15&&(Math.abs(Es(t.x,t.z))<8||Math.abs(t.x)<9&&t.z<55),r=it||gt||Ke?Math.abs(Mt):Math.min(1,Math.hypot(e,i))*5.7,o=4*(s?520:t.z>15?960:3800);if(Jl=Math.min(1,Jl+r*n/o),Ke){ci<0&&(Fn*=Math.exp(-4*n)),jt-=e*n*1.72,Mt=Ie.damp(Mt,as("Space")?0:i*(i<0?6:20),as("Space")?7:2.4,n),U5(jt,Mt,n)||(Math.abs(Mt)>2?Po():Sr=!0,Mt=0),bt.position.copy(kn.position),bt.position.y+=.21,bt.rotation.y=jt;return}if(gt){dS(n,e,i);return}const a=(it?.root||bt).position;let c=0,l=0;if(it){const C=a.y<=br(a)+.08+(it.truck?Math.max(...it.wheels.map(P=>P.userData.bump||0)):0);if(C){const P=zr.get(it.root)?.damage??0,N=1-.5*P*P,z=Math.min(Se?9:1/0,it.max*(a.z>15&&!it.truck?.61:1))*N,B=k5(Mt,i,!!as("Space"));B?Mt=Math.sign(Mt)*Math.max(0,Math.abs(Mt)-B*n):Mt+=i*n*(it.truck?10:13),Mt=be(Mt,-9*N,z),Mt*=Math.exp(-Pr(a.x,a.z)*n*1.5),it.yaw-=e*n*(Io&&Math.abs(Mt)<2?(i||Math.sign(Mt)||1)*.65:be(Mt/4,-1,1))*(2.2-Math.abs(Mt)*.025)}jt=it.yaw,ci<0&&(Fn*=Math.exp(-4*n));const b=C&&!Se&&!it.truck&&a.z<-15&&a.x<230&&!ni(a.x,a.z),S=jt+v4(n,e,Mt,b);c=Math.sin(S)*Mt*n,l=Math.cos(S)*Mt*n;for(const P of it.wheels)P.rotation.x+=Mt*n/it.r}else{const C=Math.min(1,Math.hypot(e,i)),b=n*5.7/Math.max(1,Math.hypot(e,i));c=(i*Math.sin(jt)-e*Math.cos(jt))*b,l=(i*Math.cos(jt)+e*Math.sin(jt))*b,C>.01&&(bt.rotation.y=Math.atan2(c,l)),t1+=n*11*C,Hm(t1,C)}const h=it?.radius??.39,f=a.x,d=a.z;if(I2(a,c,l,h),Pt.phase==="go"&&(G4(n),String(Pt.phase)==="finish"&&(Mt=0)),yc()&&it){const C=Ie.smoothstep(-Br(a.x,a.z),0,4);a.y=C*(-1.14+.09*Math.sin(performance.now()*.003)),Si=0,Mt=be(Mt,-7,16),it.root.rotation.set(.035*C*Math.sin(performance.now()*.002),jt,.05*C*Math.cos(performance.now()*.003),"YXZ");return}if(it&&(Io||a.z>=-15||a.x>=230?vc():M4(a,jt,it.wheels)),Bn&&!it){a.y=Bn.y+.05;return}f<-39&&ni(a.x,a.z)&&(Se=!0),a.x<-39&&(Se=!1),Le&&Math.abs(a.x)<=4&&(!dn&&d<=4.5&&a.z>4.5?dn=!0:dn&&d>4.5&&a.z<=4.5&&(dn=!1)),Se&&!dn&&a.x>=4&&a.x<=12&&(!Le&&d>=-4.5&&a.z<-4.5?Le=!0:Le&&d<-4.5&&a.z>=-4.5&&(Le=!1));let u=br(a);if(!it){const C=Pr(a.x,a.z);a.y=Zo(a.x,a.z)?.4:u+.05+C;return}const g=it.wheels.map(C=>{const{x:b,z:S}=C.position,P=it.truck?f5(a.x+b*Math.cos(jt)+S*Math.sin(jt),a.z-b*Math.sin(jt)+S*Math.cos(jt)):0;return C.userData.bump=P,P}),x=g.reduce((C,b)=>C+b)/4;u+=x;const p=a.y;Si-=22*n,a.y+=Si*n,Se||f>=-39&&a.x<-39&&Math.abs(a.z-7)<4?(a.y=u,Si=0):a.y<=u&&(a.y=u,Si=x>0?0:be((u-p)/n,0,10));const m=Math.sin(jt),M=Math.cos(jt),v=(C,b)=>Math.atan2(Qt(a.x+C,a.z+b)-Qt(a.x-C,a.z-b),2),y=Se&&!Le&&Math.abs(a.x-8)<=4&&Math.abs(a.z)<=4.5?Math.atan(5.6/9):Le&&!dn&&Math.abs(a.x)<=4&&Math.abs(a.z)<=4.5?-Math.atan(5.8/9):0,T=Se&&ni(a.x,a.z)?.337:0,R=it.root.rotation;R.y=jt,R.x=Ie.damp(R.x,a.y>u+.05?-Math.atan2(Si,Math.abs(Mt)+1):-v(m,M)+Math.atan2(g[0]+g[2]-g[1]-g[3],6.16)+M*y-m*T,10,n),R.z=Ie.damp(R.z,v(M,-m)+m*y+M*T+Math.atan2(g[2]+g[3]-g[0]-g[1],5.6),10,n),it.wheels.forEach((C,b)=>{const S=g[b]-x+C.position.z*Math.sin(R.x)-C.position.x*Math.sin(R.z);C.position.y=Ie.damp(C.position.y,it.r+(x?be(S,-.42,.52):0),35,n)})}function mS(){w2();const n=(gt?.root||it?.root||bt).position,t=jt+Fn,e=it===xi||it===Ss||!!it?.root.userData.army,i=n.clone();i.y+=e?2.45:Ke?1.35:gt?1.85:it?it.truck?1.55:1:1.23;const s=e?10:Ke?8.3:Se?7.2:We()?11:gt?7:it?8.6:4.7,r=new I(-Math.sin(t),(e?Math.max(.56,Math.tan(oi)):Math.tan(oi))+(Le&&!dn&&Math.abs(n.x)<4&&Math.abs(n.z)<5?Math.max(0,-Math.cos(t)*.55):Se&&!Le&&Math.abs(n.x-8)<4&&Math.abs(n.z)<5?Math.max(0,Math.cos(t)*.55):0),-Math.cos(t));vn.position.copy(i).addScaledVector(r,.25);for(let d=.3;d<=s+.01;d+=.2){const u=i.clone().addScaledVector(r,d);if(Se&&!dn&&(u.y>19.12&&!(Le&&Math.abs(u.x)<4&&(Math.abs(u.z)<4.5||n.y>17))||!Le&&u.y>13.45&&!(Math.abs(u.x-8)<4&&Math.abs(u.z)<4.5)&&n.y<11||Math.abs(u.x-8)<4&&Math.abs(u.z)<4.5&&u.y<8.6+(4.5-u.z)*5.6/9)||!Se&&ni(u.x,u.z)&&Math.abs(u.y-Hi(u.x)+.16)<.36||fs(u.x,u.z,.18,u.y,!1,!1,sd())||pe&&gr(u.x,u.z)&&u.y<(Math.abs(u.x)<19?21:9.5)||u.y<Qt(u.x,u.z)+.25)break;vn.position.copy(u)}if(e&&!Lo){const d=vn.position.distanceTo(i);d<6&&(vn.position.y+=6-d)}vn.lookAt(i),Sn&&(vn.position.set(0,3.8,0),vn.lookAt(Sn.car.root.position.clone().add(new I(0,1.3,0)))),Lo&&!Sn&&(vn.position.copy(n),vn.position.y+=it?it.truck?2.45:1.32:gt?We()?1.85:2.68:1.81,vn.rotation.set(.16-oi-(it?.root.rotation.x||0),t+X,0,"YXZ")),ii=Bn||pe||Sn?void 0:aS.find(d=>Math.hypot(n.x-d.x,n.z-d.z)<9),St("visit").hidden=!ii,St("visit").textContent=ii?"E · "+ii.name:"",c5(n);const o=performance.now()*.001;l4(n),_m(o,n),Jy(qt,o,n),D5(o,Ke?Mt:0,yc()?n:void 0,jt,Mt),b5(o),c2(o,n),Dm(o,n),Fm(o,n),R4(o,it,Mt),wm(o,n),St("zone").textContent=n.z>526&&Br(n.x,n.z)<55?Ke?"Bergsee":Zo(n.x,n.z)?"Bootssteg":"Strand":n.x>230&&n.z<=15?"Stadtpark":n.x>230&&n.z>15&&n.z<460?"Bergpass":dn?"3. OG · Autoausstellung":Le?"2. OG · Werkstatt":Se?Math.abs(n.x-8)<4&&Math.abs(n.z)<=4.5?"Rampe · Service":"1. OG · Waschhalle":Math.abs(n.z)<6&&n.x>51&&n.x<71?n.x<61?"Pflegeplatz":"Tierarztpraxis":Math.abs(n.x-25)<18&&Math.abs(n.z+50)<17?"Gruselhaus Albersdorf":n.x>53&&n.z>78?"Hüttenwald":n.x>58&&n.x<86&&n.z>14&&n.z<71?"Koppeln":n.x>24&&n.x<52&&n.z>14&&n.z<48?"Reitplatz":Math.abs(n.x+29)<9&&Math.abs(n.z+5)<9?"Heliport":Math.abs(n.x-38)<15&&Math.abs(n.z+3)<12?"Reitstall":Math.abs(n.z)<13&&Math.abs(n.x)<16?"Ultimative Garage":n.z>15?"Offroad":"City",St("speed").textContent=it?it.name+"  ·  "+Math.round(Math.abs(Mt)*3.6)+" km/h":"";const a=ud(),c=St("action");c.hidden=!it&&!a,c.textContent=it?performance.now()<hn?"Anhalten und Platz suchen":"Aussteigen":"Einsteigen · "+(a?.name??"");const l=gt||!it&&A2();if(l&&(c.hidden=!1,c.textContent=gt?pe?"Flug · "+Math.round(n.y-Qt(n.x,n.z))+" m":We()?"Aussteigen":"Absteigen":(l.index===4?"Einsteigen · ":"Aufsteigen · ")+l.name,gt&&performance.now()<hn&&(c.textContent=pe?"Freie Landefläche suchen":gr(n.x,n.z,.65)?"Erst ins Freie reiten":"Anhalten und Platz suchen")),gt&&(St("speed").textContent=gt.name+" · "+Math.round(Math.abs(Mt)*3.6)+" km/h"),St("magic").hidden=gt?.index!==1||Gs,St("flight").hidden=!gt?.canFly&&!Gs,document.querySelector("footer").textContent=gt?(We()?"WASD · Fliegen   /   E · Aussteigen":"WASD · Reiten   /   E · Absteigen")+(gt.canFly||Gs?"   /   Leertaste · Steigen   /   F · Sinken & landen":gt.index===1?"   /   G · Zauber erwecken":""):"WASD · Bewegen   /   Maus ziehen · Umsehen   /   E · Ein- & Aufsteigen   /   Leertaste · Handbremse",Ke||!it&&!gt&&x2()){if(c.hidden=Ke&&!oc(),c.textContent=Ke?oc()?Math.abs(Mt)>2?"Zum Anlegen bremsen":"Am Steg aussteigen":"Zum Steg zurück":"Einsteigen · Motorboot",Ke){const d=140-n.x,u=562-n.z,g=Math.atan2(d,u)-jt,x=["↑","↖","←","↙","↓","↘","→","↗"][(Math.round(g*4/X)%8+8)%8];St("speed").textContent=Math.round(Math.abs(Mt)*3.6)+" km/h · "+x+" Steg "+Math.round(Math.hypot(d,u))+" m"}document.querySelector("footer").textContent="WASD · Boot steuern   /   Leertaste · Bremsen   /   E · Am Steg ein- und aussteigen"}sS(n),Bn&&(St("zone").textContent=Bn.garage?"Garagendach":"Hochhausdach"),Math.hypot(n.x-13,n.z-316)<17&&(St("zone").textContent="Pfadfinderlager"),(fn==="Spielhalle"||fn==="Leitstelle")&&(St("zone").textContent=fn);const h=gt?.root||it?.root||bt,f=h.visible;Fl()&&(B5(vn,n),St("zone").textContent="Drachenrutsche",St("status").textContent="Drachenrutsche",St("speed").textContent="",c.hidden=St("flight").hidden=St("interact").hidden=!0),Lo&&!Sn&&!Fl()&&(h.visible=!1),yn.render(qt,vn),h.visible=f}ji(!0);let D2=!1,Q0=!1;const Gf=()=>new Promise(n=>requestAnimationFrame(()=>n()));async function gS(){if(await Gf(),await Gf(),ds.hidden||Fr)return;const n=vn.clone();n.position.set(0,2.6,-5.7),n.lookAt(0,1.25,0),n.updateMatrixWorld();const t=bt.position;wm(0,t),_m(0,t),c2(0,t),Dm(0,t),Fm(0,t),Bm(0,0,t),qt.updateMatrixWorld();const e=new oh().setFromProjectionMatrix(new me().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),i=new Xo;if(qt.traverseVisible(r=>{r instanceof he&&e.intersectsObject(r)&&i.children.push(r)}),await yn.compileAsync(i,n,qt),await Gf(),ds.hidden||Fr)return;const s=yn.getViewport(new Te);try{yn.setViewport(0,0,128,80),yn.render(qt,n),D2=!0}finally{yn.setViewport(s)}}const U2=[["Ben",0,0,"#633824",0,"#e7352e","driver0"],["Noah",0,3,"#e1a553",1,"#008dae","driver1"],["Finn",0,6,"#342133",2,"#f78a12","driver2"],["Emma",1,2,"#a05a2e",2,"#ff00c8","lina"],["Mia",1,13,"#f4bd63",3,"#00ac81","driver4"],["Zoe",1,10,"#281c28",11,"#f23485","driver5"]];function xS(n){const[,t,e,i,s,r]=U2[n];St("figure").selectedIndex=t,St("hair").selectedIndex=e,St("suit").selectedIndex=s,St("tone").value=i,St("paint").value=r,Sc()}U2.forEach(([n,t,,,,e,i],s)=>{const r=document.createElement("button"),o=new Image;o.alt="",o.src="./"+i+".webp",r.type="button",r.style.setProperty("--team",e),r.setAttribute("aria-label",n+(t?" · Mädchen":" · Junge")),r.append(o,n),St("drivers").append(r),r.onclick=()=>{xS(s),St("avatar").requestSubmit()}});gS().catch(()=>{});let Ba=performance.now();function xo(n){if(Q0){Q0=!1,Ba=n,requestAnimationFrame(xo);return}let t=Math.min(.1,(n-Ba)/1e3);if(Ba=n,ds.hidden||Fr){const s=!ds.hidden||ls.open||!gs.hidden||!!Sn||!Ln.hidden;m4(it,s),f4("city",Math.abs(Ro),s),u4(Pt.phase?"f1":Ke?"marine":it?it.truck?"v8":"auto":We()?"rotor":gt&&!pe?"pony":void 0,Mt,s,!!gt&&!We())}if(!Ln.hidden){requestAnimationFrame(xo);return}if(!ds.hidden&&Fr&&Vr&&oS(),!ds.hidden||!gs.hidden){requestAnimationFrame(xo);return}const e=t;if(F4(t),Bm(n*.001,t,(Jo()?.root||bt).position),ls.open){ls.render(t),requestAnimationFrame(xo);return}for(;t>0&&Ln.hidden;){const s=Math.min(t,.008333333333333333);pS(s),t-=s}const i=it||(We()?void 0:gt);j4(e,i?.root,Mt,i?zr.get(i.root)?.damage??0:0,!!it,!!it?.truck,pe||Se||yc()),mS(),St("loading").hidden||(St("loading").hidden=!0),requestAnimationFrame(xo)}requestAnimationFrame(xo);
