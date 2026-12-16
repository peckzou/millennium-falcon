var Fi=[["fans","\u5FAA\u73AF\u98CE\u673A",["\u4F4E\u901F","\u6807\u51C6","\u5F3A\u51B7"],"\u8C03\u6574\u4E09\u5904\u98CE\u673A\u548C\u5EA7\u8231\u6563\u70ED\u901F\u5EA6"],["foot","\u73AF\u5ECA\u5F15\u5BFC",["\u5173\u95ED","\u6D41\u52A8","\u5E38\u4EAE"],"\u67E5\u770B\u8D70\u5ECA\u5730\u677F\u4E24\u4FA7\u7684\u5F15\u5BFC\u706F"],["doors","\u611F\u5E94\u8231\u95E8",["\u81EA\u52A8","\u5168\u5F00"],"\u7EDF\u4E00\u63A7\u5236 16 \u6247\u5185\u8231\u95E8\u5E76\u6E05\u9664\u5355\u95E8\u5E38\u5F00"],["alarm","\u8B66\u62A5\u6F14\u7EC3",["\u89E3\u9664","\u6F14\u7EC3\u4E2D"],"\u5207\u6362\u7EA2\u8272\u8231\u706F\u4E0E\u95F4\u6B47\u63D0\u793A\u97F3"],["cart","\u673A\u52A1\u8F66",["\u5DE1\u903B","\u8DDF\u968F","\u5F85\u547D"],"\u53EC\u56DE K-07\uFF0C\u6216\u8BA9\u5B83\u505C\u7559\u3001\u7EE7\u7EED\u5DE1\u903B"],["holo","\u5168\u606F\u68CB\u684C",["\u5173\u95ED","\u6295\u5F71\u4E2D"],"\u5728\u4E3B\u4F11\u606F\u8231\u6295\u5C04\u65CB\u8F6C\u7684\u8239\u4F53\u6A21\u578B"],["radio","\u8231\u5185\u7535\u53F0",["\u9759\u9ED8","\u661F\u6E2F","\u6DF1\u7A7A"],"\u5207\u6362\u4E24\u5957\u5408\u6210\u97F3\u4E50\u9891\u9053"],["light","\u8231\u5185\u7167\u660E",["\u591C\u822A","\u6807\u51C6","\u68C0\u4FEE"],"\u4E0E\u9A7E\u9A76\u53F0 01 \u53F7\u65CB\u94AE\u8054\u52A8"],["dish","\u5929\u7EBF\u4F3A\u670D",["\u5F52\u4F4D","\u626B\u63CF"],"\u8F6C\u52A8\u8239\u4F53\u4E0A\u65B9\u7684\u5706\u789F\u5929\u7EBF"],["beacons","\u822A\u884C\u706F",["\u5173\u95ED","\u5F00\u542F"],"\u5207\u6362\u5916\u58F3\u4E24\u8237\u7684\u8109\u51B2\u706F"],["lockers","\u8D27\u7BB1\u9501\u6263",["\u95ED\u5408","\u5168\u5F00","\u90E8\u5206\u5F00\u542F"],"\u8054\u52A8\u4E00\u3001\u4E8C\u3001\u4E09\u53F7\u8D27\u8231\u7684\u5DE5\u5177\u7BB1\u76D6"],["gear","\u8D77\u843D\u67B6",["\u6536\u8D77","\u653E\u4E0B"],"\u5728\u8239\u4F53\u5C55\u793A\u65F6\u6536\u653E\uFF0C\u8D77\u98DE\u65F6\u81EA\u52A8\u6536\u8D77"]];function Dp({$:n,state:e,change:t,command:i}){let r=n("circuits"),s=[],o=n("waveform"),a=o.getContext("2d"),c=n("telemetry"),l=n("systemNote"),h=0,u=-1,d=-1,f=-1;for(let[y,[C,A,R,P]]of Fi.entries()){let v=document.createElement("button");v.type="button",v.dataset.key=C,v.innerHTML="<i></i><strong>"+A+"</strong><span></span>",v.title=P;let T=()=>{u<0&&(l.textContent=P,h=performance.now()+3500)};v.onmouseenter=T,v.onfocus=T,v.onclick=()=>{t(C,(e[C]+1)%(C==="lockers"?2:R.length)),m(),x(A+"\u3000/\u3000"+R[e[C]])},r.append(v),s.push(v)}function m(){Fi.forEach(([y,C,A],R)=>{let P=s[R],v=e[y];P.dataset.lit=v?"on":"off",P.lastElementChild.textContent=A[v],P.setAttribute("aria-label",C+" "+A[v])})}function x(y){c.textContent=y,h=performance.now()+3200}function g(y,C){let A=o.width,R=o.height;a.fillStyle="#051615",a.fillRect(0,0,A,R),a.strokeStyle="#173933",a.lineWidth=1,a.beginPath();for(let P=0;P<A;P+=21)a.moveTo(P,0),a.lineTo(P,R);for(let P=0;P<R;P+=21)a.moveTo(0,P),a.lineTo(A,P);a.stroke(),a.beginPath();for(let P=0;P<A;P++){let v=P*.023-y*3.941,T=R*.5+(Math.sin(v)*.32+Math.sin(v*2.489)*.167+Math.sin(v*6.72)*.103)*C;a.lineTo(P,T)}a.strokeStyle=e.alarm?"#ff9d71":"#8affca",a.lineWidth=2.5,a.shadowColor=a.strokeStyle,a.shadowBlur=7,a.stroke(),a.shadowBlur=0}function p(){u=0,d=-1,i("test")}function b(y,C){if(u>=0){u+=y;let R=Math.floor(u*3.6);if(d!==R)if(d>=0&&s[d].classList.remove("probe"),d=R,R>=Fi.length)u=-1,d=-1,x("\u5DE1\u68C0\u5B8C\u6210\u3000/\u300012 \u8DEF\u54CD\u5E94"),l.textContent="\u8231\u95E8\u5E38\u5F00 "+C.pinned+"\u3000\xB7\u3000\u8D27\u7BB1\u5F00\u542F "+C.cases+"\u3000\xB7\u3000\u673A\u52A1\u8F66 "+C.location,i("done");else{let[P,v,T]=Fi[R];s[R].classList.add("probe"),i("read"),c.textContent="\u5DE1\u68C0 "+String(R+1).padStart(2,"0")+"\u3000"+v+"\u3000"+T[e[P]],l.textContent=Fi[R][3]}}if(C.now-f<.072&&f>0)return;f=C.now;let A=17+e.fans*6+e.dish*5+e.foot*2+e.alarm*4+e.light*3+e.holo*6+e.radio*2+e.beacons*2+C.doorMotion*1.2+C.thrust*.22+1.43*Math.sin(C.now*2.2);g(C.now,A),n("busLoad").textContent=Math.round(A)+"%",n("airSpeed").textContent=Math.round([341,944,2738][e.fans]+Math.sin(C.now*2.98)*9),u<0&&performance.now()>=h&&(c.textContent="K-07\u3000"+Fi[4][2][e.cart]+"\u3000/\u3000"+C.location,l.textContent="\u5185\u8231\u95E8 "+C.open+"/16\u3000\xB7\u3000\u8D27\u7BB1 "+C.cases+"/3\u3000\xB7\u3000\u5929\u7EBF "+Math.round(C.angle*57.296)+"\xB0")}n("selfCheck").onclick=p,n("shortJump").onclick=()=>i("jump");function M(y){m(),h=0,f=-1,s[11].disabled=y!=="model",n("shortJump").disabled=y!=="fly",n("shortJump").title=y==="fly"?"\u542F\u52A8\u4E0B\u4E00\u6BB5\u77ED\u7A0B\u8DC3\u8FC1":"\u5165\u5EA7\u9A7E\u9A76\u540E\u53EF\u7528",n("consoleSector").textContent=y==="model"?"\u6CCA\u4F4D":y==="hold"?"\u7532\u677F":"\u98DE\u884C\u6682\u505C"}return{active:M,update:m,log:x,refresh:b,get testing(){return u>=0}}}function Up(n){let e=n.createGain();e.gain.value=0,e.connect(n.destination);let t=n.createBuffer(1,n.sampleRate*3,n.sampleRate),i=t.getChannelData(0);for(let m=0;m<i.length;m++)i[m]=Math.random()*2-1;let r=n.createBufferSource(),s=n.createBiquadFilter(),o=n.createGain();r.buffer=t,r.loop=!0,r.connect(s).connect(o).connect(e),r.start(),s.type="lowpass",s.Q.value=2.6;let a=[46.3,47.03,132.68,219.27].map((m,x)=>{let g=n.createOscillator(),p=n.createGain();return g.type=x===1?"triangle":"sine",g.frequency.value=m,p.gain.value=.0078/(x+1),g.connect(p).connect(e),g.start(),{o:g,gain:p,v:m}}),c=0,l=0,h=0,u=null;function d(m,x,g){let p=n.createOscillator(),b=n.createGain(),M=n.currentTime;p.frequency.value=m,p.type="sine",b.gain.value=1e-5,b.gain.exponentialRampToValueAtTime(g,M+.06),b.gain.exponentialRampToValueAtTime(1e-5,M+x),p.connect(b).connect(e),p.start(),p.stop(M+x)}function f(m,x,g,p,b){let M=n.currentTime,y=[x,g,p,m.fans,b].join("/");if(u!==y&&(u=y,e.gain.setTargetAtTime(x?1:0,M,x?.2:.024),s.frequency.setTargetAtTime(b?1530:240+m.fans*136,M,.32),o.gain.setTargetAtTime(b?.172:(.016+.013*m.fans)*(g?1.9:1),M,.18),a.forEach(({o:C,gain:A,v:R},P)=>{C.frequency.setTargetAtTime(R*(b?1.87:P===2?.57+.42*m.fans:1),M,.31),A.gain.setTargetAtTime(P===3?p?.005:1e-5:.015/(P+1)*(g?1.94:1),M,.12)})),!!x){if(m.radio&&M>=c){let C=m.radio===1?[0,7,12,15,10,7,3,12,5,12,15,19,17,15,12,7]:[0,12,10,5,7,3,10,12,-2,5,12,14,5,12,10,7],A=m.radio===1?164.81:130.81;l%4===0&&d(A*.5*Math.pow(2,C[l%16]/12),2.1,.021),d(A*Math.pow(2,C[l%16]/12),1.54,.012),l++,c=M+(m.radio===1?.303:.549)}m.alarm&&M>=h&&(d(554,.36,.029),d(830,.32,.011),h=M+1.566)}}return f}var y0=0,Kf=1,v0=2;var jf=1,Lh=2,br=3,rr=0,Vn=1,$n=2,Yr=0,ks=1,lr=2,$f=3,Qf=4,M0=5,hs=100,S0=101,b0=102,T0=103,w0=104,E0=200,A0=201,C0=202,R0=203,th=204,nh=205,I0=206,P0=207,L0=208,D0=209,U0=210,N0=211,F0=212,B0=213,O0=214,Dh=0,Uh=1,Nh=2,Vs=3,Fh=4,Bh=5,Oh=6,zh=7,ed=0,z0=1,k0=2,Zr=0,V0=1,G0=2,H0=3,W0=4,X0=5,q0=6,Y0=7;var td=300,$s=301,Qs=302,_a=303,kh=304,Ol=306,us=1e3,cs=1001,ih=1002,ui=1003,Z0=1004;var zl=1005;var sr=1006,Vh=1007;var ms=1008;var Mi=1009,nd=1010,id=1011,ya=1012,Gh=1013,gs=1014,cr=1015,xs=1016,Hh=1017,Wh=1018,va=1020,rd=35902,sd=35899,od=1021,ad=1022,Gi=1023,Zo=1026,Ma=1027,Xh=1028,qh=1029,ld=1030,Yh=1031;var Zh=1033,kl=33776,Vl=33777,Gl=33778,Hl=33779,Jh=35840,Kh=35841,jh=35842,$h=35843,Qh=36196,eu=37492,tu=37496,nu=37808,iu=37809,ru=37810,su=37811,ou=37812,au=37813,lu=37814,cu=37815,hu=37816,uu=37817,fu=37818,du=37819,pu=37820,mu=37821,gu=36492,xu=36494,_u=36495,yu=36283,vu=36284,Mu=36285,Su=36286;var ll=2300,rh=2301,Qc=2302,Of=2400,zf=2401,kf=2402;var J0=3200,K0=3201;var cd=0,j0=1,hr="",en="srgb",Gs="srgb-linear",cl="linear",Vt="srgb";var Os=7680;var Vf=519,$0=512,Q0=513,em=514,hd=515,tm=516,nm=517,im=518,rm=519,sh=35044;var ud="300 es",ir=2e3,hl=2001;var Wr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Np=1234567,qo=Math.PI/180,Jo=180/Math.PI;function vr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]+"-"+Zn[e&255]+Zn[e>>8&255]+"-"+Zn[e>>16&15|64]+Zn[e>>24&255]+"-"+Zn[t&63|128]+Zn[t>>8&255]+"-"+Zn[t>>16&255]+Zn[t>>24&255]+Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function fd(n,e){return(n%e+e)%e}function F1(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function B1(n,e,t){return n!==e?(t-n)/(e-n):0}function sl(n,e,t){return(1-t)*n+t*e}function O1(n,e,t,i){return sl(n,e,1-Math.exp(-t*i))}function z1(n,e=1){return e-Math.abs(fd(n,e*2)-e)}function k1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function V1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function G1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function H1(n,e){return n+Math.random()*(e-n)}function W1(n){return n*(.5-Math.random())}function X1(n){n!==void 0&&(Np=n);let e=Np+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function q1(n){return n*qo}function Y1(n){return n*Jo}function Z1(n){return(n&n-1)===0&&n!==0}function J1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function K1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function j1(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),u=s((e-i)/2),d=o((e-i)/2),f=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*m,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*m,a*l);break;case"ZYZ":n.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function nr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Sa={DEG2RAD:qo,RAD2DEG:Jo,generateUUID:vr,clamp:dt,euclideanModulo:fd,mapLinear:F1,inverseLerp:B1,lerp:sl,damp:O1,pingpong:z1,smoothstep:k1,smootherstep:V1,randInt:G1,randFloat:H1,randFloatSpread:W1,seededRandom:X1,degToRad:q1,radToDeg:Y1,isPowerOfTwo:Z1,ceilPowerOfTwo:J1,floorPowerOfTwo:K1,setQuaternionFromProperEuler:j1,normalize:zt,denormalize:nr},pe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],d=s[o+0],f=s[o+1],m=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*x,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let C=Math.sqrt(M),A=Math.atan2(C,p*b);g=Math.sin(g*A)/C,a=Math.sin(a*A)/C}let y=a*b;if(c=c*g+d*y,l=l*g+f*y,h=h*g+m*y,u=u*g+x*y,g===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],d=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),d=c(i/2),f=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return lf.copy(this).projectOnVector(e),this.sub(lf)}reflect(e){return this.sub(lf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lf=new L,Fp=new zi,xt=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],x=r[0],g=r[3],p=r[6],b=r[1],M=r[4],y=r[7],C=r[2],A=r[5],R=r[8];return s[0]=o*x+a*b+c*C,s[3]=o*g+a*M+c*A,s[6]=o*p+a*y+c*R,s[1]=l*x+h*b+u*C,s[4]=l*g+h*M+u*A,s[7]=l*p+h*y+u*R,s[2]=d*x+f*b+m*C,s[5]=d*g+f*M+m*A,s[8]=d*p+f*y+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,m=t*u+i*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(r*l-h*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(h*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(cf.makeScale(e,t)),this}rotate(e){return this.premultiply(cf.makeRotation(-e)),this}translate(e,t){return this.premultiply(cf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cf=new xt;function dd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ko(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sm(){let n=Ko("canvas");return n.style.display="block",n}var Bp={};function jo(n){n in Bp||(Bp[n]=!0,console.warn(n))}function om(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Op=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zp=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $1(){let n={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Vt&&(r.r=Hr(r.r),r.g=Hr(r.g),r.b=Hr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Vt&&(r.r=Yo(r.r),r.g=Yo(r.g),r.b=Yo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===hr?cl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return jo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return jo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Gs]:{primaries:e,whitePoint:i,transfer:cl,toXYZ:Op,fromXYZ:zp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:i,transfer:Vt,toXYZ:Op,fromXYZ:zp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),n}var Pt=$1();function Hr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Yo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Eo,oh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Eo===void 0&&(Eo=Ko("canvas")),Eo.width=e.width,Eo.height=e.height;let r=Eo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Eo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ko("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Hr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hr(t[i]/255)*255):t[i]=Hr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Q1=0,$o=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(hf(r[o].image)):s.push(hf(r[o]))}else s=hf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function hf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?oh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var eg=0,uf=new L,Kn=class n extends Wr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=cs,r=cs,s=sr,o=ms,a=Gi,c=Mi,l=n.DEFAULT_ANISOTROPY,h=hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=vr(),this.name="",this.source=new $o(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uf).x}get height(){return this.source.getSize(uf).y}get depth(){return this.source.getSize(uf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case us:e.x=e.x-Math.floor(e.x);break;case cs:e.x=e.x<0?0:1;break;case ih:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case us:e.y=e.y-Math.floor(e.y);break;case cs:e.y=e.y<0?0:1;break;case ih:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=td;Kn.DEFAULT_ANISOTROPY=1;var kt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,y=(f+1)/2,C=(p+1)/2,A=(h+d)/4,R=(u+x)/4,P=(m+g)/4;return M>y&&M>C?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=A/i,s=R/i):y>C?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=A/r,s=P/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=R/s,r=P/s),this.set(i,r,s,t),this}let b=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ah=class extends Wr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sr,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Kn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:sr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new $o(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ki=class extends ah{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ul=class extends Kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ui,this.minFilter=ui,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lh=class extends Kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ui,this.minFilter=ui,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qi):Qi.fromBufferAttribute(s,o),Qi.applyMatrix4(e.matrixWorld),this.expandByPoint(Qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vc.copy(i.boundingBox)),vc.applyMatrix4(e.matrixWorld),this.union(vc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qi),Qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ya),Mc.subVectors(this.max,Ya),Ao.subVectors(e.a,Ya),Co.subVectors(e.b,Ya),Ro.subVectors(e.c,Ya),is.subVectors(Co,Ao),rs.subVectors(Ro,Co),Us.subVectors(Ao,Ro);let t=[0,-is.z,is.y,0,-rs.z,rs.y,0,-Us.z,Us.y,is.z,0,-is.x,rs.z,0,-rs.x,Us.z,0,-Us.x,-is.y,is.x,0,-rs.y,rs.x,0,-Us.y,Us.x,0];return!ff(t,Ao,Co,Ro,Mc)||(t=[1,0,0,0,1,0,0,0,1],!ff(t,Ao,Co,Ro,Mc))?!1:(Sc.crossVectors(is,rs),t=[Sc.x,Sc.y,Sc.z],ff(t,Ao,Co,Ro,Mc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Or[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Or[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Or[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Or[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Or[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Or[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Or[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Or[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Or),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Or=[new L,new L,new L,new L,new L,new L,new L,new L],Qi=new L,vc=new Vi,Ao=new L,Co=new L,Ro=new L,is=new L,rs=new L,Us=new L,Ya=new L,Mc=new L,Sc=new L,Ns=new L;function ff(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ns.fromArray(n,s);let a=r.x*Math.abs(Ns.x)+r.y*Math.abs(Ns.y)+r.z*Math.abs(Ns.z),c=e.dot(Ns),l=t.dot(Ns),h=i.dot(Ns);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var tg=new Vi,Za=new L,df=new L,Mr=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):tg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Za.subVectors(e,this.center);let t=Za.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Za,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(df.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Za.copy(e.center).add(df)),this.expandByPoint(Za.copy(e.center).sub(df))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zr=new L,pf=new L,bc=new L,ss=new L,mf=new L,Tc=new L,gf=new L,Hs=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zr.copy(this.origin).addScaledVector(this.direction,t),zr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){pf.copy(e).add(t).multiplyScalar(.5),bc.copy(t).sub(e).normalize(),ss.copy(this.origin).sub(pf);let s=e.distanceTo(t)*.5,o=-this.direction.dot(bc),a=ss.dot(this.direction),c=-ss.dot(bc),l=ss.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=s*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(pf).addScaledVector(bc,d),f}intersectSphere(e,t){zr.subVectors(e.center,this.origin);let i=zr.dot(this.direction),r=zr.dot(zr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,zr)!==null}intersectTriangle(e,t,i,r,s){mf.subVectors(t,e),Tc.subVectors(i,e),gf.crossVectors(mf,Tc);let o=this.direction.dot(gf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ss.subVectors(this.origin,e);let c=a*this.direction.dot(Tc.crossVectors(ss,Tc));if(c<0)return null;let l=a*this.direction.dot(mf.cross(ss));if(l<0||c+l>o)return null;let h=-a*ss.dot(gf);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rt=class n{constructor(e,t,i,r,s,o,a,c,l,h,u,d,f,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,u,d,f,m,x,g)}set(e,t,i,r,s,o,a,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Io.setFromMatrixColumn(e,0).length(),s=1/Io.setFromMatrixColumn(e,1).length(),o=1/Io.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ng,e,ig)}lookAt(e,t,i){let r=this.elements;return xi.subVectors(e,t),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),os.crossVectors(i,xi),os.lengthSq()===0&&(Math.abs(i.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),os.crossVectors(i,xi)),os.normalize(),wc.crossVectors(xi,os),r[0]=os.x,r[4]=wc.x,r[8]=xi.x,r[1]=os.y,r[5]=wc.y,r[9]=xi.y,r[2]=os.z,r[6]=wc.z,r[10]=xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],b=i[3],M=i[7],y=i[11],C=i[15],A=r[0],R=r[4],P=r[8],v=r[12],T=r[1],D=r[5],k=r[9],Y=r[13],J=r[2],$=r[6],K=r[10],ie=r[14],H=r[3],fe=r[7],Ee=r[11],Ue=r[15];return s[0]=o*A+a*T+c*J+l*H,s[4]=o*R+a*D+c*$+l*fe,s[8]=o*P+a*k+c*K+l*Ee,s[12]=o*v+a*Y+c*ie+l*Ue,s[1]=h*A+u*T+d*J+f*H,s[5]=h*R+u*D+d*$+f*fe,s[9]=h*P+u*k+d*K+f*Ee,s[13]=h*v+u*Y+d*ie+f*Ue,s[2]=m*A+x*T+g*J+p*H,s[6]=m*R+x*D+g*$+p*fe,s[10]=m*P+x*k+g*K+p*Ee,s[14]=m*v+x*Y+g*ie+p*Ue,s[3]=b*A+M*T+y*J+C*H,s[7]=b*R+M*D+y*$+C*fe,s[11]=b*P+M*k+y*K+C*Ee,s[15]=b*v+M*Y+y*ie+C*Ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+s*c*u-r*l*u-s*a*d+i*l*d+r*a*f-i*c*f)+x*(+t*c*f-t*l*d+s*o*d-r*o*f+r*l*h-s*c*h)+g*(+t*l*u-t*a*f-s*o*u+i*o*f+s*a*h-i*l*h)+p*(-r*a*h-t*c*u+t*a*d+r*o*u-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],b=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,M=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,y=h*x*l-m*u*l+m*a*f-o*x*f-h*a*p+o*u*p,C=m*u*c-h*x*c-m*a*d+o*x*d+h*a*g-o*u*g,A=t*b+i*M+r*y+s*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=b*R,e[1]=(x*d*s-u*g*s-x*r*f+i*g*f+u*r*p-i*d*p)*R,e[2]=(a*g*s-x*c*s+x*r*l-i*g*l-a*r*p+i*c*p)*R,e[3]=(u*c*s-a*d*s-u*r*l+i*d*l+a*r*f-i*c*f)*R,e[4]=M*R,e[5]=(h*g*s-m*d*s+m*r*f-t*g*f-h*r*p+t*d*p)*R,e[6]=(m*c*s-o*g*s-m*r*l+t*g*l+o*r*p-t*c*p)*R,e[7]=(o*d*s-h*c*s+h*r*l-t*d*l-o*r*f+t*c*f)*R,e[8]=y*R,e[9]=(m*u*s-h*x*s-m*i*f+t*x*f+h*i*p-t*u*p)*R,e[10]=(o*x*s-m*a*s+m*i*l-t*x*l-o*i*p+t*a*p)*R,e[11]=(h*a*s-o*u*s-h*i*l+t*u*l+o*i*f-t*a*f)*R,e[12]=C*R,e[13]=(h*x*r-m*u*r+m*i*d-t*x*d-h*i*g+t*u*g)*R,e[14]=(m*a*r-o*x*r-m*i*c+t*x*c+o*i*g-t*a*g)*R,e[15]=(o*u*r-h*a*r+h*i*c-t*u*c-o*i*d+t*a*d)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,m=s*u,x=o*h,g=o*u,p=a*u,b=c*l,M=c*h,y=c*u,C=i.x,A=i.y,R=i.z;return r[0]=(1-(x+p))*C,r[1]=(f+y)*C,r[2]=(m-M)*C,r[3]=0,r[4]=(f-y)*A,r[5]=(1-(d+p))*A,r[6]=(g+b)*A,r[7]=0,r[8]=(m+M)*R,r[9]=(g-b)*R,r[10]=(1-(d+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Io.set(r[0],r[1],r[2]).length(),o=Io.set(r[4],r[5],r[6]).length(),a=Io.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],er.copy(this);let l=1/s,h=1/o,u=1/a;return er.elements[0]*=l,er.elements[1]*=l,er.elements[2]*=l,er.elements[4]*=h,er.elements[5]*=h,er.elements[6]*=h,er.elements[8]*=u,er.elements[9]*=u,er.elements[10]*=u,t.setFromRotationMatrix(er),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=ir,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),m,x;if(c)m=s/(o-s),x=o*s/(o-s);else if(a===ir)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===hl)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ir,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r),m,x;if(c)m=1/(o-s),x=o/(o-s);else if(a===ir)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===hl)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Io=new L,er=new Rt,ng=new L(0,0,0),ig=new L(1,1,1),os=new L,wc=new L,xi=new L,kp=new Rt,Vp=new zi,kn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vp.setFromEuler(this),this.setFromQuaternion(Vp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var Qo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rg=0,Gp=new L,Po=new zi,kr=new Rt,Ec=new L,Ja=new L,sg=new L,og=new zi,Hp=new L(1,0,0),Wp=new L(0,1,0),Xp=new L(0,0,1),qp={type:"added"},ag={type:"removed"},Lo={type:"childadded",child:null},xf={type:"childremoved",child:null},En=class n extends Wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new kn,i=new zi,r=new L(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Rt},normalMatrix:{value:new xt}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Po.setFromAxisAngle(e,t),this.quaternion.multiply(Po),this}rotateOnWorldAxis(e,t){return Po.setFromAxisAngle(e,t),this.quaternion.premultiply(Po),this}rotateX(e){return this.rotateOnAxis(Hp,e)}rotateY(e){return this.rotateOnAxis(Wp,e)}rotateZ(e){return this.rotateOnAxis(Xp,e)}translateOnAxis(e,t){return Gp.copy(e).applyQuaternion(this.quaternion),this.position.add(Gp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hp,e)}translateY(e){return this.translateOnAxis(Wp,e)}translateZ(e){return this.translateOnAxis(Xp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ec.copy(e):Ec.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kr.lookAt(Ja,Ec,this.up):kr.lookAt(Ec,Ja,this.up),this.quaternion.setFromRotationMatrix(kr),r&&(kr.extractRotation(r.matrixWorld),Po.setFromRotationMatrix(kr),this.quaternion.premultiply(Po.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qp),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ag),xf.child=e,this.dispatchEvent(xf),xf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kr.multiply(e.parent.matrixWorld)),e.applyMatrix4(kr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qp),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,e,sg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,og,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};En.DEFAULT_UP=new L(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tr=new L,Vr=new L,_f=new L,Gr=new L,Do=new L,Uo=new L,Yp=new L,yf=new L,vf=new L,Mf=new L,Sf=new kt,bf=new kt,Tf=new kt,yr=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),tr.subVectors(e,t),r.cross(tr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){tr.subVectors(r,t),Vr.subVectors(i,t),_f.subVectors(e,t);let o=tr.dot(tr),a=tr.dot(Vr),c=tr.dot(_f),l=Vr.dot(Vr),h=Vr.dot(_f),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return s.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Gr)===null?!1:Gr.x>=0&&Gr.y>=0&&Gr.x+Gr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Gr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Gr.x),c.addScaledVector(o,Gr.y),c.addScaledVector(a,Gr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Sf.setScalar(0),bf.setScalar(0),Tf.setScalar(0),Sf.fromBufferAttribute(e,t),bf.fromBufferAttribute(e,i),Tf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Sf,s.x),o.addScaledVector(bf,s.y),o.addScaledVector(Tf,s.z),o}static isFrontFacing(e,t,i,r){return tr.subVectors(i,t),Vr.subVectors(e,t),tr.cross(Vr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tr.subVectors(this.c,this.b),Vr.subVectors(this.a,this.b),tr.cross(Vr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Do.subVectors(r,i),Uo.subVectors(s,i),yf.subVectors(e,i);let c=Do.dot(yf),l=Uo.dot(yf);if(c<=0&&l<=0)return t.copy(i);vf.subVectors(e,r);let h=Do.dot(vf),u=Uo.dot(vf);if(h>=0&&u<=h)return t.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Do,o);Mf.subVectors(e,s);let f=Do.dot(Mf),m=Uo.dot(Mf);if(m>=0&&f<=m)return t.copy(s);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(Uo,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Yp.subVectors(s,r),a=(u-h)/(u-h+(f-m)),t.copy(r).addScaledVector(Yp,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(i).addScaledVector(Do,o).addScaledVector(Uo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Ac={h:0,s:0,l:0};function wf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ct=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Pt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Pt.workingColorSpace){if(e=fd(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=wf(o,s,e+1/3),this.g=wf(o,s,e),this.b=wf(o,s,e-1/3)}return Pt.colorSpaceToWorking(this,r),this}setStyle(e,t=en){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let i=am[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}copyLinearToSRGB(e){return this.r=Yo(e.r),this.g=Yo(e.g),this.b=Yo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return Pt.workingToColorSpace(Jn.copy(this),e),Math.round(dt(Jn.r*255,0,255))*65536+Math.round(dt(Jn.g*255,0,255))*256+Math.round(dt(Jn.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(Jn.copy(this),t);let i=Jn.r,r=Jn.g,s=Jn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=en){Pt.workingToColorSpace(Jn.copy(this),e);let t=Jn.r,i=Jn.g,r=Jn.b;return e!==en?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(Ac);let i=sl(as.h,Ac.h,t),r=sl(as.s,Ac.s,t),s=sl(as.l,Ac.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new ct;ct.NAMES=am;var lg=0,or=class extends Wr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=ks,this.side=rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=th,this.blendDst=nh,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(i.blending=this.blending),this.side!==rr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==th&&(i.blendSrc=this.blendSrc),this.blendDst!==nh&&(i.blendDst=this.blendDst),this.blendEquation!==hs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},jt=class extends or{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vn=new L,Cc=new pe,cg=0,wn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sh,this.updateRanges=[],this.gpuType=cr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Cc.fromBufferAttribute(this,t),Cc.applyMatrix3(e),this.setXY(t,Cc.x,Cc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=nr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=nr(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=nr(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=nr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=nr(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sh&&(e.usage=this.usage),e}};var fl=class extends wn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var dl=class extends wn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var rt=class extends wn{constructor(e,t,i){super(new Float32Array(e),t,i)}},hg=0,Bi=new Rt,Ef=new En,No=new L,_i=new Vi,Ka=new Vi,Ln=new L,Ft=class n extends Wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dd(e)?dl:fl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new xt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bi.makeRotationFromQuaternion(e),this.applyMatrix4(Bi),this}rotateX(e){return Bi.makeRotationX(e),this.applyMatrix4(Bi),this}rotateY(e){return Bi.makeRotationY(e),this.applyMatrix4(Bi),this}rotateZ(e){return Bi.makeRotationZ(e),this.applyMatrix4(Bi),this}translate(e,t,i){return Bi.makeTranslation(e,t,i),this.applyMatrix4(Bi),this}scale(e,t,i){return Bi.makeScale(e,t,i),this.applyMatrix4(Bi),this}lookAt(e){return Ef.lookAt(e),Ef.updateMatrix(),this.applyMatrix4(Ef.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(No).negate(),this.translate(No.x,No.y,No.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];_i.setFromBufferAttribute(s),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ka.setFromBufferAttribute(a),this.morphTargetsRelative?(Ln.addVectors(_i.min,Ka.min),_i.expandByPoint(Ln),Ln.addVectors(_i.max,Ka.max),_i.expandByPoint(Ln)):(_i.expandByPoint(Ka.min),_i.expandByPoint(Ka.max))}_i.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ln.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ln));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ln.fromBufferAttribute(a,l),c&&(No.fromBufferAttribute(e,l),Ln.add(No)),r=Math.max(r,i.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new L,c[P]=new L;let l=new L,h=new L,u=new L,d=new pe,f=new pe,m=new pe,x=new L,g=new L;function p(P,v,T){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,v),u.fromBufferAttribute(i,T),d.fromBufferAttribute(s,P),f.fromBufferAttribute(s,v),m.fromBufferAttribute(s,T),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let D=1/(f.x*m.y-m.x*f.y);isFinite(D)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(D),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(D),a[P].add(x),a[v].add(x),a[T].add(x),c[P].add(g),c[v].add(g),c[T].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,v=b.length;P<v;++P){let T=b[P],D=T.start,k=T.count;for(let Y=D,J=D+k;Y<J;Y+=3)p(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let M=new L,y=new L,C=new L,A=new L;function R(P){C.fromBufferAttribute(r,P),A.copy(C);let v=a[P];M.copy(v),M.sub(C.multiplyScalar(C.dot(v))).normalize(),y.crossVectors(A,v);let D=y.dot(c[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,D)}for(let P=0,v=b.length;P<v;++P){let T=b[P],D=T.start,k=T.count;for(let Y=D,J=D+k;Y<J;Y+=3)R(e.getX(Y+0)),R(e.getX(Y+1)),R(e.getX(Y+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new L,s=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ln.fromBufferAttribute(e,t),Ln.normalize(),e.setXYZ(t,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new wn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zp=new Rt,Fs=new Hs,Rc=new Mr,Jp=new L,Ic=new L,Pc=new L,Lc=new L,Af=new L,Dc=new L,Kp=new L,Uc=new L,An=class extends En{constructor(e=new Ft,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Dc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Af.fromBufferAttribute(u,e),o?Dc.addScaledVector(Af,h):Dc.addScaledVector(Af.sub(t),h))}t.add(Dc)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rc.copy(i.boundingSphere),Rc.applyMatrix4(s),Fs.copy(e.ray).recast(e.near),!(Rc.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(Rc,Jp)===null||Fs.origin.distanceToSquared(Jp)>(e.far-e.near)**2))&&(Zp.copy(s).invert(),Fs.copy(e.ray).applyMatrix4(Zp),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,C=M;y<C;y+=3){let A=a.getX(y),R=a.getX(y+1),P=a.getX(y+2);r=Nc(this,p,e,i,l,h,u,A,R,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);r=Nc(this,o,e,i,l,h,u,b,M,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),M=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,C=M;y<C;y+=3){let A=y,R=y+1,P=y+2;r=Nc(this,p,e,i,l,h,u,A,R,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=g,M=g+1,y=g+2;r=Nc(this,o,e,i,l,h,u,b,M,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function ug(n,e,t,i,r,s,o,a){let c;if(e.side===Vn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===rr,a),c===null)return null;Uc.copy(a),Uc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Uc);return l<t.near||l>t.far?null:{distance:l,point:Uc.clone(),object:n}}function Nc(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Ic),n.getVertexPosition(c,Pc),n.getVertexPosition(l,Lc);let h=ug(n,e,t,i,Ic,Pc,Lc,Kp);if(h){let u=new L;yr.getBarycoord(Kp,Ic,Pc,Lc,u),r&&(h.uv=yr.getInterpolatedAttribute(r,a,c,l,u,new pe)),s&&(h.uv1=yr.getInterpolatedAttribute(s,a,c,l,u,new pe)),o&&(h.normal=yr.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};yr.getNormal(Ic,Pc,Lc,d.normal),h.face=d,h.barycoord=u}return h}var jn=class n extends Ft{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function m(x,g,p,b,M,y,C,A,R,P,v){let T=y/R,D=C/P,k=y/2,Y=C/2,J=A/2,$=R+1,K=P+1,ie=0,H=0,fe=new L;for(let Ee=0;Ee<K;Ee++){let Ue=Ee*D-Y;for(let nt=0;nt<$;nt++){let Ge=nt*T-k;fe[x]=Ge*b,fe[g]=Ue*M,fe[p]=J,l.push(fe.x,fe.y,fe.z),fe[x]=0,fe[g]=0,fe[p]=A>0?1:-1,h.push(fe.x,fe.y,fe.z),u.push(nt/R),u.push(1-Ee/P),ie+=1}}for(let Ee=0;Ee<P;Ee++)for(let Ue=0;Ue<R;Ue++){let nt=d+Ue+$*Ee,Ge=d+Ue+$*(Ee+1),vt=d+(Ue+1)+$*(Ee+1),mt=d+(Ue+1)+$*Ee;c.push(nt,Ge,mt),c.push(Ge,vt,mt),H+=6}a.addGroup(f,H,v),f+=H,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function eo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Qn(n){let e={};for(let t=0;t<n.length;t++){let i=eo(n[t]);for(let r in i)e[r]=i[r]}return e}function fg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var lm={clone:eo,merge:Qn},dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends or{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dg,this.fragmentShader=pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=eo(e.uniforms),this.uniformsGroups=fg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},pl=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=ir,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ls=new L,jp=new pe,$p=new pe,zn=class extends pl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jo*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,jp,$p),t.subVectors($p,jp)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fo=-90,Bo=1,ch=class extends En{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zn(Fo,Bo,e,t);r.layers=this.layers,this.add(r);let s=new zn(Fo,Bo,e,t);s.layers=this.layers,this.add(s);let o=new zn(Fo,Bo,e,t);o.layers=this.layers,this.add(o);let a=new zn(Fo,Bo,e,t);a.layers=this.layers,this.add(a);let c=new zn(Fo,Bo,e,t);c.layers=this.layers,this.add(c);let l=new zn(Fo,Bo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===ir)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===hl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ml=class extends Kn{constructor(e=[],t=$s,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hh=class extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ml(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new jn(5,5,5),s=new Dn({name:"CubemapFromEquirect",uniforms:eo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vn,blending:Yr});s.uniforms.tEquirect.value=t;let o=new An(r,s),a=t.minFilter;return t.minFilter===ms&&(t.minFilter=sr),new ch(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Oi=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},mg={type:"move"},ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mg)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Oi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Xr=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},gl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sh,this.updateRanges=[],this.version=0,this.uuid=vr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ii=new L,ta=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ii.fromBufferAttribute(this,t),ii.applyMatrix4(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ii.fromBufferAttribute(this,t),ii.applyNormalMatrix(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ii.fromBufferAttribute(this,t),ii.transformDirection(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=nr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=nr(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=nr(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=nr(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=nr(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array),s=zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new wn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},fs=class extends or{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Oo,ja=new L,zo=new L,ko=new L,Vo=new pe,$a=new pe,cm=new Rt,Fc=new L,Qa=new L,Bc=new L,Qp=new pe,Cf=new pe,e0=new pe,Ws=class extends En{constructor(e=new fs){if(super(),this.isSprite=!0,this.type="Sprite",Oo===void 0){Oo=new Ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new gl(t,5);Oo.setIndex([0,1,2,0,2,3]),Oo.setAttribute("position",new ta(i,3,0,!1)),Oo.setAttribute("uv",new ta(i,2,3,!1))}this.geometry=Oo,this.material=e,this.center=new pe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zo.setFromMatrixScale(this.matrixWorld),cm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ko.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zo.multiplyScalar(-ko.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Oc(Fc.set(-.5,-.5,0),ko,o,zo,r,s),Oc(Qa.set(.5,-.5,0),ko,o,zo,r,s),Oc(Bc.set(.5,.5,0),ko,o,zo,r,s),Qp.set(0,0),Cf.set(1,0),e0.set(1,1);let a=e.ray.intersectTriangle(Fc,Qa,Bc,!1,ja);if(a===null&&(Oc(Qa.set(-.5,.5,0),ko,o,zo,r,s),Cf.set(0,1),a=e.ray.intersectTriangle(Fc,Bc,Qa,!1,ja),a===null))return;let c=e.ray.origin.distanceTo(ja);c<e.near||c>e.far||t.push({distance:c,point:ja.clone(),uv:yr.getInterpolation(ja,Fc,Qa,Bc,Qp,Cf,e0,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Oc(n,e,t,i,r,s){Vo.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?($a.x=s*Vo.x-r*Vo.y,$a.y=r*Vo.x+s*Vo.y):$a.copy(Vo),n.copy(e),n.x+=$a.x,n.y+=$a.y,n.applyMatrix4(cm)}var uh=class extends Kn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=ui,h=ui,u,d){super(null,o,a,c,l,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var na=class extends wn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Go=new Rt,t0=new Rt,zc=[],n0=new Vi,gg=new Rt,el=new An,tl=new Mr,xl=class extends An{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new na(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,gg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Go),n0.copy(e.boundingBox).applyMatrix4(Go),this.boundingBox.union(n0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Go),tl.copy(e.boundingSphere).applyMatrix4(Go),this.boundingSphere.union(tl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(el.geometry=this.geometry,el.material=this.material,el.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tl.copy(this.boundingSphere),tl.applyMatrix4(i),e.ray.intersectsSphere(tl)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Go),t0.multiplyMatrices(i,Go),el.matrixWorld=t0,el.raycast(e,zc);for(let o=0,a=zc.length;o<a;o++){let c=zc[o];c.instanceId=s,c.object=this,t.push(c)}zc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new na(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new uh(new Float32Array(r*this.count),r,this.count,Xh,cr));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rf=new L,xg=new L,_g=new xt,_r=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Rf.subVectors(i,t).cross(xg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Rf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||_g.getNormalMatrix(e),r=this.coplanarPoint(Rf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bs=new Mr,yg=new pe(.5,.5),kc=new L,ia=class{constructor(e=new _r,t=new _r,i=new _r,r=new _r,s=new _r,o=new _r){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ir,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],m=s[8],x=s[9],g=s[10],p=s[11],b=s[12],M=s[13],y=s[14],C=s[15];if(r[0].setComponents(l-o,f-h,p-m,C-b).normalize(),r[1].setComponents(l+o,f+h,p+m,C+b).normalize(),r[2].setComponents(l+a,f+u,p+x,C+M).normalize(),r[3].setComponents(l-a,f-u,p-x,C-M).normalize(),i)r[4].setComponents(c,d,g,y).normalize(),r[5].setComponents(l-c,f-d,p-g,C-y).normalize();else if(r[4].setComponents(l-c,f-d,p-g,C-y).normalize(),t===ir)r[5].setComponents(l+c,f+d,p+g,C+y).normalize();else if(t===hl)r[5].setComponents(c,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);let t=yg.distanceTo(e.center);return Bs.radius=.7071067811865476+t,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(kc.x=r.normal.x>0?e.max.x:e.min.x,kc.y=r.normal.y>0?e.max.y:e.min.y,kc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(kc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xs=class extends or{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fh=new L,dh=new L,i0=new Rt,nl=new Hs,Vc=new Mr,If=new L,r0=new L,ra=class extends En{constructor(e=new Ft,t=new Xs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)fh.fromBufferAttribute(t,r-1),dh.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=fh.distanceTo(dh);e.setAttribute("lineDistance",new rt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vc.copy(i.boundingSphere),Vc.applyMatrix4(r),Vc.radius+=s,e.ray.intersectsSphere(Vc)===!1)return;i0.copy(r).invert(),nl.copy(e.ray).applyMatrix4(i0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),b=h.getX(x+1),M=Gc(this,e,nl,c,p,b,x);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=Gc(this,e,nl,c,x,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=Gc(this,e,nl,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Gc(this,e,nl,c,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Gc(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(fh.fromBufferAttribute(a,r),dh.fromBufferAttribute(a,s),t.distanceSqToSegment(fh,dh,If,r0)>i)return;If.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(If);if(!(l<e.near||l>e.far))return{distance:l,point:r0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var s0=new L,o0=new L,qs=class extends ra{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)s0.fromBufferAttribute(t,r),o0.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+s0.distanceTo(o0);e.setAttribute("lineDistance",new rt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var sa=class extends or{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},a0=new Rt,Gf=new Hs,Hc=new Mr,Wc=new L,_l=class extends En{constructor(e=new Ft,t=new sa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hc.copy(i.boundingSphere),Hc.applyMatrix4(r),Hc.radius+=s,e.ray.intersectsSphere(Hc)===!1)return;a0.copy(r).invert(),Gf.copy(e.ray).applyMatrix4(a0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);Wc.fromBufferAttribute(u,g),l0(Wc,g,c,r,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)Wc.fromBufferAttribute(u,m),l0(Wc,m,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function l0(n,e,t,i,r,s,o){let a=Gf.distanceSqToPoint(n);if(a<t){let c=new L;Gf.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var fi=class extends Kn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ys=class extends Kn{constructor(e,t,i=gs,r,s,o,a=ui,c=ui,l,h=Zo,u=1){if(h!==Zo&&h!==Ma)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $o(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yl=class extends Kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var vl=class n extends Ft{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new L,h=new pe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Un=class n extends Ft{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],m=0,x=[],g=i/2,p=0;b(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function b(){let y=new L,C=new L,A=0,R=(t-e)/i;for(let P=0;P<=s;P++){let v=[],T=P/s,D=T*(t-e)+e;for(let k=0;k<=r;k++){let Y=k/r,J=Y*c+a,$=Math.sin(J),K=Math.cos(J);C.x=D*$,C.y=-T*i+g,C.z=D*K,u.push(C.x,C.y,C.z),y.set($,R,K).normalize(),d.push(y.x,y.y,y.z),f.push(Y,1-T),v.push(m++)}x.push(v)}for(let P=0;P<r;P++)for(let v=0;v<s;v++){let T=x[v][P],D=x[v+1][P],k=x[v+1][P+1],Y=x[v][P+1];(e>0||v!==0)&&(h.push(T,D,Y),A+=3),(t>0||v!==s-1)&&(h.push(D,k,Y),A+=3)}l.addGroup(p,A,0),p+=A}function M(y){let C=m,A=new pe,R=new L,P=0,v=y===!0?e:t,T=y===!0?1:-1;for(let k=1;k<=r;k++)u.push(0,g*T,0),d.push(0,T,0),f.push(.5,.5),m++;let D=m;for(let k=0;k<=r;k++){let J=k/r*c+a,$=Math.cos(J),K=Math.sin(J);R.x=v*K,R.y=g*T,R.z=v*$,u.push(R.x,R.y,R.z),d.push(0,T,0),A.x=$*.5+.5,A.y=K*.5*T+.5,f.push(A.x,A.y),m++}for(let k=0;k<r;k++){let Y=C+k,J=D+k;y===!0?h.push(J,J+1,Y):h.push(J+1,J,Y),P+=3}l.addGroup(p,P,y===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ml=class n extends Ft{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(s.slice(),3)),this.setAttribute("uv",new rt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let M=new L,y=new L,C=new L;for(let A=0;A<t.length;A+=3)f(t[A+0],M),f(t[A+1],y),f(t[A+2],C),c(M,y,C,b)}function c(b,M,y,C){let A=C+1,R=[];for(let P=0;P<=A;P++){R[P]=[];let v=b.clone().lerp(y,P/A),T=M.clone().lerp(y,P/A),D=A-P;for(let k=0;k<=D;k++)k===0&&P===A?R[P][k]=v:R[P][k]=v.clone().lerp(T,k/D)}for(let P=0;P<A;P++)for(let v=0;v<2*(A-P)-1;v++){let T=Math.floor(v/2);v%2===0?(d(R[P][T+1]),d(R[P+1][T]),d(R[P][T])):(d(R[P][T+1]),d(R[P+1][T+1]),d(R[P+1][T]))}}function l(b){let M=new L;for(let y=0;y<s.length;y+=3)M.x=s[y+0],M.y=s[y+1],M.z=s[y+2],M.normalize().multiplyScalar(b),s[y+0]=M.x,s[y+1]=M.y,s[y+2]=M.z}function h(){let b=new L;for(let M=0;M<s.length;M+=3){b.x=s[M+0],b.y=s[M+1],b.z=s[M+2];let y=g(b)/2/Math.PI+.5,C=p(b)/Math.PI+.5;o.push(y,1-C)}m(),u()}function u(){for(let b=0;b<o.length;b+=6){let M=o[b+0],y=o[b+2],C=o[b+4],A=Math.max(M,y,C),R=Math.min(M,y,C);A>.9&&R<.1&&(M<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),C<.2&&(o[b+4]+=1))}}function d(b){s.push(b.x,b.y,b.z)}function f(b,M){let y=b*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function m(){let b=new L,M=new L,y=new L,C=new L,A=new pe,R=new pe,P=new pe;for(let v=0,T=0;v<s.length;v+=9,T+=6){b.set(s[v+0],s[v+1],s[v+2]),M.set(s[v+3],s[v+4],s[v+5]),y.set(s[v+6],s[v+7],s[v+8]),A.set(o[T+0],o[T+1]),R.set(o[T+2],o[T+3]),P.set(o[T+4],o[T+5]),C.copy(b).add(M).add(y).divideScalar(3);let D=g(C);x(A,T+0,b,D),x(R,T+2,M,D),x(P,T+4,y,D)}}function x(b,M,y,C){C<0&&b.x===1&&(o[M]=b.x-1),y.x===0&&y.z===0&&(o[M]=C/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Xc=new L,qc=new L,Pf=new L,Yc=new yr,Sl=class extends Ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(qo*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:x,b:g,c:p}=Yc;if(x.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Yc.getNormal(Pf),u[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,u[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){let M=(b+1)%3,y=u[b],C=u[M],A=Yc[h[b]],R=Yc[h[M]],P=`${y}_${C}`,v=`${C}_${y}`;v in d&&d[v]?(Pf.dot(d[v].normal)<=s&&(f.push(A.x,A.y,A.z),f.push(R.x,R.y,R.z)),d[v]=null):P in d||(d[P]={index0:l[b],index1:l[M],normal:Pf.clone()})}}for(let m in d)if(d[m]){let{index0:x,index1:g}=d[m];Xc.fromBufferAttribute(a,x),qc.fromBufferAttribute(a,g),f.push(Xc.x,Xc.y,Xc.z),f.push(qc.x,qc.y,qc.z)}this.setAttribute("position",new rt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},yi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],d=i[r+1]-h,f=(o-h)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new pe:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,r=[],s=[],o=[],a=new L,c=new Rt;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new L)}s[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(dt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(dt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],f*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},oa=class extends yi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new pe){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ph=class extends oa{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function md(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var Zc=new L,Lf=new md,Df=new md,Uf=new md,Zs=class extends yi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new L){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Zc.subVectors(r[0],r[1]).add(r[0]),l=Zc);let u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Zc.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Zc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Lf.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,g),Df.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,g),Uf.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Lf.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Df.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Uf.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Lf.calc(c),Df.calc(c),Uf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function c0(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function vg(n,e){let t=1-n;return t*t*e}function Mg(n,e){return 2*(1-n)*n*e}function Sg(n,e){return n*n*e}function ol(n,e,t,i){return vg(n,e)+Mg(n,t)+Sg(n,i)}function bg(n,e){let t=1-n;return t*t*t*e}function Tg(n,e){let t=1-n;return 3*t*t*n*e}function wg(n,e){return 3*(1-n)*n*n*e}function Eg(n,e){return n*n*n*e}function al(n,e,t,i,r){return bg(n,e)+Tg(n,t)+wg(n,i)+Eg(n,r)}var bl=class extends yi{constructor(e=new pe,t=new pe,i=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new pe){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(al(e,r.x,s.x,o.x,a.x),al(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mh=class extends yi{constructor(e=new L,t=new L,i=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new L){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(al(e,r.x,s.x,o.x,a.x),al(e,r.y,s.y,o.y,a.y),al(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tl=class extends yi{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gh=class extends yi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends yi{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ol(e,r.x,s.x,o.x),ol(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends yi{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ol(e,r.x,s.x,o.x),ol(e,r.y,s.y,o.y),ol(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(c0(a,c.x,l.x,h.x,u.x),c0(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new pe().fromArray(r))}return this}},xh=Object.freeze({__proto__:null,ArcCurve:ph,CatmullRomCurve3:Zs,CubicBezierCurve:bl,CubicBezierCurve3:mh,EllipseCurve:oa,LineCurve:Tl,LineCurve3:gh,QuadraticBezierCurve:wl,QuadraticBezierCurve3:El,SplineCurve:Al}),_h=class extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new xh[r.type]().fromJSON(r))}return this}},Cl=class extends _h{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Tl(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new wl(this.currentPoint.clone(),new pe(e,t),new pe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new bl(this.currentPoint.clone(),new pe(e,t),new pe(i,r),new pe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Al(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new oa(e,t,i,r,s,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},aa=class extends Cl{constructor(e){super(e),this.uuid=vr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Cl().fromJSON(r))}return this}};function Ag(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=hm(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=Lg(n,e,s,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<r;d+=t){let f=n[d],m=n[d+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Rl(s,o,t,a,c,l,0),o}function hm(n,e,t,i,r){let s;if(r===Hg(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=h0(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=h0(o/i|0,n[o],n[o+1],s);return s&&la(s,s.next)&&(Pl(s),s=s.next),s}function Js(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(la(t,t.next)||cn(t.prev,t,t.next)===0)){if(Pl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Rl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Bg(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?Rg(n,i,r,s):Cg(n)){e.push(c.i,n.i,l.i),Pl(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Ig(Js(n),e),Rl(n,e,t,i,r,s,2)):o===2&&Pg(n,e,t,i,r,s):Rl(Js(n),e,t,i,r,s,1);break}}}function Cg(n){let e=n.prev,t=n,i=n.next;if(cn(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(r,s,o),u=Math.min(a,c,l),d=Math.max(r,s,o),f=Math.max(a,c,l),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&rl(r,a,s,c,o,l,m.x,m.y)&&cn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Rg(n,e,t,i){let r=n.prev,s=n,o=n.next;if(cn(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,d=o.y,f=Math.min(a,c,l),m=Math.min(h,u,d),x=Math.max(a,c,l),g=Math.max(h,u,d),p=Hf(f,m,e,t,i),b=Hf(x,g,e,t,i),M=n.prevZ,y=n.nextZ;for(;M&&M.z>=p&&y&&y.z<=b;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==r&&M!==o&&rl(a,h,c,u,l,d,M.x,M.y)&&cn(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&rl(a,h,c,u,l,d,y.x,y.y)&&cn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==r&&M!==o&&rl(a,h,c,u,l,d,M.x,M.y)&&cn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=b;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&rl(a,h,c,u,l,d,y.x,y.y)&&cn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ig(n,e){let t=n;do{let i=t.prev,r=t.next.next;!la(i,r)&&fm(i,t,t.next,r)&&Il(i,r)&&Il(r,i)&&(e.push(i.i,t.i,r.i),Pl(t),Pl(t.next),t=n=r),t=t.next}while(t!==n);return Js(t)}function Pg(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kg(o,a)){let c=dm(o,a);o=Js(o,o.next),c=Js(c,c.next),Rl(o,e,t,i,r,s,0),Rl(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Lg(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=hm(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(zg(l))}r.sort(Dg);for(let s=0;s<r.length;s++)t=Ug(r[s],t);return t}function Dg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Ug(n,e){let t=Ng(n,e);if(!t)return e;let i=dm(t,n);return Js(i,i.next),Js(t,t.next)}function Ng(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(la(n,t))return t;do{if(la(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&um(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let u=Math.abs(r-t.y)/(i-t.x);Il(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Fg(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Fg(n,e){return cn(n.prev,n,e.prev)<0&&cn(e.next,n,n.next)<0}function Bg(n,e,t,i){let r=n;do r.z===0&&(r.z=Hf(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Og(r)}function Og(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Hf(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function zg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function um(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function rl(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&um(n,e,t,i,r,s,o,a)}function kg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Vg(n,e)&&(Il(n,e)&&Il(e,n)&&Gg(n,e)&&(cn(n.prev,n,e.prev)||cn(n,e.prev,e))||la(n,e)&&cn(n.prev,n,n.next)>0&&cn(e.prev,e,e.next)>0)}function cn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function la(n,e){return n.x===e.x&&n.y===e.y}function fm(n,e,t,i){let r=Kc(cn(n,e,t)),s=Kc(cn(n,e,i)),o=Kc(cn(t,i,n)),a=Kc(cn(t,i,e));return!!(r!==s&&o!==a||r===0&&Jc(n,t,e)||s===0&&Jc(n,i,e)||o===0&&Jc(t,n,i)||a===0&&Jc(t,e,i))}function Jc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Kc(n){return n>0?1:n<0?-1:0}function Vg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&fm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Il(n,e){return cn(n.prev,n,n.next)<0?cn(n,e,n.next)>=0&&cn(n,n.prev,e)>=0:cn(n,e,n.prev)<0||cn(n,n.next,e)<0}function Gg(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function dm(n,e){let t=Wf(n.i,n.x,n.y),i=Wf(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function h0(n,e,t,i){let r=Wf(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Pl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Wf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hg(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Xf=class{static triangulate(e,t,i=2){return Ag(e,t,i)}},zs=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];u0(e),f0(i,e);let o=e.length;t.forEach(u0);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,f0(i,t[c]);let a=Xf.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function u0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function f0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ll=class n extends Ft{constructor(e=new aa([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new rt(r,3)),this.setAttribute("uv",new rt(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Wg,M,y=!1,C,A,R,P;p&&(M=p.getSpacedPoints(h),y=!0,d=!1,C=p.computeFrenetFrames(h,!1),A=new L,R=new L,P=new L),d||(g=0,f=0,m=0,x=0);let v=a.extractPoints(l),T=v.shape,D=v.holes;if(!zs.isClockWise(T)){T=T.reverse();for(let le=0,te=D.length;le<te;le++){let re=D[le];zs.isClockWise(re)&&(D[le]=re.reverse())}}function Y(le){let re=10000000000000001e-36,ne=le[0];for(let ye=1;ye<=le.length;ye++){let ue=ye%le.length,de=le[ue],ot=de.x-ne.x,O=de.y-ne.y,S=ot*ot+O*O,_=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(ne.x),Math.abs(ne.y)),I=re*_*_;if(S<=I){le.splice(ue,1),ye--;continue}ne=de}}Y(T),D.forEach(Y);let J=D.length,$=T;for(let le=0;le<J;le++){let te=D[le];T=T.concat(te)}function K(le,te,re){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(te,re)}let ie=T.length;function H(le,te,re){let ne,ye,ue,de=le.x-te.x,ot=le.y-te.y,O=re.x-le.x,S=re.y-le.y,_=de*de+ot*ot,I=de*S-ot*O;if(Math.abs(I)>Number.EPSILON){let F=Math.sqrt(_),W=Math.sqrt(O*O+S*S),V=te.x-ot/F,he=te.y+de/F,Q=re.x-S/W,Me=re.y+O/W,Se=((Q-V)*S-(Me-he)*O)/(de*S-ot*O);ne=V+de*Se-le.x,ye=he+ot*Se-le.y;let ae=ne*ne+ye*ye;if(ae<=2)return new pe(ne,ye);ue=Math.sqrt(ae/2)}else{let F=!1;de>Number.EPSILON?O>Number.EPSILON&&(F=!0):de<-Number.EPSILON?O<-Number.EPSILON&&(F=!0):Math.sign(ot)===Math.sign(S)&&(F=!0),F?(ne=-ot,ye=de,ue=Math.sqrt(_)):(ne=de,ye=ot,ue=Math.sqrt(_/2))}return new pe(ne/ue,ye/ue)}let fe=[];for(let le=0,te=$.length,re=te-1,ne=le+1;le<te;le++,re++,ne++)re===te&&(re=0),ne===te&&(ne=0),fe[le]=H($[le],$[re],$[ne]);let Ee=[],Ue,nt=fe.concat();for(let le=0,te=J;le<te;le++){let re=D[le];Ue=[];for(let ne=0,ye=re.length,ue=ye-1,de=ne+1;ne<ye;ne++,ue++,de++)ue===ye&&(ue=0),de===ye&&(de=0),Ue[ne]=H(re[ne],re[ue],re[de]);Ee.push(Ue),nt=nt.concat(Ue)}let Ge;if(g===0)Ge=zs.triangulateShape($,D);else{let le=[],te=[];for(let re=0;re<g;re++){let ne=re/g,ye=f*Math.cos(ne*Math.PI/2),ue=m*Math.sin(ne*Math.PI/2)+x;for(let de=0,ot=$.length;de<ot;de++){let O=K($[de],fe[de],ue);We(O.x,O.y,-ye),ne===0&&le.push(O)}for(let de=0,ot=J;de<ot;de++){let O=D[de];Ue=Ee[de];let S=[];for(let _=0,I=O.length;_<I;_++){let F=K(O[_],Ue[_],ue);We(F.x,F.y,-ye),ne===0&&S.push(F)}ne===0&&te.push(S)}}Ge=zs.triangulateShape(le,te)}let vt=Ge.length,mt=m+x;for(let le=0;le<ie;le++){let te=d?K(T[le],nt[le],mt):T[le];y?(R.copy(C.normals[0]).multiplyScalar(te.x),A.copy(C.binormals[0]).multiplyScalar(te.y),P.copy(M[0]).add(R).add(A),We(P.x,P.y,P.z)):We(te.x,te.y,0)}for(let le=1;le<=h;le++)for(let te=0;te<ie;te++){let re=d?K(T[te],nt[te],mt):T[te];y?(R.copy(C.normals[le]).multiplyScalar(re.x),A.copy(C.binormals[le]).multiplyScalar(re.y),P.copy(M[le]).add(R).add(A),We(P.x,P.y,P.z)):We(re.x,re.y,u/h*le)}for(let le=g-1;le>=0;le--){let te=le/g,re=f*Math.cos(te*Math.PI/2),ne=m*Math.sin(te*Math.PI/2)+x;for(let ye=0,ue=$.length;ye<ue;ye++){let de=K($[ye],fe[ye],ne);We(de.x,de.y,u+re)}for(let ye=0,ue=D.length;ye<ue;ye++){let de=D[ye];Ue=Ee[ye];for(let ot=0,O=de.length;ot<O;ot++){let S=K(de[ot],Ue[ot],ne);y?We(S.x,S.y+M[h-1].y,M[h-1].x+re):We(S.x,S.y,u+re)}}}ee(),ce();function ee(){let le=r.length/3;if(d){let te=0,re=ie*te;for(let ne=0;ne<vt;ne++){let ye=Ge[ne];Ie(ye[2]+re,ye[1]+re,ye[0]+re)}te=h+g*2,re=ie*te;for(let ne=0;ne<vt;ne++){let ye=Ge[ne];Ie(ye[0]+re,ye[1]+re,ye[2]+re)}}else{for(let te=0;te<vt;te++){let re=Ge[te];Ie(re[2],re[1],re[0])}for(let te=0;te<vt;te++){let re=Ge[te];Ie(re[0]+ie*h,re[1]+ie*h,re[2]+ie*h)}}i.addGroup(le,r.length/3-le,0)}function ce(){let le=r.length/3,te=0;Le($,te),te+=$.length;for(let re=0,ne=D.length;re<ne;re++){let ye=D[re];Le(ye,te),te+=ye.length}i.addGroup(le,r.length/3-le,1)}function Le(le,te){let re=le.length;for(;--re>=0;){let ne=re,ye=re-1;ye<0&&(ye=le.length-1);for(let ue=0,de=h+g*2;ue<de;ue++){let ot=ie*ue,O=ie*(ue+1),S=te+ne+ot,_=te+ye+ot,I=te+ye+O,F=te+ne+O;Qe(S,_,I,F)}}}function We(le,te,re){c.push(le),c.push(te),c.push(re)}function Ie(le,te,re){gt(le),gt(te),gt(re);let ne=r.length/3,ye=b.generateTopUV(i,r,ne-3,ne-2,ne-1);U(ye[0]),U(ye[1]),U(ye[2])}function Qe(le,te,re,ne){gt(le),gt(te),gt(ne),gt(te),gt(re),gt(ne);let ye=r.length/3,ue=b.generateSideWallUV(i,r,ye-6,ye-3,ye-2,ye-1);U(ue[0]),U(ue[1]),U(ue[3]),U(ue[1]),U(ue[2]),U(ue[3])}function gt(le){r.push(c[le*3+0]),r.push(c[le*3+1]),r.push(c[le*3+2])}function U(le){s.push(le.x),s.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Xg(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new xh[r.type]().fromJSON(r)),new n(i,e.options)}},Wg={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],h=e[r*3+1];return[new pe(s,o),new pe(a,c),new pe(l,h)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[r*3],f=e[r*3+1],m=e[r*3+2],x=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new pe(o,1-c),new pe(l,1-u),new pe(d,1-m),new pe(x,1-p)]:[new pe(a,1-c),new pe(h,1-u),new pe(f,1-m),new pe(g,1-p)]}};function Xg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ca=class n extends Ml{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Dl=class n extends Ft{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=dt(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/t,u=new L,d=new pe,f=new L,m=new L,x=new L,g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let b=0;b<=t;b++){let M=i+b*h*r,y=Math.sin(M),C=Math.cos(M);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*y,u.y=e[A].y,u.z=e[A].x*C,o.push(u.x,u.y,u.z),d.x=b/t,d.y=A/(e.length-1),a.push(d.x,d.y);let R=c[3*A+0]*y,P=c[3*A+1],v=c[3*A+0]*C;l.push(R,P,v)}}for(let b=0;b<t;b++)for(let M=0;M<e.length-1;M++){let y=M+b*e.length,C=y,A=y+e.length,R=y+e.length+1,P=y+1;s.push(C,A,P),s.push(R,P,A)}this.setIndex(s),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ul=class n extends Ml{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Mn=class n extends Ft{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let b=p*d-o;for(let M=0;M<l;M++){let y=M*u-s;m.push(y,-b,0),x.push(0,0,1),g.push(M/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let M=b+l*p,y=b+l*(p+1),C=b+1+l*(p+1),A=b+1+l*p;f.push(M,y,A),f.push(y,C,A)}this.setIndex(f),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ha=class n extends Ft{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/r,f=new L,m=new pe;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){let p=s+g/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<r;x++){let g=x*(i+1);for(let p=0;p<i;p++){let b=p+g,M=b,y=b+i+1,C=b+i+2,A=b+1;a.push(M,y,A),a.push(y,C,A)}}this.setIndex(a),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Sr=class n extends Ft{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,d=new L,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let b=[],M=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let C=0;C<=t;C++){let A=C/t;u.x=-e*Math.cos(r+A*s)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(r+A*s)*Math.sin(o+M*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(A+y,1-M),b.push(l++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let M=h[p][b+1],y=h[p][b],C=h[p+1][b],A=h[p+1][b+1];(p!==0||o>0)&&f.push(M,y,A),(p!==i-1||c<Math.PI)&&f.push(y,C,A)}this.setIndex(f),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ua=class n extends Ft{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new L,u=new L,d=new L;for(let f=0;f<=i;f++)for(let m=0;m<=r;m++){let x=m/r*s,g=f/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/r),l.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=r;m++){let x=(r+1)*f+m-1,g=(r+1)*(f-1)+m-1,p=(r+1)*(f-1)+m,b=(r+1)*f+m;o.push(x,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var fa=class n extends Ft{constructor(e=new El(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new pe,h=new L,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function x(){for(let M=0;M<t;M++)g(M);g(s===!1?t:0),b(),p()}function g(M){h=e.getPointAt(M/t,h);let y=o.normals[M],C=o.binormals[M];for(let A=0;A<=r;A++){let R=A/r*Math.PI*2,P=Math.sin(R),v=-Math.cos(R);c.x=v*y.x+P*C.x,c.y=v*y.y+P*C.y,c.z=v*y.z+P*C.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let y=1;y<=r;y++){let C=(r+1)*(M-1)+(y-1),A=(r+1)*M+(y-1),R=(r+1)*M+y,P=(r+1)*(M-1)+y;m.push(C,A,P),m.push(A,R,P)}}function b(){for(let M=0;M<=t;M++)for(let y=0;y<=r;y++)l.x=M/t,l.y=y/r,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new xh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var dn=class extends or{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cd,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},da=class extends dn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var yh=class extends or{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=J0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vh=class extends or{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function jc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function qg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ks=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mh=class extends Ks{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Of,endingEnd:Of}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case zf:s=e,a=2*t-i;break;case kf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case zf:o=e,c=2*i-t;break;case kf:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(r-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,M=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let C=0;C!==a;++C)s[C]=p*o[h+C]+b*o[l+C]+M*o[c+C]+y*o[u+C];return s}},Sh=class extends Ks{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[c+d]*h;return s}},bh=class extends Ks{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jc(t,this.TimeBufferType),this.values=jc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:jc(e.times,Array),values:jc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ll:t=this.InterpolantFactoryMethodDiscrete;break;case rh:t=this.InterpolantFactoryMethodLinear;break;case Qc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ll;case this.InterpolantFactoryMethodLinear:return rh;case this.InterpolantFactoryMethodSmooth:return Qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&qg(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Qc,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=rh;var ds=class extends vi{constructor(e,t,i){super(e,t,i)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=ll;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Th=class extends vi{constructor(e,t,i,r){super(e,t,i,r)}};Th.prototype.ValueTypeName="color";var wh=class extends vi{constructor(e,t,i,r){super(e,t,i,r)}};wh.prototype.ValueTypeName="number";var Eh=class extends Ks{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)zi.slerpFlat(s,0,o,l-a,o,l,c);return s}},Nl=class extends vi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Eh(this.times,this.values,this.getValueSize(),e)}};Nl.prototype.ValueTypeName="quaternion";Nl.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends vi{constructor(e,t,i){super(e,t,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=ll;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Ah=class extends vi{constructor(e,t,i,r){super(e,t,i,r)}};Ah.prototype.ValueTypeName="vector";var eh={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Ch=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},pm=new Ch,pa=class{constructor(e){this.manager=e!==void 0?e:pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ho=new WeakMap,Rh=class extends pa{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=eh.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=Ho.get(o);u===void 0&&(u=[],Ho.set(o,u)),u.push({onLoad:t,onError:r})}return o}let a=Ko("img");function c(){h(),t&&t(this);let u=Ho.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ho.delete(this),s.manager.itemEnd(e)}function l(u){h(),r&&r(u),eh.remove(`image:${e}`);let d=Ho.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Ho.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),eh.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var Fl=class extends pa{constructor(e){super(e)}load(e,t,i,r){let s=new Kn,o=new Rh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},ma=class extends En{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ga=class extends ma{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Nf=new Rt,d0=new L,p0=new L,Ih=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ia,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;d0.setFromMatrixPosition(e.matrixWorld),t.position.copy(d0),p0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(p0),t.updateMatrixWorld(),Nf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Nf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var m0=new Rt,il=new L,Ff=new L,qf=class extends Ih{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new kt(2,1,1,1),new kt(0,1,1,1),new kt(3,1,1,1),new kt(1,1,1,1),new kt(3,0,1,1),new kt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),il.setFromMatrixPosition(e.matrixWorld),i.position.copy(il),Ff.copy(i.position),Ff.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ff),i.updateMatrixWorld(),r.makeTranslation(-il.x,-il.y,-il.z),m0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(m0,i.coordinateSystem,i.reversedDepth)}},ar=class extends ma{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new qf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},js=class extends pl{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yf=class extends Ih{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xa=class extends ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new Yf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ph=class extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var gd="\\[\\]\\.:\\/",Yg=new RegExp("["+gd+"]","g"),xd="[^"+gd+"]",Zg="[^"+gd.replace("\\.","")+"]",Jg=/((?:WC+[\/:])*)/.source.replace("WC",xd),Kg=/(WCOD+)?/.source.replace("WCOD",Zg),jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xd),$g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xd),Qg=new RegExp("^"+Jg+Kg+jg+$g+"$"),ex=["material","materials","bones","map"],Zf=class{constructor(e,t,i){let r=i||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yg,"")}static parseTrackName(e){let t=Qg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);ex.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=Zf;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jM=new Float32Array(1);var g0=new Rt,qr=class{constructor(e,t,i=0,r=1/0){this.ray=new Hs(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Qo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return g0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(g0),this}intersectObject(e,t=!0,i=[]){return Jf(e,this,i,t),i.sort(x0),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Jf(e[r],this,i,t);return i.sort(x0),i}};function x0(n,e){return n.distance-e.distance}function Jf(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Jf(s[o],e,t,!0)}}var _0=new L,$c=new L,Wo=new L,Xo=new L,Bf=new L,tx=new L,nx=new L,Bl=class{constructor(e=new L,t=new L){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){_0.subVectors(e,this.start),$c.subVectors(this.end,this.start);let i=$c.dot($c),s=$c.dot(_0)/i;return t&&(s=dt(s,0,1)),s}closestPointToPoint(e,t,i){let r=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=tx,i=nx){let r=10000000000000001e-32,s,o,a=this.start,c=e.start,l=this.end,h=e.end;Wo.subVectors(l,a),Xo.subVectors(h,c),Bf.subVectors(a,c);let u=Wo.dot(Wo),d=Xo.dot(Xo),f=Xo.dot(Bf);if(u<=r&&d<=r)return t.copy(a),i.copy(c),t.sub(i),t.dot(t);if(u<=r)s=0,o=f/d,o=dt(o,0,1);else{let m=Wo.dot(Bf);if(d<=r)o=0,s=dt(-m/u,0,1);else{let x=Wo.dot(Xo),g=u*d-x*x;g!==0?s=dt((x*f-m*d)/g,0,1):s=0,o=(x*s+f)/d,o<0?(o=0,s=dt(-m/u,0,1)):o>1&&(o=1,s=dt((x-m)/u,0,1))}}return t.copy(a).add(Wo.multiplyScalar(s)),i.copy(c).add(Xo.multiplyScalar(o)),t.sub(i),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function _d(n,e,t,i){let r=ix(i);switch(t){case od:return n*e;case Xh:return n*e/r.components*r.byteLength;case qh:return n*e/r.components*r.byteLength;case ld:return n*e*2/r.components*r.byteLength;case Yh:return n*e*2/r.components*r.byteLength;case ad:return n*e*3/r.components*r.byteLength;case Gi:return n*e*4/r.components*r.byteLength;case Zh:return n*e*4/r.components*r.byteLength;case kl:case Vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gl:case Hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kh:case $h:return Math.max(n,16)*Math.max(e,8)/4;case Jh:case jh:return Math.max(n,8)*Math.max(e,8)/2;case Qh:case eu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case iu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ru:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case su:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ou:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case au:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case lu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case cu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case uu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case du:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case pu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case mu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case gu:case xu:case _u:return Math.ceil(n/4)*Math.ceil(e/4)*16;case yu:case vu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Mu:case Su:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ix(n){switch(n){case Mi:case nd:return{byteLength:1,components:1};case ya:case id:case xs:return{byteLength:2,components:1};case Hh:case Wh:return{byteLength:2,components:4};case gs:case Gh:case cr:return{byteLength:4,components:1};case rd:case sd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Om(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function lx(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var cx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hx=`#ifdef USE_ALPHAHASH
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
#endif`,ux=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,px=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mx=`#ifdef USE_AOMAP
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
#endif`,gx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xx=`#ifdef USE_BATCHING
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
#endif`,_x=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sx=`#ifdef USE_IRIDESCENCE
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
#endif`,bx=`#ifdef USE_BUMPMAP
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
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ix=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Px=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lx=`#define PI 3.141592653589793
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
} // validated`,Dx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ux=`vec3 transformedNormal = objectNormal;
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
#endif`,Nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",kx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kx=`#ifdef USE_GRADIENTMAP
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
}`,jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e_=`uniform bool receiveShadow;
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
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,n_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o_=`PhysicalMaterial material;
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
#endif`,a_=`struct PhysicalMaterial {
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
}`,l_=`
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
#endif`,c_=`#if defined( RE_IndirectDiffuse )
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
#endif`,h_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,__=`#if defined( USE_POINTS_UV )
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
#endif`,y_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T_=`#ifdef USE_MORPHTARGETS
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
#endif`,w_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P_=`#ifdef USE_NORMALMAP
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
#endif`,L_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y_=`float getShadowMask() {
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
}`,Z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J_=`#ifdef USE_SKINNING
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
#endif`,K_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j_=`#ifdef USE_SKINNING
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
#endif`,$_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ey=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ty=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ny=`#ifdef USE_TRANSMISSION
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
#endif`,iy=`#ifdef USE_TRANSMISSION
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ly=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cy=`uniform sampler2D t2D;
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`#include <common>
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
}`,my=`#if DEPTH_PACKING == 3200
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
}`,gy=`#define DISTANCE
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
}`,xy=`#define DISTANCE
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
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`uniform float scale;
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
}`,My=`uniform vec3 diffuse;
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
}`,Sy=`#include <common>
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
}`,by=`uniform vec3 diffuse;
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
}`,Ty=`#define LAMBERT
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
}`,wy=`#define LAMBERT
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
}`,Ey=`#define MATCAP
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
}`,Ay=`#define MATCAP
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
}`,Cy=`#define NORMAL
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
}`,Ry=`#define NORMAL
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
}`,Iy=`#define PHONG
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
}`,Py=`#define PHONG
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
}`,Ly=`#define STANDARD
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
}`,Dy=`#define STANDARD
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
}`,Uy=`#define TOON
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
}`,Ny=`#define TOON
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
}`,Fy=`uniform float size;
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
}`,By=`uniform vec3 diffuse;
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
}`,Oy=`#include <common>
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
}`,zy=`uniform vec3 color;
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
}`,ky=`uniform float rotation;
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
}`,Vy=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:cx,alphahash_pars_fragment:hx,alphamap_fragment:ux,alphamap_pars_fragment:fx,alphatest_fragment:dx,alphatest_pars_fragment:px,aomap_fragment:mx,aomap_pars_fragment:gx,batching_pars_vertex:xx,batching_vertex:_x,begin_vertex:yx,beginnormal_vertex:vx,bsdfs:Mx,iridescence_fragment:Sx,bumpmap_pars_fragment:bx,clipping_planes_fragment:Tx,clipping_planes_pars_fragment:wx,clipping_planes_pars_vertex:Ex,clipping_planes_vertex:Ax,color_fragment:Cx,color_pars_fragment:Rx,color_pars_vertex:Ix,color_vertex:Px,common:Lx,cube_uv_reflection_fragment:Dx,defaultnormal_vertex:Ux,displacementmap_pars_vertex:Nx,displacementmap_vertex:Fx,emissivemap_fragment:Bx,emissivemap_pars_fragment:Ox,colorspace_fragment:zx,colorspace_pars_fragment:kx,envmap_fragment:Vx,envmap_common_pars_fragment:Gx,envmap_pars_fragment:Hx,envmap_pars_vertex:Wx,envmap_physical_pars_fragment:t_,envmap_vertex:Xx,fog_vertex:qx,fog_pars_vertex:Yx,fog_fragment:Zx,fog_pars_fragment:Jx,gradientmap_pars_fragment:Kx,lightmap_pars_fragment:jx,lights_lambert_fragment:$x,lights_lambert_pars_fragment:Qx,lights_pars_begin:e_,lights_toon_fragment:n_,lights_toon_pars_fragment:i_,lights_phong_fragment:r_,lights_phong_pars_fragment:s_,lights_physical_fragment:o_,lights_physical_pars_fragment:a_,lights_fragment_begin:l_,lights_fragment_maps:c_,lights_fragment_end:h_,logdepthbuf_fragment:u_,logdepthbuf_pars_fragment:f_,logdepthbuf_pars_vertex:d_,logdepthbuf_vertex:p_,map_fragment:m_,map_pars_fragment:g_,map_particle_fragment:x_,map_particle_pars_fragment:__,metalnessmap_fragment:y_,metalnessmap_pars_fragment:v_,morphinstance_vertex:M_,morphcolor_vertex:S_,morphnormal_vertex:b_,morphtarget_pars_vertex:T_,morphtarget_vertex:w_,normal_fragment_begin:E_,normal_fragment_maps:A_,normal_pars_fragment:C_,normal_pars_vertex:R_,normal_vertex:I_,normalmap_pars_fragment:P_,clearcoat_normal_fragment_begin:L_,clearcoat_normal_fragment_maps:D_,clearcoat_pars_fragment:U_,iridescence_pars_fragment:N_,opaque_fragment:F_,packing:B_,premultiplied_alpha_fragment:O_,project_vertex:z_,dithering_fragment:k_,dithering_pars_fragment:V_,roughnessmap_fragment:G_,roughnessmap_pars_fragment:H_,shadowmap_pars_fragment:W_,shadowmap_pars_vertex:X_,shadowmap_vertex:q_,shadowmask_pars_fragment:Y_,skinbase_vertex:Z_,skinning_pars_vertex:J_,skinning_vertex:K_,skinnormal_vertex:j_,specularmap_fragment:$_,specularmap_pars_fragment:Q_,tonemapping_fragment:ey,tonemapping_pars_fragment:ty,transmission_fragment:ny,transmission_pars_fragment:iy,uv_pars_fragment:ry,uv_pars_vertex:sy,uv_vertex:oy,worldpos_vertex:ay,background_vert:ly,background_frag:cy,backgroundCube_vert:hy,backgroundCube_frag:uy,cube_vert:fy,cube_frag:dy,depth_vert:py,depth_frag:my,distanceRGBA_vert:gy,distanceRGBA_frag:xy,equirect_vert:_y,equirect_frag:yy,linedashed_vert:vy,linedashed_frag:My,meshbasic_vert:Sy,meshbasic_frag:by,meshlambert_vert:Ty,meshlambert_frag:wy,meshmatcap_vert:Ey,meshmatcap_frag:Ay,meshnormal_vert:Cy,meshnormal_frag:Ry,meshphong_vert:Iy,meshphong_frag:Py,meshphysical_vert:Ly,meshphysical_frag:Dy,meshtoon_vert:Uy,meshtoon_frag:Ny,points_vert:Fy,points_frag:By,shadow_vert:Oy,shadow_frag:zy,sprite_vert:ky,sprite_frag:Vy},Re={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Tr={basic:{uniforms:Qn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:Qn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ct(0)}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:Qn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:Qn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:Qn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new ct(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:Qn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:Qn([Re.points,Re.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:Qn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:Qn([Re.common,Re.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:Qn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:Qn([Re.sprite,Re.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distanceRGBA:{uniforms:Qn([Re.common,Re.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distanceRGBA_vert,fragmentShader:yt.distanceRGBA_frag},shadow:{uniforms:Qn([Re.lights,Re.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Tr.physical={uniforms:Qn([Tr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var bu={r:0,b:0,g:0},to=new kn,Gy=new Rt;function Hy(n,e,t,i,r,s,o){let a=new ct(0),c=s===!0?0:1,l,h,u=null,d=0,f=null;function m(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function x(M){let y=!1,C=m(M);C===null?p(a,c):C&&C.isColor&&(p(C,1),y=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,y){let C=m(y);C&&(C.isCubeTexture||C.mapping===Ol)?(h===void 0&&(h=new An(new jn(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:eo(Tr.backgroundCube.uniforms),vertexShader:Tr.backgroundCube.vertexShader,fragmentShader:Tr.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),to.copy(y.backgroundRotation),to.x*=-1,to.y*=-1,to.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(to.y*=-1,to.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(to)),h.material.toneMapped=Pt.getTransfer(C.colorSpace)!==Vt,(u!==C||d!==C.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new An(new Mn(2,2),new Dn({name:"BackgroundMaterial",uniforms:eo(Tr.background.uniforms),vertexShader:Tr.background.vertexShader,fragmentShader:Tr.background.fragmentShader,side:rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Pt.getTransfer(C.colorSpace)!==Vt,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=C,d=C.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,y){M.getRGB(bu,pd(n)),i.buffers.color.setClear(bu.r,bu.g,bu.b,y,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:g,dispose:b}}function Wy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(T,D,k,Y,J){let $=!1,K=u(Y,k,D);s!==K&&(s=K,l(s.object)),$=f(T,Y,k,J),$&&m(T,Y,k,J),J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,y(T,D,k,Y),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function c(){return n.createVertexArray()}function l(T){return n.bindVertexArray(T)}function h(T){return n.deleteVertexArray(T)}function u(T,D,k){let Y=k.wireframe===!0,J=i[T.id];J===void 0&&(J={},i[T.id]=J);let $=J[D.id];$===void 0&&($={},J[D.id]=$);let K=$[Y];return K===void 0&&(K=d(c()),$[Y]=K),K}function d(T){let D=[],k=[],Y=[];for(let J=0;J<t;J++)D[J]=0,k[J]=0,Y[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:Y,object:T,attributes:{},index:null}}function f(T,D,k,Y){let J=s.attributes,$=D.attributes,K=0,ie=k.getAttributes();for(let H in ie)if(ie[H].location>=0){let Ee=J[H],Ue=$[H];if(Ue===void 0&&(H==="instanceMatrix"&&T.instanceMatrix&&(Ue=T.instanceMatrix),H==="instanceColor"&&T.instanceColor&&(Ue=T.instanceColor)),Ee===void 0||Ee.attribute!==Ue||Ue&&Ee.data!==Ue.data)return!0;K++}return s.attributesNum!==K||s.index!==Y}function m(T,D,k,Y){let J={},$=D.attributes,K=0,ie=k.getAttributes();for(let H in ie)if(ie[H].location>=0){let Ee=$[H];Ee===void 0&&(H==="instanceMatrix"&&T.instanceMatrix&&(Ee=T.instanceMatrix),H==="instanceColor"&&T.instanceColor&&(Ee=T.instanceColor));let Ue={};Ue.attribute=Ee,Ee&&Ee.data&&(Ue.data=Ee.data),J[H]=Ue,K++}s.attributes=J,s.attributesNum=K,s.index=Y}function x(){let T=s.newAttributes;for(let D=0,k=T.length;D<k;D++)T[D]=0}function g(T){p(T,0)}function p(T,D){let k=s.newAttributes,Y=s.enabledAttributes,J=s.attributeDivisors;k[T]=1,Y[T]===0&&(n.enableVertexAttribArray(T),Y[T]=1),J[T]!==D&&(n.vertexAttribDivisor(T,D),J[T]=D)}function b(){let T=s.newAttributes,D=s.enabledAttributes;for(let k=0,Y=D.length;k<Y;k++)D[k]!==T[k]&&(n.disableVertexAttribArray(k),D[k]=0)}function M(T,D,k,Y,J,$,K){K===!0?n.vertexAttribIPointer(T,D,k,J,$):n.vertexAttribPointer(T,D,k,Y,J,$)}function y(T,D,k,Y){x();let J=Y.attributes,$=k.getAttributes(),K=D.defaultAttributeValues;for(let ie in $){let H=$[ie];if(H.location>=0){let fe=J[ie];if(fe===void 0&&(ie==="instanceMatrix"&&T.instanceMatrix&&(fe=T.instanceMatrix),ie==="instanceColor"&&T.instanceColor&&(fe=T.instanceColor)),fe!==void 0){let Ee=fe.normalized,Ue=fe.itemSize,nt=e.get(fe);if(nt===void 0)continue;let Ge=nt.buffer,vt=nt.type,mt=nt.bytesPerElement,ee=vt===n.INT||vt===n.UNSIGNED_INT||fe.gpuType===Gh;if(fe.isInterleavedBufferAttribute){let ce=fe.data,Le=ce.stride,We=fe.offset;if(ce.isInstancedInterleavedBuffer){for(let Ie=0;Ie<H.locationSize;Ie++)p(H.location+Ie,ce.meshPerAttribute);T.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ie=0;Ie<H.locationSize;Ie++)g(H.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let Ie=0;Ie<H.locationSize;Ie++)M(H.location+Ie,Ue/H.locationSize,vt,Ee,Le*mt,(We+Ue/H.locationSize*Ie)*mt,ee)}else{if(fe.isInstancedBufferAttribute){for(let ce=0;ce<H.locationSize;ce++)p(H.location+ce,fe.meshPerAttribute);T.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ce=0;ce<H.locationSize;ce++)g(H.location+ce);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let ce=0;ce<H.locationSize;ce++)M(H.location+ce,Ue/H.locationSize,vt,Ee,Ue*mt,Ue/H.locationSize*ce*mt,ee)}}else if(K!==void 0){let Ee=K[ie];if(Ee!==void 0)switch(Ee.length){case 2:n.vertexAttrib2fv(H.location,Ee);break;case 3:n.vertexAttrib3fv(H.location,Ee);break;case 4:n.vertexAttrib4fv(H.location,Ee);break;default:n.vertexAttrib1fv(H.location,Ee)}}}}b()}function C(){P();for(let T in i){let D=i[T];for(let k in D){let Y=D[k];for(let J in Y)h(Y[J].object),delete Y[J];delete D[k]}delete i[T]}}function A(T){if(i[T.id]===void 0)return;let D=i[T.id];for(let k in D){let Y=D[k];for(let J in Y)h(Y[J].object),delete Y[J];delete D[k]}delete i[T.id]}function R(T){for(let D in i){let k=i[D];if(k[T.id]===void 0)continue;let Y=k[T.id];for(let J in Y)h(Y[J].object),delete Y[J];delete k[T.id]}}function P(){v(),o=!0,s!==r&&(s=r,l(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:v,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function Xy(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function qy(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Gi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===xs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Mi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==cr&&!P)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:C,maxSamples:A}}function Yy(n){let e=this,t=null,i=0,r=!1,s=!1,o=new _r,a=new xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!r||m===null||m.length===0||s&&!g)s?h(null):l();else{let b=s?0:i,M=b*4,y=p.clippingState||null;c.value=y,y=h(m,d,M,f);for(let C=0;C!==M;++C)y[C]=t[C];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=f;M!==x;++M,y+=4)o.copy(u[M]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Zy(n){let e=new WeakMap;function t(o,a){return a===_a?o.mapping=$s:a===kh&&(o.mapping=Qs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===_a||a===kh)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new hh(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ta=4,mm=[.125,.215,.35,.446,.526,.582],ro=20,yd=new js,gm=new ct,vd=null,Md=0,Sd=0,bd=!1,io=(1+Math.sqrt(5))/2,ba=1/io,xm=[new L(-io,ba,0),new L(io,ba,0),new L(-ba,0,io),new L(ba,0,io),new L(0,io,-ba),new L(0,io,ba),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Jy=new L,Eu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Jy}=s;vd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ym(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vd,Md,Sd),this._renderer.xr.enabled=bd,e.scissorTest=!1,Tu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===Qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:sr,minFilter:sr,generateMipmaps:!1,type:xs,format:Gi,colorSpace:Gs,depthBuffer:!1},r=_m(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_m(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ky(s)),this._blurMaterial=jy(s,e,t)}return r}_compileMaterial(e){let t=new An(this._lodPlanes[0],e);this._renderer.compile(t,yd)}_sceneToCubeUV(e,t,i,r,s){let c=new zn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(gm),u.toneMapping=Zr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new jt({name:"PMREM.Background",side:Vn,depthWrite:!1,depthTest:!1}),g=new An(new jn,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(gm),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[M],s.y,s.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[M]));let C=this._cubeSize;Tu(r,y*C,M>2?C:0,C,C),u.setRenderTarget(r),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===$s||e.mapping===Qs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=vm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ym());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new An(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Tu(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,yd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=xm[(r-s-1)%xm.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new An(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ro-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):ro;g>ro&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ro}`);let p=[],b=0;for(let R=0;R<ro;++R){let P=R/x,v=Math.exp(-P*P/2);p.push(v),R===0?b+=v:R<g&&(b+=2*v)}for(let R=0;R<p.length;R++)p[R]=p[R]/b;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-i;let y=this._sizeLods[r],C=3*y*(r>M-Ta?r-M+Ta:0),A=4*(this._cubeSize-y);Tu(t,C,A,3*y,2*y),c.setRenderTarget(t),c.render(u,yd)}};function Ky(n){let e=[],t=[],i=[],r=n,s=n-Ta+1+mm.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Ta?c=mm[o-n+Ta-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*f),M=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,P=A>2?0:-1,v=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];b.set(v,x*m*A),M.set(d,g*m*A);let T=[A,A,A,A,A,A];y.set(T,p*m*A)}let C=new Ft;C.setAttribute("position",new wn(b,x)),C.setAttribute("uv",new wn(M,g)),C.setAttribute("faceIndex",new wn(y,p)),e.push(C),r>Ta&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function _m(n,e,t){let i=new ki(n,e,t);return i.texture.mapping=Ol,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Tu(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function jy(n,e,t){let i=new Float32Array(ro),r=new L(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:ro,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Dd(),fragmentShader:`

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
		`,blending:Yr,depthTest:!1,depthWrite:!1})}function ym(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dd(),fragmentShader:`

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
		`,blending:Yr,depthTest:!1,depthWrite:!1})}function vm(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yr,depthTest:!1,depthWrite:!1})}function Dd(){return`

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
	`}function $y(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===_a||c===kh,h=c===$s||c===Qs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Eu(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new Eu(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Qy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&jo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ev(n,e,t,i){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let M=0,y=b.length;M<y;M+=3){let C=b[M+0],A=b[M+1],R=b[M+2];d.push(C,A,A,R,R,C)}}else if(m!==void 0){let b=m.array;x=m.version;for(let M=0,y=b.length/3-1;M<y;M+=3){let C=M+0,A=M+1,R=M+2;d.push(C,A,A,R,R,C)}}else return;let g=new(dd(d)?dl:fl)(d,1);g.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,g)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function tv(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,s,d*o),t.update(f,i,1)}function l(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,s,d*o,m),t.update(f,i,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function u(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*x[b];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function nv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function iv(n,e,t){let i=new WeakMap,r=new kt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let v=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*C*4*u),R=new ul(A,y,C,u);R.type=cr,R.needsUpdate=!0;let P=M*4;for(let T=0;T<u;T++){let D=g[T],k=p[T],Y=b[T],J=y*C*4*T;for(let $=0;$<D.count;$++){let K=$*P;f===!0&&(r.fromBufferAttribute(D,$),A[J+K+0]=r.x,A[J+K+1]=r.y,A[J+K+2]=r.z,A[J+K+3]=0),m===!0&&(r.fromBufferAttribute(k,$),A[J+K+4]=r.x,A[J+K+5]=r.y,A[J+K+6]=r.z,A[J+K+7]=0),x===!0&&(r.fromBufferAttribute(Y,$),A[J+K+8]=r.x,A[J+K+9]=r.y,A[J+K+10]=r.z,A[J+K+11]=Y.itemSize===4?r.w:1)}}d={count:u,texture:R,size:new pe(y,C)},i.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function rv(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var zm=new Kn,Mm=new Ys(1,1),km=new ul,Vm=new lh,Gm=new ml,Sm=[],bm=[],Tm=new Float32Array(16),wm=new Float32Array(9),Em=new Float32Array(4);function Ea(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Sm[r];if(s===void 0&&(s=new Float32Array(r),Sm[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Cu(n,e){let t=bm[e];t===void 0&&(t=new Int32Array(e),bm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function sv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2fv(this.addr,e),Rn(t,e)}}function av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;n.uniform3fv(this.addr,e),Rn(t,e)}}function lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4fv(this.addr,e),Rn(t,e)}}function cv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rn(t,e)}else{if(Cn(t,i))return;Em.set(i),n.uniformMatrix2fv(this.addr,!1,Em),Rn(t,i)}}function hv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rn(t,e)}else{if(Cn(t,i))return;wm.set(i),n.uniformMatrix3fv(this.addr,!1,wm),Rn(t,i)}}function uv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rn(t,e)}else{if(Cn(t,i))return;Tm.set(i),n.uniformMatrix4fv(this.addr,!1,Tm),Rn(t,i)}}function fv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2iv(this.addr,e),Rn(t,e)}}function pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;n.uniform3iv(this.addr,e),Rn(t,e)}}function mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4iv(this.addr,e),Rn(t,e)}}function gv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2uiv(this.addr,e),Rn(t,e)}}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;n.uniform3uiv(this.addr,e),Rn(t,e)}}function yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4uiv(this.addr,e),Rn(t,e)}}function vv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Mm.compareFunction=hd,s=Mm):s=zm,t.setTexture2D(e||s,r)}function Mv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Vm,r)}function Sv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Gm,r)}function bv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||km,r)}function Tv(n){switch(n){case 5126:return sv;case 35664:return ov;case 35665:return av;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return fv;case 35667:case 35671:return dv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return xv;case 36295:return _v;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return bv}}function wv(n,e){n.uniform1fv(this.addr,e)}function Ev(n,e){let t=Ea(e,this.size,2);n.uniform2fv(this.addr,t)}function Av(n,e){let t=Ea(e,this.size,3);n.uniform3fv(this.addr,t)}function Cv(n,e){let t=Ea(e,this.size,4);n.uniform4fv(this.addr,t)}function Rv(n,e){let t=Ea(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Iv(n,e){let t=Ea(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Pv(n,e){let t=Ea(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Lv(n,e){n.uniform1iv(this.addr,e)}function Dv(n,e){n.uniform2iv(this.addr,e)}function Uv(n,e){n.uniform3iv(this.addr,e)}function Nv(n,e){n.uniform4iv(this.addr,e)}function Fv(n,e){n.uniform1uiv(this.addr,e)}function Bv(n,e){n.uniform2uiv(this.addr,e)}function Ov(n,e){n.uniform3uiv(this.addr,e)}function zv(n,e){n.uniform4uiv(this.addr,e)}function kv(n,e,t){let i=this.cache,r=e.length,s=Cu(t,r);Cn(i,s)||(n.uniform1iv(this.addr,s),Rn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||zm,s[o])}function Vv(n,e,t){let i=this.cache,r=e.length,s=Cu(t,r);Cn(i,s)||(n.uniform1iv(this.addr,s),Rn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Vm,s[o])}function Gv(n,e,t){let i=this.cache,r=e.length,s=Cu(t,r);Cn(i,s)||(n.uniform1iv(this.addr,s),Rn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Gm,s[o])}function Hv(n,e,t){let i=this.cache,r=e.length,s=Cu(t,r);Cn(i,s)||(n.uniform1iv(this.addr,s),Rn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||km,s[o])}function Wv(n){switch(n){case 5126:return wv;case 35664:return Ev;case 35665:return Av;case 35666:return Cv;case 35674:return Rv;case 35675:return Iv;case 35676:return Pv;case 5124:case 35670:return Lv;case 35667:case 35671:return Dv;case 35668:case 35672:return Uv;case 35669:case 35673:return Nv;case 5125:return Fv;case 36294:return Bv;case 36295:return Ov;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Hv}}var wd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Tv(t.type)}},Ed=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wv(t.type)}},Ad=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Td=/(\w+)(\])?(\[|\.)?/g;function Am(n,e){n.seq.push(e),n.map[e.id]=e}function Xv(n,e,t){let i=n.name,r=i.length;for(Td.lastIndex=0;;){let s=Td.exec(i),o=Td.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Am(t,l===void 0?new wd(a,n,e):new Ed(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Ad(a),Am(t,u)),t=u}}}var wa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Xv(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Cm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var qv=37297,Yv=0;function Zv(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Rm=new xt;function Jv(n){Pt._getMatrix(Rm,Pt.workingColorSpace,n);let e=`mat3( ${Rm.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(n)){case cl:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Im(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Zv(n.getShaderSource(e),a)}else return s}function Kv(n,e){let t=Jv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jv(n,e){let t;switch(e){case V0:t="Linear";break;case G0:t="Reinhard";break;case H0:t="Cineon";break;case W0:t="ACESFilmic";break;case q0:t="AgX";break;case Y0:t="Neutral";break;case X0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wu=new L;function $v(){Pt.getLuminanceCoefficients(wu);let n=wu.x.toFixed(4),e=wu.y.toFixed(4),t=wu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wl).join(`
`)}function e2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function t2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Wl(n){return n!==""}function Pm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var n2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cd(n){return n.replace(n2,r2)}var i2=new Map;function r2(n,e){let t=yt[e];if(t===void 0){let i=i2.get(e);if(i!==void 0)t=yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Cd(t)}var s2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dm(n){return n.replace(s2,o2)}function o2(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Um(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function a2(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===jf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Lh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===br&&(e="SHADOWMAP_TYPE_VSM"),e}function l2(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $s:case Qs:e="ENVMAP_TYPE_CUBE";break;case Ol:e="ENVMAP_TYPE_CUBE_UV";break}return e}function c2(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Qs&&(e="ENVMAP_MODE_REFRACTION"),e}function h2(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ed:e="ENVMAP_BLENDING_MULTIPLY";break;case z0:e="ENVMAP_BLENDING_MIX";break;case k0:e="ENVMAP_BLENDING_ADD";break}return e}function u2(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function f2(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=a2(t),l=l2(t),h=c2(t),u=h2(t),d=u2(t),f=Qv(t),m=e2(s),x=r.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Wl).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Wl).join(`
`),p.length>0&&(p+=`
`)):(g=[Um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wl).join(`
`),p=[Um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zr?"#define TONE_MAPPING":"",t.toneMapping!==Zr?yt.tonemapping_pars_fragment:"",t.toneMapping!==Zr?jv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,Kv("linearToOutputTexel",t.outputColorSpace),$v(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wl).join(`
`)),o=Cd(o),o=Pm(o,t),o=Lm(o,t),a=Cd(a),a=Pm(a,t),a=Lm(a,t),o=Dm(o),a=Dm(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=b+g+o,y=b+p+a,C=Cm(r,r.VERTEX_SHADER,M),A=Cm(r,r.FRAGMENT_SHADER,y);r.attachShader(x,C),r.attachShader(x,A),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(D){if(n.debug.checkShaderErrors){let k=r.getProgramInfoLog(x)||"",Y=r.getShaderInfoLog(C)||"",J=r.getShaderInfoLog(A)||"",$=k.trim(),K=Y.trim(),ie=J.trim(),H=!0,fe=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,C,A);else{let Ee=Im(r,C,"vertex"),Ue=Im(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+$+`
`+Ee+`
`+Ue)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(K===""||ie==="")&&(fe=!1);fe&&(D.diagnostics={runnable:H,programLog:$,vertexShader:{log:K,prefix:g},fragmentShader:{log:ie,prefix:p}})}r.deleteShader(C),r.deleteShader(A),P=new wa(r,x),v=t2(r,x)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(x,qv)),T},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=A,this}var d2=0,Rd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Id(e),t.set(e,i)),i}},Id=class{constructor(e){this.id=d2++,this.code=e,this.usedTimes=0}};function p2(n,e,t,i,r,s,o){let a=new Qo,c=new Rd,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,T,D,k,Y){let J=k.fog,$=Y.geometry,K=v.isMeshStandardMaterial?k.environment:null,ie=(v.isMeshStandardMaterial?t:e).get(v.envMap||K),H=ie&&ie.mapping===Ol?ie.image.height:null,fe=m[v.type];v.precision!==null&&(f=r.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let Ee=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ue=Ee!==void 0?Ee.length:0,nt=0;$.morphAttributes.position!==void 0&&(nt=1),$.morphAttributes.normal!==void 0&&(nt=2),$.morphAttributes.color!==void 0&&(nt=3);let Ge,vt,mt,ee;if(fe){let Dt=Tr[fe];Ge=Dt.vertexShader,vt=Dt.fragmentShader}else Ge=v.vertexShader,vt=v.fragmentShader,c.update(v),mt=c.getVertexShaderID(v),ee=c.getFragmentShaderID(v);let ce=n.getRenderTarget(),Le=n.state.buffers.depth.getReversed(),We=Y.isInstancedMesh===!0,Ie=Y.isBatchedMesh===!0,Qe=!!v.map,gt=!!v.matcap,U=!!ie,le=!!v.aoMap,te=!!v.lightMap,re=!!v.bumpMap,ne=!!v.normalMap,ye=!!v.displacementMap,ue=!!v.emissiveMap,de=!!v.metalnessMap,ot=!!v.roughnessMap,O=v.anisotropy>0,S=v.clearcoat>0,_=v.dispersion>0,I=v.iridescence>0,F=v.sheen>0,W=v.transmission>0,V=O&&!!v.anisotropyMap,he=S&&!!v.clearcoatMap,Q=S&&!!v.clearcoatNormalMap,Me=S&&!!v.clearcoatRoughnessMap,Se=I&&!!v.iridescenceMap,ae=I&&!!v.iridescenceThicknessMap,j=F&&!!v.sheenColorMap,Xe=F&&!!v.sheenRoughnessMap,ke=!!v.specularMap,ve=!!v.specularColorMap,Be=!!v.specularIntensityMap,N=W&&!!v.transmissionMap,ge=W&&!!v.thicknessMap,be=!!v.gradientMap,Ne=!!v.alphaMap,xe=v.alphaTest>0,se=!!v.alphaHash,He=!!v.extensions,pt=Zr;v.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(pt=n.toneMapping);let Ot={shaderID:fe,shaderType:v.type,shaderName:v.name,vertexShader:Ge,fragmentShader:vt,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:ee,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Ie,batchingColor:Ie&&Y._colorsTexture!==null,instancing:We,instancingColor:We&&Y.instanceColor!==null,instancingMorph:We&&Y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Gs,alphaToCoverage:!!v.alphaToCoverage,map:Qe,matcap:gt,envMap:U,envMapMode:U&&ie.mapping,envMapCubeUVHeight:H,aoMap:le,lightMap:te,bumpMap:re,normalMap:ne,displacementMap:d&&ye,emissiveMap:ue,normalMapObjectSpace:ne&&v.normalMapType===j0,normalMapTangentSpace:ne&&v.normalMapType===cd,metalnessMap:de,roughnessMap:ot,anisotropy:O,anisotropyMap:V,clearcoat:S,clearcoatMap:he,clearcoatNormalMap:Q,clearcoatRoughnessMap:Me,dispersion:_,iridescence:I,iridescenceMap:Se,iridescenceThicknessMap:ae,sheen:F,sheenColorMap:j,sheenRoughnessMap:Xe,specularMap:ke,specularColorMap:ve,specularIntensityMap:Be,transmission:W,transmissionMap:N,thicknessMap:ge,gradientMap:be,opaque:v.transparent===!1&&v.blending===ks&&v.alphaToCoverage===!1,alphaMap:Ne,alphaTest:xe,alphaHash:se,combine:v.combine,mapUv:Qe&&x(v.map.channel),aoMapUv:le&&x(v.aoMap.channel),lightMapUv:te&&x(v.lightMap.channel),bumpMapUv:re&&x(v.bumpMap.channel),normalMapUv:ne&&x(v.normalMap.channel),displacementMapUv:ye&&x(v.displacementMap.channel),emissiveMapUv:ue&&x(v.emissiveMap.channel),metalnessMapUv:de&&x(v.metalnessMap.channel),roughnessMapUv:ot&&x(v.roughnessMap.channel),anisotropyMapUv:V&&x(v.anisotropyMap.channel),clearcoatMapUv:he&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Q&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:j&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&x(v.sheenRoughnessMap.channel),specularMapUv:ke&&x(v.specularMap.channel),specularColorMapUv:ve&&x(v.specularColorMap.channel),specularIntensityMapUv:Be&&x(v.specularIntensityMap.channel),transmissionMapUv:N&&x(v.transmissionMap.channel),thicknessMapUv:ge&&x(v.thicknessMap.channel),alphaMapUv:Ne&&x(v.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(ne||O),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!$.attributes.uv&&(Qe||Ne),fog:!!J,useFog:v.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Le,skinning:Y.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:nt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:pt,decodeVideoTexture:Qe&&v.map.isVideoTexture===!0&&Pt.getTransfer(v.map.colorSpace)===Vt,decodeVideoTextureEmissive:ue&&v.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(v.emissiveMap.colorSpace)===Vt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===$n,flipSided:v.side===Vn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:He&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&v.extensions.multiDraw===!0||Ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function p(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)T.push(D),T.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(b(T,v),M(T,v),T.push(n.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function b(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function M(v,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){let T=m[v.type],D;if(T){let k=Tr[T];D=lm.clone(k.uniforms)}else D=v.uniforms;return D}function C(v,T){let D;for(let k=0,Y=h.length;k<Y;k++){let J=h[k];if(J.cacheKey===T){D=J,++D.usedTimes;break}}return D===void 0&&(D=new f2(n,T,v,s),h.push(D)),D}function A(v){if(--v.usedTimes===0){let T=h.indexOf(v);h[T]=h[h.length-1],h.pop(),v.destroy()}}function R(v){c.remove(v)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:C,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:P}}function m2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function g2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Nm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Fm(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,d,f,m,x,g){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function c(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||g2),i.length>1&&i.sort(d||Nm),r.length>1&&r.sort(d||Nm)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function x2(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Fm,n.set(i,[o])):r>=s.length?(o=new Fm,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function _2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new ct};break;case"SpotLight":t={position:new L,direction:new L,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function y2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var v2=0;function M2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function S2(n){let e=new _2,t=y2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let r=new L,s=new Rt,o=new Rt;function a(l){let h=0,u=0,d=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,b=0,M=0,y=0,C=0,A=0,R=0;l.sort(M2);for(let v=0,T=l.length;v<T;v++){let D=l[v],k=D.color,Y=D.intensity,J=D.distance,$=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=k.r*Y,u+=k.g*Y,d+=k.b*Y;else if(D.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(D.sh.coefficients[K],Y);R++}else if(D.isDirectionalLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ie=D.shadow,H=t.get(D);H.shadowIntensity=ie.intensity,H.shadowBias=ie.bias,H.shadowNormalBias=ie.normalBias,H.shadowRadius=ie.radius,H.shadowMapSize=ie.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=$,i.directionalShadowMatrix[f]=D.shadow.matrix,b++}i.directional[f]=K,f++}else if(D.isSpotLight){let K=e.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(k).multiplyScalar(Y),K.distance=J,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,i.spot[x]=K;let ie=D.shadow;if(D.map&&(i.spotLightMap[C]=D.map,C++,ie.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[x]=ie.matrix,D.castShadow){let H=t.get(D);H.shadowIntensity=ie.intensity,H.shadowBias=ie.bias,H.shadowNormalBias=ie.normalBias,H.shadowRadius=ie.radius,H.shadowMapSize=ie.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=$,y++}x++}else if(D.isRectAreaLight){let K=e.get(D);K.color.copy(k).multiplyScalar(Y),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),i.rectArea[g]=K,g++}else if(D.isPointLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){let ie=D.shadow,H=t.get(D);H.shadowIntensity=ie.intensity,H.shadowBias=ie.bias,H.shadowNormalBias=ie.normalBias,H.shadowRadius=ie.radius,H.shadowMapSize=ie.mapSize,H.shadowCameraNear=ie.camera.near,H.shadowCameraFar=ie.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=$,i.pointShadowMatrix[m]=D.shadow.matrix,M++}i.point[m]=K,m++}else if(D.isHemisphereLight){let K=e.get(D);K.skyColor.copy(D.color).multiplyScalar(Y),K.groundColor.copy(D.groundColor).multiplyScalar(Y),i.hemi[p]=K,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==M||P.numSpotShadows!==y||P.numSpotMaps!==C||P.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+C-A,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,P.directionalLength=f,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=M,P.numSpotShadows=y,P.numSpotMaps=C,P.numLightProbes=R,i.version=v2++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let M=l[p];if(M.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),u++}else if(M.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function Bm(n){let e=new S2(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function b2(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Bm(n),e.set(r,[a])):s>=o.length?(a=new Bm(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var T2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w2=`uniform sampler2D shadow_pass;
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
}`;function E2(n,e,t){let i=new ia,r=new pe,s=new pe,o=new kt,a=new yh({depthPacking:K0}),c=new vh,l={},h=t.maxTextureSize,u={[rr]:Vn,[Vn]:rr,[$n]:$n},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:T2,fragmentShader:w2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ft;m.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new An(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jf;let p=this.type;this.render=function(A,R,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let v=n.getRenderTarget(),T=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Yr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let Y=p!==br&&this.type===br,J=p===br&&this.type!==br;for(let $=0,K=A.length;$<K;$++){let ie=A[$],H=ie.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let fe=H.getFrameExtents();if(r.multiply(fe),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/fe.x),r.x=s.x*fe.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/fe.y),r.y=s.y*fe.y,H.mapSize.y=s.y)),H.map===null||Y===!0||J===!0){let Ue=this.type!==br?{minFilter:ui,magFilter:ui}:{};H.map!==null&&H.map.dispose(),H.map=new ki(r.x,r.y,Ue),H.map.texture.name=ie.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let Ee=H.getViewportCount();for(let Ue=0;Ue<Ee;Ue++){let nt=H.getViewport(Ue);o.set(s.x*nt.x,s.y*nt.y,s.x*nt.z,s.y*nt.w),k.viewport(o),H.updateMatrices(ie,Ue),i=H.getFrustum(),y(R,P,H.camera,ie,this.type)}H.isPointLightShadow!==!0&&this.type===br&&b(H,P),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(v,T,D)};function b(A,R){let P=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ki(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,P,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,P,f,x,null)}function M(A,R,P,v){let T=null,D=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)T=D;else if(T=P.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let k=T.uuid,Y=R.uuid,J=l[k];J===void 0&&(J={},l[k]=J);let $=J[Y];$===void 0&&($=T.clone(),J[Y]=$,R.addEventListener("dispose",C)),T=$}if(T.visible=R.visible,T.wireframe=R.wireframe,v===br?T.side=R.shadowSide!==null?R.shadowSide:R.side:T.side=R.shadowSide!==null?R.shadowSide:u[R.side],T.alphaMap=R.alphaMap,T.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,T.map=R.map,T.clipShadows=R.clipShadows,T.clippingPlanes=R.clippingPlanes,T.clipIntersection=R.clipIntersection,T.displacementMap=R.displacementMap,T.displacementScale=R.displacementScale,T.displacementBias=R.displacementBias,T.wireframeLinewidth=R.wireframeLinewidth,T.linewidth=R.linewidth,P.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let k=n.properties.get(T);k.light=P}return T}function y(A,R,P,v,T){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&T===br)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let Y=e.update(A),J=A.material;if(Array.isArray(J)){let $=Y.groups;for(let K=0,ie=$.length;K<ie;K++){let H=$[K],fe=J[H.materialIndex];if(fe&&fe.visible){let Ee=M(A,fe,v,T);A.onBeforeShadow(n,A,R,P,Y,Ee,H),n.renderBufferDirect(P,null,Y,Ee,A,H),A.onAfterShadow(n,A,R,P,Y,Ee,H)}}}else if(J.visible){let $=M(A,J,v,T);A.onBeforeShadow(n,A,R,P,Y,$,null),n.renderBufferDirect(P,null,Y,$,A,null),A.onAfterShadow(n,A,R,P,Y,$,null)}}let k=A.children;for(let Y=0,J=k.length;Y<J;Y++)y(k[Y],R,P,v,T)}function C(A){A.target.removeEventListener("dispose",C);for(let P in l){let v=l[P],T=A.target.uuid;T in v&&(v[T].dispose(),delete v[T])}}}var A2={[Dh]:Uh,[Nh]:Oh,[Fh]:zh,[Vs]:Bh,[Uh]:Dh,[Oh]:Nh,[zh]:Fh,[Bh]:Vs};function C2(n,e){function t(){let N=!1,ge=new kt,be=null,Ne=new kt(0,0,0,0);return{setMask:function(xe){be!==xe&&!N&&(n.colorMask(xe,xe,xe,xe),be=xe)},setLocked:function(xe){N=xe},setClear:function(xe,se,He,pt,Ot){Ot===!0&&(xe*=pt,se*=pt,He*=pt),ge.set(xe,se,He,pt),Ne.equals(ge)===!1&&(n.clearColor(xe,se,He,pt),Ne.copy(ge))},reset:function(){N=!1,be=null,Ne.set(-1,0,0,0)}}}function i(){let N=!1,ge=!1,be=null,Ne=null,xe=null;return{setReversed:function(se){if(ge!==se){let He=e.get("EXT_clip_control");se?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ge=se;let pt=xe;xe=null,this.setClear(pt)}},getReversed:function(){return ge},setTest:function(se){se?ce(n.DEPTH_TEST):Le(n.DEPTH_TEST)},setMask:function(se){be!==se&&!N&&(n.depthMask(se),be=se)},setFunc:function(se){if(ge&&(se=A2[se]),Ne!==se){switch(se){case Dh:n.depthFunc(n.NEVER);break;case Uh:n.depthFunc(n.ALWAYS);break;case Nh:n.depthFunc(n.LESS);break;case Vs:n.depthFunc(n.LEQUAL);break;case Fh:n.depthFunc(n.EQUAL);break;case Bh:n.depthFunc(n.GEQUAL);break;case Oh:n.depthFunc(n.GREATER);break;case zh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=se}},setLocked:function(se){N=se},setClear:function(se){xe!==se&&(ge&&(se=1-se),n.clearDepth(se),xe=se)},reset:function(){N=!1,be=null,Ne=null,xe=null,ge=!1}}}function r(){let N=!1,ge=null,be=null,Ne=null,xe=null,se=null,He=null,pt=null,Ot=null;return{setTest:function(Dt){N||(Dt?ce(n.STENCIL_TEST):Le(n.STENCIL_TEST))},setMask:function(Dt){ge!==Dt&&!N&&(n.stencilMask(Dt),ge=Dt)},setFunc:function(Dt,$i,Li){(be!==Dt||Ne!==$i||xe!==Li)&&(n.stencilFunc(Dt,$i,Li),be=Dt,Ne=$i,xe=Li)},setOp:function(Dt,$i,Li){(se!==Dt||He!==$i||pt!==Li)&&(n.stencilOp(Dt,$i,Li),se=Dt,He=$i,pt=Li)},setLocked:function(Dt){N=Dt},setClear:function(Dt){Ot!==Dt&&(n.clearStencil(Dt),Ot=Dt)},reset:function(){N=!1,ge=null,be=null,Ne=null,xe=null,se=null,He=null,pt=null,Ot=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,M=null,y=null,C=null,A=null,R=new ct(0,0,0),P=0,v=!1,T=null,D=null,k=null,Y=null,J=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ie=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(H)[1]),K=ie>=1):H.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),K=ie>=2);let fe=null,Ee={},Ue=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),Ge=new kt().fromArray(Ue),vt=new kt().fromArray(nt);function mt(N,ge,be,Ne){let xe=new Uint8Array(4),se=n.createTexture();n.bindTexture(N,se),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<be;He++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(ge+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return se}let ee={};ee[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(n.DEPTH_TEST),o.setFunc(Vs),re(!1),ne(Kf),ce(n.CULL_FACE),le(Yr);function ce(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Le(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function We(N,ge){return u[N]!==ge?(n.bindFramebuffer(N,ge),u[N]=ge,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ge),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function Ie(N,ge){let be=f,Ne=!1;if(N){be=d.get(ge),be===void 0&&(be=[],d.set(ge,be));let xe=N.textures;if(be.length!==xe.length||be[0]!==n.COLOR_ATTACHMENT0){for(let se=0,He=xe.length;se<He;se++)be[se]=n.COLOR_ATTACHMENT0+se;be.length=xe.length,Ne=!0}}else be[0]!==n.BACK&&(be[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(be)}function Qe(N){return m!==N?(n.useProgram(N),m=N,!0):!1}let gt={[hs]:n.FUNC_ADD,[S0]:n.FUNC_SUBTRACT,[b0]:n.FUNC_REVERSE_SUBTRACT};gt[T0]=n.MIN,gt[w0]=n.MAX;let U={[E0]:n.ZERO,[A0]:n.ONE,[C0]:n.SRC_COLOR,[th]:n.SRC_ALPHA,[U0]:n.SRC_ALPHA_SATURATE,[L0]:n.DST_COLOR,[I0]:n.DST_ALPHA,[R0]:n.ONE_MINUS_SRC_COLOR,[nh]:n.ONE_MINUS_SRC_ALPHA,[D0]:n.ONE_MINUS_DST_COLOR,[P0]:n.ONE_MINUS_DST_ALPHA,[N0]:n.CONSTANT_COLOR,[F0]:n.ONE_MINUS_CONSTANT_COLOR,[B0]:n.CONSTANT_ALPHA,[O0]:n.ONE_MINUS_CONSTANT_ALPHA};function le(N,ge,be,Ne,xe,se,He,pt,Ot,Dt){if(N===Yr){x===!0&&(Le(n.BLEND),x=!1);return}if(x===!1&&(ce(n.BLEND),x=!0),N!==M0){if(N!==g||Dt!==v){if((p!==hs||y!==hs)&&(n.blendEquation(n.FUNC_ADD),p=hs,y=hs),Dt)switch(N){case ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lr:n.blendFunc(n.ONE,n.ONE);break;case $f:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $f:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,M=null,C=null,A=null,R.set(0,0,0),P=0,g=N,v=Dt}return}xe=xe||ge,se=se||be,He=He||Ne,(ge!==p||xe!==y)&&(n.blendEquationSeparate(gt[ge],gt[xe]),p=ge,y=xe),(be!==b||Ne!==M||se!==C||He!==A)&&(n.blendFuncSeparate(U[be],U[Ne],U[se],U[He]),b=be,M=Ne,C=se,A=He),(pt.equals(R)===!1||Ot!==P)&&(n.blendColor(pt.r,pt.g,pt.b,Ot),R.copy(pt),P=Ot),g=N,v=!1}function te(N,ge){N.side===$n?Le(n.CULL_FACE):ce(n.CULL_FACE);let be=N.side===Vn;ge&&(be=!be),re(be),N.blending===ks&&N.transparent===!1?le(Yr):le(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let Ne=N.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ue(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):Le(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(N){T!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),T=N)}function ne(N){N!==y0?(ce(n.CULL_FACE),N!==D&&(N===Kf?n.cullFace(n.BACK):N===v0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Le(n.CULL_FACE),D=N}function ye(N){N!==k&&(K&&n.lineWidth(N),k=N)}function ue(N,ge,be){N?(ce(n.POLYGON_OFFSET_FILL),(Y!==ge||J!==be)&&(n.polygonOffset(ge,be),Y=ge,J=be)):Le(n.POLYGON_OFFSET_FILL)}function de(N){N?ce(n.SCISSOR_TEST):Le(n.SCISSOR_TEST)}function ot(N){N===void 0&&(N=n.TEXTURE0+$-1),fe!==N&&(n.activeTexture(N),fe=N)}function O(N,ge,be){be===void 0&&(fe===null?be=n.TEXTURE0+$-1:be=fe);let Ne=Ee[be];Ne===void 0&&(Ne={type:void 0,texture:void 0},Ee[be]=Ne),(Ne.type!==N||Ne.texture!==ge)&&(fe!==be&&(n.activeTexture(be),fe=be),n.bindTexture(N,ge||ee[N]),Ne.type=N,Ne.texture=ge)}function S(){let N=Ee[fe];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function I(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function F(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function W(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function he(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Me(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Se(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(N){Ge.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Ge.copy(N))}function Xe(N){vt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),vt.copy(N))}function ke(N,ge){let be=l.get(ge);be===void 0&&(be=new WeakMap,l.set(ge,be));let Ne=be.get(N);Ne===void 0&&(Ne=n.getUniformBlockIndex(ge,N.name),be.set(N,Ne))}function ve(N,ge){let Ne=l.get(ge).get(N);c.get(ge)!==Ne&&(n.uniformBlockBinding(ge,Ne,N.__bindingPointIndex),c.set(ge,Ne))}function Be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},fe=null,Ee={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,M=null,y=null,C=null,A=null,R=new ct(0,0,0),P=0,v=!1,T=null,D=null,k=null,Y=null,J=null,Ge.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ce,disable:Le,bindFramebuffer:We,drawBuffers:Ie,useProgram:Qe,setBlending:le,setMaterial:te,setFlipSided:re,setCullFace:ne,setLineWidth:ye,setPolygonOffset:ue,setScissorTest:de,activeTexture:ot,bindTexture:O,unbindTexture:S,compressedTexImage2D:_,compressedTexImage3D:I,texImage2D:Se,texImage3D:ae,updateUBOMapping:ke,uniformBlockBinding:ve,texStorage2D:Q,texStorage3D:Me,texSubImage2D:F,texSubImage3D:W,compressedTexSubImage2D:V,compressedTexSubImage3D:he,scissor:j,viewport:Xe,reset:Be}}function R2(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,_){return f?new OffscreenCanvas(S,_):Ko("canvas")}function x(S,_,I){let F=1,W=O(S);if((W.width>I||W.height>I)&&(F=I/Math.max(W.width,W.height)),F<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let V=Math.floor(F*W.width),he=Math.floor(F*W.height);u===void 0&&(u=m(V,he));let Q=_?m(V,he):u;return Q.width=V,Q.height=he,Q.getContext("2d").drawImage(S,0,0,V,he),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+V+"x"+he+")."),Q}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),S;return S}function g(S){return S.generateMipmaps}function p(S){n.generateMipmap(S)}function b(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(S,_,I,F,W=!1){if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let V=_;if(_===n.RED&&(I===n.FLOAT&&(V=n.R32F),I===n.HALF_FLOAT&&(V=n.R16F),I===n.UNSIGNED_BYTE&&(V=n.R8)),_===n.RED_INTEGER&&(I===n.UNSIGNED_BYTE&&(V=n.R8UI),I===n.UNSIGNED_SHORT&&(V=n.R16UI),I===n.UNSIGNED_INT&&(V=n.R32UI),I===n.BYTE&&(V=n.R8I),I===n.SHORT&&(V=n.R16I),I===n.INT&&(V=n.R32I)),_===n.RG&&(I===n.FLOAT&&(V=n.RG32F),I===n.HALF_FLOAT&&(V=n.RG16F),I===n.UNSIGNED_BYTE&&(V=n.RG8)),_===n.RG_INTEGER&&(I===n.UNSIGNED_BYTE&&(V=n.RG8UI),I===n.UNSIGNED_SHORT&&(V=n.RG16UI),I===n.UNSIGNED_INT&&(V=n.RG32UI),I===n.BYTE&&(V=n.RG8I),I===n.SHORT&&(V=n.RG16I),I===n.INT&&(V=n.RG32I)),_===n.RGB_INTEGER&&(I===n.UNSIGNED_BYTE&&(V=n.RGB8UI),I===n.UNSIGNED_SHORT&&(V=n.RGB16UI),I===n.UNSIGNED_INT&&(V=n.RGB32UI),I===n.BYTE&&(V=n.RGB8I),I===n.SHORT&&(V=n.RGB16I),I===n.INT&&(V=n.RGB32I)),_===n.RGBA_INTEGER&&(I===n.UNSIGNED_BYTE&&(V=n.RGBA8UI),I===n.UNSIGNED_SHORT&&(V=n.RGBA16UI),I===n.UNSIGNED_INT&&(V=n.RGBA32UI),I===n.BYTE&&(V=n.RGBA8I),I===n.SHORT&&(V=n.RGBA16I),I===n.INT&&(V=n.RGBA32I)),_===n.RGB&&(I===n.UNSIGNED_INT_5_9_9_9_REV&&(V=n.RGB9_E5),I===n.UNSIGNED_INT_10F_11F_11F_REV&&(V=n.R11F_G11F_B10F)),_===n.RGBA){let he=W?cl:Pt.getTransfer(F);I===n.FLOAT&&(V=n.RGBA32F),I===n.HALF_FLOAT&&(V=n.RGBA16F),I===n.UNSIGNED_BYTE&&(V=he===Vt?n.SRGB8_ALPHA8:n.RGBA8),I===n.UNSIGNED_SHORT_4_4_4_4&&(V=n.RGBA4),I===n.UNSIGNED_SHORT_5_5_5_1&&(V=n.RGB5_A1)}return(V===n.R16F||V===n.R32F||V===n.RG16F||V===n.RG32F||V===n.RGBA16F||V===n.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function y(S,_){let I;return S?_===null||_===gs||_===va?I=n.DEPTH24_STENCIL8:_===cr?I=n.DEPTH32F_STENCIL8:_===ya&&(I=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===gs||_===va?I=n.DEPTH_COMPONENT24:_===cr?I=n.DEPTH_COMPONENT32F:_===ya&&(I=n.DEPTH_COMPONENT16),I}function C(S,_){return g(S)===!0||S.isFramebufferTexture&&S.minFilter!==ui&&S.minFilter!==sr?Math.log2(Math.max(_.width,_.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?_.mipmaps.length:1}function A(S){let _=S.target;_.removeEventListener("dispose",A),P(_),_.isVideoTexture&&h.delete(_)}function R(S){let _=S.target;_.removeEventListener("dispose",R),T(_)}function P(S){let _=i.get(S);if(_.__webglInit===void 0)return;let I=S.source,F=d.get(I);if(F){let W=F[_.__cacheKey];W.usedTimes--,W.usedTimes===0&&v(S),Object.keys(F).length===0&&d.delete(I)}i.remove(S)}function v(S){let _=i.get(S);n.deleteTexture(_.__webglTexture);let I=S.source,F=d.get(I);delete F[_.__cacheKey],o.memory.textures--}function T(S){let _=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(_.__webglFramebuffer[F]))for(let W=0;W<_.__webglFramebuffer[F].length;W++)n.deleteFramebuffer(_.__webglFramebuffer[F][W]);else n.deleteFramebuffer(_.__webglFramebuffer[F]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[F])}else{if(Array.isArray(_.__webglFramebuffer))for(let F=0;F<_.__webglFramebuffer.length;F++)n.deleteFramebuffer(_.__webglFramebuffer[F]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let F=0;F<_.__webglColorRenderbuffer.length;F++)_.__webglColorRenderbuffer[F]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[F]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let I=S.textures;for(let F=0,W=I.length;F<W;F++){let V=i.get(I[F]);V.__webglTexture&&(n.deleteTexture(V.__webglTexture),o.memory.textures--),i.remove(I[F])}i.remove(S)}let D=0;function k(){D=0}function Y(){let S=D;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),D+=1,S}function J(S){let _=[];return _.push(S.wrapS),_.push(S.wrapT),_.push(S.wrapR||0),_.push(S.magFilter),_.push(S.minFilter),_.push(S.anisotropy),_.push(S.internalFormat),_.push(S.format),_.push(S.type),_.push(S.generateMipmaps),_.push(S.premultiplyAlpha),_.push(S.flipY),_.push(S.unpackAlignment),_.push(S.colorSpace),_.join()}function $(S,_){let I=i.get(S);if(S.isVideoTexture&&de(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&I.__version!==S.version){let F=S.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(I,S,_);return}}else S.isExternalTexture&&(I.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,I.__webglTexture,n.TEXTURE0+_)}function K(S,_){let I=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&I.__version!==S.version){ee(I,S,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,I.__webglTexture,n.TEXTURE0+_)}function ie(S,_){let I=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&I.__version!==S.version){ee(I,S,_);return}t.bindTexture(n.TEXTURE_3D,I.__webglTexture,n.TEXTURE0+_)}function H(S,_){let I=i.get(S);if(S.version>0&&I.__version!==S.version){ce(I,S,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+_)}let fe={[us]:n.REPEAT,[cs]:n.CLAMP_TO_EDGE,[ih]:n.MIRRORED_REPEAT},Ee={[ui]:n.NEAREST,[Z0]:n.NEAREST_MIPMAP_NEAREST,[zl]:n.NEAREST_MIPMAP_LINEAR,[sr]:n.LINEAR,[Vh]:n.LINEAR_MIPMAP_NEAREST,[ms]:n.LINEAR_MIPMAP_LINEAR},Ue={[$0]:n.NEVER,[rm]:n.ALWAYS,[Q0]:n.LESS,[hd]:n.LEQUAL,[em]:n.EQUAL,[im]:n.GEQUAL,[tm]:n.GREATER,[nm]:n.NOTEQUAL};function nt(S,_){if(_.type===cr&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===sr||_.magFilter===Vh||_.magFilter===zl||_.magFilter===ms||_.minFilter===sr||_.minFilter===Vh||_.minFilter===zl||_.minFilter===ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,fe[_.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,fe[_.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,fe[_.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,Ee[_.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,Ee[_.minFilter]),_.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,Ue[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ui||_.minFilter!==zl&&_.minFilter!==ms||_.type===cr&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let I=e.get("EXT_texture_filter_anisotropic");n.texParameterf(S,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Ge(S,_){let I=!1;S.__webglInit===void 0&&(S.__webglInit=!0,_.addEventListener("dispose",A));let F=_.source,W=d.get(F);W===void 0&&(W={},d.set(F,W));let V=J(_);if(V!==S.__cacheKey){W[V]===void 0&&(W[V]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,I=!0),W[V].usedTimes++;let he=W[S.__cacheKey];he!==void 0&&(W[S.__cacheKey].usedTimes--,he.usedTimes===0&&v(_)),S.__cacheKey=V,S.__webglTexture=W[V].texture}return I}function vt(S,_,I){return Math.floor(Math.floor(S/I)/_)}function mt(S,_,I,F){let V=S.updateRanges;if(V.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,I,F,_.data);else{V.sort((ae,j)=>ae.start-j.start);let he=0;for(let ae=1;ae<V.length;ae++){let j=V[he],Xe=V[ae],ke=j.start+j.count,ve=vt(Xe.start,_.width,4),Be=vt(j.start,_.width,4);Xe.start<=ke+1&&ve===Be&&vt(Xe.start+Xe.count-1,_.width,4)===ve?j.count=Math.max(j.count,Xe.start+Xe.count-j.start):(++he,V[he]=Xe)}V.length=he+1;let Q=n.getParameter(n.UNPACK_ROW_LENGTH),Me=n.getParameter(n.UNPACK_SKIP_PIXELS),Se=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let ae=0,j=V.length;ae<j;ae++){let Xe=V[ae],ke=Math.floor(Xe.start/4),ve=Math.ceil(Xe.count/4),Be=ke%_.width,N=Math.floor(ke/_.width),ge=ve,be=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Be),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,Be,N,ge,be,I,F,_.data)}S.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Q),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),n.pixelStorei(n.UNPACK_SKIP_ROWS,Se)}}function ee(S,_,I){let F=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(F=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(F=n.TEXTURE_3D);let W=Ge(S,_),V=_.source;t.bindTexture(F,S.__webglTexture,n.TEXTURE0+I);let he=i.get(V);if(V.version!==he.__version||W===!0){t.activeTexture(n.TEXTURE0+I);let Q=Pt.getPrimaries(Pt.workingColorSpace),Me=_.colorSpace===hr?null:Pt.getPrimaries(_.colorSpace),Se=_.colorSpace===hr||Q===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let ae=x(_.image,!1,r.maxTextureSize);ae=ot(_,ae);let j=s.convert(_.format,_.colorSpace),Xe=s.convert(_.type),ke=M(_.internalFormat,j,Xe,_.colorSpace,_.isVideoTexture);nt(F,_);let ve,Be=_.mipmaps,N=_.isVideoTexture!==!0,ge=he.__version===void 0||W===!0,be=V.dataReady,Ne=C(_,ae);if(_.isDepthTexture)ke=y(_.format===Ma,_.type),ge&&(N?t.texStorage2D(n.TEXTURE_2D,1,ke,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,ke,ae.width,ae.height,0,j,Xe,null));else if(_.isDataTexture)if(Be.length>0){N&&ge&&t.texStorage2D(n.TEXTURE_2D,Ne,ke,Be[0].width,Be[0].height);for(let xe=0,se=Be.length;xe<se;xe++)ve=Be[xe],N?be&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,ve.width,ve.height,j,Xe,ve.data):t.texImage2D(n.TEXTURE_2D,xe,ke,ve.width,ve.height,0,j,Xe,ve.data);_.generateMipmaps=!1}else N?(ge&&t.texStorage2D(n.TEXTURE_2D,Ne,ke,ae.width,ae.height),be&&mt(_,ae,j,Xe)):t.texImage2D(n.TEXTURE_2D,0,ke,ae.width,ae.height,0,j,Xe,ae.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){N&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,ke,Be[0].width,Be[0].height,ae.depth);for(let xe=0,se=Be.length;xe<se;xe++)if(ve=Be[xe],_.format!==Gi)if(j!==null)if(N){if(be)if(_.layerUpdates.size>0){let He=_d(ve.width,ve.height,_.format,_.type);for(let pt of _.layerUpdates){let Ot=ve.data.subarray(pt*He/ve.data.BYTES_PER_ELEMENT,(pt+1)*He/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,pt,ve.width,ve.height,1,j,Ot)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,ve.width,ve.height,ae.depth,j,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xe,ke,ve.width,ve.height,ae.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,ve.width,ve.height,ae.depth,j,Xe,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,xe,ke,ve.width,ve.height,ae.depth,0,j,Xe,ve.data)}else{N&&ge&&t.texStorage2D(n.TEXTURE_2D,Ne,ke,Be[0].width,Be[0].height);for(let xe=0,se=Be.length;xe<se;xe++)ve=Be[xe],_.format!==Gi?j!==null?N?be&&t.compressedTexSubImage2D(n.TEXTURE_2D,xe,0,0,ve.width,ve.height,j,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,xe,ke,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?be&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,ve.width,ve.height,j,Xe,ve.data):t.texImage2D(n.TEXTURE_2D,xe,ke,ve.width,ve.height,0,j,Xe,ve.data)}else if(_.isDataArrayTexture)if(N){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,ke,ae.width,ae.height,ae.depth),be)if(_.layerUpdates.size>0){let xe=_d(ae.width,ae.height,_.format,_.type);for(let se of _.layerUpdates){let He=ae.data.subarray(se*xe/ae.data.BYTES_PER_ELEMENT,(se+1)*xe/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,ae.width,ae.height,1,j,Xe,He)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,j,Xe,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,ae.width,ae.height,ae.depth,0,j,Xe,ae.data);else if(_.isData3DTexture)N?(ge&&t.texStorage3D(n.TEXTURE_3D,Ne,ke,ae.width,ae.height,ae.depth),be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,j,Xe,ae.data)):t.texImage3D(n.TEXTURE_3D,0,ke,ae.width,ae.height,ae.depth,0,j,Xe,ae.data);else if(_.isFramebufferTexture){if(ge)if(N)t.texStorage2D(n.TEXTURE_2D,Ne,ke,ae.width,ae.height);else{let xe=ae.width,se=ae.height;for(let He=0;He<Ne;He++)t.texImage2D(n.TEXTURE_2D,He,ke,xe,se,0,j,Xe,null),xe>>=1,se>>=1}}else if(Be.length>0){if(N&&ge){let xe=O(Be[0]);t.texStorage2D(n.TEXTURE_2D,Ne,ke,xe.width,xe.height)}for(let xe=0,se=Be.length;xe<se;xe++)ve=Be[xe],N?be&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,j,Xe,ve):t.texImage2D(n.TEXTURE_2D,xe,ke,j,Xe,ve);_.generateMipmaps=!1}else if(N){if(ge){let xe=O(ae);t.texStorage2D(n.TEXTURE_2D,Ne,ke,xe.width,xe.height)}be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,j,Xe,ae)}else t.texImage2D(n.TEXTURE_2D,0,ke,j,Xe,ae);g(_)&&p(F),he.__version=V.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function ce(S,_,I){if(_.image.length!==6)return;let F=Ge(S,_),W=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+I);let V=i.get(W);if(W.version!==V.__version||F===!0){t.activeTexture(n.TEXTURE0+I);let he=Pt.getPrimaries(Pt.workingColorSpace),Q=_.colorSpace===hr?null:Pt.getPrimaries(_.colorSpace),Me=_.colorSpace===hr||he===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Se=_.isCompressedTexture||_.image[0].isCompressedTexture,ae=_.image[0]&&_.image[0].isDataTexture,j=[];for(let se=0;se<6;se++)!Se&&!ae?j[se]=x(_.image[se],!0,r.maxCubemapSize):j[se]=ae?_.image[se].image:_.image[se],j[se]=ot(_,j[se]);let Xe=j[0],ke=s.convert(_.format,_.colorSpace),ve=s.convert(_.type),Be=M(_.internalFormat,ke,ve,_.colorSpace),N=_.isVideoTexture!==!0,ge=V.__version===void 0||F===!0,be=W.dataReady,Ne=C(_,Xe);nt(n.TEXTURE_CUBE_MAP,_);let xe;if(Se){N&&ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,Be,Xe.width,Xe.height);for(let se=0;se<6;se++){xe=j[se].mipmaps;for(let He=0;He<xe.length;He++){let pt=xe[He];_.format!==Gi?ke!==null?N?be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,He,0,0,pt.width,pt.height,ke,pt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,He,Be,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,He,0,0,pt.width,pt.height,ke,ve,pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,He,Be,pt.width,pt.height,0,ke,ve,pt.data)}}}else{if(xe=_.mipmaps,N&&ge){xe.length>0&&Ne++;let se=O(j[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,Be,se.width,se.height)}for(let se=0;se<6;se++)if(ae){N?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,j[se].width,j[se].height,ke,ve,j[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Be,j[se].width,j[se].height,0,ke,ve,j[se].data);for(let He=0;He<xe.length;He++){let Ot=xe[He].image[se].image;N?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,He+1,0,0,Ot.width,Ot.height,ke,ve,Ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,He+1,Be,Ot.width,Ot.height,0,ke,ve,Ot.data)}}else{N?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ke,ve,j[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Be,ke,ve,j[se]);for(let He=0;He<xe.length;He++){let pt=xe[He];N?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,He+1,0,0,ke,ve,pt.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,He+1,Be,ke,ve,pt.image[se])}}}g(_)&&p(n.TEXTURE_CUBE_MAP),V.__version=W.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function Le(S,_,I,F,W,V){let he=s.convert(I.format,I.colorSpace),Q=s.convert(I.type),Me=M(I.internalFormat,he,Q,I.colorSpace),Se=i.get(_),ae=i.get(I);if(ae.__renderTarget=_,!Se.__hasExternalTextures){let j=Math.max(1,_.width>>V),Xe=Math.max(1,_.height>>V);W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?t.texImage3D(W,V,Me,j,Xe,_.depth,0,he,Q,null):t.texImage2D(W,V,Me,j,Xe,0,he,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),ue(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,F,W,ae.__webglTexture,0,ye(_)):(W===n.TEXTURE_2D||W>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,F,W,ae.__webglTexture,V),t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(S,_,I){if(n.bindRenderbuffer(n.RENDERBUFFER,S),_.depthBuffer){let F=_.depthTexture,W=F&&F.isDepthTexture?F.type:null,V=y(_.stencilBuffer,W),he=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=ye(_);ue(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q,V,_.width,_.height):I?n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,V,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,V,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,S)}else{let F=_.textures;for(let W=0;W<F.length;W++){let V=F[W],he=s.convert(V.format,V.colorSpace),Q=s.convert(V.type),Me=M(V.internalFormat,he,Q,V.colorSpace),Se=ye(_);I&&ue(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se,Me,_.width,_.height):ue(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se,Me,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Me,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(S,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,S),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let F=i.get(_.depthTexture);F.__renderTarget=_,(!F.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),$(_.depthTexture,0);let W=F.__webglTexture,V=ye(_);if(_.depthTexture.format===Zo)ue(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,W,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,W,0);else if(_.depthTexture.format===Ma)ue(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,W,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,W,0);else throw new Error("Unknown depthTexture format")}function Qe(S){let _=i.get(S),I=S.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==S.depthTexture){let F=S.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),F){let W=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,F.removeEventListener("dispose",W)};F.addEventListener("dispose",W),_.__depthDisposeCallback=W}_.__boundDepthTexture=F}if(S.depthTexture&&!_.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");let F=S.texture.mipmaps;F&&F.length>0?Ie(_.__webglFramebuffer[0],S):Ie(_.__webglFramebuffer,S)}else if(I){_.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[F]),_.__webglDepthbuffer[F]===void 0)_.__webglDepthbuffer[F]=n.createRenderbuffer(),We(_.__webglDepthbuffer[F],S,!1);else{let W=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=_.__webglDepthbuffer[F];n.bindRenderbuffer(n.RENDERBUFFER,V),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,V)}}else{let F=S.texture.mipmaps;if(F&&F.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),We(_.__webglDepthbuffer,S,!1);else{let W=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,V),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,V)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(S,_,I){let F=i.get(S);_!==void 0&&Le(F.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),I!==void 0&&Qe(S)}function U(S){let _=S.texture,I=i.get(S),F=i.get(_);S.addEventListener("dispose",R);let W=S.textures,V=S.isWebGLCubeRenderTarget===!0,he=W.length>1;if(he||(F.__webglTexture===void 0&&(F.__webglTexture=n.createTexture()),F.__version=_.version,o.memory.textures++),V){I.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(_.mipmaps&&_.mipmaps.length>0){I.__webglFramebuffer[Q]=[];for(let Me=0;Me<_.mipmaps.length;Me++)I.__webglFramebuffer[Q][Me]=n.createFramebuffer()}else I.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){I.__webglFramebuffer=[];for(let Q=0;Q<_.mipmaps.length;Q++)I.__webglFramebuffer[Q]=n.createFramebuffer()}else I.__webglFramebuffer=n.createFramebuffer();if(he)for(let Q=0,Me=W.length;Q<Me;Q++){let Se=i.get(W[Q]);Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture(),o.memory.textures++)}if(S.samples>0&&ue(S)===!1){I.__webglMultisampledFramebuffer=n.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let Q=0;Q<W.length;Q++){let Me=W[Q];I.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,I.__webglColorRenderbuffer[Q]);let Se=s.convert(Me.format,Me.colorSpace),ae=s.convert(Me.type),j=M(Me.internalFormat,Se,ae,Me.colorSpace,S.isXRRenderTarget===!0),Xe=ye(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,j,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,I.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(I.__webglDepthRenderbuffer=n.createRenderbuffer(),We(I.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(V){t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture),nt(n.TEXTURE_CUBE_MAP,_);for(let Q=0;Q<6;Q++)if(_.mipmaps&&_.mipmaps.length>0)for(let Me=0;Me<_.mipmaps.length;Me++)Le(I.__webglFramebuffer[Q][Me],S,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me);else Le(I.__webglFramebuffer[Q],S,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);g(_)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let Q=0,Me=W.length;Q<Me;Q++){let Se=W[Q],ae=i.get(Se),j=n.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(j=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,ae.__webglTexture),nt(j,Se),Le(I.__webglFramebuffer,S,Se,n.COLOR_ATTACHMENT0+Q,j,0),g(Se)&&p(j)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(Q=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,F.__webglTexture),nt(Q,_),_.mipmaps&&_.mipmaps.length>0)for(let Me=0;Me<_.mipmaps.length;Me++)Le(I.__webglFramebuffer[Me],S,_,n.COLOR_ATTACHMENT0,Q,Me);else Le(I.__webglFramebuffer,S,_,n.COLOR_ATTACHMENT0,Q,0);g(_)&&p(Q),t.unbindTexture()}S.depthBuffer&&Qe(S)}function le(S){let _=S.textures;for(let I=0,F=_.length;I<F;I++){let W=_[I];if(g(W)){let V=b(S),he=i.get(W).__webglTexture;t.bindTexture(V,he),p(V),t.unbindTexture()}}}let te=[],re=[];function ne(S){if(S.samples>0){if(ue(S)===!1){let _=S.textures,I=S.width,F=S.height,W=n.COLOR_BUFFER_BIT,V=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(S),Q=_.length>1;if(Q)for(let Se=0;Se<_.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer);let Me=S.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let Se=0;Se<_.length;Se++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(W|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(W|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[Se]);let ae=i.get(_[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,I,F,0,0,I,F,W,n.NEAREST),c===!0&&(te.length=0,re.length=0,te.push(n.COLOR_ATTACHMENT0+Se),S.depthBuffer&&S.resolveDepthBuffer===!1&&(te.push(V),re.push(V),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let Se=0;Se<_.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,he.__webglColorRenderbuffer[Se]);let ae=i.get(_[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let _=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function ye(S){return Math.min(r.maxSamples,S.samples)}function ue(S){let _=i.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function de(S){let _=o.render.frame;h.get(S)!==_&&(h.set(S,_),S.update())}function ot(S,_){let I=S.colorSpace,F=S.format,W=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||I!==Gs&&I!==hr&&(Pt.getTransfer(I)===Vt?(F!==Gi||W!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),_}function O(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=Y,this.resetTextureUnits=k,this.setTexture2D=$,this.setTexture2DArray=K,this.setTexture3D=ie,this.setTextureCube=H,this.rebindTextures=gt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=ue}function I2(n,e){function t(i,r=hr){let s,o=Pt.getTransfer(r);if(i===Mi)return n.UNSIGNED_BYTE;if(i===Hh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===nd)return n.BYTE;if(i===id)return n.SHORT;if(i===ya)return n.UNSIGNED_SHORT;if(i===Gh)return n.INT;if(i===gs)return n.UNSIGNED_INT;if(i===cr)return n.FLOAT;if(i===xs)return n.HALF_FLOAT;if(i===od)return n.ALPHA;if(i===ad)return n.RGB;if(i===Gi)return n.RGBA;if(i===Zo)return n.DEPTH_COMPONENT;if(i===Ma)return n.DEPTH_STENCIL;if(i===Xh)return n.RED;if(i===qh)return n.RED_INTEGER;if(i===ld)return n.RG;if(i===Yh)return n.RG_INTEGER;if(i===Zh)return n.RGBA_INTEGER;if(i===kl||i===Vl||i===Gl||i===Hl)if(o===Vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===kl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===kl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jh||i===Kh||i===jh||i===$h)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Jh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$h)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qh||i===eu||i===tu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Qh||i===eu)return o===Vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===tu)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===nu||i===iu||i===ru||i===su||i===ou||i===au||i===lu||i===cu||i===hu||i===uu||i===fu||i===du||i===pu||i===mu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===nu)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===iu)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ru)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===su)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ou)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===au)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lu)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cu)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hu)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uu)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fu)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===du)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pu)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mu)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gu||i===xu||i===_u)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===gu)return o===Vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_u)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yu||i===vu||i===Mu||i===Su)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===yu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===vu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Su)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===va?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var P2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L2=`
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

}`,Pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new yl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Dn({vertexShader:P2,fragmentShader:L2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new An(new Mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ld=class extends Wr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Pd,p={},b=t.getContextAttributes(),M=null,y=null,C=[],A=[],R=new pe,P=null,v=new zn;v.viewport=new kt;let T=new zn;T.viewport=new kt;let D=[v,T],k=new Ph,Y=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ce=C[ee];return ce===void 0&&(ce=new ea,C[ee]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(ee){let ce=C[ee];return ce===void 0&&(ce=new ea,C[ee]=ce),ce.getGripSpace()},this.getHand=function(ee){let ce=C[ee];return ce===void 0&&(ce=new ea,C[ee]=ce),ce.getHandSpace()};function $(ee){let ce=A.indexOf(ee.inputSource);if(ce===-1)return;let Le=C[ce];Le!==void 0&&(Le.update(ee.inputSource,ee.frame,l||o),Le.dispatchEvent({type:ee.type,data:ee.inputSource}))}function K(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",ie);for(let ee=0;ee<C.length;ee++){let ce=A[ee];ce!==null&&(A[ee]=null,C[ee].disconnect(ce))}Y=null,J=null,g.reset();for(let ee in p)delete p[ee];e.setRenderTarget(M),f=null,d=null,u=null,r=null,y=null,mt.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",K),r.addEventListener("inputsourceschange",ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,We=null,Ie=null;b.depth&&(Ie=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=b.stencil?Ma:Zo,We=b.stencil?va:gs);let Qe={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Qe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ki(d.textureWidth,d.textureHeight,{format:Gi,type:Mi,depthTexture:new Ys(d.textureWidth,d.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Le={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,Le),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ki(f.framebufferWidth,f.framebufferHeight,{format:Gi,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),mt.setContext(r),mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie(ee){for(let ce=0;ce<ee.removed.length;ce++){let Le=ee.removed[ce],We=A.indexOf(Le);We>=0&&(A[We]=null,C[We].disconnect(Le))}for(let ce=0;ce<ee.added.length;ce++){let Le=ee.added[ce],We=A.indexOf(Le);if(We===-1){for(let Qe=0;Qe<C.length;Qe++)if(Qe>=A.length){A.push(Le),We=Qe;break}else if(A[Qe]===null){A[Qe]=Le,We=Qe;break}if(We===-1)break}let Ie=C[We];Ie&&Ie.connect(Le)}}let H=new L,fe=new L;function Ee(ee,ce,Le){H.setFromMatrixPosition(ce.matrixWorld),fe.setFromMatrixPosition(Le.matrixWorld);let We=H.distanceTo(fe),Ie=ce.projectionMatrix.elements,Qe=Le.projectionMatrix.elements,gt=Ie[14]/(Ie[10]-1),U=Ie[14]/(Ie[10]+1),le=(Ie[9]+1)/Ie[5],te=(Ie[9]-1)/Ie[5],re=(Ie[8]-1)/Ie[0],ne=(Qe[8]+1)/Qe[0],ye=gt*re,ue=gt*ne,de=We/(-re+ne),ot=de*-re;if(ce.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(ot),ee.translateZ(de),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Ie[10]===-1)ee.projectionMatrix.copy(ce.projectionMatrix),ee.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let O=gt+de,S=U+de,_=ye-ot,I=ue+(We-ot),F=le*U/S*O,W=te*U/S*O;ee.projectionMatrix.makePerspective(_,I,F,W,O,S),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function Ue(ee,ce){ce===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ce.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let ce=ee.near,Le=ee.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(Le=g.depthFar)),k.near=T.near=v.near=ce,k.far=T.far=v.far=Le,(Y!==k.near||J!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),Y=k.near,J=k.far),k.layers.mask=ee.layers.mask|6,v.layers.mask=k.layers.mask&3,T.layers.mask=k.layers.mask&5;let We=ee.parent,Ie=k.cameras;Ue(k,We);for(let Qe=0;Qe<Ie.length;Qe++)Ue(Ie[Qe],We);Ie.length===2?Ee(k,v,T):k.projectionMatrix.copy(v.projectionMatrix),nt(ee,k,We)};function nt(ee,ce,Le){Le===null?ee.matrix.copy(ce.matrixWorld):(ee.matrix.copy(Le.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ce.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ce.projectionMatrix),ee.projectionMatrixInverse.copy(ce.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Jo*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ee){c=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(ee){return p[ee]};let Ge=null;function vt(ee,ce){if(h=ce.getViewerPose(l||o),m=ce,h!==null){let Le=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let We=!1;Le.length!==k.cameras.length&&(k.cameras.length=0,We=!0);for(let U=0;U<Le.length;U++){let le=Le[U],te=null;if(f!==null)te=f.getViewport(le);else{let ne=u.getViewSubImage(d,le);te=ne.viewport,U===0&&(e.setRenderTargetTextures(y,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(y))}let re=D[U];re===void 0&&(re=new zn,re.layers.enable(U),re.viewport=new kt,D[U]=re),re.matrix.fromArray(le.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(le.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(te.x,te.y,te.width,te.height),U===0&&(k.matrix.copy(re.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),We===!0&&k.cameras.push(re)}let Ie=r.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let U=u.getDepthInformation(Le[0]);U&&U.isValid&&U.texture&&g.init(U,r.renderState)}if(Ie&&Ie.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let U=0;U<Le.length;U++){let le=Le[U].camera;if(le){let te=p[le];te||(te=new yl,p[le]=te);let re=u.getCameraImage(le);te.sourceTexture=re}}}}for(let Le=0;Le<C.length;Le++){let We=A[Le],Ie=C[Le];We!==null&&Ie!==void 0&&Ie.update(We,ce,l||o)}Ge&&Ge(ee,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),m=null}let mt=new Om;mt.setAnimationLoop(vt),this.setAnimationLoop=function(ee){Ge=ee},this.dispose=function(){}}},no=new kn,D2=new Rt;function U2(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,pd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,b,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,b,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Vn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Vn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),M=b.envMap,y=b.envMapRotation;M&&(g.envMap.value=M,no.copy(y),no.x*=-1,no.y*=-1,no.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(no.y*=-1,no.z*=-1),g.envMapRotation.value.setFromMatrix4(D2.makeRotationFromEuler(no)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function N2(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,M){let y=M.program;i.uniformBlockBinding(b,y)}function l(b,M){let y=r[b.id];y===void 0&&(m(b),y=h(b),r[b.id]=y,b.addEventListener("dispose",g));let C=M.program;i.updateUBOMapping(b,C);let A=e.render.frame;s[b.id]!==A&&(d(b),s[b.id]=A)}function h(b){let M=u();b.__bindingPointIndex=M;let y=n.createBuffer(),C=b.__size,A=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,C,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let M=r[b.id],y=b.uniforms,C=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,R=y.length;A<R;A++){let P=Array.isArray(y[A])?y[A]:[y[A]];for(let v=0,T=P.length;v<T;v++){let D=P[v];if(f(D,A,v,C)===!0){let k=D.__offset,Y=Array.isArray(D.value)?D.value:[D.value],J=0;for(let $=0;$<Y.length;$++){let K=Y[$],ie=x(K);typeof K=="number"||typeof K=="boolean"?(D.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,k+J,D.__data)):K.isMatrix3?(D.__data[0]=K.elements[0],D.__data[1]=K.elements[1],D.__data[2]=K.elements[2],D.__data[3]=0,D.__data[4]=K.elements[3],D.__data[5]=K.elements[4],D.__data[6]=K.elements[5],D.__data[7]=0,D.__data[8]=K.elements[6],D.__data[9]=K.elements[7],D.__data[10]=K.elements[8],D.__data[11]=0):(K.toArray(D.__data,J),J+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,M,y,C){let A=b.value,R=M+"_"+y;if(C[R]===void 0)return typeof A=="number"||typeof A=="boolean"?C[R]=A:C[R]=A.clone(),!0;{let P=C[R];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return C[R]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function m(b){let M=b.uniforms,y=0,C=16;for(let R=0,P=M.length;R<P;R++){let v=Array.isArray(M[R])?M[R]:[M[R]];for(let T=0,D=v.length;T<D;T++){let k=v[T],Y=Array.isArray(k.value)?k.value:[k.value];for(let J=0,$=Y.length;J<$;J++){let K=Y[J],ie=x(K),H=y%C,fe=H%ie.boundary,Ee=H+fe;y+=fe,Ee!==0&&C-Ee<ie.storage&&(y+=C-Ee),k.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=ie.storage}}}let A=y%C;return A>0&&(y+=C-A),b.__size=y,b.__cache={},this}function x(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){let M=b.target;M.removeEventListener("dispose",g);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(let b in r)n.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Au=class{constructor(e={}){let{canvas:t=sm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,b=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1;this._outputColorSpace=en;let A=0,R=0,P=null,v=-1,T=null,D=new kt,k=new kt,Y=null,J=new ct(0),$=0,K=t.width,ie=t.height,H=1,fe=null,Ee=null,Ue=new kt(0,0,K,ie),nt=new kt(0,0,K,ie),Ge=!1,vt=new ia,mt=!1,ee=!1,ce=new Rt,Le=new L,We=new kt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function gt(){return P===null?H:1}let U=i;function le(w,B){return t.getContext(w,B)}try{let w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",xe,!1),U===null){let B="webgl2";if(U=le(B,w),U===null)throw le(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let te,re,ne,ye,ue,de,ot,O,S,_,I,F,W,V,he,Q,Me,Se,ae,j,Xe,ke,ve,Be;function N(){te=new Qy(U),te.init(),ke=new I2(U,te),re=new qy(U,te,e,ke),ne=new C2(U,te),re.reversedDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),ye=new nv(U),ue=new m2,de=new R2(U,te,ne,ue,re,ke,ye),ot=new Zy(y),O=new $y(y),S=new lx(U),ve=new Wy(U,S),_=new ev(U,S,ye,ve),I=new rv(U,_,S,ye),ae=new iv(U,re,de),Q=new Yy(ue),F=new p2(y,ot,O,te,re,ve,Q),W=new U2(y,ue),V=new x2,he=new b2(te),Se=new Hy(y,ot,O,ne,I,f,c),Me=new E2(y,I,re),Be=new N2(U,ye,re,ne),j=new Xy(U,te,ye),Xe=new tv(U,te,ye),ye.programs=F.programs,y.capabilities=re,y.extensions=te,y.properties=ue,y.renderLists=V,y.shadowMap=Me,y.state=ne,y.info=ye}N();let ge=new Ld(y,U);this.xr=ge,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=te.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=te.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(K,ie,!1))},this.getSize=function(w){return w.set(K,ie)},this.setSize=function(w,B,G=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=w,ie=B,t.width=Math.floor(w*H),t.height=Math.floor(B*H),G===!0&&(t.style.width=w+"px",t.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(K*H,ie*H).floor()},this.setDrawingBufferSize=function(w,B,G){K=w,ie=B,H=G,t.width=Math.floor(w*G),t.height=Math.floor(B*G),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(Ue)},this.setViewport=function(w,B,G,q){w.isVector4?Ue.set(w.x,w.y,w.z,w.w):Ue.set(w,B,G,q),ne.viewport(D.copy(Ue).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(nt)},this.setScissor=function(w,B,G,q){w.isVector4?nt.set(w.x,w.y,w.z,w.w):nt.set(w,B,G,q),ne.scissor(k.copy(nt).multiplyScalar(H).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(w){ne.setScissorTest(Ge=w)},this.setOpaqueSort=function(w){fe=w},this.setTransparentSort=function(w){Ee=w},this.getClearColor=function(w){return w.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,G=!0){let q=0;if(w){let z=!1;if(P!==null){let _e=P.texture.format;z=_e===Zh||_e===Yh||_e===qh}if(z){let _e=P.texture.type,De=_e===Mi||_e===gs||_e===ya||_e===va||_e===Hh||_e===Wh,qe=Se.getClearColor(),Oe=Se.getClearAlpha(),st=qe.r,lt=qe.g,et=qe.b;De?(m[0]=st,m[1]=lt,m[2]=et,m[3]=Oe,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=st,x[1]=lt,x[2]=et,x[3]=Oe,U.clearBufferiv(U.COLOR,0,x))}else q|=U.COLOR_BUFFER_BIT}B&&(q|=U.DEPTH_BUFFER_BIT),G&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Se.dispose(),V.dispose(),he.dispose(),ue.dispose(),ot.dispose(),O.dispose(),I.dispose(),ve.dispose(),Be.dispose(),F.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Li),ge.removeEventListener("sessionend",_c),Br.stop()};function be(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let w=ye.autoReset,B=Me.enabled,G=Me.autoUpdate,q=Me.needsUpdate,z=Me.type;N(),ye.autoReset=w,Me.enabled=B,Me.autoUpdate=G,Me.needsUpdate=q,Me.type=z}function xe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function se(w){let B=w.target;B.removeEventListener("dispose",se),He(B)}function He(w){pt(w),ue.remove(w)}function pt(w){let B=ue.get(w).programs;B!==void 0&&(B.forEach(function(G){F.releaseProgram(G)}),w.isShaderMaterial&&F.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,G,q,z,_e){B===null&&(B=Ie);let De=z.isMesh&&z.matrixWorld.determinant()<0,qe=Nt(w,B,G,q,z);ne.setMaterial(q,De);let Oe=G.index,st=1;if(q.wireframe===!0){if(Oe=_.getWireframeAttribute(G),Oe===void 0)return;st=2}let lt=G.drawRange,et=G.attributes.position,Ct=lt.start*st,Wt=(lt.start+lt.count)*st;_e!==null&&(Ct=Math.max(Ct,_e.start*st),Wt=Math.min(Wt,(_e.start+_e.count)*st)),Oe!==null?(Ct=Math.max(Ct,0),Wt=Math.min(Wt,Oe.count)):et!=null&&(Ct=Math.max(Ct,0),Wt=Math.min(Wt,et.count));let fn=Wt-Ct;if(fn<0||fn===1/0)return;ve.setup(z,q,qe,G,Oe);let Jt,qt=j;if(Oe!==null&&(Jt=S.get(Oe),qt=Xe,qt.setIndex(Jt)),z.isMesh)q.wireframe===!0?(ne.setLineWidth(q.wireframeLinewidth*gt()),qt.setMode(U.LINES)):qt.setMode(U.TRIANGLES);else if(z.isLine){let it=q.linewidth;it===void 0&&(it=1),ne.setLineWidth(it*gt()),z.isLineSegments?qt.setMode(U.LINES):z.isLineLoop?qt.setMode(U.LINE_LOOP):qt.setMode(U.LINE_STRIP)}else z.isPoints?qt.setMode(U.POINTS):z.isSprite&&qt.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)jo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),qt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))qt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let it=z._multiDrawStarts,an=z._multiDrawCounts,Ut=z._multiDrawCount,mi=Oe?S.get(Oe).bytesPerElement:1,wo=ue.get(q).currentProgram.getUniforms();for(let gi=0;gi<Ut;gi++)wo.setValue(U,"_gl_DrawID",gi),qt.render(it[gi]/mi,an[gi])}else if(z.isInstancedMesh)qt.renderInstances(Ct,fn,z.count);else if(G.isInstancedBufferGeometry){let it=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,an=Math.min(G.instanceCount,it);qt.renderInstances(Ct,fn,an)}else qt.render(Ct,fn)};function Ot(w,B,G){w.transparent===!0&&w.side===$n&&w.forceSinglePass===!1?(w.side=Vn,w.needsUpdate=!0,Ye(w,B,G),w.side=rr,w.needsUpdate=!0,Ye(w,B,G),w.side=$n):Ye(w,B,G)}this.compile=function(w,B,G=null){G===null&&(G=w),p=he.get(G),p.init(B),M.push(p),G.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),w!==G&&w.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let q=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let _e=z.material;if(_e)if(Array.isArray(_e))for(let De=0;De<_e.length;De++){let qe=_e[De];Ot(qe,G,z),q.add(qe)}else Ot(_e,G,z),q.add(_e)}),p=M.pop(),q},this.compileAsync=function(w,B,G=null){let q=this.compile(w,B,G);return new Promise(z=>{function _e(){if(q.forEach(function(De){ue.get(De).currentProgram.isReady()&&q.delete(De)}),q.size===0){z(w);return}setTimeout(_e,10)}te.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Dt=null;function $i(w){Dt&&Dt(w)}function Li(){Br.stop()}function _c(){Br.start()}let Br=new Om;Br.setAnimationLoop($i),typeof self<"u"&&Br.setContext(self),this.setAnimationLoop=function(w){Dt=w,ge.setAnimationLoop(w),w===null?Br.stop():Br.start()},ge.addEventListener("sessionstart",Li),ge.addEventListener("sessionend",_c),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(B),B=ge.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,B,P),p=he.get(w,M.length),p.init(B),M.push(p),ce.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),vt.setFromProjectionMatrix(ce,ir,B.reversedDepth),ee=this.localClippingEnabled,mt=Q.init(this.clippingPlanes,ee),g=V.get(w,b.length),g.init(),b.push(g),ge.enabled===!0&&ge.isPresenting===!0){let _e=y.xr.getDepthSensingMesh();_e!==null&&Xa(_e,B,-1/0,y.sortObjects)}Xa(w,B,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(fe,Ee),Qe=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Qe&&Se.addToRenderList(g,w),this.info.render.frame++,mt===!0&&Q.beginShadows();let G=p.state.shadowsArray;Me.render(G,w,B),mt===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,z=g.transmissive;if(p.setupLights(),B.isArrayCamera){let _e=B.cameras;if(z.length>0)for(let De=0,qe=_e.length;De<qe;De++){let Oe=_e[De];Z(q,z,w,Oe)}Qe&&Se.render(w);for(let De=0,qe=_e.length;De<qe;De++){let Oe=_e[De];yc(g,w,Oe,Oe.viewport)}}else z.length>0&&Z(q,z,w,B),Qe&&Se.render(w),yc(g,w,B);P!==null&&R===0&&(de.updateMultisampleRenderTarget(P),de.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(y,w,B),ve.resetDefaultState(),v=-1,T=null,M.pop(),M.length>0?(p=M[M.length-1],mt===!0&&Q.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Xa(w,B,G,q){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||vt.intersectsSprite(w)){q&&We.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ce);let De=I.update(w),qe=w.material;qe.visible&&g.push(w,De,qe,G,We.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||vt.intersectsObject(w))){let De=I.update(w),qe=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),We.copy(w.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),We.copy(De.boundingSphere.center)),We.applyMatrix4(w.matrixWorld).applyMatrix4(ce)),Array.isArray(qe)){let Oe=De.groups;for(let st=0,lt=Oe.length;st<lt;st++){let et=Oe[st],Ct=qe[et.materialIndex];Ct&&Ct.visible&&g.push(w,De,Ct,G,We.z,et)}}else qe.visible&&g.push(w,De,qe,G,We.z,null)}}let _e=w.children;for(let De=0,qe=_e.length;De<qe;De++)Xa(_e[De],B,G,q)}function yc(w,B,G,q){let z=w.opaque,_e=w.transmissive,De=w.transparent;p.setupLightsView(G),mt===!0&&Q.setGlobalState(y.clippingPlanes,G),q&&ne.viewport(D.copy(q)),z.length>0&&Te(z,B,G),_e.length>0&&Te(_e,B,G),De.length>0&&Te(De,B,G),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Z(w,B,G,q){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new ki(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?xs:Mi,minFilter:ms,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));let _e=p.state.transmissionRenderTarget[q.id],De=q.viewport||D;_e.setSize(De.z*y.transmissionResolutionScale,De.w*y.transmissionResolutionScale);let qe=y.getRenderTarget(),Oe=y.getActiveCubeFace(),st=y.getActiveMipmapLevel();y.setRenderTarget(_e),y.getClearColor(J),$=y.getClearAlpha(),$<1&&y.setClearColor(16777215,.5),y.clear(),Qe&&Se.render(G);let lt=y.toneMapping;y.toneMapping=Zr;let et=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),mt===!0&&Q.setGlobalState(y.clippingPlanes,q),Te(w,G,q),de.updateMultisampleRenderTarget(_e),de.updateRenderTargetMipmap(_e),te.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let Wt=0,fn=B.length;Wt<fn;Wt++){let Jt=B[Wt],qt=Jt.object,it=Jt.geometry,an=Jt.material,Ut=Jt.group;if(an.side===$n&&qt.layers.test(q.layers)){let mi=an.side;an.side=Vn,an.needsUpdate=!0,Ve(qt,G,q,it,an,Ut),an.side=mi,an.needsUpdate=!0,Ct=!0}}Ct===!0&&(de.updateMultisampleRenderTarget(_e),de.updateRenderTargetMipmap(_e))}y.setRenderTarget(qe,Oe,st),y.setClearColor(J,$),et!==void 0&&(q.viewport=et),y.toneMapping=lt}function Te(w,B,G){let q=B.isScene===!0?B.overrideMaterial:null;for(let z=0,_e=w.length;z<_e;z++){let De=w[z],qe=De.object,Oe=De.geometry,st=De.group,lt=De.material;lt.allowOverride===!0&&q!==null&&(lt=q),qe.layers.test(G.layers)&&Ve(qe,B,G,Oe,lt,st)}}function Ve(w,B,G,q,z,_e){w.onBeforeRender(y,B,G,q,z,_e),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(y,B,G,q,w,_e),z.transparent===!0&&z.side===$n&&z.forceSinglePass===!1?(z.side=Vn,z.needsUpdate=!0,y.renderBufferDirect(G,B,q,z,w,_e),z.side=rr,z.needsUpdate=!0,y.renderBufferDirect(G,B,q,z,w,_e),z.side=$n):y.renderBufferDirect(G,B,q,z,w,_e),w.onAfterRender(y,B,G,q,z,_e)}function Ye(w,B,G){B.isScene!==!0&&(B=Ie);let q=ue.get(w),z=p.state.lights,_e=p.state.shadowsArray,De=z.state.version,qe=F.getParameters(w,z.state,_e,B,G),Oe=F.getProgramCacheKey(qe),st=q.programs;q.environment=w.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(w.isMeshStandardMaterial?O:ot).get(w.envMap||q.environment),q.envMapRotation=q.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,st===void 0&&(w.addEventListener("dispose",se),st=new Map,q.programs=st);let lt=st.get(Oe);if(lt!==void 0){if(q.currentProgram===lt&&q.lightsStateVersion===De)return ft(w,qe),lt}else qe.uniforms=F.getUniforms(w),w.onBeforeCompile(qe,y),lt=F.acquireProgram(qe,Oe),st.set(Oe,lt),q.uniforms=qe.uniforms;let et=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(et.clippingPlanes=Q.uniform),ft(w,qe),q.needsLights=It(w),q.lightsStateVersion=De,q.needsLights&&(et.ambientLightColor.value=z.state.ambient,et.lightProbe.value=z.state.probe,et.directionalLights.value=z.state.directional,et.directionalLightShadows.value=z.state.directionalShadow,et.spotLights.value=z.state.spot,et.spotLightShadows.value=z.state.spotShadow,et.rectAreaLights.value=z.state.rectArea,et.ltc_1.value=z.state.rectAreaLTC1,et.ltc_2.value=z.state.rectAreaLTC2,et.pointLights.value=z.state.point,et.pointLightShadows.value=z.state.pointShadow,et.hemisphereLights.value=z.state.hemi,et.directionalShadowMap.value=z.state.directionalShadowMap,et.directionalShadowMatrix.value=z.state.directionalShadowMatrix,et.spotShadowMap.value=z.state.spotShadowMap,et.spotLightMatrix.value=z.state.spotLightMatrix,et.spotLightMap.value=z.state.spotLightMap,et.pointShadowMap.value=z.state.pointShadowMap,et.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=lt,q.uniformsList=null,lt}function tt(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=wa.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function ft(w,B){let G=ue.get(w);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function Nt(w,B,G,q,z){B.isScene!==!0&&(B=Ie),de.resetTextureUnits();let _e=B.fog,De=q.isMeshStandardMaterial?B.environment:null,qe=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Gs,Oe=(q.isMeshStandardMaterial?O:ot).get(q.envMap||De),st=q.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,lt=!!G.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),et=!!G.morphAttributes.position,Ct=!!G.morphAttributes.normal,Wt=!!G.morphAttributes.color,fn=Zr;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(fn=y.toneMapping);let Jt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,qt=Jt!==void 0?Jt.length:0,it=ue.get(q),an=p.state.lights;if(mt===!0&&(ee===!0||w!==T)){let ni=w===T&&q.id===v;Q.setState(q,w,ni)}let Ut=!1;q.version===it.__version?(it.needsLights&&it.lightsStateVersion!==an.state.version||it.outputColorSpace!==qe||z.isBatchedMesh&&it.batching===!1||!z.isBatchedMesh&&it.batching===!0||z.isBatchedMesh&&it.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&it.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&it.instancing===!1||!z.isInstancedMesh&&it.instancing===!0||z.isSkinnedMesh&&it.skinning===!1||!z.isSkinnedMesh&&it.skinning===!0||z.isInstancedMesh&&it.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&it.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&it.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&it.instancingMorph===!1&&z.morphTexture!==null||it.envMap!==Oe||q.fog===!0&&it.fog!==_e||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==Q.numPlanes||it.numIntersection!==Q.numIntersection)||it.vertexAlphas!==st||it.vertexTangents!==lt||it.morphTargets!==et||it.morphNormals!==Ct||it.morphColors!==Wt||it.toneMapping!==fn||it.morphTargetsCount!==qt)&&(Ut=!0):(Ut=!0,it.__version=q.version);let mi=it.currentProgram;Ut===!0&&(mi=Ye(q,B,z));let wo=!1,gi=!1,qa=!1,ln=mi.getUniforms(),Ui=it.uniforms;if(ne.useProgram(mi.program)&&(wo=!0,gi=!0,qa=!0),q.id!==v&&(v=q.id,gi=!0),wo||T!==w){ne.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ln.setValue(U,"projectionMatrix",w.projectionMatrix),ln.setValue(U,"viewMatrix",w.matrixWorldInverse);let hi=ln.map.cameraPosition;hi!==void 0&&hi.setValue(U,Le.setFromMatrixPosition(w.matrixWorld)),re.logarithmicDepthBuffer&&ln.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ln.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),T!==w&&(T=w,gi=!0,qa=!0)}if(z.isSkinnedMesh){ln.setOptional(U,z,"bindMatrix"),ln.setOptional(U,z,"bindMatrixInverse");let ni=z.skeleton;ni&&(ni.boneTexture===null&&ni.computeBoneTexture(),ln.setValue(U,"boneTexture",ni.boneTexture,de))}z.isBatchedMesh&&(ln.setOptional(U,z,"batchingTexture"),ln.setValue(U,"batchingTexture",z._matricesTexture,de),ln.setOptional(U,z,"batchingIdTexture"),ln.setValue(U,"batchingIdTexture",z._indirectTexture,de),ln.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&ln.setValue(U,"batchingColorTexture",z._colorsTexture,de));let Ni=G.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&ae.update(z,G,mi),(gi||it.receiveShadow!==z.receiveShadow)&&(it.receiveShadow=z.receiveShadow,ln.setValue(U,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Ui.envMap.value=Oe,Ui.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(Ui.envMapIntensity.value=B.environmentIntensity),gi&&(ln.setValue(U,"toneMappingExposure",y.toneMappingExposure),it.needsLights&&Ce(Ui,qa),_e&&q.fog===!0&&W.refreshFogUniforms(Ui,_e),W.refreshMaterialUniforms(Ui,q,H,ie,p.state.transmissionRenderTarget[w.id]),wa.upload(U,tt(it),Ui,de)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(wa.upload(U,tt(it),Ui,de),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ln.setValue(U,"center",z.center),ln.setValue(U,"modelViewMatrix",z.modelViewMatrix),ln.setValue(U,"normalMatrix",z.normalMatrix),ln.setValue(U,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let ni=q.uniformsGroups;for(let hi=0,af=ni.length;hi<af;hi++){let Ds=ni[hi];Be.update(Ds,mi),Be.bind(Ds,mi)}}return mi}function Ce(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function It(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,B,G){let q=ue.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ue.get(w.texture).__webglTexture=B,ue.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:G,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let G=ue.get(w);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0};let Xt=U.createFramebuffer();this.setRenderTarget=function(w,B=0,G=0){P=w,A=B,R=G;let q=!0,z=null,_e=!1,De=!1;if(w){let Oe=ue.get(w);if(Oe.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(Oe.__webglFramebuffer===void 0)de.setupRenderTarget(w);else if(Oe.__hasExternalTextures)de.rebindTextures(w,ue.get(w.texture).__webglTexture,ue.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let et=w.depthTexture;if(Oe.__boundDepthTexture!==et){if(et!==null&&ue.has(et)&&(w.width!==et.image.width||w.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(w)}}let st=w.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(De=!0);let lt=ue.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(lt[B])?z=lt[B][G]:z=lt[B],_e=!0):w.samples>0&&de.useMultisampledRTT(w)===!1?z=ue.get(w).__webglMultisampledFramebuffer:Array.isArray(lt)?z=lt[G]:z=lt,D.copy(w.viewport),k.copy(w.scissor),Y=w.scissorTest}else D.copy(Ue).multiplyScalar(H).floor(),k.copy(nt).multiplyScalar(H).floor(),Y=Ge;if(G!==0&&(z=Xt),ne.bindFramebuffer(U.FRAMEBUFFER,z)&&q&&ne.drawBuffers(w,z),ne.viewport(D),ne.scissor(k),ne.setScissorTest(Y),_e){let Oe=ue.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Oe.__webglTexture,G)}else if(De){let Oe=B;for(let st=0;st<w.textures.length;st++){let lt=ue.get(w.textures[st]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+st,lt.__webglTexture,G,Oe)}}else if(w!==null&&G!==0){let Oe=ue.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Oe.__webglTexture,G)}v=-1},this.readRenderTargetPixels=function(w,B,G,q,z,_e,De,qe=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&De!==void 0&&(Oe=Oe[De]),Oe){ne.bindFramebuffer(U.FRAMEBUFFER,Oe);try{let st=w.textures[qe],lt=st.format,et=st.type;if(!re.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-q&&G>=0&&G<=w.height-z&&(w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+qe),U.readPixels(B,G,q,z,ke.convert(lt),ke.convert(et),_e))}finally{let st=P!==null?ue.get(P).__webglFramebuffer:null;ne.bindFramebuffer(U.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(w,B,G,q,z,_e,De,qe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&De!==void 0&&(Oe=Oe[De]),Oe)if(B>=0&&B<=w.width-q&&G>=0&&G<=w.height-z){ne.bindFramebuffer(U.FRAMEBUFFER,Oe);let st=w.textures[qe],lt=st.format,et=st.type;if(!re.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ct),U.bufferData(U.PIXEL_PACK_BUFFER,_e.byteLength,U.STREAM_READ),w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+qe),U.readPixels(B,G,q,z,ke.convert(lt),ke.convert(et),0);let Wt=P!==null?ue.get(P).__webglFramebuffer:null;ne.bindFramebuffer(U.FRAMEBUFFER,Wt);let fn=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await om(U,fn,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ct),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,_e),U.deleteBuffer(Ct),U.deleteSync(fn),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,G=0){let q=Math.pow(2,-G),z=Math.floor(w.image.width*q),_e=Math.floor(w.image.height*q),De=B!==null?B.x:0,qe=B!==null?B.y:0;de.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,G,0,0,De,qe,z,_e),ne.unbindTexture()};let At=U.createFramebuffer(),Di=U.createFramebuffer();this.copyTextureToTexture=function(w,B,G=null,q=null,z=0,_e=null){_e===null&&(z!==0?(jo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=z,z=0):_e=0);let De,qe,Oe,st,lt,et,Ct,Wt,fn,Jt=w.isCompressedTexture?w.mipmaps[_e]:w.image;if(G!==null)De=G.max.x-G.min.x,qe=G.max.y-G.min.y,Oe=G.isBox3?G.max.z-G.min.z:1,st=G.min.x,lt=G.min.y,et=G.isBox3?G.min.z:0;else{let Ni=Math.pow(2,-z);De=Math.floor(Jt.width*Ni),qe=Math.floor(Jt.height*Ni),w.isDataArrayTexture?Oe=Jt.depth:w.isData3DTexture?Oe=Math.floor(Jt.depth*Ni):Oe=1,st=0,lt=0,et=0}q!==null?(Ct=q.x,Wt=q.y,fn=q.z):(Ct=0,Wt=0,fn=0);let qt=ke.convert(B.format),it=ke.convert(B.type),an;B.isData3DTexture?(de.setTexture3D(B,0),an=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(de.setTexture2DArray(B,0),an=U.TEXTURE_2D_ARRAY):(de.setTexture2D(B,0),an=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let Ut=U.getParameter(U.UNPACK_ROW_LENGTH),mi=U.getParameter(U.UNPACK_IMAGE_HEIGHT),wo=U.getParameter(U.UNPACK_SKIP_PIXELS),gi=U.getParameter(U.UNPACK_SKIP_ROWS),qa=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Jt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Jt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,st),U.pixelStorei(U.UNPACK_SKIP_ROWS,lt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,et);let ln=w.isDataArrayTexture||w.isData3DTexture,Ui=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let Ni=ue.get(w),ni=ue.get(B),hi=ue.get(Ni.__renderTarget),af=ue.get(ni.__renderTarget);ne.bindFramebuffer(U.READ_FRAMEBUFFER,hi.__webglFramebuffer),ne.bindFramebuffer(U.DRAW_FRAMEBUFFER,af.__webglFramebuffer);for(let Ds=0;Ds<Oe;Ds++)ln&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ue.get(w).__webglTexture,z,et+Ds),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ue.get(B).__webglTexture,_e,fn+Ds)),U.blitFramebuffer(st,lt,De,qe,Ct,Wt,De,qe,U.DEPTH_BUFFER_BIT,U.NEAREST);ne.bindFramebuffer(U.READ_FRAMEBUFFER,null),ne.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||ue.has(w)){let Ni=ue.get(w),ni=ue.get(B);ne.bindFramebuffer(U.READ_FRAMEBUFFER,At),ne.bindFramebuffer(U.DRAW_FRAMEBUFFER,Di);for(let hi=0;hi<Oe;hi++)ln?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ni.__webglTexture,z,et+hi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ni.__webglTexture,z),Ui?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ni.__webglTexture,_e,fn+hi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ni.__webglTexture,_e),z!==0?U.blitFramebuffer(st,lt,De,qe,Ct,Wt,De,qe,U.COLOR_BUFFER_BIT,U.NEAREST):Ui?U.copyTexSubImage3D(an,_e,Ct,Wt,fn+hi,st,lt,De,qe):U.copyTexSubImage2D(an,_e,Ct,Wt,st,lt,De,qe);ne.bindFramebuffer(U.READ_FRAMEBUFFER,null),ne.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ui?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(an,_e,Ct,Wt,fn,De,qe,Oe,qt,it,Jt.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(an,_e,Ct,Wt,fn,De,qe,Oe,qt,Jt.data):U.texSubImage3D(an,_e,Ct,Wt,fn,De,qe,Oe,qt,it,Jt):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,_e,Ct,Wt,De,qe,qt,it,Jt.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,_e,Ct,Wt,Jt.width,Jt.height,qt,Jt.data):U.texSubImage2D(U.TEXTURE_2D,_e,Ct,Wt,De,qe,qt,it,Jt);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ut),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,mi),U.pixelStorei(U.UNPACK_SKIP_PIXELS,wo),U.pixelStorei(U.UNPACK_SKIP_ROWS,gi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qa),_e===0&&B.generateMipmaps&&U.generateMipmap(an),ne.unbindTexture()},this.initRenderTarget=function(w){ue.get(w).__webglFramebuffer===void 0&&de.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?de.setTextureCube(w,0):w.isData3DTexture?de.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?de.setTexture2DArray(w,0):de.setTexture2D(w,0),ne.unbindTexture()},this.resetState=function(){A=0,R=0,P=null,ne.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};function Hm(n){let e=new Oi,t=[],i=[],r=79991;function s(){return r=r*16807%2147483647,r/2147483647}for(let h=0;h<3100;h++){let u=s()*Math.PI*2,d=.015+s()**1.54*.973,f=s(),m=s();for(let x of[0,1])t.push(Math.cos(u)*d,Math.sin(u)*d,f),i.push(m,x)}let o=new Ft;o.setAttribute("position",new rt(t,3)),o.setAttribute("trail",new rt(i,2));let a={phase:{value:0},strength:{value:0}},c=new qs(o,new Dn({uniforms:a,transparent:!0,depthWrite:!1,blending:lr,vertexShader:`
  attribute vec2 trail;uniform float phase,strength;varying vec4 tint;
  void main(){
   float index=trail.x;
   float d=1.-fract(position.z+phase*(.7+index*.86));
   float span=.01+strength*(.12+.34*index);
   float z=.031+d+span*trail.y;
   float alpha=strength*(.35+index*.75)*(1.-.88*trail.y)*smoothstep(.0,.04,d)*smoothstep(.0,.15,1.-d);
   tint=vec4(mix(vec3(.06,.35,.95),vec3(.87,1.,1.),index),alpha);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(230.*position.xy,-z*284.,1.);
  }`,fragmentShader:"varying vec4 tint;void main(){gl_FragColor=tint;}"}));c.frustumCulled=!1,e.add(c);let l=new An(new Mn(1900,1320),new Dn({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=position.xy/434.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float phase,strength;varying vec2 st;
   void main(){
    float dist=length(st),angle=atan(st.y,st.x);
    float r=dist+.027*sin(9.*angle+phase)+.019*sin(13.*angle-2.*phase);
    float ring=exp(-abs(r-.432)*5.);
    float light=ring*(.54+.36*cos(angle*33.+r*5.+phase)+.1*cos(angle*80.-phase));
    gl_FragColor=vec4(vec3(.002,.009,.036)+vec3(.012,.12,.32)*light,strength*.975);
   }`}));return l.position.z=-563,l.renderOrder=8,c.renderOrder=9,e.add(l),n.add(e),e.visible=!1,{cloud:e,show(h,u){e.visible=h>0,e.quaternion.copy(u.quaternion),a.strength.value=Sa.smoothstep(h,.12,1.53)*(1-Sa.smoothstep(h,3.43,4.51)),a.phase.value=.095*h+Math.max(0,h-1.06)*.783}}}function Wm({hold:n,ship:e,cabinGroups:t,cabins:i,gear:r,dish:s,group:o,mesh:a,disc:c,box:l,add:h,local:u,bake:d,line:f,ring:m,ball:x,cushion:g,label:p,contact:b,coords:M,glowTex:y,walkable:C,navigate:A,tone:R,allowed:P}){let{sin:v,cos:T,PI:D,abs:k,min:Y,max:J,hypot:$}=Math,K=D/8,ie=3554368,H=1382943,fe=11974318,Ee=13276228,Ue=14142389,nt=12872237,Ge={fans:1,foot:1,doors:0,alarm:0,cart:0,holo:0,radio:0,light:1,dish:0,beacons:1,lockers:0,gear:0},vt=[],mt=[],ee=[],ce=[],Le=[],We=[],Ie=Z=>new jt({color:Z}),Qe=(Z,Te,Ve,Ye,tt,ft,Nt,Ce)=>{let It=a(Z,g,Te,Ve,Ye,tt);return It.scale.set(ft,Nt,Ce),It},gt=(Z,Te,Ve)=>Z+Math.max(-Ve,Math.min(Te-Z,Ve)),U=new qr;function le(Z,Te,Ve,Ye,tt,ft,Nt=.45){let Ce=new Ws(new fs({map:y,color:tt,transparent:!0,depthWrite:!1,blending:lr,opacity:Nt}));return Ce.scale.setScalar(ft),Ce.position.set(Te,Ve,Ye),Z.add(Ce),Ce}let te=(Z,Te,Ve,Ye,tt)=>{let ft=o(Z,Te,Ve,Ye);return ft.name=tt,ft};for(let Z=0;Z<16;Z++){let Te=t[Z],Ye=te(Te,0,0,-8.14,"Bay door "+(Z+1)),tt=[],ft=Ie(14718277);for(let Ce of[-1,1]){let It=te(Ye,Ce*.471,0,0,"Slide");l(ie,0,1.345,0,.946,2.462,.084);for(let Xt of[-1,1])u(0,0,0,Xt===1?0:D,()=>{l(9472638,0,1.354,.043,.914,2.35,.023);for(let At of[.576,1.584,2.136]){l(H,0,At,.056,.768,.534,.009),l(At===1.584?6776419:10656653,0,At,.063,.718,.478,.013);for(let Di of[-1,1])for(let w of[-1,1])c(fe,.319*Di,At+.203*w,.072,.015,.006,D/2)}l(2434598,0,1.074,.056,.91,.28,.014);for(let At=-4;At<=4;At++)l(At%2?7565155:Ee,At*.096,1.074,.067,.045,.245,.012,0,0,-Ce*Xt*.384);l(H,-Ce*Xt*.434,1.273,.061,.058,2.253,.013);for(let At=-2;At<=2;At++)l(ie,0,.609+At*.056,.071,.424,.024,.009)});d(It),tt.push(It);for(let Xt of[-1,1]){let At=te(Ye,Ce*1.108,1.295,Xt*.176,"Intercom");At.rotation.y=Xt>0?0:D,l(3290678,0,0,0,.195,.342,.074),l(fe,0,0,.043,.162,.297,.018),l(H,0,.008,.061,.138,.26,.023);for(let Di=-1;Di<=1;Di++)l(5593434,Di*.037,.02,.073,.019,.071,.012);Qe(At,ft,0,.093,.078,.104,.035,.023),Qe(At,ft,0,-.076,.084,.083,.068,.031),d(At),ee.push({key:At,i:Z,action:"door"})}}for(let Ce of[-1,1]){let It=Ce*.468;p(tt[Ce===1?1:0],"BAY  "+String(Z+1).padStart(2,"0"),0,1.61,.08,.624,.152),Qe(Ye,ft,It,2.493,.192,.498,.022,.026)}vt.push({i:Z,leaf:tt,pilot:ft,t:0,pin:!1,open:!1});let Nt=Ie(7854571);for(let Ce of[-1,1])for(let It=-3;It<=3;It++)Qe(Te,Nt,It*.323,.148,-6.84+Ce*.789,.225,.009,.042);We.push(Nt)}for(let Z of[1,6,15]){let Te=te(t[Z],-.28,.93,-i[Z][3]+.667,"Equipment locker");l(ie,0,.049,0,1.235,.105,1.004);for(let tt of[-1,1])l(8746074,tt*.582,.312,0,.067,.557,1.01),l(9271133,0,.312,tt*.475,1.168,.557,.074),l(H,tt*.388,.309,.523,.116,.574,.043),l(fe,tt*.388,.477,.556,.152,.088,.07),l(ie,tt*.388,.477,.603,.052,.038,.015);p(Te,"FREIGHT  /  "+(Z===15?"01":Z===1?"02":"03"),0,.326,.524,.551,.113);for(let tt=-3;tt<=3;tt++){let ft=tt*.146;c(tt%2?8161156:7230273,ft,.398,0,.067,.597,D/2);for(let Nt of[-1,1])c(Ee,ft,.398,.297*Nt,.071,.063,D/2);c(8046821,ft,.398,.337,.047,.012,D/2,0,0,!0)}d(Te);let Ve=te(Te,0,.59,-.473,"Hinged cover");l(6705980,0,.047,.47,1.26,.13,1.029);for(let tt of[-1,1])l(H,tt*.391,.055,.468,.116,.16,1.048),l(fe,tt*.391,.05,.987,.141,.125,.075),c(ie,tt*.389,0,0,.059,.307,0,0,D/2);l(2303785,0,-.024,.478,1.105,.028,.851);for(let tt=-5;tt<=5;tt++)l(4802365,tt*.09,-.044,.47,.04,.032,.751);l(16768416,0,-.059,.798,.844,.023,.044,0,0,0,!0),d(Ve);let Ye=Ie(16757845);Qe(Te,Ye,0,.48,.55,.145,.046,.046),mt.push({i:Z,lid:Ve,light:Ye,t:0,open:!1}),ee.push({key:Te,i:Z,action:"case"})}for(let Z of[4,12,9]){let Te=-i[Z][3]+.596,Ve=te(t[Z],0,1.47,Te,"Pressure check"),Ye=te(Ve,0,0,0,"Index collar"),tt=[];m(0,0,0,.856,.046,ie,0);for(let ft=0;ft<12;ft++)u(0,0,0,0,()=>{l(ft%3?fe:Ee,0,.856,.033,.133,.065,.045)},0,ft*D/6);d(Ye);for(let ft=0;ft<12;ft++){let Nt=ft*D/6,Ce=Ie(7559731);Qe(Ve,Ce,.997*v(Nt),.997*T(Nt),.047,.103,.057,.042).rotation.z=-Nt,tt.push(Ce)}Le.push({i:Z,hub:Ye,lights:tt,time:-1}),ee.push({key:Ve,i:Z,action:"seal"})}let re=te(t[0],-1.236,0,-10.472,"Freight hoist");for(let Z of[-1,1])l(H,-.274,1.577,.37*Z,.116,2.924,.101),c(fe,-.189,1.574,.371*Z,.039,2.934),f(Ee,[-.107,.3,Z*.37],[-.107,2.926,Z*.37],.016);l(ie,-.23,2.97,0,.329,.22,.995),d(re);let ne=te(re,0,.16,0,"Lift pallet");l(9271133,0,.38,0,.593,.62,.847),l(ie,0,.055,0,.764,.103,1.021);for(let Z of[-1,1])l(H,0,.421,Z*.349,.637,.666,.114),l(fe,.331,.506,Z*.349,.037,.104,.131),f(ie,[-.242,.075,Z*.454],[-.242,1.002,Z*.454],.052),l(Ee,.374,.08,Z*.294,.038,.081,.236);p(ne,"CARGO  /  LIFT",.304,.365,0,.534,.114,D/2),d(ne);let ye=Ie(7532236);Qe(ne,ye,.327,.56,0,.028,.032,.171);let ue=te(t[0],0,1.54,-11.98,"Hoist call");l(H,0,0,0,.735,.456,.156),l(7499107,0,0,.092,.68,.406,.046),l(ie,0,-.064,.124,.475,.127,.038);for(let Z=-3;Z<=3;Z++)l(Z%2?Ee:H,Z*.052,-.063,.144,.035,.089,.022,0,0,-.32);p(ue,"LIFT   /   01",0,.117,.13,.584,.102),Qe(ue,ye,0,-.058,.173,.147,.073,.02),d(ue),ee.push({key:ue,i:0,action:"lift"},{key:ne,i:0,action:"lift"});let de={high:!1,height:0},ot=[],O=Ie(15315293),S={mode:0},_=te(t[5],0,1.377,-i[5][3]+.422,"Ramp call");l(H,0,0,0,.799,.475,.132),l(6972249,0,0,.08,.726,.432,.056),p(_,"RAMP   /   06",0,.108,.111,.575,.113);for(let Z=-1;Z<=1;Z++)Qe(_,O,Z*.157,-.072,.14,.123,.084,.052);d(_),ee.push({key:_,i:5,action:"ramp"});for(let Z=0;Z<13;Z++){let Te=Ie(7445431);for(let Ve of[-1,1])Qe(t[5],Te,Ve*.744,.165,-8.875-Z*.211,.071,.017,.157);ot.push(Te)}let I=te(n,-1.85,.141,2.08,"K-7 Service crawler"),F=o(I),W=Ie(8845055),V=[];h(g,ie,0,.181,0,.347,.24,.398),h(g,nt,0,.265,0,.388,.13,.434),h(g,Ue,0,.328,0,.323,.076,.405);for(let Z of[-1,1]){l(H,0,.195,Z*.216,.283,.112,.039);for(let Te=-3;Te<=3;Te++)l(fe,Te*.033,.184,Z*.244,.012,.068,.024);l(H,Z*.173,.342,.037,.044,.032,.261),l(ie,Z*.151,.295,.22,.019,.077,.031),c(H,Z*.134,.402,-.124,.029,.176),c(fe,Z*.134,.47,-.124,.017,.166),c(Ee,Z*.134,.544,-.124,.031,.028),f(ie,[Z*.133,.356,.13],[Z*.133,.469,-.131],.021);for(let Te=-3;Te<=3;Te++)l(H,Z*.2,.267,Te*.042,.02,.082,.013);for(let Te of[-1,1]){let Ve=o(I,Z*.188,.109,Te*.131);V.push(Ve)}}c(H,0,.413,-.035,.092,.115);for(let Z=-2;Z<=2;Z++)c(fe,0,.411+.022*Z,-.035,.097,.007);c(ie,-.133,.498,.148,.022,.322),c(nt,-.133,.688,.148,.019,.061),d(F);for(let Z of V){c(H,0,0,0,.102,.119,0,0,D/2);for(let Te=0;Te<13;Te++)u(0,0,0,0,()=>l(ie,0,.099,0,.13,.019,.023),Te*D/6.5);c(fe,0,0,0,.067,.132,0,0,D/2),c(10114857,0,0,0,.041,.145,0,0,D/2),l(ie,0,0,0,.154,.017,.051),d(Z)}let he=te(F,0,.555,-.062,"Optic");h(g,Ue,0,0,0,.408,.193,.269),h(g,H,0,.004,-.103,.387,.159,.102);for(let Z of[-1,1])c(ie,Z*.19,0,0,.075,.055,0,0,D/2),c(nt,Z*.221,0,0,.051,.026,0,0,D/2),c(fe,Z*.092,0,-.157,.059,.031,D/2),c(H,Z*.092,0,-.175,.049,.013,D/2),Qe(he,W,Z*.092,0,-.191,.075,.036,.016),le(he,Z*.092,0,-.207,4450047,.201,.34),l(H,Z*.145,.101,.002,.054,.017,.111);for(let Z=-2;Z<=2;Z++)l(ie,Z*.043,.098,0,.02,.012,.131);d(he),p(F,"K  07",0,.273,.226,.24,.059),p(F,"K  07",0,.273,-.226,.24,.059,D),b(I,0,0,.726,.75,.009);let Q=le(F,-.133,.714,.148,16749885,.19,.7),Me=[[-2.37,2.917],[.23,4.04],...Array.from({length:17},(Z,Te)=>M(Te+8,6.84)),[0,3.41],[-1.85,2.08]],Se=0,ae=[],j=5.8,Xe=0,ke=0,ve=!1,Be=[100,100];function N(Z){if(Ge.cart=Z,ae=[],Xe=0,ke=.65,j=0,Be=[100,100],!Z){let Te=1/0;Me.forEach(([Ve,Ye],tt)=>{let ft=$(Ve-I.position.x,Ye-I.position.z);ft<Te&&(Se=tt,Te=ft)})}R(576,953,.113,.042),R(1120,725,.22,.022)}function ge(Z,Te,Ve){j=J(0,j-Z),Xe-=Z,ke=J(0,ke-Z);let Ye=I.position,tt=[Ye.x,Ye.z],ft=$(Ve.x-Ye.x,Ve.z-Ye.z);if(Ge.cart===0&&j<=0&&!ae.length){let It=Me[Se];ae=A(tt,It),Se=(Se+1)%Me.length,ae.length||(j=.85)}if(Ge.cart===1&&Xe<=0&&(ft<1.1&&C(tt,[Ve.x,Ve.z],0)?ae=[]:(!ae.length||$(Ve.x-Be[0],Ve.z-Be[1])>.87)&&(Be=[Ve.x,Ve.z],ae=A(tt,Be)),Xe=.46),ae.length){let[It,Xt]=ae[0],At=$(It-Ye.x,Xt-Ye.z),w=Math.atan2(Ye.x-It,Ye.z-Xt)-I.rotation.y,B=Math.atan2(v(w),T(w));I.rotation.y+=Math.max(-Z*5,Y(Z*5,B));let G=Y(At,Z*(Ge.cart===1?2.653:1.163)*J(.1,T(B)));if(Ge.cart===1&&ae.length===1&&(G=Y(G,J(0,ft-.978))),G>0){let q=Ye.x+(It-Ye.x)*G/At,z=Ye.z+(Xt-Ye.z)*G/At;if(P(q,z)){Ye.x=q,Ye.z=z;for(let _e of V)_e.rotation.x-=G/.11}else ae=[]}(At<.008||At<=G+1e-4)&&(ae.shift(),!ae.length&&Ge.cart===0&&(j=Se===0?5:Se%4===0?1.46:.18))}let Nt=ft<2.54;Nt&&!ve&&(ke=.7,R(462,613,.126,.016)),ve=Nt;let Ce=Math.atan2(Ye.x-Ve.x,Ye.z-Ve.z)-I.rotation.y;he.rotation.y=gt(he.rotation.y,Nt?Math.atan2(v(Ce),T(Ce)):.39*v(Te*1.219),Z*4.71),he.rotation.x=.071*v(Te*1.518)+(Nt?.325:0)+.168*v(ke*13),he.rotation.z=Nt?.084*v(Te*1.69):0,F.position.y=.005*v(Te*(ae.length?18:2)),W.color.setHex(Ge.cart===1?7405502:Ge.cart===2?16754256:8845055),Q.material.opacity=.86*(.57+.43*T(Te*6))}let be=o(e);be.name="Running lights";for(let Z of[-1,1])for(let[Te,Ve,Ye]of[[4.49,1.067,-19.52],[12.408,.882,3.4],[8.575,1.072,9.598]]){let tt=Z<0?16202523:5373922,ft=a(be,x,Ie(tt),Te*Z,Ve,Ye);ft.scale.set(.085,.081,.081);let Nt=le(be,Te*Z,Ve+.13,Ye,tt,1.056);ce.push({jewel:ft,glowLight:Nt,s:Z}),c(ie,Te*Z,Ve-.079,Ye,.137,.098)}d(be);let Ne=0,xe=0,se=0,He=0;function pt(Z,Te,Ve){let Ye=se;se=gt(se,Ve==="model"&&Ge.gear?1:0,Z*.857),r.scale.y=.074+.926*se*se*(3-2*se),r.position.y=-1.743*(1-r.scale.y),r.visible=Ve==="model"&&se>.01;let tt=Ne;Ge.dish&&(xe+=Z*.686),Ne=gt(Ne,Ge.dish?v(xe)*1.208:0,Z*.92),s.rotation.y=-.48+Ne;for(let{jewel:ft,glowLight:Nt,s:Ce}of ce){ft.visible=Nt.visible=!!Ge.beacons;let It=Math.pow(.5+.5*v(Te*3.25+Ce*.39),8);Nt.material.opacity=.125+It*.798,ft.material.color.setHex(Ge.alarm?16010270:Ce<0?16202523:5373922),Nt.material.color.copy(ft.material.color)}return{motion:tt!==Ne||Ye!==se,lamps:!!Ge.beacons}}function Ot(Z,Te){let Ve=mt.find(Ye=>Ye.i===Z);return Ve.open=Te??!Ve.open,Ge.lockers=mt.every(Ye=>Ye.open)?1:mt.some(Ye=>Ye.open)?2:0,Ve.open?"\u8D27\u7BB1\u5DF2\u89E3\u9501":"\u8D27\u7BB1\u5DF2\u5408\u62E2"}function Dt(Z){let Te=Le.find(Ve=>Ve.i===Z);return Te.time=0,R(272,856,.326,.043),"\u6C14\u5BC6\u81EA\u68C0\u8FDB\u884C\u4E2D"}function $i(Z){let Te=vt[Z];return Te.pin=!Te.pin,R(337,736,.091,.034),i[Z][0]+(Te.pin?" \xB7 \u4FDD\u6301\u5F00\u542F":Ge.doors?" \xB7 \u5168\u8239\u5E38\u5F00\u4E2D":" \xB7 \u6062\u590D\u611F\u5E94")}function Li(Z,Te){if(Z==="door")return $i(Te);if(Z==="case")return Ot(Te);if(Z==="seal")return Dt(Te);if(Z==="lift")return de.high=!de.high,R(de.high?63:172,de.high?172:63,1.875,.032,"triangle"),de.high?"\u8D27\u68AF\u4E0A\u884C":"\u8D27\u68AF\u4E0B\u884C";if(Z==="ramp")return S.mode=(S.mode+1)%3,["\u767B\u8239\u5F15\u5BFC\u5DF2\u5173\u95ED","\u767B\u8239\u65B9\u5411 \xB7 \u8DDF\u968F\u84DD\u706F","\u79BB\u8239\u65B9\u5411 \xB7 \u8DDF\u968F\u7425\u73C0\u706F"][S.mode];if(Z==="cart")return N((Ge.cart+1)%3),["\u673A\u52A1\u8F66\u5F00\u59CB\u5DE1\u903B","\u673A\u52A1\u8F66\u6B63\u5728\u8DDF\u968F","\u673A\u52A1\u8F66\u539F\u5730\u5F85\u547D"][Ge.cart]}function _c(Z,Te,Ve,Ye){U.setFromCamera({x:Te,y:Ve},Z);let[tt,ft]=Br(Ye.x,Ye.z),Nt=null,Ce=6;function It(Xt,At,Di){let w=U.intersectObject(Xt,!0)[0];w&&w.distance<Ce&&(Ce=w.distance,Nt=[At,Di])}if(ft>5.08)for(let Xt of ee)Xt.i===tt&&(Xt.action==="door"||ft>8.14)&&It(Xt.key,Xt.action,tt);return Ye.distanceTo(I.position)<3.5&&C([Ye.x,Ye.z],[I.position.x,I.position.z],0)&&It(I,"cart",0),Nt}function Br(Z,Te){let Ve=(Math.round(Math.atan2(Z,-Te)/K)+16)%16;return[Ve,Z*v(Ve*K)-Te*T(Ve*K)]}function Xa(Z,Te,Ve,Ye,tt,ft){tt||ge(Z,Te,Ve);let Nt=de.height;de.height=gt(de.height,Number(de.high),Z*.551),ne.position.y=.16+1.787*de.height**2*(3-2*de.height),ye.color.setHex(Nt!==de.height?16756298:7532236),O.color.setHex([6912119,8770815,16758354][S.mode]),ot.forEach((Ce,It)=>{Ce.color.copy(O.color).multiplyScalar(S.mode===0?.211:.16+.96*Math.pow(.5+.5*T(Te*5.43+It*(S.mode===1?1:-1)*.788),3))}),He+=Z*[.36,1,2.9][Ge.fans];for(let Ce of vt){let Xt=function(B,G,q){let z=B.x*v(It)-B.z*T(It),_e=B.x*T(It)+B.z*v(It);return k(z-8.14)<G&&k(_e)<q},It=Ce.i*K,At=!!Ge.doors||Ce.pin||!tt&&(Xt(Ve,1.826,1.128)||Xt(I.position,1.649,.86)||Xt(Ye,1.072,1.09));Ce.open!==At&&(!tt&&Xt(Ve,2.45,2.19)&&R(At?121:274,At?372:107,.38,.025,"triangle"),Ce.open=At);let Di=Ce.t;if(Ce.t=gt(Ce.t,At?1:0,Z*(At?2.985:1.722)),Ce.t!==Di){let B=Ce.t*Ce.t*(3-2*Ce.t);for(let G=0;G<2;G++)Ce.leaf[G].position.x=(2*G-1)*(.471+.823*B),Ce.leaf[G].scale.x=1-.425*B,Ce.leaf[G].visible=B<.999;!Ce.t&&Xt(Ve,3.5,1.412)&&R(148,51,.13,.028)}Ce.pilot.color.setHex(Ce.pin?10344703:Ce.t===1?7990954:Ce.t===0?14719051:16763488);let w=Ge.foot===0?0:Ge.foot===2?.87:.129+.9*Math.pow(.5+.5*T(Te*3.497-Ce.i*D*.375),4);We[Ce.i].color.setHex(Ge.alarm?16735282:7858431).multiplyScalar(Ge.alarm?.6+.39*v(Te*4):w)}for(let Ce of mt)Ce.t=gt(Ce.t,Number(Ce.open),Z*1.08),Ce.lid.rotation.x=-1.741*Ce.t*Ce.t*(3-2*Ce.t),Ce.light.color.setHex(Ce.t===1?8515046:Ce.t?16739377:16757845);for(let Ce of Le)Ce.time>=0&&Ce.time<3&&(Ce.time=Y(3,Ce.time+Z),Ce.hub.rotation.z=Ce.time*D/1.5,Ce.lights.forEach((It,Xt)=>It.color.setHex(Ce.time*4>Xt?7600333:4341307)),Ce.time===3&&(ft(i[Ce.i][0]+" \xB7 \u6C14\u5BC6\u6B63\u5E38"),R(519,889,.227,.046)))}function yc(Z,Te){if(Z==="cart"&&N(Te),Z==="doors")for(let Ve of vt)Ve.pin=!1;if(Z==="lockers")for(let Ve of mt)Ot(Ve.i,!!Te);Ge[Z]=Te}return{state:Ge,change:yc,cycle:Li,deck:Xa,outside:pt,hit:_c,rover:I,cases:mt,bayDoors:vt,hatches:Le,lift:de,ramp:S,get spin(){return He},get angle(){return Ne},get legs(){return se}}}function Xm({cabin:n,group:e,mesh:t,box:i,disc:r,local:s,bake:o,ring:a,line:c,add:l,cushion:h,ball:u,tex:d}){let f=Math.PI,m=[-1,1],x=16772561,g=2435115,p=9605772,b=1053720,M=5658977,y=12236203,C=[],A=[],R=e(n);R.name="Flight control console";let P=[["CABIN","\u8231\u5185\u7167\u660E",["\u591C\u822A","\u6807\u51C6","\u68C0\u4FEE"],"\u8C03\u8282\u8231\u5185\u5DE5\u4F5C\u706F\uFF0C\u5F71\u54CD\u9A7E\u9A76\u8231\u4E0E\u6B65\u884C\u7532\u677F",1],["SCOPE","\u96F7\u8FBE\u91CF\u7A0B",["200 m","500 m","900 m"],"\u6539\u53D8\u4E2D\u592E\u5706\u5F62\u96F7\u8FBE\u7684\u663E\u793A\u8303\u56F4",1],["TRIM","\u8F6C\u5411\u54CD\u5E94",["\u5E73\u7A33","\u7075\u654F"],"\u6539\u53D8\u8F6C\u5411\u901F\u5EA6\u4E0E\u81EA\u52A8\u56DE\u6B63\u7684\u529B\u5EA6",0],["DRIVE","\u5DE1\u822A\u63A8\u529B",["\u4F4E\u901F","\u5DE1\u822A","\u9AD8\u901F"],"\u8BBE\u5B9A\u677E\u5F00\u52A0\u901F\u952E\u540E\u7684\u5DE1\u822A\u901F\u5EA6",1],["GRID","\u80FD\u6E90\u5206\u914D",["\u5747\u8861","\u62A4\u76FE","\u63A8\u8FDB"],"\u9009\u62E9\u62A4\u76FE\u6062\u590D\u6216\u63A8\u8FDB\u50A8\u80FD\u4F18\u5148",0],["PULSE","\u8109\u51B2\u6A21\u5F0F",["\u8FDE\u53D1","\u77ED\u70B9\u5C04"],"\u5207\u6362\u865A\u6784\u5149\u675F\u7684\u8FDE\u53D1\u6216\u4E09\u6B21\u8109\u51B2",0],["TRACK","\u7784\u51C6\u8F85\u52A9",["\u624B\u52A8","\u8F85\u52A9"],"\u5207\u6362\u8BAD\u7EC3\u65E0\u4EBA\u673A\u7684\u65B9\u5411\u8F85\u52A9",1],["HUD","\u98DE\u884C\u663E\u793A",["\u7CBE\u7B80","\u5B8C\u6574"],"\u5207\u6362\u98DE\u884C\u6807\u8BB0\u4E0E\u8FB9\u7F18\u65B9\u5411\u63D0\u793A",1]],v=P.map(O=>O[4]),T=[[0,0,"NIT"],[0,1,"STD"],[0,2,"INS"],[1,0,"200"],[1,1,"500"],[1,2,"900"],[2,0,"LO"],[2,1,"HI"],[-1,0,"RST"],[-1,1,"RST"],[3,0,"17"],[3,1,"32"],[3,2,"56"],[4,0,"BAL"],[4,1,"DEF"],[4,2,"AUX"],[5,0,"RPT"],[5,1,"3X"]],D=[],k=[];function Y(O,S,_,I,F,W){let V=e(R,I,F,W);V.userData={control:O,w:S,h:_},A.push(V)}function J(O){if(O===37)return"\u6307\u793A\u706F\u81EA\u68C0";if(O>=26){let[I,F,W]=Fi[O-26];return F+" \xB7 "+W[vt(O-26)]}if(O<8){let I=P[O];return I[1]+" \xB7 "+I[2][v[O]]}let[S,_]=T[O-8];return S===-1?(_?"\u53F3\u4FA7 05 \u2013 08":"\u5DE6\u4FA7 01 \u2013 04")+" \xB7 \u6062\u590D\u9ED8\u8BA4":P[S][1]+" \xB7 "+P[S][2][_]}function $(O){return O<0?"\u70B9\u51FB\u4EEA\u8868\u63A7\u4EF6\u3000\xB7\u30001 \u2013 8 \u4E3B\u63A7\u3000\xB7\u3000\u5E95\u6392\u4E3A\u5168\u8239\u7CFB\u7EDF":O===37?"\u6307\u793A\u706F\u81EA\u68C0\u3000\xB7\u3000\u77ED\u6682\u70B9\u4EAE\u6307\u793A\u706F\uFF0C\u4FDD\u6301\u6240\u6709\u8BBE\u7F6E":O>=26?J(O)+"\u3000"+Fi[O-26][3]:O<8?J(O)+"\u3000"+P[O][3]:"\u9884\u8BBE\u3000/\u3000"+J(O)}function K(O,S,_,I,F,W,V=512,he=256){let Q=document.createElement("canvas");Q.width=V,Q.height=he;let Me=new fi(Q);Me.colorSpace=en,Me.anisotropy=4;let Se=t(O,new Mn(S,_),new jt({map:Me}),I,F,W);return{ctx:Q.getContext("2d"),texture:Me,face:Se}}let ie=new ar(16768956,1,3.5);ie.position.set(-.578,.287,.055),n.add(ie);let H=new ar(11656703,1.56,2.88);H.position.set(.859,.036,-.535),n.add(H);let fe=new ar(16739120,0,3.51);fe.position.set(0,.56,-1.725),n.add(fe);let Ee=[],Ue=[];i(3158838,0,-1.509,-1.647,3.78,1.098,.147),i(g,0,-1.572,-1.448,2.47,.642,.175);for(let O=-5;O<=5;O++){let S=O*.211;i(b,S,-1.477,-1.336,.199,.35,.05);for(let _=0;_<8;_++)i(_%3?M:g,S,-1.357-_*.03,-1.303,.16,.013,.018);for(let _ of m)r(p,S+.079*_,-1.626,-1.302,.009,.027,f/2)}for(let O of m){i(p,O*1.237,-1.246,-1.348,.059,.648,.149),i(g,O*.681,-1.282,-1.345,.891,.028,.145);for(let S=0;S<8;S++)i(g,O*(1.372+S*.056),-1.278,-1.43,.04,.754,.241)}i(b,0,-.744,-1.361,1.991,.598,.383),i(g,0,-.726,-1.165,1.913,.573,.032);for(let O of m){i(7632758,O*.506,-.43,-1.338,.959,.033,.351),i(9737099,O*.506,-.412,-1.213,.919,.011,.061),i(b,O*.506,-.411,-1.36,.836,.013,.161);for(let S=0;S<37;S++)i(6316897,O*(.114+S*.022),-.401,-1.36,.006,.009,.148);for(let S=0;S<8;S++)r(g,O*(.109+S*.119),-.405,-1.214,.008,.006);for(let S=0;S<4;S++)i(S%2?13872745:b,O*(.898+S*.019),-.443,-1.126,.015,.013,.007,0,0,-.417)}for(let O of m){i(p,0,-.732+O*.292,-1.154,1.943,.016,.036),i(M,O*.948,-.742,-1.153,.028,.583,.044);for(let _=0;_<16;_++)i(g,O*(.248+_*.042),-.449,-1.237,.029,.052,.117);for(let _=0;_<9;_++){let I=O*(.242+_*.081);i(b,I,-.888,-1.127,.072,.12,.067);let F=O<0?8-_:_+9,[W,V,he]=T[F],Q=e(R,I,-.912,-1.088);Q.name="Preset "+F,D[F]={key:Q,time:0};let Me=W<0?10301981:[5328715,3097165,5586993,3228495,6310971,4797226][W];t(Q,h,new dn({map:d.metal,roughness:.5,color:Me})).scale.set(.061,.066,.044);let Se=K(Q,.051,.035,0,0,.023,126,80);Se.ctx.fillStyle=W<0?"#642415":"#171b1d",Se.ctx.fillRect(0,0,126,80),Se.ctx.font="bold 61px monospace",Se.ctx.textAlign="center",Se.ctx.fillStyle="#fff2d8",Se.ctx.fillText(he,63,62,114),k[F]=t(R,new jn(.038,.012,.014),new jt,I,-.858,-1.087),Y(F+8,.078,.129,I,-.904,-1.057),r(b,I,-.99,-1.108,.027,.062,f/2),r(p,I,-.99,-1.067,.021,.025,f/2)}let S=e(R,O*1.141,-.712,-1.273);S.rotation.y=-O*.347,s(O*1.141,-.712,-1.273,-O*.347,()=>{i(g,0,0,0,.409,.534,.316),i(b,0,0,.169,.373,.497,.036);for(let _=0;_<2;_++){let I=(_-.5)*.17,F=e(S,I,.141,.225);F.name="Needle "+Ue.length,Ue.push(F),t(F,new jn(.004,.054,.003),new jt({color:_?10480639:16758629}),0,.018,0),r(p,I,.141,.227,.008,.016,f/2),a(I,.141,.206,.071,.011,p,0),r(b,I,.141,.205,.064,.019,f/2);for(let W=-5;W<=5;W++)s(I,.141,0,0,()=>i(x,0,.049,.221,.003,.009,.003,0,0,0,!0),0,W*.407);for(let W=0;W<3;W++)r(p,I,-.103-W*.045,.209,.016,.044,f/2),i(W===1?16737342:7576765,I+.05,-.103-W*.045,.204,.019,.026,.016,0,0,0,!0)}for(let _=0;_<7;_++)i(3683630,(_-3)*.041,.007,.199,.036,.045,.034),i(_%3?x:5548266,(_-3)*.041,.007,.219,.026,.036,.011,0,0,0,!0)});for(let _=0;_<4;_++){let I=O<0?3-_:4+_,F=O*(.309+_*.178),W=-.637,V=[0,1,3,4].includes(I),he=I===5?15164724:I===3?13217401:12696753;i(b,F,W,-1.136,.17,.349,.042),i(I%3?4210754:4605766,F,W,-1.113,.155,.334,.019);for(let j of m)for(let Xe of m)r(y,F+j*.064,W+Xe*.152,-1.096,.008,.013,f/2),i(g,F+j*.064,W+Xe*.152,-1.089,.011,.002,.002,0,0,j*.66);let Q=K(R,.145,.088,F,-.538,-1.095,304,180);Ee[I]=Q;let Me=e(R,F,-.676,-1.085);Me.name="Control "+I;let Se;if(V){r(g,F,-.676,-1.101,.066,.02,f/2);for(let j=-5;j<=5;j++)s(F,-.676,0,0,()=>i(x,0,.058,-1.084,.002,.009,.003),0,j*.426);Se=()=>{r(p,0,0,.029,.048,.058,f/2),r(b,0,0,.057,.039,.017,f/2);for(let j=0;j<18;j++)s(0,0,0,0,()=>i(M,0,.047,.032,.009,.007,.047),0,j*f/9);i(he,0,.019,.067,.008,.036,.003,0,0,0,!0)}}else{i(b,F,-.676,-1.093,.077,.14,.028),r(p,F,-.676,-1.075,.034,.031,f/2);for(let j of m)c(p,[F+j*.056,-.738,-1.097],[F+j*.056,-.72,-1.037],.006),c(p,[F+j*.056,-.72,-1.037],[F+j*.056,-.634,-1.037],.006),c(p,[F+j*.056,-.634,-1.037],[F+j*.056,-.615,-1.097],.006);Se=()=>{r(p,0,0,.048,.013,.1,f/2),l(h,he,0,0,.093,.061,.029,.052),i(b,0,0,.12,.026,.006,.003)}}let ae=t(R,new jn(.076,.012,.014),new jt,F,-.776,-1.092);C[I]={build:Se,pivot:Me,indicator:ae,rotary:V,from:0,to:0,age:1},Y(I,.174,.352,F,-.637,-1.033)}}let nt=[],Ge=["\u98CE\u673A","\u5BFC\u706F","\u8231\u95E8","\u8B66\u62A5","\u5C0F\u8F66","\u6295\u5F71","\u7535\u53F0","\u7167\u660E","\u5929\u7EBF","\u822A\u706F","\u8D27\u7BB1","\u706F\u68C0"],vt=()=>0,mt=()=>{},ee=0;i(M,0,-1.129,-1.163,1.977,.204,.135),i(b,0,-1.126,-1.087,1.924,.172,.028);for(let O of m)for(let S of m)r(p,O*.974,-1.128+S*.083,-1.087,.009,.015,f/2);for(let O=0;O<12;O++){let S=(O-5.5)*.157;i(4672844,S,-1.128,-1.061,.147,.149,.032),i(b,S,-1.147,-1.037,.136,.094,.029);let _=e(R,S,-1.147,-1.022);_.name="Utility "+O,t(_,h,new dn({color:O===3?16541499:9013890,map:d.metal,roughness:.369})).scale.set(.12,.087,.05);let W=K(_,.104,.068,0,0,.026,220,136).ctx;W.fillStyle=O===3?"#872e13":O===11?"#724c1e":"#1e262b",W.fillRect(0,0,220,136),W.textAlign="center",W.fillStyle="#fff2ce",W.font="bold 74px sans-serif",W.fillText(Ge[O],110,97,210);let V=t(R,new jn(.075,.015,.012),new jt,S,-1.074,-1.04);Y(26+O,.152,.154,S,-1.129,-.992),nt.push({pivot:_,led:V,t:0})}function ce(O,S){vt=O,mt=S;for(let[_,I]of nt.entries())Le(_,I)}function Le(O,S){let _=vt(O);S.led.material.color.setHex(ee>0?16772531:S.t>0?16777215:_?O===3?16731169:_===2?16757833:6610943:3358785)}i(g,0,-.64,-1.108,.427,.397,.127),i(b,0,-.64,-1.039,.402,.358,.021);for(let O of m)for(let S of m)r(p,O*.191,-.639+.164*S,-1.019,.006,.016,f/2);let We=K(R,.369,.31,0,-.634,-1.021,512,430),Ie=K(R,.375,.112,0,-.932,-1.118,564,168);o(R);function Qe(O,S=!1){let[_,I,F]=P[O],W=v[O],V=C[O];V.from=V.pivot.rotation[V.rotary?"z":"x"],V.to=V.rotary?(1-W)*1.27:W?-.66:.66,V.age=S?1:0;let he=W?"#a2ebff":"#ffc16c";V.indicator.material.color.set(he);let{ctx:Q,texture:Me}=Ee[O];Q.fillStyle="#111516",Q.fillRect(0,0,304,180),Q.textAlign="center",Q.font="bold 33px monospace",Q.fillStyle="#b6aca0",Q.fillText("0"+(O+1)+"  "+_,152,37),Q.fillStyle="#fff3d9",Q.font="bold 45px sans-serif",Q.fillText(I,152,96,277),Q.fillStyle=he,Q.font="bold 48px sans-serif",Q.fillText(F[W],152,157),Me.needsUpdate=!0}for(let O=0;O<8;O++)Qe(O,!0),C[O].build(),o(C[O].pivot);let gt=e(n,0,-.46,-.694),U=[],le=e(gt),te=e(gt);i(g,0,-.026,-.065,.141,.12,.207),r(g,0,0,-.137,.053,.477,f/2),r(p,0,0,-.031,.062,.053,f/2),r(2697771,0,0,.009,.049,.043,f/2);for(let O=-2;O<=2;O++)i(O?p:14723925,0,O*.009,.034,.059-.004*O*O,.003,.003);for(let O of m){c(M,[.042*O,0,0],[.214*O,.039,.047],.022),c(g,[.042*O,-.027,0],[.216*O,.016,.049],.017);let S=O*.208,_=e(gt,S,.062,.048);_.rotation.set(-.141,0,O*.093,"YXZ"),U.push(t(_,new Un(.018,.018,.014,24),new dn({color:11874838,roughness:.39}),0,.1,0)),s(S,.062,.048,0,()=>{r(b,0,0,0,.026,.173);for(let I=-5;I<=5;I++)r(I%2?g:1578265,0,.013*I,0,.028,.006);r(p,0,.089,0,.028,.017),o(le),l(u,3419948,O*.024,-.022,.036,.052,.076,.041),l(h,5720899,O*.032,-.029,.064,.063,.082,.026);for(let I=0;I<4;I++){let F=.027-I*.024,W=.0125-I*63e-5;l(u,4800312,-O*.015,F,.024,.039,W,.018),l(u,2696225,-O*.036,F,.004,.017,W,.027),i(9667188,-O*.004,F+.007,.039,.026,.002,.004)}l(u,5523002,-O*.017,.016,.052,.022,.047,.017,0,0,-O*.598);for(let I=0;I<3;I++)i(2762534,O*(.019+I*.014),-.026,.078,.003,.049,.002);s(O*.049,-.094,.065,0,()=>{r(2170656,0,0,0,.061,.078);for(let I of[-.031,.032])r(p,0,I,0,.062,.008);r(10898724,0,-.146,0,.081,.227);for(let I=0;I<6;I++)r(I===2?13022363:8993819,0,-.049-I*.019,0,.084,.009)},-.61,O*.484),o(te)},-.141,O*.093)}let re=new qr,ne=new Rt;function ye(O,S,_){re.setFromCamera({x:S,y:_},O);let{origin:I,direction:F}=re.ray.applyMatrix4(ne.copy(R.matrixWorld).invert());for(let{position:W,userData:V}of A){let he=(W.z-I.z)/F.z;if(he>0&&Math.abs(I.x+he*F.x-W.x)<=V.w/2&&Math.abs(I.y+he*F.y-W.y)<=V.h/2)return V.control}return-1}function ue(O){if(O>=26)return nt[O-26].t=.22,O===37?ee=1.45:mt(O-26),J(O);if(O<8)v[O]=(v[O]+1)%P[O][2].length,Qe(O);else{let[S,_]=T[O-8];if(D[O-8].time=.226,S<0)for(let I=_*4;I<_*4+4;I++)v[I]=P[I][4],Qe(I);else v[S]=_,Qe(S)}return J(O)}function de(O,S,_,I,F,W,V){ie.intensity=[.36,2.43,4.37][v[0]],H.intensity=[.26,1.37,2.56][v[0]],ie.color.setHex(v[0]?16769468:16738373),fe.intensity=W*8+F*1.46;for(let he of U)he.position.y=.101-F*.008,he.material.emissive.setRGB(F*.934,F*.086,F*.014);gt.visible=!V,gt.rotation.z=-S*.34+I*.085,gt.rotation.x=_*.2,gt.position.y=-.46+_*.035,gt.position.z=-.694+_*.034+F*.009,ee=Math.max(0,ee-O),nt.forEach((he,Q)=>{he.pivot.position.z=-1.022-.019*Math.min(1,he.t*12),Le(Q,he),he.t=Math.max(0,he.t-O)}),D.forEach((he,Q)=>{let[Me,Se]=T[Q];he.key.position.z=-1.088-.024*Math.min(1,he.time*12),k[Q].material.color.setHex(ee>0?16772531:he.time>0?16774351:Me<0?16540212:v[Me]===Se?Me%2?16299356:6414847:4081479),he.time=Math.max(0,he.time-O)});for(let[he,Q]of C.entries()){Q.indicator.material.color.setHex(ee>0?16772531:v[he]?10677247:16761196),Q.age=Math.min(1,Q.age+O*7.4);let Me=Q.age*(2-Q.age);Q.pivot.rotation[Q.rotary?"z":"x"]=Q.from+(Q.to-Q.from)*Me}}function ot({contacts:O,speed:S,hp:_,boost:I,heat:F,wave:W,kills:V,clock:he,roll:Q,offline:Me,locked:Se}){let ae=[S/108,I,_/100,F];Ue.forEach((Be,N)=>Be.rotation.z=1.919-3.838*ae[N]);let{ctx:j}=We,Xe=[200,500,900][v[1]];j.fillStyle="#030f12",j.fillRect(0,0,512,430),j.lineWidth=2,j.strokeStyle="#25635e",j.font="bold 20px monospace";for(let Be of[40,80,120,160])j.beginPath(),j.arc(182,215,Be,0,f*2),j.stroke();for(let Be=0;Be<12;Be++){let N=Be*f/6;j.beginPath(),j.moveTo(182,215),j.lineTo(182+160*Math.cos(N),215+160*Math.sin(N)),j.stroke()}j.strokeStyle="#61cdb2",j.lineWidth=3,j.beginPath(),j.moveTo(182,215),j.lineTo(182+159*Math.cos(he*1.7),215+159*Math.sin(he*1.7)),j.stroke(),j.fillStyle="#a9fff1",j.beginPath(),j.moveTo(182,202),j.lineTo(190,225),j.lineTo(174,225),j.fill();for(let[Be,N]of O)Math.hypot(Be,N)<Xe&&(j.fillStyle="#ff8253",j.fillRect(175+Be*160/Xe,208-N*160/Xe,14,14));j.fillStyle="#aefce5",j.font="bold 26px monospace",j.fillText(Me?"DOCKED":"SCAN   "+Xe+" M",22,34),[["VEL",Math.round(S)],["DEF",Math.round(_)],["AUX",Math.round(I*100)],["TMP",Math.round(F*100)]].forEach(([Be,N],ge)=>{j.fillStyle="#91baae",j.fillText(Be,363,59+89*ge),j.fillStyle=ge===3&&N>79?"#ff7743":"#b7fff4",j.font="bold 37px monospace",j.fillText(N,363,101+ge*89),j.font="bold 26px monospace"}),j.fillStyle="#80dabc",j.fillText("WAVE "+String(W).padStart(2,"0")+"    /    HITS "+V,20,410),We.texture.needsUpdate=!0;let ve=Ie.ctx;ve.fillStyle="#0a1019",ve.fillRect(0,0,564,168),ve.font="bold 33px monospace",ve.fillStyle="#b1e6ff",ve.fillText("BANK "+Math.round(-Q*180/f)+"\xB0",13,40);for(let Be=0;Be<28;Be++)ve.fillStyle=F*28>Be?Be>20?"#ff7354":"#fac371":"#373536",ve.fillRect(16+Be*19,66,14,32);ve.fillStyle="#ffdc9a",ve.fillText(Se?"THERMAL HOLD":"DRIVE  "+["LO","CRUISE","HI"][v[3]],13,145),Ie.texture.needsUpdate=!0}return{state:v,connect:ce,controlData:P,brief:J,legend:$,cycle:ue,pick:ye,screens:ot,animate:de,yoke:gt,gloves:te,deck:R,targets:A}}var Xl=new L;function Hi(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Xl.copy(e),Xl[i]=0,Xl.normalize();let l=.5*o/(o+a),h=1-Xl.angleTo(n)/c;return Math.sign(Xl[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Iu=class n extends jn{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new L,l=new L,h=new L(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,x=new L,g=.5/o;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*s,u[p+1]=h.y*Math.sign(c.y)+l.y*s,u[p+2]=h.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[b+0]=Hi(x,l,"z","y",s,i),f[b+1]=1-Hi(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),f[b+0]=1-Hi(x,l,"z","y",s,i),f[b+1]=1-Hi(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),f[b+0]=1-Hi(x,l,"x","z",s,e),f[b+1]=Hi(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),f[b+0]=1-Hi(x,l,"x","z",s,e),f[b+1]=1-Hi(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),f[b+0]=1-Hi(x,l,"x","y",s,e),f[b+1]=1-Hi(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),f[b+0]=Hi(x,l,"x","y",s,e),f[b+1]=1-Hi(x,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function Ud(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new Ft,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in s){let u=qm(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=qm(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function qm(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new wn(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var oe=n=>document.getElementById(n),_n=L,me=Math.PI,wt=me*2,{sin:Je,cos:ut,abs:rn,min:ti,max:nn}=Math,tn=Sa.clamp,Nd=444;function $e(){return Nd=16807*Nd%2147483647,Nd/2147483647}function F2(){try{return new Au({antialias:!0,alpha:!1})}catch(n){throw oe("loading").textContent="\u8BF7\u5728\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u4E2D\u5F00\u542F\u786C\u4EF6\u52A0\u901F",n}}var mn=F2(),Bn=mn.domElement;document.body.prepend(Bn);mn.autoClear=!1;var Ji=new Xr,Fa=new Xr,Ps=new Xr,yn=new Xr,Ke=new zn(41,1,.08,1600),Yl=Ke.clone(),ys=Ke.clone(),B2=new Fl,Wn={};await Promise.all(["sky","metal","world","armor","patina","grating","alloy","lining"].map(async n=>{let e=Wn[n]=await B2.loadAsync(globalThis.files?.[n]||n+".jpg");e.colorSpace=n==="patina"?hr:en,e.anisotropy=Math.min(8,mn.capabilities.getMaxAnisotropy()),e.wrapS=e.wrapT=us}));function Et(n,e,t,i=0,r=0,s=0){let o=new An(e,t);return n.add(o),o.position.set(i,r,s),o}function Qt(n,e=0,t=0,i=0){let r=new Oi;return n.add(r),r.position.set(e,t,i),r}var Ba=n=>new jt({color:n}),Ku=new Sr(1,32,20),sp=new jn,op=new Un(1,1,1,28),i1=new _n(0,1,0);function ap(n,e=1){n.add(new ga(12901375,7695494,1.14*e));for(let[t,i,r,s,o]of[[-7,8,-3,16769727,3.25],[5,1,2,8966143,1.36],[1,-4,-6,11979775,.48]]){let a=new xa(s,o*e);a.position.set(t,i,r),n.add(a)}}ap(Ji);ap(Ps,.55);ap(yn,.29);var Fu=document.createElement("canvas");Fu.width=Fu.height=128;var lp=Fu.getContext("2d"),r1=lp.createRadialGradient(64,64,0,64,64,64);for(let[n,e]of[[0,"#ffffffff"],[.12,"#ffffffb5"],[.4,"#ffffff39"],[1,"#ffffff00"]])r1.addColorStop(n,e);lp.fillStyle=r1;lp.fillRect(0,0,128,128);var ka=new fi(Fu),Fd=new Map;function Dr(n,e,t,i,r,s,o=1){let a=r+":"+o;Fd.has(a)||Fd.set(a,new fs({map:ka,color:r,depthWrite:!1,transparent:!0,opacity:o,blending:lr}));let c=new Ws(Fd.get(a));return n.add(c),c.position.set(e,t,i),c.scale.setScalar(s),c}var O2=Et(Fa,new Sr(1050,64,32),new jt({side:Vn,map:Wn.sky}));for(let n=0;n<3;n++){let e=[];for(let i=0;i<[15500,3e3,550][n];i++){let r=$e()*wt,s=Math.acos($e()*2-1);e.push(740*Je(r)*Je(s),740*ut(s),740*ut(r)*Je(s))}let t=new Ft;t.setAttribute("position",new rt(e,3)),Fa.add(new _l(t,new sa({size:[1,1.45,2.5][n],sizeAttenuation:!1,transparent:!0,opacity:[.48,.82,1][n],color:[11915262,16772566,16777215][n]})))}var nc=Qt(Fa),z2=Et(nc,new Sr(108,96,64),new Dn({uniforms:{map:{value:Wn.world},tint:{value:new ct(16777215)}},vertexShader:"varying vec3 N;varying vec2 U;void main(){N=normalMatrix*normal;U=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 N;varying vec2 U;uniform sampler2D map;uniform vec3 tint;
 void main(){vec3 n=normalize(N);float l=dot(n,normalize(vec3(-.86,.48,-.24)));
 vec3 c=texture2D(map,U).rgb*(.042+max(0.,l)*1.55)+vec3(.002,.006,.019);
 c+=pow(1.-max(0.,dot(n,normalize(vec3(-.34,-.15,1.)))),3.)*vec3(.18,.59,1.)*smoothstep(-.33,.7,l);
 gl_FragColor=vec4(c*tint,1.);
 #include <colorspace_fragment>
 }`}));Dr(nc,0,0,0,4355838,346,.49);var hn=new Iu(1,1,1,1,.118),on=Qt(Ji),un=15065555,Ur=10701109,X=9409427,Ae=3817540,ze=1448737,Fe=11842732,On=12949842,Oa=[],Lu=new Rt;function Pe(n,e,t,i,r,s=0,o=0){let a=Lu;Lu=a.clone().multiply(new Rt().makeRotationFromEuler(new kn(s,i,o,"YXZ")).setPosition(n,e,t)),r(),Lu=a}function Lt(n,e,t,i,r,s=1,o=1,a=1,c=0,l=0,h=0,u=!1){let d=new Rt().makeRotationFromEuler(new kn(c,l,h,"YXZ")).scale(new _n(s,o,a)).setPosition(t,i,r);Oa.push({g:n,c:e,mat:d.premultiply(Lu),light:u})}var E=(...n)=>Lt(sp,...n),we=(n,e,t,i,r,s,...o)=>Lt(op,n,e,t,i,r,s,r,...o);function _t(n,e,t,i){let r=new _n(...e),s=new _n(...t),o=r.clone().lerp(s,.5),a=new kn().setFromQuaternion(new zi().setFromUnitVectors(i1,s.clone().sub(r).normalize()),"YXZ");we(n,...o.toArray(),i,r.distanceTo(s),a.x,a.y,a.z)}function Yn(n){for(let e of[!1,!0]){let t=Oa.filter(a=>a.light===e),i=new Map,r=e?new jt:n===yn?new dn({map:Wn.metal,roughness:.67,metalness:.142,side:$n}):new dn({map:Wn.metal,metalness:.25,roughness:.56,side:$n}),s=[],o=[];for(let a of t)if(a.g===sp||a.g===op||a.g===Ku||a.g===hn)i.has(a.g)||i.set(a.g,[]),i.get(a.g).push(a);else{let c=a.g.index?a.g.toNonIndexed():a.g.clone();c.applyMatrix4(a.mat);let l=c.attributes.position.count,h=new ct(a.c),u=new Float32Array(l*3);for(let d=0;d<l;d++)h.toArray(u,d*3);c.setAttribute("color",new wn(u,3)),(a.g.armor&&n===on?o:s).push(c)}if(o.length){let a=r.clone();a.map=Wn.armor,a.bumpMap=Wn.armor,a.bumpScale=.024,a.roughness=.69,a.vertexColors=!0,Et(n,Ud(o),a)}if(s.length){let a=r.clone();a.vertexColors=!0,Et(n,Ud(s),a)}for(let[a,c]of i){let l=new xl(a,r,c.length);c.forEach((h,u)=>{l.setMatrixAt(u,h.mat),l.setColorAt(u,new ct(h.c))}),n.add(l)}}Oa=[]}var k2=0;function Du(n,e,t){let i=new Ft,r=[],s=[];function o(c,l,h){for(let u of[c,l,h])r.push(...u),s.push((u[0]+u[1])*.19,u[2]*.19)}let a=n.map(([c,l,h])=>[c,l-e,h]);for(let c=1;c<n.length-1;c++)o(n[0],n[c],n[c+1]);for(let c=1;c<n.length-1;c++)o(a[0],a[c+1],a[c]);if(n.forEach((c,l)=>{let h=(l+1)%n.length;o(c,a[l],a[h]),o(c,a[h],n[h])}),n.length===4&&e>.09){let c=k2++*37%64,l=[0,1,2,0,2,3],h=[];for(let u of l)h.push((c%8+([1,2].includes(u)?.998:.002))/8,(Math.floor(c/8)+(u>1?.998:.002))/8);for(let u=0;u<12;u++)s[u]=h[u];for(let u=12;u<s.length;u++)s[u]*=.17;i.armor=!0}i.setAttribute("position",new rt(r,3)),i.setAttribute("uv",new rt(s,2)),i.computeVertexNormals(),Lt(i,t,0,0,0)}function Jl(){let n=$e();return n<.033?10112317:n<.048?13149551:n<.1?9867658:n<.3?12368562:[un,14013644,15854556,13223872][Math.floor($e()*4)]}function Mt(n,e,t,i,r,s,o=me/2,a=0){Lt(new ua(i,r,6,36),s,n,e,t,1,1,1,o,a)}function V2(n,e,t,i,r,s){for(let o=0;o<s;o++)E([X,Ae,Fe,ze,un][o%5],n+i*($e()-.5),e+.068,t+r*($e()-.5),.065+$e()*.21,.07+$e()*.22,.11+$e()*.47)}we(Ae,0,0,0,12.24,1.38);for(let n of[0,me])Pe(0,0,0,0,()=>{Lt(new Un(2.15,12.56,1.43,96),5264467,0,1.36,0);let e=t=>2.5-.143*t;for(let t=0;t<52;t++){let i=t*wt/52,r=(t+1)*wt/52,s=2.22;for(let o=0;o<5;o++){let a=o===4?12.76:4.3+o*2.02+$e()*.94,c=$e()*.088,l=(h,u)=>[Je(h)*u,e(u)+c,ut(h)*u];Du([l(i+.0015,s),l(i+.0015,a),l(r-.0015,a),l(r-.0015,s)],.16,Jl()),s=a+.034}Pe(0,0,0,(i+r)/2,()=>{for(let o=0;o<10;o++){let a=3.1+$e()*9.36,c=($e()-.5)*a*.086;E(o%3?Fe:Ae,c,e(a)+.1,a,.08+$e()*.18,.046,.075+$e()*.34,.142)}t%4===0&&(E(ze,0,1.32,8.6,.83,.12,2.26,.14),V2(0,1.47,8.42,.71,1.72,16))})}we(X,0,2.15,0,2.52,.41),we(un,0,2.41,0,2.23,.23),Mt(0,2.55,0,1.84,.11,Ae),we(Fe,0,2.59,0,1.66,.22),we(ze,0,2.72,0,.9,.12),Mt(0,2.78,0,.94,.074,un);for(let t=0;t<8;t++)E(X,0,2.8,0,1.81,.07,.056,0,t*me/8);for(let t of[-1,1]){E(X,t*.44,2.99,-.55,.48,.5,1.5);for(let i of[2.89,3.15])_t(Ae,[t*.44,i,-1],[t*.44,i,-4.16],.083),_t(Fe,[t*.44,i,-1],[t*.44,i,-2.52],.139)}},0,n);for(let n=0;n<144;n++)Pe(0,0,0,n*wt/144,()=>{E(Ae,0,0,12.26,.53,1.24,.33);for(let e=0;e<5;e++)E(e%3?X:Fe,$e()*.38-.19,$e()*.92-.46,12.47,.19+$e()*.27,.08+$e()*.21,.22+$e()*.32);(n<19||n>125)&&(E(ze,0,0,12.78,.59,1.28,.22),E(4833279,0,0,12.92,.557,.94,.1,0,0,0,!0),E(14680063,0,0,12.99,.53,.59,.08,0,0,0,!0),n%2===0&&Dr(on,Je(n*wt/144)*13.14,0,ut(n*wt/144)*13.14,2665471,4.9,.73))});for(let n of[-1,1]){Pe(n*10.56,0,0,n*me/2,()=>{E(X,0,0,-2.9,4.15,2.44,10);for(let t=0;t<10;t++)E(Jl(),0,1.75-.057*t,-6.8+t*.96,3.95,.26,.924,.05);we(Fe,0,0,2.2,1.53,1.33,me/2),we(Ae,0,0,2.95,1.22,.22,me/2),Mt(0,0,3.1,1.26,.15,un,0),we(X,0,0,3.11,.94,.13,me/2);for(let t=0;t<8;t++)E(Ae,0,0,3.2,1.79,.1,.09,0,0,t*me/8)});let e=(t,i,r)=>[n*(1.46+(1.49+(22-t)*.473)*i),r,-t];Du([e(6,0,.59),e(6,1,.59),e(22,1,.59),e(22,0,.59)],1.28,Ae);for(let t=0;t<9;t++)for(let i=0;i<3;i++){let r=6+t*1.78,s=ti(22,r+1.735),o=i/3+.007,a=(i+1)/3-.007,c=1.62-(r-6)*.056;Du([e(r,o,c),e(r,a,c),e(s,a,c-.1),e(s,o,c-.1)],c-.49,Jl()),Du([e(r,o,-.65),e(r,a,-.65),e(s,a,-.65),e(s,o,-.65)],.42,Jl())}for(let t=0;t<35;t++)E(t%3?X:Fe,n*1.46,$e()*.66-.33,-8-t*.393,.31,.21,.33),E(Ae,n*(3+(14-t*.393)*.473),0,-8-t*.393,.19,.74,.31,0,n*.43);for(let t of[11.94,16.92]){let i=n*(t>14?3.14:4.21),r=1.7-(t-6)*.056;we(ze,i,r,-t,1.03,.088);for(let s=0;s<115;s++)$e()}E(ze,n*2.17,.07,-22,.86,.49,.14),E(16771786,n*2.17,.07,-22.09,.54,.21,.13,0,0,0,!0),Dr(on,n*2.17,.07,-22.25,16768424,1.72)}E(Ae,0,0,-9.34,2.82,2.65,7.67);for(let n=0;n<9;n++)E(Jl(),0,1.91-n*.051,-5.71-n*.83,2.68,.32,.79,-.06);for(let n of[-1,1])_t(X,[n,1.82,-5],[n,1.48,-13],.09);for(let n=0;n<6;n++){let e=(n%3-1)*3.33,t=(n<3?5.91:9.12)-rn(e)*.14,i=2.71-.143*Math.hypot(t,e);Pe(e,i,t,0,()=>{we(Ae,0,0,0,1.62,.14),we(ze,0,.1,0,1.31,.18),Mt(0,.19,0,1.36,.12,X),Mt(0,.19,0,1.19,.046,Fe);for(let r=-7;r<=7;r++)E(5593953,r*.145,.214,0,.048,.042,2*Math.sqrt(1.33-(r*.145)**2));for(let r=-2;r<=2;r++)E(Ae,0,.234,r*.41,2*Math.sqrt(1.35-(r*.41)**2),.06,.081)},.14)}_t(Fe,[5.6,0,-4.23],[11.06,0,-8.67],1.68);Pe(11.05,0,-9.48,0,()=>{we(un,0,0,0,1.84,5.2,me/2);for(let n=0;n<8;n++)Mt(0,0,2.53-n*.719,1.833,n%3?.04:.105,n%3?X:Fe,0);for(let n=0;n<10;n++){let e=n*wt/10;_t(X,[1.8*Je(e),1.8*ut(e),-2.56],[1.154*Je(e),1.154*ut(e),-5.238],.079)}for(let n=0;n<3;n++)Mt(0,0,-2.61-1.31*n,1.77-.33*n,.102,un,0);for(let n=0;n<3;n++)E(X,0,0,-5.25,2.24,.085,.07,0,0,n*me/3);we(ze,0,0,-5.29,.42,.066,me/2)});we(Ae,-6.45,1.77,-4.8,1.44,.45);we(un,-6.45,2.04,-4.8,1.18,.22);E(X,-6.45,2.76,-4.8,.64,1.53,.77);var ju=Qt(on,-6.45,3.92,-4.8);ju.name="Rotating sensor dish";ju.rotation.y=-.48;var G2=Oa;Oa=[];Pe(0,0,0,0,()=>{Lt(new Sr(3.74,42,12,0,wt,0,.72),un,0,-3.74,0),Mt(0,-.918,0,2.46,.071,X);for(let n=0;n<12;n++)_t(Fe,[0,0,0],[2.46*Je(n*me/6),-.918,2.46*ut(n*me/6)],.04);_t(Ae,[0,0,0],[0,-1.48,0],.092),we(Fe,0,-1.46,0,.26,.27);for(let n=1;n<4;n++){let e=n*.175;Mt(0,3.74*ut(e)-3.74,0,3.74*Je(e),.028,X)}for(let n=0;n<4;n++){let e=me*.5*n;_t(X,[1.16*Je(e),-.19,1.16*ut(e)],[0,-1.52,0],.037)}},2.19);Yn(ju);Oa=G2;for(let n of[-1,1]){for(let e=0;e<4;e++){let t=n*(2.87+e*.2);_t(e%2?Fe:X,[t,1.41,-12.88],[t,1.24,-14.92],.051),_t(e%2?Fe:X,[t,1.24,-14.92],[t-n*.58,1.15,-15.68],.051)}for(let e=0;e<12;e++){let t=9+e;E(e%4?Fe:Ae,n*1.69,1.75-(t-6)*.056,-t,.14,.05,.34)}}function H2(n,e,t,i,r){Pe(n,e,t,0,()=>{E(ze,0,0,0,i,.14,r);for(let s of[-1,1])E(X,s*i*.51,.084,0,.056,.147,r+.14),E(Fe,0,.093,s*r*.51,i+.08,.105,.066);for(let s=0;s<3;s++){let o=i*(s-1)*.24;_t(s===1?7561290:X,[o,.114,-r*.45],[o,.114,r*.415],.053);for(let a of[-.34,.11,.39])E(Ae,o,.124,r*a,.142,.137,.054)}for(let s=0;s<5;s++){let o=(s%2?-.29:.29)*i,a=(s-2)*r*.17;E(X,o,.15,a,.22,.15,.22),E(Ae,o,.239,a,.14,.03,.13)}})}for(let n=0;n<52;n++)Pe(0,0,0,(n+.5)*wt/52,()=>{Pe(0,1.36,8.6,0,()=>{if([7,10,17,21,31,35,40,43,46].includes(n)&&H2(0,.08,.61,.79,2.03),n%3!==0){for(let e of[-1,1])E(n%4?X:Fe,e*.055,.128,1.56,.059,.057,2.58);for(let e=0;e<3;e++)E(Fe,0,.148,.38+e*.97,.217,.059,.083)}for(let e=0;e<3;e++)E(n%3?Ae:Fe,(e-1)*.22,.123,3.85,.17,.082,.36)},.141)});for(let n of[-1,1]){for(let e=0;e<4;e++){let t=n*(5.52+e*.17);_t(e%2?X:Ae,[t,1.84,1.74],[t,1.56,5.96],.062),_t(X,[t,1.56,5.96],[t+n*1.36,1.22,7.6],.062)}for(let e=0;e<11;e++){let t=-9.25-e*1.07,i=n*(2.73+(22+t)*.467),r=1.7+(t+6)*.056;E(Ae,i,r,t,.285,.107,.57,0,n*.432),E(Fe,i,r+.06,t,.171,.046,.38,0,n*.432);for(let s=0;s<3;s++){let o=n*(1.7+s*.1);E(e%4===1?X:Fe,o,r-.023,t,.058,.08,1.056,-.056)}}for(let e=0;e<3;e++)_t(e===1?Fe:X,[n*1.285,e*.19-.22,-13.32],[n*1.285,e*.19-.22,-21.84],.038);for(let e=0;e<12;e++){let t=e*me/6;E(X,n*13.53,1.073*Je(t),1.073*ut(t),.17,.143,.16,-t)}Pe(n*9,1.64,0,n*me/2,()=>{for(let e of[-1,1]){E(Ae,e*1.51,0,0,.37,.12,6,.054);for(let t=0;t<22;t++)E(Fe,e*1.51,.117-(t-11)*.014,(t-11)*.26,.29,.075,.094)}},.049)}for(let n=0;n<22;n++){let e=wt*n/22;Pe(11.05,0,-9.48,0,()=>{E(n%5?Fe:Ur,0,1.835,1.18,.431,.078,1.13),E(n%3?X:Fe,0,1.836,-1.4,.446,.083,1.53);for(let t of[-2.3,-1.52,.42,1.84])E(Ae,0,1.89,t,.137,.033,.071)},0,e)}for(let n=0;n<6;n++){let e=(n%3-1)*3.33,t=(n<3?5.91:9.12)-rn(e)*.14,i=2.71-.143*Math.hypot(t,e);Pe(e,i,t,0,()=>{for(let r=-13;r<=13;r++)E(5528417,0,.251,r*.081,2*Math.sqrt(1.34-(r*.081)**2),.024,.017);for(let r=0;r<16;r++){let s=r*wt/16;E(Fe,1.36*Je(s),.315,1.36*ut(s),.089,.085,.091,0,s)}},.14)}for(let n=0;n<132;n++){let e=n*2.4,t=3.6+$e()*8.45;Pe(0,0,0,e,()=>Pe(0,2.635-.143*t,t,0,()=>{E(X,0,0,0,.32,.066,.46),E(Fe,0,.041,0,.263,.034,.382);for(let i=0;i<4;i++)E(Ae,0,.062,(i-1.5)*.071,.171,.021,.031)},.142))}function W2(n,e,t){Pe(n,e,t,0,()=>{we(2104862,0,0,0,.972,.129);for(let[i,r,s,o]of[[1.01,.073,.048,X],[.94,.093,.024,Fe],[.875,.08,.025,ze]])Mt(0,r,0,i,s,o);for(let i=0;i<24;i++)Pe(0,0,0,i*wt/24,()=>{E(i%3?X:Ae,0,.101,.895,.093,.057,.087),i%2===0&&we(Fe,0,.144,.895,.019,.033)});for(let i=0;i<4;i++){let r=(i-1.5)*.231;we(i%2?7496532:X,r,.15,0,.087,1.25,me/2);for(let s of[-.52,-.17,.43])we($u,r,.15,s,.113,.049,me/2);Nr(i===1?10843982:4540233,[[r,.215,-.606],[r-.08,.277,-.375],[r+.12,.278,.12],[r+.066,.225,.58]],.026)}for(let i of[-1,1]){E(X,i*.607,.14,0,.257,.16,.782);for(let r=0;r<6;r++)E(Ae,i*.607,.239,r*.103-.282,.19,.035,.05);for(let r of[-1,1]){let s=i*.456,o=r*.568;we(X,s,.145,o,.151,.142),we(ze,s,.228,o,.099,.041),we(Fe,s,.262,o,.056,.057)}}},-.056)}var $u=4868934;for(let n of[-1,1]){for(let e of[11.94,16.92])W2(n*(e>14?3.14:4.21),1.715-(e-6)*.056,-e);for(let e=0;e<13;e++){let t=9+e*.97,i=n*(2.993+(22-t)*.473);Pe(i,0,-t,n*.442,()=>{E(2105893,0,-.052,0,.134,1.176,1.092);for(let r=0;r<3;r++){E(r%2?X:$u,n*.078,.246-r*.275,0,.09,.09,.966);for(let s of[-1,1])E(10459276,n*.145,.246-r*.275,s*.341,.104,.145,.066)}E(X,n*.157,.058,-.074,.131,.472,.313);for(let r=0;r<4;r++)E(Ae,n*.224,.205-.102*r,-.073,.037,.057,.244)})}for(let e=0;e<8;e++){let t=-6.043-e*.929;Pe(n*.808,2.06-e*.057,t,0,()=>{E(X,0,0,0,.706,.111,.772),E(Fe,0,.067,0,.64,.066,.699);for(let i of[-1,1])for(let r of[-1,1])we(Ae,r*.261,.104,i*.29,.029,.017);if(e%2===0)for(let i=0;i<7;i++)E(Ae,0,.111,i*.079-.237,.432,.027,.047)},-.056)}for(let e of[-1,1]){let t=n*(1.83+.045*e);Nr(X,[[t,1.28,-13.42],[t,1.167,-15.09],[t+n*.22,.997,-18.388],[t+n*.54,.883,-19.02]],.034)}for(let e=0;e<6;e++){let t=n*(5.313+e*.159);Nr(e%3?X:7431254,[[t,1.904,2.33],[t,1.72,4.38],[t+.37*n,1.525,5.56],[t+.51*n,1.386,6.05]],.044)}}for(let n=0;n<6;n++){let e=(n%3-1)*3.33,t=(n<3?5.91:9.12)-rn(e)*.14,i=2.71-.143*Math.hypot(t,e);Pe(e,i,t,0,()=>{Mt(0,.161,0,1.542,.045,11840667);for(let r=0;r<14;r++)Pe(0,0,0,r*wt/14,()=>{E(3750455,0,.138,1.456,.151,.057,.076),E(X,0,.167,1.465,.084,.043,.082)})},.14)}for(let n=0;n<13;n++)Pe(0,0,0,(n-6)*.099,()=>{for(let e=0;e<3;e++)E(e===2?6379600:8748401,(e-1)*.343,1.016,11.796,.323,.144,1.392,.145);for(let e=0;e<9;e++)E(3421235,(e-4)*.098,1.109,11.704,.051,.031,.94,.145)});Pe(11.05,0,-9.48,0,()=>{for(let n=0;n<12;n++)Pe(0,0,0,0,()=>{E(3552822,0,1.44,-2.678,.648,.092,.24);for(let e=-2;e<3;e++)E(e%2?8498399:16760948,e*.107,1.386,-2.71,.057,.029,.063,0,0,0,e%3!==0);E(3750974,0,1.824,-2.417,.85,.136,.161);for(let e=-2;e<=2;e++)E(X,e*.143,1.894,-2.419,.09,.054,.076)},0,n*wt/12);for(let n=0;n<10;n++)Pe(0,0,0,0,()=>{E(11315870,0,1.503,-3.906,.134,.098,2.81,-.255),E(5723988,0,1.556,-3.905,.043,.017,2.468,-.255);for(let e=0;e<6;e++)E(Fe,0,1.881-e*.122,-2.701-e*.485,.081,.057,.076,-.255)},0,n*wt/10);E(ze,0,-.583,-4.137,1.94,.58,1.092);for(let n=-6;n<=6;n++){E(4475728,n*.13,-.263,-4.18,.105,.056,.517);for(let e=0;e<3;e++)E(e===0?16767922:9159915,n*.13,-.219,-4.035-e*.087,.06,.022,.033,0,0,0,(n+e)%3!==0)}for(let n of[-1,1])Lt(hn,6508597,n*.592,-.021,-3.156,.519,.994,.257),Lt(hn,8811088,n*.592,.478,-3.156,.485,.243,.286);for(let n=0;n<3;n++)Mt(0,0,-2.648-1.293*n,1.815-.318*n,.058,X,0)});var X2=new da({color:1517112,metalness:.36,roughness:.18,transparent:!0,opacity:.56,depthWrite:!1,side:rr}),s1=Et(on,new Un(1.772,1.099,2.656,30),X2,11.05,0,-13.39);s1.rotation.x=me/2;for(let n of[-1,1]){Pe(n*7.64,-1.486,-.816,n*.14,()=>{E(X,0,0,0,2.93,.276,5.47);for(let e=0;e<8;e++){E(e===4?9735296:Fe,0,-.178,e*.638-2.216,2.71,.129,.597);for(let t of[-1,1])E(Ae,t*1.21,-.256,e*.638-2.216,.084,.051,.22)}for(let e of[-1,1]){we(X,1.463*e,-.164,0,.127,4.88,me/2);for(let t=0;t<6;t++)we(Ae,1.463*e,-.164,t*.817-2,.143,.133,me/2)}});for(let e=0;e<3;e++){let t=n*(3.28+e*.259);Nr(e===0?X:$u,[[t,-1.89,3.31],[t,-1.8,4.65],[t+n*.723,-1.59,5.69],[t+n*1.02,-1.542,6.94]],.078)}}var o1=[[0,-8],[-5.75,4.72],[5.75,4.72]];for(let[n,e]of o1)Pe(n,-1.54,e,0,()=>{we(5328456,0,0,0,1.91,.42),Mt(0,-.237,0,1.831,.069,X),we(2434851,0,-.235,0,1.49,.147);for(let t=0;t<12;t++)Pe(0,0,0,t*me/6,()=>{E(Fe,0,-.29,1.636,.524,.116,.262),E(Ae,0,-.357,1.636,.212,.034,.128)})});for(let n of[-1,1])Pe(n*10.56,0,0,n*me/2,()=>{for(let[e,t,i,r]of[[3.165,1.12,.035,X],[3.24,.947,.062,Fe],[3.262,.736,.037,X],[3.256,.276,.072,Ae]])Mt(0,0,e,t,i,r,0);we(X,0,0,3.277,.228,.072,me/2),we(ze,0,0,3.315,.129,.028,me/2);for(let e=0;e<24;e++)Pe(0,0,0,0,()=>{E(e%3?6578267:Fe,0,1.075,3.193,.142,.163,.073),we(Ae,0,1.075,3.247,.034,.032,me/2),e%3===0&&(E(X,0,.534,3.273,.07,.437,.051),E(Fe,0,.649,3.323,.112,.096,.059)),e%2===0&&E(e===0||e===12?Ur:un,0,1.534,2.307,.707,.054,1.014)},0,e*wt/24);for(let e=0;e<9;e++){let t=1.921-.057*e,i=-6.8+e*.96;E(X,0,t,i+.406,2.457,.032,.046,.05);for(let r of[-1,1])E(Ae,r*1.097,t,i-.064,.179,.056,.267,.05),E(Fe,r*1.097,t+.032,i-.055,.111,.041,.153,.05);if(e===2||e===6)for(let r=0;r<9;r++)E(4407100,(r-4)*.138,t+.026,i,.077,.073,.411,.05)}});Pe(8.33,0,-6.45,Math.atan2(5.46,-4.44),()=>{for(let n=0;n<5;n++)Mt(0,0,(n-2)*1.047,1.695,n%2?.037:.061,n%2?X:Ae,0);for(let n=0;n<20;n++)Pe(0,0,0,0,()=>{for(let e=0;e<4;e++){let t=(e-1.5)*1.047;if(E([12894126,11446687,13223097,14604489][(n*3+e)%4],0,1.671,t,.481,.054,.993),E(X,0,1.709,t+.339,.131,.032,.095),(n+e)%4===0)for(let i=-1;i<=1;i++)E(Ae,i*.077,1.707,t-.084,.042,.036,.282)}},0,n*wt/20)});for(let[n,e]of[[1.63,X],[1.266,Fe],[.883,Ae],[.78,un]])Mt(11.05,0,-6.839,n,.044,e,0);for(let n=0;n<16;n++)Pe(11.05,0,-6.811,0,()=>{E(n%5?X:Fe,0,1.436,0,.267,.242,.107),E(Ae,0,1.428,.059,.124,.093,.041),E(X,0,.992,0,.062,.316,.115)},0,n*me/8);we(4737353,11.05,0,-6.826,.712,.118,me/2);for(let n=-4;n<=4;n++)E(Ae,11.05,.124*n,-6.745,2*Math.sqrt(.423-(n*.124)**2),.057,.055);for(let n=-18;n<=18;n++)Pe(0,0,0,n*wt/144,()=>{for(let e of[-1,1])E(X,0,.532*e,12.905,.592,.106,.192),E(n%4?Fe:X,0,.665*e,12.752,.556,.154,.467),E(Ae,0,.655*e,12.987,.29,.074,.059);E(6188402,0,0,12.998,.025,.961,.064),n%3===0&&E(Fe,0,.001,12.994,.054,.962,.066)});Yn(on);var cc=Qt(on);cc.name="Landing gear";for(let[n,e]of o1)Pe(n,0,e,0,()=>{we(Ae,0,-2.01,0,1.061,.56);for(let t=0;t<7;t++)we(t%2?X:5591884,0,-2.3-t*.097,0,.836-t*.054,.096);we(12303802,0,-3.506,0,.393,1.52);for(let t of[-1,1]){E(Fe,t*.898,-2.52,0,.123,1.466,1.947,0,0,-t*.435);for(let i=0;i<5;i++)E(Ae,t*(.613+.122*i),-1.994-i*.247,0,.18,.093,1.957,0,0,-t*.435);_t(Ae,[t*.661,-2.146,0],[t*.867,-3.41,.499],.153),_t(X,[t*.867,-3.41,.499],[t*.406,-4.204,0],.129);for(let i of[-1,1])_t(9667184,[t*.649,-2.358,i*.488],[t*.683,-4.294,i*.921],.097),we(X,t*.726,-4.312,i*.923,.26,.291,0,0,me/2)}E(Ae,0,-4.356,0,1.77,.48,2.214),E(X,0,-4.683,0,2.242,.199,2.637);for(let t=-4;t<=4;t++)E($u,0,-4.83,t*.291,2.139,.096,.232);for(let t of[-1,1])E(Fe,0,-4.551,t*1.518,2.242,.176,.582,t*.486)});Yn(cc);cc.visible=!1;var qd=new Vi;for(let n of on.children)n.isMesh&&qd.expandByObject(n);var q2=34.52/(qd.max.z-qd.min.z);on.scale.setScalar(q2);on.updateMatrixWorld(!0);var ji=Ji.children.find(n=>n.isDirectionalLight);mn.shadowMap.enabled=!0;mn.shadowMap.type=Lh;ji.position.set(-38,29,-20);ji.intensity=3.89;ji.castShadow=!0;Object.assign(ji.shadow.camera,{near:4,far:95,left:-21,right:21,top:21,bottom:-21});ji.shadow.mapSize.set(2048,2048);ji.shadow.bias=-14e-5;ji.shadow.normalBias=.017;ji.shadow.autoUpdate=!1;ji.shadow.needsUpdate=!0;on.traverse(n=>{n.isMesh&&n!==s1&&!n.material.isMeshBasicMaterial&&(n.castShadow=!0,n.receiveShadow=!0)});var Mo=16755776,Ls=8183551;function Qr(n,e,t,i,r){Pe(n,e,t,0,()=>{E(2369577,0,0,0,i,r,.113);let s=i>.87?4:3;for(let o=0;o<s;o++){let a=i/s,c=(o-(s-1)*.5)*a;E(1316633,c,0,.06,a-.012,r*.94,.049);for(let h of[-1,1])E(9803673,c+h*(a*.5-.019),r*.412,.089,.009,.009,.013);let l=Math.floor($e()*4);for(let h=0;h<5;h++)for(let u=0;u<3;u++){let d=c+(u-1)*a*.27,f=r*(h-2)*.154,m=[16774089,16759609,16727078,3642111][Math.floor($e()*4)];if(l===0&&h<3||l===1&&u===0)E(5001298,d,f,.095,a*.139,r*.105,.019),E($e()<.5?11184029:3289911,d,f+.007,.118,.009,r*.049,.048,.313);else if(l===2&&h%2)we(7039585,d,f,.109,ti(a*.093,.019),.036,me/2);else{let x=$e()>.52;E(x?m:3684666,d,f,.099,a*(l===3?.181:.116),r*(l===3?.069:.032),.01,0,0,0,x)}}}})}for(let n=0;n<12;n++)Pe(0,0,0,0,()=>{E(Ae,0,2.45,-1.08,1.377,.19,2.42),E(X,0,2.321,-1.29,1.24,.079,1.89),E(16772558,0,2.242,-1.92,1.08,.071,.087,0,0,0,!0),_t(ze,[0,2.46,-2.15],[0,1.85,-3.74],.095),_t(X,[0,2.44,-2.15],[0,1.84,-3.74],.055),Pe(0,2.242,-1.18,0,()=>Qr(0,0,0,1.1,1.15),me/2)},0,(n+.5)*me/6);Mt(0,0,-2.16,2.42,.156,Ae,0);Mt(0,0,-3.74,1.85,.104,ze,0);Mt(0,0,-3.72,1.78,.029,X,0);for(let n=-3;n<=3;n++)Pe(n*.63,-1.03+.033*rn(n),-1.94+.065*n*n,-n*.174,()=>{if(E(Ae,0,0,0,.67,.76,.46),Qr(0,.09,.213,.575,.43),n%2===0){E(2639189,0,.195,.327,.4,.145,.017,0,0,0,!0);for(let e=0;e<8;e++)E(Ls,(e-3.5)*.043,.18,.34,.025,$e()*.1,.02,0,0,0,!0)}},-.3);var Y2=[];function cp(n,e,t,i,r,s,o=0){let a=document.createElement("canvas");a.width=768,a.height=320;let c=a.getContext("2d");c.fillStyle="#192126",c.fillRect(0,0,768,320),c.font="bold 14px monospace",c.textAlign="center";for(let h=0;h<6;h++){let u=127*h+6;c.fillStyle="#05080c",c.fillRect(u,5,122,310),c.fillStyle="#293139",c.fillRect(u+3,8,116,304),c.fillStyle="#adb3ac",c.fillText(["NAV","THRUST","DRIVE","TEMP","AUX","POWER"][h],u+61,29);for(let d=0;d<4;d++)for(let f=0;f<4;f++){let m=u+15+d*24,x=42+f*21;c.fillStyle="black",c.fillRect(m,x,21,17),c.fillStyle=$e()>.53?["#ff9850","#ff4435","#96ebff","#fff2bc"][f]:"#484a4a",c.fillRect(m+3,x+3,15,11)}c.fillStyle="#050a0e",c.fillRect(u+9,136,104,94),c.strokeStyle=h%2?"#67c9f7":"#efac61",c.lineWidth=2,c.beginPath(),c.arc(u+61,184,36,me*.76,me*2.24),c.stroke();for(let d=0;d<17;d++){let f=me*(.76+d*.0925);c.beginPath(),c.moveTo(u+61+27*ut(f),184+27*Je(f)),c.lineTo(u+61+33*ut(f),184+33*Je(f)),c.stroke()}c.strokeStyle="white",c.beginPath(),c.moveTo(u+61,184),c.lineTo(u+34+$e()*57,164),c.stroke(),c.fillStyle="#bdeaff",c.fillText(($e()*100).toFixed(2),u+61,210);for(let d=0;d<4;d++){let f=u+16+24*d;c.fillStyle="#101316",c.fillRect(f,243,18,51),c.fillStyle="#8c9190",c.fillRect(f+2,245+$e()*27,14,18)}}let l=new fi(a);l.colorSpace=en,l.anisotropy=8,Y2.push(l),Et(n,new Mn(r,s),new jt({map:l}),e,t,i).rotation.y=o}for(let n of[-1,1]){cp(Ps,n*.71,-.868,-1.477,.75,.323,-n*.176);for(let e=0;e<9;e++){let t=n*(.27+e*.134);E(e%2?X:ze,t,-.718,-1.635,.118,.063,.133),_t(Fe,[t,-.7,-1.625],[t,-.624,-1.58],.012),E(e%3?un:Ur,t,-.621,-1.58,.052,.033,.046)}for(let e=0;e<5;e++){let t=(e-2)*.44;_t(e%2?Ae:X,[n*(1.76+e*.036),-.371,-2.11],[n*(1.53+e*.036),-.476,-3.2],.026)}}for(let n=0;n<32;n++){let e=wt*n/32;E(X,1.825*Je(e),1.825*ut(e),-3.62,.074,.072,.058,0,0,-e)}for(let n of[-1,1]){for(let e=0;e<4;e++){let t=n*(.095+e*.052);_t(X,[t,-1.07,-1.448],[t,-.741,-1.306],.011),we(e===0?Ur:1315861,t,-.737,-1.302,.032,.046,0,0,me/2)}for(let e=0;e<6;e++)E(6382436,n*(.4+.093*e),-.698,-1.529,.074,.036,.059),E(e===0?Ur:1184790,n*(.4+.093*e),-.668,-1.522,.037,.054,.04)}for(let n=0;n<12;n++)Pe(0,0,0,0,()=>{E(X,0,2.187,-2.106,1.1,.035,.058);for(let e of[-1,1]){E(ze,e*.47,2.146,-1.56,.021,.044,1.12);for(let t=0;t<8;t++)E(9342596,e*.448,2.117,-1-t*.143,.019,.034,.022)}},0,(n+.5)*me/6);for(let n of[-1,1]){Pe(n*.829,-1.05,-1.13,0,()=>{_t(X,[0,-.28,-.253],[0,.022,.064],.042);for(let e of[-1,1])_t(Ae,[0,0,0],[e*.159,.057,0],.036),_t(ze,[e*.159,.057,0],[e*.185,.251,-.032],.039),we(X,e*.185,.244,-.03,.043,.021),we(Ur,e*.185,.26,-.03,.026,.012)});for(let e=0;e<5;e++){let t=n*(.23+e*.188);E(4473407,t,-1.167,-1.42,.175,.284,.142,-.53);for(let i=0;i<3;i++){let r=t+(i-1)*.042;we(X,r,-1.095,-1.368,.017,.043,me/2),_t(12170921,[r,-1.09,-1.349],[r,-1.071,-1.294],.009),E(i===0?7184590:16766360,r,-1.161,-1.286,.019,.013,.018,0,0,0,i===1)}}}Yn(Ps);var Z2=Ps.children.filter(n=>n.isLight).map(n=>[n,n.intensity]),In=Xm({cabin:Ps,group:Qt,mesh:Et,box:E,disc:we,local:Pe,bake:Yn,ring:Mt,line:_t,add:Lt,cushion:hn,ball:Ku,tex:Wn});In.animate(0,0,0,0,0,0,!1);In.screens({contacts:[],speed:0,hp:100,boost:1,heat:0,wave:0,kills:0,clock:0,roll:0,offline:!0});var co=7688513,Pn=2369319,pi=7566194;function Nr(n,e,t,i=24){let r=new Zs(e.map(s=>new _n(...s)));Lt(new fa(r,i,t,8,!1),n,0,0,0)}function Pu(n){let e=new aa,t=n[n.length-1];e.moveTo((t[0]+n[0][0])/2,(t[1]+n[0][1])/2);for(let i=0;i<n.length;i++){let r=n[i],s=n[(i+1)%n.length];e.quadraticCurveTo(r[0],r[1],(r[0]+s[0])/2,(r[1]+s[1])/2)}return new Ll(e,{depth:.026,curveSegments:4,bevelThickness:.021,bevelSize:.01,bevelSegments:4})}var J2=[Pu([[-.172,.93],[-.152,.65],[-.081,.63],[-.024,.607],[.138,.636],[.17,.76],[.147,.934]]),Pu([[-.14,.552],[.047,.599],[.158,.55],[.151,.429],[-.021,.411],[-.15,.452]]),Pu([[-.16,.023],[-.14,.31],[-.103,.407],[-.047,.315],[-.014,.027]]),Pu([[-.053,.386],[.144,.384],[.158,.033],[.018,.017],[.005,.246]])],Ci=-2.45,Ri=.62;Pe(Ci,.108,Ri,me/2,()=>{for(let e=-6;e<=6;e++)Pe(0,0,0,e*.236,()=>{let t=e%3===0?12299928:13681578;E(Pn,0,.301,-1.416,.374,.41,.618),E(4932150,0,.514,-1.41,.37,.104,.638),Lt(hn,t,0,.569,-1.425,.335,.143,.686),E(4603444,0,1.055,-1.739,.422,1.121,.208,-.104),Pe(0,.56,-1.578,0,()=>{for(let i=0;i<4;i++)Lt(J2[i],t,0,0,0,1,1,1);Lt(hn,Ae,.141,.817,.066,.042,.109,.02);for(let i=0;i<3;i++)E(pi,.141,.785+i*.032,.079,.029,.012,.006)},-.104),E(ze,0,1.642,-1.831,.452,.212,.261,-.33),Pe(0,1.656,-1.675,0,()=>{for(let i=0;i<4;i++){let r=(i-1.5)*.086;E(Pn,r,0,0,.074,.083,.028),(e+6+i)%3===0?we(X,r,0,.036,.025,.052,me/2):E([2397439,12119551,16467490,16756277][(e+6+i)%4],r,.014,.02,.039,.021,.018,0,0,0,$e()>.28)}},-.32),rn(e)===6&&Lt(hn,4406841,Math.sign(e)*-.16,.856,-1.44,.146,.777,.706)});let n=new Dl([[.39,.02],[.4,.05],[.377,.087],[.205,.13],[.198,.77],[.25,.806],[.49,.815],[.598,.87],[.611,.92],[.588,.957],[.512,.997],[.466,1.007]].map(e=>new pe(...e)),96);Lt(n,9142643,0,0,0);for(let e of[.064,.131,.754,.799])Mt(0,e,0,e<.11?.375:.211,.016,Pn);we(ze,0,1,0,.485,.019);for(let e=0;e<12;e++)for(let t=0;t<2;t++){let i=e*me/6,r=i+me/6,s=t?.244:.047,o=t?.463:.242;Lt(new ha(s,o,10,1,i,r-i),(e+t)%2===0?15657173:1184788,0,1.012,0,1,1,1,-me/2)}we(X,0,1.014,0,.047,.006);for(let e=0;e<36;e++)Pe(0,0,0,e*me/18,()=>{if(!(e%9>=6)){E(ze,0,.98,.543,.081,.026,.047,.542);for(let t=-1;t<=1;t++)E(e%18<9?5291263:16465955,t*.019,.995,.551,.012,.009,.021,.542,0,0,!0)}});for(let e=0;e<4;e++)Mt(0,.853+.012*e,0,.584+e*.006,.006,Pn)});for(let n=-2;n<=2;n++){let e=n*.555;Pe(Ci,0,Ri,me/2+e,()=>{E(4538427,0,2.484,-2.45,1.49,1.34,.261),E(2105115,0,2.588,-2.282,1.161,.932,.121);for(let t=-2;t<=2;t++){let i=t*.219;E(t%2?pi:5850421,i,2.555,-2.17,.18,.744,.16);for(let r=0;r<6;r++)E(r%2?Ae:X,i,2.25+r*.094,-2.064,.145,.048,.082)}for(let t of[-1,1])Nr(t===1?Ae:co,[[t*.457,2.11,-1.98],[t*.612,2.56,-2.03],[t*.544,3.07,-2.04],[t*.344,3.32,-1.885],[t*.27,3.55,-1.31]],.046);E(ze,0,1.995,-2.183,1.37,.184,.312),n%2===0&&E(16773071,0,2.013,-1.997,.788,.121,.087,0,0,0,!0)})}for(let n=2;n<=26;n++)Pe(0,0,0,n*wt/28,()=>{if(![7,14,24.5].some(e=>rn(n-e)<1.48)){E(3749685,0,2.19,-5.33,1.28,3.93,.264);for(let e of[-1,1])E(6643282,e*.553,2.084,-5.097,.127,3.921,.281);if(n%5===0||n===14)for(let e=0;e<5;e++)E(8484454,0,.538+e*.49,-4.944,.957,.457,.415),E(2631973,0,.592+e*.49,-4.705,.443,.096,.061),E(X,0,.59+e*.49,-4.666,.382,.045,.047);else if(n%3===0){Pe(0,1.4,-4.75,0,()=>Qr(0,0,0,.927,1.314)),E(ze,0,.84,-4.62,1.042,.382,.684);for(let e=0;e<4;e++)E(X,0,.726+e*.072,-4.259,.755,.029,.081)}else{for(let e=0;e<3;e++)Lt(hn,e%2?9735551:8419435,0,.764+e*.751,-4.973,1.01,.71,.284);for(let e=0;e<6;e++)E(ze,0,2.753+e*.05,-4.891,.874,.023,.227)}if(n%4===0)for(let e=0;e<3;e++){let t=-.424+e*.093;Nr(e===1?9003078:Pn,[[t,.2,-4.52],[t,.94,-4.648],[t+.204,1.59,-4.505],[t,2.708,-4.585],[t,3.221,-4.235],[t,3.58,-2.401]],.045)}E(ze,0,3.208,-4.801,1.21,.338,.335),n%3===1&&E(16772556,0,3.17,-4.615,.763,.14,.056,0,0,0,!0),E(4275511,0,3.814,-4.462,1.251,.196,1.556,.57),E(4341560,0,4.043,-2.653,.216,.354,4.186)}});for(let n=0;n<5;n++)Mt(0,3.383+n*.111,0,4.371-n*.139,.062,n===2?co:Pn);for(let n of[.24,1.042,2.4,3.58,4.75,5.44])Pe(0,0,0,n,()=>{for(let e=-2;e<=2;e++)Nr(e===1?co:3748910,[[e*.121,3.797,-1.46],[e*.127,3.682,-2.85],[e*.159,3.427,-3.542],[e*.168,2.637,-4.521]],.057);for(let e=0;e<6;e++)E(X,0,3.72-e*.041,-1.764-e*.284,.711,.117,.052)});we(3355957,0,0,0,5.51,.18);we(7236710,0,4.48,0,6,.34);Yn(yn);var oi=wt/16,ei=Math.tan(oi/2),vs=5.54,Zi=8.14,Kl=6.84,Bu=[0,4,8,14],ho=9.45,uo=3.62,ai=[["\u524D\u90E8\u8D27\u68AF","FREIGHT LIFT",16762470,12.38],["\u4E8C\u53F7\u524D\u8D27\u8231","CARGO 02",16755796,13.22],["\u9A7E\u9A76\u8231","FLIGHT DECK",7723263,13.24],["\u751F\u547D\u7EF4\u6301\u8231","LIFE SUPPORT",7924681,12.22],["\u53F3\u8237\u6C14\u95F8","STBD AIRLOCK",16757601,12.65],["\u767B\u8239\u5761\u9053","BOARDING",16757601,12.27],["\u4E09\u53F7\u540E\u8D27\u8231","CARGO 03",16756051,12.22],["\u5DE5\u7A0B\u63A7\u5236\u5BA4","ENGINEERING",6607359,12.22],["\u8D85\u7A7A\u95F4\u5F15\u64CE\u8231","HYPERDRIVE",6667007,12.31],["\u9003\u751F\u8231","ESCAPE POD",16740680,12.18],["\u8239\u5458\u8231\u4E0E\u53A8\u623F","CREW / GALLEY",16764047,12.25],["\u76E5\u6D17\u4E0E\u6C34\u5FAA\u73AF","WATER SYSTEMS",8314858,12.16],["\u5DE6\u8237\u6C14\u95F8","PORT AIRLOCK",16759926,12.65],["\u52A8\u529B\u6838\u5FC3\u8231","POWER CORE",16745807,12.24],["\u901A\u8BAF\u4E0E\u7535\u8DEF\u8231","COMMS / RELAY",6604543,12.2],["\u4E00\u53F7\u524D\u8D27\u8231","CARGO 01",16757606,13.22]],Si=(n,e,t=0)=>[Je(oi*n)*e+ut(oi*n)*t,-ut(oi*n)*e+Je(oi*n)*t];function es(n,e){let t=(Math.round(Math.atan2(n,-e)/oi)+16)%16,i=oi*t;return[t,n*Je(i)-e*ut(i),n*ut(i)+e*Je(i)]}var hc=[];var Bd=new Map,dr=6972505,Qu=3949638,hp=(n,e)=>{let t=n+e;if(!Bd.has(t)){let i=Wn[n];Bd.set(t,new dn({map:i,bumpMap:i,bumpScale:.024,roughness:n==="lining"?.85:.61,metalness:n==="lining"?.035:.38,color:e,side:$n}))}return Bd.get(t)};function ic(n,e,t,i,r,s,o,a=0,c=0,l=16777215,h=1,u=1){let d=new Mn(s,o),f=d.attributes.uv;for(let x=0;x<4;x++)f.setXY(x,f.getX(x)*h,f.getY(x)*u);let m=Et(n,d,hp(e,l),t,i,r);return m.rotation.set(c,a,0,"YXZ"),m}function li(n,e,t,i,r,s,o,a=0,c="#f9e3bc"){let l=document.createElement("canvas");l.width=640,l.height=104;let h=l.getContext("2d");h.fillStyle="#141b20",h.fillRect(0,0,640,104),h.fillStyle=c,h.fillRect(8,10,9,84),h.fillRect(622,10,9,84),h.font="bold 54px monospace",h.textAlign="center",h.fillText(e,320,72,571);let u=new fi(l);u.colorSpace=en,u.anisotropy=4,Et(n,new Mn(s,o),new jt({map:u}),t,i,r).rotation.y=a}function Ou(n,e,t,i,r,s=16777215){let o=new Ft,a=[],c=[];for(let[l,h]of[[e,-1],[e,1],[t,1],[t,-1]])a.push(l*ei*h,i,-l),c.push(l*ei*h/2.1,(l-e)/2.1);o.setAttribute("position",new rt(a,3)),o.setAttribute("uv",new rt(c,2)),o.setIndex([0,1,2,2,3,0]),o.computeVertexNormals(),Et(n,o,hp(r,s))}function K2(n,e,t,i,r){E(ze,n,e,t,i+.087,.107,.074),E(r,n,e,t+.048,i,.056,.044,0,0,0,!0)}function Ym(n,e,t,i,r,s,o=!1){let c=i?1.045:0;for(let l of[-1,1]){let h=t/2-c;if(E(Pn,l*(c+h/2),3.42*.5,-e,h+.04,3.42,.146),h>.15)for(let u of[1,-1])ic(n,"lining",l*(c+h/2),1.48,-e+u*.078,h,2.67,u>0?0:me,0,12039085,.52,1)}if(i){E(5591892,0,2.986,-e,2.13,.873,.18);for(let l of[-1,1]){E(Ae,l*1.005,1.122,-e,.147,2.15,.283),E(pi,l*.956,1.15,-e,.072,2.049,.307);for(let h of[-1,1]){E(r,l*.989,1.713,-e+h*.164,.036,.571,.029,0,0,0,!0);for(let u=0;u<4;u++)E(u%2?On:Es,l*1.029,.344+u*.114,-e+h*.171,.115,.078,.017,0,0,.35)}E(dr,l*.821,2.332,-e,.566,.16,.289,0,0,-l*.805)}E(X,0,2.532,-e,1.427,.121,.285),E(Es,0,2.803,-e,1.87,.396,.253),li(n,s,0,2.8,-e+(o?-.146:.146),1.78,.278,o?me:0,"#"+r.toString(16).padStart(6,"0")),li(n,o?"RING   /   01":"MAIN RING",0,2.8,-e+(o?.146:-.146),1.78,.278,o?0:me)}}var Es=1382944;function Zm(n,e,t,i,r,s,o){E(o,n,e+r*.5,t,i,r,s);for(let a of[-1,1]){E(Es,n,e+r*.5,t+a*s*.509,i*.85,r*.77,.027),E(o,n,e+r*.5,t+a*s*.534,i*.78,r*.69,.043);for(let c of[-1,1])E(Qu,n+c*i*.321,e+r*.5,t,i*.07,r+.061,s+.129),E(X,n+c*i*.321,e+r*.148,t+a*(s*.5+.077),i*.12,.08,.034);E(Es,n,e+r*.72,t+a*(s*.5+.074),i*.36,.071,.027),E(On,n-i*.068,e+r*.35,t+a*(s*.5+.074),i*.218,.117,.022)}}function j2(n,e,t){let i=[7569017,10314304,7628377,10263173,6845310];for(let r of[-1,1]){for(let s=0;s<3;s++){let o=1+(s+e+(r===1?1:0))%3;for(let a=0;a<o;a++)Zm(r*(1.217+s*.14),.151+a*.716,-9.316-s*1.04,.882,.653,.891,i[(s+a+e)%5])}for(let s of[.36,1.59,2.51])E(X,r*1.772,s,-10.38,.067,.082,3.81,0,-r*.183)}Zm(-.28,.142,-t+.667,1.25,.736,1.009,11570260);for(let r=0;r<3;r++){we(6510665,.81+r*.38,.614,-t+.511,.172,.945);for(let s of[.26,.848])we(pi,.81+r*.38,s,-t+.511,.18,.055)}li(n,"CARGO  /  "+(e===15?"01":e===1?"02":"03"),0,2.29,-t+.12,1.96,.33)}function Yd(n,e,t,i,r){we(i,n,.157+t*.5,e,.312,t);for(let s of[.226,t*.48,t+.069])we(Pn,n,s,e,.342,.087);for(let s of[.321,t-.115])we(r,n,s,e,.324,.069);we(X,n,t+.19,e,.158,.13),_t(pi,[n,t+.19,e],[n,2.994,e],.053)}function $2(n,e,t,i){we(Es,0,1.47,e,1.376,.13,me/2);for(let r=0;r<3;r++)Mt(0,1.47,e+.079+r*.066,1.336-r*.172,.089,r===1?dr:X,0);for(let r=-5;r<=5;r++)E(r%2?8551019:6841437,r*.168,1.47,e+.116,.159,2*Math.sqrt(.974-r*r*.028),.087);for(let r of[-1,1])E(Pn,r*.103,1.47,e+.186,.12,1.857,.096),K2(r*.623,1.46,e+.224,.316,t);Mt(0,1.47,e+.31,.309,.036,On,0);for(let r=0;r<3;r++)E(X,0,1.47,e+.294,.553,.042,.051,0,0,r*me/3);li(n,i,0,2.928,e+.12,1.99,.271)}function Q2(n,e,t,i){let r=e===8?.836:.632;for(let o of[-1,1])for(let a=0;a<3;a++){let c=-9.44-a*.83,l=o*(1.291+a*.131);if(e===13||e===8){Nr(a===1?co:X,[[l,.14,c],[l,1.33,c],[l*.9,2.33,c],[l*.53,2.79,c-.16],[.14*o,2.926,c-.36]],.089);for(let h=0;h<6;h++)we(Ae,l,.53+.192*h,c,.118,.054)}else Yd(l,c,1.67+.16*a,a%2?dr:pi,i)}let s=-t+1.08;for(let o=0;o<10;o++)Pe(0,0,s,o*wt/10,()=>{let a=r+.172;for(let c of[.385,2.283]){E(X,0,c,a,.185,.245,.129),E(Es,0,c,a+.073,.135,.144,.039);for(let l of[-1,1])E(l===1?i:Mo,l*.03,c,a+.098,.022,.086,.022,0,0,0,!0)}_t(8743497,[0,.46,a],[0,2.209,a],.025)});for(let o of[.64,2.14])Dr(n,0,o,s+r+.18,i,1.6,.235);for(let o=0;o<18;o++){let a=.265+o*.143;we(o%4===0?X:Pn,0,a,s,r*(o%4===0?1.13:1),.11),we(i,0,a+.075,s,r*.983,.037,0,0,0,!0)}for(let o=0;o<8;o++)Pe(0,0,s,o*wt/8,()=>{E(4671816,0,1.496,r+.03,.093,2.543,.136);for(let a of[.521,1.565,2.411])E(Fe,0,a,r+.109,.184,.134,.075)});for(let o of[-1,1])Pe(o*1.21,1.466,-9.646,-o*1.34,()=>Qr(0,0,0,1.026,.54));li(n,ai[e][1],0,2.886,s+.31,2,.254)}function eM(n){for(let e=0;e<2;e++){let t=.451+e*1.108;E(4868162,-1.373,t,-10.62,1.075,.134,2.48),Lt(hn,14735041,-1.37,t+.154,-10.62,.937,.184,2.26),Lt(hn,12497822,-1.37,t+.315,-11.404,.83,.167,.451),Lt(hn,6509891,-1.35,t+.284,-10.242,.92,.132,1.413),_t(X,[-.827,t+.354,-9.442],[-.827,t+.354,-10.802],.029),E(16769970,-1.579,t+.855,-10.63,.067,.045,1.484,0,0,0,!0)}for(let e of[-1,1])_t(X,[-.782,.16,-9.86+e*.215],[-.782,2.19,-9.86+e*.215],.025);for(let e=0;e<7;e++)E(X,-.781,.334+e*.261,-9.86,.06,.037,.46);E(8682858,1.343,.607,-10.374,.843,.932,2.35),E(X,1.296,1.096,-10.37,.998,.076,2.416);for(let e=0;e<4;e++)E(Es,.91,.59,-9.57-e*.536,.053,.67,.484),E(Fe,.866,.753,-9.57-e*.536,.053,.061,.274),we(e%2?un:X,1.11,1.244,-9.67-e*.271,.094,.216),we(ze,1.11,1.354,-9.67-e*.271,.075,.012);we(ze,1.239,1.14,-11.061,.302,.026),Nr(X,[[1.54,1.15,-11.141],[1.54,1.46,-11.141],[1.33,1.45,-11.141],[1.33,1.391,-11.141]],.025);for(let e=-2;e<=2;e++){E(dr,e*.669,1.383,-11.932,.642,2.445,.35),E(Es,e*.669,1.75,-11.741,.396,.127,.031),E(X,e*.669,1.75,-11.712,.226,.061,.047),E(e===1?Mo:Ls,e*.669+.153,1.75,-11.714,.038,.068,.034,0,0,0,!0),_t(X,[e*.669+.196,1.106,-11.676],[e*.669+.196,1.406,-11.676],.023);for(let t of[1.112,1.401])E(Ae,e*.669+.196,t,-11.711,.077,.06,.084);li(n,"LKR  0"+(e+3),e*.669,2.192,-11.74,.397,.097);for(let t=0;t<5;t++)E(Ae,e*.669,.462+t*.062,-11.736,.445,.028,.034)}li(n,"MESS   /   CREW",0,2.744,-11.69,2,.299)}function tM(n,e,t){for(let i of[-1,1])Pe(i*1.387,1.571,-10.12,-i*1.361,()=>{E(Ae,0,0,-.15,2.541,2.712,.302);for(let r of[-.626,.626])Qr(r,.166,0,1.16,.791);E(X,0,-.447,.136,2.5,.089,.328);for(let r=0;r<12;r++)E(Fe,(r-5.5)*.186,.962,.034,.133,.208,.123)});E(Pn,0,.721,-t+.818,2.628,1.128,1.24),E(X,0,1.316,-t+.818,2.777,.089,1.318);for(let i of[-1,1])cp(n,i*.616,1.828,-t+.606,1.152,.695);li(n,e===14?"RELAY  /  14":"ENGINEERING",0,2.498,-t+.661,2.39,.351);for(let i=0;i<6;i++){let r=(i-2.5)*.328;E(ze,r,1.372,-t+1.15,.269,.053,.338);for(let s=0;s<3;s++)E(s===0?Ls:Mo,r+(s-1)*.065,1.41,-t+1.14,.037,.021,.078,0,0,0,!0)}}function nM(n,e,t,i){if(e===0){for(let r=0;r<9;r++)E(10385745,0,.143,-9.58-r*.254,2.526,.053,.224);for(let r of[-1,1]){for(let s=0;s<4;s++)E(s%2?ze:On,r*1.228,.168,-9.71-s*.54,.163,.022,.49);E(X,r*1.56,1.58,-10.581,.161,2.961,.215);for(let s=0;s<10;s++)E(ze,r*1.56,.423+s*.242,-10.581,.186,.083,.234)}li(n,"FREIGHT   /   01",0,2.44,-t+.207,2.334,.369);for(let r=0;r<11;r++)E(r%2?pi:dr,0,.33+r*.178,-t+.198,3.238,.172,.16)}else if(e===11){for(let r=0;r<3;r++)Yd(-1.381,-9.74-r*.915,1.938,9151916,i);E(Fe,1.46,.625,-10.19,.789,.976,1.832),E(X,1.428,1.127,-10.19,.909,.092,1.939),we(ze,1.376,1.189,-10.162,.311,.016),Nr(pi,[[1.621,1.173,-10.142],[1.61,1.525,-10.13],[1.357,1.49,-10.11],[1.355,1.412,-10.11]],.031),E(5862275,1.752,1.914,-10.275,.052,.948,1.253),E(15399679,1.694,2.45,-10.29,.059,.083,1.275,0,0,0,!0),Lt(hn,un,0,.445,-11.594,.81,.59,.734),we(3290164,0,.754,-11.55,.313,.03),Mt(0,.807,-11.55,.281,.053,Fe),li(n,"WATER RECOVERY",0,2.16,-t+.23,2,.253)}else if(e===5){for(let r=0;r<17;r++)E(Qu,0,.125,-8.55-r*.2,1.969,.045,.178);for(let r of[-1,1]){_t(X,[r*1.185,.97,-8.78],[r*1.185,.97,-11.976],.044);for(let s=0;s<4;s++)_t(pi,[r*1.185,.12,-8.885-s*.95],[r*1.185,.97,-8.885-s*.95],.033);E(Mo,r*.934,.163,-10.304,.053,.025,3.336,0,0,0,!0)}E(Pn,0,1.427,-t+.16,3.447,2.651,.21);for(let r of[-1,1]){E(dr,r*.761,1.476,-t+.311,1.469,2.257,.137);for(let s=0;s<7;s++)E(s%2?ze:On,r*.627,.81+s*.186,-t+.398,.399,.154,.023,0,0,-.31*r)}li(n,"RAMP  /  SEALED",0,2.807,-t+.394,2.342,.286)}else{$2(n,-t+.215,i,e===9?"POD   /  09":e===4?"STBD   /   04":"PORT   /   12");for(let r of[-1,1])if(e===9)for(let s=0;s<2;s++){let o=-9.746-s*.946;Lt(hn,dr,r*1.347,.66,o,.779,.341,.873),Lt(hn,co,r*1.633,1.32,o,.233,1.16,.825);for(let a of[-1,1])E(ze,r*1.468,1.35,o+a*.194,.091,1.106,.079)}else Yd(r*1.416,-10.931,1.816,pi,On),Pe(r*1.33,1.632,-9.463,-r*1.35,()=>Qr(0,0,0,.722,.778))}}function iM(n,e){let[t,i,r,s]=ai[e],o=s-Zi;Ou(n,Zi-.03,s,.121,"grating"),Ou(n,Zi,s,3.26,"alloy",11117464);for(let a of[-1,1]){let c=-(s+Zi)/2;Pe(-a*c*ei,0,c,-a*oi/2,()=>{E(dr,0,1.708,0,.105,3.369,o*1.052),E(pi,-a*.093,2.835,0,.168,.198,o);for(let l=0;l<3;l++)we(l===1?7955284:Ae,-a*(.229+l*.103),2.888,0,.053,o,me/2)}),ic(n,"alloy",-a*c*ei-a*.074,1.428,c,o,2.631,-a*(me/2+oi/2),0,14274235,1.84,1),E(ze,a*.713,3.112,c,.297,.169,o*.746),E(r,a*.713,3.007,c,.154,.039,o*.653,0,0,0,!0)}E(Qu,0,1.612,-s,s*ei*2+.07,3.42,.143),ic(n,"alloy",0,1.582,-s+.077,s*ei*2,2.905,0,0,12959413,2,1),[1,6,15].includes(e)?j2(n,e,s):e===10?eM(n):[8,13,3].includes(e)?Q2(n,e,s,r):e===7||e===14?tM(n,e,s):nM(n,e,s,r)}function rM(n){for(let[e,t]of[[.119,"grating"],[3.26,"lining"]]){let i=new Ft,r=[],s=[];for(let[o,a]of[[-1.51,8.1],[1.51,8.1],[1.51,13.95],[.5,14.96],[-1.51,12.95]])r.push(o,e,-a),s.push(o/2,a/2);i.setAttribute("position",new rt(r,3)),i.setAttribute("uv",new rt(s,2)),i.setIndex([0,1,2,0,2,3,0,3,4]),i.computeVertexNormals(),Et(n,i,hp(t,12761781))}for(let e of[-1,1]){let i=(e===-1?12.94:14)-8.049,r=-8.05-i/2;E(Ae,e*1.508,1.575,r,.172,3.467,i),ic(n,"lining",e*1.415,1.526,r,i,2.912,-e*me/2,0,11577753,i*.5,1);for(let s of[.386,2.578])E(X,e*1.332,s,r,.146,.116,i)}Pe(1.01,0,-14.45,me/4,()=>{E(X,0,1.61,0,.174,3.41,1.54);for(let e=0;e<8;e++)E(e%2?Ae:On,-.108,.58+.133*e,0,.062,.086,1.19,.24);E(ze,-.128,1.94,0,.111,.54,1.301)}),li(n,"\u25C0 FLIGHT DECK",.855,1.942,-14.31,1.206,.244,-me/4);for(let e of[-8.797,-9.85,-10.91,-12.01,-13.11])E(ze,0,3.066,e,2.921,.191,.338),E(16771270,0,2.955,e,1.768,.048,.157,0,0,0,!0)}var sM=new jt({map:ka,color:197897,transparent:!0,opacity:.91,depthWrite:!1});function Ia(n,e,t,i,r,s=.131){Et(n,new Mn(i,r),sM,e,s,t).rotation.x=-me/2}var up=[];for(let n=0;n<16;n++){let e=Qt(yn),t=n*oi,[i,r,s,o]=ai[n],a=Bu.includes(n);if(e.name=i,e.rotation.y=-t,hc.push(e),Ou(e,vs-.1,Zi+.003,.115,"grating",16447474),Ou(e,vs,Zi,3.246,"lining",11643291),Ym(e,vs,vs*2*ei,a,16767894,"MAIN HOLD",!0),Ym(e,Zi,Zi*2*ei,!0,s,String(n+1).padStart(2,"0")+" "+r),a){ic(e,"grating",0,.111,-4.919,2.186,1.394,0,-me/2);for(let d of[-1,1])E(X,d*1.127,1.813,-5.045,.134,3.56,1.096)}for(let d of[-1,1]){let f=Kl+d*.951;E(ze,0,.122,-f,2*f*ei,.019,.137);for(let m=-3;m<=3;m++)E(m===0?s:pi,m*f*ei/3.5,.136,-f,.222,.017,.048,0,0,0,m===0);E(dr,0,2.989,-f,.41+2*f*ei,.415,.526,-d*.637),E(ze,0,2.918,-f+d*.246,2*f*ei,.133,.108),E(n%4===0?16769198:15727615,0,2.859,-f+d*.29,1.02,.074,.116,0,0,0,!0);for(let m=0;m<3;m++)we(m===1?co:Pn,0,3.047,-Kl+d*(.23+m*.122),.052,2*f*ei,0,0,me/2)}for(let d of[-1,1]){let f=d*1.383;E(Pn,f,1.67,-7.912,.211,2.99,.211),E(X,f,1.823,-7.775,.152,.788,.106);for(let m=0;m<4;m++)E(s,f,1.529+m*.102,-7.702,.069,.062,.029,0,0,0,!0)}if(Pe(0,0,0,oi/2,()=>{for(let d=-5;d<=5;d++){let f=d*.291;E(d%2?8943975:6774354,0,1.505+1.497*ut(f),-6.967+1.178*Je(f),.265,.134,.433,f)}E(X,0,1.031,-5.823,.266,1.186,.123),E(X,0,1.031,-8.114,.266,1.186,.123)}),!a){for(let d=0;d<3;d++){let f=.344+d*.106;we([Pn,co,X][d],0,f,-5.731,.045,2.218,0,0,me/2);for(let m of[-.86,-.36,.36,.86])we(m<0?pi:Ae,m,f,-5.731,.06,.066,0,0,me/2)}for(let d of[-1,1])E(ze,d*.61,.775,-5.662,.59,.133,.085),E(16766368,d*.61,.779,-5.72,.443,.054,.037,0,0,0,!0),Dr(e,d*.61,.774,-5.81,16760433,.69,.19)}for(let d of[-1,1])Ia(e,d*1.076,-9.872,2.86,5.49),Ia(e,d*1.291,-7.86,1.09,1.141),Dr(e,d*.937,1.976,-7.938,s,.664,.143);n!==2&&Ia(e,0,-o+.34,4.82,3.54),[8,13,3].includes(n)&&Ia(e,0,-o+1.08,3.826,3.826),n===2?rM(e):iM(e,n);let[c,l]=Si(n,Kl),[h,u]=Si(n,10.284);up.push([c,2.49,l,n%4===0?16764567:12444415,5.22],[h,2.682,u,s,10.92]),Yn(e)}var fp=Qt(yn);fp.name="Central access";for(let n=0;n<14;n++){let e=n*oi+1.5*oi;Pe(0,0,0,e,()=>{E(Qu,0,1.781,1.004,.421,3.441,.136);for(let t of[.435,1.45,2.678])E(dr,0,t,1.085,.328,.713,.083);E(9758207,0,2.917,1.132,.218,.049,.02,0,0,0,!0)})}for(let n of[-1,1])_t(X,[n*.304,.126,-.41],[n*.304,3.482,-.41],.048),E(On,n*.566,1.48,.869,.069,2.715,.112);for(let n=0;n<12;n++)E(X,0,.267+.275*n,-.421,.61,.042,.069);we(Pn,0,.116,0,.948,.052);Mt(0,.159,0,.87,.027,On);li(fp,"01   /   LIFT",0,2.987,1.144,1.07,.187);Yn(fp);var Zd=[];for(let n of[1,-1]){let e=Qt(yn,0,n*4.52,0);e.name=n>0?"Upper station":"Lower station",Zd.push(e),we(Pn,0,.043,0,1.872,.16),we(X,0,2.88,0,1.86,.21);for(let t=0;t<16;t++)Pe(0,0,0,t*oi,()=>{E(dr,0,1.473,-1.808,.098,2.741,.114),E(Pn,0,.466,-1.746,.752,.78,.176),E(X,0,2.635,-1.753,.728,.39,.164),E(t%2?Ls:Mo,0,2.43,-1.63,.352,.033,.041,0,0,0,!0),t%4===0&&Qr(0,1.009,-1.493,.662,.354)});for(let t of[.87,2.407])Mt(0,t,0,1.735,.075,X);Mt(0,.154,0,.912,.028,On),li(e,n===1?"UPPER DECK":"LOWER DECK",0,2.645,-1.615,1.17,.157),Yn(e)}var Pa=Array.from({length:3},()=>{let n=new ar(16768423,0,5.22);return yn.add(n),n});up.push([0,2.4,0,16768424,5.3],[9.45,2.73,-10.45,16764821,6.6],[9.45,2.9,-13.79,Ls,7.3]);function oM(n,e){let t=up.map(i=>[i,(n-i[0])**2+(e-i[2])**2]).sort((i,r)=>i[1]-r[1]);Pa.forEach((i,r)=>{let[[s,o,a,c,l],h]=t[r];i.position.set(s,o,a),i.color.setHex(c),i.intensity=Yt?0:l*tn(1-h/19,0,1)*tn((t[3][1]-h)/2.35,0,1)}),Yt&&(Pa[0].position.set(.2,4.52*Yt+2.39,0),Pa[0].color.setHex(11722495),Pa[0].intensity=6)}var Va=Qt(yn,ho,0,uo);Va.name="Cockpit";for(let n of[-13.82]){Mt(0,1.52,n,1.59,.235,Ae,0),Mt(0,1.52,n+.21,1.56,.104,Fe,0),Mt(0,1.52,n-.21,1.56,.104,Fe,0);for(let e=0;e<20;e++){let t=wt*e/20;Pe(0,1.52,n,0,()=>{E(e%5?un:On,0,1.528,0,.426,.224,.55),E(Ae,0,1.421,0,.298,.043,.18)},0,t)}E(X,0,3.78,n,4.62,1.07,.33);for(let e of[-1,1]){E(X,e*2.15,1.65,n,1.49,3.42,.352);for(let t=0;t<9;t++)E(t%2?On:ze,e*1.469,1.1+t*.132,n+.23,.15,.083,.073,0,0,.38)}}E(Ae,0,.01,-17.38,5,.191,6.94);for(let n=0;n<32;n++)E(n%5?X:Fe,0,.111,-14.1-n*.209,4.88,.028,.198);for(let n=0;n<12;n++)Pe(0,1.81,-15.52,0,()=>{E(X,0,2.478,0,1.39,.21,3.76),E(Ae,0,2.341,0,1.17,.177,3.43);for(let e=0;e<6;e++)E(5921106,0,2.229,e*.52-1.39,1.123,.084,.46);(n===1||n===11||n===0)&&E(16773596,0,2.163,0,.126,.068,3.29,0,0,0,!0)},0,n*wt/12);for(let n of[-1,1]){for(let e=0;e<3;e++){let t=-14.95-e*1.22;Pe(n*2.152,1.68,t,-n*me/2,()=>{E(ze,0,0,0,1.23,1.94,.264),Qr(0,.38,.141,1.077,.68),Qr(0,-.397,.141,1.077,.64)}),cp(Va,n*1.89,1.257,t,1.06,.451,-n*me/2)}for(let e=0;e<2;e++){let t=n*(e?.959:1.219),i=e?-17.93:-15.68,r=e?9661770:5332319;we(ze,t,.261,i,.376,.291),we(X,t,.47,i,.165,.31),E(2500651,t,.59,i,.808,.166,.866);for(let s of[-1,1]){_t(Ae,[t+s*.369,.52,i+.478],[t+s*.369,1.59,i+.565],.03);for(let o=0;o<4;o++)E(Fe,t+s*.282,.969+o*.15,i+.567,.032,.034,.034)}for(let s=0;s<5;s++)E(ze,t-.18+.09*s,1.072,i+.544,.043,.154,.057);Lt(hn,r,t,.733,i,.762,.186,.797),E(Ae,t,1.158,i+.353,.859,1.072,.201,.122);for(let s=0;s<5;s++)Lt(hn,r,t,.9+.162*s,i+.228+s*.021,.721,.147,.242,.122);Lt(hn,r,t,1.73,i+.418,.651,.333,.31);for(let s of[-1,1])E(ze,t+s*.413,.886,i,.085,.374,.558),E(r,t+s*.413,1.081,i,.124,.091,.693);for(let s=0;s<3;s++)E(X,t,1.46-s*.094,i+.536,.496,.039,.04);E(X,t,1.072,i+.49,.55,.29,.082)}}var a1=Qt(Va,0,1.81,-18.74);for(let n of Ps.children)!n.isLight&&n!==In.yoke&&a1.add(n.clone());Lt(new Un(2.86,2.86,6.6,48,1,!0),ze,0,1.81,-17.27,1,1,1,me/2);E(ze,0,.463,-20.57,4.23,1.376,.32);E(X,0,.642,-20.29,3.74,.571,.067);for(let n of[-1,1]){E(ze,n*2.333,1.81,-13.921,1.89,5.47,.21);for(let e=0;e<3;e++)_t(e%2?X:Ae,[n*(1.44+.08*e),2.995,-14],[n*(1.44+.08*e),2.995,-17.98],.059)}for(let n=0;n<12;n++)Pe(0,1.81,-17.44,0,()=>{E(Ae,0,2.23,0,1.18,.119,.24),E(Fe,0,2.164,0,.72,.034,.062)},0,n*wt/12);Yn(Va);we(ze,0,3.98,0,1.51,.341);we(X,0,3.751,0,1.32,.127);we(16769983,0,3.665,0,1.147,.067,0,0,0,!0);for(let n=0;n<4;n++)Mt(0,3.625,0,.31+n*.238,.016,Ae);for(let n=0;n<14;n++)Pe(0,0,0,wt*n/14,()=>{_t(X,[0,3.612,0],[0,3.612,1.21],.018),E(Ae,0,4.06,-2.55,.271,.156,1.97);for(let e=-1;e<2;e++)_t(e===0?Fe:Ae,[e*.091,3.947,-1.49],[e*.091,3.947,-3.48],.046)});function aM(){let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d");e.fillStyle="#15191e",e.fillRect(0,0,1024,1024);for(let s=0;s<4;s++)for(let o=0;o<3;o++){let a=s*256,c=o*342;e.fillStyle="#70747a",e.fillRect(a+3,c+3,250,336),e.fillStyle=["#45494e","#494c52","#4a5058"][(s+o)%3],e.fillRect(a+8,c+8,242,326);for(let l=0;l<11;l++)for(let h=0;h<3;h++){let u=a+21+h*74,d=c+24+l*27;e.fillStyle="#747579",e.fillRect(u,d,62,13),e.fillStyle="#252b31",e.fillRect(u,d,62,10)}for(let l of[15,241])for(let h of[16,324])e.fillStyle="#1d2227",e.beginPath(),e.arc(a+l,c+h,5,0,wt),e.fill(),e.fillStyle="#878380",e.fillRect(a+l-2,c+h-2,4,4)}for(let s=0;s<13e4;s++)e.fillStyle=$e()<.5?"#fff1":"#0002",e.fillRect($e()*1024,$e()*1024,2,2);let t=new fi(n);t.colorSpace=en,t.wrapS=t.wrapT=us,t.repeat.set(3,3),t.anisotropy=4;let i=new dn({map:t,roughness:.74,metalness:.26}),r=Et(yn,new vl(5.17,70),i,0,.112,0);r.rotation.x=-me/2;for(let s=0;s<3;s++)Mt(0,.115,0,2.21+s*1.057,.022,X)}aM();for(let n=0;n<4;n++){let e=new jt({map:ka,transparent:!0,color:527119,depthWrite:!1,opacity:.88}),t=Et(Va,new Mn(2.96,2.96),e,n<2?-1.1:1.1,.139,n%2?-15.68:-17.93);t.rotation.x=-me/2}Et(yn,new Mn(5.9,5.9),new jt({map:ka,color:0,transparent:!0,depthWrite:!1}),Ci,.143,Ri).rotation.x=-me/2;Yn(yn);Dr(yn,Ci,1.145,Ri+.541,3579391,.36,.51);var ef=new ar(7719167,.64,1.9);ef.position.set(Ci+.5,1.32,Ri+.52);yn.add(ef);for(let n of[-2,2]){let e=new ar(n<0?16760179:10078970,n<0?14:8,8);e.position.set(n,2.98,.33),yn.add(e)}var Ga=[],dp=new ca(1,2),Od=dp.attributes.position;for(let n=0;n<Od.count;n++){let e=new _n().fromBufferAttribute(Od,n),t=.95+.16*Je(e.x*7+e.z)*Je(e.y*6)+.083*Je(e.z*31+e.x*12);e.multiplyScalar(t),Od.setXYZ(n,e.x,e.y,e.z)}dp.computeVertexNormals();var lM=new dn({color:6906724,map:Wn.metal,flatShading:!0});for(let n=0;n<99;n++){let e=n*2.4,t=85+$e()*370,i=1.1+$e()**3*13,r=Et(Ji,dp,lM,ut(e)*t,($e()-.5)*247,Je(e)*t);r.scale.set(i*1.21,i*.78,i),r.rotation.set($e()*4,$e()*5,$e()*6),Ga.push(r)}var l1=Ga.map(n=>{let e=n.position.clone();return e.z<0&&Math.hypot(e.x,e.y)<n.scale.x*1.3-e.z*.067&&(e.x+=(e.x<0?-1:1)*(.17*-e.z+n.scale.x)),e}),pp=new Oi;Lt(new ca(3.6,2),Ae,0,0,0);Mt(0,0,2.42,2.63,.39,X,0);Mt(0,0,2.95,2.13,.18,On,0);for(let n=0;n<12;n++)Pe(0,0,0,0,()=>{E(Fe,0,2.651,2.628,.317,.58,.45),E(n%2?Ls:Mo,0,2.655,2.888,.195,.284,.093,0,0,0,!0)},0,wt*n/12);for(let n=0;n<3;n++)Pe(0,0,0,0,()=>{E(X,0,4.06,0,1.26,3.81,1.89),E(Ur,0,5.63,0,3.21,1.39,3.89),E(16728884,0,6.28,0,2.73,.28,3.08,0,0,0,!0)},0,n*wt/3);we(16730406,0,0,3.08,1.82,1.22,me/2,0,0,!0);we(16764828,0,0,3.719,.83,.152,me/2,0,0,!0);Yn(pp);Dr(pp,0,0,3.7,16721920,12);var Jd=oe("hud"),mp=Jd.getContext("2d"),at="model",Xi=2.55,bi=.55,Ei=1,Bt=!0,xn,gn,Fn=!1,qn=!1,pr=0,ri=100,uc=0,fo=1,Zl=0,Fr=0,gp=0,rc=0,Pr=0,La=1,jl=0,bt={},Ki=!1,gr=[0,0],ur=[],xp=[],Da=[],Ua=!0,si=null,ht=!1,pn=new _n,Ti=new _n,jr=new _n,fc=new _n,so=new zi,cM=new Un(.225,.225,11.9,8),hM=Ba(9825791),uM=Ba(16740399),fM=new Ul(1),dM=Ba(16759890);function Gt(n,e,t,i=.055,r="sine"){if(!Ua||!si)return;let s=si.createOscillator(),o=si.createGain(),a=si.currentTime;s.type=r,s.frequency.setValueAtTime(n,a),s.frequency.exponentialRampToValueAtTime(e,a+t),o.gain.setValueAtTime(i,a),o.gain.exponentialRampToValueAtTime(1e-4,a+t),s.connect(o).connect(si.destination),s.start(a),s.stop(a+t)}function Pi(){!si&&window.AudioContext&&(si=new AudioContext),si?.resume()}var ci=Qt(yn),po=Qt(ci),je=Qt(po,0,.86,0),wi=13523230,Ai=2170396,Lr=3754321,$l=new Map;function tf(n,e,t,i,r,s,o,a,c){$l.has(t)||$l.set(t,new dn({color:t,roughness:.63,metalness:.083}));let l=Et(n,e,$l.get(t),i,r,s);return l.scale.set(o,a,c),l}var di=(n,...e)=>tf(n,Ku,...e),Zt=(n,...e)=>tf(n,sp,...e),bn=(n,...e)=>tf(n,op,...e);di(je,wi,0,.27,0,.233,.359,.164);di(je,wi,0,.415,0,.269,.143,.175);di(je,Lr,0,.024,0,.194,.129,.15);bn(je,Ai,0,.088,0,.213,.074,.171);bn(je,X,0,.545,0,.165,.091,.148);bn(je,ze,0,.59,0,.15,.053,.154);var sn=Qt(je,0,.741,0);di(sn,un,0,0,0,.197,.203,.195);di(sn,ze,0,-.006,-.061,.195,.144,.177);Zt(sn,Ae,0,-.089,-.197,.174,.098,.089);for(let n of[-1,1]){bn(sn,X,n*.188,-.026,0,.069,.031,.068).rotation.z=me/2,bn(sn,wi,n*.206,-.026,0,.049,.02,.049).rotation.z=me/2;for(let e=-3;e<11;e++){let t=e*.178;Zt(sn,wi,n*.041,.189*Je(t),.189*ut(t),.036,.039,.012).rotation.x=-t}Zt(je,un,n*.132,.337,.135,.069,.414,.064).rotation.z=-n*.084,Zt(je,Fe,n*.142,.33,-.137,.064,.343,.067).rotation.z=-n*.115,Zt(je,Lr,n*.193,.071,.016,.084,.134,.159)}Zt(je,ze,0,.324,.179,.29,.354,.113);Zt(je,Fe,0,.317,.244,.265,.318,.045);Zt(je,3555401,0,.347,.272,.207,.196,.021);for(let n=0;n<4;n++)Zt(je,n===3?Mo:X,0,.289+n*.036,.29,.164,.013,.012);for(let n=0;n<3;n++)Zt(je,[Ur,un,Ls][n],(n-1)*.052,.207,.269,.036,.034,.02);Zt(je,Lr,0,.319,-.165,.244,.243,.091);for(let n=0;n<5;n++)Zt(je,n%2?X:un,(n-2)*.041,.33,-.219,.025,.094,.03);var dc=[];for(let n of[-1,1]){let e=Qt(po,n*.099,.888,0),t=Qt(e,0,-.403,0),i=Qt(je,n*.233,.425,0),r=Qt(i,0,-.282,0);di(e,wi,0,-.179,0,.104,.259,.117),bn(e,Lr,0,-.237,0,.108,.058,.111),Zt(e,wi,n*.085,-.172,.018,.069,.168,.139),di(t,wi,0,-.093,0,.086,.179,.093),Zt(t,Lr,0,-.02,-.076,.145,.148,.064),bn(t,Ai,0,-.292,0,.087,.277,.086),bn(t,Lr,0,-.179,0,.097,.074,.097),di(t,Ai,0,-.423,-.041,.093,.068,.152),Zt(t,ze,0,-.461,-.045,.155,.036,.24),di(i,wi,n*.025,-.12,0,.089,.197,.09),bn(i,un,n*.025,-.077,0,.107,.043,.112),di(r,wi,n*.03,-.068,0,.074,.158,.078),bn(r,Ai,n*.03,-.199,0,.073,.12,.074),di(r,Ai,n*.03,-.276,0,.067,.101,.068),e.name="Thigh "+n,t.name="Calf "+n,i.name="Arm "+n,r.name="Forearm "+n,dc.push({leg:e,shin:t,arm:i,hand:r,s:n})}var Kd=new dn({color:3422005,roughness:.65,metalness:.21});function mr(n,e,t,i=Kd){Et(n,new fa(new Zs(e.map(r=>new _n(...r))),19,t,7,!1),i)}for(let n of[-1,1]){mr(je,[[n*.135,.31,.177],[n*.167,.49,.119],[n*.155,.538,0],[n*.148,.457,-.123],[n*.121,.306,-.162]],.026,new dn({color:15590608})),Zt(je,Ai,n*.126,.408,.237,.035,.162,.026),Zt(je,X,n*.127,.447,.26,.021,.021,.021),Zt(je,X,n*.127,.37,.26,.021,.021,.021),Zt(je,Ai,n*.109,.091,.173,.077,.111,.054),Zt(je,X,n*.111,.091,.203,.06,.039,.012),bn(sn,ze,n*.221,-.026,0,.035,.016,.035).rotation.z=me/2,bn(sn,X,n*.231,-.026,0,.018,.014,.018).rotation.z=me/2;for(let e=0;e<4;e++){let t=.624+.106*e;Zt(sn,Ae,n*.151*Je(t),-.061,.173*ut(t),.011,.032,.021).rotation.y=n*t}}mr(je,[[.15,.7,.028],[.214,.59,.071],[.234,.432,.188],[.183,.27,.231],[.133,.241,.212]],.016);mr(je,[[-.144,.288,-.155],[-.216,.113,-.168],[-.187,-.022,-.099],[-.186,.066,.04]],.024);for(let n=0;n<5;n++)Zt(je,n%2?On:Ai,-.072+n*.032,.445,.285,.018,.011,.009);for(let n=0;n<3;n++)Zt(je,ze,0,.236+n*.016,.292,.064,.006,.009);for(let{leg:n,arm:e,hand:t,s:i}of dc){for(let r=0;r<4;r++)bn(n,r%2?10109212:wi,0,-.331-r*.018,0,.082,.021,.094).rotation.z=i*(r%2?-.051:.053),bn(t,r%2?9912605:wi,i*.029,-.036-r*.024,0,.076,.027,.076).rotation.x=r*.075;Zt(e,Lr,i*.071,-.155,.061,.079,.091,.028),Zt(e,Fe,i*.071,-.146,.08,.054,.044,.013),Zt(e,Ur,i*.071,-.152,.09,.049,.016,.012)}var zu=document.createElement("canvas");zu.width=zu.height=256;var ku=zu.getContext("2d");ku.fillStyle="#eeeeee";ku.fillRect(0,0,256,256);for(let n=0;n<256;n+=4)for(let e=0;e<256;e+=4)ku.fillStyle=(e+n)%8?"#c5c3c2":"#ffffff",ku.fillRect(e,n,2,3);var mo=new fi(zu);mo.wrapS=mo.wrapT=us;mo.repeat.set(2,2);mo.anisotropy=4;mo.colorSpace=en;for(let[n,e]of $l)[wi,Lr,Ai].includes(n)&&(e.map=mo,e.bumpMap=mo,e.bumpScale=.0014,e.roughness=.78),[un,Fe,X].includes(n)&&(e.map=Wn.metal,e.roughness=.42,e.metalness=.363);var pM=new dn({color:8008218,roughness:.93}),mM=new dn({color:16759939,roughness:.77}),sc=new dn({color:1580065,roughness:.41,metalness:.38});function St(n,e,t,i,r,s,o,a){return tf(n,hn,e,t,i,r,s,o,a)}for(let{leg:n,shin:e,arm:t,hand:i,s:r}of dc){for(let s=0;s<4;s++)bn(e,s%2?8007705:10305563,0,-.013-.016*s,0,.09,.014,.091).rotation.z=r*.065,St(e,1250841,0,-.491,.058-s*.052,.157,.023,.037),St(e,5328201,0,-.263-s*.026,-.081,.099,.01,.012);St(e,3223345,0,-.06,-.089,.116,.113,.049),St(e,6842211,0,-.061,-.118,.084,.068,.019);for(let s=0;s<3;s++)St(e,ze,0,-.075+.016*s,-.13,.061,.006,.008);for(let s of[-1,1])mr(n,[[r*.088,-.023,s*.04],[r*.116,-.163,s*.04],[r*.103,-.251,s*.04],[r*.071,-.382,s*.036]],.004,pM),mr(t,[[r*.07,.003,s*.059],[r*.097,-.108,s*.058],[r*.074,-.207,s*.053]],.004,mM);St(n,8600093,r*.103,-.208,0,.054,.151,.138),St(n,11620390,r*.135,-.171,0,.027,.051,.138),bn(n,Lr,0,-.272,0,.108,.024,.111),St(t,4795941,r*.112,-.125,0,.027,.109,.105),St(t,un,r*.131,-.114,0,.016,.029,.081),St(t,13735500,r*.131,-.145,0,.016,.019,.081);for(let s=0;s<4;s++){let o=(s-1.5)*.022;di(i,2434600,r*.034,-.332+.006*rn(s-2),o,.029,.046-.003*rn(s-2),.016),St(i,1579548,r*.046,-.322,o,.028,.01,.024)}di(i,2369066,-r*.009,-.292,-.046,.025,.047,.023).rotation.x=.48,bn(i,Fe,r*.03,-.203,0,.083,.022,.082),St(i,3158586,r*.093,-.148,0,.049,.093,.09),St(i,r>0?On:8239804,r*.123,-.151,0,.012,.051,.062)}var pc=new da({color:8471330,roughness:.148,metalness:.47,clearcoat:1,clearcoatRoughness:.12}),gM=Et(sn,new Sr(.207,48,20,me*1.14,me*.72,1.13,.846),pc,0,.004,-.033);gM.scale.y=.991;for(let n of[-1,1]){let e=[];for(let i=0;i<=20;i++){let r=(i/20-.5)*2.37;e.push([.19*Je(r),n*.085+.004*ut(r),-.036-.193*ut(r)])}mr(sn,e,.011,sc);let t=[];for(let i=0;i<=12;i++){let r=-.263+i*.212;t.push([n*.106,.173*Je(r),.171*ut(r)])}mr(sn,t,.008,sc);for(let i=0;i<5;i++)St(sn,i%2?Lr:X,n*.126,-.083,.139-i*.018,.044,.012,.021).rotation.y=n*.708;St(sn,X,n*.064,-.112,-.171,.058,.067,.063).rotation.z=-n*.19,bn(sn,ze,n*.233,-.026,.001,.031,.015,.032).rotation.z=me/2,St(sn,un,n*.242,-.026,.001,.015,.013,.049)}St(sn,3487803,0,-.124,-.214,.117,.081,.066);for(let n=0;n<4;n++)St(sn,9012861,0,-.15+n*.015,-.251,.08,.007,.008);mr(je,[[.021,.612,-.17],[.146,.488,-.191],[.234,.288,-.174],[.215,.157,-.111],[.128,.129,-.145]],.026,sc);for(let n=0;n<5;n++)bn(je,n%2?X:Ai,.232,.327-n*.023,-.169,.029,.015,.03).rotation.z=.078;for(let n of[-1,1]){St(je,1382684,n*.152,.271,-.142,.056,.241,.038),St(je,Fe,n*.153,.218,-.17,.06,.056,.033);for(let e=0;e<4;e++)St(je,Ai,n*.151,.202+.011*e,-.19,.037,.003,.012);St(je,5256996,n*.202,.116,.026,.075,.114,.096),St(je,On,n*.219,.138,.075,.068,.026,.017);for(let e=0;e<3;e++)St(je,e===1?Ur:Fe,n*.171,.413+e*.021,.165,.028,.014,.034)}St(je,1778213,0,.302,-.202,.236,.212,.068);St(je,9342083,0,.305,-.242,.204,.178,.022);St(je,1516073,0,.322,-.259,.183,.112,.021);for(let n=0;n<5;n++){St(je,n%2?9671822:11619372,(n-2)*.036,.248,-.264,.03,.023,.018);for(let e=0;e<3;e++)St(je,[7584725,10197905,14981432][e],(n-2)*.032,.291+e*.031,-.274,.022,.014,.01)}var nf=document.createElement("canvas");nf.width=384;nf.height=128;var So=nf.getContext("2d");So.fillStyle="#161b1e";So.fillRect(0,0,384,128);So.textAlign="center";So.font="bold 69px monospace";So.fillStyle="#cbc3ac";So.fillText("YT / 07",192,77);for(let n=0;n<60;n++)So.fillRect(13+n*6,93,1+n*3%5,18);var c1=new fi(nf);c1.colorSpace=en;Et(je,new Mn(.137,.046),new dn({map:c1}),0,.361,.3);function zd(n,e,t,i,r,s){let o=new Un(1,1,1,40,31,!0),a=o.attributes.position;for(let c=0;c<a.count;c++){let l=.5-a.getY(c),h=Math.atan2(a.getX(c),a.getZ(c)),u=l*26+.72*Je(h*3+l*3.4)+Je(h+l*7)*.787,d=.039*Je(u)+.018*Je(1.82*u)+.039*ut(h*6+.74*ut(l*5)),f=.82+.23*Je(l*me)+d-.09*l;a.setXYZ(c,a.getX(c)*r*f,a.getY(c)*i,a.getZ(c)*s*f)}o.computeVertexNormals(),Et(n,o,$l.get(wi),e,t,0)}for(let{leg:n,shin:e,arm:t,hand:i,s:r}of dc){zd(n,0,-.197,.389,.112,.128),zd(t,r*.023,-.139,.291,.1,.101),zd(i,r*.024,-.068,.227,.081,.092),n.position.x=r*.109,n.rotation.z=r*.039,t.rotation.z=r*.115,i.rotation.x=.214,bn(n,4469802,0,-.244,0,.119,.057,.125).rotation.z=-r*.072,St(n,X,r*.056,-.251,-.111,.058,.046,.02),St(n,Ai,r*.056,-.251,-.123,.035,.026,.01);for(let o of[-1,1]){mr(e,[[o*.068,-.377,.032],[o*.078,-.394,-.07],[o*.056,-.403,-.152],[o*.01,-.416,-.189]],.003,Kd);for(let a=0;a<4;a++)St(e,4800313,o*.053,-.263-.023*a,-.074,.019,.017,.021),mr(e,[[o*.053,-.261-.023*a,-.087],[.011,-.272-.023*a,-.101],[-o*.053,-.282-.023*a,-.087]],.004,sc)}let s=[[r*.134,.463,-.136],[r*.177,.277,-.111],[r*.169,.127,-.093],[r*.105,.066,-.155],[r*.039,.054,-.161]];for(let o=-3;o<=3;o++)mr(je,s.map(([a,c,l])=>[a+o*.007,c+o*.004,l-.016]),.006,o===0?Kd:sc);St(je,Ai,r*.14,.085,-.15,.092,.107,.072),St(je,8413767,r*.14,.102,-.192,.088,.043,.018),St(je,On,r*.14,.099,-.203,.02,.017,.007)}di(je,9845529,0,.013,0,.203,.134,.161);St(je,Fe,0,.068,-.182,.108,.072,.028);St(je,ze,0,.068,-.2,.073,.043,.014);St(je,X,0,.068,-.21,.028,.019,.009);var rf=document.createElement("canvas");rf.width=1024;rf.height=512;var wr=rf.getContext("2d");wr.fillStyle="#0e1115";wr.fillRect(0,0,1024,512);for(let n=0;n<16;n++){wr.fillStyle=n%3?"#51463d":"#8ba5b9",wr.fillRect(n*64+2,162,60,118),wr.fillStyle="#ffc781",wr.fillRect(n*64+2,294,61,6),wr.fillStyle="#effcff",wr.fillRect(n*64+3,143,57,13);for(let e=0;e<11;e++)wr.fillStyle=["#ffaa56","#fff3da","#3ab7ea","#ff3404"][e%4],wr.fillRect(n*64+4+e*5,307+(n+e*5)%4*6,3,5)}var _p=new fi(rf);_p.colorSpace=en;_p.mapping=_a;pc.envMap=_p;pc.envMapIntensity=1.4;pc.metalness=.765;pc.roughness=.102;sn.scale.set(.766,.775,.792);sn.position.y=.72;po.scale.set(.865,1,.936);var bo=new Xr;bo.background=new ct(659477);bo.add(new ga(11852031,7096891,1.47));for(let[n,e,t,i,r]of[[-3,4,-3,16772047,3.37],[2,1,2,9098751,3.14],[1,1,-2,16759687,.836]]){let s=new xa(i,r);s.position.set(n,e,t),bo.add(s)}je.name="Torso";sn.name="Helmet";var yp=po.clone();yp.name="Flight crew";bo.add(yp);yp.children.filter(n=>n.isGroup&&n.position.y>.88).forEach(n=>{n.rotation.z=n.position.x*.382,n.rotation.y=-n.position.x*1.17,n.rotation.x=n.position.x*.498});Et(bo,new Un(.563,.56,.078,64),new dn({color:3159352,metalness:.52,roughness:.51}),0,-.03,0);Et(bo,new ua(.527,.006,5,64),Ba(13015638),0,.013,0).rotation.x=me/2;var vp=Qt(Ps),Ms=po.clone();vp.add(Ms);Ms.position.set(-.551,-1.718,-.137);var kd=Ms.getObjectByName("Torso"),xM=Ms.getObjectByName("Helmet"),h1=[];for(let n of[-1,1]){let e=Ms.getObjectByName("Thigh "+n);e.rotation.x=1.508,Ms.getObjectByName("Calf "+n).rotation.x=-1.37,h1.push([n,Ms.getObjectByName("Arm "+n),Ms.getObjectByName("Forearm "+n)]),Pe(n*.551,-.955,-.095,0,()=>{we(Ae,0,-.336,0,.136,.64),E(ze,0,-.101,0,.722,.113,.682),Lt(hn,8934962,0,-.015,0,.667,.141,.624),Pe(0,.263,.347,0,()=>{Lt(hn,ze,0,0,0,.714,.707,.136);for(let t=-2;t<=2;t++)Lt(hn,8671538,0,t*.125,-.087,.63,.12,.139);for(let t of[-1,1]){_t(X,[t*.308,-.319,.052],[t*.308,.287,.057],.021);for(let i of[-.19,.18])E(Fe,t*.305,i,.066,.053,.073,.027);E(ze,t*.305,.31,.013,.084,.167,.131)}E(5854805,0,0,.079,.464,.492,.041),E(3814706,0,0,.106,.412,.445,.014);for(let t=0;t<7;t++)E(ze,0,.112-t*.034,.116,.337,.017,.014)},.174);for(let t of[-1,1])E(Ae,t*.324,.104,-.019,.039,.263,.102),Lt(hn,3747368,t*.324,.242,-.058,.092,.067,.476)})}Yn(vp);var Jm=new _n(0,-1,0);function _M(n){if(vp.visible=n,In.gloves.visible=!n,In.yoke.position.x=n?-.551:0,!!n){kd.rotation.set(-.078+Kr*.026,-Ir*.084,Pr*.073),xM.rotation.set(ao*.22,-Ir*.299,-Pr*.17),In.yoke.updateWorldMatrix(!0,!1),kd.updateWorldMatrix(!0,!1);for(let[e,t,i]of h1){let r=new _n(e*.213,.059,.054).applyMatrix4(In.yoke.matrixWorld),s=kd.worldToLocal(r).sub(t.position),o=s.clone().normalize(),a=tn(s.length(),.04,.553),c=.282,l=.281,h=(c*c-l*l+a*a)/(2*a),u=new _n(.27*e,-1,.131);u.addScaledVector(o,-o.dot(u)).normalize();let d=u.multiplyScalar(Math.sqrt(nn(0,c*c-h*h))).addScaledVector(o,h),f=s.sub(d).normalize();t.quaternion.setFromUnitVectors(Jm,d.normalize()),i.quaternion.setFromUnitVectors(Jm,f.applyQuaternion(t.quaternion.clone().invert()))}}}var $t=In.state,u1=[];In.deck.traverse(n=>{(n.name.startsWith("Control ")||n.name.startsWith("Needle ")||n.name.startsWith("Preset ")||n.name.startsWith("Utility "))&&u1.push([n,a1.getObjectByName(n.name)])});var To=!1,Tt=!1,oc=-1,Vu=-1,jd=0,Ql=0,Na=0,Kr=0,qi=0,Yi=!1,Wi=0,Uu=0,Km=0,$d=0,Qd=0,ec=0,Gu=0,Ir=0,ao=0,ac=0,fr=!1,$r=0,As=Qt(yn,Ci,1.177,Ri);As.name="Holotable";var yM=new Xs({color:8972543,transparent:!0,opacity:.78,depthWrite:!1});for(let n=0;n<4;n++){let e=new Ft().setFromPoints(Array.from({length:81},(t,i)=>new _n(.295*ut(i*me/40),n*.024,.295*Je(i*me/40))));As.add(new ra(e,yM))}var f1=Qt(As,0,.377,0);f1.rotation.x=.777;var ts=Qt(f1);ts.scale.setScalar(.021);var Ha=new Dn({transparent:!0,depthWrite:!1,side:$n,vertexShader:`varying vec3 N;
 void main(){N=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 N;
 void main(){
 vec3 n=normalize(N);
 float facing=abs(n.z);
 float stripe=.77+.23*cos(gl_FragCoord.y*2.32);
 float r=.26+.26*abs(n.y)+.45*(1.-facing);
 gl_FragColor=vec4(vec3(.053,.66,1.)*stripe*r,.54);
 }`});for(let n of on.children)n.isMesh&&!n.isInstancedMesh&&n.material.map===Wn.armor&&(Et(ts,n.geometry,Ha),ts.add(new qs(new Sl(n.geometry,25),new Xs({color:12382207,transparent:!0,opacity:.526}))));var vM=Et(ts,new Un(1.76,1.76,5.8,16),Ha,11,0,-9.46);vM.rotation.x=me/2;Et(ts,new Un(1.79,1.01,2.84,16),Ha,11,0,-13.53).rotation.x=me/2;Et(ts,new Un(1.55,1.55,7,16),Ha,8.21,0,-6.41).rotation.set(me/2,-.906,0,"YXZ");Et(ts,new Sr(3.8,24,8,0,wt,0,.7),Ha,-5.28,1.94,-2.25).rotation.x=2.316;for(let n=0;n<6;n++)Et(ts,new Un(1.32,1.38,.38,20),Ha,(n%3-1)*3.33,1.986-.816*(n>2),n<3?5.91:9.12);for(let n=0;n<24;n++)Pe(0,0,0,n*wt/24,()=>E(Ls,0,.095,.346,.006,n%3?.024:.05,.041,0,0,0,!0));Yn(As);var d1=[];for(let n of[3,8,13]){let e=hc[n],t=ai[n][3]-1.08,i=Qt(e,0,1.43,-t+(n===8?1.105:.919));i.name="Coolant rotor",we(2304304,0,0,0,.305,.049,me/2),Mt(0,0,.052,.296,.026,X,0),Mt(0,0,.073,.251,.012,On,0);for(let r=0;r<9;r++)Pe(0,0,.079,0,()=>E(r%3?X:Fe,0,.155,0,.063,.178,.036,0,0,.229),0,r*wt/9);we(ze,0,0,.091,.108,.109,me/2),we(X,0,0,.144,.071,.04,me/2),Yn(i),d1.push([n,i])}var Nn=Wm({hold:yn,ship:on,cabinGroups:hc,cabins:ai,gear:cc,dish:ju,group:Qt,mesh:Et,disc:we,box:E,add:Lt,local:Pe,bake:Yn,line:_t,ring:Mt,ball:Ku,cushion:hn,label:li,contact:Ia,coords:Si,glowTex:ka,walkable:Ra,navigate:w1,tone:Gt,allowed:lo}),xr=Nn.state,ep=new Map([[3,0],[7,4],[8,3],[10,0],[11,0],[13,4],[14,1]]),Mp=new Map;for(let[n,e]of ep){let h=function(){let[u,d,f]=In.controlData[e],m=$t[e];l.position.x=(m-1)*.193,o.fillStyle="#071016",o.fillRect(0,0,666,232),o.fillStyle="#a7b6be",o.font="bold 35px monospace",o.fillText("0"+(e+1)+"   /   "+u,21,43),o.fillStyle="#ffb84e",o.fillText("R",601,43),o.font="bold 60px sans-serif",o.fillStyle="#e4eceb",o.fillText(d,22,126),o.fillStyle="#83d8f9",o.fillText(f[m],346,126);for(let x=0;x<3;x++)o.fillStyle=x===m?"#90e8cf":"#354652",o.fillRect(22+211*x,160,191,52),o.fillStyle=x===m?"#062030":"#adc4d6",o.font="bold 33px sans-serif",o.fillText(f[x],58+211*x,198,134);a.needsUpdate=!0},t=[3,8,13].includes(n),i=[7,14].includes(n),r=Qt(hc[n]);r.name="Remote \xB7 "+ai[n][1],t?(r.position.set(.975,1.562,-9.572),r.rotation.y=-1.293):i?r.position.set(0,1.592,-ai[n][3]+1.18):r.position.set(n===10?.628:.88,1.668,n===10?-11.543:-11.794),E(Ae,0,0,-.062,.756,.453,.146),E(X,0,0,.016,.73,.413,.023),E(ze,0,0,.033,.698,.381,.023);for(let u of[-1,1])for(let d of[-1,1])we(pi,u*.326,d*.163,.052,.013,.014,me/2),E(ze,u*.326,d*.163,.061,.017,.003,.005,0,0,-u*.382);for(let u=0;u<3;u++){let d=(u-1)*.193;E(5526867,d,-.123,.071,.173,.072,.053),E(Pn,d,-.115,.099,.141,.048,.018);for(let f=-3;f<=3;f++)E(X,d+f*.016,-.115,.109,.004,.044,.006)}Yn(r);let s=document.createElement("canvas");s.width=666,s.height=232;let o=s.getContext("2d"),a=new fi(s);a.colorSpace=en,a.anisotropy=4;let c=Et(r,new Mn(.591,.199),Ba(16777215),0,.064,.053);c.material.map=a;let l=Et(r,new jn(.123,.009,.008),Ba(ai[n][2]),0,-.076,.088);h(),Mp.set(n,{face:c,update:h,id:e})}var Tn=!1,Vd=null,Gd=0,Sn=0,Er=0,_s=0,p1,Nu=0,m1=Hm(Fa),Hu=["\u73AF\u661F\u6E2F","\u7425\u73C0\u661F\u5E26","\u9752\u84DD\u53CC\u661F","\u5317\u5195\u661F\u4E91"],MM=[16777215,16756592,8776447,12689663],Cs=Dp({$:oe,state:xr,change:x1,command:SM});In.connect(n=>xr[Fi[n][0]],n=>{let[e,,t]=Fi[n];x1(e,(xr[e]+1)%(e==="lockers"?2:t.length))});function g1(){Gt(286,84,.063,.036,"triangle"),Gt(885,445,.046,.009)}function x1(n,e){Pi(),g1(),n==="light"&&gc(0),n==="holo"&&(fr=!!e,Gt(281,e?827:120,.23)),n==="gear"&&at==="model"&&(e?ws(6):Ts===6&&ws(0)),n==="dish"&&at==="model"&&e&&ws(3),n==="alarm"&&e&&Gt(682,335,.21,.029),Nn.change(n,e),Bt=!0}function SM(n){if(Pi(),n==="jump"){za(!1),Sp();return}n==="test"&&Gt(201,594,.17),n==="done"&&Gt(513,1062,.17,.034),n==="read"&&Gt(632,736,.067,.011)}function za(n=!Tn){n&&(Tt||Fn||Sn||oe("manual").open||oe("deckMap").open)||(Pi(),Tn=n,n&&(at==="hold"&&Hn.length&&Ii(),document.body.classList.remove("clean"),Cs.active(at),Er>0&&(oe("shortJump").disabled=!0,oe("shortJump").title="\u8DC3\u8FC1\u5F15\u64CE\u51B7\u5374\u4E2D")),oe("systems").setAttribute("aria-expanded",String(n)),document.body.classList.toggle("systemsOpen",n),oe("engineRoom").hidden=!n,bt={},Rr.clear(),xo=_o=0,gr=[0,0],Ki=!1,Wi=0,Gt(n?274:440,n?522:198,.092,.031),Bn.style.cursor="",Bt=!0)}oe("systems").onclick=()=>za();oe("systemsBack").onclick=()=>za(!1);function _1([n,e]){Pi(),g1(),$r=.6;let t=Nn.cycle(n,e);Cs.update(),mc(t),Bt=!0}function y1(n){if(!(Ht||Yt||Tt||at!=="hold"||Tn||Hn.length))return Nn.hit(Ke,2*n.clientX/xn-1,1-2*n.clientY/gn,Ze)}function bM(n){let{motion:e,lamps:t}=Nn.outside(n,Cr,at),i=at==="hold"&&!Tt&&!Yt&&Ht!==4;if(Fn||Nn.deck(n,Cr,Ze,Ke.position,!i,mc),i&&!Ht&&!np&&(je.position.y=.86+.0051*Je(Cr*2.51),$r===0&&(sn.rotation.y=.092*Je(Cr*.828))),e&&at==="model"&&(ji.shadow.needsUpdate=!0),Gd+=n,!document.hidden&&Gd>=(i?.072:e?.058:.136)&&((at==="model"&&(e||t)||i||Tt||Tn)&&(Bt=!0),Gd=0),Tn||Cs.testing){let r=Nn.rover.position;Cs.refresh(n,{now:Cr,location:Yt?"\u4E3B\u7532\u677F":Yu(r.x,r.z),angle:Nn.angle,open:Nn.bayDoors.filter(s=>s.t>.78).length,pinned:Nn.bayDoors.filter(s=>s.pin).length,doorMotion:Nn.bayDoors.filter(s=>s.t>0&&s.t<1).length,cases:Nn.cases.filter(s=>s.open).length,thrust:ht?pr:0})}if(si){Vd||(Vd=Up(si));let[r,s]=es(Ze.x,Ze.z);Vd(xr,Ua&&!document.hidden&&!Fn&&(at!=="model"||Tn),i&&s>8.24&&[3,8,13].includes(r),i&&Ze.distanceTo(Nn.rover.position)<3,!!Sn)}}function tc(n){oe("radioLog").hidden=!n,oe("radioLog").textContent=n}function Sp(){!ht||Fn||Sn||Er>0||Tt||Tn||(Pi(),p1=[qn,To],Wa(!0,!0),I1(),Ga.forEach(n=>n.visible=!1),Ki=!1,gr=[0,0],bt={},Rr.clear(),Kr=Fr=Wi=0,Sn=.001,document.body.classList.add("inTransit"),tc("\u8DC3\u8FC1\u5F15\u64CE\u5145\u80FD\u3000 /\u3000"+Hu[(_s+1)%Hu.length]),Gt(42,422,1.364,.128,"triangle"),Gt(78,911,1.759,.044),Bt=!0)}function v1(){Sn=0,document.body.classList.remove("inTransit"),m1.cloud.visible=!1,oe("jump").disabled=!1,oe("jump").firstChild.nodeValue="\u8DC3\u8FC1",Nu=Er=0,tc("")}function TM(n){if(!Sn){Nu>0&&(Nu-=n)<=0&&tc(""),Er>0&&(Er=nn(0,Er-n),oe("jump").disabled=Er>0,oe("jump").firstChild.nodeValue=Er>0?"\u51B7\u5374 "+Math.ceil(Er)+"s":"\u8DC3\u8FC1");return}let e=Sn;if(Sn+=n,e<1.415&&Sn>=1.415&&(tc(""),Gt(255,37,1.67,.178,"triangle"),_s=(_s+1)%Hu.length,nc.position.copy(Ti).addScaledVector(jr,_s%2?-.329:.372).addScaledVector(fc,.136).normalize().multiplyScalar(486),O2.rotation.y=_s*1.408,nc.scale.setScalar(1.24+.2*_s),z2.material.uniforms.tint.value.setHex(MM[_s])),e<3.708&&Sn>=3.708&&Gt(372,79,.85,.095,"triangle"),Sn>=4.56){v1(),Er=8,oe("jump").disabled=!0,Nu=2.6,Wa(...p1);for(let[t,i]of Ga.entries())i.position.copy(l1[t]).applyQuaternion(so).add(pn),i.visible=!0;qi=0,Yi=!1,Ir=ao=ec=0,gr=[0,0],Ki=!1,bt={},Pp(),tc("\u5DF2\u62B5\u8FBE\u3000 /\u3000"+Hu[_s]),Gt(460,844,.155,.031)}Bt=!0}oe("jump").onclick=Sp;var jm=new qr;function M1(n){let e=Mp.get(es(Ze.x,Ze.z)[0]);return!e||Ht||Tt||Wu()?.[1]!==e.id?!1:(jm.setFromCamera({x:n.clientX/xn*2-1,y:1-n.clientY/gn*2},Ke),jm.intersectObject(e.face.parent,!0).length>0)}function Wu(){if(at==="hold"&&!Tt&&!Ht&&!Hn.length&&Yt)return["\u8C03\u8282\u89C2\u5BDF\u8231\u7167\u660E",0];if(at==="hold"&&!Tt&&Ht===1)return[fr?"\u5173\u95ED\u5168\u606F\u56FE":"\u542F\u52A8\u5168\u606F\u56FE",-1];if(!Yt&&at==="hold"&&!Hn.length&&!Ht&&!Tt){let[n,e]=es(Ze.x,Ze.z);if(xc())return["\u9A7E\u9A76\u53F0",-2];if(Math.hypot(Ze.x-Ci,Ze.z-Ri)<3.27)return[fr?"\u5173\u95ED\u5168\u606F\u56FE":"\u542F\u52A8\u5168\u606F\u56FE",-1];if(e>8.78&&n===0)return[Nn.lift.high?"\u964D\u4E0B\u8D27\u68AF":"\u5347\u8D77\u8D27\u68AF",-3,"lift",n];if(e>8.78&&n===5)return["\u5207\u6362\u5761\u9053\u5F15\u5BFC\u706F",-3,"ramp",n];if(e>8.78&&[1,6,15].includes(n))return[Nn.cases.find(t=>t.i===n).open?"\u5408\u4E0A\u8D27\u7BB1":"\u6253\u5F00\u8D27\u7BB1",-3,"case",n];if(e>8.78&&[4,9,12].includes(n))return["\u6C14\u5BC6\u81EA\u68C0",-3,"seal",n];if(e>6.482&&e<8.76&&rn(es(Ze.x,Ze.z)[2])<1.11)return[Nn.bayDoors[n].pin?"\u6062\u590D\u611F\u5E94":"\u4FDD\u6301\u8231\u95E8\u5F00\u542F",-3,"door",n];if(e>=8.87&&ep.has(n)){let t=ep.get(n);return[In.controlData[t][1],t]}}return null}function mc(n){ac=2.1,oe("feedback").textContent=n,oe("feedback").hidden=!1}function bp(){let n=Wu();if(!n)return;Pi(),$r=.6;let e=n[1];if(e===-3){_1(n.slice(2));return}if(e===-2){$r=0,Rs(!0);return}e===-1?(fr=!fr,xr.holo=Number(fr),Cs.update(),As.rotation.y=0,Gt(310,fr?780:120,.22),mc(fr?"\u5168\u606F\u8239\u4F53\u5DF2\u542F\u52A8":"\u5168\u606F\u8239\u4F53\u5DF2\u5173\u95ED")):gc(e),Bt=!0}function Tp(n){oe("panelReadout").textContent=In.legend(n)}function gc(n){Pi(),Vu=n;let e=$t[5],t=In.cycle(n);Vu=n,b1.forEach(i=>i()),jd=n===37?1.58:.28,Gt(427,126,.042,.048,"triangle"),Gt(667+n*46,698+n*49,.095,.019),xr.light=$t[0],Cs.update(),$t[5]!==e&&(Wi=0);for(let i of Mp.values())i.update();Tt?Tp(n):mc(t),Bt=!0}function Rs(n){n&&(Fn||!(ht||at==="hold"&&xc()))||(Tt=n,n&&(Ii(),yo(),ht&&!qn&&Wa(!0,!1),document.body.classList.remove("clean"),oe("panelTitle").textContent=ht?"\u9A7E\u9A76\u53F0\u3000/\u3000\u98DE\u884C\u5DF2\u6682\u505C":"\u9A7E\u9A76\u53F0\u3000/\u3000\u505C\u9760",oe("closePanel").textContent=ht?"\u7EE7\u7EED\u98DE\u884C\u3000B":"\u79BB\u5F00\u63A7\u5236\u53F0\u3000B",oe("launch").hidden=ht,Tp(-1)),oc=-1,Vu=-1,Bn.style.cursor="",Rr.clear(),bt={},Ki=!1,gr=[0,0],Wi=0,oe("feedback").hidden=!0,ac=0,document.body.classList.toggle("console",n),oe("controls").hidden=!n,mp.clearRect(0,0,xn,gn),Bt=!0,Gt(n?220:470,n?470:220,.104,.028))}function S1(n){return Tn||Sn||!Tt&&(!ht||!qn||To||Fn)?-1:In.pick(ys,n.clientX/xn*2-1,1-n.clientY/gn*2)}function $m(n){In.animate(n,Ir,ao,ht?Pr:0,Kr,xr.alarm?.39+.36*Je(Cr*4):Fr,Tt);for(let[t,i]of Z2)t.intensity=i*[.28,1,1.62][$t[0]];if(at==="hold"){for(let[t,i]of wM)t.intensity=i*[.34,1,1.53][$t[0]];for(let[t,i]of d1)i.rotation.z=Nn.spin*(t===8?1+$t[3]*.62:t===13?.7+.54*$t[4]:.595);As.visible=fr&&(Ht===1||!Yt)&&Math.hypot(Ke.position.x-Ci,Ke.position.z-Ri)<8,As.rotation.y=Math.atan2(Ke.position.x-Ci,Ke.position.z-Ri),ts.rotation.y=Cr*.463,ef.intensity=fr?2.46:.64}let e=ht?ur.map(t=>{let i=t.o.position.clone().sub(pn);return[i.dot(jr),i.dot(Ti)]}):[];if(In.screens({contacts:e,clock:ht?jl:Cr,speed:ht?pr:0,hp:ht?ri:100,boost:ht?La:1,heat:ht?qi:0,roll:ht?Pr:0,locked:Yi,wave:ht?fo:0,kills:ht?uc:0,offline:!ht}),!ht)for(let[t,i]of u1)i.rotation.copy(t.rotation),i.position.copy(t.position)}var wM=yn.children.filter(n=>n.isLight&&!Pa.includes(n)&&n!==ef).map(n=>[n,n.intensity]),Cr=0,Hd=0,tp=0;oe("focus").onclick=()=>Rs(!0);oe("device").onclick=bp;oe("closePanel").onclick=()=>Rs(!1);oe("launch").onclick=()=>{Rs(!1),qn=!0,ns("fly")};var Jr;function EM(){if(!si||!Jr&&!ht)return;if(!Jr){let t=si.createGain();t.gain.value=0,t.connect(si.destination);let i=[1,1.021,2.994].map(()=>{let r=si.createOscillator();return r.type="triangle",r.connect(t),r.start(),r});Jr={gain:t,oscs:i}}let n=si.currentTime,e=Ua&&ht&&!Fn&&!Tt&&!Tn;e===Jr.active&&(!e||rn(pr-Jr.speed)<.05)||(Jr.active=e,Jr.speed=pr,Jr.gain.gain.setTargetAtTime(e?.027:0,n,.08),Jr.oscs.forEach((t,i)=>t.frequency.setTargetAtTime((42+pr*.35)*[1,1.021,2.994][i],n,.104)))}var b1=In.controlData.map(([n,e,t],i)=>{let r=document.createElement("button");return oe("switchList").append(r),r.onclick=()=>gc(i),()=>{r.innerHTML=e+"<small>"+t[$t[i]]+"</small>"}});b1.forEach(n=>n());var T1=Et(ci,new Mn(1.31,1.24),new jt({map:ka,color:0,transparent:!0,depthWrite:!1}));T1.rotation.x=-me/2;T1.position.y=.026;var Xn=0,bs=.2,Hn=[],np=!1,Ar=0,Qm=0,go=!1,Xu=2.97,xo=0,_o=0;Ia(ci,0,0,1.355,1.769,.017);var Ze=ci.position,Yt=0,sf=null,wp=null,qu=null,Wd=[0,.39],AM=[-.32,1.48],CM=[ho,uo-17.31];function Ep(n,e){return e<-10.03&&rn(n-ho)<2.11}function lo(n,e,t=!1,i=0){let r=(t?.046:.221)+i;if(Yt)return Math.hypot(n,e)<1.41-r;let[s,o,a]=es(n,e),c=rn(a);if(Ep(n,e)){let l=rn(n-ho),h=e-uo;if(h<-18.97+r||l>1.895-r)return!1;if(h>-14.4)return l<1.19-r;for(let[u,d]of[[1.219,-15.68],[.959,-17.93]])if(rn(l-u)<.486+r&&rn(h-d)<.553+r)return!1;return!0}return o<vs-.43?Math.hypot(n,e)<1.149+r&&!(rn(n)<.47-r&&e>-.08)||Math.hypot(n-Ci,e-Ri)<.664+r||n<Ci+.27+r&&rn(e-Ri)<1.92+r?!1:o<4.08-r?!0:Bu.includes(s)&&c<.953-r:o<vs+.31?Bu.includes(s)&&c<.897-r:o<Zi-.339?o>=vs+.323+r*.54&&o<Zi-.296-r*.56||c<.826-r:o<Zi+.49?c<.869-r:s===2?c<1.336-r&&n<10.73-r&&e>-10.18:o>ai[s][3]-.252-r||c>o*ei-.182-r?!1:[1,6,15].includes(s)?c<.742-r+nn(0,o-9.62)*.111&&o<ai[s][3]-1.376-r:[3,8,13].includes(s)?c<.927-r&&o<ai[s][3]-1.13-(s===8?.91:.712)-r:s===10?a>-.699+r&&a<.75-r&&o<11.672-r:s===11?c<.962-r&&o<11.112-r:s===7||s===14?c<.914-r&&o<10.648-r:s===0?c<1.38-r&&o<11.627-r&&(a>-.841+r||rn(o-10.472)>.532+r):c<(s===9?.851:1.065)-r&&o<ai[s][3]-.632-r}function Yu(n,e){if(Yt)return Yt===1?"\u4E0A\u5C42\u89C2\u5BDF\u4F4D":"\u4E0B\u5C42\u89C2\u5BDF\u4F4D";if(Ep(n,e))return"\u9A7E\u9A76\u8231";if(Math.hypot(n,e)<1.29)return"\u4E2D\u592E\u7AD6\u4E95";let[t,i]=es(n,e);return i<vs?"\u4E3B\u4F11\u606F\u8231":i<Zi?"\u73AF\u5F62\u8D70\u5ECA":t===2?"\u9A7E\u9A76\u8231\u901A\u9053":ai[t][0]}function xc(){return Yt===0&&Ep(Ze.x,Ze.z)&&Ze.z<uo-15.91}var of=ai.map((n,e)=>[n[0],e===2?CM:Si(e,e===8?9.55:e===0?10.68:10.03),e===2?0:e*oi]);of.push(["\u4E3B\u4F11\u606F\u8231",AM,-1.073],["\u4E2D\u592E\u7AD6\u4E95",Wd,0],["\u4E0A\u5C42\u89C2\u5BDF\u4F4D",Wd,0],["\u4E0B\u5C42\u89C2\u5BDF\u4F4D",Wd,0],["\u73AF\u5ECA\u5DE1\u6E38",Si(0,Kl),me/2]);function Ii(){Hn=[],sf=null,wp=null,qu=null,Bt=!0}function ip(n){Yt=n,Ze.set(0,.152+Yt*4.52,.39),Xn=0,bs=.154,ci.rotation.y=0,Yt?go=!0:go=!1,oe("deckFlash").animate([{opacity:.92},{opacity:0}],{duration:510}),Gt(90,442,.39),Bt=!0}function Ra(n,e,t=.044){let i=Math.ceil(Math.hypot(n[0]-e[0],n[1]-e[1])/.021);for(let r=1;r<=i;r++)if(!lo(n[0]+(e[0]-n[0])*r/i,n[1]+(e[1]-n[1])*r/i,!1,t))return!1;return!0}var Gn=207,Zu=.16,RM=(n,e)=>Math.round(n/Zu+98)+Gn*Math.round(e/Zu+109),Aa=n=>[(n%Gn-98)*Zu,(Math.floor(n/Gn)-109)*Zu],Ca;function w1(n,e){if(Ra(n,e))return[e];Ca||(Ca=Uint8Array.from({length:Gn*Gn},(h,u)=>lo(...Aa(u),!1,.072)?1:0));function t(h){let u=RM(...h),d=null,f=1e3;for(let m=-3;m<=3;m++)for(let x=-3;x<=3;x++){let g=u+m+x*Gn;if(!Ca[g])continue;let p=Aa(g),b=Math.hypot(p[0]-h[0],p[1]-h[1]);b<f&&Ra(h,p,0)&&(f=b,d=g)}return d}let i=t(n),r=t(e);if(i==null||r==null)return[];let s=new Int32Array(Gn*Gn).fill(-1),o=[i];s[i]=i;for(let h=0;h<o.length&&s[r]<0;h++){let u=o[h];for(let d of[-1,1,Gn,-Gn,Gn-1,Gn+1,1-Gn,-1-Gn]){let f=u+d;if(!(!Ca[f]||s[f]>=0)){if(rn(d)!==1&&rn(d)!==Gn){let m=d===Gn-1||d===-Gn-1?-1:1;if(!Ca[u+m]||!Ca[f-m])continue}Ra(Aa(u),Aa(f))&&(s[f]=u,o.push(f))}}}if(s[r]<0)return[];let a=[e];for(let h=r;h!==i;h=s[h])a.push(Aa(h));a.push(Aa(i));let c=[],l=n;for(;a.length;){let h=a.findIndex(u=>Ra(l,u));if(h<0&&(h=a.findIndex(u=>Ra(l,u,0))),h<0)return[];l=a[h],c.push(l),a.length=h}return c}function Ap(n){yo(),Ii(),Yt&&ip(0);let[e,t,i]=of[n],r=w1([Ze.x,Ze.z],t);if(!r.length){oe("place").textContent="\u8BF7\u79FB\u52A8\u4E00\u6B65\u540E\u91CD\u8BD5";return}if(n===20)for(let s=1;s<=64;s++)r.push(Si(s/4,Kl));(n===18||n===19)&&(wp=()=>ip(n===18?1:-1)),sf=n,qu=i,Hn=r,bs=.166,Bt=!0}function IM(){qu!==null&&(Xn=qu,ci.rotation.y=-Xn);let n=wp;Ii(),n&&n()}function Cp(n=!1){if(Pi(),Hn.length){Ii();return}if(Yt){ip(0);return}if(!n&&xc()){qn=!0,ns("fly");return}Ap(n?16:2)}function E1(){if(at!=="hold")return;yo(),Ii();let n=oe("deckChart"),e=n.getContext("2d"),t=(l,h)=>[360+l*21,421+h*21];e.clearRect(0,0,720,720),e.strokeStyle="#57779740",e.lineWidth=1;for(let l=-16;l<=16;l++)e.beginPath(),e.moveTo(360+21*l,0),e.lineTo(360+21*l,720),e.stroke(),e.beginPath(),e.moveTo(0,421+21*l),e.lineTo(720,421+21*l),e.stroke();let i=(l,h,u)=>{e.beginPath(),l.forEach((d,f)=>f?e.lineTo(...t(...d)):e.moveTo(...t(...d))),e.closePath(),e.fillStyle=h,e.fill(),e.strokeStyle=u,e.lineWidth=2,e.stroke()},r=(l,h,u,d,f)=>{e.beginPath(),e.arc(...t(l,h),u*21,0,wt),e.fillStyle=d,e.fill(),e.strokeStyle=f,e.stroke()},s=Yu(Ze.x,Ze.z);r(0,0,8.31,"#203a48","#79bbd8"),r(0,0,5.62,"#112536","#6796a9"),n.points=[];for(let[l,[h,u,d,f]]of ai.entries()){let m="#"+d.toString(16).padStart(6,"0");i([Si(l,8.2,-1.57),Si(l,8.2,1.57),Si(l,f,f*ei-.05),Si(l,f,.05-f*ei)],s===h?"#886335":m+"23",m),l===2&&i([[7.27,-10.2],[7.27,-15.7],[8.49,-17.87],[10.58,-17.87],[11.62,-15.7],[11.62,-10.2]],"#274456",m);let x=l===2?[9.45,-14.6]:Si(l,10.29),g=t(...x);n.points.push(g),e.fillStyle=m,e.font="bold 25px monospace",e.textAlign="center",e.fillText(String(l+1).padStart(2,"0"),g[0],g[1]+9)}for(let l of Bu)e.lineWidth=16,e.strokeStyle="#284456",e.beginPath(),e.moveTo(...t(...Si(l,4.5))),e.lineTo(...t(...Si(l,6.56))),e.stroke();e.lineWidth=2,r(0,0,1.17,"#283443","#96ccdf"),e.font="23px sans-serif",e.fillStyle="#dfecff",e.fillText("\u4E3B\u4F11\u606F\u8231",360,493),e.fillStyle="#8ad7eb",e.font="18px monospace",e.fillText("\u25B2   BOW   /   \u8230\u9996",360,37);let o=Nn.rover.position;r(o.x,o.z,.329,"#70fdcd","#d3fff7");let[a,c]=t(Ze.x,Ze.z);e.save(),e.translate(a,c),e.rotate(Xn),e.fillStyle="#ffca65",e.shadowBlur=13,e.shadowColor="#ffaa33",e.beginPath(),e.moveTo(0,-19),e.lineTo(12,12),e.lineTo(0,7),e.lineTo(-12,12),e.fill(),e.restore(),oe("here").textContent=s+"\u3000 \xB7\u3000\u7EFF\u8272\u5706\u70B9\u4E3A\u673A\u52A1\u8F66",oe("places").replaceChildren(),of.forEach(([l],h)=>{let u=document.createElement("button");u.innerHTML="<small>"+(h<16?String(h+1).padStart(2,"0"):["H","\u2195","\u2191","\u2193","\u27F3"][h-16])+"</small>"+l,l===s&&(u.className="here"),u.onclick=()=>{Pi(),oe("deckMap").close(),Ap(h)},oe("places").append(u)}),oe("deckMap").open||oe("deckMap").showModal()}oe("deckOpen").onclick=E1;oe("deckClose").onclick=()=>oe("deckMap").close();oe("deckChart").onclick=n=>{let e=n.target.getBoundingClientRect(),t=(n.clientX-e.left)*720/e.width,i=(n.clientY-e.top)*720/e.height,r=n.target.points.findIndex(([s,o])=>Math.hypot(s-t,o-i)<44);r<0&&Math.hypot(t-360,i-421)<109&&(r=16),r>=0&&(oe("deckMap").close(),Ap(r))};function PM(){Yt=0,Ii(),je.position.y=.86,Ze.set(-.32,.128,1.48),Xn=-1.073,bs=.216,Hn=[],Ar=0,go=!1,Xu=3.14,ci.rotation.y=-Xn,Rp(0),xo=_o=0}function Rp(n){let e=Je(me*$r/.6);for(let{leg:t,shin:i,arm:r,hand:s,s:o}of dc){let a=Je(Ar)*o*n,c=nn(0,ut(Ar)*o)*n;t.rotation.x=a*.487+c*.31,i.rotation.x=-.755*c;let l=o>0?e:0;r.rotation.x=-.41*a+l*1.15,r.rotation.z=o*(.109+.046*c+l*.11),s.rotation.x=.225+.137*c+.396*l}po.position.y=-.056*Je(Ar)**2*n,po.position.x=.025*ut(Ar)*n,je.rotation.x=-.068*n-.054*e,je.rotation.y=Je(Ar)*.098*n+.13*e,je.rotation.z=ut(Ar)*.035*n,sn.rotation.y=tn(rp(-Xn-ci.rotation.y),-.432,.432)*.63-.12*e,sn.rotation.x=.038*n-.164*e}var rp=n=>Math.atan2(Je(n),ut(n));function LM(n){let e=(bt.KeyW||bt.ArrowUp||0)-(bt.KeyS||bt.ArrowDown||0)+_o,t=(bt.KeyD||0)-(bt.KeyA||0)+xo,i=(bt.ArrowRight||bt.KeyE||0)-(bt.ArrowLeft||bt.KeyQ||0);(e||t||i)&&Ii(),Xn+=i*n*1.89;let r=Xn+Math.atan2(t,e),s=ti(1,Math.hypot(e,t))*n*(bt.ShiftLeft?3.8:2.31);if(Hn.length){let[c,l]=Hn[0],h=Math.hypot(c-Ze.x,l-Ze.z);r=Math.atan2(c-Ze.x,Ze.z-l),s=ti(n*2.41,h),Xn+=rp(r-Xn)*ti(1,n*5.5),Bt=!0,h<=s+1e-5&&Hn.shift()}let o=Ze.clone();if(s){let c=Math.ceil(s/.016);for(let l=0;l<c;l++){let h=Ze.x+Je(r)*s/c,u=Ze.z-ut(r)*s/c;if(lo(h,u)){Ze.x=h,Ze.z=u;continue}lo(h,Ze.z)&&(Ze.x=h),lo(Ze.x,u)&&(Ze.z=u)}ci.rotation.y+=rp(-r-ci.rotation.y)*ti(1,n*15)}let a=Ze.distanceTo(o);Hn.length&&a<1e-5&&s>.01&&Ii(),(np||a||s)&&(Ar+=a*4.57,Rp(ti(1,a/nn(1e-4,n*1.68))),Bt=!0,Math.floor(Ar/me)!==Qm&&(Qm=Math.floor(Ar/me),Gt(129,50,.097,.028,"triangle"))),np=a>1e-4,!Hn.length&&sf!==null&&IM()}function DM(){if(Ht){let o=Wu();oe("device").hidden=!o,o&&(oe("device").textContent=o[0]+"\u3000R"),WM();return}let n=0,e=-Je(Xn),t=ut(Xn);for(let o=.05;o<=Xu;o+=.05){let a=Ze.x+e*o,c=Ze.z+t*o;if(!lo(a,c,!0))break;n=o}ci.visible=!go&&n>1.44,ci.visible?(Ke.position.set(Ze.x+e*n,Yt*4.52+ti(2.37,1.368+n*Math.tan(bs)),Ze.z+t*n),Ke.rotation.set(-bs,-Xn,0,"YXZ")):(Ke.position.set(Ze.x,1.739+Yt*4.52,Ze.z),Ke.rotation.set(.18-bs,-Xn,0,"YXZ"));let i=Wu();oe("device").hidden=!i,i&&(oe("device").textContent=i[0]+"\u3000R");let r=Yu(Ze.x,Ze.z);oe("place").textContent=r;let s=Yt?(Yt>0?"UPPER":"LOWER")+"\u3000/\u3000OBS":r==="\u73AF\u5F62\u8D70\u5ECA"?"RING\u3000/\u3000"+String(es(Ze.x,Ze.z)[0]+1).padStart(2,"0"):"DECK\u3000/\u300001";if(Hn.length){let o=Ze.x,a=Ze.z,c=0;for(let[l,h]of Hn)c+=Math.hypot(o-l,a-h),o=l,a=h;s="\u25B8 "+of[sf][0]+"\u3000"+Math.ceil(c)+" m"}oe("routeInfo").textContent=s,oe("go").textContent=Hn.length?"\u505C\u6B62\u884C\u8D70":Yt?"\u8FD4\u56DE\u4E3B\u7532\u677F":xc()?"\u5165\u5EA7\u9A7E\u9A76  F":"\u524D\u5F80\u9A7E\u9A76\u8231",oe("back").hidden=Yt!==0||Yu(Ze.x,Ze.z)==="\u4E3B\u4F11\u606F\u8231"||Hn.length>0,oe("pov").textContent=go?"\u7B2C\u4E09\u4EBA\u79F0":"\u7B2C\u4E00\u4EBA\u79F0"}var UM=mn.extensions.has("EXT_color_buffer_float")&&mn.extensions.has("OES_texture_float_linear"),Ju=new ki(1,1,{type:UM?xs:Mi,depthTexture:new Ys(1,1),samples:4}),NM=new js(-1,1,1,-1,0,1),FM=new Mn(2,2);function BM(n,e){return new An(FM,new Dn({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:n}))}var ql=BM(`
uniform sampler2D frame,zbuf;uniform vec2 px;uniform float isModel,isRoom,viewScale;
varying vec2 v;
float depth(vec2 uv){float d=texture2D(zbuf,uv).r;return mix(.08/(1.-d*.99995),1./(1.-d*.999285714),isModel);}
float sampleAO(vec2 t,float z,float span){
 float delta=z-depth(t);return clamp(delta/span,-.75,1.)*smoothstep(0.,1.,1.-abs(delta)/(span*6.));}
void main(){
 float z=depth(v);float ao=0.;
 vec3 col=texture2D(frame,v).rgb;
 if(z<mix(120.,300.,isModel)){
 float radius=clamp(viewScale/z,5.,38.);
 vec2 axis=vec2(.73,.68);
 for(int i=0;i<9;i++){
 float s=(float(i)+1.)/9.;float r=1.+radius*s*s;
 vec2 t=axis*px*r;
 float span=z*px.y*r*mix(.57,.32,isModel);
 float a=sampleAO(v+t,z,span)+sampleAO(v-t,z,span);
 ao+=clamp(a-.065,0.,1.);
 axis=mat2(-.737,.676,-.676,-.737)*axis;
 }
 col*=1.-min(.69,ao*mix(.105,.145,isModel));
 vec3 crossSum=texture2D(frame,v+vec2(px.x,0.)).rgb+texture2D(frame,v-vec2(px.x,0.)).rgb+
 texture2D(frame,v+vec2(0.,px.y)).rgb+texture2D(frame,v-vec2(0.,px.y)).rgb;
 col+=clamp(col-crossSum*.25,vec3(-.024),vec3(.025))*.42;
 }
 col=max(vec3(0.),col)*(1.+isRoom*.23);
 col*=mix(vec3(1.025,1.0,.973),vec3(.98,1.,1.02),isModel);
 col*=1.-(1.-isModel)*.43*dot(v-.5,v-.5);
 col=col*(1.33+.18*col)/(1.+.76*col);
 col=pow(col,vec3(1.052,1.042,1.019));
 col+=vec3(.0012,.0021,.0032);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
}`,{frame:{value:Ju.texture},zbuf:{value:Ju.depthTexture},px:{value:new pe},isRoom:{value:0},isModel:{value:0},viewScale:{value:120}});function OM(){let n=Bn.width,e=Bn.height;ql.material.uniforms.px.value.set(1/n,1/e),ql.material.uniforms.isModel.value=at==="model"?1:0,ql.material.uniforms.viewScale.value=e*(at==="model"?1.58:at==="hold"?.065:.58),ql.material.uniforms.isRoom.value=at==="hold"?1:0,mn.setRenderTarget(null),mn.render(ql,NM)}function zM(n){!n.isMeshStandardMaterial||n.userData.weathered||(n.userData.weathered=!0,n.onBeforeCompile=e=>{e.uniforms.patina={value:Wn.patina},e.vertexShader=`varying vec3 localPoint;
`+e.vertexShader.replace("#include <project_vertex>",`
    vec4 objectPoint=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     objectPoint=instanceMatrix*objectPoint;
    #endif
    localPoint=objectPoint.xyz;
    #include <project_vertex>`),e.fragmentShader=`varying vec3 localPoint;uniform sampler2D patina;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>",`
   #include <roughnessmap_fragment>
   vec2 loc=vec2(localPoint.x+localPoint.y*.42,localPoint.z+localPoint.y*.79);
   vec3 stain=texture2D(patina,loc*.246).rgb;
   vec3 wear=texture2D(patina,vec2(loc.y-.71*loc.x,loc.x+.71*loc.y)*.826).rgb;
   float soil=smoothstep(.51,.94,stain.r+.23*(wear.r-.5));
   float oil=smoothstep(.45,.96,stain.g);
   float scuff=max(wear.b*.65,stain.b);
   diffuseColor.rgb*=vec3(1.08)-soil*vec3(.39,.416,.438)-oil*.173;
   diffuseColor.rgb+=scuff*vec3(.112,.104,.092);
   roughnessFactor=clamp(roughnessFactor-.157+.21*(wear.g-.4)+.15*soil-.174*oil,.215,.831);
  `).replace("#include <opaque_fragment>",`
   // Two long white studio sources catch the turned edges and exposed metal.
   vec3 R=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
   float side=pow(abs(R.x),14.)+pow(abs(R.z),18.);
   float rail=pow(max(0.,dot(R,normalize(vec3(-.61,.53,.75)))),34.);
   float fres=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
   outgoingLight+=vec3(.96,.98,1.)*(.025+.21*fres+.32*metalnessFactor)*
    (.7*side+1.25*rail)*pow(1.-roughnessFactor,1.5);
   #include <opaque_fragment>
  `)},n.customProgramCacheKey=()=>"hull-patina-01")}for(let n of[on,yn])n.traverse(e=>{e.isMesh&&[Wn.armor,Wn.metal,Wn.alloy,Wn.grating].includes(e.material.map)&&zM(e.material)});var Ts=0,oo=0,Ss=0,kM=new ct(526344),A1=Ji.children.filter(n=>n.isLight),VM=A1.map(n=>[n.color.clone(),n.intensity,n.position.clone()]),GM=[[16775921,1.06,0,1,0],[16776693,3.91,-16,37,-20],[14738431,1.48,21,11,7],[16770503,.86,9,-4,14]];function HM(n){Ji.background=n?kM:null,A1.forEach((e,t)=>{if(n){let[i,r,s,o,a]=GM[t];e.color.setHex(i),e.intensity=r,e.position.set(s,o,a)}else{let[i,r,s]=VM[t];e.color.copy(i),e.intensity=r,e.position.copy(s)}});for(let e of on.children)e.isSprite&&(e.visible=!n)}var lc=[["\u6574\u8239",-.56,-.55,-3.392,75.9,.959,.609],["\u524D\u90E8\u8D27\u53C9",3.6,1,-14.8,29,2.46,.71],["\u9A7E\u9A76\u8231\u5916\u58F3",10.88,.15,-11.1,24,2.41,.31],["\u88C5\u7532\u4E0E\u96F7\u8FBE",-6.45,3.31,-4.8,24,2.97,.64],["\u6563\u70ED\u9635\u5217",0,1.52,7.52,32,.32,.89],["\u79BB\u5B50\u5F15\u64CE",0,0,7.2,56,-.41,.23],["\u8D77\u843D\u67B6",0,-.97,-2.74,78,2.55,-.548]];function ws(n){document.body.classList.toggle("detail",n>0),Ts=n,Ei=1,oo=Ss=0,n===6&&(xr.gear=1,Cs.update()),ji.shadow.needsUpdate=!ht;let e=lc[n];Xi=e[5],bi=e[6],oe("lensName").textContent=e[0],oe("lens").hidden=at==="fly",Bt=!0}var Ht=0;function Ip(){Ht=(Ht+1)%5,Bt=!0,Ii(),Ei=1,oe("closeName").textContent=["\u89D2\u8272\u8DDF\u968F","\u5168\u606F\u68CB\u684C","\u73AF\u5F62\u8D70\u5ECA","\u9A7E\u9A76\u8231","\u98DE\u884C\u5458"][Ht],Xi=0,bi=0,document.body.classList.toggle("macro",!!Ht),document.body.classList.toggle("projector",Ht===1),oe("pilot").textContent=Ht===4?"\u8FD4\u56DE\u89D2\u8272\u3000V":"\u67E5\u770B\u98DE\u884C\u5458\u3000V"}function yo(){Ht&&(Ht=4,Ip())}function WM(){if(ci.visible=!1,Ht===4){let o=3.62*nn(1,.62*gn/xn)*Ei,a=Xi+.514,c=tn(bi+.065,-1.49,1.49),l=.876+nn(0,1-Ei)*.868;Ke.fov=36,Ke.position.set(Je(a)*ut(c)*o,l+Je(c)*o,-ut(a)*ut(c)*o),Ke.lookAt(0,l,0),Ke.updateProjectionMatrix();return}let[n,e,t,i,r,s]=[[0,0,0,0,0,0],[-.35,1.69,1.356,Ci,1.234,Ri],[.05,1.61,-6.84,3.8,1.57,-6.14],[ho,1.778,-16.67+uo,ho,1.65,-20.8+uo]][Ht];Ke.position.set(n,e,t),Ke.lookAt(i,r,s),Ke.rotation.reorder("YXZ"),Ke.rotation.y+=Xi,Ke.rotation.x=tn(Ke.rotation.x-bi,-1.54,1.54),Ke.fov=tn((xn<gn?72:52)*Ei,21,95),Ke.updateProjectionMatrix()}oe("pilot").onclick=()=>{Ht===4?yo():(Ht=3,Ip())};oe("lens").onclick=()=>at==="hold"?Ip():ws((Ts+1)%lc.length);oe("clean").onclick=()=>document.body.classList.toggle("clean");oe("showUI").onclick=()=>document.body.classList.remove("clean");function C1(){xn=innerWidth,gn=innerHeight,mn.setPixelRatio(ti(devicePixelRatio,2)),mn.setSize(xn,gn,!1),Ju.setSize(Bn.width,Bn.height),Jd.width=xn,Jd.height=gn;for(let n of[Ke,ys,Yl])n.aspect=xn/gn,n.updateProjectionMatrix();Bt=!0}function R1(){so.setFromEuler(new kn(rc,-gp,0,"YXZ")),Ti.set(0,0,-1).applyQuaternion(so),jr.set(1,0,0).applyQuaternion(so),fc.set(0,1,0).applyQuaternion(so)}function Pp(){for(let n=0;n<ti(fo+3,9);n++){let e=pp.clone();Ji.add(e),e.position.copy(pn).addScaledVector(Ti,180+$e()*170).addScaledVector(jr,n?Je(n*2.4)*(62+$e()*102):0).addScaledVector(fc,n?ut(n*2.4)*82:0),ur.push({o:e,life:2,wait:3+$e()*6,phase:n})}}function I1(){for(let n of[ur,xp,Da]){for(let e of n)e.o.removeFromParent(),e.shock&&(e.o.geometry.dispose(),e.o.material.dispose());n.length=0}}function ns(n){Tn&&za(!1),v1(),n==="fly"&&(xr.gear=0,cc.visible=!1,Cs.update()),Tt&&Rs(!1),oe("feedback").hidden=!0,ac=0,oc=-1,Bn.style.cursor="",$r=Fr=Kr=qi=Uu=Ql=Na=Gu=Wi=Ir=ao=ec=$d=Qd=0,Yi=!1,at=n,HM(n==="model"),document.body.dataset.mode=n,Bt=!0,ht=n==="fly",Fn=!1,Yt=0,Ii(),oe("overlay").hidden=!0,mp.clearRect(0,0,xn,gn),I1(),on.position.set(0,0,0),on.rotation.set(0,0,0),pn.set(0,0,0),Xi=2.55,bi=.55,Ei=1,gr=[0,0],Ki=!1,bt={},yo(),ws(0),document.body.classList.remove("clean"),n==="hold"&&PM();for(let[e,t]of Ga.entries())t.position.copy(l1[e]),t.visible=ht;ht&&(gp=rc=Pr=jl=uc=Zl=Fr=0,pr=23,ri=100,fo=1,La=1,R1(),Pp(),Gt(65,310,.94),Wa(qn,!1),oe("pause").textContent="\u2161")}function vo(n=!1){Tt&&Rs(!1),document.body.classList.remove("clean"),ht&&(Fn=!Fn,oe("overlay").hidden=!Fn,oe("result").textContent=n?"\u62A4\u76FE\u8017\u5C3D":"\u98DE\u884C\u6682\u505C",oe("report").textContent="\u7B2C "+fo+" \u6CE2\u3000 /\u3000 \u51FB\u7834 "+uc+" \u67B6",oe("resume").textContent=n?"\u91CD\u65B0\u51FA\u53D1":"\u7EE7\u7EED\u98DE\u884C",oe("pause").textContent=Fn?"\u25B7":"\u2161",Ki=!1,gr=[0,0],bt={},Bt=!0)}var P1=n=>new jt({color:n,transparent:!0,opacity:.61,depthWrite:!1,blending:lr}),XM=P1(16337952),qM=P1(2538239),YM=new Un(.079,.446,13.7,7);function e1(n,e,t){let i=Et(Ji,cM,t?uM:hM);i.position.copy(n),i.quaternion.setFromUnitVectors(i1,e);for(let r of[-1,1])Dr(i,0,r*2.86,0,t?16732973:1499135,4.19,.66);Et(i,YM,t?XM:qM,0,-3.61,0),xp.push({o:i,bad:t,v:e.clone().multiplyScalar(t?96:390+pr),life:t?6:1.9})}function Xd(n,e){let t=Et(Ji,new ha(.77,1,56),new jt({color:e>8?16756071:10156799,transparent:!0,opacity:.76,side:$n,depthWrite:!1,blending:lr}));t.position.copy(n),t.quaternion.copy(on.quaternion),Da.push({o:t,v:new _n,life:.336,shock:e>8?54:21});for(let r=0;r<e;r++){let s=Et(Ji,fM,dM);s.position.copy(n),s.scale.setScalar(.3+$e()*1.19),Da.push({o:s,v:new _n($e()-.5,$e()-.5,$e()-.5).multiplyScalar(49),life:.17+$e()*.57})}let i=Dr(Ji,...n.toArray(),16742938,e*1.66);Da.push({o:i,v:new _n,life:.32})}function t1(n){Fr>.14||(Gu=0,ri=nn(0,ri-n),Fr=.45,Gt(141,25,.39,.13,"triangle"),ri||vo(!0))}function ZM(n){jl+=n;let e=tn((bt.KeyD||bt.ArrowRight||0)-(bt.KeyA||bt.ArrowLeft||0)+gr[0],-1,1),t=tn((bt.KeyW||bt.ArrowUp||0)-(bt.KeyS||bt.ArrowDown||0)+gr[1],-1,1),i=$t[2]?1.36:1,r=1-Math.exp(-n*($t[2]?8.1:5.92));Ir+=(e-Ir)*r,ao+=(t-ao)*r,$d=Ir*1.218*i,Qd=ao*1.088*i,gp+=$d*n,rc=tn(rc+Qd*n,-1.51,1.51);let s=(bt.KeyQ||0)-(bt.KeyE||0);ec+=(s*.837-ec)*(1-Math.exp(-n*4.6)),Pr+=(ec-Ir*.536-Pr)*(1-Math.exp(-n*6.2));let o=bt.ShiftLeft||bt.ShiftRight||bt.boost,a=o&&La>.01;La=tn(La+n*(a?-.37:o?0:[.176,.085,.341][$t[4]]),0,1),Gu+=n,Gu>3.2&&ri>0&&(ri=ti(100,ri+n*[1.03,4.42,.29][$t[4]])),Km=a?108:bt.KeyX?6:[17,32,56][$t[3]],pr+=(Km-pr)*(1-Math.exp(-n*2.637)),R1(),pn.addScaledVector(Ti,pr*n),on.position.copy(pn),on.quaternion.copy(so),on.rotateZ(Pr),Fr=nn(0,Fr-n),Zl-=n,Ql=nn(0,Ql-n),Na=nn(0,Na-n),Kr=nn(0,Kr-n*6.1);let c=bt.Space||Ki;if(qi=nn(0,qi-n*(Yi?.49:c?.112:.402)*[.76,1,1.43][xr.fans]),Yi&&qi<.29&&(Yi=!1,Gt(341,732,.087,.043)),!Yi&&$t[5]&&c&&Zl<=0&&!Wi&&(Wi=3),!Yi&&Zl<=0&&(c||Wi)){let l=.989,h=null;if($t[6])for(let d of ur){let f=d.o.position.clone().sub(pn).normalize().dot(Ti);f>l&&(h=d.o.position,l=f)}let u=h||pn.clone().addScaledVector(Ti,250);Uu++;for(let d of[-1,1]){let f=new _n(d*4,Uu%2?1.19:-1.19,-13.8).applyQuaternion(on.quaternion).add(pn);e1(f,u.clone().sub(f).normalize(),!1)}Kr=1,Wi>0&&Wi--,Zl=$t[5]?Wi?.093:.436:.167,qi=ti(1,qi+($t[5]?.083:.072)),qi>=1&&(Yi=!0,Wi=0,Gt(211,88,.294,.067,"square")),Gt(Uu%2?1238:998,80,.167,.067,"triangle"),Gt(224,43,.139,.063,"sawtooth")}for(let l of ur){let h=pn.clone().sub(l.o.position),u=h.length();if(u>510){l.o.position.copy(pn).addScaledVector(Ti,307).addScaledVector(jr,($e()-.5)*240);continue}l.o.lookAt(pn),l.o.rotateZ(jl*1.35+l.phase),l.o.position.addScaledVector(h.normalize(),n*(u>137?9:-44)).addScaledVector(jr,n*6*Je(jl+l.phase)),l.wait-=n,l.wait<0&&u<310&&(e1(l.o.position,h,!0),l.wait=nn(2.5,6-fo*.35)+$e()*3)}for(let l of[xp,Da])for(let h=l.length-1;h>=0;h--){let u=l[h],d=u.o.position.clone();if(u.o.position.addScaledVector(u.v,n),u.life-=n,u.shock)u.o.scale.setScalar(1+(.336-u.life)*u.shock),u.o.material.opacity=nn(0,u.life*1.9),u.life<=0&&(u.o.material.dispose(),u.o.geometry.dispose());else if(l===Da)u.o.scale.multiplyScalar(Math.exp(-n*3.1));else{let f=new Bl(d,u.o.position);if(u.bad)f.closestPointToPoint(pn,!0,new _n).distanceTo(pn)<11&&(t1(12),u.life=0);else for(let m=ur.length-1;m>=0;m--){let x=ur[m];if(f.closestPointToPoint(x.o.position,!0,new _n).distanceTo(x.o.position)<7){u.life=0,x.life--,Ql=.206,Kr=nn(Kr,.12),Gt(245,660,.076,.042),x.life?Xd(x.o.position,6):(Na=.56,Xd(x.o.position,31),x.o.removeFromParent(),ur.splice(m,1),uc++,Gt(119,22,.6,.17,"sawtooth"));break}}}u.life<=0&&(u.o.removeFromParent(),l.splice(h,1))}ur.length||(fo++,ri=ti(100,ri+18),Pp());for(let l of Ga){let h=l.position.distanceTo(pn);h<l.scale.z+7&&(t1(9),Xd(l.position,14),h=999),h>485&&l.position.copy(pn).addScaledVector(Ti,317).addScaledVector(jr,($e()-.5)*588).addScaledVector(fc,($e()-.5)*325)}}function JM(){let n=mp,e=xn,t=gn;n.clearRect(0,0,e,t),Fr&&(n.strokeStyle="rgba(255,72,42,"+Fr+")",n.lineWidth=38,n.strokeRect(0,0,e,t));function i(a){let c=a.clone().project(Ke);return[(1+c.x)*e/2,(1-c.y)*t/2,c.z>1]}let[r,s]=i(pn.clone().addScaledVector(Ti,250));n.lineWidth=1.5,n.strokeStyle="#affcff",n.fillStyle="#c9ffff",n.beginPath(),n.arc(r,s,15,0,wt),n.stroke(),n.fillRect(r-2,s-2,4,4);for(let a=0;a<4;a++){let c=a*me/2;n.beginPath(),n.moveTo(r+ut(c)*10,s+Je(c)*10),n.lineTo(r+ut(c)*24,s+Je(c)*24),n.stroke()}if($t[7]){n.save(),n.translate(r,s),n.rotate(-Pr),n.lineWidth=1,n.strokeStyle="#8ac8dba3",n.fillStyle="#c1eff9bc",n.font="10px monospace";let a=ti(108,e*.145);for(let c of[-1,1])for(let l=-3;l<=3;l++){let h=(l-rc*5%1)*18;n.beginPath(),n.moveTo(c*a,h),n.lineTo(c*(a+(l?6:13)),h),n.stroke()}n.restore(),n.beginPath(),n.strokeStyle=Yi?"#ff7152":qi>.74?"#ffa360":"#80ddea",n.lineWidth=2.8,n.arc(r,s,31,me*.134,me*(.134+.73*qi)),n.stroke(),Yi&&(n.fillStyle="#ffb58c",n.font="bold 13px sans-serif",n.textAlign="center",n.fillText("\u51B7\u5374\u4E2D",r,s+55))}if(Ql>0){n.save(),n.translate(r,s),n.strokeStyle=Na?"#ffbd57":"#f6fcff",n.lineWidth=2.5;for(let a of[-1,1])for(let c of[-1,1])n.beginPath(),n.moveTo(a*5,c*5),n.lineTo(a*12,c*12),n.stroke();n.restore()}Na>0&&(n.fillStyle="#ffcd70",n.textAlign="center",n.font="bold 14px sans-serif",n.fillText("\u51FB\u7834\u3000+1",r,s-42));let o=ur.map(a=>{let c=a.o.position.clone().sub(pn);return[c.dot(jr),c.dot(Ti)]});if($t[7]&&xn>680){let a=[200,500,900][$t[1]],c=40;n.save(),n.translate(e*.047+c,t*.172+c),n.fillStyle="#061522a8",n.beginPath(),n.arc(0,0,c,0,wt),n.fill(),n.lineWidth=1,n.strokeStyle="#9cdae580";for(let l=1;l<=2;l++)n.beginPath(),n.arc(0,0,c*.5*l,0,wt),n.stroke();n.beginPath(),n.moveTo(-c,0),n.lineTo(c,0),n.moveTo(0,-c),n.lineTo(0,c),n.stroke(),n.fillStyle="#b5efff",n.font="11px monospace",n.textAlign="center",n.fillText(a+" m",0,c+15),n.fillText("\u25B2",0,4),n.fillStyle="#ff9369";for(let[l,h]of o)Math.hypot(l,h)<a&&n.fillRect(c*l/a-2,-c*h/a-2,4,4);n.restore()}if($t[7])for(let a of ur){let c=a.o.position,l=c.distanceTo(pn),[h,u,d]=i(c),f=tn(2400/l,13,52);if(n.strokeStyle="#ff8563",n.fillStyle="#ffb096",n.textAlign="center",n.font="12px monospace",d||rn(h-e/2)>e*.47||rn(u-t/2)>t*.425||qn&&u+f+15>t*(To?.654:.622)){let m=Math.atan2((u-t/2)*(d?-1:1),(h-e/2)*(d?-1:1));n.save(),n.translate(e/2+e*.41*ut(m),t/2+t*(qn&&Je(m)>0?.114:.352)*Je(m)),n.rotate(m),n.beginPath(),n.moveTo(7,0),n.lineTo(-6,-5),n.lineTo(-6,5),n.fill(),n.restore()}else{$t[6]&&c.clone().sub(pn).normalize().dot(Ti)>.989&&(n.fillStyle=n.strokeStyle="#ffda78");for(let m of[-1,1])for(let x of[-1,1])n.beginPath(),n.moveTo(h+m*f*.45,u+x*f),n.lineTo(h+m*f,u+x*f),n.lineTo(h+m*f,u+x*f*.45),n.stroke();n.fillText(Math.round(l)+" m",h,u+f+15)}}oe("temp").style.width=100*qi+"%",oe("temp").style.background=Yi?"#ff5838":"#f3b968",oe("health").style.width=ri+"%",oe("energy").style.width=La*100+"%",oe("speed").textContent=Math.round(pr),oe("score").textContent="\u7B2C "+fo+" \u6CE2\u3000 /\u3000 \u51FB\u7834 "+uc}function L1(){let n=xn/gn;Ke.view?.enabled&&Ke.clearViewOffset();let e=0,t=0;if(Tn&&!ht){let i=oe("engineRoom").getBoundingClientRect();i.width>xn*.56?t=gn-i.top:e=xn-i.left}if(Ke.near=at==="model"?1:.08,Ke.far=at==="model"?1400:1600,Ke.fov=ht?64:at==="hold"?n<.9?85:71:39,Ke.updateProjectionMatrix(),ji.shadow.intensity=ht?0:.83,on.visible=at==="model"||ht&&!qn,Tt)Ke.position.set(0,0,0),Ke.rotation.set(0,0,0);else if(ht)qn?(Ke.position.copy(pn),Ke.quaternion.copy(on.quaternion)):(Ke.position.copy(pn).addScaledVector(Ti,-nn(36,28/n)).addScaledVector(fc,nn(15,11/n)),Ke.quaternion.copy(so),Ke.rotateX(-.108),Ke.rotateZ(Pr*.237),Ke.position.addScaledVector(jr,-Ir*2.23));else if(at==="model"){let[,i,r,s,o]=lc[Ts];Ke.fov=14.35,Ke.updateProjectionMatrix();let a=1.32*Ei*nn(o*gn/(gn-t),o*1.54*gn/(xn-e));i+=oo*ut(Xi)-Ss*Je(Xi)*Je(bi),r+=Ss*ut(bi),s-=oo*Je(Xi)+Ss*ut(Xi)*Je(bi),Ke.position.set(i+Je(Xi)*ut(bi)*a,r+Je(bi)*a,s+ut(Xi)*ut(bi)*a),Ke.lookAt(i,r,s)}else DM();if((e||t)&&Ke.setViewOffset(xn,gn,e/2,t/2,xn,gn),mn.setRenderTarget(Ju),Sn&&m1.show(Sn,Ke),Yl.copy(Ke),Yl.position.set(0,0,0),mn.clear(),at==="hold"&&Ht===4)mn.render(bo,Ke);else if(at==="hold"&&!Tt){$m(tp);let i=Ht?0:Yt;for(let r of yn.children)!r.isLight&&r!==ci&&r!==As&&(r.visible=!i);if(Zd[0].visible=i===1,Zd[1].visible=i===-1,!i){let[r,s]=es(Ke.position.x,Ke.position.z);hc.forEach((o,a)=>{o.visible=s<5.8||rn(r-a)<=4||rn(r-a)>=12}),Va.visible=Ke.position.x>1&&Ke.position.z<-.3}oM(Ke.position.x,Ke.position.z);for(let r of Pa)r.intensity*=[.59,1,1.52][$t[0]],$t[0]||r.color.setHex(13849134),xr.alarm&&(r.color.setHex(16725532),r.intensity*=1.57+1.19*Je(Cr*4));mn.render(Fa,Yl),mn.clearDepth(),mn.render(yn,Ke)}else if((ht||Tt)&&($m(tp),mn.render(Fa,Yl),mn.clearDepth()),Tt||mn.render(Ji,Ke),Tt||ht&&qn){mn.clearDepth();let i=To&&!Tt;_M(i),i?ys.position.set(0,.176,nn(1.25,1.018/n)):ys.position.set(0,Tt?-.72:-.091,Tt?0:.118),ys.rotation.set(0,0,0),ys.fov=Tt?2*Math.atan(nn(.64,1.086/n))*180/me:i?65:74,ys.updateProjectionMatrix(),mn.render(Ps,ys)}OM(),ht&&!Tt&&!Sn&&!Tn&&JM(),Bt=!1}function Wa(n,e){qn=n,To=e,oe("view").textContent=e?"\u9A7E\u9A76\u8231":qn?"\u8FFD\u5C3E\u89C6\u89D2":"\u540E\u6392\u89C6\u89D2",oc=-1,Bn.style.cursor="",Bt=!0}function D1(){Wa(!qn||To,!qn)}function Lp(){ns("model")}oe("home").onclick=Lp;oe("exit").onclick=Lp;oe("view").onclick=D1;oe("fly").onclick=()=>{Pi(),qn=!0,ns("fly")};oe("room").onclick=()=>{Pi(),ns("hold")};oe("pause").onclick=()=>{ri&&vo()};oe("resume").onclick=()=>ri?vo():ns("fly");oe("sound").onclick=()=>{Pi(),Ua=!Ua,oe("sound").classList.toggle("off",!Ua),Gt(460,640,.12)};oe("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();document.fullscreenEnabled||(oe("full").hidden=!0);oe("help").onclick=()=>{ht&&!Fn&&vo(),oe("manual").showModal()};oe("close").onclick=()=>oe("manual").close();oe("reset").onclick=()=>ns(at);onkeydown=n=>{if(oe("deckMap").open&&n.code==="KeyM"&&!n.repeat){oe("deckMap").close();return}if(!(oe("manual").open||oe("deckMap").open)){if(Sn){!n.repeat&&(n.code==="Escape"||n.code==="KeyP")&&ri&&vo();return}if(!n.repeat&&n.code==="KeyG"&&!Tt){za(),n.preventDefault();return}if(Tn){n.code==="Escape"&&za(!1),n.code==="KeyJ"&&ht&&!n.repeat&&oe("shortJump").click();return}if(!n.repeat&&ht&&n.code==="KeyJ"){Sp();return}if(Tt){if(n.repeat)return;n.code==="KeyB"||n.code==="Escape"||n.code==="KeyR"?Rs(!1):/^Digit[1-8]$/.test(n.code)?gc(Number(n.code.slice(-1))-1):n.code==="KeyF"&&!ht&&oe("launch").click(),n.preventDefault();return}if(!n.repeat&&n.code==="KeyB"&&(ht||at==="hold"&&xc())){Rs(!0);return}if(!n.repeat&&n.code==="KeyV"&&at==="hold"){oe("pilot").click();return}if(!n.repeat&&n.code==="KeyR"&&at==="hold"){bp();return}if(n.code==="KeyM"&&at==="hold"&&!n.repeat){E1();return}if(at==="model"&&!n.repeat){if(n.code==="Escape"||n.code==="Digit0"){ws(0);return}if(/^Digit[1-6]$/.test(n.code)){ws(Number(n.code.slice(-1)));return}}if(n.code==="KeyH"&&!n.repeat){oe("clean").click();return}if(at==="hold"&&Ht){if(n.code==="Escape"||n.code==="KeyC"){yo();return}!n.repeat&&n.code==="KeyF"&&yo()}at==="hold"&&!n.repeat&&(n.code==="KeyC"&&oe("pov").click(),n.code==="KeyF"&&Cp()),n.code==="Space"&&n.preventDefault(),n.repeat||(ht?(n.code==="KeyC"&&D1(),n.code==="KeyV"&&Wa(!0,!To),(n.code==="Escape"||n.code==="KeyP")&&ri&&vo()):n.code==="Enter"?oe("fly").click():n.code==="Escape"&&Lp()),bt[n.code]=1}};onkeyup=n=>bt[n.code]=0;onblur=()=>{xo=_o=0,Ii(),bt={},gr=[0,0],Ki=!1,ht&&!Fn&&!Tt&&!Tn&&vo()};var Rr=new Map;Bn.onpointerdown=n=>{if(Sn||Tn)return;let e=n.button===0&&y1(n);if(e){_1(e);return}if(at==="hold"&&n.button===0&&M1(n)){bp();return}let t=S1(n);if(t>=0&&n.button===0){gc(t);return}Tt||Fn||(Bn.setPointerCapture(n.pointerId),Rr.set(n.pointerId,{x:n.clientX,y:n.clientY,sx:n.clientX,sy:n.clientY}),ht&&n.pointerType==="mouse"&&n.button===0&&(Ki=!0))};Bn.onpointermove=n=>{if(Sn||Tn)return;if(at==="hold"&&!Tt&&!Rr.size&&(Bn.style.cursor=M1(n)||y1(n)?"pointer":""),Tt||ht&&qn&&!Rr.size){let r=S1(n);r!==oc&&(Bn.style.cursor=r>=0?"pointer":"",oc=r,Tt?Tp(r>=0?r:Vu):r>=0&&mc(In.brief(r)))}if(Tt)return;let e=Rr.get(n.pointerId);if(!e)return;let t=n.clientX-e.x,i=n.clientY-e.y;if(at==="model"&&(n.buttons===2||n.shiftKey)){let r=Ei*lc[Ts][4]*.333/ti(gn,xn/1.54);oo=tn(oo-t*r,-24,24),Ss=tn(Ss+i*r,-18,18),e.x=n.clientX,e.y=n.clientY,Bt=!0;return}if(ht)gr=[tn((n.clientX-e.sx)/67,-1,1),tn((e.sy-n.clientY)/67,-1,1)];else if(at==="hold"&&!Ht)Xn-=t*.005,bs=tn(bs-i*.004,-.42,.64),Ii();else if(Rr.size===2){if(at==="model"){let o=Ei*lc[Ts][4]*.165/ti(gn,xn/1.54);oo=tn(oo-t*o,-24,24),Ss=tn(Ss+i*o,-18,18)}let r=[...Rr.values()].find(o=>o!==e),s=Math.hypot(r.x-e.x,r.y-e.y);Ei=tn(Ei*s/nn(1,Math.hypot(r.x-n.clientX,r.y-n.clientY)),at==="model"&&!Ts?.24:.33,1.85)}else Xi-=t*.007,bi=tn(bi+i*.006,-1.565,1.565);e.x=n.clientX,e.y=n.clientY,Bt=!0};Bn.onlostpointercapture=n=>{Rr.delete(n.pointerId),gr=[0,0],Ki=!1};Bn.oncontextmenu=n=>n.preventDefault();Bn.ondblclick=()=>{at==="model"&&ws(0)};Bn.onwheel=n=>{if(!(Sn||Tn)){if(at==="hold"&&!Ht){Xu=tn(Xu+n.deltaY*.004,1.57,3.94),Bt=!0;return}Ei=tn(Ei*Math.exp(n.deltaY*.001),at==="model"&&!Ts?.24:.33,1.85),Bt=!0}};for(let n of["fire","boost"]){let e=oe(n);e.onpointerdown=t=>{e.setPointerCapture(t.pointerId),n==="fire"?Ki=!0:bt.boost=1},e.onlostpointercapture=()=>{n==="fire"?Ki=!1:bt.boost=0}}oe("go").onclick=()=>Cp();oe("pov").onclick=()=>{go=!go,Bt=!0};oe("back").onclick=()=>Cp(!0);oe("desk").onclick=()=>{ns("hold"),Ze.set(ho,.128,uo-17.1),Xn=0,ci.rotation.y=0};var Is=oe("pad");function U1(n){let e=Is.getBoundingClientRect(),t=2*(n.clientX-e.left)/e.width-1,i=2*(n.clientY-e.top)/e.height-1,r=nn(1,Math.hypot(t,i));xo=t/r,_o=-i/r,Is.firstChild.style.transform="translate("+xo*80+"%,"+-_o*80+"%)"}Is.onpointerdown=n=>{Pi(),Is.setPointerCapture(n.pointerId),U1(n)};Is.onpointermove=n=>{Is.hasPointerCapture(n.pointerId)&&U1(n)};Is.onlostpointercapture=()=>{xo=_o=0,Is.firstChild.style.transform=""};onresize=C1;C1();ns("model");nc.position.set(.535,.256,-1).normalize().multiplyScalar(510).applyEuler(new kn(-.55,2.49,0,"YXZ"));L1();oe("loading").remove();var n1=performance.now();function N1(n){let e=tn((n-n1)/1e3,0,.155);if(n1=n,tp=e,Cr+=e,Hd+=e,ac>0&&(ac-=e)<=0&&(oe("feedback").hidden=!0),jd>0&&(jd-=e,Bt=!0),bM(e),ht&&!Fn&&!Tt&&!Tn&&TM(e),ht&&!Fn&&!Tt&&!Tn&&!Sn){let t=Math.ceil(e/.05);for(let i=0;i<t&&!Fn;i++)ZM(e/t);Bt=!0}at==="hold"&&!Tt&&!Tn&&!oe("manual").open&&!oe("deckMap").open&&(Ht||($r>0&&($r=nn(0,$r-e),Rp(0),Bt=!0),LM(e)),Ht!==4&&(fr&&(Ht===1||Math.hypot(Ze.x-Ci,Ze.z-Ri)<7)||[3,8,13].includes(es(Ze.x,Ze.z)[0])&&Math.hypot(Ze.x,Ze.z)>8.18)&&Hd>.042&&(Hd=0,Bt=!0)),EM(),Bt&&L1(),requestAnimationFrame(N1)}requestAnimationFrame(N1);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
