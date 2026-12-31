(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const mu="180",ng=0,Dd=1,ig=2,g1=1,x1=2,cs=3,Ss=0,$n=1,An=2,Gs=0,Ro=1,sf=2,Ud=3,Nd=4,sg=5,Mr=100,rg=101,og=102,ag=103,cg=104,lg=200,hg=201,fg=202,ug=203,rf=204,of=205,dg=206,pg=207,mg=208,gg=209,xg=210,_g=211,vg=212,Mg=213,yg=214,af=0,cf=1,lf=2,Bo=3,hf=4,ff=5,uf=6,df=7,gu=0,Sg=1,bg=2,Ws=0,Eg=1,wg=2,Tg=3,Ag=4,Rg=5,Cg=6,Pg=7,_1=300,ko=301,Ho=302,zl=303,pf=304,Mh=306,ja=1e3,Er=1001,mf=1002,si=1003,Lg=1004,Vc=1005,Ai=1006,Yh=1007,wr=1008,Ig=1008,$i=1009,v1=1010,M1=1011,Ka=1012,xu=1013,Dr=1014,Xi=1015,bc=1016,_u=1017,vu=1018,Ja=1020,y1=35902,S1=35899,b1=1021,E1=1022,Ri=1023,Qa=1026,tc=1027,yh=1028,Mu=1029,w1=1030,yu=1031,Su=1033,El=33776,wl=33777,Tl=33778,Al=33779,gf=35840,xf=35841,_f=35842,vf=35843,Mf=36196,yf=37492,Sf=37496,bf=37808,Ef=37809,wf=37810,Tf=37811,Af=37812,Rf=37813,Cf=37814,Pf=37815,Lf=37816,If=37817,Df=37818,Uf=37819,Nf=37820,Ff=37821,zf=36492,Of=36494,Bf=36495,kf=36283,Hf=36284,Vf=36285,Gf=36286,Dg=3200,Ug=3201,bu=0,Ng=1,zs="",dn="srgb",Vo="srgb-linear",Ol="linear",Le="srgb",jr=7680,Fd=519,Fg=512,zg=513,Og=514,T1=515,Bg=516,kg=517,Hg=518,Vg=519,Wf=35044,Ec=35048,zd="300 es",qi=2e3,Bl=2001;class Ko{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Od=1234567;const Da=Math.PI/180,ec=180/Math.PI;function Zi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function he(n,t,e){return Math.max(t,Math.min(e,n))}function Eu(n,t){return(n%t+t)%t}function Gg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Wg(n,t,e){return n!==t?(e-n)/(t-n):0}function Ua(n,t,e){return(1-e)*n+e*t}function Xg(n,t,e,i){return Ua(n,t,1-Math.exp(-e*i))}function qg(n,t=1){return t-Math.abs(Eu(n,t*2)-t)}function Yg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Zg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function $g(n,t){return n+Math.floor(Math.random()*(t-n+1))}function jg(n,t){return n+Math.random()*(t-n)}function Kg(n){return n*(.5-Math.random())}function Jg(n){n!==void 0&&(Od=n);let t=Od+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qg(n){return n*Da}function tx(n){return n*ec}function ex(n){return(n&n-1)===0&&n!==0}function nx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ix(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function sx(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*m,c*u,a*l);break;case"YXY":n.set(c*u,a*h,c*m,a*l);break;case"ZYZ":n.set(c*m,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Te(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const be={DEG2RAD:Da,RAD2DEG:ec,generateUUID:Zi,clamp:he,euclideanModulo:Eu,mapLinear:Gg,inverseLerp:Wg,lerp:Ua,damp:Xg,pingpong:qg,smoothstep:Yg,smootherstep:Zg,randInt:$g,randFloat:jg,randFloatSpread:Kg,seededRandom:Jg,degToRad:Qg,radToDeg:tx,isPowerOfTwo:ex,ceilPowerOfTwo:nx,floorPowerOfTwo:ix,setQuaternionFromProperEuler:sx,normalize:Te,denormalize:wi};class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gr{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3];const d=r[o+0],u=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=m,t[e+3]=x;return}if(f!==x||c!==d||l!==u||h!==m){let p=1-a;const g=c*d+l*u+h*m+f*x,y=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){const M=Math.sqrt(v),T=Math.atan2(M,g*y);p=Math.sin(p*T)/M,a=Math.sin(a*T)/M}const _=a*y;if(c=c*p+d*_,l=l*p+u*_,h=h*p+m*_,f=f*p+x*_,p===1-a){const M=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=M,l*=M,h*=M,f*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*f+c*u-l*d,t[e+1]=c*m+h*d+l*f-a*u,t[e+2]=l*m+h*u+a*d-c*f,t[e+3]=h*m-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),d=c(i/2),u=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"YZX":this._x=d*h*f+l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f-d*u*m;break;case"XZY":this._x=d*h*f-l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>f){const u=2*Math.sqrt(1+i-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){const u=2*Math.sqrt(1+a-i-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,i=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Zh.copy(this).projectOnVector(t),this.sub(Zh)}reflect(t){return this.sub(Zh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zh=new I,Bd=new Gr;class oe{constructor(t,e,i,s,r,o,a,c,l){oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],u=i[5],m=i[8],x=s[0],p=s[3],g=s[6],y=s[1],v=s[4],_=s[7],M=s[2],T=s[5],A=s[8];return r[0]=o*x+a*y+c*M,r[3]=o*p+a*v+c*T,r[6]=o*g+a*_+c*A,r[1]=l*x+h*y+f*M,r[4]=l*p+h*v+f*T,r[7]=l*g+h*_+f*A,r[2]=d*x+u*y+m*M,r[5]=d*p+u*v+m*T,r[8]=d*g+u*_+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,u=l*r-o*c,m=e*f+i*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=f*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($h.makeScale(t,e)),this}rotate(t){return this.premultiply($h.makeRotation(-t)),this}translate(t,e){return this.premultiply($h.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const $h=new oe;function A1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function nc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rx(){const n=nc("canvas");return n.style.display="block",n}const kd={};function ic(n){n in kd||(kd[n]=!0,console.warn(n))}function ox(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Hd=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vd=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ax(){const n={enabled:!0,workingColorSpace:Vo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=Co(s.r),s.g=Co(s.g),s.b=Co(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zs?Ol:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ic("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ic("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vo]:{primaries:t,whitePoint:i,transfer:Ol,toXYZ:Hd,fromXYZ:Vd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:i,transfer:Le,toXYZ:Hd,fromXYZ:Vd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),n}const Me=ax();function vs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Co(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Kr;class cx{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Kr===void 0&&(Kr=nc("canvas")),Kr.width=t.width,Kr.height=t.height;const s=Kr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Kr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=nc("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vs(e[i]/255)*255):e[i]=vs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let lx=0;class wu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=Zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jh(s[o].image)):r.push(jh(s[o]))}else r=jh(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function jh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cx.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hx=0;const Kh=new I;class bn extends Ko{constructor(t=bn.DEFAULT_IMAGE,e=bn.DEFAULT_MAPPING,i=Er,s=Er,r=Ai,o=wr,a=Ri,c=$i,l=bn.DEFAULT_ANISOTROPY,h=zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Zi(),this.name="",this.source=new wu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Kh).x}get height(){return this.source.getSize(Kh).y}get depth(){return this.source.getSize(Kh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ja:t.x=t.x-Math.floor(t.x);break;case Er:t.x=t.x<0?0:1;break;case mf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ja:t.y=t.y-Math.floor(t.y);break;case Er:t.y=t.y<0?0:1;break;case mf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=_1;bn.DEFAULT_ANISOTROPY=1;class Ae{constructor(t=0,e=0,i=0,s=1){Ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],m=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,_=(u+1)/2,M=(g+1)/2,T=(h+d)/4,A=(f+x)/4,C=(m+p)/4;return v>_&&v>M?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=A/i):_>M?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=T/s,r=C/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=A/r,s=C/r),this.set(i,s,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(f-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fx extends Ko{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new bn(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Ai,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new wu(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bs extends fx{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class R1 extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ux extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ir{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gc.copy(i.boundingBox)),Gc.applyMatrix4(t.matrixWorld),this.union(Gc)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ca),Wc.subVectors(this.max,ca),Jr.subVectors(t.a,ca),Qr.subVectors(t.b,ca),to.subVectors(t.c,ca),Ps.subVectors(Qr,Jr),Ls.subVectors(to,Qr),cr.subVectors(Jr,to);let e=[0,-Ps.z,Ps.y,0,-Ls.z,Ls.y,0,-cr.z,cr.y,Ps.z,0,-Ps.x,Ls.z,0,-Ls.x,cr.z,0,-cr.x,-Ps.y,Ps.x,0,-Ls.y,Ls.x,0,-cr.y,cr.x,0];return!Jh(e,Jr,Qr,to,Wc)||(e=[1,0,0,0,1,0,0,0,1],!Jh(e,Jr,Qr,to,Wc))?!1:(Xc.crossVectors(Ps,Ls),e=[Xc.x,Xc.y,Xc.z],Jh(e,Jr,Qr,to,Wc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const is=[new I,new I,new I,new I,new I,new I,new I,new I],vi=new I,Gc=new ir,Jr=new I,Qr=new I,to=new I,Ps=new I,Ls=new I,cr=new I,ca=new I,Wc=new I,Xc=new I,lr=new I;function Jh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){lr.fromArray(n,r);const a=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),c=t.dot(lr),l=e.dot(lr),h=i.dot(lr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const dx=new ir,la=new I,Qh=new I;class wc{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):dx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;la.subVectors(t,this.center);const e=la.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(la,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(la.copy(t.center).add(Qh)),this.expandByPoint(la.copy(t.center).sub(Qh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ss=new I,t0=new I,qc=new I,Is=new I,e0=new I,Yc=new I,n0=new I;class C1{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){t0.copy(t).add(e).multiplyScalar(.5),qc.copy(e).sub(t).normalize(),Is.copy(this.origin).sub(t0);const r=t.distanceTo(e)*.5,o=-this.direction.dot(qc),a=Is.dot(this.direction),c=-Is.dot(qc),l=Is.lengthSq(),h=Math.abs(1-o*o);let f,d,u,m;if(h>0)if(f=o*c-a,d=o*a-c,m=r*h,f>=0)if(d>=-m)if(d<=m){const x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-m?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=m?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(t0).addScaledVector(qc,d),u}intersectSphere(t,e){ss.subVectors(t.center,this.origin);const i=ss.dot(this.direction),s=ss.dot(ss)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,i,s,r){e0.subVectors(e,t),Yc.subVectors(i,t),n0.crossVectors(e0,Yc);let o=this.direction.dot(n0),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Is.subVectors(this.origin,t);const c=a*this.direction.dot(Yc.crossVectors(Is,Yc));if(c<0)return null;const l=a*this.direction.dot(e0.cross(Is));if(l<0||c+l>o)return null;const h=-a*Is.dot(n0);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,i,s,r,o,a,c,l,h,f,d,u,m,x,p){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,d,u,m,x,p)}set(t,e,i,s,r,o,a,c,l,h,f,d,u,m,x,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/eo.setFromMatrixColumn(t,0).length(),r=1/eo.setFromMatrixColumn(t,1).length(),o=1/eo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=o*h,u=o*f,m=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+m*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=m+u*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,u=c*f,m=l*h,x=l*f;e[0]=d+x*a,e[4]=m*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,u=c*f,m=l*h,x=l*f;e[0]=d-x*a,e[4]=-o*f,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,u=o*f,m=a*h,x=a*f;e[0]=c*h,e[4]=m*l-u,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=u*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,u=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-d*f,e[8]=m*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+m,e[10]=d-x*f}else if(t.order==="XZY"){const d=o*c,u=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(px,t,mx)}lookAt(t,e,i){const s=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Ds.crossVectors(i,ti),Ds.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Ds.crossVectors(i,ti)),Ds.normalize(),Zc.crossVectors(ti,Ds),s[0]=Ds.x,s[4]=Zc.x,s[8]=ti.x,s[1]=Ds.y,s[5]=Zc.y,s[9]=ti.y,s[2]=Ds.z,s[6]=Zc.z,s[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],u=i[13],m=i[2],x=i[6],p=i[10],g=i[14],y=i[3],v=i[7],_=i[11],M=i[15],T=s[0],A=s[4],C=s[8],b=s[12],S=s[1],P=s[5],N=s[9],O=s[13],B=s[2],F=s[6],G=s[10],q=s[14],W=s[3],ct=s[7],gt=s[11],Rt=s[15];return r[0]=o*T+a*S+c*B+l*W,r[4]=o*A+a*P+c*F+l*ct,r[8]=o*C+a*N+c*G+l*gt,r[12]=o*b+a*O+c*q+l*Rt,r[1]=h*T+f*S+d*B+u*W,r[5]=h*A+f*P+d*F+u*ct,r[9]=h*C+f*N+d*G+u*gt,r[13]=h*b+f*O+d*q+u*Rt,r[2]=m*T+x*S+p*B+g*W,r[6]=m*A+x*P+p*F+g*ct,r[10]=m*C+x*N+p*G+g*gt,r[14]=m*b+x*O+p*q+g*Rt,r[3]=y*T+v*S+_*B+M*W,r[7]=y*A+v*P+_*F+M*ct,r[11]=y*C+v*N+_*G+M*gt,r[15]=y*b+v*O+_*q+M*Rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],x=t[7],p=t[11],g=t[15];return m*(+r*c*f-s*l*f-r*a*d+i*l*d+s*a*u-i*c*u)+x*(+e*c*u-e*l*d+r*o*d-s*o*u+s*l*h-r*c*h)+p*(+e*l*f-e*a*u-r*o*f+i*o*u+r*a*h-i*l*h)+g*(-s*a*h-e*c*f+e*a*d+s*o*f-i*o*d+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],x=t[13],p=t[14],g=t[15],y=f*p*l-x*d*l+x*c*u-a*p*u-f*c*g+a*d*g,v=m*d*l-h*p*l-m*c*u+o*p*u+h*c*g-o*d*g,_=h*x*l-m*f*l+m*a*u-o*x*u-h*a*g+o*f*g,M=m*f*c-h*x*c-m*a*d+o*x*d+h*a*p-o*f*p,T=e*y+i*v+s*_+r*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=y*A,t[1]=(x*d*r-f*p*r-x*s*u+i*p*u+f*s*g-i*d*g)*A,t[2]=(a*p*r-x*c*r+x*s*l-i*p*l-a*s*g+i*c*g)*A,t[3]=(f*c*r-a*d*r-f*s*l+i*d*l+a*s*u-i*c*u)*A,t[4]=v*A,t[5]=(h*p*r-m*d*r+m*s*u-e*p*u-h*s*g+e*d*g)*A,t[6]=(m*c*r-o*p*r-m*s*l+e*p*l+o*s*g-e*c*g)*A,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*u+e*c*u)*A,t[8]=_*A,t[9]=(m*f*r-h*x*r-m*i*u+e*x*u+h*i*g-e*f*g)*A,t[10]=(o*x*r-m*a*r+m*i*l-e*x*l-o*i*g+e*a*g)*A,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*u-e*a*u)*A,t[12]=M*A,t[13]=(h*x*s-m*f*s+m*i*d-e*x*d-h*i*p+e*f*p)*A,t[14]=(m*a*s-o*x*s-m*i*c+e*x*c+o*i*p-e*a*p)*A,t[15]=(o*f*s-h*a*s+h*i*c-e*f*c-o*i*d+e*a*d)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,u=r*h,m=r*f,x=o*h,p=o*f,g=a*f,y=c*l,v=c*h,_=c*f,M=i.x,T=i.y,A=i.z;return s[0]=(1-(x+g))*M,s[1]=(u+_)*M,s[2]=(m-v)*M,s[3]=0,s[4]=(u-_)*T,s[5]=(1-(d+g))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(m+v)*A,s[9]=(p-y)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=eo.set(s[0],s[1],s[2]).length();const o=eo.set(s[4],s[5],s[6]).length(),a=eo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mi.copy(this);const l=1/r,h=1/o,f=1/a;return Mi.elements[0]*=l,Mi.elements[1]*=l,Mi.elements[2]*=l,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=f,Mi.elements[9]*=f,Mi.elements[10]*=f,e.setFromRotationMatrix(Mi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=qi,c=!1){const l=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s);let m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===qi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Bl)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=qi,c=!1){const l=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s);let m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===qi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Bl)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const eo=new I,Mi=new me,px=new I(0,0,0),mx=new I(1,1,1),Ds=new I,Zc=new I,ti=new I,Gd=new me,Wd=new Gr;class Ii{constructor(t=0,e=0,i=0,s=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-he(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wd.setFromEuler(this),this.setFromQuaternion(Wd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class Tu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gx=0;const Xd=new I,no=new Gr,rs=new me,$c=new I,ha=new I,xx=new I,_x=new Gr,qd=new I(1,0,0),Yd=new I(0,1,0),Zd=new I(0,0,1),$d={type:"added"},vx={type:"removed"},io={type:"childadded",child:null},i0={type:"childremoved",child:null};class ze extends Ko{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new I,e=new Ii,i=new Gr,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new oe}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return no.setFromAxisAngle(t,e),this.quaternion.multiply(no),this}rotateOnWorldAxis(t,e){return no.setFromAxisAngle(t,e),this.quaternion.premultiply(no),this}rotateX(t){return this.rotateOnAxis(qd,t)}rotateY(t){return this.rotateOnAxis(Yd,t)}rotateZ(t){return this.rotateOnAxis(Zd,t)}translateOnAxis(t,e){return Xd.copy(t).applyQuaternion(this.quaternion),this.position.add(Xd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qd,t)}translateY(t){return this.translateOnAxis(Yd,t)}translateZ(t){return this.translateOnAxis(Zd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?$c.copy(t):$c.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(ha,$c,this.up):rs.lookAt($c,ha,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),no.setFromRotationMatrix(rs),this.quaternion.premultiply(no.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($d),io.child=t,this.dispatchEvent(io),io.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vx),i0.child=t,this.dispatchEvent(i0),i0.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($d),io.child=t,this.dispatchEvent(io),io.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,t,xx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,_x,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ze.DEFAULT_UP=new I(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yi=new I,os=new I,s0=new I,as=new I,so=new I,ro=new I,jd=new I,r0=new I,o0=new I,a0=new I,c0=new Ae,l0=new Ae,h0=new Ae;class mi{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),yi.subVectors(t,e),s.cross(yi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){yi.subVectors(s,e),os.subVectors(i,e),s0.subVectors(t,e);const o=yi.dot(yi),a=yi.dot(os),c=yi.dot(s0),l=os.dot(os),h=os.dot(s0),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,u=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,as)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,as.x),c.addScaledVector(o,as.y),c.addScaledVector(a,as.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return c0.setScalar(0),l0.setScalar(0),h0.setScalar(0),c0.fromBufferAttribute(t,e),l0.fromBufferAttribute(t,i),h0.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(c0,r.x),o.addScaledVector(l0,r.y),o.addScaledVector(h0,r.z),o}static isFrontFacing(t,e,i,s){return yi.subVectors(i,e),os.subVectors(t,e),yi.cross(os).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),os.subVectors(this.a,this.b),yi.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return mi.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return mi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;so.subVectors(s,i),ro.subVectors(r,i),r0.subVectors(t,i);const c=so.dot(r0),l=ro.dot(r0);if(c<=0&&l<=0)return e.copy(i);o0.subVectors(t,s);const h=so.dot(o0),f=ro.dot(o0);if(h>=0&&f<=h)return e.copy(s);const d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(so,o);a0.subVectors(t,r);const u=so.dot(a0),m=ro.dot(a0);if(m>=0&&u<=m)return e.copy(r);const x=u*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(ro,a);const p=h*m-u*f;if(p<=0&&f-h>=0&&u-m>=0)return jd.subVectors(r,s),a=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(jd,a);const g=1/(p+x+d);return o=x*g,a=d*g,e.copy(i).addScaledVector(so,o).addScaledVector(ro,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const P1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},jc={h:0,s:0,l:0};function f0(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ht{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=i,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Me.workingColorSpace){if(t=Eu(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=f0(o,r,t+1/3),this.g=f0(o,r,t),this.b=f0(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){const i=P1[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}copyLinearToSRGB(t){return this.r=Co(t.r),this.g=Co(t.g),this.b=Co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return Me.workingToColorSpace(wn.copy(this),t),Math.round(he(wn.r*255,0,255))*65536+Math.round(he(wn.g*255,0,255))*256+Math.round(he(wn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(wn.copy(this),e);const i=wn.r,s=wn.g,r=wn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=dn){Me.workingToColorSpace(wn.copy(this),t);const e=wn.r,i=wn.g,s=wn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Us),this.setHSL(Us.h+t,Us.s+e,Us.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Us),t.getHSL(jc);const i=Ua(Us.h,jc.h,e),s=Ua(Us.s,jc.s,e),r=Ua(Us.l,jc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new Ht;Ht.NAMES=P1;let Mx=0;class Wr extends Ko{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=Ro,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rf,this.blendDst=of,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ro&&(i.blending=this.blending),this.side!==Ss&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rf&&(i.blendSrc=this.blendSrc),this.blendDst!==of&&(i.blendDst=this.blendDst),this.blendEquation!==Mr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Bo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==jr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==jr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class xn extends Wr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const an=new I,Kc=new at;let yx=0;class Cn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wf,this.updateRanges=[],this.gpuType=Xi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Kc.fromBufferAttribute(this,e),Kc.applyMatrix3(t),this.setXY(e,Kc.x,Kc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Te(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array),r=Te(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wf&&(t.usage=this.usage),t}}class L1 extends Cn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class I1 extends Cn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ce extends Cn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Sx=0;const fi=new me,u0=new ze,oo=new I,ei=new ir,fa=new ir,_n=new I;class on extends Ko{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(A1(t)?I1:L1)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new oe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,i){return fi.makeTranslation(t,e,i),this.applyMatrix4(fi),this}scale(t,e,i){return fi.makeScale(t,e,i),this.applyMatrix4(fi),this}lookAt(t){return u0.lookAt(t),u0.updateMatrix(),this.applyMatrix4(u0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ir);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wc);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];fa.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(ei.min,fa.min),ei.expandByPoint(_n),_n.addVectors(ei.max,fa.max),ei.expandByPoint(_n)):(ei.expandByPoint(fa.min),ei.expandByPoint(fa.max))}ei.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)_n.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(_n));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)_n.fromBufferAttribute(a,l),c&&(oo.fromBufferAttribute(t,l),_n.add(oo)),s=Math.max(s,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Cn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new I,c[C]=new I;const l=new I,h=new I,f=new I,d=new at,u=new at,m=new at,x=new I,p=new I;function g(C,b,S){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,S),d.fromBufferAttribute(r,C),u.fromBufferAttribute(r,b),m.fromBufferAttribute(r,S),h.sub(l),f.sub(l),u.sub(d),m.sub(d);const P=1/(u.x*m.y-m.x*u.y);isFinite(P)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(P),p.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(P),a[C].add(x),a[b].add(x),a[S].add(x),c[C].add(p),c[b].add(p),c[S].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,b=y.length;C<b;++C){const S=y[C],P=S.start,N=S.count;for(let O=P,B=P+N;O<B;O+=3)g(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const v=new I,_=new I,M=new I,T=new I;function A(C){M.fromBufferAttribute(s,C),T.copy(M);const b=a[C];v.copy(b),v.sub(M.multiplyScalar(M.dot(b))).normalize(),_.crossVectors(T,b);const P=_.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,P)}for(let C=0,b=y.length;C<b;++C){const S=y[C],P=S.start,N=S.count;for(let O=P,B=P+N;O<B;O+=3)A(t.getX(O+0)),A(t.getX(O+1)),A(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);const s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,f=new I;if(t)for(let d=0,u=t.count;d<u;d+=3){const m=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h);let u=0,m=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let g=0;g<h;g++)d[m++]=l[u++]}return new Cn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new on,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){const d=l[h],u=t(d,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){const u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Kd=new me,hr=new C1,Jc=new wc,Jd=new I,Qc=new I,tl=new I,el=new I,d0=new I,nl=new I,Qd=new I,il=new I;class fe extends ze{constructor(t=new on,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){nl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],f=r[c];h!==0&&(d0.fromBufferAttribute(f,t),o?nl.addScaledVector(d0,h):nl.addScaledVector(d0.sub(e),h))}e.add(nl)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jc.copy(i.boundingSphere),Jc.applyMatrix4(r),hr.copy(t.ray).recast(t.near),!(Jc.containsPoint(hr.origin)===!1&&(hr.intersectSphere(Jc,Jd)===null||hr.origin.distanceToSquared(Jd)>(t.far-t.near)**2))&&(Kd.copy(r).invert(),hr.copy(t.ray).applyMatrix4(Kd),!(i.boundingBox!==null&&hr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hr)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){const p=d[m],g=o[p.materialIndex],y=Math.max(p.start,u.start),v=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let _=y,M=v;_<M;_+=3){const T=a.getX(_),A=a.getX(_+1),C=a.getX(_+2);s=sl(this,g,t,i,l,h,f,T,A,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let p=m,g=x;p<g;p+=3){const y=a.getX(p),v=a.getX(p+1),_=a.getX(p+2);s=sl(this,o,t,i,l,h,f,y,v,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){const p=d[m],g=o[p.materialIndex],y=Math.max(p.start,u.start),v=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let _=y,M=v;_<M;_+=3){const T=_,A=_+1,C=_+2;s=sl(this,g,t,i,l,h,f,T,A,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let p=m,g=x;p<g;p+=3){const y=p,v=p+1,_=p+2;s=sl(this,o,t,i,l,h,f,y,v,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function bx(n,t,e,i,s,r,o,a){let c;if(t.side===$n?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ss,a),c===null)return null;il.copy(a),il.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(il);return l<e.near||l>e.far?null:{distance:l,point:il.clone(),object:n}}function sl(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Qc),n.getVertexPosition(c,tl),n.getVertexPosition(l,el);const h=bx(n,t,e,i,Qc,tl,el,Qd);if(h){const f=new I;mi.getBarycoord(Qd,Qc,tl,el,f),s&&(h.uv=mi.getInterpolatedAttribute(s,a,c,l,f,new at)),r&&(h.uv1=mi.getInterpolatedAttribute(r,a,c,l,f,new at)),o&&(h.normal=mi.getInterpolatedAttribute(o,a,c,l,f,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new I,materialIndex:0};mi.getNormal(Qc,tl,el,d.normal),h.face=d,h.barycoord=f}return h}class ts extends on{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],f=[];let d=0,u=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(f,2));function m(x,p,g,y,v,_,M,T,A,C,b){const S=_/A,P=M/C,N=_/2,O=M/2,B=T/2,F=A+1,G=C+1;let q=0,W=0;const ct=new I;for(let gt=0;gt<G;gt++){const Rt=gt*P-O;for(let Qt=0;Qt<F;Qt++){const le=Qt*S-N;ct[x]=le*y,ct[p]=Rt*v,ct[g]=B,l.push(ct.x,ct.y,ct.z),ct[x]=0,ct[p]=0,ct[g]=T>0?1:-1,h.push(ct.x,ct.y,ct.z),f.push(Qt/A),f.push(1-gt/C),q+=1}}for(let gt=0;gt<C;gt++)for(let Rt=0;Rt<A;Rt++){const Qt=d+Rt+F*gt,le=d+Rt+F*(gt+1),we=d+(Rt+1)+F*(gt+1),ge=d+(Rt+1)+F*gt;c.push(Qt,le,ge),c.push(le,we,ge),W+=6}a.addGroup(u,W,b),u+=W,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ts(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Go(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Nn(n){const t={};for(let e=0;e<n.length;e++){const i=Go(n[e]);for(const s in i)t[s]=i[s]}return t}function Ex(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function D1(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}const wx={clone:Go,merge:Nn};var Tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ax=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Es extends Wr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tx,this.fragmentShader=Ax,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Go(t.uniforms),this.uniformsGroups=Ex(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class U1 extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ns=new I,tp=new at,ep=new at;class Xn extends U1{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ec*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Da*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ec*2*Math.atan(Math.tan(Da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ns.x,Ns.y).multiplyScalar(-t/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ns.x,Ns.y).multiplyScalar(-t/Ns.z)}getViewSize(t,e){return this.getViewBounds(t,tp,ep),e.subVectors(ep,tp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Da*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ao=-90,co=1;class Rx extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Xn(ao,co,t,e);s.layers=this.layers,this.add(s);const r=new Xn(ao,co,t,e);r.layers=this.layers,this.add(r);const o=new Xn(ao,co,t,e);o.layers=this.layers,this.add(o);const a=new Xn(ao,co,t,e);a.layers=this.layers,this.add(a);const c=new Xn(ao,co,t,e);c.layers=this.layers,this.add(c);const l=new Xn(ao,co,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===qi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Bl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class N1 extends bn{constructor(t=[],e=ko,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Cx extends bs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new N1(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new Es({name:"CubemapFromEquirect",uniforms:Go(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$n,blending:Gs});r.uniforms.tEquirect.value=e;const o=new fe(s,r),a=e.minFilter;return e.minFilter===wr&&(e.minFilter=Ai),new Rx(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class ee extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Px={type:"move"};class p0{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,i),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;l.inputState.pinching&&d>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Px)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ee;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Au{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new Au(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Jo extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Lx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wf,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Un=new I;class kl{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Te(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array),r=Te(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new kl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class F1 extends Wr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let lo;const ua=new I,ho=new I,fo=new I,uo=new at,da=new at,z1=new me,rl=new I,pa=new I,ol=new I,np=new at,m0=new at,ip=new at;class Ix extends ze{constructor(t=new F1){if(super(),this.isSprite=!0,this.type="Sprite",lo===void 0){lo=new on;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Lx(e,5);lo.setIndex([0,1,2,0,2,3]),lo.setAttribute("position",new kl(i,3,0,!1)),lo.setAttribute("uv",new kl(i,2,3,!1))}this.geometry=lo,this.material=t,this.center=new at(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ho.setFromMatrixScale(this.matrixWorld),z1.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ho.multiplyScalar(-fo.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;al(rl.set(-.5,-.5,0),fo,o,ho,s,r),al(pa.set(.5,-.5,0),fo,o,ho,s,r),al(ol.set(.5,.5,0),fo,o,ho,s,r),np.set(0,0),m0.set(1,0),ip.set(1,1);let a=t.ray.intersectTriangle(rl,pa,ol,!1,ua);if(a===null&&(al(pa.set(-.5,.5,0),fo,o,ho,s,r),m0.set(0,1),a=t.ray.intersectTriangle(rl,ol,pa,!1,ua),a===null))return;const c=t.ray.origin.distanceTo(ua);c<t.near||c>t.far||e.push({distance:c,point:ua.clone(),uv:mi.getInterpolation(ua,rl,pa,ol,np,m0,ip,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function al(n,t,e,i,s,r){uo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(da.x=r*uo.x-s*uo.y,da.y=s*uo.x+r*uo.y):da.copy(uo),n.copy(t),n.x+=da.x,n.y+=da.y,n.applyMatrix4(z1)}class O1 extends bn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=si,h=si,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sp extends Cn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const po=new me,rp=new me,cl=[],op=new ir,Dx=new me,ma=new fe,ga=new wc;class ai extends fe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sp(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Dx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ir),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,po),op.copy(t.boundingBox).applyMatrix4(po),this.boundingBox.union(op)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wc),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,po),ga.copy(t.boundingSphere).applyMatrix4(po),this.boundingSphere.union(ga)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(i),t.ray.intersectsSphere(ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,po),rp.multiplyMatrices(i,po),ma.matrixWorld=rp,ma.raycast(t,cl);for(let o=0,a=cl.length;o<a;o++){const c=cl[o];c.instanceId=r,c.object=this,e.push(c)}cl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sp(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new O1(new Float32Array(s*this.count),s,this.count,yh,Xi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const g0=new I,Ux=new I,Nx=new oe;class xr{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=g0.subVectors(i,e).cross(Ux.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(g0),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Nx.getNormalMatrix(t),s=this.coplanarPoint(g0).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fr=new wc,Fx=new at(.5,.5),ll=new I;class Sh{constructor(t=new xr,e=new xr,i=new xr,s=new xr,r=new xr,o=new xr){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qi,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],x=r[9],p=r[10],g=r[11],y=r[12],v=r[13],_=r[14],M=r[15];if(s[0].setComponents(l-o,u-h,g-m,M-y).normalize(),s[1].setComponents(l+o,u+h,g+m,M+y).normalize(),s[2].setComponents(l+a,u+f,g+x,M+v).normalize(),s[3].setComponents(l-a,u-f,g-x,M-v).normalize(),i)s[4].setComponents(c,d,p,_).normalize(),s[5].setComponents(l-c,u-d,g-p,M-_).normalize();else if(s[4].setComponents(l-c,u-d,g-p,M-_).normalize(),e===qi)s[5].setComponents(l+c,u+d,g+p,M+_).normalize();else if(e===Bl)s[5].setComponents(c,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(t){fr.center.set(0,0,0);const e=Fx.distanceTo(t.center);return fr.radius=.7071067811865476+e,fr.applyMatrix4(t.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ll.x=s.normal.x>0?t.max.x:t.min.x,ll.y=s.normal.y>0?t.max.y:t.min.y,ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sr extends bn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class B1 extends bn{constructor(t,e,i=Dr,s,r,o,a=si,c=si,l,h=Qa,f=1){if(h!==Qa&&h!==tc)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:f};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class k1 extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ru extends on{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new I,h=new at;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){const u=i+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ru(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class rn extends on{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],d=[],u=[];let m=0;const x=[],p=i/2;let g=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(u,2));function y(){const _=new I,M=new I;let T=0;const A=(e-t)/i;for(let C=0;C<=r;C++){const b=[],S=C/r,P=S*(e-t)+t;for(let N=0;N<=s;N++){const O=N/s,B=O*c+a,F=Math.sin(B),G=Math.cos(B);M.x=P*F,M.y=-S*i+p,M.z=P*G,f.push(M.x,M.y,M.z),_.set(F,A,G).normalize(),d.push(_.x,_.y,_.z),u.push(O,1-S),b.push(m++)}x.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){const S=x[b][C],P=x[b+1][C],N=x[b+1][C+1],O=x[b][C+1];(t>0||b!==0)&&(h.push(S,P,O),T+=3),(e>0||b!==r-1)&&(h.push(P,N,O),T+=3)}l.addGroup(g,T,0),g+=T}function v(_){const M=m,T=new at,A=new I;let C=0;const b=_===!0?t:e,S=_===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,p*S,0),d.push(0,S,0),u.push(.5,.5),m++;const P=m;for(let N=0;N<=s;N++){const B=N/s*c+a,F=Math.cos(B),G=Math.sin(B);A.x=b*G,A.y=p*S,A.z=b*F,f.push(A.x,A.y,A.z),d.push(0,S,0),T.x=F*.5+.5,T.y=G*.5*S+.5,u.push(T.x,T.y),m++}for(let N=0;N<s;N++){const O=M+N,B=P+N;_===!0?h.push(B,B+1,O):h.push(B+1,B,O),C+=3}l.addGroup(g,C,_===!0?1:2),g+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class In extends rn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new In(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bh extends on{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const v=new I,_=new I,M=new I;for(let T=0;T<e.length;T+=3)u(e[T+0],v),u(e[T+1],_),u(e[T+2],M),c(v,_,M,y)}function c(y,v,_,M){const T=M+1,A=[];for(let C=0;C<=T;C++){A[C]=[];const b=y.clone().lerp(_,C/T),S=v.clone().lerp(_,C/T),P=T-C;for(let N=0;N<=P;N++)N===0&&C===T?A[C][N]=b:A[C][N]=b.clone().lerp(S,N/P)}for(let C=0;C<T;C++)for(let b=0;b<2*(T-C)-1;b++){const S=Math.floor(b/2);b%2===0?(d(A[C][S+1]),d(A[C+1][S]),d(A[C][S])):(d(A[C][S+1]),d(A[C+1][S+1]),d(A[C+1][S]))}}function l(y){const v=new I;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){const y=new I;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];const _=p(y)/2/Math.PI+.5,M=g(y)/Math.PI+.5;o.push(_,1-M)}m(),f()}function f(){for(let y=0;y<o.length;y+=6){const v=o[y+0],_=o[y+2],M=o[y+4],T=Math.max(v,_,M),A=Math.min(v,_,M);T>.9&&A<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function u(y,v){const _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function m(){const y=new I,v=new I,_=new I,M=new I,T=new at,A=new at,C=new at;for(let b=0,S=0;b<r.length;b+=9,S+=6){y.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),T.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),M.copy(y).add(v).add(_).divideScalar(3);const P=p(M);x(T,S+0,y,P),x(A,S+2,v,P),x(C,S+4,_,P)}}function x(y,v,_,M){M<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=M/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bh(t.vertices,t.indices,t.radius,t.details)}}class Tc extends bh{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Tc(t.radius,t.detail)}}class es{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new at:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new I,s=[],r=[],o=[],a=new I,c=new me;for(let u=0;u<=t;u++){const m=u/t;s[u]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(he(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(he(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Cu extends es{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new at){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class zx extends Cu{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Pu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const hl=new I,x0=new Pu,_0=new Pu,v0=new Pu;class Qo extends es{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(hl.subVectors(s[0],s[1]).add(s[0]),l=hl);const f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(hl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=hl),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),x0.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,m,x,p),_0.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,m,x,p),v0.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(x0.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),_0.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),v0.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(x0.calc(c),_0.calc(c),v0.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ap(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Ox(n,t){const e=1-n;return e*e*t}function Bx(n,t){return 2*(1-n)*n*t}function kx(n,t){return n*n*t}function Na(n,t,e,i){return Ox(n,t)+Bx(n,e)+kx(n,i)}function Hx(n,t){const e=1-n;return e*e*e*t}function Vx(n,t){const e=1-n;return 3*e*e*n*t}function Gx(n,t){return 3*(1-n)*n*n*t}function Wx(n,t){return n*n*n*t}function Fa(n,t,e,i,s){return Hx(n,t)+Vx(n,e)+Gx(n,i)+Wx(n,s)}class Lu extends es{constructor(t=new at,e=new at,i=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new at){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fa(t,s.x,r.x,o.x,a.x),Fa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xx extends es{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fa(t,s.x,r.x,o.x,a.x),Fa(t,s.y,r.y,o.y,a.y),Fa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class H1 extends es{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qx extends es{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class V1 extends es{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Na(t,s.x,r.x,o.x),Na(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class G1 extends es{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Na(t,s.x,r.x,o.x),Na(t,s.y,r.y,o.y),Na(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class W1 extends es{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(ap(a,c.x,l.x,h.x,f.x),ap(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new at().fromArray(s))}return this}}var Hl=Object.freeze({__proto__:null,ArcCurve:zx,CatmullRomCurve3:Qo,CubicBezierCurve:Lu,CubicBezierCurve3:Xx,EllipseCurve:Cu,LineCurve:H1,LineCurve3:qx,QuadraticBezierCurve:V1,QuadraticBezierCurve3:G1,SplineCurve:W1});class Yx extends es{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hl[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Hl[s.type]().fromJSON(s))}return this}}class cp extends Yx{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new H1(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new V1(this.currentPoint.clone(),new at(t,e),new at(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new Lu(this.currentPoint.clone(),new at(t,e),new at(i,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new W1(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){const l=new Cu(t,e,i,s,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Eh extends cp{constructor(t){super(t),this.uuid=Zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new cp().fromJSON(s))}return this}}function Zx(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=X1(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Qx(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let d=e;d<s;d+=e){const u=n[d],m=n[d+1];u<a&&(a=u),m<c&&(c=m),u>h&&(h=u),m>f&&(f=m)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return sc(r,o,e,a,c,l,0),o}function X1(n,t,e,i,s){let r;if(s===h_(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=lp(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=lp(o/i|0,n[o],n[o+1],r);return r&&Wo(r,r.next)&&(oc(r),r=r.next),r}function Ur(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Wo(e,e.next)||en(e.prev,e,e.next)===0)){if(oc(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function sc(n,t,e,i,s,r,o){if(!n)return;!o&&r&&s_(n,i,s,r);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?jx(n,i,s,r):$x(n)){t.push(c.i,n.i,l.i),oc(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Kx(Ur(n),t),sc(n,t,e,i,s,r,2)):o===2&&Jx(n,t,e,i,s,r):sc(Ur(n),t,e,i,s,r,1);break}}}function $x(n){const t=n.prev,e=n,i=n.next;if(en(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),f=Math.min(a,c,l),d=Math.max(s,r,o),u=Math.max(a,c,l);let m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&Ta(s,a,r,c,o,l,m.x,m.y)&&en(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function jx(n,t,e,i){const s=n.prev,r=n,o=n.next;if(en(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,d=o.y,u=Math.min(a,c,l),m=Math.min(h,f,d),x=Math.max(a,c,l),p=Math.max(h,f,d),g=Xf(u,m,t,e,i),y=Xf(x,p,t,e,i);let v=n.prevZ,_=n.nextZ;for(;v&&v.z>=g&&_&&_.z<=y;){if(v.x>=u&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&Ta(a,h,c,f,l,d,v.x,v.y)&&en(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=u&&_.x<=x&&_.y>=m&&_.y<=p&&_!==s&&_!==o&&Ta(a,h,c,f,l,d,_.x,_.y)&&en(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=g;){if(v.x>=u&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&Ta(a,h,c,f,l,d,v.x,v.y)&&en(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=u&&_.x<=x&&_.y>=m&&_.y<=p&&_!==s&&_!==o&&Ta(a,h,c,f,l,d,_.x,_.y)&&en(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Kx(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Wo(i,s)&&Y1(i,e,e.next,s)&&rc(i,s)&&rc(s,i)&&(t.push(i.i,e.i,s.i),oc(e),oc(e.next),e=n=s),e=e.next}while(e!==n);return Ur(e)}function Jx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&a_(o,a)){let c=Z1(o,a);o=Ur(o,o.next),c=Ur(c,c.next),sc(o,t,e,i,s,r,0),sc(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Qx(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=X1(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(o_(l))}s.sort(t_);for(let r=0;r<s.length;r++)e=e_(s[r],e);return e}function t_(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function e_(n,t){const e=n_(n,t);if(!e)return t;const i=Z1(e,n);return Ur(i,i.next),Ur(e,e.next)}function n_(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(Wo(n,e))return e;do{if(Wo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&q1(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){const f=Math.abs(s-e.y)/(i-e.x);rc(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&i_(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function i_(n,t){return en(n.prev,n,t.prev)<0&&en(t.next,n,n.next)<0}function s_(n,t,e,i){let s=n;do s.z===0&&(s.z=Xf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,r_(s)}function r_(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Xf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function o_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function q1(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ta(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&q1(n,t,e,i,s,r,o,a)}function a_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!c_(n,t)&&(rc(n,t)&&rc(t,n)&&l_(n,t)&&(en(n.prev,n,t.prev)||en(n,t.prev,t))||Wo(n,t)&&en(n.prev,n,n.next)>0&&en(t.prev,t,t.next)>0)}function en(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Wo(n,t){return n.x===t.x&&n.y===t.y}function Y1(n,t,e,i){const s=ul(en(n,t,e)),r=ul(en(n,t,i)),o=ul(en(e,i,n)),a=ul(en(e,i,t));return!!(s!==r&&o!==a||s===0&&fl(n,e,t)||r===0&&fl(n,i,t)||o===0&&fl(e,n,i)||a===0&&fl(e,t,i))}function fl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ul(n){return n>0?1:n<0?-1:0}function c_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Y1(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function rc(n,t){return en(n.prev,n,n.next)<0?en(n,t,n.next)>=0&&en(n,n.prev,t)>=0:en(n,t,n.prev)<0||en(n,n.next,t)<0}function l_(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Z1(n,t){const e=qf(n.i,n.x,n.y),i=qf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function lp(n,t,e,i){const s=qf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function oc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function h_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class f_{static triangulate(t,e,i=2){return Zx(t,e,i)}}class ps{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return ps.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];hp(t),fp(i,t);let o=t.length;e.forEach(hp);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,fp(i,e[c]);const a=f_.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function hp(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function fp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Iu extends on{constructor(t=new Eh([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:u_;let v,_=!1,M,T,A,C;g&&(v=g.getSpacedPoints(h),_=!0,d=!1,M=g.computeFrenetFrames(h,!1),T=new I,A=new I,C=new I),d||(p=0,u=0,m=0,x=0);const b=a.extractPoints(l);let S=b.shape;const P=b.holes;if(!ps.isClockWise(S)){S=S.reverse();for(let rt=0,tt=P.length;rt<tt;rt++){const Q=P[rt];ps.isClockWise(Q)&&(P[rt]=Q.reverse())}}function O(rt){const Q=10000000000000001e-36;let J=rt[0];for(let xt=1;xt<=rt.length;xt++){const lt=xt%rt.length,_t=rt[lt],ne=_t.x-J.x,Jt=_t.y-J.y,L=ne*ne+Jt*Jt,w=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(J.x),Math.abs(J.y)),V=Q*w*w;if(L<=V){rt.splice(lt,1),xt--;continue}J=_t}}O(S),P.forEach(O);const B=P.length,F=S;for(let rt=0;rt<B;rt++){const tt=P[rt];S=S.concat(tt)}function G(rt,tt,Q){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(tt,Q)}const q=S.length;function W(rt,tt,Q){let J,xt,lt;const _t=rt.x-tt.x,ne=rt.y-tt.y,Jt=Q.x-rt.x,L=Q.y-rt.y,w=_t*_t+ne*ne,V=_t*L-ne*Jt;if(Math.abs(V)>Number.EPSILON){const $=Math.sqrt(w),st=Math.sqrt(Jt*Jt+L*L),j=tt.x-ne/$,kt=tt.y+_t/$,pt=Q.x-L/st,zt=Q.y+Jt/st,Ot=((pt-j)*L-(zt-kt)*Jt)/(_t*L-ne*Jt);J=j+_t*Ot-rt.x,xt=kt+ne*Ot-rt.y;const ht=J*J+xt*xt;if(ht<=2)return new at(J,xt);lt=Math.sqrt(ht/2)}else{let $=!1;_t>Number.EPSILON?Jt>Number.EPSILON&&($=!0):_t<-Number.EPSILON?Jt<-Number.EPSILON&&($=!0):Math.sign(ne)===Math.sign(L)&&($=!0),$?(J=-ne,xt=_t,lt=Math.sqrt(w)):(J=_t,xt=ne,lt=Math.sqrt(w/2))}return new at(J/lt,xt/lt)}const ct=[];for(let rt=0,tt=F.length,Q=tt-1,J=rt+1;rt<tt;rt++,Q++,J++)Q===tt&&(Q=0),J===tt&&(J=0),ct[rt]=W(F[rt],F[Q],F[J]);const gt=[];let Rt,Qt=ct.concat();for(let rt=0,tt=B;rt<tt;rt++){const Q=P[rt];Rt=[];for(let J=0,xt=Q.length,lt=xt-1,_t=J+1;J<xt;J++,lt++,_t++)lt===xt&&(lt=0),_t===xt&&(_t=0),Rt[J]=W(Q[J],Q[lt],Q[_t]);gt.push(Rt),Qt=Qt.concat(Rt)}let le;if(p===0)le=ps.triangulateShape(F,P);else{const rt=[],tt=[];for(let Q=0;Q<p;Q++){const J=Q/p,xt=u*Math.cos(J*Math.PI/2),lt=m*Math.sin(J*Math.PI/2)+x;for(let _t=0,ne=F.length;_t<ne;_t++){const Jt=G(F[_t],ct[_t],lt);Gt(Jt.x,Jt.y,-xt),J===0&&rt.push(Jt)}for(let _t=0,ne=B;_t<ne;_t++){const Jt=P[_t];Rt=gt[_t];const L=[];for(let w=0,V=Jt.length;w<V;w++){const $=G(Jt[w],Rt[w],lt);Gt($.x,$.y,-xt),J===0&&L.push($)}J===0&&tt.push(L)}}le=ps.triangulateShape(rt,tt)}const we=le.length,ge=m+x;for(let rt=0;rt<q;rt++){const tt=d?G(S[rt],Qt[rt],ge):S[rt];_?(A.copy(M.normals[0]).multiplyScalar(tt.x),T.copy(M.binormals[0]).multiplyScalar(tt.y),C.copy(v[0]).add(A).add(T),Gt(C.x,C.y,C.z)):Gt(tt.x,tt.y,0)}for(let rt=1;rt<=h;rt++)for(let tt=0;tt<q;tt++){const Q=d?G(S[tt],Qt[tt],ge):S[tt];_?(A.copy(M.normals[rt]).multiplyScalar(Q.x),T.copy(M.binormals[rt]).multiplyScalar(Q.y),C.copy(v[rt]).add(A).add(T),Gt(C.x,C.y,C.z)):Gt(Q.x,Q.y,f/h*rt)}for(let rt=p-1;rt>=0;rt--){const tt=rt/p,Q=u*Math.cos(tt*Math.PI/2),J=m*Math.sin(tt*Math.PI/2)+x;for(let xt=0,lt=F.length;xt<lt;xt++){const _t=G(F[xt],ct[xt],J);Gt(_t.x,_t.y,f+Q)}for(let xt=0,lt=P.length;xt<lt;xt++){const _t=P[xt];Rt=gt[xt];for(let ne=0,Jt=_t.length;ne<Jt;ne++){const L=G(_t[ne],Rt[ne],J);_?Gt(L.x,L.y+v[h-1].y,v[h-1].x+Q):Gt(L.x,L.y,f+Q)}}}K(),ot();function K(){const rt=s.length/3;if(d){let tt=0,Q=q*tt;for(let J=0;J<we;J++){const xt=le[J];Ft(xt[2]+Q,xt[1]+Q,xt[0]+Q)}tt=h+p*2,Q=q*tt;for(let J=0;J<we;J++){const xt=le[J];Ft(xt[0]+Q,xt[1]+Q,xt[2]+Q)}}else{for(let tt=0;tt<we;tt++){const Q=le[tt];Ft(Q[2],Q[1],Q[0])}for(let tt=0;tt<we;tt++){const Q=le[tt];Ft(Q[0]+q*h,Q[1]+q*h,Q[2]+q*h)}}i.addGroup(rt,s.length/3-rt,0)}function ot(){const rt=s.length/3;let tt=0;It(F,tt),tt+=F.length;for(let Q=0,J=P.length;Q<J;Q++){const xt=P[Q];It(xt,tt),tt+=xt.length}i.addGroup(rt,s.length/3-rt,1)}function It(rt,tt){let Q=rt.length;for(;--Q>=0;){const J=Q;let xt=Q-1;xt<0&&(xt=rt.length-1);for(let lt=0,_t=h+p*2;lt<_t;lt++){const ne=q*lt,Jt=q*(lt+1),L=tt+J+ne,w=tt+xt+ne,V=tt+xt+Jt,$=tt+J+Jt;ue(L,w,V,$)}}}function Gt(rt,tt,Q){c.push(rt),c.push(tt),c.push(Q)}function Ft(rt,tt,Q){Oe(rt),Oe(tt),Oe(Q);const J=s.length/3,xt=y.generateTopUV(i,s,J-3,J-2,J-1);U(xt[0]),U(xt[1]),U(xt[2])}function ue(rt,tt,Q,J){Oe(rt),Oe(tt),Oe(J),Oe(tt),Oe(Q),Oe(J);const xt=s.length/3,lt=y.generateSideWallUV(i,s,xt-6,xt-3,xt-2,xt-1);U(lt[0]),U(lt[1]),U(lt[3]),U(lt[1]),U(lt[2]),U(lt[3])}function Oe(rt){s.push(c[rt*3+0]),s.push(c[rt*3+1]),s.push(c[rt*3+2])}function U(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return d_(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Hl[s.type]().fromJSON(s)),new Iu(i,t.options)}}const u_={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new at(r,o),new at(a,c),new at(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[s*3],u=t[s*3+1],m=t[s*3+2],x=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new at(o,1-c),new at(l,1-f),new at(d,1-m),new at(x,1-g)]:[new at(a,1-c),new at(h,1-f),new at(u,1-m),new at(p,1-g)]}};function d_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class wh extends bh{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wh(t.radius,t.detail)}}class Kn extends on{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,u=[],m=[],x=[],p=[];for(let g=0;g<h;g++){const y=g*d-o;for(let v=0;v<l;v++){const _=v*f-r;m.push(_,-y,0),x.push(0,0,1),p.push(v/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<a;y++){const v=y+l*g,_=y+l*(g+1),M=y+1+l*(g+1),T=y+1+l*g;u.push(v,_,T),u.push(_,M,T)}this.setIndex(u),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Du extends on{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let f=t;const d=(e-t)/s,u=new I,m=new at;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){const g=r+p/i*o;u.x=f*Math.cos(g),u.y=f*Math.sin(g),c.push(u.x,u.y,u.z),l.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=d}for(let x=0;x<s;x++){const p=x*(i+1);for(let g=0;g<i;g++){const y=g+p,v=y,_=y+i+1,M=y+i+2,T=y+1;a.push(v,_,T),a.push(_,M,T)}}this.setIndex(a),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Du(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Uu extends on{constructor(t=new Eh([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(r,3)),this.setAttribute("uv",new ce(o,2));function l(h){const f=s.length/3,d=h.extractPoints(e);let u=d.shape;const m=d.holes;ps.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,g=m.length;p<g;p++){const y=m[p];ps.isClockWise(y)===!0&&(m[p]=y.reverse())}const x=ps.triangulateShape(u,m);for(let p=0,g=m.length;p<g;p++){const y=m[p];u=u.concat(y)}for(let p=0,g=u.length;p<g;p++){const y=u[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,g=x.length;p<g;p++){const y=x[p],v=y[0]+f,_=y[1]+f,M=y[2]+f;i.push(v,_,M),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return p_(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new Uu(i,t.curveSegments)}}function p_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class kn extends on{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],f=new I,d=new I,u=[],m=[],x=[],p=[];for(let g=0;g<=i;g++){const y=[],v=g/i;let _=0;g===0&&o===0?_=.5/e:g===i&&c===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){const T=M/e;f.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),m.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),p.push(T+_,1-v),y.push(l++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){const v=h[g][y+1],_=h[g][y],M=h[g+1][y],T=h[g+1][y+1];(g!==0||o>0)&&u.push(v,_,T),(g!==i-1||c<Math.PI)&&u.push(_,M,T)}this.setIndex(u),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pn extends on{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new I,f=new I,d=new I;for(let u=0;u<=i;u++)for(let m=0;m<=s;m++){const x=m/s*r,p=u/i*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let m=1;m<=s;m++){const x=(s+1)*u+m-1,p=(s+1)*(u-1)+m-1,g=(s+1)*(u-1)+m,y=(s+1)*u+m;o.push(x,p,y),o.push(p,g,y)}this.setIndex(o),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ac extends on{constructor(t=new G1(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,c=new I,l=new at;let h=new I;const f=[],d=[],u=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(u,2));function x(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),y(),g()}function p(v){h=t.getPointAt(v/e,h);const _=o.normals[v],M=o.binormals[v];for(let T=0;T<=s;T++){const A=T/s*Math.PI*2,C=Math.sin(A),b=-Math.cos(A);c.x=b*_.x+C*M.x,c.y=b*_.y+C*M.y,c.z=b*_.z+C*M.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){const M=(s+1)*(v-1)+(_-1),T=(s+1)*v+(_-1),A=(s+1)*v+_,C=(s+1)*(v-1)+_;m.push(M,T,C),m.push(T,A,C)}}function y(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)l.x=v/e,l.y=_/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ac(new Hl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ze extends Wr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bu,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $1 extends Ze{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class m_ extends Wr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bu,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class g_ extends Wr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class x_ extends Wr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const M0={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class __{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){const u=l[f],m=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const v_=new __;class Nu{constructor(t){this.manager=t!==void 0?t:v_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Nu.DEFAULT_MATERIAL_NAME="__DEFAULT";const mo=new WeakMap;class M_ extends Nu{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=M0.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=mo.get(o);f===void 0&&(f=[],mo.set(o,f)),f.push({onLoad:e,onError:s})}return o}const a=nc("img");function c(){h(),e&&e(this);const f=mo.get(this)||[];for(let d=0;d<f.length;d++){const u=f[d];u.onLoad&&u.onLoad(this)}mo.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),M0.remove(`image:${t}`);const d=mo.get(this)||[];for(let u=0;u<d.length;u++){const m=d[u];m.onError&&m.onError(f)}mo.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),M0.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class j1 extends Nu{constructor(t){super(t)}load(t,e,i,s){const r=new bn,o=new M_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Fu extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Rc extends Fu{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const y0=new me,up=new I,dp=new I;class K1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=$i,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sh,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;up.setFromMatrixPosition(t.matrixWorld),e.position.copy(up),dp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dp),e.updateMatrixWorld(),y0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(y0,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(y0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const pp=new me,xa=new I,S0=new I;class y_ extends K1{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new Ae(2,1,1,1),new Ae(0,1,1,1),new Ae(3,1,1,1),new Ae(1,1,1,1),new Ae(3,0,1,1),new Ae(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),xa.setFromMatrixPosition(t.matrixWorld),i.position.copy(xa),S0.copy(i.position),S0.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(S0),i.updateMatrixWorld(),s.makeTranslation(-xa.x,-xa.y,-xa.z),pp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pp,i.coordinateSystem,i.reversedDepth)}}class S_ extends Fu{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new y_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Cc extends U1{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class b_ extends K1{constructor(){super(new Cc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nr extends Fu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new b_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class E_ extends Xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const mp=new me;class w_{constructor(t,e,i=0,s=1/0){this.ray=new C1(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Tu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return mp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mp),this}intersectObject(t,e=!0,i=[]){return Yf(t,this,i,e),i.sort(gp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Yf(t[s],this,i,e);return i.sort(gp),i}}function gp(n,t){return n.distance-t.distance}function Yf(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Yf(r[o],t,e,!0)}}function xp(n,t,e,i){const s=T_(i);switch(e){case b1:return n*t;case yh:return n*t/s.components*s.byteLength;case Mu:return n*t/s.components*s.byteLength;case w1:return n*t*2/s.components*s.byteLength;case yu:return n*t*2/s.components*s.byteLength;case E1:return n*t*3/s.components*s.byteLength;case Ri:return n*t*4/s.components*s.byteLength;case Su:return n*t*4/s.components*s.byteLength;case El:case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Tl:case Al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xf:case vf:return Math.max(n,16)*Math.max(t,8)/4;case gf:case _f:return Math.max(n,8)*Math.max(t,8)/2;case Mf:case yf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ef:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case wf:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Tf:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Af:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Rf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Cf:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Pf:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Lf:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case If:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Df:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Uf:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Nf:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ff:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case zf:case Of:case Bf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case kf:case Hf:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Vf:case Gf:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T_(n){switch(n){case $i:case v1:return{byteLength:1,components:1};case Ka:case M1:case bc:return{byteLength:2,components:1};case _u:case vu:return{byteLength:2,components:4};case Dr:case xu:case Xi:return{byteLength:4,components:1};case y1:case S1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mu);function J1(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function A_(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){const m=f[d],x=f[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){const x=f[u];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var R_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,C_=`#ifdef USE_ALPHAHASH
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
#endif`,P_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U_=`#ifdef USE_AOMAP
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
#endif`,N_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F_=`#ifdef USE_BATCHING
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
#endif`,z_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H_=`#ifdef USE_IRIDESCENCE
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
#endif`,V_=`#ifdef USE_BUMPMAP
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
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Z_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,j_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,K_=`#define PI 3.141592653589793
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
} // validated`,J_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Q_=`vec3 transformedNormal = objectNormal;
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
#endif`,t3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s3="gl_FragColor = linearToOutputTexel( gl_FragColor );",r3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o3=`#ifdef USE_ENVMAP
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
#endif`,a3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,c3=`#ifdef USE_ENVMAP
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
#endif`,l3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h3=`#ifdef USE_ENVMAP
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
#endif`,f3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m3=`#ifdef USE_GRADIENTMAP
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
}`,g3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v3=`uniform bool receiveShadow;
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
#endif`,M3=`#ifdef USE_ENVMAP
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
#endif`,y3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w3=`PhysicalMaterial material;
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
#endif`,T3=`struct PhysicalMaterial {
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
}`,A3=`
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
#endif`,R3=`#if defined( RE_IndirectDiffuse )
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
#endif`,C3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z3=`#if defined( USE_POINTS_UV )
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
#endif`,O3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G3=`#ifdef USE_MORPHTARGETS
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
#endif`,W3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,j3=`#ifdef USE_NORMALMAP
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
#endif`,K3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ev=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ov=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,av=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uv=`float getShadowMask() {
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
}`,dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pv=`#ifdef USE_SKINNING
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
#endif`,mv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_v=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yv=`#ifdef USE_TRANSMISSION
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
#endif`,Sv=`#ifdef USE_TRANSMISSION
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rv=`uniform sampler2D t2D;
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`#include <common>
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
}`,Uv=`#if DEPTH_PACKING == 3200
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
}`,Nv=`#define DISTANCE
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
}`,Fv=`#define DISTANCE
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ov=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bv=`uniform float scale;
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
}`,kv=`uniform vec3 diffuse;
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
}`,Hv=`#include <common>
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Gv=`#define LAMBERT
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
}`,Wv=`#define LAMBERT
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
}`,Xv=`#define MATCAP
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
}`,qv=`#define MATCAP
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
}`,Yv=`#define NORMAL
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
}`,Zv=`#define NORMAL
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
}`,$v=`#define PHONG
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
}`,jv=`#define PHONG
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
}`,Kv=`#define STANDARD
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
}`,Jv=`#define STANDARD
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
}`,Qv=`#define TOON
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
}`,tM=`#define TOON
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
}`,eM=`uniform float size;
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
}`,nM=`uniform vec3 diffuse;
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
}`,iM=`#include <common>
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
}`,sM=`uniform vec3 color;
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
}`,rM=`uniform float rotation;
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
}`,oM=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:R_,alphahash_pars_fragment:C_,alphamap_fragment:P_,alphamap_pars_fragment:L_,alphatest_fragment:I_,alphatest_pars_fragment:D_,aomap_fragment:U_,aomap_pars_fragment:N_,batching_pars_vertex:F_,batching_vertex:z_,begin_vertex:O_,beginnormal_vertex:B_,bsdfs:k_,iridescence_fragment:H_,bumpmap_pars_fragment:V_,clipping_planes_fragment:G_,clipping_planes_pars_fragment:W_,clipping_planes_pars_vertex:X_,clipping_planes_vertex:q_,color_fragment:Y_,color_pars_fragment:Z_,color_pars_vertex:$_,color_vertex:j_,common:K_,cube_uv_reflection_fragment:J_,defaultnormal_vertex:Q_,displacementmap_pars_vertex:t3,displacementmap_vertex:e3,emissivemap_fragment:n3,emissivemap_pars_fragment:i3,colorspace_fragment:s3,colorspace_pars_fragment:r3,envmap_fragment:o3,envmap_common_pars_fragment:a3,envmap_pars_fragment:c3,envmap_pars_vertex:l3,envmap_physical_pars_fragment:M3,envmap_vertex:h3,fog_vertex:f3,fog_pars_vertex:u3,fog_fragment:d3,fog_pars_fragment:p3,gradientmap_pars_fragment:m3,lightmap_pars_fragment:g3,lights_lambert_fragment:x3,lights_lambert_pars_fragment:_3,lights_pars_begin:v3,lights_toon_fragment:y3,lights_toon_pars_fragment:S3,lights_phong_fragment:b3,lights_phong_pars_fragment:E3,lights_physical_fragment:w3,lights_physical_pars_fragment:T3,lights_fragment_begin:A3,lights_fragment_maps:R3,lights_fragment_end:C3,logdepthbuf_fragment:P3,logdepthbuf_pars_fragment:L3,logdepthbuf_pars_vertex:I3,logdepthbuf_vertex:D3,map_fragment:U3,map_pars_fragment:N3,map_particle_fragment:F3,map_particle_pars_fragment:z3,metalnessmap_fragment:O3,metalnessmap_pars_fragment:B3,morphinstance_vertex:k3,morphcolor_vertex:H3,morphnormal_vertex:V3,morphtarget_pars_vertex:G3,morphtarget_vertex:W3,normal_fragment_begin:X3,normal_fragment_maps:q3,normal_pars_fragment:Y3,normal_pars_vertex:Z3,normal_vertex:$3,normalmap_pars_fragment:j3,clearcoat_normal_fragment_begin:K3,clearcoat_normal_fragment_maps:J3,clearcoat_pars_fragment:Q3,iridescence_pars_fragment:tv,opaque_fragment:ev,packing:nv,premultiplied_alpha_fragment:iv,project_vertex:sv,dithering_fragment:rv,dithering_pars_fragment:ov,roughnessmap_fragment:av,roughnessmap_pars_fragment:cv,shadowmap_pars_fragment:lv,shadowmap_pars_vertex:hv,shadowmap_vertex:fv,shadowmask_pars_fragment:uv,skinbase_vertex:dv,skinning_pars_vertex:pv,skinning_vertex:mv,skinnormal_vertex:gv,specularmap_fragment:xv,specularmap_pars_fragment:_v,tonemapping_fragment:vv,tonemapping_pars_fragment:Mv,transmission_fragment:yv,transmission_pars_fragment:Sv,uv_pars_fragment:bv,uv_pars_vertex:Ev,uv_vertex:wv,worldpos_vertex:Tv,background_vert:Av,background_frag:Rv,backgroundCube_vert:Cv,backgroundCube_frag:Pv,cube_vert:Lv,cube_frag:Iv,depth_vert:Dv,depth_frag:Uv,distanceRGBA_vert:Nv,distanceRGBA_frag:Fv,equirect_vert:zv,equirect_frag:Ov,linedashed_vert:Bv,linedashed_frag:kv,meshbasic_vert:Hv,meshbasic_frag:Vv,meshlambert_vert:Gv,meshlambert_frag:Wv,meshmatcap_vert:Xv,meshmatcap_frag:qv,meshnormal_vert:Yv,meshnormal_frag:Zv,meshphong_vert:$v,meshphong_frag:jv,meshphysical_vert:Kv,meshphysical_frag:Jv,meshtoon_vert:Qv,meshtoon_frag:tM,points_vert:eM,points_frag:nM,shadow_vert:iM,shadow_frag:sM,sprite_vert:rM,sprite_frag:oM},Et={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Wi={basic:{uniforms:Nn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Nn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Nn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Nn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Nn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Nn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Nn([Et.points,Et.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Nn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Nn([Et.common,Et.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Nn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Nn([Et.sprite,Et.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:Nn([Et.common,Et.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:Nn([Et.lights,Et.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Wi.physical={uniforms:Nn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const dl={r:0,b:0,g:0},ur=new Ii,aM=new me;function cM(n,t,e,i,s,r,o){const a=new Ht(0);let c=r===!0?0:1,l,h,f=null,d=0,u=null;function m(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1;const M=m(v);M===null?g(a,c):M&&M.isColor&&(g(M,1),_=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(v,_){const M=m(_);M&&(M.isCubeTexture||M.mapping===Mh)?(h===void 0&&(h=new fe(new ts(1,1,1),new Es({name:"BackgroundCubeMaterial",uniforms:Go(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ur.copy(_.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(aM.makeRotationFromEuler(ur)),h.material.toneMapped=Me.getTransfer(M.colorSpace)!==Le,(f!==M||d!==M.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=M,d=M.version,u=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new fe(new Kn(2,2),new Es({name:"BackgroundMaterial",uniforms:Go(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Me.getTransfer(M.colorSpace)!==Le,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=M,d=M.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,_){v.getRGB(dl,D1(n)),i.buffers.color.setClear(dl.r,dl.g,dl.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,g(a,c)},render:x,addToRenderList:p,dispose:y}}function lM(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(S,P,N,O,B){let F=!1;const G=f(O,N,P);r!==G&&(r=G,l(r.object)),F=u(S,O,N,B),F&&m(S,O,N,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(S,P,N,O),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,P,N){const O=N.wireframe===!0;let B=i[S.id];B===void 0&&(B={},i[S.id]=B);let F=B[P.id];F===void 0&&(F={},B[P.id]=F);let G=F[O];return G===void 0&&(G=d(c()),F[O]=G),G}function d(S){const P=[],N=[],O=[];for(let B=0;B<e;B++)P[B]=0,N[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:O,object:S,attributes:{},index:null}}function u(S,P,N,O){const B=r.attributes,F=P.attributes;let G=0;const q=N.getAttributes();for(const W in q)if(q[W].location>=0){const gt=B[W];let Rt=F[W];if(Rt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Rt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Rt=S.instanceColor)),gt===void 0||gt.attribute!==Rt||Rt&&gt.data!==Rt.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function m(S,P,N,O){const B={},F=P.attributes;let G=0;const q=N.getAttributes();for(const W in q)if(q[W].location>=0){let gt=F[W];gt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(gt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(gt=S.instanceColor));const Rt={};Rt.attribute=gt,gt&&gt.data&&(Rt.data=gt.data),B[W]=Rt,G++}r.attributes=B,r.attributesNum=G,r.index=O}function x(){const S=r.newAttributes;for(let P=0,N=S.length;P<N;P++)S[P]=0}function p(S){g(S,0)}function g(S,P){const N=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;N[S]=1,O[S]===0&&(n.enableVertexAttribArray(S),O[S]=1),B[S]!==P&&(n.vertexAttribDivisor(S,P),B[S]=P)}function y(){const S=r.newAttributes,P=r.enabledAttributes;for(let N=0,O=P.length;N<O;N++)P[N]!==S[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function v(S,P,N,O,B,F,G){G===!0?n.vertexAttribIPointer(S,P,N,B,F):n.vertexAttribPointer(S,P,N,O,B,F)}function _(S,P,N,O){x();const B=O.attributes,F=N.getAttributes(),G=P.defaultAttributeValues;for(const q in F){const W=F[q];if(W.location>=0){let ct=B[q];if(ct===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(ct=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(ct=S.instanceColor)),ct!==void 0){const gt=ct.normalized,Rt=ct.itemSize,Qt=t.get(ct);if(Qt===void 0)continue;const le=Qt.buffer,we=Qt.type,ge=Qt.bytesPerElement,K=we===n.INT||we===n.UNSIGNED_INT||ct.gpuType===xu;if(ct.isInterleavedBufferAttribute){const ot=ct.data,It=ot.stride,Gt=ct.offset;if(ot.isInstancedInterleavedBuffer){for(let Ft=0;Ft<W.locationSize;Ft++)g(W.location+Ft,ot.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ft=0;Ft<W.locationSize;Ft++)p(W.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,le);for(let Ft=0;Ft<W.locationSize;Ft++)v(W.location+Ft,Rt/W.locationSize,we,gt,It*ge,(Gt+Rt/W.locationSize*Ft)*ge,K)}else{if(ct.isInstancedBufferAttribute){for(let ot=0;ot<W.locationSize;ot++)g(W.location+ot,ct.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ot=0;ot<W.locationSize;ot++)p(W.location+ot);n.bindBuffer(n.ARRAY_BUFFER,le);for(let ot=0;ot<W.locationSize;ot++)v(W.location+ot,Rt/W.locationSize,we,gt,Rt*ge,Rt/W.locationSize*ot*ge,K)}}else if(G!==void 0){const gt=G[q];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(W.location,gt);break;case 3:n.vertexAttrib3fv(W.location,gt);break;case 4:n.vertexAttrib4fv(W.location,gt);break;default:n.vertexAttrib1fv(W.location,gt)}}}}y()}function M(){C();for(const S in i){const P=i[S];for(const N in P){const O=P[N];for(const B in O)h(O[B].object),delete O[B];delete P[N]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const N in P){const O=P[N];for(const B in O)h(O[B].object),delete O[B];delete P[N]}delete i[S.id]}function A(S){for(const P in i){const N=i[P];if(N[S.id]===void 0)continue;const O=N[S.id];for(const B in O)h(O[B].object),delete O[B];delete N[S.id]}}function C(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function hM(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];e.update(u,i,1)}function c(l,h,f,d){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*d[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function fM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Ri&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===bc&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==$i&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Xi&&!C)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:M,maxSamples:T}}function uM(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new xr,a=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){const m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=n.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{const y=r?0:i,v=y*4;let _=g.clippingState||null;c.value=_,_=h(m,d,v,u);for(let M=0;M!==v;++M)_[M]=e[M];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,m){const x=f!==null?f.length:0;let p=null;if(x!==0){if(p=c.value,m!==!0||p===null){const g=u+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let v=0,_=u;v!==x;++v,_+=4)o.copy(f[v]).applyMatrix4(y,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function dM(n){let t=new WeakMap;function e(o,a){return a===zl?o.mapping=ko:a===pf&&(o.mapping=Ho),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===zl||a===pf)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Cx(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Eo=4,_p=[.125,.215,.35,.446,.526,.582],yr=20,b0=new Cc,vp=new Ht;let E0=null,w0=0,T0=0,A0=!1;const _r=(1+Math.sqrt(5))/2,go=1/_r,Mp=[new I(-_r,go,0),new I(_r,go,0),new I(-go,0,_r),new I(go,0,_r),new I(0,_r,-go),new I(0,_r,go),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],pM=new I;class yp{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=pM}=r;E0=this._renderer.getRenderTarget(),w0=this._renderer.getActiveCubeFace(),T0=this._renderer.getActiveMipmapLevel(),A0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(E0,w0,T0),this._renderer.xr.enabled=A0,t.scissorTest=!1,pl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ko||t.mapping===Ho?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),E0=this._renderer.getRenderTarget(),w0=this._renderer.getActiveCubeFace(),T0=this._renderer.getActiveMipmapLevel(),A0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:bc,format:Ri,colorSpace:Vo,depthBuffer:!1},s=Sp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sp(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mM(r)),this._blurMaterial=gM(r,t,e)}return s}_compileMaterial(t){const e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,b0)}_sceneToCubeUV(t,e,i,s,r){const c=new Xn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(vp),f.toneMapping=Ws,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const x=new xn({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1}),p=new fe(new ts,x);let g=!1;const y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,g=!0):(x.color.copy(vp),g=!0);for(let v=0;v<6;v++){const _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));const M=this._cubeSize;pl(s,_*M,v>2?M:0,M,M),f.setRenderTarget(s),g&&f.render(p,c),f.render(t,c)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=y}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===ko||t.mapping===Ho;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ep()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bp());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;pl(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,b0)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mp[(s-r-1)%Mp.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new fe(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*yr-1),x=r/m,p=isFinite(r)?1+Math.floor(h*x):yr;p>yr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${yr}`);const g=[];let y=0;for(let A=0;A<yr;++A){const C=A/x,b=Math.exp(-C*C/2);g.push(b),A===0?y+=b:A<p&&(y+=2*b)}for(let A=0;A<g.length;A++)g[A]=g[A]/y;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-i;const _=this._sizeLods[s],M=3*_*(s>v-Eo?s-v+Eo:0),T=4*(this._cubeSize-_);pl(e,M,T,3*_,2*_),c.setRenderTarget(e),c.render(f,b0)}}function mM(n){const t=[],e=[],i=[];let s=n;const r=n-Eo+1+_p.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Eo?c=_p[o-n+Eo-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,x=3,p=2,g=1,y=new Float32Array(x*m*u),v=new Float32Array(p*m*u),_=new Float32Array(g*m*u);for(let T=0;T<u;T++){const A=T%3*2/3-1,C=T>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(b,x*m*T),v.set(d,p*m*T);const S=[T,T,T,T,T,T];_.set(S,g*m*T)}const M=new on;M.setAttribute("position",new Cn(y,x)),M.setAttribute("uv",new Cn(v,p)),M.setAttribute("faceIndex",new Cn(_,g)),t.push(M),s>Eo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Sp(n,t,e){const i=new bs(n,t,e);return i.texture.mapping=Mh,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function pl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function gM(n,t,e){const i=new Float32Array(yr),s=new I(0,1,0);return new Es({name:"SphericalGaussianBlur",defines:{n:yr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zu(),fragmentShader:`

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
		`,blending:Gs,depthTest:!1,depthWrite:!1})}function bp(){return new Es({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zu(),fragmentShader:`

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
		`,blending:Gs,depthTest:!1,depthWrite:!1})}function Ep(){return new Es({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gs,depthTest:!1,depthWrite:!1})}function zu(){return`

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
	`}function xM(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===zl||c===pf,h=c===ko||c===Ho;if(l||h){let f=t.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new yp(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new yp(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function _M(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&ic("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function vM(n,t,e,i){const s={},r=new WeakMap;function o(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];const u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){const d=f.attributes;for(const u in d)t.update(d[u],n.ARRAY_BUFFER)}function l(f){const d=[],u=f.index,m=f.attributes.position;let x=0;if(u!==null){const y=u.array;x=u.version;for(let v=0,_=y.length;v<_;v+=3){const M=y[v+0],T=y[v+1],A=y[v+2];d.push(M,T,T,A,A,M)}}else if(m!==void 0){const y=m.array;x=m.version;for(let v=0,_=y.length/3-1;v<_;v+=3){const M=v+0,T=v+1,A=v+2;d.push(M,T,T,A,A,M)}}else return;const p=new(A1(d)?I1:L1)(d,1);p.version=x;const g=r.get(f);g&&t.remove(g),r.set(f,p)}function h(f){const d=r.get(f);if(d){const u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function MM(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*o),e.update(u,i,1)}function l(d,u,m){m!==0&&(n.drawElementsInstanced(i,u,r,d*o,m),e.update(u,i,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,m);let p=0;for(let g=0;g<m;g++)p+=u[g];e.update(p,i,1)}function f(d,u,m,x){if(m===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d.length;g++)l(d[g]/o,u[g],x[g]);else{p.multiDrawElementsInstancedWEBGL(i,u,0,r,d,0,x,0,m);let g=0;for(let y=0;y<m;y++)g+=u[y]*x[y];e.update(g,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function yM(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function SM(n,t,e){const i=new WeakMap,s=new Ae;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let S=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var u=S;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;m===!0&&(_=1),x===!0&&(_=2),p===!0&&(_=3);let M=a.attributes.position.count*_,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const A=new Float32Array(M*T*4*f),C=new R1(A,M,T,f);C.type=Xi,C.needsUpdate=!0;const b=_*4;for(let P=0;P<f;P++){const N=g[P],O=y[P],B=v[P],F=M*T*4*P;for(let G=0;G<N.count;G++){const q=G*b;m===!0&&(s.fromBufferAttribute(N,G),A[F+q+0]=s.x,A[F+q+1]=s.y,A[F+q+2]=s.z,A[F+q+3]=0),x===!0&&(s.fromBufferAttribute(O,G),A[F+q+4]=s.x,A[F+q+5]=s.y,A[F+q+6]=s.z,A[F+q+7]=0),p===!0&&(s.fromBufferAttribute(B,G),A[F+q+8]=s.x,A[F+q+9]=s.y,A[F+q+10]=s.z,A[F+q+11]=B.itemSize===4?s.w:1)}}d={count:f,texture:C,size:new at(M,T)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let p=0;p<l.length;p++)m+=l[p];const x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function bM(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Q1=new bn,wp=new B1(1,1),tm=new R1,em=new ux,nm=new N1,Tp=[],Ap=[],Rp=new Float32Array(16),Cp=new Float32Array(9),Pp=new Float32Array(4);function ta(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Tp[s];if(r===void 0&&(r=new Float32Array(s),Tp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function gn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Th(n,t){let e=Ap[t];e===void 0&&(e=new Int32Array(t),Ap[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function EM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function wM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2fv(this.addr,t),gn(e,t)}}function TM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;n.uniform3fv(this.addr,t),gn(e,t)}}function AM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4fv(this.addr,t),gn(e,t)}}function RM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;Pp.set(i),n.uniformMatrix2fv(this.addr,!1,Pp),gn(e,i)}}function CM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;Cp.set(i),n.uniformMatrix3fv(this.addr,!1,Cp),gn(e,i)}}function PM(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;Rp.set(i),n.uniformMatrix4fv(this.addr,!1,Rp),gn(e,i)}}function LM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function IM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2iv(this.addr,t),gn(e,t)}}function DM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3iv(this.addr,t),gn(e,t)}}function UM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4iv(this.addr,t),gn(e,t)}}function NM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function FM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2uiv(this.addr,t),gn(e,t)}}function zM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3uiv(this.addr,t),gn(e,t)}}function OM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4uiv(this.addr,t),gn(e,t)}}function BM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(wp.compareFunction=T1,r=wp):r=Q1,e.setTexture2D(t||r,s)}function kM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||em,s)}function HM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||nm,s)}function VM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||tm,s)}function GM(n){switch(n){case 5126:return EM;case 35664:return wM;case 35665:return TM;case 35666:return AM;case 35674:return RM;case 35675:return CM;case 35676:return PM;case 5124:case 35670:return LM;case 35667:case 35671:return IM;case 35668:case 35672:return DM;case 35669:case 35673:return UM;case 5125:return NM;case 36294:return FM;case 36295:return zM;case 36296:return OM;case 35678:case 36198:case 36298:case 36306:case 35682:return BM;case 35679:case 36299:case 36307:return kM;case 35680:case 36300:case 36308:case 36293:return HM;case 36289:case 36303:case 36311:case 36292:return VM}}function WM(n,t){n.uniform1fv(this.addr,t)}function XM(n,t){const e=ta(t,this.size,2);n.uniform2fv(this.addr,e)}function qM(n,t){const e=ta(t,this.size,3);n.uniform3fv(this.addr,e)}function YM(n,t){const e=ta(t,this.size,4);n.uniform4fv(this.addr,e)}function ZM(n,t){const e=ta(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function $M(n,t){const e=ta(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function jM(n,t){const e=ta(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function KM(n,t){n.uniform1iv(this.addr,t)}function JM(n,t){n.uniform2iv(this.addr,t)}function QM(n,t){n.uniform3iv(this.addr,t)}function ty(n,t){n.uniform4iv(this.addr,t)}function ey(n,t){n.uniform1uiv(this.addr,t)}function ny(n,t){n.uniform2uiv(this.addr,t)}function iy(n,t){n.uniform3uiv(this.addr,t)}function sy(n,t){n.uniform4uiv(this.addr,t)}function ry(n,t,e){const i=this.cache,s=t.length,r=Th(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Q1,r[o])}function oy(n,t,e){const i=this.cache,s=t.length,r=Th(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||em,r[o])}function ay(n,t,e){const i=this.cache,s=t.length,r=Th(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||nm,r[o])}function cy(n,t,e){const i=this.cache,s=t.length,r=Th(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tm,r[o])}function ly(n){switch(n){case 5126:return WM;case 35664:return XM;case 35665:return qM;case 35666:return YM;case 35674:return ZM;case 35675:return $M;case 35676:return jM;case 5124:case 35670:return KM;case 35667:case 35671:return JM;case 35668:case 35672:return QM;case 35669:case 35673:return ty;case 5125:return ey;case 36294:return ny;case 36295:return iy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return cy}}class hy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=GM(e.type)}}class fy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ly(e.type)}}class uy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const R0=/(\w+)(\])?(\[|\.)?/g;function Lp(n,t){n.seq.push(t),n.map[t.id]=t}function dy(n,t,e){const i=n.name,s=i.length;for(R0.lastIndex=0;;){const r=R0.exec(i),o=R0.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Lp(e,l===void 0?new hy(a,n,t):new fy(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new uy(a),Lp(e,f)),e=f}}}class Rl{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);dy(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Ip(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const py=37297;let my=0;function gy(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Dp=new oe;function xy(n){Me._getMatrix(Dp,Me.workingColorSpace,n);const t=`mat3( ${Dp.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(n)){case Ol:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Up(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+gy(n.getShaderSource(t),a)}else return r}function _y(n,t){const e=xy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function vy(n,t){let e;switch(t){case Eg:e="Linear";break;case wg:e="Reinhard";break;case Tg:e="Cineon";break;case Ag:e="ACESFilmic";break;case Cg:e="AgX";break;case Pg:e="Neutral";break;case Rg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ml=new I;function My(){Me.getLuminanceCoefficients(ml);const n=ml.x.toFixed(4),t=ml.y.toFixed(4),e=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function Sy(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function by(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Aa(n){return n!==""}function Np(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zf(n){return n.replace(Ey,Ty)}const wy=new Map;function Ty(n,t){let e=ae[t];if(e===void 0){const i=wy.get(t);if(i!==void 0)e=ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Zf(e)}const Ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zp(n){return n.replace(Ay,Ry)}function Ry(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Op(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Cy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===g1?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===x1?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===cs&&(t="SHADOWMAP_TYPE_VSM"),t}function Py(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ko:case Ho:t="ENVMAP_TYPE_CUBE";break;case Mh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ly(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ho&&(t="ENVMAP_MODE_REFRACTION"),t}function Iy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case gu:t="ENVMAP_BLENDING_MULTIPLY";break;case Sg:t="ENVMAP_BLENDING_MIX";break;case bg:t="ENVMAP_BLENDING_ADD";break}return t}function Dy(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Uy(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Cy(e),l=Py(e),h=Ly(e),f=Iy(e),d=Dy(e),u=yy(e),m=Sy(r),x=s.createProgram();let p,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Aa).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Aa).join(`
`),g.length>0&&(g+=`
`)):(p=[Op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),g=[Op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ws?"#define TONE_MAPPING":"",e.toneMapping!==Ws?ae.tonemapping_pars_fragment:"",e.toneMapping!==Ws?vy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,_y("linearToOutputTexel",e.outputColorSpace),My(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),o=Zf(o),o=Np(o,e),o=Fp(o,e),a=Zf(a),a=Np(a,e),a=Fp(a,e),o=zp(o),a=zp(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=y+p+o,_=y+g+a,M=Ip(s,s.VERTEX_SHADER,v),T=Ip(s,s.FRAGMENT_SHADER,_);s.attachShader(x,M),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(M)||"",B=s.getShaderInfoLog(T)||"",F=N.trim(),G=O.trim(),q=B.trim();let W=!0,ct=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,T);else{const gt=Up(s,M,"vertex"),Rt=Up(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+gt+`
`+Rt)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(G===""||q==="")&&(ct=!1);ct&&(P.diagnostics={runnable:W,programLog:F,vertexShader:{log:G,prefix:p},fragmentShader:{log:q,prefix:g}})}s.deleteShader(M),s.deleteShader(T),C=new Rl(s,x),b=by(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,py)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=my++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=T,this}let Ny=0;class Fy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new zy(t),e.set(t,i)),i}}class zy{constructor(t){this.id=Ny++,this.code=t,this.usedTimes=0}}function Oy(n,t,e,i,s,r,o){const a=new Tu,c=new Fy,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let u=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,S,P,N,O){const B=N.fog,F=O.geometry,G=b.isMeshStandardMaterial?N.environment:null,q=(b.isMeshStandardMaterial?e:t).get(b.envMap||G),W=q&&q.mapping===Mh?q.image.height:null,ct=m[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));const gt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Rt=gt!==void 0?gt.length:0;let Qt=0;F.morphAttributes.position!==void 0&&(Qt=1),F.morphAttributes.normal!==void 0&&(Qt=2),F.morphAttributes.color!==void 0&&(Qt=3);let le,we,ge,K;if(ct){const Ee=Wi[ct];le=Ee.vertexShader,we=Ee.fragmentShader}else le=b.vertexShader,we=b.fragmentShader,c.update(b),ge=c.getVertexShaderID(b),K=c.getFragmentShaderID(b);const ot=n.getRenderTarget(),It=n.state.buffers.depth.getReversed(),Gt=O.isInstancedMesh===!0,Ft=O.isBatchedMesh===!0,ue=!!b.map,Oe=!!b.matcap,U=!!q,rt=!!b.aoMap,tt=!!b.lightMap,Q=!!b.bumpMap,J=!!b.normalMap,xt=!!b.displacementMap,lt=!!b.emissiveMap,_t=!!b.metalnessMap,ne=!!b.roughnessMap,Jt=b.anisotropy>0,L=b.clearcoat>0,w=b.dispersion>0,V=b.iridescence>0,$=b.sheen>0,st=b.transmission>0,j=Jt&&!!b.anisotropyMap,kt=L&&!!b.clearcoatMap,pt=L&&!!b.clearcoatNormalMap,zt=L&&!!b.clearcoatRoughnessMap,Ot=V&&!!b.iridescenceMap,ht=V&&!!b.iridescenceThicknessMap,Ct=$&&!!b.sheenColorMap,jt=$&&!!b.sheenRoughnessMap,Vt=!!b.specularMap,Tt=!!b.specularColorMap,re=!!b.specularIntensityMap,z=st&&!!b.transmissionMap,dt=st&&!!b.thicknessMap,vt=!!b.gradientMap,Dt=!!b.alphaMap,ft=b.alphaTest>0,et=!!b.alphaHash,Bt=!!b.extensions;let ie=Ws;b.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ie=n.toneMapping);const Be={shaderID:ct,shaderType:b.type,shaderName:b.name,vertexShader:le,fragmentShader:we,defines:b.defines,customVertexShaderID:ge,customFragmentShaderID:K,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Ft,batchingColor:Ft&&O._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&O.instanceColor!==null,instancingMorph:Gt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?n.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Vo,alphaToCoverage:!!b.alphaToCoverage,map:ue,matcap:Oe,envMap:U,envMapMode:U&&q.mapping,envMapCubeUVHeight:W,aoMap:rt,lightMap:tt,bumpMap:Q,normalMap:J,displacementMap:d&&xt,emissiveMap:lt,normalMapObjectSpace:J&&b.normalMapType===Ng,normalMapTangentSpace:J&&b.normalMapType===bu,metalnessMap:_t,roughnessMap:ne,anisotropy:Jt,anisotropyMap:j,clearcoat:L,clearcoatMap:kt,clearcoatNormalMap:pt,clearcoatRoughnessMap:zt,dispersion:w,iridescence:V,iridescenceMap:Ot,iridescenceThicknessMap:ht,sheen:$,sheenColorMap:Ct,sheenRoughnessMap:jt,specularMap:Vt,specularColorMap:Tt,specularIntensityMap:re,transmission:st,transmissionMap:z,thicknessMap:dt,gradientMap:vt,opaque:b.transparent===!1&&b.blending===Ro&&b.alphaToCoverage===!1,alphaMap:Dt,alphaTest:ft,alphaHash:et,combine:b.combine,mapUv:ue&&x(b.map.channel),aoMapUv:rt&&x(b.aoMap.channel),lightMapUv:tt&&x(b.lightMap.channel),bumpMapUv:Q&&x(b.bumpMap.channel),normalMapUv:J&&x(b.normalMap.channel),displacementMapUv:xt&&x(b.displacementMap.channel),emissiveMapUv:lt&&x(b.emissiveMap.channel),metalnessMapUv:_t&&x(b.metalnessMap.channel),roughnessMapUv:ne&&x(b.roughnessMap.channel),anisotropyMapUv:j&&x(b.anisotropyMap.channel),clearcoatMapUv:kt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:pt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:jt&&x(b.sheenRoughnessMap.channel),specularMapUv:Vt&&x(b.specularMap.channel),specularColorMapUv:Tt&&x(b.specularColorMap.channel),specularIntensityMapUv:re&&x(b.specularIntensityMap.channel),transmissionMapUv:z&&x(b.transmissionMap.channel),thicknessMapUv:dt&&x(b.thicknessMap.channel),alphaMapUv:Dt&&x(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(J||Jt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!F.attributes.uv&&(ue||Dt),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:It,skinning:O.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:Qt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:ue&&b.map.isVideoTexture===!0&&Me.getTransfer(b.map.colorSpace)===Le,decodeVideoTextureEmissive:lt&&b.emissiveMap.isVideoTexture===!0&&Me.getTransfer(b.emissiveMap.colorSpace)===Le,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===An,flipSided:b.side===$n,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Bt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&b.extensions.multiDraw===!0||Ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function g(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)S.push(P),S.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(y(S,b),v(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function v(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){const S=m[b.type];let P;if(S){const N=Wi[S];P=wx.clone(N.uniforms)}else P=b.uniforms;return P}function M(b,S){let P;for(let N=0,O=h.length;N<O;N++){const B=h[N];if(B.cacheKey===S){P=B,++P.usedTimes;break}}return P===void 0&&(P=new Uy(n,S,b,r),h.push(P)),P}function T(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:_,acquireProgram:M,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:C}}function By(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ky(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Bp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function kp(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,d,u,m,x,p){let g=n[t];return g===void 0?(g={id:f.id,object:f,geometry:d,material:u,groupOrder:m,renderOrder:f.renderOrder,z:x,group:p},n[t]=g):(g.id=f.id,g.object=f,g.geometry=d,g.material=u,g.groupOrder=m,g.renderOrder=f.renderOrder,g.z=x,g.group=p),t++,g}function a(f,d,u,m,x,p){const g=o(f,d,u,m,x,p);u.transmission>0?i.push(g):u.transparent===!0?s.push(g):e.push(g)}function c(f,d,u,m,x,p){const g=o(f,d,u,m,x,p);u.transmission>0?i.unshift(g):u.transparent===!0?s.unshift(g):e.unshift(g)}function l(f,d){e.length>1&&e.sort(f||ky),i.length>1&&i.sort(d||Bp),s.length>1&&s.sort(d||Bp)}function h(){for(let f=t,d=n.length;f<d;f++){const u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Hy(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new kp,n.set(i,[o])):s>=r.length?(o=new kp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Vy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Ht};break;case"SpotLight":e={position:new I,direction:new I,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function Gy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Wy=0;function Xy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function qy(n){const t=new Vy,e=Gy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);const s=new I,r=new me,o=new me;function a(l){let h=0,f=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let u=0,m=0,x=0,p=0,g=0,y=0,v=0,_=0,M=0,T=0,A=0;l.sort(Xy);for(let b=0,S=l.length;b<S;b++){const P=l[b],N=P.color,O=P.intensity,B=P.distance,F=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*O,f+=N.g*O,d+=N.b*O;else if(P.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(P.sh.coefficients[G],O);A++}else if(P.isDirectionalLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const q=P.shadow,W=e.get(P);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,i.directionalShadow[u]=W,i.directionalShadowMap[u]=F,i.directionalShadowMatrix[u]=P.shadow.matrix,y++}i.directional[u]=G,u++}else if(P.isSpotLight){const G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(N).multiplyScalar(O),G.distance=B,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[x]=G;const q=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,q.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[x]=q.matrix,P.castShadow){const W=e.get(P);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=F,_++}x++}else if(P.isRectAreaLight){const G=t.get(P);G.color.copy(N).multiplyScalar(O),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[p]=G,p++}else if(P.isPointLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const q=P.shadow,W=e.get(P);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,W.shadowCameraNear=q.camera.near,W.shadowCameraFar=q.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=P.shadow.matrix,v++}i.point[m]=G,m++}else if(P.isHemisphereLight){const G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(O),G.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[g]=G,g++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==u||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==p||C.hemiLength!==g||C.numDirectionalShadows!==y||C.numPointShadows!==v||C.numSpotShadows!==_||C.numSpotMaps!==M||C.numLightProbes!==A)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=p,i.point.length=m,i.hemi.length=g,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+M-T,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,C.directionalLength=u,C.pointLength=m,C.spotLength=x,C.rectAreaLength=p,C.hemiLength=g,C.numDirectionalShadows=y,C.numPointShadows=v,C.numSpotShadows=_,C.numSpotMaps=M,C.numLightProbes=A,i.version=Wy++)}function c(l,h){let f=0,d=0,u=0,m=0,x=0;const p=h.matrixWorldInverse;for(let g=0,y=l.length;g<y;g++){const v=l[g];if(v.isDirectionalLight){const _=i.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(v.isSpotLight){const _=i.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(v.isRectAreaLight){const _=i.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){const _=i.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:i}}function Hp(n){const t=new qy(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Yy(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Hp(n),t.set(s,[a])):r>=o.length?(a=new Hp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const Zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$y=`uniform sampler2D shadow_pass;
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
}`;function jy(n,t,e){let i=new Sh;const s=new at,r=new at,o=new Ae,a=new g_({depthPacking:Ug}),c=new x_,l={},h=e.maxTextureSize,f={[Ss]:$n,[$n]:Ss,[An]:An},d=new Es({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Zy,fragmentShader:$y}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const m=new on;m.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new fe(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=g1;let g=this.type;this.render=function(T,A,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const b=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Gs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const O=g!==cs&&this.type===cs,B=g===cs&&this.type!==cs;for(let F=0,G=T.length;F<G;F++){const q=T[F],W=q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ct=W.getFrameExtents();if(s.multiply(ct),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,W.mapSize.y=r.y)),W.map===null||O===!0||B===!0){const Rt=this.type!==cs?{minFilter:si,magFilter:si}:{};W.map!==null&&W.map.dispose(),W.map=new bs(s.x,s.y,Rt),W.map.texture.name=q.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const gt=W.getViewportCount();for(let Rt=0;Rt<gt;Rt++){const Qt=W.getViewport(Rt);o.set(r.x*Qt.x,r.y*Qt.y,r.x*Qt.z,r.y*Qt.w),N.viewport(o),W.updateMatrices(q,Rt),i=W.getFrustum(),_(A,C,W.camera,q,this.type)}W.isPointLightShadow!==!0&&this.type===cs&&y(W,C),W.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(b,S,P)};function y(T,A){const C=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new bs(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,C,d,x,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,C,u,x,null)}function v(T,A,C,b){let S=null;const P=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)S=P;else if(S=C.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const N=S.uuid,O=A.uuid;let B=l[N];B===void 0&&(B={},l[N]=B);let F=B[O];F===void 0&&(F=S.clone(),B[O]=F,A.addEventListener("dispose",M)),S=F}if(S.visible=A.visible,S.wireframe=A.wireframe,b===cs?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:f[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const N=n.properties.get(S);N.light=C}return S}function _(T,A,C,b,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===cs)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const O=t.update(T),B=T.material;if(Array.isArray(B)){const F=O.groups;for(let G=0,q=F.length;G<q;G++){const W=F[G],ct=B[W.materialIndex];if(ct&&ct.visible){const gt=v(T,ct,b,S);T.onBeforeShadow(n,T,A,C,O,gt,W),n.renderBufferDirect(C,null,O,gt,T,W),T.onAfterShadow(n,T,A,C,O,gt,W)}}}else if(B.visible){const F=v(T,B,b,S);T.onBeforeShadow(n,T,A,C,O,F,null),n.renderBufferDirect(C,null,O,F,T,null),T.onAfterShadow(n,T,A,C,O,F,null)}}const N=T.children;for(let O=0,B=N.length;O<B;O++)_(N[O],A,C,b,S)}function M(T){T.target.removeEventListener("dispose",M);for(const C in l){const b=l[C],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const Ky={[af]:cf,[lf]:uf,[hf]:df,[Bo]:ff,[cf]:af,[uf]:lf,[df]:hf,[ff]:Bo};function Jy(n,t){function e(){let z=!1;const dt=new Ae;let vt=null;const Dt=new Ae(0,0,0,0);return{setMask:function(ft){vt!==ft&&!z&&(n.colorMask(ft,ft,ft,ft),vt=ft)},setLocked:function(ft){z=ft},setClear:function(ft,et,Bt,ie,Be){Be===!0&&(ft*=ie,et*=ie,Bt*=ie),dt.set(ft,et,Bt,ie),Dt.equals(dt)===!1&&(n.clearColor(ft,et,Bt,ie),Dt.copy(dt))},reset:function(){z=!1,vt=null,Dt.set(-1,0,0,0)}}}function i(){let z=!1,dt=!1,vt=null,Dt=null,ft=null;return{setReversed:function(et){if(dt!==et){const Bt=t.get("EXT_clip_control");et?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),dt=et;const ie=ft;ft=null,this.setClear(ie)}},getReversed:function(){return dt},setTest:function(et){et?ot(n.DEPTH_TEST):It(n.DEPTH_TEST)},setMask:function(et){vt!==et&&!z&&(n.depthMask(et),vt=et)},setFunc:function(et){if(dt&&(et=Ky[et]),Dt!==et){switch(et){case af:n.depthFunc(n.NEVER);break;case cf:n.depthFunc(n.ALWAYS);break;case lf:n.depthFunc(n.LESS);break;case Bo:n.depthFunc(n.LEQUAL);break;case hf:n.depthFunc(n.EQUAL);break;case ff:n.depthFunc(n.GEQUAL);break;case uf:n.depthFunc(n.GREATER);break;case df:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Dt=et}},setLocked:function(et){z=et},setClear:function(et){ft!==et&&(dt&&(et=1-et),n.clearDepth(et),ft=et)},reset:function(){z=!1,vt=null,Dt=null,ft=null,dt=!1}}}function s(){let z=!1,dt=null,vt=null,Dt=null,ft=null,et=null,Bt=null,ie=null,Be=null;return{setTest:function(Ee){z||(Ee?ot(n.STENCIL_TEST):It(n.STENCIL_TEST))},setMask:function(Ee){dt!==Ee&&!z&&(n.stencilMask(Ee),dt=Ee)},setFunc:function(Ee,ns,zi){(vt!==Ee||Dt!==ns||ft!==zi)&&(n.stencilFunc(Ee,ns,zi),vt=Ee,Dt=ns,ft=zi)},setOp:function(Ee,ns,zi){(et!==Ee||Bt!==ns||ie!==zi)&&(n.stencilOp(Ee,ns,zi),et=Ee,Bt=ns,ie=zi)},setLocked:function(Ee){z=Ee},setClear:function(Ee){Be!==Ee&&(n.clearStencil(Ee),Be=Ee)},reset:function(){z=!1,dt=null,vt=null,Dt=null,ft=null,et=null,Bt=null,ie=null,Be=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},f={},d=new WeakMap,u=[],m=null,x=!1,p=null,g=null,y=null,v=null,_=null,M=null,T=null,A=new Ht(0,0,0),C=0,b=!1,S=null,P=null,N=null,O=null,B=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,q=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=q>=2);let ct=null,gt={};const Rt=n.getParameter(n.SCISSOR_BOX),Qt=n.getParameter(n.VIEWPORT),le=new Ae().fromArray(Rt),we=new Ae().fromArray(Qt);function ge(z,dt,vt,Dt){const ft=new Uint8Array(4),et=n.createTexture();n.bindTexture(z,et),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<vt;Bt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(dt,0,n.RGBA,1,1,Dt,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(dt+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return et}const K={};K[n.TEXTURE_2D]=ge(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(n.DEPTH_TEST),o.setFunc(Bo),Q(!1),J(Dd),ot(n.CULL_FACE),rt(Gs);function ot(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function It(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function Gt(z,dt){return f[z]!==dt?(n.bindFramebuffer(z,dt),f[z]=dt,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=dt),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=dt),!0):!1}function Ft(z,dt){let vt=u,Dt=!1;if(z){vt=d.get(dt),vt===void 0&&(vt=[],d.set(dt,vt));const ft=z.textures;if(vt.length!==ft.length||vt[0]!==n.COLOR_ATTACHMENT0){for(let et=0,Bt=ft.length;et<Bt;et++)vt[et]=n.COLOR_ATTACHMENT0+et;vt.length=ft.length,Dt=!0}}else vt[0]!==n.BACK&&(vt[0]=n.BACK,Dt=!0);Dt&&n.drawBuffers(vt)}function ue(z){return m!==z?(n.useProgram(z),m=z,!0):!1}const Oe={[Mr]:n.FUNC_ADD,[rg]:n.FUNC_SUBTRACT,[og]:n.FUNC_REVERSE_SUBTRACT};Oe[ag]=n.MIN,Oe[cg]=n.MAX;const U={[lg]:n.ZERO,[hg]:n.ONE,[fg]:n.SRC_COLOR,[rf]:n.SRC_ALPHA,[xg]:n.SRC_ALPHA_SATURATE,[mg]:n.DST_COLOR,[dg]:n.DST_ALPHA,[ug]:n.ONE_MINUS_SRC_COLOR,[of]:n.ONE_MINUS_SRC_ALPHA,[gg]:n.ONE_MINUS_DST_COLOR,[pg]:n.ONE_MINUS_DST_ALPHA,[_g]:n.CONSTANT_COLOR,[vg]:n.ONE_MINUS_CONSTANT_COLOR,[Mg]:n.CONSTANT_ALPHA,[yg]:n.ONE_MINUS_CONSTANT_ALPHA};function rt(z,dt,vt,Dt,ft,et,Bt,ie,Be,Ee){if(z===Gs){x===!0&&(It(n.BLEND),x=!1);return}if(x===!1&&(ot(n.BLEND),x=!0),z!==sg){if(z!==p||Ee!==b){if((g!==Mr||_!==Mr)&&(n.blendEquation(n.FUNC_ADD),g=Mr,_=Mr),Ee)switch(z){case Ro:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sf:n.blendFunc(n.ONE,n.ONE);break;case Ud:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ro:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ud:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,v=null,M=null,T=null,A.set(0,0,0),C=0,p=z,b=Ee}return}ft=ft||dt,et=et||vt,Bt=Bt||Dt,(dt!==g||ft!==_)&&(n.blendEquationSeparate(Oe[dt],Oe[ft]),g=dt,_=ft),(vt!==y||Dt!==v||et!==M||Bt!==T)&&(n.blendFuncSeparate(U[vt],U[Dt],U[et],U[Bt]),y=vt,v=Dt,M=et,T=Bt),(ie.equals(A)===!1||Be!==C)&&(n.blendColor(ie.r,ie.g,ie.b,Be),A.copy(ie),C=Be),p=z,b=!1}function tt(z,dt){z.side===An?It(n.CULL_FACE):ot(n.CULL_FACE);let vt=z.side===$n;dt&&(vt=!vt),Q(vt),z.blending===Ro&&z.transparent===!1?rt(Gs):rt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const Dt=z.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),lt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ot(n.SAMPLE_ALPHA_TO_COVERAGE):It(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(z){S!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),S=z)}function J(z){z!==ng?(ot(n.CULL_FACE),z!==P&&(z===Dd?n.cullFace(n.BACK):z===ig?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):It(n.CULL_FACE),P=z}function xt(z){z!==N&&(G&&n.lineWidth(z),N=z)}function lt(z,dt,vt){z?(ot(n.POLYGON_OFFSET_FILL),(O!==dt||B!==vt)&&(n.polygonOffset(dt,vt),O=dt,B=vt)):It(n.POLYGON_OFFSET_FILL)}function _t(z){z?ot(n.SCISSOR_TEST):It(n.SCISSOR_TEST)}function ne(z){z===void 0&&(z=n.TEXTURE0+F-1),ct!==z&&(n.activeTexture(z),ct=z)}function Jt(z,dt,vt){vt===void 0&&(ct===null?vt=n.TEXTURE0+F-1:vt=ct);let Dt=gt[vt];Dt===void 0&&(Dt={type:void 0,texture:void 0},gt[vt]=Dt),(Dt.type!==z||Dt.texture!==dt)&&(ct!==vt&&(n.activeTexture(vt),ct=vt),n.bindTexture(z,dt||K[z]),Dt.type=z,Dt.texture=dt)}function L(){const z=gt[ct];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function kt(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pt(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function zt(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ot(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ct(z){le.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),le.copy(z))}function jt(z){we.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),we.copy(z))}function Vt(z,dt){let vt=l.get(dt);vt===void 0&&(vt=new WeakMap,l.set(dt,vt));let Dt=vt.get(z);Dt===void 0&&(Dt=n.getUniformBlockIndex(dt,z.name),vt.set(z,Dt))}function Tt(z,dt){const Dt=l.get(dt).get(z);c.get(dt)!==Dt&&(n.uniformBlockBinding(dt,Dt,z.__bindingPointIndex),c.set(dt,Dt))}function re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ct=null,gt={},f={},d=new WeakMap,u=[],m=null,x=!1,p=null,g=null,y=null,v=null,_=null,M=null,T=null,A=new Ht(0,0,0),C=0,b=!1,S=null,P=null,N=null,O=null,B=null,le.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:It,bindFramebuffer:Gt,drawBuffers:Ft,useProgram:ue,setBlending:rt,setMaterial:tt,setFlipSided:Q,setCullFace:J,setLineWidth:xt,setPolygonOffset:lt,setScissorTest:_t,activeTexture:ne,bindTexture:Jt,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:V,texImage2D:Ot,texImage3D:ht,updateUBOMapping:Vt,uniformBlockBinding:Tt,texStorage2D:pt,texStorage3D:zt,texSubImage2D:$,texSubImage3D:st,compressedTexSubImage2D:j,compressedTexSubImage3D:kt,scissor:Ct,viewport:jt,reset:re}}function Qy(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,h=new WeakMap;let f;const d=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,w){return u?new OffscreenCanvas(L,w):nc("canvas")}function x(L,w,V){let $=1;const st=Jt(L);if((st.width>V||st.height>V)&&($=V/Math.max(st.width,st.height)),$<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const j=Math.floor($*st.width),kt=Math.floor($*st.height);f===void 0&&(f=m(j,kt));const pt=w?m(j,kt):f;return pt.width=j,pt.height=kt,pt.getContext("2d").drawImage(L,0,0,j,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+j+"x"+kt+")."),pt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),L;return L}function p(L){return L.generateMipmaps}function g(L){n.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(L,w,V,$,st=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let j=w;if(w===n.RED&&(V===n.FLOAT&&(j=n.R32F),V===n.HALF_FLOAT&&(j=n.R16F),V===n.UNSIGNED_BYTE&&(j=n.R8)),w===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.R8UI),V===n.UNSIGNED_SHORT&&(j=n.R16UI),V===n.UNSIGNED_INT&&(j=n.R32UI),V===n.BYTE&&(j=n.R8I),V===n.SHORT&&(j=n.R16I),V===n.INT&&(j=n.R32I)),w===n.RG&&(V===n.FLOAT&&(j=n.RG32F),V===n.HALF_FLOAT&&(j=n.RG16F),V===n.UNSIGNED_BYTE&&(j=n.RG8)),w===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RG8UI),V===n.UNSIGNED_SHORT&&(j=n.RG16UI),V===n.UNSIGNED_INT&&(j=n.RG32UI),V===n.BYTE&&(j=n.RG8I),V===n.SHORT&&(j=n.RG16I),V===n.INT&&(j=n.RG32I)),w===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGB8UI),V===n.UNSIGNED_SHORT&&(j=n.RGB16UI),V===n.UNSIGNED_INT&&(j=n.RGB32UI),V===n.BYTE&&(j=n.RGB8I),V===n.SHORT&&(j=n.RGB16I),V===n.INT&&(j=n.RGB32I)),w===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),V===n.UNSIGNED_INT&&(j=n.RGBA32UI),V===n.BYTE&&(j=n.RGBA8I),V===n.SHORT&&(j=n.RGBA16I),V===n.INT&&(j=n.RGBA32I)),w===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),w===n.RGBA){const kt=st?Ol:Me.getTransfer($);V===n.FLOAT&&(j=n.RGBA32F),V===n.HALF_FLOAT&&(j=n.RGBA16F),V===n.UNSIGNED_BYTE&&(j=kt===Le?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(L,w){let V;return L?w===null||w===Dr||w===Ja?V=n.DEPTH24_STENCIL8:w===Xi?V=n.DEPTH32F_STENCIL8:w===Ka&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Dr||w===Ja?V=n.DEPTH_COMPONENT24:w===Xi?V=n.DEPTH_COMPONENT32F:w===Ka&&(V=n.DEPTH_COMPONENT16),V}function M(L,w){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==si&&L.minFilter!==Ai?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function T(L){const w=L.target;w.removeEventListener("dispose",T),C(w),w.isVideoTexture&&h.delete(w)}function A(L){const w=L.target;w.removeEventListener("dispose",A),S(w)}function C(L){const w=i.get(L);if(w.__webglInit===void 0)return;const V=L.source,$=d.get(V);if($){const st=$[w.__cacheKey];st.usedTimes--,st.usedTimes===0&&b(L),Object.keys($).length===0&&d.delete(V)}i.remove(L)}function b(L){const w=i.get(L);n.deleteTexture(w.__webglTexture);const V=L.source,$=d.get(V);delete $[w.__cacheKey],o.memory.textures--}function S(L){const w=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let st=0;st<w.__webglFramebuffer[$].length;st++)n.deleteFramebuffer(w.__webglFramebuffer[$][st]);else n.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)n.deleteFramebuffer(w.__webglFramebuffer[$]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=L.textures;for(let $=0,st=V.length;$<st;$++){const j=i.get(V[$]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(V[$])}i.remove(L)}let P=0;function N(){P=0}function O(){const L=P;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function B(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function F(L,w){const V=i.get(L);if(L.isVideoTexture&&_t(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){const $=L.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(V,L,w);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+w)}function G(L,w){const V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){K(V,L,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+w)}function q(L,w){const V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){K(V,L,w);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+w)}function W(L,w){const V=i.get(L);if(L.version>0&&V.__version!==L.version){ot(V,L,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+w)}const ct={[ja]:n.REPEAT,[Er]:n.CLAMP_TO_EDGE,[mf]:n.MIRRORED_REPEAT},gt={[si]:n.NEAREST,[Lg]:n.NEAREST_MIPMAP_NEAREST,[Vc]:n.NEAREST_MIPMAP_LINEAR,[Ai]:n.LINEAR,[Yh]:n.LINEAR_MIPMAP_NEAREST,[wr]:n.LINEAR_MIPMAP_LINEAR},Rt={[Fg]:n.NEVER,[Vg]:n.ALWAYS,[zg]:n.LESS,[T1]:n.LEQUAL,[Og]:n.EQUAL,[Hg]:n.GEQUAL,[Bg]:n.GREATER,[kg]:n.NOTEQUAL};function Qt(L,w){if(w.type===Xi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ai||w.magFilter===Yh||w.magFilter===Vc||w.magFilter===wr||w.minFilter===Ai||w.minFilter===Yh||w.minFilter===Vc||w.minFilter===wr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ct[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ct[w.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ct[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,gt[w.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,gt[w.minFilter]),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Rt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===si||w.minFilter!==Vc&&w.minFilter!==wr||w.type===Xi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function le(L,w){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",T));const $=w.source;let st=d.get($);st===void 0&&(st={},d.set($,st));const j=B(w);if(j!==L.__cacheKey){st[j]===void 0&&(st[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),st[j].usedTimes++;const kt=st[L.__cacheKey];kt!==void 0&&(st[L.__cacheKey].usedTimes--,kt.usedTimes===0&&b(w)),L.__cacheKey=j,L.__webglTexture=st[j].texture}return V}function we(L,w,V){return Math.floor(Math.floor(L/V)/w)}function ge(L,w,V,$){const j=L.updateRanges;if(j.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,V,$,w.data);else{j.sort((ht,Ct)=>ht.start-Ct.start);let kt=0;for(let ht=1;ht<j.length;ht++){const Ct=j[kt],jt=j[ht],Vt=Ct.start+Ct.count,Tt=we(jt.start,w.width,4),re=we(Ct.start,w.width,4);jt.start<=Vt+1&&Tt===re&&we(jt.start+jt.count-1,w.width,4)===Tt?Ct.count=Math.max(Ct.count,jt.start+jt.count-Ct.start):(++kt,j[kt]=jt)}j.length=kt+1;const pt=n.getParameter(n.UNPACK_ROW_LENGTH),zt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ot=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let ht=0,Ct=j.length;ht<Ct;ht++){const jt=j[ht],Vt=Math.floor(jt.start/4),Tt=Math.ceil(jt.count/4),re=Vt%w.width,z=Math.floor(Vt/w.width),dt=Tt,vt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,re),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),e.texSubImage2D(n.TEXTURE_2D,0,re,z,dt,vt,V,$,w.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,zt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ot)}}function K(L,w,V){let $=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=n.TEXTURE_3D);const st=le(L,w),j=w.source;e.bindTexture($,L.__webglTexture,n.TEXTURE0+V);const kt=i.get(j);if(j.version!==kt.__version||st===!0){e.activeTexture(n.TEXTURE0+V);const pt=Me.getPrimaries(Me.workingColorSpace),zt=w.colorSpace===zs?null:Me.getPrimaries(w.colorSpace),Ot=w.colorSpace===zs||pt===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let ht=x(w.image,!1,s.maxTextureSize);ht=ne(w,ht);const Ct=r.convert(w.format,w.colorSpace),jt=r.convert(w.type);let Vt=v(w.internalFormat,Ct,jt,w.colorSpace,w.isVideoTexture);Qt($,w);let Tt;const re=w.mipmaps,z=w.isVideoTexture!==!0,dt=kt.__version===void 0||st===!0,vt=j.dataReady,Dt=M(w,ht);if(w.isDepthTexture)Vt=_(w.format===tc,w.type),dt&&(z?e.texStorage2D(n.TEXTURE_2D,1,Vt,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,Vt,ht.width,ht.height,0,Ct,jt,null));else if(w.isDataTexture)if(re.length>0){z&&dt&&e.texStorage2D(n.TEXTURE_2D,Dt,Vt,re[0].width,re[0].height);for(let ft=0,et=re.length;ft<et;ft++)Tt=re[ft],z?vt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Tt.width,Tt.height,Ct,jt,Tt.data):e.texImage2D(n.TEXTURE_2D,ft,Vt,Tt.width,Tt.height,0,Ct,jt,Tt.data);w.generateMipmaps=!1}else z?(dt&&e.texStorage2D(n.TEXTURE_2D,Dt,Vt,ht.width,ht.height),vt&&ge(w,ht,Ct,jt)):e.texImage2D(n.TEXTURE_2D,0,Vt,ht.width,ht.height,0,Ct,jt,ht.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){z&&dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,Vt,re[0].width,re[0].height,ht.depth);for(let ft=0,et=re.length;ft<et;ft++)if(Tt=re[ft],w.format!==Ri)if(Ct!==null)if(z){if(vt)if(w.layerUpdates.size>0){const Bt=xp(Tt.width,Tt.height,w.format,w.type);for(const ie of w.layerUpdates){const Be=Tt.data.subarray(ie*Bt/Tt.data.BYTES_PER_ELEMENT,(ie+1)*Bt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,ie,Tt.width,Tt.height,1,Ct,Be)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Tt.width,Tt.height,ht.depth,Ct,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,Vt,Tt.width,Tt.height,ht.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Tt.width,Tt.height,ht.depth,Ct,jt,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,Vt,Tt.width,Tt.height,ht.depth,0,Ct,jt,Tt.data)}else{z&&dt&&e.texStorage2D(n.TEXTURE_2D,Dt,Vt,re[0].width,re[0].height);for(let ft=0,et=re.length;ft<et;ft++)Tt=re[ft],w.format!==Ri?Ct!==null?z?vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Tt.width,Tt.height,Ct,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,Vt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?vt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Tt.width,Tt.height,Ct,jt,Tt.data):e.texImage2D(n.TEXTURE_2D,ft,Vt,Tt.width,Tt.height,0,Ct,jt,Tt.data)}else if(w.isDataArrayTexture)if(z){if(dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,Vt,ht.width,ht.height,ht.depth),vt)if(w.layerUpdates.size>0){const ft=xp(ht.width,ht.height,w.format,w.type);for(const et of w.layerUpdates){const Bt=ht.data.subarray(et*ft/ht.data.BYTES_PER_ELEMENT,(et+1)*ft/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,ht.width,ht.height,1,Ct,jt,Bt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Ct,jt,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Vt,ht.width,ht.height,ht.depth,0,Ct,jt,ht.data);else if(w.isData3DTexture)z?(dt&&e.texStorage3D(n.TEXTURE_3D,Dt,Vt,ht.width,ht.height,ht.depth),vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Ct,jt,ht.data)):e.texImage3D(n.TEXTURE_3D,0,Vt,ht.width,ht.height,ht.depth,0,Ct,jt,ht.data);else if(w.isFramebufferTexture){if(dt)if(z)e.texStorage2D(n.TEXTURE_2D,Dt,Vt,ht.width,ht.height);else{let ft=ht.width,et=ht.height;for(let Bt=0;Bt<Dt;Bt++)e.texImage2D(n.TEXTURE_2D,Bt,Vt,ft,et,0,Ct,jt,null),ft>>=1,et>>=1}}else if(re.length>0){if(z&&dt){const ft=Jt(re[0]);e.texStorage2D(n.TEXTURE_2D,Dt,Vt,ft.width,ft.height)}for(let ft=0,et=re.length;ft<et;ft++)Tt=re[ft],z?vt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Ct,jt,Tt):e.texImage2D(n.TEXTURE_2D,ft,Vt,Ct,jt,Tt);w.generateMipmaps=!1}else if(z){if(dt){const ft=Jt(ht);e.texStorage2D(n.TEXTURE_2D,Dt,Vt,ft.width,ft.height)}vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,jt,ht)}else e.texImage2D(n.TEXTURE_2D,0,Vt,Ct,jt,ht);p(w)&&g($),kt.__version=j.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ot(L,w,V){if(w.image.length!==6)return;const $=le(L,w),st=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+V);const j=i.get(st);if(st.version!==j.__version||$===!0){e.activeTexture(n.TEXTURE0+V);const kt=Me.getPrimaries(Me.workingColorSpace),pt=w.colorSpace===zs?null:Me.getPrimaries(w.colorSpace),zt=w.colorSpace===zs||kt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const Ot=w.isCompressedTexture||w.image[0].isCompressedTexture,ht=w.image[0]&&w.image[0].isDataTexture,Ct=[];for(let et=0;et<6;et++)!Ot&&!ht?Ct[et]=x(w.image[et],!0,s.maxCubemapSize):Ct[et]=ht?w.image[et].image:w.image[et],Ct[et]=ne(w,Ct[et]);const jt=Ct[0],Vt=r.convert(w.format,w.colorSpace),Tt=r.convert(w.type),re=v(w.internalFormat,Vt,Tt,w.colorSpace),z=w.isVideoTexture!==!0,dt=j.__version===void 0||$===!0,vt=st.dataReady;let Dt=M(w,jt);Qt(n.TEXTURE_CUBE_MAP,w);let ft;if(Ot){z&&dt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,re,jt.width,jt.height);for(let et=0;et<6;et++){ft=Ct[et].mipmaps;for(let Bt=0;Bt<ft.length;Bt++){const ie=ft[Bt];w.format!==Ri?Vt!==null?z?vt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt,0,0,ie.width,ie.height,Vt,ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt,re,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt,0,0,ie.width,ie.height,Vt,Tt,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt,re,ie.width,ie.height,0,Vt,Tt,ie.data)}}}else{if(ft=w.mipmaps,z&&dt){ft.length>0&&Dt++;const et=Jt(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,re,et.width,et.height)}for(let et=0;et<6;et++)if(ht){z?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ct[et].width,Ct[et].height,Vt,Tt,Ct[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,re,Ct[et].width,Ct[et].height,0,Vt,Tt,Ct[et].data);for(let Bt=0;Bt<ft.length;Bt++){const Be=ft[Bt].image[et].image;z?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt+1,0,0,Be.width,Be.height,Vt,Tt,Be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt+1,re,Be.width,Be.height,0,Vt,Tt,Be.data)}}else{z?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Vt,Tt,Ct[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,re,Vt,Tt,Ct[et]);for(let Bt=0;Bt<ft.length;Bt++){const ie=ft[Bt];z?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt+1,0,0,Vt,Tt,ie.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt+1,re,Vt,Tt,ie.image[et])}}}p(w)&&g(n.TEXTURE_CUBE_MAP),j.__version=st.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function It(L,w,V,$,st,j){const kt=r.convert(V.format,V.colorSpace),pt=r.convert(V.type),zt=v(V.internalFormat,kt,pt,V.colorSpace),Ot=i.get(w),ht=i.get(V);if(ht.__renderTarget=w,!Ot.__hasExternalTextures){const Ct=Math.max(1,w.width>>j),jt=Math.max(1,w.height>>j);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,j,zt,Ct,jt,w.depth,0,kt,pt,null):e.texImage2D(st,j,zt,Ct,jt,0,kt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),lt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,st,ht.__webglTexture,0,xt(w)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,st,ht.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(L,w,V){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer){const $=w.depthTexture,st=$&&$.isDepthTexture?$.type:null,j=_(w.stencilBuffer,st),kt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=xt(w);lt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,j,w.width,w.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,j,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,j,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,L)}else{const $=w.textures;for(let st=0;st<$.length;st++){const j=$[st],kt=r.convert(j.format,j.colorSpace),pt=r.convert(j.type),zt=v(j.internalFormat,kt,pt,j.colorSpace),Ot=xt(w);V&&lt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,zt,w.width,w.height):lt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot,zt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,zt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),F(w.depthTexture,0);const st=$.__webglTexture,j=xt(w);if(w.depthTexture.format===Qa)lt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(w.depthTexture.format===tc)lt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function ue(L){const w=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const $=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){const st=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",st)};$.addEventListener("dispose",st),w.__depthDisposeCallback=st}w.__boundDepthTexture=$}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const $=L.texture.mipmaps;$&&$.length>0?Ft(w.__webglFramebuffer[0],L):Ft(w.__webglFramebuffer,L)}else if(V){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=n.createRenderbuffer(),Gt(w.__webglDepthbuffer[$],L,!1);else{const st=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,j)}}else{const $=L.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Gt(w.__webglDepthbuffer,L,!1);else{const st=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,j)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(L,w,V){const $=i.get(L);w!==void 0&&It($.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ue(L)}function U(L){const w=L.texture,V=i.get(L),$=i.get(w);L.addEventListener("dispose",A);const st=L.textures,j=L.isWebGLCubeRenderTarget===!0,kt=st.length>1;if(kt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=w.version,o.memory.textures++),j){V.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[pt]=[];for(let zt=0;zt<w.mipmaps.length;zt++)V.__webglFramebuffer[pt][zt]=n.createFramebuffer()}else V.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let pt=0;pt<w.mipmaps.length;pt++)V.__webglFramebuffer[pt]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(kt)for(let pt=0,zt=st.length;pt<zt;pt++){const Ot=i.get(st[pt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&lt(L)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pt=0;pt<st.length;pt++){const zt=st[pt];V.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[pt]);const Ot=r.convert(zt.format,zt.colorSpace),ht=r.convert(zt.type),Ct=v(zt.internalFormat,Ot,ht,zt.colorSpace,L.isXRRenderTarget===!0),jt=xt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,jt,Ct,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,V.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Gt(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),Qt(n.TEXTURE_CUBE_MAP,w);for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0)for(let zt=0;zt<w.mipmaps.length;zt++)It(V.__webglFramebuffer[pt][zt],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,zt);else It(V.__webglFramebuffer[pt],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);p(w)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let pt=0,zt=st.length;pt<zt;pt++){const Ot=st[pt],ht=i.get(Ot);let Ct=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ct=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ct,ht.__webglTexture),Qt(Ct,Ot),It(V.__webglFramebuffer,L,Ot,n.COLOR_ATTACHMENT0+pt,Ct,0),p(Ot)&&g(Ct)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,$.__webglTexture),Qt(pt,w),w.mipmaps&&w.mipmaps.length>0)for(let zt=0;zt<w.mipmaps.length;zt++)It(V.__webglFramebuffer[zt],L,w,n.COLOR_ATTACHMENT0,pt,zt);else It(V.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,pt,0);p(w)&&g(pt),e.unbindTexture()}L.depthBuffer&&ue(L)}function rt(L){const w=L.textures;for(let V=0,$=w.length;V<$;V++){const st=w[V];if(p(st)){const j=y(L),kt=i.get(st).__webglTexture;e.bindTexture(j,kt),g(j),e.unbindTexture()}}}const tt=[],Q=[];function J(L){if(L.samples>0){if(lt(L)===!1){const w=L.textures,V=L.width,$=L.height;let st=n.COLOR_BUFFER_BIT;const j=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(L),pt=w.length>1;if(pt)for(let Ot=0;Ot<w.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);const zt=L.texture.mipmaps;zt&&zt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Ot=0;Ot<w.length;Ot++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Ot]);const ht=i.get(w[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ht,0)}n.blitFramebuffer(0,0,V,$,0,0,V,$,st,n.NEAREST),c===!0&&(tt.length=0,Q.length=0,tt.push(n.COLOR_ATTACHMENT0+Ot),L.depthBuffer&&L.resolveDepthBuffer===!1&&(tt.push(j),Q.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Ot=0;Ot<w.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Ot]);const ht=i.get(w[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const w=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function xt(L){return Math.min(s.maxSamples,L.samples)}function lt(L){const w=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function _t(L){const w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function ne(L,w){const V=L.colorSpace,$=L.format,st=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Vo&&V!==zs&&(Me.getTransfer(V)===Le?($!==Ri||st!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function Jt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=F,this.setTexture2DArray=G,this.setTexture3D=q,this.setTextureCube=W,this.rebindTextures=Oe,this.setupRenderTarget=U,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=It,this.useMultisampledRTT=lt}function t5(n,t){function e(i,s=zs){let r;const o=Me.getTransfer(s);if(i===$i)return n.UNSIGNED_BYTE;if(i===_u)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===y1)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===S1)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===v1)return n.BYTE;if(i===M1)return n.SHORT;if(i===Ka)return n.UNSIGNED_SHORT;if(i===xu)return n.INT;if(i===Dr)return n.UNSIGNED_INT;if(i===Xi)return n.FLOAT;if(i===bc)return n.HALF_FLOAT;if(i===b1)return n.ALPHA;if(i===E1)return n.RGB;if(i===Ri)return n.RGBA;if(i===Qa)return n.DEPTH_COMPONENT;if(i===tc)return n.DEPTH_STENCIL;if(i===yh)return n.RED;if(i===Mu)return n.RED_INTEGER;if(i===w1)return n.RG;if(i===yu)return n.RG_INTEGER;if(i===Su)return n.RGBA_INTEGER;if(i===El||i===wl||i===Tl||i===Al)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===El)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===El)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Al)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gf||i===xf||i===_f||i===vf)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_f)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mf||i===yf||i===Sf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mf||i===yf)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sf)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===bf||i===Ef||i===wf||i===Tf||i===Af||i===Rf||i===Cf||i===Pf||i===Lf||i===If||i===Df||i===Uf||i===Nf||i===Ff)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===bf)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ef)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wf)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tf)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Af)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rf)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cf)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pf)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lf)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===If)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Df)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uf)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nf)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ff)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zf||i===Of||i===Bf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===zf)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Of)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kf||i===Hf||i===Vf||i===Gf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===kf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ja?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const e5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n5=`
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

}`;class i5{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new k1(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Es({vertexShader:e5,fragmentShader:n5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new Kn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class s5 extends Ko{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,m=null;const x=typeof XRWebGLBinding<"u",p=new i5,g={},y=e.getContextAttributes();let v=null,_=null;const M=[],T=[],A=new at;let C=null;const b=new Xn;b.viewport=new Ae;const S=new Xn;S.viewport=new Ae;const P=[b,S],N=new E_;let O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ot=M[K];return ot===void 0&&(ot=new p0,M[K]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(K){let ot=M[K];return ot===void 0&&(ot=new p0,M[K]=ot),ot.getGripSpace()},this.getHand=function(K){let ot=M[K];return ot===void 0&&(ot=new p0,M[K]=ot),ot.getHandSpace()};function F(K){const ot=T.indexOf(K.inputSource);if(ot===-1)return;const It=M[ot];It!==void 0&&(It.update(K.inputSource,K.frame,l||o),It.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",q);for(let K=0;K<M.length;K++){const ot=T[K];ot!==null&&(T[K]=null,M[K].disconnect(ot))}O=null,B=null,p.reset();for(const K in g)delete g[K];t.setRenderTarget(v),u=null,d=null,f=null,s=null,_=null,ge.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",G),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Gt=null,Ft=null;y.depth&&(Ft=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=y.stencil?tc:Qa,Gt=y.stencil?Ja:Dr);const ue={colorFormat:e.RGBA8,depthFormat:Ft,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(ue),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new bs(d.textureWidth,d.textureHeight,{format:Ri,type:$i,depthTexture:new B1(d.textureWidth,d.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const It={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new bs(u.framebufferWidth,u.framebufferHeight,{format:Ri,type:$i,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ge.setContext(s),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(K){for(let ot=0;ot<K.removed.length;ot++){const It=K.removed[ot],Gt=T.indexOf(It);Gt>=0&&(T[Gt]=null,M[Gt].disconnect(It))}for(let ot=0;ot<K.added.length;ot++){const It=K.added[ot];let Gt=T.indexOf(It);if(Gt===-1){for(let ue=0;ue<M.length;ue++)if(ue>=T.length){T.push(It),Gt=ue;break}else if(T[ue]===null){T[ue]=It,Gt=ue;break}if(Gt===-1)break}const Ft=M[Gt];Ft&&Ft.connect(It)}}const W=new I,ct=new I;function gt(K,ot,It){W.setFromMatrixPosition(ot.matrixWorld),ct.setFromMatrixPosition(It.matrixWorld);const Gt=W.distanceTo(ct),Ft=ot.projectionMatrix.elements,ue=It.projectionMatrix.elements,Oe=Ft[14]/(Ft[10]-1),U=Ft[14]/(Ft[10]+1),rt=(Ft[9]+1)/Ft[5],tt=(Ft[9]-1)/Ft[5],Q=(Ft[8]-1)/Ft[0],J=(ue[8]+1)/ue[0],xt=Oe*Q,lt=Oe*J,_t=Gt/(-Q+J),ne=_t*-Q;if(ot.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ne),K.translateZ(_t),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ft[10]===-1)K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const Jt=Oe+_t,L=U+_t,w=xt-ne,V=lt+(Gt-ne),$=rt*U/L*Jt,st=tt*U/L*Jt;K.projectionMatrix.makePerspective(w,V,$,st,Jt,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Rt(K,ot){ot===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ot.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ot=K.near,It=K.far;p.texture!==null&&(p.depthNear>0&&(ot=p.depthNear),p.depthFar>0&&(It=p.depthFar)),N.near=S.near=b.near=ot,N.far=S.far=b.far=It,(O!==N.near||B!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,B=N.far),N.layers.mask=K.layers.mask|6,b.layers.mask=N.layers.mask&3,S.layers.mask=N.layers.mask&5;const Gt=K.parent,Ft=N.cameras;Rt(N,Gt);for(let ue=0;ue<Ft.length;ue++)Rt(Ft[ue],Gt);Ft.length===2?gt(N,b,S):N.projectionMatrix.copy(b.projectionMatrix),Qt(K,N,Gt)};function Qt(K,ot,It){It===null?K.matrix.copy(ot.matrixWorld):(K.matrix.copy(It.matrixWorld),K.matrix.invert(),K.matrix.multiply(ot.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ec*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(K){return g[K]};let le=null;function we(K,ot){if(h=ot.getViewerPose(l||o),m=ot,h!==null){const It=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let Gt=!1;It.length!==N.cameras.length&&(N.cameras.length=0,Gt=!0);for(let U=0;U<It.length;U++){const rt=It[U];let tt=null;if(u!==null)tt=u.getViewport(rt);else{const J=f.getViewSubImage(d,rt);tt=J.viewport,U===0&&(t.setRenderTargetTextures(_,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(_))}let Q=P[U];Q===void 0&&(Q=new Xn,Q.layers.enable(U),Q.viewport=new Ae,P[U]=Q),Q.matrix.fromArray(rt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(rt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(tt.x,tt.y,tt.width,tt.height),U===0&&(N.matrix.copy(Q.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Gt===!0&&N.cameras.push(Q)}const Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const U=f.getDepthInformation(It[0]);U&&U.isValid&&U.texture&&p.init(U,s.renderState)}if(Ft&&Ft.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let U=0;U<It.length;U++){const rt=It[U].camera;if(rt){let tt=g[rt];tt||(tt=new k1,g[rt]=tt);const Q=f.getCameraImage(rt);tt.sourceTexture=Q}}}}for(let It=0;It<M.length;It++){const Gt=T[It],Ft=M[It];Gt!==null&&Ft!==void 0&&Ft.update(Gt,ot,l||o)}le&&le(K,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),m=null}const ge=new J1;ge.setAnimationLoop(we),this.setAnimationLoop=function(K){le=K},this.dispose=function(){}}}const dr=new Ii,r5=new me;function o5(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,D1(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,v,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&u(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,y,v):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===$n&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===$n&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const y=t.get(g),v=y.envMap,_=y.envMapRotation;v&&(p.envMap.value=v,dr.copy(_),dr.x*=-1,dr.y*=-1,dr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),p.envMapRotation.value.setFromMatrix4(r5.makeRotationFromEuler(dr)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,y,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=v*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,y){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$n&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function a5(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){const _=v.program;i.uniformBlockBinding(y,_)}function l(y,v){let _=s[y.id];_===void 0&&(m(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",p));const M=v.program;i.updateUBOMapping(y,M);const T=t.render.frame;r[y.id]!==T&&(d(y),r[y.id]=T)}function h(y){const v=f();y.__bindingPointIndex=v;const _=n.createBuffer(),M=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const v=s[y.id],_=y.uniforms,M=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,A=_.length;T<A;T++){const C=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,S=C.length;b<S;b++){const P=C[b];if(u(P,T,b,M)===!0){const N=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let B=0;for(let F=0;F<O.length;F++){const G=O[F],q=x(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,N+B,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,B),B+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,v,_,M){const T=y.value,A=v+"_"+_;if(M[A]===void 0)return typeof T=="number"||typeof T=="boolean"?M[A]=T:M[A]=T.clone(),!0;{const C=M[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return M[A]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function m(y){const v=y.uniforms;let _=0;const M=16;for(let A=0,C=v.length;A<C;A++){const b=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,P=b.length;S<P;S++){const N=b[S],O=Array.isArray(N.value)?N.value:[N.value];for(let B=0,F=O.length;B<F;B++){const G=O[B],q=x(G),W=_%M,ct=W%q.boundary,gt=W+ct;_+=ct,gt!==0&&M-gt<q.storage&&(_+=M-gt),N.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=q.storage}}}const T=_%M;return T>0&&(_+=M-T),y.__size=_,y.__cache={},this}function x(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){const v=y.target;v.removeEventListener("dispose",p);const _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(const y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}class c5{constructor(t={}){const{canvas:e=rx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;const m=new Uint32Array(4),x=new Int32Array(4);let p=null,g=null;const y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ws,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let M=!1;this._outputColorSpace=dn;let T=0,A=0,C=null,b=-1,S=null;const P=new Ae,N=new Ae;let O=null;const B=new Ht(0);let F=0,G=e.width,q=e.height,W=1,ct=null,gt=null;const Rt=new Ae(0,0,G,q),Qt=new Ae(0,0,G,q);let le=!1;const we=new Sh;let ge=!1,K=!1;const ot=new me,It=new I,Gt=new Ae,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ue=!1;function Oe(){return C===null?W:1}let U=i;function rt(R,k){return e.getContext(R,k)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${mu}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),U===null){const k="webgl2";if(U=rt(k,R),U===null)throw rt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let tt,Q,J,xt,lt,_t,ne,Jt,L,w,V,$,st,j,kt,pt,zt,Ot,ht,Ct,jt,Vt,Tt,re;function z(){tt=new _M(U),tt.init(),Vt=new t5(U,tt),Q=new fM(U,tt,t,Vt),J=new Jy(U,tt),Q.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),xt=new yM(U),lt=new By,_t=new Qy(U,tt,J,lt,Q,Vt,xt),ne=new dM(_),Jt=new xM(_),L=new A_(U),Tt=new lM(U,L),w=new vM(U,L,xt,Tt),V=new bM(U,w,L,xt),ht=new SM(U,Q,_t),pt=new uM(lt),$=new Oy(_,ne,Jt,tt,Q,Tt,pt),st=new o5(_,lt),j=new Hy,kt=new Yy(tt),Ot=new cM(_,ne,Jt,J,V,u,c),zt=new jy(_,V,Q),re=new a5(U,xt,Q,J),Ct=new hM(U,tt,xt),jt=new MM(U,tt,xt),xt.programs=$.programs,_.capabilities=Q,_.extensions=tt,_.properties=lt,_.renderLists=j,_.shadowMap=zt,_.state=J,_.info=xt}z();const dt=new s5(_,U);this.xr=dt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const R=tt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=tt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(G,q,!1))},this.getSize=function(R){return R.set(G,q)},this.setSize=function(R,k,Y=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,q=k,e.width=Math.floor(R*W),e.height=Math.floor(k*W),Y===!0&&(e.style.width=R+"px",e.style.height=k+"px"),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(G*W,q*W).floor()},this.setDrawingBufferSize=function(R,k,Y){G=R,q=k,W=Y,e.width=Math.floor(R*Y),e.height=Math.floor(k*Y),this.setViewport(0,0,R,k)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(Rt)},this.setViewport=function(R,k,Y,Z){R.isVector4?Rt.set(R.x,R.y,R.z,R.w):Rt.set(R,k,Y,Z),J.viewport(P.copy(Rt).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(Qt)},this.setScissor=function(R,k,Y,Z){R.isVector4?Qt.set(R.x,R.y,R.z,R.w):Qt.set(R,k,Y,Z),J.scissor(N.copy(Qt).multiplyScalar(W).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(R){J.setScissorTest(le=R)},this.setOpaqueSort=function(R){ct=R},this.setTransparentSort=function(R){gt=R},this.getClearColor=function(R){return R.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,Y=!0){let Z=0;if(R){let H=!1;if(C!==null){const ut=C.texture.format;H=ut===Su||ut===yu||ut===Mu}if(H){const ut=C.texture.type,At=ut===$i||ut===Dr||ut===Ka||ut===Ja||ut===_u||ut===vu,Nt=Ot.getClearColor(),Lt=Ot.getClearAlpha(),Zt=Nt.r,Kt=Nt.g,Wt=Nt.b;At?(m[0]=Zt,m[1]=Kt,m[2]=Wt,m[3]=Lt,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=Zt,x[1]=Kt,x[2]=Wt,x[3]=Lt,U.clearBufferiv(U.COLOR,0,x))}else Z|=U.COLOR_BUFFER_BIT}k&&(Z|=U.DEPTH_BUFFER_BIT),Y&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Ot.dispose(),j.dispose(),kt.dispose(),lt.dispose(),ne.dispose(),Jt.dispose(),V.dispose(),Tt.dispose(),re.dispose(),$.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",zi),dt.removeEventListener("sessionend",Ad),or.stop()};function vt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const R=xt.autoReset,k=zt.enabled,Y=zt.autoUpdate,Z=zt.needsUpdate,H=zt.type;z(),xt.autoReset=R,zt.enabled=k,zt.autoUpdate=Y,zt.needsUpdate=Z,zt.type=H}function ft(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function et(R){const k=R.target;k.removeEventListener("dispose",et),Bt(k)}function Bt(R){ie(R),lt.remove(R)}function ie(R){const k=lt.get(R).programs;k!==void 0&&(k.forEach(function(Y){$.releaseProgram(Y)}),R.isShaderMaterial&&$.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,Y,Z,H,ut){k===null&&(k=Ft);const At=H.isMesh&&H.matrixWorld.determinant()<0,Nt=j2(R,k,Y,Z,H);J.setMaterial(Z,At);let Lt=Y.index,Zt=1;if(Z.wireframe===!0){if(Lt=w.getWireframeAttribute(Y),Lt===void 0)return;Zt=2}const Kt=Y.drawRange,Wt=Y.attributes.position;let de=Kt.start*Zt,Pe=(Kt.start+Kt.count)*Zt;ut!==null&&(de=Math.max(de,ut.start*Zt),Pe=Math.min(Pe,(ut.start+ut.count)*Zt)),Lt!==null?(de=Math.max(de,0),Pe=Math.min(Pe,Lt.count)):Wt!=null&&(de=Math.max(de,0),Pe=Math.min(Pe,Wt.count));const nn=Pe-de;if(nn<0||nn===1/0)return;Tt.setup(H,Z,Nt,Y,Lt);let He,Ne=Ct;if(Lt!==null&&(He=L.get(Lt),Ne=jt,Ne.setIndex(He)),H.isMesh)Z.wireframe===!0?(J.setLineWidth(Z.wireframeLinewidth*Oe()),Ne.setMode(U.LINES)):Ne.setMode(U.TRIANGLES);else if(H.isLine){let Yt=Z.linewidth;Yt===void 0&&(Yt=1),J.setLineWidth(Yt*Oe()),H.isLineSegments?Ne.setMode(U.LINES):H.isLineLoop?Ne.setMode(U.LINE_LOOP):Ne.setMode(U.LINE_STRIP)}else H.isPoints?Ne.setMode(U.POINTS):H.isSprite&&Ne.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ic("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ne.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))Ne.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Yt=H._multiDrawStarts,Ke=H._multiDrawCounts,ve=H._multiDrawCount,Jn=Lt?L.get(Lt).bytesPerElement:1,$r=lt.get(Z).currentProgram.getUniforms();for(let Qn=0;Qn<ve;Qn++)$r.setValue(U,"_gl_DrawID",Qn),Ne.render(Yt[Qn]/Jn,Ke[Qn])}else if(H.isInstancedMesh)Ne.renderInstances(de,nn,H.count);else if(Y.isInstancedBufferGeometry){const Yt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ke=Math.min(Y.instanceCount,Yt);Ne.renderInstances(de,nn,Ke)}else Ne.render(de,nn)};function Be(R,k,Y){R.transparent===!0&&R.side===An&&R.forceSinglePass===!1?(R.side=$n,R.needsUpdate=!0,Hc(R,k,Y),R.side=Ss,R.needsUpdate=!0,Hc(R,k,Y),R.side=An):Hc(R,k,Y)}this.compile=function(R,k,Y=null){Y===null&&(Y=R),g=kt.get(Y),g.init(k),v.push(g),Y.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),R!==Y&&R.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),g.setupLights();const Z=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ut=H.material;if(ut)if(Array.isArray(ut))for(let At=0;At<ut.length;At++){const Nt=ut[At];Be(Nt,Y,H),Z.add(Nt)}else Be(ut,Y,H),Z.add(ut)}),g=v.pop(),Z},this.compileAsync=function(R,k,Y=null){const Z=this.compile(R,k,Y);return new Promise(H=>{function ut(){if(Z.forEach(function(At){lt.get(At).currentProgram.isReady()&&Z.delete(At)}),Z.size===0){H(R);return}setTimeout(ut,10)}tt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Ee=null;function ns(R){Ee&&Ee(R)}function zi(){or.stop()}function Ad(){or.start()}const or=new J1;or.setAnimationLoop(ns),typeof self<"u"&&or.setContext(self),this.setAnimationLoop=function(R){Ee=R,dt.setAnimationLoop(R),R===null?or.stop():or.start()},dt.addEventListener("sessionstart",zi),dt.addEventListener("sessionend",Ad),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(k),k=dt.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,k,C),g=kt.get(R,v.length),g.init(k),v.push(g),ot.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),we.setFromProjectionMatrix(ot,qi,k.reversedDepth),K=this.localClippingEnabled,ge=pt.init(this.clippingPlanes,K),p=j.get(R,y.length),p.init(),y.push(p),dt.enabled===!0&&dt.isPresenting===!0){const ut=_.xr.getDepthSensingMesh();ut!==null&&Xh(ut,k,-1/0,_.sortObjects)}Xh(R,k,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(ct,gt),ue=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,ue&&Ot.addToRenderList(p,R),this.info.render.frame++,ge===!0&&pt.beginShadows();const Y=g.state.shadowsArray;zt.render(Y,R,k),ge===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=p.opaque,H=p.transmissive;if(g.setupLights(),k.isArrayCamera){const ut=k.cameras;if(H.length>0)for(let At=0,Nt=ut.length;At<Nt;At++){const Lt=ut[At];Cd(Z,H,R,Lt)}ue&&Ot.render(R);for(let At=0,Nt=ut.length;At<Nt;At++){const Lt=ut[At];Rd(p,R,Lt,Lt.viewport)}}else H.length>0&&Cd(Z,H,R,k),ue&&Ot.render(R),Rd(p,R,k);C!==null&&A===0&&(_t.updateMultisampleRenderTarget(C),_t.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(_,R,k),Tt.resetDefaultState(),b=-1,S=null,v.pop(),v.length>0?(g=v[v.length-1],ge===!0&&pt.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Xh(R,k,Y,Z){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||we.intersectsSprite(R)){Z&&Gt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ot);const At=V.update(R),Nt=R.material;Nt.visible&&p.push(R,At,Nt,Y,Gt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||we.intersectsObject(R))){const At=V.update(R),Nt=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Gt.copy(R.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Gt.copy(At.boundingSphere.center)),Gt.applyMatrix4(R.matrixWorld).applyMatrix4(ot)),Array.isArray(Nt)){const Lt=At.groups;for(let Zt=0,Kt=Lt.length;Zt<Kt;Zt++){const Wt=Lt[Zt],de=Nt[Wt.materialIndex];de&&de.visible&&p.push(R,At,de,Y,Gt.z,Wt)}}else Nt.visible&&p.push(R,At,Nt,Y,Gt.z,null)}}const ut=R.children;for(let At=0,Nt=ut.length;At<Nt;At++)Xh(ut[At],k,Y,Z)}function Rd(R,k,Y,Z){const H=R.opaque,ut=R.transmissive,At=R.transparent;g.setupLightsView(Y),ge===!0&&pt.setGlobalState(_.clippingPlanes,Y),Z&&J.viewport(P.copy(Z)),H.length>0&&kc(H,k,Y),ut.length>0&&kc(ut,k,Y),At.length>0&&kc(At,k,Y),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Cd(R,k,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Z.id]===void 0&&(g.state.transmissionRenderTarget[Z.id]=new bs(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?bc:$i,minFilter:wr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));const ut=g.state.transmissionRenderTarget[Z.id],At=Z.viewport||P;ut.setSize(At.z*_.transmissionResolutionScale,At.w*_.transmissionResolutionScale);const Nt=_.getRenderTarget(),Lt=_.getActiveCubeFace(),Zt=_.getActiveMipmapLevel();_.setRenderTarget(ut),_.getClearColor(B),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),ue&&Ot.render(Y);const Kt=_.toneMapping;_.toneMapping=Ws;const Wt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),g.setupLightsView(Z),ge===!0&&pt.setGlobalState(_.clippingPlanes,Z),kc(R,Y,Z),_t.updateMultisampleRenderTarget(ut),_t.updateRenderTargetMipmap(ut),tt.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let Pe=0,nn=k.length;Pe<nn;Pe++){const He=k[Pe],Ne=He.object,Yt=He.geometry,Ke=He.material,ve=He.group;if(Ke.side===An&&Ne.layers.test(Z.layers)){const Jn=Ke.side;Ke.side=$n,Ke.needsUpdate=!0,Pd(Ne,Y,Z,Yt,Ke,ve),Ke.side=Jn,Ke.needsUpdate=!0,de=!0}}de===!0&&(_t.updateMultisampleRenderTarget(ut),_t.updateRenderTargetMipmap(ut))}_.setRenderTarget(Nt,Lt,Zt),_.setClearColor(B,F),Wt!==void 0&&(Z.viewport=Wt),_.toneMapping=Kt}function kc(R,k,Y){const Z=k.isScene===!0?k.overrideMaterial:null;for(let H=0,ut=R.length;H<ut;H++){const At=R[H],Nt=At.object,Lt=At.geometry,Zt=At.group;let Kt=At.material;Kt.allowOverride===!0&&Z!==null&&(Kt=Z),Nt.layers.test(Y.layers)&&Pd(Nt,k,Y,Lt,Kt,Zt)}}function Pd(R,k,Y,Z,H,ut){R.onBeforeRender(_,k,Y,Z,H,ut),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(_,k,Y,Z,R,ut),H.transparent===!0&&H.side===An&&H.forceSinglePass===!1?(H.side=$n,H.needsUpdate=!0,_.renderBufferDirect(Y,k,Z,H,R,ut),H.side=Ss,H.needsUpdate=!0,_.renderBufferDirect(Y,k,Z,H,R,ut),H.side=An):_.renderBufferDirect(Y,k,Z,H,R,ut),R.onAfterRender(_,k,Y,Z,H,ut)}function Hc(R,k,Y){k.isScene!==!0&&(k=Ft);const Z=lt.get(R),H=g.state.lights,ut=g.state.shadowsArray,At=H.state.version,Nt=$.getParameters(R,H.state,ut,k,Y),Lt=$.getProgramCacheKey(Nt);let Zt=Z.programs;Z.environment=R.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=(R.isMeshStandardMaterial?Jt:ne).get(R.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Zt===void 0&&(R.addEventListener("dispose",et),Zt=new Map,Z.programs=Zt);let Kt=Zt.get(Lt);if(Kt!==void 0){if(Z.currentProgram===Kt&&Z.lightsStateVersion===At)return Id(R,Nt),Kt}else Nt.uniforms=$.getUniforms(R),R.onBeforeCompile(Nt,_),Kt=$.acquireProgram(Nt,Lt),Zt.set(Lt,Kt),Z.uniforms=Nt.uniforms;const Wt=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Wt.clippingPlanes=pt.uniform),Id(R,Nt),Z.needsLights=J2(R),Z.lightsStateVersion=At,Z.needsLights&&(Wt.ambientLightColor.value=H.state.ambient,Wt.lightProbe.value=H.state.probe,Wt.directionalLights.value=H.state.directional,Wt.directionalLightShadows.value=H.state.directionalShadow,Wt.spotLights.value=H.state.spot,Wt.spotLightShadows.value=H.state.spotShadow,Wt.rectAreaLights.value=H.state.rectArea,Wt.ltc_1.value=H.state.rectAreaLTC1,Wt.ltc_2.value=H.state.rectAreaLTC2,Wt.pointLights.value=H.state.point,Wt.pointLightShadows.value=H.state.pointShadow,Wt.hemisphereLights.value=H.state.hemi,Wt.directionalShadowMap.value=H.state.directionalShadowMap,Wt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Wt.spotShadowMap.value=H.state.spotShadowMap,Wt.spotLightMatrix.value=H.state.spotLightMatrix,Wt.spotLightMap.value=H.state.spotLightMap,Wt.pointShadowMap.value=H.state.pointShadowMap,Wt.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=Kt,Z.uniformsList=null,Kt}function Ld(R){if(R.uniformsList===null){const k=R.currentProgram.getUniforms();R.uniformsList=Rl.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Id(R,k){const Y=lt.get(R);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function j2(R,k,Y,Z,H){k.isScene!==!0&&(k=Ft),_t.resetTextureUnits();const ut=k.fog,At=Z.isMeshStandardMaterial?k.environment:null,Nt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Vo,Lt=(Z.isMeshStandardMaterial?Jt:ne).get(Z.envMap||At),Zt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Kt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Wt=!!Y.morphAttributes.position,de=!!Y.morphAttributes.normal,Pe=!!Y.morphAttributes.color;let nn=Ws;Z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(nn=_.toneMapping);const He=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ne=He!==void 0?He.length:0,Yt=lt.get(Z),Ke=g.state.lights;if(ge===!0&&(K===!0||R!==S)){const Dn=R===S&&Z.id===b;pt.setState(Z,R,Dn)}let ve=!1;Z.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Ke.state.version||Yt.outputColorSpace!==Nt||H.isBatchedMesh&&Yt.batching===!1||!H.isBatchedMesh&&Yt.batching===!0||H.isBatchedMesh&&Yt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Yt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Yt.instancing===!1||!H.isInstancedMesh&&Yt.instancing===!0||H.isSkinnedMesh&&Yt.skinning===!1||!H.isSkinnedMesh&&Yt.skinning===!0||H.isInstancedMesh&&Yt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Yt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Yt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Yt.instancingMorph===!1&&H.morphTexture!==null||Yt.envMap!==Lt||Z.fog===!0&&Yt.fog!==ut||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==pt.numPlanes||Yt.numIntersection!==pt.numIntersection)||Yt.vertexAlphas!==Zt||Yt.vertexTangents!==Kt||Yt.morphTargets!==Wt||Yt.morphNormals!==de||Yt.morphColors!==Pe||Yt.toneMapping!==nn||Yt.morphTargetsCount!==Ne)&&(ve=!0):(ve=!0,Yt.__version=Z.version);let Jn=Yt.currentProgram;ve===!0&&(Jn=Hc(Z,k,H));let $r=!1,Qn=!1,aa=!1;const Je=Jn.getUniforms(),li=Yt.uniforms;if(J.useProgram(Jn.program)&&($r=!0,Qn=!0,aa=!0),Z.id!==b&&(b=Z.id,Qn=!0),$r||S!==R){J.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Je.setValue(U,"projectionMatrix",R.projectionMatrix),Je.setValue(U,"viewMatrix",R.matrixWorldInverse);const Vn=Je.map.cameraPosition;Vn!==void 0&&Vn.setValue(U,It.setFromMatrixPosition(R.matrixWorld)),Q.logarithmicDepthBuffer&&Je.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Je.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,Qn=!0,aa=!0)}if(H.isSkinnedMesh){Je.setOptional(U,H,"bindMatrix"),Je.setOptional(U,H,"bindMatrixInverse");const Dn=H.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Je.setValue(U,"boneTexture",Dn.boneTexture,_t))}H.isBatchedMesh&&(Je.setOptional(U,H,"batchingTexture"),Je.setValue(U,"batchingTexture",H._matricesTexture,_t),Je.setOptional(U,H,"batchingIdTexture"),Je.setValue(U,"batchingIdTexture",H._indirectTexture,_t),Je.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&Je.setValue(U,"batchingColorTexture",H._colorsTexture,_t));const hi=Y.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&ht.update(H,Y,Jn),(Qn||Yt.receiveShadow!==H.receiveShadow)&&(Yt.receiveShadow=H.receiveShadow,Je.setValue(U,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(li.envMap.value=Lt,li.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&k.environment!==null&&(li.envMapIntensity.value=k.environmentIntensity),Qn&&(Je.setValue(U,"toneMappingExposure",_.toneMappingExposure),Yt.needsLights&&K2(li,aa),ut&&Z.fog===!0&&st.refreshFogUniforms(li,ut),st.refreshMaterialUniforms(li,Z,W,q,g.state.transmissionRenderTarget[R.id]),Rl.upload(U,Ld(Yt),li,_t)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Rl.upload(U,Ld(Yt),li,_t),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Je.setValue(U,"center",H.center),Je.setValue(U,"modelViewMatrix",H.modelViewMatrix),Je.setValue(U,"normalMatrix",H.normalMatrix),Je.setValue(U,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Dn=Z.uniformsGroups;for(let Vn=0,qh=Dn.length;Vn<qh;Vn++){const ar=Dn[Vn];re.update(ar,Jn),re.bind(ar,Jn)}}return Jn}function K2(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function J2(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,k,Y){const Z=lt.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),lt.get(R.texture).__webglTexture=k,lt.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){const Y=lt.get(R);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0};const Q2=U.createFramebuffer();this.setRenderTarget=function(R,k=0,Y=0){C=R,T=k,A=Y;let Z=!0,H=null,ut=!1,At=!1;if(R){const Lt=lt.get(R);if(Lt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(U.FRAMEBUFFER,null),Z=!1;else if(Lt.__webglFramebuffer===void 0)_t.setupRenderTarget(R);else if(Lt.__hasExternalTextures)_t.rebindTextures(R,lt.get(R.texture).__webglTexture,lt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Wt=R.depthTexture;if(Lt.__boundDepthTexture!==Wt){if(Wt!==null&&lt.has(Wt)&&(R.width!==Wt.image.width||R.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(R)}}const Zt=R.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(At=!0);const Kt=lt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Kt[k])?H=Kt[k][Y]:H=Kt[k],ut=!0):R.samples>0&&_t.useMultisampledRTT(R)===!1?H=lt.get(R).__webglMultisampledFramebuffer:Array.isArray(Kt)?H=Kt[Y]:H=Kt,P.copy(R.viewport),N.copy(R.scissor),O=R.scissorTest}else P.copy(Rt).multiplyScalar(W).floor(),N.copy(Qt).multiplyScalar(W).floor(),O=le;if(Y!==0&&(H=Q2),J.bindFramebuffer(U.FRAMEBUFFER,H)&&Z&&J.drawBuffers(R,H),J.viewport(P),J.scissor(N),J.setScissorTest(O),ut){const Lt=lt.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Lt.__webglTexture,Y)}else if(At){const Lt=k;for(let Zt=0;Zt<R.textures.length;Zt++){const Kt=lt.get(R.textures[Zt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Zt,Kt.__webglTexture,Y,Lt)}}else if(R!==null&&Y!==0){const Lt=lt.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Lt.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(R,k,Y,Z,H,ut,At,Nt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt){J.bindFramebuffer(U.FRAMEBUFFER,Lt);try{const Zt=R.textures[Nt],Kt=Zt.format,Wt=Zt.type;if(!Q.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-Z&&Y>=0&&Y<=R.height-H&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Nt),U.readPixels(k,Y,Z,H,Vt.convert(Kt),Vt.convert(Wt),ut))}finally{const Zt=C!==null?lt.get(C).__webglFramebuffer:null;J.bindFramebuffer(U.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(R,k,Y,Z,H,ut,At,Nt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt)if(k>=0&&k<=R.width-Z&&Y>=0&&Y<=R.height-H){J.bindFramebuffer(U.FRAMEBUFFER,Lt);const Zt=R.textures[Nt],Kt=Zt.format,Wt=Zt.type;if(!Q.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const de=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,de),U.bufferData(U.PIXEL_PACK_BUFFER,ut.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Nt),U.readPixels(k,Y,Z,H,Vt.convert(Kt),Vt.convert(Wt),0);const Pe=C!==null?lt.get(C).__webglFramebuffer:null;J.bindFramebuffer(U.FRAMEBUFFER,Pe);const nn=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ox(U,nn,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,de),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ut),U.deleteBuffer(de),U.deleteSync(nn),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,Y=0){const Z=Math.pow(2,-Y),H=Math.floor(R.image.width*Z),ut=Math.floor(R.image.height*Z),At=k!==null?k.x:0,Nt=k!==null?k.y:0;_t.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,At,Nt,H,ut),J.unbindTexture()};const tg=U.createFramebuffer(),eg=U.createFramebuffer();this.copyTextureToTexture=function(R,k,Y=null,Z=null,H=0,ut=null){ut===null&&(H!==0?(ic("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=H,H=0):ut=0);let At,Nt,Lt,Zt,Kt,Wt,de,Pe,nn;const He=R.isCompressedTexture?R.mipmaps[ut]:R.image;if(Y!==null)At=Y.max.x-Y.min.x,Nt=Y.max.y-Y.min.y,Lt=Y.isBox3?Y.max.z-Y.min.z:1,Zt=Y.min.x,Kt=Y.min.y,Wt=Y.isBox3?Y.min.z:0;else{const hi=Math.pow(2,-H);At=Math.floor(He.width*hi),Nt=Math.floor(He.height*hi),R.isDataArrayTexture?Lt=He.depth:R.isData3DTexture?Lt=Math.floor(He.depth*hi):Lt=1,Zt=0,Kt=0,Wt=0}Z!==null?(de=Z.x,Pe=Z.y,nn=Z.z):(de=0,Pe=0,nn=0);const Ne=Vt.convert(k.format),Yt=Vt.convert(k.type);let Ke;k.isData3DTexture?(_t.setTexture3D(k,0),Ke=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(_t.setTexture2DArray(k,0),Ke=U.TEXTURE_2D_ARRAY):(_t.setTexture2D(k,0),Ke=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const ve=U.getParameter(U.UNPACK_ROW_LENGTH),Jn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),$r=U.getParameter(U.UNPACK_SKIP_PIXELS),Qn=U.getParameter(U.UNPACK_SKIP_ROWS),aa=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,He.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,He.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Zt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Kt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Wt);const Je=R.isDataArrayTexture||R.isData3DTexture,li=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){const hi=lt.get(R),Dn=lt.get(k),Vn=lt.get(hi.__renderTarget),qh=lt.get(Dn.__renderTarget);J.bindFramebuffer(U.READ_FRAMEBUFFER,Vn.__webglFramebuffer),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,qh.__webglFramebuffer);for(let ar=0;ar<Lt;ar++)Je&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,lt.get(R).__webglTexture,H,Wt+ar),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,lt.get(k).__webglTexture,ut,nn+ar)),U.blitFramebuffer(Zt,Kt,At,Nt,de,Pe,At,Nt,U.DEPTH_BUFFER_BIT,U.NEAREST);J.bindFramebuffer(U.READ_FRAMEBUFFER,null),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||R.isRenderTargetTexture||lt.has(R)){const hi=lt.get(R),Dn=lt.get(k);J.bindFramebuffer(U.READ_FRAMEBUFFER,tg),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,eg);for(let Vn=0;Vn<Lt;Vn++)Je?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,hi.__webglTexture,H,Wt+Vn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,hi.__webglTexture,H),li?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dn.__webglTexture,ut,nn+Vn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Dn.__webglTexture,ut),H!==0?U.blitFramebuffer(Zt,Kt,At,Nt,de,Pe,At,Nt,U.COLOR_BUFFER_BIT,U.NEAREST):li?U.copyTexSubImage3D(Ke,ut,de,Pe,nn+Vn,Zt,Kt,At,Nt):U.copyTexSubImage2D(Ke,ut,de,Pe,Zt,Kt,At,Nt);J.bindFramebuffer(U.READ_FRAMEBUFFER,null),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else li?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Ke,ut,de,Pe,nn,At,Nt,Lt,Ne,Yt,He.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Ke,ut,de,Pe,nn,At,Nt,Lt,Ne,He.data):U.texSubImage3D(Ke,ut,de,Pe,nn,At,Nt,Lt,Ne,Yt,He):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ut,de,Pe,At,Nt,Ne,Yt,He.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ut,de,Pe,He.width,He.height,Ne,He.data):U.texSubImage2D(U.TEXTURE_2D,ut,de,Pe,At,Nt,Ne,Yt,He);U.pixelStorei(U.UNPACK_ROW_LENGTH,ve),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Jn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,$r),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,aa),ut===0&&k.generateMipmaps&&U.generateMipmap(Ke),J.unbindTexture()},this.initRenderTarget=function(R){lt.get(R).__webglFramebuffer===void 0&&_t.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?_t.setTextureCube(R,0):R.isData3DTexture?_t.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?_t.setTexture2DArray(R,0):_t.setTexture2D(R,0),J.unbindTexture()},this.resetState=function(){T=0,A=0,C=null,J.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}}const Os=12,Gn=9,Tr=8,wo=Math.PI*Tr/2,ac=2*(Os+Gn+wo),pi=2*ac,Xo=-ac-Gn,cc=2*pi+7,Bs=4.1,Po=[8.4,14,19.8],Vl=be.clamp;function Fr(n){if(n<0)return 8.4*Vl((n-Xo)/(-Xo-7),0,1);const t=Math.min(1,Math.floor(n/pi));return Po[t]+(Po[t+1]-Po[t])*Vl((n-t*pi-7)/(pi-14),0,1)}function Gl(n,t=0){let e=be.euclideanModulo(n+Gn,pi);const i=e<ac?1:-1;i<0&&(e-=ac);let s=Os,r=Gn,o=0;e<2*Gn?r=e-Gn:e<2*Gn+wo?o=(e-2*Gn)/Tr:e<2*Gn+wo+2*Os?(o=Math.PI/2,s=Os-(e-2*Gn-wo)):(s=-Os,o=Math.PI/2+(e-2*Gn-wo-2*Os)/Tr);const a=i*Math.cos(o),c=i*Math.sin(o);return{x:s*i+a*(Tr+t),z:r*i+c*(Tr+t),nx:a,nz:c,y:Fr(n)}}function im(n,t){const e=Math.abs(n),i=Math.abs(t),s=e-Os,r=i-Gn,o=Math.hypot(Math.max(0,s),Math.max(0,r))-Tr,a=r<=0?i:s<=0?Gn+wo+Os-e:Gn+Tr*Math.atan2(r,s);return{s:(t<0?-1:1)*(n>=0?a:ac-a),offset:o}}function Pc(n,t,e){if(Math.abs(n)>25||Math.abs(t)>22)return;const{s:i,offset:s}=im(n,t);if(Math.abs(s)>Bs+.001)return;let r,o=1/0;for(let a=-1;a<=2;a++){const c=i+a*pi;if(c<Xo-.001||c>cc+.001)continue;const l=Math.abs(e-Fr(c));l<o&&(o=l,r=c)}return r}function Wl(n){return Po.findIndex(t=>Math.abs(t-n)<.75)}function sm(n,t){return n>=10&&n<=20&&Math.abs(t)<=7}function Ou(n,t,e){const i=Wl(e);if(i>=0&&(Math.abs(n)<=15&&Math.abs(t)<=12||sm(n,t)))return Po[i];const s=Pc(n,t,e);return s===void 0?void 0:Fr(s)}function Bu(n,t,e,i){const s=Pc(n,t,e+i*.5);return s!==void 0&&Fr(s)>e+.002&&Fr(s)<e+i+.43?!1:!(n>=15&&n<16&&Math.abs(t)<=7&&Po.some(r=>r>e+.002&&r<e+i+.43))}function l5(n,t,e,i){const s=Wl(e);if(s>=0){if(sm(n,t)&&Math.abs(t)<=7-i&&(s<2||Math.abs(t)<=6.4-i))return!0;if(Math.abs(n)<=15-i&&Math.abs(t)<=12-i){if(s<2&&Math.abs(n)>11-i&&Math.abs(t)>8.95-i)return!1;if(s===2)return Math.abs(n)<=11.3-i&&Math.abs(t)<=11.9-i||n>8&&Math.abs(t)<=6.4-i;if(s===1&&n<-12.8+i)return!1;for(const o of[-1,1]){const a=s===1?n+8:Math.abs(n+7.5)-3;if(Math.hypot(a,t-3.1*o)<i+.25)return!1}return!0}}const r=Pc(n,t,e);return r!==void 0&&Math.abs(Fr(r)-e)<1.32&&Math.abs(im(n,t).offset)<=Bs-i&&r<=cc-i}function h5(n,t,e,i){const s=Pc(n.x,n.z,n.y);if(s===void 0||Math.abs(n.y-Fr(s))>.6||Math.abs(e)<.25)return t;const r=Gl(s),o=-Math.sin(t)*r.nz+Math.cos(t)*r.nx;if(Math.abs(o)<.66)return t;const a=Math.sign(e*o),c=Gl(Vl(s+a*3.4,Xo,cc)),h=Math.atan2((c.x-n.x)*Math.sign(e),(c.z-n.z)*Math.sign(e))-t;return t+Vl(Math.atan2(Math.sin(h),Math.cos(h)),-i*2,i*2)}function f5(n){const t=[],e=[],i=[Xo,cc,0,pi,2*pi];for(let a=Xo;a<cc;a+=.65)i.push(a);for(let a=0;a<3;a++)i.push(a*pi-7,a*pi+7);i.sort((a,c)=>a-c);const s=new Ht;for(let a=1;a<i.length;a++){let c=function(x,p,g,y,v){s.setHex(v);for(const _ of[0,1,2,2,1,3]){const M=_<2?d:u,T=_%2?p:x;t.push(M.x+M.nx*T,M.y+(_%2?y:g),M.z+M.nz*T),e.push(s.r,s.g,s.b)}};const l=i[a-1],h=i[a],f=(l+h)/2;if(h-l<1e-5)continue;const d=Gl(l),u=Gl(h),m=d.x<0?16734731:11780821;c(-Bs,Bs,0,0,m),c(-Bs,Bs,-.39,-.39,11807252),Math.floor(f/3)%2===0&&c(-.075,.075,.016,.016,16764724);for(const x of[-1,1]){const p=Bs*x,g=p-x*.22,y=x<0&&Math.abs(f-Math.round(f/pi)*pi)<7;c(p,p,-.39,0,13185554),!y&&(c(g,g,0,.81,m),c(p,p,0,.81,m),c(p,g,.81,.81,16763688),c(p+x*.013,p+x*.013,.31,.45,Math.floor(f/2)%2?1202877:472441),c(g,g-x*.13,.017,.017,1917812))}}const r=new on;r.setAttribute("position",new ce(t,3)),r.setAttribute("color",new ce(e,3)),r.computeVertexNormals();const o=new fe(r,new Ze({vertexColors:!0,side:An,roughness:.48}));o.castShadow=o.receiveShadow=!0,n.add(o)}const ku=["Golden Retriever","Labrador","Schäferhund","Dalmatiner","Husky","Beagle","Dackel","Border Collie","Bernhardiner","Pudel","Corgi"],rm="monster-wheels.stableDog";let Lo=0,Ra=0;try{Lo=Math.max(0,ku.indexOf(localStorage.getItem(rm)||""))}catch{}const u5=15114558,Vp=16770730,pr=16775402,mr=2433322,Gp=11888689,d5=new kn(.5,12,8),p5=new In(.5,1,8),om=new Ze({roughness:.82}),Fe=new ee,za=new ai(d5,om,128),Oa=new ai(p5,om,2);Fe.add(za,Oa);const Xl=document.createElement("canvas");Xl.width=Xl.height=64;const Hu=Xl.getContext("2d"),Vu=Hu.createRadialGradient(32,32,1,32,32,32);Vu.addColorStop(0,"#22150899");Vu.addColorStop(1,"#22150800");Hu.fillStyle=Vu;Hu.fillRect(0,0,64,64);const ql=new fe(new Kn(1.25,2.1),new xn({map:new sr(Xl),transparent:!0,depthWrite:!1}));ql.rotation.x=-Math.PI/2;Fe.add(ql);for(const n of[za,Oa])n.frustumCulled=!1,n.castShadow=!0,n.setColorAt(0,new Ht),n.instanceMatrix.setUsage(Ec);const xo=new ze,m5=new Ht,cn=new ze,_a=new ze,gr=new ze;function $f(n,t,e=!1){const i=n===0,s=n===1,r=n===2,o=n===3,a=n===4,c=n===5,l=n===6,h=n===7,f=n===8,d=n===9,u=n===10,m=l||u,x=r||a||u||h,p=[u5,3680288,3353900,pr,5400188,Gp,10110499,mr,11752486,16107401,15108139][n],g=i?Vp:s||l||d?p:r?12748618:pr,y=i?13072936:c||l?7877411:u?p:d?12023626:s?2366748:mr,v=c||r?Gp:f?pr:p,_=m?.34:.59,M=l?.58:u?.445:.405,T=M+.09,A=e?0:Math.sin(t),C=e?0:.032*Math.abs(A),b=_+C;Fe.scale.setScalar([1.13,1.1,1.15,1.04,1.07,.83,.76,1,1.34,.9,.86][n]),za.count=Oa.count=0;function S(O,B,F,G,q,W,ct,gt,Rt=0,Qt=0,le=za){xo.position.set(O,B,F),xo.rotation.set(Rt,0,Qt),xo.scale.set(G,q,W),xo.updateMatrix(),gt&&xo.matrix.premultiply(gt.matrix),le.setMatrixAt(le.count,xo.matrix),le.setColorAt(le.count++,m5.setHex(ct))}if(S(0,b,0,.49,m?.41:.535,M*2+.48,p),S(0,b-.078,.07,.456,.385,M*2+.29,g),S(0,b+.031,M,.515,.59,.475,g),c&&S(0,b+.117,-.056,.504,.383,.797,mr),i||h||f)for(let O=-2;O<=2;O++)S(O*.084,b+.02,M+.18,.155,.51-.045*Math.abs(O),.166,g,void 0,.31,-O*.13);if(o)for(let O=0;O<15;O++){const B=O*2.39,F=.43*Math.sin(O*1.83),G=Math.sqrt(1-(F/.65)**2);S(.232*Math.sin(B)*G,b+.25*Math.cos(B)*G,F,.137,.134,.15,mr)}_a.position.set(0,b+.127,-M-.09),_a.rotation.set((u?.76:.27)+.13*Math.cos(t),.51*Math.sin(t*1.2),0),_a.updateMatrix();for(let O=0;O<=(u?4:12);O++){const B=O*.5,F=(i||h||a?.187:.125)-B*.009;S(0,(a?.016:.005)*B*B,-B*.095+(a?.009*B*B:0),F,F*1.35,.18,B>=5&&(c||h||a)?pr:p,_a,-.43)}d&&S(0,.19,-.58,.26,.26,.26,p,_a);for(const O of[-1,1])for(const B of[-1,1]){const F=O*B*A;gr.position.set(O*.149,b,B*M),gr.rotation.x=F*.5,gr.updateMatrix();const G=_-.053;S(0,-G*.315,0,.198,G*.87,.227,B===1?g:p,gr),S(0,-G*.73,0,.124,G*.59,.135,g,gr),S(0,-G,.052,.171,.133,.216,g,gr),d&&S(0,-G*.77,0,.204,.204,.195,p,gr)}cn.position.set(0,b+(m?.312:.383),T+.055),cn.rotation.set(.055+.046*Math.sin(t),.14*Math.sin(t*.36),e?.087:.049*Math.cos(t*.55)),cn.updateMatrix(),S(0,-.17,-.082,.395,.5,.396,g,cn,-.42),S(0,-.157,-.063,.45,.115,.45,h||s?2145229:14365749,cn),S(0,-.216,.168,.112,.115,.043,16759593,cn),S(0,.049,0,.531,.511,.512,v,cn),d&&S(0,.25,-.02,.556,.323,.5,p,cn),(c||h||u||a)&&S(0,.083,.194,.113,.36,.139,pr,cn);for(const O of[-1,1])x?(S(O*.179,.325,-.026,.255,u?.431:.338,.204,p,cn,-.16,-O*.238,Oa),S(O*.198,.309,.021,.108,.188,.079,u?16760468:10185563,cn,-.17,-O*.23)):(S(O*.255,.019,-.034,.177,.434,.297,y,cn,.16,-O*.19),S(O*.285,-.091,-.033,.172,.252,.252,y,cn)),(a||f||r||o&&O===1)&&S(O*.137,.089,.171,.21,.227,.135,a?pr:mr,cn),S(O*.117,.085,.23,.087,.096,.073,a?1674188:1183510,cn),S(O*.114,.106,.262,.025,.026,.014,pr,cn);const P=r||s?mr:i?Vp:g,N=l||r?.46:.383;S(0,-.066,.282,.252,.142,.252,mr,cn),S(0,-.132,.341,.11,.14,.073,16085891,cn,-.23),S(0,-.004,.279,.282,.167,2*(N-.222),P,cn),S(0,.031,N,.148,.098,.109,1644059,cn);for(const O of[za,Oa])O.instanceMatrix.needsUpdate=!0,O.instanceColor.needsUpdate=!0}const Wp=new Qo([[29,4.6],[31,2],[39,.2],[47,.6],[49,4.1],[46,6.6],[36,7],[30.4,6.3]].map(([n,t])=>new I(n,.049,t)),!0),C0=new I;function g5(n,t,e){if(Fe.parent||n.add(Fe),Fe.visible=(e.x-38)**2+(e.z-3)**2<93**2,!Fe.visible)return;const i=Math.max(0,t-Ra)/23%1;if(Wp.getPointAt(i,Fe.position),Wp.getTangentAt(i,C0),Fe.rotation.y=Math.atan2(C0.x,C0.z),t<Ra){const s=Math.atan2(e.x-Fe.position.x,e.z-Fe.position.z)-Fe.rotation.y;Fe.rotation.y+=Math.atan2(Math.sin(s),Math.cos(s))*be.smoothstep(Ra-t,0,.47)}$f(Lo,t*9,t<Ra)}let jf=[];function x5(n){const t=new Jo,e=new Cc(-1.35,1.35,.95,-.95,.1,12);t.background=new Ht(13168362);const i=new Nr(16773081,2.1);i.position.set(-2,4,3),t.add(i,new Rc(16777215,16762786,1.87));const s=Fe.parent,r=Fe.visible,o=Fe.position.clone(),a=Fe.rotation.y,c=new bs(216,152),l=n.getRenderTarget(),h=new Uint8Array(32832*4);c.texture.colorSpace=dn;try{t.add(Fe),Fe.visible=!0,ql.visible=!1,Fe.position.set(0,0,0),Fe.rotation.y=.78,n.setRenderTarget(c),jf=ku.map((f,d)=>{$f(d,0,!0);const u=d===6||d===10?.56:.78;e.position.set(0,u+1.17,5),e.lookAt(0,u,0),e.zoom=1.04/Fe.scale.x,e.updateProjectionMatrix(),n.render(t,e),n.readRenderTargetPixels(c,0,0,216,152,h);const m=document.createElement("canvas");m.width=216,m.height=152;const x=m.getContext("2d"),p=x.createImageData(216,152);for(let g=0;g<152;g++)p.data.set(h.subarray(g*864,(g+1)*864),(151-g)*864);return x.putImageData(p,0,0),m})}finally{n.setRenderTarget(l),c.dispose(),Fe.removeFromParent(),s?.add(Fe),Fe.position.copy(o),Fe.rotation.y=a,ql.visible=!0,Fe.visible=r,$f(Lo,0)}}function _5(n,t,e){jf.length||x5(n);const i=document.createElement("div");i.className="breeds",t.append(i),ku.forEach((r,o)=>{const a=document.createElement("button");a.setAttribute("aria-pressed",String(o===Lo)),a.append(jf[o],(o===Lo?"✓ ":"")+r),a.onclick=()=>{Lo=o,Ra=performance.now()*.001+1.4;try{localStorage.setItem(rm,r)}catch{}e()},i.append(a)});const s=document.createElement("button");s.textContent="Zurück",s.className="dogBack",s.onclick=e,i.append(s)}const va=new I;function ui(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;va.copy(t),va[i]=0,va.normalize();const l=.5*o/(o+a),h=1-va.angleTo(n)/c;return Math.sign(va[e])===1?h*l:a/(o+a)+l+l*(1-h)}class ea extends ts{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new I,l=new I,h=new I(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=f.length/6,x=new I,p=.5/o;for(let g=0,y=0;g<f.length;g+=3,y+=2)switch(c.fromArray(f,g),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),f[g+0]=h.x*Math.sign(c.x)+l.x*r,f[g+1]=h.y*Math.sign(c.y)+l.y*r,f[g+2]=h.z*Math.sign(c.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/m)){case 0:x.set(1,0,0),u[y+0]=ui(x,l,"z","y",r,i),u[y+1]=1-ui(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),u[y+0]=1-ui(x,l,"z","y",r,i),u[y+1]=1-ui(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),u[y+0]=1-ui(x,l,"x","z",r,t),u[y+1]=ui(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),u[y+0]=1-ui(x,l,"x","z",r,t),u[y+1]=1-ui(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),u[y+0]=1-ui(x,l,"x","y",r,t),u[y+1]=1-ui(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),u[y+0]=ui(x,l,"x","y",r,t),u[y+1]=1-ui(x,l,"y","x",r,e);break}}static fromJSON(t){return new ea(t.width,t.height,t.depth,t.segments,t.radius)}}const Ba=[];function v5(n,t){const e=Ba.length,i=["woman","man","pram","dog","kid","man","dog","woman","kid","pram","man"][e%11];Ba.push({x:n,z:t,y:.235,axis:0,length:i==="pram"?5.7:6.5,id:e,kind:i})}function M5(n){const t=(f,d,u,m,x="army")=>Ba.push({x:d-275,z:-270-f,y:.055,axis:m,length:u,id:Ba.length,kind:x});t(-12,-6.8,0,0,"guard");for(const f of[-9,9])t(f,-23,10,Math.PI/2);for(const f of[-54,-26,4])t(f,-112,10,0);t(-68,-69,47,Math.PI/2),t(21,-62,21,Math.PI/2),t(-30,-46,14,0),t(31,-97,11,0);const e=[new ts,new kn(.5,8,6),new ea(1,1,1,1,.22)].map((f,d)=>{const u=new ai(f,new Ze({roughness:.72}),[2400,1600,800][d]);return u.instanceMatrix.setUsage(Ec),u.frustumCulled=!1,u.setColorAt(0,new Ht),n.add(u),u}),i=new ze,s=new ze,r=new me,o=new Ht,a=2106676,c=3484202,l=5661758;function h(f,d,u,m,x,p,g,y=0,v=0,_=0){s.position.set(f,d,u),s.scale.set(m,x,p),s.rotation.set(v,0,_),s.updateMatrix();const M=e[y],T=M.count++;M.setMatrixAt(T,r.multiplyMatrices(i.matrix,s.matrix)),M.setColorAt(T,o.setHex(g))}return(f,d)=>{for(const u of e)u.count=0;for(const{x:u,y:m,z:x,axis:p,length:g,id:y,kind:v}of Ba){if((u-d.x)**2+(x-d.z)**2>(g+83)**2)continue;const _=v==="guard",M=_||v==="army",T=v==="pram",A=v==="dog",C=v==="kid",b=T||v==="woman"||A&&y%2===0,S=(f*(1.12+.09*(y%4))+y*5.73)%(4*g||1),P=g-Math.abs(S-2*g),N=_?0:Math.sin(f*5.3+y),O=[16760713,12153157,15901293,8735541][y%4],B=[7552551,3284768,16760147,2696757,10701611][y%5],F=M?l:[16021046,3172296,12858982,1219987,16761660,8802230][y%6],G=M?3622707:2571095;if(i.position.set(u+Math.sin(p)*P,m+(_?.18:.033*Math.abs(N)),x+Math.cos(p)*P),i.rotation.y=_?.86+.46*Math.sin(f*.83):p+(S>2*g?Math.PI:0),i.scale.setScalar(C?.69:M?1.06:b?.97:1),i.updateMatrix(),h(0,1.05,0,.51,.69,.36,F,2),h(0,1.55,0,.46,.5,.44,O,1),h(0,1.73,-.04,.5,.24,.49,M?l:B,1),b&&h(0,1.5,-.17,.48,.56,.23,B,2),M){h(0,1.71,.19,.44,.05,.27,l),h(0,1.08,.16,.44,.43,.09,3687471),h(0,.82,0,.53,.095,.38,a);for(let q=0;q<3;q++)h((q-1)*.142,1,.23,.125,.18,.07,7831900)}C&&h(0,1.15,-.22,.44,.51,.24,16734259,2),h(0,1.46,.209,.081,.017,.02,c);for(const q of[-1,1]){h(q*.088,1.56,.207,.043,.063,.029,a,1);const W=_||T?-.39:A&&q===1?-.22:q*N*.2;h(q*.329,1.1,-W*.52,.157,.53,.18,F,0,W*2),h(q*.329,.86+Math.abs(W)*.37,-W,.16,.18,.16,O,1),h(.135*q,_?.74:.43,_?.29:q*N*.153,.204,_?.52:.75,.23,G,0,_?Math.PI/2:-q*N*.4),h(.135*q,_?.48:.099,_?.49:.06+q*N*.29,.222,_?.53:.16,.32,c)}if(T){h(0,1,.43,.73,.056,.06,a),h(0,.67,.95,.72,.44,.85,1934745,2),h(0,.92,1.2,.74,.53,.54,3761573,1),h(0,.89,.86,.27,.25,.27,O,1);for(const q of[-1,1]){h(q*.33,.68,.67,.042,.86,.045,a,0,-.7);for(const W of[-1,1])h(q*.34,.154,.93+W*.35,.105,.32,.32,a,1)}}if(A){const q=y%2?10706227:15381361;h(.43,.664,.49,.027,.79,.026,a,0,-.97,.25),h(.55,.35,.82,.32,.36,.71,q,1),h(.55,.56,1.15,.37,.38,.38,q,1),h(.55,.51,1.35,.17,.13,.14,a,1),h(.55,.47,1.04,.36,.073,.29,15155250),h(.55,.49,.44,.081,.39,.083,q,0,-.8,N*.45);for(const W of[-1,1]){h(.55+W*.167,.575,1.13,.098,.28,.16,c,1);for(const ct of[-1,1])h(.55+W*.1,.164,.82+ct*.224,.09,.31,.095,q,0,N*ct*W*.44)}}}for(const u of e)u.instanceMatrix.needsUpdate=!0,u.instanceColor.needsUpdate=!0}}function y5(n,t,e){const i=[];let s=812;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=new m_({vertexColors:!0,side:An}),a=[16763444,16746560,16772597,11835135].map(h=>new Ht(h)),c=new Ht(3429929),l=new Ht(10144328);for(let h=55;h<226;h+=60)for(let f=80;f<530;f+=60){const d=[],u=[];for(let p=0;p<78;p++){const g=h+r()*60,y=f+r()*60,v=a[Math.floor(r()*4)],_=r()<.28;for(let M=0;M<12;M++){const T=g+r()*4,A=y+r()*3;if(T>105&&T<135&&A>513||T>227||A>529||e(T,A)||Math.hypot(T-88,A-122)<10)continue;const C=t(T,A)-.02,b=.16+r()*.32;for(let S=0;S<3;S++){const P=S*2+M,N=Math.sin(P)*.09,O=Math.cos(P)*.09;d.push(T-N,C,A-O,T+N,C,A+O,T+O*2,C+b,A-N*2),u.push(c.r,c.g,c.b,c.r,c.g,c.b,l.r,l.g,l.b)}if(_&&M%2===0){const S=C+b+.04;d.push(T-.12,S,A,T,S-.16,A,T+.12,S,A,T,S,A+.12,T,S-.16,A,T,S,A-.12);for(let P=0;P<6;P++)u.push(v.r,v.g,v.b)}}}const m=new on;m.setAttribute("position",new ce(d,3)),m.setAttribute("color",new ce(u,3)),m.computeVertexNormals(),m.computeBoundingSphere();const x=new fe(m,o);n.add(x),i.push(x)}return h=>{for(const f of i)f.visible=h.distanceToSquared(f.geometry.boundingSphere.center)<11025}}function S5(n){const t=document.createElement("canvas");t.width=1024,t.height=512;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,512);for(const[o,a]of[[0,"#2452a2"],[.28,"#54a5ea"],[.415,"#90cdf8"],[.475,"#cce4f6"],[.5,"#ffdfad"],[.54,"#d3e6ee"],[.72,"#bed0ce"],[1,"#485746"]])i.addColorStop(o,a);e.fillStyle=i,e.fillRect(0,0,1024,512);for(let o=0;o<42;o++){const a=o*173%1024,c=95+o*47%144;for(let l=0;l<7;l++){const h=a+10*l,f=9+9*Math.sin(l*.5)+5*Math.sin(o+3*l),d=e.createRadialGradient(h,c,1,h,c,f);d.addColorStop(0,"#ffffffe0"),d.addColorStop(.52,"#fff9ec96"),d.addColorStop(1,"#ffffff00"),e.fillStyle=d,e.globalAlpha=.44,e.fillRect(h-f,c-f,2*f,2*f)}}e.globalAlpha=1;for(let o=0;o<16;o++){const a=o*317%950+28,c=140+o*43%84,l=e.createLinearGradient(0,c-9,0,c+7);l.addColorStop(0,"#fff8ed94"),l.addColorStop(1,"#dae3ff00"),e.fillStyle=l;for(let h=0;h<6;h++)e.beginPath(),e.ellipse(a+h*7,c-Math.sin(h*.8)*3,12+h,4+Math.sin(h)*2,0,0,Math.PI*2),e.fill()}const s=e.createRadialGradient(108,112,3,108,112,80);s.addColorStop(0,"#fffffa"),s.addColorStop(.14,"#fffde6"),s.addColorStop(.19,"#fff6cab0"),s.addColorStop(.47,"#ffeabe47"),s.addColorStop(1,"#ffffef00"),e.fillStyle=s,e.fillRect(28,32,160,160);for(let o=0;o<3;o++){const a=e.createLinearGradient(0,226+o*10,0,274);a.addColorStop(0,["#9bb2cb","#8daaba","#739698"][o]),a.addColorStop(1,"#d3e6ee"),e.fillStyle=a,e.beginPath(),e.moveTo(0,276);for(let c=0;c<=1024;c++){const l=c*Math.PI/512+o*2.3,h=6*Math.sin(6*l)+3*Math.cos(13*l)+2*Math.sin(32*l)+Math.cos(55*l);e.lineTo(c,243+o*9+h*(1-o*.26))}if(e.lineTo(1024,276),e.fill(),o===0)for(let c=0;c<21;c++){const l=c*173%1024,h=217+Math.sin(c*12.23)*8;for(const f of[-1024,0,1024]){const d=l+f;for(const u of[-1,1]){const m=e.createLinearGradient(0,h,0,255);m.addColorStop(0,u<0?"#c9dded":"#89accd"),m.addColorStop(1,"#dae9f2"),e.fillStyle=m,e.beginPath(),e.moveTo(d,h),e.lineTo(d+u*54,255),e.lineTo(d-3,255),e.fill(),e.fillStyle=u<0?"#f6fbff":"#d6e8f5",e.beginPath(),e.moveTo(d,h),e.lineTo(d+u*11,h+7.8),e.lineTo(d+u*6,h+6),e.lineTo(d+u*3,h+8),e.lineTo(d,h+5),e.fill()}}}}const r=new sr(t);r.mapping=zl,r.colorSpace=dn,n.background=n.environment=r,n.environmentIntensity=.72}function b5(){const n=new Uint8Array(65536);let t=19;for(let s=0;s<n.length;s++)t=t*16807%2147483647,n[s]=t%256;const e=new O1(n,256,256,yh);e.wrapS=e.wrapT=ja,e.minFilter=Ig,e.generateMipmaps=!0,e.magFilter=Ai,e.needsUpdate=!0;const i=new Ze({vertexColors:!0,roughness:.89});return i.onBeforeCompile=s=>{s.uniforms.lightMask={value:am},s.uniforms.grain={value:e},s.vertexShader=`attribute float rut; varying float trail; varying vec3 land;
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
 `)},i}const js=document.createElement("canvas");js.width=1024;js.height=2048;const We=js.getContext("2d");We.fillStyle="#fff";We.fillRect(0,0,js.width,js.height);We.scale(js.width/720,js.height/1560);We.translate(240,660);const am=new sr(js);am.flipY=!1;function cm(n,t,e,i){We.save(),We.translate(n,t),We.rotate(-.66),We.fillStyle="rgba(35,58,87,.39)",We.beginPath(),We.ellipse(e*.34,0,e*.4+i*.35,i,0,0,Math.PI*2),We.fill(),We.fillStyle="rgba(17,35,55,.52)",We.beginPath(),We.arc(0,0,i*.64,0,Math.PI*2),We.fill(),We.restore()}function E5(n,t,e,i,s){const r=n+e*.64,o=t-e*.5;We.fillStyle="rgba(46,66,103,.38)",We.beginPath(),We.moveTo(n-i,t+s),We.lineTo(n-i,t-s),We.lineTo(r-i,o-s),We.lineTo(r+i,o-s),We.lineTo(r+i,o+s),We.lineTo(n+i,t+s),We.fill()}function lm(n){n=n.flatMap(([h,f],d)=>{const[u,m]=n[(d+n.length-1)%n.length],[x,p]=n[(d+1)%n.length];return[[(u+4*h+x)/6,(m+4*f+p)/6],[(h+x)/2,(f+p)/2]]});const t=new Qo(n.map(([h,f])=>new I(h,0,f)),!0);t.arcLengthDivisions=4096;const e=t.getLength(),i=Math.ceil(e/2),s=e/i,r=t.getSpacedPoints(i),o=new Map,a=h=>Math.floor(h/20);for(let h=0;h<i;h++){const f=r[h],d=r[h+1];for(let u=a(Math.min(f.x,d.x)-16);u<=a(Math.max(f.x,d.x)+16);u++)for(let m=a(Math.min(f.z,d.z)-16);m<=a(Math.max(f.z,d.z)+16);m++){const x=u*256+m;o.has(x)||o.set(x,[]),o.get(x).push(h)}}function c(h,f,d=!1){const u=o.get(a(h)*256+a(f));if(!u)return 1e3;let m=1/0,x=0;for(const p of u){const g=r[p],y=r[p+1],v=y.x-g.x,_=y.z-g.z,M=h-g.x,T=f-g.z,A=Math.max(0,Math.min(1,(M*v+T*_)/(v*v+_*_))),C=(M-v*A)**2+(T-_*A)**2;C<m&&(m=C,x=(p+A)*s)}return d?x:Math.sqrt(m)}function l(h,f=0){const d=be.euclideanModulo(h,e)/s,u=Math.min(i-1,Math.floor(d)),m=d-u,x=r[u],p=r[u+1],g=r[(u+i-1)%i],y=r[(u+2)%i],v=Math.atan2((p.x-g.x)*(1-m)+(y.x-x.x)*m,(p.z-g.z)*(1-m)+(y.z-x.z)*m);return[x.x+(p.x-x.x)*m+f*Math.cos(v),x.z+(p.z-x.z)*m-f*Math.sin(v),v]}return{lap:e,route:l,nearest:c,samples:r}}const qo=lm([[425,-350],[425,-300],[407,-252],[360,-222],[368,-173],[400,-139],[375,-103],[304,-110],[251,-154],[258,-217],[311,-262],[315,-300],[258,-343],[248,-403],[294,-438],[347,-414],[360,-464],[283,-513],[261,-567],[300,-602],[391,-589],[425,-531],[425,-469],[425,-400]]),ws=lm([[0,48],[0,66],[0,107],[-28,148],[-62,188],[-51,224],[-19,267],[-34,307],[-92,343],[-84,387],[-30,433],[-30,500],[-93,553],[-174,530],[-203,472],[-161,406],[-170,363],[-206,321],[-186,264],[-125,236],[-120,191],[-184,139],[-193,77],[-151,34],[-102,57],[-81,112],[-50,103],[-46,54],[-28,29],[0,30]]),Xt=new Jo,Ut=new ee;S5(Xt);const w5=b5();Xt.fog=new Au(13887214,.00565);Xt.add(Ut,new Rc(14807807,15318172,1.43));const ji=new Nr(16773079,3.02);ji.position.set(-45,70,35);Xt.add(ji,ji.target);ji.castShadow=!0;Object.assign(ji.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:160});ji.shadow.mapSize.set(2048,2048);ji.shadow.normalBias=.035;ji.shadow.radius=2;function T5(n){j5(n),ji.target.position.copy(n),ji.position.copy(n).add(new I(-45,70,35))}const X=Math.PI,De=be.clamp,wt=2700352,bt=1119516,it=16184287,te=16734497,tn=2247016,A5=new ts,P0=new Map;function D(n,t,e,i,s,r,o,a,c=A5){const l=n===Ut?a+16777216:a;P0.has(l)||P0.set(l,new Ze({color:a,roughness:a===tn?.16:a===wt?.36:a===bt?.89:n===Ut?.72:.38,metalness:a===tn?.56:a===wt?.54:.12}));const h=P0.get(l);h.userData.finish||(h.userData.finish=!0,h.onBeforeCompile=d=>{d.vertexShader=`varying float edgeLight;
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
        #include <opaque_fragment>`)});const f=new fe(c,h);return f.position.set(t,e,i),f.scale.set(s,r,o),f.castShadow=f.receiveShadow=!0,n.add(f),f}const Gu=new j1().load("./monster-wheels.webp");Gu.colorSpace=dn;Gu.anisotropy=4;const R5=new xn({map:Gu,alphaTest:.32});function hm(n,t,e,i,s,r=0){const o=new fe(new Kn(s,s/2),R5);o.position.set(t,e,i),o.rotation.y=r,n.add(o)}function qt(n,t,e,i,s,r,o,a=0,c="#132032"){const l=document.createElement("canvas");l.width=1024,l.height=192;const h=l.getContext("2d");h.fillStyle=c,h.fillRect(0,0,1024,192),h.fillStyle="#ff702e",h.fillRect(0,170,1024,22),h.font="italic 1000 130px Arial",h.textAlign="center",h.fillStyle="white",h.fillText(t,512,138,950);const f=new sr(l);f.colorSpace=dn;const d=new fe(new Kn(r,o),new xn({map:f}));d.position.set(e,i,s),d.rotation.y=a,n.add(d)}const Hn=[];function Se(n,t,e,i,s,r,o=0){return Hn.push([n,t,e/2,i/2,o+s+1]),D(Ut,n,o+s/2,t,e,s,i,r)}const Ah=[];function C5(n,t){let e=0;for(const[i,s,r,o,a,c,l]of Nm(n,t)){const h=n-i,f=t-s;if(Math.abs(h)>5||Math.abs(f)>5)continue;const d=Math.max(0,Math.abs(h*c-f*l)-r),u=Math.max(0,Math.abs(h*l+f*c)-o);e=Math.max(e,a*Math.max(0,1-Math.hypot(d,u)/1.12))}return e}const qn={west:-230,east:460,north:-653,south:900};function ms(n,t,e,i=0,s=!1,r=!1,o=!1){return Math.abs(n-120)<14.2+e&&Math.abs(t-529)<15+e&&i>5.9&&i<10.2||!o&&t>500&&i<1&&Xr(n,t)<e&&!na(n,t)||!s&&(r||i<1)&&Nm(n,t).some(([a,c,l,h,f,d,u])=>Math.hypot(Math.max(0,Math.abs((n-a)*d-(t-c)*u)-l),Math.max(0,Math.abs((n-a)*u+(t-c)*d)-h))<e)||t>-426&&t<-394&&i>42&&i<55&&(Math.hypot(n+25,t+406)<5.2+e||Math.hypot(Math.abs(n+25)-6,t+410)<.9+e)||Math.abs(n+275)<e+.6&&Math.abs(t+270)<8+e&&i>2.65&&i<8.5||Math.abs(n+350)<9+e&&Math.abs(t+254)<7+e&&i>1.3&&i<8.3||Math.abs(n+417)<12+e&&[-217,-245,-273].some(a=>Math.abs(t-a)<11+e)&&i>3.1&&i<10.5||n<qn.west+e&&(n<-505+e||t<-413+e||t>-128-e)||n>qn.east-e||t<qn.north+e||t>qn.south-e||K5(n,t).some(([a,c,l,h,f=10])=>i<=f&&Math.hypot(Math.max(0,Math.abs(a-n)-l),Math.max(0,Math.abs(c-t)-h))<e)}const Rs=(n,t)=>ws.nearest(n,t),gs={x:140,z:706,radius:Math.sqrt(172*450/X)};function Ks(n){const t=be.smoothstep(1+Math.cos(n),.045,.33),e=22*Math.sin(3*n+.6)+12*Math.cos(5*n-.8)+7*Math.sin(9*n)+3*Math.cos(16*n);return gs.radius+t*De(e,-36,Math.cos(n)>.8?20:34)}function Xr(n,t){return Math.hypot(n-gs.x,t-gs.z)-Ks(Math.atan2(n-gs.x,t-gs.z))}function na(n,t){return Math.abs(n-140)<1.9&&t>=544&&t<=565}function lc(n){return qu(n)+Math.sin((n-220)*.049)*De((n-220)/40,0,1)*9}function Rh(n){return 235+7*Math.sin((n-350)*.05)}function Lc(n,t){if(n<=350)return Math.min(Math.abs(t-lc(n)),Math.abs(t-Rh(n)));const e=(lc(350)+235)/2;return Math.abs(Math.hypot(n-350,t-e)-(235-e))}function Wu(n){return 140+12*Math.sin((n-540)*.039)*De((540-n)/40,0,1)}const Ch=[[-118,302,26,19],[-112,462,24,16],[-121,347,12,16],[-108,417,15,12],[-145,284,12,13]];function fm(n,t){return Ch.slice(0,2).some(([e,i,s,r])=>Math.hypot((n-e)/s,(t-i)/r)<1.07)}const um=[...Ch,[0,35,5.6,6.4],[0,96,6,9],...Array.from({length:18},(n,t)=>{const[e,i]=ws.route(105+t*(ws.lap-160)/18);return[e,i,5+t%2,5+t%3]})];function Yl(n,t){return 1+.09*Math.sin(3*n+t)+.065*Math.cos(7*n-t)}function zr(n,t){if(n>9||n<-225||t<16||t>565)return 0;for(const[e,i,s,r]of um){if(Math.abs(n-e)>s*1.2||Math.abs(t-i)>r*1.2)continue;const o=(n-e)/s,a=(t-i)/r;if(!(Math.hypot(o,a)/Yl(Math.atan2(a,o),e)>=1.08))return .36*(1-be.smoothstep(Math.hypot(o,a)/Yl(Math.atan2(a,o),e),.45,1.08))}return 0}function dm(n,t){return Xu(n,t)-zr(n,t)}const pm=new Map;function se(n,t){if(n>=-240&&n<120&&t>=15&&t<580){const e=Math.floor(n/120),i=Math.floor((t+60)/120),s=pm.get(i*4+e);if(s){const r=(n-e*120)/1.5,o=(t+60-i*120)/1.5,a=Math.min(79,Math.floor(r)),c=Math.min(79,Math.floor(o)),l=r-a,h=o-c,f=c*81+a,d=s.getY(f+1),u=s.getY(f+81);return mm(n,t)+(l+h<=1?(1-l-h)*s.getY(f)+l*d+h*u:(l+h-1)*s.getY(f+82)+(1-l)*u+(1-h)*d)}}return dm(n,t)}function Xu(n,t){if(n>230&&t>15&&t<460){const a=be.smoothstep,c=a(n,230,395)*a(t,15,105)*(1-a(t,260,460)),l=12*Math.sin(.071*n)*Math.cos(.051*t)+5*Math.sin(.14*t+.08*n);return c*(39+a(Lc(n,t),5,36)*(7+l))}if(t<20||t>573||n>12||n<-225)return 0;const e=Rs(n,t);if(e>13)return 0;const i=(1-be.smoothstep(e,6,13))*be.smoothstep(t,20,32),s=i*be.smoothstep(e,4,10)*1.5;if(t>156||n<-85){const a=2.3*(1-Math.cos((t-265)*X/19.5)),c=be.smoothstep(t,265,280)*(1-be.smoothstep(t,445,460));return s+i*(a*c+2.6*Math.sin(t*.09+n*.035)**2*(1-c))}const r=De((t-54)/13,0,1)*De((71-t)/4,0,1)*3.6*De((11-Math.abs(n))/4,0,1),o=De((18-Math.abs(n+52))/9,0,1)*Math.max(0,1+Math.cos((t-82)*.074))*3.2;return s+r+o*i}let L0=42;function Re(){return L0=L0*16807%2147483647,L0/2147483647}function qu(n){return 115+3*Math.sin((n-18)*.1)}function Ic(n,t){return n>15&&t>20&&Math.abs(Math.hypot((n-114)*1.3,t-157)-120)<4||n>=38&&Lc(n,t)<4.4||t>=229&&t<544&&Math.abs(n-Wu(t))<4||Math.abs(n-38)<3&&t>116&&t<245||t>13&&t<117&&Math.abs(n-(16+2*Math.sin(t*.12)))<2.8||t>46&&t<117&&Math.abs(n-38+3*Math.sin((t-46)*.11))<3||n>14&&n<93&&Math.abs(t-qu(n))<3||t>10&&t<15&&n>15&&n<39}for(let n=-240;n<460;n+=120)for(let t=-660;t<900;t+=120){const e=t<-60||t===-60&&n>=0?8:t>=540?48:80,i=n<=0&&t>=-60&&t<=540,s=i?80:e,r=new Kn(120,120,s,s).rotateX(-X/2).translate(n+60,0,t+60),o=r.attributes.position,a=new Float32Array(o.count),c=[];for(let h=0;h<o.count;h++){const f=o.getX(h),d=o.getZ(h),u=Rs(f,d);a[h]=Math.min(16,u),o.setY(h,dm(f,d));const m=d>516&&Xr(f,d)<(d<580&&Math.abs(f-140)<80?23:5)?15913106:Ic(f,d)?12554332:f>230&&d>15&&d<460&&se(f,d)>15?se(f,d)>50?15398394:7832968:d<15&&f<231?5331302:u<8||Math.abs(f)<9&&d<55?u<5&&u>3?7358513:10974800:8557652;h<(e+1)**2&&Re(),c.push(...new Ht(m).multiplyScalar(.96+.08*Math.sin(f*12.98+d*2.675)).toArray())}i&&pm.set((t+60)/120*4+n/120,o),r.setAttribute("rut",new Cn(a,1)),r.setAttribute("color",new ce(c,3)),r.computeVertexNormals();const l=new fe(r,w5);l.receiveShadow=!0,Xt.add(l)}const E=(...n)=>D(Ut,...n);function mm(n,t){const e=t-45;if(e<-1.5||e>9.5||Math.abs(n)>8)return 0;const i=De(8-Math.abs(n),0,1);return(e<0?.4*(e+1.5):e>8?.4*(9.5-e):.6+.35*Math.min(1,Math.min(e,8-e)/.86)+.09*Math.sin(e*X/2)**2)*i}const Xp=new rn(.5,.5,1,12).rotateX(X/2);for(let n=0;n<4;n++)for(let t=-1;t<=1;t++){const e=n*3+t+1,i=t*4.68,s=46+n*2,r=[12600882,13144118,3565978,8622711,9189197][e%5],o=se(i,s)-mm(i,s),a=(c,l,h,f,d,u,m)=>E(i+c,o+l,s+h*.78,f,d,u*.78,m);a(0,.37,0,4.59,.48,2.38,r);for(const c of[-1,1])a(c*1.52,.38,0,1.05,.44,2.44,bt),a(c*.58,.42,0,.045,.36,2.397,5515810),a(c*.48,.549,0,.16,.056,2.404,wt),a(c*1.31,.799,0,.07,.319,1.94,tn).rotation.z=c*.5,a(c*1.8,.776,0,.094,.035,2.02,6963497).rotation.y=.22*e;a(0,.61,0,4.42,.15,2.32,6830116),a(0,.79,0,2.65,.38,2.13,2110013),a(0,.956,0,2.41,.12,2.18,r).rotation.z=.041*Math.sin(e+1);for(const c of[-1,1]){a(c*1.72,.69,0,1.05,.14,2.31,r).rotation.z=-c*.19,a(c*2.26,.3,0,.12,.19,2.39,wt),a(c*1.28,.8,0,.13,.43,2.16,r).rotation.z=c*.53,a(.08,.81,1.078*c,.11,.31,.06,r);for(const l of[-1,1])E(i+l*1.53,o+.32,s+c*.897,.65,.65,.145,bt,Xp),E(i+l*1.53,o+.32,s+c*.974,.32,.32,.024,wt,Xp),a(l*2.27,.53,.74*c,.085,.14,.36,l>0?16768421:12067864),a(l*.69,.82,c*1.071,.032,.24,.02,10071220).rotation.z=c*.51}for(let c=0;c<5;c++)a(Math.sin(e+c)*.94,1.017,.34*(c-2),.36,.034,.12,7419680).rotation.y=c}for(const n of[-1,1]){const t=49+n*4.75;for(let e=-7;e<=7;e++){if(e%2===0)continue;const i=e*.934;E(i,se(i,t)-.06,t,.96,.13,1.63,Math.abs(e)>5?te:wt).rotation.x=n*.381;for(const s of[-.49,0,.49])E(i,se(i,t+s)+.017,t+s,.88,.036,.105,bt).rotation.x=n*.381}}const qe=new Tc(.5);for(let n=0;n<78;n++){const t=n*2*X/78,e=24+Re()*55;E(115+620*Math.cos(t),-5,120+1250*Math.sin(t),80,e*2,76,6781315,qe)}function Cs(n,t){const e=se(n,t);cm(n,t,6,2.1),Se(n,t,.55,.55,4,6635565,e),Hn.push([n,t,1.65,1.65,e+8]);for(let i=0;i<3;i++)E(n+Math.sin(i*3+n)*.54,e+3+i*.98,t+Math.cos(i*2+t)*.48,4-i,3.8,4-i,[2187336,5345352,9878348][i],qe)}for(let n=0;n<220;n++){const t=Re()*224-112,e=22+Re()*127;if(!(t>9&&(e<123||t>51||Math.abs(t-38)<8))&&!(Math.abs(Rs(t,e))<11||Math.abs(t)<13&&e<58))if(n%3===0)Cs(t,e);else{const i=1+Re()*4;Ah.push([t,e,i*.24,i*.24,i*.29,1,0]),E(t,se(t,e),e,i,i*.58,i,7826274,qe).rotation.y=n}}for(let n=0;n<Math.floor(ws.lap/6);n++)for(const t of[-1,1]){const[e,i,s]=ws.route(n*6,t*9.3);if(i<50&&e>-16||Rs(e,i)<7)continue;const r=n%8>=5,o=r?.55:.26,a=r?4.7:.26;E(e,se(e,i)+.49,i,o,.98,a,n%2?it:te).rotation.y=s,r||E(e,se(e,i)+.91,i,.29,.2,.29,n%2?te:it),Ah.push([e,i,o/2,a/2,1,Math.cos(s),Math.sin(s)])}qt(Ut,"AIR TIME",-10,3,51,6,1.2,X);for(let n=0;n<5;n++)for(const t of[-1,1])E(t*1.3,se(1,56+n*2)+.08,56+n*2,3,.04,.45,it).rotation.set(-.26,t*.45,0,"XYZ");const P5={x:0,z:0,y:19.8,w:11.3,d:11.9,garage:!0},Cl=new Map,L5=(n,t)=>Math.floor(n/32)*128+Math.floor(t/32);function gm(n){const{x:t,z:e,w:i,d:s}=n;for(let r=Math.floor((t-i)/32);r<=Math.floor((t+i)/32);r++)for(let o=Math.floor((e-s)/32);o<=Math.floor((e+s)/32);o++){const a=r*128+o;Cl.has(a)||Cl.set(a,[]),Cl.get(a).push(n)}}gm(P5);function qp(n,t){return Cl.get(L5(n,t))?.find(e=>Math.abs(n-e.x)<=e.w&&Math.abs(t-e.z)<=e.d)}function xm(n,t,e,i){return!(Math.abs(t-n.x)>n.w-i||Math.abs(e-n.z)>n.d-i||n.x===-25&&n.z===-410&&(Math.hypot(t+25,e+406)<5.2+i||Math.hypot(Math.abs(t+25)-6,e+410)<.9+i))}function Kf(n,t,e,i=6.5,s=8.5){E5(n,t,e,i,s);const r=e+1.04;gm({x:n,z:t,y:r,w:i,d:s,garage:!1}),E(n,e+.52,t,i*2,1.04,s*2,wt);const o=16761180;for(const a of[-1,1])E(n+a*(i-.2),r+.015,t,.14,.026,s*2,o),E(n,r+.015,t+a*(s-.2),i*2,.026,.14,o),E(n+a*(i-.08),r+.21,t,.16,.42,s*2,wt),E(n,r+.21,t+a*(s-.08),i*2,.42,.16,wt)}const I5=new Pn(2.84,.086,5,32).rotateX(X/2);function _m(n,t,e){E(n,t+.033,e,1,.28,1,it,I5);for(const i of[-1,1])E(n+i,t+.027,e,.47,.04,3.43,it);E(n,t+.027,e,2,.04,.47,it)}const ia=[[-125,-90],[125,-290],[-75,-530]],vm=[[-75,-210,"FEUERWEHR",15157046,10],[75,-490,"POLIZEI",1336782,13],[125,-170,"STUDIO • MODE",16205736,32],[-25,-410,"DR. FUNKE",7874237,43]],Mm=new Ze({color:2573928,roughness:.22,metalness:.36});Mm.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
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
    #include <opaque_fragment>`)};for(let n=-200;n<=200;n+=50){for(let t=-646;t<-15;t+=6)Math.abs((t+30)%40)>6&&Math.abs((t+30)%40)<34&&E(n,.025,t,.18,.025,3,it);if(n!==200)for(let t=-610;t<=-50;t+=40){const e=n+25;if([...ia,...vm,[-25,-330],[25,-50]].some(([r,o])=>e===r&&t===o))continue;const i=e===75&&t===-170;if(i||e===-25&&t===-210){const r=i?83:-33,o=i?67:-17;Se(o,t,13,17,17,5531783);for(let l=2;l<17;l+=3)E(o,l,t,13.2,1.5,17.2,tn);Kf(o,t,17);const a=i?16722330:16728883,c=2612223;E(r,.02,t,15,.04,19,2109514),Se(r,t-9,15,.5,7,wt);for(const l of[-1,1]){Se(r+l*7.25,t,.5,18,7,1646904),Se(r+l*4.9,t+8.8,5.1,.42,6,1581880),E(r+l*4.9,2.8,t+9.04,4.6,3.8,.1,tn),E(r+l*2.45,2.5,t+9.08,.22,5,.22,a);for(let h=-8;h<=8;h+=2)E(r+l*6.92,2.8,t+h,.12,5.6,.15,h%4?c:a)}for(let l=-6;l<=6;l+=2)E(r+l,.057,t,.04,.018,17,c),E(r,.057,t+l,14,.018,.04,c);E(r,7,t,15,.38,19,wt);for(const l of[5.1,7.2])E(r,l,t+9.35,15,.16,.18,l>6?c:a);if(qt(Ut,i?"NEON ARCADE":"EINSATZLEITSTELLE",r,6.12,t+9.53,14.9,1.92,0,i?"#61228b":"#0759a6"),i)for(let l=-1;l<=1;l++){const h=r+l*4,f=[a,te,c][l+1];Se(h,t-6,3,2.65,3.7,1316396),E(h,2.4,t-4.64,2.62,1.87,.15,f),E(h,1.32,t-4.26,3,.32,1,wt),qt(Ut,["BOWLING","BASKETBALL","TURBO"][l+1],h,3.95,t-4.6,3.5,.7);for(let d=-1;d<=1;d++)E(h+.63*d,1.58,t-4.1,.25,.24,.25,d?f:it,qe);if(l===0)E(h,2.42,t-4.48,1.32,1.32,.42,te,qe);else if(l<0)for(let d=-1;d<=1;d++)E(h+.6*d,2.4,t-4.48,.33,1.34,.2,it,qe);else for(let d=0;d<4;d++)for(let u=0;u<6;u++)E(h+(u-2.5)*.38,1.82+d*.38,t-4.5,.38,.38,.1,(d+u)%2?it:wt)}else{Se(r,t-4,9,2,1.3,wt);for(const l of[-1,1])E(r+l*2,2.2,t-4,3.6,1.8,.3,tn),qt(Ut,l<0?"POLIZEI":"FEUERWEHR",r+l*2,2.2,t-3.8,3.5,.72),E(r+l*4.8,8,t,.3,2,.3,wt),E(r+l*4.8,9,t,.8,.7,.8,c)}continue}v5(e+((e+t/2)%4===0?16.25:-16.25),t),E(e,.115,t,34,.23,24,10988208),Hn.push([e,t,16.3,11.25,1.3]);for(const r of[-1,1]){const o=e+r*7.7,a=8+Math.floor(Re()*10)*3;Se(o,t,13,17,a,[12618600,9610928,6583944,13878694][Math.floor(Re()*4)]),Kf(o,t,a),E(o,a,t,13.43,.44,17.42,14803151);for(const c of[-1,1]){E(o,1.52,t+c*8.74,4.7,3.04,.2,wt);for(const l of[-1,1])E(o+l*1.12,1.41,t+c*8.88,2.1,2.73,.14,4617877),E(o+l*.27,1.29,t+c*9,.08,.75,.09,it);E(o,3.05,t+c*9.55,5.51,.19,2.1,1911867)}for(let c=-6;c<=6;c+=3)E(o+r*6.58,a/2,t+c,.16,a,.14,wt);for(let c=2;c<a;c+=3)E(o,c,t,13.12,1.65,17.1,tn).material=Mm,E(o,c+.84,t,13.2,.09,17.22,11324122);for(let c=-5;c<=5;c+=2.5)E(o+c,a/2,t,.24,a,17.3,13290188);E(o,3.3,t,14,.32,19,r===1?te:wt),Cs(e+14.5*r,t+9*r),E(e+15*r,2.7,t-10*r,.17,5.4,.17,wt),E(e+15*r,5.4,t-10*r,1.7,.2,.6,it)}qt(Ut,["TURBO","APEX","MOTOR CO."][(-t-50)/40%3],e+7,4.7,t+8.7,8,1.5)}}for(let n=-630;n<-15;n+=40)for(let t=-194;t<200;t+=6)Math.abs(t%50)>6&&Math.abs(t%50)<44&&E(t,.025,n,3,.025,.18,it);E(327,.015,-70,254,.03,20,3752529);E(444,.015,-202,20,.03,266,3752529);for(let n=208;n<432;n+=8)E(n,.047,-70,4,.02,.23,it);for(let n=-83;n>-328;n-=8)E(444,.047,n,.23,.02,4,it);for(const n of[-1,1])E(318,.046,-70+n*9,232,.02,.26,te),E(444+n*9,.046,-206,.24,.02,254,te);for(const[n,t,e,i]of[[452,-70,-X/2,"←  BOXENGASSE"],[444,-313,0,"BOXEN  ↑"],[444,-92,X,"CITY  →"]]){for(const s of[-1,1])E(n+s*7.6*Math.cos(e),3.7,t-s*7.6*Math.sin(e),.25,7.4,.25,wt);qt(Ut,i,n,6.6,t,15.6,2.4,e,"#114677")}const D5=1064593;E(0,.02,0,30,.04,24,7437442);E(0,8.2,0,30,.4,24,wt);const Jf=new Ze({color:12779519,emissive:3202303});for(const n of[-1,1]){for(const t of[.45,6.85])E(n*14.12,t,0,.11,.105,23.8,it).material=Jf;E(0,5.91,n*12,17.8,.12,.48,it).material=Jf;for(let t=-16;t<16;t++)for(let e=0;e<2;e++)E((t+.5)*.54,.067,n*(10.65+e*.54),.54,.016,.54,(t+e)%2?bt:it);for(const t of[-1,1]){for(let e=0;e<9;e++)E(n*9,.52+e*.57,t*12,.39,.2,.6,bt).rotation.z=n*.38;for(let e=-3;e<=3;e++)E(n*6+e*.54,.043,t*6,.048,.014,5.7,3753561);for(let e=0;e<5;e++)E(n*12,2.4+e*.52,t*12,4,.22,.52,2635591)}}for(const n of[-1,1]){Se(15*n,0,.4,24,8,D5),E(14.75*n,1.4,0,.12,.55,24,te),hm(Ut,14.12*n,5.25,0,8.75,-n*X/2);for(let t=-10;t<=10;t+=5)E(14.5*n,4,t,.6,8,.5,5595507),E(0,7.8,t,30,.45,.4,bt),E(n*6,7.5,t,8,.13,.38,16777214).material.emissive.setHex(it);for(const t of[-1,1]){Se(t*12,n*12,6,.45,8,wt),E(t*9,3,n*12,.35,6,.55,te);for(const e of[-2.4,2.4])E(t*6+e,.055,n*6,.12,.025,6,it);E(t*6,.06,n*3,4.9,.025,.16,te)}E(0,7,n*12,18,2,.5,wt);for(const t of[-1,1])qt(Ut,n>0?"02   /   OFFROAD":"01   /   CITY",0,6.94,n*12+t*.28,10,1.78,t>0?0:X)}function Ye(n){const t=i=>n===Ut&&i.material instanceof Ze&&i.material.userData.finish&&!i.material.transparent&&!i.material.emissive.getHex()&&i.material.side===Ss&&i.material.roughness===.72,e=new Map;for(const i of n.children)if(i instanceof fe&&!i.material.map){const s=i.geometry===Ph?80:200,r=n===Ut?[Math.floor(i.position.x/s),Math.floor(i.position.z/s)].join("/"):"",o=i.geometry.uuid+(t(i)?"tint":i.material.uuid)+r;e.has(o)||e.set(o,[]),e.get(o).push(i)}for(const i of e.values()){if(i.length<2)continue;const s=i[0].material,r=t(i[0]),o=r?s.clone():s;r&&(o.color.setHex(16777215),o.onBeforeCompile=s.onBeforeCompile);const a=new ai(i[0].geometry,o,i.length);i.forEach((c,l)=>{c.updateMatrix(),a.setMatrixAt(l,c.matrix),r&&a.setColorAt(l,c.material.color),n.remove(c)}),a.castShadow=a.receiveShadow=!0,n.add(a)}}const ke=9982512,ri=16113578;E(38,.018,-2,28,.035,21,12884325);Se(38,-12,24,.4,4,ke);for(const n of[26,32,38,44,50]){Se(n,-8,.22,8,1.54,ke);for(const t of[-12,-4])Se(n,t,.35,.35,4.2,ri);for(const t of[.4,1.4])E(n,t,-8,.27,.12,8,ri)}for(const n of[-1,1])E(38,4.88,-8+n*2.35,25,.24,5.25,7942953).rotation.x=n*.37,E(38,4,-8+n*4.8,25,.24,.25,ri);qt(Ut,"REITSTALL",38,5.18,-3,6,1.18);for(const[n,t]of["PFERD","EINHORN","PEGASUS","ALIHORN"].entries()){const e=29+n*6;qt(Ut,t,e,3.55,-3.6,3.7,.76);for(const i of[-1,1])E(e+i*2.13,.36,-5,1.1,.72,1.4,15051846),E(e+i*2.13,.375,-5,.14,.76,1.42,ke)}Se(26,4.6,2.52,2.7,1.55,5516578);E(26,.14,4.6,2.98,.22,3.18,ke);for(const n of[-1,1]){for(let t=0;t<7;t++){const e=t%2?11623216:13070653;E(26,.35+t*.21,4.6+n*1.35,2.58,.2,.08,e),E(27.27,.35+t*.21,4.6+n*1.015,.082,.2,.67,e)}for(const t of[24.72,27.28])E(t,.92,4.6+n*1.36,.129,1.55,.14,ri);E(27.334,.86,4.6+n*.641,.112,1.29,.135,ri),E(26,2.13,4.6+n*.824,3.25,.182,1.97,1200216).rotation.x=n*.532;for(let t=0;t<8;t++)E(24.59+t*.4,2.218,4.6+n*.824,.052,.054,1.97,2523783).rotation.x=n*.532;E(27.63,2.13,4.6+n*.824,.12,.199,1.97,ri).rotation.x=n*.532}for(let n=0;n<9;n++)E(26,1.62+n*.105,4.6,2.56,.107,2.87-n*.303,ke);E(26,2.64,4.6,3.36,.156,.162,2599589);E(27.327,.85,4.6,.062,1.265,1.146,2496538);E(27.394,1.481,4.6,.107,.115,1.38,ri);E(27.32,.267,4.6,.49,.105,1.16,3509907,qe);qt(Ut,"HUNDEHÜTTE",27.68,1.886,4.6,2.17,.515,X/2,"#124447");const Yp=new rn(.42,.5,1,18),U5=new Pn(.426,.061,6,20).rotateX(X/2);for(const n of[-1,1]){const t=4.6+n*1.54;if(E(27.77,.172,t,.79,.263,.79,n<0?13124401:1281994,Yp),E(27.77,.303,t,.794,.793,.794,15397096,U5),E(27.77,.292,t,.762,.025,.762,n<0?7485733:4975871,Yp),n<0)for(let e=0;e<28;e++){const i=Math.sqrt(e)*.052;E(27.77+Math.sin(e*2.4)*i,.39-.25*i,t+Math.cos(e*2.4)*i,.117,.091,.119,e%2?9194534:13533250,qe)}else E(27.86,.312,t+.072,.064,.013,.26,it,qe)}E(26.56,.529,2.677,.82,1,.629,15308089,qe);E(26.56,1,2.677,.16,.12,.59,ri);E(26.91,.54,2.677,.11,.43,.65,2321511);E(26.99,.53,2.677,.057,.12,.328,it);for(const n of[-1,1])E(27,.53,2.677+n*.159,.07,.217,.132,it,qe);E(26.91,.201,6.51,.34,.34,.34,12315186,qe);function Sr(n,t,e=0){return Math.abs(n-120)<14.2+e&&Math.abs(t-529)<15+e||Math.abs(n+350)<9+e&&Math.abs(t+254)<7+e?!0:Math.abs(n+417)<12+e&&[-217,-245,-273].some(i=>Math.abs(t-i)<11+e)||Math.abs(n+275)<1+e&&Math.abs(t+270)<8+e||Math.abs(n-83)<7.5+e&&Math.abs(t+170)<9.5+e||Math.abs(n+33)<7.5+e&&Math.abs(t+210)<9.5+e||Math.abs(n)<15+e&&Math.abs(t)<12+e||n>50-e&&n<72+e&&Math.abs(t)<6.4+e||Math.abs(n-38)<12.6+e&&Math.abs(t+8)<5+e}function N5(){E(25,.015,-50,34,.028,24,5858378),Se(22,-50,12.9,8.2,3.83,15985631);for(let s=1;s<20;s++)E(22,s*.19,-50+4.106,12.9,.012,.014,12828083);for(const s of[-1,1]){for(let r=0;r<20;r++)E(22,3.85+.165*r,-50,12.88,.17,8.2-r*.41,15985631);E(22,5.38,-50+s*2.18,13.55,.18,5.59,3289652).rotation.x=s*.65;for(let r=0;r<37;r++)E(22-6.55+r*.363,5.46,-50+s*2.18,.052,.09,5.61,4670530).rotation.x=s*.65}Hn.push([22,-50,6.65,4.35,8.4]),E(22-3.6,7.14,-51,.78,1.42,.8,3289652),E(22-3.6,7.9,-51,.96,.15,.98,bt);for(const[s,r]of[[-4.28,2.42],[2.42,.83],[4.37,.92]])E(22+s,1.95,-50+4.16,r+.22,1.84,.16,bt),E(22+s,1.95,-50+4.25,r,1.64,.055,12211485),E(22+s,1.95,-50+4.3,.09,1.69,.06,3289652),E(22+s,2.1,-50+4.3,r,.08,.06,3289652),E(22+s,1,-50+4.3,r+.35,.1,.4,it);E(22-.9,1.4,-50+4.22,2.48,2.76,.22,bt),E(22-.52,1.28,-50+4.36,1.02,2.53,.1,3488830),E(22-.52,1.77,-50+4.44,.78,1.25,.04,tn);for(let s=0;s<3;s++)E(22-.9,.08+s*.12,-50+5.25-s*.34,3,.16+s*.24,.44,12566198);Se(31,-50,5,8,3.1,15985631);for(let s=0;s<14;s++)E(31,.12+.193*s,-50+4.12,4.48,.174,.14,wt);E(31,3.14,-50,5.25,.15,8.5,3289652),qt(Ut,"GRUSELHAUS ALBERSDORF",23,3.41,-50+4.39,9.2,1.03,0,"#561416");for(let s=0;s<8;s++){const r=16.2+s*2.23,o=-50+5.9+s%2*.48;E(r,.31,o,.74,.62,.7,te,qe),E(r,.65,o,.1,.18,.1,ke);for(const a of[-1,1])E(r+a*.105,.38,o+.311,.09,.11,.08,bt).rotation.z=a*.48;E(r,.23,o+.312,.21,.05,.06,bt)}for(const s of[-1,1])Cs(25+s*14,-51)}N5();E(-29,.025,-5,15,.05,15,wt);for(let n=0;n<48;n++){const t=n*X/24;E(-29+6*Math.cos(t),.067,-5+6*Math.sin(t),.3,.025,.78,it).rotation.y=-t}for(const n of[-1,1])E(-29+n*1.6,.062,-5,.74,.025,5,16762165);E(-29,.063,-5,3.6,.026,.72,16762165);function Zp(n,t,e,i=!1){const s=Math.ceil(e/3);for(let r=0;r<=s;r++){const o=e*(r/s-.5);E(n+(i?0:o),.7,t+(i?o:0),.18,1.4,.18,ke)}for(const r of[.5,1.09])E(n,r,t,i?.12:e,.17,i?e:.12,ri);Hn.push([n,t,i?.1:e/2,i?e/2:.1,1.5])}for(const[n,t,e,i]of[[38,31,26,32],[72,27,26,24],[72,58,26,24]]){const s=(e-8)/2;for(const r of[-1,1]){Zp(n+r*e/2,t,i,!0);for(const o of[-1,1])Zp(n+r*(s+8)/2,t+o*i/2,s)}if(n===38){E(n,.02,t,e,.04,i,15121283),qt(Ut,"REITPLATZ",n+8,1.55,14.86,5,1,X);for(const r of[-1,1])for(let o=0;o<5;o++)E(n+r*8,.09,25+o*2,3,.14,.18,o%2?it:te)}else{for(let r=0;r<4;r++)E(n+9,.39,t+r*1.4,1.5,.78,1.2,14656316);E(n-9,.31,t,1.36,.62,3.25,ke),E(n-9,.64,t,1.16,.05,3,5548751)}}qt(Ut,"TRUCKS  /  REITWEG",20,2,23,7,1.16,X);for(let n=32;n<121;n+=8)E(11,.7,n,.17,1.4,.17,ke),E(11,1.18,n,.21,.22,.21,te);qt(Ut,"JAGDHÜTTE",45,2,116,6,1.1,X/2);const Ph=new In(.5,1,12).toNonIndexed(),gl=Ph.attributes.position;for(let n=0;n<gl.count;n++){const t=gl.getX(n),e=gl.getZ(n);if(Math.hypot(t,e)<.1)continue;const i=Math.round(Math.atan2(t,e)*6/X)%2;gl.setXYZ(n,t*(i?1.12:.72),i?-.54:-.24,e*(i?1.12:.72))}Ph.computeVertexNormals();for(let n=0;n<1780;n++){const t=55+Re()*172,e=80+Re()*450;if(t>102&&t<174&&e>510||Ic(t,e)||Lc(t,e)<7||e>222&&Math.abs(t-Wu(e))<7||Math.hypot(t-88,e-122)<13||Math.abs(e-qu(t))<6||t<60&&e<107)continue;const i=5+Re()*7;cm(t,e,i,2.55),Se(t,e,.49,.5,i*.65,6305312),Hn.push([t,e,1.4,1.4,i+1]);for(let s=0;s<3;s++)E(t,i*(.42+.18*s),e,4.8-s,i*.52,4.8-s,(n%3?[1196851,2319165,4556104]:[1590337,2385753,5478245])[s],Ph).rotation.y=n+s*.46}Se(88,125,10,7,3.7,ke);for(let n=0;n<16;n++)E(88,.13+n*.23,125,10.26,.19,7.22,n%2?7684136:8865316);for(const n of[-1,1])E(88,4.57,125+n*2.16,11.5,.27,5.04,3622707).rotation.x=n*.49,E(88+n*3,2,121.31,1.74,1.55,.24,ri),E(88+n*3,2,121.16,1.52,1.31,.1,16756802),E(88+n*3,2,121.09,.1,1.32,.08,ke),E(88+n*3,2,121.09,1.52,.1,.08,ke);for(let n=0;n<12;n++)E(88,3.7+n*.16,125,10,.16,7-n*.56,ke);Hn.push([88,125,5.7,4.5,6.5]);E(88,1.38,121.26,1.65,2.76,.22,4203545);E(88.56,1.26,121.12,.12,.12,.14,16764525);E(88,.09,120.66,3,.18,1.58,ke);E(91.4,5.51,125,.78,2.17,.9,wt);qt(Ut,"JAGDHÜTTE",88,3,121,4.2,.78,X,"#164937");qt(Ut,"JAGDHÜTTE",45,2,116,6,1.1,-X/2);for(const[n,t]of[[45,116],[20,23]])E(n,1,t,.16,2,.16,ke);function Yu(n,t,e,i){const s=se(n,t);E(n,s+.51,t,i?.22:e,1.1,i?e:.22,wt),E(n,s+1.09,t,i?.28:e,.13,i?e:.28,te),E(n,s+.67,t,i?.3:1.55,.28,i?1.55:.3,it)}for(const n of[qn.west,qn.east])for(let t=qn.north;t<qn.south;t+=5)Yu(n===qn.west&&t>=-413&&t<-128?-505:n,t+2.5,5,!0);for(const n of[qn.north,qn.south])for(let t=qn.west;t<qn.east;t+=5)Yu(t+2.5,n,5,!1);for(const n of[-413,-128])for(let t=-505;t<qn.west;t+=5)Yu(t+2.5,n,5,!1);const ka=2280424,Di=15157046,Lh=1476477,xs=1204180,Yo=537988;f5(Xt);for(const[n,t]of[8.4,14,19.8].entries()){n&&E(0,t-.2,0,30,.4,24,6387083),E(15.45,t-.2,0,.9,.4,14,te);for(const e of[-1,1]){if(E(0,t-.29,e*12,30.4,.53,.42,te),E(0,t-.14,e*12.23,30,.083,.045,16767821),E(-15,t-.24,0,.38,.48,24.3,te),E(15,t-.24,0,.38,.48,24.3,te),n<2){E(0,t+.53,e*11.88,30,1.05,.24,Yo),E(0,t+1.09,e*11.88,30,.11,.29,te),E(14.86,t+.53,e*9.5,.24,1.05,5,xs),E(-14.86,t+.53,e*6,.24,1.05,12,xs);for(const i of[-9,0,9])E(i,t+5.1,e*6,5,.095,.34,it).material=Jf;qt(Ut,n?"02  /  SERVICE":"01  /  WASCHSTRASSE",0,t+4.41,e*12.14,12,1.18,e<0?X:0)}E(15.7,t+2.35,e*6.86,.42,4.7,.45,xs),E(11.9,t+.035,e*5.82,7.8,.047,.19,te);for(const i of[6,10,14])E(i,t+.046,e*.61,1.75,.045,.27,16764200).rotation.y=-e*.69}E(15.72,t+4.57,0,.42,1.25,14.18,Yo),qt(Ut,["01   WASCHSTRASSE","02   SERVICE","03   AUTO-SHOW"][n],15.96,t+4.57,0,12.9,1.12,X/2),qt(Ut,n===2?"ZUR ABFAHRT":"WEITER NACH OBEN",15.45,t+4.57,0,12,1,-X/2),qt(Ut,["WASCHEN  →","SERVICE  →","DACH  →"][n],23.51,t+2.16,4.85,5.4,1,X+.96,"#0b4189")}for(const n of[-1,1]){for(const t of[-12.85,12.85]){const e=n*10.48;for(const i of[-1.57,1.57])E(t+i,10,e,.62,20,2.84,xs),E(t+i,10,e+n*1.49,.18,20,.14,4762367),E(t+i,1.27,e,1.02,2.54,3.17,Yo);E(t,10,e-n*1.31,3.5,20,.28,Yo);for(let i=0;i<8;i++){const s=.42+i*2.42;E(t,s,e,3.48,.24,2.98,xs),E(t,s+.08,e+n*1.51,2.67,.17,.12,16758049);const r=[16727332,16499489,1559216,4367871][(i+(t>0?1:0))%4];E(t,s+.65,e,2.26,.56,1.24,r),E(t,s+1.09,e,1.27,.45,1.15,tn),E(t,s+1.31,e,1.38,.13,1.22,r);for(const o of[-1,1])E(t+o*.72,s+.42,e+n*.6,.61,.61,.21,bt,qe)}}for(const t of[-9,9])E(t,14,n*11.73,.46,12,.49,xs),E(t,10.06,n*11.73,.43,4.1,.46,xs).rotation.z=Math.sign(t)*.68}_m(-7.65,19.8,0);_m(7.65,19.8,0);E(20,20.23,7,8.2,.88,.25,te);qt(Ut,"AUTO-SHOW  →",20,21,6.82,7,1.1,X);for(const n of[-1,1]){E(-20+n*4,2.22,9,.36,4.44,.36,xs);for(let t=0;t<4;t++)E(-20+n*4,.51+t*.74,9,.39,.27,.39,16763940)}qt(Ut,"AUFFAHRT  ↑",-20,4.64,9.3,8.5,1.05,0,"#083888");qt(Ut,"AUSFAHRT",-20,4.64,8.7,8.5,1.05,X);for(let n=11;n<20;n+=3)for(const t of[-1,1])E(-20+t*.76,.06,n,2,.048,.29,te).rotation.y=-t*.61;function ym(n,t){const e=new Gr().setFromAxisAngle(new I(0,1,0),X/2);for(const i of Ut.children.slice(n))i.position.set(t+i.position.z,i.position.y,t-i.position.x),i.quaternion.premultiply(e)}const F5=Ut.children.length,Sm=[],Mo=new rn(.5,.5,1,20);for(const n of[-1,1]){for(const e of[-3,3])E(-7.5+n*3.1,10.55,e,.46,4.3,.55,ka),E(-7.5,12.67,e,6.65,.45,.6,ka),qt(Ut,"WASCHEN",-7.5,12.65,e+n*.34,5,.83,n<0?X:0,"#075266");E(-7.5+n*2.7,8.48,0,.15,.16,7,it);const t=new ee;Xt.add(t),Sm.push(t),t.position.set(-7.5,10.32,-n*2.34);for(let e=0;e<14;e++){const i=-1.52+e*.235;D(t,0,i,0,1.42,.235,1.42,e%2?ka:1465506,Mo);for(let s=0;s<6;s++){const r=s*X/3+e*.26;D(t,Math.sin(r)*.74,i,Math.cos(r)*.74,.22,.21,.38,e%3?5499133:it).rotation.y=r}}Ye(t)}ym(F5,-7.5);const Ar=new ee;Xt.add(Ar);Ar.visible=!1;const bm=new wh(.5,0),Zu=new ai(bm,new xn({color:15138047}),90),Zl=new ai(bm,new xn({color:4377343}),110);Zu.frustumCulled=Zl.frustumCulled=!1;Ar.add(Zu,Zl);const xl=new ze;function z5(n,t,e=!1){if(Ar.visible=t,!!t){Ar.rotation.y=X/2,e?Ar.position.set(-350,-8.4,-261.5):Ar.position.set(-7.5,0,-7.5),Sm.forEach((i,s)=>i.rotation.y=(s?1:-1)*n*6);for(const i of[Zu,Zl]){for(let s=0;s<i.count;s++){const r=i===Zl,o=(s*.618+n*(r?1.45:.66))%1,a=s%2?1:-1,c=s*19.7,l=.12+.14*Math.abs(Math.sin(c));xl.position.set(-7.5+a*(r?2.65-o*1.5:1.91+.48*Math.sin(c)),r?12.32-3.85*o:8.6+.77*Math.sin(X*o),(r?2.88:3.26)*Math.cos(s*3.7)),xl.scale.set(r?.067:l,r?.41:l,r?.067:l),xl.updateMatrix(),i.setMatrixAt(s,xl.matrix)}i.instanceMatrix.needsUpdate=!0}}}const O5=Ut.children.length;for(const n of[-1,1]){const t=-8+n*3.1;E(t,16,0,.52,4,.72,te),E(t,14.24,0,1,.48,1.22,wt),E(t,15.7,.39,.27,.54,.11,bt),E(t,15.79,.46,.12,.12,.06,5635970),E(-8+n*1.4,14.08,0,1.12,.16,6.4,15225386);for(let e=-3;e<=3;e++)E(-8+n*1.4,14.17,e,.92,.035,.16,3423044);E(-8,18.27,n*2.4,6.6,.94,.18,wt),qt(Ut,"HEBEBÜHNE",-8,18.27,2.52*n,6,.84,n<0?X:0)}ym(O5,-8);E(-13.65,14.75,0,1.5,1.5,10,Di);E(-13.65,15.56,0,1.8,.16,10.4,12635090);E(-14.35,17,0,.18,2.55,10,1648691);for(let n=-4;n<=4;n++){for(let t=0;t<3;t++)E(-12.86,14.34+.42*t,n,.1,.1,.73,it);E(-14.14,17,n,.14,1.35,.14,12045786),E(-14.14,16.37,n,.18,.54,.24,n%2?Di:te),n%2?E(-14.11,17.64,n,.27,.27,.68,9742779):E(-14.11,17.65,n,.42,.42,.14,it,new Pn(.5,.15,5,10)).rotation.y=X/2}for(const n of[56,66]){const t=n===66,e=t?Lh:2651821;E(n,.04,0,10,.08,12,t?12704726:11244405);for(const i of[-1,1]){Se(n+i*4.8,0,.3,11.8,4.25,t?15789786:ke),E(n,4.27,3*i,10.4,.28,6.28,9322800).rotation.x=i*.14,qt(Ut,t?"TIERARZT":"PFLEGEPLATZ",n,3.54,i*6.32,7,.83,i<0?X:0,t?"#10665b":"#294e68"),E(n+i*3.95,.65,0,1.22,1.3,6.4,e),E(n+i*3.95,1.35,0,1.39,.14,6.6,ri);for(let s=-2;s<=2;s++){E(n+i*3.29,.78,s,.07,.07,.68,it);const r=n+i*3.94;D(Ut,r,1.65,s,.31,.48,.31,s%2?it:e,Mo),D(Ut,r,1.94,s,.18,.14,.18,s%2?e:it,Mo)}}if(t){for(const i of[-1,1])E(n+3.99,2.55,i*6,.42,1.56,.14,Di),E(n+3.99,2.55,i*6,1.56,.42,.14,Di);E(n-4.5,2.75,0,.21,1.7,2.9,bt);for(let i=0;i<13;i++)E(n-4.37,2.7+.26*Math.sin(i*1.7),-1.2+i*.2,.04,.08,.23,7864233).rotation.x=.93*Math.cos(i*1.7);for(let i=0;i<4;i++)D(Ut,n+3.92,1.56+i*.28,2.65,.59,.27,.59,it,Mo)}else{for(const i of[-1,1]){D(Ut,n+i*3.65,.44,4,.92,.88,.92,3235462,Mo),D(Ut,n+i*3.65,.89,4,.83,.03,.83,5293564,Mo);for(let s=0;s<4;s++){E(n+i*4.45,2.66,s-1.6,.17,1.05,.17,ri),E(n+i*4.32,2.15,s-1.6,.33,.31,.71,te);for(let r=0;r<6;r++)E(n+i*4.05,2.1,s-1.9+r*.11,.29,.26,.055,5452840)}}for(let i=0;i<4;i++)E(n-3.9,1.51+i*.17,2.68,.88,.16,.68,i%2?it:ka);D(Ut,n+4.43,2.6,3.83,1.3,1.3,.22,2538907,new Pn(.5,.088,7,22)).rotation.y=X/2}}for(let n=0;n<90;n++){const t=105+Re()*117,e=17+Re()*58;Ic(t,e)||Cs(t,e)}for(let n=0;n<4;n++){const t=29+n*6;E(t,4.5,-16,6.1,.3,7,7942953),Se(t,-19,.3,.3,4.5,ke),Se(t-3,-16,.25,6,1.5,ke)}Se(-25,-331,28,14,7,2435622);E(-25,6,-322,29,.45,5,bt);for(let n=-14;n<=14;n++)E(-25+n,3.2,-323.9,.11,6.4,.21,4344384);for(const n of[-39,-28,-22,-11])E(n,3,-321,.5,6,.5,wt);qt(Ut,"WKST   /   WÄCHTERKASTE",-25,5.25,-320,15,1.4,0,"#191f19");for(const[n,t]of[2,3,5,1,7,8,10].entries()){const e=-37+n*4,i=new j1().load("./"+t+".webp");i.colorSpace=dn;const s=new fe(new Kn(3.35,3.35),new xn({map:i,transparent:!0}));s.position.set(e,2.52,-321.8),Ut.add(s),E(e,.52,-322,3.6,.98,2,wt),E(e,4.43,-322,3.2,.08,.28,it)}for(const n of[-33,-17]){const t=new fe(new Kn(10.7,4.4),new $1({color:12381439,transparent:!0,opacity:.13,depthWrite:!1}));t.position.set(n,2.3,-320.65),Ut.add(t)}Hn.push([-25,-322,14,1.5,7]);for(let n=0;n<750;n++){const t=234+Re()*218,e=28+Re()*408;if(Lc(t,e)<8)continue;const i=se(t,e);if(i<29)Cs(t,e);else{const s=2+Re()*7;E(t,i,e,s,s*1.35,s,6911610,qe).rotation.y=n,Hn.push([t,e,s*.38,s*.38,i+s*.7])}}function Ki(n,t,e="",i=0){const s=se(n,t);E(n,s+1,t,.2,2,.2,ke),E(n,s+1.65,t,.24,.34,.24,it),E(n,s+1.65,t,.25,.16,.25,Di),e&&qt(Ut,e,n,s+2.35,t,5.4,.95,i,"#154f44")}for(let n=65;n<350;n+=16)Ki(n,lc(n)-4.5),Ki(n,Rh(n)+4.5);for(let n=249;n<532;n+=17)Ki(Wu(n)+4.6,n);for(let n=-X/2;n<X/2;n+=.23){const t=(lc(350)+235)/2;Ki(350+(240-t)*Math.cos(n),t+(240-t)*Math.sin(n))}Ki(98,lc(98)+4.8,"BERGPASS ↑",-X/2);Ki(143,Rh(143)+5,"← SEE   •   STALL ↑",X/2);Ki(42,Rh(42)+5,"STALL →",X/2);Ki(151,244,"SEE ↑",X);Ki(420,175,"GIPFELWEG",X);for(let n=0;n<130;n++){const t=-208+Re()*184,e=163+Re()*357;Rs(t,e)>15&&!Ch.some(([i,s,r,o])=>Math.hypot((t-i)/r,(e-s)/o)<1.4)&&Cs(t,e)}for(let n=0;n<400;n++){const t=Re()*2*X,e=Ks(t)+8+Re()*38,i=140+e*Math.sin(t),s=706+e*Math.cos(t);Rs(i,s)<13||s>893||s<590&&Math.abs(i-140)<88||Cs(i,s)}const Ih=document.createElement("canvas");Ih.width=2048;Ih.height=320;const hn=Ih.getContext("2d");hn.lineJoin="round";const $u=new Path2D("M 25 40 Q240 130 390 42 L2000 24 L1890 255 L455 302 Q300 302 68 189 L304 210 Q167 177 25 40 Z");hn.lineWidth=25;hn.strokeStyle="#13182f";hn.stroke($u);hn.fillStyle="#ce2535";hn.fill($u);hn.lineWidth=9;hn.strokeStyle="#ff9f20";hn.stroke($u);hn.fillStyle="#ffbf23";hn.fill(new Path2D("M140 90 Q290 160 500 81 L390 153 L460 240 L188 154 L324 174Z"));hn.transform(1,-.018,-.22,1,0,0);hn.font="1000 193px Arial, sans-serif";hn.textAlign="center";const Dc=hn.createLinearGradient(0,100,0,255);Dc.addColorStop(0,"#fffde3");Dc.addColorStop(.51,"#fff19c");Dc.addColorStop(.52,"#ffbf1e");Dc.addColorStop(1,"#ff832a");for(let n=12;n>=0;n-=3)hn.lineWidth=19,hn.strokeStyle="#351740",hn.strokeText("ULTIMATIVE GARAGE",1194,245+n,1420),hn.fillStyle=n?"#8b2c33":Dc,hn.fillText("ULTIMATIVE GARAGE",1194,245+n,1420);const ju=new sr(Ih);ju.colorSpace=dn;ju.anisotropy=4;for(const n of[-1,1]){const t=new fe(new Kn(29,4.35),new xn({map:ju,alphaTest:.35}));t.position.set(-7,31.2,12.7+n*.34),t.rotation.y=n>0?0:X,Ut.add(t),E(-7+n*7,26,12.7,.8,10,.64,te).rotation.z=n*.19}Hn.push([-75,-198.5,1.2,2.4,3],...Array.from({length:6},(n,t)=>[451,-441+t*12,2.4,1.15,1.4]),[448,-429,.7,1.4,3],[455,-411,.55,36,5]);for(const n of[-1,1]){E(0,19.6,n*13.7,30.5,.4,2.9,wt);for(const[t,e]of[[13.52,20.25],[16.65,22.7]]){if(E(0,e-.23,n*t,23,.46,3.2,Yo),e>21)for(const i of[-10.8,-5.7,0,5.7,10.8])E(i,21,n*t,.33,3.19,3.16,xs);for(const i of[-1,1])E(0,e-.09,n*(t+i*1.62),23,.18,.06,te)}for(const t of[-1,1]){const e=n>0?5.4:12;E(n*13.34,20,t*(12-e/2),4,.45,e,Yo),E(n*11.32,20.12,t*(12-e/2),.06,.18,e,te)}}const Pl=16205736,Ji=2549471;for(const[n,t,e,i,s]of vm){Se(n,t,27,15,s,i),Kf(n,t,s,13.5,7.5);for(let r=8;r<s;r+=3)E(n,r,t,27.34,1.84,15.4,tn),E(n,r+.96,t,27.6,.15,15.55,n===-25?Ji:it);for(let r=-1;r<=1;r++){E(n+r*8,2.72,t+7.61,7.36,5.44,.18,wt);for(let o=0;o<5;o++)E(n+r*8,.68+o,t+7.73,6.87,.78,.12,r===0?tn:7506074)}if(qt(Ut,e,n,6.5,t+7.95,21,1.96),i===Pl)for(const r of[-1,1])E(n+8*r,3,t+7.93,2.3,3.8,.26,Pl),E(n+8*r,4,t+7.93,4.1,1.3,.28,Pl)}for(const n of[-1,1]){const t=new Qo(Array.from({length:42},(e,i)=>new I(-25+n*(10+2*Math.cos(i*.52)),6+i,-400+1.2*Math.sin(i*.52))));Xt.add(new fe(new Ac(t,92,.64,9),new Ze({color:Ji,emissive:549988}))),E(-25+6*n,47,-410,.32,10,.32,wt),E(-25+6*n,52,-410,2,2,2,Ji,qe)}const $l=new ee;Xt.add($l);const B5=new kn(.5,16,12);function Ge(n,t,e,i,s,r,o,a){return D(n,t,e,i,s,r,o,a,B5)}function Or(n,t,e,i=$l){const s=new ee;return i.add(s),s.position.set(n,t,e),s}const Ci=Or(-25,48,-406);Ci.rotation.x=.32;Ge(Ci,0,0,0,10,10,8,16759938);Ge(Ci,0,-1,4,2,1.45,1.36,16291673);Ge(Ci,0,-2.16,3.55,3.55,1.12,.51,bt);Ge(Ci,0,-2,3.78,2.77,.5,.21,it);D(Ci,0,.62,3.8,2,.61,.8,wt);const di=Or(-25,18,-400),Ha=4404577,Va=9532308;Ge(di,0,0,0,4.2,4.6,2.6,Ha);Ge(di,0,-.17,1,3.1,3.1,1.2,Va);Ge(di,0,1.85,.54,3.18,3.25,2.64,Ha);Ge(di,0,1.42,1.82,2.33,1.43,1.14,Va);const Em=[],hc=Or(-32,18,-400);Ge(hc,0,-.62,0,3.25,3,2.7,16021526);Ge(hc,0,.69,.28,2.4,2.34,2.6,16758072);const wm=[],Tm=Or(-18,20,-400),Am=Array.from({length:23},(n,t)=>{const e=Or(0,-t*.49,0,Tm),i=t===0?2.36:1.55-t*.058;return Ge(e,0,0,0,i,t===0?2.12:.96,i,t%4?1292930:12184888),e});for(const n of[-1,1]){const t=n*2.15;Ge(Ci,t,.65,3.66,4.72,4.32,1.57,wt),Ge(Ci,t,.65,4.15,3.92,3.47,1.04,Ji),Ge(Ci,t-.55,1.38,4.59,1.46,.56,.25,it).rotation.z=.62;for(let i=0;i<5;i++)D(Ci,n*(.66+i*1.14),4.31-i*.49,0,2.7,6,3.7,it,new In(.5,1,7)).rotation.z=-n*(.11+.28*i);Ge(di,n*1.5,2,.49,.79,.93,.6,Va),Ge(di,n*.62,2.32,1.71,.76,.72,.44,it),Ge(di,n*.56,2.31,1.91,.37,.45,.18,bt),Ge(di,n*.33,1.53,2.35,.27,.19,.12,bt),Ge(di,n*.96,-2,0,1.48,1.88,1.68,Ha),Ge(di,n*1.13,-2.83,.21,1.55,.88,1.52,Va);const e=Or(n*1.45,.78,0,di);Em.push(e),Ge(e,n*.66,.63,0,1.96,2.76,1.83,Ha).rotation.z=-n*.59,Ge(e,n*1.32,2.04,-.35,1.42,2.26,1.53,Ha),Ge(e,n*1.32,3.35,-.65,1.45,1.48,1.39,Va);for(const i of[hc,Am[0]])Ge(i,n*.54,.53,1.16,.94,1,.65,it),Ge(i,n*.51,.51,1.46,.45,.53,.27,bt);for(let i=0;i<4;i++){const s=Or(n,1-i*.77,0,hc);wm.push(s),D(s,n*.74,.33,0,1.72,.28,.31,bt).rotation.z=n*.42,D(s,n*1.82,.31,-.18,1.19,.28,.35,16683564).rotation.z=-n*.57}}Ye(Ci);function k5(n,t){$l.visible=Math.hypot(t.x+25,t.z+410)<230,$l.visible&&(hc.position.y=24+11*Math.sin(n*.38),wm.forEach((e,i)=>e.rotation.z=.31*Math.sin(n*5+i*2)),di.position.y=24+12*Math.sin(n*.29+2)+.18*Math.cos(6*n),Em.forEach((e,i)=>e.rotation.z=(i?1:-1)*.48+.65*Math.sin(3*n)),Tm.position.y=30+9*Math.sin(n*.37+4),Am.forEach((e,i)=>{e.position.x=1.08*Math.sin(2.4*n-i*.38),e.rotation.z=-.52*Math.cos(2.4*n-i*.38)}))}for(const[n,t]of ia){E(n,.008,t,34,.016,24,6581882);for(const e of[-1,1]){Cs(n+e*13,t-8);for(let i=0;i<4;i++)E(n+e*(6+i*3),.028,t+5,.12,.02,6,it)}Se(n,t,8,4,3.65,16754233),E(n,2,t+2.06,6.9,2.5,.18,wt),E(n,1.24,t+2.45,7.6,.24,1.2,it);for(let e=-4;e<=4;e++)E(n+e,3.52,t+1.5,1,.29,3.6,e%2?Di:it).rotation.x=.15;qt(Ut,"POMMES • BURGER",n,4.26,t+2,8,1.21);for(let e=-2;e<=2;e++)E(n+e,1.56,t+2.42,.51,.36,.53,16765532,qe),E(n+e,1.57,t+2.42,.54,.11,.58,Di)}function Rm(n,t){E(n,1.18,t,.61,.8,.42,Lh),E(n,1.85,t,.52,.56,.52,16760195),E(n,2.16,t,.63,.16,.71,Di);for(const e of[-1,1])E(n+.13*e,1.88,t+.27,.06,.07,.05,bt),E(n+.36*e,1.28,t+.18,.19,.53,.2,16760195)}ia.forEach(([n,t])=>Rm(n,t+2.08));const fc=new ee;Xt.add(fc);const Cm=new $1({color:4775679,transparent:!0,opacity:.18,depthWrite:!1,side:An}),Pm=[],Qf=new Ze({color:12582911,emissive:1424343}),H5=new rn(.29,.5,1,6);for(const n of[-1,1]){Se(120+n*4.5,529,.15,30,7,2126491).material=Cm,Se(120+n*14,529,.36,30,10,802907),E(120+n*9.25,.12,529,9.4,.24,30,13741686);for(let t=0;t<40;t++){const e=120+n*(5.6+Re()*7),i=515+Re()*28,s=.68+Re()*1.34,r=Re()-.5;E(e,.42,i,1.9,1,1.52,3764588,qe);const o=[3196840,11987814,16742763,13461999][t%4];for(const a of[-1,0,1]){const c=E(e+a*.26,.74+s*.36,i+a*.12,.24,a?s*.68:s,.23,o,H5);c.rotation.z=r-a*.42}}for(let t=0;t<=10;t++)E(120+n*4.5,3.5,514+t*3,.22,7,.25,wt),E(120+n*4.35,3.5,514+t*3,.065,7,.09,Ji).material=Qf;for(const t of[.24,6.83])E(120+n*4.32,t,529,.14,.12,30,Ji).material=Qf;E(120+n*3.82,.076,529,.22,.025,30,16760384)}for(const n of[514,544]){for(const e of[-1,1])Se(120+e*9.25,n,9.5,.28,10,1141897);E(120,8.5,n,9,3,.34,wt);const t=n===514?-1:1;qt(Ut,"AQUARIUM",120,8.35,n+t*.25,16,2.1,t<0?X:0);for(const e of[-1,1]){for(let i=0;i<4;i++)E(120+e*(6+i*2.1),3.6,n+t*.2,1.76,5.7,.1,1414825);E(120+e*9.2,6.75,n+t*.24,9.4,.13,.14,Ji).material=Qf}}E(120,10,529,28.5,.3,30.5,1197672);E(120,7,529,9,.1,30,Ji).material=Cm;for(let n=0;n<10;n++)E(120,6.94,514+n*3,9,.12,.19,wt),E(120,.02,515.5+n*3,8.98,.08,2.965,n%2?7510950:8039096);for(let n=0;n<80;n++){const t=new ee,e=[te,Ji,Pl,16772198,6396412][n%5];if(fc.add(t),Pm.push(t),n%7===0){D(t,0,0,0,.92,.6,.92,e,new kn(.5,12,8,0,2*X,0,X/2));for(let i=-2;i<=2;i++)D(t,i*.14,-.38,0,.045,.84,.06,e)}else{D(t,0,0,0,.37,.52,1.09,e,qe),D(t,0,0,-.52,.16,.54,.38,e,qe);for(const i of[-1,1])D(t,i*.12,.07,.29,.098,.1,.1,bt,qe)}Ye(t)}const jl=new ai(new kn(.055,6,4),new xn({color:12779519}),110);fc.add(jl);jl.frustumCulled=!1;const V5=new me;function Lm(n,t){if(k5(n,t),$5(n,t),fc.visible=Math.hypot(t.x-120,t.z-529)<95,!!fc.visible){Pm.forEach((e,i)=>{const s=n*(.26+i%4*.048)+i*2.39,r=i%6===1;e.position.set(r?10*Math.sin(s):(i%2?1:-1)*(9+3.2*Math.cos(s)),r?8.67:3.75+1.33*Math.sin(i+n*.64),r?10*Math.cos(s):13*Math.sin(s)),e.position.x+=120,e.position.z+=529,e.rotation.y=r?s+X/2:Math.atan2((i%2?-1:1)*3.2*Math.sin(s),13*Math.cos(s)),i%7===0&&(e.scale.y=.94+.15*Math.sin(n*3+i))});for(let e=0;e<110;e++)jl.setMatrixAt(e,V5.makeTranslation(120+(e%2?1:-1)*(5.18+e%8),.55+(n*.92+e*.29)%6.68,515+e*13%28));jl.instanceMatrix.needsUpdate=!0}}for(const n of[-1,1]){Se(146+n*5,529,.25,9,4.5,ke),Se(146+n*3.6,533.5,2.8,.28,4.5,ke);for(let t=0;t<3;t++){E(146+n*4.5,1+t,529,1,.16,6,ri);for(let e=0;e<5;e++)E(146+n*4.4,1.36+t,527+e,.56,.55,.48,e%2?te:Lh)}}Se(146,524.5,10,.3,4.5,ke);E(146,4.6,529,11,.4,10,Lh);Se(146,527.8,5,1.2,1.26,ke);Rm(146,526.8);qt(Ut,"SEE-SHOP",146,3.74,533.8,8,1.32);for(const n of[-1,1])for(let t=546;t<=565;t+=4)E(140+n*1.93,.44,t,.25,.9,.25,ke);for(let n=0;n<44;n++)E(140,.21,544+n*.49,4,.28,.46,n%2?11036224:12815451);for(const n of[545,563])E(138,1,n,1.1,1.1,.22,te,new Pn(.45,.095,8,20));Ki(143,545,"BOOT ↑",X);for(let n=0;n<6;n++){const t=153+n*8,e=538+n*1.1;E(t,1.28,e,.12,2.56,.12,ke),E(t,2.64,e,4.4,1.12,4.4,n%2?te:ka,new In(.5,1,10)),E(t,.08,e+2,1.5,.1,3,n%2?it:16756797)}const Ku=new Ze({color:6698781,roughness:.19,metalness:.18}),Im={value:0};function G5(n){Im.value=n}Ku.onBeforeCompile=n=>{n.uniforms.mudTime=Im,n.vertexShader=`varying vec2 clay;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
clay=position.xz;`),n.fragmentShader=`varying vec2 clay; uniform float mudTime;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float drift=sin(clay.x*2.7+sin(clay.y*2.2)+mudTime*.65);
 float streak=sin(clay.y*13.+drift+mudTime)+sin(clay.y*8.-clay.x*2.-mudTime*.7);
 float shine=smoothstep(1.69,2.,streak);
 diffuseColor.rgb*=.88+.12*drift+.08*streak;
 diffuseColor.rgb+=vec3(.18,.13,.09)*shine;`)};const W5=new Ze({color:4269849,roughness:.73}),Dm=new Ze({color:3575196,roughness:.18,metalness:.29});Dm.onBeforeCompile=Ku.onBeforeCompile;for(const[n,t,e,i]of um)for(const[s,r]of[[1.14,W5],[1,fm(n,t)?Dm:Ku]]){const o=new Du(1e-4,s,48,9).rotateX(-X/2),a=o.attributes.position;for(let l=0;l<a.count;l++){const h=a.getX(l),f=a.getZ(l),d=Yl(Math.atan2(f,h),n),u=n+e*d*h,m=t+i*d*f;a.setXYZ(l,u,Xu(u,m)+(s===1?.06:.018),m)}o.computeVertexNormals();const c=new fe(o,r);c.receiveShadow=!0,Xt.add(c)}function X5(n,t,e){if(zr(n,t)>.02)return;const i=.42+1.04*Re(),s=i*(.48+.38*Re()),r=E(n,se(n,t)-.06,t,i*2,s*2.2,i*1.78,[7954763,6575953,9797997,5786690][e%4],qe);r.rotation.y=e*1.82,Ah.push([n,t,.35*i,.32*i,s,1,0])}for(let n=0;n<236;n++){const[t,e]=ws.route(n*ws.lap/236,6*Math.sin(n*2.14));Math.abs(t)<8&&e<82||X5(t,e,n)}for(const[n,t]of[[-9,-6],[0,-10],[9,-6],[-10,4],[10,4]])Hn.push([13+n,316+t,1.84,1.84,3.25]);Hn.push([13,316,1.35,1.35,2],[18,315,1,.6,1.5],[8,314,.5,.5,1.3]);for(const[n,t,e,i]of Ch){for(let s=0;s<20;s++){const r=s*2.4,o=Yl(r,n)*1.13,a=n+e*o*Math.cos(r),c=t+i*o*Math.sin(r);E(a,.07,c,.47,.29,.45,7427653,qe);for(let l=-1;l<=1;l++)E(a+l*.12,.3,c-.22,.056,.67+.22*Math.sin(s),.068,7504179).rotation.z=l*.34}for(const s of[-1,1])for(let r=0;r<22;r++){const o=t-i-12+r*.8,a=n+s*1.35+1.6*Math.sin(r*.14);zr(a,o)>.04||(E(a,Xu(a,o)+.058,o,.54,.04,.91,r%3?5716004:7357996).rotation.y=.26*Math.cos(r*.14))}}const q5=(n,t)=>n>248&&n<408&&t<-100&&t>-600&&!(n>380&&t>-418&&t<-295)&&qo.samples.every(e=>(e.x-n)**2+(e.z-t)**2>21**2),Y5=new Pn(.44,.16,6,12).rotateX(X/2);for(let n=0;n<260;n++){const t=247+Re()*164,e=-600+Re()*498;if(q5(t,e))if(n%4===0)Cs(t,e);else if(n%11===0){for(let i=0;i<6;i++)for(let s=0;s<3;s++)E(t+i-2.5,.18+.33*s,e,1,1,1,i%2?bt:Di,Y5);E(t,3,e,.1,6,.1,it),E(t+1.3,5.2,e,2.6,1.3,.12,Di),E(t+1.6,1,e+1,.63,.94,.46,te),E(t+1.6,1.7,e+1,.52,.52,.52,it,qe);for(const i of[-1,1])E(t+1.6+i*.17,.32,e+1,.2,.65,.26,wt)}else for(let i=0;i<15;i++){const s=t+Re()*5-2.5,r=e+Re()*4-2;E(s,.26,r,.08,.51,.08,3564080),E(s,.57,r,.33,.32,.32,[it,16763443,15355252][i%3],qe)}}for(const[n,t,e,i,s]of[[400,-355,6,44,12],[235,-384,4,16,9],[235,-174,4,16,9],[331,-623,22,4,11]])Hn.push([n,t,e,i,s]);E(-373,-.12,-270.5,266,.24,285,8557652);E(-240,.022,-270,80,.035,18,4345430);for(const n of[-1,1])E(-240,.054,-270+n*8,80,.018,.17,it);for(let n=-208;n>=-265;n-=8)E(n,.055,-270,4,.02,.22,it);function Z5(){const n=Ut.children.length,t=5334343,e=2635577,i=9542031,s=16762169;E(0,.01,-100,210,.02,200,7504209),E(0,.027,-48,18,.024,168,4345430),E(-25,.028,-73,82,.03,115,7963016),E(17,.028,-62,80,.031,46,7963016);const r=(h,f,d,u,m)=>Hn.push([f-275,-270-h,u/2,d/2,m]);function o(h,f,d,u=!1){r(h,f,u?.36:d,u?d:.36,3.8);const m=Math.ceil(d/5);for(let x=0;x<=m;x++){const p=d*(x/m-.5);E(h+(u?0:p),1.85,f+(u?p:0),.21,3.7,.21,e)}for(let x=0;x<10;x++)E(h,.31+x*.36,f,u?.09:d,x===0?.58:.063,u?d:.09,x===0?i:e);for(let x=0;x<d;x++)E(h+(u?0:x-d/2),1.9,f+(u?x-d/2:0),.045,3.1,.045,e)}o(0,-200,210);for(const h of[-1,1]){o(h*105,-100,200,!0),o(h*56.5,0,97),r(h*8,0,1,1,8),E(h*8,4,0,1,8,1,t);for(let f=0;f<4;f++)E(h*8,1+f*.7,0,1.04,.34,1.04,s);E(h*8,8.35,0,.48,.6,.48,te),E(h*6,.06,-17,.16,.03,52,s)}E(0,7.36,0,17,2,1.15,e),qt(Ut,"MILITÄRBASIS",0,7.36,.63,15,1.95,0,"#354830"),qt(Ut,"AUSFAHRT",0,7.36,-.63,14,1.9,X),E(-14,.48,-7,6,.96,6,i),E(-14,1.95,-9.88,6,2.4,.22,t),E(-16.88,1.95,-7,.22,2.4,6,t);for(const h of[-1,1])E(-14+h*2.88,2,-4.14,.24,2.4,.24,e),E(-11.1,2,-7+h*2.88,.24,2.4,.24,e);E(-11.15,1,-7,.63,.1,6,e),E(-14,1,-4.1,6,.1,.63,e),E(-12.4,1.05,-5.7,2.6,.1,1.34,ke),E(-12.8,1.38,-5.42,.72,.56,.11,e),E(-12.8,1.38,-5.485,.66,.48,.035,6863580),E(-12,.83,-6.84,.77,.25,.83,e),E(-12,1.2,-7.2,.77,1,.18,e),qt(Ut,"WACHE",-10.44,3.28,-7,4.6,.88,X/2,"#243631"),qt(Ut,"WACHE",-14,3.28,-3.44,4.6,.88,0,"#243631"),E(-14,3.4,-7,7,.4,7,t),r(-14,-7,6,6,3.6),E(12,5,-5,.15,10,.15,it),[bt,14231845,s].forEach((h,f)=>E(14,9.5-f*.8,-5,4,.8,.09,h));for(const[h,f]of[-53,-25,3].entries()){for(const u of[-1,1]){E(f+u*11,4,-142,.7,8,24,t),r(f+u*11,-142,.7,24,8),E(f+u*5.7,9,-142,11.9,.45,25,e).rotation.z=-u*.18;for(let m=0;m<7;m++)E(f+u*11,4,-153+m*3.7,1,8,.35,e);E(f+u*10,3.7,-130,1.7,7.4,.5,i)}E(f,4,-154,22,8,.65,t),r(f,-154,22,.65,8),E(f,7.6,-130,22,1.25,.7,t),E(f,.035,-142,22,.025,24,i),qt(Ut,"HALLE 0"+(h+1),f,7.6,-142+12.39,8,1.22);for(let u=0;u<5;u++)E(f,6.85,-151+u*4,7,.12,.4,it)}for(const[h,f]of[-32,-75,-118].entries()){const d=new rn(1,1,1,18,1,!1,0,X).rotateZ(X/2);E(-86,0,f,21,9,9,t,d),E(-86,2,f,19,4,16,i),r(-86,f,21,18,9),E(-75.48,2.2,f,.36,4.4,8,e);for(let u=0;u<6;u++)E(-75.24,.52+u*.64,f,.16,.08,7.9,wt);qt(Ut,"B 0"+(h+1),-75.1,3.1,f,4,1.2,X/2)}for(const h of[-39,-27,-15]){for(const f of[-1,1])E(h+f*4,.065,-31,.16,.03,11,it);E(h,.065,-36.5,8,.03,.16,it);for(let f=0;f<6;f++)E(h-2.5+f,.18,-35.6,1,.28,.44,f%2?s:e)}for(const h of[-53,-25,3]){for(let f=0;f<6;f++)E(h,.067,-126+f*5,.18,.025,3,s);for(const f of[-1,1])E(h+f*8,.067,-130,1.3,.025,21,s)}for(const h of[-54,-92])for(let f=0;f<5;f++){const d=-62+f*2.35;r(d,h,2.25,5,2.24),E(d,1.13,h,2.25,2.2,5,f%2?t:10851431);for(const u of[-1,1])E(d+u*.91,1.13,h,.13,2.25,5.1,e)}for(const[h,f]of[[-16,!0],[-40,!1]]){const u=f?2807295:s;E(h,.055,-75,16,.035,20,4476754);for(const m of[-1,1]){E(h+m*4.4,.083,-75,.19,.02,20,u);for(const x of[-1,1]){E(h+m*7,3,-75+x*9,.34,6,.34,e),r(h+m*7,-75+x*9,.34,.34,6);for(let p=0;p<4;p++)E(h+m*7,.5+p*.55,-75+x*9,.37,.24,.37,u)}if(E(h,5.75,-75+m*9,14.4,1.42,.3,e),qt(Ut,f?"WASCHZELT":"REPARATUR",h,5.75,-75+m*9.18,11,1.34,m<0?X:0,f?"#135474":"#744314"),E(h,4.97,-75+m*9,12,.1,.28,u),f){E(h+m*7,2.95,-75,.15,5.9,18,t),r(h+m*7,-75,.35,18,6),E(h+m*3.6,7,-75,7.65,.2,19,t).rotation.z=-m*.29;for(let p=-2;p<=2;p++)E(h+m*3.6,7.1,-75+p*4.55,7.66,.14,.16,3557165).rotation.z=-m*.29;E(h+m*2.7,4.58,-75,.17,.19,7,wt);for(let p=-3;p<=3;p++)E(h+m*2.7,4.39,-75+p,.29,.26,.23,u);E(h+m*3.9,.095,-75,.5,.04,13,bt);for(let p=-15;p<=15;p++)E(h+m*3.9,.122,-75+p*.4,.5,.03,.12,wt);E(h+m*5.96,1.5,-78,1.65,3,2.8,2716815),r(h+m*5.96,-78,1.65,2.8,3);for(const p of[.36,2.6])E(h+m*5.96,p,-78,1.69,.2,2.86,wt);const x=new Pn(.8,.087,6,24).rotateY(X/2);for(let p=0;p<4;p++)E(h+m*(6.38-.16*p),1.6,-72,1,1,1,1481683,x);E(h+m*5.8,1.58,-75+3.83,.16,1.68,.16,1481683),E(h+m*5.8,2.58,-75+3.8,.26,.7,.25,bt).rotation.x=.25,E(h+m*5.8,2.92,-75+3.92,.21,.23,.22,s)}else{E(h+m*5.6,2,-75,.68,4,.72,te),E(h+m*4.8,.19,-75,2.3,.28,.8,wt),r(h+m*5.6,-75,.7,.8,4),E(h+m*1.53,.1,-75,1.15,.06,8,wt);for(let x=-4;x<=4;x++)E(h+m*1.53,.14,-75+x,1,.04,.16,s);E(h+m*6.45,.88,-71,1.6,1.76,4,11875625),r(h+m*6.45,-71,1.6,4,3.8);for(let x=0;x<4;x++)E(h+m*5.62,.38+x*.36,-71,.08,.08,3.5,it);E(h+m*6.45,1.82,-71,1.8,.15,4.2,wt),E(h+m*7,2.9,-71,.2,2.15,4,e);for(let x=0;x<4;x++){const p=-72.3+x*.86;if(E(h+m*6.8,2.85,p,.14,1.04,.12,it),x<2)for(const g of[-1,1])E(h+m*6.8,3.42,p+g*.15,.15,.38,.14,it).rotation.x=g*.52;else x===2?E(h+m*6.8,3.43,p,.22,.28,.67,i):E(h+m*6.8,2.47,p,.24,.57,.24,te)}for(let x=0;x<3;x++)E(h+m*6.25,.33+x*.64,-79,1,1,1,bt,new Pn(.87,.31,7,20).rotateX(X/2));r(h+m*6.25,-79,2.3,2.3,2)}}}for(const[h,f,d]of[[0,0,3.5],[-2,3,1.6],[2,-3,1.9]])E(-16+h,.088,-75+f,d,.015,d*.74,4231086,new rn(1,1,1,24));const a=new rn(10,10,.055,48);E(30,0,-61,1,2,1,e,a),E(30,.09,-61,1,1,1,s,new Pn(8.7,.19,5,64).rotateX(X/2));for(const h of[-1,1]){E(30+h*2.7,.084,-61,1.3,.04,10,it),E(72+h*12,.068,-100,.23,.04,174,it);for(let f=0;f<18;f++)E(72+h*14,.24,-185+f*10,.42,.46,.42,Ji);for(let f=-4;f<=4;f++)E(72+f*2.4,.064,-100+h*80,1.24,.04,10,it)}E(30,.084,-61,6,.04,1.36,it),E(72,.025,-100,27,.05,178,3752529);for(let h=0;h<15;h++)E(72,.066,-170+10*h,.48,.03,5,it);E(33,7,-118,7,14,7,i),E(33,14,-118,11,1,11,t),E(33,16,-118,9,3,9,tn),E(33,18,-118,11,1,11,e),E(33,20,-118,.3,5,.3,it),E(33,22.7,-118,.65,.65,.65,Di),r(33,-118,10,10,23);const c=new Gr().setFromAxisAngle(new I(0,1,0),X/2),l=new I(-275,0,-270);for(const h of Ut.children.slice(n))h.position.applyQuaternion(c).add(l),h.quaternion.premultiply(c)}Z5();Ye(Ut);const $5=M5(Xt),j5=y5(Ut,se,Ic);function Um(n){const t=new Map;for(const e of n){const[i,s,r,o]=e;for(let a=Math.floor((i-r-6)/16);a<=Math.floor((i+r+6)/16);a++)for(let c=Math.floor((s-o-6)/16);c<=Math.floor((s+o+6)/16);c++){const l=a*256+c;t.has(l)||t.set(l,[]),t.get(l).push(e)}}return(e,i)=>t.get(Math.floor(e/16)*256+Math.floor(i/16))||[]}const K5=Um(Hn),Nm=Um(Ah),Fm=new Ru(1,512).rotateX(-Math.PI/2),_l=Fm.attributes.position;for(let n=1;n<_l.count;n++){const t=_l.getX(n),e=_l.getZ(n),i=Ks(Math.atan2(t,e));_l.setXYZ(n,t*i,0,e*i)}const Ju=new fe(Fm,new Es({uniforms:{time:{value:0}},vertexShader:`varying vec2 p;varying float radius;varying vec3 eye;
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
 }`}));Ju.position.set(gs.x,.12,gs.z);Xt.add(Ju);const Bn=new ee;Xt.add(Bn);const Rn=new ee;Bn.add(Rn);const Qu=16732701,Dh=1060424,bi=16775132,qr=new Eh;qr.moveTo(-1,-2);qr.lineTo(1,-2);qr.lineTo(1,.75);qr.quadraticCurveTo(.85,1.9,0,2.5);qr.quadraticCurveTo(-.85,1.9,-1,.75);qr.closePath();for(const[n,t,e]of[[-.17,.41,Dh],[.24,.15,Qu],[.39,.09,bi]]){const i=new Iu(qr,{depth:t,bevelSize:.04,bevelThickness:.03,bevelSegments:2}).rotateX(Math.PI/2);D(Rn,0,n+t,0,1,1,1,e,i)}for(const n of[-1,1])D(Rn,n*.95,.58,-.54,.14,.26,3,bi),D(Rn,n*.87,.58,1.2,.13,.26,.78,bi).rotation.y=-n*.28,D(Rn,n*.54,.58,1.89,.13,.26,1.05,bi).rotation.y=-n*.74,D(Rn,n*.83,.81,.76,.14,.11,.21,n<0?65409:16720418);D(Rn,0,.68,-.08,1.29,.34,.65,Dh);D(Rn,0,.95,-.43,1.32,.71,.18,Qu);D(Rn,0,.72,.68,1.58,.44,.3,Dh);D(Rn,0,1.08,.82,1.66,.44,.08,6667996).rotation.x=-.3;D(Rn,0,.55,-2.16,.63,1.08,.52,Dh);D(Rn,0,.89,-2.16,.67,.12,.55,Qu);Ye(Rn);const ni=new ee;Bn.add(ni);const J5=new Tc(.5);for(let n=0;n<32;n++)D(ni,0,0,0,.4,.06,.65,14680063,J5);function zm(){Bn.position.set(145,.12,562),Bn.rotation.set(0,0,0),ni.visible=!1}function Q5(n,t,e,i=0,s=0){e?(Xt.add(ni),ni.position.set(e.x,.16,e.z),ni.rotation.y=i,t=s):ni.parent!==Bn&&(Bn.add(ni),ni.position.set(0,0,0),ni.rotation.y=0),Ju.material.uniforms.time.value=n,Rn.position.y=.033*Math.sin(n*2.7),Rn.rotation.z=.025*Math.sin(n*1.8),Rn.rotation.x=-t*.002,ni.visible=Math.abs(t)>2,ni.visible&&ni.children.forEach((r,o)=>{const a=(o/32+n*.84)%1;r.position.set((o%2?1:-1)*(.87+a*1.85+.14*Math.sin(o)),.035,-Math.sign(t)*(1.6+a*6)),r.scale.set(.74*(1-a),.07,1-a)})}function t4(n,t,e){const i=Bn.position,s=i.x+Math.sin(n)*t*e,r=i.z+Math.cos(n)*t*e;return Bn.rotation.y=n,Xr(s,r)>-2.65||Math.abs(s-140)<4.65&&r<568?!1:(i.set(s,.12,r),!0)}const Tn=new ee;Xt.add(Tn);const uc=new Qo([[6,1,-24.5],[10,2,-24.6],[15,5,-24.6],[19,12,-22.6],[21,18,-18],[20,23,-12],[18,26,-6],[16,27,1],[14,27.5,7],[12,29,11],[10,31,14]].map(([n,t,e])=>new I(n,t,e))),Pr=2528339,td=12183415,Ll=6151543,Ca=1069621,I0=1320246,e4=new kn(.5,16,12),vr=new In(.5,1,7),Uc=new ea(1,1,1,2,.19),Ga=new Map;function xe(n,t,e,i,s,r,o,a,c=e4){const l=D(n,t,e,i,s,r,o,a,c);return Ga.has(a)||Ga.set(a,new Ze({color:a,roughness:.36,metalness:.09})),l.material=Ga.get(a),l}const Uh=new Ac(uc,76,1,14,!1),D0=Uh.attributes.position,Om=[];for(let n=0;n<D0.count;n++){const t=Math.floor(n/15)/76,e=uc.getPointAt(t),i=new I().fromBufferAttribute(D0,n).sub(e),s=.68+2.42*t+.085*Math.sin(110*t),r=i.clone().multiplyScalar(s).add(e);D0.setXYZ(n,r.x,r.y,r.z),Om.push(...new Ht(i.y<-.46?td:Math.floor(t*32)%4===0?2131792:Pr).toArray())}Uh.setAttribute("color",new ce(Om,3));Uh.computeVertexNormals();const Bm=new Ze({vertexColors:!0,roughness:.48});Ga.set(-1,Bm);Tn.add(new fe(Uh,Bm));for(let n=1;n<23;n++){const t=n/24,e=uc.getPointAt(t),i=.68+2.42*t,s=new I(0,1,0).projectOnPlane(uc.getTangentAt(t)).normalize();e.addScaledVector(s,i+.18),xe(Tn,e.x,e.y,e.z,i*.63,i*.97,i*.68,Ca,vr).quaternion.setFromUnitVectors(new I(0,1,0),s)}xe(Tn,14.4,27.6,6.6,8.5,9.1,11,Pr).rotation.x=-.3;xe(Tn,13.4,26.8,8.1,7,7.8,9,td);xe(Tn,11.8,30,11.4,6.6,8,7.6,Pr);const Ie=new ee,Ui=new ee;Tn.add(Ie);Ie.add(Ui);Ie.position.set(10,31,14);xe(Ie,0,1.66,0,8.55,7.48,7.88,Pr);xe(Ie,0,1.81,3.8,8.48,4.23,7.89,Ll,Uc).rotation.x=.067;xe(Ie,0,-.17,4,7.54,.48,7.52,7741750,Uc);xe(Ie,0,-1.03,1.14,6.9,3.55,1.7,5118513);Ui.position.set(0,-1.32,.63);xe(Ui,0,-.58,3.12,8.06,1.94,7.61,td,Uc);xe(Ui,0,.32,3.08,7.34,.53,7.4,11216964,Uc);xe(Ui,0,.62,3.15,4.72,.59,5.75,16276328);for(const n of[-1,1]){const t=14.5+n*3.43;xe(Tn,t,26.35,5,4.5,7,5.47,Pr).rotation.x=-.47,xe(Tn,t,23.89,4.7,2.52,4.2,2.69,Ll).rotation.x=.37,xe(Tn,t,22.26,5.78,3.95,1.77,5.17,Pr,Uc);for(let e=-1;e<=1;e++)xe(Tn,t+e*1.14,22,8.51,.94,1.86,.93,bi,vr).rotation.x=1.86;xe(Tn,12+n*3.36,27.15,11.05,1.58,4.61,1.93,Ll).rotation.x=-.52,xe(Tn,12+n*3.36,25.9,12.95,1.55,1.43,3.33,Pr);for(const e of[-1,1])xe(Tn,12+n*3.36+e*.4,25.43,14.39,.69,1.32,.67,bi,vr).rotation.x=2.53;xe(Ie,n*3.04,4.01,2.4,2.51,2.84,2.34,Ca),xe(Ie,n*3.17,4.18,2.81,2.19,2.22,2.22,16761655),xe(Ie,n*3.17,4.2,3.64,1.14,1.63,.88,I0),xe(Ie,n*3,4.57,4.01,.44,.44,.31,bi),xe(Ie,n*2.99,5.17,2.83,3.32,1.13,2.61,Ll).rotation.z=n*.32,xe(Ie,n*2.35,3.4,6.23,1.26,.58,1.53,Ca),xe(Ie,n*2.35,3.6,6.36,.74,.46,.99,I0),xe(Ie,n*2.67,1.96,7.66,1.15,.85,.39,Ca),xe(Ie,n*2.67,2.05,7.8,.72,.54,.27,I0),xe(Ie,n*4.06,-.6,.59,.56,1.94,1.94,Ca),xe(Ie,n*4.36,-.6,.59,.29,1.12,1.12,16754466);for(let e=0;e<5;e++)xe(Ie,n*3.6,-.62,2+e*1.16,.9,e%2?1.09:1.55,.97,bi,vr).rotation.x=Math.PI,xe(Ui,n*3.45,.77,1.8+e*1.08,.72,1.05,.8,bi,vr);for(let e=0;e<3;e++)xe(Ie,n*(.63+e*1.2),-.55,7.31,1.09,1.21+e*.23,1.12,bi,vr).rotation.x=Math.PI,xe(Ui,n*(.52+e*1.14),.73,6.48,.78,.96,.78,bi,vr)}Ye(Ie);Ye(Ui);Ye(Tn);const Kl=new I(10,29.3,21.5);function km(n,t){Tn.visible=t.lengthSq()<57600,!(Xs>=0)&&(Ui.rotation.x=.25+.065*Math.sin(n*1.67)+.39*(1-be.smoothstep(t.distanceTo(Kl),5,14)),Ie.rotation.x=.1+.033*Math.sin(n*1.3),Ie.rotation.y=.095*Math.sin(n*.73))}function tu(n){for(const t of Ga.values())t.transparent=n,t.depthWrite=!n,t.opacity=n?.24:1,t.needsUpdate=!0}const Hm=new I,Wa=new I,ks=new ee;Xt.add(ks);const Vm=new xn({color:12255043,transparent:!0,opacity:.8,depthWrite:!1});for(let n=0;n<2;n++){const t=new fe(new Pn(1.82,.043,6,40),Vm);t.rotation.x=n*Math.PI/2,ks.add(t)}ks.visible=!1;let Xs=-1;const Fn=be.smoothstep;function n4(n){return n.distanceToSquared(Kl)<5.4**2||n.distanceToSquared(Ie.position)<5.2**2}function Gm(n){Xs>=0&&n&&(n.scale.setScalar(1),n.rotation.z=0),Xs>=1.15&&tu(!1),Xs=-1,ks.visible=!1,Ui.rotation.x=0}function Jl(){return Xs>=0}function i4(n,t){Xs=0,Hm.copy(n),Wa.copy(t)}function Ma(n){return uc.getPointAt(n)}function s4(n,t){const e=Xs+=n,i=t.position;Ie.rotation.y=0,Ie.rotation.x=.1-.17*Fn(e,0,.38)+.17*Fn(e,.72,1.05),Ui.rotation.x=.62+.34*Fn(e,0,.32)-.92*Fn(e,.63,.89),e>=1.15&&e-n<1.15&&tu(!0),e>=8.56&&e-n<8.56&&tu(!1);const s=1-.78*Fn(e,0,.69)+.78*Fn(e,8.48,9.52);t.scale.setScalar(s);const r=new I;if(e<.68)i.lerpVectors(Hm,Kl,Fn(e,0,.68)),r.copy(Ie.position);else if(e<1.17)i.lerpVectors(Kl,Ma(1),Fn(e,.68,1.17)),r.copy(Ma(.99));else if(e<8.48){const c=(e-1.17)/7.31,l=1-c*(.52+.48*c);i.copy(Ma(l)),r.copy(Ma(Math.max(0,l-.012)))}else{const c=Fn(e,8.48,9.52);i.lerpVectors(Ma(0),Wa,c),i.y+=1.55*Math.sin(c*Math.PI),r.copy(Wa)}const a=Math.atan2(r.x-i.x,r.z-i.z)-t.rotation.y;return t.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-n*12)),t.rotation.z=.16*Math.sin(3*e)*Fn(e,1,1.6)*(1-Fn(e,8.18,8.65)),ks.visible=e>.86&&e<9.5,ks.position.copy(i),ks.position.y+=s*1.35,ks.rotation.set(e*1.7,e*2,0),Vm.opacity=.76*(1-Fn(e,8.65,9.48)),e>=9.52?(i.copy(Wa),t.rotation.set(0,Math.PI,0),Gm(t),!0):!1}function r4(n,t){const e=Xs,i=new I(Math.max(t.x,9),0,t.z).normalize(),s=1-Fn(e,.9,1.72);i.multiplyScalar(10+4*s),i.x+=7*s,i.y=5.8+3*Fn(e,7.6,8.8);const r=t.clone().add(i);r.lerp(Wa.clone().add(new I(0,5,11)),Fn(e,8.65,9.52)),n.position.copy(r);const o=t.clone();o.y+=.75,o.lerp(Ie.position,.48*s),n.lookAt(o)}function o4(n,t,e){return e?54:n*t<0?10+38*Math.min(1,Math.abs(t)/.7):t===0?5:0}function a4(n,t,e,i,s){return t&&e?n/19e3:n/(i?520:s?960:3800)/(t?4:1)}function Nh(n){return'<svg aria-hidden="true" width="48" height="44" viewBox="0 0 52 48" style="vertical-align:middle" fill="none" stroke="#122039" stroke-width="2.4" stroke-linejoin="round">'+n+"</svg>"}const c4=Nh('<path d="M20 3h12M26 3v6M39 13l5-5" stroke="currentColor" stroke-width="4"/><circle cx="26" cy="27" r="19" fill="#ffb629"/><circle cx="26" cy="27" r="15" fill="white"/><path d="M26 15v12l9 5M14 27h3m18 0h3m-12 9v3" stroke-width="3"/>'),l4=["#ff553c","#48cffa","#ffc139"].map(n=>Nh('<path fill="'+n+'" d="M4 34Q0 6 24 5Q42 4 46 26L49 39H16L5 34Z"/><path fill="#213354" d="M19 18L44 16L47 28H27Z"/><path d="M26 21l15-1M8 28l7 3" stroke="white"/><circle cx="17" cy="20" r="4" fill="silver"/>')).join(""),h4=Nh('<path fill="#97dfff" d="M21 7h10l2 5 6-1 5 8-4 5 4 6-5 8-7-1-2 5h-9l-2-6-6 1-5-8 4-5-4-6 5-7 6 1Z"/><circle cx="26" cy="24" r="8" fill="#153252"/><path stroke="#ffb323" stroke-width="3" d="M3 21Q6 1 32 3L28 0M49 27Q44 47 20 45l5 2"/>');function f4(n,t){return Nh((n?'<path fill="#52dcec" d="M17 25h28v14H17z"/><path d="M23 27v12m7-12v12m7-12v12"/><rect x="12" y="16" width="36" height="11" rx="4" fill="#ffbd45"/><circle cx="39" cy="8" r="5" fill="white"/>':t?'<path fill="#cee7fa" d="M9 35L29 16Q27 3 39 4L34 11L40 17L48 11Q49 24 36 23L16 43Z"/>':'<path d="M10 40L46 4M8 29l13 13M18 18l14 14"/><path fill="#75e8f5" d="M16 33L32 10L40 18L23 40Z"/>')+'<path fill="#ffcb91" d="M4 43V26Q4 21 9 23V12Q12 8 15 12V25L24 23Q30 24 28 31L24 43Z"/>')}const Ue=new ee;Xt.add(Ue);Ue.position.set(13,0,316);const Js=8868140,Br=2697003,Ql=11770473,$p=15710850,dc=new rn(.5,.5,1,10),Nc=new kn(.5,9,6),Wm=new In(.5,1,7),Xm=[],qm=[];function Fh(n,t,e,i=0,s=2.6){const r=D(Ue,n,t,e,.45,s,.45,Js,dc);return r.rotation.order="YXZ",r.rotation.set(X/2,i,0),r}for(const[n,t,e]of[[-9,-6,15244087],[0,-10,2192472],[9,-6,13460539],[-10,4,2652814],[10,4,13867041]]){const i=new ee;Ue.add(i),i.position.set(n,0,t),i.rotation.y=Math.atan2(-n,-t);const s=new rn(2.15,2.15,4.2,3).rotateX(X/2).rotateZ(X);D(i,0,1.08,0,1,1,1,e,s),D(i,0,.78,2.12,.54,.73,.02,2498603,s);for(const r of[-1,1])D(i,r*.93,1.63,2.15,.095,3.8,.095,16113578).rotation.z=r*.525,D(i,r*1.65,.42,2.65,.62,.9,.51,r<0?Ql:Br),D(i,r*1.65,.44,2.93,.48,.41,.13,Js)}for(let n=0;n<20;n++){const t=n*X/10;D(Ue,Math.cos(t)*1.48,.21,Math.sin(t)*1.48,.61,.48,.6,8812905,Nc)}for(let n=0;n<5;n++)Fh(0,.24+n*.08,0,n*1.2,2);for(let n=0;n<8;n++){const t=D(Ue,Math.cos(n)*.45,.88,Math.sin(n)*.46,.72,1.4,.74,16746530,Wm);t.material=new xn({color:n%2?16737063:16768336}),Xm.push(t)}const ed=new S_(16748855,9,7);ed.position.set(0,1.7,0);Ue.add(ed);for(let n=0;n<12;n++)Fh(-6+n%3*.51,.21+Math.floor(n/3)*.43,1,0,1.4);D(Ue,-5,.43,-2,.96,.85,.96,Js,dc);D(Ue,-5,1.06,-2,.4,.45,.4,Ql,dc);for(const n of[-3,3])Fh(n,.32,0);Fh(0,.32,3,X/2);D(Ue,5,1,-1,1.8,.57,1,Br);for(const n of[-1,1])D(Ue,5+n*.72,.5,-1,.12,1,.12,Br);for(let n=-3;n<=3;n++)D(Ue,5+n*.23,1.33,-1,.07,.07,1.06,12038828),n%2&&D(Ue,5+n*.23,1.47,-1,.17,.17,.72,11158308,Nc);D(Ue,-4,3.5,8,.13,7,.13,Js);D(Ue,-2.8,6.12,8,2.4,1.35,.1,2522474);qt(Ue,"CAMP",-2.8,6.15,8.07,2.18,.74);for(const n of[-1,1])D(Ue,n*4,1.25,8,.17,2.5,.17,Js),D(Ue,n*4,2.52,8,.46,.64,.46,16763976),D(Ue,n*4,2.94,8,.74,.36,.74,Br,Wm);for(const[n,[t,e,i]]of[[-5,-3,0],[5,-2,0],[0,2.9,X],[-3,0,X/2],[3,0,-X/2],[-5,2,0]].entries()){const s=new ee,r=[],o=[];Ue.add(s);const a=n>=2&&n<5;s.position.set(t,a?-.14:0,e),s.rotation.y=i,D(s,0,1.14,0,.56,.67,.4,Ql),D(s,0,1.74,0,.49,.5,.49,$p,Nc),D(s,0,1.94,0,.65,.2,.62,2643524,dc),D(s,0,1.44,.05,.54,.11,.44,13647395),D(s,0,1.27,.25,.13,.31,.06,13647395);for(const c of[-1,1]){D(s,c*.096,1.78,.224,.046,.054,.03,Br);const l=new ee;s.add(l),l.position.set(.35*c,1.4,0),D(l,0,-.17,0,.16,.34,.2,Ql),D(l,0,-.51,0,.15,.4,.16,$p),r.push(l);const h=D(s,c*.154,a?.75:.43,a?.31:0,.23,.84,.29,2115382);o.push(h),a&&(h.rotation.x=-1.52,D(s,c*.154,.49,.68,.22,.7,.23,2115382))}n===0&&(D(r[0],.23,-.88,0,.12,1.03,.12,Js),D(r[0],.23,-1.34,.04,.16,.3,.49,Br)),n===1&&D(r[1],0,-.97,0,.07,.79,.07,13290701),n===5&&(D(s,0,1.12,.55,.42,1.36,.41,Js,dc).rotation.z=X/2),qm.push({root:s,arms:r,legs:o})}for(let n=-8;n<=8;n++){const t=3.65+.011*n*n;D(Ue,n*.5,t,8,.53,.034,.034,Br).rotation.z=.044*n;const e=D(Ue,n*.5,t-.1,8,.145,.2,.145,16767603,Nc);e.castShadow=!1}for(const n of[-1,1])D(Ue,n*4,3.4,8,.095,2.02,.09,Js);for(let n=0;n<35;n++){const t=n*2.4,e=4+Math.sin(n)*.91;D(Ue,Math.cos(t)*e,.016,Math.sin(t)*e,.46,.05,.31,n%2?10718309:12759696,Nc)}Ye(Ue);function Ym(n,t){Ue.visible=Ue.position.distanceToSquared(t)<150**2,Ue.visible&&(ed.intensity=10+2*Math.sin(n*13),Xm.forEach((e,i)=>{e.scale.y=1.42+.47*Math.sin(i+n*9),e.position.y=.48+e.scale.y*.5,e.rotation.z=Math.sin(i+n*6)*.23}),qm.forEach(({root:e,arms:i,legs:s},r)=>{const o=n*3+r;r===5&&(e.position.z=3+3*Math.sin(n*.6),e.rotation.y=1.57*(1-Math.tanh(10*Math.cos(n*.6))),s.forEach((a,c)=>a.rotation.x=.46*Math.sin(n*6+c*X))),i.forEach((a,c)=>{a.rotation.x=r===0?-1.98+.78*Math.sin(o):r===1?-1.45+.22*Math.sin(o):r===5?-1.19:-.72+.34*Math.sin(o+c),a.rotation.z=r===0?c?-.36:.36:0})}))}const Zm=[],U0=[16727349,2412261,16762145,2317516,16777215,1779779],$m=[],u4=new ts,ya=new ze,N0=2110027;function zh(n,t,e,i,s){const r=new ee;Xt.add(r),r.position.set(n,0,t),r.rotation.y=e;const o=i*1.35,a=[];for(let f=0;f<s;f++){const d=1.6+f*1.07,u=-f*1.72;D(r,0,d/2,u,o,d,1.77,N0),D(r,0,d,u+.83,o,.12,.1,f%2?15746870:16777215);for(let m=0;m<i;m++){const x=(m-(i-1)/2)*1.35,p=f*i+m;if(D(r,x,d+.21,u,1,.42,.89,U0[(f+m)%2?0:3]),p%11===5)continue;const g=[16762519,10445377,14851438][p%3];D(r,x,d+.8,u,.62,.75,.45,U0[(p*7+f)%6]),D(r,x,d+1.39,u,.44,.44,.43,g),D(r,x,d+1.64,u,.5,.13,.58,p%3?N0:16730419);for(const y of[-1,1])D(r,x+y*.17,d+.47,u+.37,.22,.21,.56,3687260);a.push({x,y:d+1.04,z:u,i:p})}}const c=s*1.07+4.4;for(const f of[-1,1])D(r,f*(o/2-.2),c/2,2-s*1.72,.38,c,.38,N0);D(r,0,c,-s*.8,o+1,.4,s*1.72+3,16118495).rotation.x=.075,qt(r,"NORDRING",0,c+.5,1.83,Math.min(o*.5,12),1.6);for(const f of[-1,1])hm(r,f*o*.37,c+1,1.9,Math.min(o*.23,5.6));Ye(r);const l=new ai(u4,new Ze,a.length*2+2*a.filter(f=>f.i%6===0).length);l.frustumCulled=!1,l.instanceMatrix.setUsage(Ec);let h=0;for(const f of a){for(let d=0;d<2;d++)l.setColorAt(h++,new Ht(16167552));f.i%6===0&&(l.setColorAt(h++,new Ht(16777215)),l.setColorAt(h++,new Ht(U0[Math.floor(f.i/6)%5])))}r.add(l),Zm.push(r),$m.push(a)}zh(405,-355,Math.PI/2,65,6);zh(238,-384,Math.PI/2,23,4);zh(237,-174,Math.PI/2,22,4);zh(331,-620,0,31,5);function jm(n,t){Zm.forEach((e,i)=>{const s=Math.hypot(t.x-e.position.x,t.z-e.position.z);if(e.visible=s<275,!e.visible)return;const r=e.children[e.children.length-1];let o=0;function a(c,l,h,f,d,u,m){ya.position.set(c,l,h),ya.scale.set(f,d,u),ya.rotation.z=m,ya.updateMatrix(),r.setMatrixAt(o++,ya.matrix)}if(!(s>112&&r.userData.ready)){for(const c of $m[i]){const l=.43*Math.sin(n*5+c.i*1.71),h=s<67?.24:.73;for(const f of[-1,1]){const d=f*h+l;a(c.x+f*.34-Math.sin(d)*.34,c.y+Math.cos(d)*.34,c.z+.1,.15,.78,.17,d)}if(c.i%6===0){const f=c.x+.37-Math.sin(l)*1.4,d=c.y+Math.cos(l)*1.4;a((f+c.x+.37)/2,(d+c.y)/2,c.z+.15,.05,1.44,.05,l),a(f+.37,d-.2,c.z+.15,.81,.53,.06,l*.64)}}r.instanceMatrix.needsUpdate=!0,r.userData.ready=!0}})}const Oi=new kn(.5,10,7),F0=new In(.5,1,7),Km=[],Jm=[];function nd(n,t,e,i){const s=n==="goat",r=n==="boar",o=new ee,a=new ee,c=[];Xt.add(o),o.add(a),o.name=n;const l=r?5783347:s?14931906:i%2?11098408:13074500,h=3417374,f=r?.67:s?.84:1;D(o,0,f,0,r?.87:.65,r?.87:.71,1.52,l,Oi),D(o,0,f-.13,-.03,.54,.56,1.28,r?5321769:15781277,Oi),D(o,0,f+.09,-.74,.19,.28,.2,r?h:16777215,Oi),a.position.set(0,f+.08,.45),D(a,0,r?.03:.24,.23,.42,r?.52:.83,.46,l,Oi).rotation.x=.48;const d=r?0:.57;D(a,0,d,.45,.48,.44,.72,l,Oi),D(a,0,d-.09,.76,r?.38:.27,.25,.33,r?10185563:l,Oi),D(a,0,d-.07,.92,r?.26:.18,.14,.08,r?6570807:h,Oi);for(const M of[-1,1]){D(a,M*.19,d+.08,.59,.08,.09,.08,1382176,Oi),D(a,M*.2,d+.24,.29,.16,.34,.15,l,Oi).rotation.z=-M*.55,(s||!r&&i%3===0)&&(D(a,M*.12,d+.37,.38,.12,.54,.12,h,F0).rotation.x=-.48,s||(D(a,M*.16,d+.34,.42,.068,.28,.068,h,F0).rotation.x=.67)),s&&D(a,0,d-.27,.68,.12,.32,.13,h,Oi),r&&D(a,M*.165,-.06,.79,.09,.18,.1,16183262,F0);for(const T of[-1,1]){const A=D(o,M*.2,f*.45,T*.46,r?.17:.11,f*.88,r?.2:.13,l);c.push(A),D(A,0,-.45,0,1.1,.2,1.15,h)}}Ye(a);const u=.84+.06*(i%4);o.scale.setScalar(u);const m=(M,T)=>Math.hypot(M-t,T-e)<32&&(s?M>248&&M<427&&Lc(M,T)>5.5:M>56&&M<223&&T>81&&T<515)&&!ms(M,T,1.25,se(M,T));let x=t,p=e;for(let M=0;M<180&&!m(x,p);M++)x=t+Math.cos(M*2.4)*Math.sqrt(M),p=e+Math.sin(M*2.4)*Math.sqrt(M);if(!m(x,p))return;Km.push(o),o.position.set(x,se(x,p),p);let g=i%4,y=0,v=i*2.4,_=0;Jm.push((M,T)=>{const A=o.position;if(g>0){g-=M,a.rotation.x=.45+.48*Math.sin(T*2+i);return}if(y<=0){for(let S=0;S<18;S++){const P=Math.random()*X*2,N=3+Math.random()*12;let O=!0,B=A.y;for(let F=.45;F<N+.46;F+=.45){const G=A.x+F*Math.sin(P),q=A.z+F*Math.cos(P),W=se(G,q);if(!m(G,q)||Math.abs(B-W)>.42){O=!1;break}B=W}if(O){v=P,y=N;break}}if(y<=0){g=.8;return}}const C=Math.atan2(Math.sin(v-o.rotation.y),Math.cos(v-o.rotation.y));if(o.rotation.y+=be.clamp(C,-3*M,3*M),Math.abs(C)>.14)return;const b=Math.min(y,M*(r?1.03:1.55));A.x+=b*Math.sin(v),A.z+=b*Math.cos(v),A.y=se(A.x,A.z),y-=b,_+=b*4,a.rotation.x=(r?.32:.08)+.07*Math.sin(_),c.forEach((S,P)=>S.rotation.x=.4*Math.sin(_+(P===0||P===3?0:X))),y<=0&&(g=1+Math.random()*4)})}for(const[n,[t,e]]of[[78,112],[98,138],[186,102],[124,192],[196,235],[72,264],[97,313],[184,337],[166,359],[201,401],[77,419],[144,454],[192,493],[94,482]].entries())nd("deer",t,e,n);for(const[n,[t,e]]of[[165,141],[179,169],[91,219],[189,288],[76,371],[166,429],[99,499]].entries())nd("boar",t,e,n);for(const[n,[t,e]]of[[281,131],[309,102],[346,144],[370,186],[330,252],[300,221],[266,249]].entries())nd("goat",t,e,n);function Qm(n,t,e){Jm.forEach((i,s)=>{const r=Km[s];r.visible=r.position.distanceToSquared(e)<12100,r.visible?i(t,n):(r.userData.wait=(r.userData.wait||0)+t,r.userData.wait>.48&&(i(r.userData.wait,n),r.userData.wait=0))})}const d4=["Bowling","Basketball","Turbo Sprint"];function t2(n,t,e){n.innerHTML="<h2>"+d4[t]+'</h2><canvas width="640" height="420" id="cabinet"></canvas><div class="guide"></div><button id="leaveGame">Zur Halle</button>';const i=n.querySelector("canvas"),s=i.getContext("2d"),r=n.querySelector(".guide");n.querySelector("#leaveGame").onclick=e,r.textContent=["Auf die Bahn tippen und alle zehn Pins in zwei Würfen abräumen.","Tippe zum Werfen, wenn der Ball mittig unter dem Korb ist. Fünf Versuche!","Tippe auf eine Spur und weiche 15 Autos aus."][t];const o=(C,b,S,P,N)=>{s.fillStyle=N,s.fillRect(C,b,S,P)},a=(C,b,S,P)=>{s.fillStyle=P,s.beginPath(),s.arc(C,b,S,0,Math.PI*2),s.fill(),s.strokeStyle="#151632",s.lineWidth=3,s.stroke()},c=(C,b)=>{s.font="bold 26px Arial",s.fillStyle="white",s.textAlign="center",s.fillText(C,320,b)};let l=0,h=performance.now(),f=0,d=0,u=320,m=320,x=-1,p=1,g=0,y=0,v="";const _=Array.from({length:10},(C,b)=>{const S=Math.floor((Math.sqrt(1+8*b)-1)/2);return{x:320+(b-S*(S+1)/2-S/2)*58,y:197-S*35,up:!0}});function M(C){if(v){t2(n,t,e);return}t===2?p=Math.min(2,Math.max(0,Math.floor((C-95)/150))):x<0&&(m=t===0?Math.max(130,Math.min(510,C)):u,x=0,d++)}i.onpointerdown=C=>{const b=i.getBoundingClientRect();M((C.clientX-b.left)*640/b.width)};function T(C,b,S){for(const P of[-1,1])for(const N of[-1,1])o(C+P*30-7,b+N*27-12,14,24,"#060a17");o(C-30,b-47,60,94,S),o(C-21,b-20,42,37,"#1a2243"),o(C-4,b-47,8,27,"white")}function A(C){if(!i.isConnected||n.hidden)return;const b=Math.max(0,Math.min(.05,(C-h)/1e3));h=C,v||(l+=b,x>=0&&(x+=b));const S=s.createLinearGradient(0,0,0,420);S.addColorStop(0,"#301963"),S.addColorStop(1,"#070b26"),s.fillStyle=S,s.fillRect(0,0,640,420);for(let P=0;P<16;P++)o(P*43,0,2,420,"#41357e");if(t===0){o(95,48,450,372,"#ff6eaf"),o(104,48,432,372,"#b77542");for(let B=0;B<12;B++)o(104+B*36,48,34,372,B%2?"#eca868":"#ffd894");const P=x<0?0:Math.min(1,x/.8),N=320+(m-320)*Math.min(1,P*1.35),O=366-340*P;for(const B of _)if(B.up){if(x>=0&&Math.hypot(B.x-N,B.y-O)<42)for(const F of _)F.up&&F.y<=B.y&&Math.abs(F.x-B.x)<31+(B.y-F.y)*.78&&(F.up=!1,f++);B.up&&(a(B.x,B.y,14,"white"),o(B.x-6,B.y-21,12,16,"#fa4550"),a(B.x,B.y-22,8,"white"))}a(N,O,25,"#7d39de"),a(N+4,O-9,4,"#252243"),x>.88&&(x=-1,(d===2||f===10)&&(v=f===10?d===1?"Strike!":"Spare!":"Pins · "+f+"/10")),c("Pins "+f+" / 10     Wurf "+Math.min(2,d+(x<0?1:0))+"/2",32)}else if(t===1){o(223,55,194,88,"#f4fcff"),o(264,73,112,64,"#eb5b37"),o(271,80,98,57,"#292448");for(let N=0;N<9;N++)o(273+N*11,143,3,44,"#defafa");x<0&&(u=320+224*Math.sin(l*2.35));const P=x<0?0:x;a(u,356-1150*P+1190*P*P,26,"#ff862e"),o(u-25,354-1150*P+1190*P*P,50,4,"#632b21"),o(259,138,122,10,"#ff5124"),x>1&&(Math.abs(m-320)<41&&f++,x=-1,d===5&&(v="Treffer · "+f+"/5")),c("Treffer "+f+"     Würfe "+d+"/5",33)}else{o(89,0,462,420,"#2ae3dc"),o(95,0,450,420,"#232c45"),y+=v?0:b*(265+f*14);for(let P=-1;P<7;P++)for(const N of[245,395])o(N-3,P*80+y%80,6,40,"#9aaaca");y>535&&(y=0,f++,g=(g+1+Math.floor(Math.random()*2))%3,f>=15&&(v="Ziel erreicht!")),T(170+g*150,y-55,"#ff4767"),T(170+p*150,345,"#24ebea"),Math.abs(y-400)<90&&p===g&&(v="Crash · "+f+"/15"),c("Überholt "+f+" / 15",34)}if(v){o(62,155,516,114,"#10162aef"),c(v,201),c("Tippen für eine neue Runde",242);return}requestAnimationFrame(A)}requestAnimationFrame(A)}const p4=new kn(.5,16,12),z0=new In(.5,1,16),O0=16759842,vl=13952497,jp=[16726153,16737586,16767288,3402129,2277372,8929278];function m4(n,t){const e=(s,r,o,a,c,l,h)=>D(n,s,r,o,a,c,l,h,p4),i=(s,r,o)=>{const a=new Qo(s.map(([c,l,h])=>new I(c,l,h)));return D(n,0,0,0,1,1,1,o,new Ac(a,14,r,7))};if(t){e(0,2.18,1.28,1.69,1.54,1.57,16774907),e(0,1.84,2.04,1.57,.82,1.05,16747969),D(n,0,3.15,1.2,.43,1.13,.43,O0,z0).rotation.x=.18,i(Array.from({length:44},(s,r)=>{const o=r/43,a=.222*(1-o);return[a*Math.cos(o*20),2.62+o*1.04,1.1+.19*o+a*Math.sin(o*20)]}),.031,16776170);for(const s of[-1,1]){e(s*.595,2.31,1.76,.39,.5,.32,3216217),e(s*.61,2.33,1.805,.33,.41,.32,4381695),e(s*.61,2.36,1.86,.238,.32,.26,1249842),e(s*.61,2.44,1.962,.083,.086,.073,it),e(s*.37,1.9,2.49,.14,.1,.064,9842794),e(s*.66,2.85,.94,.39,.86,.27,it).rotation.z=-s*.35,e(s*.66,2.86,1.035,.21,.56,.12,16735659).rotation.z=-s*.35;for(let r=0;r<6;r++){const o=1.38+r*.095;i([[s*1.067,o,1.65],[s*1.086,o+.04,.45],[s*1.08,o+.47,-.55],[s*1.08,o+.16,-1.62]],.055,jp[r])}for(const r of[0,Math.PI/2])e(s*1.114,1.94,.26,.05,.44,.105,O0).rotation.x=r}for(let s=0;s<6;s++){const r=(s-2.5)*.167;i([[r,2.69,1.09],[r*.86,2.94,.28],[r,2.78,-.67],[r+.22,2.55,-1.3],[r-.06,2.28,-2],[r-.3,1.96,-2.62]],.123,jp[s])}}else{e(0,1.97,2.32,1.34,1.16,.83,16772035),e(0,1.46,2.47,.94,.52,.52,vl),e(0,1.55,2.67,.85,.31,.16,bt),D(n,0,1.77,2.739,.19,.24,.08,bt,z0);for(let r=-2;r<=2;r++)D(n,r*.15,1.61,2.75,.121,.155,.07,16772035),D(n,r*.15,1.43,2.74,.116,.115,.065,16772035);for(const r of[-1,1]){e(r*.289,2.01,2.628,.52,.42,.25,bt).rotation.z=r*.32,e(r*.29,2.005,2.745,.29,.12,.064,16730893).rotation.z=r*.28,e(r*.29,2.008,2.777,.124,.082,.046,O0),e(r*.325,2.225,2.6,.69,.156,.23,16772035).rotation.z=r*.29,e(r*.512,1.779,2.48,.37,.31,.37,16772035),e(r*.91,1.47,2.38,.58,.48,.42,wt);for(let o=0;o<3;o++){const a=r*(.72+o*.206),c=1.59-.072*o;e(a,c,2.52,.194,.234,.235,vl),i([[a,c,2.51],[a*1.07,c+.03,2.79],[a*1.09,c-.1,2.95]],.076,16772035),D(n,a*1.09,c-.23,2.91,.176,.39,.18,vl,z0).rotation.x=Math.PI+.34,D(n,r*1.08,2.04,-.83-o*.29,.16,1.02+o*.16,.16,vl,new rn(.5,.5,1,12)).rotation.x=-.19,e(r*1.08,2.546+o*.08,-.925-o*.305,.154,.052,.154,bt)}for(let o=0;o<3;o++){const a=new Eh;a.moveTo(0,0),a.bezierCurveTo(.65,.47,.86,.04,1.6,.67),a.quadraticCurveTo(1.35,.27,1.18,.24),a.bezierCurveTo(1.96,.21,2.08,.61,3.46,.44),a.bezierCurveTo(2.42,.48,2.44,-.13,1.73,.02),a.quadraticCurveTo(2.06,-.17,2.52,-.23),a.bezierCurveTo(1.62,-.52,.89,-.21,0,0);const c=D(n,r*(1.105+.009*o),1.69,1.77,1-.21*o,.84-.23*o,1,[15017241,16741386,16764985][o],new Uu(a));c.rotation.y=Math.PI/2,c.material=c.material.clone(),c.material.side=An}}}}const _e=new ea(1,1,1,2,.14),ls=new rn(.5,.5,1,20),ln=11977164;function je(n,t=0,e=0,i=0){const s=new ee;return n.add(s),s.position.set(t,e,i),s}const St=je(Xt),Lr=2109510,Ce=je(St,0,.92,0);D(Ce,0,.34,0,.51,.66,.31,Lr,_e);D(Ce,0,.48,0,.53,.15,.33,te,_e);D(Ce,0,.86,0,.41,.45,.43,it,_e);D(Ce,0,.86,.077,.425,.19,.39,bt,_e);D(Ce,0,.88,0,.093,.45,.45,te,_e);qt(Ce,"MW",0,.29,-.16,.33,.13,X);const id=[-1,1].map(n=>{const t=je(Ce,n*.33,.56),e=je(St,n*.145,.94),i=je(e,0,-.415);return D(t,0,-.18,0,.16,.43,.21,te,_e),D(t,0,-.49,.07,.155,.31,.17,Lr,_e).rotation.x=-.42,D(t,0,-.65,.15,.17,.18,.18,bt,_e),D(e,0,-.2,0,.22,.46,.25,Lr,_e),D(i,0,-.2,0,.2,.44,.215,Lr,_e),D(i,0,-.43,.05,.22,.16,.34,bt,_e),{arm:t,leg:e,knee:i,s:n}});function e2(n,t){Ce.position.y=.92+Math.abs(Math.sin(n))*.05*t;for(const{arm:e,leg:i,knee:s,s:r}of id)e.rotation.x=r*Math.sin(n)*.6*t,i.rotation.x=-e.rotation.x,s.rotation.x=Math.max(0,-r*Math.cos(n))*.85*t}const Ti=new kn(.5,16,12),eu=new In(.5,1,16);function sd(n,t,e,i,s,r){const o=e>0,a=je(Xt,t,0,e),c=je(a),l=[],h=o?0:X,f=o?.88:.41,d=o?1.54:1.39,u=o?1.4:.91,m=o?1.49:.53;a.rotation.order="YXZ",a.rotation.y=h;const x=new Ze({color:i,roughness:.24,metalness:.31});x.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 sight=normalize(vViewPosition);
      vec3 mirrorRay=(vec4(reflect(-sight,normal),0.)*viewMatrix).xyz;
      float horizon=1.-smoothstep(.015,.14,abs(mirrorRay.y-.21));
      float sheen=pow(1.-clamp(dot(normal,sight),0.,1.),3.);
      outgoingLight+=vec3(.48,.75,1.)*(.25*horizon+.34*sheen);
      outgoingLight+=vec3(1.,.86,.63)*pow(max(dot(mirrorRay,normalize(vec3(-.64,1.,.5))),0.),72.);
      #include <opaque_fragment>`)};for(const _ of[-1,1]){D(c,_*.67,m-.23,-2.422,.17,.092,.03,bt);for(let M=0;M<3;M++)D(c,_*(.09+M*.148),m-.245,-2.214,.05,.18,.27,bt)}const p=(_,M,T,A,C,b,S=i)=>{const P=D(c,_,m+M,T,A,C,b,S,_e);return S===i&&(P.material=x),P};for(const _ of[-1,1])p(_*1.14,.47,.86,.27,.15,.25,ln),p(_*1.14,.47,.735,.216,.12,.04,tn),p(_*.82,.04,-2.283,.39,.17,.08,16722234),p(_*.82,.082,-2.33,.33,.041,.018,16755840),p(_*.67,-.23,-2.26,.24,.15,.31,ln);p(0,-.21,0,1.9,.32,4.36,bt),p(0,.1,0,2.1,o?.72:.51,4.54);const g=[2,4,5,6,7,9,10,11,13,19].includes(r);if([2,4,5,9,13,19].includes(r)){const _=r===4?1.12:r===5?1.82:1.55,M=o?1.58:r===2?.82:1.17,T=r===4?.22:-.14;D(c,0,m+(o?.48:.31),T,_,M,2.77,tn,Ti),D(c,0,m+(o?.48:.31),T-.25,_+.04,M+.06,2.38,i,Ti);for(const A of[-1,1])D(c,A*.92,m+.19,1.42,.51,o?.98:.71,1.97,i,Ti),p(A*1.04,.22,-.43,.17,.42,1.37,s).rotation.x=.17}if(r===10||r===6){const _=_e.clone(),M=_.attributes.position;for(let T=0;T<M.count;T++){const A=M.getY(T)+.5;M.setX(T,M.getX(T)*(1-A*.23)),M.setZ(T,M.getZ(T)*(1-A*.52)-A*.085)}_.computeVertexNormals(),D(c,0,m+.66,r===6?-.78:-.15,1.94,r===6?1.05:.63,r===6?1.65:2.86,tn,_),p(0,r===6?1.18:.97,r===6?-.94:-.39,1.56,.11,r===6?.87:1.45,s)}g||(p(0,.49,-.22,1.83,o?.88:r===2?.51:.66,2.13,tn),p(0,o?.97:r===2?.77:.84,-.29,1.86,.13,1.94)),p(0,.05,2.27,1.15,.29,.12,bt),p(0,-.19,2.29,2.08,.14,.15,wt);for(const _ of[-1,1]){p(.76*_,.11,2.27,.45,.18,.09,16776144).material.emissive.setHex(16772533),p(.69*_,.08,-2.27,.63,.17,.1,15209250).material.emissive.setHex(10160136),p(.24*_,o?.47:.36,1.52,.23,.04,1.36,s),p(_*1.05,.08,0,.05,.13,4.12,s),g||(p(_*.87,.58,-1.15,.15,o?.8:.51,.19),p(_*.86,.55,.72,.11,o?.84:.46,.14).rotation.x=-.27),p(_,.48,.42,.3,.11,.21,bt),p(.6*_,-.22,-2.32,.19,.19,.31,ln),o?(p(.9*_,.56,-1.48,.18,1.22,.19,ln),p(.9*_,1.14,-1.48,.2,.08,.2,bt),p(.76*_,-.46,0,.16,.15,3.8,s)):(p(.73*_,.55,-1.91,.1,r===2?.84:.55,.12,wt),p(_*1.05,-.16,0,.14,.09,4,s));for(const M of[-1,1]){let T=function(C,b,S,P){D(A,_*C,0,0,b,S,b,P,ls).rotation.z=X/2};const A=je(a,_*u,f,M*d);l.push(A),T(o?.425:.19,f*1.34,.04,ln),T(o?.57:.33,f*.27,.055,ln),T(0,1.93*f,o?.86:.39,bt),T(o?.44:.2,f*1.15,.045,wt),T(o?.47:.23,f*.92,.05,s),T(o?.5:.26,f*.52,.06,bt);for(let C=0;C<20;C++){const b=C*X/10;o&&D(A,0,f*.95*Math.cos(b),f*.95*Math.sin(b),.92,.1,.18,2303275).rotation.set(b,.24*(C%2?1:-1),0),C%4===0&&(D(A,(o?.54:.3)*_,.33*f*Math.cos(b),.33*f*Math.sin(b),.04,f*.34,.08,ln).rotation.x=b)}Ye(A),o&&(p(_*.78,-.52,M*d,.21,.9,.21,s).rotation.z=_*.35,p(_,-.56,M*.86,.13,.12,1.9,ln).rotation.x=M*.31)}o&&p(0,f-m,_*d,2.9,.22,.22,wt)}if(o||p(0,r===2?.98:.8,-1.95,2.42,.09,.46,s),r===3&&p(0,.46,1.25,.78,.28,.7,bt),r===1)for(let _=-2;_<=2;_++)p(_*.32,1.16,.46,.26,.23,.19,16776144);const y=(_,M,T,A,C,b=0)=>{D(c,_,m+M,T,A*.39,A,A*.39,C,eu).rotation.z=b},v=(_,M,T,A)=>{for(const[C,b,S]of[[0,1,wt],[-.65,.85,ln],[-.71,.66,s],[-.77,.38,it]]){const P=D(c,_,m+M,T+C*A,A*b,C===0?1.32*A:.1,A*b,S,ls);P.rotation.x=X/2}};for(const _ of[-1,1])switch(r){case 0:p(_*.94,.75,-1.34,.14,1.3,.16,bt).rotation.x=.55,p(_*.8,.58,-1.84,.22,.35,.85,bt);break;case 1:for(let M=0;M<4;M++)y(_*.98,.73,-1.8+M*.35,.7,s,-_*.55);break;case 2:p(_*1.04,.81,-1.86,.11,.62,.7,s).rotation.z=-_*.32;break;case 3:for(let M=0;M<3;M++)p(_*1.09,.22,-.92+M*.22,.12,.43,.09,bt).rotation.x=-.44;break;case 4:v(_*1.08,.54,-1.54,.9),p(_*1.19,.97,-1.8,.1,1.06,.86,s).rotation.z=-_*.33;break;case 5:p(_*1.21,.42,-.57,.92,.16,2.38,s).rotation.set(.21,-_*.35,_*.28),p(_*.67,.51,1.72,.44,.16,1.55).rotation.x=.19;break;case 6:for(let M=0;M<4;M++)p(_*(.55+M*.12),.76,.98+M*.27,.17,.94,.18,ln).rotation.z=-_*.5;p(_*1.13,.09,-.13,.2,.24,1.74,ln);break;case 7:D(c,_*.67,m+.25,-1.56,1.24,1.34,1.6,s,Ti),v(_*.7,.32,-1.99,.53);break;case 8:for(let M=0;M<2;M++)p(_*(.2+M*.4),.46,2.18,.35,.36,.25,16776144);p(_*.91,1.06,0,.09,.13,2.05,ln);break;case 9:for(let M=0;M<6;M++)y(_*.87,.53,-2+M*.38,.86-M*.07,s,-_*.85);break;case 10:for(let M=0;M<6;M++)p(_*1.09,.13,-1.08+M*.38,.12,.49,.15,s).rotation.x=.54;v(_*.84,.47,-1.79,.54);break;case 11:D(c,_*.5,m+.7,-.53,.1,.1,.1,ln,new Pn(3.9,.7,6,20)),p(_*.52,.49,-.13,.59,.65,.3,bt);break;case 12:p(_*1.08,1.06,.2,.96,.29,.37,it).rotation.z=_*.31,y(_*1.55,1.57,.2,1.05,it,-_*.28),p(_*.83,.14,2.43,.22,.87,.19,wt);break;case 13:for(let M=0;M<7;M++)y(_*1.05,.05,-.27+M*.36,.41,it,X);p(_*1.05,.43,1.58,.18,.21,.56,bt).rotation.x=.33,p(_*1.29,.53,-1.74,1.04,.11,.95,s).rotation.y=-_*.58;break;case 14:p(_*.59,1.25,.25,.83,.3,.43,_>0?2124799:16719904);for(let M=0;M<6;M++)p(_*1.05,.81,-2+M*.19,.12,.86,.06,ln);break;case 15:p(_*1.14,.28,2.25,.47,.54,.97,s).rotation.y=_*.39,y(_*.98,.36,2.73,.63,it,X);break;case 16:for(let M=0;M<4;M++)y(_*.68,1.03,-2+M*.29,1.5-M*.24,M%2?it:s,_*.31);break;case 17:p(_*.94,1.21,-.5,.1,.24,2.36,wt),p(_*.55,1.41,-.39,.83,.41,1.1,s),p(_*.91,.38,2.37,.17,1.16,.19,wt);break;case 18:for(let M=0;M<3;M++)p(_*.86,1.29,-1.67+M*.51,.17,1.61,.39,s).rotation.set(-.37,0,-_*.58);break;case 19:v(_*.89,1,-1.76,1.14),p(_*.89,.98,-.84,.49,.53,.9,wt)}switch(r){case 0:p(0,1.25,-1.05,2,.14,.15,bt);break;case 3:p(0,.69,1.26,.83,.25,.53,ln);break;case 6:p(0,.63,1.37,1,.57,1.2,bt);break;case 7:D(c,0,m+.56,.15,1.91,1.58,2.3,tn,Ti);break;case 8:p(0,.99,-.07,1.23,.22,.68,s);break;case 9:for(let _=0;_<5;_++)y(0,1.12,-1+_*.35,1-_*.12,s);break;case 10:p(0,.41,1.44,1.97,.1,1.46,bt).rotation.x=.13;break;case 11:p(0,.54,.68,1.85,.46,.12,tn).rotation.x=-.35;break;case 12:p(0,.26,2.48,1.79,.17,.15,wt);break;case 13:y(0,1.52,-.65,1.51,s);break;case 14:p(0,.81,-1.57,2.06,1.08,1.4),p(0,1.44,-1.52,1.95,.16,1.54,it);break;case 15:for(let _=0;_<8;_++)p(0,.56+_*.29,-1.83-.46*Math.sin(_*.72),.39,.47,.47,_%2?s:bt);y(0,2.39,-1.13,.94,s,X);break;case 16:p(0,.09,2.54,2.95,.89,.23,ln).rotation.x=-.35;break;case 17:p(0,1.13,-.51,2.04,.14,2.42,wt);break;case 18:for(let _=0;_<3;_++)p(0,.49,1+_*.48,2.1,.07,.22,s);break;case 19:v(0,1.46,-1.63,.93)}if(r===28||r===29)m4(c,r===28);else if(r>=20){for(const _ of[-1,1])p(_*.83,1.22,-1.7,.1,.76,1,s).rotation.x=.4,r%2?v(_*.66,1,-1.9,.45):p(_*.97,.72,.26,.23,.19,3.8,s);r%4<2&&p(0,1.61,-1.85,2.4,.13,.65,s)}return qt(c,n,0,m+.1,-2.29,.71,.18,X),Ye(c),{name:n,root:a,wheels:l,yaw:h,truck:o,r:f,radius:o?2.36:2.08,home:new I(t,0,e)}}const n2=[["TITAN",te,bt,25],["VORTEX",5846476,12648248,28],["PULSE",314843,16722032,40],["FURY",13506858,it,35],["JETSTREAM",3162589,16751127,44],["MANTA",51603,5514924,41],["HELLFIRE",16728112,16763682,38],["BUBBLE GUM",16737468,4520444,34],["DUST DEVIL",16759314,bt,36],["DRAGON",3521381,16735010,39],["LASER",2630213,1370874,43],["SUNSET",14762370,16758304,37],["EL TORO",11148578,16758308,27],["REEF",1472718,8579836,29],["RESCUE",15738409,it,26],["SKORPION",3352128,16726173,28],["FROST",6327020,9175030,24],["SAFARI",3567686,16759848,27],["HORNET",16759817,bt,30],["NOVA",6764252,4716287,32],["BISON",9983028,16763715,31],["VIPER",3305808,12451638,30],["TUNDRA",12904191,3373021,30],["RAVEN",3223628,15479791,33],["ORBIT",13465583,2293502,42],["BLITZ",16627734,2173235,46],["CORAL",15353661,16764330,38],["GECKO",6016309,862517,41],["PRISMA",16774655,16731054,29],["KRALLENKÖNIG",2169649,16735e3,30]],Zo=n2.map(([n,t,e,i],s)=>{const r=s<2||s>=12&&s<24||s===28||s===29,o=sd(n,s===1||s===3?-6:6,r?6:-6,t,e,s);return s>=4&&o.root.removeFromParent(),{...o,max:i,color:t,accent:e}}),Pi=Zo.slice(0,4),th=document.createElement("canvas");th.width=th.height=128;const rd=th.getContext("2d"),Oh=rd.createRadialGradient(64,64,5,64,64,64);Oh.addColorStop(0,"#000c");Oh.addColorStop(.6,"#0008");Oh.addColorStop(1,"#0000");rd.fillStyle=Oh;rd.fillRect(0,0,128,128);const i2=new xn({map:new sr(th),transparent:!0,depthWrite:!1});for(const n of[St,...Zo.map(t=>t.root)]){const t=new fe(new Kn(n===St?1.4:5,n===St?1:6.4),i2);t.rotation.x=-X/2,t.position.y=n===St?.022:.08,n.add(t)}function Pa(n){e2(0,0);for(const{arm:t,leg:e,knee:i,s}of id)e.position.x=s*(n?.31:.145),e.rotation.z=n?s*.38:0,e.rotation.x=n?-.75:0,i.rotation.x=n?1:0,t.rotation.x=n?-.84:0}function s2(n,t,e,i,s,r){const o=je(Xt,29+6*[0,1,3,2][n],0,-2.25),a=je(o),c=je(a,0,1.47,.53),l=16234291,h=2630187,f=6107166,d=new Ze({color:e,roughness:.84,metalness:0}),u=(v,_,M,T,A,C,b,S)=>{const P=D(v,_,M,T,A,C,b,S,Ti);return S===e&&(P.material=d),P};u(a,0,1.31,0,.84,.83,1.99,e),u(a,0,1.35,-.61,.85,.85,.91,e),u(a,0,1.56,0,.94,.46,.91,s),D(a,0,1.77,0,.72,.15,.62,f,_e),u(c,0,.33,.28,.52,1.32,.66,e).rotation.x=.49,u(c,0,.85,.58,.47,.52,.67,e),u(c,0,.72,.84,.37,.38,.72,e).rotation.x=.48,u(c,0,.58,1.1,.39,.33,.34,n?15318999:5515808),u(c,0,.64,1,.415,.375,.095,f).rotation.x=.4,(n===1||n===2)&&(D(c,0,1.28,.92,.17,.73,.17,l,eu).rotation.x=.52);for(let v=0;v<8;v++){const _=n?[i,s,r,16777215,r,s,i,r][v]:i;u(c,0,.15+v*.114,-.12+v*.071,.29,.45,.21,_).rotation.x=.28,u(a,(v%3-1)*.063,1.48-v*.12,-1-v*.047,.23,.49,.25,_).rotation.x=.32}const m=[],x=[];for(const v of[-1,1]){D(c,v*.15,1.17,.49,.15,.33,.15,e,eu).rotation.z=-v*.18;for(let _=0;_<4;_++){const M=[i,s,r,it][_];n?(u(c,v*.16,.18+_*.22,-.06+_*.098,.19,.53,.31,M).rotation.x=.44,D(a,v*.399,1.46,-.57-_*.084,.045,.12,.12,M,_e).rotation.x=.785):t==="Flocke"&&u(a,v*.378,1.4+_%2*.1,-.38-_*.13,.09,.15,.13,i)}u(c,v*.207,.907,.74,.087,.11,.11,bt),u(c,v*.227,.924,.782,.028,.032,.03,it),u(c,v*.166,1.155,.548,.067,.135,.041,13142390),u(c,v*.113,.61,1.231,.055,.06,.053,h);for(const _ of[-1,1]){const M=je(o,v*.245,1.35,_*.615),T=je(M,0,-.64,0);u(M,0,-.22,0,.31,.89,_<0?.46:.34,e),u(T,0,-.28,0,.155,.74,.18,e),u(T,0,-.49,0,.17,.25,.19,it),D(T,0,-.615,.035,.194,.17,.26,h,_e),m.push({leg:M,shin:T,s:v,t:_})}if(n>=2){const _=je(a,v*.35,1.55,.28);for(let M=0;M<10;M++){const T=u(_,v*(.42+.157*M),.03*M,-.56+M*.085,.44,.17,1.55-M*.045,[i,s,r,it,s][M%5]);T.rotation.y=-v*(.12+M*.088)}u(_,v*.87,.17,.09,1.8,.33,.64,i).rotation.z=v*.16,Ye(_),x.push({wing:_,s:v})}}Ye(c),Ye(a);const p=new fe(new Kn(2.2,3.2),i2);p.rotation.x=-X/2,p.position.y=.065,o.add(p);let g=0;function y(v,_,M){g+=v*(M?6:3+_*9),p.visible=!M,a.position.y=M?.065*Math.sin(g):.06*_*Math.abs(Math.sin(g)),c.rotation.x=.075*Math.cos(g)*_;for(const{leg:T,shin:A,s:C,t:b}of m){const S=Math.sin(g)*C*b;T.rotation.x=M?.4:.52*_*S,A.rotation.x=M?.62:Math.max(0,Math.cos(g)*C*b)*_*.67}for(const{wing:T,s:A}of x)T.scale.x=M?1:.48,T.rotation.z=A*(M?.56*Math.sin(g):.3),T.rotation.y=A*(M?0:1.26)}return y(0,0,!1),{name:t,root:o,animate:y,head:c,home:o.position.clone(),yaw:0,radius:1.49,canFly:n>=2}}const g4=[[0,"Karamell",12081961,4334377,15642195,16774352],[1,"Regenbogen",16775418,16721547,320506,16762402],[2,"Sternenwind",14281471,7823839,839660,16743111],[0,"Flocke",15656660,9071956,14591304,16777215],[0,"Mitternacht",2697280,1381925,7821720,13283839],[1,"Zuckerwatte",16750538,10367743,16775027,6750199],[1,"Meeresglanz",5237207,1334015,15547326,12975941],[1,"Sonnenfunke",16764230,16727334,16397749,7548415],[2,"Mondlicht",5849783,2748159,16735219,16770409],[2,"Morgenrot",16743796,16768563,15344782,9718781],[3,"Wolkenweiß",16776954,16107092,16772533,11460607],[3,"Gewitter",3290961,10520314,5676031,14011647],[3,"Koralle",16757147,11870296,16741972,16771714]],eh=g4.map(([n,t,e,i,s,r],o)=>{const a=s2(n,t,e,i,s,r);return o>=3&&a.root.removeFromParent(),{...a,index:n,color:e,accent:i}}),x4=[...eh.slice(0,3),eh[10]];Xt.add(eh[10].root);function Il(n,t,e,i){const s=new ee,r=je(s),o=je(s,0,2.88,0),a=je(s,.18,1.9,-3.56),c=(h,f,d,u,m,x,p=t)=>D(r,h,f,d,u,m,x,p,_e);s.position.set(-29,0,-5),D(r,0,1.41,.4,2.04,1.93,3.8,t,Ti),D(r,0,1.56,1,1.98,1.6,2.84,tn,Ti),c(0,1.51,-1.96,.28,.33,3.42).rotation.x=.13,c(0,1.99,-3.48,.15,1.4,.58,e).rotation.x=-.25,c(0,1.64,-3,1.9,.12,.43,e),c(0,2.47,-.15,1.02,.37,1.92),c(0,2.66,0,.19,.52,.19,wt),c(0,1.66,2.29,.062,1.12,.08,wt).rotation.x=-.36,c(0,.84,1.81,.39,.2,.29,it);for(const h of[-1,1]){c(h*.67,1.57,1.98,.061,1.12,.08,wt).rotation.x=-.26,c(h*1.013,1.29,-.08,.054,.064,.24,ln),c(h*.514,2.46,-.57,.045,.24,.71,wt);for(let f=0;f<4;f++)c(h*.542,2.46,-.8+f*.15,.028,.19,.04,ln).rotation.x=.32;c(h*.92,1.69,-3,.12,.1,.24,h<0?16728116:3470483),c(h*.152,1.66,-3.39,.025,.13,.38,it).rotation.x=-.25,c(h*.92,.11,.31,.11,.16,3.14,wt),c(h*.92,.21,1.92,.11,.16,.51,wt).rotation.x=-.42;for(const f of[-1,1])c(h*.76,.45,.28+f*.83,.09,.91,.11,wt).rotation.z=h*.48;c(h*.946,1.42,.19,.09,1.08,1.24),c(h*.99,1.63,.19,.07,.56,.98,tn),c(h*1.01,1.14,.24,.055,.15,1.26,e),i===0?(c(h*1.08,1,-.38,.05,.54,.17,it),c(h*1.08,1,-.38,.05,.17,.54,it)):i===1?(c(h*1.13,.97,-.38,1.15,.12,.66,e).rotation.z=h*.28,D(r,h*1.33,1.19,-.4,.52,.56,1.8,t,Ti)):(D(r,h*.93,.24,.36,.53,.52,3.44,e,Ti),c(h*.51,2.42,-.45,.42,.48,1.68,wt))}for(let h=0;h<3+i;h++){const f=je(o);f.rotation.y=h*2*X/(3+i),D(f,1.56,0,0,3.09,.045,.18,bt),D(f,2.73,0,0,.066,.053,.188,it),D(f,3,0,0,.27,.055,.19,e)}for(let h=0;h<2;h++)D(a,0,0,0,.06,1.36,.1,bt).rotation.x=h*X/2;c(0,2.58,-3.35,.17,.12,.36,it).rotation.x=-.25,c(0,1.62,-1.43,.68,.26,.12,wt);for(const h of[-1,1])c(h*.22,1.62,-1.51,.19,.16,.08,16729648),c(h*.146,1.65,-2.62,.02,.16,.27,e).rotation.x=.13;Ye(r);function l(h,f,d){o.rotation.y+=h*(d?33:5),a.rotation.x+=h*(d?53:8)}return{root:s,home:s.position.clone(),yaw:0,name:n,color:t,accent:e,index:4,canFly:!0,radius:3.72,animate:l}}const r2=[Il("Lifeguard",15348518,it,0),Il("Falke",2109264,3996916,1),Il("Seestern",16756001,1663660,2)],Ts=Il("Bundeswehr · Adler",5793855,2700073,1);Ts.root.position.set(-336,0,-300);Ts.yaw=Ts.root.rotation.y=X/2;Ts.home.copy(Ts.root.position);Dl(Ts.root,1.05,1.56,-.22);Xt.add(Ts.root);const Qs=[...x4,r2[0],Ts];Xt.add(Qs[4].root);function _4(n){const[t,e,i]=n2[[12,14,18][n]];return sd(t,6,6,e,i,[12,14,18][n])}function Yi(n){const t=n;return t.material=t.material.clone(),t.material.color}const Bh=[Yi(Ce.children[0])],o2=[],v4=Yi(Ce.children[1]);for(const{arm:n,leg:t,knee:e}of id)Bh.push(Yi(n.children[0]),Yi(n.children[1])),o2.push(Yi(t.children[1]),Yi(e.children[0]));for(const n of Ce.children.slice(2,5))n.visible=!1;D(Ce,0,.86,0,.43,.45,.44,16039054,_e);D(Ce,0,.775,.222,.086,.016,.012,8731690,_e);for(const n of[-1,1])D(Ce,n*.219,.844,0,.065,.114,.095,16039054,_e),D(Ce,n*.092,.93,.221,.079,.016,.018,6831921,_e).rotation.z=.085*n,D(Ce,n*.17,.326,-.158,.032,.5,.026,1518403,_e);D(Ce,0,.308,-.175,.273,.236,.05,1321018,_e);qt(Ce,"MW",0,.31,-.207,.236,.087,X);const od=[];function nh(n,t,e,i,s,r){const o=D(Ce,n,t,e,i,s,r,bt,_e);return od.push(Yi(o)),o}const M4=nh(0,1.04,0,.47,.16,.48),Kp=nh(0,.92,-.19,.47,.34,.17),y4=[-1,1].map(n=>{D(Ce,n*.092,.86,.22,.043,.063,.023,bt,_e),D(Ce,n*.087,.877,.234,.012,.014,.006,it);const t=nh(n*.275,.77,-.085,.14,.53,.18);t.rotation.z=n*.16;const e=nh(n*.204,.935,.111,.071,.18,.16),i=D(Ce,n*.25,.965,-.085,.15,.07,.19,te,_e);return{braid:t,bang:e,tie:i}}),a2=D(Ce,0,1.112,0,.521,.183,.522,Lr,_e),c2=D(Ce,0,1.054,.285,.526,.055,.26,Lr,_e),nu=D(Ce,0,.615,-.117,.6,.24,.42,Lr,_e),S4=D(Ce,0,1.128,.261,.125,.076,.013,it,_e),b4=[-1,1].map(n=>D(Ce,n*.075,.457,.175,.017,.19,.02,it));Bh.push(...[a2,c2,nu].map(Yi));function E4(n,t,e,i,s){l2.forEach((r,o)=>r.visible=e===4+o),h2.forEach((r,o)=>r.visible=s===3+o),Bh.forEach(r=>r.setHex(i)),od.forEach(r=>r.setHex(t)),o2.forEach(r=>r.setHex(s===2?i:2571349)),v4.setHex(s===1?i:s===2?it:te),a2.visible=c2.visible=S4.visible=e===0,nu.visible=s===1,b4.forEach(r=>r.visible=nu.visible),Kp.scale.y=e===1?.73:.34,Kp.position.y=e===1?.72:.92,M4.scale.x=n?.5:.47;for(const{braid:r,bang:o,tie:a}of y4)r.visible=a.visible=e===2,o.scale.y=e===1?.64:n?.36:.15,o.position.y=1.02-o.scale.y/2,o.position.x=Math.sign(o.position.x)*(n?.229:.205)}function ad(n,t,e,i,s){const r=sd(n,t,e,i,it,s);return r.yaw=r.root.rotation.y=0,{...r,color:i,accent:it,max:38}}const w4=ad("FLASH",450,-334,16738343,24),As=ad("Polizei",-39,-198,1205716,3),_i=ad("Feuerwehr",-26,-198,15020075,2),Bi=6123848,Si=3424305,B0=10851431;function Dl(n,t,e,i){for(const s of[-1,1]){for(const[r,o,a]of[[0,.21,it],[.014,.125,bt]])D(n,s*(t+r),e,i,.025,o,.61,a),D(n,s*(t+r),e,i,.025,.61,o,a);[bt,15218990,16763689].forEach((r,o)=>D(n,s*t,e+.1-o*.1,i-.65,.035,.1,.45,r))}}function k0(n,t,e,i){const s=je(Xt,e,0,i),r=je(s),o=[];s.userData.army=!0,s.rotation.y=X/2;const a=n===0,c=n===2,l=a?.43:c?.61:.52,h=(u,m,x,p,g,y,v=Bi)=>D(r,u,m,x,p,g,y,v,_e),f=a?2:c?2.12:1.55,d=a?1.38:c?1.23:1;for(const u of[-1,1]){for(const m of[-1,1]){const x=je(s,u*d,l,m*f);o.push(x);for(const[p,g,y,v]of[[0,2*l,.55,bt],[.29,l*1.35,.1,Bi],[.35,l*.61,.07,Si]])D(x,u*p,0,0,g,y,g,v,ls).rotation.z=X/2;if(!a)for(let p=0;p<14;p++){const g=p*X/7;D(x,0,l*Math.cos(g),l*Math.sin(g),.58,.075,.13,wt).rotation.x=g}Ye(x)}if(h(u*.84,1,a?2.71:c?2.99:2.26,.39,.2,.13,16774333),h(u*.88,1,a?-2.71:c?-3:-2.26,.26,.17,.1,16725540),a){h(u*d,.5,0,.68,.86,4.7,bt);for(let m=-3;m<=3;m++)D(r,u*1.69,.49,m*.57,.53,.1,.53,Bi,ls).rotation.z=X/2,D(r,u*1.76,.49,m*.57,.25,.08,.25,Si,ls).rotation.z=X/2;for(let m=-11;m<=11;m++)h(u*d,.092,m*.215,.76,.14,.145,wt);for(let m=-3;m<=3;m++)h(u*1.53,1.06,m*.68,.55,.44,.66,[Si,Bi,B0,Bi][(m+3)%4])}else h(u*d,1.24,c?2.1:1.55,.65,.16,1.42,Si),h(u*(d+.17),2.02,c?2.4:1.01,.22,.38,.2,bt),h(u*d,.75,0,.52,.15,1.52,wt)}if(a){h(0,1.02,0,2.85,.78,5.42),h(0,1.42,-.15,2.82,.38,4.42,Si),h(0,1.96,-.24,2.48,.89,2.85).rotation.y=.02,D(r,0,2.48,-.64,1,.22,1,Si,ls),h(0,2.67,-.39,.51,.23,.27,tn),h(-.93,2.97,-1.34,.04,1.61,.04,bt);for(const[u,m,x,p]of[[2.55,.25,3.8,Bi],[1.51,.49,1.24,Si],[4.26,.4,.6,Si],[4.57,.26,.035,bt]])D(r,0,2,u,m,x,m,p,ls).rotation.x=X/2;Dl(r,1.275,1.99,0);for(let u=0;u<8;u++)h(0,1.435,-1.74-u*.11,1.8,.07,.07,bt)}else{const u=c?2.57:2.1,m=c?3:2.25;h(0,1.1,0,u,.83,2*m),h(0,.68,m,u+.2,.22,.18,bt),h(0,1.21,m,.99,.52,.11,bt);for(let y=-3;y<=3;y++)h(y*.137,1.21,m+.075,.065,.46,.05,Bi);const x=c?2.18:1.93,p=c?2:-.38,g=c?1.9:3.26;h(0,x,p,u-.19,c?1.25:.9,g,tn),h(0,x+(c?.68:.49),p,u,.2,g+.14);for(const y of[-1,1]){for(const v of[-1,0,1])h(y*(u/2-.07),x,p+v*(g/2-.06),.16,c?1.26:.96,.16);h(y*(u/2-.03),1.31,p,.14,.59,g-.25,Si)}if(c){h(0,2.12,-1.03,2.68,1.85,3.85,Bi);for(let y=0;y<6;y++)h(0,2.19,-2.81+y*.71,2.75,1.79,.1,Si);h(0,2.02,-2.99,2.19,1.67,.09,Si),Dl(r,1.36,2.18,-.34)}else D(r,0,1.62,-2.26,1.04,.39,1.04,bt,ls).rotation.x=X/2,D(r,0,1.62,-2.47,.65,.08,.65,Bi,ls).rotation.x=X/2,h(0,2.51,-.61,1.92,.1,2.25,wt),h(0,2.71,-.89,1.54,.35,1.41,B0),Dl(r,1.1,1.25,.28)}return Ye(r),{name:t,root:s,wheels:o,yaw:X/2,truck:a||c,r:l,radius:a||c?3.14:2.38,home:s.position.clone(),color:Bi,accent:B0,max:a?17:c?25:37}}const T4=[k0(0,"Panzer",-306,-243),k0(1,"Geländewagen",-306,-255),k0(2,"Transport-LKW",-306,-231)],$o=[w4,As,_i,...T4];for(const n of[_i,As]){const t=n.root,e=n===_i;if(e){D(t,0,1.72,-.67,2.1,1.95,2.96,13182504);for(const i of[-1,1]){D(t,i*1.06,1.7,-.7,.06,1.46,2.44,ln);for(let s=0;s<7;s++)D(t,i*1.1,1.1+s*.2,-.7,.04,.034,2.4,wt);D(t,i*.4,2.8,-.25,.1,.1,3.8,it)}for(let i=0;i<11;i++)D(t,0,2.8,-2+i*.34,.8,.08,.08,it);D(t,0,1.77,1.26,2,1.62,1.03,15546927),D(t,0,2.05,1.8,1.9,.8,.08,tn)}for(const i of[-1,1]){D(t,i*1.12,1,0,.05,.38,3.7,e?16771584:it),qt(t,e?"112":"POLIZEI",i*1.16,1.05,0,1.76,.36,i*X/2);const s=D(t,i*.58,e?2.83:1.88,e?1.26:0,.74,.3,.44,2255850);s.name=i===1?"right":"left",s.material=new xn({color:2112175})}}const cd=je(Xt),br=new Map,H0=new ts,Jp=new ea(1,1,1,1,.13);function V0(n,t,e,i,s,r){const o=Zo[n].root;o.updateMatrixWorld(!0);const a=new me().makeRotationY(s).scale(new I(r,r,r)).setPosition(t,e,i).multiply(o.matrixWorld.clone().invert());o.traverseVisible(c=>{if(!(c instanceof fe)||c.material.map||!c.material.color)return;const l=c.geometry===_e?Jp:c.geometry;br.has(l)||br.set(l,[]);const h=a.clone().multiply(c.matrixWorld);for(let f=0;f<(c instanceof ai?c.count:1);f++){const d=new me;c instanceof ai&&c.getMatrixAt(f,d);const u=h.clone().multiply(d),m=l===Jp&&new I().setFromMatrixScale(u).length()<.58;m&&!br.has(H0)&&br.set(H0,[]),br.get(m?H0:l).push([u,c.material.color])}})}let A4=0;for(const n of[-1,1])for(let t=-2;t<=2;t++)(n<0||Math.abs(t)===2)&&V0([2,4,28,9,6,5,7,29,8,11][A4++],n*13.35,20.23,t*4.65,-n*1.35,.68),V0(15+t+(n>0?5:0),t*4.5,20.25,n*13.5,n>0?X:0,.56),V0([3,24,10,25,26][t+2],t*4.5,22.7,n*16.65,(n>0?X:0)+.25,.56);const R4=new Ze({roughness:.29,metalness:.28});for(const[n,t]of br){const e=new ai(n,R4,t.length);t.forEach(([i,s],r)=>{e.setMatrixAt(r,i),e.setColorAt(r,s)}),cd.add(e)}br.clear();function C4(n){cd.visible=Math.hypot(n.x,n.z)<85&&(n.y>6||Math.hypot(n.x,n.z)>25)}cd.visible=!1;const l2=Array.from({length:10},()=>je(Ce)),h2=Array.from({length:10},()=>je(Ce));function Li(n,t,e,i,s,r,o,a=0){const c=D(l2[n],t,e,i,s,r,o,bt,Ti);od.push(Yi(c)),c.rotation.z=a}Li(0,0,1.22,-.09,.36,.33,.36);Li(1,0,1.09,-.29,.21,.23,.22);Li(1,0,.81,-.32,.19,.59,.19,-.22);for(let n=0;n<7;n++){const t=n*X/6;Li(2,.258*Math.cos(t),.97+.19*Math.sin(t),.01,.22,.21,.49),Li(3,0,1.15,-.21+n*.07,.134,.21+.08*Math.sin(t),.14),Li(4,.26+.058*Math.sin(n*2),1-n*.081,.05,.15,.16,.17)}Li(5,-.05,1.06,.165,.54,.2,.24,.31);for(const n of[-1,1]){Li(6,n*.23,1.145,-.05,.26,.27,.25),Li(7,n*.231,.869,0,.143,.54,.44);for(let t=0;t<4;t++)Li(8,n*(.055+.06*t),1.1,.08,.113,.28-t*.026,.37,-n*.145*t);for(let t=0;t<5;t++)Li(9,n*(.225+.032*Math.sin(2*t)),.96-.098*t,-.045,.168,.22,.33)}function sn(n,t,e,i,s,r,o,a,c=0){const l=D(h2[n],t,e,i,s,r,o,a??it,_e);a===void 0&&Bh.push(Yi(l)),l.rotation.z=c}for(let n=0;n<10;n++)sn(n,0,.343,0,.548,.645,.362);for(const n of[-1,1])sn(0,n*.188,.38,.187,.12,.58,.04,bt),sn(1,n*.112,.56,.206,.07,.29,.042,it,-n*.9),sn(2,n*.185,.445,.203,.13,.43,.048,16763682),sn(3,n*.263,.563,0,.245,.21,.448,wt,-n*.28),sn(4,n*.15,.36,.197,.16,.17,.04,9659191),sn(5,n*.16,.28,.198,.085,.61,.038,it),sn(6,n*.13,.5,.195,.11,.44,.037,bt),sn(7,n*.13,.53,.2,.1,.41,.035,1582137,-n*.54),sn(8,n*.218,.06,.02,.22,.39,.39,void 0,n*.26),sn(9,n*.16,.48,.2,.27,.12,.05,te,n*.48);sn(0,0,.36,.21,.034,.6,.03,ln);sn(1,0,.035,0,.59,.21,.392);sn(2,0,.22,.211,.56,.09,.04,it);sn(3,0,.4,.195,.27,.28,.055,3988974,.785);sn(4,0,.649,0,.63,.128,.47,14042155);sn(5,0,.14,.22,.557,.085,.03,bt);sn(6,0,.253,.22,.42,.31,.045,2505043);sn(7,0,.56,.224,.082,.23,.04,16725044);sn(8,0,.203,0,.579,.088,.4,16764744);sn(9,0,.685,0,.6,.096,.43,1651785);const f2=["auto","v8","marine","rotor","pony","whinny","f1"],kh=new Map;let Yn,qs=0,iu="city",su="";const ih=document.getElementById("sound");function Hh(){const n=document.hidden||!document.getElementById("portal").hidden,t=iu+qs+n;if(su!==t){su=t;for(const[e,i]of kh){const s=!n&&qs===0&&iu===e?.53:0;i.gain.gain.setTargetAtTime(s,i.gain.context.currentTime,e==="skid"||qs!==0||n?.035:.48)}}}async function P4(n,t){const e=await fetch("./audio/"+t+".mp3");if(!e.ok)throw Error(t);const i=await n.decodeAudioData(await e.arrayBuffer()),s=n.createBufferSource(),r=n.createGain();r.gain.value=0,s.buffer=i,s.loop=!0,s.connect(r).connect(n.destination),t!=="whinny"&&s.start(),kh.set(t,{source:s,gain:r}),su="",Hh()}function u2(){if(!window.AudioContext){ih.hidden=!0;return}if(!Yn){const n=Yn=new AudioContext;for(const t of["city","skid","metal","ride",...f2])P4(n,t).catch(()=>{ih.title="Ton konnte nicht vollständig geladen werden"})}Yn.resume().catch(()=>{})}document.addEventListener("visibilitychange",()=>{document.hidden?Yn?.suspend():Yn&&qs!==2&&Yn.resume().catch(()=>{}),Hh()});function L4(n,t,e){Hh();const i=kh.get("skid");if(!i)return;const s=i.gain.context.currentTime;i.gain.gain.setTargetAtTime(qs===2||e||document.hidden?0:t*.65,s,.055),i.source.playbackRate.setTargetAtTime(.87+.25*t,s,.08)}let Qp=0;function I4(n,t,e,i){if(!Yn)return;const s=Yn.currentTime;for(const r of f2){const o=kh.get(r);if(!o)continue;const a=qs!==2&&!e&&!document.hidden;if(r==="whinny"){if(a&&i&&s>Qp){Qp=s+12+Math.random()*22;const l=Yn.createBufferSource();l.buffer=o.source.buffer,l.connect(o.gain),l.start()}o.gain.gain.setTargetAtTime(a&&i?.34:0,s,.08);continue}const c=r==="pony"?.52+Math.abs(t)*.062:r==="rotor"?1:.66+Math.min(.94,Math.abs(t)/(r==="f1"?48:33));o.source.playbackRate.setTargetAtTime(c,s,.15),o.gain.gain.setTargetAtTime(a&&n===r&&(r!=="pony"||Math.abs(t)>.45)?.41:0,s,.08)}}const sh=document.getElementById("radio");ih.onclick=()=>sh.hidden=!sh.hidden;["1 · City-Action","2 · Offroad-Metal","3 · Reitmusik","Nur Effekte","Ton aus"].forEach((n,t)=>{const e=document.createElement("button");e.textContent=n,sh.append(e),e.onclick=()=>{qs=t<3?0:t-2,t<3&&(iu=["city","metal","ride"][t]),sh.hidden=!0,ih.textContent=t<3?"♫ Radio "+(t+1):n,u2(),Hh()}});let Sa;function d2(n){if(!Yn)return;if(n&&!Sa){const e=Yn.createOscillator(),i=Yn.createGain();i.gain.value=0,e.type="triangle",e.connect(i).connect(Yn.destination),e.start(),Sa={tone:e,level:i}}if(!Sa)return;const t=Yn.currentTime;Sa.tone.frequency.value=Math.floor(t*2)%2?440:585,Sa.level.gain.setTargetAtTime(n&&!document.hidden&&qs!==2?.18:0,t,.03)}const tr=n=>document.getElementById(n),sa=document.createElement("div");sa.id="response";sa.innerHTML='<div id="dispatch"></div><button id="beacon">Blaulicht</button><button id="horn">Martinshorn</button><button id="help"></button>';tr("roadHud").append(sa);sa.hidden=!0;const rr=new ee,er=new ee,fs=new ee,Hs=new ee;Xt.add(rr,Hs);rr.add(er,fs);D(er,0,.7,0,4,1.1,2,15905059);D(er,.36,1.52,0,2.1,.8,1.78,3490659);D(er,-1.62,1.56,0,1.14,.12,2,16748050).rotation.z=.88;for(const n of[-1,1])for(const t of[-1,1])D(er,n*1.35,.46,t*.98,.75,.75,.3,1185830,new rn(.5,.5,1,14).rotateX(Math.PI/2));for(let n=0;n<5;n++)D(er,n*1.8-3.6,.6,2,.75,1.2,.75,16737587,new In(.5,1,10)),D(er,n*1.8-3.6,.52,2,.47,.21,.47,16777215);for(let n=0;n<17;n++){const t=D(fs,Math.sin(n*8)*3,0,Math.cos(n*23)*1.5,1.7,1,1.7,16748312,new In(.65,1,7));t.material=new xn({color:[16736294,16756244,16768312][n%3]})}for(let n=0;n<40;n++)D(Hs,0,0,0,.38,.38,.38,n%3?3788031:11534335,new wh(.5));const Vh=new ee;rr.add(Vh);D(Vh,0,8,0,2,3,2,16760118,new In(.5,1,8).rotateZ(Math.PI));for(let n=0;n<4;n++)qt(Vh,"EINSATZ",Math.sin(n*Math.PI/2)*1.6,10,Math.cos(n*Math.PI/2)*1.6,5.6,1,n*Math.PI/2);let To,Ys=!1,Zs=!1,Io=!1,yo=0,Xa=!1;const pc=rr.position;function D4(){return rr.visible?[pc.x,pc.z]:void 0}function ld(){rr.visible=Hs.visible=!1,sa.hidden=!0,To=void 0,Ys=Zs=Io=Xa=!1,yo=0,d2(!1);for(const n of[_i,As])p2(n,!1)}function p2(n,t){for(const e of["left","right"]){const i=n.root.getObjectByName(e);i.material.color.setHex(t&&performance.now()%440<220==(e==="left")?6486783:1653180),i.scale.y=t?.46:.3}}ld();function U4(n){ld(),To=n,Ys=!0,rr.visible=!0;const[t,e]=[[-125,-150],[75,-270],[-175,-350],[125,-430],[25,-110],[175,-550]][Math.floor(Math.random()*6)];pc.set(t,0,e-5),fs.visible=n===_i,er.visible=!fs.visible}tr("beacon").onclick=()=>Ys=!Ys;tr("horn").onclick=()=>Zs=!Zs;tr("help").onclick=()=>{Xa||(Io=!0)};function N4(n,t){const e=n===_i||n===As;sa.hidden=!e||t,d2(e&&Zs&&!t);for(const i of[_i,As])p2(i,i===n&&Ys);tr("beacon").classList.toggle("on",Ys),tr("horn").classList.toggle("on",Zs),e||(Ys=Zs=!1,Io=!1,Hs.visible=!1)}function F4(n,t,e){if(!To&&t!==_i&&t!==As)return;const i=performance.now()/1e3;Hs.visible=!1;const s=tr("dispatch"),r=tr("help");if(r.hidden=!0,s.textContent=Xa?"Einsatz geschafft!":To?"Anderes Einsatzfahrzeug benötigt":"Freie Fahrt · Aufträge in der Leitstelle",!To||Xa||(Vh.position.y=Math.sin(i*3)*.65,fs.children.forEach((d,u)=>{d.scale.y=(4+2*Math.sin(u+i*6))*(1-yo),d.position.y=d.scale.y/2}),t!==To))return;const o=t.root.position,a=pc.x-o.x,c=pc.z-o.z,l=Math.hypot(a,c),h=["↑","↖","←","↙","↓","↘","→","↗"][be.euclideanModulo(Math.round((Math.atan2(a,c)-t.yaw)*4/Math.PI),8)],f=fs.visible?"Brand":"Unfall";if(s.textContent=f+" · "+h+" "+Math.round(l)+" m"+(l<19?" · Anhalten":""),l>=19||Math.abs(e)>1){Io=!1;return}r.hidden=!1,r.textContent=Io?Math.floor(yo*100)+" %":fs.visible?"Wasser marsch!":"Unfallhilfe",Io&&(s.textContent=fs.visible?"Lösche Brand …":"Sichere Unfallstelle …",yo=Math.min(1,yo+n/3),fs.visible&&(Hs.visible=!0,Hs.children.forEach((d,u)=>{const m=(i*1.72+u/40)%1;d.position.set(o.x+a*m,2.9+m*7-m*m*9,o.z+c*m+m*.36*Math.sin(16*i+u))})),yo>=1&&(Xa=!0,rr.visible=Hs.visible=!1,r.hidden=!0,Ys=Zs=!1,s.textContent="Einsatz geschafft!"))}function z4(n){return Zs&&(n===_i||n===As)}const m2='meta[name="game-version"]',mc=document.querySelector(m2).content,qa=document.querySelector("#checkUpdate"),g2=document.querySelector("#updateNotice"),t1=document.querySelector("#updateText"),rh=document.querySelector("#installUpdate"),oh=document.querySelector("#later");qa.textContent=mc+" · Nach Updates suchen";let Ul="",x2="",Nl=0;const Do=new URL(location.href),_2=Do.searchParams.get("mwUpdate");_2&&(Do.searchParams.delete("mwUpdate"),history.replaceState(history.state,"",Do));function La(n,t=!1){if(t1.textContent=n,n.includes("Monster Wheels")){const e=new Image;e.src="./monster-wheels.webp",e.alt="Monster Wheels",e.className="wordmark";const[i,s]=n.split("Monster Wheels");t1.replaceChildren(i,e,s)}g2.hidden=!1,rh.hidden=!t,oh.textContent=t?"Später":"OK"}_2===mc&&La("Update installiert · Monster Wheels "+mc);function O4(n){if(!/^\d+\.\d+\.\d+$/.test(n))return!1;const t=n.split(".").map(Number),e=mc.split(".").map(Number);return(t[0]-e[0]||t[1]-e[1]||t[2]-e[2])>0}async function Yr(n=!1,t=!1){if(qa.disabled||!n&&(document.hidden||Date.now()-Nl<3e4))return;Nl=Date.now(),qa.disabled=rh.disabled=oh.disabled=!0,n&&La(t?"Update wird vorbereitet …":"Suche nach Updates …");const e=new AbortController,i=setTimeout(()=>e.abort(),9e3);try{const s=new URL("./index.html",Do);s.searchParams.set("check",String(Nl));const r=await fetch(s,{cache:"no-store",signal:e.signal});if(!r.ok)throw Error();const o=new DOMParser().parseFromString(await r.text(),"text/html"),a=o.querySelector(m2)?.content;if(!a||!/^\d+\.\d+\.\d+$/.test(a))throw Error();if(!O4(a)){n&&La("Monster Wheels "+mc+" ist aktuell.");return}if(t&&a===Ul){const c=Array.from(o.querySelectorAll("script[type=module][src],link[rel=stylesheet]"));if(!c.length)throw Error();await Promise.all(c.map(async l=>{const h=new URL(l.getAttribute("src")||l.getAttribute("href"),s);if(h.origin!==location.origin)throw Error();const f=await fetch(h,{signal:e.signal});if(!f.ok||f.headers.get("content-type")?.includes("text/html"))throw Error();await f.arrayBuffer()})),Do.searchParams.set("mwUpdate",a),location.replace(Do.href);return}Ul=a,(n||a!==x2)&&La("Update "+a+" verfügbar. Beim Installieren startet das Spiel neu.",!0)}catch{n&&La("Update gerade nicht erreichbar. Du kannst weiterspielen und es später erneut versuchen.",!!Ul)}finally{clearTimeout(i),qa.disabled=rh.disabled=oh.disabled=!1}}oh.onclick=()=>{g2.hidden=!0,x2=Ul};qa.onclick=()=>Yr(!0);rh.onclick=()=>Yr(!0,!0);window.addEventListener("online",()=>{Nl=0,Yr()});document.addEventListener("visibilitychange",()=>Yr());window.addEventListener("pageshow",()=>Yr());setInterval(()=>Yr(),6e4);Yr();const gc=1800,ra=new on,xc=new Cn(new Float32Array(gc*12),3).setUsage(Ec),Uo=new Cn(new Float32Array(gc*16),4).setUsage(Ec);ra.setAttribute("position",xc);ra.setAttribute("color",Uo);const v2=[];for(let n=0;n<gc*4;n+=4)v2.push(n,n+1,n+2,n+1,n+2,n+3);ra.setIndex(v2);ra.setDrawRange(0,0);const M2=new fe(ra,new xn({vertexColors:!0,transparent:!0,side:An,depthWrite:!1}));M2.frustumCulled=!1;Xt.add(M2);let G0=0,Fl=0;const W0=[new I,new I];let So=!1,No=0;function Fc(){No=0,So=!1}function B4(n,t,e,i){if(!i||e<6)return Fc(),0;const s=be.smoothstep(e,7,23)*t;return No=be.damp(No,s,s===0?9:6,n),No*.31}function k4(n,t,e){const i=Math.abs(No);if(i<.12){So=!1;return}const s=Math.cos(t),r=Math.sin(t);So&&Math.hypot(W0[0].x-n.x,W0[0].z-n.z)>6&&(So=!1);for(let o=0;o<2;o++){const a=e[o*2].position,c=n.x+s*a.x+r*a.z,l=n.z-r*a.x+s*a.z,h=W0[o];if(So){const f=Math.hypot(c-h.x,l-h.z);if(f<.16)continue;const d=.16*(l-h.z)/f,u=.16*(h.x-c)/f,m=G0*4;for(let x=0;x<4;x++){const p=x%2?1:-1;xc.setXYZ(m+x,(x<2?h.x:c)+p*d,.048,(x<2?h.z:l)+p*u),Uo.setXYZW(m+x,.009,.009,.012,.12+i*.65)}G0=(G0+1)%gc,Fl=Math.min(Fl+1,gc),ra.setDrawRange(0,Fl*6),xc.needsUpdate=Uo.needsUpdate=!0}h.set(c,0,l)}So=!0}function H4(n,t){let e=0;for(let i=0;i<Fl*4;i+=4){if(!Uo.getW(i))continue;const s=xc.getX(i)-n,r=xc.getZ(i)-t;if(!(s*s+r*r>10.24)){for(let o=0;o<4;o++)Uo.setW(i+o,0);e++}}return e&&(Uo.needsUpdate=!0),e}const V4=new kn(1,14,10),X0=new In(1,1,6);function Ve(n,t,e,i,s,r,o,a,c=V4){return D(n,t,e,i,s,r,o,a,c)}const Ya=1316377,e1=16772308;function G4(n,t){const e=new ee,i=new ee,s=new ee;e.add(i),i.add(s),Xt.add(e);const r=n?[7439507,9018020,5399410][t%3]:[12482880,10310697,12814670][t%3],o=n?13292759:13736543,a=[];if(Ve(i,0,.53,0,.52,.52,n?1.18:.82,r),Ve(i,0,.39,.2,.48,.38,.72,o),n){Ve(i,0,.43,-.82,.35,.32,.78,r),Ve(i,0,.78,.62,.44,.61,.45,r).rotation.x=.36;for(let l=0;l<12;l++){const h=l*2.4;Ve(i,.43*Math.sin(h),.53+.47*Math.cos(h),.55*Math.cos(l*4),.081,.065,.115,5399665)}}s.position.set(0,n?1.12:.94,.77),Ve(s,0,0,0,.42,.4,.46,r),Ve(s,0,-.08,.32,.36,.28,.3,n?o:8406819);for(const l of[-1,1]){if(!n)Ve(s,.26*l,.33,-.12,.112,.14,.08,5648412),Ve(s,.26*l,.35,-.06,.072,.089,.036,14850938),Ve(s,.12*l,-.04,.595,.05,.038,.03,Ya);else{Ve(s,.125*l,-.093,.51,.167,.137,.135,e1);for(let h=0;h<3;h++)Ve(s,.31*l,-.08-h*.046,.58,.24,.009,.012,e1).rotation.z=l*(.18-h*.18)}Ve(s,.296*l,.092,.298,.078,.082,.077,Ya),Ve(s,.299*l,.12,.362,.024,.024,.019,16777215);for(const h of[-1,1]){const f=n?Ve(e,l*(h===1?.59:.17),.16,h===1?.22:-1.55,.18,.09,.46,r):Ve(e,l*.305,.245,h*.48,.139,.275,.14,6501400);f.rotation.y=l*(n?-.55:.04),a.push(f)}}n&&Ve(s,0,.013,.62,.092,.066,.059,Ya),Ye(s),Ye(i);const c=(n?1.07:.96)*(t%4===2?.76:1);return e.scale.setScalar(c),{group:e,body:i,head:s,limbs:a,seal:n}}function y2(){const n=new ee,t=new ee;Xt.add(n),n.add(t),t.position.z=-1.24;const e=3362665;Ve(n,0,0,.15,.61,.62,2.1,e),Ve(n,0,-.23,.42,.57,.45,1.81,13885664),Ve(n,0,.88,-.15,.12,1.25,.55,e,X0).rotation.x=-.33,Ve(t,0,0,-.63,.32,.33,1.18,e);for(const i of[-1,1]){Ve(t,0,i*.31,-1.62,.105,1.32,.37,e,X0).rotation.x=i>0?-.56:X+.56,Ve(n,i*.83,.04,.16,.24,1.63,.51,e,X0).rotation.z=-i*1.35,Ve(n,i*.362,.125,1.72,.071,.071,.086,Ya);for(let s=0;s<3;s++)Ve(n,i*.543,.04,.84+s*.125,.034,.21,.023,Ya)}return Ye(n),Ye(t),{g:n,tail:t}}const hd=(n,t)=>new I(gs.x+t*Math.sin(n),0,gs.z+t*Math.cos(n));function W4(n,t){for(let e=0;e<160;e++){const i=n+(e%2?1:-1)*Math.ceil(e/2)*.003;let s=!0;for(let r=0;r<200;r++){const o=r*X/100,a=i+.009*Math.sin(o),c=(t+14)*.5*De(Math.cos(o)*1.24,-1,1)+(t-14)*.5;if(c<0)continue;const l=hd(a,Ks(a)+c);if(l.z>894||ms(l.x,l.z,1.2,1.1)){s=!1;break}}if(s)return i}return n}const X4=[3.09,3.24,2.82,3.48,2.31,2.08,1.41,1.29,.19,-.24,-1.1,-1.24,-2.05,-2.24].map((n,t)=>{const e=W4(n,t<4?5:21);return{...G4(t%2===1,t),angle:e,limit:t<4?5:21}}),q4=Array.from({length:6},y2),Y4=Array.from({length:6},y2);function n1(n,t){const e=t*(.048+n*.002)+n*1.08+X;return hd(e,Ks(e)*(.79+.073*Math.sin(3*e+n)))}let q0=0,Y0=0;function S2(n,t){const e=Math.hypot(t.x-120,t.z-529)<90;q4.forEach(({g:s,tail:r},o)=>{if(s.visible=e,!e)return;const a=n*.22+o*2.09,c=o%2?1:-1,l=o>=4,h=l?9:2.52,f=l?10:11.6;s.scale.setScalar(.52+.06*(o%2)),s.position.set(120+(l?0:c*8.95)+h*Math.sin(a),(l?8.42:o<2?3.18:5.27)+.32*Math.sin(a*2),529+f*Math.cos(a)),s.rotation.y=Math.atan2(h*Math.cos(a),-f*Math.sin(a)),r.rotation.y=.4*Math.sin(n*5+o)});const i=t.z>246;X4.forEach(({group:s,head:r,body:o,limbs:a,seal:c,angle:l,limit:h},f)=>{if(!i){s.visible=!1;return}const d=n*(.104+.006*(f%4))+f*1.87,u=De(Math.cos(d)*1.24,-1,1),m=(h+14)*.5*u+(h-14)*.5,x=l+.009*Math.sin(d),p=hd(x,Ks(x)+m);s.visible=p.distanceToSquared(t)<155**2,s.position.copy(p),s.rotation.y=l+Math.atan2(.115*Math.cos(d),-Math.sin(d));const g=be.smoothstep(-m,0,2.5),y=n*(c?4:8)+f,v=1-be.smoothstep(Math.abs(u),.9,1);s.position.y=g*(-.61+.048*Math.sin(n*3+f))+(c?-.085:.024)*(1-g)+v*.039*Math.sin(y),r.rotation.y=.27*Math.sin(n*1.48+f),r.rotation.x=(c?-.15:.24)+.17*Math.sin(n*1.84+f),o.rotation.x=c?.1*Math.sin(y)*v:0,a.forEach((_,M)=>{_.rotation.x=v*(M===0||M===3?1:-1)*.52*Math.sin(y),c&&(_.rotation.y=(M<2?1:-1)*(.51+.32*Math.sin(y)))})}),i&&n>q0+2&&(Y0=(Y0+1+Math.floor(Math.random()*5))%6,q0=n+3+Math.random()*7),Y4.forEach(({g:s,tail:r},o)=>{if(!i){s.visible=!1;return}const a=n1(o,n),c=n1(o,n+.05).sub(a);s.visible=a.distanceToSquared(t)<210**2,s.position.copy(a),s.position.y=-.19+.105*Math.sin(n*2+o),s.rotation.y=Math.atan2(c.x,c.z);const l=De((n-q0)/1.7,0,1);s.rotation.x=0,o===Y0&&l>0&&l<1&&(s.position.y+=18*l*(1-l),s.rotation.x=.93*(2*l-1)*Math.min(1,12*l,12*(1-l))),r.rotation.y=.44*Math.sin(n*5+o),s.rotation.z=.07*Math.cos(n*3+o)})}const Hi=new ai(new Tc(1),new Ze({color:16777215}),120);Xt.add(Hi);Hi.frustumCulled=!1;Hi.count=0;const Fs=[],Ml=new ze;let i1=0;function Z4(n,t,e){const i=Math.min(.09,n-i1);if(i1=n,t&&Math.abs(e)>2){t.root.updateMatrixWorld(!0);for(const s of t.wheels){const r=s.getWorldPosition(new I);if(zr(r.x,r.z)<.055||t.root.position.y>se(r.x,r.z)+1.2)continue;r.y=se(r.x,r.z)+.32;const o=Math.sign(s.position.x);for(let a=0;a<Math.ceil(i*46)&&Fs.length<120;a++){const c=new I(o*(1+Math.random()*4),1.2+Math.random()*Math.min(5,Math.abs(e)*.35),-e*(.08+Math.random()*.24)).applyQuaternion(t.root.quaternion);Fs.push({p:r.clone(),v:c,age:0,blue:fm(r.x,r.z),size:.045+Math.random()*.115})}}}for(let s=Fs.length-1;s>=0;s--){const r=Fs[s];r.age+=i,r.v.y-=16*i,r.p.addScaledVector(r.v,i),(r.age>.83||r.p.y<se(r.p.x,r.p.z))&&Fs.splice(s,1)}Fs.forEach((s,r)=>{Ml.position.copy(s.p),Ml.scale.set(s.size,s.size*1.32,s.size),Ml.updateMatrix(),Hi.setMatrixAt(r,Ml.matrix),Hi.setColorAt(r,new Ht(s.blue?8775423:6829591))}),Hi.instanceColor&&(Hi.instanceColor.needsUpdate=!0),Hi.count=Fs.length,Hi.visible=!!Fs.length,Hi.instanceMatrix.needsUpdate=!0}const Ir=Array.from({length:144},(n,t)=>new at(t%9*50-200,Math.floor(t/9)*40-630)),ah=Ir.map((n,t)=>[t-9,t+9,t-1,t+1].filter(e=>Ir[e]&&Ir[e].distanceTo(n)<=50)),s1=new Map,ru=new Map;let ch=0;const ou=(n,t)=>n*144+t;function $4(){const n=ah.map(i=>i.slice()),t=[0],e=[];for(;t.length;){const i=t[t.length-1],s=t[t.length-2],r=n[i];if(!r.length){e.push(t.pop());continue}const o=r.indexOf(i+i-s),a=r.findIndex(c=>c!==s);t.push(r.splice(Math.max(0,o>=0?o:a),1)[0])}return e.pop(),e}const Rr=$4();function r1(n,t){const e=Ir[t].clone().sub(Ir[n]).normalize();return{dir:e,side:new at(-e.y,e.x).multiplyScalar(2.85)}}function b2(n,t,e){const i=r1(n,t),s=r1(t,e),r=Ir[t],o=Ir[n].clone().add(i.side).addScaledVector(i.dir,9),a=r.clone().add(i.side).addScaledVector(i.dir,-9),c=r.clone().add(s.side).addScaledVector(s.dir,9),l=new Lu(a,a.clone().addScaledVector(i.dir,5),c.clone().addScaledVector(s.dir,-5),c);l.arcLengthDivisions=16;const h=a.distanceTo(o);return{start:o,dir:i.dir,turn:l,road:h,length:h+l.getLength()}}const lh=[];function E2(n,t){let e=1/0,i=n;for(const s of ah[t]){if(s===n)continue;const r=ou(t,s),a=lh.filter(c=>c.a===t&&c.b===s||c.b===t&&c.c===s).length*6+Math.max(0,8-(ch-(s1.get(r)??-10)))+Math.random()*3+(ru.get(r)??0)*.24;a<e&&(e=a,i=s)}return s1.set(ou(t,i),ch),i}function j4(n,t,e){const i=e>=24?(e-24)*Rr.length/2:-1,s=i>=0?Rr[i]:(e*53+29)%144,r=i>=0?Rr[i+1]:ah[s][e%ah[s].length],o=i>=0?Rr[i+2]:E2(s,r),a=[];if(i>=0){D(n,0,1.7,-.85,2.1,1.85,2.7,16029460),D(n,0,2.7,-.85,2.13,.14,2.73,13885662),qt(n,"CITY CLEAN",0,1.78,-2.23,1.86,.52,Math.PI),D(n,0,2.32,1.4,.4,.42,.4,16759581);for(const c of[-1,1]){const l=new ee;n.add(l),l.position.set(c*1.25,.18,2),a.push(l),D(n,c*1.08,1.52,-.96,.08,.42,2.45,15988702),D(l,0,.2,0,1.95,.28,1.95,14714649,new rn(.42,.5,1,16));for(let h=0;h<8;h++)D(l,.92*Math.cos(h*Math.PI/4),0,.92*Math.sin(h*Math.PI/4),.38,.29,.38,h%2?1581101:5397862)}}lh.push({g:n,light:t,a:s,b:r,c:o,index:i,brush:a,leg:b2(s,r,o),dist:5+e%13,pace:i>=0?7:e===23?16:9+e%5,offset:0,yielding:!1,passed:!1,delay:0,clean:0})}const _o=new at,yl=new at;function K4(n,t,e,i,s){ch+=n;let r=!1;const o=e&&s!==void 0&&t.y<2.8,a=Math.sin(s??0),c=Math.cos(s??0);for(const l of lh){let h=l.leg;const f=l.g.position.x-t.x,d=l.g.position.z-t.z,u=f*a+d*c,m=Math.abs(f*c-d*a),x=Math.abs(h.dir.x*a+h.dir.y*c)>.72;!o||m>24||u>12?l.passed=!1:l.yielding&&u<-10&&(l.passed=!0);const p=o&&!l.passed&&u>-4&&u<64&&m<(x?10:21),g=l.c-l.b===l.b-l.a,y=l.dist>h.road&&!g,v=p&&!y&&(x||m>8);l.yielding=v||l.yielding&&o&&!l.passed&&u>-10&&u<68&&m<22&&!y;const _=l.dist>=h.road-.35&&l.dist<=h.road,M=lh.some(F=>F!==l&&(F.a===l.a&&F.b===l.b&&F.dist>l.dist&&F.dist-l.dist<6.7||_&&(F.b===l.b&&F.dist>F.leg.road||F.a===l.b&&F.b===l.c&&F.dist<7)));l.delay=Math.max(0,l.delay-n);const T=l.passed&&x&&m<5&&u<0&&u>-9;if(!M&&!l.delay&&!l.yielding&&!T&&(l.dist+=n*(l.dist>=h.road&&l.c-l.b!==l.b-l.a?Math.min(l.pace,7):l.pace)),l.dist>=h.length){l.dist-=h.length;const F=ou(l.a,l.b);ru.set(F,(ru.get(F)??0)+1),l.a=l.b,l.b=l.c,l.index>=0?(l.index=(l.index+1)%Rr.length,l.c=Rr[(l.index+2)%Rr.length]):l.c=E2(l.a,l.b),l.leg=h=b2(l.a,l.b,l.c)}if(l.dist<=h.road)_o.copy(h.start).addScaledVector(h.dir,l.dist),yl.copy(h.dir);else{const F=(l.dist-h.road)/(h.length-h.road);h.turn.getPointAt(F,_o),h.turn.getTangentAt(F,yl)}const A=yl.x,C=yl.y,b=l.yielding?l.index>=0?-2.8:-3.45:0,S=b-l.offset;l.offset=be.damp(l.offset,b,l.yielding?5:2,n);const P=t.x-_o.x-C*l.offset,N=t.z-_o.y+A*l.offset,O=P*C-N*A,B=P*A+N*C;if(e&&t.y<2.8&&Math.abs(O)<2.44&&Math.abs(B)<4.4){const F=2.44-Math.abs(O),G=4.4-Math.abs(B),q=F<G?F*Math.sign(O||1):0,W=F>=G?G*Math.sign(B||1):0,ct=t.x+(q*C+W*A)*.45,gt=t.z+(-q*A+W*C)*.45,Rt=i(ct,gt,2.35);Rt&&(t.x=ct,t.z=gt),l.offset=be.clamp(l.offset-q*(Rt?.55:1),l.yielding?-3.6:-2.6,2.6),l.dist=be.clamp(l.dist-W*(Rt?.55:1),0,h.length-.001),l.delay=.32,r=!0}l.g.position.set(_o.x+C*l.offset,0,_o.y-A*l.offset),l.g.rotation.y=Math.atan2(A,C)+S*.065,l.index>=0&&(l.brush.forEach((F,G)=>F.rotation.y+=n*(G?11:-11)),(l.clean-=n)<=0&&(H4(l.g.position.x+A*2,l.g.position.z+C*2),l.clean=.09)),l.light.forEach((F,G)=>{F.material.emissive.setHex(Math.floor(ch*6)%2===G?1085439:0),F.material.emissiveIntensity=4})}return r}const J4=[0,1,2].map(_4),{lap:Q4,route:tS}=ws;let o1=0;function eS(n,t,e,i){o1+=n*18,J4.forEach((s,r)=>{let[o,a,c]=tS(o1+Q4*r/3+9);const l=t.x-o,h=t.z-a,f=l*Math.cos(c)-h*Math.sin(c),d=l*Math.sin(c)+h*Math.cos(c),u=Math.max(0,1-Math.abs(d)/16)*Math.max(0,1-Math.abs(f)/5.5),m=!e&&t.y<10?(f>0?-1:1)*5.5*u:0;o+=Math.cos(c)*m,a-=Math.sin(c)*m;const x=Math.abs(o)<8&&Math.abs(c)<.35&&a>67?Math.max(0,3.6+.27*(a-67)-.034*(a-67)**2):0,p=Math.max(se(o,a),x),g=s.root.userData.push??=new at;g.multiplyScalar(Math.exp(-n*2));const y=new at(t.x-o-g.x,t.z-a-g.y),v=y.length();e&&v<4.35&&Math.abs(t.y-p)<2&&(y.normalize().multiplyScalar(Math.min(.16,(4.35-v)*.48)),g.sub(y),i(t.x+y.x,t.z+y.y,2.4)&&(t.x+=y.x,t.z+=y.y)),s.root.position.set(o+g.x,p,a+g.y);const _=x>0?.27-.068*(a-67):(se(o+Math.sin(c),a+Math.cos(c))-se(o-Math.sin(c),a-Math.cos(c)))*.5;s.root.rotation.set(-Math.atan(_),c,Math.atan((se(o+Math.cos(c),a-Math.sin(c))-se(o-Math.cos(c),a+Math.sin(c)))*.5),"YXZ");for(const M of s.wheels)M.rotation.x+=n*18/s.r})}const Ia=48,a1=[16729258,16764470,3407871,10844927].map((n,t)=>{const e=new Kn(1,1,1,Ia-1),i=new Float32Array(Ia*6);for(let r=0;r<Ia*2;r++)new Ht(n).multiplyScalar((1-Math.floor(r/2)/Ia)**1.4).toArray(i,3*r);e.setAttribute("color",new Cn(i,3));const s=new fe(e,new xn({vertexColors:!0,transparent:!0,side:An,depthWrite:!1,blending:sf}));return s.visible=!1,s.frustumCulled=!1,Xt.add(s),s});let Sl=0,bl=0;function fd(n,t,e=0){if(!t){bl=Sl=0;for(const i of a1)i.visible=!1;return}Sl+=n,!(Sl<.022)&&(Sl%=.022,bl=Math.min(Ia,bl+1),a1.forEach((i,s)=>{const r=i.geometry.attributes.position,o=r.array;o.copyWithin(6,0,o.length-6);for(let a=0;a<2;a++){const c=(s-1.5)*.117+(a-.5)*.15;r.setXYZ(a,t.x-1.33*Math.sin(e)+c*Math.cos(e),t.y+1.23+c*.38,t.z-1.33*Math.cos(e)-c*Math.sin(e))}r.needsUpdate=!0,i.geometry.setDrawRange(0,(bl-1)*6),i.visible=!0}))}const ud=[];function w2(){const n=new ee;return Xt.add(n),n}for(let n=0;n<26;n++){const t=n>=20&&n<=22,e=n>=16&&n<20,i=n===23,s=n%3===0,r=w2(),o=t?14165281:e?1204176:i?6422321:[13453657,6790587,14911267,3236937][n%4],a=(l,h,f,d,u,m,x)=>D(r,l,h,f,d,u,m,x);a(0,.68,0,2,.81,4.35,o),a(0,1.31,-.23,1.83,s||t?1:.69,i?1:s||t?3:2.41,2572633),i||a(0,s||t?1.83:1.69,-.23,1.91,.12,s||t?3:2.44,o);const c=[];for(const l of[-1,1]){for(const h of[-1,1])D(r,l*.95,.42,h*1.41,.4,.83,.83,1645603,new rn(.5,.5,1,10).rotateZ(X/2));if(a(l*.65,.78,2.2,.46,.21,.08,16776363),t||e){a(l*1.02,.92,0,.08,.3,3.8,15204179),qt(r,t?"FEUERWEHR":"POLIZEI",l*1.06,1.1,0,2.6,.47,l*X/2);const h=a(l*.48,2.05,.74,.58,.25,.42,1465305);t&&(h.position.y=2.78),h.material=h.material.clone(),c.push(h)}if(t){a(0,1.66,-.81,2,1.65,2.68,o),a(l*1.01,1.71,-.81,.06,1,2.2,11188158),a(l*.4,2.56,0,.1,.1,4,11583178);for(let h=0;h<9;h++)a(0,2.54,h*.44-1.8,.82,.1,.09,16777215)}if(i){const h=a(l*1.22,1.52,-1.34,.16,1.64,1.97,7615146);h.rotation.z=-l*.62;for(let f=0;f<3;f++)a(l*1.23,1.56,-2.14+f*.73,.21,1.76,.08,13004799).rotation.z=-l*.62}}if(i){r.name="Dr. Funke";const l=new kn(.5,14,10),h=new In(.5,1,8),f=2569296,d=15307098,u=3734271,m=16774874,x=(p,g,y,v,_,M,T)=>D(r,p,g,y,v,_,M,T,l);x(0,1.72,-.17,1.06,1.03,.86,15526647),x(0,2.38,-.1,1.14,1.23,1,d),x(0,2.57,-.36,1.31,1.15,.88,15133951),x(0,2.28,.431,.204,.188,.225,16559221),x(0,2.075,.326,.44,.17,.092,5251890),x(0,2.11,.368,.325,.061,.05,m),a(0,2.47,.428,.21,.076,.073,f),x(0,1.755,.298,.137,.157,.151,u);for(const p of[-1,1]){x(p*.55,2.32,-.052,.22,.33,.23,d),x(p*.55,2.42,-.105,.18,.43,.43,f),x(p*.63,2.43,-.11,.07,.29,.26,u);for(let g=0;g<5;g++)D(r,p*(.16+g*.126),3.12-g*.122,-.27,.41,.88-g*.065,.56,g%2?13358843:16383231,h).rotation.set(-.35-g*.11,0,-p*(.23+g*.245));x(p*.251,2.455,.361,.528,.457,.187,f),x(p*.251,2.46,.419,.43,.36,.15,u),x(p*.246,2.465,.475,.315,.268,.07,738155),x(p*.216,2.45,.511,.115,.162,.042,793140),x(p*.264,2.518,.518,.086,.073,.035,16777215),x(p*.283,2.697,.367,.472,.114,.166,16185343).rotation.z=p*.31,x(p*.113,2.176,.431,.303,.107,.099,m).rotation.z=p*.23,a(p*.24,1.807,.201,.18,.43,.107,11189212).rotation.z=-p*.69,x(p*.152,1.76,.268,.263,.171,.101,8862136).rotation.z=p*.22,x(p*.524,1.638,.214,.306,.346,.83,15725823).rotation.x=.26,x(p*.385,1.54,.588,.282,.242,.25,f),x(p*.405,1.56,1.923,.42,.283,.44,f),x(p*.406,1.607,2.012,.29,.173,.315,16738340),x(p*.402,1.632,2.147,.09,.13,.076,1382693),D(r,p*.53,1.72,1.46,.223,.812,.3,m,h).rotation.set(-.7,0,-p*.34),x(p*.31,1.26,2.585,.139,.095,.137,f);for(let g=0;g<4;g++)D(r,p*(.096+g*.142),.83,2.552,.126,.205,.117,m,h).rotation.x=X}D(r,0,1.5,.57,1,1,1,f,new Pn(.38,.053,6,16)).rotation.x=-.44,x(0,1.167,1.78,1.63,.83,1.75,3713604),x(0,1.118,2.338,1.47,.55,.72,o),x(0,.758,2.34,1.39,.31,.627,f);for(let p=0;p<8;p++)a(0,1+p*.14,-2-p*.25,.74-p*.07,.51,.55,o),a(0,1.35+p*.14,-2-p*.25,.24,.35,.29,16736529)}if(Ye(r),n===22){r.position.set(-75,0,-198.5);continue}j4(r,n===20?c:[],n)}function T2(n){const t=w2(),e=n?4543280:15620223;D(t,0,1.08,0,.48,.66,.33,e),D(t,0,1.61,0,.39,.45,.39,15907458),D(t,0,1.85,0,.46,.16,.45,n?e:6305314),D(t,0,1.68,-.22,.42,n?.12:.62,.17,n?e:6305314),n&&D(t,0,1.81,0,.66,.07,.63,e);const i=[],s=[];for(const r of[-1,1])i.push(D(t,r*.31,1.18,.18,.15,.65,.16,e)),s.push(D(t,r*.14,.41,0,.21,.8,.23,2572117)),D(t,r*.095,1.65,.2,.045,.05,.02,2106155);return{g:t,arms:i,legs:s}}for(let n=0;n<6;n++){const t=s2(0,"",[11494188,15459545,4404010][n%3],3678240,16499538,16514542),e=n<3?27:58,i=66+n%3*6,s=n%3===0?T2(!1):null;s&&(s.g.position.set(i+1.1,0,e+2),s.g.rotation.y=-X/2,D(s.g,0,1.24,.62,.18,.16,.34,16749602)),ud.push((r,o)=>{const a=r*.32+n,c=s?0:Math.sin(a);t.root.position.set(i+1.4*c,0,e+6*c),t.root.rotation.y=s?0:.22+X*(1-Math.tanh(6*Math.cos(a)))/2,t.animate(o,s?0:Math.abs(Math.cos(a))*.45,!1),t.head.rotation.x=s?.34+.12*Math.sin(r*2):.89*Math.pow(c,8),s?.arms.forEach((l,h)=>l.rotation.x=-1.38+.35*Math.sin(3*r+h))})}const Z0=T2(!0);ud.push(n=>{const t=n*.22;Z0.g.position.set(87+Math.sin(t)*4,0,116+Math.cos(t)*1.5),Z0.g.rotation.y=Math.atan2(4*Math.cos(t),-1.5*Math.sin(t)),Z0.legs.forEach((e,i)=>e.rotation.x=.35*Math.sin(4*n+i*X))});let c1=0;function nS(n){c1+=n;for(const t of ud)t(c1,n)}const l1=[Zo.filter(n=>!n.truck),Zo.filter(n=>n.truck),eh,r2],Vi=n=>document.getElementById(n),$0=Vi("showroom"),ba=Vi("turntable"),Ea=Vi("list");function iS(n,t){const e=new Jo,i=new Xn(36,1,.1,80);e.background=new Ht(1055788);const s=new Nr(16773080,2.4),r=new Nr(11922175,3);s.position.set(4,8,5),r.position.set(-5,3,-4),e.add(s,r,new Rc(16775935,9018048,2.1));const o=new fe(new rn(3.38,3.55,.21,64),new Ze({color:3426657}));o.position.y=-.12;const a=new fe(new Pn(3.31,.04,8,80),new xn);a.rotation.x=Math.PI/2,e.add(o,a);let c=1,l=!1,h=0,f=0;const d=[0,0,0,0],u=()=>l1[f][d[f]];function m(y){d[f]=y,c=.98;const v=u();a.material.color.setHex(v.accent),Vi("modelName").textContent=v.name,Vi("detail").textContent="index"in v?["Pferd · Reiten","Einhorn · Zauberflug","Alihorn · Reiten & Fliegen","Pegasus · Reiten & Fliegen","Hubschrauber · 115 km/h"][v.index]:(v.truck?"Monstertruck":"Stadtflitzer")+" · "+Math.round(v.max*3.6)+" km/h",Vi("choose").textContent="index"in v?v.index===4?"Einsteigen  ›":"Losreiten  ›":"Losfahren  ›",Array.from(Ea.children).forEach((_,M)=>_.setAttribute("aria-pressed",String(y===M)))}function x(y){f=y,$0.hidden=!1,document.body.classList.add("selecting"),Array.from(Vi("tabs").children).forEach((v,_)=>v.setAttribute("aria-pressed",String(_===y))),Ea.dataset.tab=String(y),Ea.replaceChildren(),l1[y].forEach((v,_)=>{const M=document.createElement("button"),T=document.createElement("span"),A=C=>"#"+C.toString(16).padStart(6,"0");if(T.style.background="linear-gradient(115deg,"+A(v.color)+" 56%,"+A(v.accent)+" 57%)",v.name==="PRISMA"&&(T.style.background="linear-gradient(120deg,#ff3a8b,#ffdd25,#22edc0,#795aff)"),M.append(T,v.name),"index"in v){const C=document.createElement("small");C.textContent=["Pferd","Einhorn","Alihorn","Pegasus","Hubschrauber"][v.index],M.append(C)}M.onclick=()=>m(_),Ea.append(M)}),m(d[y]),Ea.scrollTop=0}function p(){$0.hidden=!0,document.body.classList.remove("selecting"),l=!1}Array.from(Vi("tabs").children).forEach((y,v)=>y.addEventListener("click",()=>x(v))),Vi("cancel").onclick=p,Vi("choose").onclick=()=>{p(),t(u())},ba.onpointerdown=y=>{l=!0,h=y.clientX,ba.setPointerCapture(y.pointerId)},ba.onpointermove=y=>{l&&(c+=(y.clientX-h)*.015,h=y.clientX)},ba.onlostpointercapture=()=>l=!1;function g(y){const v=u(),_=v.root,M=ba.getBoundingClientRect(),T=_.parent,A=_.position.clone(),C=_.rotation.clone(),b=St.visible;St.visible=!1,e.add(_),_.position.set(0,0,0),l||(c+=y*.32),_.rotation.set(0,c,0);const S="index"in v,P=S?1.54:v.truck?1.66:1;i.aspect=M.width/M.height,i.updateProjectionMatrix();const N=S&&v.index===4?Math.max(10,14/i.aspect):Math.max(S?7:v.truck?9:7.1,(S?7.4:10.4)/i.aspect);i.position.set(0,P+.26*N,N),i.lookAt(0,P,0),n.setViewport(M.x,innerHeight-M.bottom,M.width,M.height),n.render(e,i),n.setViewport(0,0,innerWidth,innerHeight),_.removeFromParent(),T?.add(_),_.position.copy(A),_.rotation.copy(C),St.visible=b}return{show:x,close:p,render:g,get open(){return!$0.hidden}}}const{route:Gi,lap:Vs}=qo,sS=(n,t)=>qo.nearest(n,t,!0),On=new ee;Xt.add(On);const rS=3291460,au=15021365,Fo=16118504,gi=1254201,j0=Math.ceil(Vs/3.5),A2=[];for(let n=0;n<j0;n++){const t=n*Vs/j0,e=(n+1)*Vs/j0,[i,s]=Gi(t),[r,o]=Gi(t,-12.6),[a,c]=Gi(t,12.6),[l,h]=Gi(e,-12.6),[f,d]=Gi(e,12.6);A2.push(r,.026,o,l,.026,h,a,.026,c,a,.026,c,l,.026,h,f,.026,d);for(const u of[-1,1])for(const m of[11,13]){if(u===1&&i>420&&s>-460&&s<-316)continue;const[x,p]=Gi(t,u*m),[g,y]=Gi(e,u*m),v=m===11;D(On,(x+g)/2,v?.048:.52,(p+y)/2,v?1.4:.48,v?.042:1,Math.hypot(x-g,p-y)+.14,v?n%2?Fo:au:n%6?gi:au).rotation.y=Math.atan2(g-x,y-p)}}const dd=new on;dd.setAttribute("position",new ce(A2,3));dd.computeVertexNormals();const R2=new fe(dd,new Ze({color:rS,side:An,roughness:.87}));R2.receiveShadow=!0;Xt.add(R2);D(On,443,.01,-390,20,.02,132,6581882);for(let n=0;n<20;n++)for(let t=0;t<2;t++)D(On,415.5+n,.045,-350+t,1,.05,1,(n+t)%2?Fo:gi);for(const n of[413,437])D(On,n,3.8,-350,.6,7.6,.6,gi);D(On,425,7,-350,25,2,.75,gi);for(const n of[0,X])qt(On,"NORDRING   •   START / ZIEL",425,7,-350+.4*Math.cos(n),21,1.7,n);for(let n=0;n<6;n++){const t=-441+n*12;D(On,455,2.4,t,1,4.8,11,gi),D(On,451,4.8,t,10,.4,12,n%2?au:Fo),D(On,451,2.4,t-5.8,9,4.8,.24,gi),qt(On,"BOX 0"+(n+1),446,4.5,t,7,1,-X/2)}D(On,448,.75,-429,1.3,1.5,2.6,gi);D(On,448,2,-429,.32,1.45,3.1,54988);qt(On,"RENNEN",447.8,2,-429,2.9,1,-X/2);Ye(On);const pd=[16725033,442792,2515711,16751891,13446399,15331317,16533652,7400726,16768019,5267573];function oS(n){const t=new ee,e=pd[n],i=[],s=(r,o,a,c,l,h,f)=>D(t,r,o,a,c,l,h,f);s(0,.29,0,1.36,.2,4.5,gi),s(0,.52,-.65,1.13,.53,2.66,e),s(0,.47,1.25,.47,.35,2.2,e),s(0,.25,2.22,2.18,.15,.55,gi),s(0,.87,-1.15,.52,.73,1.06,e),s(0,1.1,-2.05,2,.22,.52,e),s(0,.78,-2,.23,.7,.12,gi),D(t,0,.94,0,.29,.32,.29,Fo,new kn(1,12,9)),s(0,.98,.2,.47,.13,.19,gi);for(const r of[-1,1]){s(r*.69,.51,-.26,.42,.46,1.45,e),s(r*.73,.76,-.28,.19,.04,1.12,Fo),s(r*.98,.4,2.24,.09,.38,.72,e);for(const o of[-1,1]){s(r*.61,.38,o*1.49,.89,.11,.21,gi);const a=D(t,r*1.02,.405,o*1.49,.46,.81,.81,1119516,new rn(.5,.5,1,16).rotateZ(X/2)),c=new ee;c.position.copy(a.position),t.add(c),c.add(a),a.position.set(0,0,0),i.push(c),D(t,r*1.26,.405,o*1.49,.06,.47,.47,9805226,new rn(.5,.5,1,14).rotateZ(X/2))}}return qt(t,"MW  "+(n+1),0,1.11,-2.32,1.66,.25,X),t.visible=!1,Xt.add(t),{root:t,wheels:i,yaw:0,r:.405,truck:!1,radius:1.75,home:new I(443,0,-429),color:e,accent:Fo,max:54,name:"Formel "+(n+1)}}const _c=pd.map((n,t)=>oS(t));for(let n=0;n<6;n++){const t=_c[n].root.clone();t.visible=!0,t.position.set(451,0,-441+n*12),t.rotation.y=-X/2,Xt.add(t)}let md=[];const Pt={phase:"",time:0,s:0,laps:1,rank:1,elapsed:0,car:_c[0]};function C2(){_c.forEach(n=>n.root.visible=!1),document.getElementById("celebrate")?.remove(),Pt.phase="",md=[]}function aS(n,t){C2(),Object.assign(Pt,{phase:"pit",time:0,s:0,laps:t?3:1,rank:1,elapsed:0,car:_c[n]});const e=Pt.car;if(e.root.visible=!0,e.root.position.copy(e.home),e.yaw=0,e.root.rotation.set(0,0,0,"YXZ"),t)for(let i=0;i<3;i++){const s=_c[(n+i+1)%10],r=i%2?-4:4,o=-7-i*7;s.root.visible=!0,s.root.position.set(425+r,0,-350+o),s.root.rotation.set(0,0,0),md.push({car:s,s:o,lane:r,offset:0,pace:21+i*2})}return e}function cS(n){const t=Pt.car;if(Pt.phase==="finish"){Pt.elapsed+=n;return}if(Pt.time+=n,Pt.phase==="pit"){const e=Math.min(1,Pt.time/5),i=e*e*(3-2*e);t.root.position.set(443-18*i,0,-429+79*e),t.root.rotation.y=t.yaw=Math.atan2(-108*e*(1-e),79),t.wheels.forEach(s=>s.rotation.x+=n*39),e===1&&(Pt.time=0,Pt.phase="count")}else Pt.phase==="count"&&Pt.time>=3&&(Pt.phase="go",Pt.time=0)}function lS(n){const t=Pt.car.root.position;Pt.time+=n;const e=sS(t.x,t.z),i=be.euclideanModulo(e-Pt.s+Vs/2,Vs)-Vs/2;Pt.s+=i;const s=Vs*Pt.laps,r=Pt.s>=s&&i>0?De((s-Pt.s+i)/i,0,1):1;Pt.rank=1;for(const o of md){const a=Gi(o.s+25)[2]-Gi(o.s)[2],c=o.pace/(1+.85*Math.abs(Math.sin(a/2)));if(o.s<s&&(o.s+=n*c*r),(o.s>=s||o.s>Pt.s)&&Pt.rank++,o.s>=s){o.car.root.visible=!1;continue}o.offset*=Math.exp(-n*1.8);const[l,h,f]=Gi(o.s,o.lane+o.offset),d=o.car.root;d.position.set(l,0,h),d.rotation.y=f,o.car.wheels.forEach(x=>x.rotation.x+=c*n/.405);const u=(l-t.x)*Math.cos(f)-(h-t.z)*Math.sin(f),m=(l-t.x)*Math.sin(f)+(h-t.z)*Math.cos(f);if(Pt.s<s&&Math.abs(m)<4.6&&Math.abs(u)<2.65){const x=(u<0?-1:1)*Math.min(.36,(2.65-Math.abs(u))*.56);o.offset=De(o.offset+x,-10-o.lane,10-o.lane);const p=t.x-x*Math.cos(f),g=t.z+x*Math.sin(f);P2(p,g)&&(t.x=p,t.z=g)}}Pt.s>=s&&(Pt.phase="finish",Pt.time-=n*(1-r),Pt.laps===3&&Pt.rank===1&&hS())}function hS(){const n=document.createElement("div");n.id="celebrate",n.setAttribute("role","status"),n.innerHTML=`<div class="flag"><span></span></div>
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
  </svg>`;for(let t=0;t<145;t++){const e=document.createElement("i");e.style.cssText="left:"+Math.random()*100+"%;background:hsl("+Math.random()*360+" 100% 63%);animation-duration:"+(1.3+Math.random()*1.8)+"s;animation-delay:"+-Math.random()*2+"s",n.append(e)}document.body.append(n)}function P2(n,t){return qo.nearest(n,t)<11.2}function fS(){const n=Pt.time.toFixed(3).replace(".",",")+" s";return Pt.phase==="pit"?"Zur Startlinie …":Pt.phase==="count"?String(Math.ceil(3-Pt.time)):Pt.phase==="finish"?(Pt.laps===1?"Zeit":Pt.rank===1?"Gewonnen! · Platz 1":"Platz "+Pt.rank)+" · "+n:Pt.time<.9?"LOS!":"Runde "+Math.max(1,1+Math.floor(Pt.s/Vs))+"/"+Pt.laps+(Pt.laps===3?" · Platz "+Pt.rank+"/4":"")+" · "+n}function uS(n,t){const e=D4(),i=a=>a.samples.filter((c,l)=>!(l%2)).map(c=>c.x.toFixed(1)+","+c.z.toFixed(1)).join(" ");function s(a,c,l,h="#ffbd51",f=!1){return`<circle cx="${a}" cy="${c}" r="8" fill="${h}" stroke="#0a1a2a" stroke-width="3"/><text x="${a+(f?-14:14)}" y="${c+8}" text-anchor="${f?"end":"start"}">${l}</text>`}let r="";for(let a=-200;a<=200;a+=50)r+="M"+a+" -650V-15";for(let a=-630;a<0;a+=40)r+="M-200 "+a+"H200";const o=Array.from({length:160},(a,c)=>{const l=c*Math.PI/80;return[140+Math.sin(l)*Ks(l),706+Math.cos(l)*Ks(l)].join(",")}).join(" ");return`<svg class="atlas" role="img" aria-label="${t?"Stadt und Nordring mit Zufahrt":"Offroad, Wald und Bergsee"}" viewBox="${t?"-530 -680 1015 745":"-245 -30 730 940"}">
 <rect x="-230" y="-653" width="690" height="1553" fill="#204039" rx="14"/>
 <rect x="-225" y="-650" width="450" height="666" fill="#20354b"/>
 <path d="${r}" stroke="#52657a" stroke-width="10"/>
 <polygon points="${i(qo)}" stroke="#f4f4ea" stroke-width="17" stroke-linejoin="round" fill="none"/>
 <polygon points="${i(qo)}" stroke="#ec6239" stroke-width="6" stroke-dasharray="14 12" fill="none"/>
 <path d="M0 0V-70H444V-429" stroke="#22e8ee" stroke-width="10" stroke-linejoin="round" fill="none"/>
 <path d="M122 -83l19 13 -19 13M431 -226l13 -19 13 19" fill="none" stroke="white" stroke-width="7"/>
 <polygon points="${i(ws)}" fill="none" stroke="#d8934a" stroke-width="17" stroke-linejoin="round"/>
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
 ${ia.map(([a,c],l)=>s(a,c,"Imbiss "+(l+1),"#ff8238")).join("")}`:`
 ${s(13,316,"Camp","#ffd335",!0)}${s(38,25,"Reitstall")}${s(88,119,"REVIER")}
 <text x="-210" y="586">Offroad</text><text x="55" y="328">Wald</text><text x="275" y="178">Berge</text>
 ${s(120,529,"Aquarium","#21eced",!0)}${s(146,535,"See-Shop")}
 <text x="89" y="714">Bergsee</text>`}
 ${e&&t?s(e[0],e[1],"Einsatz","#ff3a27",e[0]>100):""}
 </g>
 <circle cx="${n.x}" cy="${n.z}" r="13" fill="#00a0ff" stroke="white" stroke-width="6"/></svg>`}const hh=document.createElement("canvas");hh.width=hh.height=256;const Ao=hh.getContext("2d");Ao.fillStyle="#000";Ao.fillRect(0,0,256,256);let h1=491;function vo(){return(h1=h1*16807%2147483647)/2147483647}for(let n=0;n<1150;n++){const t=vo()*256,e=vo()*256,i=n<90?6+vo()*19:1+vo()*4;Ao.fillStyle="hsl(0 0% "+(20+vo()*80)+"%)";for(const s of[-256,0,256])for(const r of[-256,0,256])t+s+i<0||t+s-i>256||e+r+i<0||e+r-i>256||(Ao.beginPath(),Ao.ellipse(t+s,e+r,i*.8,i,vo(),0,Math.PI*2),Ao.fill())}const cu=new sr(hh);cu.wrapS=cu.wrapT=ja;function dS(n,t,e){const i={value:0},s={value:new me},r=new Map;function o(a){if(a!==t){if(a instanceof fe&&a.material instanceof Ze){const c=a.material;if(!r.has(c)){const l=c.clone();l.customProgramCacheKey=()=>"patina:"+c.customProgramCacheKey(),l.onBeforeCompile=(h,f)=>{c.onBeforeCompile(h,f),Object.assign(h.uniforms,{dirtLevel:i,bodyInverse:s,spots:{value:cu},bodyHeight:{value:e}}),h.vertexShader=`uniform mat4 bodyInverse; varying vec3 localBody;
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
 }`)},r.set(c,l)}a.material=r.get(c)}a.children.forEach(o)}}return o(n),a=>{i.value=Math.floor(a*10+1e-8)/10,i.value&&(n.updateWorldMatrix(!0,!1),s.value.copy(n.matrixWorld).invert())}}const fh=document.createElement("canvas");fh.width=fh.height=64;const gd=fh.getContext("2d"),Gh=gd.createRadialGradient(32,32,1,32,32,32);Gh.addColorStop(0,"#fff");Gh.addColorStop(.45,"#ffffffaa");Gh.addColorStop(1,"#ffffff00");gd.fillStyle=Gh;gd.fillRect(0,0,64,64);const pS=new sr(fh),lu=Array.from({length:80},()=>{const n=new Ix(new F1({map:pS,transparent:!0,depthWrite:!1}));return n.visible=!1,Xt.add(n),{sprite:n,v:new I,age:0,life:0,kind:0,size:0}});let mS=0,K0=0,J0=0;function Q0(n,t,e,i,s,r){const o=lu[mS++%lu.length],a=o.sprite,c=Math.random();o.kind=n,o.age=0,o.life=n===2?1.18:n===1?.55:.82,o.size=n===1?.09+.18*c:.6+.58*c,a.visible=!0,a.position.set(e,i,s).applyMatrix4(t.matrixWorld),n!==2&&(a.position.y=se(a.position.x,a.position.z)+.12),a.material.color.setHex(n===2?4540756:n===1?c>.5?5844503:8933936:14200443),a.material.opacity=0,o.v.set(n===2?.35:Math.sign(e)*(.45+c*2),n===2?1.8:n===1?1.9+c*3:.4+c*.62,n===2?-.4:-r*(1+c*3)).applyQuaternion(t.quaternion)}function gS(n,t,e,i,s,r,o){if(t){const{x:a,y:c,z:l}=t.position;if(t.updateWorldMatrix(!0,!1),s&&i>=.8)for(K0+=n;K0>=.064;)K0-=.064,Q0(2,t,Math.random()*.54-.27,r?2.2:1.04,1.55,1);if(!o&&Math.abs(e)>.55&&l>10&&c<se(a,l)+.48&&!na(a,l)&&Xr(a,l)>0){J0+=Math.abs(e)*n;const h=s?.43:.66;for(;J0>=h;){J0-=h;for(const f of[-1,1]){const d=f*(s?r?1.4:.91:.245),u=-Math.sign(e)*(s?r?1.54:1.39:.615),m=new I(d,0,u).applyMatrix4(t.matrixWorld),x=zr(m.x,m.z)>.008;(x||Ic(m.x,m.z)||m.z>15&&(Rs(m.x,m.z)<8||Math.abs(m.x)<9&&m.z<55)||m.x>24&&m.x<52&&m.z>14&&m.z<48)&&(Q0(x?1:0,t,d,0,u,Math.sign(e)),x&&Q0(1,t,d,0,u,Math.sign(e)))}}}}for(const a of lu){const c=a.sprite;if(!c.visible)continue;const l=(a.age+=n)/a.life;if(l>=1){c.visible=!1;continue}if(a.kind===1&&(a.v.y-=15*n),c.position.addScaledVector(a.v,n),a.kind===1&&c.position.y<se(c.position.x,c.position.z)){c.visible=!1;continue}c.scale.setScalar(a.size*(a.kind===1?1:.32+l*1.75)),c.material.opacity=(a.kind===1?1:a.kind===2?.73:.45)*(1-l)}}function xS(n,t,e,i,s){const r=new Jo,o=t.clone();o.position.set(0,0,0),o.rotation.set(0,0,0),o.visible=!0;const a=t.children.indexOf(e);a>=0&&(o.children[a].visible=!1);const c=new Nr(16772557,2.4);c.position.set(4,6,3),r.background=new Ht(1389642),r.add(o,c,new Rc(15793151,13934732,1.95));const l=i?6.6:6.25,h=i?s?1.55:1:1.66,f=new Cc(-l/2,l/2,l*.3,-l*.3,.1,40);f.position.set(-10,h+1.6,1.8),f.lookAt(0,h,0);const d=new bs(800,480);d.texture.colorSpace=dn;const u=n.getRenderTarget();n.setRenderTarget(d),n.render(r,f);const m=new Uint8Array(800*480*4);n.readRenderTargetPixels(d,0,0,800,480,m),n.setRenderTarget(u),d.dispose(),o.traverse(p=>{p instanceof ai&&p.dispose()});const x=new ImageData(800,480);for(let p=0;p<480;p++)x.data.set(m.subarray(p*3200,(p+1)*3200),(479-p)*3200);return x}function _S(n,t,e,i,s,r,o,a,c,l){const h=r?"dirt":"damage",f=s[h],d=r?["🧽 Schwamm","🪥 Bürste"]:[o?"🪛 Schraubenzieher":"💉 Spritze"],u=r?"Schmutz":o?"Defekt":"Krankheit";n.innerHTML='<div class="job"><strong></strong><progress max="100"></progress><div class="tools"></div><canvas width="800" height="480"></canvas><div class="hint"></div><button class="done">Schließen</button></div>';const m=n.querySelector("canvas"),x=m.getContext("2d"),p=n.querySelector(".hint"),g=n.querySelector("progress"),y=n.querySelector("strong"),v=n.querySelector(".done");v.onclick=l;let _=0;d.forEach((B,F)=>{const G=document.createElement("button");G.textContent=B,G.classList.toggle("picked",F===0),G.onclick=()=>{_=F,n.querySelector(".picked")?.classList.remove("picked"),G.classList.add("picked"),N()},n.querySelector(".tools").append(G)}),s.coat(0);const M=xS(t,e,i,o,a);s.coat(s.dirt);const T=o?[[230,310],[565,310],[396,265],[290,246],[485,239],[156,269],[645,265],[350,216],[446,207],[514,286]]:[[313,265],[473,273],[393,233],[505,191],[324,343],[472,356],[315,213],[392,291],[464,222],[489,320]],A=Math.max(1,Math.ceil(f*(r?10:5))),C=T.slice(0,A).map(([B,F])=>({x:B,y:F+(a?-24:0),left:r?3:1}));let b=-1,S=-100,P=-100;p.textContent=r?"Wische über alle Flecken.":o?"Tippe die markierten Schrauben an.":"Tippe auf die Herzen, um dein Tier zu behandeln.";function N(){x.putImageData(M,0,0);for(const B of C)if(B.left){if(x.save(),x.translate(B.x,B.y),r){x.globalAlpha=.35+.21*B.left,x.rotate(Math.sin(B.x)*.65);for(let F=0;F<42;F++){x.fillStyle=["#704527","#986239","#57321f"][F%3];const G=F*2.39+B.y,q=F<9?21-F:2+F%5;x.beginPath(),x.ellipse(Math.cos(G)*Math.sqrt(F)*8,Math.sin(G)*Math.sqrt(F)*6,q*1.2,q*.78,.3,0,Math.PI*2),x.fill()}}else x.fillStyle=o?"#ff9b27":"#ed4a78",x.lineWidth=5,x.strokeStyle="white",x.beginPath(),x.arc(0,0,33,0,Math.PI*2),x.fill(),x.stroke(),x.fillStyle="white",x.font="bold 44px sans-serif",x.textAlign="center",o?(x.fillStyle="#445568",x.beginPath(),x.arc(0,0,23,0,Math.PI*2),x.fill(),x.rotate(.45),x.fillStyle="white",x.fillRect(-15,-4,30,8),x.fillRect(-4,-15,8,30)):x.fillText("♥",0,15);x.restore()}b!==-1&&(x.font="60px sans-serif",x.fillText(d[_].split(" ")[0],S-18,P-5)),y.textContent=u+" · "+Math.ceil(s[h]*100)+" %",g.value=100*(1-s[h]/f)}function O(B){if(b!==B.pointerId||!s[h])return;const F=m.getBoundingClientRect(),G=(B.clientX-F.left)*800/F.width,q=(B.clientY-F.top)*480/F.height;if(B.type==="pointermove"&&Math.hypot(G-S,q-P)<9)return;S=G,P=q;const W=C.filter(ct=>ct.left&&Math.hypot(ct.x-S,ct.y-P)<(_?53:64)).sort((ct,gt)=>Math.hypot(ct.x-S,ct.y-P)-Math.hypot(gt.x-S,gt.y-P))[0];if(W){W.left=Math.max(0,W.left-(_?2:1));const ct=C.reduce((gt,Rt)=>gt+Rt.left,0);s[h]=f*ct/(A*(r?3:1)),c(),ct||(b=-1,p.textContent=r?"✨ Blitzsauber!":o?"✓ Alles repariert!":"♥ Wieder gesund!",v.textContent="Weiter",v.classList.add("picked"))}N()}m.onpointerdown=B=>{b!==-1||!s[h]||(b=B.pointerId,m.setPointerCapture(b),O(B))},m.onpointermove=O,m.onlostpointercapture=()=>{b=-1,N()},N()}let Qe=!1;function L2(){return na(St.position.x,St.position.z)&&St.position.z>=557}function vc(){return Math.hypot(Bn.position.x-140,Bn.position.z-562)<9}const yt=n=>document.getElementById(n);function vS(){const n=s=>s.preventDefault(),t={capture:!0,passive:!1};for(const s of["gesturestart","gesturechange","dblclick"])document.addEventListener(s,n,t);document.addEventListener("touchmove",s=>{s.touches.length>1&&s.preventDefault()},t);let e,i;document.addEventListener("touchstart",s=>{e=s.touches.length===1?s.touches[0]:void 0,e||(i=void 0)},{capture:!0,passive:!0}),document.addEventListener("touchcancel",()=>{e=i=void 0},!0),document.addEventListener("touchend",s=>{const r=s.changedTouches[0];if(!e||!r||s.touches.length||r.identifier!==e.identifier||Math.hypot(r.clientX-e.clientX,r.clientY-e.clientY)>10){i=void 0;return}e=void 0;const o=s.target;if(!(o instanceof Element)||o.closest("input,select,textarea,label,a")){i=void 0;return}const a=i;if(i={x:r.clientX,y:r.clientY,time:s.timeStamp},!a||!s.cancelable||s.defaultPrevented||s.timeStamp-a.time>400||Math.hypot(a.x-r.clientX,a.y-r.clientY)>36)return;s.preventDefault();const c=o.closest("button");c&&c.contains(document.elementFromPoint(r.clientX,r.clientY))&&c.click()},t)}vS();const Mn=new c5({antialias:!0}),kr=Mn.domElement;document.body.append(kr);const vn=new Xn(62,1,.06,360);let Za=0;function zc(){vn.aspect=innerWidth/innerHeight;const n=Za===2||Za===0&&!matchMedia("(pointer:coarse)").matches;vn.far=n?360:260,vn.updateProjectionMatrix(),Mn.shadowMap.type=x1,Mn.shadowMap.enabled=n,Mn.setPixelRatio(Math.min(devicePixelRatio,n?1.6:1)),Mn.setSize(innerWidth,innerHeight),yt("quality").textContent="Grafik · "+["Auto","Akku","Hoch"][Za]}yt("quality").onclick=()=>{Za=(Za+1)%3,zc()};window.onresize=zc;zc();const jn=new Set,jo=yt("pad"),I2=jo.firstElementChild;let uh=0,dh=0,zn=0,oi=.21,$t=0,f1=0,mt=0,Ei=0,nt,Mt,pe=!1,Ms=!1;const Xe=()=>Mt?.index===4;let ph=0,mh=!1,tf=0,Cr=!1,un="",Hr=!1,ki;const Ln=yt("panel"),MS=yt("radio"),xd=()=>nt?.name==="REEF",Oc=()=>xd()&&!!nt&&Xr(nt.root.position.x,nt.root.position.z)<0,oa=()=>nt||Mt||(Qe?{root:Bn}:void 0);function Mc(){if(Cr=!0,mh)return;const n=oa(),t=n&&Vr.get(n.root);t&&(t.damage=Math.min(1,t.damage+.05)),mh=!0}function Sn(){Ln.hidden=!0,jn.clear(),Fi(),ci=-1}function $s(n){MS.hidden=!0,jn.clear(),Fi(),ci=-1,Ln.innerHTML="<h2>"+n+"</h2>",Ln.hidden=!1}function pn(n,t){const e=document.createElement("button");return e.innerHTML=n,e.onclick=t,Ln.append(e),e}function _d(n,t,e=0){Sn(),Qi(),St.position.set(n,se(n,t)+.05,t),St.rotation.y=$t=e}function yS(){$s("Nordring · Wagen wählen");let n=0;const t=document.createElement("div");t.className="bolids",Ln.append(t),pd.forEach((i,s)=>{const r=pn('<svg width="66" height="32" viewBox="0 0 90 40"><path fill="#09121b" d="M4 3H21V37H4ZM62 5H76V35H62Z"/><path fill="#'+i.toString(16).padStart(6,"0")+'" d="M1 1H7V14L32 8L52 15L80 17V6H87V34H80V23L52 25L32 32L7 26V39H1Z"/><ellipse cx="40" cy="20" rx="8" ry="5" fill="#192432"/></svg><br>'+String(s+1).padStart(2,"0"),()=>{n=s,t.querySelectorAll("button").forEach(o=>o.classList.toggle("picked",o===r))});t.append(r),s||(r.className="picked")});function e(i){Sn(),Qi(),nt=aS(n,i),St.visible=!1,$t=0,oi=.28}pn(c4,()=>e(!1)).setAttribute("aria-label","Zeitrennen · 1 Runde"),pn(l4,()=>e(!0)).setAttribute("aria-label","Gegen 3 Fahrer · 3 Runden"),pn("Zurück",Sn)}function SS(){$s("Imbiss · Was möchtest du?");for(const n of["🌭 Hotdog","🍔 Hamburger","🍟 Pommes","🍗 Nuggets","🥪 Sandwich","🥗 Salat"])pn(n,()=>{ph=0,Sn()});pn("Zurück",Sn)}function D2(){if(Pt.phase){_d(443,-429,X/2);return}if(un==="Hund auswählen"){$s("Hund für den Reitstall"),_5(Mn,Ln,Sn),Ln.scrollTop=0;return}if(un==="Spielhalle"&&($s("Neon Arcade"),["Bowling","Basketball","Turbo Sprint"].forEach((n,t)=>pn(n,()=>t2(Ln,t,Sn))),pn("Zurück",Sn)),un==="Leitstelle"){$s("Einsatzleitstelle");for(const n of[_i,As])pn(n===_i?"Feuerwehr · Brand löschen":"Polizei · Unfallhilfe",()=>{Qi(),nt=n,St.visible=!1,$t=n.yaw,oi=.28,U4(n)});pn("Zurück",Sn)}un==="Imbiss"&&SS(),un==="Boxencomputer"&&yS(),un==="Mode & Haare"&&(Hr=!0,yt("avatar").classList.remove("picker"),jn.clear(),Fi(),_s.hidden=!1,yd.observe(Wn),Zr=!0,yt("submit").textContent="Übernehmen & zurück")}function vd(n){$s(n?"Stadt & Nordring":"Offroad & Bergsee"),pn("Weiter",Sn),pn(n?"Süden":"Norden",()=>vd(!n)),pn("Schnellreise",bS);const t=(oa()?.root||St).position;Ln.insertAdjacentHTML("beforeend",uS(t,n)+'<div class="guide">'+(n?"Von der Garage geradeaus in die Stadt. An der 7. Kreuzung links zur Militärbasis. Zur Boxengasse an der 2. Kreuzung rechts und am Ende links.":"Die orange Strecke beginnt hinter der Garage.")+"</div>"),Ln.scrollTop=0}yt("places").onclick=()=>vd((oa()?.root||St).position.z<=15);function bS(){$s("Schnellreise");for(const[n,t,e,i]of[["🏁 Boxengasse",442,-429,X/2],["Militärbasis · Haupttor",-255,-270,-X/2],["Spielhalle",83,-166,X],["Einsatzleitstelle",-33,-206,X],["WKST",-25,-317,X],["Gruselhaus",23,-41,X],["✦ Mode & Haare",125,-158,X],["Pfadfinderlager",13,329,X],["Aquarium",120,547,X],["See-Shop",146,537,X],["Feuerwehr",-68,-196,X],["Polizei",75,-476,X],["Labor",-25,-396,X],["Garage · Spirale",-20,17,X],["Tribüne ansehen",0,72,X],...ia.map(([s,r],o)=>["Imbiss "+(o+1),s,r+6,X])])pn(n,()=>{_d(t,e,i),n==="Tribüne ansehen"&&(oi=-.27)});pn("Zur Karte",()=>vd(!0)),pn("Zurück",Sn)}yt("interact").onclick=D2;function ES(n){const t=Math.abs(mt)<.85&&!pe&&!Qe&&!yn;un="",t&&!Pt.phase&&!$e&&(!nt&&!Mt&&!Qe&&(Math.hypot(n.x-26.7,n.z-4.6)<4.8&&n.y<2&&(un="Hund auswählen"),Math.abs(n.x-83)<6.9&&Math.abs(n.z+170)<8.7&&(un="Spielhalle"),Math.abs(n.x+33)<6.9&&Math.abs(n.z+210)<8.7&&(un="Leitstelle")),ia.some(([s,r])=>Math.hypot(n.x-s,n.z-r-4)<6)&&(un="Imbiss"),Math.hypot(n.x-125,n.z+159)<7&&!Mt&&(un="Mode & Haare"),Math.hypot(n.x-448,n.z+429)<9&&!nt&&!Mt&&(un="Boxencomputer"));const e=yt("interact");e.hidden=!un&&!Pt.phase||Pt.phase==="finish",e.textContent=Pt.phase?Pt.phase==="finish"?"Zur Boxengasse":"Rennen verlassen":"E · "+un,yt("timer").hidden=!Pt.phase,yt("timer").textContent=Pt.phase?fS():"",Pt.phase?(yt("action").hidden=!0,yt("zone").textContent="Nordring"):n.x>230&&n.z<0?yt("zone").textContent=n.x>436&&n.z<-318?"Boxengasse":n.z>-92||n.x>436?"Zufahrt Nordring":"Nordring":Math.abs(n.x-120)<14.2&&Math.abs(n.z-529)<15.2?yt("zone").textContent="Aquarium":Math.abs(n.x-146)<5&&Math.abs(n.z-529)<5?yt("zone").textContent="See-Shop":Math.abs(n.x)<16&&Math.abs(n.z)<13&&!ye&&(yt("zone").textContent="Ultimative Garage"),Oc()&&(yt("action").hidden=!0);const i=Math.floor(ph*100);yt("food").textContent="Hunger "+i+" %",yt("food").style.background="linear-gradient(90deg,#bd5922 "+i+"%,#132331 "+i+"%)",n.x<-274&&n.x>=-475&&Math.abs(n.z+270)<105&&(yt("zone").textContent="Militärbasis"),ki&&(yt("status").textContent="Notlandung · zum Tierarzt")}const u1=[["Dutt","M9 19Q20 0 39 19ZM16 8a8 7 0 1 0 16 0a8 7 0 1 0-16 0"],["Pferdeschwanz","M7 20Q8 1 26 6Q42 3 44 43L37 39L34 16Z"],["Lockenkopf","M6 22Q0 6 13 9Q13 0 24 5Q38 0 37 10Q51 10 41 23L24 15Z"],["Irokesenschnitt","M10 19L19 12L19 2H29L29 12L38 19Z"],["Seitenzopf","M10 17Q18 0 36 10L45 23L39 29L46 36L40 46L34 35L37 24L28 14Z"],["Seitenscheitel","M6 25Q6 1 33 5L42 18L32 10Q22 25 6 25"],["Doppeldutt","M6 20Q24 1 42 20ZM2 9a8 8 0 1 0 16 0a8 8 0 1 0-16 0M30 9a8 8 0 1 0 16 0a8 8 0 1 0-16 0"],["Bob","M5 36L7 14Q23 -5 41 14L43 36H35V17H13V36Z"],["Wilder Kamm","M8 20L2 7L13 12L12 3L22 11L24 0L29 10L38 3L36 12L46 8L39 20Z"],["Wellen","M3 43Q14 32 6 23Q3 0 24 5Q49 4 41 25Q35 33 45 44L33 41V16H15V43Z"]],d1=[["Bikerjacke","M16 11V40M32 11V40M24 13V40"],["Tennistunika","M15 10L24 19L33 10M13 38H35"],["Warnweste","M17 11V30M31 11V30M13 32H35"],["Space-Rüstung","M24 16L32 24L24 32L16 24ZM6 14H16M33 14H42"],["Safari-Jacke","M15 20H21V25H15ZM27 20H33V25H27ZM14 10H34"],["Rallyetrikot","M19 11V40M29 11V40M14 34H34"],["Werkzeuggurt","M17 12V24H31V12M15 24H33V35H15Z"],["Sakko","M16 10L24 25L32 10M24 12V19"],["Glockenkleid","M14 28H34L40 42H8Z"],["Fliegerjacke","M14 17L24 23L34 17M16 9H32"]];function wS(){for(const n of["hair","suit"]){const t=yt(n),e=document.createElement("div");for(const[i]of n==="hair"?u1:d1)t.add(new Option(i));e.className="tiles shopChoice",t.parentElement.after(e),Array.from(t.options).forEach((i,s)=>{const r=document.createElement("button");r.type="button",r.title=i.text,r.setAttribute("aria-label",i.text);const a=n==="hair"?'<ellipse fill="#ebb187" cx="24" cy="24" rx="13" ry="16"/><path stroke="#30231a" stroke-width="3" d="M18 23v3M30 23v3"/><g fill="#703b21">'+(['<path d="M7 22Q7 3 23 5Q39 5 39 22ZM18 21H47V25H18Z"/>','<path d="M8 46V19Q8 2 24 2Q41 2 41 19V46H34V18L17 13V46Z"/>','<path d="M11 19Q11 2 24 3Q37 3 37 19L24 12Z"/><circle cx="7" cy="24" r="7"/><circle cx="41" cy="24" r="7"/><circle cx="7" cy="36" r="5"/><circle cx="41" cy="36" r="5"/>','<path d="M10 19L7 5L18 9L25 1L30 8L39 4L37 19L21 13Z"/>'][s]??'<path d="'+u1[s-4][1]+'"/>')+"</g>":'<path fill="#42a6df" d="M17 7L4 13V32H11L14 22V42H34V22L37 32H44V13L31 7Q24 14 17 7Z"/>'+['<path stroke="white" stroke-width="4" d="M19 11V41M28 11V41"/>','<ellipse cx="24" cy="9" rx="11" ry="8" fill="#16406e"/><path fill="#113258" d="M19 26H29L33 35H15Z"/>','<path fill="#122f57" d="M14 9H19V18H29V9H34V44H25V35H23V44H14Z"/>'].concat(d1.map(([,c])=>'<path stroke="#ffdf80" stroke-width="3.5" fill="none" d="'+c+'"/>'))[s];r.innerHTML='<svg viewBox="0 0 48 48">'+a+"</svg>",r.onclick=()=>{t.selectedIndex=s,Bc()},e.append(r)})}}wS();const ys=yt("portal"),_s=yt("start");let zo=!1;const ef=n=>yt(n).selectedIndex,p1=n=>parseInt(yt(n).value.slice(1),16);function Bc(){E4(!!ef("figure"),p1("tone"),ef("hair"),p1("paint"),ef("suit")),Zr=!0}const Wn=yt("portrait"),yc=new Jo,wa=new Cc,U2=new Nr(16773338,2.2),N2=new Nr(8839167,3);U2.position.set(-3,5,4);N2.position.set(3,3,-3);yc.add(U2,N2,new Rc(16777215,11322848,1.65));yc.background=new Ht(2309461);const F2=new fe(new rn(.74,.78,.065,64),new Ze({color:1319990}));F2.position.y=-.04;const z2=new fe(new Pn(.73,.012,8,64),new xn({color:16743222}));z2.rotation.x=X/2;yc.add(F2,z2);let Zr=!0,Md=-.36,hu=0;function TS(){const n=Wn.clientWidth,t=Wn.clientHeight;if(!n||!t)return;Zr=!1;const e=Math.min(devicePixelRatio,2);Wn.width=Math.round(n*e),Wn.height=Math.round(t*e),Mn.setPixelRatio(e),Mn.setSize(n,t,!1);const i=Math.max(2.56,1.65*t/n),s=i*n/t;Object.assign(wa,{left:-s/2,right:s/2,top:i/2,bottom:-i/2}),wa.position.set(0,2.18,7),wa.lookAt(0,1.04,0),wa.updateProjectionMatrix();const r=St.position.clone(),o=St.rotation.y,a=St.parent,c=St.visible;St.visible=!0,yc.add(St),St.position.set(0,.025,0),St.rotation.y=Md,Mn.render(yc,wa),Wn.getContext("2d").drawImage(kr,0,0,Wn.width,Wn.height),a.add(St),St.visible=c,St.position.copy(r),St.rotation.y=o}Wn.onpointerdown=n=>{Wn.setPointerCapture(n.pointerId),hu=n.clientX};Wn.onpointermove=n=>{Wn.hasPointerCapture(n.pointerId)&&(Md+=(n.clientX-hu)*.015,hu=n.clientX,Zr=!0)};Wn.onkeydown=n=>{(n.key==="ArrowLeft"||n.key==="ArrowRight")&&(Md+=n.key==="ArrowLeft"?-.4:.4,Zr=!0)};const yd=new ResizeObserver(()=>Zr=!0);yd.observe(Wn);yt("avatar").oninput=yt("avatar").onchange=Bc;Bc();yt("avatar").onsubmit=n=>{n.preventDefault(),Bc(),u2(),yd.disconnect(),!Hr&&!Z2&&(yt("loading").hidden=!1,pu=!0),Hr=!1,_s.hidden=!0,zc(),$a=performance.now()};yt("view").onclick=()=>{zo=!zo,yt("view").textContent=zo?"Verfolger":"Ich-Sicht"};yt("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{document.body.classList.toggle("compact"),zc()}};const AS=[{name:"Gruselhaus · Kids",x:23,z:-42,url:"./kids.html"},{name:"REVIER",x:88,z:119,url:"https://thronluemmel-cmyk.github.io/revier-spiel/"},{name:"WKST · Kollektion",x:-25,z:-319,url:"./shop.html"}];let ii;function Sd(){if(!ii||!ys.hidden)return;jn.clear(),Fi(),ci=-1,mt=0;const n=document.createElement("iframe");n.title=ii.name,n.sandbox.add("allow-scripts","allow-same-origin","allow-pointer-lock"),n.src=ii.url,ys.hidden=!1,Fc(),ys.append(n),n.focus()}yt("visit").onclick=Sd;function O2(){ys.querySelector("iframe")?.remove(),ys.hidden=!0,window.focus(),jn.clear(),Fi(),$a=performance.now()}yt("back").onclick=O2;window.addEventListener("message",n=>{n.source===ys.querySelector("iframe")?.contentWindow&&n.data==="mw-return"&&O2()});let $e,Zn=!1,ye=!1,Ni=!1,Wh=!1,Oo=!1;function Sc(n,t){return Pc(n,t,0)!==void 0}function us(n){return $e?$e.y:ye?Ou(n.x,n.z,n.y)??n.y:se(n.x,n.z)}function B2(n,t){if(ye){if(n.y<.5&&n.z>=9&&Math.abs(n.x+20)<4.2){ye=Ni=Zn=!1;return}}else{if(t<9||n.z>=9||Math.abs(n.x+20)>Bs||n.y>1)return;ye=!0}const e=us(n);Zn=e>=19.79,Ni=e>=13.99}function RS(n,t,e,i){return $e?xm($e,t,e,i+.1):ye?n.y<.5&&Math.abs(t+20)<4.1-i&&e>=9&&n.z<9?!0:l5(t,e,n.y,i+.08):Math.abs(e)<3.3+i&&[52.05,59.95,62.05,69.95].some(s=>Math.abs(s-t)<.65+i)?!1:n.z>=9&&e<=9&&Math.abs(t+20)<=4.02-i?!0:Bu(t,e,0,i<.6?2.16:Mt?3.1:nt?.truck?3.55:2.05)}const nr=new Set,bd=Pi.map((n,t)=>{const e=new ee;Xt.add(e),e.position.set(n.home.x,4,n.home.z),D(e,0,-.16,0,4.6,.24,5.4,16738342);const i=Zo[[12,13,4,5][t]].root.clone();i.position.set(0,0,0),i.rotation.y=n.yaw,e.add(i);for(const s of[-1,1])D(Xt,n.home.x+s*2.35,3.8,n.home.z,.16,7.6,.25,3490901);return e});let yn;function CS(n){const t=Pi.indexOf(n);yn={car:n,t:0,i:t},St.position.set(0,.05,0),bd[t].children[1].visible=!1,n.root.position.y=4}function PS(n){if(!yn)return;const{car:t,i:e}=yn,i=yn.t+=n,s=bd[e];s.position.y=4*De(1-i/2,0,1),t.root.position.y=s.position.y,t.root.position.z=t.home.z+(t.truck?1:-1)*De((i-2)*4,0,5),i>3.25&&(St.position.copy(t.root.position),St.position.x-=Math.sign(t.home.x)*3.1,yn=void 0,s.position.y=4,s.children[1].visible=!0)}const Vr=new Map;let gh,xh="",Ed="";function _h(){gh=void 0,xh=Ed="",Wh=!1}function m1(n,t,e,i=!1){const s=!!nt,r=!!nt?.truck,o=e?"dirt":"damage",a=i?e?"Waschzelt":"Reparaturplatz":s?e?"Waschhalle":"Werkstatt":e?"Pflegeplatz":"Tierarztpraxis";if(gh===n&&xh===a)return;_h(),gh=n,xh=a,mt=0;const c=()=>{t[o]||(Wh=s&&e,Ed="✓ "+(e?s?"Sauber":"Gepflegt":s?"Repariert":"Gesund")),k2()};$s(a+" · "+Math.floor(t[o]*100)+" % "+(e?"Schmutz":s?"Defekt":"Krankheit")),pn(h4+" Automatisch",()=>{t[o]=0,c(),Sn()}),pn(f4(e,s)+" Selber machen",()=>{if(!t[o]){c(),Sn();return}_S(Ln,Mn,n,St,t,e,s,r,c,Sn)}),pn("Weiter",Sn)}function LS(n){const t=oa();if(!t){_h();return}const e=t.root.position;let i=Vr.get(t.root);i||(i={dirt:0,damage:0,coat:Qe||Xe()?()=>{}:dS(t.root,St,nt?.truck?2.45:nt?1.32:2.1)},Vr.set(t.root,i));const s=Pt.phase==="pit"?0:Math.abs(mt)*n,r=c=>Math.abs(e.x-c)<2.78&&Math.abs(e.z)<3.25;if(nt&&Math.abs(e.x+350)<2.6&&e.y<1){const c=Math.abs(e.z+254)<3.15;if(c||Math.abs(e.z+230)<3.15){m1(t.root,i,c,!0);return}}const o=nt?ye&&!Ni&&r(-7.5):!pe&&r(56),a=nt?Ni&&!Zn&&r(-8):Qe?vc()&&Math.abs(mt)<1:Xe()?!pe&&Math.hypot(e.x+29,e.z+5)<6:!pe&&r(66);if((nt||Mt&&!Xe())&&(o||a)){m1(t.root,i,o),Mt&&i.damage>=1&&(mt=De(mt,-3,6));return}if(_h(),!pe||!Xe()){const c=e.z>15&&(Math.abs(Rs(e.x,e.z))<8||Math.abs(e.x)<9&&e.z<55);i.dirt=o?0:Math.min(1,i.dirt+a4(s,!!Mt&&Mt.index>0&&!Xe(),pe,c,e.z>15)),i.damage=a?0:Math.min(1,i.damage+s/25e3)}Mt&&!pe&&i.damage>=1&&(mt=De(mt,-3,6))}function k2(){const n=oa(),t=n?Vr.get(n.root):void 0;if(yt("meters").hidden=!t,z5(performance.now()/1e3,!!nt&&Wh,xh==="Waschzelt"),!t||!n){yt("status").textContent="";return}t.coat(t.dirt);const e=gh===n.root?Ed:"";yt("status").textContent=e||(t.damage>=1?Xe()?"Zum Heliport":Qe?"Zum Steg":nt?"Zur Werkstatt":"Zum Tierarzt":"");for(const i of["dirt","damage"]){const s=Math.floor(t[i]*100),r=yt(i);r.value!==s&&(r.value=s,yt(i+"Value").textContent=s+" %")}yt("faultLabel").textContent=nt||Qe||Xe()?"Defekt":"Krankheit"}function H2(){Mt?.index===1&&(Ms=!0)}yt("magic").onclick=H2;function Qi(n=!1){$e=void 0,Gm(Mt?.root),_h(),ld(),C2(),ki=void 0,mh=!1,Sn(),Fc(),Qe=!1,zm(),Zn=Ni=!1,Wh=!1,ye=!1,Oo=!1,yn=void 0,bd.forEach(t=>{t.position.y=4,t.children[1].visible=!0}),Ms=!1,fd(0),Mt=void 0,pe=!1,Xt.add(St),Pa(!1);for(const t of Qs)t.root.position.copy(t.home),t.root.rotation.y=t.yaw=t===Ts?X/2:0,t.animate(0,0,!1);if(n){for(const t of nr)t.root.removeFromParent();nr.clear()}if(n)for(const t of[...Pi,...$o])t.root.position.copy(t.home),t.yaw=t.root.userData.army?X/2:t.truck||$o.includes(t)?0:X,t.root.rotation.set(0,t.yaw,0,"YXZ");nt=void 0,St.visible=!0,St.rotation.y=0,St.position.set(0,.05,-1),mt=Ei=$t=zn=0,oi=.21}yt("reset").onclick=()=>Qi(!Pt.phase);yt("lake").onclick=()=>{Qi(),St.position.set(140,.4,558),$t=St.rotation.y=0,oi=.3};yt("stable").onclick=()=>{Qi(),St.position.set(38,.05,6.7),$t=St.rotation.y=X,oi=.29};function xi(n,t,e,i=!1){const s=(nt?.root||Mt?.root||St).position,r=$e?.y??(ye?s.y:i?se(n,t):s.y);return RS(s,n,t,e)&&(Pt.phase!=="go"||P2(n,t))&&!ms(n,t,e,ye?12:r,!!nt?.truck,i,xd())&&[...Pi,...$o,...nr,...Qs].every(o=>o===nt||o===Mt||Math.hypot(n-o.root.position.x,t-o.root.position.z,r-o.root.position.y)>e+o.radius)}function wd(){return[...Pi,...$o,...nr].find(n=>St.position.distanceTo(n.root.position)<n.radius+1.6)}let fn=0;function V2(){return Qs.find(n=>St.position.distanceTo(n.root.position)<n.radius+1.66)}function Td(){if(!(Jl()||Pt.phase||Oc())){if(Qe){if(!vc()||Math.abs(mt)>2){fn=performance.now()+1400;return}zm(),Qe=!1,Pa(!1),St.position.set(140,.4,562),$t=St.rotation.y=X,mt=zn=fn=0;return}if(!nt&&!Mt&&L2()&&vc()){Qe=!0,$t=Bn.rotation.y,mt=zn=fn=0,Pa(!0),St.position.copy(Bn.position),St.position.y+=.21,St.rotation.y=$t;return}if(!yn){if(Mt){if(pe||Math.abs(mt)>1){fn=performance.now()+1500;return}const n=Mt.root.position;for(let t=0;t<16;t++){const e=$t+X/2+t*X/8,i=n.x+(Mt.radius+.83)*Math.sin(e),s=n.z+(Mt.radius+.83)*Math.cos(e);if(!(!xi(i,s,.43)||Math.abs(us(new I(i,n.y,s))-n.y)>1)){Mt.animate(0,0,!1),Xt.add(St),St.visible=!0,Pa(!1),St.position.set(i,us(new I(i,n.y,s))+.05,s),St.rotation.y=$t,Ms=!1,fd(0),Mt=void 0,zn=mt=fn=0;return}}fn=performance.now()+1500;return}if(!nt&&(Mt=V2())){$e&&Mt.index===1&&(Ms=!0),St.visible=!Xe(),Mt.root.add(St),St.position.set(0,.94,0),St.rotation.y=0,Pa(!0),$t=Mt.yaw,mt=zn=fn=0,oi=.27;return}if(nt){if(Math.abs(mt)>1||nt.root.position.y>us(nt.root.position)+.1){fn=performance.now()+1400;return}const n=nt.root.position;for(let t=0;t<16;t++){const e=nt.yaw+X/2+t*X/8,i=n.x+Math.sin(e)*(nt.radius+.94),s=n.z+Math.cos(e)*(nt.radius+.94);if(!(!xi(i,s,.41)||Math.abs(us(new I(i,n.y,s))-n.y)>1.25)){St.position.set(i,us(new I(i,n.y,s))+.05,s),St.visible=!0,Fc(),nt=void 0,$t+=zn,zn=0,fn=0;return}}fn=performance.now()+1400}else{if(nt=wd(),!nt)return;const n=nt.root.position;$e=void 0,ye=n.y>.001&&Math.abs((Ou(n.x,n.z,n.y)??-2)-n.y)<.2,Zn=ye&&n.y>=19.79,Ni=ye&&n.y>=13.99,St.visible=!1,$t=nt.yaw,zn=0,mt=Ei=0}}}}const ds=iS(Mn,n=>{if(Qi(),fn=0,"index"in n){const t=n.index;Qs[t].root.removeFromParent(),Qs[t]=n,Xt.add(n.root)}else{const t=Pi.includes(n)?Pi.indexOf(n):n.truck?0:2,e=Pi[t];e!==n&&e.root.position.distanceTo(e.home)>5.5?nr.add(e):e.root.removeFromParent(),nr.delete(n),Pi[t]=n,Xt.add(n.root)}if(Qi(),!("index"in n)){n.root.position.copy(n.home),n.yaw=n.truck?0:X,n.root.rotation.set(0,n.yaw,0,"YXZ"),CS(n);return}St.position.copy(n.home),St.position.z+=n.radius+.96,Td()});function G2(){if(Pt.phase||yn)return;jn.clear(),Fi(),ci=-1;const n=nt||wd();ds.show(Xe()?3:Mt||Math.abs(St.position.x-38)<15&&Math.abs(St.position.z+3)<12&&!nt?2:n?Number(n.truck):St.position.z>0?1:0)}yt("browse").onclick=G2;yt("action").onclick=Td;window.onkeydown=n=>{if(!(!_s.hidden||!ys.hidden||yn)){if(!Ln.hidden){n.code==="Escape"&&Sn();return}if(!ds.open&&n.code==="KeyE"&&!n.repeat&&(un||Pt.phase)){D2();return}if(!ds.open&&n.code==="KeyC"&&!n.repeat&&yt("view").click(),!ds.open&&n.code==="KeyE"&&ii&&!n.repeat){Sd();return}if(ds.open){n.code==="Escape"&&ds.close();return}if(n.code==="KeyM"){G2();return}n.code==="Space"&&n.preventDefault(),!n.repeat&&n.code==="KeyE"&&Td(),n.code==="KeyG"&&H2(),n.code==="KeyR"&&Qi(!Pt.phase),jn.add(n.code)}};window.onkeyup=n=>jn.delete(n.code);let W2=0,X2=0;kr.onpointerup=n=>{if(!ii||Math.hypot(n.clientX-W2,n.clientY-X2)>8)return;const t=new w_;t.setFromCamera(new at(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),vn);const e=new I(ii.x,3,ii.z+(ii.x===88?6:-7));t.ray.intersectsBox(new ir().setFromCenterAndSize(e,new I(ii.x<0?28:16,9,13)))&&Sd()};let ci=-1,fu=0,uu=0,vh=-1;kr.onpointerdown=n=>{W2=n.clientX,X2=n.clientY,ci=n.pointerId,kr.setPointerCapture(ci),fu=n.clientX,uu=n.clientY};kr.onpointermove=n=>{if(ci!==n.pointerId)return;const t=(n.clientX-fu)*.006;nt||Mt||Qe?zn-=t:$t-=t,oi=De(oi+(n.clientY-uu)*.004,-.31,.55),fu=n.clientX,uu=n.clientY};kr.onlostpointercapture=()=>ci=-1;function q2(n){if(n.pointerId!==vh)return;const t=jo.getBoundingClientRect(),e=n.clientX-t.left-t.width/2,i=n.clientY-t.top-t.height/2,s=Math.max(38,Math.hypot(e,i));uh=e/s,dh=-i/s,I2.style.transform="translate("+uh*38+"px,"+-dh*38+"px)"}jo.onpointerdown=n=>{vh=n.pointerId,jo.setPointerCapture(vh),q2(n)};jo.onpointermove=q2;function Fi(){vh=-1,uh=dh=0,I2.style.transform=""}jo.onlostpointercapture=Fi;for(const[n,t]of[["rise","Space"],["lower","KeyF"]]){const e=yt(n);e.onpointerdown=i=>{e.setPointerCapture(i.pointerId),jn.add(t)},e.onlostpointercapture=()=>jn.delete(t)}window.onblur=()=>{jn.clear(),Fi(),ci=-1};const hs=n=>Number(jn.has(n)),du=1.12;function IS(n,t){if(!xi(n.x,n.z,du,!0))for(let e=1;e<=18;e++)for(let i=0;i<32;i++){const s=t+(i%2?1:-1)*Math.ceil(i/2)*X/16,r=.18*Math.sin(s),o=.18*Math.cos(s),a=n.x+e*r,c=n.z+e*o;if(!xi(a,c,du,!0))continue;let l=!0;for(let h=1;h<e;h++){const f=n.x+h*r,d=n.z+h*o;if(ms(f,d,.12,se(f,d),!0)){l=!1;break}}if(l){n.set(a,se(a,c),c);return}}}function DS(n,t,e){if(!Mt)return;const i=Mt.root.position;if(Xe()&&pe&&n4(i)){const u=[[2,-26],[-4,-25],[-11,-24],[-17,-25],[0,-30],[6,-30],[-5,-32]].map(([m,x])=>new I(m,se(m,x),x)).find(m=>!ms(m.x,m.z,Mt.radius,m.y)&&[...Pi,...$o,...nr,...Qs].every(x=>x===Mt||x.root.position.distanceTo(m)>Mt.radius+x.radius));if(u){i4(i,u),jn.clear(),Fi(),ci=-1,mt=Ei=zn=fn=0;return}}const s=!Xe()&&(Vr.get(Mt.root)?.damage??0)>=1;let r=hs("Space")-hs("KeyF");if(s){if($e&&($e=void 0,pe=!0),r=0,pe){if(!ki)for(let u=0;u<=210&&!ki;u+=2)for(let m=0;m<48;m++){const x=m*X/24,p=i.x+u*Math.sin(x),g=i.z+u*Math.cos(x);if(!qp(p,g)&&!Sr(p,g,2)&&!Sc(p,g)&&!na(p,g)&&xi(p,g,1.65,!0)){ki=new I(p,se(p,g),g);break}}if(e=t=mt=0,ki){const u=ki.x-i.x,m=ki.z-i.z,x=Math.hypot(u,m);if(x>.15){const p=Math.min(x,n*10),g=i.x+u*p/x,y=i.z+m*p/x;ms(g,y,Mt.radius,i.y)||Sr(g,y,1.5)&&i.y<39||i.y<se(g,y)+1?i.y+=n*8:(i.x=g,i.z=y,Mt.yaw=Math.atan2(u,m))}else r=-.55}}}else ki=void 0;if((Mt.canFly||Ms)&&r>0&&!pe){if(!$e&&(ye&&!Zn||Sc(i.x,i.z))){mt=0,fn=performance.now()+900,Mt.animate(n,0,!1);return}!$e&&!Zn&&Sr(i.x,i.z,.65)?fn=performance.now()+1200:($e=void 0,pe=!0,ye=Ni=Zn=!1)}$t=Mt.root.rotation.y=Mt.yaw-=t*n*(pe?1.65:2.26),ci<0&&(zn*=Math.exp(-4*n));const o=s&&!pe?6:Xe()?pe?32:0:pe?23:11;Xe()&&!pe&&(e=0),mt=be.damp(mt,e<0?e*4:e*o,6,n);const a=i.x+Math.sin($t)*mt*n,c=i.z+Math.cos($t)*mt*n;function l(u,m,x){return Bu(u,m,x,3.45)&&!ms(u,m,Mt.radius,x)&&(!Sr(u,m,Xe()?3.72:.65)||x>=(Math.abs(u)<19&&Math.abs(m)<16?19.8:9.5))&&(x>se(u,m)+3.5||xi(u,m,Mt.radius))}if(!pe&&!Xe()){if(e*mt<0){mt=0;return}!ye&&!$e&&IS(i,$t+(mt<0?X:0));const u=i.x,m=i.z;Y2(i,Math.sin($t)*mt*n,Math.cos($t)*mt*n,du,!0),$e||B2(i,m),Math.hypot(i.x-u,i.z-m)<1e-5&&(mt=0)}else(pe?l(a,c,i.y):xi(a,c,Mt.radius))?(i.x=a,i.z=c):(Math.abs(mt)>2?Mc():Cr=!0,mt=0);const h=pe?qp(i.x,i.z):void 0,f=h&&i.y>=h.y-.001,d=f?h.y:pe?se(i.x,i.z):us(i);if(pe){let u=De(i.y+r*10*n,d,100);if(h&&f&&u<=h.y+.001&&r<=0){const m=Xe()?h.garage?3.2:3.35:Mt.radius+.25;if(!s&&xm(h,i.x,i.z,m)&&[...Pi,...$o,...nr,...Qs].every(p=>p===Mt||p.root.position.distanceTo(i)>Mt.radius+p.radius)){$e=h,i.y=h.y,pe=ye=Ni=Zn=!1,mt=Ei=fn=0,Fi(),Mt.animate(n,0,!1);return}fn=performance.now()+900,u=Math.max(h.y+.22,i.y)}u>=i.y||l(i.x,i.z,u)?i.y=u:r<0&&(fn=performance.now()+900,ms(i.x,i.z,Mt.radius,u)&&Mc()),i.y<=d+.001&&r<=0&&!f&&!Sr(i.x,i.z,.65)&&xi(i.x,i.z,Mt.radius,!Xe())&&(pe=ye=!1,ki=void 0)}pe||(i.y=d),Mt.animate(n,Math.abs(mt)/Math.max(1,o),pe),fd(n,Ms&&pe?i:void 0,$t)}function Y2(n,t,e,i,s=!1){if(!t&&!e)return;if(xi(n.x+t,n.z+e,i,s)){n.x+=t,n.z+=e,s||(Oo=!1);return}const r=Math.hypot(t,e);let o=0,a=0,c=0;function l(f,d){const u=t*f+e*d;u>c&&xi(n.x+f,n.z+d,i,s)&&(c=u,o=f,a=d)}l(t,0),l(0,e);for(let f=1;(nt||s)&&f<=5;f++){const d=f*X/12,u=Math.cos(d),m=Math.sin(d);if(u*u*r*r<=c)break;for(const x of[-1,1])l((t*u-e*m*x)*u,(t*m*x+e*u)*u)}const h=Math.sqrt(c)/r;if(h>.035&&(n.x+=o,n.z+=a),(nt||s&&!$e)&&h<.65&&(Math.abs(mt)>2.2?Mc():Cr=!0),nt&&(h<=.035?mt=0:Oo||(mt*=Math.max(.35,h)),h>.035)){const f=Math.atan2(o*Math.sign(mt),a*Math.sign(mt)),d=Math.atan2(Math.sin(f-$t),Math.cos(f-$t));nt.yaw+=De(d,-.012,.012)}s||(Oo=!0)}function US(n){if(Jl()&&Mt&&Xe()){const T=s4(n,Mt.root);Mt.animate(n,0,!T),$t=Mt.yaw=Mt.root.rotation.y,T&&(pe=ye=Ni=Zn=!1,mt=Ei=zn=0,oi=.27,jn.clear(),Fi());return}if(yn){PS(n);return}tf=Cr?0:tf+n,tf>.18&&(mh=!1),Cr=!1;const t=(Mt?.root||nt?.root||St).position;if(K4(n,t,!!nt&&!ye,xi,z4(nt)?$t:void 0)&&(Math.abs(mt)>2?Mc():Cr=!0,mt*=.965),F4(n,nt,mt),Pt.phase&&Pt.phase!=="go"){if(cS(n),Pt.phase==="finish"&&Pt.elapsed>=(Pt.laps===1?3:5)){_d(446.9,-334,0);return}$t=Pt.car.yaw,mt=0;return}if(eS(n,(Mt?.root||nt?.root||St).position,!!nt,xi),LS(n),!Ln.hidden)return;const e=De(uh+hs("KeyD")-hs("KeyA"),-1,1),i=De(dh+hs("KeyW")-hs("KeyS"),-1,1),s=t.z>15&&(Math.abs(Rs(t.x,t.z))<8||Math.abs(t.x)<9&&t.z<55),r=nt||Mt||Qe?Math.abs(mt):Math.min(1,Math.hypot(e,i))*5.7,o=4*(s?520:t.z>15?960:3800);if(ph=Math.min(1,ph+r*n/o),Qe){ci<0&&(zn*=Math.exp(-4*n)),$t-=e*n*1.72,mt=be.damp(mt,hs("Space")?0:i*(i<0?6:20),hs("Space")?7:2.4,n),t4($t,mt,n)||(Math.abs(mt)>2?Mc():Cr=!0,mt=0),St.position.copy(Bn.position),St.position.y+=.21,St.rotation.y=$t;return}if(Mt){DS(n,e,i);return}const a=(nt?.root||St).position;let c=0,l=0;if(nt){const T=a.y<=us(a)+.08+(nt.truck?Math.max(...nt.wheels.map(b=>b.userData.bump||0)):0);if(T){const b=Vr.get(nt.root)?.damage??0,S=1-.5*b*b,P=Math.min(ye?9:1/0,nt.max*(a.z>15&&!nt.truck?.61:1))*S,N=o4(mt,i,!!hs("Space"));N?mt=Math.sign(mt)*Math.max(0,Math.abs(mt)-N*n):mt+=i*n*(nt.truck?10:13),mt=De(mt,-9*S,P),mt*=Math.exp(-zr(a.x,a.z)*n*1.5),nt.yaw-=e*n*(Oo&&Math.abs(mt)<2?(i||Math.sign(mt)||1)*.65:De(mt/4,-1,1))*(2.2-Math.abs(mt)*.025)}if(ye&&Math.abs(e)<.16)if(Zn&&a.x>13&&a.z>=-4.4&&a.z<6&&mt>0&&Math.cos(nt.yaw)>-.28){const b=Math.atan2(10-a.x,-a.z)-nt.yaw;nt.yaw+=De(Math.atan2(Math.sin(b),Math.cos(b)),-2.14*n,2.14*n)}else nt.yaw=h5(a,nt.yaw,mt,n);$t=nt.yaw,ci<0&&(zn*=Math.exp(-4*n));const A=T&&!ye&&!nt.truck&&a.z<-15&&a.x<230&&!Sc(a.x,a.z),C=$t+B4(n,e,mt,A);c=Math.sin(C)*mt*n,l=Math.cos(C)*mt*n;for(const b of nt.wheels)b.rotation.x+=mt*n/nt.r}else{const T=Math.min(1,Math.hypot(e,i)),A=n*5.7/Math.max(1,Math.hypot(e,i));c=(i*Math.sin($t)-e*Math.cos($t))*A,l=(i*Math.cos($t)+e*Math.sin($t))*A,T>.01&&(St.rotation.y=Math.atan2(c,l)),f1+=n*11*T,e2(f1,T)}const h=nt?.radius??.39,f=a.z;if(Y2(a,c,l,h),Pt.phase==="go"&&(lS(n),String(Pt.phase)==="finish"&&(mt=0)),Oc()&&nt){const T=be.smoothstep(-Xr(a.x,a.z),0,4);a.y=T*(-1.14+.09*Math.sin(performance.now()*.003)),Ei=0,mt=De(mt,-7,16),nt.root.rotation.set(.035*T*Math.sin(performance.now()*.002),$t,.05*T*Math.cos(performance.now()*.003),"YXZ");return}if(nt&&(Oo||a.z>=-15||a.x>=230?Fc():k4(a,$t,nt.wheels)),$e&&!nt){a.y=$e.y+.05;return}const d=ye;B2(a,f);let u=us(a);if(!nt){const T=zr(a.x,a.z);a.y=na(a.x,a.z)?.4:u+.05+T;return}const m=nt.wheels.map(T=>{const{x:A,z:C}=T.position,b=nt.truck?C5(a.x+A*Math.cos($t)+C*Math.sin($t),a.z-A*Math.sin($t)+C*Math.cos($t)):0;return T.userData.bump=b,b}),x=m.reduce((T,A)=>T+A)/4;u+=x;const p=a.y;Ei-=22*n,a.y+=Ei*n,ye||d?(a.y=u,Ei=0):a.y<=u&&(a.y=u,Ei=x>0?0:De((u-p)/n,0,10));const g=Math.sin($t),y=Math.cos($t),v=(T,A)=>ye?Ou(T,A,a.y)??u:se(T,A),_=(T,A)=>Math.atan2(v(a.x+T,a.z+A)-v(a.x-T,a.z-A),2),M=nt.root.rotation;M.y=$t,M.x=be.damp(M.x,a.y>u+.05?-Math.atan2(Ei,Math.abs(mt)+1):-_(g,y)+Math.atan2(m[0]+m[2]-m[1]-m[3],6.16),10,n),M.z=be.damp(M.z,_(y,-g)+Math.atan2(m[2]+m[3]-m[0]-m[1],5.6),10,n),nt.wheels.forEach((T,A)=>{const C=m[A]-x+T.position.z*Math.sin(M.x)-T.position.x*Math.sin(M.z);T.position.y=be.damp(T.position.y,nt.r+(x?De(C,-.42,.52):0),35,n)})}function NS(){k2();const n=(Mt?.root||nt?.root||St).position,t=$t+zn,e=nt===_i||nt===As||!!nt?.root.userData.army,i=n.clone();i.y+=e?2.45:Qe?1.35:Mt?1.85:nt?nt.truck?1.55:1:1.23;const s=e?10:Qe?8.3:ye?7.2:Xe()?11:Mt?7:nt?8.6:4.7,r=new I(-Math.sin(t),(e?Math.max(.56,Math.tan(oi)):Math.tan(oi))+(ye&&Sc(n.x,n.z)?.08:0),-Math.cos(t));vn.position.copy(i).addScaledVector(r,.25);for(let d=.3;d<=s+.01;d+=.2){const u=i.clone().addScaledVector(r,d);if(ye&&!Zn&&Math.abs(u.x)<15&&Math.abs(u.z)<12&&u.y>(Ni?19.23:13.45)||!Bu(u.x,u.z,u.y-.28,.48)||ms(u.x,u.z,.18,u.y,!1,!1,xd())||pe&&Sr(u.x,u.z)&&u.y<(Math.abs(u.x)<19?21:9.5)||u.y<se(u.x,u.z)+.25)break;vn.position.copy(u)}if(e&&!zo){const d=vn.position.distanceTo(i);d<6&&(vn.position.y+=6-d)}vn.lookAt(i),yn&&(vn.position.set(0,3.8,0),vn.lookAt(yn.car.root.position.clone().add(new I(0,1.3,0)))),zo&&!yn&&(vn.position.copy(n),vn.position.y+=nt?nt.truck?2.45:1.32:Mt?Xe()?1.85:2.68:1.81,vn.rotation.set(.16-oi-(nt?.root.rotation.x||0),t+X,0,"YXZ")),ii=$e||pe||yn?void 0:AS.find(d=>Math.hypot(n.x-d.x,n.z-d.z)<9),yt("visit").hidden=!ii,yt("visit").textContent=ii?"E · "+ii.name:"",T5(n);const o=performance.now()*.001;C4(n),Lm(o,n),g5(Xt,o,n),Q5(o,Qe?mt:0,Oc()?n:void 0,$t,mt),G5(o),S2(o,n),Ym(o,n),jm(o,n),Z4(o,nt,mt),km(o,n),yt("zone").textContent=n.z>526&&Xr(n.x,n.z)<55?Qe?"Bergsee":na(n.x,n.z)?"Bootssteg":"Strand":n.x>230&&n.z<=15?"Stadtpark":n.x>230&&n.z>15&&n.z<460?"Bergpass":ye&&Sc(n.x,n.z)?Wl(n.y)<0?"Spiralrampe":["Waschstraße","Service","Auto-Show"][Wl(n.y)]+(Math.cos($t)>0?" →":" ←"):Zn?"3. OG · Autoausstellung":Ni?"2. OG · Werkstatt":ye?"1. OG · Waschstraße":Math.abs(n.z)<6&&n.x>51&&n.x<71?n.x<61?"Pflegeplatz":"Tierarztpraxis":Math.abs(n.x-25)<18&&Math.abs(n.z+50)<17?"Gruselhaus Albersdorf":n.x>53&&n.z>78?"Hüttenwald":n.x>58&&n.x<86&&n.z>14&&n.z<71?"Koppeln":n.x>24&&n.x<52&&n.z>14&&n.z<48?"Reitplatz":Math.abs(n.x+29)<9&&Math.abs(n.z+5)<9?"Heliport":Math.abs(n.x-38)<15&&Math.abs(n.z+3)<12?"Reitstall":Math.abs(n.z)<13&&Math.abs(n.x)<16?"Ultimative Garage":n.z>15?"Offroad":"City",yt("speed").textContent=nt?nt.name+"  ·  "+Math.round(Math.abs(mt)*3.6)+" km/h":"";const a=wd(),c=yt("action");c.hidden=!nt&&!a,c.textContent=nt?performance.now()<fn?"Anhalten und Platz suchen":"Aussteigen":"Einsteigen · "+(a?.name??"");const l=Mt||!nt&&V2();if(l&&(c.hidden=!1,c.textContent=Mt?pe?"Flug · "+Math.round(n.y-se(n.x,n.z))+" m":Xe()?"Aussteigen":"Absteigen":(l.index===4?"Einsteigen · ":"Aufsteigen · ")+l.name,Mt&&performance.now()<fn&&(c.textContent=pe?"Freie Landefläche suchen":!$e&&!Zn&&Sr(n.x,n.z,.65)?"Erst ins Freie reiten":"Anhalten und Platz suchen")),Mt&&(yt("speed").textContent=Mt.name+" · "+Math.round(Math.abs(mt)*3.6)+" km/h"),yt("magic").hidden=Mt?.index!==1||Ms,yt("flight").hidden=!Mt?.canFly&&!Ms,document.querySelector("footer").textContent=Mt?(Xe()?"WASD · Fliegen   /   E · Aussteigen":"WASD · Reiten   /   E · Absteigen")+(Mt.canFly||Ms?"   /   Leertaste · Steigen   /   F · Sinken & landen":Mt.index===1?"   /   G · Zauber erwecken":""):"WASD · Bewegen   /   Maus ziehen · Umsehen   /   E · Ein- & Aufsteigen   /   Leertaste · Handbremse",Qe||!nt&&!Mt&&L2()){if(c.hidden=Qe&&!vc(),c.textContent=Qe?vc()?Math.abs(mt)>2?"Zum Anlegen bremsen":"Am Steg aussteigen":"Zum Steg zurück":"Einsteigen · Motorboot",Qe){const d=140-n.x,u=562-n.z,m=Math.atan2(d,u)-$t,x=["↑","↖","←","↙","↓","↘","→","↗"][(Math.round(m*4/X)%8+8)%8];yt("speed").textContent=Math.round(Math.abs(mt)*3.6)+" km/h · "+x+" Steg "+Math.round(Math.hypot(d,u))+" m"}document.querySelector("footer").textContent="WASD · Boot steuern   /   Leertaste · Bremsen   /   E · Am Steg ein- und aussteigen"}ES(n),$e&&(yt("zone").textContent=$e.garage?"Garagendach":"Hochhausdach"),Math.hypot(n.x-13,n.z-316)<17&&(yt("zone").textContent="Pfadfinderlager"),(un==="Spielhalle"||un==="Leitstelle")&&(yt("zone").textContent=un);const h=Mt?.root||nt?.root||St,f=h.visible;Jl()&&(r4(vn,n),yt("zone").textContent="Dino-Rutsche",yt("status").textContent="Dino-Rutsche",yt("speed").textContent="",c.hidden=yt("flight").hidden=yt("interact").hidden=!0),zo&&!yn&&!Jl()&&(h.visible=!1),Mn.render(Xt,vn),h.visible=f}Qi(!0);let Z2=!1,pu=!1;const nf=()=>new Promise(n=>requestAnimationFrame(()=>n()));async function FS(){if(await nf(),await nf(),_s.hidden||Hr)return;const n=vn.clone();n.position.set(0,2.6,-5.7),n.lookAt(0,1.25,0),n.updateMatrixWorld();const t=St.position;km(0,t),Lm(0,t),S2(0,t),Ym(0,t),jm(0,t),Qm(0,0,t),Xt.updateMatrixWorld();const e=new Sh().setFromProjectionMatrix(new me().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),i=new Jo;if(Xt.traverseVisible(r=>{r instanceof fe&&e.intersectsObject(r)&&i.children.push(r)}),await Mn.compileAsync(i,n,Xt),await nf(),_s.hidden||Hr)return;const s=Mn.getViewport(new Ae);try{Mn.setViewport(0,0,128,80),Mn.render(Xt,n),Z2=!0}finally{Mn.setViewport(s)}}const $2=[["Ben",0,0,"#633824",0,"#e7352e","driver0"],["Noah",0,3,"#e1a553",1,"#008dae","driver1"],["Finn",0,6,"#342133",2,"#f78a12","driver2"],["Emma",1,2,"#a05a2e",2,"#ff00c8","lina"],["Mia",1,13,"#f4bd63",3,"#00ac81","driver4"],["Zoe",1,10,"#281c28",11,"#f23485","driver5"]];function zS(n){const[,t,e,i,s,r]=$2[n];yt("figure").selectedIndex=t,yt("hair").selectedIndex=e,yt("suit").selectedIndex=s,yt("tone").value=i,yt("paint").value=r,Bc()}$2.forEach(([n,t,,,,e,i],s)=>{const r=document.createElement("button"),o=new Image;o.alt="",o.src="./"+i+".webp",r.type="button",r.style.setProperty("--team",e),r.setAttribute("aria-label",n+(t?" · Mädchen":" · Junge")),r.append(o,n),yt("drivers").append(r),r.onclick=()=>{zS(s),yt("avatar").requestSubmit()}});FS().catch(()=>{});let $a=performance.now();function bo(n){if(pu){pu=!1,$a=n,requestAnimationFrame(bo);return}let t=Math.min(.1,(n-$a)/1e3);if($a=n,_s.hidden||Hr){const s=!_s.hidden||ds.open||!ys.hidden||!!yn||!Ln.hidden;N4(nt,s),L4("city",Math.abs(No),s),I4(Pt.phase?"f1":Qe?"marine":nt?nt.truck?"v8":"auto":Xe()?"rotor":Mt&&!pe?"pony":void 0,mt,s,!!Mt&&!Xe())}if(!Ln.hidden){requestAnimationFrame(bo);return}if(!_s.hidden&&Hr&&Zr&&TS(),!_s.hidden||!ys.hidden){requestAnimationFrame(bo);return}const e=t;if(nS(t),Qm(n*.001,t,(oa()?.root||St).position),ds.open){ds.render(t),requestAnimationFrame(bo);return}for(;t>0&&Ln.hidden;){const s=Math.min(t,.008333333333333333);US(s),t-=s}const i=nt||(Xe()?void 0:Mt);gS(e,i?.root,mt,i?Vr.get(i.root)?.damage??0:0,!!nt,!!nt?.truck,pe||ye||Oc()),NS(),yt("loading").hidden||(yt("loading").hidden=!0),requestAnimationFrame(bo)}requestAnimationFrame(bo);
