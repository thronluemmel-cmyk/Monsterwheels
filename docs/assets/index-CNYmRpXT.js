(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const d0=["Bowling","Basketball","Turbo Sprint"];function gd(n,t,e){n.innerHTML="<h2>"+d0[t]+'</h2><canvas width="640" height="420" id="cabinet"></canvas><div class="guide"></div><button id="leaveGame">Zur Halle</button>';const i=n.querySelector("canvas"),s=i.getContext("2d"),r=n.querySelector(".guide");n.querySelector("#leaveGame").onclick=e,r.textContent=["Auf die Bahn tippen und alle zehn Pins in zwei Würfen abräumen.","Tippe zum Werfen, wenn der Ball mittig unter dem Korb ist. Fünf Versuche!","Tippe auf eine Spur und weiche 15 Autos aus."][t];const o=(A,S,E,P,N)=>{s.fillStyle=N,s.fillRect(A,S,E,P)},a=(A,S,E,P)=>{s.fillStyle=P,s.beginPath(),s.arc(A,S,E,0,Math.PI*2),s.fill(),s.strokeStyle="#151632",s.lineWidth=3,s.stroke()},c=(A,S)=>{s.font="bold 26px Arial",s.fillStyle="white",s.textAlign="center",s.fillText(A,320,S)};let l=0,h=performance.now(),u=0,f=0,d=320,x=320,g=-1,m=1,p=0,M=0,_="";const v=Array.from({length:10},(A,S)=>{const E=Math.floor((Math.sqrt(1+8*S)-1)/2);return{x:320+(S-E*(E+1)/2-E/2)*58,y:197-E*35,up:!0}});function T(A){if(_){gd(n,t,e);return}t===2?m=Math.min(2,Math.max(0,Math.floor((A-95)/150))):g<0&&(x=t===0?Math.max(130,Math.min(510,A)):d,g=0,f++)}i.onpointerdown=A=>{const S=i.getBoundingClientRect();T((A.clientX-S.left)*640/S.width)};function w(A,S,E){for(const P of[-1,1])for(const N of[-1,1])o(A+P*30-7,S+N*27-12,14,24,"#060a17");o(A-30,S-47,60,94,E),o(A-21,S-20,42,37,"#1a2243"),o(A-4,S-47,8,27,"white")}function C(A){if(!i.isConnected||n.hidden)return;const S=Math.max(0,Math.min(.05,(A-h)/1e3));h=A,_||(l+=S,g>=0&&(g+=S));const E=s.createLinearGradient(0,0,0,420);E.addColorStop(0,"#301963"),E.addColorStop(1,"#070b26"),s.fillStyle=E,s.fillRect(0,0,640,420);for(let P=0;P<16;P++)o(P*43,0,2,420,"#41357e");if(t===0){o(95,48,450,372,"#ff6eaf"),o(104,48,432,372,"#b77542");for(let H=0;H<12;H++)o(104+H*36,48,34,372,H%2?"#eca868":"#ffd894");const P=g<0?0:Math.min(1,g/.8),N=320+(x-320)*Math.min(1,P*1.35),k=366-340*P;for(const H of v)if(H.up){if(g>=0&&Math.hypot(H.x-N,H.y-k)<42)for(const W of v)W.up&&W.y<=H.y&&Math.abs(W.x-H.x)<31+(H.y-W.y)*.78&&(W.up=!1,u++);H.up&&(a(H.x,H.y,14,"white"),o(H.x-6,H.y-21,12,16,"#fa4550"),a(H.x,H.y-22,8,"white"))}a(N,k,25,"#7d39de"),a(N+4,k-9,4,"#252243"),g>.88&&(g=-1,(f===2||u===10)&&(_=u===10?f===1?"Strike!":"Spare!":"Pins · "+u+"/10")),c("Pins "+u+" / 10     Wurf "+Math.min(2,f+(g<0?1:0))+"/2",32)}else if(t===1){o(223,55,194,88,"#f4fcff"),o(264,73,112,64,"#eb5b37"),o(271,80,98,57,"#292448");for(let N=0;N<9;N++)o(273+N*11,143,3,44,"#defafa");g<0&&(d=320+224*Math.sin(l*2.35));const P=g<0?0:g;a(d,356-1150*P+1190*P*P,26,"#ff862e"),o(d-25,354-1150*P+1190*P*P,50,4,"#632b21"),o(259,138,122,10,"#ff5124"),g>1&&(Math.abs(x-320)<41&&u++,g=-1,f===5&&(_="Treffer · "+u+"/5")),c("Treffer "+u+"     Würfe "+f+"/5",33)}else{o(89,0,462,420,"#2ae3dc"),o(95,0,450,420,"#232c45"),M+=_?0:S*(265+u*14);for(let P=-1;P<7;P++)for(const N of[245,395])o(N-3,P*80+M%80,6,40,"#9aaaca");M>535&&(M=0,u++,p=(p+1+Math.floor(Math.random()*2))%3,u>=15&&(_="Ziel erreicht!")),w(170+p*150,M-55,"#ff4767"),w(170+m*150,345,"#24ebea"),Math.abs(M-400)<90&&m===p&&(_="Crash · "+u+"/15"),c("Überholt "+u+" / 15",34)}if(_){o(62,155,516,114,"#10162aef"),c(_,201),c("Tippen für eine neue Runde",242);return}requestAnimationFrame(C)}requestAnimationFrame(C)}const Ih="180",p0=0,qu=1,m0=2,_d=1,g0=2,wi=3,ns=0,Sn=1,In=2,Ji=0,vr=1,Va=2,Yu=3,Zu=4,_0=5,bs=100,x0=101,v0=102,M0=103,y0=104,S0=200,E0=201,b0=202,T0=203,Rl=204,Cl=205,w0=206,A0=207,R0=208,C0=209,P0=210,L0=211,D0=212,I0=213,U0=214,Pl=0,Ll=1,Dl=2,Ar=3,Il=4,Ul=5,Nl=6,Fl=7,xd=0,N0=1,F0=2,ji=0,O0=1,z0=2,B0=3,k0=4,H0=5,V0=6,G0=7,vd=300,Rr=301,Cr=302,Ol=303,zl=304,uc=306,Bl=1e3,As=1001,kl=1002,Fn=1003,W0=1004,ea=1005,ui=1006,Uc=1007,Rs=1008,pi=1009,Md=1010,yd=1011,bo=1012,Uh=1013,Os=1014,fi=1015,Xo=1016,Nh=1017,Fh=1018,To=1020,Sd=35902,Ed=35899,bd=1021,Td=1022,jn=1023,wo=1026,Ao=1027,Oh=1028,zh=1029,wd=1030,Bh=1031,kh=1033,Ia=33776,Ua=33777,Na=33778,Fa=33779,Hl=35840,Vl=35841,Gl=35842,Wl=35843,Xl=36196,ql=37492,Yl=37496,Zl=37808,$l=37809,Kl=37810,Jl=37811,jl=37812,Ql=37813,th=37814,eh=37815,nh=37816,ih=37817,sh=37818,rh=37819,oh=37820,ah=37821,ch=36492,lh=36494,hh=36495,uh=36283,fh=36284,dh=36285,ph=36286,X0=3200,q0=3201,Ad=0,Y0=1,Yi="",xn="srgb",Pr="srgb-linear",Ga="linear",Ee="srgb",Ks=7680,$u=519,Z0=512,$0=513,K0=514,Rd=515,J0=516,j0=517,Q0=518,tm=519,Ku=35044,Cd=35048,Ju="300 es",di=2e3,Wa=2001;class zr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ju=1234567;const fo=Math.PI/180,Ro=180/Math.PI;function Gs(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function Hh(n,t){return(n%t+t)%t}function em(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function nm(n,t,e){return n!==t?(e-n)/(t-n):0}function po(n,t,e){return(1-e)*n+e*t}function im(n,t,e,i){return po(n,t,1-Math.exp(-e*i))}function sm(n,t=1){return t-Math.abs(Hh(n,t*2)-t)}function rm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function om(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function am(n,t){return n+Math.floor(Math.random()*(t-n+1))}function cm(n,t){return n+Math.random()*(t-n)}function lm(n){return n*(.5-Math.random())}function hm(n){n!==void 0&&(ju=n);let t=ju+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function um(n){return n*fo}function fm(n){return n*Ro}function dm(n){return(n&n-1)===0&&n!==0}function pm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function gm(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*x,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*x,a*l);break;case"ZYZ":n.set(c*x,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Fe={DEG2RAD:fo,RAD2DEG:Ro,generateUUID:Gs,clamp:se,euclideanModulo:Hh,mapLinear:em,inverseLerp:nm,lerp:po,damp:im,pingpong:sm,smoothstep:rm,smootherstep:om,randInt:am,randFloat:cm,randFloatSpread:lm,seededRandom:hm,degToRad:um,radToDeg:fm,isPowerOfTwo:dm,ceilPowerOfTwo:pm,floorPowerOfTwo:mm,setQuaternionFromProperEuler:gm,normalize:fn,denormalize:fr};class ft{constructor(t=0,e=0){ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Br{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const f=r[o+0],d=r[o+1],x=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=x,t[e+3]=g;return}if(u!==g||c!==f||l!==d||h!==x){let m=1-a;const p=c*f+l*d+h*x+u*g,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const T=Math.sqrt(_),w=Math.atan2(T,p*M);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}const v=a*M;if(c=c*m+f*v,l=l*m+d*v,h=h*m+x*v,u=u*m+g*v,m===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+h*u+c*d-l*f,t[e+1]=c*x+h*f+l*u-a*d,t[e+2]=l*x+h*d+a*f-c*u,t[e+3]=h*x-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u-f*d*x;break;case"YXZ":this._x=f*h*u+l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u+f*d*x;break;case"ZXY":this._x=f*h*u-l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u-f*d*x;break;case"ZYX":this._x=f*h*u-l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u+f*d*x;break;case"YZX":this._x=f*h*u+l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u-f*d*x;break;case"XZY":this._x=f*h*u-l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,i=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Nc.copy(this).projectOnVector(t),this.sub(Nc)}reflect(t){return this.sub(Nc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Nc=new L,Qu=new Br;class ne{constructor(t,e,i,s,r,o,a,c,l){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],x=i[8],g=s[0],m=s[3],p=s[6],M=s[1],_=s[4],v=s[7],T=s[2],w=s[5],C=s[8];return r[0]=o*g+a*M+c*T,r[3]=o*m+a*_+c*w,r[6]=o*p+a*v+c*C,r[1]=l*g+h*M+u*T,r[4]=l*m+h*_+u*w,r[7]=l*p+h*v+u*C,r[2]=f*g+d*M+x*T,r[5]=f*m+d*_+x*w,r[8]=f*p+d*v+x*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,x=e*u+i*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return t[0]=u*g,t[1]=(s*l-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=f*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(i*c-l*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fc.makeScale(t,e)),this}rotate(t){return this.premultiply(Fc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Fc=new ne;function Pd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Co(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _m(){const n=Co("canvas");return n.style.display="block",n}const tf={};function Po(n){n in tf||(tf[n]=!0,console.warn(n))}function xm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const ef=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nf=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vm(){const n={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?Ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Po("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Po("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Pr]:{primaries:t,whitePoint:i,transfer:Ga,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),n}const pe=vm();function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Js;class Mm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Js===void 0&&(Js=Co("canvas")),Js.width=t.width,Js.height=t.height;const s=Js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Js}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Co("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Di(e[i]/255)*255):e[i]=Di(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ym=0;class Vh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oc(s[o].image)):r.push(Oc(s[o]))}else r=Oc(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Oc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sm=0;const zc=new L;class sn extends zr{constructor(t=sn.DEFAULT_IMAGE,e=sn.DEFAULT_MAPPING,i=As,s=As,r=ui,o=Rs,a=jn,c=pi,l=sn.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Gs(),this.name="",this.source=new Vh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zc).x}get height(){return this.source.getSize(zc).y}get depth(){return this.source.getSize(zc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bl:t.x=t.x-Math.floor(t.x);break;case As:t.x=t.x<0?0:1;break;case kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bl:t.y=t.y-Math.floor(t.y);break;case As:t.y=t.y<0?0:1;break;case kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=vd;sn.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,i=0,s=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],x=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,v=(d+1)/2,T=(p+1)/2,w=(h+f)/4,C=(u+g)/4,A=(x+m)/4;return _>v&&_>T?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=w/i,r=C/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=A/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=C/r,s=A/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(u-g)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Em extends zr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new sn(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zs extends Em{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ld extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class bm extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cs{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),na.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),na.copy(i.boundingBox)),na.applyMatrix4(t.matrixWorld),this.union(na)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zr),ia.subVectors(this.max,Zr),js.subVectors(t.a,Zr),Qs.subVectors(t.b,Zr),tr.subVectors(t.c,Zr),Bi.subVectors(Qs,js),ki.subVectors(tr,Qs),gs.subVectors(js,tr);let e=[0,-Bi.z,Bi.y,0,-ki.z,ki.y,0,-gs.z,gs.y,Bi.z,0,-Bi.x,ki.z,0,-ki.x,gs.z,0,-gs.x,-Bi.y,Bi.x,0,-ki.y,ki.x,0,-gs.y,gs.x,0];return!Bc(e,js,Qs,tr,ia)||(e=[1,0,0,0,1,0,0,0,1],!Bc(e,js,Qs,tr,ia))?!1:(sa.crossVectors(Bi,ki),e=[sa.x,sa.y,sa.z],Bc(e,js,Qs,tr,ia))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const yi=[new L,new L,new L,new L,new L,new L,new L,new L],Zn=new L,na=new cs,js=new L,Qs=new L,tr=new L,Bi=new L,ki=new L,gs=new L,Zr=new L,ia=new L,sa=new L,_s=new L;function Bc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){_s.fromArray(n,r);const a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),c=t.dot(_s),l=e.dot(_s),h=i.dot(_s);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Tm=new cs,$r=new L,kc=new L;class kr{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Tm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$r.subVectors(t,this.center);const e=$r.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector($r,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($r.copy(t.center).add(kc)),this.expandByPoint($r.copy(t.center).sub(kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Si=new L,Hc=new L,ra=new L,Hi=new L,Vc=new L,oa=new L,Gc=new L;class Gh{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Hc.copy(t).add(e).multiplyScalar(.5),ra.copy(e).sub(t).normalize(),Hi.copy(this.origin).sub(Hc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ra),a=Hi.dot(this.direction),c=-Hi.dot(ra),l=Hi.lengthSq(),h=Math.abs(1-o*o);let u,f,d,x;if(h>0)if(u=o*c-a,f=o*a-c,x=r*h,u>=0)if(f>=-x)if(f<=x){const g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-x?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=x?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Hc).addScaledVector(ra,f),d}intersectSphere(t,e){Si.subVectors(t.center,this.origin);const i=Si.dot(this.direction),s=Si.dot(Si)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,i,s,r){Vc.subVectors(e,t),oa.subVectors(i,t),Gc.crossVectors(Vc,oa);let o=this.direction.dot(Gc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hi.subVectors(this.origin,t);const c=a*this.direction.dot(oa.crossVectors(Hi,oa));if(c<0)return null;const l=a*this.direction.dot(Vc.cross(Hi));if(l<0||c+l>o)return null;const h=-a*Hi.dot(Gc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ye{constructor(t,e,i,s,r,o,a,c,l,h,u,f,d,x,g,m){ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,d,x,g,m)}set(t,e,i,s,r,o,a,c,l,h,u,f,d,x,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ye().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),o=1/er.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,x=a*h,g=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+x*l,e[5]=f-g*l,e[9]=-a*c,e[2]=g-f*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,x=l*h,g=l*u;e[0]=f+g*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-x,e[6]=g+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,x=l*h,g=l*u;e[0]=f-g*a,e[4]=-o*u,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,x=a*h,g=a*u;e[0]=c*h,e[4]=x*l-d,e[8]=f*l+g,e[1]=c*u,e[5]=g*l+f,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,x=a*c,g=a*l;e[0]=c*h,e[4]=g-f*u,e[8]=x*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+x,e[10]=f-g*u}else if(t.order==="XZY"){const f=o*c,d=o*l,x=a*c,g=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+g,e[5]=o*h,e[9]=d*u-x,e[2]=x*u-d,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wm,t,Am)}lookAt(t,e,i){const s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Vi.crossVectors(i,An),Vi.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Vi.crossVectors(i,An)),Vi.normalize(),aa.crossVectors(An,Vi),s[0]=Vi.x,s[4]=aa.x,s[8]=An.x,s[1]=Vi.y,s[5]=aa.y,s[9]=An.y,s[2]=Vi.z,s[6]=aa.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],x=i[2],g=i[6],m=i[10],p=i[14],M=i[3],_=i[7],v=i[11],T=i[15],w=s[0],C=s[4],A=s[8],S=s[12],E=s[1],P=s[5],N=s[9],k=s[13],H=s[2],W=s[6],Z=s[10],tt=s[14],q=s[3],mt=s[7],Et=s[11],Ct=s[15];return r[0]=o*w+a*E+c*H+l*q,r[4]=o*C+a*P+c*W+l*mt,r[8]=o*A+a*N+c*Z+l*Et,r[12]=o*S+a*k+c*tt+l*Ct,r[1]=h*w+u*E+f*H+d*q,r[5]=h*C+u*P+f*W+d*mt,r[9]=h*A+u*N+f*Z+d*Et,r[13]=h*S+u*k+f*tt+d*Ct,r[2]=x*w+g*E+m*H+p*q,r[6]=x*C+g*P+m*W+p*mt,r[10]=x*A+g*N+m*Z+p*Et,r[14]=x*S+g*k+m*tt+p*Ct,r[3]=M*w+_*E+v*H+T*q,r[7]=M*C+_*P+v*W+T*mt,r[11]=M*A+_*N+v*Z+T*Et,r[15]=M*S+_*k+v*tt+T*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],x=t[3],g=t[7],m=t[11],p=t[15];return x*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+g*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-i*o*f+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],x=t[12],g=t[13],m=t[14],p=t[15],M=u*m*l-g*f*l+g*c*d-a*m*d-u*c*p+a*f*p,_=x*f*l-h*m*l-x*c*d+o*m*d+h*c*p-o*f*p,v=h*g*l-x*u*l+x*a*d-o*g*d-h*a*p+o*u*p,T=x*u*c-h*g*c-x*a*f+o*g*f+h*a*m-o*u*m,w=e*M+i*_+s*v+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return t[0]=M*C,t[1]=(g*f*r-u*m*r-g*s*d+i*m*d+u*s*p-i*f*p)*C,t[2]=(a*m*r-g*c*r+g*s*l-i*m*l-a*s*p+i*c*p)*C,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*C,t[4]=_*C,t[5]=(h*m*r-x*f*r+x*s*d-e*m*d-h*s*p+e*f*p)*C,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*p-e*c*p)*C,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*C,t[8]=v*C,t[9]=(x*u*r-h*g*r-x*i*d+e*g*d+h*i*p-e*u*p)*C,t[10]=(o*g*r-x*a*r+x*i*l-e*g*l-o*i*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*d-e*a*d)*C,t[12]=T*C,t[13]=(h*g*s-x*u*s+x*i*f-e*g*f-h*i*m+e*u*m)*C,t[14]=(x*a*s-o*g*s-x*i*c+e*g*c+o*i*m-e*a*m)*C,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*f+e*a*f)*C,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,x=r*u,g=o*h,m=o*u,p=a*u,M=c*l,_=c*h,v=c*u,T=i.x,w=i.y,C=i.z;return s[0]=(1-(g+p))*T,s[1]=(d+v)*T,s[2]=(x-_)*T,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+p))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(x+_)*C,s[9]=(m-M)*C,s[10]=(1-(f+g))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=er.set(s[0],s[1],s[2]).length();const o=er.set(s[4],s[5],s[6]).length(),a=er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$n.copy(this);const l=1/r,h=1/o,u=1/a;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,e.setFromRotationMatrix($n),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=di,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s);let x,g;if(c)x=r/(o-r),g=o*r/(o-r);else if(a===di)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Wa)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=di,c=!1){const l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s);let x,g;if(c)x=1/(o-r),g=o/(o-r);else if(a===di)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===Wa)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const er=new L,$n=new ye,wm=new L(0,0,0),Am=new L(1,1,1),Vi=new L,aa=new L,An=new L,sf=new ye,rf=new Br;class mi{constructor(t=0,e=0,i=0,s=mi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rf.setFromEuler(this),this.setFromQuaternion(rf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mi.DEFAULT_ORDER="XYZ";class Wh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Rm=0;const of=new L,nr=new Br,Ei=new ye,ca=new L,Kr=new L,Cm=new L,Pm=new Br,af=new L(1,0,0),cf=new L(0,1,0),lf=new L(0,0,1),hf={type:"added"},Lm={type:"removed"},ir={type:"childadded",child:null},Wc={type:"childremoved",child:null};class We extends zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=We.DEFAULT_UP.clone();const t=new L,e=new mi,i=new Br,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new ne}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=We.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(af,t)}rotateY(t){return this.rotateOnAxis(cf,t)}rotateZ(t){return this.rotateOnAxis(lf,t)}translateOnAxis(t,e){return of.copy(t).applyQuaternion(this.quaternion),this.position.add(of.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(af,t)}translateY(t){return this.translateOnAxis(cf,t)}translateZ(t){return this.translateOnAxis(lf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ca.copy(t):ca.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Kr,ca,this.up):Ei.lookAt(ca,Kr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Ei),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hf),ir.child=t,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lm),Wc.child=t,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hf),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,t,Cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,Pm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}We.DEFAULT_UP=new L(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kn=new L,bi=new L,Xc=new L,Ti=new L,sr=new L,rr=new L,uf=new L,qc=new L,Yc=new L,Zc=new L,$c=new Te,Kc=new Te,Jc=new Te;class Jn{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Kn.subVectors(t,e),s.cross(Kn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Kn.subVectors(s,e),bi.subVectors(i,e),Xc.subVectors(t,e);const o=Kn.dot(Kn),a=Kn.dot(bi),c=Kn.dot(Xc),l=bi.dot(bi),h=bi.dot(Xc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,x=(o*h-a*c)*f;return r.set(1-d-x,x,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ti.x),c.addScaledVector(o,Ti.y),c.addScaledVector(a,Ti.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return $c.setScalar(0),Kc.setScalar(0),Jc.setScalar(0),$c.fromBufferAttribute(t,e),Kc.fromBufferAttribute(t,i),Jc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($c,r.x),o.addScaledVector(Kc,r.y),o.addScaledVector(Jc,r.z),o}static isFrontFacing(t,e,i,s){return Kn.subVectors(i,e),bi.subVectors(t,e),Kn.cross(bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Kn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Jn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Jn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Jn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Jn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Jn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;sr.subVectors(s,i),rr.subVectors(r,i),qc.subVectors(t,i);const c=sr.dot(qc),l=rr.dot(qc);if(c<=0&&l<=0)return e.copy(i);Yc.subVectors(t,s);const h=sr.dot(Yc),u=rr.dot(Yc);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(sr,o);Zc.subVectors(t,r);const d=sr.dot(Zc),x=rr.dot(Zc);if(x>=0&&d<=x)return e.copy(r);const g=d*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(rr,a);const m=h*x-d*u;if(m<=0&&u-h>=0&&d-x>=0)return uf.subVectors(r,s),a=(u-h)/(u-h+(d-x)),e.copy(s).addScaledVector(uf,a);const p=1/(m+g+f);return o=g*p,a=f*p,e.copy(i).addScaledVector(sr,o).addScaledVector(rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},la={h:0,s:0,l:0};function jc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class te{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=pe.workingColorSpace){if(t=Hh(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=jc(o,r,t+1/3),this.g=jc(o,r,t),this.b=jc(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){const i=Dd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return pe.workingToColorSpace(on.copy(this),t),Math.round(se(on.r*255,0,255))*65536+Math.round(se(on.g*255,0,255))*256+Math.round(se(on.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(on.copy(this),e);const i=on.r,s=on.g,r=on.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=xn){pe.workingToColorSpace(on.copy(this),t);const e=on.r,i=on.g,s=on.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(la);const i=po(Gi.h,la.h,e),s=po(Gi.s,la.s,e),r=po(Gi.l,la.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new te;te.NAMES=Dd;let Dm=0;class Hr extends zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=vr,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rl,this.blendDst=Cl,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ks,this.stencilZFail=Ks,this.stencilZPass=Ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==vr&&(i.blending=this.blending),this.side!==ns&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Rl&&(i.blendSrc=this.blendSrc),this.blendDst!==Cl&&(i.blendDst=this.blendDst),this.blendEquation!==bs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ar&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$u&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class bn extends Hr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=xd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ge=new L,ha=new ft;let Im=0;class En{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Im++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ku,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=fr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fr(e,this.array)),e}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fr(e,this.array)),e}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fr(e,this.array)),e}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array),s=fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ku&&(t.usage=this.usage),t}}class Id extends En{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Ud extends En{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class me extends En{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Um=0;const Bn=new ye,Qc=new We,or=new L,Rn=new cs,Jr=new cs,Ze=new L;class Ye extends zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pd(t)?Ud:Id)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,i){return Bn.makeTranslation(t,e,i),this.applyMatrix4(Bn),this}scale(t,e,i){return Bn.makeScale(t,e,i),this.applyMatrix4(Bn),this}lookAt(t){return Qc.lookAt(t),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(Rn.min,Jr.min),Rn.expandByPoint(Ze),Ze.addVectors(Rn.max,Jr.max),Rn.expandByPoint(Ze)):(Rn.expandByPoint(Jr.min),Rn.expandByPoint(Jr.max))}Rn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ze));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ze.fromBufferAttribute(a,l),c&&(or.fromBufferAttribute(t,l),Ze.add(or)),s=Math.max(s,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new En(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new L,c[A]=new L;const l=new L,h=new L,u=new L,f=new ft,d=new ft,x=new ft,g=new L,m=new L;function p(A,S,E){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,E),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,S),x.fromBufferAttribute(r,E),h.sub(l),u.sub(l),d.sub(f),x.sub(f);const P=1/(d.x*x.y-x.x*d.y);isFinite(P)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(P),a[A].add(g),a[S].add(g),a[E].add(g),c[A].add(m),c[S].add(m),c[E].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,S=M.length;A<S;++A){const E=M[A],P=E.start,N=E.count;for(let k=P,H=P+N;k<H;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const _=new L,v=new L,T=new L,w=new L;function C(A){T.fromBufferAttribute(s,A),w.copy(T);const S=a[A];_.copy(S),_.sub(T.multiplyScalar(T.dot(S))).normalize(),v.crossVectors(w,S);const P=v.dot(c[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,P)}for(let A=0,S=M.length;A<S;++A){const E=M[A],P=E.start,N=E.count;for(let k=P,H=P+N;k<H;k+=3)C(t.getX(k+0)),C(t.getX(k+1)),C(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new En(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){const x=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,x=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*h;for(let p=0;p<h;p++)f[x++]=l[d++]}return new En(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ye,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ff=new ye,xs=new Gh,ua=new kr,df=new L,fa=new L,da=new L,pa=new L,tl=new L,ma=new L,pf=new L,ga=new L;class Me extends We{constructor(t=new Ye,e=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ma.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(tl.fromBufferAttribute(u,t),o?ma.addScaledVector(tl,h):ma.addScaledVector(tl.sub(e),h))}e.add(ma)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(ua.containsPoint(xs.origin)===!1&&(xs.intersectSphere(ua,df)===null||xs.origin.distanceToSquared(df)>(t.far-t.near)**2))&&(ff.copy(r).invert(),xs.copy(t.ray).applyMatrix4(ff),!(i.boundingBox!==null&&xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){const m=f[x],p=o[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,T=_;v<T;v+=3){const w=a.getX(v),C=a.getX(v+1),A=a.getX(v+2);s=_a(this,p,t,i,l,h,u,w,C,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){const M=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=_a(this,o,t,i,l,h,u,M,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){const m=f[x],p=o[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,T=_;v<T;v+=3){const w=v,C=v+1,A=v+2;s=_a(this,p,t,i,l,h,u,w,C,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){const M=m,_=m+1,v=m+2;s=_a(this,o,t,i,l,h,u,M,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Nm(n,t,e,i,s,r,o,a){let c;if(t.side===Sn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===ns,a),c===null)return null;ga.copy(a),ga.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ga);return l<e.near||l>e.far?null:{distance:l,point:ga.clone(),object:n}}function _a(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,fa),n.getVertexPosition(c,da),n.getVertexPosition(l,pa);const h=Nm(n,t,e,i,fa,da,pa,pf);if(h){const u=new L;Jn.getBarycoord(pf,fa,da,pa,u),s&&(h.uv=Jn.getInterpolatedAttribute(s,a,c,l,u,new ft)),r&&(h.uv1=Jn.getInterpolatedAttribute(r,a,c,l,u,new ft)),o&&(h.normal=Jn.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new L,materialIndex:0};Jn.getNormal(fa,da,pa,f.normal),h.face=f,h.barycoord=u}return h}class Ws extends Ye{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function x(g,m,p,M,_,v,T,w,C,A,S){const E=v/C,P=T/A,N=v/2,k=T/2,H=w/2,W=C+1,Z=A+1;let tt=0,q=0;const mt=new L;for(let Et=0;Et<Z;Et++){const Ct=Et*P-k;for(let Qt=0;Qt<W;Qt++){const le=Qt*E-N;mt[g]=le*M,mt[m]=Ct*_,mt[p]=H,l.push(mt.x,mt.y,mt.z),mt[g]=0,mt[m]=0,mt[p]=w>0?1:-1,h.push(mt.x,mt.y,mt.z),u.push(Qt/C),u.push(1-Et/A),tt+=1}}for(let Et=0;Et<A;Et++)for(let Ct=0;Ct<C;Ct++){const Qt=f+Ct+W*Et,le=f+Ct+W*(Et+1),ve=f+(Ct+1)+W*(Et+1),ue=f+(Ct+1)+W*Et;c.push(Qt,le,ue),c.push(le,ve,ue),q+=6}a.addGroup(d,q,S),d+=q,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ws(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Lr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function dn(n){const t={};for(let e=0;e<n.length;e++){const i=Lr(n[e]);for(const s in i)t[s]=i[s]}return t}function Fm(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Nd(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const Om={clone:Lr,merge:dn};var zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fi extends Hr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zm,this.fragmentShader=Bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=Fm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Fd extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wi=new L,mf=new ft,gf=new ft;class vn extends Fd{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ro*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ro*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,mf,gf),e.subVectors(gf,mf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ar=-90,cr=1;class km extends We{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(ar,cr,t,e);s.layers=this.layers,this.add(s);const r=new vn(ar,cr,t,e);r.layers=this.layers,this.add(r);const o=new vn(ar,cr,t,e);o.layers=this.layers,this.add(o);const a=new vn(ar,cr,t,e);a.layers=this.layers,this.add(a);const c=new vn(ar,cr,t,e);c.layers=this.layers,this.add(c);const l=new vn(ar,cr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class Od extends sn{constructor(t=[],e=Rr,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Hm extends zs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Od(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ws(5,5,5),r=new Fi({name:"CubemapFromEquirect",uniforms:Lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:Ji});r.uniforms.tEquirect.value=e;const o=new Me(s,r),a=e.minFilter;return e.minFilter===Rs&&(e.minFilter=ui),new km(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class fe extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vm={type:"move"};class el{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,i),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,x=.005;l.inputState.pinching&&f>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new fe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Xh{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new te(t),this.density=e}clone(){return new Xh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class qh extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Gm extends sn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Fn,h=Fn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _f extends En{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const lr=new ye,xf=new ye,xa=[],vf=new cs,Wm=new ye,jr=new Me,Qr=new kr;class qo extends Me{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _f(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Wm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,lr),vf.copy(t.boundingBox).applyMatrix4(lr),this.boundingBox.union(vf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,lr),Qr.copy(t.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(Qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(i),t.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),xf.multiplyMatrices(i,lr),jr.matrixWorld=xf,jr.raycast(t,xa);for(let o=0,a=xa.length;o<a;o++){const c=xa[o];c.instanceId=r,c.object=this,e.push(c)}xa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _f(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gm(new Float32Array(s*this.count),s,this.count,Oh,fi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const nl=new L,Xm=new L,qm=new ne;class Ss{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=nl.subVectors(i,e).cross(Xm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(nl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||qm.getNormalMatrix(t),s=this.coplanarPoint(nl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vs=new kr,Ym=new ft(.5,.5),va=new L;class Yh{constructor(t=new Ss,e=new Ss,i=new Ss,s=new Ss,r=new Ss,o=new Ss){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=di,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],x=r[8],g=r[9],m=r[10],p=r[11],M=r[12],_=r[13],v=r[14],T=r[15];if(s[0].setComponents(l-o,d-h,p-x,T-M).normalize(),s[1].setComponents(l+o,d+h,p+x,T+M).normalize(),s[2].setComponents(l+a,d+u,p+g,T+_).normalize(),s[3].setComponents(l-a,d-u,p-g,T-_).normalize(),i)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,d-f,p-m,T-v).normalize();else if(s[4].setComponents(l-c,d-f,p-m,T-v).normalize(),e===di)s[5].setComponents(l+c,d+f,p+m,T+v).normalize();else if(e===Wa)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);const e=Ym.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(va.x=s.normal.x>0?t.max.x:t.min.x,va.y=s.normal.y>0?t.max.y:t.min.y,va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zd extends Hr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Mf=new ye,mh=new Gh,Ma=new kr,ya=new L;class Zm extends We{constructor(t=new Ye,e=new zd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ma.copy(i.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=r,t.ray.intersectsSphere(Ma)===!1)return;Mf.copy(s).invert(),mh.copy(t.ray).applyMatrix4(Mf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let x=f,g=d;x<g;x++){const m=l.getX(x);ya.fromBufferAttribute(u,m),yf(ya,m,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let x=f,g=d;x<g;x++)ya.fromBufferAttribute(u,x),yf(ya,x,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function yf(n,t,e,i,s,r,o){const a=mh.distanceSqToPoint(n);if(a<e){const c=new L;mh.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Zh extends sn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bd extends sn{constructor(t,e,i=Os,s,r,o,a=Fn,c=Fn,l,h=wo,u=1){if(h!==wo&&h!==Ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class kd extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class $h extends Ye{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new L,h=new ft;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $h(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Xn extends Ye{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let x=0;const g=[],m=i/2;let p=0;M(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(d,2));function M(){const v=new L,T=new L;let w=0;const C=(e-t)/i;for(let A=0;A<=r;A++){const S=[],E=A/r,P=E*(e-t)+t;for(let N=0;N<=s;N++){const k=N/s,H=k*c+a,W=Math.sin(H),Z=Math.cos(H);T.x=P*W,T.y=-E*i+m,T.z=P*Z,u.push(T.x,T.y,T.z),v.set(W,C,Z).normalize(),f.push(v.x,v.y,v.z),d.push(k,1-E),S.push(x++)}g.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){const E=g[S][A],P=g[S+1][A],N=g[S+1][A+1],k=g[S][A+1];(t>0||S!==0)&&(h.push(E,P,k),w+=3),(e>0||S!==r-1)&&(h.push(P,N,k),w+=3)}l.addGroup(p,w,0),p+=w}function _(v){const T=x,w=new ft,C=new L;let A=0;const S=v===!0?t:e,E=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*E,0),f.push(0,E,0),d.push(.5,.5),x++;const P=x;for(let N=0;N<=s;N++){const H=N/s*c+a,W=Math.cos(H),Z=Math.sin(H);C.x=S*Z,C.y=m*E,C.z=S*W,u.push(C.x,C.y,C.z),f.push(0,E,0),w.x=W*.5+.5,w.y=Z*.5*E+.5,d.push(w.x,w.y),x++}for(let N=0;N<s;N++){const k=T+N,H=P+N;v===!0?h.push(H,H+1,k):h.push(H+1,H,k),A+=3}l.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xi extends Xn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new xi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fc extends Ye{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const _=new L,v=new L,T=new L;for(let w=0;w<e.length;w+=3)d(e[w+0],_),d(e[w+1],v),d(e[w+2],T),c(_,v,T,M)}function c(M,_,v,T){const w=T+1,C=[];for(let A=0;A<=w;A++){C[A]=[];const S=M.clone().lerp(v,A/w),E=_.clone().lerp(v,A/w),P=w-A;for(let N=0;N<=P;N++)N===0&&A===w?C[A][N]=S:C[A][N]=S.clone().lerp(E,N/P)}for(let A=0;A<w;A++)for(let S=0;S<2*(w-A)-1;S++){const E=Math.floor(S/2);S%2===0?(f(C[A][E+1]),f(C[A+1][E]),f(C[A][E])):(f(C[A][E+1]),f(C[A+1][E+1]),f(C[A+1][E]))}}function l(M){const _=new L;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(M),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){const M=new L;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];const v=m(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;o.push(v,1-T)}x(),u()}function u(){for(let M=0;M<o.length;M+=6){const _=o[M+0],v=o[M+2],T=o[M+4],w=Math.max(_,v,T),C=Math.min(_,v,T);w>.9&&C<.1&&(_<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,_){const v=M*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function x(){const M=new L,_=new L,v=new L,T=new L,w=new ft,C=new ft,A=new ft;for(let S=0,E=0;S<r.length;S+=9,E+=6){M.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),w.set(o[E+0],o[E+1]),C.set(o[E+2],o[E+3]),A.set(o[E+4],o[E+5]),T.copy(M).add(_).add(v).divideScalar(3);const P=m(T);g(w,E+0,M,P),g(C,E+2,_,P),g(A,E+4,v,P)}}function g(M,_,v,T){T<0&&M.x===1&&(o[_]=M.x-1),v.x===0&&v.z===0&&(o[_]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fc(t.vertices,t.indices,t.radius,t.details)}}class Yo extends fc{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Yo(t.radius,t.detail)}}class vi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ft:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new L,s=[],r=[],o=[],a=new L,c=new ye;for(let d=0;d<=t;d++){const x=d/t;s[d]=this.getTangentAt(x,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Kh extends vi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ft){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class $m extends Kh{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Jh(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Sa=new L,il=new Jh,sl=new Jh,rl=new Jh;class dc extends vi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Sa.subVectors(s[0],s[1]).add(s[0]),l=Sa);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sa),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),il.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,x,g,m),sl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,x,g,m),rl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(il.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),sl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),rl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(il.calc(c),sl.calc(c),rl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Sf(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Km(n,t){const e=1-n;return e*e*t}function Jm(n,t){return 2*(1-n)*n*t}function jm(n,t){return n*n*t}function mo(n,t,e,i){return Km(n,t)+Jm(n,e)+jm(n,i)}function Qm(n,t){const e=1-n;return e*e*e*t}function t1(n,t){const e=1-n;return 3*e*e*n*t}function e1(n,t){return 3*(1-n)*n*n*t}function n1(n,t){return n*n*n*t}function go(n,t,e,i,s){return Qm(n,t)+t1(n,e)+e1(n,i)+n1(n,s)}class Hd extends vi{constructor(t=new ft,e=new ft,i=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ft){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(go(t,s.x,r.x,o.x,a.x),go(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class i1 extends vi{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(go(t,s.x,r.x,o.x,a.x),go(t,s.y,r.y,o.y,a.y),go(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vd extends vi{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class s1 extends vi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gd extends vi{constructor(t=new ft,e=new ft,i=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ft){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(mo(t,s.x,r.x,o.x),mo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wd extends vi{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(mo(t,s.x,r.x,o.x),mo(t,s.y,r.y,o.y),mo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xd extends vi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Sf(a,c.x,l.x,h.x,u.x),Sf(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ft().fromArray(s))}return this}}var Xa=Object.freeze({__proto__:null,ArcCurve:$m,CatmullRomCurve3:dc,CubicBezierCurve:Hd,CubicBezierCurve3:i1,EllipseCurve:Kh,LineCurve:Vd,LineCurve3:s1,QuadraticBezierCurve:Gd,QuadraticBezierCurve3:Wd,SplineCurve:Xd});class r1 extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xa[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Xa[s.type]().fromJSON(s))}return this}}class Ef extends r1{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Vd(this.currentPoint.clone(),new ft(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Gd(this.currentPoint.clone(),new ft(t,e),new ft(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new Hd(this.currentPoint.clone(),new ft(t,e),new ft(i,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Xd(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){const l=new Kh(t,e,i,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class qd extends Ef{constructor(t){super(t),this.uuid=Gs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Ef().fromJSON(s))}return this}}function o1(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Yd(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=u1(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=n[f],x=n[f+1];d<a&&(a=d),x<c&&(c=x),d>h&&(h=d),x>u&&(u=x)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Lo(r,o,e,a,c,l,0),o}function Yd(n,t,e,i,s){let r;if(s===S1(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=bf(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=bf(o/i|0,n[o],n[o+1],r);return r&&Dr(r,r.next)&&(Io(r),r=r.next),r}function Bs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Dr(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Io(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Lo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&g1(n,i,s,r);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?c1(n,i,s,r):a1(n)){t.push(c.i,n.i,l.i),Io(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=l1(Bs(n),t),Lo(n,t,e,i,s,r,2)):o===2&&h1(n,t,e,i,s,r):Lo(Bs(n),t,e,i,s,r,1);break}}}function a1(n){const t=n.prev,e=n,i=n.next;if(Oe(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=d&&oo(s,a,r,c,o,l,x.x,x.y)&&Oe(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function c1(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Oe(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),x=Math.min(h,u,f),g=Math.max(a,c,l),m=Math.max(h,u,f),p=gh(d,x,t,e,i),M=gh(g,m,t,e,i);let _=n.prevZ,v=n.nextZ;for(;_&&_.z>=p&&v&&v.z<=M;){if(_.x>=d&&_.x<=g&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&oo(a,h,c,u,l,f,_.x,_.y)&&Oe(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=g&&v.y>=x&&v.y<=m&&v!==s&&v!==o&&oo(a,h,c,u,l,f,v.x,v.y)&&Oe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=g&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&oo(a,h,c,u,l,f,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=g&&v.y>=x&&v.y<=m&&v!==s&&v!==o&&oo(a,h,c,u,l,f,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function l1(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Dr(i,s)&&$d(i,e,e.next,s)&&Do(i,s)&&Do(s,i)&&(t.push(i.i,e.i,s.i),Io(e),Io(e.next),e=n=s),e=e.next}while(e!==n);return Bs(e)}function h1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&v1(o,a)){let c=Kd(o,a);o=Bs(o,o.next),c=Bs(c,c.next),Lo(o,t,e,i,s,r,0),Lo(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function u1(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Yd(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(x1(l))}s.sort(f1);for(let r=0;r<s.length;r++)e=d1(s[r],e);return e}function f1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function d1(n,t){const e=p1(n,t);if(!e)return t;const i=Kd(e,n);return Bs(i,i.next),Bs(e,e.next)}function p1(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(Dr(n,e))return e;do{if(Dr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Zd(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){const u=Math.abs(s-e.y)/(i-e.x);Do(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&m1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function m1(n,t){return Oe(n.prev,n,t.prev)<0&&Oe(t.next,n,n.next)<0}function g1(n,t,e,i){let s=n;do s.z===0&&(s.z=gh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,_1(s)}function _1(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function gh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function x1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Zd(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function oo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Zd(n,t,e,i,s,r,o,a)}function v1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!M1(n,t)&&(Do(n,t)&&Do(t,n)&&y1(n,t)&&(Oe(n.prev,n,t.prev)||Oe(n,t.prev,t))||Dr(n,t)&&Oe(n.prev,n,n.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Dr(n,t){return n.x===t.x&&n.y===t.y}function $d(n,t,e,i){const s=ba(Oe(n,t,e)),r=ba(Oe(n,t,i)),o=ba(Oe(e,i,n)),a=ba(Oe(e,i,t));return!!(s!==r&&o!==a||s===0&&Ea(n,e,t)||r===0&&Ea(n,i,t)||o===0&&Ea(e,n,i)||a===0&&Ea(e,t,i))}function Ea(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ba(n){return n>0?1:n<0?-1:0}function M1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&$d(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Do(n,t){return Oe(n.prev,n,n.next)<0?Oe(n,t,n.next)>=0&&Oe(n,n.prev,t)>=0:Oe(n,t,n.prev)<0||Oe(n,n.next,t)<0}function y1(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Kd(n,t){const e=_h(n.i,n.x,n.y),i=_h(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function bf(n,t,e,i){const s=_h(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Io(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _h(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function S1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class E1{static triangulate(t,e,i=2){return o1(t,e,i)}}class gr{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return gr.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Tf(t),wf(i,t);let o=t.length;e.forEach(Tf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,wf(i,e[c]);const a=E1.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Tf(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function wf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class jh extends Ye{constructor(t=new qd([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:b1;let _,v=!1,T,w,C,A;p&&(_=p.getSpacedPoints(h),v=!0,f=!1,T=p.computeFrenetFrames(h,!1),w=new L,C=new L,A=new L),f||(m=0,d=0,x=0,g=0);const S=a.extractPoints(l);let E=S.shape;const P=S.holes;if(!gr.isClockWise(E)){E=E.reverse();for(let it=0,j=P.length;it<j;it++){const J=P[it];gr.isClockWise(J)&&(P[it]=J.reverse())}}function k(it){const J=10000000000000001e-36;let K=it[0];for(let dt=1;dt<=it.length;dt++){const ot=dt%it.length,pt=it[ot],$t=pt.x-K.x,Zt=pt.y-K.y,R=$t*$t+Zt*Zt,y=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(K.x),Math.abs(K.y)),z=J*y*y;if(R<=z){it.splice(ot,1),dt--;continue}K=pt}}k(E),P.forEach(k);const H=P.length,W=E;for(let it=0;it<H;it++){const j=P[it];E=E.concat(j)}function Z(it,j,J){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(j,J)}const tt=E.length;function q(it,j,J){let K,dt,ot;const pt=it.x-j.x,$t=it.y-j.y,Zt=J.x-it.x,R=J.y-it.y,y=pt*pt+$t*$t,z=pt*R-$t*Zt;if(Math.abs(z)>Number.EPSILON){const X=Math.sqrt(y),nt=Math.sqrt(Zt*Zt+R*R),Y=j.x-$t/X,zt=j.y+pt/X,ut=J.x-R/nt,Ut=J.y+Zt/nt,Nt=((ut-Y)*R-(Ut-zt)*Zt)/(pt*R-$t*Zt);K=Y+pt*Nt-it.x,dt=zt+$t*Nt-it.y;const at=K*K+dt*dt;if(at<=2)return new ft(K,dt);ot=Math.sqrt(at/2)}else{let X=!1;pt>Number.EPSILON?Zt>Number.EPSILON&&(X=!0):pt<-Number.EPSILON?Zt<-Number.EPSILON&&(X=!0):Math.sign($t)===Math.sign(R)&&(X=!0),X?(K=-$t,dt=pt,ot=Math.sqrt(y)):(K=pt,dt=$t,ot=Math.sqrt(y/2))}return new ft(K/ot,dt/ot)}const mt=[];for(let it=0,j=W.length,J=j-1,K=it+1;it<j;it++,J++,K++)J===j&&(J=0),K===j&&(K=0),mt[it]=q(W[it],W[J],W[K]);const Et=[];let Ct,Qt=mt.concat();for(let it=0,j=H;it<j;it++){const J=P[it];Ct=[];for(let K=0,dt=J.length,ot=dt-1,pt=K+1;K<dt;K++,ot++,pt++)ot===dt&&(ot=0),pt===dt&&(pt=0),Ct[K]=q(J[K],J[ot],J[pt]);Et.push(Ct),Qt=Qt.concat(Ct)}let le;if(m===0)le=gr.triangulateShape(W,P);else{const it=[],j=[];for(let J=0;J<m;J++){const K=J/m,dt=d*Math.cos(K*Math.PI/2),ot=x*Math.sin(K*Math.PI/2)+g;for(let pt=0,$t=W.length;pt<$t;pt++){const Zt=Z(W[pt],mt[pt],ot);kt(Zt.x,Zt.y,-dt),K===0&&it.push(Zt)}for(let pt=0,$t=H;pt<$t;pt++){const Zt=P[pt];Ct=Et[pt];const R=[];for(let y=0,z=Zt.length;y<z;y++){const X=Z(Zt[y],Ct[y],ot);kt(X.x,X.y,-dt),K===0&&R.push(X)}K===0&&j.push(R)}}le=gr.triangulateShape(it,j)}const ve=le.length,ue=x+g;for(let it=0;it<tt;it++){const j=f?Z(E[it],Qt[it],ue):E[it];v?(C.copy(T.normals[0]).multiplyScalar(j.x),w.copy(T.binormals[0]).multiplyScalar(j.y),A.copy(_[0]).add(C).add(w),kt(A.x,A.y,A.z)):kt(j.x,j.y,0)}for(let it=1;it<=h;it++)for(let j=0;j<tt;j++){const J=f?Z(E[j],Qt[j],ue):E[j];v?(C.copy(T.normals[it]).multiplyScalar(J.x),w.copy(T.binormals[it]).multiplyScalar(J.y),A.copy(_[it]).add(C).add(w),kt(A.x,A.y,A.z)):kt(J.x,J.y,u/h*it)}for(let it=m-1;it>=0;it--){const j=it/m,J=d*Math.cos(j*Math.PI/2),K=x*Math.sin(j*Math.PI/2)+g;for(let dt=0,ot=W.length;dt<ot;dt++){const pt=Z(W[dt],mt[dt],K);kt(pt.x,pt.y,u+J)}for(let dt=0,ot=P.length;dt<ot;dt++){const pt=P[dt];Ct=Et[dt];for(let $t=0,Zt=pt.length;$t<Zt;$t++){const R=Z(pt[$t],Ct[$t],K);v?kt(R.x,R.y+_[h-1].y,_[h-1].x+J):kt(R.x,R.y,u+J)}}}$(),st();function $(){const it=s.length/3;if(f){let j=0,J=tt*j;for(let K=0;K<ve;K++){const dt=le[K];It(dt[2]+J,dt[1]+J,dt[0]+J)}j=h+m*2,J=tt*j;for(let K=0;K<ve;K++){const dt=le[K];It(dt[0]+J,dt[1]+J,dt[2]+J)}}else{for(let j=0;j<ve;j++){const J=le[j];It(J[2],J[1],J[0])}for(let j=0;j<ve;j++){const J=le[j];It(J[0]+tt*h,J[1]+tt*h,J[2]+tt*h)}}i.addGroup(it,s.length/3-it,0)}function st(){const it=s.length/3;let j=0;Rt(W,j),j+=W.length;for(let J=0,K=P.length;J<K;J++){const dt=P[J];Rt(dt,j),j+=dt.length}i.addGroup(it,s.length/3-it,1)}function Rt(it,j){let J=it.length;for(;--J>=0;){const K=J;let dt=J-1;dt<0&&(dt=it.length-1);for(let ot=0,pt=h+m*2;ot<pt;ot++){const $t=tt*ot,Zt=tt*(ot+1),R=j+K+$t,y=j+dt+$t,z=j+dt+Zt,X=j+K+Zt;oe(R,y,z,X)}}}function kt(it,j,J){c.push(it),c.push(j),c.push(J)}function It(it,j,J){Re(it),Re(j),Re(J);const K=s.length/3,dt=M.generateTopUV(i,s,K-3,K-2,K-1);I(dt[0]),I(dt[1]),I(dt[2])}function oe(it,j,J,K){Re(it),Re(j),Re(K),Re(j),Re(J),Re(K);const dt=s.length/3,ot=M.generateSideWallUV(i,s,dt-6,dt-3,dt-2,dt-1);I(ot[0]),I(ot[1]),I(ot[3]),I(ot[1]),I(ot[2]),I(ot[3])}function Re(it){s.push(c[it*3+0]),s.push(c[it*3+1]),s.push(c[it*3+2])}function I(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return T1(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xa[s.type]().fromJSON(s)),new jh(i,t.options)}}const b1={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new ft(r,o),new ft(a,c),new ft(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],x=t[s*3+2],g=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ft(o,1-c),new ft(l,1-u),new ft(f,1-x),new ft(g,1-p)]:[new ft(a,1-c),new ft(h,1-u),new ft(d,1-x),new ft(m,1-p)]}};function T1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Zo extends fc{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zo(t.radius,t.detail)}}class ei extends Ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],x=[],g=[],m=[];for(let p=0;p<h;p++){const M=p*f-o;for(let _=0;_<l;_++){const v=_*u-r;x.push(v,-M,0),g.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const _=M+l*p,v=M+l*(p+1),T=M+1+l*(p+1),w=M+1+l*p;d.push(_,v,w),d.push(v,T,w)}this.setIndex(d),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(g,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.width,t.height,t.widthSegments,t.heightSegments)}}class Qh extends Ye{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new L,x=new ft;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){const p=r+m/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,h.push(x.x,x.y)}u+=f}for(let g=0;g<s;g++){const m=g*(i+1);for(let p=0;p<i;p++){const M=p+m,_=M,v=M+i+1,T=M+i+2,w=M+1;a.push(_,v,w),a.push(v,T,w)}}this.setIndex(a),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Xs extends Ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new L,f=new L,d=[],x=[],g=[],m=[];for(let p=0;p<=i;p++){const M=[],_=p/i;let v=0;p===0&&o===0?v=.5/e:p===i&&c===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const w=T/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+_*a),x.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(w+v,1-_),M.push(l++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){const _=h[p][M+1],v=h[p][M],T=h[p+1][M],w=h[p+1][M+1];(p!==0||o>0)&&d.push(_,v,w),(p!==i-1||c<Math.PI)&&d.push(v,T,w)}this.setIndex(d),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(g,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ls extends Ye{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new L,u=new L,f=new L;for(let d=0;d<=i;d++)for(let x=0;x<=s;x++){const g=x/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(x/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=s;x++){const g=(s+1)*d+x-1,m=(s+1)*(d-1)+x-1,p=(s+1)*(d-1)+x,M=(s+1)*d+x;o.push(g,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ls(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class tu extends Ye{constructor(t=new Wd(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,c=new L,l=new ft;let h=new L;const u=[],f=[],d=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(d,2));function g(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),M(),p()}function m(_){h=t.getPointAt(_/e,h);const v=o.normals[_],T=o.binormals[_];for(let w=0;w<=s;w++){const C=w/s*Math.PI*2,A=Math.sin(C),S=-Math.cos(C);c.x=S*v.x+A*T.x,c.y=S*v.y+A*T.y,c.z=S*v.z+A*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){const T=(s+1)*(_-1)+(v-1),w=(s+1)*_+(v-1),C=(s+1)*_+v,A=(s+1)*(_-1)+v;x.push(T,w,A),x.push(w,C,A)}}function M(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)l.x=_/e,l.y=v/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new tu(new Xa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ni extends Hr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ad,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jd extends ni{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class w1 extends Hr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=X0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class A1 extends Hr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ol={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class R1{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],x=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const C1=new R1;class eu{constructor(t){this.manager=t!==void 0?t:C1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}eu.DEFAULT_MATERIAL_NAME="__DEFAULT";const hr=new WeakMap;class P1 extends eu{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=ol.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=hr.get(o);u===void 0&&(u=[],hr.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=Co("img");function c(){h(),e&&e(this);const u=hr.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}hr.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),ol.remove(`image:${t}`);const f=hr.get(this)||[];for(let d=0;d<f.length;d++){const x=f[d];x.onError&&x.onError(u)}hr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ol.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class L1 extends eu{constructor(t){super(t)}load(t,e,i,s){const r=new sn,o=new P1(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class nu extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class iu extends nu{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const al=new ye,Af=new L,Rf=new L;class jd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yh,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Af.setFromMatrixPosition(t.matrixWorld),e.position.copy(Af),Rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rf),e.updateMatrixWorld(),al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(al,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(al)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Cf=new ye,to=new L,cl=new L;class D1 extends jd{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),to.setFromMatrixPosition(t.matrixWorld),i.position.copy(to),cl.copy(i.position),cl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(cl),i.updateMatrixWorld(),s.makeTranslation(-to.x,-to.y,-to.z),Cf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cf,i.coordinateSystem,i.reversedDepth)}}class I1 extends nu{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new D1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class su extends Fd{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class U1 extends jd{constructor(){super(new su(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Uo extends nu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new U1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class N1 extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Pf=new ye;class F1{constructor(t,e,i=0,s=1/0){this.ray=new Gh(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Wh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pf),this}intersectObject(t,e=!0,i=[]){return xh(t,this,i,e),i.sort(Lf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)xh(t[s],this,i,e);return i.sort(Lf),i}}function Lf(n,t){return n.distance-t.distance}function xh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)xh(r[o],t,e,!0)}}function Df(n,t,e,i){const s=O1(i);switch(e){case bd:return n*t;case Oh:return n*t/s.components*s.byteLength;case zh:return n*t/s.components*s.byteLength;case wd:return n*t*2/s.components*s.byteLength;case Bh:return n*t*2/s.components*s.byteLength;case Td:return n*t*3/s.components*s.byteLength;case jn:return n*t*4/s.components*s.byteLength;case kh:return n*t*4/s.components*s.byteLength;case Ia:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Na:case Fa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vl:case Wl:return Math.max(n,16)*Math.max(t,8)/4;case Hl:case Gl:return Math.max(n,8)*Math.max(t,8)/2;case Xl:case ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case th:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case eh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case nh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ih:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case sh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case rh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case oh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ah:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ch:case lh:case hh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case uh:case fh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case dh:case ph:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function O1(n){switch(n){case pi:case Md:return{byteLength:1,components:1};case bo:case yd:case Xo:return{byteLength:2,components:1};case Nh:case Fh:return{byteLength:2,components:4};case Os:case Uh:case fi:return{byteLength:4,components:1};case Sd:case Ed:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ih}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ih);function Qd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function z1(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<u.length;d++){const x=u[f],g=u[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,x=u.length;d<x;d++){const g=u[d];n.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var B1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k1=`#ifdef USE_ALPHAHASH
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
#endif`,H1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X1=`#ifdef USE_AOMAP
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
#endif`,q1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y1=`#ifdef USE_BATCHING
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
#endif`,Z1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j1=`#ifdef USE_IRIDESCENCE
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
#endif`,Q1=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cg=`#define PI 3.141592653589793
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
} // validated`,lg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hg=`vec3 transformedNormal = objectNormal;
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
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_g=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wg=`#ifdef USE_GRADIENTMAP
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
}`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pg=`uniform bool receiveShadow;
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
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fg=`PhysicalMaterial material;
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
#endif`,Og=`struct PhysicalMaterial {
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
}`,zg=`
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zg=`#if defined( USE_POINTS_UV )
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
#endif`,$g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t_=`#ifdef USE_MORPHTARGETS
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
#endif`,e_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a_=`#ifdef USE_NORMALMAP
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
#endif`,c_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,__=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E_=`float getShadowMask() {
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
}`,b_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T_=`#ifdef USE_SKINNING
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
#endif`,w_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,R_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B_=`uniform sampler2D t2D;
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`#include <common>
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
}`,X_=`#if DEPTH_PACKING == 3200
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
}`,q_=`#define DISTANCE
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
}`,Y_=`#define DISTANCE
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`uniform float scale;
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
}`,J_=`uniform vec3 diffuse;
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
}`,j_=`#include <common>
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
}`,Q_=`uniform vec3 diffuse;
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
}`,tx=`#define LAMBERT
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
}`,ex=`#define LAMBERT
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
}`,nx=`#define MATCAP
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
}`,ix=`#define MATCAP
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
}`,sx=`#define NORMAL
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
}`,rx=`#define NORMAL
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
}`,ox=`#define PHONG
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
}`,ax=`#define PHONG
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
}`,cx=`#define STANDARD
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
}`,lx=`#define STANDARD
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
}`,hx=`#define TOON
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
}`,ux=`#define TOON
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
}`,fx=`uniform float size;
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
}`,dx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 color;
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
}`,gx=`uniform float rotation;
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
}`,_x=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:B1,alphahash_pars_fragment:k1,alphamap_fragment:H1,alphamap_pars_fragment:V1,alphatest_fragment:G1,alphatest_pars_fragment:W1,aomap_fragment:X1,aomap_pars_fragment:q1,batching_pars_vertex:Y1,batching_vertex:Z1,begin_vertex:$1,beginnormal_vertex:K1,bsdfs:J1,iridescence_fragment:j1,bumpmap_pars_fragment:Q1,clipping_planes_fragment:tg,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:ng,clipping_planes_vertex:ig,color_fragment:sg,color_pars_fragment:rg,color_pars_vertex:og,color_vertex:ag,common:cg,cube_uv_reflection_fragment:lg,defaultnormal_vertex:hg,displacementmap_pars_vertex:ug,displacementmap_vertex:fg,emissivemap_fragment:dg,emissivemap_pars_fragment:pg,colorspace_fragment:mg,colorspace_pars_fragment:gg,envmap_fragment:_g,envmap_common_pars_fragment:xg,envmap_pars_fragment:vg,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Lg,envmap_vertex:yg,fog_vertex:Sg,fog_pars_vertex:Eg,fog_fragment:bg,fog_pars_fragment:Tg,gradientmap_pars_fragment:wg,lightmap_pars_fragment:Ag,lights_lambert_fragment:Rg,lights_lambert_pars_fragment:Cg,lights_pars_begin:Pg,lights_toon_fragment:Dg,lights_toon_pars_fragment:Ig,lights_phong_fragment:Ug,lights_phong_pars_fragment:Ng,lights_physical_fragment:Fg,lights_physical_pars_fragment:Og,lights_fragment_begin:zg,lights_fragment_maps:Bg,lights_fragment_end:kg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:Vg,logdepthbuf_pars_vertex:Gg,logdepthbuf_vertex:Wg,map_fragment:Xg,map_pars_fragment:qg,map_particle_fragment:Yg,map_particle_pars_fragment:Zg,metalnessmap_fragment:$g,metalnessmap_pars_fragment:Kg,morphinstance_vertex:Jg,morphcolor_vertex:jg,morphnormal_vertex:Qg,morphtarget_pars_vertex:t_,morphtarget_vertex:e_,normal_fragment_begin:n_,normal_fragment_maps:i_,normal_pars_fragment:s_,normal_pars_vertex:r_,normal_vertex:o_,normalmap_pars_fragment:a_,clearcoat_normal_fragment_begin:c_,clearcoat_normal_fragment_maps:l_,clearcoat_pars_fragment:h_,iridescence_pars_fragment:u_,opaque_fragment:f_,packing:d_,premultiplied_alpha_fragment:p_,project_vertex:m_,dithering_fragment:g_,dithering_pars_fragment:__,roughnessmap_fragment:x_,roughnessmap_pars_fragment:v_,shadowmap_pars_fragment:M_,shadowmap_pars_vertex:y_,shadowmap_vertex:S_,shadowmask_pars_fragment:E_,skinbase_vertex:b_,skinning_pars_vertex:T_,skinning_vertex:w_,skinnormal_vertex:A_,specularmap_fragment:R_,specularmap_pars_fragment:C_,tonemapping_fragment:P_,tonemapping_pars_fragment:L_,transmission_fragment:D_,transmission_pars_fragment:I_,uv_pars_fragment:U_,uv_pars_vertex:N_,uv_vertex:F_,worldpos_vertex:O_,background_vert:z_,background_frag:B_,backgroundCube_vert:k_,backgroundCube_frag:H_,cube_vert:V_,cube_frag:G_,depth_vert:W_,depth_frag:X_,distanceRGBA_vert:q_,distanceRGBA_frag:Y_,equirect_vert:Z_,equirect_frag:$_,linedashed_vert:K_,linedashed_frag:J_,meshbasic_vert:j_,meshbasic_frag:Q_,meshlambert_vert:tx,meshlambert_frag:ex,meshmatcap_vert:nx,meshmatcap_frag:ix,meshnormal_vert:sx,meshnormal_frag:rx,meshphong_vert:ox,meshphong_frag:ax,meshphysical_vert:cx,meshphysical_frag:lx,meshtoon_vert:hx,meshtoon_frag:ux,points_vert:fx,points_frag:dx,shadow_vert:px,shadow_frag:mx,sprite_vert:gx,sprite_frag:_x},_t={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},ci={basic:{uniforms:dn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:dn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new te(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:dn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:dn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:dn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new te(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:dn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:dn([_t.points,_t.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:dn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:dn([_t.common,_t.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:dn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:dn([_t.sprite,_t.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:dn([_t.common,_t.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:dn([_t.lights,_t.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};ci.physical={uniforms:dn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Ta={r:0,b:0,g:0},Ms=new mi,xx=new ye;function vx(n,t,e,i,s,r,o){const a=new te(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function x(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function g(_){let v=!1;const T=x(_);T===null?p(a,c):T&&T.isColor&&(p(T,1),v=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,v){const T=x(v);T&&(T.isCubeTexture||T.mapping===uc)?(h===void 0&&(h=new Me(new Ws(1,1,1),new Fi({name:"BackgroundCubeMaterial",uniforms:Lr(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ms.copy(v.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xx.makeRotationFromEuler(Ms)),h.material.toneMapped=pe.getTransfer(T.colorSpace)!==Ee,(u!==T||f!==T.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Me(new ei(2,2),new Fi({name:"BackgroundMaterial",uniforms:Lr(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=pe.getTransfer(T.colorSpace)!==Ee,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,v){_.getRGB(Ta,Nd(n)),i.buffers.color.setClear(Ta.r,Ta.g,Ta.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:g,addToRenderList:m,dispose:M}}function Mx(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(E,P,N,k,H){let W=!1;const Z=u(k,N,P);r!==Z&&(r=Z,l(r.object)),W=d(E,k,N,H),W&&x(E,k,N,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(E,P,N,k),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function u(E,P,N){const k=N.wireframe===!0;let H=i[E.id];H===void 0&&(H={},i[E.id]=H);let W=H[P.id];W===void 0&&(W={},H[P.id]=W);let Z=W[k];return Z===void 0&&(Z=f(c()),W[k]=Z),Z}function f(E){const P=[],N=[],k=[];for(let H=0;H<e;H++)P[H]=0,N[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:k,object:E,attributes:{},index:null}}function d(E,P,N,k){const H=r.attributes,W=P.attributes;let Z=0;const tt=N.getAttributes();for(const q in tt)if(tt[q].location>=0){const Et=H[q];let Ct=W[q];if(Ct===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(Ct=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(Ct=E.instanceColor)),Et===void 0||Et.attribute!==Ct||Ct&&Et.data!==Ct.data)return!0;Z++}return r.attributesNum!==Z||r.index!==k}function x(E,P,N,k){const H={},W=P.attributes;let Z=0;const tt=N.getAttributes();for(const q in tt)if(tt[q].location>=0){let Et=W[q];Et===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(Et=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(Et=E.instanceColor));const Ct={};Ct.attribute=Et,Et&&Et.data&&(Ct.data=Et.data),H[q]=Ct,Z++}r.attributes=H,r.attributesNum=Z,r.index=k}function g(){const E=r.newAttributes;for(let P=0,N=E.length;P<N;P++)E[P]=0}function m(E){p(E,0)}function p(E,P){const N=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;N[E]=1,k[E]===0&&(n.enableVertexAttribArray(E),k[E]=1),H[E]!==P&&(n.vertexAttribDivisor(E,P),H[E]=P)}function M(){const E=r.newAttributes,P=r.enabledAttributes;for(let N=0,k=P.length;N<k;N++)P[N]!==E[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function _(E,P,N,k,H,W,Z){Z===!0?n.vertexAttribIPointer(E,P,N,H,W):n.vertexAttribPointer(E,P,N,k,H,W)}function v(E,P,N,k){g();const H=k.attributes,W=N.getAttributes(),Z=P.defaultAttributeValues;for(const tt in W){const q=W[tt];if(q.location>=0){let mt=H[tt];if(mt===void 0&&(tt==="instanceMatrix"&&E.instanceMatrix&&(mt=E.instanceMatrix),tt==="instanceColor"&&E.instanceColor&&(mt=E.instanceColor)),mt!==void 0){const Et=mt.normalized,Ct=mt.itemSize,Qt=t.get(mt);if(Qt===void 0)continue;const le=Qt.buffer,ve=Qt.type,ue=Qt.bytesPerElement,$=ve===n.INT||ve===n.UNSIGNED_INT||mt.gpuType===Uh;if(mt.isInterleavedBufferAttribute){const st=mt.data,Rt=st.stride,kt=mt.offset;if(st.isInstancedInterleavedBuffer){for(let It=0;It<q.locationSize;It++)p(q.location+It,st.meshPerAttribute);E.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let It=0;It<q.locationSize;It++)m(q.location+It);n.bindBuffer(n.ARRAY_BUFFER,le);for(let It=0;It<q.locationSize;It++)_(q.location+It,Ct/q.locationSize,ve,Et,Rt*ue,(kt+Ct/q.locationSize*It)*ue,$)}else{if(mt.isInstancedBufferAttribute){for(let st=0;st<q.locationSize;st++)p(q.location+st,mt.meshPerAttribute);E.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let st=0;st<q.locationSize;st++)m(q.location+st);n.bindBuffer(n.ARRAY_BUFFER,le);for(let st=0;st<q.locationSize;st++)_(q.location+st,Ct/q.locationSize,ve,Et,Ct*ue,Ct/q.locationSize*st*ue,$)}}else if(Z!==void 0){const Et=Z[tt];if(Et!==void 0)switch(Et.length){case 2:n.vertexAttrib2fv(q.location,Et);break;case 3:n.vertexAttrib3fv(q.location,Et);break;case 4:n.vertexAttrib4fv(q.location,Et);break;default:n.vertexAttrib1fv(q.location,Et)}}}}M()}function T(){A();for(const E in i){const P=i[E];for(const N in P){const k=P[N];for(const H in k)h(k[H].object),delete k[H];delete P[N]}delete i[E]}}function w(E){if(i[E.id]===void 0)return;const P=i[E.id];for(const N in P){const k=P[N];for(const H in k)h(k[H].object),delete k[H];delete P[N]}delete i[E.id]}function C(E){for(const P in i){const N=i[P];if(N[E.id]===void 0)continue;const k=N[E.id];for(const H in k)h(k[H].object),delete k[H];delete N[E.id]}}function A(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function yx(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let x=0;x<u;x++)d+=h[x];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],h[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*f[g];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Sx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==jn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const A=C===Xo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==pi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==fi&&!A)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:T,maxSamples:w}}function Ex(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Ss,a=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{const M=r?0:i,_=M*4;let v=p.clippingState||null;c.value=v,v=h(x,f,_,d);for(let T=0;T!==_;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,x){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=c.value,x!==!0||m===null){const p=d+g*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==g;++_,v+=4)o.copy(u[_]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function bx(n){let t=new WeakMap;function e(o,a){return a===Ol?o.mapping=Rr:a===zl&&(o.mapping=Cr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ol||a===zl)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Hm(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const _r=4,If=[.125,.215,.35,.446,.526,.582],Ts=20,ll=new su,Uf=new te;let hl=null,ul=0,fl=0,dl=!1;const Es=(1+Math.sqrt(5))/2,ur=1/Es,Nf=[new L(-Es,ur,0),new L(Es,ur,0),new L(-ur,0,Es),new L(ur,0,Es),new L(0,Es,-ur),new L(0,Es,ur),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Tx=new L;class Ff{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=Tx}=r;hl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hl,ul,fl),this._renderer.xr.enabled=dl,t.scissorTest=!1,wa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rr||t.mapping===Cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:Xo,format:jn,colorSpace:Pr,depthBuffer:!1},s=Of(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Of(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wx(r)),this._blurMaterial=Ax(r,t,e)}return s}_compileMaterial(t){const e=new Me(this._lodPlanes[0],t);this._renderer.compile(e,ll)}_sceneToCubeUV(t,e,i,s,r){const c=new vn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Uf),u.toneMapping=ji,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const g=new bn({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),m=new Me(new Ws,g);let p=!1;const M=t.background;M?M.isColor&&(g.color.copy(M),t.background=null,p=!0):(g.color.copy(Uf),p=!0);for(let _=0;_<6;_++){const v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));const T=this._cubeSize;wa(s,v*T,_>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Rr||t.mapping===Cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;wa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ll)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Nf[(s-r-1)%Nf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Me(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ts-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):Ts;m>Ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ts}`);const p=[];let M=0;for(let C=0;C<Ts;++C){const A=C/g,S=Math.exp(-A*A/2);p.push(S),C===0?M+=S:C<m&&(M+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=x,f.mipInt.value=_-i;const v=this._sizeLods[s],T=3*v*(s>_-_r?s-_+_r:0),w=4*(this._cubeSize-v);wa(e,T,w,3*v,2*v),c.setRenderTarget(e),c.render(u,ll)}}function wx(n){const t=[],e=[],i=[];let s=n;const r=n-_r+1+If.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-_r?c=If[o-n+_r-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,x=6,g=3,m=2,p=1,M=new Float32Array(g*x*d),_=new Float32Array(m*x*d),v=new Float32Array(p*x*d);for(let w=0;w<d;w++){const C=w%3*2/3-1,A=w>2?0:-1,S=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];M.set(S,g*x*w),_.set(f,m*x*w);const E=[w,w,w,w,w,w];v.set(E,p*x*w)}const T=new Ye;T.setAttribute("position",new En(M,g)),T.setAttribute("uv",new En(_,m)),T.setAttribute("faceIndex",new En(v,p)),t.push(T),s>_r&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Of(n,t,e){const i=new zs(n,t,e);return i.texture.mapping=uc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Ax(n,t,e){const i=new Float32Array(Ts),s=new L(0,1,0);return new Fi({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ru(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function zf(){return new Fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ru(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Bf(){return new Fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function ru(){return`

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
	`}function Rx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ol||c===zl,h=c===Rr||c===Cr;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ff(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Ff(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Cx(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Po("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Px(n,t,e,i){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,x=u.attributes.position;let g=0;if(d!==null){const M=d.array;g=d.version;for(let _=0,v=M.length;_<v;_+=3){const T=M[_+0],w=M[_+1],C=M[_+2];f.push(T,w,w,C,C,T)}}else if(x!==void 0){const M=x.array;g=x.version;for(let _=0,v=M.length/3-1;_<v;_+=3){const T=_+0,w=_+1,C=_+2;f.push(T,w,w,C,C,T)}}else return;const m=new(Pd(f)?Ud:Id)(f,1);m.version=g;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Lx(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,x){x!==0&&(n.drawElementsInstanced(i,d,r,f*o,x),e.update(d,i,x))}function h(f,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];e.update(m,i,1)}function u(f,d,x,g){if(x===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,g,0,x);let p=0;for(let M=0;M<x;M++)p+=d[M]*g[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Dx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ix(n,t,e){const i=new WeakMap,s=new Te;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let E=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",E)};var d=E;f!==void 0&&f.texture.dispose();const x=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let v=0;x===!0&&(v=1),g===!0&&(v=2),m===!0&&(v=3);let T=a.attributes.position.count*v,w=1;T>t.maxTextureSize&&(w=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const C=new Float32Array(T*w*4*u),A=new Ld(C,T,w,u);A.type=fi,A.needsUpdate=!0;const S=v*4;for(let P=0;P<u;P++){const N=p[P],k=M[P],H=_[P],W=T*w*4*P;for(let Z=0;Z<N.count;Z++){const tt=Z*S;x===!0&&(s.fromBufferAttribute(N,Z),C[W+tt+0]=s.x,C[W+tt+1]=s.y,C[W+tt+2]=s.z,C[W+tt+3]=0),g===!0&&(s.fromBufferAttribute(k,Z),C[W+tt+4]=s.x,C[W+tt+5]=s.y,C[W+tt+6]=s.z,C[W+tt+7]=0),m===!0&&(s.fromBufferAttribute(H,Z),C[W+tt+8]=s.x,C[W+tt+9]=s.y,C[W+tt+10]=s.z,C[W+tt+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new ft(T,w)},i.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let x=0;for(let m=0;m<l.length;m++)x+=l[m];const g=a.morphTargetsRelative?1:1-x;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ux(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const tp=new sn,kf=new Bd(1,1),ep=new Ld,np=new bm,ip=new Od,Hf=[],Vf=[],Gf=new Float32Array(16),Wf=new Float32Array(9),Xf=new Float32Array(4);function Vr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Hf[s];if(r===void 0&&(r=new Float32Array(s),Hf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Xe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function pc(n,t){let e=Vf[t];e===void 0&&(e=new Int32Array(t),Vf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Nx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Fx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2fv(this.addr,t),qe(e,t)}}function Ox(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;n.uniform3fv(this.addr,t),qe(e,t)}}function zx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4fv(this.addr,t),qe(e,t)}}function Bx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Xf.set(i),n.uniformMatrix2fv(this.addr,!1,Xf),qe(e,i)}}function kx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Wf.set(i),n.uniformMatrix3fv(this.addr,!1,Wf),qe(e,i)}}function Hx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Gf.set(i),n.uniformMatrix4fv(this.addr,!1,Gf),qe(e,i)}}function Vx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Gx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2iv(this.addr,t),qe(e,t)}}function Wx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3iv(this.addr,t),qe(e,t)}}function Xx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4iv(this.addr,t),qe(e,t)}}function qx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Yx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2uiv(this.addr,t),qe(e,t)}}function Zx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3uiv(this.addr,t),qe(e,t)}}function $x(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4uiv(this.addr,t),qe(e,t)}}function Kx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(kf.compareFunction=Rd,r=kf):r=tp,e.setTexture2D(t||r,s)}function Jx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||np,s)}function jx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ip,s)}function Qx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ep,s)}function tv(n){switch(n){case 5126:return Nx;case 35664:return Fx;case 35665:return Ox;case 35666:return zx;case 35674:return Bx;case 35675:return kx;case 35676:return Hx;case 5124:case 35670:return Vx;case 35667:case 35671:return Gx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return qx;case 36294:return Yx;case 36295:return Zx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return Qx}}function ev(n,t){n.uniform1fv(this.addr,t)}function nv(n,t){const e=Vr(t,this.size,2);n.uniform2fv(this.addr,e)}function iv(n,t){const e=Vr(t,this.size,3);n.uniform3fv(this.addr,e)}function sv(n,t){const e=Vr(t,this.size,4);n.uniform4fv(this.addr,e)}function rv(n,t){const e=Vr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ov(n,t){const e=Vr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function av(n,t){const e=Vr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function cv(n,t){n.uniform1iv(this.addr,t)}function lv(n,t){n.uniform2iv(this.addr,t)}function hv(n,t){n.uniform3iv(this.addr,t)}function uv(n,t){n.uniform4iv(this.addr,t)}function fv(n,t){n.uniform1uiv(this.addr,t)}function dv(n,t){n.uniform2uiv(this.addr,t)}function pv(n,t){n.uniform3uiv(this.addr,t)}function mv(n,t){n.uniform4uiv(this.addr,t)}function gv(n,t,e){const i=this.cache,s=t.length,r=pc(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||tp,r[o])}function _v(n,t,e){const i=this.cache,s=t.length,r=pc(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||np,r[o])}function xv(n,t,e){const i=this.cache,s=t.length,r=pc(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ip,r[o])}function vv(n,t,e){const i=this.cache,s=t.length,r=pc(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ep,r[o])}function Mv(n){switch(n){case 5126:return ev;case 35664:return nv;case 35665:return iv;case 35666:return sv;case 35674:return rv;case 35675:return ov;case 35676:return av;case 5124:case 35670:return cv;case 35667:case 35671:return lv;case 35668:case 35672:return hv;case 35669:case 35673:return uv;case 5125:return fv;case 36294:return dv;case 36295:return pv;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return xv;case 36289:case 36303:case 36311:case 36292:return vv}}class yv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=tv(e.type)}}class Sv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mv(e.type)}}class Ev{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const pl=/(\w+)(\])?(\[|\.)?/g;function qf(n,t){n.seq.push(t),n.map[t.id]=t}function bv(n,t,e){const i=n.name,s=i.length;for(pl.lastIndex=0;;){const r=pl.exec(i),o=pl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){qf(e,l===void 0?new yv(a,n,t):new Sv(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Ev(a),qf(e,u)),e=u}}}class Oa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);bv(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Yf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Tv=37297;let wv=0;function Av(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Zf=new ne;function Rv(n){pe._getMatrix(Zf,pe.workingColorSpace,n);const t=`mat3( ${Zf.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(n)){case Ga:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function $f(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Av(n.getShaderSource(t),a)}else return r}function Cv(n,t){const e=Rv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Pv(n,t){let e;switch(t){case O0:e="Linear";break;case z0:e="Reinhard";break;case B0:e="Cineon";break;case k0:e="ACESFilmic";break;case V0:e="AgX";break;case G0:e="Neutral";break;case H0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Aa=new L;function Lv(){pe.getLuminanceCoefficients(Aa);const n=Aa.x.toFixed(4),t=Aa.y.toFixed(4),e=Aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function Iv(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Uv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ao(n){return n!==""}function Kf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(n){return n.replace(Nv,Ov)}const Fv=new Map;function Ov(n,t){let e=ie[t];if(e===void 0){const i=Fv.get(t);if(i!==void 0)e=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return vh(e)}const zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jf(n){return n.replace(zv,Bv)}function Bv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function kv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===_d?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===g0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function Hv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Rr:case Cr:t="ENVMAP_TYPE_CUBE";break;case uc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Cr&&(t="ENVMAP_MODE_REFRACTION"),t}function Gv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case xd:t="ENVMAP_BLENDING_MULTIPLY";break;case N0:t="ENVMAP_BLENDING_MIX";break;case F0:t="ENVMAP_BLENDING_ADD";break}return t}function Wv(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Xv(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=kv(e),l=Hv(e),h=Vv(e),u=Gv(e),f=Wv(e),d=Dv(e),x=Iv(r),g=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ao).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ao).join(`
`),p.length>0&&(p+=`
`)):(m=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),p=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ji?"#define TONE_MAPPING":"",e.toneMapping!==ji?ie.tonemapping_pars_fragment:"",e.toneMapping!==ji?Pv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Cv("linearToOutputTexel",e.outputColorSpace),Lv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ao).join(`
`)),o=vh(o),o=Kf(o,e),o=Jf(o,e),a=vh(a),a=Kf(a,e),a=Jf(a,e),o=jf(o),a=jf(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=M+m+o,v=M+p+a,T=Yf(s,s.VERTEX_SHADER,_),w=Yf(s,s.FRAGMENT_SHADER,v);s.attachShader(g,T),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(P){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(T)||"",H=s.getShaderInfoLog(w)||"",W=N.trim(),Z=k.trim(),tt=H.trim();let q=!0,mt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,T,w);else{const Et=$f(s,T,"vertex"),Ct=$f(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+Et+`
`+Ct)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(Z===""||tt==="")&&(mt=!1);mt&&(P.diagnostics={runnable:q,programLog:W,vertexShader:{log:Z,prefix:m},fragmentShader:{log:tt,prefix:p}})}s.deleteShader(T),s.deleteShader(w),A=new Oa(s,g),S=Uv(s,g)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,Tv)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=w,this}let qv=0;class Yv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Zv(t),e.set(t,i)),i}}class Zv{constructor(t){this.id=qv++,this.code=t,this.usedTimes=0}}function $v(n,t,e,i,s,r,o){const a=new Wh,c=new Yv,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,E,P,N,k){const H=N.fog,W=k.geometry,Z=S.isMeshStandardMaterial?N.environment:null,tt=(S.isMeshStandardMaterial?e:t).get(S.envMap||Z),q=tt&&tt.mapping===uc?tt.image.height:null,mt=x[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const Et=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ct=Et!==void 0?Et.length:0;let Qt=0;W.morphAttributes.position!==void 0&&(Qt=1),W.morphAttributes.normal!==void 0&&(Qt=2),W.morphAttributes.color!==void 0&&(Qt=3);let le,ve,ue,$;if(mt){const ge=ci[mt];le=ge.vertexShader,ve=ge.fragmentShader}else le=S.vertexShader,ve=S.fragmentShader,c.update(S),ue=c.getVertexShaderID(S),$=c.getFragmentShaderID(S);const st=n.getRenderTarget(),Rt=n.state.buffers.depth.getReversed(),kt=k.isInstancedMesh===!0,It=k.isBatchedMesh===!0,oe=!!S.map,Re=!!S.matcap,I=!!tt,it=!!S.aoMap,j=!!S.lightMap,J=!!S.bumpMap,K=!!S.normalMap,dt=!!S.displacementMap,ot=!!S.emissiveMap,pt=!!S.metalnessMap,$t=!!S.roughnessMap,Zt=S.anisotropy>0,R=S.clearcoat>0,y=S.dispersion>0,z=S.iridescence>0,X=S.sheen>0,nt=S.transmission>0,Y=Zt&&!!S.anisotropyMap,zt=R&&!!S.clearcoatMap,ut=R&&!!S.clearcoatNormalMap,Ut=R&&!!S.clearcoatRoughnessMap,Nt=z&&!!S.iridescenceMap,at=z&&!!S.iridescenceThicknessMap,St=X&&!!S.sheenColorMap,Wt=X&&!!S.sheenRoughnessMap,Bt=!!S.specularMap,vt=!!S.specularColorMap,ee=!!S.specularIntensityMap,U=nt&&!!S.transmissionMap,ht=nt&&!!S.thicknessMap,gt=!!S.gradientMap,Pt=!!S.alphaMap,ct=S.alphaTest>0,Q=!!S.alphaHash,Ft=!!S.extensions;let Kt=ji;S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Kt=n.toneMapping);const Ce={shaderID:mt,shaderType:S.type,shaderName:S.name,vertexShader:le,fragmentShader:ve,defines:S.defines,customVertexShaderID:ue,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:It,batchingColor:It&&k._colorsTexture!==null,instancing:kt,instancingColor:kt&&k.instanceColor!==null,instancingMorph:kt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Pr,alphaToCoverage:!!S.alphaToCoverage,map:oe,matcap:Re,envMap:I,envMapMode:I&&tt.mapping,envMapCubeUVHeight:q,aoMap:it,lightMap:j,bumpMap:J,normalMap:K,displacementMap:f&&dt,emissiveMap:ot,normalMapObjectSpace:K&&S.normalMapType===Y0,normalMapTangentSpace:K&&S.normalMapType===Ad,metalnessMap:pt,roughnessMap:$t,anisotropy:Zt,anisotropyMap:Y,clearcoat:R,clearcoatMap:zt,clearcoatNormalMap:ut,clearcoatRoughnessMap:Ut,dispersion:y,iridescence:z,iridescenceMap:Nt,iridescenceThicknessMap:at,sheen:X,sheenColorMap:St,sheenRoughnessMap:Wt,specularMap:Bt,specularColorMap:vt,specularIntensityMap:ee,transmission:nt,transmissionMap:U,thicknessMap:ht,gradientMap:gt,opaque:S.transparent===!1&&S.blending===vr&&S.alphaToCoverage===!1,alphaMap:Pt,alphaTest:ct,alphaHash:Q,combine:S.combine,mapUv:oe&&g(S.map.channel),aoMapUv:it&&g(S.aoMap.channel),lightMapUv:j&&g(S.lightMap.channel),bumpMapUv:J&&g(S.bumpMap.channel),normalMapUv:K&&g(S.normalMap.channel),displacementMapUv:dt&&g(S.displacementMap.channel),emissiveMapUv:ot&&g(S.emissiveMap.channel),metalnessMapUv:pt&&g(S.metalnessMap.channel),roughnessMapUv:$t&&g(S.roughnessMap.channel),anisotropyMapUv:Y&&g(S.anisotropyMap.channel),clearcoatMapUv:zt&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:ut&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:at&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:St&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&g(S.sheenRoughnessMap.channel),specularMapUv:Bt&&g(S.specularMap.channel),specularColorMapUv:vt&&g(S.specularColorMap.channel),specularIntensityMapUv:ee&&g(S.specularIntensityMap.channel),transmissionMapUv:U&&g(S.transmissionMap.channel),thicknessMapUv:ht&&g(S.thicknessMap.channel),alphaMapUv:Pt&&g(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(K||Zt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!W.attributes.uv&&(oe||Pt),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Rt,skinning:k.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Qt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Kt,decodeVideoTexture:oe&&S.map.isVideoTexture===!0&&pe.getTransfer(S.map.colorSpace)===Ee,decodeVideoTextureEmissive:ot&&S.emissiveMap.isVideoTexture===!0&&pe.getTransfer(S.emissiveMap.colorSpace)===Ee,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===In,flipSided:S.side===Sn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ft&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&S.extensions.multiDraw===!0||It)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function p(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)E.push(P),E.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(M(E,S),_(E,S),E.push(n.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function M(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function _(S,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const E=x[S.type];let P;if(E){const N=ci[E];P=Om.clone(N.uniforms)}else P=S.uniforms;return P}function T(S,E){let P;for(let N=0,k=h.length;N<k;N++){const H=h[N];if(H.cacheKey===E){P=H,++P.usedTimes;break}}return P===void 0&&(P=new Xv(n,E,S,r),h.push(P)),P}function w(S){if(--S.usedTimes===0){const E=h.indexOf(S);h[E]=h[h.length-1],h.pop(),S.destroy()}}function C(S){c.remove(S)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:A}}function Kv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Jv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function td(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ed(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,x,g,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function a(u,f,d,x,g,m){const p=o(u,f,d,x,g,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,x,g,m){const p=o(u,f,d,x,g,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Jv),i.length>1&&i.sort(f||td),s.length>1&&s.sort(f||td)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function jv(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new ed,n.set(i,[o])):s>=r.length?(o=new ed,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Qv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new te};break;case"SpotLight":e={position:new L,direction:new L,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function t2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let e2=0;function n2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function i2(n){const t=new Qv,e=t2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);const s=new L,r=new ye,o=new ye;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,x=0,g=0,m=0,p=0,M=0,_=0,v=0,T=0,w=0,C=0;l.sort(n2);for(let S=0,E=l.length;S<E;S++){const P=l[S],N=P.color,k=P.intensity,H=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*k,u+=N.g*k,f+=N.b*k;else if(P.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(P.sh.coefficients[Z],k);C++}else if(P.isDirectionalLight){const Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const tt=P.shadow,q=e.get(P);q.shadowIntensity=tt.intensity,q.shadowBias=tt.bias,q.shadowNormalBias=tt.normalBias,q.shadowRadius=tt.radius,q.shadowMapSize=tt.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=W,i.directionalShadowMatrix[d]=P.shadow.matrix,M++}i.directional[d]=Z,d++}else if(P.isSpotLight){const Z=t.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(N).multiplyScalar(k),Z.distance=H,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,i.spot[g]=Z;const tt=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,tt.updateMatrices(P),P.castShadow&&w++),i.spotLightMatrix[g]=tt.matrix,P.castShadow){const q=e.get(P);q.shadowIntensity=tt.intensity,q.shadowBias=tt.bias,q.shadowNormalBias=tt.normalBias,q.shadowRadius=tt.radius,q.shadowMapSize=tt.mapSize,i.spotShadow[g]=q,i.spotShadowMap[g]=W,v++}g++}else if(P.isRectAreaLight){const Z=t.get(P);Z.color.copy(N).multiplyScalar(k),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=Z,m++}else if(P.isPointLight){const Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){const tt=P.shadow,q=e.get(P);q.shadowIntensity=tt.intensity,q.shadowBias=tt.bias,q.shadowNormalBias=tt.normalBias,q.shadowRadius=tt.radius,q.shadowMapSize=tt.mapSize,q.shadowCameraNear=tt.camera.near,q.shadowCameraFar=tt.camera.far,i.pointShadow[x]=q,i.pointShadowMap[x]=W,i.pointShadowMatrix[x]=P.shadow.matrix,_++}i.point[x]=Z,x++}else if(P.isHemisphereLight){const Z=t.get(P);Z.skyColor.copy(P.color).multiplyScalar(k),Z.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[p]=Z,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const A=i.hash;(A.directionalLength!==d||A.pointLength!==x||A.spotLength!==g||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==_||A.numSpotShadows!==v||A.numSpotMaps!==T||A.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=m,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,A.directionalLength=d,A.pointLength=x,A.spotLength=g,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=_,A.numSpotShadows=v,A.numSpotMaps=T,A.numLightProbes=C,i.version=e2++)}function c(l,h){let u=0,f=0,d=0,x=0,g=0;const m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const _=l[p];if(_.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){const v=i.rectArea[x];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const v=i.hemi[g];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:i}}function nd(n){const t=new i2(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function s2(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new nd(n),t.set(s,[a])):r>=o.length?(a=new nd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const r2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o2=`uniform sampler2D shadow_pass;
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
}`;function a2(n,t,e){let i=new Yh;const s=new ft,r=new ft,o=new Te,a=new w1({depthPacking:q0}),c=new A1,l={},h=e.maxTextureSize,u={[ns]:Sn,[Sn]:ns,[In]:In},f=new Fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:r2,fragmentShader:o2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const x=new Ye;x.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Me(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_d;let p=this.type;this.render=function(w,C,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=n.getRenderTarget(),E=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Ji),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=p!==wi&&this.type===wi,H=p===wi&&this.type!==wi;for(let W=0,Z=w.length;W<Z;W++){const tt=w[W],q=tt.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const mt=q.getFrameExtents();if(s.multiply(mt),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/mt.x),s.x=r.x*mt.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/mt.y),s.y=r.y*mt.y,q.mapSize.y=r.y)),q.map===null||k===!0||H===!0){const Ct=this.type!==wi?{minFilter:Fn,magFilter:Fn}:{};q.map!==null&&q.map.dispose(),q.map=new zs(s.x,s.y,Ct),q.map.texture.name=tt.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();const Et=q.getViewportCount();for(let Ct=0;Ct<Et;Ct++){const Qt=q.getViewport(Ct);o.set(r.x*Qt.x,r.y*Qt.y,r.x*Qt.z,r.y*Qt.w),N.viewport(o),q.updateMatrices(tt,Ct),i=q.getFrustum(),v(C,A,q.camera,tt,this.type)}q.isPointLightShadow!==!0&&this.type===wi&&M(q,A),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,E,P)};function M(w,C){const A=t.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new zs(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,A,f,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,A,d,g,null)}function _(w,C,A,S){let E=null;const P=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)E=P;else if(E=A.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const N=E.uuid,k=C.uuid;let H=l[N];H===void 0&&(H={},l[N]=H);let W=H[k];W===void 0&&(W=E.clone(),H[k]=W,C.addEventListener("dispose",T)),E=W}if(E.visible=C.visible,E.wireframe=C.wireframe,S===wi?E.side=C.shadowSide!==null?C.shadowSide:C.side:E.side=C.shadowSide!==null?C.shadowSide:u[C.side],E.alphaMap=C.alphaMap,E.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,E.map=C.map,E.clipShadows=C.clipShadows,E.clippingPlanes=C.clippingPlanes,E.clipIntersection=C.clipIntersection,E.displacementMap=C.displacementMap,E.displacementScale=C.displacementScale,E.displacementBias=C.displacementBias,E.wireframeLinewidth=C.wireframeLinewidth,E.linewidth=C.linewidth,A.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const N=n.properties.get(E);N.light=A}return E}function v(w,C,A,S,E){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===wi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);const k=t.update(w),H=w.material;if(Array.isArray(H)){const W=k.groups;for(let Z=0,tt=W.length;Z<tt;Z++){const q=W[Z],mt=H[q.materialIndex];if(mt&&mt.visible){const Et=_(w,mt,S,E);w.onBeforeShadow(n,w,C,A,k,Et,q),n.renderBufferDirect(A,null,k,Et,w,q),w.onAfterShadow(n,w,C,A,k,Et,q)}}}else if(H.visible){const W=_(w,H,S,E);w.onBeforeShadow(n,w,C,A,k,W,null),n.renderBufferDirect(A,null,k,W,w,null),w.onAfterShadow(n,w,C,A,k,W,null)}}const N=w.children;for(let k=0,H=N.length;k<H;k++)v(N[k],C,A,S,E)}function T(w){w.target.removeEventListener("dispose",T);for(const A in l){const S=l[A],E=w.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}const c2={[Pl]:Ll,[Dl]:Nl,[Il]:Fl,[Ar]:Ul,[Ll]:Pl,[Nl]:Dl,[Fl]:Il,[Ul]:Ar};function l2(n,t){function e(){let U=!1;const ht=new Te;let gt=null;const Pt=new Te(0,0,0,0);return{setMask:function(ct){gt!==ct&&!U&&(n.colorMask(ct,ct,ct,ct),gt=ct)},setLocked:function(ct){U=ct},setClear:function(ct,Q,Ft,Kt,Ce){Ce===!0&&(ct*=Kt,Q*=Kt,Ft*=Kt),ht.set(ct,Q,Ft,Kt),Pt.equals(ht)===!1&&(n.clearColor(ct,Q,Ft,Kt),Pt.copy(ht))},reset:function(){U=!1,gt=null,Pt.set(-1,0,0,0)}}}function i(){let U=!1,ht=!1,gt=null,Pt=null,ct=null;return{setReversed:function(Q){if(ht!==Q){const Ft=t.get("EXT_clip_control");Q?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),ht=Q;const Kt=ct;ct=null,this.setClear(Kt)}},getReversed:function(){return ht},setTest:function(Q){Q?st(n.DEPTH_TEST):Rt(n.DEPTH_TEST)},setMask:function(Q){gt!==Q&&!U&&(n.depthMask(Q),gt=Q)},setFunc:function(Q){if(ht&&(Q=c2[Q]),Pt!==Q){switch(Q){case Pl:n.depthFunc(n.NEVER);break;case Ll:n.depthFunc(n.ALWAYS);break;case Dl:n.depthFunc(n.LESS);break;case Ar:n.depthFunc(n.LEQUAL);break;case Il:n.depthFunc(n.EQUAL);break;case Ul:n.depthFunc(n.GEQUAL);break;case Nl:n.depthFunc(n.GREATER);break;case Fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pt=Q}},setLocked:function(Q){U=Q},setClear:function(Q){ct!==Q&&(ht&&(Q=1-Q),n.clearDepth(Q),ct=Q)},reset:function(){U=!1,gt=null,Pt=null,ct=null,ht=!1}}}function s(){let U=!1,ht=null,gt=null,Pt=null,ct=null,Q=null,Ft=null,Kt=null,Ce=null;return{setTest:function(ge){U||(ge?st(n.STENCIL_TEST):Rt(n.STENCIL_TEST))},setMask:function(ge){ht!==ge&&!U&&(n.stencilMask(ge),ht=ge)},setFunc:function(ge,Mi,si){(gt!==ge||Pt!==Mi||ct!==si)&&(n.stencilFunc(ge,Mi,si),gt=ge,Pt=Mi,ct=si)},setOp:function(ge,Mi,si){(Q!==ge||Ft!==Mi||Kt!==si)&&(n.stencilOp(ge,Mi,si),Q=ge,Ft=Mi,Kt=si)},setLocked:function(ge){U=ge},setClear:function(ge){Ce!==ge&&(n.clearStencil(ge),Ce=ge)},reset:function(){U=!1,ht=null,gt=null,Pt=null,ct=null,Q=null,Ft=null,Kt=null,Ce=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],x=null,g=!1,m=null,p=null,M=null,_=null,v=null,T=null,w=null,C=new te(0,0,0),A=0,S=!1,E=null,P=null,N=null,k=null,H=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,tt=0;const q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(q)[1]),Z=tt>=1):q.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Z=tt>=2);let mt=null,Et={};const Ct=n.getParameter(n.SCISSOR_BOX),Qt=n.getParameter(n.VIEWPORT),le=new Te().fromArray(Ct),ve=new Te().fromArray(Qt);function ue(U,ht,gt,Pt){const ct=new Uint8Array(4),Q=n.createTexture();n.bindTexture(U,Q),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<gt;Ft++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,Pt,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(ht+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return Q}const $={};$[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(n.DEPTH_TEST),o.setFunc(Ar),J(!1),K(qu),st(n.CULL_FACE),it(Ji);function st(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Rt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function kt(U,ht){return u[U]!==ht?(n.bindFramebuffer(U,ht),u[U]=ht,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ht),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ht),!0):!1}function It(U,ht){let gt=d,Pt=!1;if(U){gt=f.get(ht),gt===void 0&&(gt=[],f.set(ht,gt));const ct=U.textures;if(gt.length!==ct.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Ft=ct.length;Q<Ft;Q++)gt[Q]=n.COLOR_ATTACHMENT0+Q;gt.length=ct.length,Pt=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,Pt=!0);Pt&&n.drawBuffers(gt)}function oe(U){return x!==U?(n.useProgram(U),x=U,!0):!1}const Re={[bs]:n.FUNC_ADD,[x0]:n.FUNC_SUBTRACT,[v0]:n.FUNC_REVERSE_SUBTRACT};Re[M0]=n.MIN,Re[y0]=n.MAX;const I={[S0]:n.ZERO,[E0]:n.ONE,[b0]:n.SRC_COLOR,[Rl]:n.SRC_ALPHA,[P0]:n.SRC_ALPHA_SATURATE,[R0]:n.DST_COLOR,[w0]:n.DST_ALPHA,[T0]:n.ONE_MINUS_SRC_COLOR,[Cl]:n.ONE_MINUS_SRC_ALPHA,[C0]:n.ONE_MINUS_DST_COLOR,[A0]:n.ONE_MINUS_DST_ALPHA,[L0]:n.CONSTANT_COLOR,[D0]:n.ONE_MINUS_CONSTANT_COLOR,[I0]:n.CONSTANT_ALPHA,[U0]:n.ONE_MINUS_CONSTANT_ALPHA};function it(U,ht,gt,Pt,ct,Q,Ft,Kt,Ce,ge){if(U===Ji){g===!0&&(Rt(n.BLEND),g=!1);return}if(g===!1&&(st(n.BLEND),g=!0),U!==_0){if(U!==m||ge!==S){if((p!==bs||v!==bs)&&(n.blendEquation(n.FUNC_ADD),p=bs,v=bs),ge)switch(U){case vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Va:n.blendFunc(n.ONE,n.ONE);break;case Yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Va:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Yu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,_=null,T=null,w=null,C.set(0,0,0),A=0,m=U,S=ge}return}ct=ct||ht,Q=Q||gt,Ft=Ft||Pt,(ht!==p||ct!==v)&&(n.blendEquationSeparate(Re[ht],Re[ct]),p=ht,v=ct),(gt!==M||Pt!==_||Q!==T||Ft!==w)&&(n.blendFuncSeparate(I[gt],I[Pt],I[Q],I[Ft]),M=gt,_=Pt,T=Q,w=Ft),(Kt.equals(C)===!1||Ce!==A)&&(n.blendColor(Kt.r,Kt.g,Kt.b,Ce),C.copy(Kt),A=Ce),m=U,S=!1}function j(U,ht){U.side===In?Rt(n.CULL_FACE):st(n.CULL_FACE);let gt=U.side===Sn;ht&&(gt=!gt),J(gt),U.blending===vr&&U.transparent===!1?it(Ji):it(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const Pt=U.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ot(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):Rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function J(U){E!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),E=U)}function K(U){U!==p0?(st(n.CULL_FACE),U!==P&&(U===qu?n.cullFace(n.BACK):U===m0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Rt(n.CULL_FACE),P=U}function dt(U){U!==N&&(Z&&n.lineWidth(U),N=U)}function ot(U,ht,gt){U?(st(n.POLYGON_OFFSET_FILL),(k!==ht||H!==gt)&&(n.polygonOffset(ht,gt),k=ht,H=gt)):Rt(n.POLYGON_OFFSET_FILL)}function pt(U){U?st(n.SCISSOR_TEST):Rt(n.SCISSOR_TEST)}function $t(U){U===void 0&&(U=n.TEXTURE0+W-1),mt!==U&&(n.activeTexture(U),mt=U)}function Zt(U,ht,gt){gt===void 0&&(mt===null?gt=n.TEXTURE0+W-1:gt=mt);let Pt=Et[gt];Pt===void 0&&(Pt={type:void 0,texture:void 0},Et[gt]=Pt),(Pt.type!==U||Pt.texture!==ht)&&(mt!==gt&&(n.activeTexture(gt),mt=gt),n.bindTexture(U,ht||$[U]),Pt.type=U,Pt.texture=ht)}function R(){const U=Et[mt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(U){le.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),le.copy(U))}function Wt(U){ve.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ve.copy(U))}function Bt(U,ht){let gt=l.get(ht);gt===void 0&&(gt=new WeakMap,l.set(ht,gt));let Pt=gt.get(U);Pt===void 0&&(Pt=n.getUniformBlockIndex(ht,U.name),gt.set(U,Pt))}function vt(U,ht){const Pt=l.get(ht).get(U);c.get(ht)!==Pt&&(n.uniformBlockBinding(ht,Pt,U.__bindingPointIndex),c.set(ht,Pt))}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},mt=null,Et={},u={},f=new WeakMap,d=[],x=null,g=!1,m=null,p=null,M=null,_=null,v=null,T=null,w=null,C=new te(0,0,0),A=0,S=!1,E=null,P=null,N=null,k=null,H=null,le.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Rt,bindFramebuffer:kt,drawBuffers:It,useProgram:oe,setBlending:it,setMaterial:j,setFlipSided:J,setCullFace:K,setLineWidth:dt,setPolygonOffset:ot,setScissorTest:pt,activeTexture:$t,bindTexture:Zt,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:z,texImage2D:Nt,texImage3D:at,updateUBOMapping:Bt,uniformBlockBinding:vt,texStorage2D:ut,texStorage3D:Ut,texSubImage2D:X,texSubImage3D:nt,compressedTexSubImage2D:Y,compressedTexSubImage3D:zt,scissor:St,viewport:Wt,reset:ee}}function h2(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,y){return d?new OffscreenCanvas(R,y):Co("canvas")}function g(R,y,z){let X=1;const nt=Zt(R);if((nt.width>z||nt.height>z)&&(X=z/Math.max(nt.width,nt.height)),X<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Y=Math.floor(X*nt.width),zt=Math.floor(X*nt.height);u===void 0&&(u=x(Y,zt));const ut=y?x(Y,zt):u;return ut.width=Y,ut.height=zt,ut.getContext("2d").drawImage(R,0,0,Y,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Y+"x"+zt+")."),ut}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(R,y,z,X,nt=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=y;if(y===n.RED&&(z===n.FLOAT&&(Y=n.R32F),z===n.HALF_FLOAT&&(Y=n.R16F),z===n.UNSIGNED_BYTE&&(Y=n.R8)),y===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.R8UI),z===n.UNSIGNED_SHORT&&(Y=n.R16UI),z===n.UNSIGNED_INT&&(Y=n.R32UI),z===n.BYTE&&(Y=n.R8I),z===n.SHORT&&(Y=n.R16I),z===n.INT&&(Y=n.R32I)),y===n.RG&&(z===n.FLOAT&&(Y=n.RG32F),z===n.HALF_FLOAT&&(Y=n.RG16F),z===n.UNSIGNED_BYTE&&(Y=n.RG8)),y===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RG8UI),z===n.UNSIGNED_SHORT&&(Y=n.RG16UI),z===n.UNSIGNED_INT&&(Y=n.RG32UI),z===n.BYTE&&(Y=n.RG8I),z===n.SHORT&&(Y=n.RG16I),z===n.INT&&(Y=n.RG32I)),y===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),z===n.UNSIGNED_INT&&(Y=n.RGB32UI),z===n.BYTE&&(Y=n.RGB8I),z===n.SHORT&&(Y=n.RGB16I),z===n.INT&&(Y=n.RGB32I)),y===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),z===n.UNSIGNED_INT&&(Y=n.RGBA32UI),z===n.BYTE&&(Y=n.RGBA8I),z===n.SHORT&&(Y=n.RGBA16I),z===n.INT&&(Y=n.RGBA32I)),y===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),y===n.RGBA){const zt=nt?Ga:pe.getTransfer(X);z===n.FLOAT&&(Y=n.RGBA32F),z===n.HALF_FLOAT&&(Y=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Y=zt===Ee?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(R,y){let z;return R?y===null||y===Os||y===To?z=n.DEPTH24_STENCIL8:y===fi?z=n.DEPTH32F_STENCIL8:y===bo&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Os||y===To?z=n.DEPTH_COMPONENT24:y===fi?z=n.DEPTH_COMPONENT32F:y===bo&&(z=n.DEPTH_COMPONENT16),z}function T(R,y){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Fn&&R.minFilter!==ui?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function w(R){const y=R.target;y.removeEventListener("dispose",w),A(y),y.isVideoTexture&&h.delete(y)}function C(R){const y=R.target;y.removeEventListener("dispose",C),E(y)}function A(R){const y=i.get(R);if(y.__webglInit===void 0)return;const z=R.source,X=f.get(z);if(X){const nt=X[y.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(R),Object.keys(X).length===0&&f.delete(z)}i.remove(R)}function S(R){const y=i.get(R);n.deleteTexture(y.__webglTexture);const z=R.source,X=f.get(z);delete X[y.__cacheKey],o.memory.textures--}function E(R){const y=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(y.__webglFramebuffer[X]))for(let nt=0;nt<y.__webglFramebuffer[X].length;nt++)n.deleteFramebuffer(y.__webglFramebuffer[X][nt]);else n.deleteFramebuffer(y.__webglFramebuffer[X]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[X])}else{if(Array.isArray(y.__webglFramebuffer))for(let X=0;X<y.__webglFramebuffer.length;X++)n.deleteFramebuffer(y.__webglFramebuffer[X]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let X=0;X<y.__webglColorRenderbuffer.length;X++)y.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[X]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const z=R.textures;for(let X=0,nt=z.length;X<nt;X++){const Y=i.get(z[X]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(z[X])}i.remove(R)}let P=0;function N(){P=0}function k(){const R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function H(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function W(R,y){const z=i.get(R);if(R.isVideoTexture&&pt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const X=R.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(z,R,y);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+y)}function Z(R,y){const z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){$(z,R,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+y)}function tt(R,y){const z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){$(z,R,y);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+y)}function q(R,y){const z=i.get(R);if(R.version>0&&z.__version!==R.version){st(z,R,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+y)}const mt={[Bl]:n.REPEAT,[As]:n.CLAMP_TO_EDGE,[kl]:n.MIRRORED_REPEAT},Et={[Fn]:n.NEAREST,[W0]:n.NEAREST_MIPMAP_NEAREST,[ea]:n.NEAREST_MIPMAP_LINEAR,[ui]:n.LINEAR,[Uc]:n.LINEAR_MIPMAP_NEAREST,[Rs]:n.LINEAR_MIPMAP_LINEAR},Ct={[Z0]:n.NEVER,[tm]:n.ALWAYS,[$0]:n.LESS,[Rd]:n.LEQUAL,[K0]:n.EQUAL,[Q0]:n.GEQUAL,[J0]:n.GREATER,[j0]:n.NOTEQUAL};function Qt(R,y){if(y.type===fi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===ui||y.magFilter===Uc||y.magFilter===ea||y.magFilter===Rs||y.minFilter===ui||y.minFilter===Uc||y.minFilter===ea||y.minFilter===Rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,mt[y.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,mt[y.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,mt[y.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Et[y.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Et[y.minFilter]),y.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ct[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Fn||y.minFilter!==ea&&y.minFilter!==Rs||y.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function le(R,y){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",w));const X=y.source;let nt=f.get(X);nt===void 0&&(nt={},f.set(X,nt));const Y=H(y);if(Y!==R.__cacheKey){nt[Y]===void 0&&(nt[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),nt[Y].usedTimes++;const zt=nt[R.__cacheKey];zt!==void 0&&(nt[R.__cacheKey].usedTimes--,zt.usedTimes===0&&S(y)),R.__cacheKey=Y,R.__webglTexture=nt[Y].texture}return z}function ve(R,y,z){return Math.floor(Math.floor(R/z)/y)}function ue(R,y,z,X){const Y=R.updateRanges;if(Y.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,z,X,y.data);else{Y.sort((at,St)=>at.start-St.start);let zt=0;for(let at=1;at<Y.length;at++){const St=Y[zt],Wt=Y[at],Bt=St.start+St.count,vt=ve(Wt.start,y.width,4),ee=ve(St.start,y.width,4);Wt.start<=Bt+1&&vt===ee&&ve(Wt.start+Wt.count-1,y.width,4)===vt?St.count=Math.max(St.count,Wt.start+Wt.count-St.start):(++zt,Y[zt]=Wt)}Y.length=zt+1;const ut=n.getParameter(n.UNPACK_ROW_LENGTH),Ut=n.getParameter(n.UNPACK_SKIP_PIXELS),Nt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let at=0,St=Y.length;at<St;at++){const Wt=Y[at],Bt=Math.floor(Wt.start/4),vt=Math.ceil(Wt.count/4),ee=Bt%y.width,U=Math.floor(Bt/y.width),ht=vt,gt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,ee,U,ht,gt,z,X,y.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ut),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ut),n.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function $(R,y,z){let X=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(X=n.TEXTURE_3D);const nt=le(R,y),Y=y.source;e.bindTexture(X,R.__webglTexture,n.TEXTURE0+z);const zt=i.get(Y);if(Y.version!==zt.__version||nt===!0){e.activeTexture(n.TEXTURE0+z);const ut=pe.getPrimaries(pe.workingColorSpace),Ut=y.colorSpace===Yi?null:pe.getPrimaries(y.colorSpace),Nt=y.colorSpace===Yi||ut===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let at=g(y.image,!1,s.maxTextureSize);at=$t(y,at);const St=r.convert(y.format,y.colorSpace),Wt=r.convert(y.type);let Bt=_(y.internalFormat,St,Wt,y.colorSpace,y.isVideoTexture);Qt(X,y);let vt;const ee=y.mipmaps,U=y.isVideoTexture!==!0,ht=zt.__version===void 0||nt===!0,gt=Y.dataReady,Pt=T(y,at);if(y.isDepthTexture)Bt=v(y.format===Ao,y.type),ht&&(U?e.texStorage2D(n.TEXTURE_2D,1,Bt,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Bt,at.width,at.height,0,St,Wt,null));else if(y.isDataTexture)if(ee.length>0){U&&ht&&e.texStorage2D(n.TEXTURE_2D,Pt,Bt,ee[0].width,ee[0].height);for(let ct=0,Q=ee.length;ct<Q;ct++)vt=ee[ct],U?gt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,vt.width,vt.height,St,Wt,vt.data):e.texImage2D(n.TEXTURE_2D,ct,Bt,vt.width,vt.height,0,St,Wt,vt.data);y.generateMipmaps=!1}else U?(ht&&e.texStorage2D(n.TEXTURE_2D,Pt,Bt,at.width,at.height),gt&&ue(y,at,St,Wt)):e.texImage2D(n.TEXTURE_2D,0,Bt,at.width,at.height,0,St,Wt,at.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){U&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,Bt,ee[0].width,ee[0].height,at.depth);for(let ct=0,Q=ee.length;ct<Q;ct++)if(vt=ee[ct],y.format!==jn)if(St!==null)if(U){if(gt)if(y.layerUpdates.size>0){const Ft=Df(vt.width,vt.height,y.format,y.type);for(const Kt of y.layerUpdates){const Ce=vt.data.subarray(Kt*Ft/vt.data.BYTES_PER_ELEMENT,(Kt+1)*Ft/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,Kt,vt.width,vt.height,1,St,Ce)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,vt.width,vt.height,at.depth,St,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,Bt,vt.width,vt.height,at.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,vt.width,vt.height,at.depth,St,Wt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,Bt,vt.width,vt.height,at.depth,0,St,Wt,vt.data)}else{U&&ht&&e.texStorage2D(n.TEXTURE_2D,Pt,Bt,ee[0].width,ee[0].height);for(let ct=0,Q=ee.length;ct<Q;ct++)vt=ee[ct],y.format!==jn?St!==null?U?gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,vt.width,vt.height,St,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,Bt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?gt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,vt.width,vt.height,St,Wt,vt.data):e.texImage2D(n.TEXTURE_2D,ct,Bt,vt.width,vt.height,0,St,Wt,vt.data)}else if(y.isDataArrayTexture)if(U){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,Bt,at.width,at.height,at.depth),gt)if(y.layerUpdates.size>0){const ct=Df(at.width,at.height,y.format,y.type);for(const Q of y.layerUpdates){const Ft=at.data.subarray(Q*ct/at.data.BYTES_PER_ELEMENT,(Q+1)*ct/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,at.width,at.height,1,St,Wt,Ft)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,St,Wt,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Bt,at.width,at.height,at.depth,0,St,Wt,at.data);else if(y.isData3DTexture)U?(ht&&e.texStorage3D(n.TEXTURE_3D,Pt,Bt,at.width,at.height,at.depth),gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,St,Wt,at.data)):e.texImage3D(n.TEXTURE_3D,0,Bt,at.width,at.height,at.depth,0,St,Wt,at.data);else if(y.isFramebufferTexture){if(ht)if(U)e.texStorage2D(n.TEXTURE_2D,Pt,Bt,at.width,at.height);else{let ct=at.width,Q=at.height;for(let Ft=0;Ft<Pt;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,Bt,ct,Q,0,St,Wt,null),ct>>=1,Q>>=1}}else if(ee.length>0){if(U&&ht){const ct=Zt(ee[0]);e.texStorage2D(n.TEXTURE_2D,Pt,Bt,ct.width,ct.height)}for(let ct=0,Q=ee.length;ct<Q;ct++)vt=ee[ct],U?gt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,St,Wt,vt):e.texImage2D(n.TEXTURE_2D,ct,Bt,St,Wt,vt);y.generateMipmaps=!1}else if(U){if(ht){const ct=Zt(at);e.texStorage2D(n.TEXTURE_2D,Pt,Bt,ct.width,ct.height)}gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,Wt,at)}else e.texImage2D(n.TEXTURE_2D,0,Bt,St,Wt,at);m(y)&&p(X),zt.__version=Y.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function st(R,y,z){if(y.image.length!==6)return;const X=le(R,y),nt=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+z);const Y=i.get(nt);if(nt.version!==Y.__version||X===!0){e.activeTexture(n.TEXTURE0+z);const zt=pe.getPrimaries(pe.workingColorSpace),ut=y.colorSpace===Yi?null:pe.getPrimaries(y.colorSpace),Ut=y.colorSpace===Yi||zt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const Nt=y.isCompressedTexture||y.image[0].isCompressedTexture,at=y.image[0]&&y.image[0].isDataTexture,St=[];for(let Q=0;Q<6;Q++)!Nt&&!at?St[Q]=g(y.image[Q],!0,s.maxCubemapSize):St[Q]=at?y.image[Q].image:y.image[Q],St[Q]=$t(y,St[Q]);const Wt=St[0],Bt=r.convert(y.format,y.colorSpace),vt=r.convert(y.type),ee=_(y.internalFormat,Bt,vt,y.colorSpace),U=y.isVideoTexture!==!0,ht=Y.__version===void 0||X===!0,gt=nt.dataReady;let Pt=T(y,Wt);Qt(n.TEXTURE_CUBE_MAP,y);let ct;if(Nt){U&&ht&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,ee,Wt.width,Wt.height);for(let Q=0;Q<6;Q++){ct=St[Q].mipmaps;for(let Ft=0;Ft<ct.length;Ft++){const Kt=ct[Ft];y.format!==jn?Bt!==null?U?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ft,0,0,Kt.width,Kt.height,Bt,Kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ft,ee,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ft,0,0,Kt.width,Kt.height,Bt,vt,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ft,ee,Kt.width,Kt.height,0,Bt,vt,Kt.data)}}}else{if(ct=y.mipmaps,U&&ht){ct.length>0&&Pt++;const Q=Zt(St[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,ee,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(at){U?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,St[Q].width,St[Q].height,Bt,vt,St[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ee,St[Q].width,St[Q].height,0,Bt,vt,St[Q].data);for(let Ft=0;Ft<ct.length;Ft++){const Ce=ct[Ft].image[Q].image;U?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ft+1,0,0,Ce.width,Ce.height,Bt,vt,Ce.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ft+1,ee,Ce.width,Ce.height,0,Bt,vt,Ce.data)}}else{U?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Bt,vt,St[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ee,Bt,vt,St[Q]);for(let Ft=0;Ft<ct.length;Ft++){const Kt=ct[Ft];U?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ft+1,0,0,Bt,vt,Kt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ft+1,ee,Bt,vt,Kt.image[Q])}}}m(y)&&p(n.TEXTURE_CUBE_MAP),Y.__version=nt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Rt(R,y,z,X,nt,Y){const zt=r.convert(z.format,z.colorSpace),ut=r.convert(z.type),Ut=_(z.internalFormat,zt,ut,z.colorSpace),Nt=i.get(y),at=i.get(z);if(at.__renderTarget=y,!Nt.__hasExternalTextures){const St=Math.max(1,y.width>>Y),Wt=Math.max(1,y.height>>Y);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,Y,Ut,St,Wt,y.depth,0,zt,ut,null):e.texImage2D(nt,Y,Ut,St,Wt,0,zt,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),ot(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,nt,at.__webglTexture,0,dt(y)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,nt,at.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(R,y,z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),y.depthBuffer){const X=y.depthTexture,nt=X&&X.isDepthTexture?X.type:null,Y=v(y.stencilBuffer,nt),zt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=dt(y);ot(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,Y,y.width,y.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,Y,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Y,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,zt,n.RENDERBUFFER,R)}else{const X=y.textures;for(let nt=0;nt<X.length;nt++){const Y=X[nt],zt=r.convert(Y.format,Y.colorSpace),ut=r.convert(Y.type),Ut=_(Y.internalFormat,zt,ut,Y.colorSpace),Nt=dt(y);z&&ot(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,Ut,y.width,y.height):ot(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,Ut,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Ut,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function It(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=i.get(y.depthTexture);X.__renderTarget=y,(!X.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),W(y.depthTexture,0);const nt=X.__webglTexture,Y=dt(y);if(y.depthTexture.format===wo)ot(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(y.depthTexture.format===Ao)ot(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function oe(R){const y=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const X=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),X){const nt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,X.removeEventListener("dispose",nt)};X.addEventListener("dispose",nt),y.__depthDisposeCallback=nt}y.__boundDepthTexture=X}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const X=R.texture.mipmaps;X&&X.length>0?It(y.__webglFramebuffer[0],R):It(y.__webglFramebuffer,R)}else if(z){y.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[X]),y.__webglDepthbuffer[X]===void 0)y.__webglDepthbuffer[X]=n.createRenderbuffer(),kt(y.__webglDepthbuffer[X],R,!1);else{const nt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Y)}}else{const X=R.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),kt(y.__webglDepthbuffer,R,!1);else{const nt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Y)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(R,y,z){const X=i.get(R);y!==void 0&&Rt(X.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&oe(R)}function I(R){const y=R.texture,z=i.get(R),X=i.get(y);R.addEventListener("dispose",C);const nt=R.textures,Y=R.isWebGLCubeRenderTarget===!0,zt=nt.length>1;if(zt||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=y.version,o.memory.textures++),Y){z.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[ut]=[];for(let Ut=0;Ut<y.mipmaps.length;Ut++)z.__webglFramebuffer[ut][Ut]=n.createFramebuffer()}else z.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let ut=0;ut<y.mipmaps.length;ut++)z.__webglFramebuffer[ut]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(zt)for(let ut=0,Ut=nt.length;ut<Ut;ut++){const Nt=i.get(nt[ut]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&ot(R)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ut=0;ut<nt.length;ut++){const Ut=nt[ut];z.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ut]);const Nt=r.convert(Ut.format,Ut.colorSpace),at=r.convert(Ut.type),St=_(Ut.internalFormat,Nt,at,Ut.colorSpace,R.isXRRenderTarget===!0),Wt=dt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,St,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,z.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),kt(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),Qt(n.TEXTURE_CUBE_MAP,y);for(let ut=0;ut<6;ut++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ut=0;Ut<y.mipmaps.length;Ut++)Rt(z.__webglFramebuffer[ut][Ut],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ut);else Rt(z.__webglFramebuffer[ut],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(y)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let ut=0,Ut=nt.length;ut<Ut;ut++){const Nt=nt[ut],at=i.get(Nt);let St=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(St=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,at.__webglTexture),Qt(St,Nt),Rt(z.__webglFramebuffer,R,Nt,n.COLOR_ATTACHMENT0+ut,St,0),m(Nt)&&p(St)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,X.__webglTexture),Qt(ut,y),y.mipmaps&&y.mipmaps.length>0)for(let Ut=0;Ut<y.mipmaps.length;Ut++)Rt(z.__webglFramebuffer[Ut],R,y,n.COLOR_ATTACHMENT0,ut,Ut);else Rt(z.__webglFramebuffer,R,y,n.COLOR_ATTACHMENT0,ut,0);m(y)&&p(ut),e.unbindTexture()}R.depthBuffer&&oe(R)}function it(R){const y=R.textures;for(let z=0,X=y.length;z<X;z++){const nt=y[z];if(m(nt)){const Y=M(R),zt=i.get(nt).__webglTexture;e.bindTexture(Y,zt),p(Y),e.unbindTexture()}}}const j=[],J=[];function K(R){if(R.samples>0){if(ot(R)===!1){const y=R.textures,z=R.width,X=R.height;let nt=n.COLOR_BUFFER_BIT;const Y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=i.get(R),ut=y.length>1;if(ut)for(let Nt=0;Nt<y.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);const Ut=R.texture.mipmaps;Ut&&Ut.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Nt=0;Nt<y.length;Nt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Nt]);const at=i.get(y[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,z,X,0,0,z,X,nt,n.NEAREST),c===!0&&(j.length=0,J.length=0,j.push(n.COLOR_ATTACHMENT0+Nt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(j.push(Y),J.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,J)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let Nt=0;Nt<y.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Nt]);const at=i.get(y[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,at,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function dt(R){return Math.min(s.maxSamples,R.samples)}function ot(R){const y=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function pt(R){const y=o.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function $t(R,y){const z=R.colorSpace,X=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Pr&&z!==Yi&&(pe.getTransfer(z)===Ee?(X!==jn||nt!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),y}function Zt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=Z,this.setTexture3D=tt,this.setTextureCube=q,this.rebindTextures=Re,this.setupRenderTarget=I,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=ot}function u2(n,t){function e(i,s=Yi){let r;const o=pe.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===Nh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Sd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ed)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Md)return n.BYTE;if(i===yd)return n.SHORT;if(i===bo)return n.UNSIGNED_SHORT;if(i===Uh)return n.INT;if(i===Os)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===Xo)return n.HALF_FLOAT;if(i===bd)return n.ALPHA;if(i===Td)return n.RGB;if(i===jn)return n.RGBA;if(i===wo)return n.DEPTH_COMPONENT;if(i===Ao)return n.DEPTH_STENCIL;if(i===Oh)return n.RED;if(i===zh)return n.RED_INTEGER;if(i===wd)return n.RG;if(i===Bh)return n.RG_INTEGER;if(i===kh)return n.RGBA_INTEGER;if(i===Ia||i===Ua||i===Na||i===Fa)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hl||i===Vl||i===Gl||i===Wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xl||i===ql||i===Yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xl||i===ql)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Zl||i===$l||i===Kl||i===Jl||i===jl||i===Ql||i===th||i===eh||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$l)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ql)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===th)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===eh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ih)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ah)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ch||i===lh||i===hh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ch)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uh||i===fh||i===dh||i===ph)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===uh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===To?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const f2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d2=`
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

}`;class p2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new kd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Fi({vertexShader:f2,fragmentShader:d2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class m2 extends zr{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,x=null;const g=typeof XRWebGLBinding<"u",m=new p2,p={},M=e.getContextAttributes();let _=null,v=null;const T=[],w=[],C=new ft;let A=null;const S=new vn;S.viewport=new Te;const E=new vn;E.viewport=new Te;const P=[S,E],N=new N1;let k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let st=T[$];return st===void 0&&(st=new el,T[$]=st),st.getTargetRaySpace()},this.getControllerGrip=function($){let st=T[$];return st===void 0&&(st=new el,T[$]=st),st.getGripSpace()},this.getHand=function($){let st=T[$];return st===void 0&&(st=new el,T[$]=st),st.getHandSpace()};function W($){const st=w.indexOf($.inputSource);if(st===-1)return;const Rt=T[st];Rt!==void 0&&(Rt.update($.inputSource,$.frame,l||o),Rt.dispatchEvent({type:$.type,data:$.inputSource}))}function Z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",tt);for(let $=0;$<T.length;$++){const st=w[$];st!==null&&(w[$]=null,T[$].disconnect(st))}k=null,H=null,m.reset();for(const $ in p)delete p[$];t.setRenderTarget(_),d=null,f=null,u=null,s=null,v=null,ue.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",tt),M.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,kt=null,It=null;M.depth&&(It=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=M.stencil?Ao:wo,kt=M.stencil?To:Os);const oe={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(oe),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new zs(f.textureWidth,f.textureHeight,{format:jn,type:pi,depthTexture:new Bd(f.textureWidth,f.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Rt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new zs(d.framebufferWidth,d.framebufferHeight,{format:jn,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt($){for(let st=0;st<$.removed.length;st++){const Rt=$.removed[st],kt=w.indexOf(Rt);kt>=0&&(w[kt]=null,T[kt].disconnect(Rt))}for(let st=0;st<$.added.length;st++){const Rt=$.added[st];let kt=w.indexOf(Rt);if(kt===-1){for(let oe=0;oe<T.length;oe++)if(oe>=w.length){w.push(Rt),kt=oe;break}else if(w[oe]===null){w[oe]=Rt,kt=oe;break}if(kt===-1)break}const It=T[kt];It&&It.connect(Rt)}}const q=new L,mt=new L;function Et($,st,Rt){q.setFromMatrixPosition(st.matrixWorld),mt.setFromMatrixPosition(Rt.matrixWorld);const kt=q.distanceTo(mt),It=st.projectionMatrix.elements,oe=Rt.projectionMatrix.elements,Re=It[14]/(It[10]-1),I=It[14]/(It[10]+1),it=(It[9]+1)/It[5],j=(It[9]-1)/It[5],J=(It[8]-1)/It[0],K=(oe[8]+1)/oe[0],dt=Re*J,ot=Re*K,pt=kt/(-J+K),$t=pt*-J;if(st.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX($t),$.translateZ(pt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),It[10]===-1)$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Zt=Re+pt,R=I+pt,y=dt-$t,z=ot+(kt-$t),X=it*I/R*Zt,nt=j*I/R*Zt;$.projectionMatrix.makePerspective(y,z,X,nt,Zt,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Ct($,st){st===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(st.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let st=$.near,Rt=$.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(Rt=m.depthFar)),N.near=E.near=S.near=st,N.far=E.far=S.far=Rt,(k!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,H=N.far),N.layers.mask=$.layers.mask|6,S.layers.mask=N.layers.mask&3,E.layers.mask=N.layers.mask&5;const kt=$.parent,It=N.cameras;Ct(N,kt);for(let oe=0;oe<It.length;oe++)Ct(It[oe],kt);It.length===2?Et(N,S,E):N.projectionMatrix.copy(S.projectionMatrix),Qt($,N,kt)};function Qt($,st,Rt){Rt===null?$.matrix.copy(st.matrixWorld):($.matrix.copy(Rt.matrixWorld),$.matrix.invert(),$.matrix.multiply(st.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ro*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return p[$]};let le=null;function ve($,st){if(h=st.getViewerPose(l||o),x=st,h!==null){const Rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let kt=!1;Rt.length!==N.cameras.length&&(N.cameras.length=0,kt=!0);for(let I=0;I<Rt.length;I++){const it=Rt[I];let j=null;if(d!==null)j=d.getViewport(it);else{const K=u.getViewSubImage(f,it);j=K.viewport,I===0&&(t.setRenderTargetTextures(v,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(v))}let J=P[I];J===void 0&&(J=new vn,J.layers.enable(I),J.viewport=new Te,P[I]=J),J.matrix.fromArray(it.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(it.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(j.x,j.y,j.width,j.height),I===0&&(N.matrix.copy(J.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),kt===!0&&N.cameras.push(J)}const It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();const I=u.getDepthInformation(Rt[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(It&&It.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let I=0;I<Rt.length;I++){const it=Rt[I].camera;if(it){let j=p[it];j||(j=new kd,p[it]=j);const J=u.getCameraImage(it);j.sourceTexture=J}}}}for(let Rt=0;Rt<T.length;Rt++){const kt=w[Rt],It=T[Rt];kt!==null&&It!==void 0&&It.update(kt,st,l||o)}le&&le($,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),x=null}const ue=new Qd;ue.setAnimationLoop(ve),this.setAnimationLoop=function($){le=$},this.dispose=function(){}}}const ys=new mi,g2=new ye;function _2(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Nd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),_=M.envMap,v=M.envMapRotation;_&&(m.envMap.value=_,ys.copy(v),ys.x*=-1,ys.y*=-1,ys.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),m.envMapRotation.value.setFromMatrix4(g2.makeRotationFromEuler(ys)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function x2(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){const v=_.program;i.uniformBlockBinding(M,v)}function l(M,_){let v=s[M.id];v===void 0&&(x(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",m));const T=_.program;i.updateUBOMapping(M,T);const w=t.render.frame;r[M.id]!==w&&(f(M),r[M.id]=w)}function h(M){const _=u();M.__bindingPointIndex=_;const v=n.createBuffer(),T=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const _=s[M.id],v=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,C=v.length;w<C;w++){const A=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,E=A.length;S<E;S++){const P=A[S];if(d(P,w,S,T)===!0){const N=P.__offset,k=Array.isArray(P.value)?P.value:[P.value];let H=0;for(let W=0;W<k.length;W++){const Z=k[W],tt=g(Z);typeof Z=="number"||typeof Z=="boolean"?(P.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,N+H,P.__data)):Z.isMatrix3?(P.__data[0]=Z.elements[0],P.__data[1]=Z.elements[1],P.__data[2]=Z.elements[2],P.__data[3]=0,P.__data[4]=Z.elements[3],P.__data[5]=Z.elements[4],P.__data[6]=Z.elements[5],P.__data[7]=0,P.__data[8]=Z.elements[6],P.__data[9]=Z.elements[7],P.__data[10]=Z.elements[8],P.__data[11]=0):(Z.toArray(P.__data,H),H+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,_,v,T){const w=M.value,C=_+"_"+v;if(T[C]===void 0)return typeof w=="number"||typeof w=="boolean"?T[C]=w:T[C]=w.clone(),!0;{const A=T[C];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return T[C]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function x(M){const _=M.uniforms;let v=0;const T=16;for(let C=0,A=_.length;C<A;C++){const S=Array.isArray(_[C])?_[C]:[_[C]];for(let E=0,P=S.length;E<P;E++){const N=S[E],k=Array.isArray(N.value)?N.value:[N.value];for(let H=0,W=k.length;H<W;H++){const Z=k[H],tt=g(Z),q=v%T,mt=q%tt.boundary,Et=q+mt;v+=mt,Et!==0&&T-Et<tt.storage&&(v+=T-Et),N.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=tt.storage}}}const w=v%T;return w>0&&(v+=T-w),M.__size=v,M.__cache={},this}function g(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){const _=M.target;_.removeEventListener("dispose",m);const v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class v2{constructor(t={}){const{canvas:e=_m(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const x=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let T=!1;this._outputColorSpace=xn;let w=0,C=0,A=null,S=-1,E=null;const P=new Te,N=new Te;let k=null;const H=new te(0);let W=0,Z=e.width,tt=e.height,q=1,mt=null,Et=null;const Ct=new Te(0,0,Z,tt),Qt=new Te(0,0,Z,tt);let le=!1;const ve=new Yh;let ue=!1,$=!1;const st=new ye,Rt=new L,kt=new Te,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function Re(){return A===null?q:1}let I=i;function it(b,F){return e.getContext(b,F)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ih}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),I===null){const F="webgl2";if(I=it(F,b),I===null)throw it(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let j,J,K,dt,ot,pt,$t,Zt,R,y,z,X,nt,Y,zt,ut,Ut,Nt,at,St,Wt,Bt,vt,ee;function U(){j=new Cx(I),j.init(),Bt=new u2(I,j),J=new Sx(I,j,t,Bt),K=new l2(I,j),J.reversedDepthBuffer&&f&&K.buffers.depth.setReversed(!0),dt=new Dx(I),ot=new Kv,pt=new h2(I,j,K,ot,J,Bt,dt),$t=new bx(v),Zt=new Rx(v),R=new z1(I),vt=new Mx(I,R),y=new Px(I,R,dt,vt),z=new Ux(I,y,R,dt),at=new Ix(I,J,pt),ut=new Ex(ot),X=new $v(v,$t,Zt,j,J,vt,ut),nt=new _2(v,ot),Y=new jv,zt=new s2(j),Nt=new vx(v,$t,Zt,K,z,d,c),Ut=new a2(v,z,J),ee=new x2(I,dt,J,K),St=new yx(I,j,dt),Wt=new Lx(I,j,dt),dt.programs=X.programs,v.capabilities=J,v.extensions=j,v.properties=ot,v.renderLists=Y,v.shadowMap=Ut,v.state=K,v.info=dt}U();const ht=new m2(v,I);this.xr=ht,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const b=j.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=j.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(b){b!==void 0&&(q=b,this.setSize(Z,tt,!1))},this.getSize=function(b){return b.set(Z,tt)},this.setSize=function(b,F,B=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=b,tt=F,e.width=Math.floor(b*q),e.height=Math.floor(F*q),B===!0&&(e.style.width=b+"px",e.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(Z*q,tt*q).floor()},this.setDrawingBufferSize=function(b,F,B){Z=b,tt=F,q=B,e.width=Math.floor(b*B),e.height=Math.floor(F*B),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(Ct)},this.setViewport=function(b,F,B,V){b.isVector4?Ct.set(b.x,b.y,b.z,b.w):Ct.set(b,F,B,V),K.viewport(P.copy(Ct).multiplyScalar(q).round())},this.getScissor=function(b){return b.copy(Qt)},this.setScissor=function(b,F,B,V){b.isVector4?Qt.set(b.x,b.y,b.z,b.w):Qt.set(b,F,B,V),K.scissor(N.copy(Qt).multiplyScalar(q).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(b){K.setScissorTest(le=b)},this.setOpaqueSort=function(b){mt=b},this.setTransparentSort=function(b){Et=b},this.getClearColor=function(b){return b.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,B=!0){let V=0;if(b){let O=!1;if(A!==null){const lt=A.texture.format;O=lt===kh||lt===Bh||lt===zh}if(O){const lt=A.texture.type,yt=lt===pi||lt===Os||lt===bo||lt===To||lt===Nh||lt===Fh,Lt=Nt.getClearColor(),At=Nt.getClearAlpha(),Gt=Lt.r,Xt=Lt.g,Ht=Lt.b;yt?(x[0]=Gt,x[1]=Xt,x[2]=Ht,x[3]=At,I.clearBufferuiv(I.COLOR,0,x)):(g[0]=Gt,g[1]=Xt,g[2]=Ht,g[3]=At,I.clearBufferiv(I.COLOR,0,g))}else V|=I.COLOR_BUFFER_BIT}F&&(V|=I.DEPTH_BUFFER_BIT),B&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Nt.dispose(),Y.dispose(),zt.dispose(),ot.dispose(),$t.dispose(),Zt.dispose(),z.dispose(),vt.dispose(),ee.dispose(),X.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",si),ht.removeEventListener("sessionend",ku),ps.stop()};function gt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const b=dt.autoReset,F=Ut.enabled,B=Ut.autoUpdate,V=Ut.needsUpdate,O=Ut.type;U(),dt.autoReset=b,Ut.enabled=F,Ut.autoUpdate=B,Ut.needsUpdate=V,Ut.type=O}function ct(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Q(b){const F=b.target;F.removeEventListener("dispose",Q),Ft(F)}function Ft(b){Kt(b),ot.remove(b)}function Kt(b){const F=ot.get(b).programs;F!==void 0&&(F.forEach(function(B){X.releaseProgram(B)}),b.isShaderMaterial&&X.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,B,V,O,lt){F===null&&(F=It);const yt=O.isMesh&&O.matrixWorld.determinant()<0,Lt=a0(b,F,B,V,O);K.setMaterial(V,yt);let At=B.index,Gt=1;if(V.wireframe===!0){if(At=y.getWireframeAttribute(B),At===void 0)return;Gt=2}const Xt=B.drawRange,Ht=B.attributes.position;let ae=Xt.start*Gt,Se=(Xt.start+Xt.count)*Gt;lt!==null&&(ae=Math.max(ae,lt.start*Gt),Se=Math.min(Se,(lt.start+lt.count)*Gt)),At!==null?(ae=Math.max(ae,0),Se=Math.min(Se,At.count)):Ht!=null&&(ae=Math.max(ae,0),Se=Math.min(Se,Ht.count));const Be=Se-ae;if(Be<0||Be===1/0)return;vt.setup(O,V,Lt,B,At);let Le,we=St;if(At!==null&&(Le=R.get(At),we=Wt,we.setIndex(Le)),O.isMesh)V.wireframe===!0?(K.setLineWidth(V.wireframeLinewidth*Re()),we.setMode(I.LINES)):we.setMode(I.TRIANGLES);else if(O.isLine){let Vt=V.linewidth;Vt===void 0&&(Vt=1),K.setLineWidth(Vt*Re()),O.isLineSegments?we.setMode(I.LINES):O.isLineLoop?we.setMode(I.LINE_LOOP):we.setMode(I.LINE_STRIP)}else O.isPoints?we.setMode(I.POINTS):O.isSprite&&we.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))we.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Vt=O._multiDrawStarts,Ue=O._multiDrawCounts,de=O._multiDrawCount,Tn=At?R.get(At).bytesPerElement:1,$s=ot.get(V).currentProgram.getUniforms();for(let wn=0;wn<de;wn++)$s.setValue(I,"_gl_DrawID",wn),we.render(Vt[wn]/Tn,Ue[wn])}else if(O.isInstancedMesh)we.renderInstances(ae,Be,O.count);else if(B.isInstancedBufferGeometry){const Vt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Ue=Math.min(B.instanceCount,Vt);we.renderInstances(ae,Be,Ue)}else we.render(ae,Be)};function Ce(b,F,B){b.transparent===!0&&b.side===In&&b.forceSinglePass===!1?(b.side=Sn,b.needsUpdate=!0,ta(b,F,B),b.side=ns,b.needsUpdate=!0,ta(b,F,B),b.side=In):ta(b,F,B)}this.compile=function(b,F,B=null){B===null&&(B=b),p=zt.get(B),p.init(F),_.push(p),B.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),b!==B&&b.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const V=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const lt=O.material;if(lt)if(Array.isArray(lt))for(let yt=0;yt<lt.length;yt++){const Lt=lt[yt];Ce(Lt,B,O),V.add(Lt)}else Ce(lt,B,O),V.add(lt)}),p=_.pop(),V},this.compileAsync=function(b,F,B=null){const V=this.compile(b,F,B);return new Promise(O=>{function lt(){if(V.forEach(function(yt){ot.get(yt).currentProgram.isReady()&&V.delete(yt)}),V.size===0){O(b);return}setTimeout(lt,10)}j.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let ge=null;function Mi(b){ge&&ge(b)}function si(){ps.stop()}function ku(){ps.start()}const ps=new Qd;ps.setAnimationLoop(Mi),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(b){ge=b,ht.setAnimationLoop(b),b===null?ps.stop():ps.start()},ht.addEventListener("sessionstart",si),ht.addEventListener("sessionend",ku),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(F),F=ht.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,F,A),p=zt.get(b,_.length),p.init(F),_.push(p),st.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ve.setFromProjectionMatrix(st,di,F.reversedDepth),$=this.localClippingEnabled,ue=ut.init(this.clippingPlanes,$),m=Y.get(b,M.length),m.init(),M.push(m),ht.enabled===!0&&ht.isPresenting===!0){const lt=v.xr.getDepthSensingMesh();lt!==null&&Dc(lt,F,-1/0,v.sortObjects)}Dc(b,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(mt,Et),oe=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,oe&&Nt.addToRenderList(m,b),this.info.render.frame++,ue===!0&&ut.beginShadows();const B=p.state.shadowsArray;Ut.render(B,b,F),ue===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const lt=F.cameras;if(O.length>0)for(let yt=0,Lt=lt.length;yt<Lt;yt++){const At=lt[yt];Vu(V,O,b,At)}oe&&Nt.render(b);for(let yt=0,Lt=lt.length;yt<Lt;yt++){const At=lt[yt];Hu(m,b,At,At.viewport)}}else O.length>0&&Vu(V,O,b,F),oe&&Nt.render(b),Hu(m,b,F);A!==null&&C===0&&(pt.updateMultisampleRenderTarget(A),pt.updateRenderTargetMipmap(A)),b.isScene===!0&&b.onAfterRender(v,b,F),vt.resetDefaultState(),S=-1,E=null,_.pop(),_.length>0?(p=_[_.length-1],ue===!0&&ut.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Dc(b,F,B,V){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)B=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ve.intersectsSprite(b)){V&&kt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(st);const yt=z.update(b),Lt=b.material;Lt.visible&&m.push(b,yt,Lt,B,kt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ve.intersectsObject(b))){const yt=z.update(b),Lt=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),kt.copy(b.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),kt.copy(yt.boundingSphere.center)),kt.applyMatrix4(b.matrixWorld).applyMatrix4(st)),Array.isArray(Lt)){const At=yt.groups;for(let Gt=0,Xt=At.length;Gt<Xt;Gt++){const Ht=At[Gt],ae=Lt[Ht.materialIndex];ae&&ae.visible&&m.push(b,yt,ae,B,kt.z,Ht)}}else Lt.visible&&m.push(b,yt,Lt,B,kt.z,null)}}const lt=b.children;for(let yt=0,Lt=lt.length;yt<Lt;yt++)Dc(lt[yt],F,B,V)}function Hu(b,F,B,V){const O=b.opaque,lt=b.transmissive,yt=b.transparent;p.setupLightsView(B),ue===!0&&ut.setGlobalState(v.clippingPlanes,B),V&&K.viewport(P.copy(V)),O.length>0&&Qo(O,F,B),lt.length>0&&Qo(lt,F,B),yt.length>0&&Qo(yt,F,B),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Vu(b,F,B,V){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new zs(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Xo:pi,minFilter:Rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));const lt=p.state.transmissionRenderTarget[V.id],yt=V.viewport||P;lt.setSize(yt.z*v.transmissionResolutionScale,yt.w*v.transmissionResolutionScale);const Lt=v.getRenderTarget(),At=v.getActiveCubeFace(),Gt=v.getActiveMipmapLevel();v.setRenderTarget(lt),v.getClearColor(H),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),oe&&Nt.render(B);const Xt=v.toneMapping;v.toneMapping=ji;const Ht=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),ue===!0&&ut.setGlobalState(v.clippingPlanes,V),Qo(b,B,V),pt.updateMultisampleRenderTarget(lt),pt.updateRenderTargetMipmap(lt),j.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Se=0,Be=F.length;Se<Be;Se++){const Le=F[Se],we=Le.object,Vt=Le.geometry,Ue=Le.material,de=Le.group;if(Ue.side===In&&we.layers.test(V.layers)){const Tn=Ue.side;Ue.side=Sn,Ue.needsUpdate=!0,Gu(we,B,V,Vt,Ue,de),Ue.side=Tn,Ue.needsUpdate=!0,ae=!0}}ae===!0&&(pt.updateMultisampleRenderTarget(lt),pt.updateRenderTargetMipmap(lt))}v.setRenderTarget(Lt,At,Gt),v.setClearColor(H,W),Ht!==void 0&&(V.viewport=Ht),v.toneMapping=Xt}function Qo(b,F,B){const V=F.isScene===!0?F.overrideMaterial:null;for(let O=0,lt=b.length;O<lt;O++){const yt=b[O],Lt=yt.object,At=yt.geometry,Gt=yt.group;let Xt=yt.material;Xt.allowOverride===!0&&V!==null&&(Xt=V),Lt.layers.test(B.layers)&&Gu(Lt,F,B,At,Xt,Gt)}}function Gu(b,F,B,V,O,lt){b.onBeforeRender(v,F,B,V,O,lt),b.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(v,F,B,V,b,lt),O.transparent===!0&&O.side===In&&O.forceSinglePass===!1?(O.side=Sn,O.needsUpdate=!0,v.renderBufferDirect(B,F,V,O,b,lt),O.side=ns,O.needsUpdate=!0,v.renderBufferDirect(B,F,V,O,b,lt),O.side=In):v.renderBufferDirect(B,F,V,O,b,lt),b.onAfterRender(v,F,B,V,O,lt)}function ta(b,F,B){F.isScene!==!0&&(F=It);const V=ot.get(b),O=p.state.lights,lt=p.state.shadowsArray,yt=O.state.version,Lt=X.getParameters(b,O.state,lt,F,B),At=X.getProgramCacheKey(Lt);let Gt=V.programs;V.environment=b.isMeshStandardMaterial?F.environment:null,V.fog=F.fog,V.envMap=(b.isMeshStandardMaterial?Zt:$t).get(b.envMap||V.environment),V.envMapRotation=V.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Gt===void 0&&(b.addEventListener("dispose",Q),Gt=new Map,V.programs=Gt);let Xt=Gt.get(At);if(Xt!==void 0){if(V.currentProgram===Xt&&V.lightsStateVersion===yt)return Xu(b,Lt),Xt}else Lt.uniforms=X.getUniforms(b),b.onBeforeCompile(Lt,v),Xt=X.acquireProgram(Lt,At),Gt.set(At,Xt),V.uniforms=Lt.uniforms;const Ht=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ht.clippingPlanes=ut.uniform),Xu(b,Lt),V.needsLights=l0(b),V.lightsStateVersion=yt,V.needsLights&&(Ht.ambientLightColor.value=O.state.ambient,Ht.lightProbe.value=O.state.probe,Ht.directionalLights.value=O.state.directional,Ht.directionalLightShadows.value=O.state.directionalShadow,Ht.spotLights.value=O.state.spot,Ht.spotLightShadows.value=O.state.spotShadow,Ht.rectAreaLights.value=O.state.rectArea,Ht.ltc_1.value=O.state.rectAreaLTC1,Ht.ltc_2.value=O.state.rectAreaLTC2,Ht.pointLights.value=O.state.point,Ht.pointLightShadows.value=O.state.pointShadow,Ht.hemisphereLights.value=O.state.hemi,Ht.directionalShadowMap.value=O.state.directionalShadowMap,Ht.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ht.spotShadowMap.value=O.state.spotShadowMap,Ht.spotLightMatrix.value=O.state.spotLightMatrix,Ht.spotLightMap.value=O.state.spotLightMap,Ht.pointShadowMap.value=O.state.pointShadowMap,Ht.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=Xt,V.uniformsList=null,Xt}function Wu(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=Oa.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Xu(b,F){const B=ot.get(b);B.outputColorSpace=F.outputColorSpace,B.batching=F.batching,B.batchingColor=F.batchingColor,B.instancing=F.instancing,B.instancingColor=F.instancingColor,B.instancingMorph=F.instancingMorph,B.skinning=F.skinning,B.morphTargets=F.morphTargets,B.morphNormals=F.morphNormals,B.morphColors=F.morphColors,B.morphTargetsCount=F.morphTargetsCount,B.numClippingPlanes=F.numClippingPlanes,B.numIntersection=F.numClipIntersection,B.vertexAlphas=F.vertexAlphas,B.vertexTangents=F.vertexTangents,B.toneMapping=F.toneMapping}function a0(b,F,B,V,O){F.isScene!==!0&&(F=It),pt.resetTextureUnits();const lt=F.fog,yt=V.isMeshStandardMaterial?F.environment:null,Lt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Pr,At=(V.isMeshStandardMaterial?Zt:$t).get(V.envMap||yt),Gt=V.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Xt=!!B.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ht=!!B.morphAttributes.position,ae=!!B.morphAttributes.normal,Se=!!B.morphAttributes.color;let Be=ji;V.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Be=v.toneMapping);const Le=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,we=Le!==void 0?Le.length:0,Vt=ot.get(V),Ue=p.state.lights;if(ue===!0&&($===!0||b!==E)){const un=b===E&&V.id===S;ut.setState(V,b,un)}let de=!1;V.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Ue.state.version||Vt.outputColorSpace!==Lt||O.isBatchedMesh&&Vt.batching===!1||!O.isBatchedMesh&&Vt.batching===!0||O.isBatchedMesh&&Vt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Vt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Vt.instancing===!1||!O.isInstancedMesh&&Vt.instancing===!0||O.isSkinnedMesh&&Vt.skinning===!1||!O.isSkinnedMesh&&Vt.skinning===!0||O.isInstancedMesh&&Vt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Vt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Vt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Vt.instancingMorph===!1&&O.morphTexture!==null||Vt.envMap!==At||V.fog===!0&&Vt.fog!==lt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ut.numPlanes||Vt.numIntersection!==ut.numIntersection)||Vt.vertexAlphas!==Gt||Vt.vertexTangents!==Xt||Vt.morphTargets!==Ht||Vt.morphNormals!==ae||Vt.morphColors!==Se||Vt.toneMapping!==Be||Vt.morphTargetsCount!==we)&&(de=!0):(de=!0,Vt.__version=V.version);let Tn=Vt.currentProgram;de===!0&&(Tn=ta(V,F,O));let $s=!1,wn=!1,Yr=!1;const Ne=Tn.getUniforms(),On=Vt.uniforms;if(K.useProgram(Tn.program)&&($s=!0,wn=!0,Yr=!0),V.id!==S&&(S=V.id,wn=!0),$s||E!==b){K.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ne.setValue(I,"projectionMatrix",b.projectionMatrix),Ne.setValue(I,"viewMatrix",b.matrixWorldInverse);const gn=Ne.map.cameraPosition;gn!==void 0&&gn.setValue(I,Rt.setFromMatrixPosition(b.matrixWorld)),J.logarithmicDepthBuffer&&Ne.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ne.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,wn=!0,Yr=!0)}if(O.isSkinnedMesh){Ne.setOptional(I,O,"bindMatrix"),Ne.setOptional(I,O,"bindMatrixInverse");const un=O.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Ne.setValue(I,"boneTexture",un.boneTexture,pt))}O.isBatchedMesh&&(Ne.setOptional(I,O,"batchingTexture"),Ne.setValue(I,"batchingTexture",O._matricesTexture,pt),Ne.setOptional(I,O,"batchingIdTexture"),Ne.setValue(I,"batchingIdTexture",O._indirectTexture,pt),Ne.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&Ne.setValue(I,"batchingColorTexture",O._colorsTexture,pt));const zn=B.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&at.update(O,B,Tn),(wn||Vt.receiveShadow!==O.receiveShadow)&&(Vt.receiveShadow=O.receiveShadow,Ne.setValue(I,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(On.envMap.value=At,On.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&F.environment!==null&&(On.envMapIntensity.value=F.environmentIntensity),wn&&(Ne.setValue(I,"toneMappingExposure",v.toneMappingExposure),Vt.needsLights&&c0(On,Yr),lt&&V.fog===!0&&nt.refreshFogUniforms(On,lt),nt.refreshMaterialUniforms(On,V,q,tt,p.state.transmissionRenderTarget[b.id]),Oa.upload(I,Wu(Vt),On,pt)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Oa.upload(I,Wu(Vt),On,pt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ne.setValue(I,"center",O.center),Ne.setValue(I,"modelViewMatrix",O.modelViewMatrix),Ne.setValue(I,"normalMatrix",O.normalMatrix),Ne.setValue(I,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const un=V.uniformsGroups;for(let gn=0,Ic=un.length;gn<Ic;gn++){const ms=un[gn];ee.update(ms,Tn),ee.bind(ms,Tn)}}return Tn}function c0(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function l0(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(b,F,B){const V=ot.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ot.get(b.texture).__webglTexture=F,ot.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:B,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){const B=ot.get(b);B.__webglFramebuffer=F,B.__useDefaultFramebuffer=F===void 0};const h0=I.createFramebuffer();this.setRenderTarget=function(b,F=0,B=0){A=b,w=F,C=B;let V=!0,O=null,lt=!1,yt=!1;if(b){const At=ot.get(b);if(At.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(At.__webglFramebuffer===void 0)pt.setupRenderTarget(b);else if(At.__hasExternalTextures)pt.rebindTextures(b,ot.get(b.texture).__webglTexture,ot.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ht=b.depthTexture;if(At.__boundDepthTexture!==Ht){if(Ht!==null&&ot.has(Ht)&&(b.width!==Ht.image.width||b.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(b)}}const Gt=b.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(yt=!0);const Xt=ot.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Xt[F])?O=Xt[F][B]:O=Xt[F],lt=!0):b.samples>0&&pt.useMultisampledRTT(b)===!1?O=ot.get(b).__webglMultisampledFramebuffer:Array.isArray(Xt)?O=Xt[B]:O=Xt,P.copy(b.viewport),N.copy(b.scissor),k=b.scissorTest}else P.copy(Ct).multiplyScalar(q).floor(),N.copy(Qt).multiplyScalar(q).floor(),k=le;if(B!==0&&(O=h0),K.bindFramebuffer(I.FRAMEBUFFER,O)&&V&&K.drawBuffers(b,O),K.viewport(P),K.scissor(N),K.setScissorTest(k),lt){const At=ot.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,At.__webglTexture,B)}else if(yt){const At=F;for(let Gt=0;Gt<b.textures.length;Gt++){const Xt=ot.get(b.textures[Gt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Gt,Xt.__webglTexture,B,At)}}else if(b!==null&&B!==0){const At=ot.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,At.__webglTexture,B)}S=-1},this.readRenderTargetPixels=function(b,F,B,V,O,lt,yt,Lt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&yt!==void 0&&(At=At[yt]),At){K.bindFramebuffer(I.FRAMEBUFFER,At);try{const Gt=b.textures[Lt],Xt=Gt.format,Ht=Gt.type;if(!J.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-V&&B>=0&&B<=b.height-O&&(b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Lt),I.readPixels(F,B,V,O,Bt.convert(Xt),Bt.convert(Ht),lt))}finally{const Gt=A!==null?ot.get(A).__webglFramebuffer:null;K.bindFramebuffer(I.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(b,F,B,V,O,lt,yt,Lt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&yt!==void 0&&(At=At[yt]),At)if(F>=0&&F<=b.width-V&&B>=0&&B<=b.height-O){K.bindFramebuffer(I.FRAMEBUFFER,At);const Gt=b.textures[Lt],Xt=Gt.format,Ht=Gt.type;if(!J.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ae),I.bufferData(I.PIXEL_PACK_BUFFER,lt.byteLength,I.STREAM_READ),b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Lt),I.readPixels(F,B,V,O,Bt.convert(Xt),Bt.convert(Ht),0);const Se=A!==null?ot.get(A).__webglFramebuffer:null;K.bindFramebuffer(I.FRAMEBUFFER,Se);const Be=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await xm(I,Be,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ae),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,lt),I.deleteBuffer(ae),I.deleteSync(Be),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,B=0){const V=Math.pow(2,-B),O=Math.floor(b.image.width*V),lt=Math.floor(b.image.height*V),yt=F!==null?F.x:0,Lt=F!==null?F.y:0;pt.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,B,0,0,yt,Lt,O,lt),K.unbindTexture()};const u0=I.createFramebuffer(),f0=I.createFramebuffer();this.copyTextureToTexture=function(b,F,B=null,V=null,O=0,lt=null){lt===null&&(O!==0?(Po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=O,O=0):lt=0);let yt,Lt,At,Gt,Xt,Ht,ae,Se,Be;const Le=b.isCompressedTexture?b.mipmaps[lt]:b.image;if(B!==null)yt=B.max.x-B.min.x,Lt=B.max.y-B.min.y,At=B.isBox3?B.max.z-B.min.z:1,Gt=B.min.x,Xt=B.min.y,Ht=B.isBox3?B.min.z:0;else{const zn=Math.pow(2,-O);yt=Math.floor(Le.width*zn),Lt=Math.floor(Le.height*zn),b.isDataArrayTexture?At=Le.depth:b.isData3DTexture?At=Math.floor(Le.depth*zn):At=1,Gt=0,Xt=0,Ht=0}V!==null?(ae=V.x,Se=V.y,Be=V.z):(ae=0,Se=0,Be=0);const we=Bt.convert(F.format),Vt=Bt.convert(F.type);let Ue;F.isData3DTexture?(pt.setTexture3D(F,0),Ue=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(pt.setTexture2DArray(F,0),Ue=I.TEXTURE_2D_ARRAY):(pt.setTexture2D(F,0),Ue=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const de=I.getParameter(I.UNPACK_ROW_LENGTH),Tn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),$s=I.getParameter(I.UNPACK_SKIP_PIXELS),wn=I.getParameter(I.UNPACK_SKIP_ROWS),Yr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Le.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Le.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Gt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Xt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ht);const Ne=b.isDataArrayTexture||b.isData3DTexture,On=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){const zn=ot.get(b),un=ot.get(F),gn=ot.get(zn.__renderTarget),Ic=ot.get(un.__renderTarget);K.bindFramebuffer(I.READ_FRAMEBUFFER,gn.__webglFramebuffer),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ic.__webglFramebuffer);for(let ms=0;ms<At;ms++)Ne&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ot.get(b).__webglTexture,O,Ht+ms),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ot.get(F).__webglTexture,lt,Be+ms)),I.blitFramebuffer(Gt,Xt,yt,Lt,ae,Se,yt,Lt,I.DEPTH_BUFFER_BIT,I.NEAREST);K.bindFramebuffer(I.READ_FRAMEBUFFER,null),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||b.isRenderTargetTexture||ot.has(b)){const zn=ot.get(b),un=ot.get(F);K.bindFramebuffer(I.READ_FRAMEBUFFER,u0),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,f0);for(let gn=0;gn<At;gn++)Ne?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,zn.__webglTexture,O,Ht+gn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,zn.__webglTexture,O),On?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,un.__webglTexture,lt,Be+gn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,un.__webglTexture,lt),O!==0?I.blitFramebuffer(Gt,Xt,yt,Lt,ae,Se,yt,Lt,I.COLOR_BUFFER_BIT,I.NEAREST):On?I.copyTexSubImage3D(Ue,lt,ae,Se,Be+gn,Gt,Xt,yt,Lt):I.copyTexSubImage2D(Ue,lt,ae,Se,Gt,Xt,yt,Lt);K.bindFramebuffer(I.READ_FRAMEBUFFER,null),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else On?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(Ue,lt,ae,Se,Be,yt,Lt,At,we,Vt,Le.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Ue,lt,ae,Se,Be,yt,Lt,At,we,Le.data):I.texSubImage3D(Ue,lt,ae,Se,Be,yt,Lt,At,we,Vt,Le):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,lt,ae,Se,yt,Lt,we,Vt,Le.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,lt,ae,Se,Le.width,Le.height,we,Le.data):I.texSubImage2D(I.TEXTURE_2D,lt,ae,Se,yt,Lt,we,Vt,Le);I.pixelStorei(I.UNPACK_ROW_LENGTH,de),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Tn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,$s),I.pixelStorei(I.UNPACK_SKIP_ROWS,wn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Yr),lt===0&&F.generateMipmaps&&I.generateMipmap(Ue),K.unbindTexture()},this.initRenderTarget=function(b){ot.get(b).__webglFramebuffer===void 0&&pt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?pt.setTextureCube(b,0):b.isData3DTexture?pt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?pt.setTexture2DArray(b,0):pt.setTexture2D(b,0),K.unbindTexture()},this.resetState=function(){w=0,C=0,A=null,K.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}function sp(n){n=n.flatMap(([h,u],f)=>{const[d,x]=n[(f+n.length-1)%n.length],[g,m]=n[(f+1)%n.length];return[[(d+4*h+g)/6,(x+4*u+m)/6],[(h+g)/2,(u+m)/2]]});const t=new dc(n.map(([h,u])=>new L(h,0,u)),!0);t.arcLengthDivisions=4096;const e=t.getLength(),i=Math.ceil(e/2),s=e/i,r=t.getSpacedPoints(i),o=new Map,a=h=>Math.floor(h/20);for(let h=0;h<i;h++){const u=r[h],f=r[h+1];for(let d=a(Math.min(u.x,f.x)-16);d<=a(Math.max(u.x,f.x)+16);d++)for(let x=a(Math.min(u.z,f.z)-16);x<=a(Math.max(u.z,f.z)+16);x++){const g=d*256+x;o.has(g)||o.set(g,[]),o.get(g).push(h)}}function c(h,u,f=!1){const d=o.get(a(h)*256+a(u));if(!d)return 1e3;let x=1/0,g=0;for(const m of d){const p=r[m],M=r[m+1],_=M.x-p.x,v=M.z-p.z,T=h-p.x,w=u-p.z,C=Math.max(0,Math.min(1,(T*_+w*v)/(_*_+v*v))),A=(T-_*C)**2+(w-v*C)**2;A<x&&(x=A,g=(m+C)*s)}return f?g:Math.sqrt(x)}function l(h,u=0){const f=Fe.euclideanModulo(h,e)/s,d=Math.min(i-1,Math.floor(f)),x=f-d,g=r[d],m=r[d+1],p=r[(d+i-1)%i],M=r[(d+2)%i],_=Math.atan2((m.x-p.x)*(1-x)+(M.x-g.x)*x,(m.z-p.z)*(1-x)+(M.z-g.z)*x);return[g.x+(m.x-g.x)*x+u*Math.cos(_),g.z+(m.z-g.z)*x-u*Math.sin(_),_]}return{lap:e,route:l,nearest:c,samples:r}}const No=sp([[425,-350],[425,-300],[407,-252],[360,-222],[368,-173],[400,-139],[375,-103],[304,-110],[251,-154],[258,-217],[311,-262],[315,-300],[258,-343],[248,-403],[294,-438],[347,-414],[360,-464],[283,-513],[261,-567],[300,-602],[391,-589],[425,-531],[425,-469],[425,-400]]),Oi=sp([[0,48],[0,66],[0,107],[-28,148],[-62,188],[-51,224],[-19,267],[-34,307],[-92,343],[-84,387],[-30,433],[-30,500],[-93,553],[-174,530],[-203,472],[-161,406],[-170,363],[-206,321],[-186,264],[-125,236],[-120,191],[-184,139],[-193,77],[-151,34],[-102,57],[-81,112],[-50,103],[-46,54],[-28,29],[0,30]]),re=new qh,qt=new fe;re.background=new te(10212845);re.fog=new Xh(12967139,.007);re.add(qt,new iu(16775935,9672366,1.9));const zi=new Uo(16771793,2.4);zi.position.set(-45,70,35);re.add(zi,zi.target);zi.castShadow=!0;Object.assign(zi.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:160});zi.shadow.mapSize.set(2048,2048);zi.shadow.normalBias=.035;function M2(n){zi.target.position.copy(n),zi.position.copy(n).add(new L(-45,70,35))}const et=Math.PI,be=Fe.clamp,Dt=2700352,Jt=1119516,wt=16184287,ce=16734497,cn=2247016,y2=new Ws,ml=new Map;function G(n,t,e,i,s,r,o,a,c=y2){ml.has(a)||ml.set(a,new ni({color:a,roughness:a===Jt?.92:.52,metalness:.18}));const l=new Me(c,ml.get(a));return l.position.set(t,e,i),l.scale.set(s,r,o),l.castShadow=l.receiveShadow=!0,n.add(l),l}function jt(n,t,e,i,s,r,o,a=0,c="#132032"){const l=document.createElement("canvas");l.width=1024,l.height=192;const h=l.getContext("2d");h.fillStyle=c,h.fillRect(0,0,1024,192),h.fillStyle="#ff702e",h.fillRect(0,170,1024,22),h.font="italic 1000 130px Arial",h.textAlign="center",h.fillStyle="white",h.fillText(t,512,138,950);const u=new Zh(l);u.colorSpace=xn;const f=new Me(new ei(r,o),new bn({map:u}));f.position.set(e,i,s),f.rotation.y=a,n.add(f)}const ii=[];function xe(n,t,e,i,s,r,o=0){return ii.push([n,t,e/2,i/2,o+s+1]),G(qt,n,o+s/2,t,e,s,i,r)}const mc=[];function S2(n,t){let e=0;for(const[i,s,r,o,a,c,l]of xp(n,t)){const h=n-i,u=t-s;if(Math.abs(h)>5||Math.abs(u)>5)continue;const f=Math.max(0,Math.abs(h*c-u*l)-r),d=Math.max(0,Math.abs(h*l+u*c)-o);e=Math.max(e,a*Math.max(0,1-Math.hypot(f,d)/1.12))}return e}const Hn={west:-230,east:460,north:-653,south:900};function Is(n,t,e,i=0,s=!1,r=!1,o=!1){return!o&&t>500&&i<1&&Gr(n,t)<e&&!$o(n,t)||!s&&(r||i<1)&&xp(n,t).some(([a,c,l,h,u,f,d])=>Math.hypot(Math.max(0,Math.abs((n-a)*f-(t-c)*d)-l),Math.max(0,Math.abs((n-a)*d+(t-c)*f)-h))<e)||n<Hn.west+e||n>Hn.east-e||t<Hn.north+e||t>Hn.south-e||D2(n,t).some(([a,c,l,h,u=10])=>i<=u&&Math.hypot(Math.max(0,Math.abs(a-n)-l),Math.max(0,Math.abs(c-t)-h))<e)}const hs=(n,t)=>Oi.nearest(n,t),Pi={x:140,z:706,radius:Math.sqrt(172*450/et)};function is(n){const t=Fe.smoothstep(1+Math.cos(n),.045,.33),e=22*Math.sin(3*n+.6)+12*Math.cos(5*n-.8)+7*Math.sin(9*n)+3*Math.cos(16*n);return Pi.radius+t*be(e,-36,Math.cos(n)>.8?20:34)}function Gr(n,t){return Math.hypot(n-Pi.x,t-Pi.z)-is(Math.atan2(n-Pi.x,t-Pi.z))}function $o(n,t){return Math.abs(n-140)<1.9&&t>=544&&t<=565}function Fo(n){return au(n)+Math.sin((n-220)*.049)*be((n-220)/40,0,1)*9}function gc(n){return 235+7*Math.sin((n-350)*.05)}function _c(n,t){if(n<=350)return Math.min(Math.abs(t-Fo(n)),Math.abs(t-gc(n)));const e=(Fo(350)+235)/2;return Math.abs(Math.hypot(n-350,t-e)-(235-e))}function ou(n){return 140+12*Math.sin((n-540)*.039)*be((540-n)/40,0,1)}const rp=[[0,36,5.6,7],[0,96,6,9],...Array.from({length:18},(n,t)=>{const[e,i]=Oi.route(105+t*(Oi.lap-160)/18);return[e,i,5+t%2,5+t%3]})];function op(n,t){return 1+.09*Math.sin(3*n+t)+.065*Math.cos(7*n-t)}function xc(n,t){if(n>9||n<-225||t<16||t>565)return 0;for(const[e,i,s,r]of rp){if(Math.abs(n-e)>s*1.2||Math.abs(t-i)>r*1.2)continue;const o=(n-e)/s,a=(t-i)/r;return .36*(1-Fe.smoothstep(Math.hypot(o,a)/op(Math.atan2(a,o),e),.45,1.08))}return 0}function he(n,t){return ap(n,t)-xc(n,t)}function ap(n,t){if(n>230&&t>15&&t<460){const a=Fe.smoothstep,c=a(n,230,395)*a(t,15,105)*(1-a(t,260,460)),l=12*Math.sin(.071*n)*Math.cos(.051*t)+5*Math.sin(.14*t+.08*n);return c*(39+a(_c(n,t),5,36)*(7+l))}if(t<20||t>573||n>12||n<-225)return 0;const e=hs(n,t);if(e>13)return 0;const i=(1-Fe.smoothstep(e,6,13))*Fe.smoothstep(t,20,32),s=i*Fe.smoothstep(e,4,10)*1.5;if(t>156||n<-85){const a=2.3*(1-Math.cos((t-265)*et/19.5)),c=Fe.smoothstep(t,265,280)*(1-Fe.smoothstep(t,445,460));return s+i*(a*c+2.6*Math.sin(t*.09+n*.035)**2*(1-c))}const r=be((t-54)/13,0,1)*be((71-t)/4,0,1)*3.6*be((11-Math.abs(n))/4,0,1),o=be((18-Math.abs(n+52))/9,0,1)*Math.max(0,1+Math.cos((t-82)*.074))*3.2;return s+r+o*i}let gl=42;function Ie(){return gl=gl*16807%2147483647,gl/2147483647}function au(n){return 115+3*Math.sin((n-18)*.1)}function cu(n,t){return n>15&&t>20&&Math.abs(Math.hypot((n-114)*1.3,t-157)-120)<4||n>=38&&_c(n,t)<4.4||t>=229&&t<544&&Math.abs(n-ou(t))<4||Math.abs(n-38)<3&&t>116&&t<245||t>13&&t<117&&Math.abs(n-(16+2*Math.sin(t*.12)))<2.8||t>46&&t<117&&Math.abs(n-38+3*Math.sin((t-46)*.11))<3||n>14&&n<93&&Math.abs(t-au(n))<3||t>10&&t<15&&n>15&&n<39}for(let n=-240;n<460;n+=120)for(let t=-660;t<900;t+=120){const e=t<-60||t===-60&&n>=0?8:t>=540?48:80,i=new ei(120,120,e,e).rotateX(-et/2).translate(n+60,0,t+60),s=i.attributes.position,r=[];for(let a=0;a<s.count;a++){const c=s.getX(a),l=s.getZ(a),h=hs(c,l);s.setY(a,he(c,l));const u=l>516&&Gr(c,l)<(l<580&&Math.abs(c-140)<80?23:5)?15913106:cu(c,l)?12554332:c>230&&l>15&&l<460&&he(c,l)>15?he(c,l)>50?15398394:7832968:l<15&&c<231?5331302:h<8||Math.abs(c)<9&&l<55?h<5&&h>3?7358513:10974800:8557652;r.push(...new te(u).multiplyScalar(.82+Ie()*.32).toArray())}i.setAttribute("color",new me(r,3)),i.computeVertexNormals();const o=new Me(i,new ni({vertexColors:!0}));o.receiveShadow=!0,re.add(o)}const D=(...n)=>G(qt,...n),je=new Yo(.5);for(let n=0;n<78;n++){const t=n*2*et/78,e=24+Ie()*55;D(115+620*Math.cos(t),-5,120+1250*Math.sin(t),80,e*2,76,6781315,je)}function us(n,t){const e=he(n,t);xe(n,t,.55,.55,4,6635565,e),ii.push([n,t,1.65,1.65,e+8]);for(let i=0;i<3;i++)D(n,e+3+i,t,4-i,3.8,4-i,[2380613,3436634,6656084][i],je)}for(let n=0;n<220;n++){const t=Ie()*224-112,e=22+Ie()*127;if(!(t>9&&(e<123||t>51||Math.abs(t-38)<8))&&!(Math.abs(hs(t,e))<11||Math.abs(t)<13&&e<58))if(n%3===0)us(t,e);else{const i=1+Ie()*4;mc.push([t,e,i*.24,i*.24,i*.29,1,0]),D(t,he(t,e),e,i,i*.58,i,7826274,je).rotation.y=n}}for(let n=0;n<Math.floor(Oi.lap/6);n++)for(const t of[-1,1]){const[e,i,s]=Oi.route(n*6,t*9.3);if(i<50&&e>-16||hs(e,i)<7)continue;const r=n%8>=5,o=r?.55:.26,a=r?4.7:.26;D(e,he(e,i)+.49,i,o,.98,a,n%2?wt:ce).rotation.y=s,r||D(e,he(e,i)+.91,i,.29,.2,.29,n%2?ce:wt),mc.push([e,i,o/2,a/2,1,Math.cos(s),Math.sin(s)])}jt(qt,"AIR TIME",-10,3,51,6,1.2,et);for(let n=0;n<5;n++)for(const t of[-1,1])D(t*1.3,he(1,56+n*2)+.08,56+n*2,3,.04,.45,wt).rotation.set(-.26,t*.45,0,"XYZ");const Wr=[[-125,-90],[125,-290],[-75,-530]],cp=[[-75,-210,"FEUERWEHR",15157046,10],[75,-490,"POLIZEI",1336782,13],[125,-170,"STUDIO • MODE",16205736,32],[-25,-410,"DR. FUNKE",7874237,43]];for(let n=-200;n<=200;n+=50){for(let t=-646;t<-15;t+=6)Math.abs((t+30)%40)>6&&Math.abs((t+30)%40)<34&&D(n,.025,t,.18,.025,3,wt);if(n!==200)for(let t=-610;t<=-50;t+=40){const e=n+25;if([...Wr,...cp,[-25,-330],[25,-50]].some(([r,o])=>e===r&&t===o))continue;const i=e===75&&t===-170;if(i||e===-25&&t===-210){const r=i?83:-33,o=i?67:-17;xe(o,t,13,17,17,5531783);for(let l=2;l<17;l+=3)D(o,l,t,13.2,1.5,17.2,cn);D(o,17.3,t,9,.6,11,Dt);const a=i?16722330:16728883,c=2612223;D(r,.02,t,15,.04,19,2109514),xe(r,t-9,15,.5,7,Dt);for(const l of[-1,1]){xe(r+l*7.25,t,.5,18,7,1646904),xe(r+l*4.9,t+8.8,5.1,.42,6,1581880),D(r+l*4.9,2.8,t+9.04,4.6,3.8,.1,cn),D(r+l*2.45,2.5,t+9.08,.22,5,.22,a);for(let h=-8;h<=8;h+=2)D(r+l*6.92,2.8,t+h,.12,5.6,.15,h%4?c:a)}for(let l=-6;l<=6;l+=2)D(r+l,.057,t,.04,.018,17,c),D(r,.057,t+l,14,.018,.04,c);D(r,7,t,15,.38,19,Dt);for(const l of[5.1,7.2])D(r,l,t+9.35,15,.16,.18,l>6?c:a);if(jt(qt,i?"NEON ARCADE":"EINSATZLEITSTELLE",r,6.12,t+9.53,14.9,1.92,0,i?"#61228b":"#0759a6"),i)for(let l=-1;l<=1;l++){const h=r+l*4,u=[a,ce,c][l+1];xe(h,t-6,3,2.65,3.7,1316396),D(h,2.4,t-4.64,2.62,1.87,.15,u),D(h,1.32,t-4.26,3,.32,1,Dt),jt(qt,["BOWLING","BASKETBALL","TURBO"][l+1],h,3.95,t-4.6,3.5,.7);for(let f=-1;f<=1;f++)D(h+.63*f,1.58,t-4.1,.25,.24,.25,f?u:wt,je);if(l===0)D(h,2.42,t-4.48,1.32,1.32,.42,ce,je);else if(l<0)for(let f=-1;f<=1;f++)D(h+.6*f,2.4,t-4.48,.33,1.34,.2,wt,je);else for(let f=0;f<4;f++)for(let d=0;d<6;d++)D(h+(d-2.5)*.38,1.82+f*.38,t-4.5,.38,.38,.1,(f+d)%2?wt:Dt)}else{xe(r,t-4,9,2,1.3,Dt);for(const l of[-1,1])D(r+l*2,2.2,t-4,3.6,1.8,.3,cn),jt(qt,l<0?"POLIZEI":"FEUERWEHR",r+l*2,2.2,t-3.8,3.5,.72),D(r+l*4.8,8,t,.3,2,.3,Dt),D(r+l*4.8,9,t,.8,.7,.8,c)}continue}D(e,.115,t,34,.23,24,10988208),ii.push([e,t,16.3,11.25,1.3]);for(const r of[-1,1]){const o=e+r*7.7,a=8+Math.floor(Ie()*10)*3;xe(o,t,13,17,a,[12618600,9610928,6583944,13878694][Math.floor(Ie()*4)]),D(o,a+.4,t,8,.8,10,Dt);for(let c=2;c<a;c+=3)D(o,c,t,13.12,1.65,17.1,cn);for(let c=-5;c<=5;c+=2.5)D(o+c,a/2,t,.24,a,17.3,13290188);D(o,3.3,t,14,.32,19,r===1?ce:Dt),us(e+14.5*r,t+9*r),D(e+15*r,2.7,t-10*r,.17,5.4,.17,Dt),D(e+15*r,5.4,t-10*r,1.7,.2,.6,wt)}jt(qt,["TURBO","APEX","MOTOR CO."][(-t-50)/40%3],e+7,4.7,t+8.7,8,1.5)}}for(let n=-630;n<-15;n+=40)for(let t=-194;t<200;t+=6)Math.abs(t%50)>6&&Math.abs(t%50)<44&&D(t,.025,n,3,.025,.18,wt);D(327,.015,-70,254,.03,20,3752529);D(444,.015,-202,20,.03,266,3752529);for(let n=208;n<432;n+=8)D(n,.047,-70,4,.02,.23,wt);for(let n=-83;n>-328;n-=8)D(444,.047,n,.23,.02,4,wt);for(const n of[-1,1])D(318,.046,-70+n*9,232,.02,.26,ce),D(444+n*9,.046,-206,.24,.02,254,ce);for(const[n,t,e,i]of[[0,-79,0,"NORDRING  →"],[190,-70,-et/2,"NORDRING  ↑"],[452,-70,-et/2,"←  BOXENGASSE"],[444,-313,0,"BOXEN  ↑"],[444,-92,et,"CITY  →"]]){for(const s of[-1,1])D(n+s*7.6*Math.cos(e),3.7,t-s*7.6*Math.sin(e),.25,7.4,.25,Dt);jt(qt,i,n,6.6,t,15.6,2.4,e,"#114677")}for(let n=22;n<435;n+=25){D(n,.052,-67,3.8,.024,.24,3665404);for(const t of[-1,1])D(n+1.24,.052,-67+t*.65,1.96,.024,.28,3665404).rotation.y=t*.75}for(let n=-93;n>-415;n-=22){D(443,.055,n,.24,.024,3.8,3665404);for(const t of[-1,1])D(443+t*.65,.055,n-1.24,.28,.024,1.96,3665404).rotation.y=t*.75}D(0,.02,0,30,.04,24,7437442);D(0,8.2,0,30,.4,24,Dt);for(const n of[-1,1]){xe(15*n,0,.4,24,8,Dt),D(14.75*n,1.4,0,.12,.55,24,ce),jt(qt,"MONSTER WHEELS",14.6*n,5,0,15,2.3,-n*et/2);for(let t=-10;t<=10;t+=5)D(14.5*n,4,t,.6,8,.5,5595507),D(0,7.8,t,30,.45,.4,Jt),D(n*6,7.5,t,8,.13,.38,16777214).material.emissive.setHex(wt);for(const t of[-1,1]){xe(t*12,n*12,6,.45,8,Dt),D(t*9,3,n*12,.35,6,.55,ce);for(const e of[-2.4,2.4])D(t*6+e,.055,n*6,.12,.025,6,wt);D(t*6,.06,n*3,4.9,.025,.16,ce)}D(0,7,n*12,18,2,.5,Dt);for(const t of[-1,1])jt(qt,n>0?"02   /   OFFROAD":"01   /   CITY",0,6.94,n*12+t*.28,10,1.78,t>0?0:et)}function Qe(n){const t=new Map;for(const e of n.children)if(e instanceof Me&&!e.material.map){const i=n===qt?[Math.floor(e.position.x/200),Math.floor(e.position.z/200)].join("/"):"",s=e.geometry.uuid+e.material.uuid+i;t.has(s)||t.set(s,[]),t.get(s).push(e)}for(const e of t.values()){if(e.length<2)continue;const i=new qo(e[0].geometry,e[0].material,e.length);e.forEach((s,r)=>{s.updateMatrix(),i.setMatrixAt(r,s.matrix),n.remove(s)}),i.castShadow=i.receiveShadow=!0,n.add(i)}}const ze=9982512,ss=16113578;D(38,.018,-2,28,.035,21,12884325);xe(38,-12,24,.4,4,ze);for(const n of[26,32,38,44,50]){xe(n,-8,.22,8,1.54,ze);for(const t of[-12,-4])xe(n,t,.35,.35,4.2,ss);for(const t of[.4,1.4])D(n,t,-8,.27,.12,8,ss)}for(const n of[-1,1])D(38,4.88,-8+n*2.35,25,.24,5.25,7942953).rotation.x=n*.37,D(38,4,-8+n*4.8,25,.24,.25,ss);jt(qt,"REITSTALL",38,5.18,-3,6,1.18);for(const[n,t]of["PFERD","EINHORN","PEGASUS","ALIHORN"].entries()){const e=29+n*6;jt(qt,t,e,3.55,-3.6,3.7,.76);for(const i of[-1,1])D(e+i*2.13,.36,-5,1.1,.72,1.4,15051846),D(e+i*2.13,.375,-5,.14,.76,1.42,ze)}function ws(n,t,e=0){return Math.abs(n-83)<7.5+e&&Math.abs(t+170)<9.5+e||Math.abs(n+33)<7.5+e&&Math.abs(t+210)<9.5+e||Math.abs(n)<15+e&&Math.abs(t)<12+e||n>50-e&&n<72+e&&Math.abs(t)<6.4+e||Math.abs(n-38)<12.6+e&&Math.abs(t+8)<5+e}function E2(){D(25,.015,-50,34,.028,24,5858378),xe(22,-50,12.9,8.2,3.83,15985631);for(let s=1;s<20;s++)D(22,s*.19,-50+4.106,12.9,.012,.014,12828083);for(const s of[-1,1]){for(let r=0;r<20;r++)D(22,3.85+.165*r,-50,12.88,.17,8.2-r*.41,15985631);D(22,5.38,-50+s*2.18,13.55,.18,5.59,3289652).rotation.x=s*.65;for(let r=0;r<37;r++)D(22-6.55+r*.363,5.46,-50+s*2.18,.052,.09,5.61,4670530).rotation.x=s*.65}ii.push([22,-50,6.65,4.35,8.4]),D(22-3.6,7.14,-51,.78,1.42,.8,3289652),D(22-3.6,7.9,-51,.96,.15,.98,Jt);for(const[s,r]of[[-4.28,2.42],[2.42,.83],[4.37,.92]])D(22+s,1.95,-50+4.16,r+.22,1.84,.16,Jt),D(22+s,1.95,-50+4.25,r,1.64,.055,12211485),D(22+s,1.95,-50+4.3,.09,1.69,.06,3289652),D(22+s,2.1,-50+4.3,r,.08,.06,3289652),D(22+s,1,-50+4.3,r+.35,.1,.4,wt);D(22-.9,1.4,-50+4.22,2.48,2.76,.22,Jt),D(22-.52,1.28,-50+4.36,1.02,2.53,.1,3488830),D(22-.52,1.77,-50+4.44,.78,1.25,.04,cn);for(let s=0;s<3;s++)D(22-.9,.08+s*.12,-50+5.25-s*.34,3,.16+s*.24,.44,12566198);xe(31,-50,5,8,3.1,15985631);for(let s=0;s<14;s++)D(31,.12+.193*s,-50+4.12,4.48,.174,.14,Dt);D(31,3.14,-50,5.25,.15,8.5,3289652),jt(qt,"GRUSELHAUS ALBERSDORF",23,3.41,-50+4.39,9.2,1.03,0,"#561416");for(let s=0;s<8;s++){const r=16.2+s*2.23,o=-50+5.9+s%2*.48;D(r,.31,o,.74,.62,.7,ce,je),D(r,.65,o,.1,.18,.1,ze);for(const a of[-1,1])D(r+a*.105,.38,o+.311,.09,.11,.08,Jt).rotation.z=a*.48;D(r,.23,o+.312,.21,.05,.06,Jt)}for(const s of[-1,1])us(25+s*14,-51)}E2();D(-29,.025,-5,15,.05,15,Dt);for(let n=0;n<48;n++){const t=n*et/24;D(-29+6*Math.cos(t),.067,-5+6*Math.sin(t),.3,.025,.78,wt).rotation.y=-t}for(const n of[-1,1])D(-29+n*1.6,.062,-5,.74,.025,5,16762165);D(-29,.063,-5,3.6,.026,.72,16762165);function id(n,t,e,i=!1){const s=Math.ceil(e/3);for(let r=0;r<=s;r++){const o=e*(r/s-.5);D(n+(i?0:o),.7,t+(i?o:0),.18,1.4,.18,ze)}for(const r of[.5,1.09])D(n,r,t,i?.12:e,.17,i?e:.12,ss);ii.push([n,t,i?.1:e/2,i?e/2:.1,1.5])}for(const[n,t,e,i]of[[38,31,26,32],[72,27,26,24],[72,58,26,24]]){const s=(e-8)/2;for(const r of[-1,1]){id(n+r*e/2,t,i,!0);for(const o of[-1,1])id(n+r*(s+8)/2,t+o*i/2,s)}if(n===38){D(n,.02,t,e,.04,i,15121283),jt(qt,"REITPLATZ",n+8,1.55,14.86,5,1,et);for(const r of[-1,1])for(let o=0;o<5;o++)D(n+r*8,.09,25+o*2,3,.14,.18,o%2?wt:ce)}else{for(let r=0;r<4;r++)D(n+9,.39,t+r*1.4,1.5,.78,1.2,14656316);D(n-9,.31,t,1.36,.62,3.25,ze),D(n-9,.64,t,1.16,.05,3,5548751)}}jt(qt,"TRUCKS  /  REITWEG",20,2,23,7,1.16,et);for(let n=32;n<121;n+=8)D(11,.7,n,.17,1.4,.17,ze),D(11,1.18,n,.21,.22,.21,ce);jt(qt,"JAGDHÜTTE",45,2,116,6,1.1,et/2);const b2=new xi(.5,1,9);for(let n=0;n<1780;n++){const t=55+Ie()*172,e=80+Ie()*450;if(t>102&&t<174&&e>510||cu(t,e)||_c(t,e)<7||e>222&&Math.abs(t-ou(e))<7||Math.hypot(t-88,e-122)<13||Math.abs(e-au(t))<6||t<60&&e<107)continue;const i=5+Ie()*7;xe(t,e,.49,.5,i*.65,6305312),ii.push([t,e,1.4,1.4,i+1]);for(let s=0;s<3;s++)D(t,i*(.42+.18*s),e,4.8-s,i*.52,4.8-s,[1590324,2512958,3699531][s],b2)}xe(88,125,10,7,3.7,ze);for(let n=0;n<16;n++)D(88,.13+n*.23,125,10.26,.19,7.22,n%2?7684136:8865316);for(const n of[-1,1])D(88,4.57,125+n*2.16,11.5,.27,5.04,3622707).rotation.x=n*.49,D(88+n*3,2,121.31,1.74,1.55,.24,ss),D(88+n*3,2,121.16,1.52,1.31,.1,16756802),D(88+n*3,2,121.09,.1,1.32,.08,ze),D(88+n*3,2,121.09,1.52,.1,.08,ze);for(let n=0;n<12;n++)D(88,3.7+n*.16,125,10,.16,7-n*.56,ze);ii.push([88,125,5.7,4.5,6.5]);D(88,1.38,121.26,1.65,2.76,.22,4203545);D(88.56,1.26,121.12,.12,.12,.14,16764525);D(88,.09,120.66,3,.18,1.58,ze);D(91.4,5.51,125,.78,2.17,.9,Dt);jt(qt,"JAGDHÜTTE",88,3,121,4.2,.78,et,"#164937");jt(qt,"JAGDHÜTTE",45,2,116,6,1.1,-et/2);for(const[n,t]of[[45,116],[20,23]])D(n,1,t,.16,2,.16,ze);function lp(n,t,e,i){const s=he(n,t);D(n,s+.51,t,i?.22:e,1.1,i?e:.22,Dt),D(n,s+1.09,t,i?.28:e,.13,i?e:.28,ce),D(n,s+.67,t,i?.3:1.55,.28,i?1.55:.3,wt)}for(const n of[Hn.west,Hn.east])for(let t=Hn.north;t<Hn.south;t+=5)lp(n,t+2.5,5,!0);for(const n of[Hn.north,Hn.south])for(let t=Hn.west;t<Hn.east;t+=5)lp(t+2.5,n,5,!1);function vc(n,t,e,i=!1){for(let s=-e/2;s<=e/2;s+=2)D(n+(i?0:s),8.94,t+(i?s:0),.16,1.08,.16,Dt);for(const s of[.3,1.06])D(n,8.4+s,t,i?.18:e,.16,i?e:.18,ce)}vc(-15,-4.5,15,!0);vc(15,0,24,!0);vc(0,12,30);vc(0,-12,30);const _o=2280424,rs=15157046,Mc=1476477,yc=5.6,Sc=9,lu=Math.atan(yc/Sc);D(-5.5,13.83,0,19,.34,24,Dt);for(const n of[-1,1]){D(9.5,13.83,n*8.25,11,.34,7.5,Dt),n>0?D(n*14.8,14,0,.32,11.2,24,4216422):(D(-14.8,14,-4.5,.32,11.2,15,4216422),D(-14.8,16.8,7,.32,5.6,10,4216422));for(const t of[-11.8,-5,n>0?5:3,11.8])D(n*14.5,14,t,.52,11.2,.52,1780793);for(const t of[n>0?8.7:14,14.3,19.5])D(n*15,t,0,.25,.32,24,ce);for(const t of[-7,0,7])for(const e of[-9,-2,9])D(e,19.32,t,5,.09,.36,wt),(e<0||t!==0)&&D(e,13.57,t,5,.09,.36,wt);D(0,14.53,n*11.9,30,1.06,.22,Dt),D(0,15.08,n*11.9,30,.1,.24,ce),D(0,19.1,n*11.9,30,1,.42,Dt),jt(qt,"02  /  SERVICE",0,19.1,n*12.14,10,1.22,n<0?et:0),jt(qt,"01  /  WASCHHALLE",0,13.33,n*12.14,10,1.22,n<0?et:0)}D(0,19.6,0,30.5,.4,24.5,Dt);D(13.45,13.83,0,3.1,.34,9,Dt);D(8,11.04,0,8,.32,Math.hypot(Sc,yc),6518918).rotation.x=lu;for(const n of[4,12])D(n,11.2,0,.18,5.6,9,Dt),D(n,11.9,0,.2,.22,Math.hypot(Sc,yc),ce).rotation.x=lu,D(n,14.56,0,.19,1.12,9,Dt),D(n,15.15,0,.22,.11,9,ce);D(8,14.55,4.5,8,1.1,.22,Dt);jt(qt,"↑  SERVICE",8,13.35,4.74,7.5,1.2);jt(qt,"↓  WÄSCHE",8,18.3,-4.55,7,1,et);for(let n=-3;n<=3;n++)for(const t of[6.6,9.4])D(t,11.24-n*yc/Sc,n,.25,.05,.79,wt).rotation.x=lu;jt(qt,"←  ZUM SERVICE",-7.5,11.38,11.65,7,1.12,et);jt(qt,"WERKSTATT  ←",8,16.75,-11.65,7,1.12);jt(qt,"ZUR AUSFAHRT  →",8,11.38,11.65,7,1.12,et);for(const n of[-7.5,8])for(const t of[-1,1])D(n+t*3,10.05,11.77,.12,3.3,.12,Dt);for(const n of[-1,1])D(8+n*3,15.4,-11.77,.12,2.8,.12,Dt);const hp=[],dr=new Xn(.5,.5,1,20);for(const n of[-1,1]){for(const e of[-3,3])D(-7.5+n*3.1,10.55,e,.46,4.3,.55,_o),D(-7.5,12.67,e,6.65,.45,.6,_o),jt(qt,"WASCHEN",-7.5,12.65,e+n*.34,5,.83,n<0?et:0,"#075266");D(-7.5+n*2.7,8.48,0,.15,.16,7,wt);const t=new fe;re.add(t),hp.push(t),t.position.set(-7.5+n*2.34,10.32,0);for(let e=0;e<14;e++){const i=-1.52+e*.235;G(t,0,i,0,1.42,.235,1.42,e%2?_o:1465506,dr);for(let s=0;s<6;s++){const r=s*et/3+e*.26;G(t,Math.sin(r)*.74,i,Math.cos(r)*.74,.22,.21,.38,e%3?5499133:wt).rotation.y=r}}Qe(t)}const Ec=new fe;re.add(Ec);Ec.visible=!1;const up=new Zo(.5,0),hu=new qo(up,new bn({color:15138047}),90),qa=new qo(up,new bn({color:4377343}),110);hu.frustumCulled=qa.frustumCulled=!1;Ec.add(hu,qa);const Ra=new We;function T2(n,t){if(Ec.visible=t,!!t){hp.forEach((e,i)=>e.rotation.y=(i?1:-1)*n*6);for(const e of[hu,qa]){for(let i=0;i<e.count;i++){const s=e===qa,r=(i*.618+n*(s?1.45:.66))%1,o=i%2?1:-1,a=i*19.7,c=.12+.14*Math.abs(Math.sin(a));Ra.position.set(-7.5+o*(s?2.65-r*1.5:1.91+.48*Math.sin(a)),s?12.32-3.85*r:8.6+.77*Math.sin(et*r),(s?2.88:3.26)*Math.cos(i*3.7)),Ra.scale.set(s?.067:c,s?.41:c,s?.067:c),Ra.updateMatrix(),e.setMatrixAt(i,Ra.matrix)}e.instanceMatrix.needsUpdate=!0}}}for(const n of[-1,1]){const t=-5+n*3.1;D(t,16,0,.52,4,.72,ce),D(t,14.24,0,1,.48,1.22,Dt),D(t,15.7,.39,.27,.54,.11,Jt),D(t,15.79,.46,.12,.12,.06,5635970),D(-5+n*1.4,14.08,0,1.12,.16,6.4,15225386);for(let e=-3;e<=3;e++)D(-5+n*1.4,14.17,e,.92,.035,.16,3423044);D(-5,18.27,n*2.4,6.6,.94,.18,Dt),jt(qt,"HEBEBÜHNE",-5,18.27,2.52*n,6,.84,n<0?et:0)}D(-13.65,14.75,0,1.5,1.5,10,rs);D(-13.65,15.56,0,1.8,.16,10.4,12635090);D(-14.35,17,0,.18,2.55,10,1648691);for(let n=-4;n<=4;n++){for(let t=0;t<3;t++)D(-12.86,14.34+.42*t,n,.1,.1,.73,wt);D(-14.14,17,n,.14,1.35,.14,12045786),D(-14.14,16.37,n,.18,.54,.24,n%2?rs:ce),n%2?D(-14.11,17.64,n,.27,.27,.68,9742779):D(-14.11,17.65,n,.42,.42,.14,wt,new ls(.5,.15,5,10)).rotation.y=et/2}for(const n of[56,66]){const t=n===66,e=t?Mc:2651821;D(n,.04,0,10,.08,12,t?12704726:11244405);for(const i of[-1,1]){xe(n+i*4.8,0,.3,11.8,4.25,t?15789786:ze),D(n,4.27,3*i,10.4,.28,6.28,9322800).rotation.x=i*.14,jt(qt,t?"TIERARZT":"PFLEGEPLATZ",n,3.54,i*6.32,7,.83,i<0?et:0,t?"#10665b":"#294e68"),D(n+i*3.95,.65,0,1.22,1.3,6.4,e),D(n+i*3.95,1.35,0,1.39,.14,6.6,ss);for(let s=-2;s<=2;s++){D(n+i*3.29,.78,s,.07,.07,.68,wt);const r=n+i*3.94;G(qt,r,1.65,s,.31,.48,.31,s%2?wt:e,dr),G(qt,r,1.94,s,.18,.14,.18,s%2?e:wt,dr)}}if(t){for(const i of[-1,1])D(n+3.99,2.55,i*6,.42,1.56,.14,rs),D(n+3.99,2.55,i*6,1.56,.42,.14,rs);D(n-4.5,2.75,0,.21,1.7,2.9,Jt);for(let i=0;i<13;i++)D(n-4.37,2.7+.26*Math.sin(i*1.7),-1.2+i*.2,.04,.08,.23,7864233).rotation.x=.93*Math.cos(i*1.7);for(let i=0;i<4;i++)G(qt,n+3.92,1.56+i*.28,2.65,.59,.27,.59,wt,dr)}else{for(const i of[-1,1]){G(qt,n+i*3.65,.44,4,.92,.88,.92,3235462,dr),G(qt,n+i*3.65,.89,4,.83,.03,.83,5293564,dr);for(let s=0;s<4;s++){D(n+i*4.45,2.66,s-1.6,.17,1.05,.17,ss),D(n+i*4.32,2.15,s-1.6,.33,.31,.71,ce);for(let r=0;r<6;r++)D(n+i*4.05,2.1,s-1.9+r*.11,.29,.26,.055,5452840)}}for(let i=0;i<4;i++)D(n-3.9,1.51+i*.17,2.68,.88,.16,.68,i%2?wt:_o);G(qt,n+4.43,2.6,3.83,1.3,1.3,.22,2538907,new ls(.5,.088,7,22)).rotation.y=et/2}}for(let n=0;n<90;n++){const t=105+Ie()*117,e=17+Ie()*58;cu(t,e)||us(t,e)}for(let n=0;n<4;n++){const t=29+n*6;D(t,4.5,-16,6.1,.3,7,7942953),xe(t,-19,.3,.3,4.5,ze),xe(t-3,-16,.25,6,1.5,ze)}xe(-25,-331,28,14,7,2435622);D(-25,6,-322,29,.45,5,Jt);for(let n=-14;n<=14;n++)D(-25+n,3.2,-323.9,.11,6.4,.21,4344384);for(const n of[-39,-28,-22,-11])D(n,3,-321,.5,6,.5,Dt);jt(qt,"WKST   /   WÄCHTERKASTE",-25,5.25,-320,15,1.4,0,"#191f19");for(const[n,t]of[2,3,5,1,7,8,10].entries()){const e=-37+n*4,i=new L1().load("./"+t+".webp");i.colorSpace=xn;const s=new Me(new ei(3.35,3.35),new bn({map:i,transparent:!0}));s.position.set(e,2.52,-321.8),qt.add(s),D(e,.52,-322,3.6,.98,2,Dt),D(e,4.43,-322,3.2,.08,.28,wt)}for(const n of[-33,-17]){const t=new Me(new ei(10.7,4.4),new Jd({color:12381439,transparent:!0,opacity:.13,depthWrite:!1}));t.position.set(n,2.3,-320.65),qt.add(t)}ii.push([-25,-322,14,1.5,7]);for(let n=0;n<750;n++){const t=234+Ie()*218,e=28+Ie()*408;if(_c(t,e)<8)continue;const i=he(t,e);if(i<29)us(t,e);else{const s=2+Ie()*7;D(t,i,e,s,s*1.35,s,6911610,je).rotation.y=n,ii.push([t,e,s*.38,s*.38,i+s*.7])}}function gi(n,t,e="",i=0){const s=he(n,t);D(n,s+1,t,.2,2,.2,ze),D(n,s+1.65,t,.24,.34,.24,wt),D(n,s+1.65,t,.25,.16,.25,rs),e&&jt(qt,e,n,s+2.35,t,5.4,.95,i,"#154f44")}for(let n=65;n<350;n+=16)gi(n,Fo(n)-4.5),gi(n,gc(n)+4.5);for(let n=249;n<532;n+=17)gi(ou(n)+4.6,n);for(let n=-et/2;n<et/2;n+=.23){const t=(Fo(350)+235)/2;gi(350+(240-t)*Math.cos(n),t+(240-t)*Math.sin(n))}gi(98,Fo(98)+4.8,"BERGPASS ↑",-et/2);gi(143,gc(143)+5,"← SEE   •   STALL ↑",et/2);gi(42,gc(42)+5,"STALL →",et/2);gi(151,244,"SEE ↑",et);gi(420,175,"GIPFELWEG",et);for(let n=0;n<130;n++){const t=-208+Ie()*184,e=163+Ie()*357;hs(t,e)>15&&us(t,e)}for(let n=0;n<400;n++){const t=Ie()*2*et,e=is(t)+8+Ie()*38,i=140+e*Math.sin(t),s=706+e*Math.cos(t);hs(i,s)<13||s>893||s<590&&Math.abs(i-140)<88||us(i,s)}for(const n of[3,11]){for(let t=-39;t<=-15;t+=3)D(t,(t+39)*.35+.53,n,.15,1.06,.15,Dt);for(const t of[.3,1])D(-27,4.2+t,n,25.44,.15,.16,ce).rotation.z=Math.atan(.35)}D(-27,4.04,7,25.44,.32,8,Dt).rotation.z=Math.atan(.35);jt(qt,"WÄSCHE ↑",-38,3,7,7,1,-et/2);for(const n of[-1,1])jt(qt,"ULTIMATIVE GARAGE",0,20.55,n*12.55,24,2.1,n===1?0:et),D(0,20.5,n*12.34,26,2.4,.28,Jt);ii.push([-75,-198.5,1.2,2.4,3],...Array.from({length:6},(n,t)=>[451,-441+t*12,2.4,1.15,1.4]),[448,-429,.7,1.4,3],[455,-411,.55,36,5]);const sd=new Xn(.5,.5,1,14).rotateZ(et/2);for(let n=0;n<4;n++){const t=8.8-n*5.7,e=21.7+n*2.7;D(0,(e+19.8)/2,t,29,e-19.8,5.7,Dt),D(0,e-.18,t+2.86,29,.26,.06,ce);for(let i=0;i<7;i++){const s=(i-3)*4,r=[15086130,16559138,1367980,10178811,1414126,16598651,wt][(n*3+i)%7],o=(n+i)%2,a=o?1.52:.86;D(s,e+a,t,2.18,.69,4.55,r),D(s,e+a+.62,t-.2,1.88,.75,2.21,cn),D(s,e+a+1,t-.2,1.95,.14,2.31,r),D(s,e+a+.37,t+1.6,.41,.06,1.19,wt),D(s,e+a+.53,t-2,2.46,.17,.4,Jt);for(const c of[-1,1]){D(s+c*.74,e+a,t+2.29,.49,.21,.08,wt);for(const l of[-1,1])D(s+c*1.12,e+a/2,t+l*1.45,.64,a,a,Jt,sd),D(s+c*1.46,e+a/2,t+l*1.45,.08,a*.5,a*.5,ce,sd)}}}const xo=16205736,Ir=2549471;for(const[n,t,e,i,s]of cp){xe(n,t,27,15,s,i);for(let r=8;r<s;r+=3)D(n,r,t,27.34,1.84,15.4,cn),D(n,r+.96,t,27.6,.15,15.55,n===-25?Ir:wt);for(let r=-1;r<=1;r++){D(n+r*8,2.72,t+7.61,7.36,5.44,.18,Dt);for(let o=0;o<5;o++)D(n+r*8,.68+o,t+7.73,6.87,.78,.12,r===0?cn:7506074)}if(jt(qt,e,n,6.5,t+7.95,21,1.96),i===xo)for(const r of[-1,1])D(n+8*r,3,t+7.93,2.3,3.8,.26,xo),D(n+8*r,4,t+7.93,4.1,1.3,.28,xo)}for(const n of[-1,1]){const t=new dc(Array.from({length:42},(e,i)=>new L(-25+n*(10+2*Math.cos(i*.52)),6+i,-400+1.2*Math.sin(i*.52))));re.add(new Me(new tu(t,92,.64,9),new ni({color:Ir,emissive:549988}))),D(-25+6*n,47,-410,.32,10,.32,Dt),D(-25+6*n,52,-410,2,2,2,Ir,je)}const w2=[-1,0,1].map((n,t)=>{const e=new fe;re.add(e);const i=[16747029,3922305,xo][t];G(e,0,0,0,3.2,3,2.8,i,je);const s=[];for(const r of[-1,1]){G(e,.59*r,.47,1.21,.86,.88,.42,wt,je),G(e,.59*r,.47,1.46,.38,.55,.3,Jt,je);for(let o=-1;o<=1;o++)s.push(G(e,r*1.88,o*.82,0,2.45,.38,.48,i))}return{g:e,legs:s,side:n}});for(const[n,t]of Wr){D(n,.008,t,34,.016,24,6581882);for(const e of[-1,1]){us(n+e*13,t-8);for(let i=0;i<4;i++)D(n+e*(6+i*3),.028,t+5,.12,.02,6,wt)}xe(n,t,8,4,3.65,16754233),D(n,2,t+2.06,6.9,2.5,.18,Dt),D(n,1.24,t+2.45,7.6,.24,1.2,wt);for(let e=-4;e<=4;e++)D(n+e,3.52,t+1.5,1,.29,3.6,e%2?rs:wt).rotation.x=.15;jt(qt,"POMMES • BURGER",n,4.26,t+2,8,1.21);for(let e=-2;e<=2;e++)D(n+e,1.56,t+2.42,.51,.36,.53,16765532,je),D(n+e,1.57,t+2.42,.54,.11,.58,rs)}function fp(n,t){D(n,1.18,t,.61,.8,.42,Mc),D(n,1.85,t,.52,.56,.52,16760195),D(n,2.16,t,.63,.16,.71,rs);for(const e of[-1,1])D(n+.13*e,1.88,t+.27,.06,.07,.05,Jt),D(n+.36*e,1.28,t+.18,.19,.53,.2,16760195)}Wr.forEach(([n,t])=>fp(n,t+2.08));const Oo=new fe;re.add(Oo);const dp=new Jd({color:4775679,transparent:!0,opacity:.18,depthWrite:!1,side:In}),pp=[];for(const n of[-1,1]){xe(120+n*3.1,535,.15,18,6,2126491).material=dp,xe(120+n*9,535,.36,18,8,1134193),D(120+n*6,.15,535,5.8,.28,18,13741686);for(let t=0;t<40;t++){const e=120+n*(4+Ie()*4),i=527+Ie()*16;D(e,.42,i,1.4,.9,1.2,3764588,je),D(e,1.1,i,.23,1.3+Ie()*2,.18,[4241046,9688677,16154993][t%3]).rotation.z=Ie()-.5}for(let t=0;t<8;t++)D(120+n*3,3,527+t*2.4,.18,6,.22,Dt)}for(const n of[526,544]){for(const t of[-1,1])xe(120+t*6,n,6,.28,8,1141897);D(120,7,n,6,2,.34,Dt),jt(qt,"AQUARIUM",120,5.4,n+(n===526?-.25:.25),11,1.55,n===526?et:0)}D(120,8,535,18,.3,18,1197672);D(120,5.98,535,6,.1,18,Ir).material=dp;for(let n=0;n<8;n++)D(120,5.85,527+n*2.4,6,.12,.17,Ir),D(120,.02,527+n*2.4,5.94,.04,2.34,8829380);for(let n=0;n<80;n++){const t=new fe,e=[ce,Ir,xo,16772198,6396412][n%5];if(Oo.add(t),pp.push(t),n%7===0){G(t,0,0,0,.92,.6,.92,e,new Xs(.5,12,8,0,2*et,0,et/2));for(let i=-2;i<=2;i++)G(t,i*.14,-.38,0,.045,.84,.06,e)}else{G(t,0,0,0,.37,.52,1.09,e,je),G(t,0,0,-.52,.16,.54,.38,e,je);for(const i of[-1,1])G(t,i*.12,.07,.29,.098,.1,.1,Jt,je)}Qe(t)}const Ya=new qo(new Xs(.055,6,4),new bn({color:12779519}),110);Oo.add(Ya);Ya.frustumCulled=!1;const A2=new ye;function R2(n,t){if(w2.forEach(({g:e,legs:i,side:s},r)=>{e.position.set(-25+s*6,23+12*Math.sin(n*.38+r*2),-400.1),i.forEach((o,a)=>o.rotation.z=.51*Math.sin(5*n+a))}),Oo.visible=Math.hypot(t.x-120,t.z-535)<95,!!Oo.visible){pp.forEach((e,i)=>{const s=n*(.26+i%4*.048)+i*2.39,r=i%6===1;e.position.set(r?6*Math.sin(s):(i%2?1:-1)*(5.9+1.52*Math.cos(s)),r?6.99:3.3+1.33*Math.sin(i+n*.64),r?5*Math.cos(s):6.91*Math.sin(s)),e.position.x+=120,e.position.z+=535,e.rotation.y=r?s+et/2:Math.atan2((i%2?-1:1)*1.52*Math.sin(s),6.91*Math.cos(s)),i%7===0&&(e.scale.y=.94+.15*Math.sin(n*3+i))});for(let e=0;e<110;e++)Ya.setMatrixAt(e,A2.makeTranslation(120+(e%2?1:-1)*(3.58+e%5),.55+(n*.92+e*.29)%6.68,527+e*13%16));Ya.instanceMatrix.needsUpdate=!0}}for(const n of[-1,1]){xe(146+n*5,529,.25,9,4.5,ze),xe(146+n*3.6,533.5,2.8,.28,4.5,ze);for(let t=0;t<3;t++){D(146+n*4.5,1+t,529,1,.16,6,ss);for(let e=0;e<5;e++)D(146+n*4.4,1.36+t,527+e,.56,.55,.48,e%2?ce:Mc)}}xe(146,524.5,10,.3,4.5,ze);D(146,4.6,529,11,.4,10,Mc);xe(146,527.8,5,1.2,1.26,ze);fp(146,526.8);jt(qt,"SEE-SHOP",146,3.74,533.8,8,1.32);for(const n of[-1,1])for(let t=546;t<=565;t+=4)D(140+n*1.93,.44,t,.25,.9,.25,ze);for(let n=0;n<44;n++)D(140,.21,544+n*.49,4,.28,.46,n%2?11036224:12815451);for(const n of[545,563])D(138,1,n,1.1,1.1,.22,ce,new ls(.45,.095,8,20));gi(143,545,"BOOT ↑",et);for(let n=0;n<6;n++){const t=153+n*8,e=538+n*1.1;D(t,1.28,e,.12,2.56,.12,ze),D(t,2.64,e,4.4,1.12,4.4,n%2?ce:_o,new xi(.5,1,10)),D(t,.08,e+2,1.5,.1,3,n%2?wt:16756797)}const mp=new ni({color:6698781,roughness:.19,metalness:.18}),gp={value:0};function C2(n){gp.value=n}mp.onBeforeCompile=n=>{n.uniforms.mudTime=gp,n.vertexShader=`varying vec2 clay;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
clay=position.xz;`),n.fragmentShader=`varying vec2 clay; uniform float mudTime;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float drift=sin(clay.x*2.7+sin(clay.y*2.2)+mudTime*.65);
 float streak=sin(clay.y*13.+drift+mudTime)+sin(clay.y*8.-clay.x*2.-mudTime*.7);
 float shine=smoothstep(1.69,2.,streak);
 diffuseColor.rgb*=.88+.12*drift+.08*streak;
 diffuseColor.rgb+=vec3(.18,.13,.09)*shine;`)};const P2=new ni({color:4269849,roughness:.73});for(const[n,t,e,i]of rp)for(const[s,r]of[[1.14,P2],[1,mp]]){const o=new Qh(1e-4,s,48,9).rotateX(-et/2),a=o.attributes.position;for(let l=0;l<a.count;l++){const h=a.getX(l),u=a.getZ(l),f=op(Math.atan2(u,h),n),d=n+e*f*h,x=t+i*f*u;a.setXYZ(l,d,ap(d,x)+(s===1?.06:.018),x)}o.computeVertexNormals();const c=new Me(o,r);c.receiveShadow=!0,re.add(c)}function L2(n,t,e){if(xc(n,t)>.02)return;const i=.42+1.04*Ie(),s=i*(.48+.38*Ie()),r=D(n,he(n,t)-.06,t,i*2,s*2.2,i*1.78,[7954763,6575953,9797997,5786690][e%4],je);r.rotation.y=e*1.82,mc.push([n,t,.35*i,.32*i,s,1,0])}for(let n=0;n<236;n++){const[t,e]=Oi.route(n*Oi.lap/236,6*Math.sin(n*2.14));Math.abs(t)<8&&e<82||L2(t,e,n)}Qe(qt);function _p(n){const t=new Map;for(const e of n){const[i,s,r,o]=e;for(let a=Math.floor((i-r-6)/16);a<=Math.floor((i+r+6)/16);a++)for(let c=Math.floor((s-o-6)/16);c<=Math.floor((s+o+6)/16);c++){const l=a*256+c;t.has(l)||t.set(l,[]),t.get(l).push(e)}}return(e,i)=>t.get(Math.floor(e/16)*256+Math.floor(i/16))||[]}const D2=_p(ii),xp=_p(mc),eo=new L;function kn(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;eo.copy(t),eo[i]=0,eo.normalize();const l=.5*o/(o+a),h=1-eo.angleTo(n)/c;return Math.sign(eo[e])===1?h*l:a/(o+a)+l+l*(1-h)}class uu extends Ws{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new L,l=new L,h=new L(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,x=u.length/6,g=new L,m=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/x)){case 0:g.set(1,0,0),d[M+0]=kn(g,l,"z","y",r,i),d[M+1]=1-kn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[M+0]=1-kn(g,l,"z","y",r,i),d[M+1]=1-kn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[M+0]=1-kn(g,l,"x","z",r,t),d[M+1]=kn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),d[M+0]=1-kn(g,l,"x","z",r,t),d[M+1]=1-kn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),d[M+0]=1-kn(g,l,"x","y",r,t),d[M+1]=1-kn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[M+0]=kn(g,l,"x","y",r,t),d[M+1]=1-kn(g,l,"y","x",r,e);break}}static fromJSON(t){return new uu(t.width,t.height,t.depth,t.segments,t.radius)}}const Pe=new uu(1,1,1,2,.14),rd=new Xn(.5,.5,1,24),Cn=11977164;function Ke(n,t=0,e=0,i=0){const s=new fe;return n.add(s),s.position.set(t,e,i),s}const xt=Ke(re),Us=2109510,He=Ke(xt,0,.92,0);G(He,0,.34,0,.51,.66,.31,Us,Pe);G(He,0,.48,0,.53,.15,.33,ce,Pe);G(He,0,.86,0,.41,.45,.43,wt,Pe);G(He,0,.86,.077,.425,.19,.39,Jt,Pe);G(He,0,.88,0,.093,.45,.45,ce,Pe);jt(He,"MW",0,.29,-.16,.33,.13,et);const fu=[-1,1].map(n=>{const t=Ke(He,n*.33,.56),e=Ke(xt,n*.145,.94),i=Ke(e,0,-.415);return G(t,0,-.18,0,.16,.43,.21,ce,Pe),G(t,0,-.49,.07,.155,.31,.17,Us,Pe).rotation.x=-.42,G(t,0,-.65,.15,.17,.18,.18,Jt,Pe),G(e,0,-.2,0,.22,.46,.25,Us,Pe),G(i,0,-.2,0,.2,.44,.215,Us,Pe),G(i,0,-.43,.05,.22,.16,.34,Jt,Pe),{arm:t,leg:e,knee:i,s:n}});function vp(n,t){He.position.y=.92+Math.abs(Math.sin(n))*.05*t;for(const{arm:e,leg:i,knee:s,s:r}of fu)e.rotation.x=r*Math.sin(n)*.6*t,i.rotation.x=-e.rotation.x,s.rotation.x=Math.max(0,-r*Math.cos(n))*.85*t}const li=new Xs(.5,16,12),Mh=new xi(.5,1,16);function du(n,t,e,i,s,r){const o=e>0,a=Ke(re,t,0,e),c=Ke(a),l=[],h=o?0:et,u=o?.88:.41,f=o?1.54:1.39,d=o?1.4:.91,x=o?1.49:.53;a.rotation.order="YXZ",a.rotation.y=h;const g=(_,v,T,w,C,A,S=i)=>G(c,_,x+v,T,w,C,A,S,Pe);g(0,-.21,0,1.9,.32,4.36,Jt),g(0,.1,0,2.1,o?.72:.51,4.54);const m=[2,4,5,6,7,9,10,11,13,19].includes(r);if([2,4,5,9,13,19].includes(r)){const _=r===4?1.12:r===5?1.82:1.55,v=o?1.58:r===2?.82:1.17,T=r===4?.22:-.14;G(c,0,x+(o?.48:.31),T,_,v,2.77,cn,li),G(c,0,x+(o?.48:.31),T-.25,_+.04,v+.06,2.38,i,li);for(const w of[-1,1])G(c,w*.92,x+.19,1.42,.51,o?.98:.71,1.97,i,li),g(w*1.04,.22,-.43,.17,.42,1.37,s).rotation.x=.17}if(r===10||r===6){const _=Pe.clone(),v=_.attributes.position;for(let T=0;T<v.count;T++){const w=v.getY(T)+.5;v.setX(T,v.getX(T)*(1-w*.23)),v.setZ(T,v.getZ(T)*(1-w*.52)-w*.085)}_.computeVertexNormals(),G(c,0,x+.66,r===6?-.78:-.15,1.94,r===6?1.05:.63,r===6?1.65:2.86,cn,_),g(0,r===6?1.18:.97,r===6?-.94:-.39,1.56,.11,r===6?.87:1.45,s)}m||(g(0,.49,-.22,1.83,o?.88:r===2?.51:.66,2.13,cn),g(0,o?.97:r===2?.77:.84,-.29,1.86,.13,1.94)),g(0,.05,2.27,1.15,.29,.12,Jt),g(0,-.19,2.29,2.08,.14,.15,Dt);for(const _ of[-1,1]){g(.76*_,.11,2.27,.45,.18,.09,16776144).material.emissive.setHex(16772533),g(.69*_,.08,-2.27,.63,.17,.1,15209250).material.emissive.setHex(10160136),g(.24*_,o?.47:.36,1.52,.23,.04,1.36,s),g(_*1.05,.08,0,.05,.13,4.12,s),m||(g(_*.87,.58,-1.15,.15,o?.8:.51,.19),g(_*.86,.55,.72,.11,o?.84:.46,.14).rotation.x=-.27),g(_,.48,.42,.3,.11,.21,Jt),g(.6*_,-.22,-2.32,.19,.19,.31,Cn),o?(g(.9*_,.56,-1.48,.18,1.22,.19,Cn),g(.9*_,1.14,-1.48,.2,.08,.2,Jt),g(.76*_,-.46,0,.16,.15,3.8,s)):(g(.73*_,.55,-1.91,.1,r===2?.84:.55,.12,Dt),g(_*1.05,-.16,0,.14,.09,4,s));for(const v of[-1,1]){let T=function(C,A,S,E){G(w,_*C,0,0,A,S,A,E,rd).rotation.z=et/2};const w=Ke(a,_*d,u,v*f);l.push(w),T(0,1.93*u,o?.86:.39,Jt),T(o?.44:.2,u*1.15,.045,Dt),T(o?.47:.23,u*.92,.05,s),T(o?.5:.26,u*.52,.06,Jt);for(let C=0;C<20;C++){const A=C*et/10;o&&G(w,0,u*.95*Math.cos(A),u*.95*Math.sin(A),.92,.1,.18,2303275).rotation.set(A,.24*(C%2?1:-1),0),C%4===0&&(G(w,(o?.54:.3)*_,.33*u*Math.cos(A),.33*u*Math.sin(A),.04,u*.34,.08,Cn).rotation.x=A)}Qe(w),o&&(g(_*.78,-.52,v*f,.21,.9,.21,s).rotation.z=_*.35,g(_,-.56,v*.86,.13,.12,1.9,Cn).rotation.x=v*.31)}o&&g(0,u-x,_*f,2.9,.22,.22,Dt)}if(o||g(0,r===2?.98:.8,-1.95,2.42,.09,.46,s),r===3&&g(0,.46,1.25,.78,.28,.7,Jt),r===1)for(let _=-2;_<=2;_++)g(_*.32,1.16,.46,.26,.23,.19,16776144);const p=(_,v,T,w,C,A=0)=>{G(c,_,x+v,T,w*.39,w,w*.39,C,Mh).rotation.z=A},M=(_,v,T,w)=>{for(const[C,A,S]of[[0,1,Dt],[-.65,.85,Cn],[-.71,.66,s],[-.77,.38,wt]]){const E=G(c,_,x+v,T+C*w,w*A,C===0?1.32*w:.1,w*A,S,rd);E.rotation.x=et/2}};for(const _ of[-1,1])switch(r){case 0:g(_*.94,.75,-1.34,.14,1.3,.16,Jt).rotation.x=.55,g(_*.8,.58,-1.84,.22,.35,.85,Jt);break;case 1:for(let v=0;v<4;v++)p(_*.98,.73,-1.8+v*.35,.7,s,-_*.55);break;case 2:g(_*1.04,.81,-1.86,.11,.62,.7,s).rotation.z=-_*.32;break;case 3:for(let v=0;v<3;v++)g(_*1.09,.22,-.92+v*.22,.12,.43,.09,Jt).rotation.x=-.44;break;case 4:M(_*1.08,.54,-1.54,.9),g(_*1.19,.97,-1.8,.1,1.06,.86,s).rotation.z=-_*.33;break;case 5:g(_*1.21,.42,-.57,.92,.16,2.38,s).rotation.set(.21,-_*.35,_*.28),g(_*.67,.51,1.72,.44,.16,1.55).rotation.x=.19;break;case 6:for(let v=0;v<4;v++)g(_*(.55+v*.12),.76,.98+v*.27,.17,.94,.18,Cn).rotation.z=-_*.5;g(_*1.13,.09,-.13,.2,.24,1.74,Cn);break;case 7:G(c,_*.67,x+.25,-1.56,1.24,1.34,1.6,s,li),M(_*.7,.32,-1.99,.53);break;case 8:for(let v=0;v<2;v++)g(_*(.2+v*.4),.46,2.18,.35,.36,.25,16776144);g(_*.91,1.06,0,.09,.13,2.05,Cn);break;case 9:for(let v=0;v<6;v++)p(_*.87,.53,-2+v*.38,.86-v*.07,s,-_*.85);break;case 10:for(let v=0;v<6;v++)g(_*1.09,.13,-1.08+v*.38,.12,.49,.15,s).rotation.x=.54;M(_*.84,.47,-1.79,.54);break;case 11:G(c,_*.5,x+.7,-.53,.1,.1,.1,Cn,new ls(3.9,.7,6,20)),g(_*.52,.49,-.13,.59,.65,.3,Jt);break;case 12:g(_*1.08,1.06,.2,.96,.29,.37,wt).rotation.z=_*.31,p(_*1.55,1.57,.2,1.05,wt,-_*.28),g(_*.83,.14,2.43,.22,.87,.19,Dt);break;case 13:for(let v=0;v<7;v++)p(_*1.05,.05,-.27+v*.36,.41,wt,et);g(_*1.05,.43,1.58,.18,.21,.56,Jt).rotation.x=.33,g(_*1.29,.53,-1.74,1.04,.11,.95,s).rotation.y=-_*.58;break;case 14:g(_*.59,1.25,.25,.83,.3,.43,_>0?2124799:16719904);for(let v=0;v<6;v++)g(_*1.05,.81,-2+v*.19,.12,.86,.06,Cn);break;case 15:g(_*1.14,.28,2.25,.47,.54,.97,s).rotation.y=_*.39,p(_*.98,.36,2.73,.63,wt,et);break;case 16:for(let v=0;v<4;v++)p(_*.68,1.03,-2+v*.29,1.5-v*.24,v%2?wt:s,_*.31);break;case 17:g(_*.94,1.21,-.5,.1,.24,2.36,Dt),g(_*.55,1.41,-.39,.83,.41,1.1,s),g(_*.91,.38,2.37,.17,1.16,.19,Dt);break;case 18:for(let v=0;v<3;v++)g(_*.86,1.29,-1.67+v*.51,.17,1.61,.39,s).rotation.set(-.37,0,-_*.58);break;case 19:M(_*.89,1,-1.76,1.14),g(_*.89,.98,-.84,.49,.53,.9,Dt)}switch(r){case 0:g(0,1.25,-1.05,2,.14,.15,Jt);break;case 3:g(0,.69,1.26,.83,.25,.53,Cn);break;case 6:g(0,.63,1.37,1,.57,1.2,Jt);break;case 7:G(c,0,x+.56,.15,1.91,1.58,2.3,cn,li);break;case 8:g(0,.99,-.07,1.23,.22,.68,s);break;case 9:for(let _=0;_<5;_++)p(0,1.12,-1+_*.35,1-_*.12,s);break;case 10:g(0,.41,1.44,1.97,.1,1.46,Jt).rotation.x=.13;break;case 11:g(0,.54,.68,1.85,.46,.12,cn).rotation.x=-.35;break;case 12:g(0,.26,2.48,1.79,.17,.15,Dt);break;case 13:p(0,1.52,-.65,1.51,s);break;case 14:g(0,.81,-1.57,2.06,1.08,1.4),g(0,1.44,-1.52,1.95,.16,1.54,wt);break;case 15:for(let _=0;_<8;_++)g(0,.56+_*.29,-1.83-.46*Math.sin(_*.72),.39,.47,.47,_%2?s:Jt);p(0,2.39,-1.13,.94,s,et);break;case 16:g(0,.09,2.54,2.95,.89,.23,Cn).rotation.x=-.35;break;case 17:g(0,1.13,-.51,2.04,.14,2.42,Dt);break;case 18:for(let _=0;_<3;_++)g(0,.49,1+_*.48,2.1,.07,.22,s);break;case 19:M(0,1.46,-1.63,.93)}if(r>=20){for(const _ of[-1,1])g(_*.83,1.22,-1.7,.1,.76,1,s).rotation.x=.4,r%2?M(_*.66,1,-1.9,.45):g(_*.97,.72,.26,.23,.19,3.8,s);r%4<2&&g(0,1.61,-1.85,2.4,.13,.65,s)}return jt(c,n,0,x+.1,-2.29,.71,.18,et),Qe(c),{name:n,root:a,wheels:l,yaw:h,truck:o,r:u,radius:o?2.36:2.08,home:new L(t,0,e)}}const Mp=[["TITAN",ce,Jt,25],["VORTEX",5846476,12648248,28],["PULSE",314843,16722032,40],["FURY",13506858,wt,35],["JETSTREAM",3162589,16751127,44],["MANTA",51603,5514924,41],["HELLFIRE",16728112,16763682,38],["BUBBLE GUM",16737468,4520444,34],["DUST DEVIL",16759314,Jt,36],["DRAGON",3521381,16735010,39],["LASER",2630213,1370874,43],["SUNSET",14762370,16758304,37],["EL TORO",11148578,16758308,27],["REEF",1472718,8579836,29],["RESCUE",15738409,wt,26],["SKORPION",3352128,16726173,28],["FROST",6327020,9175030,24],["SAFARI",3567686,16759848,27],["HORNET",16759817,Jt,30],["NOVA",6764252,4716287,32],["BISON",9983028,16763715,31],["VIPER",3305808,12451638,30],["TUNDRA",12904191,3373021,30],["RAVEN",3223628,15479791,33],["ORBIT",13465583,2293502,42],["BLITZ",16627734,2173235,46],["CORAL",15353661,16764330,38],["GECKO",6016309,862517,41]],zo=Mp.map(([n,t,e,i],s)=>{const r=s<2||s>=12&&s<24,o=du(n,s===1||s===3?-6:6,r?6:-6,t,e,s);return s>=4&&o.root.removeFromParent(),{...o,max:i,color:t,accent:e}}),Li=zo.slice(0,4),Za=document.createElement("canvas");Za.width=Za.height=128;const pu=Za.getContext("2d"),bc=pu.createRadialGradient(64,64,5,64,64,64);bc.addColorStop(0,"#000c");bc.addColorStop(.6,"#0008");bc.addColorStop(1,"#0000");pu.fillStyle=bc;pu.fillRect(0,0,128,128);const yp=new bn({map:new Zh(Za),transparent:!0,depthWrite:!1});for(const n of[xt,...zo.map(t=>t.root)]){const t=new Me(new ei(n===xt?1.4:5,n===xt?1:6.4),yp);t.rotation.x=-et/2,t.position.y=n===xt?.022:.08,n.add(t)}function co(n){vp(0,0);for(const{arm:t,leg:e,knee:i,s}of fu)e.position.x=s*(n?.31:.145),e.rotation.z=n?s*.38:0,e.rotation.x=n?-.75:0,i.rotation.x=n?1:0,t.rotation.x=n?-.84:0}function Sp(n,t,e,i,s,r){const o=Ke(re,29+6*[0,1,3,2][n],0,-2.25),a=Ke(o),c=Ke(a,0,1.47,.53),l=16234291,h=2630187,u=6107166,f=(M,_,v,T,w,C,A,S)=>G(M,_,v,T,w,C,A,S,li);f(a,0,1.31,0,.84,.83,1.99,e),f(a,0,1.35,-.61,.85,.85,.91,e),f(a,0,1.56,0,.94,.46,.91,s),G(a,0,1.77,0,.72,.15,.62,u,Pe),f(c,0,.33,.28,.52,1.32,.66,e).rotation.x=.49,f(c,0,.85,.58,.47,.52,.67,e),f(c,0,.72,.84,.37,.38,.72,e).rotation.x=.48,f(c,0,.58,1.1,.39,.33,.34,n?15318999:5515808),f(c,0,.64,1,.415,.375,.095,u).rotation.x=.4,(n===1||n===2)&&(G(c,0,1.28,.92,.17,.73,.17,l,Mh).rotation.x=.52);for(let M=0;M<8;M++){const _=n?[i,s,r,16777215,r,s,i,r][M]:i;f(c,0,.15+M*.114,-.12+M*.071,.29,.45,.21,_).rotation.x=.28,f(a,(M%3-1)*.063,1.48-M*.12,-1-M*.047,.23,.49,.25,_).rotation.x=.32}const d=[],x=[];for(const M of[-1,1]){G(c,M*.15,1.17,.49,.15,.33,.15,e,Mh).rotation.z=-M*.18;for(let _=0;_<4;_++){const v=[i,s,r,wt][_];n?(f(c,M*.16,.18+_*.22,-.06+_*.098,.19,.53,.31,v).rotation.x=.44,G(a,M*.399,1.46,-.57-_*.084,.045,.12,.12,v,Pe).rotation.x=.785):t==="Flocke"&&f(a,M*.378,1.4+_%2*.1,-.38-_*.13,.09,.15,.13,i)}f(c,M*.207,.907,.74,.087,.11,.11,Jt),f(c,M*.113,.61,1.231,.055,.06,.053,h);for(const _ of[-1,1]){const v=Ke(o,M*.245,1.35,_*.615),T=Ke(v,0,-.64,0);f(v,0,-.22,0,.31,.89,_<0?.46:.34,e),f(T,0,-.28,0,.155,.74,.18,e),f(T,0,-.49,0,.17,.25,.19,wt),G(T,0,-.615,.035,.194,.17,.26,h,Pe),d.push({leg:v,shin:T,s:M,t:_})}if(n>=2){const _=Ke(a,M*.35,1.55,.28);for(let v=0;v<10;v++){const T=f(_,M*(.42+.157*v),.03*v,-.56+v*.085,.44,.17,1.55-v*.045,[i,s,r,wt,s][v%5]);T.rotation.y=-M*(.12+v*.088)}f(_,M*.87,.17,.09,1.8,.33,.64,i).rotation.z=M*.16,Qe(_),x.push({wing:_,s:M})}}Qe(c),Qe(a);const g=new Me(new ei(2.2,3.2),yp);g.rotation.x=-et/2,g.position.y=.065,o.add(g);let m=0;function p(M,_,v){m+=M*(v?6:3+_*9),g.visible=!v,a.position.y=v?.065*Math.sin(m):.06*_*Math.abs(Math.sin(m)),c.rotation.x=.075*Math.cos(m)*_;for(const{leg:T,shin:w,s:C,t:A}of d){const S=Math.sin(m)*C*A;T.rotation.x=v?.4:.52*_*S,w.rotation.x=v?.62:Math.max(0,Math.cos(m)*C*A)*_*.67}for(const{wing:T,s:w}of x)T.scale.x=v?1:.48,T.rotation.z=w*(v?.56*Math.sin(m):.3),T.rotation.y=w*(v?0:1.26)}return p(0,0,!1),{name:t,root:o,animate:p,head:c,home:o.position.clone(),yaw:0,radius:1.49,canFly:n>=2}}const I2=[[0,"Karamell",12081961,4334377,15642195,16774352],[1,"Regenbogen",16775418,16721547,320506,16762402],[2,"Sternenwind",14281471,7823839,839660,16743111],[0,"Flocke",15656660,9071956,14591304,16777215],[0,"Mitternacht",2697280,1381925,7821720,13283839],[1,"Zuckerwatte",16750538,10367743,16775027,6750199],[1,"Meeresglanz",5237207,1334015,15547326,12975941],[1,"Sonnenfunke",16764230,16727334,16397749,7548415],[2,"Mondlicht",5849783,2748159,16735219,16770409],[2,"Morgenrot",16743796,16768563,15344782,9718781],[3,"Wolkenweiß",16776954,16107092,16772533,11460607],[3,"Gewitter",3290961,10520314,5676031,14011647],[3,"Koralle",16757147,11870296,16741972,16771714]],$a=I2.map(([n,t,e,i,s,r],o)=>{const a=Sp(n,t,e,i,s,r);return o>=3&&a.root.removeFromParent(),{...a,index:n,color:e,accent:i}}),U2=[...$a.slice(0,3),$a[10]];re.add($a[10].root);function _l(n,t,e,i){const s=new fe,r=Ke(s),o=Ke(s,0,2.88,0),a=Ke(s,.18,1.9,-3.56),c=(h,u,f,d,x,g,m=t)=>G(r,h,u,f,d,x,g,m,Pe);s.position.set(-29,0,-5),G(r,0,1.41,.4,2.04,1.93,3.8,t,li),G(r,0,1.56,1,1.98,1.6,2.84,cn,li),c(0,1.51,-1.96,.28,.33,3.42).rotation.x=.13,c(0,1.99,-3.48,.15,1.4,.58,e).rotation.x=-.25,c(0,1.64,-3,1.9,.12,.43,e),c(0,2.47,-.15,1.02,.37,1.92),c(0,2.66,0,.19,.52,.19,Dt),c(0,1.66,2.29,.062,1.12,.08,Dt).rotation.x=-.36,c(0,.84,1.81,.39,.2,.29,wt);for(const h of[-1,1]){c(h*.92,.11,.31,.11,.16,3.14,Dt),c(h*.92,.21,1.92,.11,.16,.51,Dt).rotation.x=-.42;for(const u of[-1,1])c(h*.76,.45,.28+u*.83,.09,.91,.11,Dt).rotation.z=h*.48;c(h*.946,1.42,.19,.09,1.08,1.24),c(h*.99,1.63,.19,.07,.56,.98,cn),c(h*1.01,1.14,.24,.055,.15,1.26,e),i===0?(c(h*1.08,1,-.38,.05,.54,.17,wt),c(h*1.08,1,-.38,.05,.17,.54,wt)):i===1?(c(h*1.13,.97,-.38,1.15,.12,.66,e).rotation.z=h*.28,G(r,h*1.33,1.19,-.4,.52,.56,1.8,t,li)):(G(r,h*.93,.24,.36,.53,.52,3.44,e,li),c(h*.51,2.42,-.45,.42,.48,1.68,Dt))}for(let h=0;h<3+i;h++){const u=Ke(o);u.rotation.y=h*2*et/(3+i),G(u,1.56,0,0,3.09,.045,.18,Jt),G(u,3,0,0,.27,.055,.19,e)}for(let h=0;h<2;h++)G(a,0,0,0,.06,1.36,.1,Jt).rotation.x=h*et/2;Qe(r);function l(h,u,f){o.rotation.y+=h*(f?33:5),a.rotation.x+=h*(f?53:8)}return{root:s,home:s.position.clone(),yaw:0,name:n,color:t,accent:e,index:4,canFly:!0,radius:3.72,animate:l}}const Ep=[_l("Lifeguard",15348518,wt,0),_l("Falke",2109264,3996916,1),_l("Seestern",16756001,1663660,2)],Ur=[...U2,Ep[0]];re.add(Ur[4].root);function N2(n){const[t,e,i]=Mp[[12,14,18][n]];return du(t,6,6,e,i,[12,14,18][n])}function Zi(n){const t=n;return t.material=t.material.clone(),t.material.color}const mu=[Zi(He.children[0])],bp=[],F2=Zi(He.children[1]);for(const{arm:n,leg:t,knee:e}of fu)mu.push(Zi(n.children[0]),Zi(n.children[1])),bp.push(Zi(t.children[1]),Zi(e.children[0]));for(const n of He.children.slice(2,5))n.visible=!1;G(He,0,.86,0,.43,.45,.44,16039054,Pe);G(He,0,.775,.222,.086,.016,.012,8731690,Pe);const Tp=[];function Ka(n,t,e,i,s,r){const o=G(He,n,t,e,i,s,r,Jt,Pe);return Tp.push(Zi(o)),o}const O2=Ka(0,1.04,0,.47,.16,.48),od=Ka(0,.92,-.19,.47,.34,.17),z2=[-1,1].map(n=>{G(He,n*.092,.86,.22,.043,.063,.023,Jt,Pe),G(He,n*.087,.877,.234,.012,.014,.006,wt);const t=Ka(n*.275,.77,-.085,.14,.53,.18);t.rotation.z=n*.16;const e=Ka(n*.204,.935,.111,.071,.18,.16),i=G(He,n*.25,.965,-.085,.15,.07,.19,ce,Pe);return{braid:t,bang:e,tie:i}}),wp=G(He,0,1.112,0,.521,.183,.522,Us,Pe),Ap=G(He,0,1.054,.285,.526,.055,.26,Us,Pe),yh=G(He,0,.615,-.117,.6,.24,.42,Us,Pe),B2=G(He,0,1.128,.261,.125,.076,.013,wt,Pe),k2=[-1,1].map(n=>G(He,n*.075,.457,.175,.017,.19,.02,wt));mu.push(...[wp,Ap,yh].map(Zi));function H2(n,t,e,i,s){mu.forEach(r=>r.setHex(i)),Tp.forEach(r=>r.setHex(t)),bp.forEach(r=>r.setHex(s===2?i:2571349)),F2.setHex(s===1?i:s===2?wt:ce),wp.visible=Ap.visible=B2.visible=e===0,yh.visible=s===1,k2.forEach(r=>r.visible=yh.visible),od.scale.y=e===1?.73:.34,od.position.y=e===1?.72:.92,O2.scale.x=n?.5:.47;for(const{braid:r,bang:o,tie:a}of z2)r.visible=a.visible=e===2,o.scale.y=e===1?.64:n?.36:.15,o.position.y=1.02-o.scale.y/2,o.position.x=Math.sign(o.position.x)*(n?.229:.205)}function gu(n,t,e,i,s){const r=du(n,t,e,i,wt,s);return r.yaw=r.root.rotation.y=0,{...r,color:i,accent:wt,max:38}}const V2=gu("FLASH",450,-334,16738343,24),os=gu("Polizei",-39,-198,1205716,3),Qn=gu("Feuerwehr",-26,-198,15020075,2),Ja=[V2,os,Qn];for(const n of[Qn,os]){const t=n.root,e=n===Qn;if(e){G(t,0,1.72,-.67,2.1,1.95,2.96,13182504);for(const i of[-1,1]){G(t,i*1.06,1.7,-.7,.06,1.46,2.44,Cn);for(let s=0;s<7;s++)G(t,i*1.1,1.1+s*.2,-.7,.04,.034,2.4,Dt);G(t,i*.4,2.8,-.25,.1,.1,3.8,wt)}for(let i=0;i<11;i++)G(t,0,2.8,-2+i*.34,.8,.08,.08,wt);G(t,0,1.77,1.26,2,1.62,1.03,15546927),G(t,0,2.05,1.8,1.9,.8,.08,cn)}for(const i of[-1,1]){G(t,i*1.12,1,0,.05,.38,3.7,e?16771584:wt),jt(t,e?"112":"POLIZEI",i*1.16,1.05,0,1.76,.36,i*et/2);const s=G(t,i*.58,e?2.83:1.88,e?1.26:0,.74,.3,.44,2255850);s.name=i===1?"right":"left",s.material=new bn({color:2112175})}}const Rp=["auto","v8","marine","rotor","pony","whinny","f1"],Tc=new Map;let yn,Qi=0,Sh="city",Eh="";const ja=document.getElementById("sound");function wc(){const n=document.hidden||!document.getElementById("portal").hidden,t=Sh+Qi+n;if(Eh!==t){Eh=t;for(const[e,i]of Tc){const s=!n&&Qi===0&&Sh===e?.53:0;i.gain.gain.setTargetAtTime(s,i.gain.context.currentTime,e==="skid"||Qi!==0||n?.035:.48)}}}async function G2(n,t){const e=await fetch("./audio/"+t+".mp3");if(!e.ok)throw Error(t);const i=await n.decodeAudioData(await e.arrayBuffer()),s=n.createBufferSource(),r=n.createGain();r.gain.value=0,s.buffer=i,s.loop=!0,s.connect(r).connect(n.destination),t!=="whinny"&&s.start(),Tc.set(t,{source:s,gain:r}),Eh="",wc()}function Cp(){if(!window.AudioContext){ja.hidden=!0;return}if(!yn){const n=yn=new AudioContext;for(const t of["city","skid","metal","ride",...Rp])G2(n,t).catch(()=>{ja.title="Ton konnte nicht vollständig geladen werden"})}yn.resume().catch(()=>{})}document.addEventListener("visibilitychange",()=>{document.hidden?yn?.suspend():yn&&Qi!==2&&yn.resume().catch(()=>{}),wc()});function W2(n,t,e){wc();const i=Tc.get("skid");if(!i)return;const s=i.gain.context.currentTime;i.gain.gain.setTargetAtTime(Qi===2||e||document.hidden?0:t*.65,s,.055),i.source.playbackRate.setTargetAtTime(.87+.25*t,s,.08)}let ad=0;function X2(n,t,e,i){if(!yn)return;const s=yn.currentTime;for(const r of Rp){const o=Tc.get(r);if(!o)continue;const a=Qi!==2&&!e&&!document.hidden;if(r==="whinny"){if(a&&i&&s>ad){ad=s+12+Math.random()*22;const l=yn.createBufferSource();l.buffer=o.source.buffer,l.connect(o.gain),l.start()}o.gain.gain.setTargetAtTime(a&&i?.34:0,s,.08);continue}const c=r==="pony"?.52+Math.abs(t)*.062:r==="rotor"?1:.66+Math.min(.94,Math.abs(t)/(r==="f1"?48:33));o.source.playbackRate.setTargetAtTime(c,s,.15),o.gain.gain.setTargetAtTime(a&&n===r&&(r!=="pony"||Math.abs(t)>.45)?.41:0,s,.08)}}const Qa=document.getElementById("radio");ja.onclick=()=>Qa.hidden=!Qa.hidden;["1 · City-Action","2 · Offroad-Metal","3 · Reitmusik","Nur Effekte","Ton aus"].forEach((n,t)=>{const e=document.createElement("button");e.textContent=n,Qa.append(e),e.onclick=()=>{Qi=t<3?0:t-2,t<3&&(Sh=["city","metal","ride"][t]),Qa.hidden=!0,ja.textContent=t<3?"♫ Radio "+(t+1):n,Cp(),wc()}});let no;function Pp(n){if(!yn)return;if(n&&!no){const e=yn.createOscillator(),i=yn.createGain();i.gain.value=0,e.type="triangle",e.connect(i).connect(yn.destination),e.start(),no={tone:e,level:i}}if(!no)return;const t=yn.currentTime;no.tone.frequency.value=Math.floor(t*2)%2?440:585,no.level.gain.setTargetAtTime(n&&!document.hidden&&Qi!==2?.18:0,t,.03)}const ks=n=>document.getElementById(n),Xr=document.createElement("div");Xr.id="response";Xr.innerHTML='<div id="dispatch"></div><button id="beacon">Blaulicht</button><button id="horn">Martinshorn</button><button id="help"></button>';document.body.append(Xr);Xr.hidden=!0;const fs=new fe,as=new fe,Ri=new fe,$i=new fe;re.add(fs,$i);fs.add(as,Ri);G(as,0,.7,0,4,1.1,2,15905059);G(as,.36,1.52,0,2.1,.8,1.78,3490659);G(as,-1.62,1.56,0,1.14,.12,2,16748050).rotation.z=.88;for(const n of[-1,1])for(const t of[-1,1])G(as,n*1.35,.46,t*.98,.75,.75,.3,1185830,new Xn(.5,.5,1,14).rotateX(Math.PI/2));for(let n=0;n<5;n++)G(as,n*1.8-3.6,.6,2,.75,1.2,.75,16737587,new xi(.5,1,10)),G(as,n*1.8-3.6,.52,2,.47,.21,.47,16777215);for(let n=0;n<17;n++){const t=G(Ri,Math.sin(n*8)*3,0,Math.cos(n*23)*1.5,1.7,1,1.7,16748312,new xi(.65,1,7));t.material=new bn({color:[16736294,16756244,16768312][n%3]})}for(let n=0;n<40;n++)G($i,0,0,0,.38,.38,.38,n%3?3788031:11534335,new Zo(.5));const Ac=new fe;fs.add(Ac);G(Ac,0,8,0,2,3,2,16760118,new xi(.5,1,8).rotateZ(Math.PI));for(let n=0;n<4;n++)jt(Ac,"EINSATZ",Math.sin(n*Math.PI/2)*1.6,10,Math.cos(n*Math.PI/2)*1.6,5.6,1,n*Math.PI/2);let xr,ts=!1,Ns=!1,yr=!1,pr=0,vo=!1;const Bo=fs.position;function q2(){return fs.visible?[Bo.x,Bo.z]:void 0}function _u(){fs.visible=$i.visible=!1,Xr.hidden=!0,xr=void 0,ts=Ns=yr=vo=!1,pr=0,Pp(!1);for(const n of[Qn,os])Lp(n,!1)}function Lp(n,t){for(const e of["left","right"]){const i=n.root.getObjectByName(e);i.material.color.setHex(t&&performance.now()%440<220==(e==="left")?6486783:1653180),i.scale.y=t?.46:.3}}_u();function Y2(n){_u(),xr=n,ts=!0,fs.visible=!0;const[t,e]=[[-125,-150],[75,-270],[-175,-350],[125,-430],[25,-110],[175,-550]][Math.floor(Math.random()*6)];Bo.set(t,0,e-5),Ri.visible=n===Qn,as.visible=!Ri.visible}ks("beacon").onclick=()=>ts=!ts;ks("horn").onclick=()=>Ns=!Ns;ks("help").onclick=()=>{vo||(yr=!0)};function Z2(n,t){const e=n===Qn||n===os;Xr.hidden=!e||t,Pp(e&&Ns&&!t);for(const i of[Qn,os])Lp(i,i===n&&ts);ks("beacon").classList.toggle("on",ts),ks("horn").classList.toggle("on",Ns),e||(ts=Ns=!1,yr=!1,$i.visible=!1)}function $2(n,t,e){if(!xr&&t!==Qn&&t!==os)return;const i=performance.now()/1e3;$i.visible=!1;const s=ks("dispatch"),r=ks("help");if(r.hidden=!0,s.textContent=vo?"Einsatz geschafft!":xr?"Anderes Einsatzfahrzeug benötigt":"Freie Fahrt · Aufträge in der Leitstelle",!xr||vo||(Ac.position.y=Math.sin(i*3)*.65,Ri.children.forEach((f,d)=>{f.scale.y=(4+2*Math.sin(d+i*6))*(1-pr),f.position.y=f.scale.y/2}),t!==xr))return;const o=t.root.position,a=Bo.x-o.x,c=Bo.z-o.z,l=Math.hypot(a,c),h=["↑","↖","←","↙","↓","↘","→","↗"][Fe.euclideanModulo(Math.round((Math.atan2(a,c)-t.yaw)*4/Math.PI),8)],u=Ri.visible?"Brand":"Unfall";if(s.textContent=u+" · "+h+" "+Math.round(l)+" m"+(l<19?" · Anhalten":""),l>=19||Math.abs(e)>1){yr=!1;return}r.hidden=!1,r.textContent=yr?Math.floor(pr*100)+" %":Ri.visible?"Wasser marsch!":"Unfallhilfe",yr&&(s.textContent=Ri.visible?"Lösche Brand …":"Sichere Unfallstelle …",pr=Math.min(1,pr+n/3),Ri.visible&&($i.visible=!0,$i.children.forEach((f,d)=>{const x=(i*1.72+d/40)%1;f.position.set(o.x+a*x,2.9+x*7-x*x*9,o.z+c*x+x*.36*Math.sin(16*i+d))})),pr>=1&&(vo=!0,fs.visible=$i.visible=!1,r.hidden=!0,ts=Ns=!1,s.textContent="Einsatz geschafft!"))}const Dp='meta[name="game-version"]',ko=document.querySelector(Dp).content,Mo=document.querySelector("#checkUpdate"),Ip=document.querySelector("#updateNotice"),K2=document.querySelector("#updateText"),tc=document.querySelector("#installUpdate"),ec=document.querySelector("#later");Mo.textContent=ko+" · Nach Updates suchen";let za="",Up="",Ba=0;const Sr=new URL(location.href),Np=Sr.searchParams.get("mwUpdate");Np&&(Sr.searchParams.delete("mwUpdate"),history.replaceState(history.state,"",Sr));function lo(n,t=!1){K2.textContent=n,Ip.hidden=!1,tc.hidden=!t,ec.textContent=t?"Später":"OK"}Np===ko&&lo("Update installiert · Monster Wheels "+ko);function J2(n){if(!/^\d+\.\d+\.\d+$/.test(n))return!1;const t=n.split(".").map(Number),e=ko.split(".").map(Number);return(t[0]-e[0]||t[1]-e[1]||t[2]-e[2])>0}async function qs(n=!1,t=!1){if(Mo.disabled||!n&&(document.hidden||Date.now()-Ba<3e4))return;Ba=Date.now(),Mo.disabled=tc.disabled=ec.disabled=!0,n&&lo(t?"Update wird vorbereitet …":"Suche nach Updates …");const e=new AbortController,i=setTimeout(()=>e.abort(),9e3);try{const s=new URL("./index.html",Sr);s.searchParams.set("check",String(Ba));const r=await fetch(s,{cache:"no-store",signal:e.signal});if(!r.ok)throw Error();const o=new DOMParser().parseFromString(await r.text(),"text/html"),a=o.querySelector(Dp)?.content;if(!a||!/^\d+\.\d+\.\d+$/.test(a))throw Error();if(!J2(a)){n&&lo("Monster Wheels "+ko+" ist aktuell.");return}if(t&&a===za){const c=Array.from(o.querySelectorAll("script[type=module][src],link[rel=stylesheet]"));if(!c.length)throw Error();await Promise.all(c.map(async l=>{const h=new URL(l.getAttribute("src")||l.getAttribute("href"),s);if(h.origin!==location.origin)throw Error();const u=await fetch(h,{signal:e.signal});if(!u.ok||u.headers.get("content-type")?.includes("text/html"))throw Error();await u.arrayBuffer()})),Sr.searchParams.set("mwUpdate",a),location.replace(Sr.href);return}za=a,(n||a!==Up)&&lo("Update "+a+" verfügbar. Beim Installieren startet das Spiel neu.",!0)}catch{n&&lo("Update gerade nicht erreichbar. Du kannst weiterspielen und es später erneut versuchen.",!!za)}finally{clearTimeout(i),Mo.disabled=tc.disabled=ec.disabled=!1}}ec.onclick=()=>{Ip.hidden=!0,Up=za};Mo.onclick=()=>qs(!0);tc.onclick=()=>qs(!0,!0);window.addEventListener("online",()=>{Ba=0,qs()});document.addEventListener("visibilitychange",()=>qs());window.addEventListener("pageshow",()=>qs());setInterval(()=>qs(),6e4);qs();const Ho=1800,qr=new Ye,bh=new En(new Float32Array(Ho*12),3).setUsage(Cd),Th=new En(new Float32Array(Ho*16),4).setUsage(Cd);qr.setAttribute("position",bh);qr.setAttribute("color",Th);const Fp=[];for(let n=0;n<Ho*4;n+=4)Fp.push(n,n+1,n+2,n+1,n+2,n+3);qr.setIndex(Fp);qr.setDrawRange(0,0);const Op=new Me(qr,new bn({vertexColors:!0,transparent:!0,side:In,depthWrite:!1}));Op.frustumCulled=!1;re.add(Op);let xl=0,vl=0;const Ml=[new L,new L];let mr=!1,Er=0;function Ko(){Er=0,mr=!1}function j2(n,t,e,i){if(!i||e<6)return Ko(),0;const s=Fe.smoothstep(e,7,23)*t;return Er=Fe.damp(Er,s,s===0?9:6,n),Er*.31}function Q2(n,t,e){const i=Math.abs(Er);if(i<.12){mr=!1;return}const s=Math.cos(t),r=Math.sin(t);mr&&Math.hypot(Ml[0].x-n.x,Ml[0].z-n.z)>6&&(mr=!1);for(let o=0;o<2;o++){const a=e[o*2].position,c=n.x+s*a.x+r*a.z,l=n.z-r*a.x+s*a.z,h=Ml[o];if(mr){const u=Math.hypot(c-h.x,l-h.z);if(u<.16)continue;const f=.16*(l-h.z)/u,d=.16*(h.x-c)/u,x=xl*4;for(let g=0;g<4;g++){const m=g%2?1:-1;bh.setXYZ(x+g,(g<2?h.x:c)+m*f,.048,(g<2?h.z:l)+m*d),Th.setXYZW(x+g,.009,.009,.012,.12+i*.65)}xl=(xl+1)%Ho,vl=Math.min(vl+1,Ho),qr.setDrawRange(0,vl*6),bh.needsUpdate=Th.needsUpdate=!0}h.set(c,0,l)}mr=!0}const tM=new Xs(1,14,10),yl=new xi(1,1,6);function De(n,t,e,i,s,r,o,a,c=tM){return G(n,t,e,i,s,r,o,a,c)}const yo=1316377,cd=16772308;function eM(n,t){const e=new fe,i=new fe,s=new fe;e.add(i),i.add(s),re.add(e);const r=n?[7439507,9018020,5399410][t%3]:[12482880,10310697,12814670][t%3],o=n?13292759:13736543,a=[];if(De(i,0,.53,0,.52,.52,n?1.18:.82,r),De(i,0,.39,.2,.48,.38,.72,o),n){De(i,0,.43,-.82,.35,.32,.78,r),De(i,0,.78,.62,.44,.61,.45,r).rotation.x=.36;for(let l=0;l<12;l++){const h=l*2.4;De(i,.43*Math.sin(h),.53+.47*Math.cos(h),.55*Math.cos(l*4),.081,.065,.115,5399665)}}s.position.set(0,n?1.12:.94,.77),De(s,0,0,0,.42,.4,.46,r),De(s,0,-.08,.32,.36,.28,.3,n?o:8406819);for(const l of[-1,1]){if(!n)De(s,.26*l,.33,-.12,.112,.14,.08,5648412),De(s,.26*l,.35,-.06,.072,.089,.036,14850938),De(s,.12*l,-.04,.595,.05,.038,.03,yo);else{De(s,.125*l,-.093,.51,.167,.137,.135,cd);for(let h=0;h<3;h++)De(s,.31*l,-.08-h*.046,.58,.24,.009,.012,cd).rotation.z=l*(.18-h*.18)}De(s,.296*l,.092,.298,.078,.082,.077,yo),De(s,.299*l,.12,.362,.024,.024,.019,16777215);for(const h of[-1,1]){const u=n?De(e,l*(h===1?.59:.17),.16,h===1?.22:-1.55,.18,.09,.46,r):De(e,l*.305,.245,h*.48,.139,.275,.14,6501400);u.rotation.y=l*(n?-.55:.04),a.push(u)}}n&&De(s,0,.013,.62,.092,.066,.059,yo),Qe(s),Qe(i);const c=(n?1.07:.96)*(t%4===2?.76:1);return e.scale.setScalar(c),{group:e,body:i,head:s,limbs:a,seal:n}}function nM(){const n=new fe,t=new fe;re.add(n),n.add(t),t.position.z=-1.24;const e=3362665;De(n,0,0,.15,.61,.62,2.1,e),De(n,0,-.23,.42,.57,.45,1.81,13885664),De(n,0,.88,-.15,.12,1.25,.55,e,yl).rotation.x=-.33,De(t,0,0,-.63,.32,.33,1.18,e);for(const i of[-1,1]){De(t,0,i*.31,-1.62,.105,1.32,.37,e,yl).rotation.x=i>0?-.56:et+.56,De(n,i*.83,.04,.16,.24,1.63,.51,e,yl).rotation.z=-i*1.35,De(n,i*.362,.125,1.72,.071,.071,.086,yo);for(let s=0;s<3;s++)De(n,i*.543,.04,.84+s*.125,.034,.21,.023,yo)}return Qe(n),Qe(t),{g:n,tail:t}}const xu=(n,t)=>new L(Pi.x+t*Math.sin(n),0,Pi.z+t*Math.cos(n));function iM(n,t){for(let e=0;e<160;e++){const i=n+(e%2?1:-1)*Math.ceil(e/2)*.003;let s=!0;for(let r=0;r<200;r++){const o=r*et/100,a=i+.009*Math.sin(o),c=(t+14)*.5*be(Math.cos(o)*1.24,-1,1)+(t-14)*.5;if(c<0)continue;const l=xu(a,is(a)+c);if(l.z>894||Is(l.x,l.z,1.2,1.1)){s=!1;break}}if(s)return i}return n}const sM=[3.09,3.24,2.82,3.48,2.31,2.08,1.41,1.29,.19,-.24,-1.1,-1.24,-2.05,-2.24].map((n,t)=>{const e=iM(n,t<4?5:21);return{...eM(t%2===1,t),angle:e,limit:t<4?5:21}}),rM=Array.from({length:6},nM);function ld(n,t){const e=t*(.048+n*.002)+n*1.08+et;return xu(e,is(e)*(.79+.073*Math.sin(3*e+n)))}let Sl=0,El=0;function oM(n,t){const e=t.z>246;sM.forEach(({group:i,head:s,body:r,limbs:o,seal:a,angle:c,limit:l},h)=>{if(!e){i.visible=!1;return}const u=n*(.104+.006*(h%4))+h*1.87,f=be(Math.cos(u)*1.24,-1,1),d=(l+14)*.5*f+(l-14)*.5,x=c+.009*Math.sin(u),g=xu(x,is(x)+d);i.visible=g.distanceToSquared(t)<155**2,i.position.copy(g),i.rotation.y=c+Math.atan2(.115*Math.cos(u),-Math.sin(u));const m=Fe.smoothstep(-d,0,2.5),p=n*(a?4:8)+h,M=1-Fe.smoothstep(Math.abs(f),.9,1);i.position.y=m*(-.61+.048*Math.sin(n*3+h))+(a?-.085:.024)*(1-m)+M*.039*Math.sin(p),s.rotation.y=.27*Math.sin(n*1.48+h),s.rotation.x=(a?-.15:.24)+.17*Math.sin(n*1.84+h),r.rotation.x=a?.1*Math.sin(p)*M:0,o.forEach((_,v)=>{_.rotation.x=M*(v===0||v===3?1:-1)*.52*Math.sin(p),a&&(_.rotation.y=(v<2?1:-1)*(.51+.32*Math.sin(p)))})}),e&&n>Sl+2&&(El=(El+1+Math.floor(Math.random()*5))%6,Sl=n+3+Math.random()*7),rM.forEach(({g:i,tail:s},r)=>{if(!e){i.visible=!1;return}const o=ld(r,n),a=ld(r,n+.05).sub(o);i.visible=o.distanceToSquared(t)<210**2,i.position.copy(o),i.position.y=-.19+.105*Math.sin(n*2+r),i.rotation.y=Math.atan2(a.x,a.z);const c=be((n-Sl)/1.7,0,1);i.rotation.x=0,r===El&&c>0&&c<1&&(i.position.y+=18*c*(1-c),i.rotation.x=.93*(2*c-1)*Math.min(1,12*c,12*(1-c))),s.rotation.y=.44*Math.sin(n*5+r),i.rotation.z=.07*Math.cos(n*3+r)})}const Cs=new qo(new Yo(1),new ni({color:6829591}),120);re.add(Cs);Cs.frustumCulled=!1;Cs.count=0;const Xi=[],Ca=new We;let hd=0;function aM(n,t,e){const i=Math.min(.09,n-hd);if(hd=n,t&&Math.abs(e)>2){t.root.updateMatrixWorld(!0);for(const s of t.wheels){const r=s.getWorldPosition(new L);if(xc(r.x,r.z)<.055||t.root.position.y>he(r.x,r.z)+1.2)continue;r.y=he(r.x,r.z)+.32;const o=Math.sign(s.position.x);for(let a=0;a<Math.ceil(i*46)&&Xi.length<120;a++){const c=new L(o*(1+Math.random()*4),1.2+Math.random()*Math.min(5,Math.abs(e)*.35),-e*(.08+Math.random()*.24)).applyQuaternion(t.root.quaternion);Xi.push({p:r.clone(),v:c,age:0,size:.045+Math.random()*.115})}}}for(let s=Xi.length-1;s>=0;s--){const r=Xi[s];r.age+=i,r.v.y-=16*i,r.p.addScaledVector(r.v,i),(r.age>.83||r.p.y<he(r.p.x,r.p.z))&&Xi.splice(s,1)}Xi.forEach((s,r)=>{Ca.position.copy(s.p),Ca.scale.set(s.size,s.size*1.32,s.size),Ca.updateMatrix(),Cs.setMatrixAt(r,Ca.matrix)}),Cs.count=Xi.length,Cs.visible=!!Xi.length,Cs.instanceMatrix.needsUpdate=!0}const zp=new $h(1,512).rotateX(-Math.PI/2),Pa=zp.attributes.position;for(let n=1;n<Pa.count;n++){const t=Pa.getX(n),e=Pa.getZ(n),i=is(Math.atan2(t,e));Pa.setXYZ(n,t*i,0,e*i)}const vu=new Me(zp,new Fi({uniforms:{time:{value:0}},vertexShader:`varying vec2 p;varying float radius;
 void main(){radius=length(uv-.5)*2.;p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;varying float radius;uniform float time;
 void main(){
 float ripple=.8*sin(p.x*.27+p.y*.41+time)+.52*cos(p.y*.54-time);
 float waves=sin(3.1*p.y+ripple+sin(p.x*.8+time)+time*1.6)+sin(4.3*p.y-.41*p.x-time-1.6*ripple)+sin(1.7*p.x+.7*p.y+time*.43);
 float rim=smoothstep(0.82,1.,radius);
 vec3 c=mix(vec3(.015,.19,.32),vec3(.06,.68,.61),rim);
 c+=vec3(.28,.39,.39)*smoothstep(2.35,2.95,waves)+waves*.013;
 c+=.4*smoothstep(.989,1.,radius+waves*.002);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));vu.position.set(Pi.x,.12,Pi.z);re.add(vu);const mn=new fe;re.add(mn);const ln=new fe;mn.add(ln);const Mu=16732701,Rc=1060424,So=16775132,Ys=new qd;Ys.moveTo(-1,-2);Ys.lineTo(1,-2);Ys.lineTo(1,.75);Ys.quadraticCurveTo(.85,1.9,0,2.5);Ys.quadraticCurveTo(-.85,1.9,-1,.75);Ys.closePath();for(const[n,t,e]of[[-.17,.41,Rc],[.24,.15,Mu],[.39,.09,So]]){const i=new jh(Ys,{depth:t,bevelSize:.04,bevelThickness:.03,bevelSegments:2}).rotateX(Math.PI/2);G(ln,0,n+t,0,1,1,1,e,i)}for(const n of[-1,1])G(ln,n*.95,.58,-.54,.14,.26,3,So),G(ln,n*.87,.58,1.2,.13,.26,.78,So).rotation.y=-n*.28,G(ln,n*.54,.58,1.89,.13,.26,1.05,So).rotation.y=-n*.74,G(ln,n*.83,.81,.76,.14,.11,.21,n<0?65409:16720418);G(ln,0,.68,-.08,1.29,.34,.65,Rc);G(ln,0,.95,-.43,1.32,.71,.18,Mu);G(ln,0,.72,.68,1.58,.44,.3,Rc);G(ln,0,1.08,.82,1.66,.44,.08,6667996).rotation.x=-.3;G(ln,0,.55,-2.16,.63,1.08,.52,Rc);G(ln,0,.89,-2.16,.67,.12,.55,Mu);Qe(ln);const Pn=new fe;mn.add(Pn);const cM=new Yo(.5);for(let n=0;n<32;n++)G(Pn,0,0,0,.4,.06,.65,14680063,cM);function Bp(){mn.position.set(145,.12,562),mn.rotation.set(0,0,0),Pn.visible=!1}function lM(n,t,e,i=0,s=0){e?(re.add(Pn),Pn.position.set(e.x,.16,e.z),Pn.rotation.y=i,t=s):Pn.parent!==mn&&(mn.add(Pn),Pn.position.set(0,0,0),Pn.rotation.y=0),vu.material.uniforms.time.value=n,ln.position.y=.033*Math.sin(n*2.7),ln.rotation.z=.025*Math.sin(n*1.8),ln.rotation.x=-t*.002,Pn.visible=Math.abs(t)>2,Pn.visible&&Pn.children.forEach((r,o)=>{const a=(o/32+n*.84)%1;r.position.set((o%2?1:-1)*(.87+a*1.85+.14*Math.sin(o)),.035,-Math.sign(t)*(1.6+a*6)),r.scale.set(.74*(1-a),.07,1-a)})}function hM(n,t,e){const i=mn.position,s=i.x+Math.sin(n)*t*e,r=i.z+Math.cos(n)*t*e;return mn.rotation.y=n,Gr(s,r)>-2.65||Math.abs(s-140)<4.65&&r<568?!1:(i.set(s,.12,r),!0)}const Ii=new fe;re.add(Ii);const yu=33609,Hs=7405332,ka=473140,wh=new dc([[-17,3,14],[-18,14,-5],[-15,14,-15],[0,13,-16],[17,14,-13],[18,15,5],[14,16,15],[0,16.9,16],[-16,18,14],[-18,20,-2],[-13,22,-14],[4,23,-14],[13,24,-6],[11,25,7],[4,26,13],[0,25,17]].map((n,t)=>new L(n[0],n[1]+Math.max(0,Math.min(11,(t-8)*3)),n[2]))),uM=new Zo(1,1),Ha=new xi(1,1,7),kp=new ni({color:Hs,emissive:5635840,emissiveIntensity:1.75});function pn(n,t,e,i,s,r,o,a,c=uM){const l=G(n,t,e,i,s,r,o,a,c);return a===Hs&&(l.material=kp),l}for(let n=0;n<=106;n++){const t=n/106,e=wh.getPointAt(t),i=.21+1.62*be(t*4,0,1),s=new Br().setFromUnitVectors(new L(0,0,1),wh.getTangentAt(t));if(pn(Ii,e.x,e.y,e.z,i,i,i+1,n%3===0?2149177:yu).quaternion.copy(s),n%2===0){pn(Ii,e.x,e.y+i*1.27,e.z,i*.54,i*1.78,i*.52,Hs,Ha).quaternion.copy(s);for(const r of[-1,1]){const o=new L(r*i*.92,0,0).applyQuaternion(s).add(e);pn(Ii,o.x,o.y,o.z,.23*i,.34*i,.85*i,Hs).quaternion.copy(s)}}}const $e=new fe;$e.position.set(0,36,18);$e.rotation.x=.39;Ii.add($e);pn($e,0,0,0,3.8,3.35,3.9,yu);pn($e,0,.13,3,3,1.45,3.24,2284359);pn($e,0,-1.23,2.7,2.8,.72,2.8,ka);pn($e,0,-2.25,2.75,2.8,.66,3,Hs);for(const n of[-1,1]){pn($e,n*2.78,1.28,1.9,1.13,.91,1.1,ka),pn($e,n*2.79,1.29,2.32,.97,.68,1,Hs),pn($e,n*2.8,1.28,3.27,.14,.54,.11,ka),pn($e,n*2.52,2.1,1.87,1.75,.48,1.32,yu).rotation.z=n*.39,pn($e,n*1.39,.94,5.19,.47,.29,.49,ka),pn($e,n*3.1,3.4,-1.2,1.15,6,1.15,Hs,Ha).rotation.set(-.72,0,-n*.44);for(let e=0;e<4;e++)pn($e,n*(2.5-.14*e),-.94,2+e*.93,.37,1.43,.37,So,Ha).rotation.x=Math.PI,pn($e,n*3.47,1-e*.89,-.48,.78,3.72,.88,2743376,Ha).rotation.z=-n*1.16}Qe($e);Qe(Ii);const Su=new I1(7470873,135,18);Su.position.set(0,32,17);Ii.add(Su);function fM(n,t){Ii.visible=t.lengthSq()<57600,Su.visible=t.lengthSq()<4225,$e.rotation.x=.39+.045*Math.sin(n*1.3),$e.rotation.y=.18*Math.sin(n*.72),kp.emissiveIntensity=1.6+.37*Math.sin(n*2)}const nc=document.createElement("canvas");nc.width=nc.height=64;const Eu=nc.getContext("2d"),Cc=Eu.createRadialGradient(32,32,0,32,32,32);Cc.addColorStop(0,"rgba(125,255,36,.66)");Cc.addColorStop(.4,"rgba(65,255,12,.26)");Cc.addColorStop(1,"rgba(45,255,0,0)");Eu.fillStyle=Cc;Eu.fillRect(0,0,64,64);const Hp=[];for(let n=8;n<107;n+=2){const t=wh.getPointAt(n/106);t.y+=2.75*be(n/26,0,1),Hp.push(t)}Ii.add(new Zm(new Ye().setFromPoints(Hp),new zd({map:new Zh(nc),size:7,blending:Va,transparent:!0,depthWrite:!1})));const dM=[0,1,2].map(N2),{lap:pM,route:mM}=Oi;let ud=0;function gM(n,t,e,i){ud+=n*18,dM.forEach((s,r)=>{let[o,a,c]=mM(ud+pM*r/3+9);const l=t.x-o,h=t.z-a,u=l*Math.cos(c)-h*Math.sin(c),f=l*Math.sin(c)+h*Math.cos(c),d=Math.max(0,1-Math.abs(f)/16)*Math.max(0,1-Math.abs(u)/5.5),x=!e&&t.y<10?(u>0?-1:1)*5.5*d:0;o+=Math.cos(c)*x,a-=Math.sin(c)*x;const g=Math.abs(o)<8&&Math.abs(c)<.35&&a>67?Math.max(0,3.6+.27*(a-67)-.034*(a-67)**2):0,m=Math.max(he(o,a),g),p=s.root.userData.push??=new ft;p.multiplyScalar(Math.exp(-n*2));const M=new ft(t.x-o-p.x,t.z-a-p.y),_=M.length();e&&_<4.35&&Math.abs(t.y-m)<2&&(M.normalize().multiplyScalar(Math.min(.16,(4.35-_)*.48)),p.sub(M),i(t.x+M.x,t.z+M.y,2.4)&&(t.x+=M.x,t.z+=M.y)),s.root.position.set(o+p.x,m,a+p.y);const v=g>0?.27-.068*(a-67):(he(o+Math.sin(c),a+Math.cos(c))-he(o-Math.sin(c),a-Math.cos(c)))*.5;s.root.rotation.set(-Math.atan(v),c,Math.atan((he(o+Math.cos(c),a-Math.sin(c))-he(o-Math.cos(c),a+Math.sin(c)))*.5),"YXZ");for(const T of s.wheels)T.rotation.x+=n*18/s.r})}const ho=48,fd=[16729258,16764470,3407871,10844927].map((n,t)=>{const e=new ei(1,1,1,ho-1),i=new Float32Array(ho*6);for(let r=0;r<ho*2;r++)new te(n).multiplyScalar((1-Math.floor(r/2)/ho)**1.4).toArray(i,3*r);e.setAttribute("color",new En(i,3));const s=new Me(e,new bn({vertexColors:!0,transparent:!0,side:In,depthWrite:!1,blending:Va}));return s.visible=!1,s.frustumCulled=!1,re.add(s),s});let La=0,Da=0;function bu(n,t,e=0){if(!t){Da=La=0;for(const i of fd)i.visible=!1;return}La+=n,!(La<.022)&&(La%=.022,Da=Math.min(ho,Da+1),fd.forEach((i,s)=>{const r=i.geometry.attributes.position,o=r.array;o.copyWithin(6,0,o.length-6);for(let a=0;a<2;a++){const c=(s-1.5)*.117+(a-.5)*.15;r.setXYZ(a,t.x-1.33*Math.sin(e)+c*Math.cos(e),t.y+1.23+c*.38,t.z-1.33*Math.cos(e)-c*Math.sin(e))}r.needsUpdate=!0,i.geometry.setDrawRange(0,(Da-1)*6),i.visible=!0}))}const Tu=[];function wu(){const n=new fe;return re.add(n),n}const Ah=[];for(let n=0;n<24;n++){const t=n>=20&&n<=22,e=n>=16&&n<20,i=n===23,s=n%3===0,r=wu(),o=t?14165281:e?1204176:i?6422321:[13453657,6790587,14911267,3236937][n%4],a=(h,u,f,d,x,g,m)=>G(r,h,u,f,d,x,g,m);a(0,.68,0,2,.81,4.35,o),a(0,1.31,-.23,1.83,s||t?1:.69,i?1:s||t?3:2.41,2572633),i||a(0,s||t?1.83:1.69,-.23,1.91,.12,s||t?3:2.44,o);const c=[];for(const h of[-1,1]){for(const u of[-1,1])G(r,h*.95,.42,u*1.41,.4,.83,.83,1645603,new Xn(.5,.5,1,10).rotateZ(et/2));if(a(h*.65,.78,2.2,.46,.21,.08,16776363),t||e){a(h*1.02,.92,0,.08,.3,3.8,15204179),jt(r,t?"FEUERWEHR":"POLIZEI",h*1.06,1.1,0,2.6,.47,h*et/2);const u=a(h*.48,2.05,.74,.58,.25,.42,1465305);t&&(u.position.y=2.78),u.material=u.material.clone(),c.push(u)}if(t){a(0,1.66,-.81,2,1.65,2.68,o),a(h*1.01,1.71,-.81,.06,1,2.2,11188158),a(h*.4,2.56,0,.1,.1,4,11583178);for(let u=0;u<9;u++)a(0,2.54,u*.44-1.8,.82,.1,.09,16777215)}if(i){a(h*1.25,1.44,-1.34,.23,1.6,2,9583816).rotation.z=-h*.63,a(h*.22,2.17,.29,.39,.29,.15,195327),a(h*.49,1.28,1.99,.23,.22,.21,16726302);for(let u=0;u<4;u++)a(h*(.15+u*.11),2.64,-.17,.24,.63,.53,16777215).rotation.z=-h*.25*u}}if(i){a(0,1.56,0,.86,.81,.62,16777215),a(0,2.14,-.08,.82,.76,.66,16759938),a(0,1.07,1.74,1.44,.68,1.63,o),a(0,.89,2.5,1.27,.13,.22,2569280);for(let h=0;h<8;h++)a(0,1+h*.14,-2-h*.25,.74-h*.07,.51,.55,o),a(0,1.35+h*.14,-2-h*.25,.24,.35,.29,16736529)}if(Qe(r),n===22){r.position.set(-75,0,-198.5);continue}const l=n%2?1:-1;Ah.push({g:r,x:i?0:t?-50:e?50:(Math.floor(n/2)-4)*50,offset:0,dir:l,dist:i?52:n*91%560,pace:i?17:9+n%5,light:n===20?c:[],delay:0})}function _M(n,t,e,i){let s=!1;for(const r of Ah){const{g:o}=r,a=r.dir,c=r.dir>0?-626:-30,l=c+a*r.dist,h=r.x-a*3;if(r.delay=Math.max(0,r.delay-n),!Ah.some(x=>x!==r&&x.x===r.x&&x.dir===a&&x.dist>r.dist&&x.dist-r.dist<6)&&!r.delay&&(r.dist+=r.pace*n),r.dist>596){r.dir*=-1,r.dist=0,r.offset=6*r.dir;continue}r.offset*=Math.exp(-n*1.5);const f=t.x-h-r.offset,d=t.z-l;if(e&&t.y<2.8&&Math.abs(f)<2.44&&Math.abs(d)<4.4){const x=Math.sign(f)||1,g=Math.sign(d)||1,m=2.44-Math.abs(f),p=4.4-Math.abs(d),M=m<p?x*m:0,_=m>=p?g*p:0,v=i(t.x+M*.45,t.z+_*.45,2.35);v&&(t.x+=M*.45,t.z+=_*.45);const T=v?.55:1;r.offset=Fe.clamp(r.offset-M*T,-4,4),r.dist=Math.max(0,r.dist-_*T*a),r.delay=.33,s=!0}o.position.set(h+r.offset,0,c+a*r.dist),o.rotation.y=(a>0?0:et)-r.offset*.065,r.light.forEach((x,g)=>{x.material.emissive.setHex(Math.floor(Rh*6)%2===g?1085439:0),x.material.emissiveIntensity=4})}return s}function Vp(n){const t=wu(),e=n?4543280:15620223;G(t,0,1.08,0,.48,.66,.33,e),G(t,0,1.61,0,.39,.45,.39,15907458),G(t,0,1.85,0,.46,.16,.45,n?e:6305314),G(t,0,1.68,-.22,.42,n?.12:.62,.17,n?e:6305314),n&&G(t,0,1.81,0,.66,.07,.63,e);const i=[],s=[];for(const r of[-1,1])i.push(G(t,r*.31,1.18,.18,.15,.65,.16,e)),s.push(G(t,r*.14,.41,0,.21,.8,.23,2572117)),G(t,r*.095,1.65,.2,.045,.05,.02,2106155);return{g:t,arms:i,legs:s}}for(let n=0;n<6;n++){const t=Sp(0,"",[11494188,15459545,4404010][n%3],3678240,16499538,16514542),e=n<3?27:58,i=66+n%3*6,s=n%3===0?Vp(!1):null;s&&(s.g.position.set(i+1.1,0,e+2),s.g.rotation.y=-et/2,G(s.g,0,1.24,.62,.18,.16,.34,16749602)),Tu.push((r,o)=>{const a=r*.32+n,c=s?0:Math.sin(a);t.root.position.set(i+1.4*c,0,e+6*c),t.root.rotation.y=s?0:.22+et*(1-Math.tanh(6*Math.cos(a)))/2,t.animate(o,s?0:Math.abs(Math.cos(a))*.45,!1),t.head.rotation.x=s?.34+.12*Math.sin(r*2):.89*Math.pow(c,8),s?.arms.forEach((l,h)=>l.rotation.x=-1.38+.35*Math.sin(3*r+h))})}for(let n=0;n<8;n++){const t=n===0?Vp(!0):null,e=t?.g||wu(),i=t?.legs||[];if(!t){const s=n%2?10706740:6965296;G(e,0,.9,0,.58,.54,1.27,s),G(e,0,1.24,.62,.38,.84,.38,s).rotation.x=.35,G(e,0,1.63,.93,.43,.37,.65,s),G(e,0,1.59,1.26,.24,.16,.1,1907481);for(const r of[-1,1]){G(e,r*.19,1.89,.8,.13,.31,.11,s).rotation.z=-r*.52;for(const o of[-1,1])i.push(G(e,r*.2,.36,o*.46,.11,.76,.14,s))}e.scale.setScalar(.7+n*.045)}Tu.push(s=>{const r=s*.18+n;e.position.set(65+n*4+3*Math.sin(r),0,115+2*Math.cos(r)),e.rotation.y=r+et/2,i.forEach((o,a)=>o.rotation.x=.37*Math.sin(s*4+(a===0||a===3?0:et)))})}let Rh=0;function xM(n){Rh+=n;for(const t of Tu)t(Rh,n)}const dd=[zo.filter(n=>!n.truck),zo.filter(n=>n.truck),$a,Ep],oi=n=>document.getElementById(n),bl=oi("showroom"),io=oi("turntable"),so=oi("list");function vM(n,t){const e=new qh,i=new vn(36,1,.1,80);e.background=new te(1055788);const s=new Uo(16773080,2.4),r=new Uo(11922175,3);s.position.set(4,8,5),r.position.set(-5,3,-4),e.add(s,r,new iu(16775935,9018048,2.1));const o=new Me(new Xn(3.38,3.55,.21,64),new ni({color:3426657}));o.position.y=-.12;const a=new Me(new ls(3.31,.04,8,80),new bn);a.rotation.x=Math.PI/2,e.add(o,a);let c=1,l=!1,h=0,u=0;const f=[0,0,0,0],d=()=>dd[u][f[u]];function x(M){f[u]=M,c=.98;const _=d();a.material.color.setHex(_.accent),oi("modelName").textContent=_.name,oi("detail").textContent="index"in _?["Pferd · Reiten","Einhorn · Zauberflug","Alihorn · Reiten & Fliegen","Pegasus · Reiten & Fliegen","Hubschrauber · 115 km/h"][_.index]:(_.truck?"Monstertruck":"Stadtflitzer")+" · "+Math.round(_.max*3.6)+" km/h",oi("choose").textContent="index"in _?_.index===4?"Einsteigen  ›":"Losreiten  ›":"Losfahren  ›",Array.from(so.children).forEach((v,T)=>v.setAttribute("aria-pressed",String(M===T)))}function g(M){u=M,bl.hidden=!1,document.body.classList.add("selecting"),Array.from(oi("tabs").children).forEach((_,v)=>_.setAttribute("aria-pressed",String(v===M))),so.dataset.tab=String(M),so.replaceChildren(),dd[M].forEach((_,v)=>{const T=document.createElement("button"),w=document.createElement("span"),C=A=>"#"+A.toString(16).padStart(6,"0");if(w.style.background="linear-gradient(115deg,"+C(_.color)+" 56%,"+C(_.accent)+" 57%)",T.append(w,_.name),"index"in _){const A=document.createElement("small");A.textContent=["Pferd","Einhorn","Alihorn","Pegasus","Hubschrauber"][_.index],T.append(A)}T.onclick=()=>x(v),so.append(T)}),x(f[M]),so.scrollTop=0}function m(){bl.hidden=!0,document.body.classList.remove("selecting"),l=!1}Array.from(oi("tabs").children).forEach((M,_)=>M.addEventListener("click",()=>g(_))),oi("cancel").onclick=m,oi("choose").onclick=()=>{m(),t(d())},io.onpointerdown=M=>{l=!0,h=M.clientX,io.setPointerCapture(M.pointerId)},io.onpointermove=M=>{l&&(c+=(M.clientX-h)*.015,h=M.clientX)},io.onlostpointercapture=()=>l=!1;function p(M){const _=d(),v=_.root,T=io.getBoundingClientRect(),w=v.parent,C=v.position.clone(),A=v.rotation.clone(),S=xt.visible;xt.visible=!1,e.add(v),v.position.set(0,0,0),l||(c+=M*.32),v.rotation.set(0,c,0);const E="index"in _,P=E?1.54:_.truck?1.66:1;i.aspect=T.width/T.height,i.updateProjectionMatrix();const N=E&&_.index===4?Math.max(10,14/i.aspect):Math.max(E?7:_.truck?9:7.1,(E?7.4:10.4)/i.aspect);i.position.set(0,P+.26*N,N),i.lookAt(0,P,0),n.setViewport(T.x,innerHeight-T.bottom,T.width,T.height),n.render(e,i),n.setViewport(0,0,innerWidth,innerHeight),v.removeFromParent(),w?.add(v),v.position.copy(C),v.rotation.copy(A),xt.visible=S}return{show:g,close:m,render:p,get open(){return!bl.hidden}}}const{route:ai,lap:Ki}=No,MM=(n,t)=>No.nearest(n,t,!0),nn=new fe;re.add(nn);const yM=3291460,ic=15021365,Fs=16118504,Un=1254201,Tl=Math.ceil(Ki/3.5),Gp=[];for(let n=0;n<Tl;n++){const t=n*Ki/Tl,e=(n+1)*Ki/Tl,[i,s]=ai(t),[r,o]=ai(t,-12.6),[a,c]=ai(t,12.6),[l,h]=ai(e,-12.6),[u,f]=ai(e,12.6);Gp.push(r,.026,o,l,.026,h,a,.026,c,a,.026,c,l,.026,h,u,.026,f);for(const d of[-1,1])for(const x of[11,13]){if(d===1&&i>420&&s>-460&&s<-316)continue;const[g,m]=ai(t,d*x),[p,M]=ai(e,d*x),_=x===11;G(nn,(g+p)/2,_?.048:.52,(m+M)/2,_?1.4:.48,_?.042:1,Math.hypot(g-p,m-M)+.14,_?n%2?Fs:ic:n%6?Un:ic).rotation.y=Math.atan2(p-g,M-m)}}const Au=new Ye;Au.setAttribute("position",new me(Gp,3));Au.computeVertexNormals();re.add(new Me(Au,new ni({color:yM,side:In})));G(nn,443,.01,-390,20,.02,132,6581882);for(let n=0;n<20;n++)for(let t=0;t<2;t++)G(nn,415.5+n,.045,-350+t,1,.05,1,(n+t)%2?Fs:Un);for(const n of[413,437])G(nn,n,3.8,-350,.6,7.6,.6,Un);G(nn,425,7,-350,25,2,.75,Un);for(const n of[0,et])jt(nn,"NORDRING   •   START / ZIEL",425,7,-350+.4*Math.cos(n),21,1.7,n);for(let n=0;n<6;n++){const t=-441+n*12;G(nn,455,2.4,t,1,4.8,11,Un),G(nn,451,4.8,t,10,.4,12,n%2?ic:Fs),G(nn,451,2.4,t-5.8,9,4.8,.24,Un),jt(nn,"BOX 0"+(n+1),446,4.5,t,7,1,-et/2)}for(let n=0;n<6;n++){G(nn,405-n*2,1+n*.68,-355,2.2,2+n*1.36,95,Un);for(let t=0;t<65;t++)G(nn,405-n*2,2.4+n*1.36,-400+t*1.4,1,.8,1,[ic,Fs,3770831][(n+t)%3])}G(nn,448,.75,-429,1.3,1.5,2.6,Un);G(nn,448,2,-429,.32,1.45,3.1,54988);jt(nn,"RENNEN",447.8,2,-429,2.9,1,-et/2);Qe(nn);const Ru=[16725033,442792,2515711,16751891,13446399,15331317,16533652,7400726,16768019,5267573];function SM(n){const t=new fe,e=Ru[n],i=[],s=(r,o,a,c,l,h,u)=>G(t,r,o,a,c,l,h,u);s(0,.29,0,1.36,.2,4.5,Un),s(0,.52,-.65,1.13,.53,2.66,e),s(0,.47,1.25,.47,.35,2.2,e),s(0,.25,2.22,2.18,.15,.55,Un),s(0,.87,-1.15,.52,.73,1.06,e),s(0,1.1,-2.05,2,.22,.52,e),s(0,.78,-2,.23,.7,.12,Un),G(t,0,.94,0,.29,.32,.29,Fs,new Xs(1,12,9)),s(0,.98,.2,.47,.13,.19,Un);for(const r of[-1,1]){s(r*.69,.51,-.26,.42,.46,1.45,e),s(r*.73,.76,-.28,.19,.04,1.12,Fs),s(r*.98,.4,2.24,.09,.38,.72,e);for(const o of[-1,1]){s(r*.61,.38,o*1.49,.89,.11,.21,Un);const a=G(t,r*1.02,.405,o*1.49,.46,.81,.81,1119516,new Xn(.5,.5,1,16).rotateZ(et/2)),c=new fe;c.position.copy(a.position),t.add(c),c.add(a),a.position.set(0,0,0),i.push(c),G(t,r*1.26,.405,o*1.49,.06,.47,.47,9805226,new Xn(.5,.5,1,14).rotateZ(et/2))}}return jt(t,"MW  "+(n+1),0,1.11,-2.32,1.66,.25,et),t.visible=!1,re.add(t),{root:t,wheels:i,yaw:0,r:.405,truck:!1,radius:1.75,home:new L(443,0,-429),color:e,accent:Fs,max:54,name:"Formel "+(n+1)}}const Vo=Ru.map((n,t)=>SM(t));for(let n=0;n<6;n++){const t=Vo[n].root.clone();t.visible=!0,t.position.set(451,0,-441+n*12),t.rotation.y=-et/2,re.add(t)}let Cu=[];const bt={phase:"",time:0,s:0,laps:1,rank:1,elapsed:0,car:Vo[0]};function Wp(){Vo.forEach(n=>n.root.visible=!1),document.getElementById("celebrate")?.remove(),bt.phase="",Cu=[]}function EM(n,t){Wp(),Object.assign(bt,{phase:"pit",time:0,s:0,laps:t?3:1,rank:1,elapsed:0,car:Vo[n]});const e=bt.car;if(e.root.visible=!0,e.root.position.copy(e.home),e.yaw=0,e.root.rotation.set(0,0,0,"YXZ"),t)for(let i=0;i<3;i++){const s=Vo[(n+i+1)%10],r=i%2?-4:4,o=-7-i*7;s.root.visible=!0,s.root.position.set(425+r,0,-350+o),s.root.rotation.set(0,0,0),Cu.push({car:s,s:o,lane:r,offset:0,pace:21+i*2})}return e}function bM(n){const t=bt.car;if(bt.phase==="finish"){bt.elapsed+=n;return}if(bt.time+=n,bt.phase==="pit"){const e=Math.min(1,bt.time/5),i=e*e*(3-2*e);t.root.position.set(443-18*i,0,-429+79*e),t.root.rotation.y=t.yaw=Math.atan2(-108*e*(1-e),79),t.wheels.forEach(s=>s.rotation.x+=n*39),e===1&&(bt.time=0,bt.phase="count")}else bt.phase==="count"&&bt.time>=3&&(bt.phase="go",bt.time=0)}function TM(n){const t=bt.car.root.position;bt.time+=n;const e=MM(t.x,t.z),i=Fe.euclideanModulo(e-bt.s+Ki/2,Ki)-Ki/2;bt.s+=i;const s=Ki*bt.laps,r=bt.s>=s&&i>0?be((s-bt.s+i)/i,0,1):1;bt.rank=1;for(const o of Cu){const a=ai(o.s+25)[2]-ai(o.s)[2],c=o.pace/(1+.85*Math.abs(Math.sin(a/2)));if(o.s<s&&(o.s+=n*c*r),(o.s>=s||o.s>bt.s)&&bt.rank++,o.s>=s){o.car.root.visible=!1;continue}o.offset*=Math.exp(-n*1.8);const[l,h,u]=ai(o.s,o.lane+o.offset),f=o.car.root;f.position.set(l,0,h),f.rotation.y=u,o.car.wheels.forEach(g=>g.rotation.x+=c*n/.405);const d=(l-t.x)*Math.cos(u)-(h-t.z)*Math.sin(u),x=(l-t.x)*Math.sin(u)+(h-t.z)*Math.cos(u);if(bt.s<s&&Math.abs(x)<4.6&&Math.abs(d)<2.65){const g=(d<0?-1:1)*Math.min(.36,(2.65-Math.abs(d))*.56);o.offset=be(o.offset+g,-10-o.lane,10-o.lane);const m=t.x-g*Math.cos(u),p=t.z+g*Math.sin(u);Xp(m,p)&&(t.x=m,t.z=p)}}bt.s>=s&&(bt.phase="finish",bt.time-=n*(1-r),bt.laps===3&&bt.rank===1&&wM())}function wM(){const n=document.createElement("div");n.id="celebrate",n.setAttribute("aria-hidden","true"),n.innerHTML='<div class="flag"><span></span></div>';for(let t=0;t<145;t++){const e=document.createElement("i");e.style.cssText="left:"+Math.random()*100+"%;background:hsl("+Math.random()*360+" 100% 63%);animation-duration:"+(1.3+Math.random()*1.8)+"s;animation-delay:"+-Math.random()*2+"s",n.append(e)}document.body.append(n)}function Xp(n,t){return No.nearest(n,t)<11.2}function AM(){const n=bt.time.toFixed(3).replace(".",",")+" s";return bt.phase==="pit"?"Zur Startlinie …":bt.phase==="count"?String(Math.ceil(3-bt.time)):bt.phase==="finish"?(bt.laps===1?"Zeit":bt.rank===1?"Gewonnen! · Platz 1":"Platz "+bt.rank)+" · "+n:bt.time<.9?"LOS!":"Runde "+Math.max(1,1+Math.floor(bt.s/Ki))+"/"+bt.laps+(bt.laps===3?" · Platz "+bt.rank+"/4":"")+" · "+n}function RM(n,t){const e=q2(),i=a=>a.samples.filter((c,l)=>!(l%2)).map(c=>c.x.toFixed(1)+","+c.z.toFixed(1)).join(" ");function s(a,c,l,h="#ffbd51",u=!1){return`<circle cx="${a}" cy="${c}" r="8" fill="${h}" stroke="#0a1a2a" stroke-width="3"/><text x="${a+(u?-14:14)}" y="${c+8}" text-anchor="${u?"end":"start"}">${l}</text>`}let r="";for(let a=-200;a<=200;a+=50)r+="M"+a+" -650V-15";for(let a=-630;a<0;a+=40)r+="M-200 "+a+"H200";const o=Array.from({length:160},(a,c)=>{const l=c*Math.PI/80;return[140+Math.sin(l)*is(l),706+Math.cos(l)*is(l)].join(",")}).join(" ");return`<svg class="atlas" role="img" aria-label="${t?"Stadt und Nordring mit Zufahrt":"Offroad, Wald und Bergsee"}" viewBox="-245 ${t?"-670 730 731":"-30 730 940"}">
 <rect x="-230" y="-653" width="690" height="1553" fill="#204039" rx="14"/>
 <rect x="-225" y="-650" width="450" height="666" fill="#20354b"/>
 <path d="${r}" stroke="#52657a" stroke-width="10"/>
 <polygon points="${i(No)}" stroke="#f4f4ea" stroke-width="17" stroke-linejoin="round" fill="none"/>
 <polygon points="${i(No)}" stroke="#ec6239" stroke-width="6" stroke-dasharray="14 12" fill="none"/>
 <path d="M0 0V-70H444V-429" stroke="#22e8ee" stroke-width="10" stroke-linejoin="round" fill="none"/>
 <path d="M122 -83l19 13 -19 13M431 -226l13 -19 13 19" fill="none" stroke="white" stroke-width="7"/>
 <polygon points="${i(Oi)}" fill="none" stroke="#d8934a" stroke-width="17" stroke-linejoin="round"/>
 <polygon points="${o}" fill="#207fa7" stroke="#e9c895" stroke-width="7"/>
 <g font-size="26" fill="white" font-weight="800" stroke="#102435" stroke-width="6" paint-order="stroke">
 ${s(0,0,"Garage")}${t?`
 ${s(444,-429,"Boxengasse","#21eced",!0)}
 <text x="270" y="-624">Nordring</text>
 ${s(-25,-330,"WKST")}${s(25,-50,"Gruselhaus")}
 ${s(-75,-210,"Feuerwehr","#ffbd51",!0)}${s(-33,-210,"Leitstelle","#53eaff")}${s(83,-170,"Spielhalle","#ff47cf",!0)}${s(75,-490,"Polizei")}
 ${s(125,-170,"Mode")}${s(-25,-410,"Labor")}
 ${Wr.map(([a,c],l)=>s(a,c,"Imbiss "+(l+1),"#ff8238")).join("")}`:`
 ${s(38,25,"Reitstall")}${s(88,119,"REVIER")}
 <text x="-210" y="586">Offroad</text><text x="55" y="328">Wald</text><text x="275" y="178">Berge</text>
 ${s(120,535,"Aquarium","#21eced",!0)}${s(146,535,"See-Shop")}
 <text x="89" y="714">Bergsee</text>`}
 ${e&&t?s(e[0],e[1],"Einsatz","#ff3a27",e[0]>100):""}
 </g>
 <circle cx="${n.x}" cy="${n.z}" r="13" fill="#00a0ff" stroke="white" stroke-width="6"/></svg>`}let ke=!1;function qp(){return $o(xt.position.x,xt.position.z)&&xt.position.z>=557}function Go(){return Math.hypot(mn.position.x-140,mn.position.z-562)<9}const Ot=n=>document.getElementById(n),Ui=new v2({antialias:!0}),Vs=Ui.domElement;document.body.append(Vs);const _n=new vn(62,1,.06,360);let Eo=0;function Jo(){_n.aspect=innerWidth/innerHeight,_n.updateProjectionMatrix();const n=Eo===2||Eo===0&&!matchMedia("(pointer:coarse)").matches;Ui.shadowMap.enabled=n,Ui.setPixelRatio(Math.min(devicePixelRatio,n?1.6:1)),Ui.setSize(innerWidth,innerHeight),Ot("quality").textContent="Grafik · "+["Auto","Akku","Hoch"][Eo]}Ot("quality").onclick=()=>{Eo=(Eo+1)%3,Jo()};window.onresize=Jo;Jo();const qn=new Set,Nr=Ot("pad"),Yp=Nr.firstElementChild;let sc=0,rc=0,Ln=0,Gn=.21,Yt=0,pd=0,Mt=0,qi=0,rt,Tt,_e=!1,es=!1;const Je=()=>Tt?.index===4;let oc=0,ac=!1,wl=0,Ps=!1,tn="",Pu=!1,ri;const ti=Ot("panel"),CM=Ot("radio"),Lu=()=>rt?.name==="REEF",Pc=()=>Lu()&&!!rt&&Gr(rt.root.position.x,rt.root.position.z)<0,jo=()=>rt||Tt||(ke?{root:mn}:void 0);function br(){if(Ps=!0,ac)return;const n=jo(),t=n&&Or.get(n.root);t&&(t.damage=Math.min(1,t.damage+.2)),ac=!0}function Wn(){ti.hidden=!0,qn.clear(),ds(),Yn=-1}function Fr(n){CM.hidden=!0,qn.clear(),ds(),Yn=-1,ti.innerHTML="<h2>"+n+"</h2>",ti.hidden=!1}function hn(n,t){const e=document.createElement("button");return e.innerHTML=n,e.onclick=t,ti.append(e),e}function Du(n,t,e=0){Wn(),_i(),xt.position.set(n,he(n,t)+.05,t),xt.rotation.y=Yt=e}function PM(){Fr("Nordring · Wagen wählen");let n=0;const t=document.createElement("div");t.className="bolids",ti.append(t),Ru.forEach((i,s)=>{const r=hn('<svg width="66" height="32" viewBox="0 0 90 40"><path fill="#09121b" d="M4 3H21V37H4ZM62 5H76V35H62Z"/><path fill="#'+i.toString(16).padStart(6,"0")+'" d="M1 1H7V14L32 8L52 15L80 17V6H87V34H80V23L52 25L32 32L7 26V39H1Z"/><ellipse cx="40" cy="20" rx="8" ry="5" fill="#192432"/></svg><br>'+String(s+1).padStart(2,"0"),()=>{n=s,t.querySelectorAll("button").forEach(o=>o.classList.toggle("picked",o===r))});t.append(r),s||(r.className="picked")});function e(i){Wn(),_i(),rt=EM(n,i),xt.visible=!1,Yt=0,Gn=.28}hn("Zeitrennen · 1 Runde",()=>e(!1)),hn("Gegen 3 Fahrer · 3 Runden",()=>e(!0)),hn("Zurück",Wn)}function LM(){Fr("Imbiss · Was möchtest du?");for(const n of["🌭 Hotdog","🍔 Hamburger","🍟 Pommes","🍗 Nuggets","🥪 Sandwich","🥗 Salat"])hn(n,()=>{oc=0,Wn()});hn("Zurück",Wn)}function Zp(){if(bt.phase){Du(443,-429,et/2);return}if(tn==="Spielhalle"&&(Fr("Neon Arcade"),["Bowling","Basketball","Turbo Sprint"].forEach((n,t)=>hn(n,()=>gd(ti,t,Wn))),hn("Zurück",Wn)),tn==="Leitstelle"){Fr("Einsatzleitstelle");for(const n of[Qn,os])hn(n===Qn?"Feuerwehr · Brand löschen":"Polizei · Unfallhilfe",()=>{_i(),rt=n,xt.visible=!1,Yt=n.yaw,Gn=.28,Y2(n)});hn("Zurück",Wn)}tn==="Imbiss"&&LM(),tn==="Boxencomputer"&&PM(),tn==="Mode & Haare"&&(Pu=!0,qn.clear(),ds(),Ls.hidden=!1,Nu.observe(Mn),Zs=!0,Ot("submit").textContent="Übernehmen & zurück")}function Iu(n){Fr(n?"Stadt & Nordring":"Offroad & Bergsee"),hn("Weiter",Wn),hn(n?"Süden":"Norden",()=>Iu(!n)),hn("Schnellreise",DM);const t=(jo()?.root||xt).position;ti.insertAdjacentHTML("beforeend",RM(t,n)+'<div class="guide">'+(n?"Von der Garage Richtung Stadt. An der zweiten Kreuzung rechts abbiegen und den <b>türkisen Pfeilen</b> zur Boxengasse folgen.":"Die orange Strecke beginnt hinter der Garage.")+"</div>"),ti.scrollTop=0}Ot("places").onclick=()=>Iu((jo()?.root||xt).position.z<=15);function DM(){Fr("Schnellreise");for(const[n,t,e,i]of[["🏁 Boxengasse",442,-429,et/2],["Spielhalle",83,-166,et],["Einsatzleitstelle",-33,-206,et],["WKST",-25,-317,et],["Gruselhaus",23,-41,et],["✦ Mode & Haare",125,-158,et],["Aquarium",120,547,et],["See-Shop",146,537,et],["Feuerwehr",-68,-196,et],["Polizei",75,-476,et],["Labor",-25,-396,et],["Garage · Rampe",-44,7,et/2],["Tribüne ansehen",0,72,et],...Wr.map(([s,r],o)=>["Imbiss "+(o+1),s,r+6,et])])hn(n,()=>{Du(t,e,i),n==="Tribüne ansehen"&&(Gn=-.27)});hn("Zur Karte",()=>Iu(!0)),hn("Zurück",Wn)}Ot("interact").onclick=Zp;function IM(n){const t=Math.abs(Mt)<.85&&!_e&&!ke&&!en;tn="",t&&!bt.phase&&(!rt&&!Tt&&!ke&&(Math.abs(n.x-83)<6.9&&Math.abs(n.z+170)<8.7&&(tn="Spielhalle"),Math.abs(n.x+33)<6.9&&Math.abs(n.z+210)<8.7&&(tn="Leitstelle")),Wr.some(([s,r])=>Math.hypot(n.x-s,n.z-r-4)<6)&&(tn="Imbiss"),Math.hypot(n.x-125,n.z+159)<7&&!Tt&&(tn="Mode & Haare"),Math.hypot(n.x-448,n.z+429)<9&&!rt&&!Tt&&(tn="Boxencomputer"));const e=Ot("interact");e.hidden=!tn&&!bt.phase||bt.phase==="finish",e.textContent=bt.phase?bt.phase==="finish"?"Zur Boxengasse":"Rennen verlassen":"E · "+tn,Ot("timer").hidden=!bt.phase,Ot("timer").textContent=bt.phase?AM():"",bt.phase?(Ot("action").hidden=!0,Ot("zone").textContent="Nordring"):n.x>230&&n.z<0?Ot("zone").textContent=n.x>436&&n.z<-318?"Boxengasse":n.z>-92||n.x>436?"Zufahrt Nordring":"Nordring":Math.abs(n.x-120)<9&&Math.abs(n.z-535)<10?Ot("zone").textContent="Aquarium":Math.abs(n.x-146)<5&&Math.abs(n.z-529)<5?Ot("zone").textContent="See-Shop":Math.abs(n.x)<16&&Math.abs(n.z)<13&&!Ae&&(Ot("zone").textContent="Ultimative Garage"),Pc()&&(Ot("action").hidden=!0);const i=Math.floor(oc*100);Ot("food").textContent="Hunger "+i+" %",Ot("food").style.background="linear-gradient(90deg,#bd5922 "+i+"%,#132331 "+i+"%)",ri&&(Ot("status").textContent="Notlandung · zum Tierarzt")}function UM(){for(const n of["hair","suit"]){const t=Ot(n),e=document.createElement("div");e.className="tiles",t.parentElement.after(e),Array.from(t.options).forEach((i,s)=>{const r=document.createElement("button");r.type="button",r.title=i.text;const a=n==="hair"?'<ellipse fill="#ebb187" cx="24" cy="24" rx="13" ry="16"/><path stroke="#30231a" stroke-width="3" d="M18 23v3M30 23v3"/><g fill="#703b21">'+['<path d="M7 22Q7 3 23 5Q39 5 39 22ZM18 21H47V25H18Z"/>','<path d="M8 46V19Q8 2 24 2Q41 2 41 19V46H34V18L17 13V46Z"/>','<path d="M11 19Q11 2 24 3Q37 3 37 19L24 12Z"/><circle cx="7" cy="24" r="7"/><circle cx="41" cy="24" r="7"/><circle cx="7" cy="36" r="5"/><circle cx="41" cy="36" r="5"/>','<path d="M10 19L7 5L18 9L25 1L30 8L39 4L37 19L21 13Z"/>'][s]+"</g>":'<path fill="#42a6df" d="M17 7L4 13V32H11L14 22V42H34V22L37 32H44V13L31 7Q24 14 17 7Z"/>'+['<path stroke="white" stroke-width="4" d="M19 11V41M28 11V41"/>','<ellipse cx="24" cy="9" rx="11" ry="8" fill="#16406e"/><path fill="#113258" d="M19 26H29L33 35H15Z"/>','<path fill="#122f57" d="M14 9H19V18H29V9H34V44H25V35H23V44H14Z"/>'][s];r.innerHTML='<svg viewBox="0 0 48 48">'+a+"</svg>",r.onclick=()=>{t.selectedIndex=s,Lc()},e.append(r)})}}UM();const Ni=Ot("portal"),Ls=Ot("start");let Tr=!1;const Al=n=>Ot(n).selectedIndex,md=n=>parseInt(Ot(n).value.slice(1),16);function Lc(){H2(!!Al("figure"),md("tone"),Al("hair"),md("paint"),Al("suit")),Zs=!0}const Mn=Ot("portrait"),NM=Mn.getContext("2d"),Wo=new qh,ro=new su,$p=new Uo(16773338,2.2),Kp=new Uo(8839167,3);$p.position.set(-3,5,4);Kp.position.set(3,3,-3);Wo.add($p,Kp,new iu(16777215,11322848,1.65));Wo.background=new te(2309461);const Jp=new Me(new Xn(.74,.78,.065,64),new ni({color:1319990}));Jp.position.y=-.04;const jp=new Me(new ls(.73,.012,8,64),new bn({color:16743222}));jp.rotation.x=et/2;Wo.add(Jp,jp);let Zs=!0,Uu=-.36,Ch=0;function FM(){const n=Mn.clientWidth,t=Mn.clientHeight;if(!n||!t)return;Zs=!1;const e=Math.min(devicePixelRatio,2);Mn.width=Math.round(n*e),Mn.height=Math.round(t*e),Ui.setPixelRatio(e),Ui.setSize(n,t,!1);const i=Math.max(2.56,1.65*t/n),s=i*n/t;Object.assign(ro,{left:-s/2,right:s/2,top:i/2,bottom:-i/2}),ro.position.set(0,2.18,7),ro.lookAt(0,1.04,0),ro.updateProjectionMatrix();const r=xt.position.clone(),o=xt.rotation.y,a=xt.parent,c=xt.visible;xt.visible=!0,Wo.add(xt),xt.position.set(0,.025,0),xt.rotation.y=Uu,Ui.render(Wo,ro),NM.drawImage(Vs,0,0,Mn.width,Mn.height),a.add(xt),xt.visible=c,xt.position.copy(r),xt.rotation.y=o}Mn.onpointerdown=n=>{Mn.setPointerCapture(n.pointerId),Ch=n.clientX};Mn.onpointermove=n=>{Mn.hasPointerCapture(n.pointerId)&&(Uu+=(n.clientX-Ch)*.015,Ch=n.clientX,Zs=!0)};Mn.onkeydown=n=>{(n.key==="ArrowLeft"||n.key==="ArrowRight")&&(Uu+=n.key==="ArrowLeft"?-.4:.4,Zs=!0)};const Nu=new ResizeObserver(()=>Zs=!0);Nu.observe(Mn);Ot("avatar").oninput=Ot("avatar").onchange=Lc;Lc();Ot("avatar").onsubmit=n=>{n.preventDefault(),Lc(),Cp(),Nu.disconnect(),Pu=!1,Ls.hidden=!0,Jo(),hc=performance.now()};Ot("view").onclick=()=>{Tr=!Tr,Ot("view").textContent=Tr?"Verfolger":"Ich-Sicht"};Ot("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{document.body.classList.toggle("compact"),Jo()}};const OM=[{name:"Gruselhaus · Kids",x:23,z:-42,url:"./kids.html"},{name:"REVIER",x:88,z:119,url:"https://thronluemmel-cmyk.github.io/revier-spiel/"},{name:"WKST · Kollektion",x:-25,z:-319,url:"./shop.html"}];let Nn;function Fu(){if(!Nn||!Ni.hidden)return;qn.clear(),ds(),Yn=-1,Mt=0;const n=document.createElement("iframe");n.title=Nn.name,n.sandbox.add("allow-scripts","allow-same-origin","allow-pointer-lock"),n.src=Nn.url,Ni.hidden=!1,Ko(),Ni.append(n),n.focus()}Ot("visit").onclick=Fu;function Qp(){Ni.querySelector("iframe")?.remove(),Ni.hidden=!0,window.focus(),qn.clear(),ds(),hc=performance.now()}Ot("back").onclick=Qp;window.addEventListener("message",n=>{n.source===Ni.querySelector("iframe")?.contentWindow&&n.data==="mw-return"&&Qp()});let Ae=!1,Ve=!1,cc=!1,wr=!1;function hi(n){return be((n+39)*.35,0,8.4)}function Dn(n,t){return n>=-39&&n<-15&&t>=3&&t<=11}function Ds(n){return Ae?Ve?14:n.x>=4&&n.x<=12&&Math.abs(n.z)<=4.5?8.4+(4.5-n.z)*5.6/9:hi(n.x):he(n.x,n.z)}function zM(n,t,e,i){const s=i+.13,r=Math.abs(e-7)<=4-s;if(Ae){if(Ve&&e<-12+s||e<-12+s)return!1;if(t<-15+s)return!Ve&&r;const a=Math.abs(t-8)<=4-s;if(Math.abs(t-8)<4+s&&Math.abs(e)<4.5+s){if(a){if(Ve&&n.z>4.5&&e<4.5+s||!Ve&&e<-4.5+s&&n.z<-4.5)return!1}else if(Math.hypot(Math.max(0,Math.abs(t-8)-4),Math.max(0,Math.abs(e)-4.5))<s)return!1}if(Ve&&t<-12.8+i)return!1;for(const c of[-1,1]){const l=(Ve?-5:-7.5)+3.1*c;if(Math.hypot(t-l,Math.abs(e)-(Ve?0:3))<i+.25)return!1}return!(Math.abs(t)>15-s||e>12-s)}if(Math.abs(e)<3.3+i&&[52.05,59.95,62.05,69.95].some(a=>Math.abs(a-t)<.65+i))return!1;if(t<-39||t>=-15||Math.abs(e-7)>4+i||n.x<-39&&r)return!0;const o=i<.6?2.16:Tt?3.1:rt?.truck?3.55:2.05;return hi(t-i)>=o+.36}const Ou=Li.map((n,t)=>{const e=new fe;re.add(e),e.position.set(n.home.x,4,n.home.z),G(e,0,-.16,0,4.6,.24,5.4,16738342);const i=zo[[12,13,4,5][t]].root.clone();i.position.set(0,0,0),i.rotation.y=n.yaw,e.add(i);for(const s of[-1,1])G(re,n.home.x+s*2.35,3.8,n.home.z,.16,7.6,.25,3490901);return e});let en;function BM(n){const t=Li.indexOf(n);en={car:n,t:0,i:t},xt.position.set(0,.05,0),Ou[t].children[1].visible=!1,n.root.position.y=4}function kM(n){if(!en)return;const{car:t,i:e}=en,i=en.t+=n,s=Ou[e];s.position.y=4*be(1-i/2,0,1),t.root.position.y=s.position.y,t.root.position.z=t.home.z+(t.truck?1:-1)*be((i-2)*4,0,5),i>3.25&&(xt.position.copy(t.root.position),xt.position.x-=Math.sign(t.home.x)*3.1,en=void 0,s.position.y=4,s.children[1].visible=!0)}const Or=new Map;function HM(n){const t=jo();if(!t){Ot("status").textContent="";return}const e=t.root.position;let i=Or.get(t.root);if(!i){const c=new fe;t.root.add(c);for(let l=0;l<30;l++)G(c,(l%2?1:-1)*(rt?1.06:.44),.5+Math.random()*.38+(rt?.truck?1:Tt?.index!==void 0?.44:0),(Math.random()-.5)*(rt?3.9:1.45),.09,.11,.21,7557174);i={dirt:0,damage:0,mud:c},Or.set(t.root,i)}const s=bt.phase==="pit"?0:Math.abs(Mt)*n,r=c=>Math.abs(e.x-c)<2.78&&Math.abs(e.z)<3.25,o=rt?Ae&&!Ve&&r(-7.5):!_e&&r(56),a=rt?Ve&&r(-5):ke?Go()&&Math.abs(Mt)<1:Je()?!_e&&Math.hypot(e.x+29,e.z+5)<6:!_e&&r(66);if(cc=!!rt&&o,!_e||!Je()){const c=e.z>15&&(Math.abs(hs(e.x,e.z))<8||Math.abs(e.x)<9&&e.z<55);i.dirt=o?0:Math.min(1,i.dirt+s/(c?520:e.z>15?960:3800)),i.damage=a?0:Math.min(1,i.damage+s/25e3)}Tt&&!_e&&i.damage>=1&&(Mt=be(Mt,-3,6))}function VM(){const n=jo(),t=n?Or.get(n.root):void 0;if(Ot("meters").hidden=!t,T2(performance.now()/1e3,!!rt&&cc),!t||!n){Ot("status").textContent="";return}const e=n.root.position,i=r=>Math.abs(e.x-r)<2.78&&Math.abs(e.z)<3.25,s=rt?cc?"✓ Sauber":Ve&&i(-5)?"✓ Repariert":"":_e?"":i(56)?"✓ Gepflegt":i(66)?"✓ Gesund":"";Ot("status").textContent=s||(t.damage>=1?Je()?"Zum Heliport":ke?"Zum Steg":rt?"Zur Werkstatt":"Zum Tierarzt":""),t.mud.children.forEach((r,o)=>r.visible=o<Math.floor(t.dirt*30));for(const r of["dirt","damage"]){const o=Math.floor(t[r]*100),a=Ot(r);a.value!==o&&(a.value=o,Ot(r+"Value").textContent=o+" %")}Ot("faultLabel").textContent=rt||ke||Je()?"Defekt":"Krankheit"}function t0(){Tt?.index===1&&(es=!0)}Ot("magic").onclick=t0;function _i(){_u(),Wp(),ri=void 0,ac=!1,Wn(),Ko(),ke=!1,Bp(),Ve=!1,cc=!1,Ae=!1,wr=!1,en=void 0,Ou.forEach(n=>{n.position.y=4,n.children[1].visible=!0}),es=!1,bu(0),Tt=void 0,_e=!1,re.add(xt),co(!1);for(const n of Ur)n.root.position.copy(n.home),n.root.rotation.y=n.yaw=0,n.animate(0,0,!1);for(const n of[...Li,...Ja])n.root.position.copy(n.home),n.yaw=n.truck||Ja.includes(n)?0:et,n.root.rotation.set(0,n.yaw,0,"YXZ");rt=void 0,xt.visible=!0,xt.rotation.y=0,xt.position.set(0,.05,-1),Mt=qi=Yt=Ln=0,Gn=.21}Ot("reset").onclick=_i;Ot("lake").onclick=()=>{_i(),xt.position.set(140,.4,558),Yt=xt.rotation.y=0,Gn=.3};Ot("stable").onclick=()=>{_i(),xt.position.set(38,.05,6.7),Yt=xt.rotation.y=et,Gn=.29};function Vn(n,t,e,i=!1){const s=(rt?.root||Tt?.root||xt).position,r=i?he(n,t):s.y;return zM(s,n,t,e)&&(bt.phase!=="go"||Xp(n,t))&&!Is(n,t,e,Ae?12:r,!!rt?.truck,i,Lu())&&[...Li,...Ja,...Ur].every(o=>o===rt||o===Tt||Math.hypot(n-o.root.position.x,t-o.root.position.z,r-o.root.position.y)>e+o.radius)}function zu(){return[...Li,...Ja].find(n=>xt.position.distanceTo(n.root.position)<n.radius+1.6)}let an=0;function e0(){return Ur.find(n=>xt.position.distanceTo(n.root.position)<n.radius+1.66)}function Bu(){if(!(bt.phase||Pc())){if(ke){if(!Go()||Math.abs(Mt)>2){an=performance.now()+1400;return}Bp(),ke=!1,co(!1),xt.position.set(140,.4,562),Yt=xt.rotation.y=et,Mt=Ln=an=0;return}if(!rt&&!Tt&&qp()&&Go()){ke=!0,Yt=mn.rotation.y,Mt=Ln=an=0,co(!0),xt.position.copy(mn.position),xt.position.y+=.21,xt.rotation.y=Yt;return}if(!en){if(Tt){if(_e||Math.abs(Mt)>1){an=performance.now()+1500;return}const n=Tt.root.position;for(let t=0;t<16;t++){const e=Yt+et/2+t*et/8,i=n.x+(Tt.radius+.83)*Math.sin(e),s=n.z+(Tt.radius+.83)*Math.cos(e);if(!(!Vn(i,s,.43)||Math.abs(he(i,s)-n.y)>1)){Tt.animate(0,0,!1),re.add(xt),xt.visible=!0,co(!1),xt.position.set(i,Ds(new L(i,n.y,s))+.05,s),xt.rotation.y=Yt,es=!1,bu(0),Tt=void 0,Ln=Mt=an=0;return}}an=performance.now()+1500;return}if(!rt&&(Tt=e0())){Ae=Dn(Tt.root.position.x,Tt.root.position.z)&&Tt.root.position.y>=hi(Tt.root.position.x)-.05,xt.visible=!Je(),Tt.root.add(xt),xt.position.set(0,.94,0),xt.rotation.y=0,co(!0),Yt=Tt.yaw,Mt=Ln=an=0,Gn=.27;return}if(rt){if(Math.abs(Mt)>1||rt.root.position.y>Ds(rt.root.position)+.1){an=performance.now()+1400;return}const n=rt.root.position;for(let t=0;t<16;t++){const e=rt.yaw+et/2+t*et/8,i=n.x+Math.sin(e)*(rt.radius+.94),s=n.z+Math.cos(e)*(rt.radius+.94);if(!(!Vn(i,s,.41)||Math.abs(Ds(new L(i,n.y,s))-n.y)>1.25)){xt.position.set(i,Ds(new L(i,n.y,s))+.05,s),xt.visible=!0,Ko(),rt=void 0,Yt+=Ln,Ln=0,an=0;return}}an=performance.now()+1400}else{if(rt=zu(),!rt)return;const n=rt.root.position;Ve=n.y>=13.99&&Math.abs(n.x)<15&&Math.abs(n.z)<=12,Ae=n.y>0&&(Dn(n.x,n.z)&&Math.abs(n.y-hi(n.x))<.2||n.y>=8.39&&Math.abs(n.x)<=15&&Math.abs(n.z)<=12),xt.visible=!1,Yt=rt.yaw,Ln=0,Mt=qi=0}}}}const Ci=vM(Ui,n=>{if(_i(),an=0,"index"in n){const t=n.index;Ur[t].root.removeFromParent(),Ur[t]=n,re.add(n.root)}else{const t=Li.includes(n)?Li.indexOf(n):n.truck?0:2;Li[t].root.removeFromParent(),Li[t]=n,re.add(n.root)}if(_i(),!("index"in n)){BM(n);return}xt.position.copy(n.home),xt.position.z+=n.radius+.96,Bu()});function n0(){if(bt.phase||en)return;qn.clear(),ds(),Yn=-1;const n=rt||zu();Ci.show(Je()?3:Tt||Math.abs(xt.position.x-38)<15&&Math.abs(xt.position.z+3)<12&&!rt?2:n?Number(n.truck):xt.position.z>0?1:0)}Ot("browse").onclick=n0;Ot("action").onclick=Bu;window.onkeydown=n=>{if(!(!Ls.hidden||!Ni.hidden||en)){if(!ti.hidden){n.code==="Escape"&&Wn();return}if(!Ci.open&&n.code==="KeyE"&&!n.repeat&&(tn||bt.phase)){Zp();return}if(!Ci.open&&n.code==="KeyC"&&!n.repeat&&Ot("view").click(),!Ci.open&&n.code==="KeyE"&&Nn&&!n.repeat){Fu();return}if(Ci.open){n.code==="Escape"&&Ci.close();return}if(n.code==="KeyM"){n0();return}n.code==="Space"&&n.preventDefault(),!n.repeat&&n.code==="KeyE"&&Bu(),n.code==="KeyG"&&t0(),n.code==="KeyR"&&_i(),qn.add(n.code)}};window.onkeyup=n=>qn.delete(n.code);let i0=0,s0=0;Vs.onpointerup=n=>{if(!Nn||Math.hypot(n.clientX-i0,n.clientY-s0)>8)return;const t=new F1;t.setFromCamera(new ft(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),_n);const e=new L(Nn.x,3,Nn.z+(Nn.x===88?6:-7));t.ray.intersectsBox(new cs().setFromCenterAndSize(e,new L(Nn.x<0?28:16,9,13)))&&Fu()};let Yn=-1,Ph=0,Lh=0,lc=-1;Vs.onpointerdown=n=>{i0=n.clientX,s0=n.clientY,Yn=n.pointerId,Vs.setPointerCapture(Yn),Ph=n.clientX,Lh=n.clientY};Vs.onpointermove=n=>{if(Yn!==n.pointerId)return;const t=(n.clientX-Ph)*.006;rt||Tt||ke?Ln-=t:Yt-=t,Gn=be(Gn+(n.clientY-Lh)*.004,-.31,.55),Ph=n.clientX,Lh=n.clientY};Vs.onlostpointercapture=()=>Yn=-1;function r0(n){if(n.pointerId!==lc)return;const t=Nr.getBoundingClientRect(),e=n.clientX-t.left-t.width/2,i=n.clientY-t.top-t.height/2,s=Math.max(38,Math.hypot(e,i));sc=e/s,rc=-i/s,Yp.style.transform="translate("+sc*38+"px,"+-rc*38+"px)"}Nr.onpointerdown=n=>{lc=n.pointerId,Nr.setPointerCapture(lc),r0(n)};Nr.onpointermove=r0;function ds(){lc=-1,sc=rc=0,Yp.style.transform=""}Nr.onlostpointercapture=ds;for(const[n,t]of[["rise","Space"],["lower","KeyF"]]){const e=Ot(n);e.onpointerdown=i=>{e.setPointerCapture(i.pointerId),qn.add(t)},e.onlostpointercapture=()=>qn.delete(t)}window.onblur=()=>{qn.clear(),ds(),Yn=-1};const Ai=n=>Number(qn.has(n)),Dh=1.12;function GM(n,t){if(!Vn(n.x,n.z,Dh,!0))for(let e=1;e<=18;e++)for(let i=0;i<32;i++){const s=t+(i%2?1:-1)*Math.ceil(i/2)*et/16,r=.18*Math.sin(s),o=.18*Math.cos(s),a=n.x+e*r,c=n.z+e*o;if(!Vn(a,c,Dh,!0))continue;let l=!0;for(let h=1;h<e;h++){const u=n.x+h*r,f=n.z+h*o;if(Is(u,f,.12,he(u,f),!0)){l=!1;break}}if(l){n.set(a,he(a,c),c);return}}}function WM(n,t,e){if(!Tt)return;const i=Tt.root.position,s=!Je()&&(Or.get(Tt.root)?.damage??0)>=1;let r=Ai("Space")-Ai("KeyF");if(s){if(r=0,_e){if(!ri)for(let g=0;g<=210&&!ri;g+=2)for(let m=0;m<48;m++){const p=m*et/24,M=i.x+g*Math.sin(p),_=i.z+g*Math.cos(p);if(!ws(M,_,2)&&!Dn(M,_)&&!$o(M,_)&&Vn(M,_,1.65,!0)){ri=new L(M,he(M,_),_);break}}if(e=t=Mt=0,ri){const g=ri.x-i.x,m=ri.z-i.z,p=Math.hypot(g,m);if(p>.15){const M=Math.min(p,n*10),_=i.x+g*M/p,v=i.z+m*M/p;Is(_,v,Tt.radius,i.y)||ws(_,v,1.5)&&i.y<39||i.y<he(_,v)+1?i.y+=n*8:(i.x=_,i.z=v,Tt.yaw=Math.atan2(g,m))}else r=-.55}}}else ri=void 0;const o=Dn(i.x,i.z)&&i.y>=hi(i.x)-.08;if((Tt.canFly||es)&&r>0&&!_e){if(Dn(i.x,i.z)&&!o){Mt=0,an=performance.now()+900,Tt.animate(n,0,!1);return}ws(i.x,i.z,.65)?an=performance.now()+1200:(_e=!0,Ae=!1)}Yt=Tt.root.rotation.y=Tt.yaw-=t*n*(_e?1.65:2.26),Yn<0&&(Ln*=Math.exp(-4*n));const a=s&&!_e?6:Je()?_e?32:0:_e?23:11;Je()&&!_e&&(e=0),Mt=Fe.damp(Mt,e<0?e*4:e*a,6,n);const c=i.x+Math.sin(Yt)*Mt*n,l=i.z+Math.cos(Yt)*Mt*n;function h(g,m,p){return!(Dn(g,m)&&p<hi(g)-.001&&p+3.45>hi(g))&&!Is(g,m,Tt.radius,p)&&(!ws(g,m,Je()?3.72:.65)||p>(Math.abs(g)<19?38:9.5))&&(Dn(g,m)&&p>=hi(g)-.001||p>he(g,m)+3.5||Vn(g,m,Tt.radius))}if(!_e&&!Je()){if(e*Mt<0){Mt=0;return}Ae||GM(i,Yt+(Mt<0?et:0));const g=i.x,m=i.z;o0(i,Math.sin(Yt)*Mt*n,Math.cos(Yt)*Mt*n,Dh,!0),g<-39&&Dn(i.x,i.z)&&(Ae=!0),i.x<-39&&(Ae=!1),Math.hypot(i.x-g,i.z-m)<1e-5&&(Mt=0)}else(_e?h(c,l,i.y):Vn(c,l,Tt.radius))?(i.x=c,i.z=l):(Math.abs(Mt)>2?br():Ps=!0,Mt=0);const u=Dn(i.x,i.z),f=hi(i.x),d=u&&i.y>=f-.001,x=_e?d?f:he(i.x,i.z):Ds(i);if(_e){let g=be(i.y+r*10*n,x,100);u&&!d&&g+3.45>f&&(g=i.y,r>0&&br()),g>=i.y||h(i.x,i.z,g)?i.y=g:r<0&&(an=performance.now()+900,Is(i.x,i.z,Tt.radius,g)&&br()),i.y<=x+.001&&r<=0&&!ws(i.x,i.z,.65)&&(d&&Math.abs(i.z-7)<=4-Tt.radius||!d&&Vn(i.x,i.z,Tt.radius,!Je()))&&(_e=!1,Ae=d,ri=void 0)}_e||(i.y=x),Tt.animate(n,Math.abs(Mt)/Math.max(1,a),_e),bu(n,es&&_e?i:void 0,Yt)}function o0(n,t,e,i,s=!1){if(!t&&!e)return;if(Vn(n.x+t,n.z+e,i,s)){n.x+=t,n.z+=e,s||(wr=!1);return}const r=Math.hypot(t,e);let o=0,a=0,c=0;function l(u,f){const d=t*u+e*f;d>c&&Vn(n.x+u,n.z+f,i,s)&&(c=d,o=u,a=f)}l(t,0),l(0,e);for(let u=1;(rt||s)&&u<=5;u++){const f=u*et/12,d=Math.cos(f),x=Math.sin(f);if(d*d*r*r<=c)break;for(const g of[-1,1])l((t*d-e*x*g)*d,(t*x*g+e*d)*d)}const h=Math.sqrt(c)/r;if(h>.035&&(n.x+=o,n.z+=a),(rt||s)&&h<.65&&(Math.abs(Mt)>2.2?br():Ps=!0),rt&&(h<=.035?Mt=0:wr||(Mt*=Math.max(.35,h)),h>.035)){const u=Math.atan2(o*Math.sign(Mt),a*Math.sign(Mt)),f=Math.atan2(Math.sin(u-Yt),Math.cos(u-Yt));rt.yaw+=be(f,-.012,.012)}s||(wr=!0)}function XM(n){if(en){kM(n);return}wl=Ps?0:wl+n,wl>.18&&(ac=!1),Ps=!1;const t=(Tt?.root||rt?.root||xt).position;if(_M(n,t,!!rt&&!Ae,Vn)&&(Math.abs(Mt)>2?br():Ps=!0,Mt*=.965),$2(n,rt,Mt),bt.phase&&bt.phase!=="go"){if(bM(n),bt.phase==="finish"&&bt.elapsed>=(bt.laps===1?3:5)){Du(446.9,-334,0);return}Yt=bt.car.yaw,Mt=0;return}gM(n,(Tt?.root||rt?.root||xt).position,!!rt,Vn),HM(n);const e=be(sc+Ai("KeyD")-Ai("KeyA"),-1,1),i=be(rc+Ai("KeyW")-Ai("KeyS"),-1,1),s=t.z>15&&(Math.abs(hs(t.x,t.z))<8||Math.abs(t.x)<9&&t.z<55),r=rt||Tt||ke?Math.abs(Mt):Math.min(1,Math.hypot(e,i))*5.7,o=4*(s?520:t.z>15?960:3800);if(oc=Math.min(1,oc+r*n/o),ke){Yn<0&&(Ln*=Math.exp(-4*n)),Yt-=e*n*1.72,Mt=Fe.damp(Mt,Ai("Space")?0:i*(i<0?6:20),Ai("Space")?7:2.4,n),hM(Yt,Mt,n)||(Math.abs(Mt)>2?br():Ps=!0,Mt=0),xt.position.copy(mn.position),xt.position.y+=.21,xt.rotation.y=Yt;return}if(Tt){WM(n,e,i);return}const a=(rt?.root||xt).position;let c=0,l=0;if(rt){const A=a.y<=Ds(a)+.08+(rt.truck?Math.max(...rt.wheels.map(P=>P.userData.bump||0)):0);if(A){const P=Or.get(rt.root)?.damage??0,N=1-.5*P*P,k=Math.min(Ae?9:1/0,rt.max*(a.z>15&&!rt.truck?.61:1))*N,H=Ai("Space")?24:i*Mt<0?17:i===0?5:0;H?Mt=Math.sign(Mt)*Math.max(0,Math.abs(Mt)-H*n):Mt+=i*n*(rt.truck?10:13),Mt=be(Mt,-9*N,k),Mt*=Math.exp(-xc(a.x,a.z)*n*1.5),rt.yaw-=e*n*(wr&&Math.abs(Mt)<2?(i||Math.sign(Mt)||1)*.65:be(Mt/4,-1,1))*(2.2-Math.abs(Mt)*.025)}Yt=rt.yaw,Yn<0&&(Ln*=Math.exp(-4*n));const S=A&&!Ae&&!rt.truck&&a.z<-15&&a.x<230&&!Dn(a.x,a.z),E=Yt+j2(n,e,Mt,S);c=Math.sin(E)*Mt*n,l=Math.cos(E)*Mt*n;for(const P of rt.wheels)P.rotation.x+=Mt*n/rt.r}else{const A=Math.min(1,Math.hypot(e,i)),S=n*5.7/Math.max(1,Math.hypot(e,i));c=(i*Math.sin(Yt)-e*Math.cos(Yt))*S,l=(i*Math.cos(Yt)+e*Math.sin(Yt))*S,A>.01&&(xt.rotation.y=Math.atan2(c,l)),pd+=n*11*A,vp(pd,A)}const h=rt?.radius??.39,u=a.x,f=a.z;if(o0(a,c,l,h),bt.phase==="go"&&(TM(n),String(bt.phase)==="finish"&&(Mt=0)),Pc()&&rt){const A=Fe.smoothstep(-Gr(a.x,a.z),0,4);a.y=A*(-1.14+.09*Math.sin(performance.now()*.003)),qi=0,Mt=be(Mt,-7,16),rt.root.rotation.set(.035*A*Math.sin(performance.now()*.002),Yt,.05*A*Math.cos(performance.now()*.003),"YXZ");return}rt&&(wr||a.z>=-15||a.x>=230?Ko():Q2(a,Yt,rt.wheels)),u<-39&&Dn(a.x,a.z)&&(Ae=!0),a.x<-39&&(Ae=!1),Ae&&a.x>=4&&a.x<=12&&(!Ve&&f>=-4.5&&a.z<-4.5?Ve=!0:Ve&&f<-4.5&&a.z>=-4.5&&(Ve=!1));let d=Ds(a);if(!rt){a.y=$o(a.x,a.z)?.4:d+.05;return}const x=rt.wheels.map(A=>{const{x:S,z:E}=A.position,P=rt.truck?S2(a.x+S*Math.cos(Yt)+E*Math.sin(Yt),a.z-S*Math.sin(Yt)+E*Math.cos(Yt)):0;return A.userData.bump=P,P}),g=x.reduce((A,S)=>A+S)/4;d+=g;const m=a.y;qi-=22*n,a.y+=qi*n,Ae||u>=-39&&a.x<-39&&Math.abs(a.z-7)<4?(a.y=d,qi=0):a.y<=d&&(a.y=d,qi=g>0?0:be((d-m)/n,0,10));const p=Math.sin(Yt),M=Math.cos(Yt),_=(A,S)=>Math.atan2(he(a.x+A,a.z+S)-he(a.x-A,a.z-S),2),T=Ae&&!Ve&&Math.abs(a.x-8)<=4&&Math.abs(a.z)<=4.5?Math.atan(5.6/9):0,w=Ae&&Dn(a.x,a.z)?.337:0,C=rt.root.rotation;C.y=Yt,C.x=Fe.damp(C.x,a.y>d+.05?-Math.atan2(qi,Math.abs(Mt)+1):-_(p,M)+Math.atan2(x[0]+x[2]-x[1]-x[3],6.16)+M*T-p*w,10,n),C.z=Fe.damp(C.z,_(M,-p)+p*T+M*w+Math.atan2(x[2]+x[3]-x[0]-x[1],5.6),10,n),rt.wheels.forEach((A,S)=>{const E=x[S]-g+A.position.z*Math.sin(C.x)-A.position.x*Math.sin(C.z);A.position.y=Fe.damp(A.position.y,rt.r+(g?be(E,-.42,.52):0),35,n)})}function qM(){VM();const n=(Tt?.root||rt?.root||xt).position,t=Yt+Ln,e=rt===Qn||rt===os,i=n.clone();i.y+=e?2.45:ke?1.35:Tt?1.85:rt?rt.truck?1.55:1:1.23;const s=e?10:ke?8.3:Ae?7.2:Je()?11:Tt?7:rt?8.6:4.7,r=new L(-Math.sin(t),(e?Math.max(.56,Math.tan(Gn)):Math.tan(Gn))+(Ae&&!Ve&&Math.abs(n.x-8)<4&&Math.abs(n.z)<5?Math.max(0,Math.cos(t)*.55):0),-Math.cos(t));_n.position.copy(i).addScaledVector(r,.25);for(let f=.3;f<=s+.01;f+=.2){const d=i.clone().addScaledVector(r,f);if(Ae&&(d.y>19.12||!Ve&&d.y>13.45&&!(Math.abs(d.x-8)<4&&Math.abs(d.z)<4.5)&&n.y<11||Math.abs(d.x-8)<4&&Math.abs(d.z)<4.5&&d.y<8.6+(4.5-d.z)*5.6/9)||!Ae&&Dn(d.x,d.z)&&Math.abs(d.y-hi(d.x)+.16)<.36||Is(d.x,d.z,.18,d.y,!1,!1,Lu())||_e&&ws(d.x,d.z)&&d.y<(Math.abs(d.x)<19?21:9.5)||d.y<he(d.x,d.z)+.25)break;_n.position.copy(d)}if(e&&!Tr){const f=_n.position.distanceTo(i);f<6&&(_n.position.y+=6-f)}_n.lookAt(i),en&&(_n.position.set(0,3.8,0),_n.lookAt(en.car.root.position.clone().add(new L(0,1.3,0)))),Tr&&!en&&(_n.position.copy(n),_n.position.y+=rt?rt.truck?2.45:1.32:Tt?Je()?1.85:2.68:1.81,_n.rotation.set(.16-Gn-(rt?.root.rotation.x||0),t+et,0,"YXZ")),Nn=_e||en?void 0:OM.find(f=>Math.hypot(n.x-f.x,n.z-f.z)<9),Ot("visit").hidden=!Nn,Ot("visit").textContent=Nn?"E · "+Nn.name:"",M2(n);const o=performance.now()*.001;R2(o,n),lM(o,ke?Mt:0,Pc()?n:void 0,Yt,Mt),C2(o),oM(o,n),aM(o,rt,Mt),fM(o,n),Ot("zone").textContent=n.z>526&&Gr(n.x,n.z)<55?ke?"Bergsee":$o(n.x,n.z)?"Bootssteg":"Strand":n.x>230&&n.z<=15?"Stadtpark":n.x>230&&n.z>15&&n.z<460?"Bergpass":Ve?"2. OG · Werkstatt":Ae?Math.abs(n.x-8)<4&&Math.abs(n.z)<=4.5?"Rampe · Service":"1. OG · Waschhalle":Math.abs(n.z)<6&&n.x>51&&n.x<71?n.x<61?"Pflegeplatz":"Tierarztpraxis":Math.abs(n.x-25)<18&&Math.abs(n.z+50)<17?"Gruselhaus Albersdorf":n.x>53&&n.z>78?"Hüttenwald":n.x>58&&n.x<86&&n.z>14&&n.z<71?"Koppeln":n.x>24&&n.x<52&&n.z>14&&n.z<48?"Reitplatz":Math.abs(n.x+29)<9&&Math.abs(n.z+5)<9?"Heliport":Math.abs(n.x-38)<15&&Math.abs(n.z+3)<12?"Reitstall":Math.abs(n.z)<13&&Math.abs(n.x)<16?"Monster-Garage":n.z>15?"Offroad":"City",Ot("speed").textContent=rt?rt.name+"  ·  "+Math.round(Math.abs(Mt)*3.6)+" km/h":"";const a=zu(),c=Ot("action");c.hidden=!rt&&!a,c.textContent=rt?performance.now()<an?"Anhalten und Platz suchen":"Aussteigen":"Einsteigen · "+(a?.name??"");const l=Tt||!rt&&e0();if(l&&(c.hidden=!1,c.textContent=Tt?_e?"Flug · "+Math.round(n.y-he(n.x,n.z))+" m":Je()?"Aussteigen":"Absteigen":(l.index===4?"Einsteigen · ":"Aufsteigen · ")+l.name,Tt&&performance.now()<an&&(c.textContent=_e?"Freie Landefläche suchen":ws(n.x,n.z,.65)?"Erst ins Freie reiten":"Anhalten und Platz suchen")),Tt&&(Ot("speed").textContent=Tt.name+" · "+Math.round(Math.abs(Mt)*3.6)+" km/h"),Ot("magic").hidden=Tt?.index!==1||es,Ot("flight").hidden=!Tt?.canFly&&!es,document.querySelector("footer").textContent=Tt?(Je()?"WASD · Fliegen   /   E · Aussteigen":"WASD · Reiten   /   E · Absteigen")+(Tt.canFly||es?"   /   Leertaste · Steigen   /   F · Sinken & landen":Tt.index===1?"   /   G · Zauber erwecken":""):"WASD · Bewegen   /   Maus ziehen · Umsehen   /   E · Ein- & Aufsteigen   /   Leertaste · Handbremse",ke||!rt&&!Tt&&qp()){if(c.hidden=ke&&!Go(),c.textContent=ke?Go()?Math.abs(Mt)>2?"Zum Anlegen bremsen":"Am Steg aussteigen":"Zum Steg zurück":"Einsteigen · Motorboot",ke){const f=140-n.x,d=562-n.z,x=Math.atan2(f,d)-Yt,g=["↑","↖","←","↙","↓","↘","→","↗"][(Math.round(x*4/et)%8+8)%8];Ot("speed").textContent=Math.round(Math.abs(Mt)*3.6)+" km/h · "+g+" Steg "+Math.round(Math.hypot(f,d))+" m"}document.querySelector("footer").textContent="WASD · Boot steuern   /   Leertaste · Bremsen   /   E · Am Steg ein- und aussteigen"}IM(n),(tn==="Spielhalle"||tn==="Leitstelle")&&(Ot("zone").textContent=tn);const h=Tt?.root||rt?.root||xt,u=h.visible;Tr&&!en&&(h.visible=!1),Ui.render(re,_n),h.visible=u}_i();let hc=performance.now();function uo(n){let t=Math.min(.1,(n-hc)/1e3);if(hc=n,Ls.hidden||Pu){const e=!Ls.hidden||Ci.open||!Ni.hidden||!!en||!ti.hidden;Z2(rt,e),W2("city",Math.abs(Er),e),X2(bt.phase?"f1":ke?"marine":rt?rt.truck?"v8":"auto":Je()?"rotor":Tt&&!_e?"pony":void 0,Mt,e,!!Tt&&!Je())}if(!ti.hidden){requestAnimationFrame(uo);return}if(!Ls.hidden&&Zs&&FM(),!Ls.hidden||!Ni.hidden){requestAnimationFrame(uo);return}if(xM(t),Ci.open){Ci.render(t),requestAnimationFrame(uo);return}for(;t>0;){const e=Math.min(t,.008333333333333333);XM(e),t-=e}qM(),requestAnimationFrame(uo)}requestAnimationFrame(uo);
