(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();function M1(n,t,e){return e?54:n*t<0?10+38*Math.min(1,Math.abs(t)/.7):t===0?5:0}function y1(n,t,e,i,s){return t&&e?n/19e3:n/(i?520:s?960:3800)/(t?4:1)}function ml(n){return'<svg aria-hidden="true" width="48" height="44" viewBox="0 0 52 48" style="vertical-align:middle" fill="none" stroke="#122039" stroke-width="2.4" stroke-linejoin="round">'+n+"</svg>"}const S1=ml('<path d="M20 3h12M26 3v6M39 13l5-5" stroke="currentColor" stroke-width="4"/><circle cx="26" cy="27" r="19" fill="#ffb629"/><circle cx="26" cy="27" r="15" fill="white"/><path d="M26 15v12l9 5M14 27h3m18 0h3m-12 9v3" stroke-width="3"/>'),E1=["#ff553c","#48cffa","#ffc139"].map(n=>ml('<path fill="'+n+'" d="M4 34Q0 6 24 5Q42 4 46 26L49 39H16L5 34Z"/><path fill="#213354" d="M19 18L44 16L47 28H27Z"/><path d="M26 21l15-1M8 28l7 3" stroke="white"/><circle cx="17" cy="20" r="4" fill="silver"/>')).join(""),b1=ml('<path fill="#97dfff" d="M21 7h10l2 5 6-1 5 8-4 5 4 6-5 8-7-1-2 5h-9l-2-6-6 1-5-8 4-5-4-6 5-7 6 1Z"/><circle cx="26" cy="24" r="8" fill="#153252"/><path stroke="#ffb323" stroke-width="3" d="M3 21Q6 1 32 3L28 0M49 27Q44 47 20 45l5 2"/>');function w1(n,t){return ml((n?'<path fill="#52dcec" d="M17 25h28v14H17z"/><path d="M23 27v12m7-12v12m7-12v12"/><rect x="12" y="16" width="36" height="11" rx="4" fill="#ffbd45"/><circle cx="39" cy="8" r="5" fill="white"/>':t?'<path fill="#cee7fa" d="M9 35L29 16Q27 3 39 4L34 11L40 17L48 11Q49 24 36 23L16 43Z"/>':'<path d="M10 40L46 4M8 29l13 13M18 18l14 14"/><path fill="#75e8f5" d="M16 33L32 10L40 18L23 40Z"/>')+'<path fill="#ffcb91" d="M4 43V26Q4 21 9 23V12Q12 8 15 12V25L24 23Q30 24 28 31L24 43Z"/>')}const of="180",T1=0,Md=1,A1=2,j0=1,K0=2,Xi=3,Es=0,Un=1,Xn=2,_s=0,$r=1,Oc=2,yd=3,Sd=4,R1=5,Xs=100,C1=101,P1=102,L1=103,D1=104,I1=200,U1=201,N1=202,F1=203,Jh=204,Qh=205,O1=206,z1=207,B1=208,k1=209,H1=210,V1=211,G1=212,W1=213,X1=214,tu=0,eu=1,nu=2,ro=3,iu=4,su=5,ru=6,ou=7,J0=0,q1=1,Y1=2,xs=0,Z1=1,$1=2,j1=3,K1=4,J1=5,Q1=6,tg=7,Q0=300,oo=301,ao=302,zc=303,au=304,gl=306,ha=1e3,Zs=1001,cu=1002,Yn=1003,eg=1004,Wa=1005,di=1006,$l=1007,$s=1008,ng=1008,Pi=1009,tp=1010,ep=1011,ua=1012,af=1013,ir=1014,Ti=1015,Da=1016,cf=1017,lf=1018,fa=1020,np=35902,ip=35899,sp=1021,rp=1022,pi=1023,da=1026,pa=1027,_l=1028,hf=1029,op=1030,uf=1031,ff=1033,Tc=33776,Ac=33777,Rc=33778,Cc=33779,lu=35840,hu=35841,uu=35842,fu=35843,du=36196,pu=37492,mu=37496,gu=37808,_u=37809,xu=37810,vu=37811,Mu=37812,yu=37813,Su=37814,Eu=37815,bu=37816,wu=37817,Tu=37818,Au=37819,Ru=37820,Cu=37821,Pu=36492,Lu=36494,Du=36495,Iu=36283,Uu=36284,Nu=36285,Fu=36286,ig=3200,sg=3201,ap=0,rg=1,ps="",hn="srgb",co="srgb-linear",Bc="linear",Ce="srgb",vr=7680,Ed=519,og=512,ag=513,cg=514,cp=515,lg=516,hg=517,ug=518,fg=519,Ou=35044,df=35048,bd="300 es",Ai=2e3,kc=2001;class vo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wd=1234567;const Ko=Math.PI/180,ma=180/Math.PI;function Ci(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function pf(n,t){return(n%t+t)%t}function dg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function pg(n,t,e){return n!==t?(e-n)/(t-n):0}function Jo(n,t,e){return(1-e)*n+e*t}function mg(n,t,e,i){return Jo(n,t,1-Math.exp(-e*i))}function gg(n,t=1){return t-Math.abs(pf(n,t*2)-t)}function _g(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function xg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function vg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Mg(n,t){return n+Math.random()*(t-n)}function yg(n){return n*(.5-Math.random())}function Sg(n){n!==void 0&&(wd=n);let t=wd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Eg(n){return n*Ko}function bg(n){return n*ma}function wg(n){return(n&n-1)===0&&n!==0}function Tg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ag(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Rg(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*x,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*x,a*l);break;case"ZYZ":n.set(c*x,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ui(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ee(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Be={DEG2RAD:Ko,RAD2DEG:ma,generateUUID:Ci,clamp:ae,euclideanModulo:pf,mapLinear:dg,inverseLerp:pg,lerp:Jo,damp:mg,pingpong:gg,smoothstep:_g,smootherstep:xg,randInt:vg,randFloat:Mg,randFloatSpread:yg,seededRandom:Sg,degToRad:Eg,radToDeg:bg,isPowerOfTwo:wg,ceilPowerOfTwo:Tg,floorPowerOfTwo:Ag,setQuaternionFromProperEuler:Rg,normalize:Ee,denormalize:ui};class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Mo{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const f=r[o+0],d=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=x,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==x){let p=1-a;const m=c*f+l*d+h*x+u*_,E=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const y=Math.sqrt(v),T=Math.atan2(y,m*E);p=Math.sin(p*T)/y,a=Math.sin(a*T)/y}const g=a*E;if(c=c*p+f*g,l=l*p+d*g,h=h*p+x*g,u=u*p+_*g,p===1-a){const y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+h*u+c*d-l*f,t[e+1]=c*x+h*f+l*u-a*d,t[e+2]=l*x+h*d+a*f-c*u,t[e+3]=h*x-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u-f*d*x;break;case"YXZ":this._x=f*h*u+l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u+f*d*x;break;case"ZXY":this._x=f*h*u-l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u-f*d*x;break;case"ZYX":this._x=f*h*u-l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u+f*d*x;break;case"YZX":this._x=f*h*u+l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u-f*d*x;break;case"XZY":this._x=f*h*u-l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Td.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Td.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return jl.copy(this).projectOnVector(t),this.sub(jl)}reflect(t){return this.sub(jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jl=new D,Td=new Mo;class ie{constructor(t,e,i,s,r,o,a,c,l){ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],x=i[8],_=s[0],p=s[3],m=s[6],E=s[1],v=s[4],g=s[7],y=s[2],T=s[5],A=s[8];return r[0]=o*_+a*E+c*y,r[3]=o*p+a*v+c*T,r[6]=o*m+a*g+c*A,r[1]=l*_+h*E+u*y,r[4]=l*p+h*v+u*T,r[7]=l*m+h*g+u*A,r[2]=f*_+d*E+x*y,r[5]=f*p+d*v+x*T,r[8]=f*m+d*g+x*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,x=e*u+i*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/x;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Kl.makeScale(t,e)),this}rotate(t){return this.premultiply(Kl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Kl=new ie;function lp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ga(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cg(){const n=ga("canvas");return n.style.display="block",n}const Ad={};function _a(n){n in Ad||(Ad[n]=!0,console.warn(n))}function Pg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Rd=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cd=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lg(){const n={enabled:!0,workingColorSpace:co,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ce&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ce&&(s.r=jr(s.r),s.g=jr(s.g),s.b=jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?Bc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return _a("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return _a("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[co]:{primaries:t,whitePoint:i,transfer:Bc,toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:i,transfer:Ce,toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),n}const ge=Lg();function Ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function jr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Mr;class Dg{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Mr===void 0&&(Mr=ga("canvas")),Mr.width=t.width,Mr.height=t.height;const s=Mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Mr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ga("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ji(e[i]/255)*255):e[i]=Ji(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ig=0;class mf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jl(s[o].image)):r.push(Jl(s[o]))}else r=Jl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Jl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ug=0;const Ql=new D;class fn extends vo{constructor(t=fn.DEFAULT_IMAGE,e=fn.DEFAULT_MAPPING,i=Zs,s=Zs,r=di,o=$s,a=pi,c=Pi,l=fn.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Ci(),this.name="",this.source=new mf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Q0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ha:t.x=t.x-Math.floor(t.x);break;case Zs:t.x=t.x<0?0:1;break;case cu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ha:t.y=t.y-Math.floor(t.y);break;case Zs:t.y=t.y<0?0:1;break;case cu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Q0;fn.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,i=0,s=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],x=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(x+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,g=(d+1)/2,y=(m+1)/2,T=(h+f)/4,A=(u+_)/4,R=(x+p)/4;return v>g&&v>y?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=A/i):g>y?g<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),i=T/s,r=R/s):y<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),i=A/r,s=R/r),this.set(i,s,r,e),this}let E=Math.sqrt((p-x)*(p-x)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(p-x)/E,this.y=(u-_)/E,this.z=(f-h)/E,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ng extends vo{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new fn(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new mf(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bs extends Ng{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class hp extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fg extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ls{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xa.copy(i.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Po),qa.subVectors(this.max,Po),yr.subVectors(t.a,Po),Sr.subVectors(t.b,Po),Er.subVectors(t.c,Po),os.subVectors(Sr,yr),as.subVectors(Er,Sr),Os.subVectors(yr,Er);let e=[0,-os.z,os.y,0,-as.z,as.y,0,-Os.z,Os.y,os.z,0,-os.x,as.z,0,-as.x,Os.z,0,-Os.x,-os.y,os.x,0,-as.y,as.x,0,-Os.y,Os.x,0];return!th(e,yr,Sr,Er,qa)||(e=[1,0,0,0,1,0,0,0,1],!th(e,yr,Sr,Er,qa))?!1:(Ya.crossVectors(os,as),e=[Ya.x,Ya.y,Ya.z],th(e,yr,Sr,Er,qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ki=[new D,new D,new D,new D,new D,new D,new D,new D],ci=new D,Xa=new Ls,yr=new D,Sr=new D,Er=new D,os=new D,as=new D,Os=new D,Po=new D,qa=new D,Ya=new D,zs=new D;function th(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){zs.fromArray(n,r);const a=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),c=t.dot(zs),l=e.dot(zs),h=i.dot(zs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Og=new Ls,Lo=new D,eh=new D;class yo{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Og.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lo.subVectors(t,this.center);const e=Lo.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Lo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lo.copy(t.center).add(eh)),this.expandByPoint(Lo.copy(t.center).sub(eh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Hi=new D,nh=new D,Za=new D,cs=new D,ih=new D,$a=new D,sh=new D;class gf{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){nh.copy(t).add(e).multiplyScalar(.5),Za.copy(e).sub(t).normalize(),cs.copy(this.origin).sub(nh);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Za),a=cs.dot(this.direction),c=-cs.dot(Za),l=cs.lengthSq(),h=Math.abs(1-o*o);let u,f,d,x;if(h>0)if(u=o*c-a,f=o*a-c,x=r*h,u>=0)if(f>=-x)if(f<=x){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-x?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=x?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nh).addScaledVector(Za,f),d}intersectSphere(t,e){Hi.subVectors(t.center,this.origin);const i=Hi.dot(this.direction),s=Hi.dot(Hi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,i,s,r){ih.subVectors(e,t),$a.subVectors(i,t),sh.crossVectors(ih,$a);let o=this.direction.dot(sh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;cs.subVectors(this.origin,t);const c=a*this.direction.dot($a.crossVectors(cs,$a));if(c<0)return null;const l=a*this.direction.dot(ih.cross(cs));if(l<0||c+l>o)return null;const h=-a*cs.dot(sh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,i,s,r,o,a,c,l,h,u,f,d,x,_,p){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,d,x,_,p)}set(t,e,i,s,r,o,a,c,l,h,u,f,d,x,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=x,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/br.setFromMatrixColumn(t,0).length(),r=1/br.setFromMatrixColumn(t,1).length(),o=1/br.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,x=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+x*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,x=l*h,_=l*u;e[0]=f+_*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-x,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,x=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,x=a*h,_=a*u;e[0]=c*h,e[4]=x*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,x=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=x*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+x,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*c,d=o*l,x=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-x,e[2]=x*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zg,t,Bg)}lookAt(t,e,i){const s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),ls.crossVectors(i,kn),ls.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),ls.crossVectors(i,kn)),ls.normalize(),ja.crossVectors(kn,ls),s[0]=ls.x,s[4]=ja.x,s[8]=kn.x,s[1]=ls.y,s[5]=ja.y,s[9]=kn.y,s[2]=ls.z,s[6]=ja.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],x=i[2],_=i[6],p=i[10],m=i[14],E=i[3],v=i[7],g=i[11],y=i[15],T=s[0],A=s[4],R=s[8],M=s[12],S=s[1],P=s[5],F=s[9],V=s[13],k=s[2],H=s[6],X=s[10],j=s[14],q=s[3],ut=s[7],Mt=s[11],Rt=s[15];return r[0]=o*T+a*S+c*k+l*q,r[4]=o*A+a*P+c*H+l*ut,r[8]=o*R+a*F+c*X+l*Mt,r[12]=o*M+a*V+c*j+l*Rt,r[1]=h*T+u*S+f*k+d*q,r[5]=h*A+u*P+f*H+d*ut,r[9]=h*R+u*F+f*X+d*Mt,r[13]=h*M+u*V+f*j+d*Rt,r[2]=x*T+_*S+p*k+m*q,r[6]=x*A+_*P+p*H+m*ut,r[10]=x*R+_*F+p*X+m*Mt,r[14]=x*M+_*V+p*j+m*Rt,r[3]=E*T+v*S+g*k+y*q,r[7]=E*A+v*P+g*H+y*ut,r[11]=E*R+v*F+g*X+y*Mt,r[15]=E*M+v*V+g*j+y*Rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],x=t[3],_=t[7],p=t[11],m=t[15];return x*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+_*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+p*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+m*(-s*a*h-e*c*u+e*a*f+s*o*u-i*o*f+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],x=t[12],_=t[13],p=t[14],m=t[15],E=u*p*l-_*f*l+_*c*d-a*p*d-u*c*m+a*f*m,v=x*f*l-h*p*l-x*c*d+o*p*d+h*c*m-o*f*m,g=h*_*l-x*u*l+x*a*d-o*_*d-h*a*m+o*u*m,y=x*u*c-h*_*c-x*a*f+o*_*f+h*a*p-o*u*p,T=e*E+i*v+s*g+r*y;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=E*A,t[1]=(_*f*r-u*p*r-_*s*d+i*p*d+u*s*m-i*f*m)*A,t[2]=(a*p*r-_*c*r+_*s*l-i*p*l-a*s*m+i*c*m)*A,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*A,t[4]=v*A,t[5]=(h*p*r-x*f*r+x*s*d-e*p*d-h*s*m+e*f*m)*A,t[6]=(x*c*r-o*p*r-x*s*l+e*p*l+o*s*m-e*c*m)*A,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*A,t[8]=g*A,t[9]=(x*u*r-h*_*r-x*i*d+e*_*d+h*i*m-e*u*m)*A,t[10]=(o*_*r-x*a*r+x*i*l-e*_*l-o*i*m+e*a*m)*A,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*d-e*a*d)*A,t[12]=y*A,t[13]=(h*_*s-x*u*s+x*i*f-e*_*f-h*i*p+e*u*p)*A,t[14]=(x*a*s-o*_*s-x*i*c+e*_*c+o*i*p-e*a*p)*A,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*f+e*a*f)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,x=r*u,_=o*h,p=o*u,m=a*u,E=c*l,v=c*h,g=c*u,y=i.x,T=i.y,A=i.z;return s[0]=(1-(_+m))*y,s[1]=(d+g)*y,s[2]=(x-v)*y,s[3]=0,s[4]=(d-g)*T,s[5]=(1-(f+m))*T,s[6]=(p+E)*T,s[7]=0,s[8]=(x+v)*A,s[9]=(p-E)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=br.set(s[0],s[1],s[2]).length();const o=br.set(s[4],s[5],s[6]).length(),a=br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],li.copy(this);const l=1/r,h=1/o,u=1/a;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,e.setFromRotationMatrix(li),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ai,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s);let x,_;if(c)x=r/(o-r),_=o*r/(o-r);else if(a===Ai)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===kc)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ai,c=!1){const l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s);let x,_;if(c)x=1/(o-r),_=o/(o-r);else if(a===Ai)x=-2/(o-r),_=-(o+r)/(o-r);else if(a===kc)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const br=new D,li=new fe,zg=new D(0,0,0),Bg=new D(1,1,1),ls=new D,ja=new D,kn=new D,Pd=new fe,Ld=new Mo;class Li{constructor(t=0,e=0,i=0,s=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ld.setFromEuler(this),this.setFromQuaternion(Ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class _f{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let kg=0;const Dd=new D,wr=new Mo,Vi=new fe,Ka=new D,Do=new D,Hg=new D,Vg=new Mo,Id=new D(1,0,0),Ud=new D(0,1,0),Nd=new D(0,0,1),Fd={type:"added"},Gg={type:"removed"},Tr={type:"childadded",child:null},rh={type:"childremoved",child:null};class Ye extends vo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ye.DEFAULT_UP.clone();const t=new D,e=new Li,i=new Mo,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new ie}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _f,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.multiply(wr),this}rotateOnWorldAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.premultiply(wr),this}rotateX(t){return this.rotateOnAxis(Id,t)}rotateY(t){return this.rotateOnAxis(Ud,t)}rotateZ(t){return this.rotateOnAxis(Nd,t)}translateOnAxis(t,e){return Dd.copy(t).applyQuaternion(this.quaternion),this.position.add(Dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Id,t)}translateY(t){return this.translateOnAxis(Ud,t)}translateZ(t){return this.translateOnAxis(Nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ka.copy(t):Ka.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Do,Ka,this.up):Vi.lookAt(Ka,Do,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(Vi),this.quaternion.premultiply(wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fd),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gg),rh.child=t,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fd),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,t,Hg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,Vg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ye.DEFAULT_UP=new D(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hi=new D,Gi=new D,oh=new D,Wi=new D,Ar=new D,Rr=new D,Od=new D,ah=new D,ch=new D,lh=new D,hh=new we,uh=new we,fh=new we;class ti{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),hi.subVectors(t,e),s.cross(hi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){hi.subVectors(s,e),Gi.subVectors(i,e),oh.subVectors(t,e);const o=hi.dot(hi),a=hi.dot(Gi),c=hi.dot(oh),l=Gi.dot(Gi),h=Gi.dot(oh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,x=(o*h-a*c)*f;return r.set(1-d-x,x,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wi.x),c.addScaledVector(o,Wi.y),c.addScaledVector(a,Wi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return hh.setScalar(0),uh.setScalar(0),fh.setScalar(0),hh.fromBufferAttribute(t,e),uh.fromBufferAttribute(t,i),fh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hh,r.x),o.addScaledVector(uh,r.y),o.addScaledVector(fh,r.z),o}static isFrontFacing(t,e,i,s){return hi.subVectors(i,e),Gi.subVectors(t,e),hi.cross(Gi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),hi.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ti.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ti.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return ti.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return ti.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ti.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Ar.subVectors(s,i),Rr.subVectors(r,i),ah.subVectors(t,i);const c=Ar.dot(ah),l=Rr.dot(ah);if(c<=0&&l<=0)return e.copy(i);ch.subVectors(t,s);const h=Ar.dot(ch),u=Rr.dot(ch);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Ar,o);lh.subVectors(t,r);const d=Ar.dot(lh),x=Rr.dot(lh);if(x>=0&&d<=x)return e.copy(r);const _=d*l-c*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(Rr,a);const p=h*x-d*u;if(p<=0&&u-h>=0&&d-x>=0)return Od.subVectors(r,s),a=(u-h)/(u-h+(d-x)),e.copy(s).addScaledVector(Od,a);const m=1/(p+_+f);return o=_*m,a=f*m,e.copy(i).addScaledVector(Ar,o).addScaledVector(Rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function dh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Zt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ge.workingColorSpace){if(t=pf(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=dh(o,r,t+1/3),this.g=dh(o,r,t),this.b=dh(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=hn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){const i=up[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=jr(t.r),this.g=jr(t.g),this.b=jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return ge.workingToColorSpace(mn.copy(this),t),Math.round(ae(mn.r*255,0,255))*65536+Math.round(ae(mn.g*255,0,255))*256+Math.round(ae(mn.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(mn.copy(this),e);const i=mn.r,s=mn.g,r=mn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=hn){ge.workingToColorSpace(mn.copy(this),t);const e=mn.r,i=mn.g,s=mn.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(hs),this.setHSL(hs.h+t,hs.s+e,hs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(hs),t.getHSL(Ja);const i=Jo(hs.h,Ja.h,e),s=Jo(hs.s,Ja.s,e),r=Jo(hs.l,Ja.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new Zt;Zt.NAMES=up;let Wg=0;class fr extends vo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=$r,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jh,this.blendDst=Qh,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$r&&(i.blending=this.blending),this.side!==Es&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jh&&(i.blendSrc=this.blendSrc),this.blendDst!==Qh&&(i.blendDst=this.blendDst),this.blendEquation!==Xs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ro&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ed&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Sn extends fr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=J0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ke=new D,Qa=new ot;let Xg=0;class Rn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ou,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ou&&(t.usage=this.usage),t}}class fp extends Rn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class dp extends Rn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class xe extends Rn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let qg=0;const Kn=new fe,ph=new Ye,Cr=new D,Hn=new Ls,Io=new Ls,sn=new D;class Qe extends vo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lp(t)?dp:fp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,i){return Kn.makeTranslation(t,e,i),this.applyMatrix4(Kn),this}scale(t,e,i){return Kn.makeScale(t,e,i),this.applyMatrix4(Kn),this}lookAt(t){return ph.lookAt(t),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ls);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Io.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Hn.min,Io.min),Hn.expandByPoint(sn),sn.addVectors(Hn.max,Io.max),Hn.expandByPoint(sn)):(Hn.expandByPoint(Io.min),Hn.expandByPoint(Io.max))}Hn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)sn.fromBufferAttribute(a,l),c&&(Cr.fromBufferAttribute(t,l),sn.add(Cr)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new D,c[R]=new D;const l=new D,h=new D,u=new D,f=new ot,d=new ot,x=new ot,_=new D,p=new D;function m(R,M,S){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,M),x.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(f),x.sub(f);const P=1/(d.x*x.y-x.x*d.y);isFinite(P)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(P),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(P),a[R].add(_),a[M].add(_),a[S].add(_),c[R].add(p),c[M].add(p),c[S].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let R=0,M=E.length;R<M;++R){const S=E[R],P=S.start,F=S.count;for(let V=P,k=P+F;V<k;V+=3)m(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const v=new D,g=new D,y=new D,T=new D;function A(R){y.fromBufferAttribute(s,R),T.copy(y);const M=a[R];v.copy(M),v.sub(y.multiplyScalar(y.dot(M))).normalize(),g.crossVectors(T,M);const P=g.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,P)}for(let R=0,M=E.length;R<M;++R){const S=E[R],P=S.start,F=S.count;for(let V=P,k=P+F;V<k;V+=3)A(t.getX(V+0)),A(t.getX(V+1)),A(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Rn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const x=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,x=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let m=0;m<h;m++)f[x++]=l[d++]}return new Rn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Qe,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zd=new fe,Bs=new gf,tc=new yo,Bd=new D,ec=new D,nc=new D,ic=new D,mh=new D,sc=new D,kd=new D,rc=new D;class pe extends Ye{constructor(t=new Qe,e=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){sc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(mh.fromBufferAttribute(u,t),o?sc.addScaledVector(mh,h):sc.addScaledVector(mh.sub(e),h))}e.add(sc)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(tc.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(tc,Bd)===null||Bs.origin.distanceToSquared(Bd)>(t.far-t.near)**2))&&(zd.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(zd),!(i.boundingBox!==null&&Bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=f.length;x<_;x++){const p=f[x],m=o[p.materialIndex],E=Math.max(p.start,d.start),v=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let g=E,y=v;g<y;g+=3){const T=a.getX(g),A=a.getX(g+1),R=a.getX(g+2);s=oc(this,m,t,i,l,h,u,T,A,R),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const x=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=x,m=_;p<m;p+=3){const E=a.getX(p),v=a.getX(p+1),g=a.getX(p+2);s=oc(this,o,t,i,l,h,u,E,v,g),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=f.length;x<_;x++){const p=f[x],m=o[p.materialIndex],E=Math.max(p.start,d.start),v=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let g=E,y=v;g<y;g+=3){const T=g,A=g+1,R=g+2;s=oc(this,m,t,i,l,h,u,T,A,R),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const x=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let p=x,m=_;p<m;p+=3){const E=p,v=p+1,g=p+2;s=oc(this,o,t,i,l,h,u,E,v,g),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Yg(n,t,e,i,s,r,o,a){let c;if(t.side===Un?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Es,a),c===null)return null;rc.copy(a),rc.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(rc);return l<e.near||l>e.far?null:{distance:l,point:rc.clone(),object:n}}function oc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,ec),n.getVertexPosition(c,nc),n.getVertexPosition(l,ic);const h=Yg(n,t,e,i,ec,nc,ic,kd);if(h){const u=new D;ti.getBarycoord(kd,ec,nc,ic,u),s&&(h.uv=ti.getInterpolatedAttribute(s,a,c,l,u,new ot)),r&&(h.uv1=ti.getInterpolatedAttribute(r,a,c,l,u,new ot)),o&&(h.normal=ti.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new D,materialIndex:0};ti.getNormal(ec,nc,ic,f.normal),h.face=f,h.barycoord=u}return h}class Ds extends Qe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function x(_,p,m,E,v,g,y,T,A,R,M){const S=g/A,P=y/R,F=g/2,V=y/2,k=T/2,H=A+1,X=R+1;let j=0,q=0;const ut=new D;for(let Mt=0;Mt<X;Mt++){const Rt=Mt*P-V;for(let ee=0;ee<H;ee++){const ue=ee*S-F;ut[_]=ue*E,ut[p]=Rt*v,ut[m]=k,l.push(ut.x,ut.y,ut.z),ut[_]=0,ut[p]=0,ut[m]=T>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(ee/A),u.push(1-Mt/R),j+=1}}for(let Mt=0;Mt<R;Mt++)for(let Rt=0;Rt<A;Rt++){const ee=f+Rt+H*Mt,ue=f+Rt+H*(Mt+1),Se=f+(Rt+1)+H*(Mt+1),de=f+(Rt+1)+H*Mt;c.push(ee,ue,de),c.push(ue,Se,de),q+=6}a.addGroup(d,q,M),d+=q,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ds(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function lo(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function wn(n){const t={};for(let e=0;e<n.length;e++){const i=lo(n[e]);for(const s in i)t[s]=i[s]}return t}function Zg(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function pp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}const $g={clone:lo,merge:wn};var jg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class es extends fr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jg,this.fragmentShader=Kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lo(t.uniforms),this.uniformsGroups=Zg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class mp extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const us=new D,Hd=new ot,Vd=new ot;class Ln extends mp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ma*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,Hd,Vd),e.subVectors(Vd,Hd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ko*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Pr=-90,Lr=1;class Jg extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ln(Pr,Lr,t,e);s.layers=this.layers,this.add(s);const r=new Ln(Pr,Lr,t,e);r.layers=this.layers,this.add(r);const o=new Ln(Pr,Lr,t,e);o.layers=this.layers,this.add(o);const a=new Ln(Pr,Lr,t,e);a.layers=this.layers,this.add(a);const c=new Ln(Pr,Lr,t,e);c.layers=this.layers,this.add(c);const l=new Ln(Pr,Lr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===kc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class gp extends fn{constructor(t=[],e=oo,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qg extends bs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new gp(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ds(5,5,5),r=new es({name:"CubemapFromEquirect",uniforms:lo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:_s});r.uniforms.tEquirect.value=e;const o=new pe(s,r),a=e.minFilter;return e.minFilter===$s&&(e.minFilter=di),new Jg(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class re extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const t2={type:"move"};class gh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,i),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,x=.005;l.inputState.pinching&&f>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(t2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class xf{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new xf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ia extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class e2{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ou,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const bn=new D;class Hc{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ui(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Hc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class _p extends fr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Dr;const Uo=new D,Ir=new D,Ur=new D,Nr=new ot,No=new ot,xp=new fe,ac=new D,Fo=new D,cc=new D,Gd=new ot,_h=new ot,Wd=new ot;class n2 extends Ye{constructor(t=new _p){if(super(),this.isSprite=!0,this.type="Sprite",Dr===void 0){Dr=new Qe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new e2(e,5);Dr.setIndex([0,1,2,0,2,3]),Dr.setAttribute("position",new Hc(i,3,0,!1)),Dr.setAttribute("uv",new Hc(i,2,3,!1))}this.geometry=Dr,this.material=t,this.center=new ot(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ir.setFromMatrixScale(this.matrixWorld),xp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ur.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ir.multiplyScalar(-Ur.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;lc(ac.set(-.5,-.5,0),Ur,o,Ir,s,r),lc(Fo.set(.5,-.5,0),Ur,o,Ir,s,r),lc(cc.set(.5,.5,0),Ur,o,Ir,s,r),Gd.set(0,0),_h.set(1,0),Wd.set(1,1);let a=t.ray.intersectTriangle(ac,Fo,cc,!1,Uo);if(a===null&&(lc(Fo.set(-.5,.5,0),Ur,o,Ir,s,r),_h.set(0,1),a=t.ray.intersectTriangle(ac,cc,Fo,!1,Uo),a===null))return;const c=t.ray.origin.distanceTo(Uo);c<t.near||c>t.far||e.push({distance:c,point:Uo.clone(),uv:ti.getInterpolation(Uo,ac,Fo,cc,Gd,_h,Wd,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function lc(n,t,e,i,s,r){Nr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(No.x=r*Nr.x-s*Nr.y,No.y=s*Nr.x+r*Nr.y):No.copy(Nr),n.copy(t),n.x+=No.x,n.y+=No.y,n.applyMatrix4(xp)}class vp extends fn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Yn,h=Yn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xd extends Rn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Fr=new fe,qd=new fe,hc=[],Yd=new Ls,i2=new fe,Oo=new pe,zo=new yo;class Di extends pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xd(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,i2)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ls),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fr),Yd.copy(t.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Yd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fr),zo.copy(t.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(zo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(i),t.ray.intersectsSphere(zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),qd.multiplyMatrices(i,Fr),Oo.matrixWorld=qd,Oo.raycast(t,hc);for(let o=0,a=hc.length;o<a;o++){const c=hc[o];c.instanceId=r,c.object=this,e.push(c)}hc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new vp(new Float32Array(s*this.count),s,this.count,_l,Ti));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const xh=new D,s2=new D,r2=new ie;class Gs{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=xh.subVectors(i,e).cross(s2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(xh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||r2.getNormalMatrix(t),s=this.coplanarPoint(xh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ks=new yo,o2=new ot(.5,.5),uc=new D;class xl{constructor(t=new Gs,e=new Gs,i=new Gs,s=new Gs,r=new Gs,o=new Gs){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ai,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],x=r[8],_=r[9],p=r[10],m=r[11],E=r[12],v=r[13],g=r[14],y=r[15];if(s[0].setComponents(l-o,d-h,m-x,y-E).normalize(),s[1].setComponents(l+o,d+h,m+x,y+E).normalize(),s[2].setComponents(l+a,d+u,m+_,y+v).normalize(),s[3].setComponents(l-a,d-u,m-_,y-v).normalize(),i)s[4].setComponents(c,f,p,g).normalize(),s[5].setComponents(l-c,d-f,m-p,y-g).normalize();else if(s[4].setComponents(l-c,d-f,m-p,y-g).normalize(),e===Ai)s[5].setComponents(l+c,d+f,m+p,y+g).normalize();else if(e===kc)s[5].setComponents(c,f,p,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);const e=o2.distanceTo(t.center);return ks.radius=.7071067811865476+e,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(uc.x=s.normal.x>0?t.max.x:t.min.x,uc.y=s.normal.y>0?t.max.y:t.min.y,uc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(uc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Mp extends fr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Zd=new fe,zu=new gf,fc=new yo,dc=new D;class a2 extends Ye{constructor(t=new Qe,e=new Mp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fc.copy(i.boundingSphere),fc.applyMatrix4(s),fc.radius+=r,t.ray.intersectsSphere(fc)===!1)return;Zd.copy(s).invert(),zu.copy(t.ray).applyMatrix4(Zd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let x=f,_=d;x<_;x++){const p=l.getX(x);dc.fromBufferAttribute(u,p),$d(dc,p,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let x=f,_=d;x<_;x++)dc.fromBufferAttribute(u,x),$d(dc,x,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function $d(n,t,e,i,s,r,o){const a=zu.distanceSqToPoint(n);if(a<e){const c=new D;zu.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class dr extends fn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yp extends fn{constructor(t,e,i=ir,s,r,o,a=Yn,c=Yn,l,h=da,u=1){if(h!==da&&h!==pa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mf(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Sp extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class vf extends Qe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new D,h=new ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(a,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vf(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Fn extends Qe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let x=0;const _=[],p=i/2;let m=0;E(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(d,2));function E(){const g=new D,y=new D;let T=0;const A=(e-t)/i;for(let R=0;R<=r;R++){const M=[],S=R/r,P=S*(e-t)+t;for(let F=0;F<=s;F++){const V=F/s,k=V*c+a,H=Math.sin(k),X=Math.cos(k);y.x=P*H,y.y=-S*i+p,y.z=P*X,u.push(y.x,y.y,y.z),g.set(H,A,X).normalize(),f.push(g.x,g.y,g.z),d.push(V,1-S),M.push(x++)}_.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){const S=_[M][R],P=_[M+1][R],F=_[M+1][R+1],V=_[M][R+1];(t>0||M!==0)&&(h.push(S,P,V),T+=3),(e>0||M!==r-1)&&(h.push(P,F,V),T+=3)}l.addGroup(m,T,0),m+=T}function v(g){const y=x,T=new ot,A=new D;let R=0;const M=g===!0?t:e,S=g===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,p*S,0),f.push(0,S,0),d.push(.5,.5),x++;const P=x;for(let F=0;F<=s;F++){const k=F/s*c+a,H=Math.cos(k),X=Math.sin(k);A.x=M*X,A.y=p*S,A.z=M*H,u.push(A.x,A.y,A.z),f.push(0,S,0),T.x=H*.5+.5,T.y=X*.5*S+.5,d.push(T.x,T.y),x++}for(let F=0;F<s;F++){const V=y+F,k=P+F;g===!0?h.push(k,k+1,V):h.push(k+1,k,V),R+=3}l.addGroup(m,R,g===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zn extends Fn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Zn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vl extends Qe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const v=new D,g=new D,y=new D;for(let T=0;T<e.length;T+=3)d(e[T+0],v),d(e[T+1],g),d(e[T+2],y),c(v,g,y,E)}function c(E,v,g,y){const T=y+1,A=[];for(let R=0;R<=T;R++){A[R]=[];const M=E.clone().lerp(g,R/T),S=v.clone().lerp(g,R/T),P=T-R;for(let F=0;F<=P;F++)F===0&&R===T?A[R][F]=M:A[R][F]=M.clone().lerp(S,F/P)}for(let R=0;R<T;R++)for(let M=0;M<2*(T-R)-1;M++){const S=Math.floor(M/2);M%2===0?(f(A[R][S+1]),f(A[R+1][S]),f(A[R][S])):(f(A[R][S+1]),f(A[R+1][S+1]),f(A[R+1][S]))}}function l(E){const v=new D;for(let g=0;g<r.length;g+=3)v.x=r[g+0],v.y=r[g+1],v.z=r[g+2],v.normalize().multiplyScalar(E),r[g+0]=v.x,r[g+1]=v.y,r[g+2]=v.z}function h(){const E=new D;for(let v=0;v<r.length;v+=3){E.x=r[v+0],E.y=r[v+1],E.z=r[v+2];const g=p(E)/2/Math.PI+.5,y=m(E)/Math.PI+.5;o.push(g,1-y)}x(),u()}function u(){for(let E=0;E<o.length;E+=6){const v=o[E+0],g=o[E+2],y=o[E+4],T=Math.max(v,g,y),A=Math.min(v,g,y);T>.9&&A<.1&&(v<.2&&(o[E+0]+=1),g<.2&&(o[E+2]+=1),y<.2&&(o[E+4]+=1))}}function f(E){r.push(E.x,E.y,E.z)}function d(E,v){const g=E*3;v.x=t[g+0],v.y=t[g+1],v.z=t[g+2]}function x(){const E=new D,v=new D,g=new D,y=new D,T=new ot,A=new ot,R=new ot;for(let M=0,S=0;M<r.length;M+=9,S+=6){E.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),g.set(r[M+6],r[M+7],r[M+8]),T.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),y.copy(E).add(v).add(g).divideScalar(3);const P=p(y);_(T,S+0,E,P),_(A,S+2,v,P),_(R,S+4,g,P)}}function _(E,v,g,y){y<0&&E.x===1&&(o[v]=E.x-1),g.x===0&&g.z===0&&(o[v]=y/2/Math.PI+.5)}function p(E){return Math.atan2(E.z,-E.x)}function m(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vl(t.vertices,t.indices,t.radius,t.details)}}class Ua extends vl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ua(t.radius,t.detail)}}class Oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ot:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new D,s=[],r=[],o=[],a=new D,c=new fe;for(let d=0;d<=t;d++){const x=d/t;s[d]=this.getTangentAt(x,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(ae(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ae(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Mf extends Oi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ot){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class c2 extends Mf{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function yf(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const pc=new D,vh=new yf,Mh=new yf,yh=new yf;class Ml extends Oi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(pc.subVectors(s[0],s[1]).add(s[0]),l=pc);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(pc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pc),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),x<1e-4&&(x=_),p<1e-4&&(p=_),vh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,x,_,p),Mh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,x,_,p),yh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,x,_,p)}else this.curveType==="catmullrom"&&(vh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Mh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),yh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(vh.calc(c),Mh.calc(c),yh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jd(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function l2(n,t){const e=1-n;return e*e*t}function h2(n,t){return 2*(1-n)*n*t}function u2(n,t){return n*n*t}function Qo(n,t,e,i){return l2(n,t)+h2(n,e)+u2(n,i)}function f2(n,t){const e=1-n;return e*e*e*t}function d2(n,t){const e=1-n;return 3*e*e*n*t}function p2(n,t){return 3*(1-n)*n*n*t}function m2(n,t){return n*n*n*t}function ta(n,t,e,i,s){return f2(n,t)+d2(n,e)+p2(n,i)+m2(n,s)}class Sf extends Oi{constructor(t=new ot,e=new ot,i=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ot){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ta(t,s.x,r.x,o.x,a.x),ta(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class g2 extends Oi{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ta(t,s.x,r.x,o.x,a.x),ta(t,s.y,r.y,o.y,a.y),ta(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ep extends Oi{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _2 extends Oi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bp extends Oi{constructor(t=new ot,e=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ot){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Qo(t,s.x,r.x,o.x),Qo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wp extends Oi{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Qo(t,s.x,r.x,o.x),Qo(t,s.y,r.y,o.y),Qo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tp extends Oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(jd(a,c.x,l.x,h.x,u.x),jd(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ot().fromArray(s))}return this}}var Vc=Object.freeze({__proto__:null,ArcCurve:c2,CatmullRomCurve3:Ml,CubicBezierCurve:Sf,CubicBezierCurve3:g2,EllipseCurve:Mf,LineCurve:Ep,LineCurve3:_2,QuadraticBezierCurve:bp,QuadraticBezierCurve3:wp,SplineCurve:Tp});class x2 extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Vc[s.type]().fromJSON(s))}return this}}class Kd extends x2{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Ep(this.currentPoint.clone(),new ot(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new bp(this.currentPoint.clone(),new ot(t,e),new ot(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new Sf(this.currentPoint.clone(),new ot(t,e),new ot(i,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Tp(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){const l=new Mf(t,e,i,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ap extends Kd{constructor(t){super(t),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Kd().fromJSON(s))}return this}}function v2(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Rp(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=b2(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=n[f],x=n[f+1];d<a&&(a=d),x<c&&(c=x),d>h&&(h=d),x>u&&(u=x)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return xa(r,o,e,a,c,l,0),o}function Rp(n,t,e,i,s){let r;if(s===N2(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Jd(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Jd(o/i|0,n[o],n[o+1],r);return r&&ho(r,r.next)&&(Ma(r),r=r.next),r}function sr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ho(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Ma(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function xa(n,t,e,i,s,r,o){if(!n)return;!o&&r&&C2(n,i,s,r);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?y2(n,i,s,r):M2(n)){t.push(c.i,n.i,l.i),Ma(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=S2(sr(n),t),xa(n,t,e,i,s,r,2)):o===2&&E2(n,t,e,i,s,r):xa(sr(n),t,e,i,s,r,1);break}}}function M2(n){const t=n.prev,e=n,i=n.next;if(Ge(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=d&&qo(s,a,r,c,o,l,x.x,x.y)&&Ge(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function y2(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Ge(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),x=Math.min(h,u,f),_=Math.max(a,c,l),p=Math.max(h,u,f),m=Bu(d,x,t,e,i),E=Bu(_,p,t,e,i);let v=n.prevZ,g=n.nextZ;for(;v&&v.z>=m&&g&&g.z<=E;){if(v.x>=d&&v.x<=_&&v.y>=x&&v.y<=p&&v!==s&&v!==o&&qo(a,h,c,u,l,f,v.x,v.y)&&Ge(v.prev,v,v.next)>=0||(v=v.prevZ,g.x>=d&&g.x<=_&&g.y>=x&&g.y<=p&&g!==s&&g!==o&&qo(a,h,c,u,l,f,g.x,g.y)&&Ge(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=_&&v.y>=x&&v.y<=p&&v!==s&&v!==o&&qo(a,h,c,u,l,f,v.x,v.y)&&Ge(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;g&&g.z<=E;){if(g.x>=d&&g.x<=_&&g.y>=x&&g.y<=p&&g!==s&&g!==o&&qo(a,h,c,u,l,f,g.x,g.y)&&Ge(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function S2(n,t){let e=n;do{const i=e.prev,s=e.next.next;!ho(i,s)&&Pp(i,e,e.next,s)&&va(i,s)&&va(s,i)&&(t.push(i.i,e.i,s.i),Ma(e),Ma(e.next),e=n=s),e=e.next}while(e!==n);return sr(e)}function E2(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&D2(o,a)){let c=Lp(o,a);o=sr(o,o.next),c=sr(c,c.next),xa(o,t,e,i,s,r,0),xa(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function b2(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Rp(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(L2(l))}s.sort(w2);for(let r=0;r<s.length;r++)e=T2(s[r],e);return e}function w2(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function T2(n,t){const e=A2(n,t);if(!e)return t;const i=Lp(e,n);return sr(i,i.next),sr(e,e.next)}function A2(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(ho(n,e))return e;do{if(ho(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Cp(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){const u=Math.abs(s-e.y)/(i-e.x);va(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&R2(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function R2(n,t){return Ge(n.prev,n,t.prev)<0&&Ge(t.next,n,n.next)<0}function C2(n,t,e,i){let s=n;do s.z===0&&(s.z=Bu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,P2(s)}function P2(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Bu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function L2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Cp(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function qo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Cp(n,t,e,i,s,r,o,a)}function D2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!I2(n,t)&&(va(n,t)&&va(t,n)&&U2(n,t)&&(Ge(n.prev,n,t.prev)||Ge(n,t.prev,t))||ho(n,t)&&Ge(n.prev,n,n.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ho(n,t){return n.x===t.x&&n.y===t.y}function Pp(n,t,e,i){const s=gc(Ge(n,t,e)),r=gc(Ge(n,t,i)),o=gc(Ge(e,i,n)),a=gc(Ge(e,i,t));return!!(s!==r&&o!==a||s===0&&mc(n,e,t)||r===0&&mc(n,i,t)||o===0&&mc(e,n,i)||a===0&&mc(e,t,i))}function mc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function gc(n){return n>0?1:n<0?-1:0}function I2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Pp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function va(n,t){return Ge(n.prev,n,n.next)<0?Ge(n,t,n.next)>=0&&Ge(n,n.prev,t)>=0:Ge(n,t,n.prev)<0||Ge(n,n.next,t)<0}function U2(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Lp(n,t){const e=ku(n.i,n.x,n.y),i=ku(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Jd(n,t,e,i){const s=ku(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ma(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ku(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function N2(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class F2{static triangulate(t,e,i=2){return v2(t,e,i)}}class Xr{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Xr.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Qd(t),t0(i,t);let o=t.length;e.forEach(Qd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,t0(i,e[c]);const a=F2.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Qd(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function t0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Ef extends Qe{constructor(t=new Ap([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new xe(s,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:O2;let v,g=!1,y,T,A,R;m&&(v=m.getSpacedPoints(h),g=!0,f=!1,y=m.computeFrenetFrames(h,!1),T=new D,A=new D,R=new D),f||(p=0,d=0,x=0,_=0);const M=a.extractPoints(l);let S=M.shape;const P=M.holes;if(!Xr.isClockWise(S)){S=S.reverse();for(let it=0,tt=P.length;it<tt;it++){const Q=P[it];Xr.isClockWise(Q)&&(P[it]=Q.reverse())}}function V(it){const Q=10000000000000001e-36;let J=it[0];for(let pt=1;pt<=it.length;pt++){const at=pt%it.length,mt=it[at],Qt=mt.x-J.x,Jt=mt.y-J.y,C=Qt*Qt+Jt*Jt,b=Math.max(Math.abs(mt.x),Math.abs(mt.y),Math.abs(J.x),Math.abs(J.y)),B=Q*b*b;if(C<=B){it.splice(at,1),pt--;continue}J=mt}}V(S),P.forEach(V);const k=P.length,H=S;for(let it=0;it<k;it++){const tt=P[it];S=S.concat(tt)}function X(it,tt,Q){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(tt,Q)}const j=S.length;function q(it,tt,Q){let J,pt,at;const mt=it.x-tt.x,Qt=it.y-tt.y,Jt=Q.x-it.x,C=Q.y-it.y,b=mt*mt+Qt*Qt,B=mt*C-Qt*Jt;if(Math.abs(B)>Number.EPSILON){const Y=Math.sqrt(b),nt=Math.sqrt(Jt*Jt+C*C),Z=tt.x-Qt/Y,zt=tt.y+mt/Y,dt=Q.x-C/nt,Nt=Q.y+Jt/nt,Ft=((dt-Z)*C-(Nt-zt)*Jt)/(mt*C-Qt*Jt);J=Z+mt*Ft-it.x,pt=zt+Qt*Ft-it.y;const ct=J*J+pt*pt;if(ct<=2)return new ot(J,pt);at=Math.sqrt(ct/2)}else{let Y=!1;mt>Number.EPSILON?Jt>Number.EPSILON&&(Y=!0):mt<-Number.EPSILON?Jt<-Number.EPSILON&&(Y=!0):Math.sign(Qt)===Math.sign(C)&&(Y=!0),Y?(J=-Qt,pt=mt,at=Math.sqrt(b)):(J=mt,pt=Qt,at=Math.sqrt(b/2))}return new ot(J/at,pt/at)}const ut=[];for(let it=0,tt=H.length,Q=tt-1,J=it+1;it<tt;it++,Q++,J++)Q===tt&&(Q=0),J===tt&&(J=0),ut[it]=q(H[it],H[Q],H[J]);const Mt=[];let Rt,ee=ut.concat();for(let it=0,tt=k;it<tt;it++){const Q=P[it];Rt=[];for(let J=0,pt=Q.length,at=pt-1,mt=J+1;J<pt;J++,at++,mt++)at===pt&&(at=0),mt===pt&&(mt=0),Rt[J]=q(Q[J],Q[at],Q[mt]);Mt.push(Rt),ee=ee.concat(Rt)}let ue;if(p===0)ue=Xr.triangulateShape(H,P);else{const it=[],tt=[];for(let Q=0;Q<p;Q++){const J=Q/p,pt=d*Math.cos(J*Math.PI/2),at=x*Math.sin(J*Math.PI/2)+_;for(let mt=0,Qt=H.length;mt<Qt;mt++){const Jt=X(H[mt],ut[mt],at);kt(Jt.x,Jt.y,-pt),J===0&&it.push(Jt)}for(let mt=0,Qt=k;mt<Qt;mt++){const Jt=P[mt];Rt=Mt[mt];const C=[];for(let b=0,B=Jt.length;b<B;b++){const Y=X(Jt[b],Rt[b],at);kt(Y.x,Y.y,-pt),J===0&&C.push(Y)}J===0&&tt.push(C)}}ue=Xr.triangulateShape(it,tt)}const Se=ue.length,de=x+_;for(let it=0;it<j;it++){const tt=f?X(S[it],ee[it],de):S[it];g?(A.copy(y.normals[0]).multiplyScalar(tt.x),T.copy(y.binormals[0]).multiplyScalar(tt.y),R.copy(v[0]).add(A).add(T),kt(R.x,R.y,R.z)):kt(tt.x,tt.y,0)}for(let it=1;it<=h;it++)for(let tt=0;tt<j;tt++){const Q=f?X(S[tt],ee[tt],de):S[tt];g?(A.copy(y.normals[it]).multiplyScalar(Q.x),T.copy(y.binormals[it]).multiplyScalar(Q.y),R.copy(v[it]).add(A).add(T),kt(R.x,R.y,R.z)):kt(Q.x,Q.y,u/h*it)}for(let it=p-1;it>=0;it--){const tt=it/p,Q=d*Math.cos(tt*Math.PI/2),J=x*Math.sin(tt*Math.PI/2)+_;for(let pt=0,at=H.length;pt<at;pt++){const mt=X(H[pt],ut[pt],J);kt(mt.x,mt.y,u+Q)}for(let pt=0,at=P.length;pt<at;pt++){const mt=P[pt];Rt=Mt[pt];for(let Qt=0,Jt=mt.length;Qt<Jt;Qt++){const C=X(mt[Qt],Rt[Qt],J);g?kt(C.x,C.y+v[h-1].y,v[h-1].x+Q):kt(C.x,C.y,u+Q)}}}K(),st();function K(){const it=s.length/3;if(f){let tt=0,Q=j*tt;for(let J=0;J<Se;J++){const pt=ue[J];Ut(pt[2]+Q,pt[1]+Q,pt[0]+Q)}tt=h+p*2,Q=j*tt;for(let J=0;J<Se;J++){const pt=ue[J];Ut(pt[0]+Q,pt[1]+Q,pt[2]+Q)}}else{for(let tt=0;tt<Se;tt++){const Q=ue[tt];Ut(Q[2],Q[1],Q[0])}for(let tt=0;tt<Se;tt++){const Q=ue[tt];Ut(Q[0]+j*h,Q[1]+j*h,Q[2]+j*h)}}i.addGroup(it,s.length/3-it,0)}function st(){const it=s.length/3;let tt=0;Pt(H,tt),tt+=H.length;for(let Q=0,J=P.length;Q<J;Q++){const pt=P[Q];Pt(pt,tt),tt+=pt.length}i.addGroup(it,s.length/3-it,1)}function Pt(it,tt){let Q=it.length;for(;--Q>=0;){const J=Q;let pt=Q-1;pt<0&&(pt=it.length-1);for(let at=0,mt=h+p*2;at<mt;at++){const Qt=j*at,Jt=j*(at+1),C=tt+J+Qt,b=tt+pt+Qt,B=tt+pt+Jt,Y=tt+J+Jt;le(C,b,B,Y)}}}function kt(it,tt,Q){c.push(it),c.push(tt),c.push(Q)}function Ut(it,tt,Q){Ie(it),Ie(tt),Ie(Q);const J=s.length/3,pt=E.generateTopUV(i,s,J-3,J-2,J-1);I(pt[0]),I(pt[1]),I(pt[2])}function le(it,tt,Q,J){Ie(it),Ie(tt),Ie(J),Ie(tt),Ie(Q),Ie(J);const pt=s.length/3,at=E.generateSideWallUV(i,s,pt-6,pt-3,pt-2,pt-1);I(at[0]),I(at[1]),I(at[3]),I(at[1]),I(at[2]),I(at[3])}function Ie(it){s.push(c[it*3+0]),s.push(c[it*3+1]),s.push(c[it*3+2])}function I(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return z2(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Vc[s.type]().fromJSON(s)),new Ef(i,t.options)}}const O2={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new ot(r,o),new ot(a,c),new ot(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],x=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ot(o,1-c),new ot(l,1-u),new ot(f,1-x),new ot(_,1-m)]:[new ot(a,1-c),new ot(h,1-u),new ot(d,1-x),new ot(p,1-m)]}};function z2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Na extends vl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Na(t.radius,t.detail)}}class ai extends Qe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],x=[],_=[],p=[];for(let m=0;m<h;m++){const E=m*f-o;for(let v=0;v<l;v++){const g=v*u-r;x.push(g,-E,0),_.push(0,0,1),p.push(v/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let E=0;E<a;E++){const v=E+l*m,g=E+l*(m+1),y=E+1+l*(m+1),T=E+1+l*m;d.push(v,g,T),d.push(g,y,T)}this.setIndex(d),this.setAttribute("position",new xe(x,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.width,t.height,t.widthSegments,t.heightSegments)}}class bf extends Qe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new D,x=new ot;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){const m=r+p/i*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,h.push(x.x,x.y)}u+=f}for(let _=0;_<s;_++){const p=_*(i+1);for(let m=0;m<i;m++){const E=m+p,v=E,g=E+i+1,y=E+i+2,T=E+1;a.push(v,g,T),a.push(g,y,T)}}this.setIndex(a),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bf(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class zi extends Qe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new D,f=new D,d=[],x=[],_=[],p=[];for(let m=0;m<=i;m++){const E=[],v=m/i;let g=0;m===0&&o===0?g=.5/e:m===i&&c===Math.PI&&(g=-.5/e);for(let y=0;y<=e;y++){const T=y/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),x.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(T+g,1-v),E.push(l++)}h.push(E)}for(let m=0;m<i;m++)for(let E=0;E<e;E++){const v=h[m][E+1],g=h[m][E],y=h[m+1][E],T=h[m+1][E+1];(m!==0||o>0)&&d.push(v,g,T),(m!==i-1||c<Math.PI)&&d.push(g,y,T)}this.setIndex(d),this.setAttribute("position",new xe(x,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class is extends Qe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new D,u=new D,f=new D;for(let d=0;d<=i;d++)for(let x=0;x<=s;x++){const _=x/s*r,p=d/i*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(_),u.y=(t+e*Math.cos(p))*Math.sin(_),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(x/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=s;x++){const _=(s+1)*d+x-1,p=(s+1)*(d-1)+x-1,m=(s+1)*(d-1)+x,E=(s+1)*d+x;o.push(_,p,E),o.push(p,m,E)}this.setIndex(o),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new is(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class wf extends Qe{constructor(t=new wp(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,c=new D,l=new ot;let h=new D;const u=[],f=[],d=[],x=[];_(),this.setIndex(x),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(d,2));function _(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),E(),m()}function p(v){h=t.getPointAt(v/e,h);const g=o.normals[v],y=o.binormals[v];for(let T=0;T<=s;T++){const A=T/s*Math.PI*2,R=Math.sin(A),M=-Math.cos(A);c.x=M*g.x+R*y.x,c.y=M*g.y+R*y.y,c.z=M*g.z+R*y.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=e;v++)for(let g=1;g<=s;g++){const y=(s+1)*(v-1)+(g-1),T=(s+1)*v+(g-1),A=(s+1)*v+g,R=(s+1)*(v-1)+g;x.push(y,T,R),x.push(T,A,R)}}function E(){for(let v=0;v<=e;v++)for(let g=0;g<=s;g++)l.x=v/e,l.y=g/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new wf(new Vc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class dn extends fr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ap,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Dp extends dn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class B2 extends fr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ig,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class k2 extends fr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Sh={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class H2{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],x=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const V2=new H2;class Tf{constructor(t){this.manager=t!==void 0?t:V2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Tf.DEFAULT_MATERIAL_NAME="__DEFAULT";const Or=new WeakMap;class G2 extends Tf{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Sh.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Or.get(o);u===void 0&&(u=[],Or.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=ga("img");function c(){h(),e&&e(this);const u=Or.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Or.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),Sh.remove(`image:${t}`);const f=Or.get(this)||[];for(let d=0;d<f.length;d++){const x=f[d];x.onError&&x.onError(u)}Or.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Sh.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class W2 extends Tf{constructor(t){super(t)}load(t,e,i,s){const r=new fn,o=new G2(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Af extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class yl extends Af{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Eh=new fe,e0=new D,n0=new D;class Ip{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Pi,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xl,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;e0.setFromMatrixPosition(t.matrixWorld),e.position.copy(e0),n0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(n0),e.updateMatrixWorld(),Eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const i0=new fe,Bo=new D,bh=new D;class X2 extends Ip{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new we(2,1,1,1),new we(0,1,1,1),new we(3,1,1,1),new we(1,1,1,1),new we(3,0,1,1),new we(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Bo.setFromMatrixPosition(t.matrixWorld),i.position.copy(Bo),bh.copy(i.position),bh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(bh),i.updateMatrixWorld(),s.makeTranslation(-Bo.x,-Bo.y,-Bo.z),i0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(i0,i.coordinateSystem,i.reversedDepth)}}class Up extends Af{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new X2}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Sl extends mp{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class q2 extends Ip{constructor(){super(new Sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class uo extends Af{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new q2}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Y2 extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const s0=new fe;class Z2{constructor(t,e,i=0,s=1/0){this.ray=new gf(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new _f,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return s0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(s0),this}intersectObject(t,e=!0,i=[]){return Hu(t,this,i,e),i.sort(r0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Hu(t[s],this,i,e);return i.sort(r0),i}}function r0(n,t){return n.distance-t.distance}function Hu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Hu(r[o],t,e,!0)}}function o0(n,t,e,i){const s=$2(i);switch(e){case sp:return n*t;case _l:return n*t/s.components*s.byteLength;case hf:return n*t/s.components*s.byteLength;case op:return n*t*2/s.components*s.byteLength;case uf:return n*t*2/s.components*s.byteLength;case rp:return n*t*3/s.components*s.byteLength;case pi:return n*t*4/s.components*s.byteLength;case ff:return n*t*4/s.components*s.byteLength;case Tc:case Ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Rc:case Cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hu:case fu:return Math.max(n,16)*Math.max(t,8)/4;case lu:case uu:return Math.max(n,8)*Math.max(t,8)/2;case du:case pu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case mu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _u:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case xu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case vu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Mu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case yu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Su:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Eu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case bu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case wu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Tu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Au:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ru:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Cu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Pu:case Lu:case Du:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Iu:case Uu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Nu:case Fu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $2(n){switch(n){case Pi:case tp:return{byteLength:1,components:1};case ua:case ep:case Da:return{byteLength:2,components:1};case cf:case lf:return{byteLength:2,components:4};case ir:case af:case Ti:return{byteLength:4,components:1};case np:case ip:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:of}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=of);function Np(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function j2(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<u.length;d++){const x=u[f],_=u[d];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,x=u.length;d<x;d++){const _=u[d];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var K2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J2=`#ifdef USE_ALPHAHASH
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
#endif`,Q2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i_=`#ifdef USE_AOMAP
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
#endif`,s_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r_=`#ifdef USE_BATCHING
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
#endif`,o_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h_=`#ifdef USE_IRIDESCENCE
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
#endif`,u_=`#ifdef USE_BUMPMAP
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
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,__=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,v_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,M_=`#define PI 3.141592653589793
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
} // validated`,y_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,S_=`vec3 transformedNormal = objectNormal;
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
#endif`,E_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A_="gl_FragColor = linearToOutputTexel( gl_FragColor );",R_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C_=`#ifdef USE_ENVMAP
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
#endif`,P_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,L_=`#ifdef USE_ENVMAP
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
#endif`,D_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I_=`#ifdef USE_ENVMAP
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
#endif`,U_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z_=`#ifdef USE_GRADIENTMAP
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
}`,B_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V_=`uniform bool receiveShadow;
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
#endif`,G_=`#ifdef USE_ENVMAP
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
#endif`,W_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z_=`PhysicalMaterial material;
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
#endif`,$_=`struct PhysicalMaterial {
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
}`,j_=`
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
#endif`,K_=`#if defined( RE_IndirectDiffuse )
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
#endif`,J_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ox=`#if defined( USE_POINTS_UV )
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
#endif`,ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`#ifdef USE_MORPHTARGETS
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
#endif`,dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vx=`#ifdef USE_NORMALMAP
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
#endif`,Mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nx=`float getShadowMask() {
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
}`,Fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,zx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kx=`uniform sampler2D t2D;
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`#include <common>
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
}`,iv=`#if DEPTH_PACKING == 3200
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
}`,sv=`#define DISTANCE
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
}`,rv=`#define DISTANCE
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`uniform float scale;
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
}`,lv=`uniform vec3 diffuse;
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
}`,hv=`#include <common>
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
}`,uv=`uniform vec3 diffuse;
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
}`,fv=`#define LAMBERT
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
}`,dv=`#define LAMBERT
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
}`,pv=`#define MATCAP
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
}`,mv=`#define MATCAP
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
}`,gv=`#define NORMAL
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
}`,_v=`#define NORMAL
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
}`,xv=`#define PHONG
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
}`,vv=`#define PHONG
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
}`,Mv=`#define STANDARD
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
}`,yv=`#define STANDARD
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
}`,Sv=`#define TOON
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
}`,Ev=`#define TOON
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
}`,bv=`uniform float size;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Tv=`#include <common>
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
}`,Av=`uniform vec3 color;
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
}`,Rv=`uniform float rotation;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:K2,alphahash_pars_fragment:J2,alphamap_fragment:Q2,alphamap_pars_fragment:t_,alphatest_fragment:e_,alphatest_pars_fragment:n_,aomap_fragment:i_,aomap_pars_fragment:s_,batching_pars_vertex:r_,batching_vertex:o_,begin_vertex:a_,beginnormal_vertex:c_,bsdfs:l_,iridescence_fragment:h_,bumpmap_pars_fragment:u_,clipping_planes_fragment:f_,clipping_planes_pars_fragment:d_,clipping_planes_pars_vertex:p_,clipping_planes_vertex:m_,color_fragment:g_,color_pars_fragment:__,color_pars_vertex:x_,color_vertex:v_,common:M_,cube_uv_reflection_fragment:y_,defaultnormal_vertex:S_,displacementmap_pars_vertex:E_,displacementmap_vertex:b_,emissivemap_fragment:w_,emissivemap_pars_fragment:T_,colorspace_fragment:A_,colorspace_pars_fragment:R_,envmap_fragment:C_,envmap_common_pars_fragment:P_,envmap_pars_fragment:L_,envmap_pars_vertex:D_,envmap_physical_pars_fragment:G_,envmap_vertex:I_,fog_vertex:U_,fog_pars_vertex:N_,fog_fragment:F_,fog_pars_fragment:O_,gradientmap_pars_fragment:z_,lightmap_pars_fragment:B_,lights_lambert_fragment:k_,lights_lambert_pars_fragment:H_,lights_pars_begin:V_,lights_toon_fragment:W_,lights_toon_pars_fragment:X_,lights_phong_fragment:q_,lights_phong_pars_fragment:Y_,lights_physical_fragment:Z_,lights_physical_pars_fragment:$_,lights_fragment_begin:j_,lights_fragment_maps:K_,lights_fragment_end:J_,logdepthbuf_fragment:Q_,logdepthbuf_pars_fragment:tx,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:sx,map_particle_fragment:rx,map_particle_pars_fragment:ox,metalnessmap_fragment:ax,metalnessmap_pars_fragment:cx,morphinstance_vertex:lx,morphcolor_vertex:hx,morphnormal_vertex:ux,morphtarget_pars_vertex:fx,morphtarget_vertex:dx,normal_fragment_begin:px,normal_fragment_maps:mx,normal_pars_fragment:gx,normal_pars_vertex:_x,normal_vertex:xx,normalmap_pars_fragment:vx,clearcoat_normal_fragment_begin:Mx,clearcoat_normal_fragment_maps:yx,clearcoat_pars_fragment:Sx,iridescence_pars_fragment:Ex,opaque_fragment:bx,packing:wx,premultiplied_alpha_fragment:Tx,project_vertex:Ax,dithering_fragment:Rx,dithering_pars_fragment:Cx,roughnessmap_fragment:Px,roughnessmap_pars_fragment:Lx,shadowmap_pars_fragment:Dx,shadowmap_pars_vertex:Ix,shadowmap_vertex:Ux,shadowmask_pars_fragment:Nx,skinbase_vertex:Fx,skinning_pars_vertex:Ox,skinning_vertex:zx,skinnormal_vertex:Bx,specularmap_fragment:kx,specularmap_pars_fragment:Hx,tonemapping_fragment:Vx,tonemapping_pars_fragment:Gx,transmission_fragment:Wx,transmission_pars_fragment:Xx,uv_pars_fragment:qx,uv_pars_vertex:Yx,uv_vertex:Zx,worldpos_vertex:$x,background_vert:jx,background_frag:Kx,backgroundCube_vert:Jx,backgroundCube_frag:Qx,cube_vert:tv,cube_frag:ev,depth_vert:nv,depth_frag:iv,distanceRGBA_vert:sv,distanceRGBA_frag:rv,equirect_vert:ov,equirect_frag:av,linedashed_vert:cv,linedashed_frag:lv,meshbasic_vert:hv,meshbasic_frag:uv,meshlambert_vert:fv,meshlambert_frag:dv,meshmatcap_vert:pv,meshmatcap_frag:mv,meshnormal_vert:gv,meshnormal_frag:_v,meshphong_vert:xv,meshphong_frag:vv,meshphysical_vert:Mv,meshphysical_frag:yv,meshtoon_vert:Sv,meshtoon_frag:Ev,points_vert:bv,points_frag:wv,shadow_vert:Tv,shadow_frag:Av,sprite_vert:Rv,sprite_frag:Cv},yt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},bi={basic:{uniforms:wn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:wn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:wn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:wn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:wn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:wn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:wn([yt.points,yt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:wn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:wn([yt.common,yt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:wn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:wn([yt.sprite,yt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:wn([yt.common,yt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:wn([yt.lights,yt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};bi.physical={uniforms:wn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const _c={r:0,b:0,g:0},Hs=new Li,Pv=new fe;function Lv(n,t,e,i,s,r,o){const a=new Zt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function x(v){let g=v.isScene===!0?v.background:null;return g&&g.isTexture&&(g=(v.backgroundBlurriness>0?e:t).get(g)),g}function _(v){let g=!1;const y=x(v);y===null?m(a,c):y&&y.isColor&&(m(y,1),g=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(v,g){const y=x(g);y&&(y.isCubeTexture||y.mapping===gl)?(h===void 0&&(h=new pe(new Ds(1,1,1),new es({name:"BackgroundCubeMaterial",uniforms:lo(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Hs.copy(g.backgroundRotation),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(Hs)),h.material.toneMapped=ge.getTransfer(y.colorSpace)!==Ce,(u!==y||f!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new pe(new ai(2,2),new es({name:"BackgroundMaterial",uniforms:lo(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=ge.getTransfer(y.colorSpace)!==Ce,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,g){v.getRGB(_c,pp(n)),i.buffers.color.setClear(_c.r,_c.g,_c.b,g,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,g=1){a.set(v),c=g,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:_,addToRenderList:p,dispose:E}}function Dv(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(S,P,F,V,k){let H=!1;const X=u(V,F,P);r!==X&&(r=X,l(r.object)),H=d(S,V,F,k),H&&x(S,V,F,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,g(S,P,F,V),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,P,F){const V=F.wireframe===!0;let k=i[S.id];k===void 0&&(k={},i[S.id]=k);let H=k[P.id];H===void 0&&(H={},k[P.id]=H);let X=H[V];return X===void 0&&(X=f(c()),H[V]=X),X}function f(S){const P=[],F=[],V=[];for(let k=0;k<e;k++)P[k]=0,F[k]=0,V[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:V,object:S,attributes:{},index:null}}function d(S,P,F,V){const k=r.attributes,H=P.attributes;let X=0;const j=F.getAttributes();for(const q in j)if(j[q].location>=0){const Mt=k[q];let Rt=H[q];if(Rt===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(Rt=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(Rt=S.instanceColor)),Mt===void 0||Mt.attribute!==Rt||Rt&&Mt.data!==Rt.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function x(S,P,F,V){const k={},H=P.attributes;let X=0;const j=F.getAttributes();for(const q in j)if(j[q].location>=0){let Mt=H[q];Mt===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(Mt=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(Mt=S.instanceColor));const Rt={};Rt.attribute=Mt,Mt&&Mt.data&&(Rt.data=Mt.data),k[q]=Rt,X++}r.attributes=k,r.attributesNum=X,r.index=V}function _(){const S=r.newAttributes;for(let P=0,F=S.length;P<F;P++)S[P]=0}function p(S){m(S,0)}function m(S,P){const F=r.newAttributes,V=r.enabledAttributes,k=r.attributeDivisors;F[S]=1,V[S]===0&&(n.enableVertexAttribArray(S),V[S]=1),k[S]!==P&&(n.vertexAttribDivisor(S,P),k[S]=P)}function E(){const S=r.newAttributes,P=r.enabledAttributes;for(let F=0,V=P.length;F<V;F++)P[F]!==S[F]&&(n.disableVertexAttribArray(F),P[F]=0)}function v(S,P,F,V,k,H,X){X===!0?n.vertexAttribIPointer(S,P,F,k,H):n.vertexAttribPointer(S,P,F,V,k,H)}function g(S,P,F,V){_();const k=V.attributes,H=F.getAttributes(),X=P.defaultAttributeValues;for(const j in H){const q=H[j];if(q.location>=0){let ut=k[j];if(ut===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(ut=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(ut=S.instanceColor)),ut!==void 0){const Mt=ut.normalized,Rt=ut.itemSize,ee=t.get(ut);if(ee===void 0)continue;const ue=ee.buffer,Se=ee.type,de=ee.bytesPerElement,K=Se===n.INT||Se===n.UNSIGNED_INT||ut.gpuType===af;if(ut.isInterleavedBufferAttribute){const st=ut.data,Pt=st.stride,kt=ut.offset;if(st.isInstancedInterleavedBuffer){for(let Ut=0;Ut<q.locationSize;Ut++)m(q.location+Ut,st.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ut=0;Ut<q.locationSize;Ut++)p(q.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let Ut=0;Ut<q.locationSize;Ut++)v(q.location+Ut,Rt/q.locationSize,Se,Mt,Pt*de,(kt+Rt/q.locationSize*Ut)*de,K)}else{if(ut.isInstancedBufferAttribute){for(let st=0;st<q.locationSize;st++)m(q.location+st,ut.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let st=0;st<q.locationSize;st++)p(q.location+st);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let st=0;st<q.locationSize;st++)v(q.location+st,Rt/q.locationSize,Se,Mt,Rt*de,Rt/q.locationSize*st*de,K)}}else if(X!==void 0){const Mt=X[j];if(Mt!==void 0)switch(Mt.length){case 2:n.vertexAttrib2fv(q.location,Mt);break;case 3:n.vertexAttrib3fv(q.location,Mt);break;case 4:n.vertexAttrib4fv(q.location,Mt);break;default:n.vertexAttrib1fv(q.location,Mt)}}}}E()}function y(){R();for(const S in i){const P=i[S];for(const F in P){const V=P[F];for(const k in V)h(V[k].object),delete V[k];delete P[F]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const F in P){const V=P[F];for(const k in V)h(V[k].object),delete V[k];delete P[F]}delete i[S.id]}function A(S){for(const P in i){const F=i[P];if(F[S.id]===void 0)continue;const V=F[S.id];for(const k in V)h(V[k].object),delete V[k];delete F[S.id]}}function R(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:y,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:p,disableUnusedAttributes:E}}function Iv(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let x=0;x<u;x++)d+=h[x];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],h[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let x=0;for(let _=0;_<u;_++)x+=h[_]*f[_];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Uv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==pi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===Da&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Pi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ti&&!R)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=x>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:E,maxVaryings:v,maxFragmentUniforms:g,vertexTextures:y,maxSamples:T}}function Nv(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Gs,a=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const x=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||x===null||x.length===0||r&&!p)r?h(null):l();else{const E=r?0:i,v=E*4;let g=m.clippingState||null;c.value=g,g=h(x,f,v,d);for(let y=0;y!==v;++y)g[y]=e[y];m.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,x){const _=u!==null?u.length:0;let p=null;if(_!==0){if(p=c.value,x!==!0||p===null){const m=d+_*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,g=d;v!==_;++v,g+=4)o.copy(u[v]).applyMatrix4(E,a),o.normal.toArray(p,g),p[g+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Fv(n){let t=new WeakMap;function e(o,a){return a===zc?o.mapping=oo:a===au&&(o.mapping=ao),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===zc||a===au)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Qg(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const qr=4,a0=[.125,.215,.35,.446,.526,.582],qs=20,wh=new Sl,c0=new Zt;let Th=null,Ah=0,Rh=0,Ch=!1;const Ws=(1+Math.sqrt(5))/2,zr=1/Ws,l0=[new D(-Ws,zr,0),new D(Ws,zr,0),new D(-zr,0,Ws),new D(zr,0,Ws),new D(0,Ws,-zr),new D(0,Ws,zr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Ov=new D;class h0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=Ov}=r;Th=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=d0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=f0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Th,Ah,Rh),this._renderer.xr.enabled=Ch,t.scissorTest=!1,xc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===oo||t.mapping===ao?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Th=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:di,minFilter:di,generateMipmaps:!1,type:Da,format:pi,colorSpace:co,depthBuffer:!1},s=u0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=u0(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zv(r)),this._blurMaterial=Bv(r,t,e)}return s}_compileMaterial(t){const e=new pe(this._lodPlanes[0],t);this._renderer.compile(e,wh)}_sceneToCubeUV(t,e,i,s,r){const c=new Ln(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(c0),u.toneMapping=xs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Sn({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1}),p=new pe(new Ds,_);let m=!1;const E=t.background;E?E.isColor&&(_.color.copy(E),t.background=null,m=!0):(_.color.copy(c0),m=!0);for(let v=0;v<6;v++){const g=v%3;g===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):g===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));const y=this._cubeSize;xc(s,g*y,v>2?y:0,y,y),u.setRenderTarget(s),m&&u.render(p,c),u.render(t,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=E}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===oo||t.mapping===ao;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=d0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=f0());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;xc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,wh)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=l0[(s-r-1)%l0.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new pe(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*qs-1),_=r/x,p=isFinite(r)?1+Math.floor(h*_):qs;p>qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${qs}`);const m=[];let E=0;for(let A=0;A<qs;++A){const R=A/_,M=Math.exp(-R*R/2);m.push(M),A===0?E+=M:A<p&&(E+=2*M)}for(let A=0;A<m.length;A++)m[A]=m[A]/E;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:v}=this;f.dTheta.value=x,f.mipInt.value=v-i;const g=this._sizeLods[s],y=3*g*(s>v-qr?s-v+qr:0),T=4*(this._cubeSize-g);xc(e,y,T,3*g,2*g),c.setRenderTarget(e),c.render(u,wh)}}function zv(n){const t=[],e=[],i=[];let s=n;const r=n-qr+1+a0.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-qr?c=a0[o-n+qr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,x=6,_=3,p=2,m=1,E=new Float32Array(_*x*d),v=new Float32Array(p*x*d),g=new Float32Array(m*x*d);for(let T=0;T<d;T++){const A=T%3*2/3-1,R=T>2?0:-1,M=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];E.set(M,_*x*T),v.set(f,p*x*T);const S=[T,T,T,T,T,T];g.set(S,m*x*T)}const y=new Qe;y.setAttribute("position",new Rn(E,_)),y.setAttribute("uv",new Rn(v,p)),y.setAttribute("faceIndex",new Rn(g,m)),t.push(y),s>qr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function u0(n,t,e){const i=new bs(n,t,e);return i.texture.mapping=gl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Bv(n,t,e){const i=new Float32Array(qs),s=new D(0,1,0);return new es({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rf(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function f0(){return new es({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rf(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function d0(){return new es({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_s,depthTest:!1,depthWrite:!1})}function Rf(){return`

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
	`}function kv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===zc||c===au,h=c===oo||c===ao;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new h0(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new h0(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Hv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&_a("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Vv(n,t,e,i){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,x=u.attributes.position;let _=0;if(d!==null){const E=d.array;_=d.version;for(let v=0,g=E.length;v<g;v+=3){const y=E[v+0],T=E[v+1],A=E[v+2];f.push(y,T,T,A,A,y)}}else if(x!==void 0){const E=x.array;_=x.version;for(let v=0,g=E.length/3-1;v<g;v+=3){const y=v+0,T=v+1,A=v+2;f.push(y,T,T,A,A,y)}}else return;const p=new(lp(f)?dp:fp)(f,1);p.version=_;const m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Gv(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,x){x!==0&&(n.drawElementsInstanced(i,d,r,f*o,x),e.update(d,i,x))}function h(f,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,x);let p=0;for(let m=0;m<x;m++)p+=d[m];e.update(p,i,1)}function u(f,d,x,_){if(x===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,_,0,x);let m=0;for(let E=0;E<x;E++)m+=d[E]*_[E];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Wv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Xv(n,t,e){const i=new WeakMap,s=new we;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let S=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const x=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let g=0;x===!0&&(g=1),_===!0&&(g=2),p===!0&&(g=3);let y=a.attributes.position.count*g,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const A=new Float32Array(y*T*4*u),R=new hp(A,y,T,u);R.type=Ti,R.needsUpdate=!0;const M=g*4;for(let P=0;P<u;P++){const F=m[P],V=E[P],k=v[P],H=y*T*4*P;for(let X=0;X<F.count;X++){const j=X*M;x===!0&&(s.fromBufferAttribute(F,X),A[H+j+0]=s.x,A[H+j+1]=s.y,A[H+j+2]=s.z,A[H+j+3]=0),_===!0&&(s.fromBufferAttribute(V,X),A[H+j+4]=s.x,A[H+j+5]=s.y,A[H+j+6]=s.z,A[H+j+7]=0),p===!0&&(s.fromBufferAttribute(k,X),A[H+j+8]=s.x,A[H+j+9]=s.y,A[H+j+10]=s.z,A[H+j+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new ot(y,T)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let x=0;for(let p=0;p<l.length;p++)x+=l[p];const _=a.morphTargetsRelative?1:1-x;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function qv(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Fp=new fn,p0=new yp(1,1),Op=new hp,zp=new Fg,Bp=new gp,m0=[],g0=[],_0=new Float32Array(16),x0=new Float32Array(9),v0=new Float32Array(4);function So(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=m0[s];if(r===void 0&&(r=new Float32Array(s),m0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function en(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function nn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function El(n,t){let e=g0[t];e===void 0&&(e=new Int32Array(t),g0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Yv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Zv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2fv(this.addr,t),nn(e,t)}}function $v(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;n.uniform3fv(this.addr,t),nn(e,t)}}function jv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4fv(this.addr,t),nn(e,t)}}function Kv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;v0.set(i),n.uniformMatrix2fv(this.addr,!1,v0),nn(e,i)}}function Jv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;x0.set(i),n.uniformMatrix3fv(this.addr,!1,x0),nn(e,i)}}function Qv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;_0.set(i),n.uniformMatrix4fv(this.addr,!1,_0),nn(e,i)}}function tM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function eM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2iv(this.addr,t),nn(e,t)}}function nM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3iv(this.addr,t),nn(e,t)}}function iM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4iv(this.addr,t),nn(e,t)}}function sM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function rM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2uiv(this.addr,t),nn(e,t)}}function oM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3uiv(this.addr,t),nn(e,t)}}function aM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4uiv(this.addr,t),nn(e,t)}}function cM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(p0.compareFunction=cp,r=p0):r=Fp,e.setTexture2D(t||r,s)}function lM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||zp,s)}function hM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Bp,s)}function uM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Op,s)}function fM(n){switch(n){case 5126:return Yv;case 35664:return Zv;case 35665:return $v;case 35666:return jv;case 35674:return Kv;case 35675:return Jv;case 35676:return Qv;case 5124:case 35670:return tM;case 35667:case 35671:return eM;case 35668:case 35672:return nM;case 35669:case 35673:return iM;case 5125:return sM;case 36294:return rM;case 36295:return oM;case 36296:return aM;case 35678:case 36198:case 36298:case 36306:case 35682:return cM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return uM}}function dM(n,t){n.uniform1fv(this.addr,t)}function pM(n,t){const e=So(t,this.size,2);n.uniform2fv(this.addr,e)}function mM(n,t){const e=So(t,this.size,3);n.uniform3fv(this.addr,e)}function gM(n,t){const e=So(t,this.size,4);n.uniform4fv(this.addr,e)}function _M(n,t){const e=So(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function xM(n,t){const e=So(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function vM(n,t){const e=So(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function MM(n,t){n.uniform1iv(this.addr,t)}function yM(n,t){n.uniform2iv(this.addr,t)}function SM(n,t){n.uniform3iv(this.addr,t)}function EM(n,t){n.uniform4iv(this.addr,t)}function bM(n,t){n.uniform1uiv(this.addr,t)}function wM(n,t){n.uniform2uiv(this.addr,t)}function TM(n,t){n.uniform3uiv(this.addr,t)}function AM(n,t){n.uniform4uiv(this.addr,t)}function RM(n,t,e){const i=this.cache,s=t.length,r=El(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Fp,r[o])}function CM(n,t,e){const i=this.cache,s=t.length,r=El(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zp,r[o])}function PM(n,t,e){const i=this.cache,s=t.length,r=El(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Bp,r[o])}function LM(n,t,e){const i=this.cache,s=t.length,r=El(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Op,r[o])}function DM(n){switch(n){case 5126:return dM;case 35664:return pM;case 35665:return mM;case 35666:return gM;case 35674:return _M;case 35675:return xM;case 35676:return vM;case 5124:case 35670:return MM;case 35667:case 35671:return yM;case 35668:case 35672:return SM;case 35669:case 35673:return EM;case 5125:return bM;case 36294:return wM;case 36295:return TM;case 36296:return AM;case 35678:case 36198:case 36298:case 36306:case 35682:return RM;case 35679:case 36299:case 36307:return CM;case 35680:case 36300:case 36308:case 36293:return PM;case 36289:case 36303:case 36311:case 36292:return LM}}class IM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=fM(e.type)}}class UM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=DM(e.type)}}class NM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Ph=/(\w+)(\])?(\[|\.)?/g;function M0(n,t){n.seq.push(t),n.map[t.id]=t}function FM(n,t,e){const i=n.name,s=i.length;for(Ph.lastIndex=0;;){const r=Ph.exec(i),o=Ph.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){M0(e,l===void 0?new IM(a,n,t):new UM(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new NM(a),M0(e,u)),e=u}}}class Pc{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);FM(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function y0(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const OM=37297;let zM=0;function BM(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const S0=new ie;function kM(n){ge._getMatrix(S0,ge.workingColorSpace,n);const t=`mat3( ${S0.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(n)){case Bc:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function E0(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+BM(n.getShaderSource(t),a)}else return r}function HM(n,t){const e=kM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function VM(n,t){let e;switch(t){case Z1:e="Linear";break;case $1:e="Reinhard";break;case j1:e="Cineon";break;case K1:e="ACESFilmic";break;case Q1:e="AgX";break;case tg:e="Neutral";break;case J1:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const vc=new D;function GM(){ge.getLuminanceCoefficients(vc);const n=vc.x.toFixed(4),t=vc.y.toFixed(4),e=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function WM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function XM(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function qM(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Yo(n){return n!==""}function b0(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function w0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const YM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vu(n){return n.replace(YM,$M)}const ZM=new Map;function $M(n,t){let e=oe[t];if(e===void 0){const i=ZM.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Vu(e)}const jM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T0(n){return n.replace(jM,KM)}function KM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function A0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function JM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===j0?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===K0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xi&&(t="SHADOWMAP_TYPE_VSM"),t}function QM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case oo:case ao:t="ENVMAP_TYPE_CUBE";break;case gl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ty(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ao&&(t="ENVMAP_MODE_REFRACTION"),t}function ey(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case J0:t="ENVMAP_BLENDING_MULTIPLY";break;case q1:t="ENVMAP_BLENDING_MIX";break;case Y1:t="ENVMAP_BLENDING_ADD";break}return t}function ny(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function iy(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=JM(e),l=QM(e),h=ty(e),u=ey(e),f=ny(e),d=WM(e),x=XM(r),_=s.createProgram();let p,m,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Yo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Yo).join(`
`),m.length>0&&(m+=`
`)):(p=[A0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),m=[A0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xs?"#define TONE_MAPPING":"",e.toneMapping!==xs?oe.tonemapping_pars_fragment:"",e.toneMapping!==xs?VM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,HM("linearToOutputTexel",e.outputColorSpace),GM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yo).join(`
`)),o=Vu(o),o=b0(o,e),o=w0(o,e),a=Vu(a),a=b0(a,e),a=w0(a,e),o=T0(o),a=T0(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=E+p+o,g=E+m+a,y=y0(s,s.VERTEX_SHADER,v),T=y0(s,s.FRAGMENT_SHADER,g);s.attachShader(_,y),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(P){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(T)||"",H=F.trim(),X=V.trim(),j=k.trim();let q=!0,ut=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,y,T);else{const Mt=E0(s,y,"vertex"),Rt=E0(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+Mt+`
`+Rt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(X===""||j==="")&&(ut=!1);ut&&(P.diagnostics={runnable:q,programLog:H,vertexShader:{log:X,prefix:p},fragmentShader:{log:j,prefix:m}})}s.deleteShader(y),s.deleteShader(T),R=new Pc(s,_),M=qM(s,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,OM)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zM++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=T,this}let sy=0;class ry{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new oy(t),e.set(t,i)),i}}class oy{constructor(t){this.id=sy++,this.code=t,this.usedTimes=0}}function ay(n,t,e,i,s,r,o){const a=new _f,c=new ry,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,S,P,F,V){const k=F.fog,H=V.geometry,X=M.isMeshStandardMaterial?F.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||X),q=j&&j.mapping===gl?j.image.height:null,ut=x[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const Mt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Rt=Mt!==void 0?Mt.length:0;let ee=0;H.morphAttributes.position!==void 0&&(ee=1),H.morphAttributes.normal!==void 0&&(ee=2),H.morphAttributes.color!==void 0&&(ee=3);let ue,Se,de,K;if(ut){const Me=bi[ut];ue=Me.vertexShader,Se=Me.fragmentShader}else ue=M.vertexShader,Se=M.fragmentShader,c.update(M),de=c.getVertexShaderID(M),K=c.getFragmentShaderID(M);const st=n.getRenderTarget(),Pt=n.state.buffers.depth.getReversed(),kt=V.isInstancedMesh===!0,Ut=V.isBatchedMesh===!0,le=!!M.map,Ie=!!M.matcap,I=!!j,it=!!M.aoMap,tt=!!M.lightMap,Q=!!M.bumpMap,J=!!M.normalMap,pt=!!M.displacementMap,at=!!M.emissiveMap,mt=!!M.metalnessMap,Qt=!!M.roughnessMap,Jt=M.anisotropy>0,C=M.clearcoat>0,b=M.dispersion>0,B=M.iridescence>0,Y=M.sheen>0,nt=M.transmission>0,Z=Jt&&!!M.anisotropyMap,zt=C&&!!M.clearcoatMap,dt=C&&!!M.clearcoatNormalMap,Nt=C&&!!M.clearcoatRoughnessMap,Ft=B&&!!M.iridescenceMap,ct=B&&!!M.iridescenceThicknessMap,wt=Y&&!!M.sheenColorMap,qt=Y&&!!M.sheenRoughnessMap,Bt=!!M.specularMap,Et=!!M.specularColorMap,ne=!!M.specularIntensityMap,N=nt&&!!M.transmissionMap,ft=nt&&!!M.thicknessMap,gt=!!M.gradientMap,Lt=!!M.alphaMap,lt=M.alphaTest>0,et=!!M.alphaHash,Ot=!!M.extensions;let te=xs;M.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(te=n.toneMapping);const Ue={shaderID:ut,shaderType:M.type,shaderName:M.name,vertexShader:ue,fragmentShader:Se,defines:M.defines,customVertexShaderID:de,customFragmentShaderID:K,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Ut,batchingColor:Ut&&V._colorsTexture!==null,instancing:kt,instancingColor:kt&&V.instanceColor!==null,instancingMorph:kt&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:co,alphaToCoverage:!!M.alphaToCoverage,map:le,matcap:Ie,envMap:I,envMapMode:I&&j.mapping,envMapCubeUVHeight:q,aoMap:it,lightMap:tt,bumpMap:Q,normalMap:J,displacementMap:f&&pt,emissiveMap:at,normalMapObjectSpace:J&&M.normalMapType===rg,normalMapTangentSpace:J&&M.normalMapType===ap,metalnessMap:mt,roughnessMap:Qt,anisotropy:Jt,anisotropyMap:Z,clearcoat:C,clearcoatMap:zt,clearcoatNormalMap:dt,clearcoatRoughnessMap:Nt,dispersion:b,iridescence:B,iridescenceMap:Ft,iridescenceThicknessMap:ct,sheen:Y,sheenColorMap:wt,sheenRoughnessMap:qt,specularMap:Bt,specularColorMap:Et,specularIntensityMap:ne,transmission:nt,transmissionMap:N,thicknessMap:ft,gradientMap:gt,opaque:M.transparent===!1&&M.blending===$r&&M.alphaToCoverage===!1,alphaMap:Lt,alphaTest:lt,alphaHash:et,combine:M.combine,mapUv:le&&_(M.map.channel),aoMapUv:it&&_(M.aoMap.channel),lightMapUv:tt&&_(M.lightMap.channel),bumpMapUv:Q&&_(M.bumpMap.channel),normalMapUv:J&&_(M.normalMap.channel),displacementMapUv:pt&&_(M.displacementMap.channel),emissiveMapUv:at&&_(M.emissiveMap.channel),metalnessMapUv:mt&&_(M.metalnessMap.channel),roughnessMapUv:Qt&&_(M.roughnessMap.channel),anisotropyMapUv:Z&&_(M.anisotropyMap.channel),clearcoatMapUv:zt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:dt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:qt&&_(M.sheenRoughnessMap.channel),specularMapUv:Bt&&_(M.specularMap.channel),specularColorMapUv:Et&&_(M.specularColorMap.channel),specularIntensityMapUv:ne&&_(M.specularIntensityMap.channel),transmissionMapUv:N&&_(M.transmissionMap.channel),thicknessMapUv:ft&&_(M.thicknessMap.channel),alphaMapUv:Lt&&_(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(J||Jt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!H.attributes.uv&&(le||Lt),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Pt,skinning:V.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:ee,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:te,decodeVideoTexture:le&&M.map.isVideoTexture===!0&&ge.getTransfer(M.map.colorSpace)===Ce,decodeVideoTextureEmissive:at&&M.emissiveMap.isVideoTexture===!0&&ge.getTransfer(M.emissiveMap.colorSpace)===Ce,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Xn,flipSided:M.side===Un,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ot&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&M.extensions.multiDraw===!0||Ut)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function m(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)S.push(P),S.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(E(S,M),v(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function E(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function v(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function g(M){const S=x[M.type];let P;if(S){const F=bi[S];P=$g.clone(F.uniforms)}else P=M.uniforms;return P}function y(M,S){let P;for(let F=0,V=h.length;F<V;F++){const k=h[F];if(k.cacheKey===S){P=k,++P.usedTimes;break}}return P===void 0&&(P=new iy(n,S,M,r),h.push(P)),P}function T(M){if(--M.usedTimes===0){const S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function A(M){c.remove(M)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:g,acquireProgram:y,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:R}}function cy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ly(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function R0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function C0(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,x,_,p){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:x,renderOrder:u.renderOrder,z:_,group:p},n[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=_,m.group=p),t++,m}function a(u,f,d,x,_,p){const m=o(u,f,d,x,_,p);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(u,f,d,x,_,p){const m=o(u,f,d,x,_,p);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||ly),i.length>1&&i.sort(f||R0),s.length>1&&s.sort(f||R0)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function hy(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new C0,n.set(i,[o])):s>=r.length?(o=new C0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function uy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Zt};break;case"SpotLight":e={position:new D,direction:new D,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function fy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let dy=0;function py(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function my(n){const t=new uy,e=fy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);const s=new D,r=new fe,o=new fe;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,x=0,_=0,p=0,m=0,E=0,v=0,g=0,y=0,T=0,A=0;l.sort(py);for(let M=0,S=l.length;M<S;M++){const P=l[M],F=P.color,V=P.intensity,k=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*V,u+=F.g*V,f+=F.b*V;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],V);A++}else if(P.isDirectionalLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,q=e.get(P);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=H,i.directionalShadowMatrix[d]=P.shadow.matrix,E++}i.directional[d]=X,d++}else if(P.isSpotLight){const X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(F).multiplyScalar(V),X.distance=k,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[_]=X;const j=P.shadow;if(P.map&&(i.spotLightMap[y]=P.map,y++,j.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[_]=j.matrix,P.castShadow){const q=e.get(P);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,i.spotShadow[_]=q,i.spotShadowMap[_]=H,g++}_++}else if(P.isRectAreaLight){const X=t.get(P);X.color.copy(F).multiplyScalar(V),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[p]=X,p++}else if(P.isPointLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const j=P.shadow,q=e.get(P);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,q.shadowCameraNear=j.camera.near,q.shadowCameraFar=j.camera.far,i.pointShadow[x]=q,i.pointShadowMap[x]=H,i.pointShadowMatrix[x]=P.shadow.matrix,v++}i.point[x]=X,x++}else if(P.isHemisphereLight){const X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(V),X.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[m]=X,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==d||R.pointLength!==x||R.spotLength!==_||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==E||R.numPointShadows!==v||R.numSpotShadows!==g||R.numSpotMaps!==y||R.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=p,i.point.length=x,i.hemi.length=m,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=g+y-T,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,R.directionalLength=d,R.pointLength=x,R.spotLength=_,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=E,R.numPointShadows=v,R.numSpotShadows=g,R.numSpotMaps=y,R.numLightProbes=A,i.version=dy++)}function c(l,h){let u=0,f=0,d=0,x=0,_=0;const p=h.matrixWorldInverse;for(let m=0,E=l.length;m<E;m++){const v=l[m];if(v.isDirectionalLight){const g=i.directional[u];g.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(p),u++}else if(v.isSpotLight){const g=i.spot[d];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(p),g.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(p),d++}else if(v.isRectAreaLight){const g=i.rectArea[x];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),g.halfWidth.set(v.width*.5,0,0),g.halfHeight.set(0,v.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){const g=i.point[f];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){const g=i.hemi[_];g.direction.setFromMatrixPosition(v.matrixWorld),g.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:i}}function P0(n){const t=new my(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function gy(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new P0(n),t.set(s,[a])):r>=o.length?(a=new P0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const _y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xy=`uniform sampler2D shadow_pass;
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
}`;function vy(n,t,e){let i=new xl;const s=new ot,r=new ot,o=new we,a=new B2({depthPacking:sg}),c=new k2,l={},h=e.maxTextureSize,u={[Es]:Un,[Un]:Es,[Xn]:Xn},f=new es({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:_y,fragmentShader:xy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const x=new Qe;x.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new pe(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=j0;let m=this.type;this.render=function(T,A,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const M=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),F=n.state;F.setBlending(_s),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const V=m!==Xi&&this.type===Xi,k=m===Xi&&this.type!==Xi;for(let H=0,X=T.length;H<X;H++){const j=T[H],q=j.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const ut=q.getFrameExtents();if(s.multiply(ut),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,q.mapSize.y=r.y)),q.map===null||V===!0||k===!0){const Rt=this.type!==Xi?{minFilter:Yn,magFilter:Yn}:{};q.map!==null&&q.map.dispose(),q.map=new bs(s.x,s.y,Rt),q.map.texture.name=j.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();const Mt=q.getViewportCount();for(let Rt=0;Rt<Mt;Rt++){const ee=q.getViewport(Rt);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),F.viewport(o),q.updateMatrices(j,Rt),i=q.getFrustum(),g(A,R,q.camera,j,this.type)}q.isPointLightShadow!==!0&&this.type===Xi&&E(q,R),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(M,S,P)};function E(T,A){const R=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new bs(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,R,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,R,d,_,null)}function v(T,A,R,M){let S=null;const P=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)S=P;else if(S=R.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const F=S.uuid,V=A.uuid;let k=l[F];k===void 0&&(k={},l[F]=k);let H=k[V];H===void 0&&(H=S.clone(),k[V]=H,A.addEventListener("dispose",y)),S=H}if(S.visible=A.visible,S.wireframe=A.wireframe,M===Xi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const F=n.properties.get(S);F.light=R}return S}function g(T,A,R,M,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Xi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const V=t.update(T),k=T.material;if(Array.isArray(k)){const H=V.groups;for(let X=0,j=H.length;X<j;X++){const q=H[X],ut=k[q.materialIndex];if(ut&&ut.visible){const Mt=v(T,ut,M,S);T.onBeforeShadow(n,T,A,R,V,Mt,q),n.renderBufferDirect(R,null,V,Mt,T,q),T.onAfterShadow(n,T,A,R,V,Mt,q)}}}else if(k.visible){const H=v(T,k,M,S);T.onBeforeShadow(n,T,A,R,V,H,null),n.renderBufferDirect(R,null,V,H,T,null),T.onAfterShadow(n,T,A,R,V,H,null)}}const F=T.children;for(let V=0,k=F.length;V<k;V++)g(F[V],A,R,M,S)}function y(T){T.target.removeEventListener("dispose",y);for(const R in l){const M=l[R],S=T.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const My={[tu]:eu,[nu]:ru,[iu]:ou,[ro]:su,[eu]:tu,[ru]:nu,[ou]:iu,[su]:ro};function yy(n,t){function e(){let N=!1;const ft=new we;let gt=null;const Lt=new we(0,0,0,0);return{setMask:function(lt){gt!==lt&&!N&&(n.colorMask(lt,lt,lt,lt),gt=lt)},setLocked:function(lt){N=lt},setClear:function(lt,et,Ot,te,Ue){Ue===!0&&(lt*=te,et*=te,Ot*=te),ft.set(lt,et,Ot,te),Lt.equals(ft)===!1&&(n.clearColor(lt,et,Ot,te),Lt.copy(ft))},reset:function(){N=!1,gt=null,Lt.set(-1,0,0,0)}}}function i(){let N=!1,ft=!1,gt=null,Lt=null,lt=null;return{setReversed:function(et){if(ft!==et){const Ot=t.get("EXT_clip_control");et?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),ft=et;const te=lt;lt=null,this.setClear(te)}},getReversed:function(){return ft},setTest:function(et){et?st(n.DEPTH_TEST):Pt(n.DEPTH_TEST)},setMask:function(et){gt!==et&&!N&&(n.depthMask(et),gt=et)},setFunc:function(et){if(ft&&(et=My[et]),Lt!==et){switch(et){case tu:n.depthFunc(n.NEVER);break;case eu:n.depthFunc(n.ALWAYS);break;case nu:n.depthFunc(n.LESS);break;case ro:n.depthFunc(n.LEQUAL);break;case iu:n.depthFunc(n.EQUAL);break;case su:n.depthFunc(n.GEQUAL);break;case ru:n.depthFunc(n.GREATER);break;case ou:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Lt=et}},setLocked:function(et){N=et},setClear:function(et){lt!==et&&(ft&&(et=1-et),n.clearDepth(et),lt=et)},reset:function(){N=!1,gt=null,Lt=null,lt=null,ft=!1}}}function s(){let N=!1,ft=null,gt=null,Lt=null,lt=null,et=null,Ot=null,te=null,Ue=null;return{setTest:function(Me){N||(Me?st(n.STENCIL_TEST):Pt(n.STENCIL_TEST))},setMask:function(Me){ft!==Me&&!N&&(n.stencilMask(Me),ft=Me)},setFunc:function(Me,Bi,xi){(gt!==Me||Lt!==Bi||lt!==xi)&&(n.stencilFunc(Me,Bi,xi),gt=Me,Lt=Bi,lt=xi)},setOp:function(Me,Bi,xi){(et!==Me||Ot!==Bi||te!==xi)&&(n.stencilOp(Me,Bi,xi),et=Me,Ot=Bi,te=xi)},setLocked:function(Me){N=Me},setClear:function(Me){Ue!==Me&&(n.clearStencil(Me),Ue=Me)},reset:function(){N=!1,ft=null,gt=null,Lt=null,lt=null,et=null,Ot=null,te=null,Ue=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],x=null,_=!1,p=null,m=null,E=null,v=null,g=null,y=null,T=null,A=new Zt(0,0,0),R=0,M=!1,S=null,P=null,F=null,V=null,k=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,j=0;const q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=j>=2);let ut=null,Mt={};const Rt=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),ue=new we().fromArray(Rt),Se=new we().fromArray(ee);function de(N,ft,gt,Lt){const lt=new Uint8Array(4),et=n.createTexture();n.bindTexture(N,et),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<gt;Ot++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,Lt,0,n.RGBA,n.UNSIGNED_BYTE,lt):n.texImage2D(ft+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lt);return et}const K={};K[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(n.DEPTH_TEST),o.setFunc(ro),Q(!1),J(Md),st(n.CULL_FACE),it(_s);function st(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Pt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function kt(N,ft){return u[N]!==ft?(n.bindFramebuffer(N,ft),u[N]=ft,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ft),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function Ut(N,ft){let gt=d,Lt=!1;if(N){gt=f.get(ft),gt===void 0&&(gt=[],f.set(ft,gt));const lt=N.textures;if(gt.length!==lt.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let et=0,Ot=lt.length;et<Ot;et++)gt[et]=n.COLOR_ATTACHMENT0+et;gt.length=lt.length,Lt=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,Lt=!0);Lt&&n.drawBuffers(gt)}function le(N){return x!==N?(n.useProgram(N),x=N,!0):!1}const Ie={[Xs]:n.FUNC_ADD,[C1]:n.FUNC_SUBTRACT,[P1]:n.FUNC_REVERSE_SUBTRACT};Ie[L1]=n.MIN,Ie[D1]=n.MAX;const I={[I1]:n.ZERO,[U1]:n.ONE,[N1]:n.SRC_COLOR,[Jh]:n.SRC_ALPHA,[H1]:n.SRC_ALPHA_SATURATE,[B1]:n.DST_COLOR,[O1]:n.DST_ALPHA,[F1]:n.ONE_MINUS_SRC_COLOR,[Qh]:n.ONE_MINUS_SRC_ALPHA,[k1]:n.ONE_MINUS_DST_COLOR,[z1]:n.ONE_MINUS_DST_ALPHA,[V1]:n.CONSTANT_COLOR,[G1]:n.ONE_MINUS_CONSTANT_COLOR,[W1]:n.CONSTANT_ALPHA,[X1]:n.ONE_MINUS_CONSTANT_ALPHA};function it(N,ft,gt,Lt,lt,et,Ot,te,Ue,Me){if(N===_s){_===!0&&(Pt(n.BLEND),_=!1);return}if(_===!1&&(st(n.BLEND),_=!0),N!==R1){if(N!==p||Me!==M){if((m!==Xs||g!==Xs)&&(n.blendEquation(n.FUNC_ADD),m=Xs,g=Xs),Me)switch(N){case $r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oc:n.blendFunc(n.ONE,n.ONE);break;case yd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case $r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}E=null,v=null,y=null,T=null,A.set(0,0,0),R=0,p=N,M=Me}return}lt=lt||ft,et=et||gt,Ot=Ot||Lt,(ft!==m||lt!==g)&&(n.blendEquationSeparate(Ie[ft],Ie[lt]),m=ft,g=lt),(gt!==E||Lt!==v||et!==y||Ot!==T)&&(n.blendFuncSeparate(I[gt],I[Lt],I[et],I[Ot]),E=gt,v=Lt,y=et,T=Ot),(te.equals(A)===!1||Ue!==R)&&(n.blendColor(te.r,te.g,te.b,Ue),A.copy(te),R=Ue),p=N,M=!1}function tt(N,ft){N.side===Xn?Pt(n.CULL_FACE):st(n.CULL_FACE);let gt=N.side===Un;ft&&(gt=!gt),Q(gt),N.blending===$r&&N.transparent===!1?it(_s):it(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const Lt=N.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),at(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):Pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(N){S!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),S=N)}function J(N){N!==T1?(st(n.CULL_FACE),N!==P&&(N===Md?n.cullFace(n.BACK):N===A1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pt(n.CULL_FACE),P=N}function pt(N){N!==F&&(X&&n.lineWidth(N),F=N)}function at(N,ft,gt){N?(st(n.POLYGON_OFFSET_FILL),(V!==ft||k!==gt)&&(n.polygonOffset(ft,gt),V=ft,k=gt)):Pt(n.POLYGON_OFFSET_FILL)}function mt(N){N?st(n.SCISSOR_TEST):Pt(n.SCISSOR_TEST)}function Qt(N){N===void 0&&(N=n.TEXTURE0+H-1),ut!==N&&(n.activeTexture(N),ut=N)}function Jt(N,ft,gt){gt===void 0&&(ut===null?gt=n.TEXTURE0+H-1:gt=ut);let Lt=Mt[gt];Lt===void 0&&(Lt={type:void 0,texture:void 0},Mt[gt]=Lt),(Lt.type!==N||Lt.texture!==ft)&&(ut!==gt&&(n.activeTexture(gt),ut=gt),n.bindTexture(N,ft||K[N]),Lt.type=N,Lt.texture=ft)}function C(){const N=Mt[ut];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function zt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ft(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(N){ue.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),ue.copy(N))}function qt(N){Se.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Se.copy(N))}function Bt(N,ft){let gt=l.get(ft);gt===void 0&&(gt=new WeakMap,l.set(ft,gt));let Lt=gt.get(N);Lt===void 0&&(Lt=n.getUniformBlockIndex(ft,N.name),gt.set(N,Lt))}function Et(N,ft){const Lt=l.get(ft).get(N);c.get(ft)!==Lt&&(n.uniformBlockBinding(ft,Lt,N.__bindingPointIndex),c.set(ft,Lt))}function ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ut=null,Mt={},u={},f=new WeakMap,d=[],x=null,_=!1,p=null,m=null,E=null,v=null,g=null,y=null,T=null,A=new Zt(0,0,0),R=0,M=!1,S=null,P=null,F=null,V=null,k=null,ue.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Pt,bindFramebuffer:kt,drawBuffers:Ut,useProgram:le,setBlending:it,setMaterial:tt,setFlipSided:Q,setCullFace:J,setLineWidth:pt,setPolygonOffset:at,setScissorTest:mt,activeTexture:Qt,bindTexture:Jt,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:B,texImage2D:Ft,texImage3D:ct,updateUBOMapping:Bt,uniformBlockBinding:Et,texStorage2D:dt,texStorage3D:Nt,texSubImage2D:Y,texSubImage3D:nt,compressedTexSubImage2D:Z,compressedTexSubImage3D:zt,scissor:wt,viewport:qt,reset:ne}}function Sy(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,b){return d?new OffscreenCanvas(C,b):ga("canvas")}function _(C,b,B){let Y=1;const nt=Jt(C);if((nt.width>B||nt.height>B)&&(Y=B/Math.max(nt.width,nt.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Z=Math.floor(Y*nt.width),zt=Math.floor(Y*nt.height);u===void 0&&(u=x(Z,zt));const dt=b?x(Z,zt):u;return dt.width=Z,dt.height=zt,dt.getContext("2d").drawImage(C,0,0,Z,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Z+"x"+zt+")."),dt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function p(C){return C.generateMipmaps}function m(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(C,b,B,Y,nt=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=b;if(b===n.RED&&(B===n.FLOAT&&(Z=n.R32F),B===n.HALF_FLOAT&&(Z=n.R16F),B===n.UNSIGNED_BYTE&&(Z=n.R8)),b===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.R8UI),B===n.UNSIGNED_SHORT&&(Z=n.R16UI),B===n.UNSIGNED_INT&&(Z=n.R32UI),B===n.BYTE&&(Z=n.R8I),B===n.SHORT&&(Z=n.R16I),B===n.INT&&(Z=n.R32I)),b===n.RG&&(B===n.FLOAT&&(Z=n.RG32F),B===n.HALF_FLOAT&&(Z=n.RG16F),B===n.UNSIGNED_BYTE&&(Z=n.RG8)),b===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RG8UI),B===n.UNSIGNED_SHORT&&(Z=n.RG16UI),B===n.UNSIGNED_INT&&(Z=n.RG32UI),B===n.BYTE&&(Z=n.RG8I),B===n.SHORT&&(Z=n.RG16I),B===n.INT&&(Z=n.RG32I)),b===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),B===n.UNSIGNED_INT&&(Z=n.RGB32UI),B===n.BYTE&&(Z=n.RGB8I),B===n.SHORT&&(Z=n.RGB16I),B===n.INT&&(Z=n.RGB32I)),b===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),B===n.UNSIGNED_INT&&(Z=n.RGBA32UI),B===n.BYTE&&(Z=n.RGBA8I),B===n.SHORT&&(Z=n.RGBA16I),B===n.INT&&(Z=n.RGBA32I)),b===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),b===n.RGBA){const zt=nt?Bc:ge.getTransfer(Y);B===n.FLOAT&&(Z=n.RGBA32F),B===n.HALF_FLOAT&&(Z=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Z=zt===Ce?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function g(C,b){let B;return C?b===null||b===ir||b===fa?B=n.DEPTH24_STENCIL8:b===Ti?B=n.DEPTH32F_STENCIL8:b===ua&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ir||b===fa?B=n.DEPTH_COMPONENT24:b===Ti?B=n.DEPTH_COMPONENT32F:b===ua&&(B=n.DEPTH_COMPONENT16),B}function y(C,b){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==Yn&&C.minFilter!==di?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function T(C){const b=C.target;b.removeEventListener("dispose",T),R(b),b.isVideoTexture&&h.delete(b)}function A(C){const b=C.target;b.removeEventListener("dispose",A),S(b)}function R(C){const b=i.get(C);if(b.__webglInit===void 0)return;const B=C.source,Y=f.get(B);if(Y){const nt=Y[b.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&M(C),Object.keys(Y).length===0&&f.delete(B)}i.remove(C)}function M(C){const b=i.get(C);n.deleteTexture(b.__webglTexture);const B=C.source,Y=f.get(B);delete Y[b.__cacheKey],o.memory.textures--}function S(C){const b=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let nt=0;nt<b.__webglFramebuffer[Y].length;nt++)n.deleteFramebuffer(b.__webglFramebuffer[Y][nt]);else n.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)n.deleteFramebuffer(b.__webglFramebuffer[Y]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const B=C.textures;for(let Y=0,nt=B.length;Y<nt;Y++){const Z=i.get(B[Y]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(B[Y])}i.remove(C)}let P=0;function F(){P=0}function V(){const C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function k(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function H(C,b){const B=i.get(C);if(C.isVideoTexture&&mt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){const Y=C.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(B,C,b);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+b)}function X(C,b){const B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){K(B,C,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+b)}function j(C,b){const B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){K(B,C,b);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+b)}function q(C,b){const B=i.get(C);if(C.version>0&&B.__version!==C.version){st(B,C,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+b)}const ut={[ha]:n.REPEAT,[Zs]:n.CLAMP_TO_EDGE,[cu]:n.MIRRORED_REPEAT},Mt={[Yn]:n.NEAREST,[eg]:n.NEAREST_MIPMAP_NEAREST,[Wa]:n.NEAREST_MIPMAP_LINEAR,[di]:n.LINEAR,[$l]:n.LINEAR_MIPMAP_NEAREST,[$s]:n.LINEAR_MIPMAP_LINEAR},Rt={[og]:n.NEVER,[fg]:n.ALWAYS,[ag]:n.LESS,[cp]:n.LEQUAL,[cg]:n.EQUAL,[ug]:n.GEQUAL,[lg]:n.GREATER,[hg]:n.NOTEQUAL};function ee(C,b){if(b.type===Ti&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===di||b.magFilter===$l||b.magFilter===Wa||b.magFilter===$s||b.minFilter===di||b.minFilter===$l||b.minFilter===Wa||b.minFilter===$s)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ut[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ut[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ut[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Mt[b.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Mt[b.minFilter]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Rt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Yn||b.minFilter!==Wa&&b.minFilter!==$s||b.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ue(C,b){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",T));const Y=b.source;let nt=f.get(Y);nt===void 0&&(nt={},f.set(Y,nt));const Z=k(b);if(Z!==C.__cacheKey){nt[Z]===void 0&&(nt[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),nt[Z].usedTimes++;const zt=nt[C.__cacheKey];zt!==void 0&&(nt[C.__cacheKey].usedTimes--,zt.usedTimes===0&&M(b)),C.__cacheKey=Z,C.__webglTexture=nt[Z].texture}return B}function Se(C,b,B){return Math.floor(Math.floor(C/B)/b)}function de(C,b,B,Y){const Z=C.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,B,Y,b.data);else{Z.sort((ct,wt)=>ct.start-wt.start);let zt=0;for(let ct=1;ct<Z.length;ct++){const wt=Z[zt],qt=Z[ct],Bt=wt.start+wt.count,Et=Se(qt.start,b.width,4),ne=Se(wt.start,b.width,4);qt.start<=Bt+1&&Et===ne&&Se(qt.start+qt.count-1,b.width,4)===Et?wt.count=Math.max(wt.count,qt.start+qt.count-wt.start):(++zt,Z[zt]=qt)}Z.length=zt+1;const dt=n.getParameter(n.UNPACK_ROW_LENGTH),Nt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ft=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let ct=0,wt=Z.length;ct<wt;ct++){const qt=Z[ct],Bt=Math.floor(qt.start/4),Et=Math.ceil(qt.count/4),ne=Bt%b.width,N=Math.floor(Bt/b.width),ft=Et,gt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,ne,N,ft,gt,B,Y,b.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,dt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ft)}}function K(C,b,B){let Y=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=n.TEXTURE_3D);const nt=ue(C,b),Z=b.source;e.bindTexture(Y,C.__webglTexture,n.TEXTURE0+B);const zt=i.get(Z);if(Z.version!==zt.__version||nt===!0){e.activeTexture(n.TEXTURE0+B);const dt=ge.getPrimaries(ge.workingColorSpace),Nt=b.colorSpace===ps?null:ge.getPrimaries(b.colorSpace),Ft=b.colorSpace===ps||dt===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let ct=_(b.image,!1,s.maxTextureSize);ct=Qt(b,ct);const wt=r.convert(b.format,b.colorSpace),qt=r.convert(b.type);let Bt=v(b.internalFormat,wt,qt,b.colorSpace,b.isVideoTexture);ee(Y,b);let Et;const ne=b.mipmaps,N=b.isVideoTexture!==!0,ft=zt.__version===void 0||nt===!0,gt=Z.dataReady,Lt=y(b,ct);if(b.isDepthTexture)Bt=g(b.format===pa,b.type),ft&&(N?e.texStorage2D(n.TEXTURE_2D,1,Bt,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,Bt,ct.width,ct.height,0,wt,qt,null));else if(b.isDataTexture)if(ne.length>0){N&&ft&&e.texStorage2D(n.TEXTURE_2D,Lt,Bt,ne[0].width,ne[0].height);for(let lt=0,et=ne.length;lt<et;lt++)Et=ne[lt],N?gt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,Et.width,Et.height,wt,qt,Et.data):e.texImage2D(n.TEXTURE_2D,lt,Bt,Et.width,Et.height,0,wt,qt,Et.data);b.generateMipmaps=!1}else N?(ft&&e.texStorage2D(n.TEXTURE_2D,Lt,Bt,ct.width,ct.height),gt&&de(b,ct,wt,qt)):e.texImage2D(n.TEXTURE_2D,0,Bt,ct.width,ct.height,0,wt,qt,ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){N&&ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,Bt,ne[0].width,ne[0].height,ct.depth);for(let lt=0,et=ne.length;lt<et;lt++)if(Et=ne[lt],b.format!==pi)if(wt!==null)if(N){if(gt)if(b.layerUpdates.size>0){const Ot=o0(Et.width,Et.height,b.format,b.type);for(const te of b.layerUpdates){const Ue=Et.data.subarray(te*Ot/Et.data.BYTES_PER_ELEMENT,(te+1)*Ot/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,te,Et.width,Et.height,1,wt,Ue)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,Et.width,Et.height,ct.depth,wt,Et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,Bt,Et.width,Et.height,ct.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,Et.width,Et.height,ct.depth,wt,qt,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,Bt,Et.width,Et.height,ct.depth,0,wt,qt,Et.data)}else{N&&ft&&e.texStorage2D(n.TEXTURE_2D,Lt,Bt,ne[0].width,ne[0].height);for(let lt=0,et=ne.length;lt<et;lt++)Et=ne[lt],b.format!==pi?wt!==null?N?gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,Et.width,Et.height,wt,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,Bt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?gt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,Et.width,Et.height,wt,qt,Et.data):e.texImage2D(n.TEXTURE_2D,lt,Bt,Et.width,Et.height,0,wt,qt,Et.data)}else if(b.isDataArrayTexture)if(N){if(ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,Bt,ct.width,ct.height,ct.depth),gt)if(b.layerUpdates.size>0){const lt=o0(ct.width,ct.height,b.format,b.type);for(const et of b.layerUpdates){const Ot=ct.data.subarray(et*lt/ct.data.BYTES_PER_ELEMENT,(et+1)*lt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,ct.width,ct.height,1,wt,qt,Ot)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,wt,qt,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Bt,ct.width,ct.height,ct.depth,0,wt,qt,ct.data);else if(b.isData3DTexture)N?(ft&&e.texStorage3D(n.TEXTURE_3D,Lt,Bt,ct.width,ct.height,ct.depth),gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,wt,qt,ct.data)):e.texImage3D(n.TEXTURE_3D,0,Bt,ct.width,ct.height,ct.depth,0,wt,qt,ct.data);else if(b.isFramebufferTexture){if(ft)if(N)e.texStorage2D(n.TEXTURE_2D,Lt,Bt,ct.width,ct.height);else{let lt=ct.width,et=ct.height;for(let Ot=0;Ot<Lt;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,Bt,lt,et,0,wt,qt,null),lt>>=1,et>>=1}}else if(ne.length>0){if(N&&ft){const lt=Jt(ne[0]);e.texStorage2D(n.TEXTURE_2D,Lt,Bt,lt.width,lt.height)}for(let lt=0,et=ne.length;lt<et;lt++)Et=ne[lt],N?gt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,wt,qt,Et):e.texImage2D(n.TEXTURE_2D,lt,Bt,wt,qt,Et);b.generateMipmaps=!1}else if(N){if(ft){const lt=Jt(ct);e.texStorage2D(n.TEXTURE_2D,Lt,Bt,lt.width,lt.height)}gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,qt,ct)}else e.texImage2D(n.TEXTURE_2D,0,Bt,wt,qt,ct);p(b)&&m(Y),zt.__version=Z.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function st(C,b,B){if(b.image.length!==6)return;const Y=ue(C,b),nt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+B);const Z=i.get(nt);if(nt.version!==Z.__version||Y===!0){e.activeTexture(n.TEXTURE0+B);const zt=ge.getPrimaries(ge.workingColorSpace),dt=b.colorSpace===ps?null:ge.getPrimaries(b.colorSpace),Nt=b.colorSpace===ps||zt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);const Ft=b.isCompressedTexture||b.image[0].isCompressedTexture,ct=b.image[0]&&b.image[0].isDataTexture,wt=[];for(let et=0;et<6;et++)!Ft&&!ct?wt[et]=_(b.image[et],!0,s.maxCubemapSize):wt[et]=ct?b.image[et].image:b.image[et],wt[et]=Qt(b,wt[et]);const qt=wt[0],Bt=r.convert(b.format,b.colorSpace),Et=r.convert(b.type),ne=v(b.internalFormat,Bt,Et,b.colorSpace),N=b.isVideoTexture!==!0,ft=Z.__version===void 0||Y===!0,gt=nt.dataReady;let Lt=y(b,qt);ee(n.TEXTURE_CUBE_MAP,b);let lt;if(Ft){N&&ft&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,ne,qt.width,qt.height);for(let et=0;et<6;et++){lt=wt[et].mipmaps;for(let Ot=0;Ot<lt.length;Ot++){const te=lt[Ot];b.format!==pi?Bt!==null?N?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot,0,0,te.width,te.height,Bt,te.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot,ne,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot,0,0,te.width,te.height,Bt,Et,te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot,ne,te.width,te.height,0,Bt,Et,te.data)}}}else{if(lt=b.mipmaps,N&&ft){lt.length>0&&Lt++;const et=Jt(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,ne,et.width,et.height)}for(let et=0;et<6;et++)if(ct){N?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,wt[et].width,wt[et].height,Bt,Et,wt[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ne,wt[et].width,wt[et].height,0,Bt,Et,wt[et].data);for(let Ot=0;Ot<lt.length;Ot++){const Ue=lt[Ot].image[et].image;N?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot+1,0,0,Ue.width,Ue.height,Bt,Et,Ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot+1,ne,Ue.width,Ue.height,0,Bt,Et,Ue.data)}}else{N?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Bt,Et,wt[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ne,Bt,Et,wt[et]);for(let Ot=0;Ot<lt.length;Ot++){const te=lt[Ot];N?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot+1,0,0,Bt,Et,te.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot+1,ne,Bt,Et,te.image[et])}}}p(b)&&m(n.TEXTURE_CUBE_MAP),Z.__version=nt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Pt(C,b,B,Y,nt,Z){const zt=r.convert(B.format,B.colorSpace),dt=r.convert(B.type),Nt=v(B.internalFormat,zt,dt,B.colorSpace),Ft=i.get(b),ct=i.get(B);if(ct.__renderTarget=b,!Ft.__hasExternalTextures){const wt=Math.max(1,b.width>>Z),qt=Math.max(1,b.height>>Z);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,Z,Nt,wt,qt,b.depth,0,zt,dt,null):e.texImage2D(nt,Z,Nt,wt,qt,0,zt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),at(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,nt,ct.__webglTexture,0,pt(b)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,nt,ct.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(C,b,B){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){const Y=b.depthTexture,nt=Y&&Y.isDepthTexture?Y.type:null,Z=g(b.stencilBuffer,nt),zt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=pt(b);at(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,Z,b.width,b.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,Z,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Z,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,zt,n.RENDERBUFFER,C)}else{const Y=b.textures;for(let nt=0;nt<Y.length;nt++){const Z=Y[nt],zt=r.convert(Z.format,Z.colorSpace),dt=r.convert(Z.type),Nt=v(Z.internalFormat,zt,dt,Z.colorSpace),Ft=pt(b);B&&at(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,Nt,b.width,b.height):at(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft,Nt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Nt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),H(b.depthTexture,0);const nt=Y.__webglTexture,Z=pt(b);if(b.depthTexture.format===da)at(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(b.depthTexture.format===pa)at(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function le(C){const b=i.get(C),B=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const Y=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){const nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",nt)};Y.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=Y}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const Y=C.texture.mipmaps;Y&&Y.length>0?Ut(b.__webglFramebuffer[0],C):Ut(b.__webglFramebuffer,C)}else if(B){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=n.createRenderbuffer(),kt(b.__webglDepthbuffer[Y],C,!1);else{const nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Z)}}else{const Y=C.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),kt(b.__webglDepthbuffer,C,!1);else{const nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(C,b,B){const Y=i.get(C);b!==void 0&&Pt(Y.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&le(C)}function I(C){const b=C.texture,B=i.get(C),Y=i.get(b);C.addEventListener("dispose",A);const nt=C.textures,Z=C.isWebGLCubeRenderTarget===!0,zt=nt.length>1;if(zt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=b.version,o.memory.textures++),Z){B.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[dt]=[];for(let Nt=0;Nt<b.mipmaps.length;Nt++)B.__webglFramebuffer[dt][Nt]=n.createFramebuffer()}else B.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let dt=0;dt<b.mipmaps.length;dt++)B.__webglFramebuffer[dt]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(zt)for(let dt=0,Nt=nt.length;dt<Nt;dt++){const Ft=i.get(nt[dt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&at(C)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let dt=0;dt<nt.length;dt++){const Nt=nt[dt];B.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[dt]);const Ft=r.convert(Nt.format,Nt.colorSpace),ct=r.convert(Nt.type),wt=v(Nt.internalFormat,Ft,ct,Nt.colorSpace,C.isXRRenderTarget===!0),qt=pt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,wt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,B.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),kt(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),ee(n.TEXTURE_CUBE_MAP,b);for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Nt=0;Nt<b.mipmaps.length;Nt++)Pt(B.__webglFramebuffer[dt][Nt],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt);else Pt(B.__webglFramebuffer[dt],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);p(b)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let dt=0,Nt=nt.length;dt<Nt;dt++){const Ft=nt[dt],ct=i.get(Ft);let wt=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(wt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(wt,ct.__webglTexture),ee(wt,Ft),Pt(B.__webglFramebuffer,C,Ft,n.COLOR_ATTACHMENT0+dt,wt,0),p(Ft)&&m(wt)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(dt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,Y.__webglTexture),ee(dt,b),b.mipmaps&&b.mipmaps.length>0)for(let Nt=0;Nt<b.mipmaps.length;Nt++)Pt(B.__webglFramebuffer[Nt],C,b,n.COLOR_ATTACHMENT0,dt,Nt);else Pt(B.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,dt,0);p(b)&&m(dt),e.unbindTexture()}C.depthBuffer&&le(C)}function it(C){const b=C.textures;for(let B=0,Y=b.length;B<Y;B++){const nt=b[B];if(p(nt)){const Z=E(C),zt=i.get(nt).__webglTexture;e.bindTexture(Z,zt),m(Z),e.unbindTexture()}}}const tt=[],Q=[];function J(C){if(C.samples>0){if(at(C)===!1){const b=C.textures,B=C.width,Y=C.height;let nt=n.COLOR_BUFFER_BIT;const Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=i.get(C),dt=b.length>1;if(dt)for(let Ft=0;Ft<b.length;Ft++)e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);const Nt=C.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Ft=0;Ft<b.length;Ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Ft]);const ct=i.get(b[Ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,B,Y,0,0,B,Y,nt,n.NEAREST),c===!0&&(tt.length=0,Q.length=0,tt.push(n.COLOR_ATTACHMENT0+Ft),C.depthBuffer&&C.resolveDepthBuffer===!1&&(tt.push(Z),Q.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Ft=0;Ft<b.length;Ft++){e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Ft]);const ct=i.get(b[Ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,ct,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function pt(C){return Math.min(s.maxSamples,C.samples)}function at(C){const b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function mt(C){const b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Qt(C,b){const B=C.colorSpace,Y=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==co&&B!==ps&&(ge.getTransfer(B)===Ce?(Y!==pi||nt!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function Jt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=F,this.setTexture2D=H,this.setTexture2DArray=X,this.setTexture3D=j,this.setTextureCube=q,this.rebindTextures=Ie,this.setupRenderTarget=I,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=at}function Ey(n,t){function e(i,s=ps){let r;const o=ge.getTransfer(s);if(i===Pi)return n.UNSIGNED_BYTE;if(i===cf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===np)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ip)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===tp)return n.BYTE;if(i===ep)return n.SHORT;if(i===ua)return n.UNSIGNED_SHORT;if(i===af)return n.INT;if(i===ir)return n.UNSIGNED_INT;if(i===Ti)return n.FLOAT;if(i===Da)return n.HALF_FLOAT;if(i===sp)return n.ALPHA;if(i===rp)return n.RGB;if(i===pi)return n.RGBA;if(i===da)return n.DEPTH_COMPONENT;if(i===pa)return n.DEPTH_STENCIL;if(i===_l)return n.RED;if(i===hf)return n.RED_INTEGER;if(i===op)return n.RG;if(i===uf)return n.RG_INTEGER;if(i===ff)return n.RGBA_INTEGER;if(i===Tc||i===Ac||i===Rc||i===Cc)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Tc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Tc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ac)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lu||i===hu||i===uu||i===fu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===lu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===du||i===pu||i===mu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===du||i===pu)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===mu)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gu||i===_u||i===xu||i===vu||i===Mu||i===yu||i===Su||i===Eu||i===bu||i===wu||i===Tu||i===Au||i===Ru||i===Cu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gu)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_u)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xu)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vu)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mu)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yu)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Su)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Eu)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bu)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wu)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tu)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Au)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ru)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cu)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pu||i===Lu||i===Du)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Pu)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Du)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Iu||i===Uu||i===Nu||i===Fu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Iu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Uu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const by=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wy=`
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

}`;class Ty{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Sp(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new es({vertexShader:by,fragmentShader:wy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ay extends vo{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,x=null;const _=typeof XRWebGLBinding<"u",p=new Ty,m={},E=e.getContextAttributes();let v=null,g=null;const y=[],T=[],A=new ot;let R=null;const M=new Ln;M.viewport=new we;const S=new Ln;S.viewport=new we;const P=[M,S],F=new Y2;let V=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let st=y[K];return st===void 0&&(st=new gh,y[K]=st),st.getTargetRaySpace()},this.getControllerGrip=function(K){let st=y[K];return st===void 0&&(st=new gh,y[K]=st),st.getGripSpace()},this.getHand=function(K){let st=y[K];return st===void 0&&(st=new gh,y[K]=st),st.getHandSpace()};function H(K){const st=T.indexOf(K.inputSource);if(st===-1)return;const Pt=y[st];Pt!==void 0&&(Pt.update(K.inputSource,K.frame,l||o),Pt.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",j);for(let K=0;K<y.length;K++){const st=T[K];st!==null&&(T[K]=null,y[K].disconnect(st))}V=null,k=null,p.reset();for(const K in m)delete m[K];t.setRenderTarget(v),d=null,f=null,u=null,s=null,g=null,de.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",X),s.addEventListener("inputsourceschange",j),E.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,kt=null,Ut=null;E.depth&&(Ut=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=E.stencil?pa:da,kt=E.stencil?fa:ir);const le={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(le),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),g=new bs(f.textureWidth,f.textureHeight,{format:pi,type:Pi,depthTexture:new yp(f.textureWidth,f.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Pt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new bs(d.framebufferWidth,d.framebufferHeight,{format:pi,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(K){for(let st=0;st<K.removed.length;st++){const Pt=K.removed[st],kt=T.indexOf(Pt);kt>=0&&(T[kt]=null,y[kt].disconnect(Pt))}for(let st=0;st<K.added.length;st++){const Pt=K.added[st];let kt=T.indexOf(Pt);if(kt===-1){for(let le=0;le<y.length;le++)if(le>=T.length){T.push(Pt),kt=le;break}else if(T[le]===null){T[le]=Pt,kt=le;break}if(kt===-1)break}const Ut=y[kt];Ut&&Ut.connect(Pt)}}const q=new D,ut=new D;function Mt(K,st,Pt){q.setFromMatrixPosition(st.matrixWorld),ut.setFromMatrixPosition(Pt.matrixWorld);const kt=q.distanceTo(ut),Ut=st.projectionMatrix.elements,le=Pt.projectionMatrix.elements,Ie=Ut[14]/(Ut[10]-1),I=Ut[14]/(Ut[10]+1),it=(Ut[9]+1)/Ut[5],tt=(Ut[9]-1)/Ut[5],Q=(Ut[8]-1)/Ut[0],J=(le[8]+1)/le[0],pt=Ie*Q,at=Ie*J,mt=kt/(-Q+J),Qt=mt*-Q;if(st.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Qt),K.translateZ(mt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ut[10]===-1)K.projectionMatrix.copy(st.projectionMatrix),K.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Jt=Ie+mt,C=I+mt,b=pt-Qt,B=at+(kt-Qt),Y=it*I/C*Jt,nt=tt*I/C*Jt;K.projectionMatrix.makePerspective(b,B,Y,nt,Jt,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Rt(K,st){st===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(st.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let st=K.near,Pt=K.far;p.texture!==null&&(p.depthNear>0&&(st=p.depthNear),p.depthFar>0&&(Pt=p.depthFar)),F.near=S.near=M.near=st,F.far=S.far=M.far=Pt,(V!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,k=F.far),F.layers.mask=K.layers.mask|6,M.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;const kt=K.parent,Ut=F.cameras;Rt(F,kt);for(let le=0;le<Ut.length;le++)Rt(Ut[le],kt);Ut.length===2?Mt(F,M,S):F.projectionMatrix.copy(M.projectionMatrix),ee(K,F,kt)};function ee(K,st,Pt){Pt===null?K.matrix.copy(st.matrixWorld):(K.matrix.copy(Pt.matrixWorld),K.matrix.invert(),K.matrix.multiply(st.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(st.projectionMatrix),K.projectionMatrixInverse.copy(st.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ma*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(K){return m[K]};let ue=null;function Se(K,st){if(h=st.getViewerPose(l||o),x=st,h!==null){const Pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(g,d.framebuffer),t.setRenderTarget(g));let kt=!1;Pt.length!==F.cameras.length&&(F.cameras.length=0,kt=!0);for(let I=0;I<Pt.length;I++){const it=Pt[I];let tt=null;if(d!==null)tt=d.getViewport(it);else{const J=u.getViewSubImage(f,it);tt=J.viewport,I===0&&(t.setRenderTargetTextures(g,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(g))}let Q=P[I];Q===void 0&&(Q=new Ln,Q.layers.enable(I),Q.viewport=new we,P[I]=Q),Q.matrix.fromArray(it.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(it.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(tt.x,tt.y,tt.width,tt.height),I===0&&(F.matrix.copy(Q.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),kt===!0&&F.cameras.push(Q)}const Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const I=u.getDepthInformation(Pt[0]);I&&I.isValid&&I.texture&&p.init(I,s.renderState)}if(Ut&&Ut.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let I=0;I<Pt.length;I++){const it=Pt[I].camera;if(it){let tt=m[it];tt||(tt=new Sp,m[it]=tt);const Q=u.getCameraImage(it);tt.sourceTexture=Q}}}}for(let Pt=0;Pt<y.length;Pt++){const kt=T[Pt],Ut=y[Pt];kt!==null&&Ut!==void 0&&Ut.update(kt,st,l||o)}ue&&ue(K,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),x=null}const de=new Np;de.setAnimationLoop(Se),this.setAnimationLoop=function(K){ue=K},this.dispose=function(){}}}const Vs=new Li,Ry=new fe;function Cy(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,pp(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,E,v,g){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,g)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,E,v):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Un&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Un&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const E=t.get(m),v=E.envMap,g=E.envMapRotation;v&&(p.envMap.value=v,Vs.copy(g),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),p.envMapRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(Vs)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,E,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*E,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,E){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Un&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const E=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Py(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,v){const g=v.program;i.uniformBlockBinding(E,g)}function l(E,v){let g=s[E.id];g===void 0&&(x(E),g=h(E),s[E.id]=g,E.addEventListener("dispose",p));const y=v.program;i.updateUBOMapping(E,y);const T=t.render.frame;r[E.id]!==T&&(f(E),r[E.id]=T)}function h(E){const v=u();E.__bindingPointIndex=v;const g=n.createBuffer(),y=E.__size,T=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,y,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,g),g}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const v=s[E.id],g=E.uniforms,y=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,A=g.length;T<A;T++){const R=Array.isArray(g[T])?g[T]:[g[T]];for(let M=0,S=R.length;M<S;M++){const P=R[M];if(d(P,T,M,y)===!0){const F=P.__offset,V=Array.isArray(P.value)?P.value:[P.value];let k=0;for(let H=0;H<V.length;H++){const X=V[H],j=_(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,F+k,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(E,v,g,y){const T=E.value,A=v+"_"+g;if(y[A]===void 0)return typeof T=="number"||typeof T=="boolean"?y[A]=T:y[A]=T.clone(),!0;{const R=y[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return y[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function x(E){const v=E.uniforms;let g=0;const y=16;for(let A=0,R=v.length;A<R;A++){const M=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,P=M.length;S<P;S++){const F=M[S],V=Array.isArray(F.value)?F.value:[F.value];for(let k=0,H=V.length;k<H;k++){const X=V[k],j=_(X),q=g%y,ut=q%j.boundary,Mt=q+ut;g+=ut,Mt!==0&&y-Mt<j.storage&&(g+=y-Mt),F.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=g,g+=j.storage}}}const T=g%y;return T>0&&(g+=y-T),E.__size=g,E.__cache={},this}function _(E){const v={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(v.boundary=4,v.storage=4):E.isVector2?(v.boundary=8,v.storage=8):E.isVector3||E.isColor?(v.boundary=16,v.storage=12):E.isVector4?(v.boundary=16,v.storage=16):E.isMatrix3?(v.boundary=48,v.storage=48):E.isMatrix4?(v.boundary=64,v.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),v}function p(E){const v=E.target;v.removeEventListener("dispose",p);const g=o.indexOf(v.__bindingPointIndex);o.splice(g,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(const E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class Ly{constructor(t={}){const{canvas:e=Cg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const x=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const E=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const g=this;let y=!1;this._outputColorSpace=hn;let T=0,A=0,R=null,M=-1,S=null;const P=new we,F=new we;let V=null;const k=new Zt(0);let H=0,X=e.width,j=e.height,q=1,ut=null,Mt=null;const Rt=new we(0,0,X,j),ee=new we(0,0,X,j);let ue=!1;const Se=new xl;let de=!1,K=!1;const st=new fe,Pt=new D,kt=new we,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function Ie(){return R===null?q:1}let I=i;function it(w,O){return e.getContext(w,O)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${of}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",lt,!1),I===null){const O="webgl2";if(I=it(O,w),I===null)throw it(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let tt,Q,J,pt,at,mt,Qt,Jt,C,b,B,Y,nt,Z,zt,dt,Nt,Ft,ct,wt,qt,Bt,Et,ne;function N(){tt=new Hv(I),tt.init(),Bt=new Ey(I,tt),Q=new Uv(I,tt,t,Bt),J=new yy(I,tt),Q.reversedDepthBuffer&&f&&J.buffers.depth.setReversed(!0),pt=new Wv(I),at=new cy,mt=new Sy(I,tt,J,at,Q,Bt,pt),Qt=new Fv(g),Jt=new kv(g),C=new j2(I),Et=new Dv(I,C),b=new Vv(I,C,pt,Et),B=new qv(I,b,C,pt),ct=new Xv(I,Q,mt),dt=new Nv(at),Y=new ay(g,Qt,Jt,tt,Q,Et,dt),nt=new Cy(g,at),Z=new hy,zt=new gy(tt),Ft=new Lv(g,Qt,Jt,J,B,d,c),Nt=new vy(g,B,Q),ne=new Py(I,pt,Q,J),wt=new Iv(I,tt,pt),qt=new Gv(I,tt,pt),pt.programs=Y.programs,g.capabilities=Q,g.extensions=tt,g.properties=at,g.renderLists=Z,g.shadowMap=Nt,g.state=J,g.info=pt}N();const ft=new Ay(g,I);this.xr=ft,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=tt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=tt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(X,j,!1))},this.getSize=function(w){return w.set(X,j)},this.setSize=function(w,O,G=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,j=O,e.width=Math.floor(w*q),e.height=Math.floor(O*q),G===!0&&(e.style.width=w+"px",e.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(X*q,j*q).floor()},this.setDrawingBufferSize=function(w,O,G){X=w,j=O,q=G,e.width=Math.floor(w*G),e.height=Math.floor(O*G),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(Rt)},this.setViewport=function(w,O,G,W){w.isVector4?Rt.set(w.x,w.y,w.z,w.w):Rt.set(w,O,G,W),J.viewport(P.copy(Rt).multiplyScalar(q).round())},this.getScissor=function(w){return w.copy(ee)},this.setScissor=function(w,O,G,W){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,O,G,W),J.scissor(F.copy(ee).multiplyScalar(q).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(w){J.setScissorTest(ue=w)},this.setOpaqueSort=function(w){ut=w},this.setTransparentSort=function(w){Mt=w},this.getClearColor=function(w){return w.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,G=!0){let W=0;if(w){let z=!1;if(R!==null){const ht=R.texture.format;z=ht===ff||ht===uf||ht===hf}if(z){const ht=R.texture.type,bt=ht===Pi||ht===ir||ht===ua||ht===fa||ht===cf||ht===lf,It=Ft.getClearColor(),Ct=Ft.getClearAlpha(),Xt=It.r,Yt=It.g,Ht=It.b;bt?(x[0]=Xt,x[1]=Yt,x[2]=Ht,x[3]=Ct,I.clearBufferuiv(I.COLOR,0,x)):(_[0]=Xt,_[1]=Yt,_[2]=Ht,_[3]=Ct,I.clearBufferiv(I.COLOR,0,_))}else W|=I.COLOR_BUFFER_BIT}O&&(W|=I.DEPTH_BUFFER_BIT),G&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),Ft.dispose(),Z.dispose(),zt.dispose(),at.dispose(),Qt.dispose(),Jt.dispose(),B.dispose(),Et.dispose(),ne.dispose(),Y.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",xi),ft.removeEventListener("sessionend",pd),Ns.stop()};function gt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const w=pt.autoReset,O=Nt.enabled,G=Nt.autoUpdate,W=Nt.needsUpdate,z=Nt.type;N(),pt.autoReset=w,Nt.enabled=O,Nt.autoUpdate=G,Nt.needsUpdate=W,Nt.type=z}function lt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function et(w){const O=w.target;O.removeEventListener("dispose",et),Ot(O)}function Ot(w){te(w),at.remove(w)}function te(w){const O=at.get(w).programs;O!==void 0&&(O.forEach(function(G){Y.releaseProgram(G)}),w.isShaderMaterial&&Y.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,G,W,z,ht){O===null&&(O=Ut);const bt=z.isMesh&&z.matrixWorld.determinant()<0,It=p1(w,O,G,W,z);J.setMaterial(W,bt);let Ct=G.index,Xt=1;if(W.wireframe===!0){if(Ct=b.getWireframeAttribute(G),Ct===void 0)return;Xt=2}const Yt=G.drawRange,Ht=G.attributes.position;let he=Yt.start*Xt,Re=(Yt.start+Yt.count)*Xt;ht!==null&&(he=Math.max(he,ht.start*Xt),Re=Math.min(Re,(ht.start+ht.count)*Xt)),Ct!==null?(he=Math.max(he,0),Re=Math.min(Re,Ct.count)):Ht!=null&&(he=Math.max(he,0),Re=Math.min(Re,Ht.count));const Xe=Re-he;if(Xe<0||Xe===1/0)return;Et.setup(z,W,It,G,Ct);let Ne,De=wt;if(Ct!==null&&(Ne=C.get(Ct),De=qt,De.setIndex(Ne)),z.isMesh)W.wireframe===!0?(J.setLineWidth(W.wireframeLinewidth*Ie()),De.setMode(I.LINES)):De.setMode(I.TRIANGLES);else if(z.isLine){let Vt=W.linewidth;Vt===void 0&&(Vt=1),J.setLineWidth(Vt*Ie()),z.isLineSegments?De.setMode(I.LINES):z.isLineLoop?De.setMode(I.LINE_LOOP):De.setMode(I.LINE_STRIP)}else z.isPoints?De.setMode(I.POINTS):z.isSprite&&De.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)_a("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))De.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Vt=z._multiDrawStarts,ke=z._multiDrawCounts,me=z._multiDrawCount,zn=Ct?C.get(Ct).bytesPerElement:1,xr=at.get(W).currentProgram.getUniforms();for(let Bn=0;Bn<me;Bn++)xr.setValue(I,"_gl_DrawID",Bn),De.render(Vt[Bn]/zn,ke[Bn])}else if(z.isInstancedMesh)De.renderInstances(he,Xe,z.count);else if(G.isInstancedBufferGeometry){const Vt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ke=Math.min(G.instanceCount,Vt);De.renderInstances(he,Xe,ke)}else De.render(he,Xe)};function Ue(w,O,G){w.transparent===!0&&w.side===Xn&&w.forceSinglePass===!1?(w.side=Un,w.needsUpdate=!0,Ga(w,O,G),w.side=Es,w.needsUpdate=!0,Ga(w,O,G),w.side=Xn):Ga(w,O,G)}this.compile=function(w,O,G=null){G===null&&(G=w),m=zt.get(G),m.init(O),v.push(m),G.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),w!==G&&w.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights();const W=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ht=z.material;if(ht)if(Array.isArray(ht))for(let bt=0;bt<ht.length;bt++){const It=ht[bt];Ue(It,G,z),W.add(It)}else Ue(ht,G,z),W.add(ht)}),m=v.pop(),W},this.compileAsync=function(w,O,G=null){const W=this.compile(w,O,G);return new Promise(z=>{function ht(){if(W.forEach(function(bt){at.get(bt).currentProgram.isReady()&&W.delete(bt)}),W.size===0){z(w);return}setTimeout(ht,10)}tt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Me=null;function Bi(w){Me&&Me(w)}function xi(){Ns.stop()}function pd(){Ns.start()}const Ns=new Np;Ns.setAnimationLoop(Bi),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(w){Me=w,ft.setAnimationLoop(w),w===null?Ns.stop():Ns.start()},ft.addEventListener("sessionstart",xi),ft.addEventListener("sessionend",pd),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(O),O=ft.getCamera()),w.isScene===!0&&w.onBeforeRender(g,w,O,R),m=zt.get(w,v.length),m.init(O),v.push(m),st.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Se.setFromProjectionMatrix(st,Ai,O.reversedDepth),K=this.localClippingEnabled,de=dt.init(this.clippingPlanes,K),p=Z.get(w,E.length),p.init(),E.push(p),ft.enabled===!0&&ft.isPresenting===!0){const ht=g.xr.getDepthSensingMesh();ht!==null&&Yl(ht,O,-1/0,g.sortObjects)}Yl(w,O,0,g.sortObjects),p.finish(),g.sortObjects===!0&&p.sort(ut,Mt),le=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,le&&Ft.addToRenderList(p,w),this.info.render.frame++,de===!0&&dt.beginShadows();const G=m.state.shadowsArray;Nt.render(G,w,O),de===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=p.opaque,z=p.transmissive;if(m.setupLights(),O.isArrayCamera){const ht=O.cameras;if(z.length>0)for(let bt=0,It=ht.length;bt<It;bt++){const Ct=ht[bt];gd(W,z,w,Ct)}le&&Ft.render(w);for(let bt=0,It=ht.length;bt<It;bt++){const Ct=ht[bt];md(p,w,Ct,Ct.viewport)}}else z.length>0&&gd(W,z,w,O),le&&Ft.render(w),md(p,w,O);R!==null&&A===0&&(mt.updateMultisampleRenderTarget(R),mt.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(g,w,O),Et.resetDefaultState(),M=-1,S=null,v.pop(),v.length>0?(m=v[v.length-1],de===!0&&dt.setGlobalState(g.clippingPlanes,m.state.camera)):m=null,E.pop(),E.length>0?p=E[E.length-1]:p=null};function Yl(w,O,G,W){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Se.intersectsSprite(w)){W&&kt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(st);const bt=B.update(w),It=w.material;It.visible&&p.push(w,bt,It,G,kt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Se.intersectsObject(w))){const bt=B.update(w),It=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),kt.copy(w.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),kt.copy(bt.boundingSphere.center)),kt.applyMatrix4(w.matrixWorld).applyMatrix4(st)),Array.isArray(It)){const Ct=bt.groups;for(let Xt=0,Yt=Ct.length;Xt<Yt;Xt++){const Ht=Ct[Xt],he=It[Ht.materialIndex];he&&he.visible&&p.push(w,bt,he,G,kt.z,Ht)}}else It.visible&&p.push(w,bt,It,G,kt.z,null)}}const ht=w.children;for(let bt=0,It=ht.length;bt<It;bt++)Yl(ht[bt],O,G,W)}function md(w,O,G,W){const z=w.opaque,ht=w.transmissive,bt=w.transparent;m.setupLightsView(G),de===!0&&dt.setGlobalState(g.clippingPlanes,G),W&&J.viewport(P.copy(W)),z.length>0&&Va(z,O,G),ht.length>0&&Va(ht,O,G),bt.length>0&&Va(bt,O,G),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function gd(w,O,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new bs(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?Da:Pi,minFilter:$s,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));const ht=m.state.transmissionRenderTarget[W.id],bt=W.viewport||P;ht.setSize(bt.z*g.transmissionResolutionScale,bt.w*g.transmissionResolutionScale);const It=g.getRenderTarget(),Ct=g.getActiveCubeFace(),Xt=g.getActiveMipmapLevel();g.setRenderTarget(ht),g.getClearColor(k),H=g.getClearAlpha(),H<1&&g.setClearColor(16777215,.5),g.clear(),le&&Ft.render(G);const Yt=g.toneMapping;g.toneMapping=xs;const Ht=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),de===!0&&dt.setGlobalState(g.clippingPlanes,W),Va(w,G,W),mt.updateMultisampleRenderTarget(ht),mt.updateRenderTargetMipmap(ht),tt.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Re=0,Xe=O.length;Re<Xe;Re++){const Ne=O[Re],De=Ne.object,Vt=Ne.geometry,ke=Ne.material,me=Ne.group;if(ke.side===Xn&&De.layers.test(W.layers)){const zn=ke.side;ke.side=Un,ke.needsUpdate=!0,_d(De,G,W,Vt,ke,me),ke.side=zn,ke.needsUpdate=!0,he=!0}}he===!0&&(mt.updateMultisampleRenderTarget(ht),mt.updateRenderTargetMipmap(ht))}g.setRenderTarget(It,Ct,Xt),g.setClearColor(k,H),Ht!==void 0&&(W.viewport=Ht),g.toneMapping=Yt}function Va(w,O,G){const W=O.isScene===!0?O.overrideMaterial:null;for(let z=0,ht=w.length;z<ht;z++){const bt=w[z],It=bt.object,Ct=bt.geometry,Xt=bt.group;let Yt=bt.material;Yt.allowOverride===!0&&W!==null&&(Yt=W),It.layers.test(G.layers)&&_d(It,O,G,Ct,Yt,Xt)}}function _d(w,O,G,W,z,ht){w.onBeforeRender(g,O,G,W,z,ht),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(g,O,G,W,w,ht),z.transparent===!0&&z.side===Xn&&z.forceSinglePass===!1?(z.side=Un,z.needsUpdate=!0,g.renderBufferDirect(G,O,W,z,w,ht),z.side=Es,z.needsUpdate=!0,g.renderBufferDirect(G,O,W,z,w,ht),z.side=Xn):g.renderBufferDirect(G,O,W,z,w,ht),w.onAfterRender(g,O,G,W,z,ht)}function Ga(w,O,G){O.isScene!==!0&&(O=Ut);const W=at.get(w),z=m.state.lights,ht=m.state.shadowsArray,bt=z.state.version,It=Y.getParameters(w,z.state,ht,O,G),Ct=Y.getProgramCacheKey(It);let Xt=W.programs;W.environment=w.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(w.isMeshStandardMaterial?Jt:Qt).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Xt===void 0&&(w.addEventListener("dispose",et),Xt=new Map,W.programs=Xt);let Yt=Xt.get(Ct);if(Yt!==void 0){if(W.currentProgram===Yt&&W.lightsStateVersion===bt)return vd(w,It),Yt}else It.uniforms=Y.getUniforms(w),w.onBeforeCompile(It,g),Yt=Y.acquireProgram(It,Ct),Xt.set(Ct,Yt),W.uniforms=It.uniforms;const Ht=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ht.clippingPlanes=dt.uniform),vd(w,It),W.needsLights=g1(w),W.lightsStateVersion=bt,W.needsLights&&(Ht.ambientLightColor.value=z.state.ambient,Ht.lightProbe.value=z.state.probe,Ht.directionalLights.value=z.state.directional,Ht.directionalLightShadows.value=z.state.directionalShadow,Ht.spotLights.value=z.state.spot,Ht.spotLightShadows.value=z.state.spotShadow,Ht.rectAreaLights.value=z.state.rectArea,Ht.ltc_1.value=z.state.rectAreaLTC1,Ht.ltc_2.value=z.state.rectAreaLTC2,Ht.pointLights.value=z.state.point,Ht.pointLightShadows.value=z.state.pointShadow,Ht.hemisphereLights.value=z.state.hemi,Ht.directionalShadowMap.value=z.state.directionalShadowMap,Ht.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ht.spotShadowMap.value=z.state.spotShadowMap,Ht.spotLightMatrix.value=z.state.spotLightMatrix,Ht.spotLightMap.value=z.state.spotLightMap,Ht.pointShadowMap.value=z.state.pointShadowMap,Ht.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=Yt,W.uniformsList=null,Yt}function xd(w){if(w.uniformsList===null){const O=w.currentProgram.getUniforms();w.uniformsList=Pc.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function vd(w,O){const G=at.get(w);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function p1(w,O,G,W,z){O.isScene!==!0&&(O=Ut),mt.resetTextureUnits();const ht=O.fog,bt=W.isMeshStandardMaterial?O.environment:null,It=R===null?g.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:co,Ct=(W.isMeshStandardMaterial?Jt:Qt).get(W.envMap||bt),Xt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Yt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ht=!!G.morphAttributes.position,he=!!G.morphAttributes.normal,Re=!!G.morphAttributes.color;let Xe=xs;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Xe=g.toneMapping);const Ne=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,De=Ne!==void 0?Ne.length:0,Vt=at.get(W),ke=m.state.lights;if(de===!0&&(K===!0||w!==S)){const En=w===S&&W.id===M;dt.setState(W,w,En)}let me=!1;W.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==ke.state.version||Vt.outputColorSpace!==It||z.isBatchedMesh&&Vt.batching===!1||!z.isBatchedMesh&&Vt.batching===!0||z.isBatchedMesh&&Vt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Vt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Vt.instancing===!1||!z.isInstancedMesh&&Vt.instancing===!0||z.isSkinnedMesh&&Vt.skinning===!1||!z.isSkinnedMesh&&Vt.skinning===!0||z.isInstancedMesh&&Vt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Vt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Vt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Vt.instancingMorph===!1&&z.morphTexture!==null||Vt.envMap!==Ct||W.fog===!0&&Vt.fog!==ht||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==dt.numPlanes||Vt.numIntersection!==dt.numIntersection)||Vt.vertexAlphas!==Xt||Vt.vertexTangents!==Yt||Vt.morphTargets!==Ht||Vt.morphNormals!==he||Vt.morphColors!==Re||Vt.toneMapping!==Xe||Vt.morphTargetsCount!==De)&&(me=!0):(me=!0,Vt.__version=W.version);let zn=Vt.currentProgram;me===!0&&(zn=Ga(W,O,z));let xr=!1,Bn=!1,Co=!1;const He=zn.getUniforms(),$n=Vt.uniforms;if(J.useProgram(zn.program)&&(xr=!0,Bn=!0,Co=!0),W.id!==M&&(M=W.id,Bn=!0),xr||S!==w){J.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),He.setValue(I,"projectionMatrix",w.projectionMatrix),He.setValue(I,"viewMatrix",w.matrixWorldInverse);const Pn=He.map.cameraPosition;Pn!==void 0&&Pn.setValue(I,Pt.setFromMatrixPosition(w.matrixWorld)),Q.logarithmicDepthBuffer&&He.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&He.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Bn=!0,Co=!0)}if(z.isSkinnedMesh){He.setOptional(I,z,"bindMatrix"),He.setOptional(I,z,"bindMatrixInverse");const En=z.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),He.setValue(I,"boneTexture",En.boneTexture,mt))}z.isBatchedMesh&&(He.setOptional(I,z,"batchingTexture"),He.setValue(I,"batchingTexture",z._matricesTexture,mt),He.setOptional(I,z,"batchingIdTexture"),He.setValue(I,"batchingIdTexture",z._indirectTexture,mt),He.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&He.setValue(I,"batchingColorTexture",z._colorsTexture,mt));const jn=G.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&ct.update(z,G,zn),(Bn||Vt.receiveShadow!==z.receiveShadow)&&(Vt.receiveShadow=z.receiveShadow,He.setValue(I,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&($n.envMap.value=Ct,$n.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&($n.envMapIntensity.value=O.environmentIntensity),Bn&&(He.setValue(I,"toneMappingExposure",g.toneMappingExposure),Vt.needsLights&&m1($n,Co),ht&&W.fog===!0&&nt.refreshFogUniforms($n,ht),nt.refreshMaterialUniforms($n,W,q,j,m.state.transmissionRenderTarget[w.id]),Pc.upload(I,xd(Vt),$n,mt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Pc.upload(I,xd(Vt),$n,mt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&He.setValue(I,"center",z.center),He.setValue(I,"modelViewMatrix",z.modelViewMatrix),He.setValue(I,"normalMatrix",z.normalMatrix),He.setValue(I,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const En=W.uniformsGroups;for(let Pn=0,Zl=En.length;Pn<Zl;Pn++){const Fs=En[Pn];ne.update(Fs,zn),ne.bind(Fs,zn)}}return zn}function m1(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function g1(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,O,G){const W=at.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),at.get(w.texture).__webglTexture=O,at.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){const G=at.get(w);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0};const _1=I.createFramebuffer();this.setRenderTarget=function(w,O=0,G=0){R=w,T=O,A=G;let W=!0,z=null,ht=!1,bt=!1;if(w){const Ct=at.get(w);if(Ct.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(Ct.__webglFramebuffer===void 0)mt.setupRenderTarget(w);else if(Ct.__hasExternalTextures)mt.rebindTextures(w,at.get(w.texture).__webglTexture,at.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ht=w.depthTexture;if(Ct.__boundDepthTexture!==Ht){if(Ht!==null&&at.has(Ht)&&(w.width!==Ht.image.width||w.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(w)}}const Xt=w.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(bt=!0);const Yt=at.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Yt[O])?z=Yt[O][G]:z=Yt[O],ht=!0):w.samples>0&&mt.useMultisampledRTT(w)===!1?z=at.get(w).__webglMultisampledFramebuffer:Array.isArray(Yt)?z=Yt[G]:z=Yt,P.copy(w.viewport),F.copy(w.scissor),V=w.scissorTest}else P.copy(Rt).multiplyScalar(q).floor(),F.copy(ee).multiplyScalar(q).floor(),V=ue;if(G!==0&&(z=_1),J.bindFramebuffer(I.FRAMEBUFFER,z)&&W&&J.drawBuffers(w,z),J.viewport(P),J.scissor(F),J.setScissorTest(V),ht){const Ct=at.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ct.__webglTexture,G)}else if(bt){const Ct=O;for(let Xt=0;Xt<w.textures.length;Xt++){const Yt=at.get(w.textures[Xt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Xt,Yt.__webglTexture,G,Ct)}}else if(w!==null&&G!==0){const Ct=at.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ct.__webglTexture,G)}M=-1},this.readRenderTargetPixels=function(w,O,G,W,z,ht,bt,It=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=at.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(Ct=Ct[bt]),Ct){J.bindFramebuffer(I.FRAMEBUFFER,Ct);try{const Xt=w.textures[It],Yt=Xt.format,Ht=Xt.type;if(!Q.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-W&&G>=0&&G<=w.height-z&&(w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+It),I.readPixels(O,G,W,z,Bt.convert(Yt),Bt.convert(Ht),ht))}finally{const Xt=R!==null?at.get(R).__webglFramebuffer:null;J.bindFramebuffer(I.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(w,O,G,W,z,ht,bt,It=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=at.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(Ct=Ct[bt]),Ct)if(O>=0&&O<=w.width-W&&G>=0&&G<=w.height-z){J.bindFramebuffer(I.FRAMEBUFFER,Ct);const Xt=w.textures[It],Yt=Xt.format,Ht=Xt.type;if(!Q.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const he=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,he),I.bufferData(I.PIXEL_PACK_BUFFER,ht.byteLength,I.STREAM_READ),w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+It),I.readPixels(O,G,W,z,Bt.convert(Yt),Bt.convert(Ht),0);const Re=R!==null?at.get(R).__webglFramebuffer:null;J.bindFramebuffer(I.FRAMEBUFFER,Re);const Xe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Pg(I,Xe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,he),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ht),I.deleteBuffer(he),I.deleteSync(Xe),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,G=0){const W=Math.pow(2,-G),z=Math.floor(w.image.width*W),ht=Math.floor(w.image.height*W),bt=O!==null?O.x:0,It=O!==null?O.y:0;mt.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,bt,It,z,ht),J.unbindTexture()};const x1=I.createFramebuffer(),v1=I.createFramebuffer();this.copyTextureToTexture=function(w,O,G=null,W=null,z=0,ht=null){ht===null&&(z!==0?(_a("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=z,z=0):ht=0);let bt,It,Ct,Xt,Yt,Ht,he,Re,Xe;const Ne=w.isCompressedTexture?w.mipmaps[ht]:w.image;if(G!==null)bt=G.max.x-G.min.x,It=G.max.y-G.min.y,Ct=G.isBox3?G.max.z-G.min.z:1,Xt=G.min.x,Yt=G.min.y,Ht=G.isBox3?G.min.z:0;else{const jn=Math.pow(2,-z);bt=Math.floor(Ne.width*jn),It=Math.floor(Ne.height*jn),w.isDataArrayTexture?Ct=Ne.depth:w.isData3DTexture?Ct=Math.floor(Ne.depth*jn):Ct=1,Xt=0,Yt=0,Ht=0}W!==null?(he=W.x,Re=W.y,Xe=W.z):(he=0,Re=0,Xe=0);const De=Bt.convert(O.format),Vt=Bt.convert(O.type);let ke;O.isData3DTexture?(mt.setTexture3D(O,0),ke=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(mt.setTexture2DArray(O,0),ke=I.TEXTURE_2D_ARRAY):(mt.setTexture2D(O,0),ke=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);const me=I.getParameter(I.UNPACK_ROW_LENGTH),zn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),xr=I.getParameter(I.UNPACK_SKIP_PIXELS),Bn=I.getParameter(I.UNPACK_SKIP_ROWS),Co=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ne.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ne.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Xt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Yt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ht);const He=w.isDataArrayTexture||w.isData3DTexture,$n=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){const jn=at.get(w),En=at.get(O),Pn=at.get(jn.__renderTarget),Zl=at.get(En.__renderTarget);J.bindFramebuffer(I.READ_FRAMEBUFFER,Pn.__webglFramebuffer),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,Zl.__webglFramebuffer);for(let Fs=0;Fs<Ct;Fs++)He&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,at.get(w).__webglTexture,z,Ht+Fs),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,at.get(O).__webglTexture,ht,Xe+Fs)),I.blitFramebuffer(Xt,Yt,bt,It,he,Re,bt,It,I.DEPTH_BUFFER_BIT,I.NEAREST);J.bindFramebuffer(I.READ_FRAMEBUFFER,null),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||at.has(w)){const jn=at.get(w),En=at.get(O);J.bindFramebuffer(I.READ_FRAMEBUFFER,x1),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,v1);for(let Pn=0;Pn<Ct;Pn++)He?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,jn.__webglTexture,z,Ht+Pn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,jn.__webglTexture,z),$n?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,En.__webglTexture,ht,Xe+Pn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,En.__webglTexture,ht),z!==0?I.blitFramebuffer(Xt,Yt,bt,It,he,Re,bt,It,I.COLOR_BUFFER_BIT,I.NEAREST):$n?I.copyTexSubImage3D(ke,ht,he,Re,Xe+Pn,Xt,Yt,bt,It):I.copyTexSubImage2D(ke,ht,he,Re,Xt,Yt,bt,It);J.bindFramebuffer(I.READ_FRAMEBUFFER,null),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else $n?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(ke,ht,he,Re,Xe,bt,It,Ct,De,Vt,Ne.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(ke,ht,he,Re,Xe,bt,It,Ct,De,Ne.data):I.texSubImage3D(ke,ht,he,Re,Xe,bt,It,Ct,De,Vt,Ne):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ht,he,Re,bt,It,De,Vt,Ne.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ht,he,Re,Ne.width,Ne.height,De,Ne.data):I.texSubImage2D(I.TEXTURE_2D,ht,he,Re,bt,It,De,Vt,Ne);I.pixelStorei(I.UNPACK_ROW_LENGTH,me),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,zn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,xr),I.pixelStorei(I.UNPACK_SKIP_ROWS,Bn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Co),ht===0&&O.generateMipmaps&&I.generateMipmap(ke),J.unbindTexture()},this.initRenderTarget=function(w){at.get(w).__webglFramebuffer===void 0&&mt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?mt.setTextureCube(w,0):w.isData3DTexture?mt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?mt.setTexture2DArray(w,0):mt.setTexture2D(w,0),J.unbindTexture()},this.resetState=function(){T=0,A=0,R=null,J.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}}function Dy(n){const t=document.createElement("canvas");t.width=1024,t.height=512;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,512);for(const[o,a]of[[0,"#2452a2"],[.28,"#54a5ea"],[.415,"#90cdf8"],[.475,"#cce4f6"],[.5,"#ffdfad"],[.54,"#a2b095"],[1,"#485746"]])i.addColorStop(o,a);e.fillStyle=i,e.fillRect(0,0,1024,512);for(let o=0;o<42;o++){const a=o*173%1024,c=95+o*47%144;for(let l=0;l<7;l++){const h=a+10*l,u=9+9*Math.sin(l*.5)+5*Math.sin(o+3*l),f=e.createRadialGradient(h,c,1,h,c,u);f.addColorStop(0,"#ffffffe0"),f.addColorStop(.52,"#fff9ec96"),f.addColorStop(1,"#ffffff00"),e.fillStyle=f,e.globalAlpha=.44,e.fillRect(h-u,c-u,2*u,2*u)}}e.globalAlpha=1;const s=e.createRadialGradient(108,112,3,108,112,80);s.addColorStop(0,"#fffffa"),s.addColorStop(.14,"#fffde6"),s.addColorStop(.19,"#fff6cab0"),s.addColorStop(.47,"#ffeabe47"),s.addColorStop(1,"#ffffef00"),e.fillStyle=s,e.fillRect(28,32,160,160);const r=new dr(t);r.mapping=zc,r.colorSpace=hn,n.background=n.environment=r,n.environmentIntensity=.64}function Iy(){const n=new Uint8Array(65536);let t=19;for(let s=0;s<n.length;s++)t=t*16807%2147483647,n[s]=t%256;const e=new vp(n,256,256,_l);e.wrapS=e.wrapT=ha,e.minFilter=ng,e.generateMipmaps=!0,e.magFilter=di,e.needsUpdate=!0;const i=new dn({vertexColors:!0,roughness:.89});return i.onBeforeCompile=s=>{s.uniforms.grain={value:e},s.vertexShader=`varying vec3 land;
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
 `)},i}function kp(n){n=n.flatMap(([h,u],f)=>{const[d,x]=n[(f+n.length-1)%n.length],[_,p]=n[(f+1)%n.length];return[[(d+4*h+_)/6,(x+4*u+p)/6],[(h+_)/2,(u+p)/2]]});const t=new Ml(n.map(([h,u])=>new D(h,0,u)),!0);t.arcLengthDivisions=4096;const e=t.getLength(),i=Math.ceil(e/2),s=e/i,r=t.getSpacedPoints(i),o=new Map,a=h=>Math.floor(h/20);for(let h=0;h<i;h++){const u=r[h],f=r[h+1];for(let d=a(Math.min(u.x,f.x)-16);d<=a(Math.max(u.x,f.x)+16);d++)for(let x=a(Math.min(u.z,f.z)-16);x<=a(Math.max(u.z,f.z)+16);x++){const _=d*256+x;o.has(_)||o.set(_,[]),o.get(_).push(h)}}function c(h,u,f=!1){const d=o.get(a(h)*256+a(u));if(!d)return 1e3;let x=1/0,_=0;for(const p of d){const m=r[p],E=r[p+1],v=E.x-m.x,g=E.z-m.z,y=h-m.x,T=u-m.z,A=Math.max(0,Math.min(1,(y*v+T*g)/(v*v+g*g))),R=(y-v*A)**2+(T-g*A)**2;R<x&&(x=R,_=(p+A)*s)}return f?_:Math.sqrt(x)}function l(h,u=0){const f=Be.euclideanModulo(h,e)/s,d=Math.min(i-1,Math.floor(f)),x=f-d,_=r[d],p=r[d+1],m=r[(d+i-1)%i],E=r[(d+2)%i],v=Math.atan2((p.x-m.x)*(1-x)+(E.x-_.x)*x,(p.z-m.z)*(1-x)+(E.z-_.z)*x);return[_.x+(p.x-_.x)*x+u*Math.cos(v),_.z+(p.z-_.z)*x-u*Math.sin(v),v]}return{lap:e,route:l,nearest:c,samples:r}}const fo=kp([[425,-350],[425,-300],[407,-252],[360,-222],[368,-173],[400,-139],[375,-103],[304,-110],[251,-154],[258,-217],[311,-262],[315,-300],[258,-343],[248,-403],[294,-438],[347,-414],[360,-464],[283,-513],[261,-567],[300,-602],[391,-589],[425,-531],[425,-469],[425,-400]]),ns=kp([[0,48],[0,66],[0,107],[-28,148],[-62,188],[-51,224],[-19,267],[-34,307],[-92,343],[-84,387],[-30,433],[-30,500],[-93,553],[-174,530],[-203,472],[-161,406],[-170,363],[-206,321],[-186,264],[-125,236],[-120,191],[-184,139],[-193,77],[-151,34],[-102,57],[-81,112],[-50,103],[-46,54],[-28,29],[0,30]]),$t=new Ia,Wt=new re;Dy($t);const Uy=Iy();$t.fog=new xf(13887214,.0062);$t.add(Wt,new yl(14939391,12884355,1.35));const Ii=new uo(16772559,2.85);Ii.position.set(-45,70,35);$t.add(Ii,Ii.target);Ii.castShadow=!0;Object.assign(Ii.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:160});Ii.shadow.mapSize.set(2048,2048);Ii.shadow.normalBias=.035;Ii.shadow.radius=2;function Ny(n){Ii.target.position.copy(n),Ii.position.copy(n).add(new D(-45,70,35))}const $=Math.PI,be=Be.clamp,St=2700352,Gt=1119516,_t=16184287,ce=16734497,an=2247016,Fy=new Ds,Lh=new Map;function U(n,t,e,i,s,r,o,a,c=Fy){const l=n===Wt?a+16777216:a;Lh.has(l)||Lh.set(l,new dn({color:a,roughness:a===an?.16:a===St?.36:a===Gt?.89:n===Wt?.72:.38,metalness:a===an?.56:a===St?.54:.12}));const h=Lh.get(l);h.userData.finish||(h.userData.finish=!0,h.onBeforeCompile=f=>{f.vertexShader=`varying float edgeLight;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        edgeLight = clamp(position.y + .5, 0., 1.);`),f.fragmentShader=`varying float edgeLight;
`+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb *= mix(vec3(.83,.86,.90),vec3(1.06,1.035,1.),edgeLight);`).replace("#include <opaque_fragment>",`float edge = 1.0-max(0.,dot(normal,normalize(vViewPosition)));
        float rim = edge*edge*edge;
        float skyFacing = smoothstep(-.4,.75,(vec4(normal,0.) * viewMatrix).y);
        outgoingLight *= mix(vec3(.86,.87,.94),vec3(1.05,1.03,1.),skyFacing);
        outgoingLight += mix(vec3(.045,.065,.09),vec3(.16,.2,.26),skyFacing)*rim;
        #include <opaque_fragment>`)});const u=new pe(c,h);return u.position.set(t,e,i),u.scale.set(s,r,o),u.castShadow=u.receiveShadow=!0,n.add(u),u}function jt(n,t,e,i,s,r,o,a=0,c="#132032"){const l=document.createElement("canvas");l.width=1024,l.height=192;const h=l.getContext("2d");h.fillStyle=c,h.fillRect(0,0,1024,192),h.fillStyle="#ff702e",h.fillRect(0,170,1024,22),h.font="italic 1000 130px Arial",h.textAlign="center",h.fillStyle="white",h.fillText(t,512,138,950);const u=new dr(l);u.colorSpace=hn;const f=new pe(new ai(r,o),new Sn({map:u}));f.position.set(e,i,s),f.rotation.y=a,n.add(f)}const On=[];function ye(n,t,e,i,s,r,o=0){return On.push([n,t,e/2,i/2,o+s+1]),U(Wt,n,o+s/2,t,e,s,i,r)}const bl=[];function Oy(n,t){let e=0;for(const[i,s,r,o,a,c,l]of sm(n,t)){const h=n-i,u=t-s;if(Math.abs(h)>5||Math.abs(u)>5)continue;const f=Math.max(0,Math.abs(h*c-u*l)-r),d=Math.max(0,Math.abs(h*l+u*c)-o);e=Math.max(e,a*Math.max(0,1-Math.hypot(f,d)/1.12))}return e}const ni={west:-230,east:460,north:-653,south:900};function vs(n,t,e,i=0,s=!1,r=!1,o=!1){return!o&&t>500&&i<1&&pr(n,t)<e&&!Eo(n,t)||!s&&(r||i<1)&&sm(n,t).some(([a,c,l,h,u,f,d])=>Math.hypot(Math.max(0,Math.abs((n-a)*f-(t-c)*d)-l),Math.max(0,Math.abs((n-a)*d+(t-c)*f)-h))<e)||n<ni.west+e||n>ni.east-e||t<ni.north+e||t>ni.south-e||$y(n,t).some(([a,c,l,h,u=10])=>i<=u&&Math.hypot(Math.max(0,Math.abs(a-n)-l),Math.max(0,Math.abs(c-t)-h))<e)}const ss=(n,t)=>ns.nearest(n,t),$i={x:140,z:706,radius:Math.sqrt(172*450/$)};function ws(n){const t=Be.smoothstep(1+Math.cos(n),.045,.33),e=22*Math.sin(3*n+.6)+12*Math.cos(5*n-.8)+7*Math.sin(9*n)+3*Math.cos(16*n);return $i.radius+t*be(e,-36,Math.cos(n)>.8?20:34)}function pr(n,t){return Math.hypot(n-$i.x,t-$i.z)-ws(Math.atan2(n-$i.x,t-$i.z))}function Eo(n,t){return Math.abs(n-140)<1.9&&t>=544&&t<=565}function ya(n){return Lf(n)+Math.sin((n-220)*.049)*be((n-220)/40,0,1)*9}function wl(n){return 235+7*Math.sin((n-350)*.05)}function Fa(n,t){if(n<=350)return Math.min(Math.abs(t-ya(n)),Math.abs(t-wl(n)));const e=(ya(350)+235)/2;return Math.abs(Math.hypot(n-350,t-e)-(235-e))}function Cf(n){return 140+12*Math.sin((n-540)*.039)*be((540-n)/40,0,1)}const Tl=[[-118,302,26,19],[-112,462,24,16],[-121,347,12,16],[-108,417,15,12],[-145,284,12,13]];function Hp(n,t){return Tl.slice(0,2).some(([e,i,s,r])=>Math.hypot((n-e)/s,(t-i)/r)<1.07)}const Vp=[...Tl,[0,36,5.6,7],[0,96,6,9],...Array.from({length:18},(n,t)=>{const[e,i]=ns.route(105+t*(ns.lap-160)/18);return[e,i,5+t%2,5+t%3]})];function Gc(n,t){return 1+.09*Math.sin(3*n+t)+.065*Math.cos(7*n-t)}function bo(n,t){if(n>9||n<-225||t<16||t>565)return 0;for(const[e,i,s,r]of Vp){if(Math.abs(n-e)>s*1.2||Math.abs(t-i)>r*1.2)continue;const o=(n-e)/s,a=(t-i)/r;if(!(Math.hypot(o,a)/Gc(Math.atan2(a,o),e)>=1.08))return .36*(1-Be.smoothstep(Math.hypot(o,a)/Gc(Math.atan2(a,o),e),.45,1.08))}return 0}function se(n,t){return Pf(n,t)-bo(n,t)}function Pf(n,t){if(n>230&&t>15&&t<460){const a=Be.smoothstep,c=a(n,230,395)*a(t,15,105)*(1-a(t,260,460)),l=12*Math.sin(.071*n)*Math.cos(.051*t)+5*Math.sin(.14*t+.08*n);return c*(39+a(Fa(n,t),5,36)*(7+l))}if(t<20||t>573||n>12||n<-225)return 0;const e=ss(n,t);if(e>13)return 0;const i=(1-Be.smoothstep(e,6,13))*Be.smoothstep(t,20,32),s=i*Be.smoothstep(e,4,10)*1.5;if(t>156||n<-85){const a=2.3*(1-Math.cos((t-265)*$/19.5)),c=Be.smoothstep(t,265,280)*(1-Be.smoothstep(t,445,460));return s+i*(a*c+2.6*Math.sin(t*.09+n*.035)**2*(1-c))}const r=be((t-54)/13,0,1)*be((71-t)/4,0,1)*3.6*be((11-Math.abs(n))/4,0,1),o=be((18-Math.abs(n+52))/9,0,1)*Math.max(0,1+Math.cos((t-82)*.074))*3.2;return s+r+o*i}let Dh=42;function Te(){return Dh=Dh*16807%2147483647,Dh/2147483647}function Lf(n){return 115+3*Math.sin((n-18)*.1)}function Al(n,t){return n>15&&t>20&&Math.abs(Math.hypot((n-114)*1.3,t-157)-120)<4||n>=38&&Fa(n,t)<4.4||t>=229&&t<544&&Math.abs(n-Cf(t))<4||Math.abs(n-38)<3&&t>116&&t<245||t>13&&t<117&&Math.abs(n-(16+2*Math.sin(t*.12)))<2.8||t>46&&t<117&&Math.abs(n-38+3*Math.sin((t-46)*.11))<3||n>14&&n<93&&Math.abs(t-Lf(n))<3||t>10&&t<15&&n>15&&n<39}for(let n=-240;n<460;n+=120)for(let t=-660;t<900;t+=120){const e=t<-60||t===-60&&n>=0?8:t>=540?48:80,i=new ai(120,120,e,e).rotateX(-$/2).translate(n+60,0,t+60),s=i.attributes.position,r=[];for(let a=0;a<s.count;a++){const c=s.getX(a),l=s.getZ(a),h=ss(c,l);s.setY(a,se(c,l));const u=l>516&&pr(c,l)<(l<580&&Math.abs(c-140)<80?23:5)?15913106:Al(c,l)?12554332:c>230&&l>15&&l<460&&se(c,l)>15?se(c,l)>50?15398394:7832968:l<15&&c<231?5331302:h<8||Math.abs(c)<9&&l<55?h<5&&h>3?7358513:10974800:8557652;Te(),r.push(...new Zt(u).multiplyScalar(.96+.08*Math.sin(c*12.98+l*2.675)).toArray())}i.setAttribute("color",new xe(r,3)),i.computeVertexNormals();const o=new pe(i,Uy);o.receiveShadow=!0,$t.add(o)}const L=(...n)=>U(Wt,...n),cn=new Ua(.5);for(let n=0;n<78;n++){const t=n*2*$/78,e=24+Te()*55;L(115+620*Math.cos(t),-5,120+1250*Math.sin(t),80,e*2,76,6781315,cn)}function rs(n,t){const e=se(n,t);ye(n,t,.55,.55,4,6635565,e),On.push([n,t,1.65,1.65,e+8]);for(let i=0;i<3;i++)L(n,e+3+i,t,4-i,3.8,4-i,[2380613,3436634,6656084][i],cn)}for(let n=0;n<220;n++){const t=Te()*224-112,e=22+Te()*127;if(!(t>9&&(e<123||t>51||Math.abs(t-38)<8))&&!(Math.abs(ss(t,e))<11||Math.abs(t)<13&&e<58))if(n%3===0)rs(t,e);else{const i=1+Te()*4;bl.push([t,e,i*.24,i*.24,i*.29,1,0]),L(t,se(t,e),e,i,i*.58,i,7826274,cn).rotation.y=n}}for(let n=0;n<Math.floor(ns.lap/6);n++)for(const t of[-1,1]){const[e,i,s]=ns.route(n*6,t*9.3);if(i<50&&e>-16||ss(e,i)<7)continue;const r=n%8>=5,o=r?.55:.26,a=r?4.7:.26;L(e,se(e,i)+.49,i,o,.98,a,n%2?_t:ce).rotation.y=s,r||L(e,se(e,i)+.91,i,.29,.2,.29,n%2?ce:_t),bl.push([e,i,o/2,a/2,1,Math.cos(s),Math.sin(s)])}jt(Wt,"AIR TIME",-10,3,51,6,1.2,$);for(let n=0;n<5;n++)for(const t of[-1,1])L(t*1.3,se(1,56+n*2)+.08,56+n*2,3,.04,.45,_t).rotation.set(-.26,t*.45,0,"XYZ");const wo=[[-125,-90],[125,-290],[-75,-530]],Gp=[[-75,-210,"FEUERWEHR",15157046,10],[75,-490,"POLIZEI",1336782,13],[125,-170,"STUDIO • MODE",16205736,32],[-25,-410,"DR. FUNKE",7874237,43]];for(let n=-200;n<=200;n+=50){for(let t=-646;t<-15;t+=6)Math.abs((t+30)%40)>6&&Math.abs((t+30)%40)<34&&L(n,.025,t,.18,.025,3,_t);if(n!==200)for(let t=-610;t<=-50;t+=40){const e=n+25;if([...wo,...Gp,[-25,-330],[25,-50]].some(([r,o])=>e===r&&t===o))continue;const i=e===75&&t===-170;if(i||e===-25&&t===-210){const r=i?83:-33,o=i?67:-17;ye(o,t,13,17,17,5531783);for(let l=2;l<17;l+=3)L(o,l,t,13.2,1.5,17.2,an);L(o,17.3,t,9,.6,11,St);const a=i?16722330:16728883,c=2612223;L(r,.02,t,15,.04,19,2109514),ye(r,t-9,15,.5,7,St);for(const l of[-1,1]){ye(r+l*7.25,t,.5,18,7,1646904),ye(r+l*4.9,t+8.8,5.1,.42,6,1581880),L(r+l*4.9,2.8,t+9.04,4.6,3.8,.1,an),L(r+l*2.45,2.5,t+9.08,.22,5,.22,a);for(let h=-8;h<=8;h+=2)L(r+l*6.92,2.8,t+h,.12,5.6,.15,h%4?c:a)}for(let l=-6;l<=6;l+=2)L(r+l,.057,t,.04,.018,17,c),L(r,.057,t+l,14,.018,.04,c);L(r,7,t,15,.38,19,St);for(const l of[5.1,7.2])L(r,l,t+9.35,15,.16,.18,l>6?c:a);if(jt(Wt,i?"NEON ARCADE":"EINSATZLEITSTELLE",r,6.12,t+9.53,14.9,1.92,0,i?"#61228b":"#0759a6"),i)for(let l=-1;l<=1;l++){const h=r+l*4,u=[a,ce,c][l+1];ye(h,t-6,3,2.65,3.7,1316396),L(h,2.4,t-4.64,2.62,1.87,.15,u),L(h,1.32,t-4.26,3,.32,1,St),jt(Wt,["BOWLING","BASKETBALL","TURBO"][l+1],h,3.95,t-4.6,3.5,.7);for(let f=-1;f<=1;f++)L(h+.63*f,1.58,t-4.1,.25,.24,.25,f?u:_t,cn);if(l===0)L(h,2.42,t-4.48,1.32,1.32,.42,ce,cn);else if(l<0)for(let f=-1;f<=1;f++)L(h+.6*f,2.4,t-4.48,.33,1.34,.2,_t,cn);else for(let f=0;f<4;f++)for(let d=0;d<6;d++)L(h+(d-2.5)*.38,1.82+f*.38,t-4.5,.38,.38,.1,(f+d)%2?_t:St)}else{ye(r,t-4,9,2,1.3,St);for(const l of[-1,1])L(r+l*2,2.2,t-4,3.6,1.8,.3,an),jt(Wt,l<0?"POLIZEI":"FEUERWEHR",r+l*2,2.2,t-3.8,3.5,.72),L(r+l*4.8,8,t,.3,2,.3,St),L(r+l*4.8,9,t,.8,.7,.8,c)}continue}L(e,.115,t,34,.23,24,10988208),On.push([e,t,16.3,11.25,1.3]);for(const r of[-1,1]){const o=e+r*7.7,a=8+Math.floor(Te()*10)*3;ye(o,t,13,17,a,[12618600,9610928,6583944,13878694][Math.floor(Te()*4)]),L(o,a+.4,t,8,.8,10,St),L(o,a,t,13.43,.44,17.42,14803151);for(const c of[-1,1]){L(o,1.52,t+c*8.74,4.7,3.04,.2,St);for(const l of[-1,1])L(o+l*1.12,1.41,t+c*8.88,2.1,2.73,.14,4617877),L(o+l*.27,1.29,t+c*9,.08,.75,.09,_t);L(o,3.05,t+c*9.55,5.51,.19,2.1,1911867)}for(let c=-6;c<=6;c+=3)L(o+r*6.58,a/2,t+c,.16,a,.14,St);for(let c=2;c<a;c+=3)L(o,c,t,13.12,1.65,17.1,an);for(let c=-5;c<=5;c+=2.5)L(o+c,a/2,t,.24,a,17.3,13290188);L(o,3.3,t,14,.32,19,r===1?ce:St),rs(e+14.5*r,t+9*r),L(e+15*r,2.7,t-10*r,.17,5.4,.17,St),L(e+15*r,5.4,t-10*r,1.7,.2,.6,_t)}jt(Wt,["TURBO","APEX","MOTOR CO."][(-t-50)/40%3],e+7,4.7,t+8.7,8,1.5)}}for(let n=-630;n<-15;n+=40)for(let t=-194;t<200;t+=6)Math.abs(t%50)>6&&Math.abs(t%50)<44&&L(t,.025,n,3,.025,.18,_t);L(327,.015,-70,254,.03,20,3752529);L(444,.015,-202,20,.03,266,3752529);for(let n=208;n<432;n+=8)L(n,.047,-70,4,.02,.23,_t);for(let n=-83;n>-328;n-=8)L(444,.047,n,.23,.02,4,_t);for(const n of[-1,1])L(318,.046,-70+n*9,232,.02,.26,ce),L(444+n*9,.046,-206,.24,.02,254,ce);for(const[n,t,e,i]of[[452,-70,-$/2,"←  BOXENGASSE"],[444,-313,0,"BOXEN  ↑"],[444,-92,$,"CITY  →"]]){for(const s of[-1,1])L(n+s*7.6*Math.cos(e),3.7,t-s*7.6*Math.sin(e),.25,7.4,.25,St);jt(Wt,i,n,6.6,t,15.6,2.4,e,"#114677")}L(0,.02,0,30,.04,24,7437442);L(0,8.2,0,30,.4,24,St);for(const n of[-1,1]){ye(15*n,0,.4,24,8,St),L(14.75*n,1.4,0,.12,.55,24,ce),jt(Wt,"MONSTER WHEELS",14.6*n,5,0,15,2.3,-n*$/2);for(let t=-10;t<=10;t+=5)L(14.5*n,4,t,.6,8,.5,5595507),L(0,7.8,t,30,.45,.4,Gt),L(n*6,7.5,t,8,.13,.38,16777214).material.emissive.setHex(_t);for(const t of[-1,1]){ye(t*12,n*12,6,.45,8,St),L(t*9,3,n*12,.35,6,.55,ce);for(const e of[-2.4,2.4])L(t*6+e,.055,n*6,.12,.025,6,_t);L(t*6,.06,n*3,4.9,.025,.16,ce)}L(0,7,n*12,18,2,.5,St);for(const t of[-1,1])jt(Wt,n>0?"02   /   OFFROAD":"01   /   CITY",0,6.94,n*12+t*.28,10,1.78,t>0?0:$)}function Ze(n){const t=new Map;for(const e of n.children)if(e instanceof pe&&!e.material.map){const i=n===Wt?[Math.floor(e.position.x/200),Math.floor(e.position.z/200)].join("/"):"",s=e.geometry.uuid+e.material.uuid+i;t.has(s)||t.set(s,[]),t.get(s).push(e)}for(const e of t.values()){if(e.length<2)continue;const i=new Di(e[0].geometry,e[0].material,e.length);e.forEach((s,r)=>{s.updateMatrix(),i.setMatrixAt(r,s.matrix),n.remove(s)}),i.castShadow=i.receiveShadow=!0,n.add(i)}}const We=9982512,Ts=16113578;L(38,.018,-2,28,.035,21,12884325);ye(38,-12,24,.4,4,We);for(const n of[26,32,38,44,50]){ye(n,-8,.22,8,1.54,We);for(const t of[-12,-4])ye(n,t,.35,.35,4.2,Ts);for(const t of[.4,1.4])L(n,t,-8,.27,.12,8,Ts)}for(const n of[-1,1])L(38,4.88,-8+n*2.35,25,.24,5.25,7942953).rotation.x=n*.37,L(38,4,-8+n*4.8,25,.24,.25,Ts);jt(Wt,"REITSTALL",38,5.18,-3,6,1.18);for(const[n,t]of["PFERD","EINHORN","PEGASUS","ALIHORN"].entries()){const e=29+n*6;jt(Wt,t,e,3.55,-3.6,3.7,.76);for(const i of[-1,1])L(e+i*2.13,.36,-5,1.1,.72,1.4,15051846),L(e+i*2.13,.375,-5,.14,.76,1.42,We)}function Ys(n,t,e=0){return Math.abs(n-83)<7.5+e&&Math.abs(t+170)<9.5+e||Math.abs(n+33)<7.5+e&&Math.abs(t+210)<9.5+e||Math.abs(n)<15+e&&Math.abs(t)<12+e||n>50-e&&n<72+e&&Math.abs(t)<6.4+e||Math.abs(n-38)<12.6+e&&Math.abs(t+8)<5+e}function zy(){L(25,.015,-50,34,.028,24,5858378),ye(22,-50,12.9,8.2,3.83,15985631);for(let s=1;s<20;s++)L(22,s*.19,-50+4.106,12.9,.012,.014,12828083);for(const s of[-1,1]){for(let r=0;r<20;r++)L(22,3.85+.165*r,-50,12.88,.17,8.2-r*.41,15985631);L(22,5.38,-50+s*2.18,13.55,.18,5.59,3289652).rotation.x=s*.65;for(let r=0;r<37;r++)L(22-6.55+r*.363,5.46,-50+s*2.18,.052,.09,5.61,4670530).rotation.x=s*.65}On.push([22,-50,6.65,4.35,8.4]),L(22-3.6,7.14,-51,.78,1.42,.8,3289652),L(22-3.6,7.9,-51,.96,.15,.98,Gt);for(const[s,r]of[[-4.28,2.42],[2.42,.83],[4.37,.92]])L(22+s,1.95,-50+4.16,r+.22,1.84,.16,Gt),L(22+s,1.95,-50+4.25,r,1.64,.055,12211485),L(22+s,1.95,-50+4.3,.09,1.69,.06,3289652),L(22+s,2.1,-50+4.3,r,.08,.06,3289652),L(22+s,1,-50+4.3,r+.35,.1,.4,_t);L(22-.9,1.4,-50+4.22,2.48,2.76,.22,Gt),L(22-.52,1.28,-50+4.36,1.02,2.53,.1,3488830),L(22-.52,1.77,-50+4.44,.78,1.25,.04,an);for(let s=0;s<3;s++)L(22-.9,.08+s*.12,-50+5.25-s*.34,3,.16+s*.24,.44,12566198);ye(31,-50,5,8,3.1,15985631);for(let s=0;s<14;s++)L(31,.12+.193*s,-50+4.12,4.48,.174,.14,St);L(31,3.14,-50,5.25,.15,8.5,3289652),jt(Wt,"GRUSELHAUS ALBERSDORF",23,3.41,-50+4.39,9.2,1.03,0,"#561416");for(let s=0;s<8;s++){const r=16.2+s*2.23,o=-50+5.9+s%2*.48;L(r,.31,o,.74,.62,.7,ce,cn),L(r,.65,o,.1,.18,.1,We);for(const a of[-1,1])L(r+a*.105,.38,o+.311,.09,.11,.08,Gt).rotation.z=a*.48;L(r,.23,o+.312,.21,.05,.06,Gt)}for(const s of[-1,1])rs(25+s*14,-51)}zy();L(-29,.025,-5,15,.05,15,St);for(let n=0;n<48;n++){const t=n*$/24;L(-29+6*Math.cos(t),.067,-5+6*Math.sin(t),.3,.025,.78,_t).rotation.y=-t}for(const n of[-1,1])L(-29+n*1.6,.062,-5,.74,.025,5,16762165);L(-29,.063,-5,3.6,.026,.72,16762165);function L0(n,t,e,i=!1){const s=Math.ceil(e/3);for(let r=0;r<=s;r++){const o=e*(r/s-.5);L(n+(i?0:o),.7,t+(i?o:0),.18,1.4,.18,We)}for(const r of[.5,1.09])L(n,r,t,i?.12:e,.17,i?e:.12,Ts);On.push([n,t,i?.1:e/2,i?e/2:.1,1.5])}for(const[n,t,e,i]of[[38,31,26,32],[72,27,26,24],[72,58,26,24]]){const s=(e-8)/2;for(const r of[-1,1]){L0(n+r*e/2,t,i,!0);for(const o of[-1,1])L0(n+r*(s+8)/2,t+o*i/2,s)}if(n===38){L(n,.02,t,e,.04,i,15121283),jt(Wt,"REITPLATZ",n+8,1.55,14.86,5,1,$);for(const r of[-1,1])for(let o=0;o<5;o++)L(n+r*8,.09,25+o*2,3,.14,.18,o%2?_t:ce)}else{for(let r=0;r<4;r++)L(n+9,.39,t+r*1.4,1.5,.78,1.2,14656316);L(n-9,.31,t,1.36,.62,3.25,We),L(n-9,.64,t,1.16,.05,3,5548751)}}jt(Wt,"TRUCKS  /  REITWEG",20,2,23,7,1.16,$);for(let n=32;n<121;n+=8)L(11,.7,n,.17,1.4,.17,We),L(11,1.18,n,.21,.22,.21,ce);jt(Wt,"JAGDHÜTTE",45,2,116,6,1.1,$/2);const By=new Zn(.5,1,9);for(let n=0;n<1780;n++){const t=55+Te()*172,e=80+Te()*450;if(t>102&&t<174&&e>510||Al(t,e)||Fa(t,e)<7||e>222&&Math.abs(t-Cf(e))<7||Math.hypot(t-88,e-122)<13||Math.abs(e-Lf(t))<6||t<60&&e<107)continue;const i=5+Te()*7;ye(t,e,.49,.5,i*.65,6305312),On.push([t,e,1.4,1.4,i+1]);for(let s=0;s<3;s++)L(t,i*(.42+.18*s),e,4.8-s,i*.52,4.8-s,[1590324,2512958,3699531][s],By)}ye(88,125,10,7,3.7,We);for(let n=0;n<16;n++)L(88,.13+n*.23,125,10.26,.19,7.22,n%2?7684136:8865316);for(const n of[-1,1])L(88,4.57,125+n*2.16,11.5,.27,5.04,3622707).rotation.x=n*.49,L(88+n*3,2,121.31,1.74,1.55,.24,Ts),L(88+n*3,2,121.16,1.52,1.31,.1,16756802),L(88+n*3,2,121.09,.1,1.32,.08,We),L(88+n*3,2,121.09,1.52,.1,.08,We);for(let n=0;n<12;n++)L(88,3.7+n*.16,125,10,.16,7-n*.56,We);On.push([88,125,5.7,4.5,6.5]);L(88,1.38,121.26,1.65,2.76,.22,4203545);L(88.56,1.26,121.12,.12,.12,.14,16764525);L(88,.09,120.66,3,.18,1.58,We);L(91.4,5.51,125,.78,2.17,.9,St);jt(Wt,"JAGDHÜTTE",88,3,121,4.2,.78,$,"#164937");jt(Wt,"JAGDHÜTTE",45,2,116,6,1.1,-$/2);for(const[n,t]of[[45,116],[20,23]])L(n,1,t,.16,2,.16,We);function Wp(n,t,e,i){const s=se(n,t);L(n,s+.51,t,i?.22:e,1.1,i?e:.22,St),L(n,s+1.09,t,i?.28:e,.13,i?e:.28,ce),L(n,s+.67,t,i?.3:1.55,.28,i?1.55:.3,_t)}for(const n of[ni.west,ni.east])for(let t=ni.north;t<ni.south;t+=5)Wp(n,t+2.5,5,!0);for(const n of[ni.north,ni.south])for(let t=ni.west;t<ni.east;t+=5)Wp(t+2.5,n,5,!1);function Rl(n,t,e,i=!1){for(let s=-e/2;s<=e/2;s+=2)L(n+(i?0:s),8.94,t+(i?s:0),.16,1.08,.16,St);for(const s of[.3,1.06])L(n,8.4+s,t,i?.18:e,.16,i?e:.18,ce)}Rl(-15,-4.5,15,!0);Rl(15,0,24,!0);Rl(0,12,30);Rl(0,-12,30);const Qs=2280424,Ui=15157046,Cl=1476477,Pl=5.6,Ll=9,Df=Math.atan(Pl/Ll);L(-5.5,13.83,0,19,.34,24,St);for(const n of[-1,1]){L(9.5,13.83,n*8.25,11,.34,7.5,St),n>0?L(n*14.8,14,0,.32,11.2,24,4216422):(L(-14.8,14,-4.5,.32,11.2,15,4216422),L(-14.8,16.8,7,.32,5.6,10,4216422));for(const t of[-11.8,-5,n>0?5:3,11.8])L(n*14.5,14,t,.52,11.2,.52,1780793);for(const t of[n>0?8.7:14,14.3,19.5])L(n*15,t,0,.25,.32,24,ce);for(const t of[-7,0,7])for(const e of[-9,-2,9])(t||e!==-2)&&L(e,19.32,t,5,.09,.36,_t),(e<0||t!==0)&&L(e,13.57,t,5,.09,.36,_t);L(0,14.53,n*11.9,30,1.06,.22,St),L(0,15.08,n*11.9,30,.1,.24,ce),L(0,19.1,n*11.9,30,1,.42,St),jt(Wt,"02  /  SERVICE",0,19.1,n*12.14,10,1.22,n<0?$:0),jt(Wt,"01  /  WASCHHALLE",0,13.33,n*12.14,10,1.22,n<0?$:0)}for(const n of[-1,1])L(n*9.625,19.6,0,11.25,.4,24.5,St),L(0,19.6,n*8.375,8,.4,7.75,St),L(n*4,17.42,0,.14,.83,Math.hypot(9,5.8),ce).rotation.x=-Math.atan2(5.8,9),L(n*4,20.23,0,.16,.86,9,St),L(n*4,20.7,0,.2,.1,9,Qs);L(0,16.71,0,8,.32,Math.hypot(9,5.8),5400188).rotation.x=-Math.atan2(5.8,9);L(0,20.25,-4.5,8,.9,.16,ce);jt(Wt,"↑  AUTO-SHOW",0,18.55,-4.68,7,1.1,$);for(let n=-3;n<=3;n+=2)for(const t of[-1,1])L(.65*t,16.94+n*5.8/9,n,1.6,.035,.23,16764980).rotation.set(-Math.atan2(5.8,9),t*.46,0);L(13.45,13.83,0,3.1,.34,9,St);L(8,11.04,0,8,.32,Math.hypot(Ll,Pl),6518918).rotation.x=Df;for(const n of[4,12])L(n,11.2,0,.18,5.6,9,St),L(n,11.9,0,.2,.22,Math.hypot(Ll,Pl),ce).rotation.x=Df,L(n,14.56,0,.19,1.12,9,St),L(n,15.15,0,.22,.11,9,ce);L(8,14.55,4.5,8,1.1,.22,St);jt(Wt,"↑  SERVICE",8,13.35,4.74,7.5,1.2);jt(Wt,"↓  WÄSCHE",8,18.3,-4.55,7,1,$);for(let n=-3;n<=3;n++)for(const t of[6.6,9.4])L(t,11.24-n*Pl/Ll,n,.25,.05,.79,_t).rotation.x=Df;jt(Wt,"←  ZUM SERVICE",-7.5,11.38,11.65,7,1.12,$);jt(Wt,"WERKSTATT  ←",8,16.75,-11.65,7,1.12);jt(Wt,"ZUR AUSFAHRT  →",8,11.38,11.65,7,1.12,$);for(const n of[-7.5,8])for(const t of[-1,1])L(n+t*3,10.05,11.77,.12,3.3,.12,St);for(const n of[-1,1])L(8+n*3,15.4,-11.77,.12,2.8,.12,St);const Xp=[],Hr=new Fn(.5,.5,1,20);for(const n of[-1,1]){for(const e of[-3,3])L(-7.5+n*3.1,10.55,e,.46,4.3,.55,Qs),L(-7.5,12.67,e,6.65,.45,.6,Qs),jt(Wt,"WASCHEN",-7.5,12.65,e+n*.34,5,.83,n<0?$:0,"#075266");L(-7.5+n*2.7,8.48,0,.15,.16,7,_t);const t=new re;$t.add(t),Xp.push(t),t.position.set(-7.5+n*2.34,10.32,0);for(let e=0;e<14;e++){const i=-1.52+e*.235;U(t,0,i,0,1.42,.235,1.42,e%2?Qs:1465506,Hr);for(let s=0;s<6;s++){const r=s*$/3+e*.26;U(t,Math.sin(r)*.74,i,Math.cos(r)*.74,.22,.21,.38,e%3?5499133:_t).rotation.y=r}}Ze(t)}const Dl=new re;$t.add(Dl);Dl.visible=!1;const qp=new Na(.5,0),If=new Di(qp,new Sn({color:15138047}),90),Wc=new Di(qp,new Sn({color:4377343}),110);If.frustumCulled=Wc.frustumCulled=!1;Dl.add(If,Wc);const Mc=new Ye;function ky(n,t){if(Dl.visible=t,!!t){Xp.forEach((e,i)=>e.rotation.y=(i?1:-1)*n*6);for(const e of[If,Wc]){for(let i=0;i<e.count;i++){const s=e===Wc,r=(i*.618+n*(s?1.45:.66))%1,o=i%2?1:-1,a=i*19.7,c=.12+.14*Math.abs(Math.sin(a));Mc.position.set(-7.5+o*(s?2.65-r*1.5:1.91+.48*Math.sin(a)),s?12.32-3.85*r:8.6+.77*Math.sin($*r),(s?2.88:3.26)*Math.cos(i*3.7)),Mc.scale.set(s?.067:c,s?.41:c,s?.067:c),Mc.updateMatrix(),e.setMatrixAt(i,Mc.matrix)}e.instanceMatrix.needsUpdate=!0}}}for(const n of[-1,1]){const t=-8+n*3.1;L(t,16,0,.52,4,.72,ce),L(t,14.24,0,1,.48,1.22,St),L(t,15.7,.39,.27,.54,.11,Gt),L(t,15.79,.46,.12,.12,.06,5635970),L(-8+n*1.4,14.08,0,1.12,.16,6.4,15225386);for(let e=-3;e<=3;e++)L(-8+n*1.4,14.17,e,.92,.035,.16,3423044);L(-8,18.27,n*2.4,6.6,.94,.18,St),jt(Wt,"HEBEBÜHNE",-8,18.27,2.52*n,6,.84,n<0?$:0)}L(-13.65,14.75,0,1.5,1.5,10,Ui);L(-13.65,15.56,0,1.8,.16,10.4,12635090);L(-14.35,17,0,.18,2.55,10,1648691);for(let n=-4;n<=4;n++){for(let t=0;t<3;t++)L(-12.86,14.34+.42*t,n,.1,.1,.73,_t);L(-14.14,17,n,.14,1.35,.14,12045786),L(-14.14,16.37,n,.18,.54,.24,n%2?Ui:ce),n%2?L(-14.11,17.64,n,.27,.27,.68,9742779):L(-14.11,17.65,n,.42,.42,.14,_t,new is(.5,.15,5,10)).rotation.y=$/2}for(const n of[56,66]){const t=n===66,e=t?Cl:2651821;L(n,.04,0,10,.08,12,t?12704726:11244405);for(const i of[-1,1]){ye(n+i*4.8,0,.3,11.8,4.25,t?15789786:We),L(n,4.27,3*i,10.4,.28,6.28,9322800).rotation.x=i*.14,jt(Wt,t?"TIERARZT":"PFLEGEPLATZ",n,3.54,i*6.32,7,.83,i<0?$:0,t?"#10665b":"#294e68"),L(n+i*3.95,.65,0,1.22,1.3,6.4,e),L(n+i*3.95,1.35,0,1.39,.14,6.6,Ts);for(let s=-2;s<=2;s++){L(n+i*3.29,.78,s,.07,.07,.68,_t);const r=n+i*3.94;U(Wt,r,1.65,s,.31,.48,.31,s%2?_t:e,Hr),U(Wt,r,1.94,s,.18,.14,.18,s%2?e:_t,Hr)}}if(t){for(const i of[-1,1])L(n+3.99,2.55,i*6,.42,1.56,.14,Ui),L(n+3.99,2.55,i*6,1.56,.42,.14,Ui);L(n-4.5,2.75,0,.21,1.7,2.9,Gt);for(let i=0;i<13;i++)L(n-4.37,2.7+.26*Math.sin(i*1.7),-1.2+i*.2,.04,.08,.23,7864233).rotation.x=.93*Math.cos(i*1.7);for(let i=0;i<4;i++)U(Wt,n+3.92,1.56+i*.28,2.65,.59,.27,.59,_t,Hr)}else{for(const i of[-1,1]){U(Wt,n+i*3.65,.44,4,.92,.88,.92,3235462,Hr),U(Wt,n+i*3.65,.89,4,.83,.03,.83,5293564,Hr);for(let s=0;s<4;s++){L(n+i*4.45,2.66,s-1.6,.17,1.05,.17,Ts),L(n+i*4.32,2.15,s-1.6,.33,.31,.71,ce);for(let r=0;r<6;r++)L(n+i*4.05,2.1,s-1.9+r*.11,.29,.26,.055,5452840)}}for(let i=0;i<4;i++)L(n-3.9,1.51+i*.17,2.68,.88,.16,.68,i%2?_t:Qs);U(Wt,n+4.43,2.6,3.83,1.3,1.3,.22,2538907,new is(.5,.088,7,22)).rotation.y=$/2}}for(let n=0;n<90;n++){const t=105+Te()*117,e=17+Te()*58;Al(t,e)||rs(t,e)}for(let n=0;n<4;n++){const t=29+n*6;L(t,4.5,-16,6.1,.3,7,7942953),ye(t,-19,.3,.3,4.5,We),ye(t-3,-16,.25,6,1.5,We)}ye(-25,-331,28,14,7,2435622);L(-25,6,-322,29,.45,5,Gt);for(let n=-14;n<=14;n++)L(-25+n,3.2,-323.9,.11,6.4,.21,4344384);for(const n of[-39,-28,-22,-11])L(n,3,-321,.5,6,.5,St);jt(Wt,"WKST   /   WÄCHTERKASTE",-25,5.25,-320,15,1.4,0,"#191f19");for(const[n,t]of[2,3,5,1,7,8,10].entries()){const e=-37+n*4,i=new W2().load("./"+t+".webp");i.colorSpace=hn;const s=new pe(new ai(3.35,3.35),new Sn({map:i,transparent:!0}));s.position.set(e,2.52,-321.8),Wt.add(s),L(e,.52,-322,3.6,.98,2,St),L(e,4.43,-322,3.2,.08,.28,_t)}for(const n of[-33,-17]){const t=new pe(new ai(10.7,4.4),new Dp({color:12381439,transparent:!0,opacity:.13,depthWrite:!1}));t.position.set(n,2.3,-320.65),Wt.add(t)}On.push([-25,-322,14,1.5,7]);for(let n=0;n<750;n++){const t=234+Te()*218,e=28+Te()*408;if(Fa(t,e)<8)continue;const i=se(t,e);if(i<29)rs(t,e);else{const s=2+Te()*7;L(t,i,e,s,s*1.35,s,6911610,cn).rotation.y=n,On.push([t,e,s*.38,s*.38,i+s*.7])}}function Ni(n,t,e="",i=0){const s=se(n,t);L(n,s+1,t,.2,2,.2,We),L(n,s+1.65,t,.24,.34,.24,_t),L(n,s+1.65,t,.25,.16,.25,Ui),e&&jt(Wt,e,n,s+2.35,t,5.4,.95,i,"#154f44")}for(let n=65;n<350;n+=16)Ni(n,ya(n)-4.5),Ni(n,wl(n)+4.5);for(let n=249;n<532;n+=17)Ni(Cf(n)+4.6,n);for(let n=-$/2;n<$/2;n+=.23){const t=(ya(350)+235)/2;Ni(350+(240-t)*Math.cos(n),t+(240-t)*Math.sin(n))}Ni(98,ya(98)+4.8,"BERGPASS ↑",-$/2);Ni(143,wl(143)+5,"← SEE   •   STALL ↑",$/2);Ni(42,wl(42)+5,"STALL →",$/2);Ni(151,244,"SEE ↑",$);Ni(420,175,"GIPFELWEG",$);for(let n=0;n<130;n++){const t=-208+Te()*184,e=163+Te()*357;ss(t,e)>15&&!Tl.some(([i,s,r,o])=>Math.hypot((t-i)/r,(e-s)/o)<1.4)&&rs(t,e)}for(let n=0;n<400;n++){const t=Te()*2*$,e=ws(t)+8+Te()*38,i=140+e*Math.sin(t),s=706+e*Math.cos(t);ss(i,s)<13||s>893||s<590&&Math.abs(i-140)<88||rs(i,s)}for(const n of[3,11]){for(let t=-39;t<=-15;t+=3)L(t,(t+39)*.35+.53,n,.15,1.06,.15,St);for(const t of[.3,1])L(-27,4.2+t,n,25.44,.15,.16,ce).rotation.z=Math.atan(.35)}L(-27,4.04,7,25.44,.32,8,St).rotation.z=Math.atan(.35);jt(Wt,"WÄSCHE ↑",-38,5.7,7,7,1,-$/2);const Il=document.createElement("canvas");Il.width=2048;Il.height=320;const Je=Il.getContext("2d");Je.lineJoin="round";const Uf=new Path2D("M 25 40 Q240 130 390 42 L2000 24 L1890 255 L455 302 Q300 302 68 189 L304 210 Q167 177 25 40 Z");Je.lineWidth=25;Je.strokeStyle="#13182f";Je.stroke(Uf);Je.fillStyle="#ce2535";Je.fill(Uf);Je.lineWidth=9;Je.strokeStyle="#ff9f20";Je.stroke(Uf);Je.fillStyle="#ffbf23";Je.fill(new Path2D("M140 90 Q290 160 500 81 L390 153 L460 240 L188 154 L324 174Z"));Je.transform(1,-.018,-.22,1,0,0);Je.font="1000 193px Arial, sans-serif";Je.textAlign="center";const Oa=Je.createLinearGradient(0,100,0,255);Oa.addColorStop(0,"#fffde3");Oa.addColorStop(.51,"#fff19c");Oa.addColorStop(.52,"#ffbf1e");Oa.addColorStop(1,"#ff832a");for(let n=12;n>=0;n-=3)Je.lineWidth=19,Je.strokeStyle="#351740",Je.strokeText("ULTIMATIVE GARAGE",1194,245+n,1420),Je.fillStyle=n?"#8b2c33":Oa,Je.fillText("ULTIMATIVE GARAGE",1194,245+n,1420);const Nf=new dr(Il);Nf.colorSpace=hn;Nf.anisotropy=4;for(const n of[-1,1]){const t=new pe(new ai(29,4.35),new Sn({map:Nf,alphaTest:.35}));t.position.set(0,20.4,n*18.87),t.rotation.y=n>0?0:$,Wt.add(t),L(0,20.4,n*18.4,22,2.3,.46,St)}On.push([-75,-198.5,1.2,2.4,3],...Array.from({length:6},(n,t)=>[451,-441+t*12,2.4,1.15,1.4]),[448,-429,.7,1.4,3],[455,-411,.55,36,5]);for(const n of[-1,1]){L(0,19.6,n*13.7,30.5,.4,2.9,St);for(const[t,e]of[[13.52,20.25],[16.65,22.7]])L(0,(e+19.36)/2,n*t,23,e-19.36,3.2,Gt),L(0,e-.09,n*(t-1.62),23,.15,.06,Qs);L(n*13.34,20,0,4,.45,24,Gt),L(n*11.32,20.12,0,.06,.18,24,ce)}const Lc=16205736,rr=2549471;for(const[n,t,e,i,s]of Gp){ye(n,t,27,15,s,i);for(let r=8;r<s;r+=3)L(n,r,t,27.34,1.84,15.4,an),L(n,r+.96,t,27.6,.15,15.55,n===-25?rr:_t);for(let r=-1;r<=1;r++){L(n+r*8,2.72,t+7.61,7.36,5.44,.18,St);for(let o=0;o<5;o++)L(n+r*8,.68+o,t+7.73,6.87,.78,.12,r===0?an:7506074)}if(jt(Wt,e,n,6.5,t+7.95,21,1.96),i===Lc)for(const r of[-1,1])L(n+8*r,3,t+7.93,2.3,3.8,.26,Lc),L(n+8*r,4,t+7.93,4.1,1.3,.28,Lc)}for(const n of[-1,1]){const t=new Ml(Array.from({length:42},(e,i)=>new D(-25+n*(10+2*Math.cos(i*.52)),6+i,-400+1.2*Math.sin(i*.52))));$t.add(new pe(new wf(t,92,.64,9),new dn({color:rr,emissive:549988}))),L(-25+6*n,47,-410,.32,10,.32,St),L(-25+6*n,52,-410,2,2,2,rr,cn)}const Xc=new re;$t.add(Xc);const Hy=new zi(.5,16,12);function Oe(n,t,e,i,s,r,o,a){return U(n,t,e,i,s,r,o,a,Hy)}function or(n,t,e,i=Xc){const s=new re;return i.add(s),s.position.set(n,t,e),s}const mi=or(-25,48,-406);mi.rotation.x=.32;Oe(mi,0,0,0,10,10,8,16759938);Oe(mi,0,-1,4,2,1.45,1.36,16291673);Oe(mi,0,-2.16,3.55,3.55,1.12,.51,Gt);Oe(mi,0,-2,3.78,2.77,.5,.21,_t);U(mi,0,.62,3.8,2,.61,.8,St);const Qn=or(-25,18,-400),ea=4404577,na=9532308;Oe(Qn,0,0,0,4.2,4.6,2.6,ea);Oe(Qn,0,-.17,1,3.1,3.1,1.2,na);Oe(Qn,0,1.85,.54,3.18,3.25,2.64,ea);Oe(Qn,0,1.42,1.82,2.33,1.43,1.14,na);const Yp=[],Sa=or(-32,18,-400);Oe(Sa,0,-.62,0,3.25,3,2.7,16021526);Oe(Sa,0,.69,.28,2.4,2.34,2.6,16758072);const Zp=[],$p=or(-18,20,-400),jp=Array.from({length:23},(n,t)=>{const e=or(0,-t*.49,0,$p),i=t===0?2.36:1.55-t*.058;return Oe(e,0,0,0,i,t===0?2.12:.96,i,t%4?1292930:12184888),e});for(const n of[-1,1]){const t=n*2.15;Oe(mi,t,.65,3.66,4.72,4.32,1.57,St),Oe(mi,t,.65,4.15,3.92,3.47,1.04,rr),Oe(mi,t-.55,1.38,4.59,1.46,.56,.25,_t).rotation.z=.62;for(let i=0;i<5;i++)U(mi,n*(.66+i*1.14),4.31-i*.49,0,2.7,6,3.7,_t,new Zn(.5,1,7)).rotation.z=-n*(.11+.28*i);Oe(Qn,n*1.5,2,.49,.79,.93,.6,na),Oe(Qn,n*.62,2.32,1.71,.76,.72,.44,_t),Oe(Qn,n*.56,2.31,1.91,.37,.45,.18,Gt),Oe(Qn,n*.33,1.53,2.35,.27,.19,.12,Gt),Oe(Qn,n*.96,-2,0,1.48,1.88,1.68,ea),Oe(Qn,n*1.13,-2.83,.21,1.55,.88,1.52,na);const e=or(n*1.45,.78,0,Qn);Yp.push(e),Oe(e,n*.66,.63,0,1.96,2.76,1.83,ea).rotation.z=-n*.59,Oe(e,n*1.32,2.04,-.35,1.42,2.26,1.53,ea),Oe(e,n*1.32,3.35,-.65,1.45,1.48,1.39,na);for(const i of[Sa,jp[0]])Oe(i,n*.54,.53,1.16,.94,1,.65,_t),Oe(i,n*.51,.51,1.46,.45,.53,.27,Gt);for(let i=0;i<4;i++){const s=or(n,1-i*.77,0,Sa);Zp.push(s),U(s,n*.74,.33,0,1.72,.28,.31,Gt).rotation.z=n*.42,U(s,n*1.82,.31,-.18,1.19,.28,.35,16683564).rotation.z=-n*.57}}Ze(mi);function Vy(n,t){Xc.visible=Math.hypot(t.x+25,t.z+410)<230,Xc.visible&&(Sa.position.y=24+11*Math.sin(n*.38),Zp.forEach((e,i)=>e.rotation.z=.31*Math.sin(n*5+i*2)),Qn.position.y=24+12*Math.sin(n*.29+2)+.18*Math.cos(6*n),Yp.forEach((e,i)=>e.rotation.z=(i?1:-1)*.48+.65*Math.sin(3*n)),$p.position.y=30+9*Math.sin(n*.37+4),jp.forEach((e,i)=>{e.position.x=1.08*Math.sin(2.4*n-i*.38),e.rotation.z=-.52*Math.cos(2.4*n-i*.38)}))}for(const[n,t]of wo){L(n,.008,t,34,.016,24,6581882);for(const e of[-1,1]){rs(n+e*13,t-8);for(let i=0;i<4;i++)L(n+e*(6+i*3),.028,t+5,.12,.02,6,_t)}ye(n,t,8,4,3.65,16754233),L(n,2,t+2.06,6.9,2.5,.18,St),L(n,1.24,t+2.45,7.6,.24,1.2,_t);for(let e=-4;e<=4;e++)L(n+e,3.52,t+1.5,1,.29,3.6,e%2?Ui:_t).rotation.x=.15;jt(Wt,"POMMES • BURGER",n,4.26,t+2,8,1.21);for(let e=-2;e<=2;e++)L(n+e,1.56,t+2.42,.51,.36,.53,16765532,cn),L(n+e,1.57,t+2.42,.54,.11,.58,Ui)}function Kp(n,t){L(n,1.18,t,.61,.8,.42,Cl),L(n,1.85,t,.52,.56,.52,16760195),L(n,2.16,t,.63,.16,.71,Ui);for(const e of[-1,1])L(n+.13*e,1.88,t+.27,.06,.07,.05,Gt),L(n+.36*e,1.28,t+.18,.19,.53,.2,16760195)}wo.forEach(([n,t])=>Kp(n,t+2.08));const Ea=new re;$t.add(Ea);const Jp=new Dp({color:4775679,transparent:!0,opacity:.18,depthWrite:!1,side:Xn}),Qp=[];for(const n of[-1,1]){ye(120+n*3.1,535,.15,18,6,2126491).material=Jp,ye(120+n*9,535,.36,18,8,1134193),L(120+n*6,.15,535,5.8,.28,18,13741686);for(let t=0;t<40;t++){const e=120+n*(4+Te()*4),i=527+Te()*16;L(e,.42,i,1.4,.9,1.2,3764588,cn),L(e,1.1,i,.23,1.3+Te()*2,.18,[4241046,9688677,16154993][t%3]).rotation.z=Te()-.5}for(let t=0;t<8;t++)L(120+n*3,3,527+t*2.4,.18,6,.22,St)}for(const n of[526,544]){for(const t of[-1,1])ye(120+t*6,n,6,.28,8,1141897);L(120,7,n,6,2,.34,St),jt(Wt,"AQUARIUM",120,5.4,n+(n===526?-.25:.25),11,1.55,n===526?$:0)}L(120,8,535,18,.3,18,1197672);L(120,5.98,535,6,.1,18,rr).material=Jp;for(let n=0;n<8;n++)L(120,5.85,527+n*2.4,6,.12,.17,rr),L(120,.02,527+n*2.4,5.94,.04,2.34,8829380);for(let n=0;n<80;n++){const t=new re,e=[ce,rr,Lc,16772198,6396412][n%5];if(Ea.add(t),Qp.push(t),n%7===0){U(t,0,0,0,.92,.6,.92,e,new zi(.5,12,8,0,2*$,0,$/2));for(let i=-2;i<=2;i++)U(t,i*.14,-.38,0,.045,.84,.06,e)}else{U(t,0,0,0,.37,.52,1.09,e,cn),U(t,0,0,-.52,.16,.54,.38,e,cn);for(const i of[-1,1])U(t,i*.12,.07,.29,.098,.1,.1,Gt,cn)}Ze(t)}const qc=new Di(new zi(.055,6,4),new Sn({color:12779519}),110);Ea.add(qc);qc.frustumCulled=!1;const Gy=new fe;function tm(n,t){if(Vy(n,t),Ea.visible=Math.hypot(t.x-120,t.z-535)<95,!!Ea.visible){Qp.forEach((e,i)=>{const s=n*(.26+i%4*.048)+i*2.39,r=i%6===1;e.position.set(r?6*Math.sin(s):(i%2?1:-1)*(5.9+1.52*Math.cos(s)),r?6.99:3.3+1.33*Math.sin(i+n*.64),r?5*Math.cos(s):6.91*Math.sin(s)),e.position.x+=120,e.position.z+=535,e.rotation.y=r?s+$/2:Math.atan2((i%2?-1:1)*1.52*Math.sin(s),6.91*Math.cos(s)),i%7===0&&(e.scale.y=.94+.15*Math.sin(n*3+i))});for(let e=0;e<110;e++)qc.setMatrixAt(e,Gy.makeTranslation(120+(e%2?1:-1)*(3.58+e%5),.55+(n*.92+e*.29)%6.68,527+e*13%16));qc.instanceMatrix.needsUpdate=!0}}for(const n of[-1,1]){ye(146+n*5,529,.25,9,4.5,We),ye(146+n*3.6,533.5,2.8,.28,4.5,We);for(let t=0;t<3;t++){L(146+n*4.5,1+t,529,1,.16,6,Ts);for(let e=0;e<5;e++)L(146+n*4.4,1.36+t,527+e,.56,.55,.48,e%2?ce:Cl)}}ye(146,524.5,10,.3,4.5,We);L(146,4.6,529,11,.4,10,Cl);ye(146,527.8,5,1.2,1.26,We);Kp(146,526.8);jt(Wt,"SEE-SHOP",146,3.74,533.8,8,1.32);for(const n of[-1,1])for(let t=546;t<=565;t+=4)L(140+n*1.93,.44,t,.25,.9,.25,We);for(let n=0;n<44;n++)L(140,.21,544+n*.49,4,.28,.46,n%2?11036224:12815451);for(const n of[545,563])L(138,1,n,1.1,1.1,.22,ce,new is(.45,.095,8,20));Ni(143,545,"BOOT ↑",$);for(let n=0;n<6;n++){const t=153+n*8,e=538+n*1.1;L(t,1.28,e,.12,2.56,.12,We),L(t,2.64,e,4.4,1.12,4.4,n%2?ce:Qs,new Zn(.5,1,10)),L(t,.08,e+2,1.5,.1,3,n%2?_t:16756797)}const Ff=new dn({color:6698781,roughness:.19,metalness:.18}),em={value:0};function Wy(n){em.value=n}Ff.onBeforeCompile=n=>{n.uniforms.mudTime=em,n.vertexShader=`varying vec2 clay;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
clay=position.xz;`),n.fragmentShader=`varying vec2 clay; uniform float mudTime;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float drift=sin(clay.x*2.7+sin(clay.y*2.2)+mudTime*.65);
 float streak=sin(clay.y*13.+drift+mudTime)+sin(clay.y*8.-clay.x*2.-mudTime*.7);
 float shine=smoothstep(1.69,2.,streak);
 diffuseColor.rgb*=.88+.12*drift+.08*streak;
 diffuseColor.rgb+=vec3(.18,.13,.09)*shine;`)};const Xy=new dn({color:4269849,roughness:.73}),nm=new dn({color:3575196,roughness:.18,metalness:.29});nm.onBeforeCompile=Ff.onBeforeCompile;for(const[n,t,e,i]of Vp)for(const[s,r]of[[1.14,Xy],[1,Hp(n,t)?nm:Ff]]){const o=new bf(1e-4,s,48,9).rotateX(-$/2),a=o.attributes.position;for(let l=0;l<a.count;l++){const h=a.getX(l),u=a.getZ(l),f=Gc(Math.atan2(u,h),n),d=n+e*f*h,x=t+i*f*u;a.setXYZ(l,d,Pf(d,x)+(s===1?.06:.018),x)}o.computeVertexNormals();const c=new pe(o,r);c.receiveShadow=!0,$t.add(c)}function qy(n,t,e){if(bo(n,t)>.02)return;const i=.42+1.04*Te(),s=i*(.48+.38*Te()),r=L(n,se(n,t)-.06,t,i*2,s*2.2,i*1.78,[7954763,6575953,9797997,5786690][e%4],cn);r.rotation.y=e*1.82,bl.push([n,t,.35*i,.32*i,s,1,0])}for(let n=0;n<236;n++){const[t,e]=ns.route(n*ns.lap/236,6*Math.sin(n*2.14));Math.abs(t)<8&&e<82||qy(t,e,n)}for(const[n,t]of[[-9,-6],[0,-10],[9,-6],[-10,4],[10,4]])On.push([13+n,316+t,1.84,1.84,3.25]);On.push([13,316,1.35,1.35,2],[18,315,1,.6,1.5],[8,314,.5,.5,1.3]);for(const[n,t,e,i]of Tl){for(let s=0;s<20;s++){const r=s*2.4,o=Gc(r,n)*1.13,a=n+e*o*Math.cos(r),c=t+i*o*Math.sin(r);L(a,.07,c,.47,.29,.45,7427653,cn);for(let l=-1;l<=1;l++)L(a+l*.12,.3,c-.22,.056,.67+.22*Math.sin(s),.068,7504179).rotation.z=l*.34}for(const s of[-1,1])for(let r=0;r<22;r++){const o=t-i-12+r*.8,a=n+s*1.35+1.6*Math.sin(r*.14);bo(a,o)>.04||(L(a,Pf(a,o)+.058,o,.54,.04,.91,r%3?5716004:7357996).rotation.y=.26*Math.cos(r*.14))}}const Yy=(n,t)=>n>248&&n<408&&t<-100&&t>-600&&!(n>380&&t>-418&&t<-295)&&fo.samples.every(e=>(e.x-n)**2+(e.z-t)**2>21**2),Zy=new is(.44,.16,6,12).rotateX($/2);for(let n=0;n<260;n++){const t=247+Te()*164,e=-600+Te()*498;if(Yy(t,e))if(n%4===0)rs(t,e);else if(n%11===0){for(let i=0;i<6;i++)for(let s=0;s<3;s++)L(t+i-2.5,.18+.33*s,e,1,1,1,i%2?Gt:Ui,Zy);L(t,3,e,.1,6,.1,_t),L(t+1.3,5.2,e,2.6,1.3,.12,Ui),L(t+1.6,1,e+1,.63,.94,.46,ce),L(t+1.6,1.7,e+1,.52,.52,.52,_t,cn);for(const i of[-1,1])L(t+1.6+i*.17,.32,e+1,.2,.65,.26,St)}else for(let i=0;i<15;i++){const s=t+Te()*5-2.5,r=e+Te()*4-2;L(s,.26,r,.08,.51,.08,3564080),L(s,.57,r,.33,.32,.32,[_t,16763443,15355252][i%3],cn)}}for(const[n,t,e,i,s]of[[400,-355,6,44,12],[235,-384,4,16,9],[235,-174,4,16,9],[331,-623,22,4,11]])On.push([n,t,e,i,s]);Ze(Wt);function im(n){const t=new Map;for(const e of n){const[i,s,r,o]=e;for(let a=Math.floor((i-r-6)/16);a<=Math.floor((i+r+6)/16);a++)for(let c=Math.floor((s-o-6)/16);c<=Math.floor((s+o+6)/16);c++){const l=a*256+c;t.has(l)||t.set(l,[]),t.get(l).push(e)}}return(e,i)=>t.get(Math.floor(e/16)*256+Math.floor(i/16))||[]}const $y=im(On),sm=im(bl),Le=new re;$t.add(Le);Le.position.set(13,0,316);const As=8868140,ar=2697003,Yc=11770473,D0=15710850,ba=new Fn(.5,.5,1,10),za=new zi(.5,9,6),rm=new Zn(.5,1,7),om=[],am=[];function Ul(n,t,e,i=0,s=2.6){const r=U(Le,n,t,e,.45,s,.45,As,ba);return r.rotation.order="YXZ",r.rotation.set($/2,i,0),r}for(const[n,t,e]of[[-9,-6,15244087],[0,-10,2192472],[9,-6,13460539],[-10,4,2652814],[10,4,13867041]]){const i=new re;Le.add(i),i.position.set(n,0,t),i.rotation.y=Math.atan2(-n,-t);const s=new Fn(2.15,2.15,4.2,3).rotateX($/2).rotateZ($);U(i,0,1.08,0,1,1,1,e,s),U(i,0,.78,2.12,.54,.73,.02,2498603,s);for(const r of[-1,1])U(i,r*.93,1.63,2.15,.095,3.8,.095,16113578).rotation.z=r*.525,U(i,r*1.65,.42,2.65,.62,.9,.51,r<0?Yc:ar),U(i,r*1.65,.44,2.93,.48,.41,.13,As)}for(let n=0;n<20;n++){const t=n*$/10;U(Le,Math.cos(t)*1.48,.21,Math.sin(t)*1.48,.61,.48,.6,8812905,za)}for(let n=0;n<5;n++)Ul(0,.24+n*.08,0,n*1.2,2);for(let n=0;n<8;n++){const t=U(Le,Math.cos(n)*.45,.88,Math.sin(n)*.46,.72,1.4,.74,16746530,rm);t.material=new Sn({color:n%2?16737063:16768336}),om.push(t)}const Of=new Up(16748855,9,7);Of.position.set(0,1.7,0);Le.add(Of);for(let n=0;n<12;n++)Ul(-6+n%3*.51,.21+Math.floor(n/3)*.43,1,0,1.4);U(Le,-5,.43,-2,.96,.85,.96,As,ba);U(Le,-5,1.06,-2,.4,.45,.4,Yc,ba);for(const n of[-3,3])Ul(n,.32,0);Ul(0,.32,3,$/2);U(Le,5,1,-1,1.8,.57,1,ar);for(const n of[-1,1])U(Le,5+n*.72,.5,-1,.12,1,.12,ar);for(let n=-3;n<=3;n++)U(Le,5+n*.23,1.33,-1,.07,.07,1.06,12038828),n%2&&U(Le,5+n*.23,1.47,-1,.17,.17,.72,11158308,za);U(Le,-4,3.5,8,.13,7,.13,As);U(Le,-2.8,6.12,8,2.4,1.35,.1,2522474);jt(Le,"CAMP",-2.8,6.15,8.07,2.18,.74);for(const n of[-1,1])U(Le,n*4,1.25,8,.17,2.5,.17,As),U(Le,n*4,2.52,8,.46,.64,.46,16763976),U(Le,n*4,2.94,8,.74,.36,.74,ar,rm);for(const[n,[t,e,i]]of[[-5,-3,0],[5,-2,0],[0,2.9,$],[-3,0,$/2],[3,0,-$/2],[-5,2,0]].entries()){const s=new re,r=[],o=[];Le.add(s);const a=n>=2&&n<5;s.position.set(t,a?-.14:0,e),s.rotation.y=i,U(s,0,1.14,0,.56,.67,.4,Yc),U(s,0,1.74,0,.49,.5,.49,D0,za),U(s,0,1.94,0,.65,.2,.62,2643524,ba),U(s,0,1.44,.05,.54,.11,.44,13647395),U(s,0,1.27,.25,.13,.31,.06,13647395);for(const c of[-1,1]){U(s,c*.096,1.78,.224,.046,.054,.03,ar);const l=new re;s.add(l),l.position.set(.35*c,1.4,0),U(l,0,-.17,0,.16,.34,.2,Yc),U(l,0,-.51,0,.15,.4,.16,D0),r.push(l);const h=U(s,c*.154,a?.75:.43,a?.31:0,.23,.84,.29,2115382);o.push(h),a&&(h.rotation.x=-1.52,U(s,c*.154,.49,.68,.22,.7,.23,2115382))}n===0&&(U(r[0],.23,-.88,0,.12,1.03,.12,As),U(r[0],.23,-1.34,.04,.16,.3,.49,ar)),n===1&&U(r[1],0,-.97,0,.07,.79,.07,13290701),n===5&&(U(s,0,1.12,.55,.42,1.36,.41,As,ba).rotation.z=$/2),am.push({root:s,arms:r,legs:o})}for(let n=-8;n<=8;n++){const t=3.65+.011*n*n;U(Le,n*.5,t,8,.53,.034,.034,ar).rotation.z=.044*n;const e=U(Le,n*.5,t-.1,8,.145,.2,.145,16767603,za);e.castShadow=!1}for(const n of[-1,1])U(Le,n*4,3.4,8,.095,2.02,.09,As);for(let n=0;n<35;n++){const t=n*2.4,e=4+Math.sin(n)*.91;U(Le,Math.cos(t)*e,.016,Math.sin(t)*e,.46,.05,.31,n%2?10718309:12759696,za)}Ze(Le);function cm(n,t){Le.visible=Le.position.distanceToSquared(t)<150**2,Le.visible&&(Of.intensity=10+2*Math.sin(n*13),om.forEach((e,i)=>{e.scale.y=1.42+.47*Math.sin(i+n*9),e.position.y=.48+e.scale.y*.5,e.rotation.z=Math.sin(i+n*6)*.23}),am.forEach(({root:e,arms:i,legs:s},r)=>{const o=n*3+r;r===5&&(e.position.z=3+3*Math.sin(n*.6),e.rotation.y=1.57*(1-Math.tanh(10*Math.cos(n*.6))),s.forEach((a,c)=>a.rotation.x=.46*Math.sin(n*6+c*$))),i.forEach((a,c)=>{a.rotation.x=r===0?-1.98+.78*Math.sin(o):r===1?-1.45+.22*Math.sin(o):r===5?-1.19:-.72+.34*Math.sin(o+c),a.rotation.z=r===0?c?-.36:.36:0})}))}const lm=[],Ih=[16727349,2412261,16762145,2317516,16777215,1779779],hm=[],jy=new Ds,ko=new Ye,Uh=2110027;function Nl(n,t,e,i,s){const r=new re;$t.add(r),r.position.set(n,0,t),r.rotation.y=e;const o=i*1.35,a=[];for(let u=0;u<s;u++){const f=1.6+u*1.07,d=-u*1.72;U(r,0,f/2,d,o,f,1.77,Uh),U(r,0,f,d+.83,o,.12,.1,u%2?15746870:16777215);for(let x=0;x<i;x++){const _=(x-(i-1)/2)*1.35,p=u*i+x;if(U(r,_,f+.21,d,1,.42,.89,Ih[(u+x)%2?0:3]),p%11===5)continue;const m=[16762519,10445377,14851438][p%3];U(r,_,f+.8,d,.62,.75,.45,Ih[(p*7+u)%6]),U(r,_,f+1.39,d,.44,.44,.43,m),U(r,_,f+1.64,d,.5,.13,.58,p%3?Uh:16730419);for(const E of[-1,1])U(r,_+E*.17,f+.47,d+.37,.22,.21,.56,3687260);a.push({x:_,y:f+1.04,z:d,i:p})}}const c=s*1.07+4.4;for(const u of[-1,1])U(r,u*(o/2-.2),c/2,2-s*1.72,.38,c,.38,Uh);U(r,0,c,-s*.8,o+1,.4,s*1.72+3,16118495).rotation.x=.075,jt(r,"MONSTER WHEELS    /    NORDRING",0,c+.5,1.83,Math.min(o,25),1.6),Ze(r);const l=new Di(jy,new dn,a.length*2+2*a.filter(u=>u.i%6===0).length);l.frustumCulled=!1,l.instanceMatrix.setUsage(df);let h=0;for(const u of a){for(let f=0;f<2;f++)l.setColorAt(h++,new Zt(16167552));u.i%6===0&&(l.setColorAt(h++,new Zt(16777215)),l.setColorAt(h++,new Zt(Ih[Math.floor(u.i/6)%5])))}r.add(l),lm.push(r),hm.push(a)}Nl(405,-355,Math.PI/2,65,6);Nl(238,-384,Math.PI/2,23,4);Nl(237,-174,Math.PI/2,22,4);Nl(331,-620,0,31,5);function um(n,t){lm.forEach((e,i)=>{const s=Math.hypot(t.x-e.position.x,t.z-e.position.z);if(e.visible=s<275,!e.visible)return;const r=e.children[e.children.length-1];let o=0;function a(c,l,h,u,f,d,x){ko.position.set(c,l,h),ko.scale.set(u,f,d),ko.rotation.z=x,ko.updateMatrix(),r.setMatrixAt(o++,ko.matrix)}if(!(s>112&&r.userData.ready)){for(const c of hm[i]){const l=.43*Math.sin(n*5+c.i*1.71),h=s<67?.24:.73;for(const u of[-1,1]){const f=u*h+l;a(c.x+u*.34-Math.sin(f)*.34,c.y+Math.cos(f)*.34,c.z+.1,.15,.78,.17,f)}if(c.i%6===0){const u=c.x+.37-Math.sin(l)*1.4,f=c.y+Math.cos(l)*1.4;a((u+c.x+.37)/2,(f+c.y)/2,c.z+.15,.05,1.44,.05,l),a(u+.37,f-.2,c.z+.15,.81,.53,.06,l*.64)}}r.instanceMatrix.needsUpdate=!0,r.userData.ready=!0}})}const vi=new zi(.5,10,7),Nh=new Zn(.5,1,7),fm=[],dm=[];function zf(n,t,e,i){const s=n==="goat",r=n==="boar",o=new re,a=new re,c=[];$t.add(o),o.add(a),o.name=n;const l=r?5783347:s?14931906:i%2?11098408:13074500,h=3417374,u=r?.67:s?.84:1;U(o,0,u,0,r?.87:.65,r?.87:.71,1.52,l,vi),U(o,0,u-.13,-.03,.54,.56,1.28,r?5321769:15781277,vi),U(o,0,u+.09,-.74,.19,.28,.2,r?h:16777215,vi),a.position.set(0,u+.08,.45),U(a,0,r?.03:.24,.23,.42,r?.52:.83,.46,l,vi).rotation.x=.48;const f=r?0:.57;U(a,0,f,.45,.48,.44,.72,l,vi),U(a,0,f-.09,.76,r?.38:.27,.25,.33,r?10185563:l,vi),U(a,0,f-.07,.92,r?.26:.18,.14,.08,r?6570807:h,vi);for(const y of[-1,1]){U(a,y*.19,f+.08,.59,.08,.09,.08,1382176,vi),U(a,y*.2,f+.24,.29,.16,.34,.15,l,vi).rotation.z=-y*.55,(s||!r&&i%3===0)&&(U(a,y*.12,f+.37,.38,.12,.54,.12,h,Nh).rotation.x=-.48,s||(U(a,y*.16,f+.34,.42,.068,.28,.068,h,Nh).rotation.x=.67)),s&&U(a,0,f-.27,.68,.12,.32,.13,h,vi),r&&U(a,y*.165,-.06,.79,.09,.18,.1,16183262,Nh);for(const T of[-1,1]){const A=U(o,y*.2,u*.45,T*.46,r?.17:.11,u*.88,r?.2:.13,l);c.push(A),U(A,0,-.45,0,1.1,.2,1.15,h)}}Ze(a);const d=.84+.06*(i%4);o.scale.setScalar(d);const x=(y,T)=>Math.hypot(y-t,T-e)<32&&(s?y>248&&y<427&&Fa(y,T)>5.5:y>56&&y<223&&T>81&&T<515)&&!vs(y,T,1.25,se(y,T));let _=t,p=e;for(let y=0;y<180&&!x(_,p);y++)_=t+Math.cos(y*2.4)*Math.sqrt(y),p=e+Math.sin(y*2.4)*Math.sqrt(y);if(!x(_,p))return;fm.push(o),o.position.set(_,se(_,p),p);let m=i%4,E=0,v=i*2.4,g=0;dm.push((y,T)=>{const A=o.position;if(m>0){m-=y,a.rotation.x=.45+.48*Math.sin(T*2+i);return}if(E<=0){for(let S=0;S<18;S++){const P=Math.random()*$*2,F=3+Math.random()*12;let V=!0,k=A.y;for(let H=.45;H<F+.46;H+=.45){const X=A.x+H*Math.sin(P),j=A.z+H*Math.cos(P),q=se(X,j);if(!x(X,j)||Math.abs(k-q)>.42){V=!1;break}k=q}if(V){v=P,E=F;break}}if(E<=0){m=.8;return}}const R=Math.atan2(Math.sin(v-o.rotation.y),Math.cos(v-o.rotation.y));if(o.rotation.y+=Be.clamp(R,-3*y,3*y),Math.abs(R)>.14)return;const M=Math.min(E,y*(r?1.03:1.55));A.x+=M*Math.sin(v),A.z+=M*Math.cos(v),A.y=se(A.x,A.z),E-=M,g+=M*4,a.rotation.x=(r?.32:.08)+.07*Math.sin(g),c.forEach((S,P)=>S.rotation.x=.4*Math.sin(g+(P===0||P===3?0:$))),E<=0&&(m=1+Math.random()*4)})}for(const[n,[t,e]]of[[78,112],[98,138],[186,102],[124,192],[196,235],[72,264],[97,313],[184,337],[166,359],[201,401],[77,419],[144,454],[192,493],[94,482]].entries())zf("deer",t,e,n);for(const[n,[t,e]]of[[165,141],[179,169],[91,219],[189,288],[76,371],[166,429],[99,499]].entries())zf("boar",t,e,n);for(const[n,[t,e]]of[[281,131],[309,102],[346,144],[370,186],[330,252],[300,221],[266,249]].entries())zf("goat",t,e,n);function pm(n,t,e){dm.forEach((i,s)=>{const r=fm[s];r.visible=r.position.distanceToSquared(e)<12100,r.visible?i(t,n):(r.userData.wait=(r.userData.wait||0)+t,r.userData.wait>.48&&(i(r.userData.wait,n),r.userData.wait=0))})}const Ky=["Bowling","Basketball","Turbo Sprint"];function mm(n,t,e){n.innerHTML="<h2>"+Ky[t]+'</h2><canvas width="640" height="420" id="cabinet"></canvas><div class="guide"></div><button id="leaveGame">Zur Halle</button>';const i=n.querySelector("canvas"),s=i.getContext("2d"),r=n.querySelector(".guide");n.querySelector("#leaveGame").onclick=e,r.textContent=["Auf die Bahn tippen und alle zehn Pins in zwei Würfen abräumen.","Tippe zum Werfen, wenn der Ball mittig unter dem Korb ist. Fünf Versuche!","Tippe auf eine Spur und weiche 15 Autos aus."][t];const o=(R,M,S,P,F)=>{s.fillStyle=F,s.fillRect(R,M,S,P)},a=(R,M,S,P)=>{s.fillStyle=P,s.beginPath(),s.arc(R,M,S,0,Math.PI*2),s.fill(),s.strokeStyle="#151632",s.lineWidth=3,s.stroke()},c=(R,M)=>{s.font="bold 26px Arial",s.fillStyle="white",s.textAlign="center",s.fillText(R,320,M)};let l=0,h=performance.now(),u=0,f=0,d=320,x=320,_=-1,p=1,m=0,E=0,v="";const g=Array.from({length:10},(R,M)=>{const S=Math.floor((Math.sqrt(1+8*M)-1)/2);return{x:320+(M-S*(S+1)/2-S/2)*58,y:197-S*35,up:!0}});function y(R){if(v){mm(n,t,e);return}t===2?p=Math.min(2,Math.max(0,Math.floor((R-95)/150))):_<0&&(x=t===0?Math.max(130,Math.min(510,R)):d,_=0,f++)}i.onpointerdown=R=>{const M=i.getBoundingClientRect();y((R.clientX-M.left)*640/M.width)};function T(R,M,S){for(const P of[-1,1])for(const F of[-1,1])o(R+P*30-7,M+F*27-12,14,24,"#060a17");o(R-30,M-47,60,94,S),o(R-21,M-20,42,37,"#1a2243"),o(R-4,M-47,8,27,"white")}function A(R){if(!i.isConnected||n.hidden)return;const M=Math.max(0,Math.min(.05,(R-h)/1e3));h=R,v||(l+=M,_>=0&&(_+=M));const S=s.createLinearGradient(0,0,0,420);S.addColorStop(0,"#301963"),S.addColorStop(1,"#070b26"),s.fillStyle=S,s.fillRect(0,0,640,420);for(let P=0;P<16;P++)o(P*43,0,2,420,"#41357e");if(t===0){o(95,48,450,372,"#ff6eaf"),o(104,48,432,372,"#b77542");for(let k=0;k<12;k++)o(104+k*36,48,34,372,k%2?"#eca868":"#ffd894");const P=_<0?0:Math.min(1,_/.8),F=320+(x-320)*Math.min(1,P*1.35),V=366-340*P;for(const k of g)if(k.up){if(_>=0&&Math.hypot(k.x-F,k.y-V)<42)for(const H of g)H.up&&H.y<=k.y&&Math.abs(H.x-k.x)<31+(k.y-H.y)*.78&&(H.up=!1,u++);k.up&&(a(k.x,k.y,14,"white"),o(k.x-6,k.y-21,12,16,"#fa4550"),a(k.x,k.y-22,8,"white"))}a(F,V,25,"#7d39de"),a(F+4,V-9,4,"#252243"),_>.88&&(_=-1,(f===2||u===10)&&(v=u===10?f===1?"Strike!":"Spare!":"Pins · "+u+"/10")),c("Pins "+u+" / 10     Wurf "+Math.min(2,f+(_<0?1:0))+"/2",32)}else if(t===1){o(223,55,194,88,"#f4fcff"),o(264,73,112,64,"#eb5b37"),o(271,80,98,57,"#292448");for(let F=0;F<9;F++)o(273+F*11,143,3,44,"#defafa");_<0&&(d=320+224*Math.sin(l*2.35));const P=_<0?0:_;a(d,356-1150*P+1190*P*P,26,"#ff862e"),o(d-25,354-1150*P+1190*P*P,50,4,"#632b21"),o(259,138,122,10,"#ff5124"),_>1&&(Math.abs(x-320)<41&&u++,_=-1,f===5&&(v="Treffer · "+u+"/5")),c("Treffer "+u+"     Würfe "+f+"/5",33)}else{o(89,0,462,420,"#2ae3dc"),o(95,0,450,420,"#232c45"),E+=v?0:M*(265+u*14);for(let P=-1;P<7;P++)for(const F of[245,395])o(F-3,P*80+E%80,6,40,"#9aaaca");E>535&&(E=0,u++,m=(m+1+Math.floor(Math.random()*2))%3,u>=15&&(v="Ziel erreicht!")),T(170+m*150,E-55,"#ff4767"),T(170+p*150,345,"#24ebea"),Math.abs(E-400)<90&&p===m&&(v="Crash · "+u+"/15"),c("Überholt "+u+" / 15",34)}if(v){o(62,155,516,114,"#10162aef"),c(v,201),c("Tippen für eine neue Runde",242);return}requestAnimationFrame(A)}requestAnimationFrame(A)}const Ho=new D;function Jn(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ho.copy(t),Ho[i]=0,Ho.normalize();const l=.5*o/(o+a),h=1-Ho.angleTo(n)/c;return Math.sign(Ho[e])===1?h*l:a/(o+a)+l+l*(1-h)}class Fl extends Ds{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new D,l=new D,h=new D(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,x=u.length/6,_=new D,p=.5/o;for(let m=0,E=0;m<u.length;m+=3,E+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/x)){case 0:_.set(1,0,0),d[E+0]=Jn(_,l,"z","y",r,i),d[E+1]=1-Jn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),d[E+0]=1-Jn(_,l,"z","y",r,i),d[E+1]=1-Jn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),d[E+0]=1-Jn(_,l,"x","z",r,t),d[E+1]=Jn(_,l,"z","x",r,i);break;case 3:_.set(0,-1,0),d[E+0]=1-Jn(_,l,"x","z",r,t),d[E+1]=1-Jn(_,l,"z","x",r,i);break;case 4:_.set(0,0,1),d[E+0]=1-Jn(_,l,"x","y",r,t),d[E+1]=1-Jn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),d[E+0]=Jn(_,l,"x","y",r,t),d[E+1]=1-Jn(_,l,"y","x",r,e);break}}static fromJSON(t){return new Fl(t.width,t.height,t.depth,t.segments,t.radius)}}const _e=new Fl(1,1,1,2,.14),I0=new Fn(.5,.5,1,24),rn=11977164;function je(n,t=0,e=0,i=0){const s=new re;return n.add(s),s.position.set(t,e,i),s}const xt=je($t),tr=2109510,Ae=je(xt,0,.92,0);U(Ae,0,.34,0,.51,.66,.31,tr,_e);U(Ae,0,.48,0,.53,.15,.33,ce,_e);U(Ae,0,.86,0,.41,.45,.43,_t,_e);U(Ae,0,.86,.077,.425,.19,.39,Gt,_e);U(Ae,0,.88,0,.093,.45,.45,ce,_e);jt(Ae,"MW",0,.29,-.16,.33,.13,$);const Bf=[-1,1].map(n=>{const t=je(Ae,n*.33,.56),e=je(xt,n*.145,.94),i=je(e,0,-.415);return U(t,0,-.18,0,.16,.43,.21,ce,_e),U(t,0,-.49,.07,.155,.31,.17,tr,_e).rotation.x=-.42,U(t,0,-.65,.15,.17,.18,.18,Gt,_e),U(e,0,-.2,0,.22,.46,.25,tr,_e),U(i,0,-.2,0,.2,.44,.215,tr,_e),U(i,0,-.43,.05,.22,.16,.34,Gt,_e),{arm:t,leg:e,knee:i,s:n}});function gm(n,t){Ae.position.y=.92+Math.abs(Math.sin(n))*.05*t;for(const{arm:e,leg:i,knee:s,s:r}of Bf)e.rotation.x=r*Math.sin(n)*.6*t,i.rotation.x=-e.rotation.x,s.rotation.x=Math.max(0,-r*Math.cos(n))*.85*t}const fi=new zi(.5,16,12),Gu=new Zn(.5,1,16);function kf(n,t,e,i,s,r){const o=e>0,a=je($t,t,0,e),c=je(a),l=[],h=o?0:$,u=o?.88:.41,f=o?1.54:1.39,d=o?1.4:.91,x=o?1.49:.53;a.rotation.order="YXZ",a.rotation.y=h;const _=new dn({color:i,roughness:.24,metalness:.31}),p=(g,y,T,A,R,M,S=i)=>{const P=U(c,g,x+y,T,A,R,M,S,_e);return S===i&&(P.material=_),P};for(const g of[-1,1])p(g*1.14,.47,.86,.27,.15,.25,rn),p(g*1.14,.47,.735,.216,.12,.04,an),p(g*.82,.04,-2.283,.39,.17,.08,16722234),p(g*.82,.082,-2.33,.33,.041,.018,16755840),p(g*.67,-.23,-2.26,.24,.15,.31,rn);p(0,-.21,0,1.9,.32,4.36,Gt),p(0,.1,0,2.1,o?.72:.51,4.54);const m=[2,4,5,6,7,9,10,11,13,19].includes(r);if([2,4,5,9,13,19].includes(r)){const g=r===4?1.12:r===5?1.82:1.55,y=o?1.58:r===2?.82:1.17,T=r===4?.22:-.14;U(c,0,x+(o?.48:.31),T,g,y,2.77,an,fi),U(c,0,x+(o?.48:.31),T-.25,g+.04,y+.06,2.38,i,fi);for(const A of[-1,1])U(c,A*.92,x+.19,1.42,.51,o?.98:.71,1.97,i,fi),p(A*1.04,.22,-.43,.17,.42,1.37,s).rotation.x=.17}if(r===10||r===6){const g=_e.clone(),y=g.attributes.position;for(let T=0;T<y.count;T++){const A=y.getY(T)+.5;y.setX(T,y.getX(T)*(1-A*.23)),y.setZ(T,y.getZ(T)*(1-A*.52)-A*.085)}g.computeVertexNormals(),U(c,0,x+.66,r===6?-.78:-.15,1.94,r===6?1.05:.63,r===6?1.65:2.86,an,g),p(0,r===6?1.18:.97,r===6?-.94:-.39,1.56,.11,r===6?.87:1.45,s)}m||(p(0,.49,-.22,1.83,o?.88:r===2?.51:.66,2.13,an),p(0,o?.97:r===2?.77:.84,-.29,1.86,.13,1.94)),p(0,.05,2.27,1.15,.29,.12,Gt),p(0,-.19,2.29,2.08,.14,.15,St);for(const g of[-1,1]){p(.76*g,.11,2.27,.45,.18,.09,16776144).material.emissive.setHex(16772533),p(.69*g,.08,-2.27,.63,.17,.1,15209250).material.emissive.setHex(10160136),p(.24*g,o?.47:.36,1.52,.23,.04,1.36,s),p(g*1.05,.08,0,.05,.13,4.12,s),m||(p(g*.87,.58,-1.15,.15,o?.8:.51,.19),p(g*.86,.55,.72,.11,o?.84:.46,.14).rotation.x=-.27),p(g,.48,.42,.3,.11,.21,Gt),p(.6*g,-.22,-2.32,.19,.19,.31,rn),o?(p(.9*g,.56,-1.48,.18,1.22,.19,rn),p(.9*g,1.14,-1.48,.2,.08,.2,Gt),p(.76*g,-.46,0,.16,.15,3.8,s)):(p(.73*g,.55,-1.91,.1,r===2?.84:.55,.12,St),p(g*1.05,-.16,0,.14,.09,4,s));for(const y of[-1,1]){let T=function(R,M,S,P){U(A,g*R,0,0,M,S,M,P,I0).rotation.z=$/2};const A=je(a,g*d,u,y*f);l.push(A),T(0,1.93*u,o?.86:.39,Gt),T(o?.44:.2,u*1.15,.045,St),T(o?.47:.23,u*.92,.05,s),T(o?.5:.26,u*.52,.06,Gt);for(let R=0;R<20;R++){const M=R*$/10;o&&U(A,0,u*.95*Math.cos(M),u*.95*Math.sin(M),.92,.1,.18,2303275).rotation.set(M,.24*(R%2?1:-1),0),R%4===0&&(U(A,(o?.54:.3)*g,.33*u*Math.cos(M),.33*u*Math.sin(M),.04,u*.34,.08,rn).rotation.x=M)}Ze(A),o&&(p(g*.78,-.52,y*f,.21,.9,.21,s).rotation.z=g*.35,p(g,-.56,y*.86,.13,.12,1.9,rn).rotation.x=y*.31)}o&&p(0,u-x,g*f,2.9,.22,.22,St)}if(o||p(0,r===2?.98:.8,-1.95,2.42,.09,.46,s),r===3&&p(0,.46,1.25,.78,.28,.7,Gt),r===1)for(let g=-2;g<=2;g++)p(g*.32,1.16,.46,.26,.23,.19,16776144);const E=(g,y,T,A,R,M=0)=>{U(c,g,x+y,T,A*.39,A,A*.39,R,Gu).rotation.z=M},v=(g,y,T,A)=>{for(const[R,M,S]of[[0,1,St],[-.65,.85,rn],[-.71,.66,s],[-.77,.38,_t]]){const P=U(c,g,x+y,T+R*A,A*M,R===0?1.32*A:.1,A*M,S,I0);P.rotation.x=$/2}};for(const g of[-1,1])switch(r){case 0:p(g*.94,.75,-1.34,.14,1.3,.16,Gt).rotation.x=.55,p(g*.8,.58,-1.84,.22,.35,.85,Gt);break;case 1:for(let y=0;y<4;y++)E(g*.98,.73,-1.8+y*.35,.7,s,-g*.55);break;case 2:p(g*1.04,.81,-1.86,.11,.62,.7,s).rotation.z=-g*.32;break;case 3:for(let y=0;y<3;y++)p(g*1.09,.22,-.92+y*.22,.12,.43,.09,Gt).rotation.x=-.44;break;case 4:v(g*1.08,.54,-1.54,.9),p(g*1.19,.97,-1.8,.1,1.06,.86,s).rotation.z=-g*.33;break;case 5:p(g*1.21,.42,-.57,.92,.16,2.38,s).rotation.set(.21,-g*.35,g*.28),p(g*.67,.51,1.72,.44,.16,1.55).rotation.x=.19;break;case 6:for(let y=0;y<4;y++)p(g*(.55+y*.12),.76,.98+y*.27,.17,.94,.18,rn).rotation.z=-g*.5;p(g*1.13,.09,-.13,.2,.24,1.74,rn);break;case 7:U(c,g*.67,x+.25,-1.56,1.24,1.34,1.6,s,fi),v(g*.7,.32,-1.99,.53);break;case 8:for(let y=0;y<2;y++)p(g*(.2+y*.4),.46,2.18,.35,.36,.25,16776144);p(g*.91,1.06,0,.09,.13,2.05,rn);break;case 9:for(let y=0;y<6;y++)E(g*.87,.53,-2+y*.38,.86-y*.07,s,-g*.85);break;case 10:for(let y=0;y<6;y++)p(g*1.09,.13,-1.08+y*.38,.12,.49,.15,s).rotation.x=.54;v(g*.84,.47,-1.79,.54);break;case 11:U(c,g*.5,x+.7,-.53,.1,.1,.1,rn,new is(3.9,.7,6,20)),p(g*.52,.49,-.13,.59,.65,.3,Gt);break;case 12:p(g*1.08,1.06,.2,.96,.29,.37,_t).rotation.z=g*.31,E(g*1.55,1.57,.2,1.05,_t,-g*.28),p(g*.83,.14,2.43,.22,.87,.19,St);break;case 13:for(let y=0;y<7;y++)E(g*1.05,.05,-.27+y*.36,.41,_t,$);p(g*1.05,.43,1.58,.18,.21,.56,Gt).rotation.x=.33,p(g*1.29,.53,-1.74,1.04,.11,.95,s).rotation.y=-g*.58;break;case 14:p(g*.59,1.25,.25,.83,.3,.43,g>0?2124799:16719904);for(let y=0;y<6;y++)p(g*1.05,.81,-2+y*.19,.12,.86,.06,rn);break;case 15:p(g*1.14,.28,2.25,.47,.54,.97,s).rotation.y=g*.39,E(g*.98,.36,2.73,.63,_t,$);break;case 16:for(let y=0;y<4;y++)E(g*.68,1.03,-2+y*.29,1.5-y*.24,y%2?_t:s,g*.31);break;case 17:p(g*.94,1.21,-.5,.1,.24,2.36,St),p(g*.55,1.41,-.39,.83,.41,1.1,s),p(g*.91,.38,2.37,.17,1.16,.19,St);break;case 18:for(let y=0;y<3;y++)p(g*.86,1.29,-1.67+y*.51,.17,1.61,.39,s).rotation.set(-.37,0,-g*.58);break;case 19:v(g*.89,1,-1.76,1.14),p(g*.89,.98,-.84,.49,.53,.9,St)}switch(r){case 0:p(0,1.25,-1.05,2,.14,.15,Gt);break;case 3:p(0,.69,1.26,.83,.25,.53,rn);break;case 6:p(0,.63,1.37,1,.57,1.2,Gt);break;case 7:U(c,0,x+.56,.15,1.91,1.58,2.3,an,fi);break;case 8:p(0,.99,-.07,1.23,.22,.68,s);break;case 9:for(let g=0;g<5;g++)E(0,1.12,-1+g*.35,1-g*.12,s);break;case 10:p(0,.41,1.44,1.97,.1,1.46,Gt).rotation.x=.13;break;case 11:p(0,.54,.68,1.85,.46,.12,an).rotation.x=-.35;break;case 12:p(0,.26,2.48,1.79,.17,.15,St);break;case 13:E(0,1.52,-.65,1.51,s);break;case 14:p(0,.81,-1.57,2.06,1.08,1.4),p(0,1.44,-1.52,1.95,.16,1.54,_t);break;case 15:for(let g=0;g<8;g++)p(0,.56+g*.29,-1.83-.46*Math.sin(g*.72),.39,.47,.47,g%2?s:Gt);E(0,2.39,-1.13,.94,s,$);break;case 16:p(0,.09,2.54,2.95,.89,.23,rn).rotation.x=-.35;break;case 17:p(0,1.13,-.51,2.04,.14,2.42,St);break;case 18:for(let g=0;g<3;g++)p(0,.49,1+g*.48,2.1,.07,.22,s);break;case 19:v(0,1.46,-1.63,.93)}if(r>=20){for(const g of[-1,1])p(g*.83,1.22,-1.7,.1,.76,1,s).rotation.x=.4,r%2?v(g*.66,1,-1.9,.45):p(g*.97,.72,.26,.23,.19,3.8,s);r%4<2&&p(0,1.61,-1.85,2.4,.13,.65,s)}return jt(c,n,0,x+.1,-2.29,.71,.18,$),Ze(c),{name:n,root:a,wheels:l,yaw:h,truck:o,r:u,radius:o?2.36:2.08,home:new D(t,0,e)}}const _m=[["TITAN",ce,Gt,25],["VORTEX",5846476,12648248,28],["PULSE",314843,16722032,40],["FURY",13506858,_t,35],["JETSTREAM",3162589,16751127,44],["MANTA",51603,5514924,41],["HELLFIRE",16728112,16763682,38],["BUBBLE GUM",16737468,4520444,34],["DUST DEVIL",16759314,Gt,36],["DRAGON",3521381,16735010,39],["LASER",2630213,1370874,43],["SUNSET",14762370,16758304,37],["EL TORO",11148578,16758308,27],["REEF",1472718,8579836,29],["RESCUE",15738409,_t,26],["SKORPION",3352128,16726173,28],["FROST",6327020,9175030,24],["SAFARI",3567686,16759848,27],["HORNET",16759817,Gt,30],["NOVA",6764252,4716287,32],["BISON",9983028,16763715,31],["VIPER",3305808,12451638,30],["TUNDRA",12904191,3373021,30],["RAVEN",3223628,15479791,33],["ORBIT",13465583,2293502,42],["BLITZ",16627734,2173235,46],["CORAL",15353661,16764330,38],["GECKO",6016309,862517,41]],po=_m.map(([n,t,e,i],s)=>{const r=s<2||s>=12&&s<24,o=kf(n,s===1||s===3?-6:6,r?6:-6,t,e,s);return s>=4&&o.root.removeFromParent(),{...o,max:i,color:t,accent:e}}),ji=po.slice(0,4),Zc=document.createElement("canvas");Zc.width=Zc.height=128;const Hf=Zc.getContext("2d"),Ol=Hf.createRadialGradient(64,64,5,64,64,64);Ol.addColorStop(0,"#000c");Ol.addColorStop(.6,"#0008");Ol.addColorStop(1,"#0000");Hf.fillStyle=Ol;Hf.fillRect(0,0,128,128);const xm=new Sn({map:new dr(Zc),transparent:!0,depthWrite:!1});for(const n of[xt,...po.map(t=>t.root)]){const t=new pe(new ai(n===xt?1.4:5,n===xt?1:6.4),xm);t.rotation.x=-$/2,t.position.y=n===xt?.022:.08,n.add(t)}function Zo(n){gm(0,0);for(const{arm:t,leg:e,knee:i,s}of Bf)e.position.x=s*(n?.31:.145),e.rotation.z=n?s*.38:0,e.rotation.x=n?-.75:0,i.rotation.x=n?1:0,t.rotation.x=n?-.84:0}function vm(n,t,e,i,s,r){const o=je($t,29+6*[0,1,3,2][n],0,-2.25),a=je(o),c=je(a,0,1.47,.53),l=16234291,h=2630187,u=6107166,f=new dn({color:e,roughness:.84,metalness:0}),d=(v,g,y,T,A,R,M,S)=>{const P=U(v,g,y,T,A,R,M,S,fi);return S===e&&(P.material=f),P};d(a,0,1.31,0,.84,.83,1.99,e),d(a,0,1.35,-.61,.85,.85,.91,e),d(a,0,1.56,0,.94,.46,.91,s),U(a,0,1.77,0,.72,.15,.62,u,_e),d(c,0,.33,.28,.52,1.32,.66,e).rotation.x=.49,d(c,0,.85,.58,.47,.52,.67,e),d(c,0,.72,.84,.37,.38,.72,e).rotation.x=.48,d(c,0,.58,1.1,.39,.33,.34,n?15318999:5515808),d(c,0,.64,1,.415,.375,.095,u).rotation.x=.4,(n===1||n===2)&&(U(c,0,1.28,.92,.17,.73,.17,l,Gu).rotation.x=.52);for(let v=0;v<8;v++){const g=n?[i,s,r,16777215,r,s,i,r][v]:i;d(c,0,.15+v*.114,-.12+v*.071,.29,.45,.21,g).rotation.x=.28,d(a,(v%3-1)*.063,1.48-v*.12,-1-v*.047,.23,.49,.25,g).rotation.x=.32}const x=[],_=[];for(const v of[-1,1]){U(c,v*.15,1.17,.49,.15,.33,.15,e,Gu).rotation.z=-v*.18;for(let g=0;g<4;g++){const y=[i,s,r,_t][g];n?(d(c,v*.16,.18+g*.22,-.06+g*.098,.19,.53,.31,y).rotation.x=.44,U(a,v*.399,1.46,-.57-g*.084,.045,.12,.12,y,_e).rotation.x=.785):t==="Flocke"&&d(a,v*.378,1.4+g%2*.1,-.38-g*.13,.09,.15,.13,i)}d(c,v*.207,.907,.74,.087,.11,.11,Gt),d(c,v*.227,.924,.782,.028,.032,.03,_t),d(c,v*.166,1.155,.548,.067,.135,.041,13142390),d(c,v*.113,.61,1.231,.055,.06,.053,h);for(const g of[-1,1]){const y=je(o,v*.245,1.35,g*.615),T=je(y,0,-.64,0);d(y,0,-.22,0,.31,.89,g<0?.46:.34,e),d(T,0,-.28,0,.155,.74,.18,e),d(T,0,-.49,0,.17,.25,.19,_t),U(T,0,-.615,.035,.194,.17,.26,h,_e),x.push({leg:y,shin:T,s:v,t:g})}if(n>=2){const g=je(a,v*.35,1.55,.28);for(let y=0;y<10;y++){const T=d(g,v*(.42+.157*y),.03*y,-.56+y*.085,.44,.17,1.55-y*.045,[i,s,r,_t,s][y%5]);T.rotation.y=-v*(.12+y*.088)}d(g,v*.87,.17,.09,1.8,.33,.64,i).rotation.z=v*.16,Ze(g),_.push({wing:g,s:v})}}Ze(c),Ze(a);const p=new pe(new ai(2.2,3.2),xm);p.rotation.x=-$/2,p.position.y=.065,o.add(p);let m=0;function E(v,g,y){m+=v*(y?6:3+g*9),p.visible=!y,a.position.y=y?.065*Math.sin(m):.06*g*Math.abs(Math.sin(m)),c.rotation.x=.075*Math.cos(m)*g;for(const{leg:T,shin:A,s:R,t:M}of x){const S=Math.sin(m)*R*M;T.rotation.x=y?.4:.52*g*S,A.rotation.x=y?.62:Math.max(0,Math.cos(m)*R*M)*g*.67}for(const{wing:T,s:A}of _)T.scale.x=y?1:.48,T.rotation.z=A*(y?.56*Math.sin(m):.3),T.rotation.y=A*(y?0:1.26)}return E(0,0,!1),{name:t,root:o,animate:E,head:c,home:o.position.clone(),yaw:0,radius:1.49,canFly:n>=2}}const Jy=[[0,"Karamell",12081961,4334377,15642195,16774352],[1,"Regenbogen",16775418,16721547,320506,16762402],[2,"Sternenwind",14281471,7823839,839660,16743111],[0,"Flocke",15656660,9071956,14591304,16777215],[0,"Mitternacht",2697280,1381925,7821720,13283839],[1,"Zuckerwatte",16750538,10367743,16775027,6750199],[1,"Meeresglanz",5237207,1334015,15547326,12975941],[1,"Sonnenfunke",16764230,16727334,16397749,7548415],[2,"Mondlicht",5849783,2748159,16735219,16770409],[2,"Morgenrot",16743796,16768563,15344782,9718781],[3,"Wolkenweiß",16776954,16107092,16772533,11460607],[3,"Gewitter",3290961,10520314,5676031,14011647],[3,"Koralle",16757147,11870296,16741972,16771714]],$c=Jy.map(([n,t,e,i,s,r],o)=>{const a=vm(n,t,e,i,s,r);return o>=3&&a.root.removeFromParent(),{...a,index:n,color:e,accent:i}}),Qy=[...$c.slice(0,3),$c[10]];$t.add($c[10].root);function Fh(n,t,e,i){const s=new re,r=je(s),o=je(s,0,2.88,0),a=je(s,.18,1.9,-3.56),c=(h,u,f,d,x,_,p=t)=>U(r,h,u,f,d,x,_,p,_e);s.position.set(-29,0,-5),U(r,0,1.41,.4,2.04,1.93,3.8,t,fi),U(r,0,1.56,1,1.98,1.6,2.84,an,fi),c(0,1.51,-1.96,.28,.33,3.42).rotation.x=.13,c(0,1.99,-3.48,.15,1.4,.58,e).rotation.x=-.25,c(0,1.64,-3,1.9,.12,.43,e),c(0,2.47,-.15,1.02,.37,1.92),c(0,2.66,0,.19,.52,.19,St),c(0,1.66,2.29,.062,1.12,.08,St).rotation.x=-.36,c(0,.84,1.81,.39,.2,.29,_t);for(const h of[-1,1]){c(h*.67,1.57,1.98,.061,1.12,.08,St).rotation.x=-.26,c(h*1.013,1.29,-.08,.054,.064,.24,rn),c(h*.514,2.46,-.57,.045,.24,.71,St);for(let u=0;u<4;u++)c(h*.542,2.46,-.8+u*.15,.028,.19,.04,rn).rotation.x=.32;c(h*.92,1.69,-3,.12,.1,.24,h<0?16728116:3470483),c(h*.152,1.66,-3.39,.025,.13,.38,_t).rotation.x=-.25,c(h*.92,.11,.31,.11,.16,3.14,St),c(h*.92,.21,1.92,.11,.16,.51,St).rotation.x=-.42;for(const u of[-1,1])c(h*.76,.45,.28+u*.83,.09,.91,.11,St).rotation.z=h*.48;c(h*.946,1.42,.19,.09,1.08,1.24),c(h*.99,1.63,.19,.07,.56,.98,an),c(h*1.01,1.14,.24,.055,.15,1.26,e),i===0?(c(h*1.08,1,-.38,.05,.54,.17,_t),c(h*1.08,1,-.38,.05,.17,.54,_t)):i===1?(c(h*1.13,.97,-.38,1.15,.12,.66,e).rotation.z=h*.28,U(r,h*1.33,1.19,-.4,.52,.56,1.8,t,fi)):(U(r,h*.93,.24,.36,.53,.52,3.44,e,fi),c(h*.51,2.42,-.45,.42,.48,1.68,St))}for(let h=0;h<3+i;h++){const u=je(o);u.rotation.y=h*2*$/(3+i),U(u,1.56,0,0,3.09,.045,.18,Gt),U(u,2.73,0,0,.066,.053,.188,_t),U(u,3,0,0,.27,.055,.19,e)}for(let h=0;h<2;h++)U(a,0,0,0,.06,1.36,.1,Gt).rotation.x=h*$/2;c(0,2.58,-3.35,.17,.12,.36,_t).rotation.x=-.25,c(0,1.62,-1.43,.68,.26,.12,St);for(const h of[-1,1])c(h*.22,1.62,-1.51,.19,.16,.08,16729648),c(h*.146,1.65,-2.62,.02,.16,.27,e).rotation.x=.13;Ze(r);function l(h,u,f){o.rotation.y+=h*(f?33:5),a.rotation.x+=h*(f?53:8)}return{root:s,home:s.position.clone(),yaw:0,name:n,color:t,accent:e,index:4,canFly:!0,radius:3.72,animate:l}}const Mm=[Fh("Lifeguard",15348518,_t,0),Fh("Falke",2109264,3996916,1),Fh("Seestern",16756001,1663660,2)],mo=[...Qy,Mm[0]];$t.add(mo[4].root);function t3(n){const[t,e,i]=_m[[12,14,18][n]];return kf(t,6,6,e,i,[12,14,18][n])}function Ri(n){const t=n;return t.material=t.material.clone(),t.material.color}const zl=[Ri(Ae.children[0])],ym=[],e3=Ri(Ae.children[1]);for(const{arm:n,leg:t,knee:e}of Bf)zl.push(Ri(n.children[0]),Ri(n.children[1])),ym.push(Ri(t.children[1]),Ri(e.children[0]));for(const n of Ae.children.slice(2,5))n.visible=!1;U(Ae,0,.86,0,.43,.45,.44,16039054,_e);U(Ae,0,.775,.222,.086,.016,.012,8731690,_e);for(const n of[-1,1])U(Ae,n*.219,.844,0,.065,.114,.095,16039054,_e),U(Ae,n*.092,.93,.221,.079,.016,.018,6831921,_e).rotation.z=.085*n,U(Ae,n*.17,.326,-.158,.032,.5,.026,1518403,_e);U(Ae,0,.308,-.175,.273,.236,.05,1321018,_e);jt(Ae,"MW",0,.31,-.207,.236,.087,$);const Vf=[];function jc(n,t,e,i,s,r){const o=U(Ae,n,t,e,i,s,r,Gt,_e);return Vf.push(Ri(o)),o}const n3=jc(0,1.04,0,.47,.16,.48),U0=jc(0,.92,-.19,.47,.34,.17),i3=[-1,1].map(n=>{U(Ae,n*.092,.86,.22,.043,.063,.023,Gt,_e),U(Ae,n*.087,.877,.234,.012,.014,.006,_t);const t=jc(n*.275,.77,-.085,.14,.53,.18);t.rotation.z=n*.16;const e=jc(n*.204,.935,.111,.071,.18,.16),i=U(Ae,n*.25,.965,-.085,.15,.07,.19,ce,_e);return{braid:t,bang:e,tie:i}}),Sm=U(Ae,0,1.112,0,.521,.183,.522,tr,_e),Em=U(Ae,0,1.054,.285,.526,.055,.26,tr,_e),Wu=U(Ae,0,.615,-.117,.6,.24,.42,tr,_e),s3=U(Ae,0,1.128,.261,.125,.076,.013,_t,_e),r3=[-1,1].map(n=>U(Ae,n*.075,.457,.175,.017,.19,.02,_t));zl.push(...[Sm,Em,Wu].map(Ri));function o3(n,t,e,i,s){bm.forEach((r,o)=>r.visible=e===4+o),wm.forEach((r,o)=>r.visible=s===3+o),zl.forEach(r=>r.setHex(i)),Vf.forEach(r=>r.setHex(t)),ym.forEach(r=>r.setHex(s===2?i:2571349)),e3.setHex(s===1?i:s===2?_t:ce),Sm.visible=Em.visible=s3.visible=e===0,Wu.visible=s===1,r3.forEach(r=>r.visible=Wu.visible),U0.scale.y=e===1?.73:.34,U0.position.y=e===1?.72:.92,n3.scale.x=n?.5:.47;for(const{braid:r,bang:o,tie:a}of i3)r.visible=a.visible=e===2,o.scale.y=e===1?.64:n?.36:.15,o.position.y=1.02-o.scale.y/2,o.position.x=Math.sign(o.position.x)*(n?.229:.205)}function Gf(n,t,e,i,s){const r=kf(n,t,e,i,_t,s);return r.yaw=r.root.rotation.y=0,{...r,color:i,accent:_t,max:38}}const a3=Gf("FLASH",450,-334,16738343,24),Rs=Gf("Polizei",-39,-198,1205716,3),_i=Gf("Feuerwehr",-26,-198,15020075,2),Kc=[a3,Rs,_i];for(const n of[_i,Rs]){const t=n.root,e=n===_i;if(e){U(t,0,1.72,-.67,2.1,1.95,2.96,13182504);for(const i of[-1,1]){U(t,i*1.06,1.7,-.7,.06,1.46,2.44,rn);for(let s=0;s<7;s++)U(t,i*1.1,1.1+s*.2,-.7,.04,.034,2.4,St);U(t,i*.4,2.8,-.25,.1,.1,3.8,_t)}for(let i=0;i<11;i++)U(t,0,2.8,-2+i*.34,.8,.08,.08,_t);U(t,0,1.77,1.26,2,1.62,1.03,15546927),U(t,0,2.05,1.8,1.9,.8,.08,an)}for(const i of[-1,1]){U(t,i*1.12,1,0,.05,.38,3.7,e?16771584:_t),jt(t,e?"112":"POLIZEI",i*1.16,1.05,0,1.76,.36,i*$/2);const s=U(t,i*.58,e?2.83:1.88,e?1.26:0,.74,.3,.44,2255850);s.name=i===1?"right":"left",s.material=new Sn({color:2112175})}}const Wf=je($t),ia=new Map,c3=new Fl(1,1,1,1,.13);function Oh(n,t,e,i,s,r){const o=po[n].root;o.updateMatrixWorld(!0);const a=new fe().makeRotationY(s).scale(new D(r,r,r)).setPosition(t,e,i).multiply(o.matrixWorld.clone().invert());o.traverseVisible(c=>{if(!(c instanceof pe)||c.material.map||!c.material.color)return;const l=c.geometry===_e?c3:c.geometry;ia.has(l)||ia.set(l,[]);const h=a.clone().multiply(c.matrixWorld);for(let u=0;u<(c instanceof Di?c.count:1);u++){const f=new fe;c instanceof Di&&c.getMatrixAt(u,f),ia.get(l).push([h.clone().multiply(f),c.material.color])}})}let l3=0;for(const n of[-1,1])for(let t=-2;t<=2;t++)Oh([2,4,0,9,6,5,7,1,8,11][l3++],n*13.35,20.23,t*4.65,-n*1.35,.68),Oh(15+t+(n>0?5:0),t*4.5,20.25,n*13.5,n>0?$:0,.56),Oh([3,24,10,25,26][t+2],t*4.5,22.7,n*16.65,(n>0?$:0)+.25,.56);const h3=new dn({roughness:.29,metalness:.28});for(const[n,t]of ia){const e=new Di(n,h3,t.length);t.forEach(([i,s],r)=>{e.setMatrixAt(r,i),e.setColorAt(r,s)}),Wf.add(e)}ia.clear();function u3(n){Wf.visible=n.y>8&&Math.hypot(n.x,n.z)<100}Wf.visible=!1;const bm=Array.from({length:10},()=>je(Ae)),wm=Array.from({length:10},()=>je(Ae));function gi(n,t,e,i,s,r,o,a=0){const c=U(bm[n],t,e,i,s,r,o,Gt,fi);Vf.push(Ri(c)),c.rotation.z=a}gi(0,0,1.22,-.09,.36,.33,.36);gi(1,0,1.09,-.29,.21,.23,.22);gi(1,0,.81,-.32,.19,.59,.19,-.22);for(let n=0;n<7;n++){const t=n*$/6;gi(2,.258*Math.cos(t),.97+.19*Math.sin(t),.01,.22,.21,.49),gi(3,0,1.15,-.21+n*.07,.134,.21+.08*Math.sin(t),.14),gi(4,.26+.058*Math.sin(n*2),1-n*.081,.05,.15,.16,.17)}gi(5,-.05,1.06,.165,.54,.2,.24,.31);for(const n of[-1,1]){gi(6,n*.23,1.145,-.05,.26,.27,.25),gi(7,n*.231,.869,0,.143,.54,.44);for(let t=0;t<4;t++)gi(8,n*(.055+.06*t),1.1,.08,.113,.28-t*.026,.37,-n*.145*t);for(let t=0;t<5;t++)gi(9,n*(.225+.032*Math.sin(2*t)),.96-.098*t,-.045,.168,.22,.33)}function $e(n,t,e,i,s,r,o,a,c=0){const l=U(wm[n],t,e,i,s,r,o,a??_t,_e);a===void 0&&zl.push(Ri(l)),l.rotation.z=c}for(let n=0;n<10;n++)$e(n,0,.343,0,.548,.645,.362);for(const n of[-1,1])$e(0,n*.188,.38,.187,.12,.58,.04,Gt),$e(1,n*.112,.56,.206,.07,.29,.042,_t,-n*.9),$e(2,n*.185,.445,.203,.13,.43,.048,16763682),$e(3,n*.263,.563,0,.245,.21,.448,St,-n*.28),$e(4,n*.15,.36,.197,.16,.17,.04,9659191),$e(5,n*.16,.28,.198,.085,.61,.038,_t),$e(6,n*.13,.5,.195,.11,.44,.037,Gt),$e(7,n*.13,.53,.2,.1,.41,.035,1582137,-n*.54),$e(8,n*.218,.06,.02,.22,.39,.39,void 0,n*.26),$e(9,n*.16,.48,.2,.27,.12,.05,ce,n*.48);$e(0,0,.36,.21,.034,.6,.03,rn);$e(1,0,.035,0,.59,.21,.392);$e(2,0,.22,.211,.56,.09,.04,_t);$e(3,0,.4,.195,.27,.28,.055,3988974,.785);$e(4,0,.649,0,.63,.128,.47,14042155);$e(5,0,.14,.22,.557,.085,.03,Gt);$e(6,0,.253,.22,.42,.31,.045,2505043);$e(7,0,.56,.224,.082,.23,.04,16725044);$e(8,0,.203,0,.579,.088,.4,16764744);$e(9,0,.685,0,.6,.096,.43,1651785);const Tm=["auto","v8","marine","rotor","pony","whinny","f1"],Bl=new Map;let In,Ms=0,Xu="city",qu="";const Jc=document.getElementById("sound");function kl(){const n=document.hidden||!document.getElementById("portal").hidden,t=Xu+Ms+n;if(qu!==t){qu=t;for(const[e,i]of Bl){const s=!n&&Ms===0&&Xu===e?.53:0;i.gain.gain.setTargetAtTime(s,i.gain.context.currentTime,e==="skid"||Ms!==0||n?.035:.48)}}}async function f3(n,t){const e=await fetch("./audio/"+t+".mp3");if(!e.ok)throw Error(t);const i=await n.decodeAudioData(await e.arrayBuffer()),s=n.createBufferSource(),r=n.createGain();r.gain.value=0,s.buffer=i,s.loop=!0,s.connect(r).connect(n.destination),t!=="whinny"&&s.start(),Bl.set(t,{source:s,gain:r}),qu="",kl()}function Am(){if(!window.AudioContext){Jc.hidden=!0;return}if(!In){const n=In=new AudioContext;for(const t of["city","skid","metal","ride",...Tm])f3(n,t).catch(()=>{Jc.title="Ton konnte nicht vollständig geladen werden"})}In.resume().catch(()=>{})}document.addEventListener("visibilitychange",()=>{document.hidden?In?.suspend():In&&Ms!==2&&In.resume().catch(()=>{}),kl()});function d3(n,t,e){kl();const i=Bl.get("skid");if(!i)return;const s=i.gain.context.currentTime;i.gain.gain.setTargetAtTime(Ms===2||e||document.hidden?0:t*.65,s,.055),i.source.playbackRate.setTargetAtTime(.87+.25*t,s,.08)}let N0=0;function p3(n,t,e,i){if(!In)return;const s=In.currentTime;for(const r of Tm){const o=Bl.get(r);if(!o)continue;const a=Ms!==2&&!e&&!document.hidden;if(r==="whinny"){if(a&&i&&s>N0){N0=s+12+Math.random()*22;const l=In.createBufferSource();l.buffer=o.source.buffer,l.connect(o.gain),l.start()}o.gain.gain.setTargetAtTime(a&&i?.34:0,s,.08);continue}const c=r==="pony"?.52+Math.abs(t)*.062:r==="rotor"?1:.66+Math.min(.94,Math.abs(t)/(r==="f1"?48:33));o.source.playbackRate.setTargetAtTime(c,s,.15),o.gain.gain.setTargetAtTime(a&&n===r&&(r!=="pony"||Math.abs(t)>.45)?.41:0,s,.08)}}const Qc=document.getElementById("radio");Jc.onclick=()=>Qc.hidden=!Qc.hidden;["1 · City-Action","2 · Offroad-Metal","3 · Reitmusik","Nur Effekte","Ton aus"].forEach((n,t)=>{const e=document.createElement("button");e.textContent=n,Qc.append(e),e.onclick=()=>{Ms=t<3?0:t-2,t<3&&(Xu=["city","metal","ride"][t]),Qc.hidden=!0,Jc.textContent=t<3?"♫ Radio "+(t+1):n,Am(),kl()}});let Vo;function Rm(n){if(!In)return;if(n&&!Vo){const e=In.createOscillator(),i=In.createGain();i.gain.value=0,e.type="triangle",e.connect(i).connect(In.destination),e.start(),Vo={tone:e,level:i}}if(!Vo)return;const t=In.currentTime;Vo.tone.frequency.value=Math.floor(t*2)%2?440:585,Vo.level.gain.setTargetAtTime(n&&!document.hidden&&Ms!==2?.18:0,t,.03)}const Cs=n=>document.getElementById(n),To=document.createElement("div");To.id="response";To.innerHTML='<div id="dispatch"></div><button id="beacon">Blaulicht</button><button id="horn">Martinshorn</button><button id="help"></button>';Cs("roadHud").append(To);To.hidden=!0;const Is=new re,Ps=new re,Yi=new re,ms=new re;$t.add(Is,ms);Is.add(Ps,Yi);U(Ps,0,.7,0,4,1.1,2,15905059);U(Ps,.36,1.52,0,2.1,.8,1.78,3490659);U(Ps,-1.62,1.56,0,1.14,.12,2,16748050).rotation.z=.88;for(const n of[-1,1])for(const t of[-1,1])U(Ps,n*1.35,.46,t*.98,.75,.75,.3,1185830,new Fn(.5,.5,1,14).rotateX(Math.PI/2));for(let n=0;n<5;n++)U(Ps,n*1.8-3.6,.6,2,.75,1.2,.75,16737587,new Zn(.5,1,10)),U(Ps,n*1.8-3.6,.52,2,.47,.21,.47,16777215);for(let n=0;n<17;n++){const t=U(Yi,Math.sin(n*8)*3,0,Math.cos(n*23)*1.5,1.7,1,1.7,16748312,new Zn(.65,1,7));t.material=new Sn({color:[16736294,16756244,16768312][n%3]})}for(let n=0;n<40;n++)U(ms,0,0,0,.38,.38,.38,n%3?3788031:11534335,new Na(.5));const Hl=new re;Is.add(Hl);U(Hl,0,8,0,2,3,2,16760118,new Zn(.5,1,8).rotateZ(Math.PI));for(let n=0;n<4;n++)jt(Hl,"EINSATZ",Math.sin(n*Math.PI/2)*1.6,10,Math.cos(n*Math.PI/2)*1.6,5.6,1,n*Math.PI/2);let Yr,ys=!1,er=!1,Kr=!1,Vr=0,sa=!1;const wa=Is.position;function m3(){return Is.visible?[wa.x,wa.z]:void 0}function Xf(){Is.visible=ms.visible=!1,To.hidden=!0,Yr=void 0,ys=er=Kr=sa=!1,Vr=0,Rm(!1);for(const n of[_i,Rs])Cm(n,!1)}function Cm(n,t){for(const e of["left","right"]){const i=n.root.getObjectByName(e);i.material.color.setHex(t&&performance.now()%440<220==(e==="left")?6486783:1653180),i.scale.y=t?.46:.3}}Xf();function g3(n){Xf(),Yr=n,ys=!0,Is.visible=!0;const[t,e]=[[-125,-150],[75,-270],[-175,-350],[125,-430],[25,-110],[175,-550]][Math.floor(Math.random()*6)];wa.set(t,0,e-5),Yi.visible=n===_i,Ps.visible=!Yi.visible}Cs("beacon").onclick=()=>ys=!ys;Cs("horn").onclick=()=>er=!er;Cs("help").onclick=()=>{sa||(Kr=!0)};function _3(n,t){const e=n===_i||n===Rs;To.hidden=!e||t,Rm(e&&er&&!t);for(const i of[_i,Rs])Cm(i,i===n&&ys);Cs("beacon").classList.toggle("on",ys),Cs("horn").classList.toggle("on",er),e||(ys=er=!1,Kr=!1,ms.visible=!1)}function x3(n,t,e){if(!Yr&&t!==_i&&t!==Rs)return;const i=performance.now()/1e3;ms.visible=!1;const s=Cs("dispatch"),r=Cs("help");if(r.hidden=!0,s.textContent=sa?"Einsatz geschafft!":Yr?"Anderes Einsatzfahrzeug benötigt":"Freie Fahrt · Aufträge in der Leitstelle",!Yr||sa||(Hl.position.y=Math.sin(i*3)*.65,Yi.children.forEach((f,d)=>{f.scale.y=(4+2*Math.sin(d+i*6))*(1-Vr),f.position.y=f.scale.y/2}),t!==Yr))return;const o=t.root.position,a=wa.x-o.x,c=wa.z-o.z,l=Math.hypot(a,c),h=["↑","↖","←","↙","↓","↘","→","↗"][Be.euclideanModulo(Math.round((Math.atan2(a,c)-t.yaw)*4/Math.PI),8)],u=Yi.visible?"Brand":"Unfall";if(s.textContent=u+" · "+h+" "+Math.round(l)+" m"+(l<19?" · Anhalten":""),l>=19||Math.abs(e)>1){Kr=!1;return}r.hidden=!1,r.textContent=Kr?Math.floor(Vr*100)+" %":Yi.visible?"Wasser marsch!":"Unfallhilfe",Kr&&(s.textContent=Yi.visible?"Lösche Brand …":"Sichere Unfallstelle …",Vr=Math.min(1,Vr+n/3),Yi.visible&&(ms.visible=!0,ms.children.forEach((f,d)=>{const x=(i*1.72+d/40)%1;f.position.set(o.x+a*x,2.9+x*7-x*x*9,o.z+c*x+x*.36*Math.sin(16*i+d))})),Vr>=1&&(sa=!0,Is.visible=ms.visible=!1,r.hidden=!0,ys=er=!1,s.textContent="Einsatz geschafft!"))}const Pm='meta[name="game-version"]',Ta=document.querySelector(Pm).content,ra=document.querySelector("#checkUpdate"),Lm=document.querySelector("#updateNotice"),v3=document.querySelector("#updateText"),tl=document.querySelector("#installUpdate"),el=document.querySelector("#later");ra.textContent=Ta+" · Nach Updates suchen";let Dc="",Dm="",Ic=0;const Jr=new URL(location.href),Im=Jr.searchParams.get("mwUpdate");Im&&(Jr.searchParams.delete("mwUpdate"),history.replaceState(history.state,"",Jr));function $o(n,t=!1){v3.textContent=n,Lm.hidden=!1,tl.hidden=!t,el.textContent=t?"Später":"OK"}Im===Ta&&$o("Update installiert · Monster Wheels "+Ta);function M3(n){if(!/^\d+\.\d+\.\d+$/.test(n))return!1;const t=n.split(".").map(Number),e=Ta.split(".").map(Number);return(t[0]-e[0]||t[1]-e[1]||t[2]-e[2])>0}async function mr(n=!1,t=!1){if(ra.disabled||!n&&(document.hidden||Date.now()-Ic<3e4))return;Ic=Date.now(),ra.disabled=tl.disabled=el.disabled=!0,n&&$o(t?"Update wird vorbereitet …":"Suche nach Updates …");const e=new AbortController,i=setTimeout(()=>e.abort(),9e3);try{const s=new URL("./index.html",Jr);s.searchParams.set("check",String(Ic));const r=await fetch(s,{cache:"no-store",signal:e.signal});if(!r.ok)throw Error();const o=new DOMParser().parseFromString(await r.text(),"text/html"),a=o.querySelector(Pm)?.content;if(!a||!/^\d+\.\d+\.\d+$/.test(a))throw Error();if(!M3(a)){n&&$o("Monster Wheels "+Ta+" ist aktuell.");return}if(t&&a===Dc){const c=Array.from(o.querySelectorAll("script[type=module][src],link[rel=stylesheet]"));if(!c.length)throw Error();await Promise.all(c.map(async l=>{const h=new URL(l.getAttribute("src")||l.getAttribute("href"),s);if(h.origin!==location.origin)throw Error();const u=await fetch(h,{signal:e.signal});if(!u.ok||u.headers.get("content-type")?.includes("text/html"))throw Error();await u.arrayBuffer()})),Jr.searchParams.set("mwUpdate",a),location.replace(Jr.href);return}Dc=a,(n||a!==Dm)&&$o("Update "+a+" verfügbar. Beim Installieren startet das Spiel neu.",!0)}catch{n&&$o("Update gerade nicht erreichbar. Du kannst weiterspielen und es später erneut versuchen.",!!Dc)}finally{clearTimeout(i),ra.disabled=tl.disabled=el.disabled=!1}}el.onclick=()=>{Lm.hidden=!0,Dm=Dc};ra.onclick=()=>mr(!0);tl.onclick=()=>mr(!0,!0);window.addEventListener("online",()=>{Ic=0,mr()});document.addEventListener("visibilitychange",()=>mr());window.addEventListener("pageshow",()=>mr());setInterval(()=>mr(),6e4);mr();const Aa=1800,Ao=new Qe,Ra=new Rn(new Float32Array(Aa*12),3).setUsage(df),Qr=new Rn(new Float32Array(Aa*16),4).setUsage(df);Ao.setAttribute("position",Ra);Ao.setAttribute("color",Qr);const Um=[];for(let n=0;n<Aa*4;n+=4)Um.push(n,n+1,n+2,n+1,n+2,n+3);Ao.setIndex(Um);Ao.setDrawRange(0,0);const Nm=new pe(Ao,new Sn({vertexColors:!0,transparent:!0,side:Xn,depthWrite:!1}));Nm.frustumCulled=!1;$t.add(Nm);let zh=0,Uc=0;const Bh=[new D,new D];let Gr=!1,to=0;function Ba(){to=0,Gr=!1}function y3(n,t,e,i){if(!i||e<6)return Ba(),0;const s=Be.smoothstep(e,7,23)*t;return to=Be.damp(to,s,s===0?9:6,n),to*.31}function S3(n,t,e){const i=Math.abs(to);if(i<.12){Gr=!1;return}const s=Math.cos(t),r=Math.sin(t);Gr&&Math.hypot(Bh[0].x-n.x,Bh[0].z-n.z)>6&&(Gr=!1);for(let o=0;o<2;o++){const a=e[o*2].position,c=n.x+s*a.x+r*a.z,l=n.z-r*a.x+s*a.z,h=Bh[o];if(Gr){const u=Math.hypot(c-h.x,l-h.z);if(u<.16)continue;const f=.16*(l-h.z)/u,d=.16*(h.x-c)/u,x=zh*4;for(let _=0;_<4;_++){const p=_%2?1:-1;Ra.setXYZ(x+_,(_<2?h.x:c)+p*f,.048,(_<2?h.z:l)+p*d),Qr.setXYZW(x+_,.009,.009,.012,.12+i*.65)}zh=(zh+1)%Aa,Uc=Math.min(Uc+1,Aa),Ao.setDrawRange(0,Uc*6),Ra.needsUpdate=Qr.needsUpdate=!0}h.set(c,0,l)}Gr=!0}function E3(n,t){let e=0;for(let i=0;i<Uc*4;i+=4){if(!Qr.getW(i))continue;const s=Ra.getX(i)-n,r=Ra.getZ(i)-t;if(!(s*s+r*r>10.24)){for(let o=0;o<4;o++)Qr.setW(i+o,0);e++}}return e&&(Qr.needsUpdate=!0),e}const b3=new zi(1,14,10),kh=new Zn(1,1,6);function Fe(n,t,e,i,s,r,o,a,c=b3){return U(n,t,e,i,s,r,o,a,c)}const oa=1316377,F0=16772308;function w3(n,t){const e=new re,i=new re,s=new re;e.add(i),i.add(s),$t.add(e);const r=n?[7439507,9018020,5399410][t%3]:[12482880,10310697,12814670][t%3],o=n?13292759:13736543,a=[];if(Fe(i,0,.53,0,.52,.52,n?1.18:.82,r),Fe(i,0,.39,.2,.48,.38,.72,o),n){Fe(i,0,.43,-.82,.35,.32,.78,r),Fe(i,0,.78,.62,.44,.61,.45,r).rotation.x=.36;for(let l=0;l<12;l++){const h=l*2.4;Fe(i,.43*Math.sin(h),.53+.47*Math.cos(h),.55*Math.cos(l*4),.081,.065,.115,5399665)}}s.position.set(0,n?1.12:.94,.77),Fe(s,0,0,0,.42,.4,.46,r),Fe(s,0,-.08,.32,.36,.28,.3,n?o:8406819);for(const l of[-1,1]){if(!n)Fe(s,.26*l,.33,-.12,.112,.14,.08,5648412),Fe(s,.26*l,.35,-.06,.072,.089,.036,14850938),Fe(s,.12*l,-.04,.595,.05,.038,.03,oa);else{Fe(s,.125*l,-.093,.51,.167,.137,.135,F0);for(let h=0;h<3;h++)Fe(s,.31*l,-.08-h*.046,.58,.24,.009,.012,F0).rotation.z=l*(.18-h*.18)}Fe(s,.296*l,.092,.298,.078,.082,.077,oa),Fe(s,.299*l,.12,.362,.024,.024,.019,16777215);for(const h of[-1,1]){const u=n?Fe(e,l*(h===1?.59:.17),.16,h===1?.22:-1.55,.18,.09,.46,r):Fe(e,l*.305,.245,h*.48,.139,.275,.14,6501400);u.rotation.y=l*(n?-.55:.04),a.push(u)}}n&&Fe(s,0,.013,.62,.092,.066,.059,oa),Ze(s),Ze(i);const c=(n?1.07:.96)*(t%4===2?.76:1);return e.scale.setScalar(c),{group:e,body:i,head:s,limbs:a,seal:n}}function T3(){const n=new re,t=new re;$t.add(n),n.add(t),t.position.z=-1.24;const e=3362665;Fe(n,0,0,.15,.61,.62,2.1,e),Fe(n,0,-.23,.42,.57,.45,1.81,13885664),Fe(n,0,.88,-.15,.12,1.25,.55,e,kh).rotation.x=-.33,Fe(t,0,0,-.63,.32,.33,1.18,e);for(const i of[-1,1]){Fe(t,0,i*.31,-1.62,.105,1.32,.37,e,kh).rotation.x=i>0?-.56:$+.56,Fe(n,i*.83,.04,.16,.24,1.63,.51,e,kh).rotation.z=-i*1.35,Fe(n,i*.362,.125,1.72,.071,.071,.086,oa);for(let s=0;s<3;s++)Fe(n,i*.543,.04,.84+s*.125,.034,.21,.023,oa)}return Ze(n),Ze(t),{g:n,tail:t}}const qf=(n,t)=>new D($i.x+t*Math.sin(n),0,$i.z+t*Math.cos(n));function A3(n,t){for(let e=0;e<160;e++){const i=n+(e%2?1:-1)*Math.ceil(e/2)*.003;let s=!0;for(let r=0;r<200;r++){const o=r*$/100,a=i+.009*Math.sin(o),c=(t+14)*.5*be(Math.cos(o)*1.24,-1,1)+(t-14)*.5;if(c<0)continue;const l=qf(a,ws(a)+c);if(l.z>894||vs(l.x,l.z,1.2,1.1)){s=!1;break}}if(s)return i}return n}const R3=[3.09,3.24,2.82,3.48,2.31,2.08,1.41,1.29,.19,-.24,-1.1,-1.24,-2.05,-2.24].map((n,t)=>{const e=A3(n,t<4?5:21);return{...w3(t%2===1,t),angle:e,limit:t<4?5:21}}),C3=Array.from({length:6},T3);function O0(n,t){const e=t*(.048+n*.002)+n*1.08+$;return qf(e,ws(e)*(.79+.073*Math.sin(3*e+n)))}let Hh=0,Vh=0;function Fm(n,t){const e=t.z>246;R3.forEach(({group:i,head:s,body:r,limbs:o,seal:a,angle:c,limit:l},h)=>{if(!e){i.visible=!1;return}const u=n*(.104+.006*(h%4))+h*1.87,f=be(Math.cos(u)*1.24,-1,1),d=(l+14)*.5*f+(l-14)*.5,x=c+.009*Math.sin(u),_=qf(x,ws(x)+d);i.visible=_.distanceToSquared(t)<155**2,i.position.copy(_),i.rotation.y=c+Math.atan2(.115*Math.cos(u),-Math.sin(u));const p=Be.smoothstep(-d,0,2.5),m=n*(a?4:8)+h,E=1-Be.smoothstep(Math.abs(f),.9,1);i.position.y=p*(-.61+.048*Math.sin(n*3+h))+(a?-.085:.024)*(1-p)+E*.039*Math.sin(m),s.rotation.y=.27*Math.sin(n*1.48+h),s.rotation.x=(a?-.15:.24)+.17*Math.sin(n*1.84+h),r.rotation.x=a?.1*Math.sin(m)*E:0,o.forEach((v,g)=>{v.rotation.x=E*(g===0||g===3?1:-1)*.52*Math.sin(m),a&&(v.rotation.y=(g<2?1:-1)*(.51+.32*Math.sin(m)))})}),e&&n>Hh+2&&(Vh=(Vh+1+Math.floor(Math.random()*5))%6,Hh=n+3+Math.random()*7),C3.forEach(({g:i,tail:s},r)=>{if(!e){i.visible=!1;return}const o=O0(r,n),a=O0(r,n+.05).sub(o);i.visible=o.distanceToSquared(t)<210**2,i.position.copy(o),i.position.y=-.19+.105*Math.sin(n*2+r),i.rotation.y=Math.atan2(a.x,a.z);const c=be((n-Hh)/1.7,0,1);i.rotation.x=0,r===Vh&&c>0&&c<1&&(i.position.y+=18*c*(1-c),i.rotation.x=.93*(2*c-1)*Math.min(1,12*c,12*(1-c))),s.rotation.y=.44*Math.sin(n*5+r),i.rotation.z=.07*Math.cos(n*3+r)})}const yi=new Di(new Ua(1),new dn({color:16777215}),120);$t.add(yi);yi.frustumCulled=!1;yi.count=0;const fs=[],yc=new Ye;let z0=0;function P3(n,t,e){const i=Math.min(.09,n-z0);if(z0=n,t&&Math.abs(e)>2){t.root.updateMatrixWorld(!0);for(const s of t.wheels){const r=s.getWorldPosition(new D);if(bo(r.x,r.z)<.055||t.root.position.y>se(r.x,r.z)+1.2)continue;r.y=se(r.x,r.z)+.32;const o=Math.sign(s.position.x);for(let a=0;a<Math.ceil(i*46)&&fs.length<120;a++){const c=new D(o*(1+Math.random()*4),1.2+Math.random()*Math.min(5,Math.abs(e)*.35),-e*(.08+Math.random()*.24)).applyQuaternion(t.root.quaternion);fs.push({p:r.clone(),v:c,age:0,blue:Hp(r.x,r.z),size:.045+Math.random()*.115})}}}for(let s=fs.length-1;s>=0;s--){const r=fs[s];r.age+=i,r.v.y-=16*i,r.p.addScaledVector(r.v,i),(r.age>.83||r.p.y<se(r.p.x,r.p.z))&&fs.splice(s,1)}fs.forEach((s,r)=>{yc.position.copy(s.p),yc.scale.set(s.size,s.size*1.32,s.size),yc.updateMatrix(),yi.setMatrixAt(r,yc.matrix),yi.setColorAt(r,new Zt(s.blue?8775423:6829591))}),yi.instanceColor&&(yi.instanceColor.needsUpdate=!0),yi.count=fs.length,yi.visible=!!fs.length,yi.instanceMatrix.needsUpdate=!0}const Om=new vf(1,512).rotateX(-Math.PI/2),Sc=Om.attributes.position;for(let n=1;n<Sc.count;n++){const t=Sc.getX(n),e=Sc.getZ(n),i=ws(Math.atan2(t,e));Sc.setXYZ(n,t*i,0,e*i)}const Yf=new pe(Om,new es({uniforms:{time:{value:0}},vertexShader:`varying vec2 p;varying float radius;varying vec3 eye;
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
 }`}));Yf.position.set($i.x,.12,$i.z);$t.add(Yf);const Cn=new re;$t.add(Cn);const Mn=new re;Cn.add(Mn);const Zf=16732701,Vl=1060424,aa=16775132,gr=new Ap;gr.moveTo(-1,-2);gr.lineTo(1,-2);gr.lineTo(1,.75);gr.quadraticCurveTo(.85,1.9,0,2.5);gr.quadraticCurveTo(-.85,1.9,-1,.75);gr.closePath();for(const[n,t,e]of[[-.17,.41,Vl],[.24,.15,Zf],[.39,.09,aa]]){const i=new Ef(gr,{depth:t,bevelSize:.04,bevelThickness:.03,bevelSegments:2}).rotateX(Math.PI/2);U(Mn,0,n+t,0,1,1,1,e,i)}for(const n of[-1,1])U(Mn,n*.95,.58,-.54,.14,.26,3,aa),U(Mn,n*.87,.58,1.2,.13,.26,.78,aa).rotation.y=-n*.28,U(Mn,n*.54,.58,1.89,.13,.26,1.05,aa).rotation.y=-n*.74,U(Mn,n*.83,.81,.76,.14,.11,.21,n<0?65409:16720418);U(Mn,0,.68,-.08,1.29,.34,.65,Vl);U(Mn,0,.95,-.43,1.32,.71,.18,Zf);U(Mn,0,.72,.68,1.58,.44,.3,Vl);U(Mn,0,1.08,.82,1.66,.44,.08,6667996).rotation.x=-.3;U(Mn,0,.55,-2.16,.63,1.08,.52,Vl);U(Mn,0,.89,-2.16,.67,.12,.55,Zf);Ze(Mn);const Vn=new re;Cn.add(Vn);const L3=new Ua(.5);for(let n=0;n<32;n++)U(Vn,0,0,0,.4,.06,.65,14680063,L3);function zm(){Cn.position.set(145,.12,562),Cn.rotation.set(0,0,0),Vn.visible=!1}function D3(n,t,e,i=0,s=0){e?($t.add(Vn),Vn.position.set(e.x,.16,e.z),Vn.rotation.y=i,t=s):Vn.parent!==Cn&&(Cn.add(Vn),Vn.position.set(0,0,0),Vn.rotation.y=0),Yf.material.uniforms.time.value=n,Mn.position.y=.033*Math.sin(n*2.7),Mn.rotation.z=.025*Math.sin(n*1.8),Mn.rotation.x=-t*.002,Vn.visible=Math.abs(t)>2,Vn.visible&&Vn.children.forEach((r,o)=>{const a=(o/32+n*.84)%1;r.position.set((o%2?1:-1)*(.87+a*1.85+.14*Math.sin(o)),.035,-Math.sign(t)*(1.6+a*6)),r.scale.set(.74*(1-a),.07,1-a)})}function I3(n,t,e){const i=Cn.position,s=i.x+Math.sin(n)*t*e,r=i.z+Math.cos(n)*t*e;return Cn.rotation.y=n,pr(s,r)>-2.65||Math.abs(s-140)<4.65&&r<568?!1:(i.set(s,.12,r),!0)}const Qi=new re;$t.add(Qi);const $f=33609,cr=7405332,Nc=473140,Yu=new Ml([[-11,3,-16],[-17,7,-15],[-19,13,-5],[-19,15,8],[-15,16,16],[0,15,20],[17,15,16],[19,16,1],[19,22,-16],[0,25,-23],[-18,24,-20],[-20,22,-4],[-19,22,12],[-13,23,19],[-6,24,20],[0,25,17]].map((n,t)=>new D(n[0],n[1]+Math.max(0,Math.min(11,(t-8)*3)),n[2]))),U3=new Na(1,1),Fc=new Zn(1,1,7),Bm=new dn({color:cr,emissive:5635840,emissiveIntensity:1.75});function Tn(n,t,e,i,s,r,o,a,c=U3){const l=U(n,t,e,i,s,r,o,a,c);return a===cr&&(l.material=Bm),l}for(let n=0;n<=106;n++){const t=n/106,e=Yu.getPointAt(t),i=.21+1.62*be(t*4,0,1),s=new Mo().setFromUnitVectors(new D(0,0,1),Yu.getTangentAt(t));if(Tn(Qi,e.x,e.y,e.z,i,i,i+1,n%3===0?2149177:$f).quaternion.copy(s),n%2===0){Tn(Qi,e.x,e.y+i*1.27,e.z,i*.54,i*1.78,i*.52,cr,Fc).quaternion.copy(s);for(const r of[-1,1]){const o=new D(r*i*.92,0,0).applyQuaternion(s).add(e);Tn(Qi,o.x,o.y,o.z,.23*i,.34*i,.85*i,cr).quaternion.copy(s)}}}const on=new re;on.position.set(0,36,18);on.rotation.x=.39;Qi.add(on);Tn(on,0,0,0,3.8,3.35,3.9,$f);Tn(on,0,.13,3,3,1.45,3.24,2284359);Tn(on,0,-1.23,2.7,2.8,.72,2.8,Nc);Tn(on,0,-2.25,2.75,2.8,.66,3,cr);for(const n of[-1,1]){Tn(on,n*2.78,1.28,1.9,1.13,.91,1.1,Nc),Tn(on,n*2.79,1.29,2.32,.97,.68,1,cr),Tn(on,n*2.8,1.28,3.27,.14,.54,.11,Nc),Tn(on,n*2.52,2.1,1.87,1.75,.48,1.32,$f).rotation.z=n*.39,Tn(on,n*1.39,.94,5.19,.47,.29,.49,Nc),Tn(on,n*3.1,3.4,-1.2,1.15,6,1.15,cr,Fc).rotation.set(-.72,0,-n*.44);for(let e=0;e<4;e++)Tn(on,n*(2.5-.14*e),-.94,2+e*.93,.37,1.43,.37,aa,Fc).rotation.x=Math.PI,Tn(on,n*3.47,1-e*.89,-.48,.78,3.72,.88,2743376,Fc).rotation.z=-n*1.16}Ze(on);Ze(Qi);const jf=new Up(7470873,135,18);jf.position.set(0,32,17);Qi.add(jf);function km(n,t){Qi.visible=t.lengthSq()<57600,jf.visible=t.lengthSq()<4225,on.rotation.x=.39+.045*Math.sin(n*1.3),on.rotation.y=.18*Math.sin(n*.72),Bm.emissiveIntensity=1.6+.37*Math.sin(n*2)}const nl=document.createElement("canvas");nl.width=nl.height=64;const Kf=nl.getContext("2d"),Gl=Kf.createRadialGradient(32,32,0,32,32,32);Gl.addColorStop(0,"rgba(125,255,36,.66)");Gl.addColorStop(.4,"rgba(65,255,12,.26)");Gl.addColorStop(1,"rgba(45,255,0,0)");Kf.fillStyle=Gl;Kf.fillRect(0,0,64,64);const Hm=[];for(let n=8;n<107;n+=2){const t=Yu.getPointAt(n/106);t.y+=2.75*be(n/26,0,1),Hm.push(t)}Qi.add(new a2(new Qe().setFromPoints(Hm),new Mp({map:new dr(nl),size:7,blending:Oc,transparent:!0,depthWrite:!1})));const nr=Array.from({length:144},(n,t)=>new ot(t%9*50-200,Math.floor(t/9)*40-630)),il=nr.map((n,t)=>[t-9,t+9,t-1,t+1].filter(e=>nr[e]&&nr[e].distanceTo(n)<=50)),B0=new Map,Zu=new Map;let sl=0;const $u=(n,t)=>n*144+t;function N3(){const n=il.map(i=>i.slice()),t=[0],e=[];for(;t.length;){const i=t[t.length-1],s=t[t.length-2],r=n[i];if(!r.length){e.push(t.pop());continue}const o=r.indexOf(i+i-s),a=r.findIndex(c=>c!==s);t.push(r.splice(Math.max(0,o>=0?o:a),1)[0])}return e.pop(),e}const js=N3();function k0(n,t){const e=nr[t].clone().sub(nr[n]).normalize();return{dir:e,side:new ot(-e.y,e.x).multiplyScalar(2.85)}}function Vm(n,t,e){const i=k0(n,t),s=k0(t,e),r=nr[t],o=nr[n].clone().add(i.side).addScaledVector(i.dir,9),a=r.clone().add(i.side).addScaledVector(i.dir,-9),c=r.clone().add(s.side).addScaledVector(s.dir,9),l=new Sf(a,a.clone().addScaledVector(i.dir,5),c.clone().addScaledVector(s.dir,-5),c);l.arcLengthDivisions=16;const h=a.distanceTo(o);return{start:o,dir:i.dir,turn:l,road:h,length:h+l.getLength()}}const rl=[];function Gm(n,t){let e=1/0,i=n;for(const s of il[t]){if(s===n)continue;const r=$u(t,s),a=rl.filter(c=>c.a===t&&c.b===s||c.b===t&&c.c===s).length*6+Math.max(0,8-(sl-(B0.get(r)??-10)))+Math.random()*3+(Zu.get(r)??0)*.24;a<e&&(e=a,i=s)}return B0.set($u(t,i),sl),i}function F3(n,t,e){const i=e>=24?(e-24)*js.length/2:-1,s=i>=0?js[i]:(e*53+29)%144,r=i>=0?js[i+1]:il[s][e%il[s].length],o=i>=0?js[i+2]:Gm(s,r),a=[];if(i>=0){U(n,0,1.7,-.85,2.1,1.85,2.7,16029460),U(n,0,2.7,-.85,2.13,.14,2.73,13885662),jt(n,"CITY CLEAN",0,1.78,-2.23,1.86,.52,Math.PI),U(n,0,2.32,1.4,.4,.42,.4,16759581);for(const c of[-1,1]){const l=new re;n.add(l),l.position.set(c*1.25,.18,2),a.push(l),U(n,c*1.08,1.52,-.96,.08,.42,2.45,15988702),U(l,0,.2,0,1.95,.28,1.95,14714649,new Fn(.42,.5,1,16));for(let h=0;h<8;h++)U(l,.92*Math.cos(h*Math.PI/4),0,.92*Math.sin(h*Math.PI/4),.38,.29,.38,h%2?1581101:5397862)}}rl.push({g:n,light:t,a:s,b:r,c:o,index:i,brush:a,leg:Vm(s,r,o),dist:5+e%13,pace:i>=0?7:e===23?16:9+e%5,offset:0,delay:0,clean:0})}const Br=new ot,Ec=new ot;function O3(n,t,e,i){sl+=n;let s=!1;for(const r of rl){let o=r.leg;const a=r.dist>=o.road-.35&&r.dist<=o.road,c=rl.some(_=>_!==r&&(_.a===r.a&&_.b===r.b&&_.dist>r.dist&&_.dist-r.dist<6.7||a&&(_.b===r.b&&_.dist>_.leg.road||_.a===r.b&&_.b===r.c&&_.dist<7)));if(r.delay=Math.max(0,r.delay-n),!c&&!r.delay&&(r.dist+=n*(r.dist>=o.road&&r.c-r.b!==r.b-r.a?Math.min(r.pace,7):r.pace)),r.dist>=o.length){r.dist-=o.length;const _=$u(r.a,r.b);Zu.set(_,(Zu.get(_)??0)+1),r.a=r.b,r.b=r.c,r.index>=0?(r.index=(r.index+1)%js.length,r.c=js[(r.index+2)%js.length]):r.c=Gm(r.a,r.b),r.leg=o=Vm(r.a,r.b,r.c)}if(r.dist<=o.road)Br.copy(o.start).addScaledVector(o.dir,r.dist),Ec.copy(o.dir);else{const _=(r.dist-o.road)/(o.length-o.road);o.turn.getPointAt(_,Br),o.turn.getTangentAt(_,Ec)}const l=Ec.x,h=Ec.y;r.offset*=Math.exp(-n*2);const u=t.x-Br.x-h*r.offset,f=t.z-Br.y+l*r.offset,d=u*h-f*l,x=u*l+f*h;if(e&&t.y<2.8&&Math.abs(d)<2.44&&Math.abs(x)<4.4){const _=2.44-Math.abs(d),p=4.4-Math.abs(x),m=_<p?_*Math.sign(d||1):0,E=_>=p?p*Math.sign(x||1):0,v=t.x+(m*h+E*l)*.45,g=t.z+(-m*l+E*h)*.45,y=i(v,g,2.35);y&&(t.x=v,t.z=g),r.offset=Be.clamp(r.offset-m*(y?.55:1),-2.6,2.6),r.dist=Be.clamp(r.dist-E*(y?.55:1),0,o.length-.001),r.delay=.32,s=!0}r.g.position.set(Br.x+h*r.offset,0,Br.y-l*r.offset),r.g.rotation.y=Math.atan2(l,h)-r.offset*.065,r.index>=0&&(r.brush.forEach((_,p)=>_.rotation.y+=n*(p?11:-11)),(r.clean-=n)<=0&&(E3(r.g.position.x+l*2,r.g.position.z+h*2),r.clean=.09)),r.light.forEach((_,p)=>{_.material.emissive.setHex(Math.floor(sl*6)%2===p?1085439:0),_.material.emissiveIntensity=4})}return s}const z3=[0,1,2].map(t3),{lap:B3,route:k3}=ns;let H0=0;function H3(n,t,e,i){H0+=n*18,z3.forEach((s,r)=>{let[o,a,c]=k3(H0+B3*r/3+9);const l=t.x-o,h=t.z-a,u=l*Math.cos(c)-h*Math.sin(c),f=l*Math.sin(c)+h*Math.cos(c),d=Math.max(0,1-Math.abs(f)/16)*Math.max(0,1-Math.abs(u)/5.5),x=!e&&t.y<10?(u>0?-1:1)*5.5*d:0;o+=Math.cos(c)*x,a-=Math.sin(c)*x;const _=Math.abs(o)<8&&Math.abs(c)<.35&&a>67?Math.max(0,3.6+.27*(a-67)-.034*(a-67)**2):0,p=Math.max(se(o,a),_),m=s.root.userData.push??=new ot;m.multiplyScalar(Math.exp(-n*2));const E=new ot(t.x-o-m.x,t.z-a-m.y),v=E.length();e&&v<4.35&&Math.abs(t.y-p)<2&&(E.normalize().multiplyScalar(Math.min(.16,(4.35-v)*.48)),m.sub(E),i(t.x+E.x,t.z+E.y,2.4)&&(t.x+=E.x,t.z+=E.y)),s.root.position.set(o+m.x,p,a+m.y);const g=_>0?.27-.068*(a-67):(se(o+Math.sin(c),a+Math.cos(c))-se(o-Math.sin(c),a-Math.cos(c)))*.5;s.root.rotation.set(-Math.atan(g),c,Math.atan((se(o+Math.cos(c),a-Math.sin(c))-se(o-Math.cos(c),a+Math.sin(c)))*.5),"YXZ");for(const y of s.wheels)y.rotation.x+=n*18/s.r})}const jo=48,V0=[16729258,16764470,3407871,10844927].map((n,t)=>{const e=new ai(1,1,1,jo-1),i=new Float32Array(jo*6);for(let r=0;r<jo*2;r++)new Zt(n).multiplyScalar((1-Math.floor(r/2)/jo)**1.4).toArray(i,3*r);e.setAttribute("color",new Rn(i,3));const s=new pe(e,new Sn({vertexColors:!0,transparent:!0,side:Xn,depthWrite:!1,blending:Oc}));return s.visible=!1,s.frustumCulled=!1,$t.add(s),s});let bc=0,wc=0;function Jf(n,t,e=0){if(!t){wc=bc=0;for(const i of V0)i.visible=!1;return}bc+=n,!(bc<.022)&&(bc%=.022,wc=Math.min(jo,wc+1),V0.forEach((i,s)=>{const r=i.geometry.attributes.position,o=r.array;o.copyWithin(6,0,o.length-6);for(let a=0;a<2;a++){const c=(s-1.5)*.117+(a-.5)*.15;r.setXYZ(a,t.x-1.33*Math.sin(e)+c*Math.cos(e),t.y+1.23+c*.38,t.z-1.33*Math.cos(e)-c*Math.sin(e))}r.needsUpdate=!0,i.geometry.setDrawRange(0,(wc-1)*6),i.visible=!0}))}const Qf=[];function Wm(){const n=new re;return $t.add(n),n}for(let n=0;n<26;n++){const t=n>=20&&n<=22,e=n>=16&&n<20,i=n===23,s=n%3===0,r=Wm(),o=t?14165281:e?1204176:i?6422321:[13453657,6790587,14911267,3236937][n%4],a=(l,h,u,f,d,x,_)=>U(r,l,h,u,f,d,x,_);a(0,.68,0,2,.81,4.35,o),a(0,1.31,-.23,1.83,s||t?1:.69,i?1:s||t?3:2.41,2572633),i||a(0,s||t?1.83:1.69,-.23,1.91,.12,s||t?3:2.44,o);const c=[];for(const l of[-1,1]){for(const h of[-1,1])U(r,l*.95,.42,h*1.41,.4,.83,.83,1645603,new Fn(.5,.5,1,10).rotateZ($/2));if(a(l*.65,.78,2.2,.46,.21,.08,16776363),t||e){a(l*1.02,.92,0,.08,.3,3.8,15204179),jt(r,t?"FEUERWEHR":"POLIZEI",l*1.06,1.1,0,2.6,.47,l*$/2);const h=a(l*.48,2.05,.74,.58,.25,.42,1465305);t&&(h.position.y=2.78),h.material=h.material.clone(),c.push(h)}if(t){a(0,1.66,-.81,2,1.65,2.68,o),a(l*1.01,1.71,-.81,.06,1,2.2,11188158),a(l*.4,2.56,0,.1,.1,4,11583178);for(let h=0;h<9;h++)a(0,2.54,h*.44-1.8,.82,.1,.09,16777215)}if(i){a(l*1.25,1.44,-1.34,.23,1.6,2,9583816).rotation.z=-l*.63,a(l*.22,2.17,.29,.39,.29,.15,195327),a(l*.49,1.28,1.99,.23,.22,.21,16726302);for(let h=0;h<4;h++)a(l*(.15+h*.11),2.64,-.17,.24,.63,.53,16777215).rotation.z=-l*.25*h}}if(i){a(0,1.56,0,.86,.81,.62,16777215),a(0,2.14,-.08,.82,.76,.66,16759938),a(0,1.07,1.74,1.44,.68,1.63,o),a(0,.89,2.5,1.27,.13,.22,2569280);for(let l=0;l<8;l++)a(0,1+l*.14,-2-l*.25,.74-l*.07,.51,.55,o),a(0,1.35+l*.14,-2-l*.25,.24,.35,.29,16736529)}if(Ze(r),n===22){r.position.set(-75,0,-198.5);continue}F3(r,n===20?c:[],n)}function Xm(n){const t=Wm(),e=n?4543280:15620223;U(t,0,1.08,0,.48,.66,.33,e),U(t,0,1.61,0,.39,.45,.39,15907458),U(t,0,1.85,0,.46,.16,.45,n?e:6305314),U(t,0,1.68,-.22,.42,n?.12:.62,.17,n?e:6305314),n&&U(t,0,1.81,0,.66,.07,.63,e);const i=[],s=[];for(const r of[-1,1])i.push(U(t,r*.31,1.18,.18,.15,.65,.16,e)),s.push(U(t,r*.14,.41,0,.21,.8,.23,2572117)),U(t,r*.095,1.65,.2,.045,.05,.02,2106155);return{g:t,arms:i,legs:s}}for(let n=0;n<6;n++){const t=vm(0,"",[11494188,15459545,4404010][n%3],3678240,16499538,16514542),e=n<3?27:58,i=66+n%3*6,s=n%3===0?Xm(!1):null;s&&(s.g.position.set(i+1.1,0,e+2),s.g.rotation.y=-$/2,U(s.g,0,1.24,.62,.18,.16,.34,16749602)),Qf.push((r,o)=>{const a=r*.32+n,c=s?0:Math.sin(a);t.root.position.set(i+1.4*c,0,e+6*c),t.root.rotation.y=s?0:.22+$*(1-Math.tanh(6*Math.cos(a)))/2,t.animate(o,s?0:Math.abs(Math.cos(a))*.45,!1),t.head.rotation.x=s?.34+.12*Math.sin(r*2):.89*Math.pow(c,8),s?.arms.forEach((l,h)=>l.rotation.x=-1.38+.35*Math.sin(3*r+h))})}const Gh=Xm(!0);Qf.push(n=>{const t=n*.22;Gh.g.position.set(87+Math.sin(t)*4,0,116+Math.cos(t)*1.5),Gh.g.rotation.y=Math.atan2(4*Math.cos(t),-1.5*Math.sin(t)),Gh.legs.forEach((e,i)=>e.rotation.x=.35*Math.sin(4*n+i*$))});let G0=0;function V3(n){G0+=n;for(const t of Qf)t(G0,n)}const W0=[po.filter(n=>!n.truck),po.filter(n=>n.truck),$c,Mm],Si=n=>document.getElementById(n),Wh=Si("showroom"),Go=Si("turntable"),Wo=Si("list");function G3(n,t){const e=new Ia,i=new Ln(36,1,.1,80);e.background=new Zt(1055788);const s=new uo(16773080,2.4),r=new uo(11922175,3);s.position.set(4,8,5),r.position.set(-5,3,-4),e.add(s,r,new yl(16775935,9018048,2.1));const o=new pe(new Fn(3.38,3.55,.21,64),new dn({color:3426657}));o.position.y=-.12;const a=new pe(new is(3.31,.04,8,80),new Sn);a.rotation.x=Math.PI/2,e.add(o,a);let c=1,l=!1,h=0,u=0;const f=[0,0,0,0],d=()=>W0[u][f[u]];function x(E){f[u]=E,c=.98;const v=d();a.material.color.setHex(v.accent),Si("modelName").textContent=v.name,Si("detail").textContent="index"in v?["Pferd · Reiten","Einhorn · Zauberflug","Alihorn · Reiten & Fliegen","Pegasus · Reiten & Fliegen","Hubschrauber · 115 km/h"][v.index]:(v.truck?"Monstertruck":"Stadtflitzer")+" · "+Math.round(v.max*3.6)+" km/h",Si("choose").textContent="index"in v?v.index===4?"Einsteigen  ›":"Losreiten  ›":"Losfahren  ›",Array.from(Wo.children).forEach((g,y)=>g.setAttribute("aria-pressed",String(E===y)))}function _(E){u=E,Wh.hidden=!1,document.body.classList.add("selecting"),Array.from(Si("tabs").children).forEach((v,g)=>v.setAttribute("aria-pressed",String(g===E))),Wo.dataset.tab=String(E),Wo.replaceChildren(),W0[E].forEach((v,g)=>{const y=document.createElement("button"),T=document.createElement("span"),A=R=>"#"+R.toString(16).padStart(6,"0");if(T.style.background="linear-gradient(115deg,"+A(v.color)+" 56%,"+A(v.accent)+" 57%)",y.append(T,v.name),"index"in v){const R=document.createElement("small");R.textContent=["Pferd","Einhorn","Alihorn","Pegasus","Hubschrauber"][v.index],y.append(R)}y.onclick=()=>x(g),Wo.append(y)}),x(f[E]),Wo.scrollTop=0}function p(){Wh.hidden=!0,document.body.classList.remove("selecting"),l=!1}Array.from(Si("tabs").children).forEach((E,v)=>E.addEventListener("click",()=>_(v))),Si("cancel").onclick=p,Si("choose").onclick=()=>{p(),t(d())},Go.onpointerdown=E=>{l=!0,h=E.clientX,Go.setPointerCapture(E.pointerId)},Go.onpointermove=E=>{l&&(c+=(E.clientX-h)*.015,h=E.clientX)},Go.onlostpointercapture=()=>l=!1;function m(E){const v=d(),g=v.root,y=Go.getBoundingClientRect(),T=g.parent,A=g.position.clone(),R=g.rotation.clone(),M=xt.visible;xt.visible=!1,e.add(g),g.position.set(0,0,0),l||(c+=E*.32),g.rotation.set(0,c,0);const S="index"in v,P=S?1.54:v.truck?1.66:1;i.aspect=y.width/y.height,i.updateProjectionMatrix();const F=S&&v.index===4?Math.max(10,14/i.aspect):Math.max(S?7:v.truck?9:7.1,(S?7.4:10.4)/i.aspect);i.position.set(0,P+.26*F,F),i.lookAt(0,P,0),n.setViewport(y.x,innerHeight-y.bottom,y.width,y.height),n.render(e,i),n.setViewport(0,0,innerWidth,innerHeight),g.removeFromParent(),T?.add(g),g.position.copy(A),g.rotation.copy(R),xt.visible=M}return{show:_,close:p,render:m,get open(){return!Wh.hidden}}}const{route:Ei,lap:gs}=fo,W3=(n,t)=>fo.nearest(n,t,!0),An=new re;$t.add(An);const X3=3291460,ju=15021365,eo=16118504,ei=1254201,Xh=Math.ceil(gs/3.5),qm=[];for(let n=0;n<Xh;n++){const t=n*gs/Xh,e=(n+1)*gs/Xh,[i,s]=Ei(t),[r,o]=Ei(t,-12.6),[a,c]=Ei(t,12.6),[l,h]=Ei(e,-12.6),[u,f]=Ei(e,12.6);qm.push(r,.026,o,l,.026,h,a,.026,c,a,.026,c,l,.026,h,u,.026,f);for(const d of[-1,1])for(const x of[11,13]){if(d===1&&i>420&&s>-460&&s<-316)continue;const[_,p]=Ei(t,d*x),[m,E]=Ei(e,d*x),v=x===11;U(An,(_+m)/2,v?.048:.52,(p+E)/2,v?1.4:.48,v?.042:1,Math.hypot(_-m,p-E)+.14,v?n%2?eo:ju:n%6?ei:ju).rotation.y=Math.atan2(m-_,E-p)}}const td=new Qe;td.setAttribute("position",new xe(qm,3));td.computeVertexNormals();const Ym=new pe(td,new dn({color:X3,side:Xn,roughness:.87}));Ym.receiveShadow=!0;$t.add(Ym);U(An,443,.01,-390,20,.02,132,6581882);for(let n=0;n<20;n++)for(let t=0;t<2;t++)U(An,415.5+n,.045,-350+t,1,.05,1,(n+t)%2?eo:ei);for(const n of[413,437])U(An,n,3.8,-350,.6,7.6,.6,ei);U(An,425,7,-350,25,2,.75,ei);for(const n of[0,$])jt(An,"NORDRING   •   START / ZIEL",425,7,-350+.4*Math.cos(n),21,1.7,n);for(let n=0;n<6;n++){const t=-441+n*12;U(An,455,2.4,t,1,4.8,11,ei),U(An,451,4.8,t,10,.4,12,n%2?ju:eo),U(An,451,2.4,t-5.8,9,4.8,.24,ei),jt(An,"BOX 0"+(n+1),446,4.5,t,7,1,-$/2)}U(An,448,.75,-429,1.3,1.5,2.6,ei);U(An,448,2,-429,.32,1.45,3.1,54988);jt(An,"RENNEN",447.8,2,-429,2.9,1,-$/2);Ze(An);const ed=[16725033,442792,2515711,16751891,13446399,15331317,16533652,7400726,16768019,5267573];function q3(n){const t=new re,e=ed[n],i=[],s=(r,o,a,c,l,h,u)=>U(t,r,o,a,c,l,h,u);s(0,.29,0,1.36,.2,4.5,ei),s(0,.52,-.65,1.13,.53,2.66,e),s(0,.47,1.25,.47,.35,2.2,e),s(0,.25,2.22,2.18,.15,.55,ei),s(0,.87,-1.15,.52,.73,1.06,e),s(0,1.1,-2.05,2,.22,.52,e),s(0,.78,-2,.23,.7,.12,ei),U(t,0,.94,0,.29,.32,.29,eo,new zi(1,12,9)),s(0,.98,.2,.47,.13,.19,ei);for(const r of[-1,1]){s(r*.69,.51,-.26,.42,.46,1.45,e),s(r*.73,.76,-.28,.19,.04,1.12,eo),s(r*.98,.4,2.24,.09,.38,.72,e);for(const o of[-1,1]){s(r*.61,.38,o*1.49,.89,.11,.21,ei);const a=U(t,r*1.02,.405,o*1.49,.46,.81,.81,1119516,new Fn(.5,.5,1,16).rotateZ($/2)),c=new re;c.position.copy(a.position),t.add(c),c.add(a),a.position.set(0,0,0),i.push(c),U(t,r*1.26,.405,o*1.49,.06,.47,.47,9805226,new Fn(.5,.5,1,14).rotateZ($/2))}}return jt(t,"MW  "+(n+1),0,1.11,-2.32,1.66,.25,$),t.visible=!1,$t.add(t),{root:t,wheels:i,yaw:0,r:.405,truck:!1,radius:1.75,home:new D(443,0,-429),color:e,accent:eo,max:54,name:"Formel "+(n+1)}}const Ca=ed.map((n,t)=>q3(t));for(let n=0;n<6;n++){const t=Ca[n].root.clone();t.visible=!0,t.position.set(451,0,-441+n*12),t.rotation.y=-$/2,$t.add(t)}let nd=[];const At={phase:"",time:0,s:0,laps:1,rank:1,elapsed:0,car:Ca[0]};function Zm(){Ca.forEach(n=>n.root.visible=!1),document.getElementById("celebrate")?.remove(),At.phase="",nd=[]}function Y3(n,t){Zm(),Object.assign(At,{phase:"pit",time:0,s:0,laps:t?3:1,rank:1,elapsed:0,car:Ca[n]});const e=At.car;if(e.root.visible=!0,e.root.position.copy(e.home),e.yaw=0,e.root.rotation.set(0,0,0,"YXZ"),t)for(let i=0;i<3;i++){const s=Ca[(n+i+1)%10],r=i%2?-4:4,o=-7-i*7;s.root.visible=!0,s.root.position.set(425+r,0,-350+o),s.root.rotation.set(0,0,0),nd.push({car:s,s:o,lane:r,offset:0,pace:21+i*2})}return e}function Z3(n){const t=At.car;if(At.phase==="finish"){At.elapsed+=n;return}if(At.time+=n,At.phase==="pit"){const e=Math.min(1,At.time/5),i=e*e*(3-2*e);t.root.position.set(443-18*i,0,-429+79*e),t.root.rotation.y=t.yaw=Math.atan2(-108*e*(1-e),79),t.wheels.forEach(s=>s.rotation.x+=n*39),e===1&&(At.time=0,At.phase="count")}else At.phase==="count"&&At.time>=3&&(At.phase="go",At.time=0)}function $3(n){const t=At.car.root.position;At.time+=n;const e=W3(t.x,t.z),i=Be.euclideanModulo(e-At.s+gs/2,gs)-gs/2;At.s+=i;const s=gs*At.laps,r=At.s>=s&&i>0?be((s-At.s+i)/i,0,1):1;At.rank=1;for(const o of nd){const a=Ei(o.s+25)[2]-Ei(o.s)[2],c=o.pace/(1+.85*Math.abs(Math.sin(a/2)));if(o.s<s&&(o.s+=n*c*r),(o.s>=s||o.s>At.s)&&At.rank++,o.s>=s){o.car.root.visible=!1;continue}o.offset*=Math.exp(-n*1.8);const[l,h,u]=Ei(o.s,o.lane+o.offset),f=o.car.root;f.position.set(l,0,h),f.rotation.y=u,o.car.wheels.forEach(_=>_.rotation.x+=c*n/.405);const d=(l-t.x)*Math.cos(u)-(h-t.z)*Math.sin(u),x=(l-t.x)*Math.sin(u)+(h-t.z)*Math.cos(u);if(At.s<s&&Math.abs(x)<4.6&&Math.abs(d)<2.65){const _=(d<0?-1:1)*Math.min(.36,(2.65-Math.abs(d))*.56);o.offset=be(o.offset+_,-10-o.lane,10-o.lane);const p=t.x-_*Math.cos(u),m=t.z+_*Math.sin(u);$m(p,m)&&(t.x=p,t.z=m)}}At.s>=s&&(At.phase="finish",At.time-=n*(1-r),At.laps===3&&At.rank===1&&j3())}function j3(){const n=document.createElement("div");n.id="celebrate",n.setAttribute("aria-hidden","true"),n.innerHTML='<div class="flag"><span></span></div>';for(let t=0;t<145;t++){const e=document.createElement("i");e.style.cssText="left:"+Math.random()*100+"%;background:hsl("+Math.random()*360+" 100% 63%);animation-duration:"+(1.3+Math.random()*1.8)+"s;animation-delay:"+-Math.random()*2+"s",n.append(e)}document.body.append(n)}function $m(n,t){return fo.nearest(n,t)<11.2}function K3(){const n=At.time.toFixed(3).replace(".",",")+" s";return At.phase==="pit"?"Zur Startlinie …":At.phase==="count"?String(Math.ceil(3-At.time)):At.phase==="finish"?(At.laps===1?"Zeit":At.rank===1?"Gewonnen! · Platz 1":"Platz "+At.rank)+" · "+n:At.time<.9?"LOS!":"Runde "+Math.max(1,1+Math.floor(At.s/gs))+"/"+At.laps+(At.laps===3?" · Platz "+At.rank+"/4":"")+" · "+n}function J3(n,t){const e=m3(),i=a=>a.samples.filter((c,l)=>!(l%2)).map(c=>c.x.toFixed(1)+","+c.z.toFixed(1)).join(" ");function s(a,c,l,h="#ffbd51",u=!1){return`<circle cx="${a}" cy="${c}" r="8" fill="${h}" stroke="#0a1a2a" stroke-width="3"/><text x="${a+(u?-14:14)}" y="${c+8}" text-anchor="${u?"end":"start"}">${l}</text>`}let r="";for(let a=-200;a<=200;a+=50)r+="M"+a+" -650V-15";for(let a=-630;a<0;a+=40)r+="M-200 "+a+"H200";const o=Array.from({length:160},(a,c)=>{const l=c*Math.PI/80;return[140+Math.sin(l)*ws(l),706+Math.cos(l)*ws(l)].join(",")}).join(" ");return`<svg class="atlas" role="img" aria-label="${t?"Stadt und Nordring mit Zufahrt":"Offroad, Wald und Bergsee"}" viewBox="-245 ${t?"-670 730 731":"-30 730 940"}">
 <rect x="-230" y="-653" width="690" height="1553" fill="#204039" rx="14"/>
 <rect x="-225" y="-650" width="450" height="666" fill="#20354b"/>
 <path d="${r}" stroke="#52657a" stroke-width="10"/>
 <polygon points="${i(fo)}" stroke="#f4f4ea" stroke-width="17" stroke-linejoin="round" fill="none"/>
 <polygon points="${i(fo)}" stroke="#ec6239" stroke-width="6" stroke-dasharray="14 12" fill="none"/>
 <path d="M0 0V-70H444V-429" stroke="#22e8ee" stroke-width="10" stroke-linejoin="round" fill="none"/>
 <path d="M122 -83l19 13 -19 13M431 -226l13 -19 13 19" fill="none" stroke="white" stroke-width="7"/>
 <polygon points="${i(ns)}" fill="none" stroke="#d8934a" stroke-width="17" stroke-linejoin="round"/>
 <polygon points="${o}" fill="#207fa7" stroke="#e9c895" stroke-width="7"/>
 <g font-size="26" fill="white" font-weight="800" stroke="#102435" stroke-width="6" paint-order="stroke">
 ${s(0,0,"Garage")}${t?`
 ${s(444,-429,"Boxengasse","#21eced",!0)}
 <text x="270" y="-624">Nordring</text>
 ${s(-25,-330,"WKST")}${s(25,-50,"Gruselhaus")}
 ${s(-75,-210,"Feuerwehr","#ffbd51",!0)}${s(-33,-210,"Leitstelle","#53eaff")}${s(83,-170,"Spielhalle","#ff47cf",!0)}${s(75,-490,"Polizei")}
 ${s(125,-170,"Mode")}${s(-25,-410,"Labor")}
 ${wo.map(([a,c],l)=>s(a,c,"Imbiss "+(l+1),"#ff8238")).join("")}`:`
 ${s(13,316,"Camp","#ffd335",!0)}${s(38,25,"Reitstall")}${s(88,119,"REVIER")}
 <text x="-210" y="586">Offroad</text><text x="55" y="328">Wald</text><text x="275" y="178">Berge</text>
 ${s(120,535,"Aquarium","#21eced",!0)}${s(146,535,"See-Shop")}
 <text x="89" y="714">Bergsee</text>`}
 ${e&&t?s(e[0],e[1],"Einsatz","#ff3a27",e[0]>100):""}
 </g>
 <circle cx="${n.x}" cy="${n.z}" r="13" fill="#00a0ff" stroke="white" stroke-width="6"/></svg>`}const ol=document.createElement("canvas");ol.width=ol.height=256;const Zr=ol.getContext("2d");Zr.fillStyle="#000";Zr.fillRect(0,0,256,256);let X0=491;function kr(){return(X0=X0*16807%2147483647)/2147483647}for(let n=0;n<1150;n++){const t=kr()*256,e=kr()*256,i=n<90?6+kr()*19:1+kr()*4;Zr.fillStyle="hsl(0 0% "+(20+kr()*80)+"%)";for(const s of[-256,0,256])for(const r of[-256,0,256])t+s+i<0||t+s-i>256||e+r+i<0||e+r-i>256||(Zr.beginPath(),Zr.ellipse(t+s,e+r,i*.8,i,kr(),0,Math.PI*2),Zr.fill())}const Ku=new dr(ol);Ku.wrapS=Ku.wrapT=ha;function Q3(n,t,e){const i={value:0},s={value:new fe},r=new Map;function o(a){if(a!==t){if(a instanceof pe&&a.material instanceof dn){const c=a.material;if(!r.has(c)){const l=c.clone();l.onBeforeCompile=(h,u)=>{c.onBeforeCompile(h,u),Object.assign(h.uniforms,{dirtLevel:i,bodyInverse:s,spots:{value:Ku},bodyHeight:{value:e}}),h.vertexShader=`uniform mat4 bodyInverse; varying vec3 localBody;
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
 }`)},r.set(c,l)}a.material=r.get(c)}a.children.forEach(o)}}return o(n),a=>{i.value=Math.floor(a*10+1e-8)/10,i.value&&(n.updateWorldMatrix(!0,!1),s.value.copy(n.matrixWorld).invert())}}const al=document.createElement("canvas");al.width=al.height=64;const id=al.getContext("2d"),Wl=id.createRadialGradient(32,32,1,32,32,32);Wl.addColorStop(0,"#fff");Wl.addColorStop(.45,"#ffffffaa");Wl.addColorStop(1,"#ffffff00");id.fillStyle=Wl;id.fillRect(0,0,64,64);const tS=new dr(al),Ju=Array.from({length:80},()=>{const n=new n2(new _p({map:tS,transparent:!0,depthWrite:!1}));return n.visible=!1,$t.add(n),{sprite:n,v:new D,age:0,life:0,kind:0,size:0}});let eS=0,qh=0,Yh=0;function Zh(n,t,e,i,s,r){const o=Ju[eS++%Ju.length],a=o.sprite,c=Math.random();o.kind=n,o.age=0,o.life=n===2?1.18:n===1?.55:.82,o.size=n===1?.09+.18*c:.6+.58*c,a.visible=!0,a.position.set(e,i,s).applyMatrix4(t.matrixWorld),n!==2&&(a.position.y=se(a.position.x,a.position.z)+.12),a.material.color.setHex(n===2?4540756:n===1?c>.5?5844503:8933936:14200443),a.material.opacity=0,o.v.set(n===2?.35:Math.sign(e)*(.45+c*2),n===2?1.8:n===1?1.9+c*3:.4+c*.62,n===2?-.4:-r*(1+c*3)).applyQuaternion(t.quaternion)}function nS(n,t,e,i,s,r,o){if(t){const{x:a,y:c,z:l}=t.position;if(t.updateWorldMatrix(!0,!1),s&&i>=.8)for(qh+=n;qh>=.064;)qh-=.064,Zh(2,t,Math.random()*.54-.27,r?2.2:1.04,1.55,1);if(!o&&Math.abs(e)>.55&&l>10&&c<se(a,l)+.48&&!Eo(a,l)&&pr(a,l)>0){Yh+=Math.abs(e)*n;const h=s?.43:.66;for(;Yh>=h;){Yh-=h;for(const u of[-1,1]){const f=u*(s?r?1.4:.91:.245),d=-Math.sign(e)*(s?r?1.54:1.39:.615),x=new D(f,0,d).applyMatrix4(t.matrixWorld),_=bo(x.x,x.z)>.008;(_||Al(x.x,x.z)||x.z>15&&(ss(x.x,x.z)<8||Math.abs(x.x)<9&&x.z<55)||x.x>24&&x.x<52&&x.z>14&&x.z<48)&&(Zh(_?1:0,t,f,0,d,Math.sign(e)),_&&Zh(1,t,f,0,d,Math.sign(e)))}}}}for(const a of Ju){const c=a.sprite;if(!c.visible)continue;const l=(a.age+=n)/a.life;if(l>=1){c.visible=!1;continue}if(a.kind===1&&(a.v.y-=15*n),c.position.addScaledVector(a.v,n),a.kind===1&&c.position.y<se(c.position.x,c.position.z)){c.visible=!1;continue}c.scale.setScalar(a.size*(a.kind===1?1:.32+l*1.75)),c.material.opacity=(a.kind===1?1:a.kind===2?.73:.45)*(1-l)}}function iS(n,t,e,i,s){const r=new Ia,o=t.clone();o.position.set(0,0,0),o.rotation.set(0,0,0),o.visible=!0;const a=t.children.indexOf(e);a>=0&&(o.children[a].visible=!1);const c=new uo(16772557,2.4);c.position.set(4,6,3),r.background=new Zt(1389642),r.add(o,c,new yl(15793151,13934732,1.95));const l=i?6.6:6.25,h=i?s?1.55:1:1.66,u=new Sl(-l/2,l/2,l*.3,-l*.3,.1,40);u.position.set(-10,h+1.6,1.8),u.lookAt(0,h,0);const f=new bs(800,480);f.texture.colorSpace=hn;const d=n.getRenderTarget();n.setRenderTarget(f),n.render(r,u);const x=new Uint8Array(800*480*4);n.readRenderTargetPixels(f,0,0,800,480,x),n.setRenderTarget(d),f.dispose(),o.traverse(p=>{p instanceof Di&&p.dispose()});const _=new ImageData(800,480);for(let p=0;p<480;p++)_.data.set(x.subarray(p*3200,(p+1)*3200),(479-p)*3200);return _}function sS(n,t,e,i,s,r,o,a,c,l){const h=r?"dirt":"damage",u=s[h],f=r?["🧽 Schwamm","🪥 Bürste"]:[o?"🪛 Schraubenzieher":"💉 Spritze"],d=r?"Schmutz":o?"Defekt":"Krankheit";n.innerHTML='<div class="job"><strong></strong><progress max="100"></progress><div class="tools"></div><canvas width="800" height="480"></canvas><div class="hint"></div><button class="done">Schließen</button></div>';const x=n.querySelector("canvas"),_=x.getContext("2d"),p=n.querySelector(".hint"),m=n.querySelector("progress"),E=n.querySelector("strong"),v=n.querySelector(".done");v.onclick=l;let g=0;f.forEach((k,H)=>{const X=document.createElement("button");X.textContent=k,X.classList.toggle("picked",H===0),X.onclick=()=>{g=H,n.querySelector(".picked")?.classList.remove("picked"),X.classList.add("picked"),F()},n.querySelector(".tools").append(X)}),s.coat(0);const y=iS(t,e,i,o,a);s.coat(s.dirt);const T=o?[[230,310],[565,310],[396,265],[290,246],[485,239],[156,269],[645,265],[350,216],[446,207],[514,286]]:[[313,265],[473,273],[393,233],[505,191],[324,343],[472,356],[315,213],[392,291],[464,222],[489,320]],A=Math.max(1,Math.ceil(u*(r?10:5))),R=T.slice(0,A).map(([k,H])=>({x:k,y:H+(a?-24:0),left:r?3:1}));let M=-1,S=-100,P=-100;p.textContent=r?"Wische über alle Flecken.":o?"Tippe die markierten Schrauben an.":"Tippe auf die Herzen, um dein Tier zu behandeln.";function F(){_.putImageData(y,0,0);for(const k of R)if(k.left){if(_.save(),_.translate(k.x,k.y),r){_.globalAlpha=.35+.21*k.left,_.rotate(Math.sin(k.x)*.65);for(let H=0;H<42;H++){_.fillStyle=["#704527","#986239","#57321f"][H%3];const X=H*2.39+k.y,j=H<9?21-H:2+H%5;_.beginPath(),_.ellipse(Math.cos(X)*Math.sqrt(H)*8,Math.sin(X)*Math.sqrt(H)*6,j*1.2,j*.78,.3,0,Math.PI*2),_.fill()}}else _.fillStyle=o?"#ff9b27":"#ed4a78",_.lineWidth=5,_.strokeStyle="white",_.beginPath(),_.arc(0,0,33,0,Math.PI*2),_.fill(),_.stroke(),_.fillStyle="white",_.font="bold 44px sans-serif",_.textAlign="center",o?(_.fillStyle="#445568",_.beginPath(),_.arc(0,0,23,0,Math.PI*2),_.fill(),_.rotate(.45),_.fillStyle="white",_.fillRect(-15,-4,30,8),_.fillRect(-4,-15,8,30)):_.fillText("♥",0,15);_.restore()}M!==-1&&(_.font="60px sans-serif",_.fillText(f[g].split(" ")[0],S-18,P-5)),E.textContent=d+" · "+Math.ceil(s[h]*100)+" %",m.value=100*(1-s[h]/u)}function V(k){if(M!==k.pointerId||!s[h])return;const H=x.getBoundingClientRect(),X=(k.clientX-H.left)*800/H.width,j=(k.clientY-H.top)*480/H.height;if(k.type==="pointermove"&&Math.hypot(X-S,j-P)<9)return;S=X,P=j;const q=R.filter(ut=>ut.left&&Math.hypot(ut.x-S,ut.y-P)<(g?53:64)).sort((ut,Mt)=>Math.hypot(ut.x-S,ut.y-P)-Math.hypot(Mt.x-S,Mt.y-P))[0];if(q){q.left=Math.max(0,q.left-(g?2:1));const ut=R.reduce((Mt,Rt)=>Mt+Rt.left,0);s[h]=u*ut/(A*(r?3:1)),c(),ut||(M=-1,p.textContent=r?"✨ Blitzsauber!":o?"✓ Alles repariert!":"♥ Wieder gesund!",v.textContent="Weiter",v.classList.add("picked"))}F()}x.onpointerdown=k=>{M!==-1||!s[h]||(M=k.pointerId,x.setPointerCapture(M),V(k))},x.onpointermove=V,x.onlostpointercapture=()=>{M=-1,F()},F()}let Ve=!1;function jm(){return Eo(xt.position.x,xt.position.z)&&xt.position.z>=557}function Pa(){return Math.hypot(Cn.position.x-140,Cn.position.z-562)<9}const Dt=n=>document.getElementById(n),vn=new Ly({antialias:!0}),lr=vn.domElement;document.body.append(lr);const gn=new Ln(62,1,.06,360);let ca=0;function ka(){gn.aspect=innerWidth/innerHeight;const n=ca===2||ca===0&&!matchMedia("(pointer:coarse)").matches;gn.far=n?360:260,gn.updateProjectionMatrix(),vn.shadowMap.type=K0,vn.shadowMap.enabled=n,vn.setPixelRatio(Math.min(devicePixelRatio,n?1.6:1)),vn.setSize(innerWidth,innerHeight),Dt("quality").textContent="Grafik · "+["Auto","Akku","Hoch"][ca]}Dt("quality").onclick=()=>{ca=(ca+1)%3,ka()};window.onresize=ka;ka();const ri=new Set,go=Dt("pad"),Km=go.firstElementChild;let cl=0,ll=0,Gn=0,si=.21,Kt=0,q0=0,vt=0,ds=0,rt,Tt,ve=!1,Ss=!1;const qe=()=>Tt?.index===4;let hl=0,ul=!1,$h=0,Ks=!1,ln="",_o=!1,Mi;const Nn=Dt("panel"),rS=Dt("radio"),sd=()=>rt?.name==="REEF",Ha=()=>sd()&&!!rt&&pr(rt.root.position.x,rt.root.position.z)<0,Ro=()=>rt||Tt||(Ve?{root:Cn}:void 0);function no(){if(Ks=!0,ul)return;const n=Ro(),t=n&&ur.get(n.root);t&&(t.damage=Math.min(1,t.damage+.05)),ul=!0}function yn(){Nn.hidden=!0,ri.clear(),Us(),oi=-1}function hr(n){rS.hidden=!0,ri.clear(),Us(),oi=-1,Nn.innerHTML="<h2>"+n+"</h2>",Nn.hidden=!1}function tn(n,t){const e=document.createElement("button");return e.innerHTML=n,e.onclick=t,Nn.append(e),e}function rd(n,t,e=0){yn(),Fi(),xt.position.set(n,se(n,t)+.05,t),xt.rotation.y=Kt=e}function oS(){hr("Nordring · Wagen wählen");let n=0;const t=document.createElement("div");t.className="bolids",Nn.append(t),ed.forEach((i,s)=>{const r=tn('<svg width="66" height="32" viewBox="0 0 90 40"><path fill="#09121b" d="M4 3H21V37H4ZM62 5H76V35H62Z"/><path fill="#'+i.toString(16).padStart(6,"0")+'" d="M1 1H7V14L32 8L52 15L80 17V6H87V34H80V23L52 25L32 32L7 26V39H1Z"/><ellipse cx="40" cy="20" rx="8" ry="5" fill="#192432"/></svg><br>'+String(s+1).padStart(2,"0"),()=>{n=s,t.querySelectorAll("button").forEach(o=>o.classList.toggle("picked",o===r))});t.append(r),s||(r.className="picked")});function e(i){yn(),Fi(),rt=Y3(n,i),xt.visible=!1,Kt=0,si=.28}tn(S1,()=>e(!1)).setAttribute("aria-label","Zeitrennen · 1 Runde"),tn(E1,()=>e(!0)).setAttribute("aria-label","Gegen 3 Fahrer · 3 Runden"),tn("Zurück",yn)}function aS(){hr("Imbiss · Was möchtest du?");for(const n of["🌭 Hotdog","🍔 Hamburger","🍟 Pommes","🍗 Nuggets","🥪 Sandwich","🥗 Salat"])tn(n,()=>{hl=0,yn()});tn("Zurück",yn)}function Jm(){if(At.phase){rd(443,-429,$/2);return}if(ln==="Spielhalle"&&(hr("Neon Arcade"),["Bowling","Basketball","Turbo Sprint"].forEach((n,t)=>tn(n,()=>mm(Nn,t,yn))),tn("Zurück",yn)),ln==="Leitstelle"){hr("Einsatzleitstelle");for(const n of[_i,Rs])tn(n===_i?"Feuerwehr · Brand löschen":"Polizei · Unfallhilfe",()=>{Fi(),rt=n,xt.visible=!1,Kt=n.yaw,si=.28,g3(n)});tn("Zurück",yn)}ln==="Imbiss"&&aS(),ln==="Boxencomputer"&&oS(),ln==="Mode & Haare"&&(_o=!0,document.querySelector(".shopChoice")||Qm(!0),ri.clear(),Us(),Ki.hidden=!1,cd.observe(Dn),_r=!0,Dt("submit").textContent="Übernehmen & zurück")}function od(n){hr(n?"Stadt & Nordring":"Offroad & Bergsee"),tn("Weiter",yn),tn(n?"Süden":"Norden",()=>od(!n)),tn("Schnellreise",cS);const t=(Ro()?.root||xt).position;Nn.insertAdjacentHTML("beforeend",J3(t,n)+'<div class="guide">'+(n?"Von der Garage Richtung Stadt. An der zweiten Kreuzung rechts abbiegen und am Ende der Zufahrt links zur Boxengasse fahren.":"Die orange Strecke beginnt hinter der Garage.")+"</div>"),Nn.scrollTop=0}Dt("places").onclick=()=>od((Ro()?.root||xt).position.z<=15);function cS(){hr("Schnellreise");for(const[n,t,e,i]of[["🏁 Boxengasse",442,-429,$/2],["Spielhalle",83,-166,$],["Einsatzleitstelle",-33,-206,$],["WKST",-25,-317,$],["Gruselhaus",23,-41,$],["✦ Mode & Haare",125,-158,$],["Pfadfinderlager",13,329,$],["Aquarium",120,547,$],["See-Shop",146,537,$],["Feuerwehr",-68,-196,$],["Polizei",75,-476,$],["Labor",-25,-396,$],["Garage · Rampe",-44,7,$/2],["Tribüne ansehen",0,72,$],...wo.map(([s,r],o)=>["Imbiss "+(o+1),s,r+6,$])])tn(n,()=>{rd(t,e,i),n==="Tribüne ansehen"&&(si=-.27)});tn("Zur Karte",()=>od(!0)),tn("Zurück",yn)}Dt("interact").onclick=Jm;function lS(n){const t=Math.abs(vt)<.85&&!ve&&!Ve&&!un;ln="",t&&!At.phase&&(!rt&&!Tt&&!Ve&&(Math.abs(n.x-83)<6.9&&Math.abs(n.z+170)<8.7&&(ln="Spielhalle"),Math.abs(n.x+33)<6.9&&Math.abs(n.z+210)<8.7&&(ln="Leitstelle")),wo.some(([s,r])=>Math.hypot(n.x-s,n.z-r-4)<6)&&(ln="Imbiss"),Math.hypot(n.x-125,n.z+159)<7&&!Tt&&(ln="Mode & Haare"),Math.hypot(n.x-448,n.z+429)<9&&!rt&&!Tt&&(ln="Boxencomputer"));const e=Dt("interact");e.hidden=!ln&&!At.phase||At.phase==="finish",e.textContent=At.phase?At.phase==="finish"?"Zur Boxengasse":"Rennen verlassen":"E · "+ln,Dt("timer").hidden=!At.phase,Dt("timer").textContent=At.phase?K3():"",At.phase?(Dt("action").hidden=!0,Dt("zone").textContent="Nordring"):n.x>230&&n.z<0?Dt("zone").textContent=n.x>436&&n.z<-318?"Boxengasse":n.z>-92||n.x>436?"Zufahrt Nordring":"Nordring":Math.abs(n.x-120)<9&&Math.abs(n.z-535)<10?Dt("zone").textContent="Aquarium":Math.abs(n.x-146)<5&&Math.abs(n.z-529)<5?Dt("zone").textContent="See-Shop":Math.abs(n.x)<16&&Math.abs(n.z)<13&&!Pe&&(Dt("zone").textContent="Ultimative Garage"),Ha()&&(Dt("action").hidden=!0);const i=Math.floor(hl*100);Dt("food").textContent="Hunger "+i+" %",Dt("food").style.background="linear-gradient(90deg,#bd5922 "+i+"%,#132331 "+i+"%)",Mi&&(Dt("status").textContent="Notlandung · zum Tierarzt")}const Y0=[["Dutt","M9 19Q20 0 39 19ZM16 8a8 7 0 1 0 16 0a8 7 0 1 0-16 0"],["Pferdeschwanz","M7 20Q8 1 26 6Q42 3 44 43L37 39L34 16Z"],["Lockenkopf","M6 22Q0 6 13 9Q13 0 24 5Q38 0 37 10Q51 10 41 23L24 15Z"],["Irokesenschnitt","M10 19L19 12L19 2H29L29 12L38 19Z"],["Seitenzopf","M10 17Q18 0 36 10L45 23L39 29L46 36L40 46L34 35L37 24L28 14Z"],["Seitenscheitel","M6 25Q6 1 33 5L42 18L32 10Q22 25 6 25"],["Doppeldutt","M6 20Q24 1 42 20ZM2 9a8 8 0 1 0 16 0a8 8 0 1 0-16 0M30 9a8 8 0 1 0 16 0a8 8 0 1 0-16 0"],["Bob","M5 36L7 14Q23 -5 41 14L43 36H35V17H13V36Z"],["Wilder Kamm","M8 20L2 7L13 12L12 3L22 11L24 0L29 10L38 3L36 12L46 8L39 20Z"],["Wellen","M3 43Q14 32 6 23Q3 0 24 5Q49 4 41 25Q35 33 45 44L33 41V16H15V43Z"]],Z0=[["Bikerjacke","M16 11V40M32 11V40M24 13V40"],["Tennistunika","M15 10L24 19L33 10M13 38H35"],["Warnweste","M17 11V30M31 11V30M13 32H35"],["Space-Rüstung","M24 16L32 24L24 32L16 24ZM6 14H16M33 14H42"],["Safari-Jacke","M15 20H21V25H15ZM27 20H33V25H27ZM14 10H34"],["Rallyetrikot","M19 11V40M29 11V40M14 34H34"],["Werkzeuggurt","M17 12V24H31V12M15 24H33V35H15Z"],["Sakko","M16 10L24 25L32 10M24 12V19"],["Glockenkleid","M14 28H34L40 42H8Z"],["Fliegerjacke","M14 17L24 23L34 17M16 9H32"]];function Qm(n=!1){for(const t of["hair","suit"]){const e=Dt(t),i=document.createElement("div");if(n){for(const[s]of t==="hair"?Y0:Z0)e.add(new Option(s));e.parentElement.nextElementSibling?.remove()}i.className=n?"tiles shopChoice":"tiles",e.parentElement.after(i),Array.from(e.options).forEach((s,r)=>{const o=document.createElement("button");o.type="button",o.title=s.text,o.setAttribute("aria-label",s.text);const c=t==="hair"?'<ellipse fill="#ebb187" cx="24" cy="24" rx="13" ry="16"/><path stroke="#30231a" stroke-width="3" d="M18 23v3M30 23v3"/><g fill="#703b21">'+(['<path d="M7 22Q7 3 23 5Q39 5 39 22ZM18 21H47V25H18Z"/>','<path d="M8 46V19Q8 2 24 2Q41 2 41 19V46H34V18L17 13V46Z"/>','<path d="M11 19Q11 2 24 3Q37 3 37 19L24 12Z"/><circle cx="7" cy="24" r="7"/><circle cx="41" cy="24" r="7"/><circle cx="7" cy="36" r="5"/><circle cx="41" cy="36" r="5"/>','<path d="M10 19L7 5L18 9L25 1L30 8L39 4L37 19L21 13Z"/>'][r]??'<path d="'+Y0[r-4][1]+'"/>')+"</g>":'<path fill="#42a6df" d="M17 7L4 13V32H11L14 22V42H34V22L37 32H44V13L31 7Q24 14 17 7Z"/>'+['<path stroke="white" stroke-width="4" d="M19 11V41M28 11V41"/>','<ellipse cx="24" cy="9" rx="11" ry="8" fill="#16406e"/><path fill="#113258" d="M19 26H29L33 35H15Z"/>','<path fill="#122f57" d="M14 9H19V18H29V9H34V44H25V35H23V44H14Z"/>'].concat(Z0.map(([,l])=>'<path stroke="#ffdf80" stroke-width="3.5" fill="none" d="'+l+'"/>'))[r];o.innerHTML='<svg viewBox="0 0 48 48">'+c+"</svg>",o.onclick=()=>{e.selectedIndex=r,Xl()},i.append(o)})}}Qm();const ts=Dt("portal"),Ki=Dt("start");let io=!1;const jh=n=>Dt(n).selectedIndex,$0=n=>parseInt(Dt(n).value.slice(1),16);function Xl(){o3(!!jh("figure"),$0("tone"),jh("hair"),$0("paint"),jh("suit")),_r=!0}const Dn=Dt("portrait"),hS=Dn.getContext("2d"),La=new Ia,Xo=new Sl,t1=new uo(16773338,2.2),e1=new uo(8839167,3);t1.position.set(-3,5,4);e1.position.set(3,3,-3);La.add(t1,e1,new yl(16777215,11322848,1.65));La.background=new Zt(2309461);const n1=new pe(new Fn(.74,.78,.065,64),new dn({color:1319990}));n1.position.y=-.04;const i1=new pe(new is(.73,.012,8,64),new Sn({color:16743222}));i1.rotation.x=$/2;La.add(n1,i1);let _r=!0,ad=-.36,Qu=0;function uS(){const n=Dn.clientWidth,t=Dn.clientHeight;if(!n||!t)return;_r=!1;const e=Math.min(devicePixelRatio,2);Dn.width=Math.round(n*e),Dn.height=Math.round(t*e),vn.setPixelRatio(e),vn.setSize(n,t,!1);const i=Math.max(2.56,1.65*t/n),s=i*n/t;Object.assign(Xo,{left:-s/2,right:s/2,top:i/2,bottom:-i/2}),Xo.position.set(0,2.18,7),Xo.lookAt(0,1.04,0),Xo.updateProjectionMatrix();const r=xt.position.clone(),o=xt.rotation.y,a=xt.parent,c=xt.visible;xt.visible=!0,La.add(xt),xt.position.set(0,.025,0),xt.rotation.y=ad,vn.render(La,Xo),hS.drawImage(lr,0,0,Dn.width,Dn.height),a.add(xt),xt.visible=c,xt.position.copy(r),xt.rotation.y=o}Dn.onpointerdown=n=>{Dn.setPointerCapture(n.pointerId),Qu=n.clientX};Dn.onpointermove=n=>{Dn.hasPointerCapture(n.pointerId)&&(ad+=(n.clientX-Qu)*.015,Qu=n.clientX,_r=!0)};Dn.onkeydown=n=>{(n.key==="ArrowLeft"||n.key==="ArrowRight")&&(ad+=n.key==="ArrowLeft"?-.4:.4,_r=!0)};const cd=new ResizeObserver(()=>_r=!0);cd.observe(Dn);Dt("avatar").oninput=Dt("avatar").onchange=Xl;Xl();Dt("avatar").onsubmit=n=>{n.preventDefault(),Xl(),Am(),cd.disconnect(),!_o&&!d1&&(Dt("loading").hidden=!1,rf=!0),_o=!1,Ki.hidden=!0,ka(),la=performance.now()};Dt("view").onclick=()=>{io=!io,Dt("view").textContent=io?"Verfolger":"Ich-Sicht"};Dt("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{document.body.classList.toggle("compact"),ka()}};const fS=[{name:"Gruselhaus · Kids",x:23,z:-42,url:"./kids.html"},{name:"REVIER",x:88,z:119,url:"https://thronluemmel-cmyk.github.io/revier-spiel/"},{name:"WKST · Kollektion",x:-25,z:-319,url:"./shop.html"}];let qn;function ld(){if(!qn||!ts.hidden)return;ri.clear(),Us(),oi=-1,vt=0;const n=document.createElement("iframe");n.title=qn.name,n.sandbox.add("allow-scripts","allow-same-origin","allow-pointer-lock"),n.src=qn.url,ts.hidden=!1,Ba(),ts.append(n),n.focus()}Dt("visit").onclick=ld;function s1(){ts.querySelector("iframe")?.remove(),ts.hidden=!0,window.focus(),ri.clear(),Us(),la=performance.now()}Dt("back").onclick=s1;window.addEventListener("message",n=>{n.source===ts.querySelector("iframe")?.contentWindow&&n.data==="mw-return"&&s1()});let xn=!1,Pe=!1,ze=!1,ql=!1,so=!1;function wi(n){return be((n+39)*.35,0,8.4)}function Wn(n,t){return n>=-39&&n<-15&&t>=3&&t<=11}function Js(n){return Pe?xn?19.8:ze&&Math.abs(n.x)<=4&&Math.abs(n.z)<=4.5?14+(n.z+4.5)*5.8/9:ze?14:n.x>=4&&n.x<=12&&Math.abs(n.z)<=4.5?8.4+(4.5-n.z)*5.6/9:wi(n.x):se(n.x,n.z)}function dS(n,t,e,i){const s=i+.13,r=Math.abs(e-7)<=4-s;if(Pe){if(ze&&Math.abs(t)<4+s&&Math.abs(e)<4.5+s&&(Math.hypot(Math.abs(Math.abs(t)-4),Math.max(0,Math.abs(e)-4.5))<s||xn&&e<4.5+s&&(n.z<4.5||Math.abs(t)>4-s)||!xn&&n.z>4.5&&e<4.5+s))return!1;if(xn)return Math.abs(t)<=11.3-s&&Math.abs(e)<=11.9-s;if(e<-12+s)return!1;if(t<-15+s)return!ze&&r;const a=Math.abs(t-8)<=4-s;if(Math.abs(t-8)<4+s&&Math.abs(e)<4.5+s){if(a){if(ze&&n.z>4.5&&e<4.5+s||!ze&&e<-4.5+s&&n.z<-4.5)return!1}else if(Math.hypot(Math.max(0,Math.abs(t-8)-4),Math.max(0,Math.abs(e)-4.5))<s)return!1}if(ze&&t<-12.8+i)return!1;for(const c of[-1,1]){const l=(ze?-8:-7.5)+3.1*c;if(Math.hypot(t-l,Math.abs(e)-(ze?0:3))<i+.25)return!1}return!(Math.abs(t)>15-s||e>12-s)}if(Math.abs(e)<3.3+i&&[52.05,59.95,62.05,69.95].some(a=>Math.abs(a-t)<.65+i))return!1;if(t<-39||t>=-15||Math.abs(e-7)>4+i||n.x<-39&&r)return!0;const o=i<.6?2.16:Tt?3.1:rt?.truck?3.55:2.05;return wi(t-i)>=o+.36}const xo=new Set,hd=ji.map((n,t)=>{const e=new re;$t.add(e),e.position.set(n.home.x,4,n.home.z),U(e,0,-.16,0,4.6,.24,5.4,16738342);const i=po[[12,13,4,5][t]].root.clone();i.position.set(0,0,0),i.rotation.y=n.yaw,e.add(i);for(const s of[-1,1])U($t,n.home.x+s*2.35,3.8,n.home.z,.16,7.6,.25,3490901);return e});let un;function pS(n){const t=ji.indexOf(n);un={car:n,t:0,i:t},xt.position.set(0,.05,0),hd[t].children[1].visible=!1,n.root.position.y=4}function mS(n){if(!un)return;const{car:t,i:e}=un,i=un.t+=n,s=hd[e];s.position.y=4*be(1-i/2,0,1),t.root.position.y=s.position.y,t.root.position.z=t.home.z+(t.truck?1:-1)*be((i-2)*4,0,5),i>3.25&&(xt.position.copy(t.root.position),xt.position.x-=Math.sign(t.home.x)*3.1,un=void 0,s.position.y=4,s.children[1].visible=!0)}const ur=new Map;let fl,tf="",ud="";function dl(){fl=void 0,tf=ud="",ql=!1}function gS(n,t,e){const i=!!rt,s=!!rt?.truck,r=e?"dirt":"damage",o=i?e?"Waschhalle":"Werkstatt":e?"Pflegeplatz":"Tierarztpraxis";if(fl===n&&tf===o)return;dl(),fl=n,tf=o,vt=0;const a=()=>{t[r]||(ql=i&&e,ud="✓ "+(e?i?"Sauber":"Gepflegt":i?"Repariert":"Gesund")),r1()};hr(o+" · "+Math.floor(t[r]*100)+" % "+(e?"Schmutz":i?"Defekt":"Krankheit")),tn(b1+" Automatisch",()=>{t[r]=0,a(),yn()}),tn(w1(e,i)+" Selber machen",()=>{if(!t[r]){a(),yn();return}sS(Nn,vn,n,xt,t,e,i,s,a,yn)}),tn("Weiter",yn)}function _S(n){const t=Ro();if(!t){dl();return}const e=t.root.position;let i=ur.get(t.root);i||(i={dirt:0,damage:0,coat:Ve||qe()?()=>{}:Q3(t.root,xt,rt?.truck?2.45:rt?1.32:2.1)},ur.set(t.root,i));const s=At.phase==="pit"?0:Math.abs(vt)*n,r=c=>Math.abs(e.x-c)<2.78&&Math.abs(e.z)<3.25,o=rt?Pe&&!ze&&r(-7.5):!ve&&r(56),a=rt?ze&&!xn&&r(-8):Ve?Pa()&&Math.abs(vt)<1:qe()?!ve&&Math.hypot(e.x+29,e.z+5)<6:!ve&&r(66);if((rt||Tt&&!qe())&&(o||a)){gS(t.root,i,o),Tt&&i.damage>=1&&(vt=be(vt,-3,6));return}if(dl(),!ve||!qe()){const c=e.z>15&&(Math.abs(ss(e.x,e.z))<8||Math.abs(e.x)<9&&e.z<55);i.dirt=o?0:Math.min(1,i.dirt+y1(s,!!Tt&&Tt.index>0&&!qe(),ve,c,e.z>15)),i.damage=a?0:Math.min(1,i.damage+s/25e3)}Tt&&!ve&&i.damage>=1&&(vt=be(vt,-3,6))}function r1(){const n=Ro(),t=n?ur.get(n.root):void 0;if(Dt("meters").hidden=!t,ky(performance.now()/1e3,!!rt&&ql),!t||!n){Dt("status").textContent="";return}t.coat(t.dirt);const e=fl===n.root?ud:"";Dt("status").textContent=e||(t.damage>=1?qe()?"Zum Heliport":Ve?"Zum Steg":rt?"Zur Werkstatt":"Zum Tierarzt":"");for(const i of["dirt","damage"]){const s=Math.floor(t[i]*100),r=Dt(i);r.value!==s&&(r.value=s,Dt(i+"Value").textContent=s+" %")}Dt("faultLabel").textContent=rt||Ve||qe()?"Defekt":"Krankheit"}function o1(){Tt?.index===1&&(Ss=!0)}Dt("magic").onclick=o1;function Fi(n=!1){dl(),Xf(),Zm(),Mi=void 0,ul=!1,yn(),Ba(),Ve=!1,zm(),xn=ze=!1,ql=!1,Pe=!1,so=!1,un=void 0,hd.forEach(t=>{t.position.y=4,t.children[1].visible=!0}),Ss=!1,Jf(0),Tt=void 0,ve=!1,$t.add(xt),Zo(!1);for(const t of mo)t.root.position.copy(t.home),t.root.rotation.y=t.yaw=0,t.animate(0,0,!1);if(n){for(const t of xo)t.root.removeFromParent();xo.clear()}if(n)for(const t of[...ji,...Kc])t.root.position.copy(t.home),t.yaw=t.truck||Kc.includes(t)?0:$,t.root.rotation.set(0,t.yaw,0,"YXZ");rt=void 0,xt.visible=!0,xt.rotation.y=0,xt.position.set(0,.05,-1),vt=ds=Kt=Gn=0,si=.21}Dt("reset").onclick=()=>Fi(!At.phase);Dt("lake").onclick=()=>{Fi(),xt.position.set(140,.4,558),Kt=xt.rotation.y=0,si=.3};Dt("stable").onclick=()=>{Fi(),xt.position.set(38,.05,6.7),Kt=xt.rotation.y=$,si=.29};function ii(n,t,e,i=!1){const s=(rt?.root||Tt?.root||xt).position,r=i?se(n,t):s.y;return dS(s,n,t,e)&&(At.phase!=="go"||$m(n,t))&&!vs(n,t,e,Pe?12:r,!!rt?.truck,i,sd())&&[...ji,...Kc,...xo,...mo].every(o=>o===rt||o===Tt||Math.hypot(n-o.root.position.x,t-o.root.position.z,r-o.root.position.y)>e+o.radius)}function fd(){return[...ji,...Kc,...xo].find(n=>xt.position.distanceTo(n.root.position)<n.radius+1.6)}let _n=0;function a1(){return mo.find(n=>xt.position.distanceTo(n.root.position)<n.radius+1.66)}function dd(){if(!(At.phase||Ha())){if(Ve){if(!Pa()||Math.abs(vt)>2){_n=performance.now()+1400;return}zm(),Ve=!1,Zo(!1),xt.position.set(140,.4,562),Kt=xt.rotation.y=$,vt=Gn=_n=0;return}if(!rt&&!Tt&&jm()&&Pa()){Ve=!0,Kt=Cn.rotation.y,vt=Gn=_n=0,Zo(!0),xt.position.copy(Cn.position),xt.position.y+=.21,xt.rotation.y=Kt;return}if(!un){if(Tt){if(ve||Math.abs(vt)>1){_n=performance.now()+1500;return}const n=Tt.root.position;for(let t=0;t<16;t++){const e=Kt+$/2+t*$/8,i=n.x+(Tt.radius+.83)*Math.sin(e),s=n.z+(Tt.radius+.83)*Math.cos(e);if(!(!ii(i,s,.43)||Math.abs(se(i,s)-n.y)>1)){Tt.animate(0,0,!1),$t.add(xt),xt.visible=!0,Zo(!1),xt.position.set(i,Js(new D(i,n.y,s))+.05,s),xt.rotation.y=Kt,Ss=!1,Jf(0),Tt=void 0,Gn=vt=_n=0;return}}_n=performance.now()+1500;return}if(!rt&&(Tt=a1())){Pe=Wn(Tt.root.position.x,Tt.root.position.z)&&Tt.root.position.y>=wi(Tt.root.position.x)-.05,xt.visible=!qe(),Tt.root.add(xt),xt.position.set(0,.94,0),xt.rotation.y=0,Zo(!0),Kt=Tt.yaw,vt=Gn=_n=0,si=.27;return}if(rt){if(Math.abs(vt)>1||rt.root.position.y>Js(rt.root.position)+.1){_n=performance.now()+1400;return}const n=rt.root.position;for(let t=0;t<16;t++){const e=rt.yaw+$/2+t*$/8,i=n.x+Math.sin(e)*(rt.radius+.94),s=n.z+Math.cos(e)*(rt.radius+.94);if(!(!ii(i,s,.41)||Math.abs(Js(new D(i,n.y,s))-n.y)>1.25)){xt.position.set(i,Js(new D(i,n.y,s))+.05,s),xt.visible=!0,Ba(),rt=void 0,Kt+=Gn,Gn=0,_n=0;return}}_n=performance.now()+1400}else{if(rt=fd(),!rt)return;const n=rt.root.position;xn=n.y>=19.79&&Math.abs(n.x)<=15&&Math.abs(n.z)<=12,ze=n.y>=13.99&&Math.abs(n.x)<15&&Math.abs(n.z)<=12,Pe=n.y>0&&(Wn(n.x,n.z)&&Math.abs(n.y-wi(n.x))<.2||n.y>=8.39&&Math.abs(n.x)<=15&&Math.abs(n.z)<=12),xt.visible=!1,Kt=rt.yaw,Gn=0,vt=ds=0}}}}const Zi=G3(vn,n=>{if(Fi(),_n=0,"index"in n){const t=n.index;mo[t].root.removeFromParent(),mo[t]=n,$t.add(n.root)}else{const t=ji.includes(n)?ji.indexOf(n):n.truck?0:2,e=ji[t];e!==n&&e.root.position.distanceTo(e.home)>5.5?xo.add(e):e.root.removeFromParent(),xo.delete(n),ji[t]=n,$t.add(n.root)}if(Fi(),!("index"in n)){n.root.position.copy(n.home),n.yaw=n.truck?0:$,n.root.rotation.set(0,n.yaw,0,"YXZ"),pS(n);return}xt.position.copy(n.home),xt.position.z+=n.radius+.96,dd()});function c1(){if(At.phase||un)return;ri.clear(),Us(),oi=-1;const n=rt||fd();Zi.show(qe()?3:Tt||Math.abs(xt.position.x-38)<15&&Math.abs(xt.position.z+3)<12&&!rt?2:n?Number(n.truck):xt.position.z>0?1:0)}Dt("browse").onclick=c1;Dt("action").onclick=dd;window.onkeydown=n=>{if(!(!Ki.hidden||!ts.hidden||un)){if(!Nn.hidden){n.code==="Escape"&&yn();return}if(!Zi.open&&n.code==="KeyE"&&!n.repeat&&(ln||At.phase)){Jm();return}if(!Zi.open&&n.code==="KeyC"&&!n.repeat&&Dt("view").click(),!Zi.open&&n.code==="KeyE"&&qn&&!n.repeat){ld();return}if(Zi.open){n.code==="Escape"&&Zi.close();return}if(n.code==="KeyM"){c1();return}n.code==="Space"&&n.preventDefault(),!n.repeat&&n.code==="KeyE"&&dd(),n.code==="KeyG"&&o1(),n.code==="KeyR"&&Fi(!At.phase),ri.add(n.code)}};window.onkeyup=n=>ri.delete(n.code);let l1=0,h1=0;lr.onpointerup=n=>{if(!qn||Math.hypot(n.clientX-l1,n.clientY-h1)>8)return;const t=new Z2;t.setFromCamera(new ot(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),gn);const e=new D(qn.x,3,qn.z+(qn.x===88?6:-7));t.ray.intersectsBox(new Ls().setFromCenterAndSize(e,new D(qn.x<0?28:16,9,13)))&&ld()};let oi=-1,ef=0,nf=0,pl=-1;lr.onpointerdown=n=>{l1=n.clientX,h1=n.clientY,oi=n.pointerId,lr.setPointerCapture(oi),ef=n.clientX,nf=n.clientY};lr.onpointermove=n=>{if(oi!==n.pointerId)return;const t=(n.clientX-ef)*.006;rt||Tt||Ve?Gn-=t:Kt-=t,si=be(si+(n.clientY-nf)*.004,-.31,.55),ef=n.clientX,nf=n.clientY};lr.onlostpointercapture=()=>oi=-1;function u1(n){if(n.pointerId!==pl)return;const t=go.getBoundingClientRect(),e=n.clientX-t.left-t.width/2,i=n.clientY-t.top-t.height/2,s=Math.max(38,Math.hypot(e,i));cl=e/s,ll=-i/s,Km.style.transform="translate("+cl*38+"px,"+-ll*38+"px)"}go.onpointerdown=n=>{pl=n.pointerId,go.setPointerCapture(pl),u1(n)};go.onpointermove=u1;function Us(){pl=-1,cl=ll=0,Km.style.transform=""}go.onlostpointercapture=Us;for(const[n,t]of[["rise","Space"],["lower","KeyF"]]){const e=Dt(n);e.onpointerdown=i=>{e.setPointerCapture(i.pointerId),ri.add(t)},e.onlostpointercapture=()=>ri.delete(t)}window.onblur=()=>{ri.clear(),Us(),oi=-1};const qi=n=>Number(ri.has(n)),sf=1.12;function xS(n,t){if(!ii(n.x,n.z,sf,!0))for(let e=1;e<=18;e++)for(let i=0;i<32;i++){const s=t+(i%2?1:-1)*Math.ceil(i/2)*$/16,r=.18*Math.sin(s),o=.18*Math.cos(s),a=n.x+e*r,c=n.z+e*o;if(!ii(a,c,sf,!0))continue;let l=!0;for(let h=1;h<e;h++){const u=n.x+h*r,f=n.z+h*o;if(vs(u,f,.12,se(u,f),!0)){l=!1;break}}if(l){n.set(a,se(a,c),c);return}}}function vS(n,t,e){if(!Tt)return;const i=Tt.root.position,s=!qe()&&(ur.get(Tt.root)?.damage??0)>=1;let r=qi("Space")-qi("KeyF");if(s){if(r=0,ve){if(!Mi)for(let _=0;_<=210&&!Mi;_+=2)for(let p=0;p<48;p++){const m=p*$/24,E=i.x+_*Math.sin(m),v=i.z+_*Math.cos(m);if(!Ys(E,v,2)&&!Wn(E,v)&&!Eo(E,v)&&ii(E,v,1.65,!0)){Mi=new D(E,se(E,v),v);break}}if(e=t=vt=0,Mi){const _=Mi.x-i.x,p=Mi.z-i.z,m=Math.hypot(_,p);if(m>.15){const E=Math.min(m,n*10),v=i.x+_*E/m,g=i.z+p*E/m;vs(v,g,Tt.radius,i.y)||Ys(v,g,1.5)&&i.y<39||i.y<se(v,g)+1?i.y+=n*8:(i.x=v,i.z=g,Tt.yaw=Math.atan2(_,p))}else r=-.55}}}else Mi=void 0;const o=Wn(i.x,i.z)&&i.y>=wi(i.x)-.08;if((Tt.canFly||Ss)&&r>0&&!ve){if(Wn(i.x,i.z)&&!o){vt=0,_n=performance.now()+900,Tt.animate(n,0,!1);return}Ys(i.x,i.z,.65)?_n=performance.now()+1200:(ve=!0,Pe=!1)}Kt=Tt.root.rotation.y=Tt.yaw-=t*n*(ve?1.65:2.26),oi<0&&(Gn*=Math.exp(-4*n));const a=s&&!ve?6:qe()?ve?32:0:ve?23:11;qe()&&!ve&&(e=0),vt=Be.damp(vt,e<0?e*4:e*a,6,n);const c=i.x+Math.sin(Kt)*vt*n,l=i.z+Math.cos(Kt)*vt*n;function h(_,p,m){return!(Wn(_,p)&&m<wi(_)-.001&&m+3.45>wi(_))&&!vs(_,p,Tt.radius,m)&&(!Ys(_,p,qe()?3.72:.65)||m>(Math.abs(_)<19?38:9.5))&&(Wn(_,p)&&m>=wi(_)-.001||m>se(_,p)+3.5||ii(_,p,Tt.radius))}if(!ve&&!qe()){if(e*vt<0){vt=0;return}Pe||xS(i,Kt+(vt<0?$:0));const _=i.x,p=i.z;f1(i,Math.sin(Kt)*vt*n,Math.cos(Kt)*vt*n,sf,!0),_<-39&&Wn(i.x,i.z)&&(Pe=!0),i.x<-39&&(Pe=!1),Math.hypot(i.x-_,i.z-p)<1e-5&&(vt=0)}else(ve?h(c,l,i.y):ii(c,l,Tt.radius))?(i.x=c,i.z=l):(Math.abs(vt)>2?no():Ks=!0,vt=0);const u=Wn(i.x,i.z),f=wi(i.x),d=u&&i.y>=f-.001,x=ve?d?f:se(i.x,i.z):Js(i);if(ve){let _=be(i.y+r*10*n,x,100);u&&!d&&_+3.45>f&&(_=i.y,r>0&&no()),_>=i.y||h(i.x,i.z,_)?i.y=_:r<0&&(_n=performance.now()+900,vs(i.x,i.z,Tt.radius,_)&&no()),i.y<=x+.001&&r<=0&&!Ys(i.x,i.z,.65)&&(d&&Math.abs(i.z-7)<=4-Tt.radius||!d&&ii(i.x,i.z,Tt.radius,!qe()))&&(ve=!1,Pe=d,Mi=void 0)}ve||(i.y=x),Tt.animate(n,Math.abs(vt)/Math.max(1,a),ve),Jf(n,Ss&&ve?i:void 0,Kt)}function f1(n,t,e,i,s=!1){if(!t&&!e)return;if(ii(n.x+t,n.z+e,i,s)){n.x+=t,n.z+=e,s||(so=!1);return}const r=Math.hypot(t,e);let o=0,a=0,c=0;function l(u,f){const d=t*u+e*f;d>c&&ii(n.x+u,n.z+f,i,s)&&(c=d,o=u,a=f)}l(t,0),l(0,e);for(let u=1;(rt||s)&&u<=5;u++){const f=u*$/12,d=Math.cos(f),x=Math.sin(f);if(d*d*r*r<=c)break;for(const _ of[-1,1])l((t*d-e*x*_)*d,(t*x*_+e*d)*d)}const h=Math.sqrt(c)/r;if(h>.035&&(n.x+=o,n.z+=a),(rt||s)&&h<.65&&(Math.abs(vt)>2.2?no():Ks=!0),rt&&(h<=.035?vt=0:so||(vt*=Math.max(.35,h)),h>.035)){const u=Math.atan2(o*Math.sign(vt),a*Math.sign(vt)),f=Math.atan2(Math.sin(u-Kt),Math.cos(u-Kt));rt.yaw+=be(f,-.012,.012)}s||(so=!0)}function MS(n){if(un){mS(n);return}$h=Ks?0:$h+n,$h>.18&&(ul=!1),Ks=!1;const t=(Tt?.root||rt?.root||xt).position;if(O3(n,t,!!rt&&!Pe,ii)&&(Math.abs(vt)>2?no():Ks=!0,vt*=.965),x3(n,rt,vt),At.phase&&At.phase!=="go"){if(Z3(n),At.phase==="finish"&&At.elapsed>=(At.laps===1?3:5)){rd(446.9,-334,0);return}Kt=At.car.yaw,vt=0;return}if(H3(n,(Tt?.root||rt?.root||xt).position,!!rt,ii),_S(n),!Nn.hidden)return;const e=be(cl+qi("KeyD")-qi("KeyA"),-1,1),i=be(ll+qi("KeyW")-qi("KeyS"),-1,1),s=t.z>15&&(Math.abs(ss(t.x,t.z))<8||Math.abs(t.x)<9&&t.z<55),r=rt||Tt||Ve?Math.abs(vt):Math.min(1,Math.hypot(e,i))*5.7,o=4*(s?520:t.z>15?960:3800);if(hl=Math.min(1,hl+r*n/o),Ve){oi<0&&(Gn*=Math.exp(-4*n)),Kt-=e*n*1.72,vt=Be.damp(vt,qi("Space")?0:i*(i<0?6:20),qi("Space")?7:2.4,n),I3(Kt,vt,n)||(Math.abs(vt)>2?no():Ks=!0,vt=0),xt.position.copy(Cn.position),xt.position.y+=.21,xt.rotation.y=Kt;return}if(Tt){vS(n,e,i);return}const a=(rt?.root||xt).position;let c=0,l=0;if(rt){const R=a.y<=Js(a)+.08+(rt.truck?Math.max(...rt.wheels.map(P=>P.userData.bump||0)):0);if(R){const P=ur.get(rt.root)?.damage??0,F=1-.5*P*P,V=Math.min(Pe?9:1/0,rt.max*(a.z>15&&!rt.truck?.61:1))*F,k=M1(vt,i,!!qi("Space"));k?vt=Math.sign(vt)*Math.max(0,Math.abs(vt)-k*n):vt+=i*n*(rt.truck?10:13),vt=be(vt,-9*F,V),vt*=Math.exp(-bo(a.x,a.z)*n*1.5),rt.yaw-=e*n*(so&&Math.abs(vt)<2?(i||Math.sign(vt)||1)*.65:be(vt/4,-1,1))*(2.2-Math.abs(vt)*.025)}Kt=rt.yaw,oi<0&&(Gn*=Math.exp(-4*n));const M=R&&!Pe&&!rt.truck&&a.z<-15&&a.x<230&&!Wn(a.x,a.z),S=Kt+y3(n,e,vt,M);c=Math.sin(S)*vt*n,l=Math.cos(S)*vt*n;for(const P of rt.wheels)P.rotation.x+=vt*n/rt.r}else{const R=Math.min(1,Math.hypot(e,i)),M=n*5.7/Math.max(1,Math.hypot(e,i));c=(i*Math.sin(Kt)-e*Math.cos(Kt))*M,l=(i*Math.cos(Kt)+e*Math.sin(Kt))*M,R>.01&&(xt.rotation.y=Math.atan2(c,l)),q0+=n*11*R,gm(q0,R)}const h=rt?.radius??.39,u=a.x,f=a.z;if(f1(a,c,l,h),At.phase==="go"&&($3(n),String(At.phase)==="finish"&&(vt=0)),Ha()&&rt){const R=Be.smoothstep(-pr(a.x,a.z),0,4);a.y=R*(-1.14+.09*Math.sin(performance.now()*.003)),ds=0,vt=be(vt,-7,16),rt.root.rotation.set(.035*R*Math.sin(performance.now()*.002),Kt,.05*R*Math.cos(performance.now()*.003),"YXZ");return}rt&&(so||a.z>=-15||a.x>=230?Ba():S3(a,Kt,rt.wheels)),u<-39&&Wn(a.x,a.z)&&(Pe=!0),a.x<-39&&(Pe=!1),ze&&Math.abs(a.x)<=4&&(!xn&&f<=4.5&&a.z>4.5?xn=!0:xn&&f>4.5&&a.z<=4.5&&(xn=!1)),Pe&&!xn&&a.x>=4&&a.x<=12&&(!ze&&f>=-4.5&&a.z<-4.5?ze=!0:ze&&f<-4.5&&a.z>=-4.5&&(ze=!1));let d=Js(a);if(!rt){a.y=Eo(a.x,a.z)?.4:d+.05;return}const x=rt.wheels.map(R=>{const{x:M,z:S}=R.position,P=rt.truck?Oy(a.x+M*Math.cos(Kt)+S*Math.sin(Kt),a.z-M*Math.sin(Kt)+S*Math.cos(Kt)):0;return R.userData.bump=P,P}),_=x.reduce((R,M)=>R+M)/4;d+=_;const p=a.y;ds-=22*n,a.y+=ds*n,Pe||u>=-39&&a.x<-39&&Math.abs(a.z-7)<4?(a.y=d,ds=0):a.y<=d&&(a.y=d,ds=_>0?0:be((d-p)/n,0,10));const m=Math.sin(Kt),E=Math.cos(Kt),v=(R,M)=>Math.atan2(se(a.x+R,a.z+M)-se(a.x-R,a.z-M),2),y=Pe&&!ze&&Math.abs(a.x-8)<=4&&Math.abs(a.z)<=4.5?Math.atan(5.6/9):ze&&!xn&&Math.abs(a.x)<=4&&Math.abs(a.z)<=4.5?-Math.atan(5.8/9):0,T=Pe&&Wn(a.x,a.z)?.337:0,A=rt.root.rotation;A.y=Kt,A.x=Be.damp(A.x,a.y>d+.05?-Math.atan2(ds,Math.abs(vt)+1):-v(m,E)+Math.atan2(x[0]+x[2]-x[1]-x[3],6.16)+E*y-m*T,10,n),A.z=Be.damp(A.z,v(E,-m)+m*y+E*T+Math.atan2(x[2]+x[3]-x[0]-x[1],5.6),10,n),rt.wheels.forEach((R,M)=>{const S=x[M]-_+R.position.z*Math.sin(A.x)-R.position.x*Math.sin(A.z);R.position.y=Be.damp(R.position.y,rt.r+(_?be(S,-.42,.52):0),35,n)})}function yS(){r1();const n=(Tt?.root||rt?.root||xt).position,t=Kt+Gn,e=rt===_i||rt===Rs,i=n.clone();i.y+=e?2.45:Ve?1.35:Tt?1.85:rt?rt.truck?1.55:1:1.23;const s=e?10:Ve?8.3:Pe?7.2:qe()?11:Tt?7:rt?8.6:4.7,r=new D(-Math.sin(t),(e?Math.max(.56,Math.tan(si)):Math.tan(si))+(ze&&!xn&&Math.abs(n.x)<4&&Math.abs(n.z)<5?Math.max(0,-Math.cos(t)*.55):Pe&&!ze&&Math.abs(n.x-8)<4&&Math.abs(n.z)<5?Math.max(0,Math.cos(t)*.55):0),-Math.cos(t));gn.position.copy(i).addScaledVector(r,.25);for(let f=.3;f<=s+.01;f+=.2){const d=i.clone().addScaledVector(r,f);if(Pe&&!xn&&(d.y>19.12&&!(ze&&Math.abs(d.x)<4&&(Math.abs(d.z)<4.5||n.y>17))||!ze&&d.y>13.45&&!(Math.abs(d.x-8)<4&&Math.abs(d.z)<4.5)&&n.y<11||Math.abs(d.x-8)<4&&Math.abs(d.z)<4.5&&d.y<8.6+(4.5-d.z)*5.6/9)||!Pe&&Wn(d.x,d.z)&&Math.abs(d.y-wi(d.x)+.16)<.36||vs(d.x,d.z,.18,d.y,!1,!1,sd())||ve&&Ys(d.x,d.z)&&d.y<(Math.abs(d.x)<19?21:9.5)||d.y<se(d.x,d.z)+.25)break;gn.position.copy(d)}if(e&&!io){const f=gn.position.distanceTo(i);f<6&&(gn.position.y+=6-f)}gn.lookAt(i),un&&(gn.position.set(0,3.8,0),gn.lookAt(un.car.root.position.clone().add(new D(0,1.3,0)))),io&&!un&&(gn.position.copy(n),gn.position.y+=rt?rt.truck?2.45:1.32:Tt?qe()?1.85:2.68:1.81,gn.rotation.set(.16-si-(rt?.root.rotation.x||0),t+$,0,"YXZ")),qn=ve||un?void 0:fS.find(f=>Math.hypot(n.x-f.x,n.z-f.z)<9),Dt("visit").hidden=!qn,Dt("visit").textContent=qn?"E · "+qn.name:"",Ny(n);const o=performance.now()*.001;u3(n),tm(o,n),D3(o,Ve?vt:0,Ha()?n:void 0,Kt,vt),Wy(o),Fm(o,n),cm(o,n),um(o,n),P3(o,rt,vt),km(o,n),Dt("zone").textContent=n.z>526&&pr(n.x,n.z)<55?Ve?"Bergsee":Eo(n.x,n.z)?"Bootssteg":"Strand":n.x>230&&n.z<=15?"Stadtpark":n.x>230&&n.z>15&&n.z<460?"Bergpass":xn?"3. OG · Autoausstellung":ze?"2. OG · Werkstatt":Pe?Math.abs(n.x-8)<4&&Math.abs(n.z)<=4.5?"Rampe · Service":"1. OG · Waschhalle":Math.abs(n.z)<6&&n.x>51&&n.x<71?n.x<61?"Pflegeplatz":"Tierarztpraxis":Math.abs(n.x-25)<18&&Math.abs(n.z+50)<17?"Gruselhaus Albersdorf":n.x>53&&n.z>78?"Hüttenwald":n.x>58&&n.x<86&&n.z>14&&n.z<71?"Koppeln":n.x>24&&n.x<52&&n.z>14&&n.z<48?"Reitplatz":Math.abs(n.x+29)<9&&Math.abs(n.z+5)<9?"Heliport":Math.abs(n.x-38)<15&&Math.abs(n.z+3)<12?"Reitstall":Math.abs(n.z)<13&&Math.abs(n.x)<16?"Ultimative Garage":n.z>15?"Offroad":"City",Dt("speed").textContent=rt?rt.name+"  ·  "+Math.round(Math.abs(vt)*3.6)+" km/h":"";const a=fd(),c=Dt("action");c.hidden=!rt&&!a,c.textContent=rt?performance.now()<_n?"Anhalten und Platz suchen":"Aussteigen":"Einsteigen · "+(a?.name??"");const l=Tt||!rt&&a1();if(l&&(c.hidden=!1,c.textContent=Tt?ve?"Flug · "+Math.round(n.y-se(n.x,n.z))+" m":qe()?"Aussteigen":"Absteigen":(l.index===4?"Einsteigen · ":"Aufsteigen · ")+l.name,Tt&&performance.now()<_n&&(c.textContent=ve?"Freie Landefläche suchen":Ys(n.x,n.z,.65)?"Erst ins Freie reiten":"Anhalten und Platz suchen")),Tt&&(Dt("speed").textContent=Tt.name+" · "+Math.round(Math.abs(vt)*3.6)+" km/h"),Dt("magic").hidden=Tt?.index!==1||Ss,Dt("flight").hidden=!Tt?.canFly&&!Ss,document.querySelector("footer").textContent=Tt?(qe()?"WASD · Fliegen   /   E · Aussteigen":"WASD · Reiten   /   E · Absteigen")+(Tt.canFly||Ss?"   /   Leertaste · Steigen   /   F · Sinken & landen":Tt.index===1?"   /   G · Zauber erwecken":""):"WASD · Bewegen   /   Maus ziehen · Umsehen   /   E · Ein- & Aufsteigen   /   Leertaste · Handbremse",Ve||!rt&&!Tt&&jm()){if(c.hidden=Ve&&!Pa(),c.textContent=Ve?Pa()?Math.abs(vt)>2?"Zum Anlegen bremsen":"Am Steg aussteigen":"Zum Steg zurück":"Einsteigen · Motorboot",Ve){const f=140-n.x,d=562-n.z,x=Math.atan2(f,d)-Kt,_=["↑","↖","←","↙","↓","↘","→","↗"][(Math.round(x*4/$)%8+8)%8];Dt("speed").textContent=Math.round(Math.abs(vt)*3.6)+" km/h · "+_+" Steg "+Math.round(Math.hypot(f,d))+" m"}document.querySelector("footer").textContent="WASD · Boot steuern   /   Leertaste · Bremsen   /   E · Am Steg ein- und aussteigen"}lS(n),Math.hypot(n.x-13,n.z-316)<17&&(Dt("zone").textContent="Pfadfinderlager"),(ln==="Spielhalle"||ln==="Leitstelle")&&(Dt("zone").textContent=ln);const h=Tt?.root||rt?.root||xt,u=h.visible;io&&!un&&(h.visible=!1),vn.render($t,gn),h.visible=u}Fi(!0);let d1=!1,rf=!1;const Kh=()=>new Promise(n=>requestAnimationFrame(()=>n()));async function SS(){if(await Kh(),await Kh(),Ki.hidden||_o)return;const n=gn.clone();n.position.set(0,2.6,-5.7),n.lookAt(0,1.25,0),n.updateMatrixWorld();const t=xt.position;km(0,t),tm(0,t),Fm(0,t),cm(0,t),um(0,t),pm(0,0,t),$t.updateMatrixWorld();const e=new xl().setFromProjectionMatrix(new fe().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),i=new Ia;if($t.traverseVisible(r=>{r instanceof pe&&e.intersectsObject(r)&&i.children.push(r)}),await vn.compileAsync(i,n,$t),await Kh(),Ki.hidden||_o)return;const s=vn.getViewport(new we);try{vn.setViewport(0,0,128,80),vn.render($t,n),d1=!0}finally{vn.setViewport(s)}}SS().catch(()=>{});let la=performance.now();function Wr(n){if(rf){rf=!1,la=n,requestAnimationFrame(Wr);return}let t=Math.min(.1,(n-la)/1e3);if(la=n,Ki.hidden||_o){const s=!Ki.hidden||Zi.open||!ts.hidden||!!un||!Nn.hidden;_3(rt,s),d3("city",Math.abs(to),s),p3(At.phase?"f1":Ve?"marine":rt?rt.truck?"v8":"auto":qe()?"rotor":Tt&&!ve?"pony":void 0,vt,s,!!Tt&&!qe())}if(!Nn.hidden){requestAnimationFrame(Wr);return}if(!Ki.hidden&&_r&&uS(),!Ki.hidden||!ts.hidden){requestAnimationFrame(Wr);return}const e=t;if(V3(t),pm(n*.001,t,(Ro()?.root||xt).position),Zi.open){Zi.render(t),requestAnimationFrame(Wr);return}for(;t>0&&Nn.hidden;){const s=Math.min(t,.008333333333333333);MS(s),t-=s}const i=rt||(qe()?void 0:Tt);nS(e,i?.root,vt,i?ur.get(i.root)?.damage??0:0,!!rt,!!rt?.truck,ve||Pe||Ha()),yS(),Dt("loading").hidden||(Dt("loading").hidden=!0),requestAnimationFrame(Wr)}requestAnimationFrame(Wr);
