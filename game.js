var om=0,zd=1,am=2;var kd=1,gf=2,Jr=3,Ar=0,Kn=1,hi=2,vs=0,bo=1,Pr=2,Vd=3,Gd=4,lm=5,Gs=100,cm=101,hm=102,fm=103,um=104,dm=200,pm=201,mm=202,gm=203,Oh=204,zh=205,xm=206,_m=207,ym=208,vm=209,Mm=210,Sm=211,bm=212,Tm=213,wm=214,xf=0,_f=1,yf=2,To=3,vf=4,Mf=5,Sf=6,bf=7,Hd=0,Em=1,Am=2,Ms=0,Cm=1,Rm=2,Im=3,Pm=4,Lm=5,Dm=6,Um=7;var Wd=300,Uo=301,No=302,tl=303,Tf=304,wc=306,Hs=1e3,Vs=1001,kh=1002,Li=1003,Nm=1004;var Ec=1005;var Cr=1006,wf=1007;var Js=1008;var qi=1009,Xd=1010,qd=1011,el=1012,Ef=1013,Ks=1014,Lr=1015,$s=1016,Af=1017,Cf=1018,nl=1020,Yd=35902,Zd=35899,jd=1021,Jd=1022,lr=1023,Ua=1026,il=1027,Rf=1028,If=1029,Kd=1030,Pf=1031;var Lf=1033,Ac=33776,Cc=33777,Rc=33778,Ic=33779,Df=35840,Uf=35841,Nf=35842,Ff=35843,Bf=36196,Of=37492,zf=37496,kf=37808,Vf=37809,Gf=37810,Hf=37811,Wf=37812,Xf=37813,qf=37814,Yf=37815,Zf=37816,jf=37817,Jf=37818,Kf=37819,$f=37820,Qf=37821,tu=36492,eu=36494,nu=36495,iu=36283,ru=36284,su=36285,ou=36286;var jl=2300,Vh=2301,Fh=2302,Ad=2400,Cd=2401,Rd=2402;var Fm=3200,Bm=3201;var $d=0,Om=1,Dr="",rn="srgb",wo="srgb-linear",Jl="linear",Ze="srgb";var Mo=7680;var Id=519,zm=512,km=513,Vm=514,Qd=515,Gm=516,Hm=517,Wm=518,Xm=519,Gh=35044;var tp="300 es",Er=2e3,Kl=2001;var _s=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],S0=1234567,La=Math.PI/180,Na=180/Math.PI;function qr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(oi[n&255]+oi[n>>8&255]+oi[n>>16&255]+oi[n>>24&255]+"-"+oi[t&255]+oi[t>>8&255]+"-"+oi[t>>16&15|64]+oi[t>>24&255]+"-"+oi[e&63|128]+oi[e>>8&255]+"-"+oi[e>>16&255]+oi[e>>24&255]+oi[i&255]+oi[i>>8&255]+oi[i>>16&255]+oi[i>>24&255]).toLowerCase()}function _e(n,t,e){return Math.max(t,Math.min(e,n))}function ep(n,t){return(n%t+t)%t}function Fg(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function Bg(n,t,e){return n!==t?(e-n)/(t-n):0}function ql(n,t,e){return(1-e)*n+e*t}function Og(n,t,e,i){return ql(n,t,1-Math.exp(-e*i))}function zg(n,t=1){return t-Math.abs(ep(n,t*2)-t)}function kg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Vg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Gg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Hg(n,t){return n+Math.random()*(t-n)}function Wg(n){return n*(.5-Math.random())}function Xg(n){n!==void 0&&(S0=n);let t=S0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qg(n){return n*La}function Yg(n){return n*Na}function Zg(n){return(n&n-1)===0&&n!==0}function jg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Jg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Kg(n,t,e,i,r){let s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+i)/2),h=o((t+i)/2),f=s((t-i)/2),d=o((t-i)/2),u=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":n.set(a*h,c*f,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*u,a*l);break;case"YXY":n.set(c*u,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function wr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var rl={DEG2RAD:La,RAD2DEG:Na,generateUUID:qr,clamp:_e,euclideanModulo:ep,mapLinear:Fg,inverseLerp:Bg,lerp:ql,damp:Og,pingpong:zg,smoothstep:kg,smootherstep:Vg,randInt:Gg,randFloat:Hg,randFloatSpread:Wg,seededRandom:Xg,degToRad:qg,radToDeg:Yg,isPowerOfTwo:Zg,ceilPowerOfTwo:jg,floorPowerOfTwo:Jg,setQuaternionFromProperEuler:Kg,normalize:qe,denormalize:wr},It=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hi=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],f=i[r+3],d=s[o+0],u=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==d||l!==u||h!==g){let m=1-a,p=c*d+l*u+h*g+f*x,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let R=Math.sqrt(M),C=Math.atan2(R,p*_);m=Math.sin(m*C)/R,a=Math.sin(a*C)/R}let y=a*_;if(c=c*m+d*y,l=l*m+u*y,h=h*m+g*y,f=f*m+x*y,m===1-a){let R=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=R,l*=R,h*=R,f*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],f=s[o],d=s[o+1],u=s[o+2],g=s[o+3];return t[e]=a*g+h*f+c*u-l*d,t[e+1]=c*g+h*d+l*f-a*u,t[e+2]=l*g+h*u+a*d-c*f,t[e+3]=h*g-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),f=a(s/2),d=c(i/2),u=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"YZX":this._x=d*h*f+l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f-d*u*g;break;case"XZY":this._x=d*h*f-l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(s-l)*u,this._z=(o-r)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(r+o)/u,this._z=(s+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(s-l)/u,this._x=(r+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-r)/u,this._x=(s+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*r+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(b0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(b0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),h=2*(a*e-s*r),f=2*(s*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-s*f,this.z=r+c*f+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ku.copy(this).projectOnVector(t),this.sub(Ku)}reflect(t){return this.sub(Ku.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ku=new N,b0=new Hi,ve=class n{constructor(t,e,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l)}set(t,e,i,r,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],u=i[5],g=i[8],x=r[0],m=r[3],p=r[6],_=r[1],M=r[4],y=r[7],R=r[2],C=r[5],E=r[8];return s[0]=o*x+a*_+c*R,s[3]=o*m+a*M+c*C,s[6]=o*p+a*y+c*E,s[1]=l*x+h*_+f*R,s[4]=l*m+h*M+f*C,s[7]=l*p+h*y+f*E,s[2]=d*x+u*_+g*R,s[5]=d*m+u*M+g*C,s[8]=d*p+u*y+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*s,u=l*s-o*c,g=e*f+i*d+r*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(r*l-h*i)*x,t[2]=(a*i-r*o)*x,t[3]=d*x,t[4]=(h*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=u*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($u.makeScale(t,e)),this}rotate(t){return this.premultiply($u.makeRotation(-t)),this}translate(t,e){return this.premultiply($u.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$u=new ve;function np(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qm(){let n=Fa("canvas");return n.style.display="block",n}var T0={};function Ba(n){n in T0||(T0[n]=!0,console.warn(n))}function Ym(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var w0=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),E0=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $g(){let n={enabled:!0,workingColorSpace:wo,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ze&&(r.r=xs(r.r),r.g=xs(r.g),r.b=xs(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ze&&(r.r=Da(r.r),r.g=Da(r.g),r.b=Da(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Dr?Jl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ba("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ba("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wo]:{primaries:t,whitePoint:i,transfer:Jl,toXYZ:w0,fromXYZ:E0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:i,transfer:Ze,toXYZ:w0,fromXYZ:E0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}var ke=$g();function xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Da(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ua,Hh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ua===void 0&&(ua=Fa("canvas")),ua.width=t.width,ua.height=t.height;let r=ua.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=ua}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=xs(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xs(e[i]/255)*255):e[i]=xs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qg=0,Oa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=qr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Qu(r[o].image)):s.push(Qu(r[o]))}else s=Qu(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function Qu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tx=0,td=new N,li=class n extends _s{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Vs,r=Vs,s=Cr,o=Js,a=lr,c=qi,l=n.DEFAULT_ANISOTROPY,h=Dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=qr(),this.name="",this.source=new Oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(td).x}get height(){return this.source.getSize(td).y}get depth(){return this.source.getSize(td).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case Vs:t.x=t.x<0?0:1;break;case kh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case Vs:t.y=t.y<0?0:1;break;case kh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=Wd;li.DEFAULT_ANISOTROPY=1;var Ye=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,y=(u+1)/2,R=(p+1)/2,C=(h+d)/4,E=(f+x)/4,P=(g+m)/4;return M>y&&M>R?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=C/i,s=E/i):y>R?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=C/r,s=P/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=E/s,r=P/s),this.set(i,r,s,e),this}let _=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-x)/_,this.z=(d-h)/_,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wh=class extends _s{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cr,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new li(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Cr,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Oa(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},or=class extends Wh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},$l=class extends li{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Li,this.minFilter=Li,this.wrapR=Vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xh=class extends li{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Li,this.minFilter=Li,this.wrapR=Vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ar=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Sr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Sr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Sr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sr):Sr.fromBufferAttribute(s,o),Sr.applyMatrix4(t.matrixWorld),this.expandByPoint(Sr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ih.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ih.copy(i.boundingBox)),ih.applyMatrix4(t.matrixWorld),this.union(ih)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sr),Sr.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ul),rh.subVectors(this.max,Ul),da.subVectors(t.a,Ul),pa.subVectors(t.b,Ul),ma.subVectors(t.c,Ul),Ns.subVectors(pa,da),Fs.subVectors(ma,pa),xo.subVectors(da,ma);let e=[0,-Ns.z,Ns.y,0,-Fs.z,Fs.y,0,-xo.z,xo.y,Ns.z,0,-Ns.x,Fs.z,0,-Fs.x,xo.z,0,-xo.x,-Ns.y,Ns.x,0,-Fs.y,Fs.x,0,-xo.y,xo.x,0];return!ed(e,da,pa,ma,rh)||(e=[1,0,0,0,1,0,0,0,1],!ed(e,da,pa,ma,rh))?!1:(sh.crossVectors(Ns,Fs),e=[sh.x,sh.y,sh.z],ed(e,da,pa,ma,rh))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(us),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},us=[new N,new N,new N,new N,new N,new N,new N,new N],Sr=new N,ih=new ar,da=new N,pa=new N,ma=new N,Ns=new N,Fs=new N,xo=new N,Ul=new N,rh=new N,sh=new N,_o=new N;function ed(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){_o.fromArray(n,s);let a=r.x*Math.abs(_o.x)+r.y*Math.abs(_o.y)+r.z*Math.abs(_o.z),c=t.dot(_o),l=e.dot(_o),h=i.dot(_o);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ex=new ar,Nl=new N,nd=new N,Yr=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ex.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nl.subVectors(t,this.center);let e=Nl.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Nl,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nl.copy(t.center).add(nd)),this.expandByPoint(Nl.copy(t.center).sub(nd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ds=new N,id=new N,oh=new N,Bs=new N,rd=new N,ah=new N,sd=new N,Eo=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ds)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ds.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ds.copy(this.origin).addScaledVector(this.direction,e),ds.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){id.copy(t).add(e).multiplyScalar(.5),oh.copy(e).sub(t).normalize(),Bs.copy(this.origin).sub(id);let s=t.distanceTo(e)*.5,o=-this.direction.dot(oh),a=Bs.dot(this.direction),c=-Bs.dot(oh),l=Bs.lengthSq(),h=Math.abs(1-o*o),f,d,u,g;if(h>0)if(f=o*c-a,d=o*a-c,g=s*h,f>=0)if(d>=-g)if(d<=g){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-c),s),u=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-s,-c),s),u=d*(d+2*c)+l):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-c),s),u=-f*f+d*(d+2*c)+l);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(id).addScaledVector(oh,d),u}intersectSphere(t,e){ds.subVectors(t.center,this.origin);let i=ds.dot(this.direction),r=ds.dot(ds)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,r=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,r=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,ds)!==null}intersectTriangle(t,e,i,r,s){rd.subVectors(e,t),ah.subVectors(i,t),sd.crossVectors(rd,ah);let o=this.direction.dot(sd),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bs.subVectors(this.origin,t);let c=a*this.direction.dot(ah.crossVectors(Bs,ah));if(c<0)return null;let l=a*this.direction.dot(rd.cross(Bs));if(l<0||c+l>o)return null;let h=-a*Bs.dot(sd);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class n{constructor(t,e,i,r,s,o,a,c,l,h,f,d,u,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l,h,f,d,u,g,x,m)}set(t,e,i,r,s,o,a,c,l,h,f,d,u,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/ga.setFromMatrixColumn(t,0).length(),s=1/ga.setFromMatrixColumn(t,1).length(),o=1/ga.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=o*h,u=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,u=c*f,g=l*h,x=l*f;e[0]=d+x*a,e[4]=g*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,u=c*f,g=l*h,x=l*f;e[0]=d-x*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,u=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=g*l-u,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+g,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*c,u=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nx,t,ix)}lookAt(t,e,i){let r=this.elements;return Vi.subVectors(t,e),Vi.lengthSq()===0&&(Vi.z=1),Vi.normalize(),Os.crossVectors(i,Vi),Os.lengthSq()===0&&(Math.abs(i.z)===1?Vi.x+=1e-4:Vi.z+=1e-4,Vi.normalize(),Os.crossVectors(i,Vi)),Os.normalize(),lh.crossVectors(Vi,Os),r[0]=Os.x,r[4]=lh.x,r[8]=Vi.x,r[1]=Os.y,r[5]=lh.y,r[9]=Vi.y,r[2]=Os.z,r[6]=lh.z,r[10]=Vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],u=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],M=i[7],y=i[11],R=i[15],C=r[0],E=r[4],P=r[8],S=r[12],b=r[1],U=r[5],Z=r[9],et=r[13],st=r[2],ht=r[6],ot=r[10],mt=r[14],J=r[3],wt=r[7],ft=r[11],gt=r[15];return s[0]=o*C+a*b+c*st+l*J,s[4]=o*E+a*U+c*ht+l*wt,s[8]=o*P+a*Z+c*ot+l*ft,s[12]=o*S+a*et+c*mt+l*gt,s[1]=h*C+f*b+d*st+u*J,s[5]=h*E+f*U+d*ht+u*wt,s[9]=h*P+f*Z+d*ot+u*ft,s[13]=h*S+f*et+d*mt+u*gt,s[2]=g*C+x*b+m*st+p*J,s[6]=g*E+x*U+m*ht+p*wt,s[10]=g*P+x*Z+m*ot+p*ft,s[14]=g*S+x*et+m*mt+p*gt,s[3]=_*C+M*b+y*st+R*J,s[7]=_*E+M*U+y*ht+R*wt,s[11]=_*P+M*Z+y*ot+R*ft,s[15]=_*S+M*et+y*mt+R*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*c*f-r*l*f-s*a*d+i*l*d+r*a*u-i*c*u)+x*(+e*c*u-e*l*d+s*o*d-r*o*u+r*l*h-s*c*h)+m*(+e*l*f-e*a*u-s*o*f+i*o*u+s*a*h-i*l*h)+p*(-r*a*h-e*c*f+e*a*d+r*o*f-i*o*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],x=t[13],m=t[14],p=t[15],_=f*m*l-x*d*l+x*c*u-a*m*u-f*c*p+a*d*p,M=g*d*l-h*m*l-g*c*u+o*m*u+h*c*p-o*d*p,y=h*x*l-g*f*l+g*a*u-o*x*u-h*a*p+o*f*p,R=g*f*c-h*x*c-g*a*d+o*x*d+h*a*m-o*f*m,C=e*_+i*M+r*y+s*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/C;return t[0]=_*E,t[1]=(x*d*s-f*m*s-x*r*u+i*m*u+f*r*p-i*d*p)*E,t[2]=(a*m*s-x*c*s+x*r*l-i*m*l-a*r*p+i*c*p)*E,t[3]=(f*c*s-a*d*s-f*r*l+i*d*l+a*r*u-i*c*u)*E,t[4]=M*E,t[5]=(h*m*s-g*d*s+g*r*u-e*m*u-h*r*p+e*d*p)*E,t[6]=(g*c*s-o*m*s-g*r*l+e*m*l+o*r*p-e*c*p)*E,t[7]=(o*d*s-h*c*s+h*r*l-e*d*l-o*r*u+e*c*u)*E,t[8]=y*E,t[9]=(g*f*s-h*x*s-g*i*u+e*x*u+h*i*p-e*f*p)*E,t[10]=(o*x*s-g*a*s+g*i*l-e*x*l-o*i*p+e*a*p)*E,t[11]=(h*a*s-o*f*s-h*i*l+e*f*l+o*i*u-e*a*u)*E,t[12]=R*E,t[13]=(h*x*r-g*f*r+g*i*d-e*x*d-h*i*m+e*f*m)*E,t[14]=(g*a*r-o*x*r-g*i*c+e*x*c+o*i*m-e*a*m)*E,t[15]=(o*f*r-h*a*r+h*i*c-e*f*c-o*i*d+e*a*d)*E,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,f=a+a,d=s*l,u=s*h,g=s*f,x=o*h,m=o*f,p=a*f,_=c*l,M=c*h,y=c*f,R=i.x,C=i.y,E=i.z;return r[0]=(1-(x+p))*R,r[1]=(u+y)*R,r[2]=(g-M)*R,r[3]=0,r[4]=(u-y)*C,r[5]=(1-(d+p))*C,r[6]=(m+_)*C,r[7]=0,r[8]=(g+M)*E,r[9]=(m-_)*E,r[10]=(1-(d+x))*E,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=ga.set(r[0],r[1],r[2]).length(),o=ga.set(r[4],r[5],r[6]).length(),a=ga.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],br.copy(this);let l=1/s,h=1/o,f=1/a;return br.elements[0]*=l,br.elements[1]*=l,br.elements[2]*=l,br.elements[4]*=h,br.elements[5]*=h,br.elements[6]*=h,br.elements[8]*=f,br.elements[9]*=f,br.elements[10]*=f,e.setFromRotationMatrix(br),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=Er,c=!1){let l=this.elements,h=2*s/(e-t),f=2*s/(i-r),d=(e+t)/(e-t),u=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===Er)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Kl)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Er,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-r),d=-(e+t)/(e-t),u=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===Er)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Kl)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ga=new N,br=new Le,nx=new N(0,0,0),ix=new N(1,1,1),Os=new N,lh=new N,Vi=new N,A0=new Le,C0=new Hi,Yn=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],f=r[2],d=r[6],u=r[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-_e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return A0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(A0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return C0.setFromEuler(this),this.setFromQuaternion(C0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rx=0,R0=new N,xa=new Hi,ps=new Le,ch=new N,Fl=new N,sx=new N,ox=new Hi,I0=new N(1,0,0),P0=new N(0,1,0),L0=new N(0,0,1),D0={type:"added"},ax={type:"removed"},_a={type:"childadded",child:null},od={type:"childremoved",child:null},On=class n extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new Yn,i=new Hi,r=new N(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Le},normalMatrix:{value:new ve}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xa.setFromAxisAngle(t,e),this.quaternion.multiply(xa),this}rotateOnWorldAxis(t,e){return xa.setFromAxisAngle(t,e),this.quaternion.premultiply(xa),this}rotateX(t){return this.rotateOnAxis(I0,t)}rotateY(t){return this.rotateOnAxis(P0,t)}rotateZ(t){return this.rotateOnAxis(L0,t)}translateOnAxis(t,e){return R0.copy(t).applyQuaternion(this.quaternion),this.position.add(R0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(I0,t)}translateY(t){return this.translateOnAxis(P0,t)}translateZ(t){return this.translateOnAxis(L0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ch.copy(t):ch.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(Fl,ch,this.up):ps.lookAt(ch,Fl,this.up),this.quaternion.setFromRotationMatrix(ps),r&&(ps.extractRotation(r.matrixWorld),xa.setFromRotationMatrix(ps),this.quaternion.premultiply(xa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(D0),_a.child=t,this.dispatchEvent(_a),_a.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ax),od.child=t,this.dispatchEvent(od),od.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ps.multiply(t.parent.matrixWorld)),t.applyMatrix4(ps),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(D0),_a.child=t,this.dispatchEvent(_a),_a.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fl,t,sx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fl,ox,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};On.DEFAULT_UP=new N(0,1,0);On.DEFAULT_MATRIX_AUTO_UPDATE=!0;On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tr=new N,ms=new N,ad=new N,gs=new N,ya=new N,va=new N,U0=new N,ld=new N,cd=new N,hd=new N,fd=new Ye,ud=new Ye,dd=new Ye,Xr=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Tr.subVectors(t,e),r.cross(Tr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Tr.subVectors(r,e),ms.subVectors(i,e),ad.subVectors(t,e);let o=Tr.dot(Tr),a=Tr.dot(ms),c=Tr.dot(ad),l=ms.dot(ms),h=ms.dot(ad),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,g=(o*h-a*c)*d;return s.set(1-u-g,g,u)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,gs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,gs.x),c.addScaledVector(o,gs.y),c.addScaledVector(a,gs.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return fd.setScalar(0),ud.setScalar(0),dd.setScalar(0),fd.fromBufferAttribute(t,e),ud.fromBufferAttribute(t,i),dd.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(fd,s.x),o.addScaledVector(ud,s.y),o.addScaledVector(dd,s.z),o}static isFrontFacing(t,e,i,r){return Tr.subVectors(i,e),ms.subVectors(t,e),Tr.cross(ms).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tr.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Tr.cross(ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;ya.subVectors(r,i),va.subVectors(s,i),ld.subVectors(t,i);let c=ya.dot(ld),l=va.dot(ld);if(c<=0&&l<=0)return e.copy(i);cd.subVectors(t,r);let h=ya.dot(cd),f=va.dot(cd);if(h>=0&&f<=h)return e.copy(r);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(ya,o);hd.subVectors(t,s);let u=ya.dot(hd),g=va.dot(hd);if(g>=0&&u<=g)return e.copy(s);let x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(va,a);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return U0.subVectors(s,r),a=(f-h)/(f-h+(u-g)),e.copy(r).addScaledVector(U0,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(ya,o).addScaledVector(va,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},hh={h:0,s:0,l:0};function pd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var xe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=ke.workingColorSpace){return this.r=t,this.g=e,this.b=i,ke.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=ke.workingColorSpace){if(t=ep(t,1),e=_e(e,0,1),i=_e(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=pd(o,s,t+1/3),this.g=pd(o,s,t),this.b=pd(o,s,t-1/3)}return ke.colorSpaceToWorking(this,r),this}setStyle(t,e=rn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let i=Zm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}copyLinearToSRGB(t){return this.r=Da(t.r),this.g=Da(t.g),this.b=Da(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return ke.workingToColorSpace(ai.copy(this),t),Math.round(_e(ai.r*255,0,255))*65536+Math.round(_e(ai.g*255,0,255))*256+Math.round(_e(ai.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.workingToColorSpace(ai.copy(this),e);let i=ai.r,r=ai.g,s=ai.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ke.workingColorSpace){return ke.workingToColorSpace(ai.copy(this),e),t.r=ai.r,t.g=ai.g,t.b=ai.b,t}getStyle(t=rn){ke.workingToColorSpace(ai.copy(this),t);let e=ai.r,i=ai.g,r=ai.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(zs),this.setHSL(zs.h+t,zs.s+e,zs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zs),t.getHSL(hh);let i=ql(zs.h,hh.h,e),r=ql(zs.s,hh.s,e),s=ql(zs.l,hh.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new xe;xe.NAMES=Zm;var lx=0,Rr=class extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=bo,this.side=Ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oh,this.blendDst=zh,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=To,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mo,this.stencilZFail=Mo,this.stencilZPass=Mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==bo&&(i.blending=this.blending),this.side!==Ar&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Oh&&(i.blendSrc=this.blendSrc),this.blendDst!==zh&&(i.blendDst=this.blendDst),this.blendEquation!==Gs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==To&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Id&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Mo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Mo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Fe=class extends Rr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Hd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ln=new N,fh=new It,cx=0,Bn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Gh,this.updateRanges=[],this.gpuType=Lr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fh.fromBufferAttribute(this,e),fh.applyMatrix3(t),this.setXY(e,fh.x,fh.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix3(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=wr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=qe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wr(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wr(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wr(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),r=qe(r,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gh&&(t.usage=this.usage),t}};var Ql=class extends Bn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var tc=class extends Bn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fe=class extends Bn{constructor(t,e,i){super(new Float32Array(t),e,i)}},hx=0,sr=new Le,md=new On,Ma=new N,Gi=new ar,Bl=new ar,qn=new N,He=class n extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(np(t)?tc:Ql)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ve().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sr.makeRotationFromQuaternion(t),this.applyMatrix4(sr),this}rotateX(t){return sr.makeRotationX(t),this.applyMatrix4(sr),this}rotateY(t){return sr.makeRotationY(t),this.applyMatrix4(sr),this}rotateZ(t){return sr.makeRotationZ(t),this.applyMatrix4(sr),this}translate(t,e,i){return sr.makeTranslation(t,e,i),this.applyMatrix4(sr),this}scale(t,e,i){return sr.makeScale(t,e,i),this.applyMatrix4(sr),this}lookAt(t){return md.lookAt(t),md.updateMatrix(),this.applyMatrix4(md.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ma).negate(),this.translate(Ma.x,Ma.y,Ma.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ar);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Gi.setFromBufferAttribute(s),this.morphTargetsRelative?(qn.addVectors(this.boundingBox.min,Gi.min),this.boundingBox.expandByPoint(qn),qn.addVectors(this.boundingBox.max,Gi.max),this.boundingBox.expandByPoint(qn)):(this.boundingBox.expandByPoint(Gi.min),this.boundingBox.expandByPoint(Gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Gi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Bl.setFromBufferAttribute(a),this.morphTargetsRelative?(qn.addVectors(Gi.min,Bl.min),Gi.expandByPoint(qn),qn.addVectors(Gi.max,Bl.max),Gi.expandByPoint(qn)):(Gi.expandByPoint(Bl.min),Gi.expandByPoint(Bl.max))}Gi.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)qn.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(qn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)qn.fromBufferAttribute(a,l),c&&(Ma.fromBufferAttribute(t,l),qn.add(Ma)),r=Math.max(r,i.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new N,c[P]=new N;let l=new N,h=new N,f=new N,d=new It,u=new It,g=new It,x=new N,m=new N;function p(P,S,b){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,b),d.fromBufferAttribute(s,P),u.fromBufferAttribute(s,S),g.fromBufferAttribute(s,b),h.sub(l),f.sub(l),u.sub(d),g.sub(d);let U=1/(u.x*g.y-g.x*u.y);isFinite(U)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(U),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(U),a[P].add(x),a[S].add(x),a[b].add(x),c[P].add(m),c[S].add(m),c[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,S=_.length;P<S;++P){let b=_[P],U=b.start,Z=b.count;for(let et=U,st=U+Z;et<st;et+=3)p(t.getX(et+0),t.getX(et+1),t.getX(et+2))}let M=new N,y=new N,R=new N,C=new N;function E(P){R.fromBufferAttribute(r,P),C.copy(R);let S=a[P];M.copy(S),M.sub(R.multiplyScalar(R.dot(S))).normalize(),y.crossVectors(C,S);let U=y.dot(c[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,U)}for(let P=0,S=_.length;P<S;++P){let b=_[P],U=b.start,Z=b.count;for(let et=U,st=U+Z;et<st;et+=3)E(t.getX(et+0)),E(t.getX(et+1)),E(t.getX(et+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Bn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let r=new N,s=new N,o=new N,a=new N,c=new N,l=new N,h=new N,f=new N;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[u++]}return new Bn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,i);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=t(d,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],f=s[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},N0=new Le,yo=new Eo,uh=new Yr,F0=new N,dh=new N,ph=new N,mh=new N,gd=new N,gh=new N,B0=new N,xh=new N,zn=class extends On{constructor(t=new He,e=new Fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){gh.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],f=s[c];h!==0&&(gd.fromBufferAttribute(f,t),o?gh.addScaledVector(gd,h):gh.addScaledVector(gd.sub(e),h))}e.add(gh)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),uh.copy(i.boundingSphere),uh.applyMatrix4(s),yo.copy(t.ray).recast(t.near),!(uh.containsPoint(yo.origin)===!1&&(yo.intersectSphere(uh,F0)===null||yo.origin.distanceToSquared(F0)>(t.far-t.near)**2))&&(N0.copy(s).invert(),yo.copy(t.ray).applyMatrix4(N0),!(i.boundingBox!==null&&yo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,yo)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,u.start),M=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let y=_,R=M;y<R;y+=3){let C=a.getX(y),E=a.getX(y+1),P=a.getX(y+2);r=_h(this,p,t,i,l,h,f,C,E,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);r=_h(this,o,t,i,l,h,f,_,M,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,u.start),M=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let y=_,R=M;y<R;y+=3){let C=y,E=y+1,P=y+2;r=_h(this,p,t,i,l,h,f,C,E,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let _=m,M=m+1,y=m+2;r=_h(this,o,t,i,l,h,f,_,M,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function fx(n,t,e,i,r,s,o,a){let c;if(t.side===Kn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===Ar,a),c===null)return null;xh.copy(a),xh.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(xh);return l<e.near||l>e.far?null:{distance:l,point:xh.clone(),object:n}}function _h(n,t,e,i,r,s,o,a,c,l){n.getVertexPosition(a,dh),n.getVertexPosition(c,ph),n.getVertexPosition(l,mh);let h=fx(n,t,e,i,dh,ph,mh,B0);if(h){let f=new N;Xr.getBarycoord(B0,dh,ph,mh,f),r&&(h.uv=Xr.getInterpolatedAttribute(r,a,c,l,f,new It)),s&&(h.uv1=Xr.getInterpolatedAttribute(s,a,c,l,f,new It)),o&&(h.normal=Xr.getInterpolatedAttribute(o,a,c,l,f,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new N,materialIndex:0};Xr.getNormal(dh,ph,mh,d.normal),h.face=d,h.barycoord=f}return h}var In=class n extends He{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(f,2));function g(x,m,p,_,M,y,R,C,E,P,S){let b=y/E,U=R/P,Z=y/2,et=R/2,st=C/2,ht=E+1,ot=P+1,mt=0,J=0,wt=new N;for(let ft=0;ft<ot;ft++){let gt=ft*U-et;for(let yt=0;yt<ht;yt++){let St=yt*b-Z;wt[x]=St*_,wt[m]=gt*M,wt[p]=st,l.push(wt.x,wt.y,wt.z),wt[x]=0,wt[m]=0,wt[p]=C>0?1:-1,h.push(wt.x,wt.y,wt.z),f.push(yt/E),f.push(1-ft/P),mt+=1}}for(let ft=0;ft<P;ft++)for(let gt=0;gt<E;gt++){let yt=d+gt+ht*ft,St=d+gt+ht*(ft+1),At=d+(gt+1)+ht*(ft+1),Kt=d+(gt+1)+ht*ft;c.push(yt,St,Kt),c.push(St,At,Kt),J+=6}a.addGroup(u,J,S),u+=J,d+=mt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function fi(n){let t={};for(let e=0;e<n.length;e++){let i=Fo(n[e]);for(let r in i)t[r]=i[r]}return t}function ux(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ip(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}var jm={clone:Fo,merge:fi},dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,px=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends Rr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dx,this.fragmentShader=px,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fo(t.uniforms),this.uniformsGroups=ux(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ec=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Er,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ks=new N,O0=new It,z0=new It,Jn=class extends ec{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Na*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ks.x,ks.y).multiplyScalar(-t/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ks.x,ks.y).multiplyScalar(-t/ks.z)}getViewSize(t,e){return this.getViewBounds(t,O0,z0),e.subVectors(z0,O0)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(La*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Sa=-90,ba=1,qh=class extends On{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Jn(Sa,ba,t,e);r.layers=this.layers,this.add(r);let s=new Jn(Sa,ba,t,e);s.layers=this.layers,this.add(s);let o=new Jn(Sa,ba,t,e);o.layers=this.layers,this.add(o);let a=new Jn(Sa,ba,t,e);a.layers=this.layers,this.add(a);let c=new Jn(Sa,ba,t,e);c.layers=this.layers,this.add(c);let l=new Jn(Sa,ba,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===Er)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Kl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},nc=class extends li{constructor(t=[],e=Uo,i,r,s,o,a,c,l,h){super(t,e,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yh=class extends or{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new nc(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new In(5,5,5),s=new Zn({name:"CubemapFromEquirect",uniforms:Fo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kn,blending:vs});s.uniforms.tEquirect.value=e;let o=new zn(r,s),a=e.minFilter;return e.minFilter===Js&&(e.minFilter=Cr),new qh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},Pi=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},mx={type:"move"},ka=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mx)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Pi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Ir=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ic=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Gh,this.updateRanges=[],this.version=0,this.uuid=qr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vi=new N,Va=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)vi.fromBufferAttribute(this,e),vi.applyMatrix4(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)vi.fromBufferAttribute(this,e),vi.applyNormalMatrix(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)vi.fromBufferAttribute(this,e),vi.transformDirection(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=wr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=qe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wr(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wr(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wr(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wr(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),r=qe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),r=qe(r,this.array),s=qe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Bn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ws=class extends Rr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ta,Ol=new N,wa=new N,Ea=new N,Aa=new It,zl=new It,Jm=new Le,yh=new N,kl=new N,vh=new N,k0=new It,xd=new It,V0=new It,Ao=class extends On{constructor(t=new Ws){if(super(),this.isSprite=!0,this.type="Sprite",Ta===void 0){Ta=new He;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ic(e,5);Ta.setIndex([0,1,2,0,2,3]),Ta.setAttribute("position",new Va(i,3,0,!1)),Ta.setAttribute("uv",new Va(i,2,3,!1))}this.geometry=Ta,this.material=t,this.center=new It(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wa.setFromMatrixScale(this.matrixWorld),Jm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ea.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wa.multiplyScalar(-Ea.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Mh(yh.set(-.5,-.5,0),Ea,o,wa,r,s),Mh(kl.set(.5,-.5,0),Ea,o,wa,r,s),Mh(vh.set(.5,.5,0),Ea,o,wa,r,s),k0.set(0,0),xd.set(1,0),V0.set(1,1);let a=t.ray.intersectTriangle(yh,kl,vh,!1,Ol);if(a===null&&(Mh(kl.set(-.5,.5,0),Ea,o,wa,r,s),xd.set(0,1),a=t.ray.intersectTriangle(yh,vh,kl,!1,Ol),a===null))return;let c=t.ray.origin.distanceTo(Ol);c<t.near||c>t.far||e.push({distance:c,point:Ol.clone(),uv:Xr.getInterpolation(Ol,yh,kl,vh,k0,xd,V0,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Mh(n,t,e,i,r,s){Aa.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(zl.x=s*Aa.x-r*Aa.y,zl.y=r*Aa.x+s*Aa.y):zl.copy(Aa),n.copy(t),n.x+=zl.x,n.y+=zl.y,n.applyMatrix4(Jm)}var Zh=class extends li{constructor(t=null,e=1,i=1,r,s,o,a,c,l=Li,h=Li,f,d){super(null,o,a,c,l,h,r,s,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ga=class extends Bn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ca=new Le,G0=new Le,Sh=[],H0=new ar,gx=new Le,Vl=new zn,Gl=new Yr,rc=class extends zn{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ga(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,gx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ar),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ca),H0.copy(t.boundingBox).applyMatrix4(Ca),this.boundingBox.union(H0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ca),Gl.copy(t.boundingSphere).applyMatrix4(Ca),this.boundingSphere.union(Gl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(Vl.geometry=this.geometry,Vl.material=this.material,Vl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gl.copy(this.boundingSphere),Gl.applyMatrix4(i),t.ray.intersectsSphere(Gl)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ca),G0.multiplyMatrices(i,Ca),Vl.matrixWorld=G0,Vl.raycast(t,Sh);for(let o=0,a=Sh.length;o<a;o++){let c=Sh[o];c.instanceId=s,c.object=this,e.push(c)}Sh.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ga(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zh(new Float32Array(r*this.count),r,this.count,Rf,Lr));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_d=new N,xx=new N,_x=new ve,Wr=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=_d.subVectors(i,e).cross(xx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(_d),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||_x.getNormalMatrix(t),r=this.coplanarPoint(_d).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vo=new Yr,yx=new It(.5,.5),bh=new N,Ha=class{constructor(t=new Wr,e=new Wr,i=new Wr,r=new Wr,s=new Wr,o=new Wr){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Er,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],f=s[5],d=s[6],u=s[7],g=s[8],x=s[9],m=s[10],p=s[11],_=s[12],M=s[13],y=s[14],R=s[15];if(r[0].setComponents(l-o,u-h,p-g,R-_).normalize(),r[1].setComponents(l+o,u+h,p+g,R+_).normalize(),r[2].setComponents(l+a,u+f,p+x,R+M).normalize(),r[3].setComponents(l-a,u-f,p-x,R-M).normalize(),i)r[4].setComponents(c,d,m,y).normalize(),r[5].setComponents(l-c,u-d,p-m,R-y).normalize();else if(r[4].setComponents(l-c,u-d,p-m,R-y).normalize(),e===Er)r[5].setComponents(l+c,u+d,p+m,R+y).normalize();else if(e===Kl)r[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vo)}intersectsSprite(t){vo.center.set(0,0,0);let e=yx.distanceTo(t.center);return vo.radius=.7071067811865476+e,vo.applyMatrix4(t.matrixWorld),this.intersectsSphere(vo)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(bh.x=r.normal.x>0?t.max.x:t.min.x,bh.y=r.normal.y>0?t.max.y:t.min.y,bh.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(bh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Co=class extends Rr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},jh=new N,Jh=new N,W0=new Le,Hl=new Eo,Th=new Yr,yd=new N,X0=new N,Wa=class extends On{constructor(t=new He,e=new Co){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)jh.fromBufferAttribute(e,r-1),Jh.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=jh.distanceTo(Jh);t.setAttribute("lineDistance",new fe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Th.copy(i.boundingSphere),Th.applyMatrix4(r),Th.radius+=s,t.ray.intersectsSphere(Th)===!1)return;W0.copy(r).invert(),Hl.copy(t.ray).applyMatrix4(W0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=u,m=g-1;x<m;x+=l){let p=h.getX(x),_=h.getX(x+1),M=wh(this,t,Hl,c,p,_,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(u),p=wh(this,t,Hl,c,x,m,g-1);p&&e.push(p)}}else{let u=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=u,m=g-1;x<m;x+=l){let p=wh(this,t,Hl,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=wh(this,t,Hl,c,g-1,u,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function wh(n,t,e,i,r,s,o){let a=n.geometry.attributes.position;if(jh.fromBufferAttribute(a,r),Jh.fromBufferAttribute(a,s),e.distanceSqToSegment(jh,Jh,yd,X0)>i)return;yd.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(yd);if(!(l<t.near||l>t.far))return{distance:l,point:X0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var q0=new N,Y0=new N,Ro=class extends Wa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)q0.fromBufferAttribute(e,r),Y0.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+q0.distanceTo(Y0);t.setAttribute("lineDistance",new fe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xa=class extends Rr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Z0=new Le,Pd=new Eo,Eh=new Yr,Ah=new N,sc=class extends On{constructor(t=new He,e=new Xa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Eh.copy(i.boundingSphere),Eh.applyMatrix4(r),Eh.radius+=s,t.ray.intersectsSphere(Eh)===!1)return;Z0.copy(r).invert(),Pd.copy(t.ray).applyMatrix4(Z0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let g=d,x=u;g<x;g++){let m=l.getX(g);Ah.fromBufferAttribute(f,m),j0(Ah,m,c,r,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let g=d,x=u;g<x;g++)Ah.fromBufferAttribute(f,g),j0(Ah,g,c,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function j0(n,t,e,i,r,s,o){let a=Pd.distanceSqToPoint(n);if(a<e){let c=new N;Pd.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ci=class extends li{constructor(t,e,i,r,s,o,a,c,l){super(t,e,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Io=class extends li{constructor(t,e,i=Ks,r,s,o,a=Li,c=Li,l,h=Ua,f=1){if(h!==Ua&&h!==il)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Oa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},oc=class extends li{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ac=class n extends He{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],c=[],l=new N,h=new It;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=i+f/e*r;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pn=class n extends He{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],d=[],u=[],g=0,x=[],m=i/2,p=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(u,2));function _(){let y=new N,R=new N,C=0,E=(e-t)/i;for(let P=0;P<=s;P++){let S=[],b=P/s,U=b*(e-t)+t;for(let Z=0;Z<=r;Z++){let et=Z/r,st=et*c+a,ht=Math.sin(st),ot=Math.cos(st);R.x=U*ht,R.y=-b*i+m,R.z=U*ot,f.push(R.x,R.y,R.z),y.set(ht,E,ot).normalize(),d.push(y.x,y.y,y.z),u.push(et,1-b),S.push(g++)}x.push(S)}for(let P=0;P<r;P++)for(let S=0;S<s;S++){let b=x[S][P],U=x[S+1][P],Z=x[S+1][P+1],et=x[S][P+1];(t>0||S!==0)&&(h.push(b,U,et),C+=3),(e>0||S!==s-1)&&(h.push(U,Z,et),C+=3)}l.addGroup(p,C,0),p+=C}function M(y){let R=g,C=new It,E=new N,P=0,S=y===!0?t:e,b=y===!0?1:-1;for(let Z=1;Z<=r;Z++)f.push(0,m*b,0),d.push(0,b,0),u.push(.5,.5),g++;let U=g;for(let Z=0;Z<=r;Z++){let st=Z/r*c+a,ht=Math.cos(st),ot=Math.sin(st);E.x=S*ot,E.y=m*b,E.z=S*ht,f.push(E.x,E.y,E.z),d.push(0,b,0),C.x=ht*.5+.5,C.y=ot*.5*b+.5,u.push(C.x,C.y),g++}for(let Z=0;Z<r;Z++){let et=R+Z,st=U+Z;y===!0?h.push(st,st+1,et):h.push(st+1,st,et),P+=3}l.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var lc=class n extends He{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(s.slice(),3)),this.setAttribute("uv",new fe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new N,y=new N,R=new N;for(let C=0;C<e.length;C+=3)u(e[C+0],M),u(e[C+1],y),u(e[C+2],R),c(M,y,R,_)}function c(_,M,y,R){let C=R+1,E=[];for(let P=0;P<=C;P++){E[P]=[];let S=_.clone().lerp(y,P/C),b=M.clone().lerp(y,P/C),U=C-P;for(let Z=0;Z<=U;Z++)Z===0&&P===C?E[P][Z]=S:E[P][Z]=S.clone().lerp(b,Z/U)}for(let P=0;P<C;P++)for(let S=0;S<2*(C-P)-1;S++){let b=Math.floor(S/2);S%2===0?(d(E[P][b+1]),d(E[P+1][b]),d(E[P][b])):(d(E[P][b+1]),d(E[P+1][b+1]),d(E[P+1][b]))}}function l(_){let M=new N;for(let y=0;y<s.length;y+=3)M.x=s[y+0],M.y=s[y+1],M.z=s[y+2],M.normalize().multiplyScalar(_),s[y+0]=M.x,s[y+1]=M.y,s[y+2]=M.z}function h(){let _=new N;for(let M=0;M<s.length;M+=3){_.x=s[M+0],_.y=s[M+1],_.z=s[M+2];let y=m(_)/2/Math.PI+.5,R=p(_)/Math.PI+.5;o.push(y,1-R)}g(),f()}function f(){for(let _=0;_<o.length;_+=6){let M=o[_+0],y=o[_+2],R=o[_+4],C=Math.max(M,y,R),E=Math.min(M,y,R);C>.9&&E<.1&&(M<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),R<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function u(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function g(){let _=new N,M=new N,y=new N,R=new N,C=new It,E=new It,P=new It;for(let S=0,b=0;S<s.length;S+=9,b+=6){_.set(s[S+0],s[S+1],s[S+2]),M.set(s[S+3],s[S+4],s[S+5]),y.set(s[S+6],s[S+7],s[S+8]),C.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),P.set(o[b+4],o[b+5]),R.copy(_).add(M).add(y).divideScalar(3);let U=m(R);x(C,b+0,_,U),x(E,b+2,M,U),x(P,b+4,y,U)}}function x(_,M,y,R){R<0&&_.x===1&&(o[M]=_.x-1),y.x===0&&y.z===0&&(o[M]=R/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Ch=new N,Rh=new N,vd=new N,Ih=new Xr,cc=class extends He{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos(La*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],f=new Array(3),d={},u=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:m,c:p}=Ih;if(x.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Ih.getNormal(vd),f[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,f[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,f[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let _=0;_<3;_++){let M=(_+1)%3,y=f[_],R=f[M],C=Ih[h[_]],E=Ih[h[M]],P=`${y}_${R}`,S=`${R}_${y}`;S in d&&d[S]?(vd.dot(d[S].normal)<=s&&(u.push(C.x,C.y,C.z),u.push(E.x,E.y,E.z)),d[S]=null):P in d||(d[P]={index0:l[_],index1:l[M],normal:vd.clone()})}}for(let g in d)if(d[g]){let{index0:x,index1:m}=d[g];Ch.fromBufferAttribute(a,x),Rh.fromBufferAttribute(a,m),u.push(Ch.x,Ch.y,Ch.z),u.push(Rh.x,Rh.y,Rh.z)}this.setAttribute("position",new fe(u,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],d=i[r+1]-h,u=(o-h)/d;return(r+u)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new It:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,r=[],s=[],o=[],a=new N,c=new Le;for(let u=0;u<=t;u++){let g=u/t;r[u]=this.getTangentAt(g,new N)}s[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(r[u-1],r[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(_e(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(r[u],s[u])}if(e===!0){let u=Math.acos(_e(s[0].dot(s[t]),-1,1));u/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(u=-u);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],u*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qa=class extends Wi{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new It){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Kh=class extends qa{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rp(){let n=0,t=0,e=0,i=0;function r(s,o,a,c){n=s,t=a,e=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,f){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,r(o,a,d,u)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var Ph=new N,Md=new rp,Sd=new rp,bd=new rp,ys=class extends Wi{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new N){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Ph.subVectors(r[0],r[1]).add(r[0]),l=Ph);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Ph.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Ph),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Md.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,x,m),Sd.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,x,m),bd.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Md.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Sd.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),bd.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(Md.calc(c),Sd.calc(c),bd.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new N().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function J0(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,c=n*a;return(2*e-2*i+s+o)*c+(-3*e+3*i-2*s-o)*a+s*n+e}function vx(n,t){let e=1-n;return e*e*t}function Mx(n,t){return 2*(1-n)*n*t}function Sx(n,t){return n*n*t}function Yl(n,t,e,i){return vx(n,t)+Mx(n,e)+Sx(n,i)}function bx(n,t){let e=1-n;return e*e*e*t}function Tx(n,t){let e=1-n;return 3*e*e*n*t}function wx(n,t){return 3*(1-n)*n*n*t}function Ex(n,t){return n*n*n*t}function Zl(n,t,e,i,r){return bx(n,t)+Tx(n,e)+wx(n,i)+Ex(n,r)}var hc=class extends Wi{constructor(t=new It,e=new It,i=new It,r=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new It){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Zl(t,r.x,s.x,o.x,a.x),Zl(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$h=class extends Wi{constructor(t=new N,e=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new N){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Zl(t,r.x,s.x,o.x,a.x),Zl(t,r.y,s.y,o.y,a.y),Zl(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fc=class extends Wi{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qh=class extends Wi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uc=class extends Wi{constructor(t=new It,e=new It,i=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new It){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Yl(t,r.x,s.x,o.x),Yl(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dc=class extends Wi{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Yl(t,r.x,s.x,o.x),Yl(t,r.y,s.y,o.y),Yl(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pc=class extends Wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(J0(a,c.x,l.x,h.x,f.x),J0(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new It().fromArray(r))}return this}},tf=Object.freeze({__proto__:null,ArcCurve:Kh,CatmullRomCurve3:ys,CubicBezierCurve:hc,CubicBezierCurve3:$h,EllipseCurve:qa,LineCurve:fc,LineCurve3:Qh,QuadraticBezierCurve:uc,QuadraticBezierCurve3:dc,SplineCurve:pc}),ef=class extends Wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tf[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new tf[r.type]().fromJSON(r))}return this}},mc=class extends ef{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new fc(this.currentPoint.clone(),new It(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new uc(this.currentPoint.clone(),new It(t,e),new It(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){let a=new hc(this.currentPoint.clone(),new It(t,e),new It(i,r),new It(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new pc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,r,s,o,a,c),this}absellipse(t,e,i,r,s,o,a,c){let l=new qa(t,e,i,r,s,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ya=class extends mc{constructor(t){super(t),this.uuid=qr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new mc().fromJSON(r))}return this}};function Ax(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=Km(n,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=Lx(n,t,s,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let d=e;d<r;d+=e){let u=n[d],g=n[d+1];u<a&&(a=u),g<c&&(c=g),u>h&&(h=u),g>f&&(f=g)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return gc(s,o,e,a,c,l,0),o}function Km(n,t,e,i,r){let s;if(r===Hx(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=K0(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=K0(o/i|0,n[o],n[o+1],s);return s&&Za(s,s.next)&&(_c(s),s=s.next),s}function Po(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Za(e,e.next)||yn(e.prev,e,e.next)===0)){if(_c(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function gc(n,t,e,i,r,s,o){if(!n)return;!o&&s&&Bx(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?Rx(n,i,r,s):Cx(n)){t.push(c.i,n.i,l.i),_c(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Ix(Po(n),t),gc(n,t,e,i,r,s,2)):o===2&&Px(n,t,e,i,r,s):gc(Po(n),t,e,i,r,s,1);break}}}function Cx(n){let t=n.prev,e=n,i=n.next;if(yn(t,e,i)>=0)return!1;let r=t.x,s=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(r,s,o),f=Math.min(a,c,l),d=Math.max(r,s,o),u=Math.max(a,c,l),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&Xl(r,a,s,c,o,l,g.x,g.y)&&yn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Rx(n,t,e,i){let r=n.prev,s=n,o=n.next;if(yn(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,f=s.y,d=o.y,u=Math.min(a,c,l),g=Math.min(h,f,d),x=Math.max(a,c,l),m=Math.max(h,f,d),p=Ld(u,g,t,e,i),_=Ld(x,m,t,e,i),M=n.prevZ,y=n.nextZ;for(;M&&M.z>=p&&y&&y.z<=_;){if(M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&Xl(a,h,c,f,l,d,M.x,M.y)&&yn(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=u&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Xl(a,h,c,f,l,d,y.x,y.y)&&yn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&Xl(a,h,c,f,l,d,M.x,M.y)&&yn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=u&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Xl(a,h,c,f,l,d,y.x,y.y)&&yn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ix(n,t){let e=n;do{let i=e.prev,r=e.next.next;!Za(i,r)&&Qm(i,e,e.next,r)&&xc(i,r)&&xc(r,i)&&(t.push(i.i,e.i,r.i),_c(e),_c(e.next),e=n=r),e=e.next}while(e!==n);return Po(e)}function Px(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kx(o,a)){let c=t1(o,a);o=Po(o,o.next),c=Po(c,c.next),gc(o,t,e,i,r,s,0),gc(c,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Lx(n,t,e,i){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*i,c=s<o-1?t[s+1]*i:n.length,l=Km(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(zx(l))}r.sort(Dx);for(let s=0;s<r.length;s++)e=Ux(r[s],e);return e}function Dx(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function Ux(n,t){let e=Nx(n,t);if(!e)return t;let i=t1(e,n);return Po(i,i.next),Po(e,e.next)}function Nx(n,t){let e=t,i=n.x,r=n.y,s=-1/0,o;if(Za(n,e))return e;do{if(Za(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>s&&(s=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&$m(r<l?i:s,r,c,l,r<l?s:i,r,e.x,e.y)){let f=Math.abs(r-e.y)/(i-e.x);xc(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Fx(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Fx(n,t){return yn(n.prev,n,t.prev)<0&&yn(t.next,n,n.next)<0}function Bx(n,t,e,i){let r=n;do r.z===0&&(r.z=Ld(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Ox(r)}function Ox(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function Ld(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function zx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function $m(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function Xl(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&$m(n,t,e,i,r,s,o,a)}function kx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Vx(n,t)&&(xc(n,t)&&xc(t,n)&&Gx(n,t)&&(yn(n.prev,n,t.prev)||yn(n,t.prev,t))||Za(n,t)&&yn(n.prev,n,n.next)>0&&yn(t.prev,t,t.next)>0)}function yn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Za(n,t){return n.x===t.x&&n.y===t.y}function Qm(n,t,e,i){let r=Dh(yn(n,t,e)),s=Dh(yn(n,t,i)),o=Dh(yn(e,i,n)),a=Dh(yn(e,i,t));return!!(r!==s&&o!==a||r===0&&Lh(n,e,t)||s===0&&Lh(n,i,t)||o===0&&Lh(e,n,i)||a===0&&Lh(e,t,i))}function Lh(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Dh(n){return n>0?1:n<0?-1:0}function Vx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Qm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function xc(n,t){return yn(n.prev,n,n.next)<0?yn(n,t,n.next)>=0&&yn(n,n.prev,t)>=0:yn(n,t,n.prev)<0||yn(n,n.next,t)<0}function Gx(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function t1(n,t){let e=Dd(n.i,n.x,n.y),i=Dd(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function K0(n,t,e,i){let r=Dd(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function _c(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Dd(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hx(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Ud=class{static triangulate(t,e,i=2){return Ax(t,e,i)}},So=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];$0(t),Q0(i,t);let o=t.length;e.forEach($0);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Q0(i,e[c]);let a=Ud.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function $0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Q0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var yc=class n extends He{constructor(t=new Ya([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new fe(r,3)),this.setAttribute("uv",new fe(s,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Wx,M,y=!1,R,C,E,P;p&&(M=p.getSpacedPoints(h),y=!0,d=!1,R=p.computeFrenetFrames(h,!1),C=new N,E=new N,P=new N),d||(m=0,u=0,g=0,x=0);let S=a.extractPoints(l),b=S.shape,U=S.holes;if(!So.isClockWise(b)){b=b.reverse();for(let bt=0,dt=U.length;bt<dt;bt++){let I=U[bt];So.isClockWise(I)&&(U[bt]=I.reverse())}}function et(bt){let I=10000000000000001e-36,F=bt[0];for(let G=1;G<=bt.length;G++){let j=G%bt.length,nt=bt[j],Pt=nt.x-F.x,Bt=nt.y-F.y,w=Pt*Pt+Bt*Bt,v=Math.max(Math.abs(nt.x),Math.abs(nt.y),Math.abs(F.x),Math.abs(F.y)),k=I*v*v;if(w<=k){bt.splice(j,1),G--;continue}F=nt}}et(b),U.forEach(et);let st=U.length,ht=b;for(let bt=0;bt<st;bt++){let dt=U[bt];b=b.concat(dt)}function ot(bt,dt,I){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),bt.clone().addScaledVector(dt,I)}let mt=b.length;function J(bt,dt,I){let F,G,j,nt=bt.x-dt.x,Pt=bt.y-dt.y,Bt=I.x-bt.x,w=I.y-bt.y,v=nt*nt+Pt*Pt,k=nt*w-Pt*Bt;if(Math.abs(k)>Number.EPSILON){let z=Math.sqrt(v),$=Math.sqrt(Bt*Bt+w*w),tt=dt.x-Pt/z,L=dt.y+nt/z,W=I.x-w/$,K=I.y+Bt/$,X=((W-tt)*w-(K-L)*Bt)/(nt*w-Pt*Bt);F=tt+nt*X-bt.x,G=L+Pt*X-bt.y;let D=F*F+G*G;if(D<=2)return new It(F,G);j=Math.sqrt(D/2)}else{let z=!1;nt>Number.EPSILON?Bt>Number.EPSILON&&(z=!0):nt<-Number.EPSILON?Bt<-Number.EPSILON&&(z=!0):Math.sign(Pt)===Math.sign(w)&&(z=!0),z?(F=-Pt,G=nt,j=Math.sqrt(v)):(F=nt,G=Pt,j=Math.sqrt(v/2))}return new It(F/j,G/j)}let wt=[];for(let bt=0,dt=ht.length,I=dt-1,F=bt+1;bt<dt;bt++,I++,F++)I===dt&&(I=0),F===dt&&(F=0),wt[bt]=J(ht[bt],ht[I],ht[F]);let ft=[],gt,yt=wt.concat();for(let bt=0,dt=st;bt<dt;bt++){let I=U[bt];gt=[];for(let F=0,G=I.length,j=G-1,nt=F+1;F<G;F++,j++,nt++)j===G&&(j=0),nt===G&&(nt=0),gt[F]=J(I[F],I[j],I[nt]);ft.push(gt),yt=yt.concat(gt)}let St;if(m===0)St=So.triangulateShape(ht,U);else{let bt=[],dt=[];for(let I=0;I<m;I++){let F=I/m,G=u*Math.cos(F*Math.PI/2),j=g*Math.sin(F*Math.PI/2)+x;for(let nt=0,Pt=ht.length;nt<Pt;nt++){let Bt=ot(ht[nt],wt[nt],j);Gt(Bt.x,Bt.y,-G),F===0&&bt.push(Bt)}for(let nt=0,Pt=st;nt<Pt;nt++){let Bt=U[nt];gt=ft[nt];let w=[];for(let v=0,k=Bt.length;v<k;v++){let z=ot(Bt[v],gt[v],j);Gt(z.x,z.y,-G),F===0&&w.push(z)}F===0&&dt.push(w)}}St=So.triangulateShape(bt,dt)}let At=St.length,Kt=g+x;for(let bt=0;bt<mt;bt++){let dt=d?ot(b[bt],yt[bt],Kt):b[bt];y?(E.copy(R.normals[0]).multiplyScalar(dt.x),C.copy(R.binormals[0]).multiplyScalar(dt.y),P.copy(M[0]).add(E).add(C),Gt(P.x,P.y,P.z)):Gt(dt.x,dt.y,0)}for(let bt=1;bt<=h;bt++)for(let dt=0;dt<mt;dt++){let I=d?ot(b[dt],yt[dt],Kt):b[dt];y?(E.copy(R.normals[bt]).multiplyScalar(I.x),C.copy(R.binormals[bt]).multiplyScalar(I.y),P.copy(M[bt]).add(E).add(C),Gt(P.x,P.y,P.z)):Gt(I.x,I.y,f/h*bt)}for(let bt=m-1;bt>=0;bt--){let dt=bt/m,I=u*Math.cos(dt*Math.PI/2),F=g*Math.sin(dt*Math.PI/2)+x;for(let G=0,j=ht.length;G<j;G++){let nt=ot(ht[G],wt[G],F);Gt(nt.x,nt.y,f+I)}for(let G=0,j=U.length;G<j;G++){let nt=U[G];gt=ft[G];for(let Pt=0,Bt=nt.length;Pt<Bt;Pt++){let w=ot(nt[Pt],gt[Pt],F);y?Gt(w.x,w.y+M[h-1].y,M[h-1].x+I):Gt(w.x,w.y,f+I)}}}ut(),Mt();function ut(){let bt=r.length/3;if(d){let dt=0,I=mt*dt;for(let F=0;F<At;F++){let G=St[F];Ut(G[2]+I,G[1]+I,G[0]+I)}dt=h+m*2,I=mt*dt;for(let F=0;F<At;F++){let G=St[F];Ut(G[0]+I,G[1]+I,G[2]+I)}}else{for(let dt=0;dt<At;dt++){let I=St[dt];Ut(I[2],I[1],I[0])}for(let dt=0;dt<At;dt++){let I=St[dt];Ut(I[0]+mt*h,I[1]+mt*h,I[2]+mt*h)}}i.addGroup(bt,r.length/3-bt,0)}function Mt(){let bt=r.length/3,dt=0;Lt(ht,dt),dt+=ht.length;for(let I=0,F=U.length;I<F;I++){let G=U[I];Lt(G,dt),dt+=G.length}i.addGroup(bt,r.length/3-bt,1)}function Lt(bt,dt){let I=bt.length;for(;--I>=0;){let F=I,G=I-1;G<0&&(G=bt.length-1);for(let j=0,nt=h+m*2;j<nt;j++){let Pt=mt*j,Bt=mt*(j+1),w=dt+F+Pt,v=dt+G+Pt,k=dt+G+Bt,z=dt+F+Bt;Qt(w,v,k,z)}}}function Gt(bt,dt,I){c.push(bt),c.push(dt),c.push(I)}function Ut(bt,dt,I){ie(bt),ie(dt),ie(I);let F=r.length/3,G=_.generateTopUV(i,r,F-3,F-2,F-1);B(G[0]),B(G[1]),B(G[2])}function Qt(bt,dt,I,F){ie(bt),ie(dt),ie(F),ie(dt),ie(I),ie(F);let G=r.length/3,j=_.generateSideWallUV(i,r,G-6,G-3,G-2,G-1);B(j[0]),B(j[1]),B(j[3]),B(j[1]),B(j[2]),B(j[3])}function ie(bt){r.push(c[bt*3+0]),r.push(c[bt*3+1]),r.push(c[bt*3+2])}function B(bt){s.push(bt.x),s.push(bt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Xx(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new tf[r.type]().fromJSON(r)),new n(i,t.options)}},Wx={generateTopUV:function(n,t,e,i,r){let s=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[r*3],h=t[r*3+1];return[new It(s,o),new It(a,c),new It(l,h)]},generateSideWallUV:function(n,t,e,i,r,s){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[r*3],u=t[r*3+1],g=t[r*3+2],x=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new It(o,1-c),new It(l,1-f),new It(d,1-g),new It(x,1-p)]:[new It(a,1-c),new It(h,1-f),new It(u,1-g),new It(m,1-p)]}};function Xx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ja=class n extends lc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},vc=class n extends He{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=_e(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/e,f=new N,d=new It,u=new N,g=new N,x=new N,m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,u.x=p*1,u.y=-m,u.z=p*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(g)}for(let _=0;_<=e;_++){let M=i+_*h*r,y=Math.sin(M),R=Math.cos(M);for(let C=0;C<=t.length-1;C++){f.x=t[C].x*y,f.y=t[C].y,f.z=t[C].x*R,o.push(f.x,f.y,f.z),d.x=_/e,d.y=C/(t.length-1),a.push(d.x,d.y);let E=c[3*C+0]*y,P=c[3*C+1],S=c[3*C+0]*R;l.push(E,P,S)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let y=M+_*t.length,R=y,C=y+t.length,E=y+t.length+1,P=y+1;s.push(R,C,P),s.push(E,P,C)}this.setIndex(s),this.setAttribute("position",new fe(o,3)),this.setAttribute("uv",new fe(a,2)),this.setAttribute("normal",new fe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Mc=class n extends lc{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},dn=class n extends He{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,f=t/a,d=e/c,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*d-o;for(let M=0;M<l;M++){let y=M*f-s;g.push(y,-_,0),x.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let M=_+l*p,y=_+l*(p+1),R=_+1+l*(p+1),C=_+1+l*p;u.push(M,y,C),u.push(y,R,C)}this.setIndex(u),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Xs=class n extends He{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],h=[],f=t,d=(e-t)/r,u=new N,g=new It;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let p=s+m/i*o;u.x=f*Math.cos(p),u.y=f*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}f+=d}for(let x=0;x<r;x++){let m=x*(i+1);for(let p=0;p<i;p++){let _=p+m,M=_,y=_+i+1,R=_+i+2,C=_+1;a.push(M,y,C),a.push(y,R,C)}}this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Zr=class n extends He{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new N,d=new N,u=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let _=[],M=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&c===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){let C=R/e;f.x=-t*Math.cos(r+C*s)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(r+C*s)*Math.sin(o+M*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(C+y,1-M),_.push(l++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let M=h[p][_+1],y=h[p][_],R=h[p+1][_],C=h[p+1][_+1];(p!==0||o>0)&&u.push(M,y,C),(p!==i-1||c<Math.PI)&&u.push(y,R,C)}this.setIndex(u),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var jr=class n extends He{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new N,f=new N,d=new N;for(let u=0;u<=i;u++)for(let g=0;g<=r;g++){let x=g/r*s,m=u/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=r;g++){let x=(r+1)*u+g-1,m=(r+1)*(u-1)+g-1,p=(r+1)*(u-1)+g,_=(r+1)*u+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var qs=class n extends He{constructor(t=new dc(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new It,h=new N,f=[],d=[],u=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(u,2));function x(){for(let M=0;M<e;M++)m(M);m(s===!1?e:0),_(),p()}function m(M){h=t.getPointAt(M/e,h);let y=o.normals[M],R=o.binormals[M];for(let C=0;C<=r;C++){let E=C/r*Math.PI*2,P=Math.sin(E),S=-Math.cos(E);c.x=S*y.x+P*R.x,c.y=S*y.y+P*R.y,c.z=S*y.z+P*R.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let y=1;y<=r;y++){let R=(r+1)*(M-1)+(y-1),C=(r+1)*M+(y-1),E=(r+1)*M+y,P=(r+1)*(M-1)+y;g.push(R,C,P),g.push(C,E,P)}}function _(){for(let M=0;M<=e;M++)for(let y=0;y<=r;y++)l.x=M/e,l.y=y/r,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new tf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var sn=class extends Rr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$d,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ja=class extends sn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var nf=class extends Rr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rf=class extends Rr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Uh(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function qx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Lo=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sf=class extends Lo{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ad,endingEnd:Ad}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cd:s=t,a=2*e-i;break;case Rd:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Cd:o=t,c=2*i-e;break;case Rd:o=1,c=i+r[1]-r[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(i-e)/(r-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-u)*m+(1.5+u)*x+.5*g,y=u*m-u*x;for(let R=0;R!==a;++R)s[R]=p*o[h+R]+_*o[l+R]+M*o[c+R]+y*o[f+R];return s}},of=class extends Lo{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(r-e),f=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*f+o[c+d]*h;return s}},af=class extends Lo{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Xi=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Uh(e,this.TimeBufferType),this.values=Uh(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Uh(t.times,Array),values:Uh(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new af(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new of(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case jl:e=this.InterpolantFactoryMethodDiscrete;break;case Vh:e=this.InterpolantFactoryMethodLinear;break;case Fh:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jl;case this.InterpolantFactoryMethodLinear:return Vh;case this.InterpolantFactoryMethodSmooth:return Fh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&qx(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Fh,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(r)c=!0;else{let f=a*i,d=f-i,u=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[d+g]||x!==e[u+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Xi.prototype.ValueTypeName="";Xi.prototype.TimeBufferType=Float32Array;Xi.prototype.ValueBufferType=Float32Array;Xi.prototype.DefaultInterpolation=Vh;var Ys=class extends Xi{constructor(t,e,i){super(t,e,i)}};Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=jl;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var lf=class extends Xi{constructor(t,e,i,r){super(t,e,i,r)}};lf.prototype.ValueTypeName="color";var cf=class extends Xi{constructor(t,e,i,r){super(t,e,i,r)}};cf.prototype.ValueTypeName="number";var hf=class extends Lo{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(r-e),l=t*a;for(let h=l+a;l!==h;l+=4)Hi.slerpFlat(s,0,o,l-a,o,l,c);return s}},Sc=class extends Xi{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new hf(this.times,this.values,this.getValueSize(),t)}};Sc.prototype.ValueTypeName="quaternion";Sc.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends Xi{constructor(t,e,i){super(t,e,i)}};Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=jl;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var ff=class extends Xi{constructor(t,e,i,r){super(t,e,i,r)}};ff.prototype.ValueTypeName="vector";var Bh={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},uf=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},e1=new uf,Ka=class{constructor(t){this.manager=t!==void 0?t:e1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ra=new WeakMap,df=class extends Ka{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Bh.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let f=Ra.get(o);f===void 0&&(f=[],Ra.set(o,f)),f.push({onLoad:e,onError:r})}return o}let a=Fa("img");function c(){h(),e&&e(this);let f=Ra.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}Ra.delete(this),s.manager.itemEnd(t)}function l(f){h(),r&&r(f),Bh.remove(`image:${t}`);let d=Ra.get(this)||[];for(let u=0;u<d.length;u++){let g=d[u];g.onError&&g.onError(f)}Ra.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Bh.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}};var bc=class extends Ka{constructor(t){super(t)}load(t,e,i,r){let s=new li,o=new df(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,r),s}},$a=class extends On{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},js=class extends $a{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Td=new Le,tm=new N,em=new N,pf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=qi,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;tm.setFromMatrixPosition(t.matrixWorld),e.position.copy(tm),em.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(em),e.updateMatrixWorld(),Td.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Td,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Td)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var nm=new Le,Wl=new N,wd=new N,Nd=class extends pf{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new It(4,2),this._viewportCount=6,this._viewports=[new Ye(2,1,1,1),new Ye(0,1,1,1),new Ye(3,1,1,1),new Ye(1,1,1,1),new Ye(3,0,1,1),new Ye(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Wl.setFromMatrixPosition(t.matrixWorld),i.position.copy(Wl),wd.copy(i.position),wd.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(wd),i.updateMatrixWorld(),r.makeTranslation(-Wl.x,-Wl.y,-Wl.z),nm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nm,i.coordinateSystem,i.reversedDepth)}},Dn=class extends $a{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Nd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Do=class extends ec{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fd=class extends pf{constructor(){super(new Do(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qa=class extends $a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new Fd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var mf=class extends Jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var sp="\\[\\]\\.:\\/",Yx=new RegExp("["+sp+"]","g"),op="[^"+sp+"]",Zx="[^"+sp.replace("\\.","")+"]",jx=/((?:WC+[\/:])*)/.source.replace("WC",op),Jx=/(WCOD+)?/.source.replace("WCOD",Zx),Kx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",op),$x=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",op),Qx=new RegExp("^"+jx+Jx+Kx+$x+"$"),t2=["material","materials","bones","map"],Bd=class{constructor(t,e,i){let r=i||hn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},hn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yx,"")}static parseTrackName(t){let e=Qx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);t2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hn.Composite=Bd;hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray];hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QM=new Float32Array(1);var im=new Le,Mi=class{constructor(t,e,i=0,r=1/0){this.ray=new Eo(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new za,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return im.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(im),this}intersectObject(t,e=!0,i=[]){return Od(t,this,i,e),i.sort(rm),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)Od(t[r],this,i,e);return i.sort(rm),i}};function rm(n,t){return n.distance-t.distance}function Od(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Od(s[o],t,e,!0)}}var sm=new N,Nh=new N,Ia=new N,Pa=new N,Ed=new N,e2=new N,n2=new N,Tc=class{constructor(t=new N,e=new N){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){sm.subVectors(t,this.start),Nh.subVectors(this.end,this.start);let i=Nh.dot(Nh),s=Nh.dot(sm)/i;return e&&(s=_e(s,0,1)),s}closestPointToPoint(t,e,i){let r=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(r).add(this.start)}distanceSqToLine3(t,e=e2,i=n2){let r=10000000000000001e-32,s,o,a=this.start,c=t.start,l=this.end,h=t.end;Ia.subVectors(l,a),Pa.subVectors(h,c),Ed.subVectors(a,c);let f=Ia.dot(Ia),d=Pa.dot(Pa),u=Pa.dot(Ed);if(f<=r&&d<=r)return e.copy(a),i.copy(c),e.sub(i),e.dot(e);if(f<=r)s=0,o=u/d,o=_e(o,0,1);else{let g=Ia.dot(Ed);if(d<=r)o=0,s=_e(-g/f,0,1);else{let x=Ia.dot(Pa),m=f*d-x*x;m!==0?s=_e((x*u-g*d)/m,0,1):s=0,o=(x*s+u)/d,o<0?(o=0,s=_e(-g/f,0,1)):o>1&&(o=1,s=_e((x-g)/f,0,1))}}return e.copy(a).add(Ia.multiplyScalar(s)),i.copy(c).add(Pa.multiplyScalar(o)),e.sub(i),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function ap(n,t,e,i){let r=i2(i);switch(e){case jd:return n*t;case Rf:return n*t/r.components*r.byteLength;case If:return n*t/r.components*r.byteLength;case Kd:return n*t*2/r.components*r.byteLength;case Pf:return n*t*2/r.components*r.byteLength;case Jd:return n*t*3/r.components*r.byteLength;case lr:return n*t*4/r.components*r.byteLength;case Lf:return n*t*4/r.components*r.byteLength;case Ac:case Cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Rc:case Ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uf:case Ff:return Math.max(n,16)*Math.max(t,8)/4;case Df:case Nf:return Math.max(n,8)*Math.max(t,8)/2;case Bf:case Of:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vf:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Gf:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Hf:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Wf:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Xf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case qf:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Yf:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Zf:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case jf:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Jf:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Kf:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case $f:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Qf:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case tu:case eu:case nu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case iu:case ru:return Math.ceil(n/4)*Math.ceil(t/4)*8;case su:case ou:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i2(n){switch(n){case qi:case Xd:return{byteLength:1,components:1};case el:case qd:case $s:return{byteLength:2,components:1};case Af:case Cf:return{byteLength:2,components:4};case Ks:case Ef:case Lr:return{byteLength:4,components:1};case Yd:case Zd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function w1(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function l2(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){let g=f[d],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var c2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h2=`#ifdef USE_ALPHAHASH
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
#endif`,f2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m2=`#ifdef USE_AOMAP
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
#endif`,g2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x2=`#ifdef USE_BATCHING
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
#endif`,_2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S2=`#ifdef USE_IRIDESCENCE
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
#endif`,b2=`#ifdef USE_BUMPMAP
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
#endif`,T2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,R2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,P2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,L2=`#define PI 3.141592653589793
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
} // validated`,D2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,U2=`vec3 transformedNormal = objectNormal;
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
#endif`,N2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z2="gl_FragColor = linearToOutputTexel( gl_FragColor );",k2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V2=`#ifdef USE_ENVMAP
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
#endif`,G2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,H2=`#ifdef USE_ENVMAP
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
#endif`,W2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X2=`#ifdef USE_ENVMAP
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
#endif`,q2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J2=`#ifdef USE_GRADIENTMAP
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
}`,K2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t_=`uniform bool receiveShadow;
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
#endif`,e_=`#ifdef USE_ENVMAP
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
#endif`,f_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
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
#endif`,j_=`#ifdef USE_SKINNING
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
#endif`,J_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K_=`#ifdef USE_SKINNING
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
#endif`,ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ey=`#ifndef saturate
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
}`,fy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,uy=`varying vec3 vWorldDirection;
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
}`,Te={alphahash_fragment:c2,alphahash_pars_fragment:h2,alphamap_fragment:f2,alphamap_pars_fragment:u2,alphatest_fragment:d2,alphatest_pars_fragment:p2,aomap_fragment:m2,aomap_pars_fragment:g2,batching_pars_vertex:x2,batching_vertex:_2,begin_vertex:y2,beginnormal_vertex:v2,bsdfs:M2,iridescence_fragment:S2,bumpmap_pars_fragment:b2,clipping_planes_fragment:T2,clipping_planes_pars_fragment:w2,clipping_planes_pars_vertex:E2,clipping_planes_vertex:A2,color_fragment:C2,color_pars_fragment:R2,color_pars_vertex:I2,color_vertex:P2,common:L2,cube_uv_reflection_fragment:D2,defaultnormal_vertex:U2,displacementmap_pars_vertex:N2,displacementmap_vertex:F2,emissivemap_fragment:B2,emissivemap_pars_fragment:O2,colorspace_fragment:z2,colorspace_pars_fragment:k2,envmap_fragment:V2,envmap_common_pars_fragment:G2,envmap_pars_fragment:H2,envmap_pars_vertex:W2,envmap_physical_pars_fragment:e_,envmap_vertex:X2,fog_vertex:q2,fog_pars_vertex:Y2,fog_fragment:Z2,fog_pars_fragment:j2,gradientmap_pars_fragment:J2,lightmap_pars_fragment:K2,lights_lambert_fragment:$2,lights_lambert_pars_fragment:Q2,lights_pars_begin:t_,lights_toon_fragment:n_,lights_toon_pars_fragment:i_,lights_phong_fragment:r_,lights_phong_pars_fragment:s_,lights_physical_fragment:o_,lights_physical_pars_fragment:a_,lights_fragment_begin:l_,lights_fragment_maps:c_,lights_fragment_end:h_,logdepthbuf_fragment:f_,logdepthbuf_pars_fragment:u_,logdepthbuf_pars_vertex:d_,logdepthbuf_vertex:p_,map_fragment:m_,map_pars_fragment:g_,map_particle_fragment:x_,map_particle_pars_fragment:__,metalnessmap_fragment:y_,metalnessmap_pars_fragment:v_,morphinstance_vertex:M_,morphcolor_vertex:S_,morphnormal_vertex:b_,morphtarget_pars_vertex:T_,morphtarget_vertex:w_,normal_fragment_begin:E_,normal_fragment_maps:A_,normal_pars_fragment:C_,normal_pars_vertex:R_,normal_vertex:I_,normalmap_pars_fragment:P_,clearcoat_normal_fragment_begin:L_,clearcoat_normal_fragment_maps:D_,clearcoat_pars_fragment:U_,iridescence_pars_fragment:N_,opaque_fragment:F_,packing:B_,premultiplied_alpha_fragment:O_,project_vertex:z_,dithering_fragment:k_,dithering_pars_fragment:V_,roughnessmap_fragment:G_,roughnessmap_pars_fragment:H_,shadowmap_pars_fragment:W_,shadowmap_pars_vertex:X_,shadowmap_vertex:q_,shadowmask_pars_fragment:Y_,skinbase_vertex:Z_,skinning_pars_vertex:j_,skinning_vertex:J_,skinnormal_vertex:K_,specularmap_fragment:$_,specularmap_pars_fragment:Q_,tonemapping_fragment:ty,tonemapping_pars_fragment:ey,transmission_fragment:ny,transmission_pars_fragment:iy,uv_pars_fragment:ry,uv_pars_vertex:sy,uv_vertex:oy,worldpos_vertex:ay,background_vert:ly,background_frag:cy,backgroundCube_vert:hy,backgroundCube_frag:fy,cube_vert:uy,cube_frag:dy,depth_vert:py,depth_frag:my,distanceRGBA_vert:gy,distanceRGBA_frag:xy,equirect_vert:_y,equirect_frag:yy,linedashed_vert:vy,linedashed_frag:My,meshbasic_vert:Sy,meshbasic_frag:by,meshlambert_vert:Ty,meshlambert_frag:wy,meshmatcap_vert:Ey,meshmatcap_frag:Ay,meshnormal_vert:Cy,meshnormal_frag:Ry,meshphong_vert:Iy,meshphong_frag:Py,meshphysical_vert:Ly,meshphysical_frag:Dy,meshtoon_vert:Uy,meshtoon_frag:Ny,points_vert:Fy,points_frag:By,shadow_vert:Oy,shadow_frag:zy,sprite_vert:ky,sprite_frag:Vy},Wt={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Kr={basic:{uniforms:fi([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:fi([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new xe(0)}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:fi([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:fi([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:fi([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new xe(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:fi([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:fi([Wt.points,Wt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:fi([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:fi([Wt.common,Wt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:fi([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:fi([Wt.sprite,Wt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distanceRGBA:{uniforms:fi([Wt.common,Wt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distanceRGBA_vert,fragmentShader:Te.distanceRGBA_frag},shadow:{uniforms:fi([Wt.lights,Wt.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};Kr.physical={uniforms:fi([Kr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var au={r:0,b:0,g:0},Bo=new Yn,Gy=new Le;function Hy(n,t,e,i,r,s,o){let a=new xe(0),c=s===!0?0:1,l,h,f=null,d=0,u=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function x(M){let y=!1,R=g(M);R===null?p(a,c):R&&R.isColor&&(p(R,1),y=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,y){let R=g(y);R&&(R.isCubeTexture||R.mapping===wc)?(h===void 0&&(h=new zn(new In(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Fo(Kr.backgroundCube.uniforms),vertexShader:Kr.backgroundCube.vertexShader,fragmentShader:Kr.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Bo.copy(y.backgroundRotation),Bo.x*=-1,Bo.y*=-1,Bo.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Bo.y*=-1,Bo.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(Bo)),h.material.toneMapped=ke.getTransfer(R.colorSpace)!==Ze,(f!==R||d!==R.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=R,d=R.version,u=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new zn(new dn(2,2),new Zn({name:"BackgroundMaterial",uniforms:Fo(Kr.background.uniforms),vertexShader:Kr.background.vertexShader,fragmentShader:Kr.background.fragmentShader,side:Ar,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ke.getTransfer(R.colorSpace)!==Ze,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||d!==R.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=R,d=R.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,y){M.getRGB(au,ip(n)),i.buffers.color.setClear(au.r,au.g,au.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:m,dispose:_}}function Wy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(b,U,Z,et,st){let ht=!1,ot=f(et,Z,U);s!==ot&&(s=ot,l(s.object)),ht=u(b,et,Z,st),ht&&g(b,et,Z,st),st!==null&&t.update(st,n.ELEMENT_ARRAY_BUFFER),(ht||o)&&(o=!1,y(b,U,Z,et),st!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(st).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function f(b,U,Z){let et=Z.wireframe===!0,st=i[b.id];st===void 0&&(st={},i[b.id]=st);let ht=st[U.id];ht===void 0&&(ht={},st[U.id]=ht);let ot=ht[et];return ot===void 0&&(ot=d(c()),ht[et]=ot),ot}function d(b){let U=[],Z=[],et=[];for(let st=0;st<e;st++)U[st]=0,Z[st]=0,et[st]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:Z,attributeDivisors:et,object:b,attributes:{},index:null}}function u(b,U,Z,et){let st=s.attributes,ht=U.attributes,ot=0,mt=Z.getAttributes();for(let J in mt)if(mt[J].location>=0){let ft=st[J],gt=ht[J];if(gt===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(gt=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(gt=b.instanceColor)),ft===void 0||ft.attribute!==gt||gt&&ft.data!==gt.data)return!0;ot++}return s.attributesNum!==ot||s.index!==et}function g(b,U,Z,et){let st={},ht=U.attributes,ot=0,mt=Z.getAttributes();for(let J in mt)if(mt[J].location>=0){let ft=ht[J];ft===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor));let gt={};gt.attribute=ft,ft&&ft.data&&(gt.data=ft.data),st[J]=gt,ot++}s.attributes=st,s.attributesNum=ot,s.index=et}function x(){let b=s.newAttributes;for(let U=0,Z=b.length;U<Z;U++)b[U]=0}function m(b){p(b,0)}function p(b,U){let Z=s.newAttributes,et=s.enabledAttributes,st=s.attributeDivisors;Z[b]=1,et[b]===0&&(n.enableVertexAttribArray(b),et[b]=1),st[b]!==U&&(n.vertexAttribDivisor(b,U),st[b]=U)}function _(){let b=s.newAttributes,U=s.enabledAttributes;for(let Z=0,et=U.length;Z<et;Z++)U[Z]!==b[Z]&&(n.disableVertexAttribArray(Z),U[Z]=0)}function M(b,U,Z,et,st,ht,ot){ot===!0?n.vertexAttribIPointer(b,U,Z,st,ht):n.vertexAttribPointer(b,U,Z,et,st,ht)}function y(b,U,Z,et){x();let st=et.attributes,ht=Z.getAttributes(),ot=U.defaultAttributeValues;for(let mt in ht){let J=ht[mt];if(J.location>=0){let wt=st[mt];if(wt===void 0&&(mt==="instanceMatrix"&&b.instanceMatrix&&(wt=b.instanceMatrix),mt==="instanceColor"&&b.instanceColor&&(wt=b.instanceColor)),wt!==void 0){let ft=wt.normalized,gt=wt.itemSize,yt=t.get(wt);if(yt===void 0)continue;let St=yt.buffer,At=yt.type,Kt=yt.bytesPerElement,ut=At===n.INT||At===n.UNSIGNED_INT||wt.gpuType===Ef;if(wt.isInterleavedBufferAttribute){let Mt=wt.data,Lt=Mt.stride,Gt=wt.offset;if(Mt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<J.locationSize;Ut++)p(J.location+Ut,Mt.meshPerAttribute);b.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Ut=0;Ut<J.locationSize;Ut++)m(J.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,St);for(let Ut=0;Ut<J.locationSize;Ut++)M(J.location+Ut,gt/J.locationSize,At,ft,Lt*Kt,(Gt+gt/J.locationSize*Ut)*Kt,ut)}else{if(wt.isInstancedBufferAttribute){for(let Mt=0;Mt<J.locationSize;Mt++)p(J.location+Mt,wt.meshPerAttribute);b.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Mt=0;Mt<J.locationSize;Mt++)m(J.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,St);for(let Mt=0;Mt<J.locationSize;Mt++)M(J.location+Mt,gt/J.locationSize,At,ft,gt*Kt,gt/J.locationSize*Mt*Kt,ut)}}else if(ot!==void 0){let ft=ot[mt];if(ft!==void 0)switch(ft.length){case 2:n.vertexAttrib2fv(J.location,ft);break;case 3:n.vertexAttrib3fv(J.location,ft);break;case 4:n.vertexAttrib4fv(J.location,ft);break;default:n.vertexAttrib1fv(J.location,ft)}}}}_()}function R(){P();for(let b in i){let U=i[b];for(let Z in U){let et=U[Z];for(let st in et)h(et[st].object),delete et[st];delete U[Z]}delete i[b]}}function C(b){if(i[b.id]===void 0)return;let U=i[b.id];for(let Z in U){let et=U[Z];for(let st in et)h(et[st].object),delete et[st];delete U[Z]}delete i[b.id]}function E(b){for(let U in i){let Z=i[U];if(Z[b.id]===void 0)continue;let et=Z[b.id];for(let st in et)h(et[st].object),delete et[st];delete Z[b.id]}}function P(){S(),o=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Xy(n,t,e){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,i,1)}function c(l,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function qy(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==lr&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let P=E===$s&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==qi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Lr&&!P)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:R,maxSamples:C}}function Yy(n){let t=this,e=null,i=0,r=!1,s=!1,o=new Wr,a=new ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||r;return r=d,i=f.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let _=s?0:i,M=_*4,y=p.clippingState||null;c.value=y,y=h(g,d,M,u);for(let R=0;R!==M;++R)y[R]=e[R];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=u+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=u;M!==x;++M,y+=4)o.copy(f[M]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Zy(n){let t=new WeakMap;function e(o,a){return a===tl?o.mapping=Uo:a===Tf&&(o.mapping=No),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===tl||a===Tf)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Yh(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var ol=4,n1=[.125,.215,.35,.446,.526,.582],ko=20,lp=new Do,i1=new xe,cp=null,hp=0,fp=0,up=!1,zo=(1+Math.sqrt(5))/2,sl=1/zo,r1=[new N(-zo,sl,0),new N(zo,sl,0),new N(-sl,0,zo),new N(sl,0,zo),new N(0,zo,-sl),new N(0,zo,sl),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],jy=new N,hu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=jy}=s;cp=this._renderer.getRenderTarget(),hp=this._renderer.getActiveCubeFace(),fp=this._renderer.getActiveMipmapLevel(),up=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cp,hp,fp),this._renderer.xr.enabled=up,t.scissorTest=!1,lu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Uo||t.mapping===No?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cp=this._renderer.getRenderTarget(),hp=this._renderer.getActiveCubeFace(),fp=this._renderer.getActiveMipmapLevel(),up=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Cr,minFilter:Cr,generateMipmaps:!1,type:$s,format:lr,colorSpace:wo,depthBuffer:!1},r=s1(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=s1(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jy(s)),this._blurMaterial=Ky(s,t,e)}return r}_compileMaterial(t){let e=new zn(this._lodPlanes[0],t);this._renderer.compile(e,lp)}_sceneToCubeUV(t,e,i,r,s){let c=new Jn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(i1),f.toneMapping=Ms,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new Fe({name:"PMREM.Background",side:Kn,depthWrite:!1,depthTest:!1}),m=new zn(new In,x),p=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy(i1),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[M],s.y,s.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[M]));let R=this._cubeSize;lu(r,y*R,M>2?R:0,R,R),f.setRenderTarget(r),p&&f.render(m,c),f.render(t,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===Uo||t.mapping===No;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=a1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=o1());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new zn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;lu(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,lp)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=r1[(r-s-1)%r1.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new zn(this._lodPlanes[r],l),d=l.uniforms,u=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*ko-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):ko;m>ko&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ko}`);let p=[],_=0;for(let E=0;E<ko;++E){let P=E/x,S=Math.exp(-P*P/2);p.push(S),E===0?_+=S:E<m&&(_+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;let y=this._sizeLods[r],R=3*y*(r>M-ol?r-M+ol:0),C=4*(this._cubeSize-y);lu(e,R,C,3*y,2*y),c.setRenderTarget(e),c.render(f,lp)}};function Jy(n){let t=[],e=[],i=[],r=n,s=n-ol+1+n1.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>n-ol?c=n1[o-n+ol-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*u),M=new Float32Array(m*g*u),y=new Float32Array(p*g*u);for(let C=0;C<u;C++){let E=C%3*2/3-1,P=C>2?0:-1,S=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];_.set(S,x*g*C),M.set(d,m*g*C);let b=[C,C,C,C,C,C];y.set(b,p*g*C)}let R=new He;R.setAttribute("position",new Bn(_,x)),R.setAttribute("uv",new Bn(M,m)),R.setAttribute("faceIndex",new Bn(y,p)),t.push(R),r>ol&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function s1(n,t,e){let i=new or(n,t,e);return i.texture.mapping=wc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function lu(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function Ky(n,t,e){let i=new Float32Array(ko),r=new N(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:ko,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Sp(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function o1(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sp(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function a1(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function Sp(){return`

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
	`}function $y(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===tl||c===Tf,h=c===Uo||c===No;if(l||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new hu(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&r(u)?(e===null&&(e=new hu(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Qy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Ba("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function tv(n,t,e,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let u=s.get(d);u&&(t.remove(u),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let u in d)t.update(d[u],n.ARRAY_BUFFER)}function l(f){let d=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let _=u.array;x=u.version;for(let M=0,y=_.length;M<y;M+=3){let R=_[M+0],C=_[M+1],E=_[M+2];d.push(R,C,C,E,E,R)}}else if(g!==void 0){let _=g.array;x=g.version;for(let M=0,y=_.length/3-1;M<y;M+=3){let R=M+0,C=M+1,E=M+2;d.push(R,C,C,E,E,R)}}else return;let m=new(np(d)?tc:Ql)(d,1);m.version=x;let p=s.get(f);p&&t.remove(p),s.set(f,m)}function h(f){let d=s.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function ev(n,t,e){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,u){n.drawElements(i,u,s,d*o),e.update(u,i,1)}function l(d,u,g){g!==0&&(n.drawElementsInstanced(i,u,s,d*o,g),e.update(u,i,g))}function h(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,i,1)}function f(d,u,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,u[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,s,d,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=u[_]*x[_];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function nv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function iv(n,t,e){let i=new WeakMap,r=new Ye;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let S=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;u===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let C=new Float32Array(y*R*4*f),E=new $l(C,y,R,f);E.type=Lr,E.needsUpdate=!0;let P=M*4;for(let b=0;b<f;b++){let U=m[b],Z=p[b],et=_[b],st=y*R*4*b;for(let ht=0;ht<U.count;ht++){let ot=ht*P;u===!0&&(r.fromBufferAttribute(U,ht),C[st+ot+0]=r.x,C[st+ot+1]=r.y,C[st+ot+2]=r.z,C[st+ot+3]=0),g===!0&&(r.fromBufferAttribute(Z,ht),C[st+ot+4]=r.x,C[st+ot+5]=r.y,C[st+ot+6]=r.z,C[st+ot+7]=0),x===!0&&(r.fromBufferAttribute(et,ht),C[st+ot+8]=r.x,C[st+ot+9]=r.y,C[st+ot+10]=r.z,C[st+ot+11]=et.itemSize===4?r.w:1)}}d={count:f,texture:E,size:new It(y,R)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let g=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function rv(n,t,e,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var E1=new li,l1=new Io(1,1),A1=new $l,C1=new Xh,R1=new nc,c1=[],h1=[],f1=new Float32Array(16),u1=new Float32Array(9),d1=new Float32Array(4);function ll(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=c1[r];if(s===void 0&&(s=new Float32Array(r),c1[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function kn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Vn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function uu(n,t){let e=h1[t];e===void 0&&(e=new Int32Array(t),h1[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function sv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;n.uniform2fv(this.addr,t),Vn(e,t)}}function av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(kn(e,t))return;n.uniform3fv(this.addr,t),Vn(e,t)}}function lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;n.uniform4fv(this.addr,t),Vn(e,t)}}function cv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(kn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Vn(e,t)}else{if(kn(e,i))return;d1.set(i),n.uniformMatrix2fv(this.addr,!1,d1),Vn(e,i)}}function hv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(kn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Vn(e,t)}else{if(kn(e,i))return;u1.set(i),n.uniformMatrix3fv(this.addr,!1,u1),Vn(e,i)}}function fv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(kn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Vn(e,t)}else{if(kn(e,i))return;f1.set(i),n.uniformMatrix4fv(this.addr,!1,f1),Vn(e,i)}}function uv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;n.uniform2iv(this.addr,t),Vn(e,t)}}function pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;n.uniform3iv(this.addr,t),Vn(e,t)}}function mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;n.uniform4iv(this.addr,t),Vn(e,t)}}function gv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;n.uniform2uiv(this.addr,t),Vn(e,t)}}function _v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;n.uniform3uiv(this.addr,t),Vn(e,t)}}function yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;n.uniform4uiv(this.addr,t),Vn(e,t)}}function vv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(l1.compareFunction=Qd,s=l1):s=E1,e.setTexture2D(t||s,r)}function Mv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||C1,r)}function Sv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||R1,r)}function bv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||A1,r)}function Tv(n){switch(n){case 5126:return sv;case 35664:return ov;case 35665:return av;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return fv;case 5124:case 35670:return uv;case 35667:case 35671:return dv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return xv;case 36295:return _v;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return bv}}function wv(n,t){n.uniform1fv(this.addr,t)}function Ev(n,t){let e=ll(t,this.size,2);n.uniform2fv(this.addr,e)}function Av(n,t){let e=ll(t,this.size,3);n.uniform3fv(this.addr,e)}function Cv(n,t){let e=ll(t,this.size,4);n.uniform4fv(this.addr,e)}function Rv(n,t){let e=ll(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Iv(n,t){let e=ll(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Pv(n,t){let e=ll(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Lv(n,t){n.uniform1iv(this.addr,t)}function Dv(n,t){n.uniform2iv(this.addr,t)}function Uv(n,t){n.uniform3iv(this.addr,t)}function Nv(n,t){n.uniform4iv(this.addr,t)}function Fv(n,t){n.uniform1uiv(this.addr,t)}function Bv(n,t){n.uniform2uiv(this.addr,t)}function Ov(n,t){n.uniform3uiv(this.addr,t)}function zv(n,t){n.uniform4uiv(this.addr,t)}function kv(n,t,e){let i=this.cache,r=t.length,s=uu(e,r);kn(i,s)||(n.uniform1iv(this.addr,s),Vn(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||E1,s[o])}function Vv(n,t,e){let i=this.cache,r=t.length,s=uu(e,r);kn(i,s)||(n.uniform1iv(this.addr,s),Vn(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||C1,s[o])}function Gv(n,t,e){let i=this.cache,r=t.length,s=uu(e,r);kn(i,s)||(n.uniform1iv(this.addr,s),Vn(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||R1,s[o])}function Hv(n,t,e){let i=this.cache,r=t.length,s=uu(e,r);kn(i,s)||(n.uniform1iv(this.addr,s),Vn(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||A1,s[o])}function Wv(n){switch(n){case 5126:return wv;case 35664:return Ev;case 35665:return Av;case 35666:return Cv;case 35674:return Rv;case 35675:return Iv;case 35676:return Pv;case 5124:case 35670:return Lv;case 35667:case 35671:return Dv;case 35668:case 35672:return Uv;case 35669:case 35673:return Nv;case 5125:return Fv;case 36294:return Bv;case 36295:return Ov;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Hv}}var pp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Tv(e.type)}},mp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wv(e.type)}},gp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},dp=/(\w+)(\])?(\[|\.)?/g;function p1(n,t){n.seq.push(t),n.map[t.id]=t}function Xv(n,t,e){let i=n.name,r=i.length;for(dp.lastIndex=0;;){let s=dp.exec(i),o=dp.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){p1(e,l===void 0?new pp(a,n,t):new mp(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new gp(a),p1(e,f)),e=f}}}var al=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Xv(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function m1(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var qv=37297,Yv=0;function Zv(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var g1=new ve;function jv(n){ke._getMatrix(g1,ke.workingColorSpace,n);let t=`mat3( ${g1.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(n)){case Jl:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function x1(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Zv(n.getShaderSource(t),a)}else return s}function Jv(n,t){let e=jv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Kv(n,t){let e;switch(t){case Cm:e="Linear";break;case Rm:e="Reinhard";break;case Im:e="Cineon";break;case Pm:e="ACESFilmic";break;case Dm:e="AgX";break;case Um:e="Neutral";break;case Lm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cu=new N;function $v(){ke.getLuminanceCoefficients(cu);let n=cu.x.toFixed(4),t=cu.y.toFixed(4),e=cu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pc).join(`
`)}function t3(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function e3(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Pc(n){return n!==""}function _1(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function y1(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var n3=/^[ \t]*#include +<([\w\d./]+)>/gm;function xp(n){return n.replace(n3,r3)}var i3=new Map;function r3(n,t){let e=Te[t];if(e===void 0){let i=i3.get(t);if(i!==void 0)e=Te[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return xp(e)}var s3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v1(n){return n.replace(s3,o3)}function o3(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function M1(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function a3(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===kd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===gf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Jr&&(t="SHADOWMAP_TYPE_VSM"),t}function l3(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Uo:case No:t="ENVMAP_TYPE_CUBE";break;case wc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function c3(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===No&&(t="ENVMAP_MODE_REFRACTION"),t}function h3(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Hd:t="ENVMAP_BLENDING_MULTIPLY";break;case Em:t="ENVMAP_BLENDING_MIX";break;case Am:t="ENVMAP_BLENDING_ADD";break}return t}function f3(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function u3(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=a3(e),l=l3(e),h=c3(e),f=h3(e),d=f3(e),u=Qv(e),g=t3(s),x=r.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pc).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pc).join(`
`),p.length>0&&(p+=`
`)):(m=[M1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pc).join(`
`),p=[M1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ms?"#define TONE_MAPPING":"",e.toneMapping!==Ms?Te.tonemapping_pars_fragment:"",e.toneMapping!==Ms?Kv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,Jv("linearToOutputTexel",e.outputColorSpace),$v(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pc).join(`
`)),o=xp(o),o=_1(o,e),o=y1(o,e),a=xp(a),a=_1(a,e),a=y1(a,e),o=v1(o),a=v1(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===tp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=_+m+o,y=_+p+a,R=m1(r,r.VERTEX_SHADER,M),C=m1(r,r.FRAGMENT_SHADER,y);r.attachShader(x,R),r.attachShader(x,C),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function E(U){if(n.debug.checkShaderErrors){let Z=r.getProgramInfoLog(x)||"",et=r.getShaderInfoLog(R)||"",st=r.getShaderInfoLog(C)||"",ht=Z.trim(),ot=et.trim(),mt=st.trim(),J=!0,wt=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,R,C);else{let ft=x1(r,R,"vertex"),gt=x1(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+ht+`
`+ft+`
`+gt)}else ht!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ht):(ot===""||mt==="")&&(wt=!1);wt&&(U.diagnostics={runnable:J,programLog:ht,vertexShader:{log:ot,prefix:m},fragmentShader:{log:mt,prefix:p}})}r.deleteShader(R),r.deleteShader(C),P=new al(r,x),S=e3(r,x)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,qv)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=C,this}var d3=0,_p=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new yp(t),e.set(t,i)),i}},yp=class{constructor(t){this.id=d3++,this.code=t,this.usedTimes=0}};function p3(n,t,e,i,r,s,o){let a=new za,c=new _p,l=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,u=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,U,Z,et){let st=Z.fog,ht=et.geometry,ot=S.isMeshStandardMaterial?Z.environment:null,mt=(S.isMeshStandardMaterial?e:t).get(S.envMap||ot),J=mt&&mt.mapping===wc?mt.image.height:null,wt=g[S.type];S.precision!==null&&(u=r.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let ft=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,gt=ft!==void 0?ft.length:0,yt=0;ht.morphAttributes.position!==void 0&&(yt=1),ht.morphAttributes.normal!==void 0&&(yt=2),ht.morphAttributes.color!==void 0&&(yt=3);let St,At,Kt,ut;if(wt){let Ne=Kr[wt];St=Ne.vertexShader,At=Ne.fragmentShader}else St=S.vertexShader,At=S.fragmentShader,c.update(S),Kt=c.getVertexShaderID(S),ut=c.getFragmentShaderID(S);let Mt=n.getRenderTarget(),Lt=n.state.buffers.depth.getReversed(),Gt=et.isInstancedMesh===!0,Ut=et.isBatchedMesh===!0,Qt=!!S.map,ie=!!S.matcap,B=!!mt,bt=!!S.aoMap,dt=!!S.lightMap,I=!!S.bumpMap,F=!!S.normalMap,G=!!S.displacementMap,j=!!S.emissiveMap,nt=!!S.metalnessMap,Pt=!!S.roughnessMap,Bt=S.anisotropy>0,w=S.clearcoat>0,v=S.dispersion>0,k=S.iridescence>0,z=S.sheen>0,$=S.transmission>0,tt=Bt&&!!S.anisotropyMap,L=w&&!!S.clearcoatMap,W=w&&!!S.clearcoatNormalMap,K=w&&!!S.clearcoatRoughnessMap,X=k&&!!S.iridescenceMap,D=k&&!!S.iridescenceThicknessMap,V=z&&!!S.sheenColorMap,rt=z&&!!S.sheenRoughnessMap,xt=!!S.specularMap,_t=!!S.specularColorMap,zt=!!S.specularIntensityMap,O=$&&!!S.transmissionMap,vt=$&&!!S.thicknessMap,Y=!!S.gradientMap,Tt=!!S.alphaMap,Et=S.alphaTest>0,pt=!!S.alphaHash,Nt=!!S.extensions,kt=Ms;S.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(kt=n.toneMapping);let le={shaderID:wt,shaderType:S.type,shaderName:S.name,vertexShader:St,fragmentShader:At,defines:S.defines,customVertexShaderID:Kt,customFragmentShaderID:ut,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:Ut,batchingColor:Ut&&et._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&et.instanceColor!==null,instancingMorph:Gt&&et.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Mt===null?n.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:wo,alphaToCoverage:!!S.alphaToCoverage,map:Qt,matcap:ie,envMap:B,envMapMode:B&&mt.mapping,envMapCubeUVHeight:J,aoMap:bt,lightMap:dt,bumpMap:I,normalMap:F,displacementMap:d&&G,emissiveMap:j,normalMapObjectSpace:F&&S.normalMapType===Om,normalMapTangentSpace:F&&S.normalMapType===$d,metalnessMap:nt,roughnessMap:Pt,anisotropy:Bt,anisotropyMap:tt,clearcoat:w,clearcoatMap:L,clearcoatNormalMap:W,clearcoatRoughnessMap:K,dispersion:v,iridescence:k,iridescenceMap:X,iridescenceThicknessMap:D,sheen:z,sheenColorMap:V,sheenRoughnessMap:rt,specularMap:xt,specularColorMap:_t,specularIntensityMap:zt,transmission:$,transmissionMap:O,thicknessMap:vt,gradientMap:Y,opaque:S.transparent===!1&&S.blending===bo&&S.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Et,alphaHash:pt,combine:S.combine,mapUv:Qt&&x(S.map.channel),aoMapUv:bt&&x(S.aoMap.channel),lightMapUv:dt&&x(S.lightMap.channel),bumpMapUv:I&&x(S.bumpMap.channel),normalMapUv:F&&x(S.normalMap.channel),displacementMapUv:G&&x(S.displacementMap.channel),emissiveMapUv:j&&x(S.emissiveMap.channel),metalnessMapUv:nt&&x(S.metalnessMap.channel),roughnessMapUv:Pt&&x(S.roughnessMap.channel),anisotropyMapUv:tt&&x(S.anisotropyMap.channel),clearcoatMapUv:L&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:W&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:X&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:D&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:V&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:rt&&x(S.sheenRoughnessMap.channel),specularMapUv:xt&&x(S.specularMap.channel),specularColorMapUv:_t&&x(S.specularColorMap.channel),specularIntensityMapUv:zt&&x(S.specularIntensityMap.channel),transmissionMapUv:O&&x(S.transmissionMap.channel),thicknessMapUv:vt&&x(S.thicknessMap.channel),alphaMapUv:Tt&&x(S.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&(F||Bt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!ht.attributes.uv&&(Qt||Tt),fog:!!st,useFog:S.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Lt,skinning:et.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:yt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:kt,decodeVideoTexture:Qt&&S.map.isVideoTexture===!0&&ke.getTransfer(S.map.colorSpace)===Ze,decodeVideoTextureEmissive:j&&S.emissiveMap.isVideoTexture===!0&&ke.getTransfer(S.emissiveMap.colorSpace)===Ze,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===hi,flipSided:S.side===Kn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Nt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&S.extensions.multiDraw===!0||Ut)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let U in S.defines)b.push(U),b.push(S.defines[U]);return S.isRawShaderMaterial===!1&&(_(b,S),M(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function _(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function M(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let b=g[S.type],U;if(b){let Z=Kr[b];U=jm.clone(Z.uniforms)}else U=S.uniforms;return U}function R(S,b){let U;for(let Z=0,et=h.length;Z<et;Z++){let st=h[Z];if(st.cacheKey===b){U=st,++U.usedTimes;break}}return U===void 0&&(U=new u3(n,b,S,s),h.push(U)),U}function C(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function E(S){c.remove(S)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:C,releaseShaderCache:E,programs:h,dispose:P}}function m3(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function g3(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function S1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function b1(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(f,d,u,g,x,m){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function a(f,d,u,g,x,m){let p=o(f,d,u,g,x,m);u.transmission>0?i.push(p):u.transparent===!0?r.push(p):e.push(p)}function c(f,d,u,g,x,m){let p=o(f,d,u,g,x,m);u.transmission>0?i.unshift(p):u.transparent===!0?r.unshift(p):e.unshift(p)}function l(f,d){e.length>1&&e.sort(f||g3),i.length>1&&i.sort(d||S1),r.length>1&&r.sort(d||S1)}function h(){for(let f=t,d=n.length;f<d;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function x3(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new b1,n.set(i,[o])):r>=s.length?(o=new b1,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function _3(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new xe};break;case"SpotLight":e={position:new N,direction:new N,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":e={color:new xe,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function y3(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var v3=0;function M3(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function S3(n){let t=new _3,e=y3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);let r=new N,s=new Le,o=new Le;function a(l){let h=0,f=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,_=0,M=0,y=0,R=0,C=0,E=0;l.sort(M3);for(let S=0,b=l.length;S<b;S++){let U=l[S],Z=U.color,et=U.intensity,st=U.distance,ht=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=Z.r*et,f+=Z.g*et,d+=Z.b*et;else if(U.isLightProbe){for(let ot=0;ot<9;ot++)i.probe[ot].addScaledVector(U.sh.coefficients[ot],et);E++}else if(U.isDirectionalLight){let ot=t.get(U);if(ot.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let mt=U.shadow,J=e.get(U);J.shadowIntensity=mt.intensity,J.shadowBias=mt.bias,J.shadowNormalBias=mt.normalBias,J.shadowRadius=mt.radius,J.shadowMapSize=mt.mapSize,i.directionalShadow[u]=J,i.directionalShadowMap[u]=ht,i.directionalShadowMatrix[u]=U.shadow.matrix,_++}i.directional[u]=ot,u++}else if(U.isSpotLight){let ot=t.get(U);ot.position.setFromMatrixPosition(U.matrixWorld),ot.color.copy(Z).multiplyScalar(et),ot.distance=st,ot.coneCos=Math.cos(U.angle),ot.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ot.decay=U.decay,i.spot[x]=ot;let mt=U.shadow;if(U.map&&(i.spotLightMap[R]=U.map,R++,mt.updateMatrices(U),U.castShadow&&C++),i.spotLightMatrix[x]=mt.matrix,U.castShadow){let J=e.get(U);J.shadowIntensity=mt.intensity,J.shadowBias=mt.bias,J.shadowNormalBias=mt.normalBias,J.shadowRadius=mt.radius,J.shadowMapSize=mt.mapSize,i.spotShadow[x]=J,i.spotShadowMap[x]=ht,y++}x++}else if(U.isRectAreaLight){let ot=t.get(U);ot.color.copy(Z).multiplyScalar(et),ot.halfWidth.set(U.width*.5,0,0),ot.halfHeight.set(0,U.height*.5,0),i.rectArea[m]=ot,m++}else if(U.isPointLight){let ot=t.get(U);if(ot.color.copy(U.color).multiplyScalar(U.intensity),ot.distance=U.distance,ot.decay=U.decay,U.castShadow){let mt=U.shadow,J=e.get(U);J.shadowIntensity=mt.intensity,J.shadowBias=mt.bias,J.shadowNormalBias=mt.normalBias,J.shadowRadius=mt.radius,J.shadowMapSize=mt.mapSize,J.shadowCameraNear=mt.camera.near,J.shadowCameraFar=mt.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=ht,i.pointShadowMatrix[g]=U.shadow.matrix,M++}i.point[g]=ot,g++}else if(U.isHemisphereLight){let ot=t.get(U);ot.skyColor.copy(U.color).multiplyScalar(et),ot.groundColor.copy(U.groundColor).multiplyScalar(et),i.hemi[p]=ot,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Wt.LTC_FLOAT_1,i.rectAreaLTC2=Wt.LTC_FLOAT_2):(i.rectAreaLTC1=Wt.LTC_HALF_1,i.rectAreaLTC2=Wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==u||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==_||P.numPointShadows!==M||P.numSpotShadows!==y||P.numSpotMaps!==R||P.numLightProbes!==E)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+R-C,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=E,P.directionalLength=u,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=_,P.numPointShadows=M,P.numSpotShadows=y,P.numSpotMaps=R,P.numLightProbes=E,i.version=v3++)}function c(l,h){let f=0,d=0,u=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let M=l[p];if(M.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),f++}else if(M.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(M.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function T1(n){let t=new S3(n),e=[],i=[];function r(h){l.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function b3(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new T1(n),t.set(r,[a])):s>=o.length?(a=new T1(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var T3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w3=`uniform sampler2D shadow_pass;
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
}`;function E3(n,t,e){let i=new Ha,r=new It,s=new It,o=new Ye,a=new nf({depthPacking:Bm}),c=new rf,l={},h=e.maxTextureSize,f={[Ar]:Kn,[Kn]:Ar,[hi]:hi},d=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:T3,fragmentShader:w3}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new He;g.setAttribute("position",new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new zn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kd;let p=this.type;this.render=function(C,E,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let S=n.getRenderTarget(),b=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),Z=n.state;Z.setBlending(vs),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let et=p!==Jr&&this.type===Jr,st=p===Jr&&this.type!==Jr;for(let ht=0,ot=C.length;ht<ot;ht++){let mt=C[ht],J=mt.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",mt,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;r.copy(J.mapSize);let wt=J.getFrameExtents();if(r.multiply(wt),s.copy(J.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/wt.x),r.x=s.x*wt.x,J.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/wt.y),r.y=s.y*wt.y,J.mapSize.y=s.y)),J.map===null||et===!0||st===!0){let gt=this.type!==Jr?{minFilter:Li,magFilter:Li}:{};J.map!==null&&J.map.dispose(),J.map=new or(r.x,r.y,gt),J.map.texture.name=mt.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();let ft=J.getViewportCount();for(let gt=0;gt<ft;gt++){let yt=J.getViewport(gt);o.set(s.x*yt.x,s.y*yt.y,s.x*yt.z,s.y*yt.w),Z.viewport(o),J.updateMatrices(mt,gt),i=J.getFrustum(),y(E,P,J.camera,mt,this.type)}J.isPointLightShadow!==!0&&this.type===Jr&&_(J,P),J.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,b,U)};function _(C,E){let P=t.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,u.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new or(r.x,r.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(E,null,P,d,x,null),u.uniforms.shadow_pass.value=C.mapPass.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(E,null,P,u,x,null)}function M(C,E,P,S){let b=null,U=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(U!==void 0)b=U;else if(b=P.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let Z=b.uuid,et=E.uuid,st=l[Z];st===void 0&&(st={},l[Z]=st);let ht=st[et];ht===void 0&&(ht=b.clone(),st[et]=ht,E.addEventListener("dispose",R)),b=ht}if(b.visible=E.visible,b.wireframe=E.wireframe,S===Jr?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:f[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let Z=n.properties.get(b);Z.light=P}return b}function y(C,E,P,S,b){if(C.visible===!1)return;if(C.layers.test(E.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===Jr)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);let et=t.update(C),st=C.material;if(Array.isArray(st)){let ht=et.groups;for(let ot=0,mt=ht.length;ot<mt;ot++){let J=ht[ot],wt=st[J.materialIndex];if(wt&&wt.visible){let ft=M(C,wt,S,b);C.onBeforeShadow(n,C,E,P,et,ft,J),n.renderBufferDirect(P,null,et,ft,C,J),C.onAfterShadow(n,C,E,P,et,ft,J)}}}else if(st.visible){let ht=M(C,st,S,b);C.onBeforeShadow(n,C,E,P,et,ht,null),n.renderBufferDirect(P,null,et,ht,C,null),C.onAfterShadow(n,C,E,P,et,ht,null)}}let Z=C.children;for(let et=0,st=Z.length;et<st;et++)y(Z[et],E,P,S,b)}function R(C){C.target.removeEventListener("dispose",R);for(let P in l){let S=l[P],b=C.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var A3={[xf]:_f,[yf]:Sf,[vf]:bf,[To]:Mf,[_f]:xf,[Sf]:yf,[bf]:vf,[Mf]:To};function C3(n,t){function e(){let O=!1,vt=new Ye,Y=null,Tt=new Ye(0,0,0,0);return{setMask:function(Et){Y!==Et&&!O&&(n.colorMask(Et,Et,Et,Et),Y=Et)},setLocked:function(Et){O=Et},setClear:function(Et,pt,Nt,kt,le){le===!0&&(Et*=kt,pt*=kt,Nt*=kt),vt.set(Et,pt,Nt,kt),Tt.equals(vt)===!1&&(n.clearColor(Et,pt,Nt,kt),Tt.copy(vt))},reset:function(){O=!1,Y=null,Tt.set(-1,0,0,0)}}}function i(){let O=!1,vt=!1,Y=null,Tt=null,Et=null;return{setReversed:function(pt){if(vt!==pt){let Nt=t.get("EXT_clip_control");pt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),vt=pt;let kt=Et;Et=null,this.setClear(kt)}},getReversed:function(){return vt},setTest:function(pt){pt?Mt(n.DEPTH_TEST):Lt(n.DEPTH_TEST)},setMask:function(pt){Y!==pt&&!O&&(n.depthMask(pt),Y=pt)},setFunc:function(pt){if(vt&&(pt=A3[pt]),Tt!==pt){switch(pt){case xf:n.depthFunc(n.NEVER);break;case _f:n.depthFunc(n.ALWAYS);break;case yf:n.depthFunc(n.LESS);break;case To:n.depthFunc(n.LEQUAL);break;case vf:n.depthFunc(n.EQUAL);break;case Mf:n.depthFunc(n.GEQUAL);break;case Sf:n.depthFunc(n.GREATER);break;case bf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Tt=pt}},setLocked:function(pt){O=pt},setClear:function(pt){Et!==pt&&(vt&&(pt=1-pt),n.clearDepth(pt),Et=pt)},reset:function(){O=!1,Y=null,Tt=null,Et=null,vt=!1}}}function r(){let O=!1,vt=null,Y=null,Tt=null,Et=null,pt=null,Nt=null,kt=null,le=null;return{setTest:function(Ne){O||(Ne?Mt(n.STENCIL_TEST):Lt(n.STENCIL_TEST))},setMask:function(Ne){vt!==Ne&&!O&&(n.stencilMask(Ne),vt=Ne)},setFunc:function(Ne,Ci,_i){(Y!==Ne||Tt!==Ci||Et!==_i)&&(n.stencilFunc(Ne,Ci,_i),Y=Ne,Tt=Ci,Et=_i)},setOp:function(Ne,Ci,_i){(pt!==Ne||Nt!==Ci||kt!==_i)&&(n.stencilOp(Ne,Ci,_i),pt=Ne,Nt=Ci,kt=_i)},setLocked:function(Ne){O=Ne},setClear:function(Ne){le!==Ne&&(n.clearStencil(Ne),le=Ne)},reset:function(){O=!1,vt=null,Y=null,Tt=null,Et=null,pt=null,Nt=null,kt=null,le=null}}}let s=new e,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,_=null,M=null,y=null,R=null,C=null,E=new xe(0,0,0),P=0,S=!1,b=null,U=null,Z=null,et=null,st=null,ht=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ot=!1,mt=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(mt=parseFloat(/^WebGL (\d)/.exec(J)[1]),ot=mt>=1):J.indexOf("OpenGL ES")!==-1&&(mt=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),ot=mt>=2);let wt=null,ft={},gt=n.getParameter(n.SCISSOR_BOX),yt=n.getParameter(n.VIEWPORT),St=new Ye().fromArray(gt),At=new Ye().fromArray(yt);function Kt(O,vt,Y,Tt){let Et=new Uint8Array(4),pt=n.createTexture();n.bindTexture(O,pt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Nt=0;Nt<Y;Nt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,Tt,0,n.RGBA,n.UNSIGNED_BYTE,Et):n.texImage2D(vt+Nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Et);return pt}let ut={};ut[n.TEXTURE_2D]=Kt(n.TEXTURE_2D,n.TEXTURE_2D,1),ut[n.TEXTURE_CUBE_MAP]=Kt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[n.TEXTURE_2D_ARRAY]=Kt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ut[n.TEXTURE_3D]=Kt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(n.DEPTH_TEST),o.setFunc(To),I(!1),F(zd),Mt(n.CULL_FACE),bt(vs);function Mt(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Lt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Gt(O,vt){return f[O]!==vt?(n.bindFramebuffer(O,vt),f[O]=vt,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=vt),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function Ut(O,vt){let Y=u,Tt=!1;if(O){Y=d.get(vt),Y===void 0&&(Y=[],d.set(vt,Y));let Et=O.textures;if(Y.length!==Et.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,Nt=Et.length;pt<Nt;pt++)Y[pt]=n.COLOR_ATTACHMENT0+pt;Y.length=Et.length,Tt=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,Tt=!0);Tt&&n.drawBuffers(Y)}function Qt(O){return g!==O?(n.useProgram(O),g=O,!0):!1}let ie={[Gs]:n.FUNC_ADD,[cm]:n.FUNC_SUBTRACT,[hm]:n.FUNC_REVERSE_SUBTRACT};ie[fm]=n.MIN,ie[um]=n.MAX;let B={[dm]:n.ZERO,[pm]:n.ONE,[mm]:n.SRC_COLOR,[Oh]:n.SRC_ALPHA,[Mm]:n.SRC_ALPHA_SATURATE,[ym]:n.DST_COLOR,[xm]:n.DST_ALPHA,[gm]:n.ONE_MINUS_SRC_COLOR,[zh]:n.ONE_MINUS_SRC_ALPHA,[vm]:n.ONE_MINUS_DST_COLOR,[_m]:n.ONE_MINUS_DST_ALPHA,[Sm]:n.CONSTANT_COLOR,[bm]:n.ONE_MINUS_CONSTANT_COLOR,[Tm]:n.CONSTANT_ALPHA,[wm]:n.ONE_MINUS_CONSTANT_ALPHA};function bt(O,vt,Y,Tt,Et,pt,Nt,kt,le,Ne){if(O===vs){x===!0&&(Lt(n.BLEND),x=!1);return}if(x===!1&&(Mt(n.BLEND),x=!0),O!==lm){if(O!==m||Ne!==S){if((p!==Gs||y!==Gs)&&(n.blendEquation(n.FUNC_ADD),p=Gs,y=Gs),Ne)switch(O){case bo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pr:n.blendFunc(n.ONE,n.ONE);break;case Vd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case bo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Vd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,M=null,R=null,C=null,E.set(0,0,0),P=0,m=O,S=Ne}return}Et=Et||vt,pt=pt||Y,Nt=Nt||Tt,(vt!==p||Et!==y)&&(n.blendEquationSeparate(ie[vt],ie[Et]),p=vt,y=Et),(Y!==_||Tt!==M||pt!==R||Nt!==C)&&(n.blendFuncSeparate(B[Y],B[Tt],B[pt],B[Nt]),_=Y,M=Tt,R=pt,C=Nt),(kt.equals(E)===!1||le!==P)&&(n.blendColor(kt.r,kt.g,kt.b,le),E.copy(kt),P=le),m=O,S=!1}function dt(O,vt){O.side===hi?Lt(n.CULL_FACE):Mt(n.CULL_FACE);let Y=O.side===Kn;vt&&(Y=!Y),I(Y),O.blending===bo&&O.transparent===!1?bt(vs):bt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let Tt=O.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),j(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):Lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function I(O){b!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),b=O)}function F(O){O!==om?(Mt(n.CULL_FACE),O!==U&&(O===zd?n.cullFace(n.BACK):O===am?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Lt(n.CULL_FACE),U=O}function G(O){O!==Z&&(ot&&n.lineWidth(O),Z=O)}function j(O,vt,Y){O?(Mt(n.POLYGON_OFFSET_FILL),(et!==vt||st!==Y)&&(n.polygonOffset(vt,Y),et=vt,st=Y)):Lt(n.POLYGON_OFFSET_FILL)}function nt(O){O?Mt(n.SCISSOR_TEST):Lt(n.SCISSOR_TEST)}function Pt(O){O===void 0&&(O=n.TEXTURE0+ht-1),wt!==O&&(n.activeTexture(O),wt=O)}function Bt(O,vt,Y){Y===void 0&&(wt===null?Y=n.TEXTURE0+ht-1:Y=wt);let Tt=ft[Y];Tt===void 0&&(Tt={type:void 0,texture:void 0},ft[Y]=Tt),(Tt.type!==O||Tt.texture!==vt)&&(wt!==Y&&(n.activeTexture(Y),wt=Y),n.bindTexture(O,vt||ut[O]),Tt.type=O,Tt.texture=vt)}function w(){let O=ft[wt];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function z(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function L(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function X(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function D(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(O){St.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),St.copy(O))}function rt(O){At.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),At.copy(O))}function xt(O,vt){let Y=l.get(vt);Y===void 0&&(Y=new WeakMap,l.set(vt,Y));let Tt=Y.get(O);Tt===void 0&&(Tt=n.getUniformBlockIndex(vt,O.name),Y.set(O,Tt))}function _t(O,vt){let Tt=l.get(vt).get(O);c.get(vt)!==Tt&&(n.uniformBlockBinding(vt,Tt,O.__bindingPointIndex),c.set(vt,Tt))}function zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},wt=null,ft={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,_=null,M=null,y=null,R=null,C=null,E=new xe(0,0,0),P=0,S=!1,b=null,U=null,Z=null,et=null,st=null,St.set(0,0,n.canvas.width,n.canvas.height),At.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Mt,disable:Lt,bindFramebuffer:Gt,drawBuffers:Ut,useProgram:Qt,setBlending:bt,setMaterial:dt,setFlipSided:I,setCullFace:F,setLineWidth:G,setPolygonOffset:j,setScissorTest:nt,activeTexture:Pt,bindTexture:Bt,unbindTexture:w,compressedTexImage2D:v,compressedTexImage3D:k,texImage2D:X,texImage3D:D,updateUBOMapping:xt,uniformBlockBinding:_t,texStorage2D:W,texStorage3D:K,texSubImage2D:z,texSubImage3D:$,compressedTexSubImage2D:tt,compressedTexSubImage3D:L,scissor:V,viewport:rt,reset:zt}}function R3(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new It,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return u?new OffscreenCanvas(w,v):Fa("canvas")}function x(w,v,k){let z=1,$=Bt(w);if(($.width>k||$.height>k)&&(z=k/Math.max($.width,$.height)),z<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let tt=Math.floor(z*$.width),L=Math.floor(z*$.height);f===void 0&&(f=g(tt,L));let W=v?g(tt,L):f;return W.width=tt,W.height=L,W.getContext("2d").drawImage(w,0,0,tt,L),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+tt+"x"+L+")."),W}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){n.generateMipmap(w)}function _(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(w,v,k,z,$=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let tt=v;if(v===n.RED&&(k===n.FLOAT&&(tt=n.R32F),k===n.HALF_FLOAT&&(tt=n.R16F),k===n.UNSIGNED_BYTE&&(tt=n.R8)),v===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(tt=n.R8UI),k===n.UNSIGNED_SHORT&&(tt=n.R16UI),k===n.UNSIGNED_INT&&(tt=n.R32UI),k===n.BYTE&&(tt=n.R8I),k===n.SHORT&&(tt=n.R16I),k===n.INT&&(tt=n.R32I)),v===n.RG&&(k===n.FLOAT&&(tt=n.RG32F),k===n.HALF_FLOAT&&(tt=n.RG16F),k===n.UNSIGNED_BYTE&&(tt=n.RG8)),v===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(tt=n.RG8UI),k===n.UNSIGNED_SHORT&&(tt=n.RG16UI),k===n.UNSIGNED_INT&&(tt=n.RG32UI),k===n.BYTE&&(tt=n.RG8I),k===n.SHORT&&(tt=n.RG16I),k===n.INT&&(tt=n.RG32I)),v===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),k===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),k===n.UNSIGNED_INT&&(tt=n.RGB32UI),k===n.BYTE&&(tt=n.RGB8I),k===n.SHORT&&(tt=n.RGB16I),k===n.INT&&(tt=n.RGB32I)),v===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),k===n.UNSIGNED_INT&&(tt=n.RGBA32UI),k===n.BYTE&&(tt=n.RGBA8I),k===n.SHORT&&(tt=n.RGBA16I),k===n.INT&&(tt=n.RGBA32I)),v===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),v===n.RGBA){let L=$?Jl:ke.getTransfer(z);k===n.FLOAT&&(tt=n.RGBA32F),k===n.HALF_FLOAT&&(tt=n.RGBA16F),k===n.UNSIGNED_BYTE&&(tt=L===Ze?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(w,v){let k;return w?v===null||v===Ks||v===nl?k=n.DEPTH24_STENCIL8:v===Lr?k=n.DEPTH32F_STENCIL8:v===el&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ks||v===nl?k=n.DEPTH_COMPONENT24:v===Lr?k=n.DEPTH_COMPONENT32F:v===el&&(k=n.DEPTH_COMPONENT16),k}function R(w,v){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Li&&w.minFilter!==Cr?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function C(w){let v=w.target;v.removeEventListener("dispose",C),P(v),v.isVideoTexture&&h.delete(v)}function E(w){let v=w.target;v.removeEventListener("dispose",E),b(v)}function P(w){let v=i.get(w);if(v.__webglInit===void 0)return;let k=w.source,z=d.get(k);if(z){let $=z[v.__cacheKey];$.usedTimes--,$.usedTimes===0&&S(w),Object.keys(z).length===0&&d.delete(k)}i.remove(w)}function S(w){let v=i.get(w);n.deleteTexture(v.__webglTexture);let k=w.source,z=d.get(k);delete z[v.__cacheKey],o.memory.textures--}function b(w){let v=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(v.__webglFramebuffer[z]))for(let $=0;$<v.__webglFramebuffer[z].length;$++)n.deleteFramebuffer(v.__webglFramebuffer[z][$]);else n.deleteFramebuffer(v.__webglFramebuffer[z]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[z])}else{if(Array.isArray(v.__webglFramebuffer))for(let z=0;z<v.__webglFramebuffer.length;z++)n.deleteFramebuffer(v.__webglFramebuffer[z]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let z=0;z<v.__webglColorRenderbuffer.length;z++)v.__webglColorRenderbuffer[z]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[z]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let k=w.textures;for(let z=0,$=k.length;z<$;z++){let tt=i.get(k[z]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),o.memory.textures--),i.remove(k[z])}i.remove(w)}let U=0;function Z(){U=0}function et(){let w=U;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),U+=1,w}function st(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ht(w,v){let k=i.get(w);if(w.isVideoTexture&&nt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&k.__version!==w.version){let z=w.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ut(k,w,v);return}}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+v)}function ot(w,v){let k=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){ut(k,w,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+v)}function mt(w,v){let k=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){ut(k,w,v);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+v)}function J(w,v){let k=i.get(w);if(w.version>0&&k.__version!==w.version){Mt(k,w,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+v)}let wt={[Hs]:n.REPEAT,[Vs]:n.CLAMP_TO_EDGE,[kh]:n.MIRRORED_REPEAT},ft={[Li]:n.NEAREST,[Nm]:n.NEAREST_MIPMAP_NEAREST,[Ec]:n.NEAREST_MIPMAP_LINEAR,[Cr]:n.LINEAR,[wf]:n.LINEAR_MIPMAP_NEAREST,[Js]:n.LINEAR_MIPMAP_LINEAR},gt={[zm]:n.NEVER,[Xm]:n.ALWAYS,[km]:n.LESS,[Qd]:n.LEQUAL,[Vm]:n.EQUAL,[Wm]:n.GEQUAL,[Gm]:n.GREATER,[Hm]:n.NOTEQUAL};function yt(w,v){if(v.type===Lr&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Cr||v.magFilter===wf||v.magFilter===Ec||v.magFilter===Js||v.minFilter===Cr||v.minFilter===wf||v.minFilter===Ec||v.minFilter===Js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,wt[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,wt[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,wt[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,ft[v.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,ft[v.minFilter]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,gt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Li||v.minFilter!==Ec&&v.minFilter!==Js||v.type===Lr&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function St(w,v){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",C));let z=v.source,$=d.get(z);$===void 0&&($={},d.set(z,$));let tt=st(v);if(tt!==w.__cacheKey){$[tt]===void 0&&($[tt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),$[tt].usedTimes++;let L=$[w.__cacheKey];L!==void 0&&($[w.__cacheKey].usedTimes--,L.usedTimes===0&&S(v)),w.__cacheKey=tt,w.__webglTexture=$[tt].texture}return k}function At(w,v,k){return Math.floor(Math.floor(w/k)/v)}function Kt(w,v,k,z){let tt=w.updateRanges;if(tt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,k,z,v.data);else{tt.sort((D,V)=>D.start-V.start);let L=0;for(let D=1;D<tt.length;D++){let V=tt[L],rt=tt[D],xt=V.start+V.count,_t=At(rt.start,v.width,4),zt=At(V.start,v.width,4);rt.start<=xt+1&&_t===zt&&At(rt.start+rt.count-1,v.width,4)===_t?V.count=Math.max(V.count,rt.start+rt.count-V.start):(++L,tt[L]=rt)}tt.length=L+1;let W=n.getParameter(n.UNPACK_ROW_LENGTH),K=n.getParameter(n.UNPACK_SKIP_PIXELS),X=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let D=0,V=tt.length;D<V;D++){let rt=tt[D],xt=Math.floor(rt.start/4),_t=Math.ceil(rt.count/4),zt=xt%v.width,O=Math.floor(xt/v.width),vt=_t,Y=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,zt),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),e.texSubImage2D(n.TEXTURE_2D,0,zt,O,vt,Y,k,z,v.data)}w.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,W),n.pixelStorei(n.UNPACK_SKIP_PIXELS,K),n.pixelStorei(n.UNPACK_SKIP_ROWS,X)}}function ut(w,v,k){let z=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(z=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(z=n.TEXTURE_3D);let $=St(w,v),tt=v.source;e.bindTexture(z,w.__webglTexture,n.TEXTURE0+k);let L=i.get(tt);if(tt.version!==L.__version||$===!0){e.activeTexture(n.TEXTURE0+k);let W=ke.getPrimaries(ke.workingColorSpace),K=v.colorSpace===Dr?null:ke.getPrimaries(v.colorSpace),X=v.colorSpace===Dr||W===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let D=x(v.image,!1,r.maxTextureSize);D=Pt(v,D);let V=s.convert(v.format,v.colorSpace),rt=s.convert(v.type),xt=M(v.internalFormat,V,rt,v.colorSpace,v.isVideoTexture);yt(z,v);let _t,zt=v.mipmaps,O=v.isVideoTexture!==!0,vt=L.__version===void 0||$===!0,Y=tt.dataReady,Tt=R(v,D);if(v.isDepthTexture)xt=y(v.format===il,v.type),vt&&(O?e.texStorage2D(n.TEXTURE_2D,1,xt,D.width,D.height):e.texImage2D(n.TEXTURE_2D,0,xt,D.width,D.height,0,V,rt,null));else if(v.isDataTexture)if(zt.length>0){O&&vt&&e.texStorage2D(n.TEXTURE_2D,Tt,xt,zt[0].width,zt[0].height);for(let Et=0,pt=zt.length;Et<pt;Et++)_t=zt[Et],O?Y&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,_t.width,_t.height,V,rt,_t.data):e.texImage2D(n.TEXTURE_2D,Et,xt,_t.width,_t.height,0,V,rt,_t.data);v.generateMipmaps=!1}else O?(vt&&e.texStorage2D(n.TEXTURE_2D,Tt,xt,D.width,D.height),Y&&Kt(v,D,V,rt)):e.texImage2D(n.TEXTURE_2D,0,xt,D.width,D.height,0,V,rt,D.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){O&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,xt,zt[0].width,zt[0].height,D.depth);for(let Et=0,pt=zt.length;Et<pt;Et++)if(_t=zt[Et],v.format!==lr)if(V!==null)if(O){if(Y)if(v.layerUpdates.size>0){let Nt=ap(_t.width,_t.height,v.format,v.type);for(let kt of v.layerUpdates){let le=_t.data.subarray(kt*Nt/_t.data.BYTES_PER_ELEMENT,(kt+1)*Nt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,kt,_t.width,_t.height,1,V,le)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,0,_t.width,_t.height,D.depth,V,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Et,xt,_t.width,_t.height,D.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?Y&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,0,_t.width,_t.height,D.depth,V,rt,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Et,xt,_t.width,_t.height,D.depth,0,V,rt,_t.data)}else{O&&vt&&e.texStorage2D(n.TEXTURE_2D,Tt,xt,zt[0].width,zt[0].height);for(let Et=0,pt=zt.length;Et<pt;Et++)_t=zt[Et],v.format!==lr?V!==null?O?Y&&e.compressedTexSubImage2D(n.TEXTURE_2D,Et,0,0,_t.width,_t.height,V,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,Et,xt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?Y&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,_t.width,_t.height,V,rt,_t.data):e.texImage2D(n.TEXTURE_2D,Et,xt,_t.width,_t.height,0,V,rt,_t.data)}else if(v.isDataArrayTexture)if(O){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,xt,D.width,D.height,D.depth),Y)if(v.layerUpdates.size>0){let Et=ap(D.width,D.height,v.format,v.type);for(let pt of v.layerUpdates){let Nt=D.data.subarray(pt*Et/D.data.BYTES_PER_ELEMENT,(pt+1)*Et/D.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pt,D.width,D.height,1,V,rt,Nt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,V,rt,D.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,xt,D.width,D.height,D.depth,0,V,rt,D.data);else if(v.isData3DTexture)O?(vt&&e.texStorage3D(n.TEXTURE_3D,Tt,xt,D.width,D.height,D.depth),Y&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,V,rt,D.data)):e.texImage3D(n.TEXTURE_3D,0,xt,D.width,D.height,D.depth,0,V,rt,D.data);else if(v.isFramebufferTexture){if(vt)if(O)e.texStorage2D(n.TEXTURE_2D,Tt,xt,D.width,D.height);else{let Et=D.width,pt=D.height;for(let Nt=0;Nt<Tt;Nt++)e.texImage2D(n.TEXTURE_2D,Nt,xt,Et,pt,0,V,rt,null),Et>>=1,pt>>=1}}else if(zt.length>0){if(O&&vt){let Et=Bt(zt[0]);e.texStorage2D(n.TEXTURE_2D,Tt,xt,Et.width,Et.height)}for(let Et=0,pt=zt.length;Et<pt;Et++)_t=zt[Et],O?Y&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,V,rt,_t):e.texImage2D(n.TEXTURE_2D,Et,xt,V,rt,_t);v.generateMipmaps=!1}else if(O){if(vt){let Et=Bt(D);e.texStorage2D(n.TEXTURE_2D,Tt,xt,Et.width,Et.height)}Y&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,V,rt,D)}else e.texImage2D(n.TEXTURE_2D,0,xt,V,rt,D);m(v)&&p(z),L.__version=tt.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Mt(w,v,k){if(v.image.length!==6)return;let z=St(w,v),$=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+k);let tt=i.get($);if($.version!==tt.__version||z===!0){e.activeTexture(n.TEXTURE0+k);let L=ke.getPrimaries(ke.workingColorSpace),W=v.colorSpace===Dr?null:ke.getPrimaries(v.colorSpace),K=v.colorSpace===Dr||L===W?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let X=v.isCompressedTexture||v.image[0].isCompressedTexture,D=v.image[0]&&v.image[0].isDataTexture,V=[];for(let pt=0;pt<6;pt++)!X&&!D?V[pt]=x(v.image[pt],!0,r.maxCubemapSize):V[pt]=D?v.image[pt].image:v.image[pt],V[pt]=Pt(v,V[pt]);let rt=V[0],xt=s.convert(v.format,v.colorSpace),_t=s.convert(v.type),zt=M(v.internalFormat,xt,_t,v.colorSpace),O=v.isVideoTexture!==!0,vt=tt.__version===void 0||z===!0,Y=$.dataReady,Tt=R(v,rt);yt(n.TEXTURE_CUBE_MAP,v);let Et;if(X){O&&vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,zt,rt.width,rt.height);for(let pt=0;pt<6;pt++){Et=V[pt].mipmaps;for(let Nt=0;Nt<Et.length;Nt++){let kt=Et[Nt];v.format!==lr?xt!==null?O?Y&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Nt,0,0,kt.width,kt.height,xt,kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Nt,zt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Nt,0,0,kt.width,kt.height,xt,_t,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Nt,zt,kt.width,kt.height,0,xt,_t,kt.data)}}}else{if(Et=v.mipmaps,O&&vt){Et.length>0&&Tt++;let pt=Bt(V[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,zt,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(D){O?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,V[pt].width,V[pt].height,xt,_t,V[pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,zt,V[pt].width,V[pt].height,0,xt,_t,V[pt].data);for(let Nt=0;Nt<Et.length;Nt++){let le=Et[Nt].image[pt].image;O?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Nt+1,0,0,le.width,le.height,xt,_t,le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Nt+1,zt,le.width,le.height,0,xt,_t,le.data)}}else{O?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,xt,_t,V[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,zt,xt,_t,V[pt]);for(let Nt=0;Nt<Et.length;Nt++){let kt=Et[Nt];O?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Nt+1,0,0,xt,_t,kt.image[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Nt+1,zt,xt,_t,kt.image[pt])}}}m(v)&&p(n.TEXTURE_CUBE_MAP),tt.__version=$.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Lt(w,v,k,z,$,tt){let L=s.convert(k.format,k.colorSpace),W=s.convert(k.type),K=M(k.internalFormat,L,W,k.colorSpace),X=i.get(v),D=i.get(k);if(D.__renderTarget=v,!X.__hasExternalTextures){let V=Math.max(1,v.width>>tt),rt=Math.max(1,v.height>>tt);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,tt,K,V,rt,v.depth,0,L,W,null):e.texImage2D($,tt,K,V,rt,0,L,W,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),j(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,z,$,D.__webglTexture,0,G(v)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,z,$,D.__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(w,v,k){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){let z=v.depthTexture,$=z&&z.isDepthTexture?z.type:null,tt=y(v.stencilBuffer,$),L=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=G(v);j(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,W,tt,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,W,tt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,tt,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,L,n.RENDERBUFFER,w)}else{let z=v.textures;for(let $=0;$<z.length;$++){let tt=z[$],L=s.convert(tt.format,tt.colorSpace),W=s.convert(tt.type),K=M(tt.internalFormat,L,W,tt.colorSpace),X=G(v);k&&j(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,X,K,v.width,v.height):j(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,X,K,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,K,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=i.get(v.depthTexture);z.__renderTarget=v,(!z.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),ht(v.depthTexture,0);let $=z.__webglTexture,tt=G(v);if(v.depthTexture.format===Ua)j(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(v.depthTexture.format===il)j(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Qt(w){let v=i.get(w),k=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let z=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),z){let $=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,z.removeEventListener("dispose",$)};z.addEventListener("dispose",$),v.__depthDisposeCallback=$}v.__boundDepthTexture=z}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let z=w.texture.mipmaps;z&&z.length>0?Ut(v.__webglFramebuffer[0],w):Ut(v.__webglFramebuffer,w)}else if(k){v.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[z]),v.__webglDepthbuffer[z]===void 0)v.__webglDepthbuffer[z]=n.createRenderbuffer(),Gt(v.__webglDepthbuffer[z],w,!1);else{let $=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=v.__webglDepthbuffer[z];n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,tt)}}else{let z=w.texture.mipmaps;if(z&&z.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Gt(v.__webglDepthbuffer,w,!1);else{let $=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,tt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(w,v,k){let z=i.get(w);v!==void 0&&Lt(z.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Qt(w)}function B(w){let v=w.texture,k=i.get(w),z=i.get(v);w.addEventListener("dispose",E);let $=w.textures,tt=w.isWebGLCubeRenderTarget===!0,L=$.length>1;if(L||(z.__webglTexture===void 0&&(z.__webglTexture=n.createTexture()),z.__version=v.version,o.memory.textures++),tt){k.__webglFramebuffer=[];for(let W=0;W<6;W++)if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer[W]=[];for(let K=0;K<v.mipmaps.length;K++)k.__webglFramebuffer[W][K]=n.createFramebuffer()}else k.__webglFramebuffer[W]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer=[];for(let W=0;W<v.mipmaps.length;W++)k.__webglFramebuffer[W]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(L)for(let W=0,K=$.length;W<K;W++){let X=i.get($[W]);X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&j(w)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let W=0;W<$.length;W++){let K=$[W];k.__webglColorRenderbuffer[W]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[W]);let X=s.convert(K.format,K.colorSpace),D=s.convert(K.type),V=M(K.internalFormat,X,D,K.colorSpace,w.isXRRenderTarget===!0),rt=G(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,V,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,k.__webglColorRenderbuffer[W])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Gt(k.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture),yt(n.TEXTURE_CUBE_MAP,v);for(let W=0;W<6;W++)if(v.mipmaps&&v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)Lt(k.__webglFramebuffer[W][K],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,K);else Lt(k.__webglFramebuffer[W],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);m(v)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(L){for(let W=0,K=$.length;W<K;W++){let X=$[W],D=i.get(X),V=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(V=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(V,D.__webglTexture),yt(V,X),Lt(k.__webglFramebuffer,w,X,n.COLOR_ATTACHMENT0+W,V,0),m(X)&&p(V)}e.unbindTexture()}else{let W=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(W=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(W,z.__webglTexture),yt(W,v),v.mipmaps&&v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)Lt(k.__webglFramebuffer[K],w,v,n.COLOR_ATTACHMENT0,W,K);else Lt(k.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,W,0);m(v)&&p(W),e.unbindTexture()}w.depthBuffer&&Qt(w)}function bt(w){let v=w.textures;for(let k=0,z=v.length;k<z;k++){let $=v[k];if(m($)){let tt=_(w),L=i.get($).__webglTexture;e.bindTexture(tt,L),p(tt),e.unbindTexture()}}}let dt=[],I=[];function F(w){if(w.samples>0){if(j(w)===!1){let v=w.textures,k=w.width,z=w.height,$=n.COLOR_BUFFER_BIT,tt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,L=i.get(w),W=v.length>1;if(W)for(let X=0;X<v.length;X++)e.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,L.__webglMultisampledFramebuffer);let K=w.texture.mipmaps;K&&K.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,L.__webglFramebuffer);for(let X=0;X<v.length;X++){if(w.resolveDepthBuffer&&(w.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),W){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,L.__webglColorRenderbuffer[X]);let D=i.get(v[X]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,k,z,0,0,k,z,$,n.NEAREST),c===!0&&(dt.length=0,I.length=0,dt.push(n.COLOR_ATTACHMENT0+X),w.depthBuffer&&w.resolveDepthBuffer===!1&&(dt.push(tt),I.push(tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),W)for(let X=0;X<v.length;X++){e.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,L.__webglColorRenderbuffer[X]);let D=i.get(v[X]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.TEXTURE_2D,D,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,L.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function G(w){return Math.min(r.maxSamples,w.samples)}function j(w){let v=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function nt(w){let v=o.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function Pt(w,v){let k=w.colorSpace,z=w.format,$=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==wo&&k!==Dr&&(ke.getTransfer(k)===Ze?(z!==lr||$!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),v}function Bt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=et,this.resetTextureUnits=Z,this.setTexture2D=ht,this.setTexture2DArray=ot,this.setTexture3D=mt,this.setTextureCube=J,this.rebindTextures=ie,this.setupRenderTarget=B,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=F,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=j}function I3(n,t){function e(i,r=Dr){let s,o=ke.getTransfer(r);if(i===qi)return n.UNSIGNED_BYTE;if(i===Af)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xd)return n.BYTE;if(i===qd)return n.SHORT;if(i===el)return n.UNSIGNED_SHORT;if(i===Ef)return n.INT;if(i===Ks)return n.UNSIGNED_INT;if(i===Lr)return n.FLOAT;if(i===$s)return n.HALF_FLOAT;if(i===jd)return n.ALPHA;if(i===Jd)return n.RGB;if(i===lr)return n.RGBA;if(i===Ua)return n.DEPTH_COMPONENT;if(i===il)return n.DEPTH_STENCIL;if(i===Rf)return n.RED;if(i===If)return n.RED_INTEGER;if(i===Kd)return n.RG;if(i===Pf)return n.RG_INTEGER;if(i===Lf)return n.RGBA_INTEGER;if(i===Ac||i===Cc||i===Rc||i===Ic)if(o===Ze)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ac)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ac)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ic)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Df||i===Uf||i===Nf||i===Ff)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Df)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ff)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bf||i===Of||i===zf)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Bf||i===Of)return o===Ze?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===zf)return o===Ze?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===kf||i===Vf||i===Gf||i===Hf||i===Wf||i===Xf||i===qf||i===Yf||i===Zf||i===jf||i===Jf||i===Kf||i===$f||i===Qf)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===kf)return o===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vf)return o===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gf)return o===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hf)return o===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wf)return o===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xf)return o===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qf)return o===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yf)return o===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zf)return o===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jf)return o===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jf)return o===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kf)return o===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$f)return o===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qf)return o===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tu||i===eu||i===nu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===tu)return o===Ze?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===iu||i===ru||i===su||i===ou)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===iu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ru)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===su)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ou)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===nl?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var P3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L3=`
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

}`,vp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new oc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Zn({vertexShader:P3,fragmentShader:L3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zn(new dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mp=class extends _s{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new vp,p={},_=e.getContextAttributes(),M=null,y=null,R=[],C=[],E=new It,P=null,S=new Jn;S.viewport=new Ye;let b=new Jn;b.viewport=new Ye;let U=[S,b],Z=new mf,et=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let Mt=R[ut];return Mt===void 0&&(Mt=new ka,R[ut]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(ut){let Mt=R[ut];return Mt===void 0&&(Mt=new ka,R[ut]=Mt),Mt.getGripSpace()},this.getHand=function(ut){let Mt=R[ut];return Mt===void 0&&(Mt=new ka,R[ut]=Mt),Mt.getHandSpace()};function ht(ut){let Mt=C.indexOf(ut.inputSource);if(Mt===-1)return;let Lt=R[Mt];Lt!==void 0&&(Lt.update(ut.inputSource,ut.frame,l||o),Lt.dispatchEvent({type:ut.type,data:ut.inputSource}))}function ot(){r.removeEventListener("select",ht),r.removeEventListener("selectstart",ht),r.removeEventListener("selectend",ht),r.removeEventListener("squeeze",ht),r.removeEventListener("squeezestart",ht),r.removeEventListener("squeezeend",ht),r.removeEventListener("end",ot),r.removeEventListener("inputsourceschange",mt);for(let ut=0;ut<R.length;ut++){let Mt=C[ut];Mt!==null&&(C[ut]=null,R[ut].disconnect(Mt))}et=null,st=null,m.reset();for(let ut in p)delete p[ut];t.setRenderTarget(M),u=null,d=null,f=null,r=null,y=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){s=ut,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){a=ut,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ut){l=ut},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ut){if(r=ut,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",ht),r.addEventListener("selectstart",ht),r.addEventListener("selectend",ht),r.addEventListener("squeeze",ht),r.addEventListener("squeezestart",ht),r.addEventListener("squeezeend",ht),r.addEventListener("end",ot),r.addEventListener("inputsourceschange",mt),_.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Gt=null,Ut=null;_.depth&&(Ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=_.stencil?il:Ua,Gt=_.stencil?nl:Ks);let Qt={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Qt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new or(d.textureWidth,d.textureHeight,{format:lr,type:qi,depthTexture:new Io(d.textureWidth,d.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Lt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,e,Lt),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new or(u.framebufferWidth,u.framebufferHeight,{format:lr,type:qi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Kt.setContext(r),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function mt(ut){for(let Mt=0;Mt<ut.removed.length;Mt++){let Lt=ut.removed[Mt],Gt=C.indexOf(Lt);Gt>=0&&(C[Gt]=null,R[Gt].disconnect(Lt))}for(let Mt=0;Mt<ut.added.length;Mt++){let Lt=ut.added[Mt],Gt=C.indexOf(Lt);if(Gt===-1){for(let Qt=0;Qt<R.length;Qt++)if(Qt>=C.length){C.push(Lt),Gt=Qt;break}else if(C[Qt]===null){C[Qt]=Lt,Gt=Qt;break}if(Gt===-1)break}let Ut=R[Gt];Ut&&Ut.connect(Lt)}}let J=new N,wt=new N;function ft(ut,Mt,Lt){J.setFromMatrixPosition(Mt.matrixWorld),wt.setFromMatrixPosition(Lt.matrixWorld);let Gt=J.distanceTo(wt),Ut=Mt.projectionMatrix.elements,Qt=Lt.projectionMatrix.elements,ie=Ut[14]/(Ut[10]-1),B=Ut[14]/(Ut[10]+1),bt=(Ut[9]+1)/Ut[5],dt=(Ut[9]-1)/Ut[5],I=(Ut[8]-1)/Ut[0],F=(Qt[8]+1)/Qt[0],G=ie*I,j=ie*F,nt=Gt/(-I+F),Pt=nt*-I;if(Mt.matrixWorld.decompose(ut.position,ut.quaternion,ut.scale),ut.translateX(Pt),ut.translateZ(nt),ut.matrixWorld.compose(ut.position,ut.quaternion,ut.scale),ut.matrixWorldInverse.copy(ut.matrixWorld).invert(),Ut[10]===-1)ut.projectionMatrix.copy(Mt.projectionMatrix),ut.projectionMatrixInverse.copy(Mt.projectionMatrixInverse);else{let Bt=ie+nt,w=B+nt,v=G-Pt,k=j+(Gt-Pt),z=bt*B/w*Bt,$=dt*B/w*Bt;ut.projectionMatrix.makePerspective(v,k,z,$,Bt,w),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert()}}function gt(ut,Mt){Mt===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(Mt.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(r===null)return;let Mt=ut.near,Lt=ut.far;m.texture!==null&&(m.depthNear>0&&(Mt=m.depthNear),m.depthFar>0&&(Lt=m.depthFar)),Z.near=b.near=S.near=Mt,Z.far=b.far=S.far=Lt,(et!==Z.near||st!==Z.far)&&(r.updateRenderState({depthNear:Z.near,depthFar:Z.far}),et=Z.near,st=Z.far),Z.layers.mask=ut.layers.mask|6,S.layers.mask=Z.layers.mask&3,b.layers.mask=Z.layers.mask&5;let Gt=ut.parent,Ut=Z.cameras;gt(Z,Gt);for(let Qt=0;Qt<Ut.length;Qt++)gt(Ut[Qt],Gt);Ut.length===2?ft(Z,S,b):Z.projectionMatrix.copy(S.projectionMatrix),yt(ut,Z,Gt)};function yt(ut,Mt,Lt){Lt===null?ut.matrix.copy(Mt.matrixWorld):(ut.matrix.copy(Lt.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(Mt.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(Mt.projectionMatrix),ut.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=Na*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(ut){c=ut,d!==null&&(d.fixedFoveation=ut),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ut)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Z)},this.getCameraTexture=function(ut){return p[ut]};let St=null;function At(ut,Mt){if(h=Mt.getViewerPose(l||o),g=Mt,h!==null){let Lt=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let Gt=!1;Lt.length!==Z.cameras.length&&(Z.cameras.length=0,Gt=!0);for(let B=0;B<Lt.length;B++){let bt=Lt[B],dt=null;if(u!==null)dt=u.getViewport(bt);else{let F=f.getViewSubImage(d,bt);dt=F.viewport,B===0&&(t.setRenderTargetTextures(y,F.colorTexture,F.depthStencilTexture),t.setRenderTarget(y))}let I=U[B];I===void 0&&(I=new Jn,I.layers.enable(B),I.viewport=new Ye,U[B]=I),I.matrix.fromArray(bt.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(bt.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(dt.x,dt.y,dt.width,dt.height),B===0&&(Z.matrix.copy(I.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Gt===!0&&Z.cameras.push(I)}let Ut=r.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let B=f.getDepthInformation(Lt[0]);B&&B.isValid&&B.texture&&m.init(B,r.renderState)}if(Ut&&Ut.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let B=0;B<Lt.length;B++){let bt=Lt[B].camera;if(bt){let dt=p[bt];dt||(dt=new oc,p[bt]=dt);let I=f.getCameraImage(bt);dt.sourceTexture=I}}}}for(let Lt=0;Lt<R.length;Lt++){let Gt=C[Lt],Ut=R[Lt];Gt!==null&&Ut!==void 0&&Ut.update(Gt,Mt,l||o)}St&&St(ut,Mt),Mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Mt}),g=null}let Kt=new w1;Kt.setAnimationLoop(At),this.setAnimationLoop=function(ut){St=ut},this.dispose=function(){}}},Oo=new Yn,D3=new Le;function U3(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ip(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Kn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Kn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,Oo.copy(y),Oo.x*=-1,Oo.y*=-1,Oo.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Oo.y*=-1,Oo.z*=-1),m.envMapRotation.value.setFromMatrix4(D3.makeRotationFromEuler(Oo)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function N3(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,M){let y=M.program;i.uniformBlockBinding(_,y)}function l(_,M){let y=r[_.id];y===void 0&&(g(_),y=h(_),r[_.id]=y,_.addEventListener("dispose",m));let R=M.program;i.updateUBOMapping(_,R);let C=t.render.frame;s[_.id]!==C&&(d(_),s[_.id]=C)}function h(_){let M=f();_.__bindingPointIndex=M;let y=n.createBuffer(),R=_.__size,C=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,R,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let M=r[_.id],y=_.uniforms,R=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let C=0,E=y.length;C<E;C++){let P=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,b=P.length;S<b;S++){let U=P[S];if(u(U,C,S,R)===!0){let Z=U.__offset,et=Array.isArray(U.value)?U.value:[U.value],st=0;for(let ht=0;ht<et.length;ht++){let ot=et[ht],mt=x(ot);typeof ot=="number"||typeof ot=="boolean"?(U.__data[0]=ot,n.bufferSubData(n.UNIFORM_BUFFER,Z+st,U.__data)):ot.isMatrix3?(U.__data[0]=ot.elements[0],U.__data[1]=ot.elements[1],U.__data[2]=ot.elements[2],U.__data[3]=0,U.__data[4]=ot.elements[3],U.__data[5]=ot.elements[4],U.__data[6]=ot.elements[5],U.__data[7]=0,U.__data[8]=ot.elements[6],U.__data[9]=ot.elements[7],U.__data[10]=ot.elements[8],U.__data[11]=0):(ot.toArray(U.__data,st),st+=mt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Z,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,M,y,R){let C=_.value,E=M+"_"+y;if(R[E]===void 0)return typeof C=="number"||typeof C=="boolean"?R[E]=C:R[E]=C.clone(),!0;{let P=R[E];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return R[E]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function g(_){let M=_.uniforms,y=0,R=16;for(let E=0,P=M.length;E<P;E++){let S=Array.isArray(M[E])?M[E]:[M[E]];for(let b=0,U=S.length;b<U;b++){let Z=S[b],et=Array.isArray(Z.value)?Z.value:[Z.value];for(let st=0,ht=et.length;st<ht;st++){let ot=et[st],mt=x(ot),J=y%R,wt=J%mt.boundary,ft=J+wt;y+=wt,ft!==0&&R-ft<mt.storage&&(y+=R-ft),Z.__data=new Float32Array(mt.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=y,y+=mt.storage}}}let C=y%R;return C>0&&(y+=R-C),_.__size=y,_.__cache={},this}function x(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){let M=_.target;M.removeEventListener("dispose",m);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(let _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var fu=class{constructor(t={}){let{canvas:e=qm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,R=!1;this._outputColorSpace=rn;let C=0,E=0,P=null,S=-1,b=null,U=new Ye,Z=new Ye,et=null,st=new xe(0),ht=0,ot=e.width,mt=e.height,J=1,wt=null,ft=null,gt=new Ye(0,0,ot,mt),yt=new Ye(0,0,ot,mt),St=!1,At=new Ha,Kt=!1,ut=!1,Mt=new Le,Lt=new N,Gt=new Ye,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function ie(){return P===null?J:1}let B=i;function bt(T,H){return e.getContext(T,H)}try{let T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Y,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),B===null){let H="webgl2";if(B=bt(H,T),B===null)throw bt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let dt,I,F,G,j,nt,Pt,Bt,w,v,k,z,$,tt,L,W,K,X,D,V,rt,xt,_t,zt;function O(){dt=new Qy(B),dt.init(),xt=new I3(B,dt),I=new qy(B,dt,t,xt),F=new C3(B,dt),I.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),G=new nv(B),j=new m3,nt=new R3(B,dt,F,j,I,xt,G),Pt=new Zy(y),Bt=new $y(y),w=new l2(B),_t=new Wy(B,w),v=new tv(B,w,G,_t),k=new rv(B,v,w,G),D=new iv(B,I,nt),W=new Yy(j),z=new p3(y,Pt,Bt,dt,I,_t,W),$=new U3(y,j),tt=new x3,L=new b3(dt),X=new Hy(y,Pt,Bt,F,k,u,c),K=new E3(y,k,I),zt=new N3(B,G,I,F),V=new Xy(B,dt,G),rt=new ev(B,dt,G),G.programs=z.programs,y.capabilities=I,y.extensions=dt,y.properties=j,y.renderLists=tt,y.shadowMap=K,y.state=F,y.info=G}O();let vt=new Mp(y,B);this.xr=vt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=dt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=dt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(T){T!==void 0&&(J=T,this.setSize(ot,mt,!1))},this.getSize=function(T){return T.set(ot,mt)},this.setSize=function(T,H,Q=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ot=T,mt=H,e.width=Math.floor(T*J),e.height=Math.floor(H*J),Q===!0&&(e.style.width=T+"px",e.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(ot*J,mt*J).floor()},this.setDrawingBufferSize=function(T,H,Q){ot=T,mt=H,J=Q,e.width=Math.floor(T*Q),e.height=Math.floor(H*Q),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(U)},this.getViewport=function(T){return T.copy(gt)},this.setViewport=function(T,H,Q,lt){T.isVector4?gt.set(T.x,T.y,T.z,T.w):gt.set(T,H,Q,lt),F.viewport(U.copy(gt).multiplyScalar(J).round())},this.getScissor=function(T){return T.copy(yt)},this.setScissor=function(T,H,Q,lt){T.isVector4?yt.set(T.x,T.y,T.z,T.w):yt.set(T,H,Q,lt),F.scissor(Z.copy(yt).multiplyScalar(J).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(T){F.setScissorTest(St=T)},this.setOpaqueSort=function(T){wt=T},this.setTransparentSort=function(T){ft=T},this.getClearColor=function(T){return T.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,Q=!0){let lt=0;if(T){let q=!1;if(P!==null){let Ct=P.texture.format;q=Ct===Lf||Ct===Pf||Ct===If}if(q){let Ct=P.texture.type,Xt=Ct===qi||Ct===Ks||Ct===el||Ct===nl||Ct===Af||Ct===Cf,qt=X.getClearColor(),Jt=X.getClearAlpha(),ue=qt.r,ge=qt.g,ce=qt.b;Xt?(g[0]=ue,g[1]=ge,g[2]=ce,g[3]=Jt,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=ue,x[1]=ge,x[2]=ce,x[3]=Jt,B.clearBufferiv(B.COLOR,0,x))}else lt|=B.COLOR_BUFFER_BIT}H&&(lt|=B.DEPTH_BUFFER_BIT),Q&&(lt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Y,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),X.dispose(),tt.dispose(),L.dispose(),j.dispose(),Pt.dispose(),Bt.dispose(),k.dispose(),_t.dispose(),zt.dispose(),z.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",_i),vt.removeEventListener("sessionend",ha),Mr.stop()};function Y(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let T=G.autoReset,H=K.enabled,Q=K.autoUpdate,lt=K.needsUpdate,q=K.type;O(),G.autoReset=T,K.enabled=H,K.autoUpdate=Q,K.needsUpdate=lt,K.type=q}function Et(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function pt(T){let H=T.target;H.removeEventListener("dispose",pt),Nt(H)}function Nt(T){kt(T),j.remove(T)}function kt(T){let H=j.get(T).programs;H!==void 0&&(H.forEach(function(Q){z.releaseProgram(Q)}),T.isShaderMaterial&&z.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,Q,lt,q,Ct){H===null&&(H=Ut);let Xt=q.isMesh&&q.matrixWorld.determinant()<0,qt=ze(T,H,Q,lt,q);F.setMaterial(lt,Xt);let Jt=Q.index,ue=1;if(lt.wireframe===!0){if(Jt=v.getWireframeAttribute(Q),Jt===void 0)return;ue=2}let ge=Q.drawRange,ce=Q.attributes.position,Pe=ge.start*ue,$e=(ge.start+ge.count)*ue;Ct!==null&&(Pe=Math.max(Pe,Ct.start*ue),$e=Math.min($e,(Ct.start+Ct.count)*ue)),Jt!==null?(Pe=Math.max(Pe,0),$e=Math.min($e,Jt.count)):ce!=null&&(Pe=Math.max(Pe,0),$e=Math.min($e,ce.count));let wn=$e-Pe;if(wn<0||wn===1/0)return;_t.setup(q,lt,qt,Q,Jt);let cn,tn=V;if(Jt!==null&&(cn=w.get(Jt),tn=rt,tn.setIndex(cn)),q.isMesh)lt.wireframe===!0?(F.setLineWidth(lt.wireframeLinewidth*ie()),tn.setMode(B.LINES)):tn.setMode(B.TRIANGLES);else if(q.isLine){let he=lt.linewidth;he===void 0&&(he=1),F.setLineWidth(he*ie()),q.isLineSegments?tn.setMode(B.LINES):q.isLineLoop?tn.setMode(B.LINE_LOOP):tn.setMode(B.LINE_STRIP)}else q.isPoints?tn.setMode(B.POINTS):q.isSprite&&tn.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ba("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),tn.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))tn.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let he=q._multiDrawStarts,xn=q._multiDrawCounts,Ve=q._multiDrawCount,zi=Jt?w.get(Jt).bytesPerElement:1,fa=j.get(lt).currentProgram.getUniforms();for(let ki=0;ki<Ve;ki++)fa.setValue(B,"_gl_DrawID",ki),tn.render(he[ki]/zi,xn[ki])}else if(q.isInstancedMesh)tn.renderInstances(Pe,wn,q.count);else if(Q.isInstancedBufferGeometry){let he=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,xn=Math.min(Q.instanceCount,he);tn.renderInstances(Pe,wn,xn)}else tn.render(Pe,wn)};function le(T,H,Q){T.transparent===!0&&T.side===hi&&T.forceSinglePass===!1?(T.side=Kn,T.needsUpdate=!0,$t(T,H,Q),T.side=Ar,T.needsUpdate=!0,$t(T,H,Q),T.side=hi):$t(T,H,Q)}this.compile=function(T,H,Q=null){Q===null&&(Q=T),p=L.get(Q),p.init(H),M.push(p),Q.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),T!==Q&&T.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let lt=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Ct=q.material;if(Ct)if(Array.isArray(Ct))for(let Xt=0;Xt<Ct.length;Xt++){let qt=Ct[Xt];le(qt,Q,q),lt.add(qt)}else le(Ct,Q,q),lt.add(Ct)}),p=M.pop(),lt},this.compileAsync=function(T,H,Q=null){let lt=this.compile(T,H,Q);return new Promise(q=>{function Ct(){if(lt.forEach(function(Xt){j.get(Xt).currentProgram.isReady()&&lt.delete(Xt)}),lt.size===0){q(T);return}setTimeout(Ct,10)}dt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Ne=null;function Ci(T){Ne&&Ne(T)}function _i(){Mr.stop()}function ha(){Mr.start()}let Mr=new w1;Mr.setAnimationLoop(Ci),typeof self<"u"&&Mr.setContext(self),this.setAnimationLoop=function(T){Ne=T,vt.setAnimationLoop(T),T===null?Mr.stop():Mr.start()},vt.addEventListener("sessionstart",_i),vt.addEventListener("sessionend",ha),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(H),H=vt.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,H,P),p=L.get(T,M.length),p.init(H),M.push(p),Mt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),At.setFromProjectionMatrix(Mt,Er,H.reversedDepth),ut=this.localClippingEnabled,Kt=W.init(this.clippingPlanes,ut),m=tt.get(T,_.length),m.init(),_.push(m),vt.enabled===!0&&vt.isPresenting===!0){let Ct=y.xr.getDepthSensingMesh();Ct!==null&&Hr(Ct,H,-1/0,y.sortObjects)}Hr(T,H,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(wt,ft),Qt=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Qt&&X.addToRenderList(m,T),this.info.render.frame++,Kt===!0&&W.beginShadows();let Q=p.state.shadowsArray;K.render(Q,T,H),Kt===!0&&W.endShadows(),this.info.autoReset===!0&&this.info.reset();let lt=m.opaque,q=m.transmissive;if(p.setupLights(),H.isArrayCamera){let Ct=H.cameras;if(q.length>0)for(let Xt=0,qt=Ct.length;Xt<qt;Xt++){let Jt=Ct[Xt];ct(lt,q,T,Jt)}Qt&&X.render(T);for(let Xt=0,qt=Ct.length;Xt<qt;Xt++){let Jt=Ct[Xt];mo(m,T,Jt,Jt.viewport)}}else q.length>0&&ct(lt,q,T,H),Qt&&X.render(T),mo(m,T,H);P!==null&&E===0&&(nt.updateMultisampleRenderTarget(P),nt.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(y,T,H),_t.resetDefaultState(),S=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],Kt===!0&&W.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Hr(T,H,Q,lt){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||At.intersectsSprite(T)){lt&&Gt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Mt);let Xt=k.update(T),qt=T.material;qt.visible&&m.push(T,Xt,qt,Q,Gt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||At.intersectsObject(T))){let Xt=k.update(T),qt=T.material;if(lt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Gt.copy(T.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),Gt.copy(Xt.boundingSphere.center)),Gt.applyMatrix4(T.matrixWorld).applyMatrix4(Mt)),Array.isArray(qt)){let Jt=Xt.groups;for(let ue=0,ge=Jt.length;ue<ge;ue++){let ce=Jt[ue],Pe=qt[ce.materialIndex];Pe&&Pe.visible&&m.push(T,Xt,Pe,Q,Gt.z,ce)}}else qt.visible&&m.push(T,Xt,qt,Q,Gt.z,null)}}let Ct=T.children;for(let Xt=0,qt=Ct.length;Xt<qt;Xt++)Hr(Ct[Xt],H,Q,lt)}function mo(T,H,Q,lt){let q=T.opaque,Ct=T.transmissive,Xt=T.transparent;p.setupLightsView(Q),Kt===!0&&W.setGlobalState(y.clippingPlanes,Q),lt&&F.viewport(U.copy(lt)),q.length>0&&Dt(q,H,Q),Ct.length>0&&Dt(Ct,H,Q),Xt.length>0&&Dt(Xt,H,Q),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function ct(T,H,Q,lt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[lt.id]===void 0&&(p.state.transmissionRenderTarget[lt.id]=new or(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?$s:qi,minFilter:Js,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ke.workingColorSpace}));let Ct=p.state.transmissionRenderTarget[lt.id],Xt=lt.viewport||U;Ct.setSize(Xt.z*y.transmissionResolutionScale,Xt.w*y.transmissionResolutionScale);let qt=y.getRenderTarget(),Jt=y.getActiveCubeFace(),ue=y.getActiveMipmapLevel();y.setRenderTarget(Ct),y.getClearColor(st),ht=y.getClearAlpha(),ht<1&&y.setClearColor(16777215,.5),y.clear(),Qt&&X.render(Q);let ge=y.toneMapping;y.toneMapping=Ms;let ce=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),p.setupLightsView(lt),Kt===!0&&W.setGlobalState(y.clippingPlanes,lt),Dt(T,Q,lt),nt.updateMultisampleRenderTarget(Ct),nt.updateRenderTargetMipmap(Ct),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let $e=0,wn=H.length;$e<wn;$e++){let cn=H[$e],tn=cn.object,he=cn.geometry,xn=cn.material,Ve=cn.group;if(xn.side===hi&&tn.layers.test(lt.layers)){let zi=xn.side;xn.side=Kn,xn.needsUpdate=!0,Yt(tn,Q,lt,he,xn,Ve),xn.side=zi,xn.needsUpdate=!0,Pe=!0}}Pe===!0&&(nt.updateMultisampleRenderTarget(Ct),nt.updateRenderTargetMipmap(Ct))}y.setRenderTarget(qt,Jt,ue),y.setClearColor(st,ht),ce!==void 0&&(lt.viewport=ce),y.toneMapping=ge}function Dt(T,H,Q){let lt=H.isScene===!0?H.overrideMaterial:null;for(let q=0,Ct=T.length;q<Ct;q++){let Xt=T[q],qt=Xt.object,Jt=Xt.geometry,ue=Xt.group,ge=Xt.material;ge.allowOverride===!0&&lt!==null&&(ge=lt),qt.layers.test(Q.layers)&&Yt(qt,H,Q,Jt,ge,ue)}}function Yt(T,H,Q,lt,q,Ct){T.onBeforeRender(y,H,Q,lt,q,Ct),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(y,H,Q,lt,T,Ct),q.transparent===!0&&q.side===hi&&q.forceSinglePass===!1?(q.side=Kn,q.needsUpdate=!0,y.renderBufferDirect(Q,H,lt,q,T,Ct),q.side=Ar,q.needsUpdate=!0,y.renderBufferDirect(Q,H,lt,q,T,Ct),q.side=hi):y.renderBufferDirect(Q,H,lt,q,T,Ct),T.onAfterRender(y,H,Q,lt,q,Ct)}function $t(T,H,Q){H.isScene!==!0&&(H=Ut);let lt=j.get(T),q=p.state.lights,Ct=p.state.shadowsArray,Xt=q.state.version,qt=z.getParameters(T,q.state,Ct,H,Q),Jt=z.getProgramCacheKey(qt),ue=lt.programs;lt.environment=T.isMeshStandardMaterial?H.environment:null,lt.fog=H.fog,lt.envMap=(T.isMeshStandardMaterial?Bt:Pt).get(T.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,ue===void 0&&(T.addEventListener("dispose",pt),ue=new Map,lt.programs=ue);let ge=ue.get(Jt);if(ge!==void 0){if(lt.currentProgram===ge&&lt.lightsStateVersion===Xt)return pe(T,qt),ge}else qt.uniforms=z.getUniforms(T),T.onBeforeCompile(qt,y),ge=z.acquireProgram(qt,Jt),ue.set(Jt,ge),lt.uniforms=qt.uniforms;let ce=lt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ce.clippingPlanes=W.uniform),pe(T,qt),lt.needsLights=be(T),lt.lightsStateVersion=Xt,lt.needsLights&&(ce.ambientLightColor.value=q.state.ambient,ce.lightProbe.value=q.state.probe,ce.directionalLights.value=q.state.directional,ce.directionalLightShadows.value=q.state.directionalShadow,ce.spotLights.value=q.state.spot,ce.spotLightShadows.value=q.state.spotShadow,ce.rectAreaLights.value=q.state.rectArea,ce.ltc_1.value=q.state.rectAreaLTC1,ce.ltc_2.value=q.state.rectAreaLTC2,ce.pointLights.value=q.state.point,ce.pointLightShadows.value=q.state.pointShadow,ce.hemisphereLights.value=q.state.hemi,ce.directionalShadowMap.value=q.state.directionalShadowMap,ce.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ce.spotShadowMap.value=q.state.spotShadowMap,ce.spotLightMatrix.value=q.state.spotLightMatrix,ce.spotLightMap.value=q.state.spotLightMap,ce.pointShadowMap.value=q.state.pointShadowMap,ce.pointShadowMatrix.value=q.state.pointShadowMatrix),lt.currentProgram=ge,lt.uniformsList=null,ge}function se(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=al.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function pe(T,H){let Q=j.get(T);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function ze(T,H,Q,lt,q){H.isScene!==!0&&(H=Ut),nt.resetTextureUnits();let Ct=H.fog,Xt=lt.isMeshStandardMaterial?H.environment:null,qt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:wo,Jt=(lt.isMeshStandardMaterial?Bt:Pt).get(lt.envMap||Xt),ue=lt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ge=!!Q.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),ce=!!Q.morphAttributes.position,Pe=!!Q.morphAttributes.normal,$e=!!Q.morphAttributes.color,wn=Ms;lt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(wn=y.toneMapping);let cn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,tn=cn!==void 0?cn.length:0,he=j.get(lt),xn=p.state.lights;if(Kt===!0&&(ut===!0||T!==b)){let yi=T===b&&lt.id===S;W.setState(lt,T,yi)}let Ve=!1;lt.version===he.__version?(he.needsLights&&he.lightsStateVersion!==xn.state.version||he.outputColorSpace!==qt||q.isBatchedMesh&&he.batching===!1||!q.isBatchedMesh&&he.batching===!0||q.isBatchedMesh&&he.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&he.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&he.instancing===!1||!q.isInstancedMesh&&he.instancing===!0||q.isSkinnedMesh&&he.skinning===!1||!q.isSkinnedMesh&&he.skinning===!0||q.isInstancedMesh&&he.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&he.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&he.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&he.instancingMorph===!1&&q.morphTexture!==null||he.envMap!==Jt||lt.fog===!0&&he.fog!==Ct||he.numClippingPlanes!==void 0&&(he.numClippingPlanes!==W.numPlanes||he.numIntersection!==W.numIntersection)||he.vertexAlphas!==ue||he.vertexTangents!==ge||he.morphTargets!==ce||he.morphNormals!==Pe||he.morphColors!==$e||he.toneMapping!==wn||he.morphTargetsCount!==tn)&&(Ve=!0):(Ve=!0,he.__version=lt.version);let zi=he.currentProgram;Ve===!0&&(zi=$t(lt,H,q));let fa=!1,ki=!1,Dl=!1,_n=zi.getUniforms(),ir=he.uniforms;if(F.useProgram(zi.program)&&(fa=!0,ki=!0,Dl=!0),lt.id!==S&&(S=lt.id,ki=!0),fa||b!==T){F.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),_n.setValue(B,"projectionMatrix",T.projectionMatrix),_n.setValue(B,"viewMatrix",T.matrixWorldInverse);let Ii=_n.map.cameraPosition;Ii!==void 0&&Ii.setValue(B,Lt.setFromMatrixPosition(T.matrixWorld)),I.logarithmicDepthBuffer&&_n.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&_n.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,ki=!0,Dl=!0)}if(q.isSkinnedMesh){_n.setOptional(B,q,"bindMatrix"),_n.setOptional(B,q,"bindMatrixInverse");let yi=q.skeleton;yi&&(yi.boneTexture===null&&yi.computeBoneTexture(),_n.setValue(B,"boneTexture",yi.boneTexture,nt))}q.isBatchedMesh&&(_n.setOptional(B,q,"batchingTexture"),_n.setValue(B,"batchingTexture",q._matricesTexture,nt),_n.setOptional(B,q,"batchingIdTexture"),_n.setValue(B,"batchingIdTexture",q._indirectTexture,nt),_n.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&_n.setValue(B,"batchingColorTexture",q._colorsTexture,nt));let rr=Q.morphAttributes;if((rr.position!==void 0||rr.normal!==void 0||rr.color!==void 0)&&D.update(q,Q,zi),(ki||he.receiveShadow!==q.receiveShadow)&&(he.receiveShadow=q.receiveShadow,_n.setValue(B,"receiveShadow",q.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(ir.envMap.value=Jt,ir.flipEnvMap.value=Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&H.environment!==null&&(ir.envMapIntensity.value=H.environmentIntensity),ki&&(_n.setValue(B,"toneMappingExposure",y.toneMappingExposure),he.needsLights&&Ot(ir,Dl),Ct&&lt.fog===!0&&$.refreshFogUniforms(ir,Ct),$.refreshMaterialUniforms(ir,lt,J,mt,p.state.transmissionRenderTarget[T.id]),al.upload(B,se(he),ir,nt)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(al.upload(B,se(he),ir,nt),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&_n.setValue(B,"center",q.center),_n.setValue(B,"modelViewMatrix",q.modelViewMatrix),_n.setValue(B,"normalMatrix",q.normalMatrix),_n.setValue(B,"modelMatrix",q.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let yi=lt.uniformsGroups;for(let Ii=0,Ju=yi.length;Ii<Ju;Ii++){let go=yi[Ii];zt.update(go,zi),zt.bind(go,zi)}}return zi}function Ot(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function be(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,H,Q){let lt=j.get(T);lt.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),j.get(T.texture).__webglTexture=H,j.get(T.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:Q,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let Q=j.get(T);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0};let Xe=B.createFramebuffer();this.setRenderTarget=function(T,H=0,Q=0){P=T,C=H,E=Q;let lt=!0,q=null,Ct=!1,Xt=!1;if(T){let Jt=j.get(T);if(Jt.__useDefaultFramebuffer!==void 0)F.bindFramebuffer(B.FRAMEBUFFER,null),lt=!1;else if(Jt.__webglFramebuffer===void 0)nt.setupRenderTarget(T);else if(Jt.__hasExternalTextures)nt.rebindTextures(T,j.get(T.texture).__webglTexture,j.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ce=T.depthTexture;if(Jt.__boundDepthTexture!==ce){if(ce!==null&&j.has(ce)&&(T.width!==ce.image.width||T.height!==ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(T)}}let ue=T.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(Xt=!0);let ge=j.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ge[H])?q=ge[H][Q]:q=ge[H],Ct=!0):T.samples>0&&nt.useMultisampledRTT(T)===!1?q=j.get(T).__webglMultisampledFramebuffer:Array.isArray(ge)?q=ge[Q]:q=ge,U.copy(T.viewport),Z.copy(T.scissor),et=T.scissorTest}else U.copy(gt).multiplyScalar(J).floor(),Z.copy(yt).multiplyScalar(J).floor(),et=St;if(Q!==0&&(q=Xe),F.bindFramebuffer(B.FRAMEBUFFER,q)&&lt&&F.drawBuffers(T,q),F.viewport(U),F.scissor(Z),F.setScissorTest(et),Ct){let Jt=j.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,Jt.__webglTexture,Q)}else if(Xt){let Jt=H;for(let ue=0;ue<T.textures.length;ue++){let ge=j.get(T.textures[ue]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+ue,ge.__webglTexture,Q,Jt)}}else if(T!==null&&Q!==0){let Jt=j.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Jt.__webglTexture,Q)}S=-1},this.readRenderTargetPixels=function(T,H,Q,lt,q,Ct,Xt,qt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=j.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Xt!==void 0&&(Jt=Jt[Xt]),Jt){F.bindFramebuffer(B.FRAMEBUFFER,Jt);try{let ue=T.textures[qt],ge=ue.format,ce=ue.type;if(!I.textureFormatReadable(ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!I.textureTypeReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-lt&&Q>=0&&Q<=T.height-q&&(T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+qt),B.readPixels(H,Q,lt,q,xt.convert(ge),xt.convert(ce),Ct))}finally{let ue=P!==null?j.get(P).__webglFramebuffer:null;F.bindFramebuffer(B.FRAMEBUFFER,ue)}}},this.readRenderTargetPixelsAsync=async function(T,H,Q,lt,q,Ct,Xt,qt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=j.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Xt!==void 0&&(Jt=Jt[Xt]),Jt)if(H>=0&&H<=T.width-lt&&Q>=0&&Q<=T.height-q){F.bindFramebuffer(B.FRAMEBUFFER,Jt);let ue=T.textures[qt],ge=ue.format,ce=ue.type;if(!I.textureFormatReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!I.textureTypeReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Pe),B.bufferData(B.PIXEL_PACK_BUFFER,Ct.byteLength,B.STREAM_READ),T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+qt),B.readPixels(H,Q,lt,q,xt.convert(ge),xt.convert(ce),0);let $e=P!==null?j.get(P).__webglFramebuffer:null;F.bindFramebuffer(B.FRAMEBUFFER,$e);let wn=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ym(B,wn,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Pe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ct),B.deleteBuffer(Pe),B.deleteSync(wn),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,Q=0){let lt=Math.pow(2,-Q),q=Math.floor(T.image.width*lt),Ct=Math.floor(T.image.height*lt),Xt=H!==null?H.x:0,qt=H!==null?H.y:0;nt.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,Xt,qt,q,Ct),F.unbindTexture()};let Ae=B.createFramebuffer(),Ri=B.createFramebuffer();this.copyTextureToTexture=function(T,H,Q=null,lt=null,q=0,Ct=null){Ct===null&&(q!==0?(Ba("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ct=q,q=0):Ct=0);let Xt,qt,Jt,ue,ge,ce,Pe,$e,wn,cn=T.isCompressedTexture?T.mipmaps[Ct]:T.image;if(Q!==null)Xt=Q.max.x-Q.min.x,qt=Q.max.y-Q.min.y,Jt=Q.isBox3?Q.max.z-Q.min.z:1,ue=Q.min.x,ge=Q.min.y,ce=Q.isBox3?Q.min.z:0;else{let rr=Math.pow(2,-q);Xt=Math.floor(cn.width*rr),qt=Math.floor(cn.height*rr),T.isDataArrayTexture?Jt=cn.depth:T.isData3DTexture?Jt=Math.floor(cn.depth*rr):Jt=1,ue=0,ge=0,ce=0}lt!==null?(Pe=lt.x,$e=lt.y,wn=lt.z):(Pe=0,$e=0,wn=0);let tn=xt.convert(H.format),he=xt.convert(H.type),xn;H.isData3DTexture?(nt.setTexture3D(H,0),xn=B.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(nt.setTexture2DArray(H,0),xn=B.TEXTURE_2D_ARRAY):(nt.setTexture2D(H,0),xn=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);let Ve=B.getParameter(B.UNPACK_ROW_LENGTH),zi=B.getParameter(B.UNPACK_IMAGE_HEIGHT),fa=B.getParameter(B.UNPACK_SKIP_PIXELS),ki=B.getParameter(B.UNPACK_SKIP_ROWS),Dl=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,cn.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,cn.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ue),B.pixelStorei(B.UNPACK_SKIP_ROWS,ge),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ce);let _n=T.isDataArrayTexture||T.isData3DTexture,ir=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let rr=j.get(T),yi=j.get(H),Ii=j.get(rr.__renderTarget),Ju=j.get(yi.__renderTarget);F.bindFramebuffer(B.READ_FRAMEBUFFER,Ii.__webglFramebuffer),F.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ju.__webglFramebuffer);for(let go=0;go<Jt;go++)_n&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,j.get(T).__webglTexture,q,ce+go),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,j.get(H).__webglTexture,Ct,wn+go)),B.blitFramebuffer(ue,ge,Xt,qt,Pe,$e,Xt,qt,B.DEPTH_BUFFER_BIT,B.NEAREST);F.bindFramebuffer(B.READ_FRAMEBUFFER,null),F.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||j.has(T)){let rr=j.get(T),yi=j.get(H);F.bindFramebuffer(B.READ_FRAMEBUFFER,Ae),F.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ri);for(let Ii=0;Ii<Jt;Ii++)_n?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rr.__webglTexture,q,ce+Ii):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,rr.__webglTexture,q),ir?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,yi.__webglTexture,Ct,wn+Ii):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yi.__webglTexture,Ct),q!==0?B.blitFramebuffer(ue,ge,Xt,qt,Pe,$e,Xt,qt,B.COLOR_BUFFER_BIT,B.NEAREST):ir?B.copyTexSubImage3D(xn,Ct,Pe,$e,wn+Ii,ue,ge,Xt,qt):B.copyTexSubImage2D(xn,Ct,Pe,$e,ue,ge,Xt,qt);F.bindFramebuffer(B.READ_FRAMEBUFFER,null),F.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ir?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(xn,Ct,Pe,$e,wn,Xt,qt,Jt,tn,he,cn.data):H.isCompressedArrayTexture?B.compressedTexSubImage3D(xn,Ct,Pe,$e,wn,Xt,qt,Jt,tn,cn.data):B.texSubImage3D(xn,Ct,Pe,$e,wn,Xt,qt,Jt,tn,he,cn):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ct,Pe,$e,Xt,qt,tn,he,cn.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ct,Pe,$e,cn.width,cn.height,tn,cn.data):B.texSubImage2D(B.TEXTURE_2D,Ct,Pe,$e,Xt,qt,tn,he,cn);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ve),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,zi),B.pixelStorei(B.UNPACK_SKIP_PIXELS,fa),B.pixelStorei(B.UNPACK_SKIP_ROWS,ki),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Dl),Ct===0&&H.generateMipmaps&&B.generateMipmap(xn),F.unbindTexture()},this.initRenderTarget=function(T){j.get(T).__webglFramebuffer===void 0&&nt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?nt.setTextureCube(T,0):T.isData3DTexture?nt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?nt.setTexture2DArray(T,0):nt.setTexture2D(T,0),F.unbindTexture()},this.resetState=function(){C=0,E=0,P=null,F.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=ke._getUnpackColorSpace()}};function I1({hold:n,group:t,mesh:e,box:i,disc:r,ring:s,line:o,add:a,ball:c,local:l,bake:h,cushion:f,label:d,flare:u,contact:g,machinery:x,gunDeck:m,tone:p}){let{PI:_,sin:M,cos:y,min:R,max:C}=Math,E=1383714,P=4541262,S=14273201,b=13471829,U=10791076,Z=2584432,et=11166273,st=16758098,ht=9369599,ot=9015900,mt=(z,...$)=>i(z,...$,0,0,0,!0),J=[-1,1],wt=["\u5F27\u5149","\u94C6\u9489","\u53F8\u4EEA","\u673A\u52A1\u8F66"],ft=["OR-5","MT-4","VE-9","K-07"];function gt(z){let $=new Pi,tt=t($),L=t($),W=[];if($.name=ft[z],z===0){L.position.y=.284,a(c,2503476,0,0,0,.269,.269,.269);for(let X=0;X<16;X++)l(0,0,0,0,()=>{for(let D of J)a(f,X%4===0?b:Z,.068*D,.261,0,.12,.028,.088,0,0,-D*.218),i(P,.029*D,.277,0,.02,.007,.034),r(U,.094*D,.269,0,.008,.007);i(E,0,.268,0,.014,.024,.07)},_*X/8);for(let X of J){s(X*.159,0,0,.223,.013,U,0,_/2),r(P,.228*X,0,0,.147,.071,0,0,_/2),r(Z,.266*X,0,0,.113,.027,0,0,_/2);for(let D=0;D<6;D++)l(.285*X,0,0,0,()=>i(b,0,.076,0,.012,.034,.018),D*_/3)}h(L);for(let X of J)r(E,X*.281,.284,0,.077,.048,0,0,_/2),r(b,X*.312,.284,0,.041,.017,0,0,_/2),o(U,[X*.29,.284,0],[X*.254,.562,0],.027),o(Z,[X*.254,.562,0],[X*.118,.642,0],.027),o(3097665,[X*.282,.331,0],[X*.208,.57,.072],.012);h($),tt.position.set(0,.653,.022),a(f,Z,0,0,0,.44,.158,.227),a(f,E,0,0,.107,.407,.128,.062);for(let X of J){i(b,.219*X,0,0,.031,.111,.17);for(let D=0;D<4;D++)mt(ht,X*(.064+D*.026),.006,.145,.018,.048-D*.006,.009);o(U,[X*.149,.068,-.05],[X*.221,.169,-.112],.009),mt(st,X*.221,.17,-.113,.026,.018,.023)}h(tt)}else if(z===1){for(let D of J){let V=t($,D*.229,.151,0);a(f,E,0,0,0,.157,.262,.51);for(let rt of[-.138,.138])r(P,0,0,rt,.137,.162,0,0,_/2),r(U,D*.081,0,rt,.092,.011,0,0,_/2),r(E,D*.093,0,rt,.064,.017,0,0,_/2),r(et,D*.101,0,rt,.032,.01,0,0,_/2);for(let rt=-5;rt<=5;rt++)for(let xt of J)i(P,0,xt*.129,rt*.041,.164,.031,.021);h(V);for(let rt=0;rt<2;rt++){let xt=t(V,D*.103,0,rt?.138:-.138);for(let _t=0;_t<3;_t++)i(b,0,0,0,.011,.092,.015,_*_t/3);h(xt),W.push(xt)}}a(f,ot,0,.382,0,.469,.429,.403);for(let D of J){a(f,P,D*.222,.472,0,.079,.442,.331);for(let V=0;V<7;V++)i(U,D*.269,.327+.039*V,0,.021,.02,.184)}i(E,0,.414,.204,.321,.235,.02);for(let D=0;D<4;D++)i(U,-.058,.353+.041*D,.221,.167,.021,.016);for(let D=0;D<3;D++)mt(D===2?st:ht,.087,.349+.06*D,.224,.051,.029,.023);r(P,0,.616,0,.135,.134),h($),tt.position.set(0,.724,.02),a(f,S,0,0,0,.42,.249,.313),i(E,0,.005,.148,.367,.19,.039);for(let D=-1;D<=1;D++)r(b,D*.106,.015,.179,.048,.045,_/2),r(E,D*.106,.015,.205,.039,.018,_/2),r(D===0?st:7847595,D*.106,.015,.218,.026,.012,_/2,0,0,!0);i(ot,0,.135,0,.44,.036,.325);for(let D=-2;D<=2;D++)i(P,D*.067,.156,0,.032,.013,.256);h(tt);let X=t($,-.255,.488,0);o(U,[0,0,0],[-.085,.265,.043],.031),o(ot,[-.085,.265,.043],[-.019,.327,.185],.031);for(let D of J)o(b,[-.019,.327,.185],[D*.041-.019,.344,.252],.014);r(E,-.089,.267,.043,.063,.048,0,0,_/2),h(X),W.push(X)}else{let X=t($,0,.761,0);a(f,E,0,.133,0,.257,.316,.197),a(f,et,0,.312,0,.426,.327,.24),a(f,13140817,0,.275,.122,.29,.236,.076),i(E,0,.287,.166,.223,.086,.018);for(let D=0;D<8;D++)mt(D%3?st:ht,-.085+.024*D,.289,.178,.013,.043,.011);for(let D=0;D<4;D++)r(D%2?E:b,0,.043+D*.032,0,.155,.026);for(let D of J){for(let V=0;V<4;V++)o(V%2?b:P,[D*.15,.349,.12],[D*(.109-.021*V),.462,.128],.012);r(E,D*.236,.368,0,.074,.094,0,0,_/2)}r(P,0,.513,0,.076,.102),h(X);for(let D of J){let V=t($,D*.108,.796,0),rt=t(V,0,-.341,0);a(f,et,0,-.144,0,.146,.289,.161);for(let zt of J)o(U,[zt*.052,-.15,.064],[zt*.052,-.314,.052],.013);h(V),r(E,0,0,0,.073,.171,0,0,_/2),a(f,b,0,-.194,0,.119,.284,.124),a(f,E,0,-.392,.045,.166,.109,.249),i(et,0,-.35,.092,.151,.066,.158),h(rt);let xt=t(X,D*.273,.365,0),_t=t(xt,0,-.285,0);a(f,b,0,-.118,0,.114,.276,.125),r(P,0,-.263,0,.044,.136,0,0,_/2),h(xt),a(f,et,0,-.119,0,.097,.186,.104),r(U,0,-.231,0,.038,.078),a(f,b,0,-.274,.008,.094,.087,.055);for(let zt=-1;zt<=1;zt++)i(P,zt*.031,-.343,.014,.021,.091,.027,-.216);h(_t),W.push({s:D,leg:V,knee:rt,arm:xt,elbow:_t})}tt.position.set(0,1.408,0),a(f,et,0,0,0,.339,.268,.252),a(f,b,0,.086,.031,.422,.075,.261),a(f,E,0,.006,.111,.368,.122,.069);for(let D=-5;D<=5;D++)mt(D%3?6808019:16767637,D*.026,.009,.149,.015,.023+.031*Math.abs(y(D)),.008);for(let D of J)r(P,D*.183,-.027,0,.075,.041,0,0,_/2),r(b,D*.214,-.027,0,.048,.028,0,0,_/2);for(let D=-3;D<=3;D++)i(E,D*.024,-.095,.134,.011,.044,.009);h(tt)}function K(X,D=0,V=0,rt=0){if(tt.rotation.set(.063*M(X*2.14)+.198*rt,.337*M(X*.94),.052*M(1.39*X)),z||(L.rotation.x=D/.287+.033*M(X*2)),z===1&&(W.slice(0,4).forEach(xt=>xt.rotation.x=D/.111),W[4].rotation.x=.362*M(X*1.39)+.329*rt),z===2)for(let{s:xt,leg:_t,knee:zt,arm:O,elbow:vt}of W){let Y=xt===1?C(0,M(.86*X)+.19)*.814:0,Tt=V*M(D*6)*xt;_t.rotation.x=.511*Tt,zt.rotation.x=.716*C(0,-Tt),O.rotation.x=-.29+.396*Tt-.756*Y,O.rotation.z=xt*(.167+.595*Y),vt.rotation.x=-.49-1.635*Y,vt.rotation.z=xt*.233*M(6*X)*Y}}return{root:$,animate:K}}let yt=1.142,St=t(n,4.318*M(yt),.137,-4.318*y(yt));St.rotation.y=-yt;for(let z=-1;z<=1;z++){i(P,z*.913,1.226,-.286,.897,2.411,.155),i(E,z*.913,1.222,-.19,.835,2.264,.064);for(let $=0;$<13;$++)i(3290938,z*.913,.19+$*.164,-.143,.779,.013,.02);mt(16768934,z*.913,2.28,.042,.656,.03,.03),i(P,z*.913,2.336,.044,.899,.098,.575)}for(let z=0;z<3;z++){let $=(z-1)*.832;r(E,$,.131,.078,.362,.225),r(U,$,.242,.078,.371,.029),s($,.26,.078,.358,.009,b),d(St,ft[z],$,.14,.452,.387,.081)}h(St);let At=t(St,-.53,1.733,.116);a(c,9039359,0,0,0,.111,.111,.111,0,0,0,!0);for(let z=0;z<3;z++){let $=.209+z*.092;a(new jr($,.003,6,72),8832721,0,0,0,1,1,1,.46*z,.61*z,0,!0),a(c,z%2?st:ht,$,0,0,.026,.026,.026,0,0,0,!0)}h(At);let Kt=t(St,.139,1.481,.028);a(c,12167059,0,0,0,.118,.118,.118);for(let z=0;z<6;z++)l(0,0,0,z*_/3,()=>{r(E,0,0,.115,.032,.019,_/2),r(16739654,0,0,.128,.016,.013,_/2,0,0,!0)});h(Kt);let ut=[];for(let z of J){let $=z*1.289,tt=z>0?10643450:6414079;i(P,$,1.148,.069,.108,2.15,.131),r(U,$,.694,.18,.036,.285);for(let X=0;X<7;X++)r(E,$,.57+.032*X,.18,.041,.018);let L=e(St,new Pn(.016,.017,1.263,18),new Fe({color:15663103}),$,1.459,.18),W=e(St,new Pn(.026,.026,1.262,18),new Fe({color:tt,transparent:!0,opacity:.64,depthWrite:!1}),$,1.459,.18),K=[];for(let X=0;X<17;X++)K.push(u(St,$,.84+.078*X,.186,tt,.229,.29));ut.push({core:L,veil:W,dots:K})}h(St);let Mt=new Dn(16769210,3.45,3.55);Mt.position.set(0,2.265,1.162),St.add(Mt);let Lt=[0,1,2].map(z=>{let $=gt(z);return $.root.position.set((z-1)*.832,.264,.075),St.add($.root),$}),Gt=x.rover,Ut=t(Gt);for(let z of[...Gt.children])z!==Ut&&Ut.add(z);let Qt=t(Gt);Qt.rotation.y=_;let ie=[0,1,2].map(gt),B=t(m.scene,-.879,-1.23,.715);B.rotation.y=1.833;let bt=Gt.position.clone(),dt=0,I=0,F=!0,G=1,j=0;function nt(z,$=!0){dt=z,Ut.visible=z===3,z===3?Gt.add(Ut):Ut.removeFromParent(),Qt.clear(),B.clear(),z!==3&&Qt.add(ie[z].root);let tt=z===3?Ut.clone():ie[z].root.clone();B.add(tt),B.scale.setScalar(z===2?.81:1.06),$&&(x.change("cart",1),p([635,256,412,360][z],[1120,479,701,614][z],.197,.04),p([958,365,579,510][z],[814,264,443,451][z],.292,.014,"triangle"))}nt(0,!1);function Pt(){F=!F,p(F?110:811,F?932:105,.489,.04)}function Bt(z,$,tt,L){let W=Gt.position.distanceTo(bt);if(I+=W,bt.copy(Gt.position),j+=((W>1e-4?1:0)-j)*R(1,$*8),dt!==3&&ie[dt].animate(z,I,j,0),tt){Lt.forEach((K,X)=>K.animate(z,0,0,X===dt?.3:0)),At.rotation.y=z*.639,Kt.rotation.y=-z*1.2,Kt.position.y=1.553+.061*M(z*1.815),G+=((F?1:0)-G)*R(1,$*8);for(let{core:K,veil:X,dots:D}of ut){for(let V of[K,X])V.scale.y=C(1e-4,G),V.position.y=.83+.63*G;D.forEach((V,rt)=>V.visible=rt<G*17)}}if(L!=null){let K=R(1,C(0,(L-5.632)/2.644));if(B.position.z=1.956-2.314*K,B.rotation.y=2.525-1.404*K+.152*M(L*2),B.rotation.z=.052*M(L*4),dt!==3){let X=ie[dt];X.animate(L,1.23*K,+(K>0&&K<1),M(L*3));let D=[],V=[];X.root.traverse(rt=>{rt.isGroup&&D.push(rt)}),B.children[0].traverse(rt=>{rt.isGroup&&V.push(rt)}),V.forEach((rt,xt)=>rt.quaternion.copy(D[xt].quaternion))}}}function w(z,$,tt,L,W){let K=2.588*R(1.2,W);z.position.copy(St.localToWorld(new N(M(tt)*.872,1.39+L*.461,K))),z.lookAt(St.localToWorld(new N(0,1.18,0))),z.fov=R(111,C(63,Math.atan(.67/$)*360/_))*R(1,W),z.updateProjectionMatrix()}let v=new Mi;function k(z,$,tt){return v.setFromCamera({x:$,y:tt},z),Lt.findIndex(L=>v.intersectObject(L.root,!0).length)}return{choose:nt,update:Bt,aim:w,exhibit:St,pick:k,lights:Pt,names:wt,ids:ft,get chosen(){return dt},get on(){return F}}}var{sin:$n,cos:P1,PI:vn,min:Go,max:cl}=Math,ui=N,hl=n=>Go(1,cl(0,n)),bp=n=>(n=hl(n),n*n*(3-2*n)),pn=(n,t,e)=>bp((n-t)/(e-t)),$r=(n,t,e)=>n+(t-n)*e,L1=new ui(0,-1,0),NT=new ui(0,1,0),Ss=[-1,1];var ti=-1.25,Ur=.29,Ho=10,Qs=ti-Ur*Ho,Si=3290425,cr=9802640,Qn=1382686;var du=11565118;function D1({gunDeck:n,rig:t,suit:e,group:i,mesh:r,box:s,disc:o,ring:a,line:c,add:l,ball:h,local:f,bake:d,cushion:u,tex:g,tone:x}){let m=n.scene,p=i(m),_=i(m),M=i(m),y=i(m),R=i(m),C=i(m),E=e.clone();m.add(E);let P=I=>E.getObjectByName(I),S=P("Torso"),b=P("Helmet"),U=(I,F,G,j,nt,Pt,Bt)=>s(I,F,G,j,nt,Pt,Bt,0,0,0,!0),Z=new sn({map:g.grating,color:8028294,roughness:.57,metalness:.43});function et(I,F,G,j,nt){let Pt=new dn(G,j),Bt=Pt.attributes.uv;for(let w=0;w<4;w++)Bt.setXY(w,Bt.getX(w)*G*.8,Bt.getY(w)*j*.8);r(y,Pt,Z,I,nt,F).rotation.x=-vn/2,s(Si,I,nt-.075,F,G,.135,j)}et(0,-.55,5.3,2.19,ti),et(-1.18,1.72,2.93,2.36,ti),et(.64,1.3,4.42,3.24,Qs),d(y);for(let I=-4;I<=3;I++){let F=Qs+1.1+I*.416;s(I%2?3750200:4868162,.7,F,-.188,4.1,.414,.18);for(let G of Ss){s(Qn,.7+.72*G,F,-.056,.56,.346,.103),l(u,6511948,.7+.72*G,F,.008,.505,.306,.086),s(Si,.7+G*1.213,F,.013,.298,.376,.121);for(let j=-2;j<=2;j++)s(Qn,.7+G*1.213,F+.054*j,.078,.221,.028,.021)}}for(let I of Ss){let F=.7+I*.303;c(cr,[F,Qs,.62],[F,ti+.24,.62],.043);for(let G=0;G<4;G++)c([Qn,du,Qn,cr][G],[.7+I*(.428+G*.046),Qs,.154],[.7+I*(.428+G*.046),ti,.154],.019);for(let G=0;G<6;G++){let j=Qs+G*.58;s(Si,F,j,.334,.086,.091,.562),o(G===5?du:Si,F,j,.62,.055,.124),o(cr,F,j,.679,.019,.021,vn/2),s(Si,.7+.852*I,j+.288,.09,.094,.562,.085),U(G===4?16761724:9555689,.7+.852*I,j+.288,.14,.041,.424,.023),G<5&&s(I>0?12092225:Si,.7+I*1.489,j+.305,.573,.13,.578,1.294)}}for(let I=0;I<=Ho;I++){let F=Qs+Ur*I;c(cr,[.4,F,.62],[1,F,.62],.028);for(let G=-6;G<=6;G++)o(G%5===0?du:5592920,.7+G*.042,F,.62,.032,.025,0,0,vn/2)}d(R);for(let I of Ss)c(cr,[.7+I*.303,ti,.62],[.7+I*.303,ti+1.58,.62],.042);for(let I=1;I<=5;I++)c(Si,[.4,ti+Ur*I,.62],[1,ti+Ur*I,.62],.029);d(M);for(let I=-5;I<=5;I++){let F=.42*I;s(Qn,F,1.323,.4,.417,.151,4.14);for(let G=0;G<6;G++)l(u,6446424,F,1.234,-1.183+G*.641,.406,.129,.61);I%2===0&&U(16765586,F,1.147,.277,.076,.012,1.56)}d(_);for(let I=-5;I<=5;I++){let F=I*.438;s(Si,F,2.966,-1.1,.446,3.662,.185),s(4604736,-1.651,2.866,F,.16,3.816,.458),s(4341048,F,2.963,2.599,.45,3.862,.163),s(Si,F,4.371,.78,.458,.126,3.721);for(let G=0;G<5;G++)l(u,5392961,F,1.416+.654*G,-.963,.382,.601,.136),l(u,6641997,-1.515,1.416+.654*G,F,.123,.619,.385);I%2===0&&(U(10217727,-1.444,2.49,F,.033,1.581,.038),U(16762760,F,2.49,-.882,.041,1.568,.025))}d(p);for(let I of Ss){for(let F=0;F<10;F++){let G=-1.395+.4*F;l(u,6314832,I*2.35,.09,G,.265,2.76,.393);for(let j of[-.82,.624]){s(Si,I*2.186,j,G,.094,.362,.38);for(let nt=-2;nt<=2;nt++)s(Qn,I*2.132,j+.052*nt,G,.024,.031,.288)}F%3===0&&U(16303482,I*2.147,.023,G,.064,.509,.133)}for(let F of[.1,.313])s(Qn,I*F,ti+.012,-.113,.068,.026,1.966),s(cr,I*F,ti+.029,-.113,.029,.017,1.954)}for(let I=-5;I<=5;I++){let F=I*.43+.41;s(2895923,-1.512,-2.673,F,.124,3.158,.459);for(let G=0;G<5;G++)l(u,6181957,-1.419,-3.957+G*.62,F,.086,.6,.407);I%3===0&&U(16764548,-1.358,-2.62,F,.036,1.78,.06),s(2764852,.29+I*.423,-2.747,-.355,.43,3.287,.172)}for(let I=-5;I<6;I++){s(4473152,I*.451,-1.67,2.603,.442,6.56,.095);for(let F=-6;F<=2;F++)l(u,5525315,I*.451,F*.522,2.534,.395,.485,.127),I%3===0&&U(16766360,I*.451,F*.522,2.461,.043,.302,.023)}for(let I=0;I<12;I++)s(I%2?Qn:du,.35+I*.081,ti+.005,.489,.046,.011,.102,0,.438);d(y),o(Qn,0,-.995,0,.153,.336),o(cr,0,-1.064,0,.16,.094);for(let I=0;I<7;I++)o(I%2?Si:Qn,0,-1.119+.034*I,0,.172,.021);s(Si,0,-1.174,0,.642,.092,.369),l(u,Qn,0,-.85,0,.589,.159,.502),l(u,8539442,0,-.775,-.021,.523,.098,.493),f(0,-.44,.263,0,()=>{l(u,Qn,0,0,0,.573,.74,.114);for(let I=-2;I<3;I++)l(u,7685415,0,I*.131,-.083,.523,.128,.114);s(Si,0,0,.072,.46,.53,.039);for(let I=-3;I<=3;I++)s(Qn,0,.04*I,.096,.324,.018,.021);for(let I of Ss)c(cr,[I*.265,-.361,.058],[I*.265,.302,.058],.019),l(u,6766635,I*.237,0,-.103,.092,.648,.132),o(cr,I*.294,-.315,0,.077,.063,0,0,vn/2),o(Qn,I*.294,-.315,0,.049,.077,0,0,vn/2)},.195),d(C);let st=new Dn(16766116,2.8,3.9),ht=new Dn(11328767,1.62,3.78);m.add(st,ht);let ot=[],mt=[];for(let I of Ss){let F=I*.456;s(Si,F,-.363,-.666,.227,.207,.099),s(cr,F,-.363,-.612,.215,.192,.012),s(2368552,F,-.363,-.603,.205,.178,.012),c(Qn,[I*.541,-.439,-.689],[I*.751,-.53,-.783],.034);for(let G=0;G<2;G++){let j=F+I*(G-.5)*.092;s(Qn,j,-.367,-.587,.061,.126,.022),o(cr,j,-.363,-.565,.031,.034,vn/2);for(let nt of Ss)o(8552055,j+.038*nt,-.403,-.574,.006,.055);U(13615268,j,-.427,-.562,.032,.006,.006)}}d(y);for(let I of Ss)for(let F=0;F<2;F++){let G=i(m,I*(.456+(F-.5)*.092),-.363,-.542);o(Si,0,0,0,.019,.062,0,0,vn/2),o(cr,0,0,.038,.011,.071,vn/2),l(u,F?15916462:14574126,0,0,.078,.048,.037,.056),d(G);let j=r(m,new In(.042,.014,.011),new Fe,G.position.x,-.293,-.587);ot.push({root:G,indicator:j,initial:F?1:0});let nt=r(G,new In(.079,.101,.116),new Fe({visible:!1}),0,0,.034);mt.push(nt)}let J=Ss.map(I=>{let F=P("Arm "+I),G=P("Forearm "+I),j=P("Thigh "+I),nt=P("Calf "+I);for(let k of[...G.children])k.position.y<-.257&&k.removeFromParent();let Pt=i(nt,0,-.397,0);for(let k of[...nt.children])k!==Pt&&k.position.y<-.378&&(Pt.add(k),k.position.y+=.397);let Bt=i(m),w=[];l(h,3879210,I*.033,0,.027,.042,.065,.046),l(u,6771780,I*.05,0,.048,.047,.094,.039);for(let k=-1;k<2;k++)s(2170138,I*(.05+.011*k),0,.068,.004,.068,.003);d(Bt);for(let k=0;k<4;k++){let z=i(Bt,I*.049,.038-k*.024,.006);l(u,5523e3,0,0,-.019,.026,.022,.051),s(Qn,I*.013,0,-.013,.004,.02,.01),d(z);let $=i(z,0,0,-.037);l(h,3222310,0,0,-.023,.014,.012,.031),d($),w.push([z,$])}let v=i(Bt,I*.019,.028,.054);return l(h,5851709,-I*.007,.029,-.013,.02,.042,.02,-.421),l(h,3223082,-I*.015,.061,-.039,.016,.016,.032,-.331),d(v),{s:I,upper:F,fore:G,leg:j,calf:nt,ankle:Pt,glove:Bt,digits:w,thumb:v}});function wt(I,F,G,j,nt,Pt){let Bt=G.clone().sub(I.position),w=Go(Bt.length(),nt+Pt-1e-4);Bt.normalize();let v=(nt*nt-Pt*Pt+w*w)/(2*cl(.001,w)),k=j.addScaledVector(Bt,-j.dot(Bt)).normalize().multiplyScalar(Math.sqrt(cl(0,nt*nt-v*v))).addScaledVector(Bt,v),z=Bt.multiplyScalar(w).sub(k).normalize();I.quaternion.setFromUnitVectors(L1,k.normalize()),F.quaternion.setFromUnitVectors(L1,z.applyQuaternion(I.quaternion.clone().invert()))}function ft(I,F){let G=hl((I-.84)/5.4)*10,j=0,nt=0;for(let Pt=F;Pt<=10;Pt+=2){let Bt=pn(G,Pt-1,Pt);j=$r(j,Pt,Bt),nt+=$n(vn*Bt)}return{n:j,air:nt}}function gt(I,F,G,j,nt,Pt,Bt,w,v){let k=F<0,z=k?ti+Ho*Ur:Qs,$=k?-1:1,tt=hl((I-.84)/5.4),L=pn(I,6.1,7.23),W=pn(I,7,8.2),K=pn(I,8.17,9.46),X=pn(I,9.56,10.74),D=pn(I,10.33,11.29),V=$n(K*vn),rt=pn(I,.06,.84),xt=G?.amt||0,_t=G?G.id<2?-1:1:0,zt=$n(w*2.5)*.008,O=pn(I,5.83,7.078);R.position.y=k?Ho*Ur+O*2.97:0,_.visible=!k,p.visible=M.visible=k,M.position.y=R.position.y,C.position.z=.535-.693*X;let vt=z+$*(tt*Ur*Ho)+.01,Y=rt*(1-L),Tt=tt*10*vn,Et=1.103-.062*rt+.02*P1(Tt)*Y;E.position.set(.7*(1-W)+.029*$n(Tt)*Y,vt-.128*Y-.018*P1(Tt*2)*Y-.31*K+.009*$n(W*vn*2)**2,$r(Et,.252,L)+.283*K-.693*X),S.rotation.set(-.12*Y-.314*V-.139*X-.22*xt+.046*j+zt,-.187*_t*xt-.108*Pt*D,.046*$n(Tt)*Y-.083*_t*xt),b.rotation.set(.39*$*Y-.23*L*(1-D)-xt*.27+Bt*.194+.025*$n(w*1.8),.378*$n(L*vn)-_t*.57*xt-.18*Pt,.068*_t*xt),E.updateMatrixWorld(!0);let pt=[];for(let kt=0;kt<2;kt++){let{s:le,leg:Ne,calf:Ci,ankle:_i,upper:ha,fore:Mr,glove:Hr,digits:mo,thumb:ct}=J[kt],Dt=ft(I,kt+1),Yt=ft(I,2-kt),$t=pn(I,6.05+.43*kt,6.78+.43*kt),se=pn(I,6.97+.54*kt,7.7+.54*kt),pe=Math.sin(vn*$t)*.158+$n(vn*se)*.09,ze=ti,Ot=new ui(.7+le*.105,$r(z+.116+$*Ur*Dt.n+Dt.air*.069,ze+.086,$t),$r($r(1.1,.746,rt)+Dt.air*.164,.265,$t));Ot.x-=.7*se,Ot.y+=pe,Ot.z+=-.305*K-.485*X,Ot.x+=le*(.07*K),wt(Ne,Ci,E.worldToLocal(Ot),new ui(le*.41,.01,-1),.403,.397),_i.quaternion.copy(Ci.quaternion).invert().multiply(Ne.quaternion.clone().invert()),_i.rotateX(.265*Dt.air+.103*$n($t*vn));let be=new ui(.7+le*.174,z+Ur*($*Yt.n+5),.62+.163*Yt.air);if(!k){let qt=pn(I,3.23,4.147);be.x=$r(be.x,.7+le*.294,qt),be.y=Go(ti+.203,be.y),be.z+=.082*qt}let Xe=pn(I,.09+.28*kt,.588+.27*kt),Ae=k?pn(I,4.97+kt*.31,5.59+.25*kt):pn(I,3.83+kt*.35,4.716+.36*kt),Ri=new ui(E.position.x+le*.306,E.position.y+.76+.176*K,E.position.z-.07-.248*K),T=Xe*(1-Ae),H=Ri.lerp(be,T);if(!k){let qt=pn(I,3.64,4.47)*(1-pn(I,6.193,7.18));H.lerp(new ui(.7+le*.296,$r(E.position.y+1.35,ti+.2,pn(I,3.931,4.62)),.651),qt)}H.x+=le*.071*$n(vn*Ae),H.y+=.139*$n(vn*K);let Q=pn(I,10.25+.227*kt,11.084+.221*kt),lt=t.yoke.localToWorld(new ui(le*.209,.061,.046));H.lerp(lt,Q),H.y+=.132*$n(Q*vn);let q=G&&_t===le?xt:0;if(q){let qt=ot[G.id].root.localToWorld(new ui(0,0,.08));H.lerp(qt,q),H.y+=$n(vn*q)*.137,H.z+=$n(vn*q)*.096}Hr.position.copy(H),Hr.rotation.set(-1.15*(1-Q)*(1-T),0,le*T*vn/2),Hr.quaternion.slerp(t.yoke.quaternion,Q*(1-q));let Ct=hl(.12+T*(1-Yt.air)+Q*(1-.72*$n(q*vn))-.38*q);for(let qt=0;qt<4;qt++)mo[qt][0].rotation.y=le*(.149+.86*Ct),mo[qt][1].rotation.y=le*(.225+.92*Ct);ct.rotation.x=.238-.239*(nt?1:0)-j*.154,ct.rotation.z=le*(.168-.252*(nt?1:0));let Xt=Hr.localToWorld(new ui(.021*le,-.014,.059));wt(ha,Mr,S.worldToLocal(Xt.clone()),new ui(.583*le,-1,.129),.282,.279),pt.push(H)}let Nt=v>.618;C.visible=!Nt;for(let kt of S.children)kt.visible=!Nt||kt.name.startsWith("Arm ");for(let kt of J)for(let le of kt.upper.children)le!==kt.fore&&(le.visible=!Nt);return E.visible=!0,st.position.set(-.49,E.position.y+1.93,1.12),ht.position.set(1.808,E.position.y+1.307,1.69),ht.intensity=1.61+.33*Y,pt}function yt(I,F){let G=0;for(;G<F.length-2&&F[G+1][0]<=I;)G++;let j=F[cl(0,G-1)],nt=F[G],Pt=F[G+1],Bt=F[Go(F.length-1,G+2)],w=hl((I-nt[0])/(Pt[0]-nt[0]));return nt.slice(1).map((v,k)=>{let z=k+1,$=Pt[0]-nt[0];return $r(v,Pt[z],bp(w))+w*(1-w)*$*((1-w)*(Pt[z]-j[z])/(Pt[0]-j[0])-w*(Bt[z]-nt[z])/(Bt[0]-nt[0]))})}let St=[[0,1.56,1.111,2.362,.697,.954,1.02,72],[1.6,1.85,1.218,2.206,.689,.974,.821,67],[3.65,2.005,.973,1.461,.702,.941,.849,72],[5.74,1.818,1.513,1.929,.7,1.01,.737,65],[7.18,1.98,.178,1.537,.645,-.274,.353,61],[8.17,1.934,-.023,.079,.05,-.306,.335,56],[9.46,1.751,-.304,-.482,0,-.457,.391,54],[10.52,1.271,.074,-.39,.053,-.306,-.15,57],[11.34,1.035,.17,.07,.038,-.298,-.46,52],[12.48,.795,.058,.214,.266,-.301,-.521,47],[13.85,1.173,.216,.452,.115,-.299,-.407,51],[15.26,.76,.196,.807,.106,-.2,-.644,56],[16.86,.624,.143,.756,.107,-.174,-.782,62]],At={time:0,elapsed:0,active:!1,auto:!1,side:1,view:0,desired:1,press:null,queued:-1,fire:!1},Kt=new Mi;function ut(I,F,G){return Kt.setFromCamera({x:F,y:G},I),mt.findIndex(j=>Kt.intersectObject(j,!1).length)}let Mt=[0,1,0,0],Lt=17.06;function Gt(I=1){Object.assign(At,{time:0,elapsed:0,active:!0,auto:!0,side:I,view:0,desired:1,press:null,queued:-1,fire:!1}),Mt.fill(0),x(62,134,.528,.061,"triangle")}function Ut(I){if(!(At.auto||!At.active)){if(At.press){At.queued=I;return}At.press={id:I,t:0}}}function Qt(I){Mt[I]=1-Mt[I],x(624,141,.079,.087,"triangle"),x(1476,911,.062,.031)}function ie(I,F){if(At.elapsed+=I,At.auto){let G=At.time,j=At.time=Go(Lt,G+I);for(let nt=0;nt<11;nt++){let Pt=.72+nt*.54;G<Pt&&j>=Pt&&(x(nt%2?164:198,66,.134,.047,"triangle"),x(903,287,.062,.019))}for(let nt of[7.54,8.11,9.296,10.698,11.04,11.295])G<nt&&j>=nt&&x(144,51,.139,.057);At.side<0&&G<5.83&&j>=5.83&&x(170,32,1.14,.05,"triangle"),G<9.51&&j>=9.51&&x(56,206,1.18,.043,"triangle");for(let[nt,Pt]of[[2,12.29],[0,13.676]])G<Pt&&j>=Pt&&Qt(nt);At.fire=j>=14.58&&j<14.903,At.view=pn(j,15.65,Lt),j>=Lt&&(At.auto=!1,At.fire=!1)}else{At.view+=Math.sign(At.desired-At.view)*Go(I*1.14,Math.abs(At.desired-At.view));let G=At.press;if(G){let j=G.t;if(G.t+=I,j<.34&&G.t>=.34&&(Qt(G.id),F(G.id)),G.t>=.773&&(At.press=null,At.queued!==-1)){let nt=At.queued;At.queued=-1,Ut(nt)}}}}function B(I,{kick:F,pressed:G,h:j,v:nt,dt:Pt,aspect:Bt,values:w}){let{time:v,elapsed:k,side:z,auto:$}=At,tt=bp(At.view),L=yt(v,St),W=null;for(let[O,vt]of[[2,12.29],[0,13.676]])v>vt-.49&&v<vt+.61&&(W={id:O,amt:pn(v,vt-.49,vt-.03)*(1-pn(v,vt+.151,vt+.61))});if(!$&&At.press){let{id:O,t:vt}=At.press;W={id:O,amt:pn(vt,0,.32)*(1-pn(vt,.431,.773))}}for(let O=0;O<4;O++){let vt=ot[O],Y=$?Mt[O]:w[O];vt.root.rotation.x=$r(vt.root.rotation.x,Y?-.637:.637,1-Math.exp(-Pt*31)),vt.indicator.material.color.setHex(Y?9699311:11361063)}let K=gt(v,z,W,F,G||At.fire,j,nt,k,tt);t.gloves.visible=!1;let D=((z<0?ti+Ho*Ur:Qs)+(z<0?-1:1)*Ur*Ho*hl((v-.84)/5.4))*(1-pn(v,5.74,7.18)),V=new ui(L[0],L[1]+D,L[2]),rt=new ui(L[3],L[4]+D,L[5]);V.y+=$n(k*3)*.007*(1-tt);let xt=new ui(0,-.091,.118+cl(0,.62/Bt-.865)),_t=yt(tt,[[0,V.x,V.y,V.z],[.24,.526,.178,.316],[.51,.319,.106,-.286],[.63,.164,.048,-.386],[.79,.031,-.037,-.287],[1,xt.x,xt.y,xt.z]]),zt=new ui(..._t);return I.position.copy(zt),I.lookAt(rt.lerp(new ui(0,-.091,-1.124),tt)),I.fov=$r(L[6]+Go(28,cl(0,1.17-Bt)*39),74,tt),I.updateProjectionMatrix(),K}let bt=[[.78,"\u8FDB\u5165\u7AD6\u4E95"],[6.32,"\u6500\u722C"],[8.204,"\u8E0F\u4E0A\u5E73\u53F0"],[10.24,"\u5165\u5EA7"],[11.71,"\u63E1\u6746"],[14.52,"\u62E8\u52A8\u5F00\u5173"],[15.68,"\u8BAD\u7EC3\u5C04\u51FB"],[Lt,"\u63A5\u7BA1\u5C04\u51FB\u53F0"]];function dt(){let I=bt.find(([F])=>At.time<F)?.[1]||"";return I==="\u6500\u722C"?At.side<0?"\u6CBF\u68AF\u4E0B\u964D":"\u6CBF\u68AF\u6500\u5347":I}return{state:At,draw:B,advance:ie,start:Gt,phase:dt,change:Ut,pick:ut,actor:E,seat:C,limbs:J,toggles:ot,finish:Lt,toggle(){At.desired=1-At.desired},stop(){At.active=At.auto=At.fire=!1,At.press=null},skip(){At.auto=!1,At.time=Lt,At.fire=!1,At.view=1,At.desired=1}}}function U1({group:n,mesh:t,box:e,disc:i,local:r,bake:s,ring:o,line:a,add:c,cushion:l,tex:h}){let f=new Ir,d=n(f),u=n(f),g=Math.PI*2,x=[-1,1],m=1316377,p=3422010,_=7566713,M=13156273,y=11895111,R=new Dn(16769993,2.7,3.1),C=new Dn(10084351,1.75,3.2),E=new Dn(16732710,0,3);R.position.set(-.62,.41,.005),C.position.set(.81,.31,-.44),E.position.set(0,.18,-1.26),f.add(R,C,E,new js(13548452,7370626,.87));function P(ft,gt,yt,St){o(0,0,yt,ft,gt,St,0)}function S(ft,gt,yt,St,At,Kt){let ut=new jr(ft,gt,7,32,At-St);c(ut,Kt,0,0,yt,1,1,1,0,0,St)}let b=new sn({color:2565154,map:h.lining,roughness:.78});t(d,new Xs(.828,4,64),b,0,0,-1.615);for(let[ft,gt,yt,St]of[[.826,.036,-1.597,m],[.872,.057,-1.55,_],[.905,.028,-1.472,p],[.94,.015,-1.41,M],[1.048,.047,-1.39,m],[1.176,.061,-1.39,_],[1.287,.043,-1.32,m],[.361,.014,-1.679,p],[.344,.005,-1.663,_]])P(ft,gt,yt,St);for(let ft=0;ft<40;ft++){let gt=g*ft/40;r(0,0,0,0,()=>{c(l,ft%5===1?5590597:4736322,0,1.509,-1.385,.226,.622,.182),e(m,0,1.207,-1.295,.176,.084,.036),e(ft%2?p:_,0,1.078,-1.38,.149,.115,.143),e(m,0,1.078,-1.304,.112,.09,.008);for(let yt=-2;yt<3;yt++)e(_,.019*yt,1.078,-1.295,.009,.083,.014);if(i(m,0,.872,-1.488,.025,.033,Math.PI/2),i(M,0,.872,-1.471,.014,.013,Math.PI/2),e(p,0,.872,-1.463,.019,.004,.002,0,0,ft*1.53),!(ft%5)){e(p,0,.589,-1.657,.031,.47,.042),e(_,.012,.589,-1.633,.005,.466,.011),e(m,0,.759,-1.619,.059,.13,.049),e(y,0,.746,-1.592,.057,.008,.011);for(let yt of x)i(_,0,.746+yt*.033,-1.588,.007,.014,Math.PI/2)}},0,gt)}for(let ft of x){for(let gt=0;gt<4;gt++)S(1.244+gt*.032,.013,-1.225,ft<0?1.87:.069,ft<0?3.104:1.27,[7820088,m,_,p][gt]);for(let gt=0;gt<7;gt++)e(m,ft*(1.074+gt*.04),.22,-1.143,.028,.746,.271),e(gt%3?p:_,ft*(1.074+gt*.04),.23,-.999,.022,.688,.021);for(let gt=0;gt<4;gt++){let yt=new ys([[.59,.754,-1.264],[.804,.623,-1.133],[.912,.419,-1.077],[1.04,.261,-.996],[1.068,-.204,-.957],[.895,-.502,-.864]].map(([St,At,Kt])=>new N(ft*(St+gt*.031),At,Kt+gt*.014)));c(new qs(yt,34,.013,8,!1),[7819579,2434601,_,3548968][gt],0,0,0)}for(let gt=0;gt<4;gt++){let yt=.242-gt*.129;e(p,ft*1.102,yt,-.867,.173,.031,.05);for(let St of x)i(_,ft*(1.102+St*.061),yt,-.84,.011,.016,Math.PI/2)}for(let gt=0;gt<5;gt++){let yt=.951+gt*.064;e(m,ft*yt,-.404,-.861,.058,.247,.082);for(let St=0;St<6;St++)e(St===2?y:_,ft*yt,-.313-St*.034,-.815,.049,.016,.021)}a(m,[ft*.264,-.57,-.84],[ft*.898,-.526,-.871],.103),a(_,[ft*.264,-.57,-.748],[ft*.898,-.526,-.779],.018),a(m,[ft*.882,-.47,-.912],[ft*.926,.567,-1.18],.055),e(3749170,ft*.574,-.491,-.883,.407,.137,.084);for(let gt=0;gt<15;gt++)e(gt%2?_:m,ft*(.409+gt*.024),-.49,-.831,.013,.119,.024)}s(d);for(let ft=0;ft<144;ft++)r(0,0,0,0,()=>{e(ft%12?_:16439434,0,.982,-1.414,ft%12?.008:.019,ft%6?.028:.058,.016,0,0,0,ft%6===0)},0,ft*g/144);s(u);let U=[],Z=[],et=[],st=[];function ht(ft,gt,yt,St,At,Kt,ut,Mt){let Lt=document.createElement("canvas");Lt.width=ut,Lt.height=Mt;let Gt=new ci(Lt);Gt.colorSpace=rn,Gt.anisotropy=4;let Ut=t(ft,new dn(At,Kt),new Fe({map:Gt}),gt,yt,St);return{c:Lt.getContext("2d"),map:Gt,face:Ut}}function ot(ft,gt){if(ft.title===gt)return;ft.title=gt;let{c:yt,map:St}=ft.surface;yt.fillStyle="#12181a",yt.fillRect(0,0,320,120),yt.font="bold 67px sans-serif",yt.fillStyle=ft.color,yt.textAlign="center",yt.fillText(gt,160,84,308),St.needsUpdate=!0}for(let ft of x){let gt=n(f,.746*ft,-.078,-1.094);gt.rotation.y=-ft*.42,st.push(gt),c(l,m,0,.017,-.056,.408,.931,.176),c(l,_,0,.022,.013,.386,.872,.046),e(p,0,.022,.032,.37,.842,.029);for(let yt of x)for(let St of x)i(m,yt*.164,St*.396+.024,.054,.012,.017,Math.PI/2),e(_,yt*.164,St*.396+.024,.064,.016,.004,.003,0,0,yt*.563);e(m,0,.18,.06,.319,.313,.055),e(8813935,0,.18,.089,.293,.284,.013),e(m,0,.18,.097,.279,.274,.019),U.push(ht(gt,0,.18,.109,.253,.248,384,384));for(let yt=0;yt<11;yt++)e(m,(yt-5)*.026,.371,.051,.023,.052,.031),e(yt===3||yt===4?16760164:yt%4?11070207:p,(yt-5)*.026,.371,.067,.017,.033,.007,0,0,0,yt%4!==0);for(let yt=0;yt<10;yt++){let St=(yt-4.5)*.028;e(m,St,-.012,.076,.027,.044,.031);let At=t(gt,new In(.019,.032,.009),new Fe,St,-.012,.096);et.push(At)}for(let yt of[0,1]){let St=-.123-.156*yt;e(m,0,St,.064,.298,.146,.059);let At=n(gt,0,St,.092),Kt=yt?"#b2e6ec":"#ffd698";Z.push({key:At,color:Kt,t:0,surface:ht(At,0,0,.036,.21,.078,320,120)});for(let ut of x)i(_,ut*.127,St,.098,.007,.014,Math.PI/2)}s(gt);for(let yt of Z.slice(-2))c(l,7828324,0,0,.014,.239,.116,.039),e(m,0,0,.031,.224,.102,.007),s(yt.key)}let mt=new Mi;function J(ft,gt,yt){return mt.setFromCamera({x:gt,y:yt},ft),Z.findIndex(St=>mt.intersectObject(St.surface.face,!1).length)}function wt({dt:ft,time:gt,pan:yt,tilt:St,trigger:At,heat:Kt,locked:ut,hits:Mt,kick:Lt,mark:Gt,burst:Ut,assist:Qt,zoom:ie,align:B,power:bt,bank:dt}){u.rotation.z=yt,E.intensity=Lt*Lt*2.62+(ut?.41+.33*Math.sin(gt*13):0),R.intensity=[1.34,2.7,4.67][bt];for(let F=0;F<et.length;F++){let G=F>=10,j=F%10,nt=G?Kt*10>j:At&&Lt*10>j;et[F].material.color.setHex(ut?16725266:nt?G?16754259:10352383:2700343)}let I=[Ut?"\u4E09\u8FDE\u53D1":"\u8FDE\u53D1",Qt?"\u8F85\u52A9":"\u624B\u52A8",ie?"\u8FD8\u539F":"\u653E\u5927",B?"\u5F52\u4F4D\u4E2D":"\u56DE\u4E2D"];return Z.forEach((F,G)=>{ot(F,I[G]),F.t=Math.max(0,F.t-ft),F.key.position.z=.092-.024*Math.min(1,F.t*18)}),U.forEach(({c:F,map:G},j)=>{let nt=j?"#f8bf73":"#90ebeb",Pt=192;F.fillStyle="#051317",F.fillRect(0,0,384,384),F.fillStyle=nt,F.textAlign="left",F.font="bold 35px monospace",F.fillText(j?"THERMAL":"AZ / EL",19,45),F.textAlign="right",F.fillText(j?ut?"HOLD":Gt?"HIT":"RDY":dt>0?"UP":"DN",364,45),F.strokeStyle=nt,F.lineWidth=3;for(let w=-13;w<=13;w++){let v=w*.103;F.beginPath(),F.moveTo(Pt+Math.sin(v)*122,226-Math.cos(v)*122),F.lineTo(Pt+Math.sin(v)*(w%3?130:143),226-Math.cos(v)*(w%3?130:143)),F.stroke()}let Bt=j?Kt*2.68-1.34:Math.atan2(Math.sin(yt),Math.cos(yt))*.425;F.lineWidth=8,F.strokeStyle=j&&Kt>.7?"#fa583b":nt,F.beginPath(),F.moveTo(Pt,226),F.lineTo(Pt+Math.sin(Bt)*116,226-Math.cos(Bt)*116),F.stroke(),F.textAlign="center",F.font="bold 48px monospace",F.fillText(j?Math.round(Kt*100)+" %":Math.round(180*Math.atan2(Math.sin(yt),Math.cos(yt))/Math.PI)+"\xB0",Pt,288),F.font="bold 33px monospace",F.fillText(j?"HITS   "+String(Mt).padStart(3,"0"):"EL   "+Math.round(St*180/Math.PI)+"\xB0",Pt,357),F.fillStyle="#080a122e";for(let w=0;w<384;w+=5)F.fillRect(0,w,384,2);G.needsUpdate=!0}),I}return{scene:f,banks:st,buttons:Z,pick:J,update:wt}}var hr=[["fans","\u5FAA\u73AF\u98CE\u673A",["\u4F4E\u901F","\u6807\u51C6","\u5F3A\u51B7"],"\u8C03\u6574\u4E09\u5904\u98CE\u673A\u548C\u5EA7\u8231\u6563\u70ED\u901F\u5EA6"],["foot","\u73AF\u5ECA\u5F15\u5BFC",["\u5173\u95ED","\u6D41\u52A8","\u5E38\u4EAE"],"\u67E5\u770B\u8D70\u5ECA\u5730\u677F\u4E24\u4FA7\u7684\u5F15\u5BFC\u706F"],["doors","\u611F\u5E94\u8231\u95E8",["\u81EA\u52A8","\u5168\u5F00"],"\u7EDF\u4E00\u63A7\u5236 16 \u6247\u5185\u8231\u95E8\u5E76\u6E05\u9664\u5355\u95E8\u5E38\u5F00"],["alarm","\u8B66\u62A5\u6F14\u7EC3",["\u89E3\u9664","\u6F14\u7EC3\u4E2D"],"\u5207\u6362\u7EA2\u8272\u8231\u706F\u4E0E\u95F4\u6B47\u63D0\u793A\u97F3"],["cart","\u673A\u52A1\u8F66",["\u5DE1\u903B","\u8DDF\u968F","\u5F85\u547D"],"\u53EC\u56DE\u968F\u884C\u4F19\u4F34\uFF0C\u6216\u8BA9\u5B83\u505C\u7559\u3001\u7EE7\u7EED\u5DE1\u903B"],["holo","\u5168\u606F\u68CB\u684C",["\u5173\u95ED","\u6295\u5F71\u4E2D"],"\u5728\u4E3B\u4F11\u606F\u8231\u6295\u5C04\u65CB\u8F6C\u7684\u8239\u4F53\u6A21\u578B"],["radio","\u8231\u5185\u7535\u53F0",["\u9759\u9ED8","\u661F\u6E2F","\u6DF1\u7A7A"],"\u5207\u6362\u4E24\u5957\u5408\u6210\u97F3\u4E50\u9891\u9053"],["light","\u8231\u5185\u7167\u660E",["\u591C\u822A","\u6807\u51C6","\u68C0\u4FEE"],"\u4E0E\u9A7E\u9A76\u53F0 01 \u53F7\u65CB\u94AE\u8054\u52A8"],["dish","\u5929\u7EBF\u4F3A\u670D",["\u5F52\u4F4D","\u626B\u63CF"],"\u8F6C\u52A8\u8239\u4F53\u4E0A\u65B9\u7684\u5706\u789F\u5929\u7EBF"],["beacons","\u822A\u884C\u706F",["\u5173\u95ED","\u5F00\u542F"],"\u5207\u6362\u5916\u58F3\u4E24\u8237\u7684\u8109\u51B2\u706F"],["lockers","\u8D27\u7BB1\u9501\u6263",["\u95ED\u5408","\u5168\u5F00","\u90E8\u5206\u5F00\u542F"],"\u8054\u52A8\u4E00\u3001\u4E8C\u3001\u4E09\u53F7\u8D27\u8231\u7684\u5DE5\u5177\u7BB1\u76D6"],["gear","\u8D77\u843D\u67B6",["\u6536\u8D77","\u653E\u4E0B"],"\u5728\u8239\u4F53\u5C55\u793A\u65F6\u6536\u653E\uFF0C\u8D77\u98DE\u65F6\u81EA\u52A8\u6536\u8D77"]];function N1({$:n,state:t,change:e,command:i}){let r=n("circuits"),s=[],o=n("waveform"),a=o.getContext("2d"),c=n("telemetry"),l=n("systemNote"),h=0,f=-1,d=-1,u=-1;for(let[y,[R,C,E,P]]of hr.entries()){let S=document.createElement("button");S.type="button",S.dataset.key=R,S.innerHTML="<i></i><strong>"+C+"</strong><span></span>",S.title=P;let b=()=>{f<0&&(l.textContent=P,h=performance.now()+3500)};S.onmouseenter=b,S.onfocus=b,S.onclick=()=>{e(R,(t[R]+1)%(R==="lockers"?2:E.length)),g(),x(C+"\u3000/\u3000"+E[t[R]])},r.append(S),s.push(S)}function g(){hr.forEach(([y,R,C],E)=>{let P=s[E],S=t[y];P.dataset.lit=S?"on":"off",P.lastElementChild.textContent=C[S],P.setAttribute("aria-label",R+" "+C[S])})}function x(y){c.textContent=y,h=performance.now()+3200}function m(y,R){let C=o.width,E=o.height;a.fillStyle="#051615",a.fillRect(0,0,C,E),a.strokeStyle="#173933",a.lineWidth=1,a.beginPath();for(let P=0;P<C;P+=21)a.moveTo(P,0),a.lineTo(P,E);for(let P=0;P<E;P+=21)a.moveTo(0,P),a.lineTo(C,P);a.stroke(),a.beginPath();for(let P=0;P<C;P++){let S=P*.023-y*3.941,b=E*.5+(Math.sin(S)*.32+Math.sin(S*2.489)*.167+Math.sin(S*6.72)*.103)*R;a.lineTo(P,b)}a.strokeStyle=t.alarm?"#ff9d71":"#8affca",a.lineWidth=2.5,a.shadowColor=a.strokeStyle,a.shadowBlur=7,a.stroke(),a.shadowBlur=0}function p(){f=0,d=-1,i("test")}function _(y,R){if(f>=0){f+=y;let E=Math.floor(f*3.6);if(d!==E)if(d>=0&&s[d].classList.remove("probe"),d=E,E>=hr.length)f=-1,d=-1,x("\u5DE1\u68C0\u5B8C\u6210\u3000/\u300012 \u8DEF\u54CD\u5E94"),l.textContent="\u8231\u95E8\u5E38\u5F00 "+R.pinned+"\u3000\xB7\u3000\u8D27\u7BB1\u5F00\u542F "+R.cases+"\u3000\xB7\u3000\u673A\u52A1\u8F66 "+R.location,i("done");else{let[P,S,b]=hr[E];s[E].classList.add("probe"),i("read"),c.textContent="\u5DE1\u68C0 "+String(E+1).padStart(2,"0")+"\u3000"+S+"\u3000"+b[t[P]],l.textContent=hr[E][3]}}if(R.now-u<.072&&u>0)return;u=R.now;let C=17+t.fans*6+t.dish*5+t.foot*2+t.alarm*4+t.light*3+t.holo*6+t.radio*2+t.beacons*2+R.doorMotion*1.2+R.thrust*.22+1.43*Math.sin(R.now*2.2);m(R.now,C),n("busLoad").textContent=Math.round(C)+"%",n("airSpeed").textContent=Math.round([341,944,2738][t.fans]+Math.sin(R.now*2.98)*9),f<0&&performance.now()>=h&&(c.textContent=R.unit+"\u3000"+hr[4][2][t.cart]+"\u3000/\u3000"+R.location,l.textContent="\u5185\u8231\u95E8 "+R.open+"/16\u3000\xB7\u3000\u8D27\u7BB1 "+R.cases+"/3\u3000\xB7\u3000\u5929\u7EBF "+Math.round(R.angle*57.296)+"\xB0")}n("selfCheck").onclick=p,n("shortJump").onclick=()=>i("jump");function M(y){g(),h=0,u=-1,s[11].disabled=y!=="model",n("shortJump").disabled=y!=="fly",n("shortJump").title=y==="fly"?"\u542F\u52A8\u4E0B\u4E00\u6BB5\u77ED\u7A0B\u8DC3\u8FC1":"\u5165\u5EA7\u9A7E\u9A76\u540E\u53EF\u7528",n("consoleSector").textContent=y==="model"?"\u6CCA\u4F4D":y==="hold"?"\u7532\u677F":"\u98DE\u884C\u6682\u505C"}return{active:M,update:g,log:x,refresh:_,get testing(){return f>=0}}}function F1(n){let t=n.createGain();t.gain.value=0,t.connect(n.destination);let e=n.createBuffer(1,n.sampleRate*3,n.sampleRate),i=e.getChannelData(0);for(let g=0;g<i.length;g++)i[g]=Math.random()*2-1;let r=n.createBufferSource(),s=n.createBiquadFilter(),o=n.createGain();r.buffer=e,r.loop=!0,r.connect(s).connect(o).connect(t),r.start(),s.type="lowpass",s.Q.value=2.6;let a=[46.3,47.03,132.68,219.27].map((g,x)=>{let m=n.createOscillator(),p=n.createGain();return m.type=x===1?"triangle":"sine",m.frequency.value=g,p.gain.value=.0078/(x+1),m.connect(p).connect(t),m.start(),{o:m,gain:p,v:g}}),c=0,l=0,h=0,f=null;function d(g,x,m){let p=n.createOscillator(),_=n.createGain(),M=n.currentTime;p.frequency.value=g,p.type="sine",_.gain.value=1e-5,_.gain.exponentialRampToValueAtTime(m,M+.06),_.gain.exponentialRampToValueAtTime(1e-5,M+x),p.connect(_).connect(t),p.start(),p.stop(M+x)}function u(g,x,m,p,_){let M=n.currentTime,y=[x,m,p,g.fans,_].join("/");if(f!==y&&(f=y,t.gain.setTargetAtTime(x?1:0,M,x?.2:.024),s.frequency.setTargetAtTime(_?1530:240+g.fans*136,M,.32),o.gain.setTargetAtTime(_?.172:(.016+.013*g.fans)*(m?1.9:1),M,.18),a.forEach(({o:R,gain:C,v:E},P)=>{R.frequency.setTargetAtTime(E*(_?1.87:P===2?.57+.42*g.fans:1),M,.31),C.gain.setTargetAtTime(P===3?p?.005:1e-5:.015/(P+1)*(m?1.94:1),M,.12)})),!!x){if(g.radio&&M>=c){let R=g.radio===1?[0,7,12,15,10,7,3,12,5,12,15,19,17,15,12,7]:[0,12,10,5,7,3,10,12,-2,5,12,14,5,12,10,7],C=g.radio===1?164.81:130.81;l%4===0&&d(C*.5*Math.pow(2,R[l%16]/12),2.1,.021),d(C*Math.pow(2,R[l%16]/12),1.54,.012),l++,c=M+(g.radio===1?.303:.549)}g.alarm&&M>=h&&(d(554,.36,.029),d(830,.32,.011),h=M+1.566)}}return u}function B1(n){let t=new Pi,e=[],i=[],r=79991;function s(){return r=r*16807%2147483647,r/2147483647}for(let h=0;h<3100;h++){let f=s()*Math.PI*2,d=.015+s()**1.54*.973,u=s(),g=s();for(let x of[0,1])e.push(Math.cos(f)*d,Math.sin(f)*d,u),i.push(g,x)}let o=new He;o.setAttribute("position",new fe(e,3)),o.setAttribute("trail",new fe(i,2));let a={phase:{value:0},strength:{value:0}},c=new Ro(o,new Zn({uniforms:a,transparent:!0,depthWrite:!1,blending:Pr,vertexShader:`
  attribute vec2 trail;uniform float phase,strength;varying vec4 tint;
  void main(){
   float index=trail.x;
   float d=1.-fract(position.z+phase*(.7+index*.86));
   float span=.01+strength*(.12+.34*index);
   float z=.031+d+span*trail.y;
   float alpha=strength*(.35+index*.75)*(1.-.88*trail.y)*smoothstep(.0,.04,d)*smoothstep(.0,.15,1.-d);
   tint=vec4(mix(vec3(.06,.35,.95),vec3(.87,1.,1.),index),alpha);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(230.*position.xy,-z*284.,1.);
  }`,fragmentShader:"varying vec4 tint;void main(){gl_FragColor=tint;}"}));c.frustumCulled=!1,t.add(c);let l=new zn(new dn(1900,1320),new Zn({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=position.xy/434.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float phase,strength;varying vec2 st;
   void main(){
    float dist=length(st),angle=atan(st.y,st.x);
    float r=dist+.027*sin(9.*angle+phase)+.019*sin(13.*angle-2.*phase);
    float ring=exp(-abs(r-.432)*5.);
    float light=ring*(.54+.36*cos(angle*33.+r*5.+phase)+.1*cos(angle*80.-phase));
    gl_FragColor=vec4(vec3(.002,.009,.036)+vec3(.012,.12,.32)*light,strength*.975);
   }`}));return l.position.z=-563,l.renderOrder=8,c.renderOrder=9,t.add(l),n.add(t),t.visible=!1,{cloud:t,show(h,f){t.visible=h>0,t.quaternion.copy(f.quaternion),a.strength.value=rl.smoothstep(h,.12,1.53)*(1-rl.smoothstep(h,3.43,4.51)),a.phase.value=.095*h+Math.max(0,h-1.06)*.783}}}function O1({hold:n,ship:t,cabinGroups:e,cabins:i,gear:r,dish:s,group:o,mesh:a,disc:c,box:l,add:h,local:f,bake:d,line:u,ring:g,ball:x,cushion:m,label:p,contact:_,coords:M,glowTex:y,walkable:R,navigate:C,tone:E,allowed:P}){let{sin:S,cos:b,PI:U,abs:Z,min:et,max:st,hypot:ht}=Math,ot=U/8,mt=3554368,J=1382943,wt=11974318,ft=13276228,gt=14142389,yt=12872237,St={fans:1,foot:1,doors:0,alarm:0,cart:0,holo:0,radio:0,light:1,dish:0,beacons:1,lockers:0,gear:0},At=[],Kt=[],ut=[],Mt=[],Lt=[],Gt=[],Ut=ct=>new Fe({color:ct}),Qt=(ct,Dt,Yt,$t,se,pe,ze,Ot)=>{let be=a(ct,m,Dt,Yt,$t,se);return be.scale.set(pe,ze,Ot),be},ie=(ct,Dt,Yt)=>ct+Math.max(-Yt,Math.min(Dt-ct,Yt)),B=new Mi;function bt(ct,Dt,Yt,$t,se,pe,ze=.45){let Ot=new Ao(new Ws({map:y,color:se,transparent:!0,depthWrite:!1,blending:Pr,opacity:ze}));return Ot.scale.setScalar(pe),Ot.position.set(Dt,Yt,$t),ct.add(Ot),Ot}let dt=(ct,Dt,Yt,$t,se)=>{let pe=o(ct,Dt,Yt,$t);return pe.name=se,pe};for(let ct=0;ct<16;ct++){let Dt=e[ct],$t=dt(Dt,0,0,-8.14,"Bay door "+(ct+1)),se=[],pe=Ut(14718277);for(let Ot of[-1,1]){let be=dt($t,Ot*.471,0,0,"Slide");l(mt,0,1.345,0,.946,2.462,.084);for(let Xe of[-1,1])f(0,0,0,Xe===1?0:U,()=>{l(9472638,0,1.354,.043,.914,2.35,.023);for(let Ae of[.576,1.584,2.136]){l(J,0,Ae,.056,.768,.534,.009),l(Ae===1.584?6776419:10656653,0,Ae,.063,.718,.478,.013);for(let Ri of[-1,1])for(let T of[-1,1])c(wt,.319*Ri,Ae+.203*T,.072,.015,.006,U/2)}l(2434598,0,1.074,.056,.91,.28,.014);for(let Ae=-4;Ae<=4;Ae++)l(Ae%2?7565155:ft,Ae*.096,1.074,.067,.045,.245,.012,0,0,-Ot*Xe*.384);l(J,-Ot*Xe*.434,1.273,.061,.058,2.253,.013);for(let Ae=-2;Ae<=2;Ae++)l(mt,0,.609+Ae*.056,.071,.424,.024,.009)});d(be),se.push(be);for(let Xe of[-1,1]){let Ae=dt($t,Ot*1.108,1.295,Xe*.176,"Intercom");Ae.rotation.y=Xe>0?0:U,l(3290678,0,0,0,.195,.342,.074),l(wt,0,0,.043,.162,.297,.018),l(J,0,.008,.061,.138,.26,.023);for(let Ri=-1;Ri<=1;Ri++)l(5593434,Ri*.037,.02,.073,.019,.071,.012);Qt(Ae,pe,0,.093,.078,.104,.035,.023),Qt(Ae,pe,0,-.076,.084,.083,.068,.031),d(Ae),ut.push({key:Ae,i:ct,action:"door"})}}for(let Ot of[-1,1]){let be=Ot*.468;p(se[Ot===1?1:0],"BAY  "+String(ct+1).padStart(2,"0"),0,1.61,.08,.624,.152),Qt($t,pe,be,2.493,.192,.498,.022,.026)}At.push({i:ct,leaf:se,pilot:pe,t:0,pin:!1,open:!1});let ze=Ut(7854571);for(let Ot of[-1,1])for(let be=-3;be<=3;be++)Qt(Dt,ze,be*.323,.148,-6.84+Ot*.789,.225,.009,.042);Gt.push(ze)}for(let ct of[1,6,15]){let Dt=dt(e[ct],-.28,.93,-i[ct][3]+.667,"Equipment locker");l(mt,0,.049,0,1.235,.105,1.004);for(let se of[-1,1])l(8746074,se*.582,.312,0,.067,.557,1.01),l(9271133,0,.312,se*.475,1.168,.557,.074),l(J,se*.388,.309,.523,.116,.574,.043),l(wt,se*.388,.477,.556,.152,.088,.07),l(mt,se*.388,.477,.603,.052,.038,.015);p(Dt,"FREIGHT  /  "+(ct===15?"01":ct===1?"02":"03"),0,.326,.524,.551,.113);for(let se=-3;se<=3;se++){let pe=se*.146;c(se%2?8161156:7230273,pe,.398,0,.067,.597,U/2);for(let ze of[-1,1])c(ft,pe,.398,.297*ze,.071,.063,U/2);c(8046821,pe,.398,.337,.047,.012,U/2,0,0,!0)}d(Dt);let Yt=dt(Dt,0,.59,-.473,"Hinged cover");l(6705980,0,.047,.47,1.26,.13,1.029);for(let se of[-1,1])l(J,se*.391,.055,.468,.116,.16,1.048),l(wt,se*.391,.05,.987,.141,.125,.075),c(mt,se*.389,0,0,.059,.307,0,0,U/2);l(2303785,0,-.024,.478,1.105,.028,.851);for(let se=-5;se<=5;se++)l(4802365,se*.09,-.044,.47,.04,.032,.751);l(16768416,0,-.059,.798,.844,.023,.044,0,0,0,!0),d(Yt);let $t=Ut(16757845);Qt(Dt,$t,0,.48,.55,.145,.046,.046),Kt.push({i:ct,lid:Yt,light:$t,t:0,open:!1}),ut.push({key:Dt,i:ct,action:"case"})}for(let ct of[4,12,9]){let Dt=-i[ct][3]+.596,Yt=dt(e[ct],0,1.47,Dt,"Pressure check"),$t=dt(Yt,0,0,0,"Index collar"),se=[];g(0,0,0,.856,.046,mt,0);for(let pe=0;pe<12;pe++)f(0,0,0,0,()=>{l(pe%3?wt:ft,0,.856,.033,.133,.065,.045)},0,pe*U/6);d($t);for(let pe=0;pe<12;pe++){let ze=pe*U/6,Ot=Ut(7559731);Qt(Yt,Ot,.997*S(ze),.997*b(ze),.047,.103,.057,.042).rotation.z=-ze,se.push(Ot)}Lt.push({i:ct,hub:$t,lights:se,time:-1}),ut.push({key:Yt,i:ct,action:"seal"})}let I=dt(e[0],-1.236,0,-10.472,"Freight hoist");for(let ct of[-1,1])l(J,-.274,1.577,.37*ct,.116,2.924,.101),c(wt,-.189,1.574,.371*ct,.039,2.934),u(ft,[-.107,.3,ct*.37],[-.107,2.926,ct*.37],.016);l(mt,-.23,2.97,0,.329,.22,.995),d(I);let F=dt(I,0,.16,0,"Lift pallet");l(9271133,0,.38,0,.593,.62,.847),l(mt,0,.055,0,.764,.103,1.021);for(let ct of[-1,1])l(J,0,.421,ct*.349,.637,.666,.114),l(wt,.331,.506,ct*.349,.037,.104,.131),u(mt,[-.242,.075,ct*.454],[-.242,1.002,ct*.454],.052),l(ft,.374,.08,ct*.294,.038,.081,.236);p(F,"CARGO  /  LIFT",.304,.365,0,.534,.114,U/2),d(F);let G=Ut(7532236);Qt(F,G,.327,.56,0,.028,.032,.171);let j=dt(e[0],0,1.54,-11.98,"Hoist call");l(J,0,0,0,.735,.456,.156),l(7499107,0,0,.092,.68,.406,.046),l(mt,0,-.064,.124,.475,.127,.038);for(let ct=-3;ct<=3;ct++)l(ct%2?ft:J,ct*.052,-.063,.144,.035,.089,.022,0,0,-.32);p(j,"LIFT   /   01",0,.117,.13,.584,.102),Qt(j,G,0,-.058,.173,.147,.073,.02),d(j),ut.push({key:j,i:0,action:"lift"},{key:F,i:0,action:"lift"});let nt={high:!1,height:0},Pt=[],Bt=Ut(15315293),w={mode:0},v=dt(e[5],0,1.377,-i[5][3]+.422,"Ramp call");l(J,0,0,0,.799,.475,.132),l(6972249,0,0,.08,.726,.432,.056),p(v,"RAMP   /   06",0,.108,.111,.575,.113);for(let ct=-1;ct<=1;ct++)Qt(v,Bt,ct*.157,-.072,.14,.123,.084,.052);d(v),ut.push({key:v,i:5,action:"ramp"});for(let ct=0;ct<13;ct++){let Dt=Ut(7445431);for(let Yt of[-1,1])Qt(e[5],Dt,Yt*.744,.165,-8.875-ct*.211,.071,.017,.157);Pt.push(Dt)}let k=dt(n,-1.85,.141,2.08,"K-7 Service crawler"),z=o(k),$=Ut(8845055),tt=[];h(m,mt,0,.181,0,.347,.24,.398),h(m,yt,0,.265,0,.388,.13,.434),h(m,gt,0,.328,0,.323,.076,.405);for(let ct of[-1,1]){l(J,0,.195,ct*.216,.283,.112,.039);for(let Dt=-3;Dt<=3;Dt++)l(wt,Dt*.033,.184,ct*.244,.012,.068,.024);l(J,ct*.173,.342,.037,.044,.032,.261),l(mt,ct*.151,.295,.22,.019,.077,.031),c(J,ct*.134,.402,-.124,.029,.176),c(wt,ct*.134,.47,-.124,.017,.166),c(ft,ct*.134,.544,-.124,.031,.028),u(mt,[ct*.133,.356,.13],[ct*.133,.469,-.131],.021);for(let Dt=-3;Dt<=3;Dt++)l(J,ct*.2,.267,Dt*.042,.02,.082,.013);for(let Dt of[-1,1]){let Yt=o(k,ct*.188,.109,Dt*.131);tt.push(Yt)}}c(J,0,.413,-.035,.092,.115);for(let ct=-2;ct<=2;ct++)c(wt,0,.411+.022*ct,-.035,.097,.007);c(mt,-.133,.498,.148,.022,.322),c(yt,-.133,.688,.148,.019,.061),d(z);for(let ct of tt){c(J,0,0,0,.102,.119,0,0,U/2);for(let Dt=0;Dt<13;Dt++)f(0,0,0,0,()=>l(mt,0,.099,0,.13,.019,.023),Dt*U/6.5);c(wt,0,0,0,.067,.132,0,0,U/2),c(10114857,0,0,0,.041,.145,0,0,U/2),l(mt,0,0,0,.154,.017,.051),d(ct)}let L=dt(z,0,.555,-.062,"Optic");h(m,gt,0,0,0,.408,.193,.269),h(m,J,0,.004,-.103,.387,.159,.102);for(let ct of[-1,1])c(mt,ct*.19,0,0,.075,.055,0,0,U/2),c(yt,ct*.221,0,0,.051,.026,0,0,U/2),c(wt,ct*.092,0,-.157,.059,.031,U/2),c(J,ct*.092,0,-.175,.049,.013,U/2),Qt(L,$,ct*.092,0,-.191,.075,.036,.016),bt(L,ct*.092,0,-.207,4450047,.201,.34),l(J,ct*.145,.101,.002,.054,.017,.111);for(let ct=-2;ct<=2;ct++)l(mt,ct*.043,.098,0,.02,.012,.131);d(L),p(z,"K  07",0,.273,.226,.24,.059),p(z,"K  07",0,.273,-.226,.24,.059,U),_(k,0,0,.726,.75,.009);let W=bt(z,-.133,.714,.148,16749885,.19,.7),K=[[-2.37,2.917],[.23,4.04],...Array.from({length:17},(ct,Dt)=>M(Dt+8,6.84)),[0,3.41],[-1.85,2.08]],X=0,D=[],V=5.8,rt=0,xt=0,_t=!1,zt=[100,100];function O(ct){if(St.cart=ct,D=[],rt=0,xt=.65,V=0,zt=[100,100],!ct){let Dt=1/0;K.forEach(([Yt,$t],se)=>{let pe=ht(Yt-k.position.x,$t-k.position.z);pe<Dt&&(X=se,Dt=pe)})}E(576,953,.113,.042),E(1120,725,.22,.022)}function vt(ct,Dt,Yt){V=st(0,V-ct),rt-=ct,xt=st(0,xt-ct);let $t=k.position,se=[$t.x,$t.z],pe=ht(Yt.x-$t.x,Yt.z-$t.z);if(St.cart===0&&V<=0&&!D.length){let be=K[X];D=C(se,be),X=(X+1)%K.length,D.length||(V=.85)}if(St.cart===1&&rt<=0&&(pe<1.1&&R(se,[Yt.x,Yt.z],0)?D=[]:(!D.length||ht(Yt.x-zt[0],Yt.z-zt[1])>.87)&&(zt=[Yt.x,Yt.z],D=C(se,zt)),rt=.46),D.length){let[be,Xe]=D[0],Ae=ht(be-$t.x,Xe-$t.z),T=Math.atan2($t.x-be,$t.z-Xe)-k.rotation.y,H=Math.atan2(S(T),b(T));k.rotation.y+=Math.max(-ct*5,et(ct*5,H));let Q=et(Ae,ct*(St.cart===1?2.653:1.163)*st(.1,b(H)));if(St.cart===1&&D.length===1&&(Q=et(Q,st(0,pe-.978))),Q>0){let lt=$t.x+(be-$t.x)*Q/Ae,q=$t.z+(Xe-$t.z)*Q/Ae;if(P(lt,q)){$t.x=lt,$t.z=q;for(let Ct of tt)Ct.rotation.x-=Q/.11}else D=[]}(Ae<.008||Ae<=Q+1e-4)&&(D.shift(),!D.length&&St.cart===0&&(V=X===0?5:X%4===0?1.46:.18))}let ze=pe<2.54;ze&&!_t&&(xt=.7,E(462,613,.126,.016)),_t=ze;let Ot=Math.atan2($t.x-Yt.x,$t.z-Yt.z)-k.rotation.y;L.rotation.y=ie(L.rotation.y,ze?Math.atan2(S(Ot),b(Ot)):.39*S(Dt*1.219),ct*4.71),L.rotation.x=.071*S(Dt*1.518)+(ze?.325:0)+.168*S(xt*13),L.rotation.z=ze?.084*S(Dt*1.69):0,z.position.y=.005*S(Dt*(D.length?18:2)),$.color.setHex(St.cart===1?7405502:St.cart===2?16754256:8845055),W.material.opacity=.86*(.57+.43*b(Dt*6))}let Y=o(t);Y.name="Running lights";for(let ct of[-1,1])for(let[Dt,Yt,$t]of[[4.49,1.067,-19.52],[12.408,.882,3.4],[8.575,1.072,9.598]]){let se=ct<0?16202523:5373922,pe=a(Y,x,Ut(se),Dt*ct,Yt,$t);pe.scale.set(.085,.081,.081);let ze=bt(Y,Dt*ct,Yt+.13,$t,se,1.056);Mt.push({jewel:pe,glowLight:ze,s:ct}),c(mt,Dt*ct,Yt-.079,$t,.137,.098)}d(Y);let Tt=0,Et=0,pt=0,Nt=0;function kt(ct,Dt,Yt){let $t=pt;pt=ie(pt,Yt==="model"&&St.gear?1:0,ct*.857),r.scale.y=.074+.926*pt*pt*(3-2*pt),r.position.y=-1.743*(1-r.scale.y),r.visible=Yt==="model"&&pt>.01;let se=Tt;St.dish&&(Et+=ct*.686),Tt=ie(Tt,St.dish?S(Et)*1.208:0,ct*.92),s.rotation.y=-.48+Tt;for(let{jewel:pe,glowLight:ze,s:Ot}of Mt){pe.visible=ze.visible=!!St.beacons;let be=Math.pow(.5+.5*S(Dt*3.25+Ot*.39),8);ze.material.opacity=.125+be*.798,pe.material.color.setHex(St.alarm?16010270:Ot<0?16202523:5373922),ze.material.color.copy(pe.material.color)}return{motion:se!==Tt||$t!==pt,lamps:!!St.beacons}}function le(ct,Dt){let Yt=Kt.find($t=>$t.i===ct);return Yt.open=Dt??!Yt.open,St.lockers=Kt.every($t=>$t.open)?1:Kt.some($t=>$t.open)?2:0,Yt.open?"\u8D27\u7BB1\u5DF2\u89E3\u9501":"\u8D27\u7BB1\u5DF2\u5408\u62E2"}function Ne(ct){let Dt=Lt.find(Yt=>Yt.i===ct);return Dt.time=0,E(272,856,.326,.043),"\u6C14\u5BC6\u81EA\u68C0\u8FDB\u884C\u4E2D"}function Ci(ct){let Dt=At[ct];return Dt.pin=!Dt.pin,E(337,736,.091,.034),i[ct][0]+(Dt.pin?" \xB7 \u4FDD\u6301\u5F00\u542F":St.doors?" \xB7 \u5168\u8239\u5E38\u5F00\u4E2D":" \xB7 \u6062\u590D\u611F\u5E94")}function _i(ct,Dt){if(ct==="door")return Ci(Dt);if(ct==="case")return le(Dt);if(ct==="seal")return Ne(Dt);if(ct==="lift")return nt.high=!nt.high,E(nt.high?63:172,nt.high?172:63,1.875,.032,"triangle"),nt.high?"\u8D27\u68AF\u4E0A\u884C":"\u8D27\u68AF\u4E0B\u884C";if(ct==="ramp")return w.mode=(w.mode+1)%3,["\u767B\u8239\u5F15\u5BFC\u5DF2\u5173\u95ED","\u767B\u8239\u65B9\u5411 \xB7 \u8DDF\u968F\u84DD\u706F","\u79BB\u8239\u65B9\u5411 \xB7 \u8DDF\u968F\u7425\u73C0\u706F"][w.mode];if(ct==="cart")return O((St.cart+1)%3),["\u673A\u52A1\u8F66\u5F00\u59CB\u5DE1\u903B","\u673A\u52A1\u8F66\u6B63\u5728\u8DDF\u968F","\u673A\u52A1\u8F66\u539F\u5730\u5F85\u547D"][St.cart]}function ha(ct,Dt,Yt,$t){B.setFromCamera({x:Dt,y:Yt},ct);let[se,pe]=Mr($t.x,$t.z),ze=null,Ot=6;function be(Xe,Ae,Ri){let T=B.intersectObject(Xe,!0)[0];T&&T.distance<Ot&&(Ot=T.distance,ze=[Ae,Ri])}if(pe>5.08)for(let Xe of ut)Xe.i===se&&(Xe.action==="door"||pe>8.14)&&be(Xe.key,Xe.action,se);return $t.distanceTo(k.position)<3.5&&R([$t.x,$t.z],[k.position.x,k.position.z],0)&&be(k,"cart",0),ze}function Mr(ct,Dt){let Yt=(Math.round(Math.atan2(ct,-Dt)/ot)+16)%16;return[Yt,ct*S(Yt*ot)-Dt*b(Yt*ot)]}function Hr(ct,Dt,Yt,$t,se,pe){se||vt(ct,Dt,Yt);let ze=nt.height;nt.height=ie(nt.height,Number(nt.high),ct*.551),F.position.y=.16+1.787*nt.height**2*(3-2*nt.height),G.color.setHex(ze!==nt.height?16756298:7532236),Bt.color.setHex([6912119,8770815,16758354][w.mode]),Pt.forEach((Ot,be)=>{Ot.color.copy(Bt.color).multiplyScalar(w.mode===0?.211:.16+.96*Math.pow(.5+.5*b(Dt*5.43+be*(w.mode===1?1:-1)*.788),3))}),Nt+=ct*[.36,1,2.9][St.fans];for(let Ot of At){let Xe=function(H,Q,lt){let q=H.x*S(be)-H.z*b(be),Ct=H.x*b(be)+H.z*S(be);return Z(q-8.14)<Q&&Z(Ct)<lt},be=Ot.i*ot,Ae=!!St.doors||Ot.pin||!se&&(Xe(Yt,1.826,1.128)||Xe(k.position,1.649,.86)||Xe($t,1.072,1.09));Ot.open!==Ae&&(!se&&Xe(Yt,2.45,2.19)&&E(Ae?121:274,Ae?372:107,.38,.025,"triangle"),Ot.open=Ae);let Ri=Ot.t;if(Ot.t=ie(Ot.t,Ae?1:0,ct*(Ae?2.985:1.722)),Ot.t!==Ri){let H=Ot.t*Ot.t*(3-2*Ot.t);for(let Q=0;Q<2;Q++)Ot.leaf[Q].position.x=(2*Q-1)*(.471+.823*H),Ot.leaf[Q].scale.x=1-.425*H,Ot.leaf[Q].visible=H<.999;!Ot.t&&Xe(Yt,3.5,1.412)&&E(148,51,.13,.028)}Ot.pilot.color.setHex(Ot.pin?10344703:Ot.t===1?7990954:Ot.t===0?14719051:16763488);let T=St.foot===0?0:St.foot===2?.87:.129+.9*Math.pow(.5+.5*b(Dt*3.497-Ot.i*U*.375),4);Gt[Ot.i].color.setHex(St.alarm?16735282:7858431).multiplyScalar(St.alarm?.6+.39*S(Dt*4):T)}for(let Ot of Kt)Ot.t=ie(Ot.t,Number(Ot.open),ct*1.08),Ot.lid.rotation.x=-1.741*Ot.t*Ot.t*(3-2*Ot.t),Ot.light.color.setHex(Ot.t===1?8515046:Ot.t?16739377:16757845);for(let Ot of Lt)Ot.time>=0&&Ot.time<3&&(Ot.time=et(3,Ot.time+ct),Ot.hub.rotation.z=Ot.time*U/1.5,Ot.lights.forEach((be,Xe)=>be.color.setHex(Ot.time*4>Xe?7600333:4341307)),Ot.time===3&&(pe(i[Ot.i][0]+" \xB7 \u6C14\u5BC6\u6B63\u5E38"),E(519,889,.227,.046)))}function mo(ct,Dt){if(ct==="cart"&&O(Dt),ct==="doors")for(let Yt of At)Yt.pin=!1;if(ct==="lockers")for(let Yt of Kt)le(Yt.i,!!Dt);St[ct]=Dt}return{state:St,change:mo,cycle:_i,deck:Hr,outside:kt,hit:ha,rover:k,cases:Kt,bayDoors:At,hatches:Lt,lift:nt,ramp:w,get spin(){return Nt},get angle(){return Tt},get legs(){return pt}}}function z1({cabin:n,group:t,mesh:e,box:i,disc:r,local:s,bake:o,ring:a,line:c,add:l,cushion:h,ball:f,tex:d}){let u=Math.PI,g=[-1,1],x=16772561,m=2435115,p=9605772,_=1053720,M=5658977,y=12236203,R=[],C=[],E=t(n);E.name="Flight control console";let P=[["CABIN","\u8231\u5185\u7167\u660E",["\u591C\u822A","\u6807\u51C6","\u68C0\u4FEE"],"\u8C03\u8282\u8231\u5185\u5DE5\u4F5C\u706F\uFF0C\u5F71\u54CD\u9A7E\u9A76\u8231\u4E0E\u6B65\u884C\u7532\u677F",1],["SCOPE","\u96F7\u8FBE\u91CF\u7A0B",["200 m","500 m","900 m"],"\u6539\u53D8\u4E2D\u592E\u5706\u5F62\u96F7\u8FBE\u7684\u663E\u793A\u8303\u56F4",1],["TRIM","\u8F6C\u5411\u54CD\u5E94",["\u5E73\u7A33","\u7075\u654F"],"\u6539\u53D8\u8F6C\u5411\u901F\u5EA6\u4E0E\u81EA\u52A8\u56DE\u6B63\u7684\u529B\u5EA6",0],["DRIVE","\u5DE1\u822A\u63A8\u529B",["\u4F4E\u901F","\u5DE1\u822A","\u9AD8\u901F"],"\u8BBE\u5B9A\u677E\u5F00\u52A0\u901F\u952E\u540E\u7684\u5DE1\u822A\u901F\u5EA6",1],["GRID","\u80FD\u6E90\u5206\u914D",["\u5747\u8861","\u62A4\u76FE","\u63A8\u8FDB"],"\u9009\u62E9\u62A4\u76FE\u6062\u590D\u6216\u63A8\u8FDB\u50A8\u80FD\u4F18\u5148",0],["PULSE","\u8109\u51B2\u6A21\u5F0F",["\u8FDE\u53D1","\u77ED\u70B9\u5C04"],"\u5207\u6362\u865A\u6784\u5149\u675F\u7684\u8FDE\u53D1\u6216\u4E09\u6B21\u8109\u51B2",0],["TRACK","\u7784\u51C6\u8F85\u52A9",["\u624B\u52A8","\u8F85\u52A9"],"\u5207\u6362\u8BAD\u7EC3\u65E0\u4EBA\u673A\u7684\u65B9\u5411\u8F85\u52A9",1],["HUD","\u98DE\u884C\u663E\u793A",["\u7CBE\u7B80","\u5B8C\u6574"],"\u5207\u6362\u98DE\u884C\u6807\u8BB0\u4E0E\u8FB9\u7F18\u65B9\u5411\u63D0\u793A",1]],S=P.map(L=>L[4]),b=[[0,0,"NIT"],[0,1,"STD"],[0,2,"INS"],[1,0,"200"],[1,1,"500"],[1,2,"900"],[2,0,"LO"],[2,1,"HI"],[-1,0,"RST"],[-1,1,"RST"],[3,0,"17"],[3,1,"32"],[3,2,"56"],[4,0,"BAL"],[4,1,"DEF"],[4,2,"AUX"],[5,0,"RPT"],[5,1,"3X"]],U=[],Z=[];function et(L,W,K,X,D,V){let rt=t(E,X,D,V);rt.userData={control:L,w:W,h:K},C.push(rt)}function st(L){if(L===37)return"\u6307\u793A\u706F\u81EA\u68C0";if(L>=26){let[X,D,V]=hr[L-26];return D+" \xB7 "+V[At(L-26)]}if(L<8){let X=P[L];return X[1]+" \xB7 "+X[2][S[L]]}let[W,K]=b[L-8];return W===-1?(K?"\u53F3\u4FA7 05 \u2013 08":"\u5DE6\u4FA7 01 \u2013 04")+" \xB7 \u6062\u590D\u9ED8\u8BA4":P[W][1]+" \xB7 "+P[W][2][K]}function ht(L){return L<0?"\u70B9\u51FB\u4EEA\u8868\u63A7\u4EF6\u3000\xB7\u30001 \u2013 8 \u4E3B\u63A7\u3000\xB7\u3000\u5E95\u6392\u4E3A\u5168\u8239\u7CFB\u7EDF":L===37?"\u6307\u793A\u706F\u81EA\u68C0\u3000\xB7\u3000\u77ED\u6682\u70B9\u4EAE\u6307\u793A\u706F\uFF0C\u4FDD\u6301\u6240\u6709\u8BBE\u7F6E":L>=26?st(L)+"\u3000"+hr[L-26][3]:L<8?st(L)+"\u3000"+P[L][3]:"\u9884\u8BBE\u3000/\u3000"+st(L)}function ot(L,W,K,X,D,V,rt=512,xt=256){let _t=document.createElement("canvas");_t.width=rt,_t.height=xt;let zt=new ci(_t);zt.colorSpace=rn,zt.anisotropy=4;let O=e(L,new dn(W,K),new Fe({map:zt}),X,D,V);return{ctx:_t.getContext("2d"),texture:zt,face:O}}let mt=new Dn(16768956,1,3.5);mt.position.set(-.578,.287,.055),n.add(mt);let J=new Dn(11656703,1.56,2.88);J.position.set(.859,.036,-.535),n.add(J);let wt=new Dn(16739120,0,3.51);wt.position.set(0,.56,-1.725),n.add(wt);let ft=[],gt=[];i(3158838,0,-1.509,-1.647,3.78,1.098,.147),i(m,0,-1.572,-1.448,2.47,.642,.175);for(let L=-5;L<=5;L++){let W=L*.211;i(_,W,-1.477,-1.336,.199,.35,.05);for(let K=0;K<8;K++)i(K%3?M:m,W,-1.357-K*.03,-1.303,.16,.013,.018);for(let K of g)r(p,W+.079*K,-1.626,-1.302,.009,.027,u/2)}for(let L of g){i(p,L*1.237,-1.246,-1.348,.059,.648,.149),i(m,L*.681,-1.282,-1.345,.891,.028,.145);for(let W=0;W<8;W++)i(m,L*(1.372+W*.056),-1.278,-1.43,.04,.754,.241)}i(_,0,-.744,-1.361,1.991,.598,.383),i(m,0,-.726,-1.165,1.913,.573,.032);for(let L of g){i(7632758,L*.506,-.43,-1.338,.959,.033,.351),i(9737099,L*.506,-.412,-1.213,.919,.011,.061),i(_,L*.506,-.411,-1.36,.836,.013,.161);for(let W=0;W<37;W++)i(6316897,L*(.114+W*.022),-.401,-1.36,.006,.009,.148);for(let W=0;W<8;W++)r(m,L*(.109+W*.119),-.405,-1.214,.008,.006);for(let W=0;W<4;W++)i(W%2?13872745:_,L*(.898+W*.019),-.443,-1.126,.015,.013,.007,0,0,-.417)}for(let L of g){i(p,0,-.732+L*.292,-1.154,1.943,.016,.036),i(M,L*.948,-.742,-1.153,.028,.583,.044);for(let K=0;K<16;K++)i(m,L*(.248+K*.042),-.449,-1.237,.029,.052,.117);for(let K=0;K<9;K++){let X=L*(.242+K*.081);i(_,X,-.888,-1.127,.072,.12,.067);let D=L<0?8-K:K+9,[V,rt,xt]=b[D],_t=t(E,X,-.912,-1.088);_t.name="Preset "+D,U[D]={key:_t,time:0};let zt=V<0?10301981:[5328715,3097165,5586993,3228495,6310971,4797226][V];e(_t,h,new sn({map:d.metal,roughness:.5,color:zt})).scale.set(.061,.066,.044);let O=ot(_t,.051,.035,0,0,.023,126,80);O.ctx.fillStyle=V<0?"#642415":"#171b1d",O.ctx.fillRect(0,0,126,80),O.ctx.font="bold 61px monospace",O.ctx.textAlign="center",O.ctx.fillStyle="#fff2d8",O.ctx.fillText(xt,63,62,114),Z[D]=e(E,new In(.038,.012,.014),new Fe,X,-.858,-1.087),et(D+8,.078,.129,X,-.904,-1.057),r(_,X,-.99,-1.108,.027,.062,u/2),r(p,X,-.99,-1.067,.021,.025,u/2)}let W=t(E,L*1.141,-.712,-1.273);W.rotation.y=-L*.347,s(L*1.141,-.712,-1.273,-L*.347,()=>{i(m,0,0,0,.409,.534,.316),i(_,0,0,.169,.373,.497,.036);for(let K=0;K<2;K++){let X=(K-.5)*.17,D=t(W,X,.141,.225);D.name="Needle "+gt.length,gt.push(D),e(D,new In(.004,.054,.003),new Fe({color:K?10480639:16758629}),0,.018,0),r(p,X,.141,.227,.008,.016,u/2),a(X,.141,.206,.071,.011,p,0),r(_,X,.141,.205,.064,.019,u/2);for(let V=-5;V<=5;V++)s(X,.141,0,0,()=>i(x,0,.049,.221,.003,.009,.003,0,0,0,!0),0,V*.407);for(let V=0;V<3;V++)r(p,X,-.103-V*.045,.209,.016,.044,u/2),i(V===1?16737342:7576765,X+.05,-.103-V*.045,.204,.019,.026,.016,0,0,0,!0)}for(let K=0;K<7;K++)i(3683630,(K-3)*.041,.007,.199,.036,.045,.034),i(K%3?x:5548266,(K-3)*.041,.007,.219,.026,.036,.011,0,0,0,!0)});for(let K=0;K<4;K++){let X=L<0?3-K:4+K,D=L*(.309+K*.178),V=-.637,rt=[0,1,3,4].includes(X),xt=X===5?15164724:X===3?13217401:12696753;i(_,D,V,-1.136,.17,.349,.042),i(X%3?4210754:4605766,D,V,-1.113,.155,.334,.019);for(let Y of g)for(let Tt of g)r(y,D+Y*.064,V+Tt*.152,-1.096,.008,.013,u/2),i(m,D+Y*.064,V+Tt*.152,-1.089,.011,.002,.002,0,0,Y*.66);let _t=ot(E,.145,.088,D,-.538,-1.095,304,180);ft[X]=_t;let zt=t(E,D,-.676,-1.085);zt.name="Control "+X;let O;if(rt){r(m,D,-.676,-1.101,.066,.02,u/2);for(let Y=-5;Y<=5;Y++)s(D,-.676,0,0,()=>i(x,0,.058,-1.084,.002,.009,.003),0,Y*.426);O=()=>{r(p,0,0,.029,.048,.058,u/2),r(_,0,0,.057,.039,.017,u/2);for(let Y=0;Y<18;Y++)s(0,0,0,0,()=>i(M,0,.047,.032,.009,.007,.047),0,Y*u/9);i(xt,0,.019,.067,.008,.036,.003,0,0,0,!0)}}else{i(_,D,-.676,-1.093,.077,.14,.028),r(p,D,-.676,-1.075,.034,.031,u/2);for(let Y of g)c(p,[D+Y*.056,-.738,-1.097],[D+Y*.056,-.72,-1.037],.006),c(p,[D+Y*.056,-.72,-1.037],[D+Y*.056,-.634,-1.037],.006),c(p,[D+Y*.056,-.634,-1.037],[D+Y*.056,-.615,-1.097],.006);O=()=>{r(p,0,0,.048,.013,.1,u/2),l(h,xt,0,0,.093,.061,.029,.052),i(_,0,0,.12,.026,.006,.003)}}let vt=e(E,new In(.076,.012,.014),new Fe,D,-.776,-1.092);R[X]={build:O,pivot:zt,indicator:vt,rotary:rt,from:0,to:0,age:1},et(X,.174,.352,D,-.637,-1.033)}}let yt=[],St=["\u98CE\u673A","\u5BFC\u706F","\u8231\u95E8","\u8B66\u62A5","\u5C0F\u8F66","\u6295\u5F71","\u7535\u53F0","\u7167\u660E","\u5929\u7EBF","\u822A\u706F","\u8D27\u7BB1","\u706F\u68C0"],At=()=>0,Kt=()=>{},ut=0;i(M,0,-1.129,-1.163,1.977,.204,.135),i(_,0,-1.126,-1.087,1.924,.172,.028);for(let L of g)for(let W of g)r(p,L*.974,-1.128+W*.083,-1.087,.009,.015,u/2);for(let L=0;L<12;L++){let W=(L-5.5)*.157;i(4672844,W,-1.128,-1.061,.147,.149,.032),i(_,W,-1.147,-1.037,.136,.094,.029);let K=t(E,W,-1.147,-1.022);K.name="Utility "+L,e(K,h,new sn({color:L===3?16541499:9013890,map:d.metal,roughness:.369})).scale.set(.12,.087,.05);let V=ot(K,.104,.068,0,0,.026,220,136).ctx;V.fillStyle=L===3?"#872e13":L===11?"#724c1e":"#1e262b",V.fillRect(0,0,220,136),V.textAlign="center",V.fillStyle="#fff2ce",V.font="bold 74px sans-serif",V.fillText(St[L],110,97,210);let rt=e(E,new In(.075,.015,.012),new Fe,W,-1.074,-1.04);et(26+L,.152,.154,W,-1.129,-.992),yt.push({pivot:K,led:rt,t:0})}function Mt(L,W){At=L,Kt=W;for(let[K,X]of yt.entries())Lt(K,X)}function Lt(L,W){let K=At(L);W.led.material.color.setHex(ut>0?16772531:W.t>0?16777215:K?L===3?16731169:K===2?16757833:6610943:3358785)}i(m,0,-.64,-1.108,.427,.397,.127),i(_,0,-.64,-1.039,.402,.358,.021);for(let L of g)for(let W of g)r(p,L*.191,-.639+.164*W,-1.019,.006,.016,u/2);let Gt=ot(E,.369,.31,0,-.634,-1.021,512,430),Ut=ot(E,.375,.112,0,-.932,-1.118,564,168);o(E);function Qt(L,W=!1){let[K,X,D]=P[L],V=S[L],rt=R[L];rt.from=rt.pivot.rotation[rt.rotary?"z":"x"],rt.to=rt.rotary?(1-V)*1.27:V?-.66:.66,rt.age=W?1:0;let xt=V?"#a2ebff":"#ffc16c";rt.indicator.material.color.set(xt);let{ctx:_t,texture:zt}=ft[L];_t.fillStyle="#111516",_t.fillRect(0,0,304,180),_t.textAlign="center",_t.font="bold 33px monospace",_t.fillStyle="#b6aca0",_t.fillText("0"+(L+1)+"  "+K,152,37),_t.fillStyle="#fff3d9",_t.font="bold 45px sans-serif",_t.fillText(X,152,96,277),_t.fillStyle=xt,_t.font="bold 48px sans-serif",_t.fillText(D[V],152,157),zt.needsUpdate=!0}for(let L=0;L<8;L++)Qt(L,!0),R[L].build(),o(R[L].pivot);let ie=t(n,0,-.46,-.694),B=[],bt=t(ie),dt=t(ie),I=[],F=t(ie);for(let L=0;L<8;L++)r(L%2?m:M,0,0,-.109-L*.023,.064+L*.001,.016,u/2);for(let L of g){for(let W=0;W<3;W++)c(W===2?9655603:_,[L*.052,-.018+W*.012,.016],[L*.189,.019+W*.012,.062],.004);for(let W=0;W<4;W++){let K=.078+W*.031,X=(K-.042)*.224;s(L*K,X,.27*(K-.042),0,()=>{r(W===1?11568200:p,0,0,0,.026,.008,0,0,1.57),r(_,0,0,0,.027,.003,0,0,1.57)},0,L*.215)}i(p,.159*L,.031,.039,.021,.066,.044,0,0,L*.208),r(m,.159*L,.031,.062,.011,.016,u/2),r(y,.159*L,.031,.073,.007,.006,u/2),i(_,.159*L,.031,.0765,.01,.002,.001,0,0,L*.69)}s(0,.004,.049,0,()=>{l(h,3750716,0,0,0,.163,.106,.039),i(9867130,0,0,.02,.147,.087,.006),i(_,0,0,.025,.141,.081,.007);for(let L of g)for(let W of g)r(p,L*.065,W*.034,.029,.0046,.005,u/2),i(m,L*.065,W*.034,.032,.006,.001,.001,0,0,L*W*.67)},-.383),o(F);let G=ot(ie,.118,.064,0,.016,.078,352,190);G.face.rotation.x=-.383;let j=0;function nt(L,W,K,X,D,V){let rt=G.ctx;rt.fillStyle="#061316",rt.fillRect(0,0,352,190),rt.fillStyle=X?"#f34d2a":D>.22?"#ffb674":"#91e9ee",rt.font="bold 38px monospace",rt.fillText(X?"COOL":V?"GNR":"NAV",14,54),rt.font="bold 34px monospace",rt.fillStyle="#eed3a3",rt.fillText(S[5]?"3X":"RPT",254,54),rt.strokeStyle="#63827e",rt.lineWidth=3;for(let xt of[25,60])rt.beginPath(),rt.arc(176,80,xt,0,6.29),rt.stroke();rt.strokeRect(112,79,128,2),rt.strokeRect(175,14,2,130),rt.fillStyle="#a4ffff",rt.fillRect(168+L*41,72-W*41,16,16);for(let xt=0;xt<18;xt++)rt.fillStyle=X?"#ff4c2e":K*18>xt?xt>13?"#ff6945":"#ecb56a":"#284043",rt.fillRect(16+xt*18,157,14,19);G.texture.needsUpdate=!0}i(m,0,-.026,-.065,.141,.12,.207),r(m,0,0,-.237,.053,.449,u/2),r(p,0,0,-.031,.062,.053,u/2),r(2697771,0,0,.009,.049,.043,u/2);for(let L=-2;L<=2;L++)i(L?p:14723925,0,L*.009,.034,.059-.004*L*L,.003,.003);for(let L of g){c(M,[.042*L,0,0],[.214*L,.039,.047],.022),c(m,[.042*L,-.027,0],[.216*L,.016,.049],.017);let W=L*.208,K=t(ie,W,.062,.048);K.rotation.set(-.141,0,L*.093,"YXZ"),B.push(e(K,new Pn(.022,.022,.016,32),new sn({color:15024155,roughness:.33}),0,.1,0)),s(W,.062,.048,0,()=>{r(_,0,0,0,.026,.173);for(let V=-5;V<=5;V++)r(V%2?m:1578265,0,.013*V,0,.028,.006);r(p,0,.089,0,.028,.017),r(m,0,.095,0,.024,.006);for(let V=0;V<16;V++){let rt=V*u/8;i(6315355,.028*Math.sin(rt),.088,.028*Math.cos(rt),.002,.011,.002)}o(bt),l(f,3419948,L*.024,-.022,.036,.052,.076,.041),l(h,5720899,L*.032,-.029,.064,.063,.082,.026);for(let V=0;V<4;V++){let rt=.027-V*.024,xt=.0125-V*63e-5;l(f,4800312,-L*.015,rt,.024,.039,xt,.018),l(f,2696225,-L*.036,rt,.004,.017,xt,.027),i(9667188,-L*.004,rt+.007,.039,.026,.002,.004)}for(let V=0;V<4;V++)l(h,V===1?7627351:6904138,L*.038,.022-V*.023,.062,.034,.019,.024,0,-L*.21,L*.066),i(2826783,L*.039,.021-V*.023,.075,.021,.002,.002);for(let V=0;V<12;V++)i(12823172,L*.05,-.059+V*.007,.078,.0016,.003,.001);l(f,5588283,L*.004,.027,.047,.03,.033,.021);for(let V=0;V<3;V++)i(2762534,L*(.019+V*.014),-.026,.078,.003,.049,.002);s(L*.049,-.094,.065,0,()=>{r(2170656,0,0,0,.061,.078);for(let V of[-.031,.032])r(p,0,V,0,.062,.008);for(let V=0;V<16;V++)s(0,0,0,V*u/8,()=>{i(7496535,0,0,.061,.017,.043,.006),r(10785914,0,.011,.066,.003,.004,u/2)});for(let V=0;V<2;V++)r(3551796,0,-.017-V*.009,0,.064,.003);r(10898724,0,-.146,0,.081,.227);for(let V=0;V<6;V++)r(V===2?13022363:8993819,0,-.049-V*.019,0,.084,.009)},-.61,L*.484),o(dt)},-.141,L*.093);let X=t(dt,W+L*.015,.062,.048);X.rotation.copy(K.rotation);let D=t(X,-L*.007,.027,.045);I.push(D),l(f,5258804,-L*.006,.028,-.002,.022,.044,.02,-.205,0,L*.16),l(f,6706247,-L*.011,.067,-.018,.02,.033,.019,-.642,0,-L*.1),l(f,3616299,-L*.004,.091,-.041,.019,.016,.023,-.34,0,-L*.24),l(h,8482909,-L*.013,.072,-.001,.024,.029,.009,-.51);for(let V=0;V<3;V++)i(2629144,-L*.012,.042+V*.005,.013-V*.001,.027,.002,.004,-.231);o(D)}let Pt=new Mi,Bt=new Le;function w(L,W,K){Pt.setFromCamera({x:W,y:K},L);let{origin:X,direction:D}=Pt.ray.applyMatrix4(Bt.copy(E.matrixWorld).invert());for(let{position:V,userData:rt}of C){let xt=(V.z-X.z)/D.z;if(xt>0&&Math.abs(X.x+xt*D.x-V.x)<=rt.w/2&&Math.abs(X.y+xt*D.y-V.y)<=rt.h/2)return rt.control}return-1}function v(L,W,K){if(!ie.visible)return null;let X=new N,D=(rt,xt,_t)=>X.set(rt,xt,_t).applyMatrix4(ie.matrixWorld).project(L).clone(),V=rt=>Math.hypot((W-rt.x)*L.aspect,K-rt.y);for(let rt=0;rt<2;rt++){let xt=g[rt],_t=D(.203*xt,.17,.043),zt=D(.214*xt,.052,.072),O=Math.hypot((_t.x-zt.x)*L.aspect,_t.y-zt.y);if(V(_t)<Math.max(.056,O*.45))return"cap";if(V(zt)<Math.max(.09,O*.96))return"grip"}return V(D(0,0,.06))<.161?"grip":null}function k(L){if(L>=26)return yt[L-26].t=.22,L===37?ut=1.45:Kt(L-26),st(L);if(L<8)S[L]=(S[L]+1)%P[L][2].length,Qt(L);else{let[W,K]=b[L-8];if(U[L-8].time=.226,W<0)for(let X=K*4;X<K*4+4;X++)S[X]=P[X][4],Qt(X);else S[W]=K,Qt(W)}return st(L)}function z(L,W,K,X,D,V,rt,xt,_t,zt,O){mt.intensity=[.36,2.43,4.37][S[0]],J.intensity=[.26,1.37,2.56][S[0]],mt.color.setHex(S[0]?16769468:16738373),wt.intensity=V*8+D*1.46,j+=(+!!xt-j)*(1-Math.exp(-L*(xt?45:18)));let vt=Math.max(j,D*.93);I.forEach((Y,Tt)=>{Y.rotation.x=-.194*vt+.1-D*.031,Y.rotation.z=g[Tt]*(.23*vt-.157)});for(let Y of B)Y.position.y=.106-vt*.009,Y.material.emissive.setRGB(.149+D*.885,.014+D*.084,.003+D*.011);ie.visible=!rt,rt||nt(W,K,_t,zt,D,O),ie.rotation.z=-W*(O?.31:.43)+X*.094,ie.rotation.y=-W*(O?.144:.051),ie.rotation.x=K*.239+D*.036,ie.position.y=-.46+K*.039+D*.007,ie.position.z=-.694+K*.065+D*.016,ut=Math.max(0,ut-L),yt.forEach((Y,Tt)=>{Y.pivot.position.z=-1.022-.019*Math.min(1,Y.t*12),Lt(Tt,Y),Y.t=Math.max(0,Y.t-L)}),U.forEach((Y,Tt)=>{let[Et,pt]=b[Tt];Y.key.position.z=-1.088-.024*Math.min(1,Y.time*12),Z[Tt].material.color.setHex(ut>0?16772531:Y.time>0?16774351:Et<0?16540212:S[Et]===pt?Et%2?16299356:6414847:4081479),Y.time=Math.max(0,Y.time-L)});for(let[Y,Tt]of R.entries()){Tt.indicator.material.color.setHex(ut>0?16772531:S[Y]?10677247:16761196),Tt.age=Math.min(1,Tt.age+L*7.4);let Et=Tt.age*(2-Tt.age);Tt.pivot.rotation[Tt.rotary?"z":"x"]=Tt.from+(Tt.to-Tt.from)*Et}}function $({contacts:L,speed:W,hp:K,boost:X,heat:D,wave:V,kills:rt,clock:xt,roll:_t,offline:zt,locked:O}){let vt=[W/108,X,K/100,D];gt.forEach((Nt,kt)=>Nt.rotation.z=1.919-3.838*vt[kt]);let{ctx:Y}=Gt,Tt=[200,500,900][S[1]];Y.fillStyle="#030f12",Y.fillRect(0,0,512,430),Y.lineWidth=2,Y.strokeStyle="#25635e",Y.font="bold 20px monospace";for(let Nt of[40,80,120,160])Y.beginPath(),Y.arc(182,215,Nt,0,u*2),Y.stroke();for(let Nt=0;Nt<12;Nt++){let kt=Nt*u/6;Y.beginPath(),Y.moveTo(182,215),Y.lineTo(182+160*Math.cos(kt),215+160*Math.sin(kt)),Y.stroke()}Y.strokeStyle="#61cdb2",Y.lineWidth=3,Y.beginPath(),Y.moveTo(182,215),Y.lineTo(182+159*Math.cos(xt*1.7),215+159*Math.sin(xt*1.7)),Y.stroke(),Y.fillStyle="#a9fff1",Y.beginPath(),Y.moveTo(182,202),Y.lineTo(190,225),Y.lineTo(174,225),Y.fill();for(let[Nt,kt]of L)Math.hypot(Nt,kt)<Tt&&(Y.fillStyle="#ff8253",Y.fillRect(175+Nt*160/Tt,208-kt*160/Tt,14,14));Y.fillStyle="#aefce5",Y.font="bold 26px monospace",Y.fillText(zt?"DOCKED":"SCAN   "+Tt+" M",22,34),[["VEL",Math.round(W)],["DEF",Math.round(K)],["AUX",Math.round(X*100)],["TMP",Math.round(D*100)]].forEach(([Nt,kt],le)=>{Y.fillStyle="#91baae",Y.fillText(Nt,363,59+89*le),Y.fillStyle=le===3&&kt>79?"#ff7743":"#b7fff4",Y.font="bold 37px monospace",Y.fillText(kt,363,101+le*89),Y.font="bold 26px monospace"}),Y.fillStyle="#80dabc",Y.fillText("WAVE "+String(V).padStart(2,"0")+"    /    HITS "+rt,20,410),Gt.texture.needsUpdate=!0;let pt=Ut.ctx;pt.fillStyle="#0a1019",pt.fillRect(0,0,564,168),pt.font="bold 33px monospace",pt.fillStyle="#b1e6ff",pt.fillText("BANK "+Math.round(-_t*180/u)+"\xB0",13,40);for(let Nt=0;Nt<28;Nt++)pt.fillStyle=D*28>Nt?Nt>20?"#ff7354":"#fac371":"#373536",pt.fillRect(16+Nt*19,66,14,32);pt.fillStyle="#ffdc9a",pt.fillText(O?"THERMAL HOLD":"DRIVE  "+["LO","CRUISE","HI"][S[3]],13,145),Ut.texture.needsUpdate=!0}function tt(L,W,K,X){let D=t(L,W,K,X);for(let V of ie.children)V!==dt&&D.add(V.clone());return D}return{state:S,connect:Mt,controlData:P,brief:st,legend:ht,cycle:k,pick:w,screens:$,animate:z,yoke:ie,gloves:dt,deck:E,targets:C,gripAt:v,caps:B,thumbs:I,idleHelm:tt}}var Lc=new N;function fr(n,t,e,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Lc.copy(t),Lc[i]=0,Lc.normalize();let l=.5*o/(o+a),h=1-Lc.angleTo(n)/c;return Math.sign(Lc[e])===1?h*l:a/(o+a)+l+l*(1-h)}var pu=class n extends In{constructor(t=1,e=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new N,l=new N,h=new N(t,e,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,x=new N,m=.5/o;for(let p=0,_=0;p<f.length;p+=3,_+=2)switch(c.fromArray(f,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[p+0]=h.x*Math.sign(c.x)+l.x*s,f[p+1]=h.y*Math.sign(c.y)+l.y*s,f[p+2]=h.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),u[_+0]=fr(x,l,"z","y",s,i),u[_+1]=1-fr(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),u[_+0]=1-fr(x,l,"z","y",s,i),u[_+1]=1-fr(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),u[_+0]=1-fr(x,l,"x","z",s,t),u[_+1]=fr(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),u[_+0]=1-fr(x,l,"x","z",s,t),u[_+1]=1-fr(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),u[_+0]=1-fr(x,l,"x","y",s,t),u[_+1]=1-fr(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),u[_+0]=fr(x,l,"x","y",s,t),u[_+1]=1-fr(x,l,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function Tp(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new He,l=0;for(let h=0;h<n.length;++h){let f=n[h],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(f.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!r.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=n[d].attributes.position.count}c.setIndex(f)}for(let h in s){let f=k1(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<o[h].length;++x)u.push(o[h][x][d]);let g=k1(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function k1(n){let t,e,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new Bn(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let d=0,u=h.count;d<u;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+f,g,x)}}else o.set(h.array,c);c+=h.count*e}return r!==void 0&&(a.gpuType=r),a}var it=n=>document.getElementById(n),Sn=N,Rt=Math.PI,Ie=Rt*2,{sin:ne,cos:me,abs:fn,min:ii,max:Je}=Math,je=rl.clamp,wp=444;function ae(){return wp=16807*wp%2147483647,wp/2147483647}function F3(){try{return new fu({antialias:!0,alpha:!1})}catch(n){throw it("loading").textContent="\u8BF7\u5728\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u4E2D\u5F00\u542F\u786C\u4EF6\u52A0\u901F",n}}var An=F3(),Cn=An.domElement;document.body.prepend(Cn);An.autoClear=!1;var gr=new Ir,Ml=new Ir,ls=new Ir,Rn=new Ir,te=new Jn(41,1,.08,1600),Uc=te.clone(),ur=te.clone(),B3=new bc,Wn={};await Promise.all(["sky","metal","world","armor","patina","grating","alloy","lining"].map(async n=>{let t=Wn[n]=await B3.loadAsync(globalThis.files?.[n]||n+".jpg");t.colorSpace=n==="patina"?Dr:rn,t.anisotropy=Math.min(8,An.capabilities.getMaxAnisotropy()),t.wrapS=t.wrapT=Hs}));function Ee(n,t,e,i=0,r=0,s=0){let o=new zn(t,e);return n.add(o),o.position.set(i,r,s),o}function Ke(n,t=0,e=0,i=0){let r=new Pi;return n.add(r),r.position.set(t,e,i),r}var Sl=n=>new Fe({color:n}),wl=new Zr(1,32,20),qp=new In,Yp=new Pn(1,1,1,28),J1=new Sn(0,1,0);function Zp(n,t=1){n.add(new js(12901375,7695494,1.14*t));for(let[e,i,r,s,o]of[[-7,8,-3,16769727,3.25],[5,1,2,8966143,1.36],[1,-4,-6,11979775,.48]]){let a=new Qa(s,o*t);a.position.set(e,i,r),n.add(a)}}Zp(gr);Zp(ls,.55);Zp(Rn,.29);var bu=document.createElement("canvas");bu.width=bu.height=128;var jp=bu.getContext("2d"),K1=jp.createRadialGradient(64,64,0,64,64,64);for(let[n,t]of[[0,"#ffffffff"],[.12,"#ffffffb5"],[.4,"#ffffff39"],[1,"#ffffff00"]])K1.addColorStop(n,t);jp.fillStyle=K1;jp.fillRect(0,0,128,128);var El=new ci(bu),Ep=new Map;function Vr(n,t,e,i,r,s,o=1){let a=r+":"+o;Ep.has(a)||Ep.set(a,new Ws({map:El,color:r,depthWrite:!1,transparent:!0,opacity:o,blending:Pr}));let c=new Ao(Ep.get(a));return n.add(c),c.position.set(t,e,i),c.scale.setScalar(s),c}var O3=Ee(Ml,new Zr(1050,64,32),new Fe({side:Kn,map:Wn.sky}));for(let n=0;n<3;n++){let t=[];for(let i=0;i<[15500,3e3,550][n];i++){let r=ae()*Ie,s=Math.acos(ae()*2-1);t.push(740*ne(r)*ne(s),740*me(s),740*me(r)*ne(s))}let e=new He;e.setAttribute("position",new fe(t,3)),Ml.add(new sc(e,new Xa({size:[1,1.45,2.5][n],sizeAttenuation:!1,transparent:!0,opacity:[.48,.82,1][n],color:[11915262,16772566,16777215][n]})))}var Gc=Ke(Ml),z3=Ee(Gc,new Zr(108,96,64),new Zn({uniforms:{map:{value:Wn.world},tint:{value:new xe(16777215)}},vertexShader:"varying vec3 N;varying vec2 U;void main(){N=normalMatrix*normal;U=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 N;varying vec2 U;uniform sampler2D map;uniform vec3 tint;
 void main(){vec3 n=normalize(N);float l=dot(n,normalize(vec3(-.86,.48,-.24)));
 vec3 c=texture2D(map,U).rgb*(.042+max(0.,l)*1.55)+vec3(.002,.006,.019);
 c+=pow(1.-max(0.,dot(n,normalize(vec3(-.34,-.15,1.)))),3.)*vec3(.18,.59,1.)*smoothstep(-.33,.7,l);
 gl_FragColor=vec4(c*tint,1.);
 #include <colorspace_fragment>
 }`}));Vr(Gc,0,0,0,4355838,346,.49);var an=new pu(1,1,1,1,.118),un=Ke(gr),Tn=15065555,cs=10701109,at=9409427,Vt=3817540,Zt=1448737,jt=11842732,jn=12949842,bl=[],gu=new Le;function Ht(n,t,e,i,r,s=0,o=0){let a=gu;gu=a.clone().multiply(new Le().makeRotationFromEuler(new Yn(s,i,o,"YXZ")).setPosition(n,t,e)),r(),gu=a}function De(n,t,e,i,r,s=1,o=1,a=1,c=0,l=0,h=0,f=!1){let d=new Le().makeRotationFromEuler(new Yn(c,l,h,"YXZ")).scale(new Sn(s,o,a)).setPosition(e,i,r);bl.push({g:n,c:t,mat:d.premultiply(gu),light:f})}var A=(...n)=>De(qp,...n),Ft=(n,t,e,i,r,s,...o)=>De(Yp,n,t,e,i,r,s,r,...o);function ye(n,t,e,i){let r=new Sn(...t),s=new Sn(...e),o=r.clone().lerp(s,.5),a=new Yn().setFromQuaternion(new Hi().setFromUnitVectors(J1,s.clone().sub(r).normalize()),"YXZ");Ft(n,...o.toArray(),i,r.distanceTo(s),a.x,a.y,a.z)}function Fn(n){for(let t of[!1,!0]){let e=bl.filter(a=>a.light===t),i=new Map,r=t?new Fe:n===Rn?new sn({map:Wn.metal,roughness:.67,metalness:.142,side:hi}):new sn({map:Wn.metal,metalness:.25,roughness:.56,side:hi}),s=[],o=[];for(let a of e)if(a.g===qp||a.g===Yp||a.g===wl||a.g===an)i.has(a.g)||i.set(a.g,[]),i.get(a.g).push(a);else{let c=a.g.index?a.g.toNonIndexed():a.g.clone();c.applyMatrix4(a.mat);let l=c.attributes.position.count,h=new xe(a.c),f=new Float32Array(l*3);for(let d=0;d<l;d++)h.toArray(f,d*3);c.setAttribute("color",new Bn(f,3)),(a.g.armor&&n===un?o:s).push(c)}if(o.length){let a=r.clone();a.map=Wn.armor,a.bumpMap=Wn.armor,a.bumpScale=.024,a.roughness=.69,a.vertexColors=!0,Ee(n,Tp(o),a)}if(s.length){let a=r.clone();a.vertexColors=!0,Ee(n,Tp(s),a)}for(let[a,c]of i){let l=new rc(a,r,c.length);c.forEach((h,f)=>{l.setMatrixAt(f,h.mat),l.setColorAt(f,new xe(h.c))}),n.add(l)}}bl=[]}var k3=0;function xu(n,t,e){let i=new He,r=[],s=[];function o(c,l,h){for(let f of[c,l,h])r.push(...f),s.push((f[0]+f[1])*.19,f[2]*.19)}let a=n.map(([c,l,h])=>[c,l-t,h]);for(let c=1;c<n.length-1;c++)o(n[0],n[c],n[c+1]);for(let c=1;c<n.length-1;c++)o(a[0],a[c+1],a[c]);if(n.forEach((c,l)=>{let h=(l+1)%n.length;o(c,a[l],a[h]),o(c,a[h],n[h])}),n.length===4&&t>.09){let c=k3++*37%64,l=[0,1,2,0,2,3],h=[];for(let f of l)h.push((c%8+([1,2].includes(f)?.998:.002))/8,(Math.floor(c/8)+(f>1?.998:.002))/8);for(let f=0;f<12;f++)s[f]=h[f];for(let f=12;f<s.length;f++)s[f]*=.17;i.armor=!0}i.setAttribute("position",new fe(r,3)),i.setAttribute("uv",new fe(s,2)),i.computeVertexNormals(),De(i,e,0,0,0)}function Fc(){let n=ae();return n<.033?10112317:n<.048?13149551:n<.1?9867658:n<.3?12368562:[Tn,14013644,15854556,13223872][Math.floor(ae()*4)]}function Me(n,t,e,i,r,s,o=Rt/2,a=0){De(new jr(i,r,6,36),s,n,t,e,1,1,1,o,a)}function V3(n,t,e,i,r,s){for(let o=0;o<s;o++)A([at,Vt,jt,Zt,Tn][o%5],n+i*(ae()-.5),t+.068,e+r*(ae()-.5),.065+ae()*.21,.07+ae()*.22,.11+ae()*.47)}Ft(Vt,0,0,0,12.24,1.38);for(let n of[0,Rt])Ht(0,0,0,0,()=>{De(new Pn(2.15,12.56,1.43,96),5264467,0,1.36,0);let t=e=>2.5-.143*e;for(let e=0;e<52;e++){let i=e*Ie/52,r=(e+1)*Ie/52,s=2.22;for(let o=0;o<5;o++){let a=o===4?12.76:4.3+o*2.02+ae()*.94,c=ae()*.088,l=(h,f)=>[ne(h)*f,t(f)+c,me(h)*f];xu([l(i+.0015,s),l(i+.0015,a),l(r-.0015,a),l(r-.0015,s)],.16,Fc()),s=a+.034}Ht(0,0,0,(i+r)/2,()=>{for(let o=0;o<10;o++){let a=3.1+ae()*9.36,c=(ae()-.5)*a*.086;A(o%3?jt:Vt,c,t(a)+.1,a,.08+ae()*.18,.046,.075+ae()*.34,.142)}e%4===0&&(A(Zt,0,1.32,8.6,.83,.12,2.26,.14),V3(0,1.47,8.42,.71,1.72,16))})}Ft(at,0,2.15,0,2.52,.41),Ft(Tn,0,2.41,0,2.23,.23),Me(0,2.55,0,1.84,.11,Vt),Ft(jt,0,2.59,0,1.66,.22),Ft(Zt,0,2.72,0,.9,.12),Me(0,2.78,0,.94,.074,Tn);for(let e=0;e<8;e++)A(at,0,2.8,0,1.81,.07,.056,0,e*Rt/8);for(let e of[-1,1]){A(at,e*.44,2.99,-.55,.48,.5,1.5);for(let i of[2.89,3.15])ye(Vt,[e*.44,i,-1],[e*.44,i,-4.16],.083),ye(jt,[e*.44,i,-1],[e*.44,i,-2.52],.139)}},0,n);for(let n=0;n<144;n++)Ht(0,0,0,n*Ie/144,()=>{A(Vt,0,0,12.26,.53,1.24,.33);for(let t=0;t<5;t++)A(t%3?at:jt,ae()*.38-.19,ae()*.92-.46,12.47,.19+ae()*.27,.08+ae()*.21,.22+ae()*.32);(n<19||n>125)&&(A(Zt,0,0,12.78,.59,1.28,.22),A(4833279,0,0,12.92,.557,.94,.1,0,0,0,!0),A(14680063,0,0,12.99,.53,.59,.08,0,0,0,!0),n%2===0&&Vr(un,ne(n*Ie/144)*13.14,0,me(n*Ie/144)*13.14,2665471,4.9,.73))});for(let n of[-1,1]){Ht(n*10.56,0,0,n*Rt/2,()=>{A(at,0,0,-2.9,4.15,2.44,10);for(let e=0;e<10;e++)A(Fc(),0,1.75-.057*e,-6.8+e*.96,3.95,.26,.924,.05);Ft(jt,0,0,2.2,1.53,1.33,Rt/2),Ft(Vt,0,0,2.95,1.22,.22,Rt/2),Me(0,0,3.1,1.26,.15,Tn,0),Ft(at,0,0,3.11,.94,.13,Rt/2);for(let e=0;e<8;e++)A(Vt,0,0,3.2,1.79,.1,.09,0,0,e*Rt/8)});let t=(e,i,r)=>[n*(1.46+(1.49+(22-e)*.473)*i),r,-e];xu([t(6,0,.59),t(6,1,.59),t(22,1,.59),t(22,0,.59)],1.28,Vt);for(let e=0;e<9;e++)for(let i=0;i<3;i++){let r=6+e*1.78,s=ii(22,r+1.735),o=i/3+.007,a=(i+1)/3-.007,c=1.62-(r-6)*.056;xu([t(r,o,c),t(r,a,c),t(s,a,c-.1),t(s,o,c-.1)],c-.49,Fc()),xu([t(r,o,-.65),t(r,a,-.65),t(s,a,-.65),t(s,o,-.65)],.42,Fc())}for(let e=0;e<35;e++)A(e%3?at:jt,n*1.46,ae()*.66-.33,-8-e*.393,.31,.21,.33),A(Vt,n*(3+(14-e*.393)*.473),0,-8-e*.393,.19,.74,.31,0,n*.43);for(let e of[11.94,16.92]){let i=n*(e>14?3.14:4.21),r=1.7-(e-6)*.056;Ft(Zt,i,r,-e,1.03,.088);for(let s=0;s<115;s++)ae()}A(Zt,n*2.17,.07,-22,.86,.49,.14),A(16771786,n*2.17,.07,-22.09,.54,.21,.13,0,0,0,!0),Vr(un,n*2.17,.07,-22.25,16768424,1.72)}A(Vt,0,0,-9.34,2.82,2.65,7.67);for(let n=0;n<9;n++)A(Fc(),0,1.91-n*.051,-5.71-n*.83,2.68,.32,.79,-.06);for(let n of[-1,1])ye(at,[n,1.82,-5],[n,1.48,-13],.09);for(let n=0;n<6;n++){let t=(n%3-1)*3.33,e=(n<3?5.91:9.12)-fn(t)*.14,i=2.71-.143*Math.hypot(e,t);Ht(t,i,e,0,()=>{Ft(Vt,0,0,0,1.62,.14),Ft(Zt,0,.1,0,1.31,.18),Me(0,.19,0,1.36,.12,at),Me(0,.19,0,1.19,.046,jt);for(let r=-7;r<=7;r++)A(5593953,r*.145,.214,0,.048,.042,2*Math.sqrt(1.33-(r*.145)**2));for(let r=-2;r<=2;r++)A(Vt,0,.234,r*.41,2*Math.sqrt(1.35-(r*.41)**2),.06,.081)},.14)}ye(jt,[5.6,0,-4.23],[11.06,0,-8.67],1.68);Ht(11.05,0,-9.48,0,()=>{Ft(Tn,0,0,0,1.84,5.2,Rt/2);for(let n=0;n<8;n++)Me(0,0,2.53-n*.719,1.833,n%3?.04:.105,n%3?at:jt,0);for(let n=0;n<10;n++){let t=n*Ie/10;ye(at,[1.8*ne(t),1.8*me(t),-2.56],[1.154*ne(t),1.154*me(t),-5.238],.079)}for(let n=0;n<3;n++)Me(0,0,-2.61-1.31*n,1.77-.33*n,.102,Tn,0);for(let n=0;n<3;n++)A(at,0,0,-5.25,2.24,.085,.07,0,0,n*Rt/3);Ft(Zt,0,0,-5.29,.42,.066,Rt/2)});Ft(Vt,-6.45,1.77,-4.8,1.44,.45);Ft(Tn,-6.45,2.04,-4.8,1.18,.22);A(at,-6.45,2.76,-4.8,.64,1.53,.77);var Ou=Ke(un,-6.45,3.92,-4.8);Ou.name="Rotating sensor dish";Ou.rotation.y=-.48;var G3=bl;bl=[];Ht(0,0,0,0,()=>{De(new Zr(3.74,42,12,0,Ie,0,.72),Tn,0,-3.74,0),Me(0,-.918,0,2.46,.071,at);for(let n=0;n<12;n++)ye(jt,[0,0,0],[2.46*ne(n*Rt/6),-.918,2.46*me(n*Rt/6)],.04);ye(Vt,[0,0,0],[0,-1.48,0],.092),Ft(jt,0,-1.46,0,.26,.27);for(let n=1;n<4;n++){let t=n*.175;Me(0,3.74*me(t)-3.74,0,3.74*ne(t),.028,at)}for(let n=0;n<4;n++){let t=Rt*.5*n;ye(at,[1.16*ne(t),-.19,1.16*me(t)],[0,-1.52,0],.037)}},2.19);Fn(Ou);bl=G3;for(let n of[-1,1]){for(let t=0;t<4;t++){let e=n*(2.87+t*.2);ye(t%2?jt:at,[e,1.41,-12.88],[e,1.24,-14.92],.051),ye(t%2?jt:at,[e,1.24,-14.92],[e-n*.58,1.15,-15.68],.051)}for(let t=0;t<12;t++){let e=9+t;A(t%4?jt:Vt,n*1.69,1.75-(e-6)*.056,-e,.14,.05,.34)}}function H3(n,t,e,i,r){Ht(n,t,e,0,()=>{A(Zt,0,0,0,i,.14,r);for(let s of[-1,1])A(at,s*i*.51,.084,0,.056,.147,r+.14),A(jt,0,.093,s*r*.51,i+.08,.105,.066);for(let s=0;s<3;s++){let o=i*(s-1)*.24;ye(s===1?7561290:at,[o,.114,-r*.45],[o,.114,r*.415],.053);for(let a of[-.34,.11,.39])A(Vt,o,.124,r*a,.142,.137,.054)}for(let s=0;s<5;s++){let o=(s%2?-.29:.29)*i,a=(s-2)*r*.17;A(at,o,.15,a,.22,.15,.22),A(Vt,o,.239,a,.14,.03,.13)}})}for(let n=0;n<52;n++)Ht(0,0,0,(n+.5)*Ie/52,()=>{Ht(0,1.36,8.6,0,()=>{if([7,10,17,21,31,35,40,43,46].includes(n)&&H3(0,.08,.61,.79,2.03),n%3!==0){for(let t of[-1,1])A(n%4?at:jt,t*.055,.128,1.56,.059,.057,2.58);for(let t=0;t<3;t++)A(jt,0,.148,.38+t*.97,.217,.059,.083)}for(let t=0;t<3;t++)A(n%3?Vt:jt,(t-1)*.22,.123,3.85,.17,.082,.36)},.141)});for(let n of[-1,1]){for(let t=0;t<4;t++){let e=n*(5.52+t*.17);ye(t%2?at:Vt,[e,1.84,1.74],[e,1.56,5.96],.062),ye(at,[e,1.56,5.96],[e+n*1.36,1.22,7.6],.062)}for(let t=0;t<11;t++){let e=-9.25-t*1.07,i=n*(2.73+(22+e)*.467),r=1.7+(e+6)*.056;A(Vt,i,r,e,.285,.107,.57,0,n*.432),A(jt,i,r+.06,e,.171,.046,.38,0,n*.432);for(let s=0;s<3;s++){let o=n*(1.7+s*.1);A(t%4===1?at:jt,o,r-.023,e,.058,.08,1.056,-.056)}}for(let t=0;t<3;t++)ye(t===1?jt:at,[n*1.285,t*.19-.22,-13.32],[n*1.285,t*.19-.22,-21.84],.038);for(let t=0;t<12;t++){let e=t*Rt/6;A(at,n*13.53,1.073*ne(e),1.073*me(e),.17,.143,.16,-e)}Ht(n*9,1.64,0,n*Rt/2,()=>{for(let t of[-1,1]){A(Vt,t*1.51,0,0,.37,.12,6,.054);for(let e=0;e<22;e++)A(jt,t*1.51,.117-(e-11)*.014,(e-11)*.26,.29,.075,.094)}},.049)}for(let n=0;n<22;n++){let t=Ie*n/22;Ht(11.05,0,-9.48,0,()=>{A(n%5?jt:cs,0,1.835,1.18,.431,.078,1.13),A(n%3?at:jt,0,1.836,-1.4,.446,.083,1.53);for(let e of[-2.3,-1.52,.42,1.84])A(Vt,0,1.89,e,.137,.033,.071)},0,t)}for(let n=0;n<6;n++){let t=(n%3-1)*3.33,e=(n<3?5.91:9.12)-fn(t)*.14,i=2.71-.143*Math.hypot(e,t);Ht(t,i,e,0,()=>{for(let r=-13;r<=13;r++)A(5528417,0,.251,r*.081,2*Math.sqrt(1.34-(r*.081)**2),.024,.017);for(let r=0;r<16;r++){let s=r*Ie/16;A(jt,1.36*ne(s),.315,1.36*me(s),.089,.085,.091,0,s)}},.14)}for(let n=0;n<132;n++){let t=n*2.4,e=3.6+ae()*8.45;Ht(0,0,0,t,()=>Ht(0,2.635-.143*e,e,0,()=>{A(at,0,0,0,.32,.066,.46),A(jt,0,.041,0,.263,.034,.382);for(let i=0;i<4;i++)A(Vt,0,.062,(i-1.5)*.071,.171,.021,.031)},.142))}function W3(n,t,e){Ht(n,t,e,0,()=>{Ft(2104862,0,0,0,.972,.129);for(let[i,r,s,o]of[[1.01,.073,.048,at],[.94,.093,.024,jt],[.875,.08,.025,Zt]])Me(0,r,0,i,s,o);for(let i=0;i<24;i++)Ht(0,0,0,i*Ie/24,()=>{A(i%3?at:Vt,0,.101,.895,.093,.057,.087),i%2===0&&Ft(jt,0,.144,.895,.019,.033)});for(let i=0;i<4;i++){let r=(i-1.5)*.231;Ft(i%2?7496532:at,r,.15,0,.087,1.25,Rt/2);for(let s of[-.52,-.17,.43])Ft(zu,r,.15,s,.113,.049,Rt/2);fs(i===1?10843982:4540233,[[r,.215,-.606],[r-.08,.277,-.375],[r+.12,.278,.12],[r+.066,.225,.58]],.026)}for(let i of[-1,1]){A(at,i*.607,.14,0,.257,.16,.782);for(let r=0;r<6;r++)A(Vt,i*.607,.239,r*.103-.282,.19,.035,.05);for(let r of[-1,1]){let s=i*.456,o=r*.568;Ft(at,s,.145,o,.151,.142),Ft(Zt,s,.228,o,.099,.041),Ft(jt,s,.262,o,.056,.057)}}},-.056)}var zu=4868934;for(let n of[-1,1]){for(let t of[11.94,16.92])W3(n*(t>14?3.14:4.21),1.715-(t-6)*.056,-t);for(let t=0;t<13;t++){let e=9+t*.97,i=n*(2.993+(22-e)*.473);Ht(i,0,-e,n*.442,()=>{A(2105893,0,-.052,0,.134,1.176,1.092);for(let r=0;r<3;r++){A(r%2?at:zu,n*.078,.246-r*.275,0,.09,.09,.966);for(let s of[-1,1])A(10459276,n*.145,.246-r*.275,s*.341,.104,.145,.066)}A(at,n*.157,.058,-.074,.131,.472,.313);for(let r=0;r<4;r++)A(Vt,n*.224,.205-.102*r,-.073,.037,.057,.244)})}for(let t=0;t<8;t++){let e=-6.043-t*.929;Ht(n*.808,2.06-t*.057,e,0,()=>{A(at,0,0,0,.706,.111,.772),A(jt,0,.067,0,.64,.066,.699);for(let i of[-1,1])for(let r of[-1,1])Ft(Vt,r*.261,.104,i*.29,.029,.017);if(t%2===0)for(let i=0;i<7;i++)A(Vt,0,.111,i*.079-.237,.432,.027,.047)},-.056)}for(let t of[-1,1]){let e=n*(1.83+.045*t);fs(at,[[e,1.28,-13.42],[e,1.167,-15.09],[e+n*.22,.997,-18.388],[e+n*.54,.883,-19.02]],.034)}for(let t=0;t<6;t++){let e=n*(5.313+t*.159);fs(t%3?at:7431254,[[e,1.904,2.33],[e,1.72,4.38],[e+.37*n,1.525,5.56],[e+.51*n,1.386,6.05]],.044)}}for(let n=0;n<6;n++){let t=(n%3-1)*3.33,e=(n<3?5.91:9.12)-fn(t)*.14,i=2.71-.143*Math.hypot(e,t);Ht(t,i,e,0,()=>{Me(0,.161,0,1.542,.045,11840667);for(let r=0;r<14;r++)Ht(0,0,0,r*Ie/14,()=>{A(3750455,0,.138,1.456,.151,.057,.076),A(at,0,.167,1.465,.084,.043,.082)})},.14)}for(let n=0;n<13;n++)Ht(0,0,0,(n-6)*.099,()=>{for(let t=0;t<3;t++)A(t===2?6379600:8748401,(t-1)*.343,1.016,11.796,.323,.144,1.392,.145);for(let t=0;t<9;t++)A(3421235,(t-4)*.098,1.109,11.704,.051,.031,.94,.145)});Ht(11.05,0,-9.48,0,()=>{for(let n=0;n<12;n++)Ht(0,0,0,0,()=>{A(3552822,0,1.44,-2.678,.648,.092,.24);for(let t=-2;t<3;t++)A(t%2?8498399:16760948,t*.107,1.386,-2.71,.057,.029,.063,0,0,0,t%3!==0);A(3750974,0,1.824,-2.417,.85,.136,.161);for(let t=-2;t<=2;t++)A(at,t*.143,1.894,-2.419,.09,.054,.076)},0,n*Ie/12);for(let n=0;n<10;n++)Ht(0,0,0,0,()=>{A(11315870,0,1.503,-3.906,.134,.098,2.81,-.255),A(5723988,0,1.556,-3.905,.043,.017,2.468,-.255);for(let t=0;t<6;t++)A(jt,0,1.881-t*.122,-2.701-t*.485,.081,.057,.076,-.255)},0,n*Ie/10);A(Zt,0,-.583,-4.137,1.94,.58,1.092);for(let n=-6;n<=6;n++){A(4475728,n*.13,-.263,-4.18,.105,.056,.517);for(let t=0;t<3;t++)A(t===0?16767922:9159915,n*.13,-.219,-4.035-t*.087,.06,.022,.033,0,0,0,(n+t)%3!==0)}for(let n of[-1,1])De(an,6508597,n*.592,-.021,-3.156,.519,.994,.257),De(an,8811088,n*.592,.478,-3.156,.485,.243,.286);for(let n=0;n<3;n++)Me(0,0,-2.648-1.293*n,1.815-.318*n,.058,at,0)});var X3=new Ja({color:1517112,metalness:.36,roughness:.18,transparent:!0,opacity:.56,depthWrite:!1,side:Ar}),$1=Ee(un,new Pn(1.772,1.099,2.656,30),X3,11.05,0,-13.39);$1.rotation.x=Rt/2;for(let n of[-1,1]){Ht(n*7.64,-1.486,-.816,n*.14,()=>{A(at,0,0,0,2.93,.276,5.47);for(let t=0;t<8;t++){A(t===4?9735296:jt,0,-.178,t*.638-2.216,2.71,.129,.597);for(let e of[-1,1])A(Vt,e*1.21,-.256,t*.638-2.216,.084,.051,.22)}for(let t of[-1,1]){Ft(at,1.463*t,-.164,0,.127,4.88,Rt/2);for(let e=0;e<6;e++)Ft(Vt,1.463*t,-.164,e*.817-2,.143,.133,Rt/2)}});for(let t=0;t<3;t++){let e=n*(3.28+t*.259);fs(t===0?at:zu,[[e,-1.89,3.31],[e,-1.8,4.65],[e+n*.723,-1.59,5.69],[e+n*1.02,-1.542,6.94]],.078)}}var Q1=[[0,-8],[-5.75,4.72],[5.75,4.72]];for(let[n,t]of Q1)Ht(n,-1.54,t,0,()=>{Ft(5328456,0,0,0,1.91,.42),Me(0,-.237,0,1.831,.069,at),Ft(2434851,0,-.235,0,1.49,.147);for(let e=0;e<12;e++)Ht(0,0,0,e*Rt/6,()=>{A(jt,0,-.29,1.636,.524,.116,.262),A(Vt,0,-.357,1.636,.212,.034,.128)})});for(let n of[-1,1])Ht(n*10.56,0,0,n*Rt/2,()=>{for(let[t,e,i,r]of[[3.165,1.12,.035,at],[3.24,.947,.062,jt],[3.262,.736,.037,at],[3.256,.276,.072,Vt]])Me(0,0,t,e,i,r,0);Ft(at,0,0,3.277,.228,.072,Rt/2),Ft(Zt,0,0,3.315,.129,.028,Rt/2);for(let t=0;t<24;t++)Ht(0,0,0,0,()=>{A(t%3?6578267:jt,0,1.075,3.193,.142,.163,.073),Ft(Vt,0,1.075,3.247,.034,.032,Rt/2),t%3===0&&(A(at,0,.534,3.273,.07,.437,.051),A(jt,0,.649,3.323,.112,.096,.059)),t%2===0&&A(t===0||t===12?cs:Tn,0,1.534,2.307,.707,.054,1.014)},0,t*Ie/24);for(let t=0;t<9;t++){let e=1.921-.057*t,i=-6.8+t*.96;A(at,0,e,i+.406,2.457,.032,.046,.05);for(let r of[-1,1])A(Vt,r*1.097,e,i-.064,.179,.056,.267,.05),A(jt,r*1.097,e+.032,i-.055,.111,.041,.153,.05);if(t===2||t===6)for(let r=0;r<9;r++)A(4407100,(r-4)*.138,e+.026,i,.077,.073,.411,.05)}});Ht(8.33,0,-6.45,Math.atan2(5.46,-4.44),()=>{for(let n=0;n<5;n++)Me(0,0,(n-2)*1.047,1.695,n%2?.037:.061,n%2?at:Vt,0);for(let n=0;n<20;n++)Ht(0,0,0,0,()=>{for(let t=0;t<4;t++){let e=(t-1.5)*1.047;if(A([12894126,11446687,13223097,14604489][(n*3+t)%4],0,1.671,e,.481,.054,.993),A(at,0,1.709,e+.339,.131,.032,.095),(n+t)%4===0)for(let i=-1;i<=1;i++)A(Vt,i*.077,1.707,e-.084,.042,.036,.282)}},0,n*Ie/20)});for(let[n,t]of[[1.63,at],[1.266,jt],[.883,Vt],[.78,Tn]])Me(11.05,0,-6.839,n,.044,t,0);for(let n=0;n<16;n++)Ht(11.05,0,-6.811,0,()=>{A(n%5?at:jt,0,1.436,0,.267,.242,.107),A(Vt,0,1.428,.059,.124,.093,.041),A(at,0,.992,0,.062,.316,.115)},0,n*Rt/8);Ft(4737353,11.05,0,-6.826,.712,.118,Rt/2);for(let n=-4;n<=4;n++)A(Vt,11.05,.124*n,-6.745,2*Math.sqrt(.423-(n*.124)**2),.057,.055);for(let n=-18;n<=18;n++)Ht(0,0,0,n*Ie/144,()=>{for(let t of[-1,1])A(at,0,.532*t,12.905,.592,.106,.192),A(n%4?jt:at,0,.665*t,12.752,.556,.154,.467),A(Vt,0,.655*t,12.987,.29,.074,.059);A(6188402,0,0,12.998,.025,.961,.064),n%3===0&&A(jt,0,.001,12.994,.054,.962,.066)});Fn(un);var Zc=Ke(un);Zc.name="Landing gear";for(let[n,t]of Q1)Ht(n,0,t,0,()=>{Ft(Vt,0,-2.01,0,1.061,.56);for(let e=0;e<7;e++)Ft(e%2?at:5591884,0,-2.3-e*.097,0,.836-e*.054,.096);Ft(12303802,0,-3.506,0,.393,1.52);for(let e of[-1,1]){A(jt,e*.898,-2.52,0,.123,1.466,1.947,0,0,-e*.435);for(let i=0;i<5;i++)A(Vt,e*(.613+.122*i),-1.994-i*.247,0,.18,.093,1.957,0,0,-e*.435);ye(Vt,[e*.661,-2.146,0],[e*.867,-3.41,.499],.153),ye(at,[e*.867,-3.41,.499],[e*.406,-4.204,0],.129);for(let i of[-1,1])ye(9667184,[e*.649,-2.358,i*.488],[e*.683,-4.294,i*.921],.097),Ft(at,e*.726,-4.312,i*.923,.26,.291,0,0,Rt/2)}A(Vt,0,-4.356,0,1.77,.48,2.214),A(at,0,-4.683,0,2.242,.199,2.637);for(let e=-4;e<=4;e++)A(zu,0,-4.83,e*.291,2.139,.096,.232);for(let e of[-1,1])A(jt,0,-4.551,e*1.518,2.242,.176,.582,e*.486)});Fn(Zc);Zc.visible=!1;var Bp=new ar;for(let n of un.children)n.isMesh&&Bp.expandByObject(n);var q3=34.52/(Bp.max.z-Bp.min.z);un.scale.setScalar(q3);un.updateMatrixWorld(!0);var yr=gr.children.find(n=>n.isDirectionalLight);An.shadowMap.enabled=!0;An.shadowMap.type=gf;yr.position.set(-38,29,-20);yr.intensity=3.89;yr.castShadow=!0;Object.assign(yr.shadow.camera,{near:4,far:95,left:-21,right:21,top:21,bottom:-21});yr.shadow.mapSize.set(2048,2048);yr.shadow.bias=-14e-5;yr.shadow.normalBias=.017;yr.shadow.autoUpdate=!1;yr.shadow.needsUpdate=!0;un.traverse(n=>{n.isMesh&&n!==$1&&!n.material.isMeshBasicMaterial&&(n.castShadow=!0,n.receiveShadow=!0)});var aa=16755776,uo=8183551;function Cs(n,t,e,i,r){Ht(n,t,e,0,()=>{A(2369577,0,0,0,i,r,.113);let s=i>.87?4:3;for(let o=0;o<s;o++){let a=i/s,c=(o-(s-1)*.5)*a;A(1316633,c,0,.06,a-.012,r*.94,.049);for(let h of[-1,1])A(9803673,c+h*(a*.5-.019),r*.412,.089,.009,.009,.013);let l=Math.floor(ae()*4);for(let h=0;h<5;h++)for(let f=0;f<3;f++){let d=c+(f-1)*a*.27,u=r*(h-2)*.154,g=[16774089,16759609,16727078,3642111][Math.floor(ae()*4)];if(l===0&&h<3||l===1&&f===0)A(5001298,d,u,.095,a*.139,r*.105,.019),A(ae()<.5?11184029:3289911,d,u+.007,.118,.009,r*.049,.048,.313);else if(l===2&&h%2)Ft(7039585,d,u,.109,ii(a*.093,.019),.036,Rt/2);else{let x=ae()>.52;A(x?g:3684666,d,u,.099,a*(l===3?.181:.116),r*(l===3?.069:.032),.01,0,0,0,x)}}}})}for(let n=0;n<12;n++)Ht(0,0,0,0,()=>{A(Vt,0,2.45,-1.08,1.377,.19,2.42),A(at,0,2.321,-1.29,1.24,.079,1.89),A(16772558,0,2.242,-1.92,1.08,.071,.087,0,0,0,!0),ye(Zt,[0,2.46,-2.15],[0,1.85,-3.74],.095),ye(at,[0,2.44,-2.15],[0,1.84,-3.74],.055),Ht(0,2.242,-1.18,0,()=>Cs(0,0,0,1.1,1.15),Rt/2)},0,(n+.5)*Rt/6);Me(0,0,-2.16,2.42,.156,Vt,0);Me(0,0,-3.74,1.85,.104,Zt,0);Me(0,0,-3.72,1.78,.029,at,0);for(let n=-3;n<=3;n++)Ht(n*.63,-1.03+.033*fn(n),-1.94+.065*n*n,-n*.174,()=>{if(A(Vt,0,0,0,.67,.76,.46),Cs(0,.09,.213,.575,.43),n%2===0){A(2639189,0,.195,.327,.4,.145,.017,0,0,0,!0);for(let t=0;t<8;t++)A(uo,(t-3.5)*.043,.18,.34,.025,ae()*.1,.02,0,0,0,!0)}},-.3);var Y3=[];function Jp(n,t,e,i,r,s,o=0){let a=document.createElement("canvas");a.width=768,a.height=320;let c=a.getContext("2d");c.fillStyle="#192126",c.fillRect(0,0,768,320),c.font="bold 14px monospace",c.textAlign="center";for(let h=0;h<6;h++){let f=127*h+6;c.fillStyle="#05080c",c.fillRect(f,5,122,310),c.fillStyle="#293139",c.fillRect(f+3,8,116,304),c.fillStyle="#adb3ac",c.fillText(["NAV","THRUST","DRIVE","TEMP","AUX","POWER"][h],f+61,29);for(let d=0;d<4;d++)for(let u=0;u<4;u++){let g=f+15+d*24,x=42+u*21;c.fillStyle="black",c.fillRect(g,x,21,17),c.fillStyle=ae()>.53?["#ff9850","#ff4435","#96ebff","#fff2bc"][u]:"#484a4a",c.fillRect(g+3,x+3,15,11)}c.fillStyle="#050a0e",c.fillRect(f+9,136,104,94),c.strokeStyle=h%2?"#67c9f7":"#efac61",c.lineWidth=2,c.beginPath(),c.arc(f+61,184,36,Rt*.76,Rt*2.24),c.stroke();for(let d=0;d<17;d++){let u=Rt*(.76+d*.0925);c.beginPath(),c.moveTo(f+61+27*me(u),184+27*ne(u)),c.lineTo(f+61+33*me(u),184+33*ne(u)),c.stroke()}c.strokeStyle="white",c.beginPath(),c.moveTo(f+61,184),c.lineTo(f+34+ae()*57,164),c.stroke(),c.fillStyle="#bdeaff",c.fillText((ae()*100).toFixed(2),f+61,210);for(let d=0;d<4;d++){let u=f+16+24*d;c.fillStyle="#101316",c.fillRect(u,243,18,51),c.fillStyle="#8c9190",c.fillRect(u+2,245+ae()*27,14,18)}}let l=new ci(a);l.colorSpace=rn,l.anisotropy=8,Y3.push(l),Ee(n,new dn(r,s),new Fe({map:l}),t,e,i).rotation.y=o}for(let n of[-1,1]){Jp(ls,n*.71,-.868,-1.477,.75,.323,-n*.176);for(let t=0;t<9;t++){let e=n*(.27+t*.134);A(t%2?at:Zt,e,-.718,-1.635,.118,.063,.133),ye(jt,[e,-.7,-1.625],[e,-.624,-1.58],.012),A(t%3?Tn:cs,e,-.621,-1.58,.052,.033,.046)}for(let t=0;t<5;t++){let e=(t-2)*.44;ye(t%2?Vt:at,[n*(1.76+t*.036),-.371,-2.11],[n*(1.53+t*.036),-.476,-3.2],.026)}}for(let n=0;n<32;n++){let t=Ie*n/32;A(at,1.825*ne(t),1.825*me(t),-3.62,.074,.072,.058,0,0,-t)}for(let n of[-1,1]){for(let t=0;t<4;t++){let e=n*(.095+t*.052);ye(at,[e,-1.07,-1.448],[e,-.741,-1.306],.011),Ft(t===0?cs:1315861,e,-.737,-1.302,.032,.046,0,0,Rt/2)}for(let t=0;t<6;t++)A(6382436,n*(.4+.093*t),-.698,-1.529,.074,.036,.059),A(t===0?cs:1184790,n*(.4+.093*t),-.668,-1.522,.037,.054,.04)}for(let n=0;n<12;n++)Ht(0,0,0,0,()=>{A(at,0,2.187,-2.106,1.1,.035,.058);for(let t of[-1,1]){A(Zt,t*.47,2.146,-1.56,.021,.044,1.12);for(let e=0;e<8;e++)A(9342596,t*.448,2.117,-1-e*.143,.019,.034,.022)}},0,(n+.5)*Rt/6);for(let n of[-1,1]){Ht(n*.829,-1.05,-1.13,0,()=>{ye(at,[0,-.28,-.253],[0,.022,.064],.042);for(let t of[-1,1])ye(Vt,[0,0,0],[t*.159,.057,0],.036),ye(Zt,[t*.159,.057,0],[t*.185,.251,-.032],.039),Ft(at,t*.185,.244,-.03,.043,.021),Ft(cs,t*.185,.26,-.03,.026,.012)});for(let t=0;t<5;t++){let e=n*(.23+t*.188);A(4473407,e,-1.167,-1.42,.175,.284,.142,-.53);for(let i=0;i<3;i++){let r=e+(i-1)*.042;Ft(at,r,-1.095,-1.368,.017,.043,Rt/2),ye(12170921,[r,-1.09,-1.349],[r,-1.071,-1.294],.009),A(i===0?7184590:16766360,r,-1.161,-1.286,.019,.013,.018,0,0,0,i===1)}}}Fn(ls);var Z3=ls.children.filter(n=>n.isLight).map(n=>[n,n.intensity]),nn=z1({cabin:ls,group:Ke,mesh:Ee,box:A,disc:Ft,local:Ht,bake:Fn,ring:Me,line:ye,add:De,cushion:an,ball:wl,tex:Wn}),hs=U1({group:Ke,mesh:Ee,box:A,disc:Ft,local:Ht,bake:Fn,ring:Me,line:ye,add:De,cushion:an,tex:Wn}),Bc=new Hi,Kp=new Sn,tg=new Sn,mn=!1,pr=0,ns=0,ss=!1,Ts=!1,Al=0,eg=[!0,!1],Fi=()=>mn&&!we&&!Mn;function $p(){Bc.setFromEuler(new Yn(ns,-pr,0,"YXZ")).premultiply(un.quaternion),Kp.set(0,0,-1).applyQuaternion(Bc),tg.set(1,0,0).applyQuaternion(Bc)}function Qp(n){!Fi()||ln||bn||We.change(n)}function j3(n){if(!(!Fi()||ln||bn)){if(hs.buttons[n].t=.16,n<2){Ll(5+n);return}n===2?(ss=!ss,Ls(ss?"\u7784\u51C6\u955C \xB7 2 \u500D":"\u7784\u51C6\u955C \xB7 \u6807\u51C6")):(Ts=!0,pr=Math.atan2(ne(pr),me(pr)),Ls("\u5C04\u51FB\u53F0 \xB7 \u8FD4\u56DE\u6B63\u524D\u65B9")),Oe(n===2?370:140,722,.12,.031)}}function ku(){xi=!1,_r=[0,0],Se={},mi.clear(),Zi=0,Ki=rs=0,Cn.style.cursor=""}var Br=null;function Wo(n){Br||(Br={t:0,start:n},it("iris").hidden=!1,document.body.classList.add("crossing"),Oe(215,56,.317,.026,"triangle"))}function J3(n){if(!Br)return;let t=Br;if(t.t+=n,t.t>=.395&&t.start){let i=t.start;t.start=null,i(),Oe(53,166,.312,.038,"triangle")}let e=je(ii(t.t/.32,(.864-t.t)/.364),0,1);it("iris").style.setProperty("--travel",100*(1-e*e*(3-2*e))+"%"),t.t>=.864&&(Br=null,it("iris").hidden=!0,document.body.classList.remove("crossing")),Ue=!0}function ml(n){ku(),oa=!1,de||(Nn=!0,vr("fly")),eg=[Nn,Us],Al=n,po(!0,!1),pr=ns=0,Ts=ss=!1,mn=!0,$p(),document.body.classList.add("gunnery"),it("gun").textContent="\u9A7E\u9A76\u4F4D T",ng()}function ng(){ku(),oa=!1,pr=ns=0,Ts=!1,$p(),We.start(Al||1),document.body.classList.add("boarding"),document.body.classList.remove("clean"),it("motion").hidden=!1,it("crewCam").textContent="\u80A9\u540E\u89C6\u89D2 V",it("feedback").hidden=!0,Kc.clearRect(0,0,en,Qe),Ue=!0}function ig(){document.body.classList.remove("boarding"),it("motion").hidden=!0,ku(),oa=!1,Ls("\u5C04\u51FB\u53F0\u5DF2\u63A5\u7BA1\u3000\xB7\u3000V \u67E5\u770B\u89D2\u8272\u3000\xB7\u30001 \u2013 4 \u62E8\u6746"),Ue=!0}function rg(){!Fi()||ln||We.state.auto||(We.toggle(),it("crewCam").textContent=We.state.desired?"\u80A9\u540E\u89C6\u89D2 V":"\u7B2C\u4E00\u4EBA\u79F0 V")}function jc(){if(!(ln||we||bn||Mn||Br||We.state.auto)){if(si(),oe==="hold"&&!Be){ju(17),Hn.length?Yu=()=>Wo(()=>ml(1)):Math.hypot(ee.x,ee.z)<1.22&&Wo(()=>ml(1));return}if(mn)Wo(()=>{ku(),We.stop(),mn=!1,po(...eg),document.body.classList.remove("gunnery"),it("gun").textContent="\u5C04\u51FB\u53F0 T",Ls("\u5DF2\u8FD4\u56DE\u9A7E\u9A76\u4F4D")});else{let n=oe==="hold"?Be:0;Wo(()=>ml(n))}}}it("demo").onclick=it("demoWalk").onclick=jc;it("crewCam").onclick=rg;it("again").onclick=()=>{!ln&&Fi()&&Wo(ng)};it("takeOver").onclick=()=>{ln||(We.skip(),ig())};it("motionPause").onclick=()=>{ln||As()};it("gun").onclick=it("sitGun").onclick=jc;for(let[n,t]of[...it("gunKeys").children].entries())t.onclick=()=>Qp(n);nn.animate(0,0,0,0,0,0,!1);nn.screens({contacts:[],speed:0,hp:100,boost:1,heat:0,wave:0,kills:0,clock:0,roll:0,offline:!0});var $o=7688513,Xn=2369319,Bi=7566194;function fs(n,t,e,i=24){let r=new ys(t.map(s=>new Sn(...s)));De(new qs(r,i,e,8,!1),n,0,0,0)}function mu(n){let t=new Ya,e=n[n.length-1];t.moveTo((e[0]+n[0][0])/2,(e[1]+n[0][1])/2);for(let i=0;i<n.length;i++){let r=n[i],s=n[(i+1)%n.length];t.quadraticCurveTo(r[0],r[1],(r[0]+s[0])/2,(r[1]+s[1])/2)}return new yc(t,{depth:.026,curveSegments:4,bevelThickness:.021,bevelSize:.01,bevelSegments:4})}var K3=[mu([[-.172,.93],[-.152,.65],[-.081,.63],[-.024,.607],[.138,.636],[.17,.76],[.147,.934]]),mu([[-.14,.552],[.047,.599],[.158,.55],[.151,.429],[-.021,.411],[-.15,.452]]),mu([[-.16,.023],[-.14,.31],[-.103,.407],[-.047,.315],[-.014,.027]]),mu([[-.053,.386],[.144,.384],[.158,.033],[.018,.017],[.005,.246]])],tr=-2.45,er=.62;Ht(tr,.108,er,Rt/2,()=>{for(let t=-6;t<=6;t++)Ht(0,0,0,t*.236,()=>{let e=t%3===0?12299928:13681578;A(Xn,0,.301,-1.416,.374,.41,.618),A(4932150,0,.514,-1.41,.37,.104,.638),De(an,e,0,.569,-1.425,.335,.143,.686),A(4603444,0,1.055,-1.739,.422,1.121,.208,-.104),Ht(0,.56,-1.578,0,()=>{for(let i=0;i<4;i++)De(K3[i],e,0,0,0,1,1,1);De(an,Vt,.141,.817,.066,.042,.109,.02);for(let i=0;i<3;i++)A(Bi,.141,.785+i*.032,.079,.029,.012,.006)},-.104),A(Zt,0,1.642,-1.831,.452,.212,.261,-.33),Ht(0,1.656,-1.675,0,()=>{for(let i=0;i<4;i++){let r=(i-1.5)*.086;A(Xn,r,0,0,.074,.083,.028),(t+6+i)%3===0?Ft(at,r,0,.036,.025,.052,Rt/2):A([2397439,12119551,16467490,16756277][(t+6+i)%4],r,.014,.02,.039,.021,.018,0,0,0,ae()>.28)}},-.32),fn(t)===6&&De(an,4406841,Math.sign(t)*-.16,.856,-1.44,.146,.777,.706)});let n=new vc([[.39,.02],[.4,.05],[.377,.087],[.205,.13],[.198,.77],[.25,.806],[.49,.815],[.598,.87],[.611,.92],[.588,.957],[.512,.997],[.466,1.007]].map(t=>new It(...t)),96);De(n,9142643,0,0,0);for(let t of[.064,.131,.754,.799])Me(0,t,0,t<.11?.375:.211,.016,Xn);Ft(Zt,0,1,0,.485,.019);for(let t=0;t<12;t++)for(let e=0;e<2;e++){let i=t*Rt/6,r=i+Rt/6,s=e?.244:.047,o=e?.463:.242;De(new Xs(s,o,10,1,i,r-i),(t+e)%2===0?15657173:1184788,0,1.012,0,1,1,1,-Rt/2)}Ft(at,0,1.014,0,.047,.006);for(let t=0;t<36;t++)Ht(0,0,0,t*Rt/18,()=>{if(!(t%9>=6)){A(Zt,0,.98,.543,.081,.026,.047,.542);for(let e=-1;e<=1;e++)A(t%18<9?5291263:16465955,e*.019,.995,.551,.012,.009,.021,.542,0,0,!0)}});for(let t=0;t<4;t++)Me(0,.853+.012*t,0,.584+t*.006,.006,Xn)});for(let n=-2;n<=2;n++){let t=n*.555;Ht(tr,0,er,Rt/2+t,()=>{A(4538427,0,2.484,-2.45,1.49,1.34,.261),A(2105115,0,2.588,-2.282,1.161,.932,.121);for(let e=-2;e<=2;e++){let i=e*.219;A(e%2?Bi:5850421,i,2.555,-2.17,.18,.744,.16);for(let r=0;r<6;r++)A(r%2?Vt:at,i,2.25+r*.094,-2.064,.145,.048,.082)}for(let e of[-1,1])fs(e===1?Vt:$o,[[e*.457,2.11,-1.98],[e*.612,2.56,-2.03],[e*.544,3.07,-2.04],[e*.344,3.32,-1.885],[e*.27,3.55,-1.31]],.046);A(Zt,0,1.995,-2.183,1.37,.184,.312),n%2===0&&A(16773071,0,2.013,-1.997,.788,.121,.087,0,0,0,!0)})}for(let n=2;n<=26;n++)Ht(0,0,0,n*Ie/28,()=>{if(![7,14,24.5].some(t=>fn(n-t)<1.48)){A(3749685,0,2.19,-5.33,1.28,3.93,.264);for(let t of[-1,1])A(6643282,t*.553,2.084,-5.097,.127,3.921,.281);if(n%5===0||n===14)for(let t=0;t<5;t++)A(8484454,0,.538+t*.49,-4.944,.957,.457,.415),A(2631973,0,.592+t*.49,-4.705,.443,.096,.061),A(at,0,.59+t*.49,-4.666,.382,.045,.047);else if(n%3===0){Ht(0,1.4,-4.75,0,()=>Cs(0,0,0,.927,1.314)),A(Zt,0,.84,-4.62,1.042,.382,.684);for(let t=0;t<4;t++)A(at,0,.726+t*.072,-4.259,.755,.029,.081)}else{for(let t=0;t<3;t++)De(an,t%2?9735551:8419435,0,.764+t*.751,-4.973,1.01,.71,.284);for(let t=0;t<6;t++)A(Zt,0,2.753+t*.05,-4.891,.874,.023,.227)}if(n%4===0)for(let t=0;t<3;t++){let e=-.424+t*.093;fs(t===1?9003078:Xn,[[e,.2,-4.52],[e,.94,-4.648],[e+.204,1.59,-4.505],[e,2.708,-4.585],[e,3.221,-4.235],[e,3.58,-2.401]],.045)}A(Zt,0,3.208,-4.801,1.21,.338,.335),n%3===1&&A(16772556,0,3.17,-4.615,.763,.14,.056,0,0,0,!0),A(4275511,0,3.814,-4.462,1.251,.196,1.556,.57),A(4341560,0,4.043,-2.653,.216,.354,4.186)}});for(let n=0;n<5;n++)Me(0,3.383+n*.111,0,4.371-n*.139,.062,n===2?$o:Xn);for(let n of[.24,1.042,2.4,3.58,4.75,5.44])Ht(0,0,0,n,()=>{for(let t=-2;t<=2;t++)fs(t===1?$o:3748910,[[t*.121,3.797,-1.46],[t*.127,3.682,-2.85],[t*.159,3.427,-3.542],[t*.168,2.637,-4.521]],.057);for(let t=0;t<6;t++)A(at,0,3.72-t*.041,-1.764-t*.284,.711,.117,.052)});Ft(3355957,0,0,0,5.51,.18);Ft(7236710,0,4.48,0,6,.34);Fn(Rn);var wi=Ie/16,di=Math.tan(wi/2),eo=5.54,mr=8.14,Oc=6.84,Tu=[0,4,8,14],Qo=9.45,ta=3.62,Ei=[["\u524D\u90E8\u8D27\u68AF","FREIGHT LIFT",16762470,12.38],["\u4E8C\u53F7\u524D\u8D27\u8231","CARGO 02",16755796,13.22],["\u9A7E\u9A76\u8231","FLIGHT DECK",7723263,13.24],["\u751F\u547D\u7EF4\u6301\u8231","LIFE SUPPORT",7924681,12.22],["\u53F3\u8237\u6C14\u95F8","STBD AIRLOCK",16757601,12.65],["\u767B\u8239\u5761\u9053","BOARDING",16757601,12.27],["\u4E09\u53F7\u540E\u8D27\u8231","CARGO 03",16756051,12.22],["\u5DE5\u7A0B\u63A7\u5236\u5BA4","ENGINEERING",6607359,12.22],["\u8D85\u7A7A\u95F4\u5F15\u64CE\u8231","HYPERDRIVE",6667007,12.31],["\u9003\u751F\u8231","ESCAPE POD",16740680,12.18],["\u8239\u5458\u8231\u4E0E\u53A8\u623F","CREW / GALLEY",16764047,12.25],["\u76E5\u6D17\u4E0E\u6C34\u5FAA\u73AF","WATER SYSTEMS",8314858,12.16],["\u5DE6\u8237\u6C14\u95F8","PORT AIRLOCK",16759926,12.65],["\u52A8\u529B\u6838\u5FC3\u8231","POWER CORE",16745807,12.24],["\u901A\u8BAF\u4E0E\u7535\u8DEF\u8231","COMMS / RELAY",6604543,12.2],["\u4E00\u53F7\u524D\u8D27\u8231","CARGO 01",16757606,13.22]],Yi=(n,t,e=0)=>[ne(wi*n)*t+me(wi*n)*e,-me(wi*n)*t+ne(wi*n)*e];function Rs(n,t){let e=(Math.round(Math.atan2(n,-t)/wi)+16)%16,i=wi*e;return[e,n*ne(i)-t*me(i),n*me(i)+t*ne(i)]}var Jc=[];var Ap=new Map,Or=6972505,Vu=3949638,t0=(n,t)=>{let e=n+t;if(!Ap.has(e)){let i=Wn[n];Ap.set(e,new sn({map:i,bumpMap:i,bumpScale:.024,roughness:n==="lining"?.85:.61,metalness:n==="lining"?.035:.38,color:t,side:hi}))}return Ap.get(e)};function Hc(n,t,e,i,r,s,o,a=0,c=0,l=16777215,h=1,f=1){let d=new dn(s,o),u=d.attributes.uv;for(let x=0;x<4;x++)u.setXY(x,u.getX(x)*h,u.getY(x)*f);let g=Ee(n,d,t0(t,l),e,i,r);return g.rotation.set(c,a,0,"YXZ"),g}function gi(n,t,e,i,r,s,o,a=0,c="#f9e3bc"){let l=document.createElement("canvas");l.width=640,l.height=104;let h=l.getContext("2d");h.fillStyle="#141b20",h.fillRect(0,0,640,104),h.fillStyle=c,h.fillRect(8,10,9,84),h.fillRect(622,10,9,84),h.font="bold 54px monospace",h.textAlign="center",h.fillText(t,320,72,571);let f=new ci(l);f.colorSpace=rn,f.anisotropy=4,Ee(n,new dn(s,o),new Fe({map:f}),e,i,r).rotation.y=a}function wu(n,t,e,i,r,s=16777215){let o=new He,a=[],c=[];for(let[l,h]of[[t,-1],[t,1],[e,1],[e,-1]])a.push(l*di*h,i,-l),c.push(l*di*h/2.1,(l-t)/2.1);o.setAttribute("position",new fe(a,3)),o.setAttribute("uv",new fe(c,2)),o.setIndex([0,1,2,2,3,0]),o.computeVertexNormals(),Ee(n,o,t0(r,s))}function $3(n,t,e,i,r){A(Zt,n,t,e,i+.087,.107,.074),A(r,n,t,e+.048,i,.056,.044,0,0,0,!0)}function V1(n,t,e,i,r,s,o=!1){let c=i?1.045:0;for(let l of[-1,1]){let h=e/2-c;if(A(Xn,l*(c+h/2),3.42*.5,-t,h+.04,3.42,.146),h>.15)for(let f of[1,-1])Hc(n,"lining",l*(c+h/2),1.48,-t+f*.078,h,2.67,f>0?0:Rt,0,12039085,.52,1)}if(i){A(5591892,0,2.986,-t,2.13,.873,.18);for(let l of[-1,1]){A(Vt,l*1.005,1.122,-t,.147,2.15,.283),A(Bi,l*.956,1.15,-t,.072,2.049,.307);for(let h of[-1,1]){A(r,l*.989,1.713,-t+h*.164,.036,.571,.029,0,0,0,!0);for(let f=0;f<4;f++)A(f%2?jn:ao,l*1.029,.344+f*.114,-t+h*.171,.115,.078,.017,0,0,.35)}A(Or,l*.821,2.332,-t,.566,.16,.289,0,0,-l*.805)}A(at,0,2.532,-t,1.427,.121,.285),A(ao,0,2.803,-t,1.87,.396,.253),gi(n,s,0,2.8,-t+(o?-.146:.146),1.78,.278,o?Rt:0,"#"+r.toString(16).padStart(6,"0")),gi(n,o?"RING   /   01":"MAIN RING",0,2.8,-t+(o?.146:-.146),1.78,.278,o?0:Rt)}}var ao=1382944;function G1(n,t,e,i,r,s,o){A(o,n,t+r*.5,e,i,r,s);for(let a of[-1,1]){A(ao,n,t+r*.5,e+a*s*.509,i*.85,r*.77,.027),A(o,n,t+r*.5,e+a*s*.534,i*.78,r*.69,.043);for(let c of[-1,1])A(Vu,n+c*i*.321,t+r*.5,e,i*.07,r+.061,s+.129),A(at,n+c*i*.321,t+r*.148,e+a*(s*.5+.077),i*.12,.08,.034);A(ao,n,t+r*.72,e+a*(s*.5+.074),i*.36,.071,.027),A(jn,n-i*.068,t+r*.35,e+a*(s*.5+.074),i*.218,.117,.022)}}function Q3(n,t,e){let i=[7569017,10314304,7628377,10263173,6845310];for(let r of[-1,1]){for(let s=0;s<3;s++){let o=1+(s+t+(r===1?1:0))%3;for(let a=0;a<o;a++)G1(r*(1.217+s*.14),.151+a*.716,-9.316-s*1.04,.882,.653,.891,i[(s+a+t)%5])}for(let s of[.36,1.59,2.51])A(at,r*1.772,s,-10.38,.067,.082,3.81,0,-r*.183)}G1(-.28,.142,-e+.667,1.25,.736,1.009,11570260);for(let r=0;r<3;r++){Ft(6510665,.81+r*.38,.614,-e+.511,.172,.945);for(let s of[.26,.848])Ft(Bi,.81+r*.38,s,-e+.511,.18,.055)}gi(n,"CARGO  /  "+(t===15?"01":t===1?"02":"03"),0,2.29,-e+.12,1.96,.33)}function Op(n,t,e,i,r){Ft(i,n,.157+e*.5,t,.312,e);for(let s of[.226,e*.48,e+.069])Ft(Xn,n,s,t,.342,.087);for(let s of[.321,e-.115])Ft(r,n,s,t,.324,.069);Ft(at,n,e+.19,t,.158,.13),ye(Bi,[n,e+.19,t],[n,2.994,t],.053)}function tM(n,t,e,i){Ft(ao,0,1.47,t,1.376,.13,Rt/2);for(let r=0;r<3;r++)Me(0,1.47,t+.079+r*.066,1.336-r*.172,.089,r===1?Or:at,0);for(let r=-5;r<=5;r++)A(r%2?8551019:6841437,r*.168,1.47,t+.116,.159,2*Math.sqrt(.974-r*r*.028),.087);for(let r of[-1,1])A(Xn,r*.103,1.47,t+.186,.12,1.857,.096),$3(r*.623,1.46,t+.224,.316,e);Me(0,1.47,t+.31,.309,.036,jn,0);for(let r=0;r<3;r++)A(at,0,1.47,t+.294,.553,.042,.051,0,0,r*Rt/3);gi(n,i,0,2.928,t+.12,1.99,.271)}function eM(n,t,e,i){let r=t===8?.836:.632;for(let o of[-1,1])for(let a=0;a<3;a++){let c=-9.44-a*.83,l=o*(1.291+a*.131);if(t===13||t===8){fs(a===1?$o:at,[[l,.14,c],[l,1.33,c],[l*.9,2.33,c],[l*.53,2.79,c-.16],[.14*o,2.926,c-.36]],.089);for(let h=0;h<6;h++)Ft(Vt,l,.53+.192*h,c,.118,.054)}else Op(l,c,1.67+.16*a,a%2?Or:Bi,i)}let s=-e+1.08;for(let o=0;o<10;o++)Ht(0,0,s,o*Ie/10,()=>{let a=r+.172;for(let c of[.385,2.283]){A(at,0,c,a,.185,.245,.129),A(ao,0,c,a+.073,.135,.144,.039);for(let l of[-1,1])A(l===1?i:aa,l*.03,c,a+.098,.022,.086,.022,0,0,0,!0)}ye(8743497,[0,.46,a],[0,2.209,a],.025)});for(let o of[.64,2.14])Vr(n,0,o,s+r+.18,i,1.6,.235);for(let o=0;o<18;o++){let a=.265+o*.143;Ft(o%4===0?at:Xn,0,a,s,r*(o%4===0?1.13:1),.11),Ft(i,0,a+.075,s,r*.983,.037,0,0,0,!0)}for(let o=0;o<8;o++)Ht(0,0,s,o*Ie/8,()=>{A(4671816,0,1.496,r+.03,.093,2.543,.136);for(let a of[.521,1.565,2.411])A(jt,0,a,r+.109,.184,.134,.075)});for(let o of[-1,1])Ht(o*1.21,1.466,-9.646,-o*1.34,()=>Cs(0,0,0,1.026,.54));gi(n,Ei[t][1],0,2.886,s+.31,2,.254)}function nM(n){for(let t=0;t<2;t++){let e=.451+t*1.108;A(4868162,-1.373,e,-10.62,1.075,.134,2.48),De(an,14735041,-1.37,e+.154,-10.62,.937,.184,2.26),De(an,12497822,-1.37,e+.315,-11.404,.83,.167,.451),De(an,6509891,-1.35,e+.284,-10.242,.92,.132,1.413),ye(at,[-.827,e+.354,-9.442],[-.827,e+.354,-10.802],.029),A(16769970,-1.579,e+.855,-10.63,.067,.045,1.484,0,0,0,!0)}for(let t of[-1,1])ye(at,[-.782,.16,-9.86+t*.215],[-.782,2.19,-9.86+t*.215],.025);for(let t=0;t<7;t++)A(at,-.781,.334+t*.261,-9.86,.06,.037,.46);A(8682858,1.343,.607,-10.374,.843,.932,2.35),A(at,1.296,1.096,-10.37,.998,.076,2.416);for(let t=0;t<4;t++)A(ao,.91,.59,-9.57-t*.536,.053,.67,.484),A(jt,.866,.753,-9.57-t*.536,.053,.061,.274),Ft(t%2?Tn:at,1.11,1.244,-9.67-t*.271,.094,.216),Ft(Zt,1.11,1.354,-9.67-t*.271,.075,.012);Ft(Zt,1.239,1.14,-11.061,.302,.026),fs(at,[[1.54,1.15,-11.141],[1.54,1.46,-11.141],[1.33,1.45,-11.141],[1.33,1.391,-11.141]],.025);for(let t=-2;t<=2;t++){A(Or,t*.669,1.383,-11.932,.642,2.445,.35),A(ao,t*.669,1.75,-11.741,.396,.127,.031),A(at,t*.669,1.75,-11.712,.226,.061,.047),A(t===1?aa:uo,t*.669+.153,1.75,-11.714,.038,.068,.034,0,0,0,!0),ye(at,[t*.669+.196,1.106,-11.676],[t*.669+.196,1.406,-11.676],.023);for(let e of[1.112,1.401])A(Vt,t*.669+.196,e,-11.711,.077,.06,.084);gi(n,"LKR  0"+(t+3),t*.669,2.192,-11.74,.397,.097);for(let e=0;e<5;e++)A(Vt,t*.669,.462+e*.062,-11.736,.445,.028,.034)}gi(n,"MESS   /   CREW",0,2.744,-11.69,2,.299)}function iM(n,t,e){for(let i of[-1,1])Ht(i*1.387,1.571,-10.12,-i*1.361,()=>{A(Vt,0,0,-.15,2.541,2.712,.302);for(let r of[-.626,.626])Cs(r,.166,0,1.16,.791);A(at,0,-.447,.136,2.5,.089,.328);for(let r=0;r<12;r++)A(jt,(r-5.5)*.186,.962,.034,.133,.208,.123)});A(Xn,0,.721,-e+.818,2.628,1.128,1.24),A(at,0,1.316,-e+.818,2.777,.089,1.318);for(let i of[-1,1])Jp(n,i*.616,1.828,-e+.606,1.152,.695);gi(n,t===14?"RELAY  /  14":"ENGINEERING",0,2.498,-e+.661,2.39,.351);for(let i=0;i<6;i++){let r=(i-2.5)*.328;A(Zt,r,1.372,-e+1.15,.269,.053,.338);for(let s=0;s<3;s++)A(s===0?uo:aa,r+(s-1)*.065,1.41,-e+1.14,.037,.021,.078,0,0,0,!0)}}function rM(n,t,e,i){if(t===0){for(let r=0;r<9;r++)A(10385745,0,.143,-9.58-r*.254,2.526,.053,.224);for(let r of[-1,1]){for(let s=0;s<4;s++)A(s%2?Zt:jn,r*1.228,.168,-9.71-s*.54,.163,.022,.49);A(at,r*1.56,1.58,-10.581,.161,2.961,.215);for(let s=0;s<10;s++)A(Zt,r*1.56,.423+s*.242,-10.581,.186,.083,.234)}gi(n,"FREIGHT   /   01",0,2.44,-e+.207,2.334,.369);for(let r=0;r<11;r++)A(r%2?Bi:Or,0,.33+r*.178,-e+.198,3.238,.172,.16)}else if(t===11){for(let r=0;r<3;r++)Op(-1.381,-9.74-r*.915,1.938,9151916,i);A(jt,1.46,.625,-10.19,.789,.976,1.832),A(at,1.428,1.127,-10.19,.909,.092,1.939),Ft(Zt,1.376,1.189,-10.162,.311,.016),fs(Bi,[[1.621,1.173,-10.142],[1.61,1.525,-10.13],[1.357,1.49,-10.11],[1.355,1.412,-10.11]],.031),A(5862275,1.752,1.914,-10.275,.052,.948,1.253),A(15399679,1.694,2.45,-10.29,.059,.083,1.275,0,0,0,!0),De(an,Tn,0,.445,-11.594,.81,.59,.734),Ft(3290164,0,.754,-11.55,.313,.03),Me(0,.807,-11.55,.281,.053,jt),gi(n,"WATER RECOVERY",0,2.16,-e+.23,2,.253)}else if(t===5){for(let r=0;r<17;r++)A(Vu,0,.125,-8.55-r*.2,1.969,.045,.178);for(let r of[-1,1]){ye(at,[r*1.185,.97,-8.78],[r*1.185,.97,-11.976],.044);for(let s=0;s<4;s++)ye(Bi,[r*1.185,.12,-8.885-s*.95],[r*1.185,.97,-8.885-s*.95],.033);A(aa,r*.934,.163,-10.304,.053,.025,3.336,0,0,0,!0)}A(Xn,0,1.427,-e+.16,3.447,2.651,.21);for(let r of[-1,1]){A(Or,r*.761,1.476,-e+.311,1.469,2.257,.137);for(let s=0;s<7;s++)A(s%2?Zt:jn,r*.627,.81+s*.186,-e+.398,.399,.154,.023,0,0,-.31*r)}gi(n,"RAMP  /  SEALED",0,2.807,-e+.394,2.342,.286)}else{tM(n,-e+.215,i,t===9?"POD   /  09":t===4?"STBD   /   04":"PORT   /   12");for(let r of[-1,1])if(t===9)for(let s=0;s<2;s++){let o=-9.746-s*.946;De(an,Or,r*1.347,.66,o,.779,.341,.873),De(an,$o,r*1.633,1.32,o,.233,1.16,.825);for(let a of[-1,1])A(Zt,r*1.468,1.35,o+a*.194,.091,1.106,.079)}else Op(r*1.416,-10.931,1.816,Bi,jn),Ht(r*1.33,1.632,-9.463,-r*1.35,()=>Cs(0,0,0,.722,.778))}}function sM(n,t){let[e,i,r,s]=Ei[t],o=s-mr;wu(n,mr-.03,s,.121,"grating"),wu(n,mr,s,3.26,"alloy",11117464);for(let a of[-1,1]){let c=-(s+mr)/2;Ht(-a*c*di,0,c,-a*wi/2,()=>{A(Or,0,1.708,0,.105,3.369,o*1.052),A(Bi,-a*.093,2.835,0,.168,.198,o);for(let l=0;l<3;l++)Ft(l===1?7955284:Vt,-a*(.229+l*.103),2.888,0,.053,o,Rt/2)}),Hc(n,"alloy",-a*c*di-a*.074,1.428,c,o,2.631,-a*(Rt/2+wi/2),0,14274235,1.84,1),A(Zt,a*.713,3.112,c,.297,.169,o*.746),A(r,a*.713,3.007,c,.154,.039,o*.653,0,0,0,!0)}A(Vu,0,1.612,-s,s*di*2+.07,3.42,.143),Hc(n,"alloy",0,1.582,-s+.077,s*di*2,2.905,0,0,12959413,2,1),[1,6,15].includes(t)?Q3(n,t,s):t===10?nM(n):[8,13,3].includes(t)?eM(n,t,s,r):t===7||t===14?iM(n,t,s):rM(n,t,s,r)}function oM(n){for(let[t,e]of[[.119,"grating"],[3.26,"lining"]]){let i=new He,r=[],s=[];for(let[o,a]of[[-1.51,8.1],[1.51,8.1],[1.51,13.95],[.5,14.96],[-1.51,12.95]])r.push(o,t,-a),s.push(o/2,a/2);i.setAttribute("position",new fe(r,3)),i.setAttribute("uv",new fe(s,2)),i.setIndex([0,1,2,0,2,3,0,3,4]),i.computeVertexNormals(),Ee(n,i,t0(e,12761781))}for(let t of[-1,1]){let i=(t===-1?12.94:14)-8.049,r=-8.05-i/2;A(Vt,t*1.508,1.575,r,.172,3.467,i),Hc(n,"lining",t*1.415,1.526,r,i,2.912,-t*Rt/2,0,11577753,i*.5,1);for(let s of[.386,2.578])A(at,t*1.332,s,r,.146,.116,i)}Ht(1.01,0,-14.45,Rt/4,()=>{A(at,0,1.61,0,.174,3.41,1.54);for(let t=0;t<8;t++)A(t%2?Vt:jn,-.108,.58+.133*t,0,.062,.086,1.19,.24);A(Zt,-.128,1.94,0,.111,.54,1.301)}),gi(n,"\u25C0 FLIGHT DECK",.855,1.942,-14.31,1.206,.244,-Rt/4);for(let t of[-8.797,-9.85,-10.91,-12.01,-13.11])A(Zt,0,3.066,t,2.921,.191,.338),A(16771270,0,2.955,t,1.768,.048,.157,0,0,0,!0)}var aM=new Fe({map:El,color:197897,transparent:!0,opacity:.91,depthWrite:!1});function Xo(n,t,e,i,r,s=.131){Ee(n,new dn(i,r),aM,t,s,e).rotation.x=-Rt/2}var e0=[];for(let n=0;n<16;n++){let t=Ke(Rn),e=n*wi,[i,r,s,o]=Ei[n],a=Tu.includes(n);if(t.name=i,t.rotation.y=-e,Jc.push(t),wu(t,eo-.1,mr+.003,.115,"grating",16447474),wu(t,eo,mr,3.246,"lining",11643291),V1(t,eo,eo*2*di,a,16767894,"MAIN HOLD",!0),V1(t,mr,mr*2*di,!0,s,String(n+1).padStart(2,"0")+" "+r),a){Hc(t,"grating",0,.111,-4.919,2.186,1.394,0,-Rt/2);for(let d of[-1,1])A(at,d*1.127,1.813,-5.045,.134,3.56,1.096)}for(let d of[-1,1]){let u=Oc+d*.951;A(Zt,0,.122,-u,2*u*di,.019,.137);for(let g=-3;g<=3;g++)A(g===0?s:Bi,g*u*di/3.5,.136,-u,.222,.017,.048,0,0,0,g===0);A(Or,0,2.989,-u,.41+2*u*di,.415,.526,-d*.637),A(Zt,0,2.918,-u+d*.246,2*u*di,.133,.108),A(n%4===0?16769198:15727615,0,2.859,-u+d*.29,1.02,.074,.116,0,0,0,!0);for(let g=0;g<3;g++)Ft(g===1?$o:Xn,0,3.047,-Oc+d*(.23+g*.122),.052,2*u*di,0,0,Rt/2)}for(let d of[-1,1]){let u=d*1.383;A(Xn,u,1.67,-7.912,.211,2.99,.211),A(at,u,1.823,-7.775,.152,.788,.106);for(let g=0;g<4;g++)A(s,u,1.529+g*.102,-7.702,.069,.062,.029,0,0,0,!0)}if(Ht(0,0,0,wi/2,()=>{for(let d=-5;d<=5;d++){let u=d*.291;A(d%2?8943975:6774354,0,1.505+1.497*me(u),-6.967+1.178*ne(u),.265,.134,.433,u)}A(at,0,1.031,-5.823,.266,1.186,.123),A(at,0,1.031,-8.114,.266,1.186,.123)}),!a){for(let d=0;d<3;d++){let u=.344+d*.106;Ft([Xn,$o,at][d],0,u,-5.731,.045,2.218,0,0,Rt/2);for(let g of[-.86,-.36,.36,.86])Ft(g<0?Bi:Vt,g,u,-5.731,.06,.066,0,0,Rt/2)}for(let d of[-1,1])A(Zt,d*.61,.775,-5.662,.59,.133,.085),A(16766368,d*.61,.779,-5.72,.443,.054,.037,0,0,0,!0),Vr(t,d*.61,.774,-5.81,16760433,.69,.19)}for(let d of[-1,1])Xo(t,d*1.076,-9.872,2.86,5.49),Xo(t,d*1.291,-7.86,1.09,1.141),Vr(t,d*.937,1.976,-7.938,s,.664,.143);n!==2&&Xo(t,0,-o+.34,4.82,3.54),[8,13,3].includes(n)&&Xo(t,0,-o+1.08,3.826,3.826),n===2?oM(t):sM(t,n);let[c,l]=Yi(n,Oc),[h,f]=Yi(n,10.284);e0.push([c,2.49,l,n%4===0?16764567:12444415,5.22],[h,2.682,f,s,10.92]),Fn(t)}var n0=Ke(Rn);n0.name="Central access";for(let n=0;n<14;n++){let t=n*wi+1.5*wi;Ht(0,0,0,t,()=>{A(Vu,0,1.781,1.004,.421,3.441,.136);for(let e of[.435,1.45,2.678])A(Or,0,e,1.085,.328,.713,.083);A(9758207,0,2.917,1.132,.218,.049,.02,0,0,0,!0)})}for(let n of[-1,1])ye(at,[n*.304,.126,-.41],[n*.304,3.482,-.41],.048),A(jn,n*.566,1.48,.869,.069,2.715,.112);for(let n=0;n<12;n++)A(at,0,.267+.275*n,-.421,.61,.042,.069);Ft(Xn,0,.116,0,.948,.052);Me(0,.159,0,.87,.027,jn);gi(n0,"01   /   LIFT",0,2.987,1.144,1.07,.187);Fn(n0);var zp=[],sg=[];hs.update({dt:0,time:0,pan:0,tilt:0,heat:0,hits:0,kick:0,assist:1,power:1,bank:1});for(let n of[1,-1]){let t=Ke(Rn,0,n*4.52,0);t.name=n>0?"Upper station":"Lower station",zp.push(t);let e=Ke(t,0,1.627,-.307);e.scale.setScalar(.806);for(let i of hs.banks)e.add(i.clone());nn.idleHelm(e,0,-.413,-.696),sg.push(e);for(let i of[-1,1])ye(Zt,[i*.604,.805,-1.375],[i*.604,1.592,-1.375],.058),ye(at,[0,1.235,-1.186],[i*.604,1.235,-1.375],.035);A(Zt,0,.882,-1.18,.342,.823,.179);for(let i=0;i<6;i++)A(at,0,.738+.08*i,-1.078,.248,.034,.041);Ft(Xn,0,.043,0,1.872,.16),Ft(at,0,2.88,0,1.86,.21);for(let i=0;i<16;i++)Ht(0,0,0,i*wi,()=>{A(Or,0,1.473,-1.808,.098,2.741,.114),A(Xn,0,.466,-1.746,.752,.78,.176),A(at,0,2.635,-1.753,.728,.39,.164),A(i%2?uo:aa,0,2.43,-1.63,.352,.033,.041,0,0,0,!0),i%4===0&&Cs(0,1.009,-1.493,.662,.354)});for(let i of[.87,2.407])Me(0,i,0,1.735,.075,at);Me(0,.154,0,.912,.028,jn),gi(t,n===1?"UPPER DECK":"LOWER DECK",0,2.645,-1.615,1.17,.157),Fn(t)}var pl=Array.from({length:3},()=>{let n=new Dn(16768423,0,5.22);return Rn.add(n),n});e0.push([0,2.4,0,16768424,5.3],[9.45,2.73,-10.45,16764821,6.6],[9.45,2.9,-13.79,uo,7.3]);function lM(n,t){let e=e0.map(i=>[i,(n-i[0])**2+(t-i[2])**2]).sort((i,r)=>i[1]-r[1]);pl.forEach((i,r)=>{let[[s,o,a,c,l],h]=e[r];i.position.set(s,o,a),i.color.setHex(c),i.intensity=Be?0:l*je(1-h/19,0,1)*je((e[3][1]-h)/2.35,0,1)}),Be&&(pl[0].position.set(.2,4.52*Be+2.39,0),pl[0].color.setHex(11722495),pl[0].intensity=6)}var Cl=Ke(Rn,Qo,0,ta);Cl.name="Cockpit";for(let n of[-13.82]){Me(0,1.52,n,1.59,.235,Vt,0),Me(0,1.52,n+.21,1.56,.104,jt,0),Me(0,1.52,n-.21,1.56,.104,jt,0);for(let t=0;t<20;t++){let e=Ie*t/20;Ht(0,1.52,n,0,()=>{A(t%5?Tn:jn,0,1.528,0,.426,.224,.55),A(Vt,0,1.421,0,.298,.043,.18)},0,e)}A(at,0,3.78,n,4.62,1.07,.33);for(let t of[-1,1]){A(at,t*2.15,1.65,n,1.49,3.42,.352);for(let e=0;e<9;e++)A(e%2?jn:Zt,t*1.469,1.1+e*.132,n+.23,.15,.083,.073,0,0,.38)}}A(Vt,0,.01,-17.38,5,.191,6.94);for(let n=0;n<32;n++)A(n%5?at:jt,0,.111,-14.1-n*.209,4.88,.028,.198);for(let n=0;n<12;n++)Ht(0,1.81,-15.52,0,()=>{A(at,0,2.478,0,1.39,.21,3.76),A(Vt,0,2.341,0,1.17,.177,3.43);for(let t=0;t<6;t++)A(5921106,0,2.229,t*.52-1.39,1.123,.084,.46);(n===1||n===11||n===0)&&A(16773596,0,2.163,0,.126,.068,3.29,0,0,0,!0)},0,n*Ie/12);for(let n of[-1,1]){for(let t=0;t<3;t++){let e=-14.95-t*1.22;Ht(n*2.152,1.68,e,-n*Rt/2,()=>{A(Zt,0,0,0,1.23,1.94,.264),Cs(0,.38,.141,1.077,.68),Cs(0,-.397,.141,1.077,.64)}),Jp(Cl,n*1.89,1.257,e,1.06,.451,-n*Rt/2)}for(let t=0;t<2;t++){let e=n*(t?.959:1.219),i=t?-17.93:-15.68,r=t?9661770:5332319;Ft(Zt,e,.261,i,.376,.291),Ft(at,e,.47,i,.165,.31),A(2500651,e,.59,i,.808,.166,.866);for(let s of[-1,1]){ye(Vt,[e+s*.369,.52,i+.478],[e+s*.369,1.59,i+.565],.03);for(let o=0;o<4;o++)A(jt,e+s*.282,.969+o*.15,i+.567,.032,.034,.034)}for(let s=0;s<5;s++)A(Zt,e-.18+.09*s,1.072,i+.544,.043,.154,.057);De(an,r,e,.733,i,.762,.186,.797),A(Vt,e,1.158,i+.353,.859,1.072,.201,.122);for(let s=0;s<5;s++)De(an,r,e,.9+.162*s,i+.228+s*.021,.721,.147,.242,.122);De(an,r,e,1.73,i+.418,.651,.333,.31);for(let s of[-1,1])A(Zt,e+s*.413,.886,i,.085,.374,.558),A(r,e+s*.413,1.081,i,.124,.091,.693);for(let s=0;s<3;s++)A(at,e,1.46-s*.094,i+.536,.496,.039,.04);A(at,e,1.072,i+.49,.55,.29,.082)}}var i0=Ke(Cl,0,1.81,-18.74);for(let n of ls.children)!n.isLight&&n!==nn.yoke&&i0.add(n.clone());for(let n of[-1,1])nn.idleHelm(i0,n*.652,-.479,-.722);De(new Pn(2.86,2.86,6.6,48,1,!0),Zt,0,1.81,-17.27,1,1,1,Rt/2);A(Zt,0,.463,-20.57,4.23,1.376,.32);A(at,0,.642,-20.29,3.74,.571,.067);for(let n of[-1,1]){A(Zt,n*2.333,1.81,-13.921,1.89,5.47,.21);for(let t=0;t<3;t++)ye(t%2?at:Vt,[n*(1.44+.08*t),2.995,-14],[n*(1.44+.08*t),2.995,-17.98],.059)}for(let n=0;n<12;n++)Ht(0,1.81,-17.44,0,()=>{A(Vt,0,2.23,0,1.18,.119,.24),A(jt,0,2.164,0,.72,.034,.062)},0,n*Ie/12);Fn(Cl);Ft(Zt,0,3.98,0,1.51,.341);Ft(at,0,3.751,0,1.32,.127);Ft(16769983,0,3.665,0,1.147,.067,0,0,0,!0);for(let n=0;n<4;n++)Me(0,3.625,0,.31+n*.238,.016,Vt);for(let n=0;n<14;n++)Ht(0,0,0,Ie*n/14,()=>{ye(at,[0,3.612,0],[0,3.612,1.21],.018),A(Vt,0,4.06,-2.55,.271,.156,1.97);for(let t=-1;t<2;t++)ye(t===0?jt:Vt,[t*.091,3.947,-1.49],[t*.091,3.947,-3.48],.046)});function cM(){let n=document.createElement("canvas");n.width=n.height=1024;let t=n.getContext("2d");t.fillStyle="#15191e",t.fillRect(0,0,1024,1024);for(let s=0;s<4;s++)for(let o=0;o<3;o++){let a=s*256,c=o*342;t.fillStyle="#70747a",t.fillRect(a+3,c+3,250,336),t.fillStyle=["#45494e","#494c52","#4a5058"][(s+o)%3],t.fillRect(a+8,c+8,242,326);for(let l=0;l<11;l++)for(let h=0;h<3;h++){let f=a+21+h*74,d=c+24+l*27;t.fillStyle="#747579",t.fillRect(f,d,62,13),t.fillStyle="#252b31",t.fillRect(f,d,62,10)}for(let l of[15,241])for(let h of[16,324])t.fillStyle="#1d2227",t.beginPath(),t.arc(a+l,c+h,5,0,Ie),t.fill(),t.fillStyle="#878380",t.fillRect(a+l-2,c+h-2,4,4)}for(let s=0;s<13e4;s++)t.fillStyle=ae()<.5?"#fff1":"#0002",t.fillRect(ae()*1024,ae()*1024,2,2);let e=new ci(n);e.colorSpace=rn,e.wrapS=e.wrapT=Hs,e.repeat.set(3,3),e.anisotropy=4;let i=new sn({map:e,roughness:.74,metalness:.26}),r=Ee(Rn,new ac(5.17,70),i,0,.112,0);r.rotation.x=-Rt/2;for(let s=0;s<3;s++)Me(0,.115,0,2.21+s*1.057,.022,at)}cM();for(let n=0;n<4;n++){let t=new Fe({map:El,transparent:!0,color:527119,depthWrite:!1,opacity:.88}),e=Ee(Cl,new dn(2.96,2.96),t,n<2?-1.1:1.1,.139,n%2?-15.68:-17.93);e.rotation.x=-Rt/2}Ee(Rn,new dn(5.9,5.9),new Fe({map:El,color:0,transparent:!0,depthWrite:!1}),tr,.143,er).rotation.x=-Rt/2;Fn(Rn);Vr(Rn,tr,1.145,er+.541,3579391,.36,.51);var Gu=new Dn(7719167,.64,1.9);Gu.position.set(tr+.5,1.32,er+.52);Rn.add(Gu);for(let n of[-2,2]){let t=new Dn(n<0?16760179:10078970,n<0?14:8,8);t.position.set(n,2.98,.33),Rn.add(t)}var Rl=[],r0=new ja(1,2),Cp=r0.attributes.position;for(let n=0;n<Cp.count;n++){let t=new Sn().fromBufferAttribute(Cp,n),e=.95+.16*ne(t.x*7+t.z)*ne(t.y*6)+.083*ne(t.z*31+t.x*12);t.multiplyScalar(e),Cp.setXYZ(n,t.x,t.y,t.z)}r0.computeVertexNormals();var hM=new sn({color:6906724,map:Wn.metal,flatShading:!0});for(let n=0;n<99;n++){let t=n*2.4,e=85+ae()*370,i=1.1+ae()**3*13,r=Ee(gr,r0,hM,me(t)*e,(ae()-.5)*247,ne(t)*e);r.scale.set(i*1.21,i*.78,i),r.rotation.set(ae()*4,ae()*5,ae()*6),Rl.push(r)}var og=Rl.map(n=>{let t=n.position.clone();return t.z<0&&Math.hypot(t.x,t.y)<n.scale.x*1.3-t.z*.067&&(t.x+=(t.x<0?-1:1)*(.17*-t.z+n.scale.x)),t}),s0=new Pi;De(new ja(3.6,2),Vt,0,0,0);Me(0,0,2.42,2.63,.39,at,0);Me(0,0,2.95,2.13,.18,jn,0);for(let n=0;n<12;n++)Ht(0,0,0,0,()=>{A(jt,0,2.651,2.628,.317,.58,.45),A(n%2?uo:aa,0,2.655,2.888,.195,.284,.093,0,0,0,!0)},0,Ie*n/12);for(let n=0;n<3;n++)Ht(0,0,0,0,()=>{A(at,0,4.06,0,1.26,3.81,1.89),A(cs,0,5.63,0,3.21,1.39,3.89),A(16728884,0,6.28,0,2.73,.28,3.08,0,0,0,!0)},0,n*Ie/3);Ft(16730406,0,0,3.08,1.82,1.22,Rt/2,0,0,!0);Ft(16764828,0,0,3.719,.83,.152,Rt/2,0,0,!0);Fn(s0);Vr(s0,0,0,3.7,16721920,12);var kp=it("hud"),Kc=kp.getContext("2d"),oe="model",ji=2.55,Di=.55,Oi=1,Ue=!0,en,Qe,ln=!1,Nn=!1,zr=0,bi=100,Il=0,ea=1,qo=0,xr=0,o0=0,Wc=0,os=0,gl=1,xl=0,Se={},xi=!1,_r=[0,0],Nr=[],a0=[],_l=[],yl=!0,Ti=null,de=!1,En=new Sn,is=new Sn,ws=new Sn,$c=new Sn,Yo=new Hi,fM=new Pn(.123,.103,11.9,16),uM=Sl(9825791),dM=Sl(16740399),pM=new Mc(1),mM=Sl(16759890);function Oe(n,t,e,i=.055,r="sine"){if(!yl||!Ti)return;let s=Ti.createOscillator(),o=Ti.createGain(),a=Ti.currentTime;s.type=r,s.frequency.setValueAtTime(n,a),s.frequency.exponentialRampToValueAtTime(t,a+e),o.gain.setValueAtTime(i,a),o.gain.exponentialRampToValueAtTime(1e-4,a+e),s.connect(o).connect(Ti.destination),s.start(a),s.stop(a+e)}function si(){!Ti&&window.AudioContext&&(Ti=new AudioContext),Ti?.resume()}var Ai=Ke(Rn),lo=Ke(Ai),re=Ke(lo,0,.86,0),Ji=13523230,$i=2170396,as=3754321,zc=new Map;function Hu(n,t,e,i,r,s,o,a,c){zc.has(e)||zc.set(e,new sn({color:e,roughness:.63,metalness:.083}));let l=Ee(n,t,zc.get(e),i,r,s);return l.scale.set(o,a,c),l}var Ui=(n,...t)=>Hu(n,wl,...t),on=(n,...t)=>Hu(n,qp,...t),Un=(n,...t)=>Hu(n,Yp,...t);Ui(re,Ji,0,.27,0,.233,.359,.164);Ui(re,Ji,0,.415,0,.269,.143,.175);Ui(re,as,0,.024,0,.194,.129,.15);Un(re,$i,0,.088,0,.213,.074,.171);Un(re,at,0,.545,0,.165,.091,.148);Un(re,Zt,0,.59,0,.15,.053,.154);var gn=Ke(re,0,.741,0);Ui(gn,Tn,0,0,0,.197,.203,.195);Ui(gn,Zt,0,-.006,-.061,.195,.144,.177);on(gn,Vt,0,-.089,-.197,.174,.098,.089);for(let n of[-1,1]){Un(gn,at,n*.188,-.026,0,.069,.031,.068).rotation.z=Rt/2,Un(gn,Ji,n*.206,-.026,0,.049,.02,.049).rotation.z=Rt/2;for(let t=-3;t<11;t++){let e=t*.178;on(gn,Ji,n*.041,.189*ne(e),.189*me(e),.036,.039,.012).rotation.x=-e}on(re,Tn,n*.132,.337,.135,.069,.414,.064).rotation.z=-n*.084,on(re,jt,n*.142,.33,-.137,.064,.343,.067).rotation.z=-n*.115,on(re,as,n*.193,.071,.016,.084,.134,.159)}on(re,Zt,0,.324,.179,.29,.354,.113);on(re,jt,0,.317,.244,.265,.318,.045);on(re,3555401,0,.347,.272,.207,.196,.021);for(let n=0;n<4;n++)on(re,n===3?aa:at,0,.289+n*.036,.29,.164,.013,.012);for(let n=0;n<3;n++)on(re,[cs,Tn,uo][n],(n-1)*.052,.207,.269,.036,.034,.02);on(re,as,0,.319,-.165,.244,.243,.091);for(let n=0;n<5;n++)on(re,n%2?at:Tn,(n-2)*.041,.33,-.219,.025,.094,.03);var Qc=[];for(let n of[-1,1]){let t=Ke(lo,n*.099,.888,0),e=Ke(t,0,-.403,0),i=Ke(re,n*.233,.425,0),r=Ke(i,0,-.282,0);Ui(t,Ji,0,-.179,0,.104,.259,.117),Un(t,as,0,-.237,0,.108,.058,.111),on(t,Ji,n*.085,-.172,.018,.069,.168,.139),Ui(e,Ji,0,-.093,0,.086,.179,.093),on(e,as,0,-.02,-.076,.145,.148,.064),Un(e,$i,0,-.292,0,.087,.277,.086),Un(e,as,0,-.179,0,.097,.074,.097),Ui(e,$i,0,-.423,-.041,.093,.068,.152),on(e,Zt,0,-.461,-.045,.155,.036,.24),Ui(i,Ji,n*.025,-.12,0,.089,.197,.09),Un(i,Tn,n*.025,-.077,0,.107,.043,.112),Ui(r,Ji,n*.03,-.068,0,.074,.158,.078),Un(r,$i,n*.03,-.199,0,.073,.12,.074),Ui(r,$i,n*.03,-.276,0,.067,.101,.068),t.name="Thigh "+n,e.name="Calf "+n,i.name="Arm "+n,r.name="Forearm "+n,Qc.push({leg:t,shin:e,arm:i,hand:r,s:n})}var Vp=new sn({color:3422005,roughness:.65,metalness:.21});function kr(n,t,e,i=Vp){Ee(n,new qs(new ys(t.map(r=>new Sn(...r))),19,e,7,!1),i)}for(let n of[-1,1]){kr(re,[[n*.135,.31,.177],[n*.167,.49,.119],[n*.155,.538,0],[n*.148,.457,-.123],[n*.121,.306,-.162]],.026,new sn({color:15590608})),on(re,$i,n*.126,.408,.237,.035,.162,.026),on(re,at,n*.127,.447,.26,.021,.021,.021),on(re,at,n*.127,.37,.26,.021,.021,.021),on(re,$i,n*.109,.091,.173,.077,.111,.054),on(re,at,n*.111,.091,.203,.06,.039,.012),Un(gn,Zt,n*.221,-.026,0,.035,.016,.035).rotation.z=Rt/2,Un(gn,at,n*.231,-.026,0,.018,.014,.018).rotation.z=Rt/2;for(let t=0;t<4;t++){let e=.624+.106*t;on(gn,Vt,n*.151*ne(e),-.061,.173*me(e),.011,.032,.021).rotation.y=n*e}}kr(re,[[.15,.7,.028],[.214,.59,.071],[.234,.432,.188],[.183,.27,.231],[.133,.241,.212]],.016);kr(re,[[-.144,.288,-.155],[-.216,.113,-.168],[-.187,-.022,-.099],[-.186,.066,.04]],.024);for(let n=0;n<5;n++)on(re,n%2?jn:$i,-.072+n*.032,.445,.285,.018,.011,.009);for(let n=0;n<3;n++)on(re,Zt,0,.236+n*.016,.292,.064,.006,.009);for(let{leg:n,arm:t,hand:e,s:i}of Qc){for(let r=0;r<4;r++)Un(n,r%2?10109212:Ji,0,-.331-r*.018,0,.082,.021,.094).rotation.z=i*(r%2?-.051:.053),Un(e,r%2?9912605:Ji,i*.029,-.036-r*.024,0,.076,.027,.076).rotation.x=r*.075;on(t,as,i*.071,-.155,.061,.079,.091,.028),on(t,jt,i*.071,-.146,.08,.054,.044,.013),on(t,cs,i*.071,-.152,.09,.049,.016,.012)}var Eu=document.createElement("canvas");Eu.width=Eu.height=256;var Au=Eu.getContext("2d");Au.fillStyle="#eeeeee";Au.fillRect(0,0,256,256);for(let n=0;n<256;n+=4)for(let t=0;t<256;t+=4)Au.fillStyle=(t+n)%8?"#c5c3c2":"#ffffff",Au.fillRect(t,n,2,3);var na=new ci(Eu);na.wrapS=na.wrapT=Hs;na.repeat.set(2,2);na.anisotropy=4;na.colorSpace=rn;for(let[n,t]of zc)[Ji,as,$i].includes(n)&&(t.map=na,t.bumpMap=na,t.bumpScale=.0014,t.roughness=.78),[Tn,jt,at].includes(n)&&(t.map=Wn.metal,t.roughness=.42,t.metalness=.363);var gM=new sn({color:8008218,roughness:.93}),xM=new sn({color:16759939,roughness:.77}),Xc=new sn({color:1580065,roughness:.41,metalness:.38});function Ce(n,t,e,i,r,s,o,a){return Hu(n,an,t,e,i,r,s,o,a)}for(let{leg:n,shin:t,arm:e,hand:i,s:r}of Qc){for(let s=0;s<4;s++)Un(t,s%2?8007705:10305563,0,-.013-.016*s,0,.09,.014,.091).rotation.z=r*.065,Ce(t,1250841,0,-.491,.058-s*.052,.157,.023,.037),Ce(t,5328201,0,-.263-s*.026,-.081,.099,.01,.012);Ce(t,3223345,0,-.06,-.089,.116,.113,.049),Ce(t,6842211,0,-.061,-.118,.084,.068,.019);for(let s=0;s<3;s++)Ce(t,Zt,0,-.075+.016*s,-.13,.061,.006,.008);for(let s of[-1,1])kr(n,[[r*.088,-.023,s*.04],[r*.116,-.163,s*.04],[r*.103,-.251,s*.04],[r*.071,-.382,s*.036]],.004,gM),kr(e,[[r*.07,.003,s*.059],[r*.097,-.108,s*.058],[r*.074,-.207,s*.053]],.004,xM);Ce(n,8600093,r*.103,-.208,0,.054,.151,.138),Ce(n,11620390,r*.135,-.171,0,.027,.051,.138),Un(n,as,0,-.272,0,.108,.024,.111),Ce(e,4795941,r*.112,-.125,0,.027,.109,.105),Ce(e,Tn,r*.131,-.114,0,.016,.029,.081),Ce(e,13735500,r*.131,-.145,0,.016,.019,.081);for(let s=0;s<4;s++){let o=(s-1.5)*.022;Ui(i,2434600,r*.034,-.332+.006*fn(s-2),o,.029,.046-.003*fn(s-2),.016),Ce(i,1579548,r*.046,-.322,o,.028,.01,.024)}Ui(i,2369066,-r*.009,-.292,-.046,.025,.047,.023).rotation.x=.48,Un(i,jt,r*.03,-.203,0,.083,.022,.082),Ce(i,3158586,r*.093,-.148,0,.049,.093,.09),Ce(i,r>0?jn:8239804,r*.123,-.151,0,.012,.051,.062)}var th=new Ja({color:8471330,roughness:.148,metalness:.47,clearcoat:1,clearcoatRoughness:.12}),_M=Ee(gn,new Zr(.207,48,20,Rt*1.14,Rt*.72,1.13,.846),th,0,.004,-.033);_M.scale.y=.991;for(let n of[-1,1]){let t=[];for(let i=0;i<=20;i++){let r=(i/20-.5)*2.37;t.push([.19*ne(r),n*.085+.004*me(r),-.036-.193*me(r)])}kr(gn,t,.011,Xc);let e=[];for(let i=0;i<=12;i++){let r=-.263+i*.212;e.push([n*.106,.173*ne(r),.171*me(r)])}kr(gn,e,.008,Xc);for(let i=0;i<5;i++)Ce(gn,i%2?as:at,n*.126,-.083,.139-i*.018,.044,.012,.021).rotation.y=n*.708;Ce(gn,at,n*.064,-.112,-.171,.058,.067,.063).rotation.z=-n*.19,Un(gn,Zt,n*.233,-.026,.001,.031,.015,.032).rotation.z=Rt/2,Ce(gn,Tn,n*.242,-.026,.001,.015,.013,.049)}Ce(gn,3487803,0,-.124,-.214,.117,.081,.066);for(let n=0;n<4;n++)Ce(gn,9012861,0,-.15+n*.015,-.251,.08,.007,.008);kr(re,[[.021,.612,-.17],[.146,.488,-.191],[.234,.288,-.174],[.215,.157,-.111],[.128,.129,-.145]],.026,Xc);for(let n=0;n<5;n++)Un(re,n%2?at:$i,.232,.327-n*.023,-.169,.029,.015,.03).rotation.z=.078;for(let n of[-1,1]){Ce(re,1382684,n*.152,.271,-.142,.056,.241,.038),Ce(re,jt,n*.153,.218,-.17,.06,.056,.033);for(let t=0;t<4;t++)Ce(re,$i,n*.151,.202+.011*t,-.19,.037,.003,.012);Ce(re,5256996,n*.202,.116,.026,.075,.114,.096),Ce(re,jn,n*.219,.138,.075,.068,.026,.017);for(let t=0;t<3;t++)Ce(re,t===1?cs:jt,n*.171,.413+t*.021,.165,.028,.014,.034)}Ce(re,1778213,0,.302,-.202,.236,.212,.068);Ce(re,9342083,0,.305,-.242,.204,.178,.022);Ce(re,1516073,0,.322,-.259,.183,.112,.021);for(let n=0;n<5;n++){Ce(re,n%2?9671822:11619372,(n-2)*.036,.248,-.264,.03,.023,.018);for(let t=0;t<3;t++)Ce(re,[7584725,10197905,14981432][t],(n-2)*.032,.291+t*.031,-.274,.022,.014,.01)}var Wu=document.createElement("canvas");Wu.width=384;Wu.height=128;var la=Wu.getContext("2d");la.fillStyle="#161b1e";la.fillRect(0,0,384,128);la.textAlign="center";la.font="bold 69px monospace";la.fillStyle="#cbc3ac";la.fillText("YT / 07",192,77);for(let n=0;n<60;n++)la.fillRect(13+n*6,93,1+n*3%5,18);var ag=new ci(Wu);ag.colorSpace=rn;Ee(re,new dn(.137,.046),new sn({map:ag}),0,.361,.3);function Rp(n,t,e,i,r,s){let o=new Pn(1,1,1,40,31,!0),a=o.attributes.position;for(let c=0;c<a.count;c++){let l=.5-a.getY(c),h=Math.atan2(a.getX(c),a.getZ(c)),f=l*26+.72*ne(h*3+l*3.4)+ne(h+l*7)*.787,d=.039*ne(f)+.018*ne(1.82*f)+.039*me(h*6+.74*me(l*5)),u=.82+.23*ne(l*Rt)+d-.09*l;a.setXYZ(c,a.getX(c)*r*u,a.getY(c)*i,a.getZ(c)*s*u)}o.computeVertexNormals(),Ee(n,o,zc.get(Ji),t,e,0)}for(let{leg:n,shin:t,arm:e,hand:i,s:r}of Qc){Rp(n,0,-.197,.389,.112,.128),Rp(e,r*.023,-.139,.291,.1,.101),Rp(i,r*.024,-.068,.227,.081,.092),n.position.x=r*.109,n.rotation.z=r*.039,e.rotation.z=r*.115,i.rotation.x=.214,Un(n,4469802,0,-.244,0,.119,.057,.125).rotation.z=-r*.072,Ce(n,at,r*.056,-.251,-.111,.058,.046,.02),Ce(n,$i,r*.056,-.251,-.123,.035,.026,.01);for(let o of[-1,1]){kr(t,[[o*.068,-.377,.032],[o*.078,-.394,-.07],[o*.056,-.403,-.152],[o*.01,-.416,-.189]],.003,Vp);for(let a=0;a<4;a++)Ce(t,4800313,o*.053,-.263-.023*a,-.074,.019,.017,.021),kr(t,[[o*.053,-.261-.023*a,-.087],[.011,-.272-.023*a,-.101],[-o*.053,-.282-.023*a,-.087]],.004,Xc)}let s=[[r*.134,.463,-.136],[r*.177,.277,-.111],[r*.169,.127,-.093],[r*.105,.066,-.155],[r*.039,.054,-.161]];for(let o=-3;o<=3;o++)kr(re,s.map(([a,c,l])=>[a+o*.007,c+o*.004,l-.016]),.006,o===0?Vp:Xc);Ce(re,$i,r*.14,.085,-.15,.092,.107,.072),Ce(re,8413767,r*.14,.102,-.192,.088,.043,.018),Ce(re,jn,r*.14,.099,-.203,.02,.017,.007)}Ui(re,9845529,0,.013,0,.203,.134,.161);Ce(re,jt,0,.068,-.182,.108,.072,.028);Ce(re,Zt,0,.068,-.2,.073,.043,.014);Ce(re,at,0,.068,-.21,.028,.019,.009);var Xu=document.createElement("canvas");Xu.width=1024;Xu.height=512;var Qr=Xu.getContext("2d");Qr.fillStyle="#0e1115";Qr.fillRect(0,0,1024,512);for(let n=0;n<16;n++){Qr.fillStyle=n%3?"#51463d":"#8ba5b9",Qr.fillRect(n*64+2,162,60,118),Qr.fillStyle="#ffc781",Qr.fillRect(n*64+2,294,61,6),Qr.fillStyle="#effcff",Qr.fillRect(n*64+3,143,57,13);for(let t=0;t<11;t++)Qr.fillStyle=["#ffaa56","#fff3da","#3ab7ea","#ff3404"][t%4],Qr.fillRect(n*64+4+t*5,307+(n+t*5)%4*6,3,5)}var l0=new ci(Xu);l0.colorSpace=rn;l0.mapping=tl;th.envMap=l0;th.envMapIntensity=1.4;th.metalness=.765;th.roughness=.102;gn.scale.set(.766,.775,.792);gn.position.y=.72;lo.scale.set(.865,1,.936);var ca=new Ir;ca.background=new xe(659477);ca.add(new js(11852031,7096891,1.47));for(let[n,t,e,i,r]of[[-3,4,-3,16772047,3.37],[2,1,2,9098751,3.14],[1,1,-2,16759687,.836]]){let s=new Qa(i,r);s.position.set(n,t,e),ca.add(s)}re.name="Torso";gn.name="Helmet";var c0=lo.clone();c0.name="Flight crew";ca.add(c0);c0.children.filter(n=>n.isGroup&&n.position.y>.88).forEach(n=>{n.rotation.z=n.position.x*.382,n.rotation.y=-n.position.x*1.17,n.rotation.x=n.position.x*.498});Ee(ca,new Pn(.563,.56,.078,64),new sn({color:3159352,metalness:.52,roughness:.51}),0,-.03,0);Ee(ca,new jr(.527,.006,5,64),Sl(13015638),0,.013,0).rotation.x=Rt/2;var h0=Ke(ls),no=lo.clone();h0.add(no);no.position.set(-.551,-1.718,-.137);var Ip=no.getObjectByName("Torso"),yM=no.getObjectByName("Helmet"),lg=[];for(let n of[-1,1]){let t=no.getObjectByName("Thigh "+n);t.rotation.x=1.508,no.getObjectByName("Calf "+n).rotation.x=-1.37,lg.push([n,no.getObjectByName("Arm "+n),no.getObjectByName("Forearm "+n)]),Ht(n*.551,-.955,-.095,0,()=>{Ft(Vt,0,-.336,0,.136,.64),A(Zt,0,-.101,0,.722,.113,.682),De(an,8934962,0,-.015,0,.667,.141,.624),Ht(0,.263,.347,0,()=>{De(an,Zt,0,0,0,.714,.707,.136);for(let e=-2;e<=2;e++)De(an,8671538,0,e*.125,-.087,.63,.12,.139);for(let e of[-1,1]){ye(at,[e*.308,-.319,.052],[e*.308,.287,.057],.021);for(let i of[-.19,.18])A(jt,e*.305,i,.066,.053,.073,.027);A(Zt,e*.305,.31,.013,.084,.167,.131)}A(5854805,0,0,.079,.464,.492,.041),A(3814706,0,0,.106,.412,.445,.014);for(let e=0;e<7;e++)A(Zt,0,.112-e*.034,.116,.337,.017,.014)},.174);for(let e of[-1,1])A(Vt,e*.324,.104,-.019,.039,.263,.102),De(an,3747368,e*.324,.242,-.058,.092,.067,.476)})}Fn(h0);var H1=new Sn(0,-1,0);function vM(n){if(h0.visible=n,nn.gloves.visible=!n,nn.yoke.position.x=n?-.551:0,!!n){Ip.rotation.set(-.078+Ni*.026,-Ki*.084,os*.073),yM.rotation.set(rs*.22,-Ki*.299,-os*.17),nn.yoke.updateWorldMatrix(!0,!1),Ip.updateWorldMatrix(!0,!1);for(let[t,e,i]of lg){let r=new Sn(t*.213,.059,.054).applyMatrix4(nn.yoke.matrixWorld),s=Ip.worldToLocal(r).sub(e.position),o=s.clone().normalize(),a=je(s.length(),.04,.553),c=.282,l=.281,h=(c*c-l*l+a*a)/(2*a),f=new Sn(.27*t,-1,.131);f.addScaledVector(o,-o.dot(f)).normalize();let d=f.multiplyScalar(Math.sqrt(Je(0,c*c-h*h))).addScaledVector(o,h),u=s.sub(d).normalize();e.quaternion.setFromUnitVectors(H1,d.normalize()),i.quaternion.setFromUnitVectors(H1,u.applyQuaternion(e.quaternion.clone().invert()))}}}var We=D1({gunDeck:hs,rig:nn,suit:lo,group:Ke,mesh:Ee,box:A,disc:Ft,ring:Me,line:ye,add:De,ball:wl,local:Ht,bake:Fn,cushion:an,tex:Wn,tone:Oe}),Ge=nn.state,cg=[];nn.deck.traverse(n=>{(n.name.startsWith("Control ")||n.name.startsWith("Needle ")||n.name.startsWith("Preset ")||n.name.startsWith("Utility "))&&cg.push([n,i0.getObjectByName(n.name)])});var Us=!1,we=!1,jo=-1,Cu=-1,Gp=0,Jo=0,vl=0,Ni=0,ni=0,pi=!1,Zi=0,_u=0,W1=0,yu=0,vu=0,kc=0,Ru=0,Ki=0,rs=0,qc=0,Fr=!1,Es=0,co=Ke(Rn,tr,1.177,er);co.name="Holotable";var MM=new Co({color:8972543,transparent:!0,opacity:.78,depthWrite:!1});for(let n=0;n<4;n++){let t=new He().setFromPoints(Array.from({length:81},(e,i)=>new Sn(.295*me(i*Rt/40),n*.024,.295*ne(i*Rt/40))));co.add(new Wa(t,MM))}var hg=Ke(co,0,.377,0);hg.rotation.x=.777;var Is=Ke(hg);Is.scale.setScalar(.021);var Pl=new Zn({transparent:!0,depthWrite:!1,side:hi,vertexShader:`varying vec3 N;
 void main(){N=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 N;
 void main(){
 vec3 n=normalize(N);
 float facing=abs(n.z);
 float stripe=.77+.23*cos(gl_FragCoord.y*2.32);
 float r=.26+.26*abs(n.y)+.45*(1.-facing);
 gl_FragColor=vec4(vec3(.053,.66,1.)*stripe*r,.54);
 }`});for(let n of un.children)n.isMesh&&!n.isInstancedMesh&&n.material.map===Wn.armor&&(Ee(Is,n.geometry,Pl),Is.add(new Ro(new cc(n.geometry,25),new Co({color:12382207,transparent:!0,opacity:.526}))));var SM=Ee(Is,new Pn(1.76,1.76,5.8,16),Pl,11,0,-9.46);SM.rotation.x=Rt/2;Ee(Is,new Pn(1.79,1.01,2.84,16),Pl,11,0,-13.53).rotation.x=Rt/2;Ee(Is,new Pn(1.55,1.55,7,16),Pl,8.21,0,-6.41).rotation.set(Rt/2,-.906,0,"YXZ");Ee(Is,new Zr(3.8,24,8,0,Ie,0,.7),Pl,-5.28,1.94,-2.25).rotation.x=2.316;for(let n=0;n<6;n++)Ee(Is,new Pn(1.32,1.38,.38,20),Pl,(n%3-1)*3.33,1.986-.816*(n>2),n<3?5.91:9.12);for(let n=0;n<24;n++)Ht(0,0,0,n*Ie/24,()=>A(uo,0,.095,.346,.006,n%3?.024:.05,.041,0,0,0,!0));Fn(co);var fg=[];for(let n of[3,8,13]){let t=Jc[n],e=Ei[n][3]-1.08,i=Ke(t,0,1.43,-e+(n===8?1.105:.919));i.name="Coolant rotor",Ft(2304304,0,0,0,.305,.049,Rt/2),Me(0,0,.052,.296,.026,at,0),Me(0,0,.073,.251,.012,jn,0);for(let r=0;r<9;r++)Ht(0,0,.079,0,()=>A(r%3?at:jt,0,.155,0,.063,.178,.036,0,0,.229),0,r*Ie/9);Ft(Zt,0,0,.091,.108,.109,Rt/2),Ft(at,0,0,.144,.071,.04,Rt/2),Fn(i),fg.push([n,i])}var Gn=O1({hold:Rn,ship:un,cabinGroups:Jc,cabins:Ei,gear:Zc,dish:Ou,group:Ke,mesh:Ee,disc:Ft,box:A,add:De,local:Ht,bake:Fn,line:ye,ring:Me,ball:wl,cushion:an,label:gi,contact:Xo,coords:Yi,glowTex:El,walkable:dl,navigate:Tg,tone:Oe,allowed:Ko}),Gr=Gn.state,Qi=I1({hold:Rn,group:Ke,mesh:Ee,box:A,disc:Ft,ring:Me,line:ye,add:De,ball:wl,local:Ht,bake:Fn,cushion:an,label:gi,flare:Vr,contact:Xo,machinery:Gn,gunDeck:hs,tone:Oe});function f0(n){si(),Qi.choose(n),Ps.update();for(let[t,e]of[...it("friends").children].entries())e.setAttribute("aria-pressed",String(n===t));it("who").textContent=Qi.ids[n]+"\u3000"+Qi.names[n]+"\u5DF2\u52A0\u5165\u968F\u884C",Ue=!0}for(let[n,t]of[...it("friends").children].entries())t.onclick=()=>f0(n);function ug(){oe==="model"&&(vr("hold"),si()),!(oe!=="hold"||we)&&(Re===5?Ds():(Re=4,nh()))}it("companion").onclick=it("museum").onclick=ug;it("glowProps").onclick=()=>{si(),Qi.lights(),it("glowProps").textContent=Qi.on?"\u7184\u706D\u5149\u5251":"\u70B9\u4EAE\u5149\u5251",Ue=!0};it("crewDemo").onclick=()=>Wo(()=>ml(1));it("roam").onclick=()=>{Ds(),f0(Qi.chosen)};var Hp=new Map([[3,0],[7,4],[8,3],[10,0],[11,0],[13,4],[14,1]]),u0=new Map;for(let[n,t]of Hp){let h=function(){let[f,d,u]=nn.controlData[t],g=Ge[t];l.position.x=(g-1)*.193,o.fillStyle="#071016",o.fillRect(0,0,666,232),o.fillStyle="#a7b6be",o.font="bold 35px monospace",o.fillText("0"+(t+1)+"   /   "+f,21,43),o.fillStyle="#ffb84e",o.fillText("R",601,43),o.font="bold 60px sans-serif",o.fillStyle="#e4eceb",o.fillText(d,22,126),o.fillStyle="#83d8f9",o.fillText(u[g],346,126);for(let x=0;x<3;x++)o.fillStyle=x===g?"#90e8cf":"#354652",o.fillRect(22+211*x,160,191,52),o.fillStyle=x===g?"#062030":"#adc4d6",o.font="bold 33px sans-serif",o.fillText(u[x],58+211*x,198,134);a.needsUpdate=!0},e=[3,8,13].includes(n),i=[7,14].includes(n),r=Ke(Jc[n]);r.name="Remote \xB7 "+Ei[n][1],e?(r.position.set(.975,1.562,-9.572),r.rotation.y=-1.293):i?r.position.set(0,1.592,-Ei[n][3]+1.18):r.position.set(n===10?.628:.88,1.668,n===10?-11.543:-11.794),A(Vt,0,0,-.062,.756,.453,.146),A(at,0,0,.016,.73,.413,.023),A(Zt,0,0,.033,.698,.381,.023);for(let f of[-1,1])for(let d of[-1,1])Ft(Bi,f*.326,d*.163,.052,.013,.014,Rt/2),A(Zt,f*.326,d*.163,.061,.017,.003,.005,0,0,-f*.382);for(let f=0;f<3;f++){let d=(f-1)*.193;A(5526867,d,-.123,.071,.173,.072,.053),A(Xn,d,-.115,.099,.141,.048,.018);for(let u=-3;u<=3;u++)A(at,d+u*.016,-.115,.109,.004,.044,.006)}Fn(r);let s=document.createElement("canvas");s.width=666,s.height=232;let o=s.getContext("2d"),a=new ci(s);a.colorSpace=rn,a.anisotropy=4;let c=Ee(r,new dn(.591,.199),Sl(16777215),0,.064,.053);c.material.map=a;let l=Ee(r,new In(.123,.009,.008),Sl(Ei[n][2]),0,-.076,.088);h(),u0.set(n,{face:c,update:h,id:t})}var bn=!1,Pp=null,Lp=0,Mn=0,ts=0,to=0,dg,Mu=0,pg=B1(Ml),Iu=["\u73AF\u661F\u6E2F","\u7425\u73C0\u661F\u5E26","\u9752\u84DD\u53CC\u661F","\u5317\u5195\u661F\u4E91"],bM=[16777215,16756592,8776447,12689663],Ps=N1({$:it,state:Gr,change:gg,command:TM});nn.connect(n=>Gr[hr[n][0]],n=>{let[t,,e]=hr[n];gg(t,(Gr[t]+1)%(t==="lockers"?2:e.length))});function mg(){Oe(286,84,.063,.036,"triangle"),Oe(885,445,.046,.009)}function gg(n,t){si(),mg(),n==="light"&&Ll(0),n==="holo"&&(Fr=!!t,Oe(281,t?827:120,.23)),n==="gear"&&oe==="model"&&(t?oo(6):so===6&&oo(0)),n==="dish"&&oe==="model"&&t&&oo(3),n==="alarm"&&t&&Oe(682,335,.21,.029),Gn.change(n,t),Ue=!0}function TM(n){if(si(),n==="jump"){Tl(!1),d0();return}n==="test"&&Oe(201,594,.17),n==="done"&&Oe(513,1062,.17,.034),n==="read"&&Oe(632,736,.067,.011)}function Tl(n=!bn){n&&(we||ln||Mn||it("manual").open||it("deckMap").open)||(si(),bn=n,n&&(oe==="hold"&&Hn.length&&nr(),document.body.classList.remove("clean"),Ps.active(oe),ts>0&&(it("shortJump").disabled=!0,it("shortJump").title="\u8DC3\u8FC1\u5F15\u64CE\u51B7\u5374\u4E2D")),it("systems").setAttribute("aria-expanded",String(n)),document.body.classList.toggle("systemsOpen",n),it("engineRoom").hidden=!n,Se={},mi.clear(),ra=sa=0,_r=[0,0],xi=!1,Zi=0,Oe(n?274:440,n?522:198,.092,.031),Cn.style.cursor="",Ue=!0)}it("systems").onclick=()=>Tl();it("systemsBack").onclick=()=>Tl(!1);function xg([n,t]){si(),mg(),Es=.6;let e=Gn.cycle(n,t);Ps.update(),Ls(e),Ue=!0}function _g(n){if(!(Re||Be||we||oe!=="hold"||bn||Hn.length))return Gn.hit(te,2*n.clientX/en-1,1-2*n.clientY/Qe,ee)}function wM(n){let{motion:t,lamps:e}=Gn.outside(n,dr,oe),i=oe==="hold"&&!we&&!Be&&Re!==4;if(ln||Gn.deck(n,dr,ee,te.position,!i,Ls),Qi.update(dr,n,i,null),i&&!Re&&!Wp&&(re.position.y=.86+.0051*ne(dr*2.51),Es===0&&(gn.rotation.y=.092*ne(dr*.828))),t&&oe==="model"&&(yr.shadow.needsUpdate=!0),Lp+=n,!document.hidden&&Lp>=(i?.072:t?.058:.136)&&((oe==="model"&&(t||e)||i||we||bn)&&(Ue=!0),Lp=0),bn||Ps.testing){let r=Gn.rover.position;Ps.refresh(n,{now:dr,unit:Qi.ids[Qi.chosen],location:Be?"\u4E3B\u7532\u677F":Nu(r.x,r.z),angle:Gn.angle,open:Gn.bayDoors.filter(s=>s.t>.78).length,pinned:Gn.bayDoors.filter(s=>s.pin).length,doorMotion:Gn.bayDoors.filter(s=>s.t>0&&s.t<1).length,cases:Gn.cases.filter(s=>s.open).length,thrust:de?zr:0})}if(Ti){Pp||(Pp=F1(Ti));let[r,s]=Rs(ee.x,ee.z);Pp(Gr,yl&&!document.hidden&&!ln&&(oe!=="model"||bn),i&&s>8.24&&[3,8,13].includes(r),i&&ee.distanceTo(Gn.rover.position)<3,!!Mn)}}function Vc(n){it("radioLog").hidden=!n,it("radioLog").textContent=n}function d0(){!de||ln||Mn||ts>0||we||bn||(si(),dg=[Nn,Us],po(!0,!0),Rg(),Rl.forEach(n=>n.visible=!1),xi=!1,_r=[0,0],Se={},mi.clear(),Ni=xr=Zi=0,Mn=.001,document.body.classList.add("inTransit"),Vc("\u8DC3\u8FC1\u5F15\u64CE\u5145\u80FD\u3000 /\u3000"+Iu[(to+1)%Iu.length]),Oe(42,422,1.364,.128,"triangle"),Oe(78,911,1.759,.044),Ue=!0)}function yg(){Mn=0,document.body.classList.remove("inTransit"),pg.cloud.visible=!1,it("jump").disabled=!1,it("jump").firstChild.nodeValue="\u8DC3\u8FC1",Mu=ts=0,Vc("")}function EM(n){if(!Mn){Mu>0&&(Mu-=n)<=0&&Vc(""),ts>0&&(ts=Je(0,ts-n),it("jump").disabled=ts>0,it("jump").firstChild.nodeValue=ts>0?"\u51B7\u5374 "+Math.ceil(ts)+"s":"\u8DC3\u8FC1");return}let t=Mn;if(Mn+=n,t<1.415&&Mn>=1.415&&(Vc(""),Oe(255,37,1.67,.178,"triangle"),to=(to+1)%Iu.length,Gc.position.copy(is).addScaledVector(ws,to%2?-.329:.372).addScaledVector($c,.136).normalize().multiplyScalar(486),O3.rotation.y=to*1.408,Gc.scale.setScalar(1.24+.2*to),z3.material.uniforms.tint.value.setHex(bM[to])),t<3.708&&Mn>=3.708&&Oe(372,79,.85,.095,"triangle"),Mn>=4.56){yg(),ts=8,it("jump").disabled=!0,Mu=2.6,po(...dg);for(let[e,i]of Rl.entries())i.position.copy(og[e]).applyQuaternion(Yo).add(En),i.visible=!0;ni=0,pi=!1,Ki=rs=kc=0,_r=[0,0],xi=!1,Se={},v0(),Vc("\u5DF2\u62B5\u8FBE\u3000 /\u3000"+Iu[to]),Oe(460,844,.155,.031)}Ue=!0}it("jump").onclick=d0;var Pu=new Mi;function vg(n){let t=u0.get(Rs(ee.x,ee.z)[0]);return!t||Re||we||Lu()?.[1]!==t.id?!1:(Pu.setFromCamera({x:n.clientX/en*2-1,y:1-n.clientY/Qe*2},te),Pu.intersectObject(t.face.parent,!0).length>0)}function Lu(){if(oe==="hold"&&!we&&!Re&&!Hn.length&&Be)return["\u8C03\u8282\u89C2\u5BDF\u8231\u7167\u660E",0];if(oe==="hold"&&!we&&Re===1)return[Fr?"\u5173\u95ED\u5168\u606F\u56FE":"\u542F\u52A8\u5168\u606F\u56FE",-1];if(!Be&&oe==="hold"&&!Hn.length&&!Re&&!we){let[n,t]=Rs(ee.x,ee.z);if(eh())return["\u9A7E\u9A76\u53F0",-2];if(Math.hypot(ee.x-tr,ee.z-er)<3.27)return[Fr?"\u5173\u95ED\u5168\u606F\u56FE":"\u542F\u52A8\u5168\u606F\u56FE",-1];if(t>8.78&&n===0)return[Gn.lift.high?"\u964D\u4E0B\u8D27\u68AF":"\u5347\u8D77\u8D27\u68AF",-3,"lift",n];if(t>8.78&&n===5)return["\u5207\u6362\u5761\u9053\u5F15\u5BFC\u706F",-3,"ramp",n];if(t>8.78&&[1,6,15].includes(n))return[Gn.cases.find(e=>e.i===n).open?"\u5408\u4E0A\u8D27\u7BB1":"\u6253\u5F00\u8D27\u7BB1",-3,"case",n];if(t>8.78&&[4,9,12].includes(n))return["\u6C14\u5BC6\u81EA\u68C0",-3,"seal",n];if(t>6.482&&t<8.76&&fn(Rs(ee.x,ee.z)[2])<1.11)return[Gn.bayDoors[n].pin?"\u6062\u590D\u611F\u5E94":"\u4FDD\u6301\u8231\u95E8\u5F00\u542F",-3,"door",n];if(t>=8.87&&Hp.has(n)){let e=Hp.get(n);return[nn.controlData[e][1],e]}}return null}function Ls(n){qc=2.1,it("feedback").textContent=n,it("feedback").hidden=!1}function p0(){let n=Lu();if(!n)return;si(),Es=.6;let t=n[1];if(t===-3){xg(n.slice(2));return}if(t===-2){Es=0,ho(!0);return}t===-1?(Fr=!Fr,Gr.holo=Number(Fr),Ps.update(),co.rotation.y=0,Oe(310,Fr?780:120,.22),Ls(Fr?"\u5168\u606F\u8239\u4F53\u5DF2\u542F\u52A8":"\u5168\u606F\u8239\u4F53\u5DF2\u5173\u95ED")):Ll(t),Ue=!0}function m0(n){it("panelReadout").textContent=nn.legend(n)}function Ll(n){si(),Cu=n;let t=Ge[5],e=nn.cycle(n);Cu=n,Sg.forEach(i=>i()),Gp=n===37?1.58:.28,Oe(427,126,.042,.048,"triangle"),Oe(667+n*46,698+n*49,.095,.019),Gr.light=Ge[0],Ps.update(),Ge[5]!==t&&(Zi=0);for(let i of u0.values())i.update();we?m0(n):Ls(e),Ue=!0}function ho(n){n&&(ln||!(de||oe==="hold"&&eh()))||(we=n,n&&(nr(),Ds(),de&&!Nn&&po(!0,!1),document.body.classList.remove("clean"),it("panelTitle").textContent=de?"\u9A7E\u9A76\u53F0\u3000/\u3000\u98DE\u884C\u5DF2\u6682\u505C":"\u9A7E\u9A76\u53F0\u3000/\u3000\u505C\u9760",it("closePanel").textContent=de?"\u7EE7\u7EED\u98DE\u884C\u3000B":"\u79BB\u5F00\u63A7\u5236\u53F0\u3000B",it("launch").hidden=de,m0(-1)),jo=-1,Cu=-1,Cn.style.cursor="",mi.clear(),Se={},xi=!1,_r=[0,0],Zi=0,it("feedback").hidden=!0,qc=0,document.body.classList.toggle("console",n),it("controls").hidden=!n,Kc.clearRect(0,0,en,Qe),Ue=!0,Oe(n?220:470,n?470:220,.104,.028))}function Mg(n){return Fi()||bn||Mn||!we&&(!de||!Nn||Us||ln)?-1:nn.pick(ur,n.clientX/en*2-1,1-n.clientY/Qe*2)}function X1(n){nn.animate(n,Ki,rs,de?os:0,Ni,Gr.alarm?.39+.36*ne(dr*4):xr,we,Se.Space||xi,ni,pi,Fi());for(let[e,i]of Z3)e.intensity=i*[.28,1,1.62][Ge[0]];if(oe==="hold"){for(let[e,i]of AM)e.intensity=i*[.34,1,1.53][Ge[0]];for(let[e,i]of fg)i.rotation.z=Gn.spin*(e===8?1+Ge[3]*.62:e===13?.7+.54*Ge[4]:.595);co.visible=Fr&&(Re===1||!Be)&&Math.hypot(te.position.x-tr,te.position.z-er)<8,co.rotation.y=Math.atan2(te.position.x-tr,te.position.z-er),Is.rotation.y=dr*.463,Gu.intensity=Fr?2.46:.64}let t=de?Nr.map(e=>{let i=e.o.position.clone().sub(En);return[i.dot(ws),i.dot(is)]}):[];if(nn.screens({contacts:t,clock:de?xl:dr,speed:de?zr:0,hp:de?bi:100,boost:de?gl:1,heat:de?ni:0,roll:de?os:0,locked:pi,wave:de?ea:0,kills:de?Il:0,offline:!de}),!de)for(let[e,i]of cg)i.rotation.copy(e.rotation),i.position.copy(e.position)}var AM=Rn.children.filter(n=>n.isLight&&!pl.includes(n)&&n!==Gu).map(n=>[n,n.intensity]),dr=0,Dp=0,Nc=0;it("focus").onclick=()=>ho(!0);it("device").onclick=p0;it("closePanel").onclick=()=>ho(!1);it("launch").onclick=()=>{ho(!1),Nn=!0,vr("fly")};var bs;function CM(){if(!Ti||!bs&&!de)return;if(!bs){let e=Ti.createGain();e.gain.value=0,e.connect(Ti.destination);let i=[1,1.021,2.994].map(()=>{let r=Ti.createOscillator();return r.type="triangle",r.connect(e),r.start(),r});bs={gain:e,oscs:i}}let n=Ti.currentTime,t=yl&&de&&!ln&&!we&&!bn;t===bs.active&&(!t||fn(zr-bs.speed)<.05)||(bs.active=t,bs.speed=zr,bs.gain.gain.setTargetAtTime(t?.027:0,n,.08),bs.oscs.forEach((e,i)=>e.frequency.setTargetAtTime((42+zr*.35)*[1,1.021,2.994][i],n,.104)))}var Sg=nn.controlData.map(([n,t,e],i)=>{let r=document.createElement("button");return it("switchList").append(r),r.onclick=()=>Ll(i),()=>{r.innerHTML=t+"<small>"+e[Ge[i]]+"</small>"}});Sg.forEach(n=>n());var bg=Ee(Ai,new dn(1.31,1.24),new Fe({map:El,color:0,transparent:!0,depthWrite:!1}));bg.rotation.x=-Rt/2;bg.position.y=.026;var ri=0,ro=.2,Hn=[],Wp=!1,es=0,q1=0,ia=!1,Du=2.97,ra=0,sa=0;Xo(Ai,0,0,1.355,1.769,.017);var ee=Ai.position,Be=0,qu=null,Yu=null,Uu=null,Up=[0,.39],RM=[-.32,1.48],IM=[Qo,ta-17.31];function g0(n,t){return t<-10.03&&fn(n-Qo)<2.11}function Ko(n,t,e=!1,i=0){let r=(e?.046:.221)+i;if(Be)return Math.hypot(n,t)<1.41-r&&(t>-.773+r||fn(n)>.783+r);let[s,o,a]=Rs(n,t),c=fn(a);if(g0(n,t)){let l=fn(n-Qo),h=t-ta;if(h<-18.97+r||l>1.895-r)return!1;if(h>-14.4)return l<1.19-r;for(let[f,d]of[[1.219,-15.68],[.959,-17.93]])if(fn(l-f)<.486+r&&fn(h-d)<.553+r)return!1;return!0}return o<eo-.43?Math.hypot(n,t)<1.149+r&&!(fn(n)<.47-r&&t>-.08)||Math.hypot(n-tr,t-er)<.664+r||n<tr+.27+r&&fn(t-er)<1.92+r?!1:o<4.08-r?!0:Tu.includes(s)&&c<.953-r:o<eo+.31?Tu.includes(s)&&c<.897-r:o<mr-.339?o>=eo+.323+r*.54&&o<mr-.296-r*.56||c<.826-r:o<mr+.49?c<.869-r:s===2?c<1.336-r&&n<10.73-r&&t>-10.18:o>Ei[s][3]-.252-r||c>o*di-.182-r?!1:[1,6,15].includes(s)?c<.742-r+Je(0,o-9.62)*.111&&o<Ei[s][3]-1.376-r:[3,8,13].includes(s)?c<.927-r&&o<Ei[s][3]-1.13-(s===8?.91:.712)-r:s===10?a>-.699+r&&a<.75-r&&o<11.672-r:s===11?c<.962-r&&o<11.112-r:s===7||s===14?c<.914-r&&o<10.648-r:s===0?c<1.38-r&&o<11.627-r&&(a>-.841+r||fn(o-10.472)>.532+r):c<(s===9?.851:1.065)-r&&o<Ei[s][3]-.632-r}function Nu(n,t){if(Be)return Be===1?"\u4E0A\u5C42\u89C2\u5BDF\u4F4D":"\u4E0B\u5C42\u89C2\u5BDF\u4F4D";if(g0(n,t))return"\u9A7E\u9A76\u8231";if(Math.hypot(n,t)<1.29)return"\u4E2D\u592E\u7AD6\u4E95";let[e,i]=Rs(n,t);return i<eo?"\u4E3B\u4F11\u606F\u8231":i<mr?"\u73AF\u5F62\u8D70\u5ECA":e===2?"\u9A7E\u9A76\u8231\u901A\u9053":Ei[e][0]}function eh(){return Be===0&&g0(ee.x,ee.z)&&ee.z<ta-15.91}var Zu=Ei.map((n,t)=>[n[0],t===2?IM:Yi(t,t===8?9.55:t===0?10.68:10.03),t===2?0:t*wi]);Zu.push(["\u4E3B\u4F11\u606F\u8231",RM,-1.073],["\u4E2D\u592E\u7AD6\u4E95",Up,0],["\u4E0A\u5C42\u89C2\u5BDF\u4F4D",Up,0],["\u4E0B\u5C42\u89C2\u5BDF\u4F4D",Up,0],["\u73AF\u5ECA\u5DE1\u6E38",Yi(0,Oc),Rt/2]);function nr(){Hn=[],qu=null,Yu=null,Uu=null,Ue=!0}function x0(n){Be=n,Be&&hs.update({dt:.2,time:0,pan:0,tilt:0,heat:0,hits:0,kick:0,burst:Ge[5],assist:Ge[6],power:Ge[0],bank:Be}),ee.set(0,.152+Be*4.52,.39),ri=0,ro=.154,Ai.rotation.y=0,Be?ia=!0:ia=!1,it("deckFlash").animate([{opacity:.92},{opacity:0}],{duration:510}),Oe(90,442,.39),Ue=!0}function dl(n,t,e=.044){let i=Math.ceil(Math.hypot(n[0]-t[0],n[1]-t[1])/.021);for(let r=1;r<=i;r++)if(!Ko(n[0]+(t[0]-n[0])*r/i,n[1]+(t[1]-n[1])*r/i,!1,e))return!1;return!0}var ei=207,Fu=.16,PM=(n,t)=>Math.round(n/Fu+98)+ei*Math.round(t/Fu+109),fl=n=>[(n%ei-98)*Fu,(Math.floor(n/ei)-109)*Fu],ul;function Tg(n,t){if(dl(n,t))return[t];ul||(ul=Uint8Array.from({length:ei*ei},(h,f)=>Ko(...fl(f),!1,.072)?1:0));function e(h){let f=PM(...h),d=null,u=1e3;for(let g=-3;g<=3;g++)for(let x=-3;x<=3;x++){let m=f+g+x*ei;if(!ul[m])continue;let p=fl(m),_=Math.hypot(p[0]-h[0],p[1]-h[1]);_<u&&dl(h,p,0)&&(u=_,d=m)}return d}let i=e(n),r=e(t);if(i==null||r==null)return[];let s=new Int32Array(ei*ei).fill(-1),o=[i];s[i]=i;for(let h=0;h<o.length&&s[r]<0;h++){let f=o[h];for(let d of[-1,1,ei,-ei,ei-1,ei+1,1-ei,-1-ei]){let u=f+d;if(!(!ul[u]||s[u]>=0)){if(fn(d)!==1&&fn(d)!==ei){let g=d===ei-1||d===-ei-1?-1:1;if(!ul[f+g]||!ul[u-g])continue}dl(fl(f),fl(u))&&(s[u]=f,o.push(u))}}}if(s[r]<0)return[];let a=[t];for(let h=r;h!==i;h=s[h])a.push(fl(h));a.push(fl(i));let c=[],l=n;for(;a.length;){let h=a.findIndex(f=>dl(l,f));if(h<0&&(h=a.findIndex(f=>dl(l,f,0))),h<0)return[];l=a[h],c.push(l),a.length=h}return c}function ju(n){Ds(),nr(),Be&&x0(0);let[t,e,i]=Zu[n],r=Tg([ee.x,ee.z],e);if(!r.length){it("place").textContent="\u8BF7\u79FB\u52A8\u4E00\u6B65\u540E\u91CD\u8BD5";return}if(n===20)for(let s=1;s<=64;s++)r.push(Yi(s/4,Oc));(n===18||n===19)&&(Yu=()=>Wo(()=>ml(n===18?1:-1))),qu=n,Uu=i,Hn=r,ro=.166,Ue=!0}function LM(){Uu!==null&&(ri=Uu,Ai.rotation.y=-ri);let n=Yu;nr(),n&&n()}function _0(n=!1){if(si(),Hn.length){nr();return}if(Be){x0(0);return}if(!n&&eh()){Nn=!0,vr("fly");return}ju(n?16:2)}function wg(){if(oe!=="hold")return;Ds(),nr();let n=it("deckChart"),t=n.getContext("2d"),e=(l,h)=>[360+l*21,421+h*21];t.clearRect(0,0,720,720),t.strokeStyle="#57779740",t.lineWidth=1;for(let l=-16;l<=16;l++)t.beginPath(),t.moveTo(360+21*l,0),t.lineTo(360+21*l,720),t.stroke(),t.beginPath(),t.moveTo(0,421+21*l),t.lineTo(720,421+21*l),t.stroke();let i=(l,h,f)=>{t.beginPath(),l.forEach((d,u)=>u?t.lineTo(...e(...d)):t.moveTo(...e(...d))),t.closePath(),t.fillStyle=h,t.fill(),t.strokeStyle=f,t.lineWidth=2,t.stroke()},r=(l,h,f,d,u)=>{t.beginPath(),t.arc(...e(l,h),f*21,0,Ie),t.fillStyle=d,t.fill(),t.strokeStyle=u,t.stroke()},s=Nu(ee.x,ee.z);r(0,0,8.31,"#203a48","#79bbd8"),r(0,0,5.62,"#112536","#6796a9"),n.points=[];for(let[l,[h,f,d,u]]of Ei.entries()){let g="#"+d.toString(16).padStart(6,"0");i([Yi(l,8.2,-1.57),Yi(l,8.2,1.57),Yi(l,u,u*di-.05),Yi(l,u,.05-u*di)],s===h?"#886335":g+"23",g),l===2&&i([[7.27,-10.2],[7.27,-15.7],[8.49,-17.87],[10.58,-17.87],[11.62,-15.7],[11.62,-10.2]],"#274456",g);let x=l===2?[9.45,-14.6]:Yi(l,10.29),m=e(...x);n.points.push(m),t.fillStyle=g,t.font="bold 25px monospace",t.textAlign="center",t.fillText(String(l+1).padStart(2,"0"),m[0],m[1]+9)}for(let l of Tu)t.lineWidth=16,t.strokeStyle="#284456",t.beginPath(),t.moveTo(...e(...Yi(l,4.5))),t.lineTo(...e(...Yi(l,6.56))),t.stroke();t.lineWidth=2,r(0,0,1.17,"#283443","#96ccdf"),t.font="23px sans-serif",t.fillStyle="#dfecff",t.fillText("\u4E3B\u4F11\u606F\u8231",360,493),t.fillStyle="#8ad7eb",t.font="18px monospace",t.fillText("\u25B2   BOW   /   \u8230\u9996",360,37);let o=Gn.rover.position;r(o.x,o.z,.329,"#70fdcd","#d3fff7");let[a,c]=e(ee.x,ee.z);t.save(),t.translate(a,c),t.rotate(ri),t.fillStyle="#ffca65",t.shadowBlur=13,t.shadowColor="#ffaa33",t.beginPath(),t.moveTo(0,-19),t.lineTo(12,12),t.lineTo(0,7),t.lineTo(-12,12),t.fill(),t.restore(),it("here").textContent=s+"\u3000 \xB7\u3000\u7EFF\u8272\u5706\u70B9\u4E3A\u673A\u52A1\u8F66",it("places").replaceChildren(),Zu.forEach(([l],h)=>{let f=document.createElement("button");f.innerHTML="<small>"+(h<16?String(h+1).padStart(2,"0"):["H","\u2195","\u2191","\u2193","\u27F3"][h-16])+"</small>"+l,l===s&&(f.className="here"),f.onclick=()=>{si(),it("deckMap").close(),ju(h)},it("places").append(f)}),it("deckMap").open||it("deckMap").showModal()}it("deckOpen").onclick=wg;it("deckClose").onclick=()=>it("deckMap").close();it("deckChart").onclick=n=>{let t=n.target.getBoundingClientRect(),e=(n.clientX-t.left)*720/t.width,i=(n.clientY-t.top)*720/t.height,r=n.target.points.findIndex(([s,o])=>Math.hypot(s-e,o-i)<44);r<0&&Math.hypot(e-360,i-421)<109&&(r=16),r>=0&&(it("deckMap").close(),ju(r))};function DM(){Be=0,nr(),re.position.y=.86,ee.set(-.32,.128,1.48),ri=-1.073,ro=.216,Hn=[],es=0,ia=!1,Du=3.14,Ai.rotation.y=-ri,y0(0),ra=sa=0}function y0(n){let t=ne(Rt*Es/.6);for(let{leg:e,shin:i,arm:r,hand:s,s:o}of Qc){let a=ne(es)*o*n,c=Je(0,me(es)*o)*n;e.rotation.x=a*.487+c*.31,i.rotation.x=-.755*c;let l=o>0?t:0;r.rotation.x=-.41*a+l*1.15,r.rotation.z=o*(.109+.046*c+l*.11),s.rotation.x=.225+.137*c+.396*l}lo.position.y=-.056*ne(es)**2*n,lo.position.x=.025*me(es)*n,re.rotation.x=-.068*n-.054*t,re.rotation.y=ne(es)*.098*n+.13*t,re.rotation.z=me(es)*.035*n,gn.rotation.y=je(Xp(-ri-Ai.rotation.y),-.432,.432)*.63-.12*t,gn.rotation.x=.038*n-.164*t}var Xp=n=>Math.atan2(ne(n),me(n));function UM(n){let t=(Se.KeyW||Se.ArrowUp||0)-(Se.KeyS||Se.ArrowDown||0)+sa,e=(Se.KeyD||0)-(Se.KeyA||0)+ra,i=(Se.ArrowRight||Se.KeyE||0)-(Se.ArrowLeft||Se.KeyQ||0);(t||e||i)&&nr(),ri+=i*n*1.89;let r=ri+Math.atan2(e,t),s=ii(1,Math.hypot(t,e))*n*(Se.ShiftLeft?3.8:2.31);if(Hn.length){let[c,l]=Hn[0],h=Math.hypot(c-ee.x,l-ee.z);r=Math.atan2(c-ee.x,ee.z-l),s=ii(n*2.41,h),ri+=Xp(r-ri)*ii(1,n*5.5),Ue=!0,h<=s+1e-5&&Hn.shift()}let o=ee.clone();if(s){let c=Math.ceil(s/.016);for(let l=0;l<c;l++){let h=ee.x+ne(r)*s/c,f=ee.z-me(r)*s/c;if(Ko(h,f)){ee.x=h,ee.z=f;continue}Ko(h,ee.z)&&(ee.x=h),Ko(ee.x,f)&&(ee.z=f)}Ai.rotation.y+=Xp(-r-Ai.rotation.y)*ii(1,n*15)}let a=ee.distanceTo(o);Hn.length&&a<1e-5&&s>.01&&nr(),(Wp||a||s)&&(es+=a*4.57,y0(ii(1,a/Je(1e-4,n*1.68))),Ue=!0,Math.floor(es/Rt)!==q1&&(q1=Math.floor(es/Rt),Oe(129,50,.097,.028,"triangle"))),Wp=a>1e-4,!Hn.length&&qu!==null&&LM()}function NM(){if(Re){let o=Lu();it("device").hidden=!o,o&&(it("device").textContent=o[0]+"\u3000R"),qM();return}let n=0,t=-ne(ri),e=me(ri);for(let o=.05;o<=Du;o+=.05){let a=ee.x+t*o,c=ee.z+e*o;if(!Ko(a,c,!0))break;n=o}Ai.visible=!ia&&n>1.44,Ai.visible?(te.position.set(ee.x+t*n,Be*4.52+ii(2.37,1.368+n*Math.tan(ro)),ee.z+e*n),te.rotation.set(-ro,-ri,0,"YXZ")):(te.position.set(ee.x,1.739+Be*4.52,ee.z),te.rotation.set(.18-ro,-ri,0,"YXZ"));let i=Lu();it("device").hidden=!i,i&&(it("device").textContent=i[0]+"\u3000R");let r=Nu(ee.x,ee.z);it("place").textContent=r;let s=Be?(Be>0?"UPPER":"LOWER")+"\u3000/\u3000OBS":r==="\u73AF\u5F62\u8D70\u5ECA"?"RING\u3000/\u3000"+String(Rs(ee.x,ee.z)[0]+1).padStart(2,"0"):"DECK\u3000/\u300001";if(Hn.length){let o=ee.x,a=ee.z,c=0;for(let[l,h]of Hn)c+=Math.hypot(o-l,a-h),o=l,a=h;s="\u25B8 "+Zu[qu][0]+"\u3000"+Math.ceil(c)+" m"}it("routeInfo").textContent=s,it("sitGun").hidden=!Be||!!Hn.length,it("go").textContent=Hn.length?"\u505C\u6B62\u884C\u8D70":Be?"\u8FD4\u56DE\u4E3B\u7532\u677F":eh()?"\u5165\u5EA7\u9A7E\u9A76  F":"\u524D\u5F80\u9A7E\u9A76\u8231",it("back").hidden=Be!==0||Nu(ee.x,ee.z)==="\u4E3B\u4F11\u606F\u8231"||Hn.length>0,it("pov").textContent=ia?"\u7B2C\u4E09\u4EBA\u79F0":"\u7B2C\u4E00\u4EBA\u79F0"}var FM=An.extensions.has("EXT_color_buffer_float")&&An.extensions.has("OES_texture_float_linear"),Bu=new or(1,1,{type:FM?$s:qi,depthTexture:new Io(1,1),samples:4}),BM=new Do(-1,1,1,-1,0,1),OM=new dn(2,2);function zM(n,t){return new zn(OM,new Zn({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:n}))}var Dc=zM(`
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
}`,{frame:{value:Bu.texture},zbuf:{value:Bu.depthTexture},px:{value:new It},isRoom:{value:0},isModel:{value:0},viewScale:{value:120}});function kM(){let n=Cn.width,t=Cn.height;Dc.material.uniforms.px.value.set(1/n,1/t),Dc.material.uniforms.isModel.value=oe==="model"?1:0,Dc.material.uniforms.viewScale.value=t*(oe==="model"?1.58:oe==="hold"?.065:.58),Dc.material.uniforms.isRoom.value=oe==="hold"?1:0,An.setRenderTarget(null),An.render(Dc,BM)}function VM(n){!n.isMeshStandardMaterial||n.userData.weathered||(n.userData.weathered=!0,n.onBeforeCompile=t=>{t.uniforms.patina={value:Wn.patina},t.vertexShader=`varying vec3 localPoint;
`+t.vertexShader.replace("#include <project_vertex>",`
    vec4 objectPoint=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     objectPoint=instanceMatrix*objectPoint;
    #endif
    localPoint=objectPoint.xyz;
    #include <project_vertex>`),t.fragmentShader=`varying vec3 localPoint;uniform sampler2D patina;
`+t.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
  `)},n.customProgramCacheKey=()=>"hull-patina-01")}for(let n of[un,Rn,hs.scene])n.traverse(t=>{t.isMesh&&[Wn.armor,Wn.metal,Wn.alloy,Wn.grating].includes(t.material.map)&&VM(t.material)});var so=0,Zo=0,io=0,GM=new xe(526344),Eg=gr.children.filter(n=>n.isLight),HM=Eg.map(n=>[n.color.clone(),n.intensity,n.position.clone()]),WM=[[16775921,1.06,0,1,0],[16776693,3.91,-16,37,-20],[14738431,1.48,21,11,7],[16770503,.86,9,-4,14]];function XM(n){gr.background=n?GM:null,Eg.forEach((t,e)=>{if(n){let[i,r,s,o,a]=WM[e];t.color.setHex(i),t.intensity=r,t.position.set(s,o,a)}else{let[i,r,s]=HM[e];t.color.copy(i),t.intensity=r,t.position.copy(s)}});for(let t of un.children)t.isSprite&&(t.visible=!n)}var Yc=[["\u6574\u8239",-.56,-.55,-3.392,75.9,.959,.609],["\u524D\u90E8\u8D27\u53C9",3.6,1,-14.8,29,2.46,.71],["\u9A7E\u9A76\u8231\u5916\u58F3",10.88,.15,-11.1,24,2.41,.31],["\u88C5\u7532\u4E0E\u96F7\u8FBE",-6.45,3.31,-4.8,24,2.97,.64],["\u6563\u70ED\u9635\u5217",0,1.52,7.52,32,.32,.89],["\u79BB\u5B50\u5F15\u64CE",0,0,7.2,56,-.41,.23],["\u8D77\u843D\u67B6",0,-.97,-2.74,78,2.55,-.548]];function oo(n){document.body.classList.toggle("detail",n>0),so=n,Oi=1,Zo=io=0,n===6&&(Gr.gear=1,Ps.update()),yr.shadow.needsUpdate=!de;let t=Yc[n];ji=t[5],Di=t[6],it("lensName").textContent=t[0],it("lens").hidden=oe==="fly",Ue=!0}var Re=0;function nh(){Re=(Re+1)%6,Ue=!0,nr(),Oi=1,it("closeName").textContent=["\u89D2\u8272\u8DDF\u968F","\u5168\u606F\u68CB\u684C","\u73AF\u5F62\u8D70\u5ECA","\u9A7E\u9A76\u8231","\u98DE\u884C\u5458","\u4F19\u4F34\u4E0E\u85CF\u54C1"][Re],ji=0,Di=0,document.body.classList.toggle("macro",!!Re),document.body.classList.toggle("projector",Re===1),document.body.classList.toggle("collection",Re===5),it("companion").textContent=Re===5?"\u8FD4\u56DE\u6B65\u884C\u3000L":"\u4F19\u4F34\u4E0E\u85CF\u54C1\u3000L",it("pilot").textContent=Re===4?"\u8FD4\u56DE\u89D2\u8272\u3000V":"\u67E5\u770B\u98DE\u884C\u5458\u3000V"}function Ds(){Re&&(Re=5,nh())}function qM(){if(Ai.visible=!1,Re===5){Qi.aim(te,en/Qe,ji,Di,Oi);return}if(Re===4){let o=3.62*Je(1,.62*Qe/en)*Oi,a=ji+.514,c=je(Di+.065,-1.49,1.49),l=.876+Je(0,1-Oi)*.868;te.fov=36,te.position.set(ne(a)*me(c)*o,l+ne(c)*o,-me(a)*me(c)*o),te.lookAt(0,l,0),te.updateProjectionMatrix();return}let[n,t,e,i,r,s]=[[0,0,0,0,0,0],[-.35,1.69,1.356,tr,1.234,er],[.05,1.61,-6.84,3.8,1.57,-6.14],[Qo,1.778,-16.67+ta,Qo,1.65,-20.8+ta]][Re];te.position.set(n,t,e),te.lookAt(i,r,s),te.rotation.reorder("YXZ"),te.rotation.y+=ji,te.rotation.x=je(te.rotation.x-Di,-1.54,1.54),te.fov=je((en<Qe?72:52)*Oi,21,95),te.updateProjectionMatrix()}it("pilot").onclick=()=>{Re===4?Ds():(Re=3,nh())};it("lens").onclick=()=>oe==="hold"?nh():oo((so+1)%Yc.length);it("clean").onclick=()=>document.body.classList.toggle("clean");it("showUI").onclick=()=>document.body.classList.remove("clean");function Ag(){en=innerWidth,Qe=innerHeight,An.setPixelRatio(ii(devicePixelRatio,2)),An.setSize(en,Qe,!1),Bu.setSize(Cn.width,Cn.height),kp.width=en,kp.height=Qe;for(let n of[te,ur,Uc])n.aspect=en/Qe,n.updateProjectionMatrix();Ue=!0}function Cg(){Yo.setFromEuler(new Yn(Wc,-o0,0,"YXZ")),is.set(0,0,-1).applyQuaternion(Yo),ws.set(1,0,0).applyQuaternion(Yo),$c.set(0,1,0).applyQuaternion(Yo)}function v0(){for(let n=0;n<ii(ea+3,9);n++){let t=s0.clone();gr.add(t),t.position.copy(En).addScaledVector(is,180+ae()*170).addScaledVector(ws,n?ne(n*2.4)*(62+ae()*102):0).addScaledVector($c,n?me(n*2.4)*82:0),Nr.push({o:t,life:2,wait:3+ae()*6,phase:n})}}function Rg(){for(let n of[Nr,a0,_l]){for(let t of n)t.o.removeFromParent(),t.shock&&(t.o.geometry.dispose(),t.o.material.dispose());n.length=0}}function vr(n){We.stop(),it("motion").hidden=!0,document.body.classList.remove("boarding"),mn=ss=Ts=!1,pr=ns=Al=0,document.body.classList.remove("gunnery"),it("gun").textContent="\u5C04\u51FB\u53F0 T",it("sitGun").hidden=!0,nn.yoke.parent!==ls&&ls.add(nn.yoke),bn&&Tl(!1),yg(),n==="fly"&&(Gr.gear=0,Zc.visible=!1,Ps.update()),we&&ho(!1),it("feedback").hidden=!0,qc=0,jo=-1,Cn.style.cursor="",Es=xr=Ni=ni=_u=Jo=vl=Ru=Zi=Ki=rs=kc=yu=vu=0,pi=!1,oe=n,XM(n==="model"),document.body.dataset.mode=n,Ue=!0,de=n==="fly",ln=!1,Be=0,nr(),it("overlay").hidden=!0,Kc.clearRect(0,0,en,Qe),Rg(),un.position.set(0,0,0),un.rotation.set(0,0,0),En.set(0,0,0),ji=2.55,Di=.55,Oi=1,_r=[0,0],xi=!1,Se={},Ds(),oo(0),document.body.classList.remove("clean"),n==="hold"&&DM();for(let[t,e]of Rl.entries())e.position.copy(og[t]),e.visible=de;de&&(o0=Wc=os=xl=Il=qo=xr=0,zr=23,bi=100,ea=1,gl=1,Cg(),v0(),Oe(65,310,.94),po(Nn,!1),it("pause").textContent="\u2161")}function As(n=!1){we&&ho(!1),document.body.classList.remove("clean"),de&&(ln=!ln,it("overlay").hidden=!ln,it("result").textContent=n?"\u62A4\u76FE\u8017\u5C3D":"\u98DE\u884C\u6682\u505C",it("report").textContent="\u7B2C "+ea+" \u6CE2\u3000 /\u3000 \u51FB\u7834 "+Il+" \u67B6",it("resume").textContent=n?"\u91CD\u65B0\u51FA\u53D1":"\u7EE7\u7EED\u98DE\u884C",it("pause").textContent=ln?"\u25B7":"\u2161",xi=oa=!1,_r=[0,0],mi.clear(),Se={},Ue=!0)}var Ig=n=>new Fe({color:n,transparent:!0,opacity:.61,depthWrite:!1,blending:Pr}),YM=Ig(16337952),ZM=Ig(2538239),jM=new Pn(.095,.014,12.65,20,1,!0);function Y1(n,t,e){let i=Ee(gr,fM,e?dM:uM);i.position.copy(n),i.quaternion.setFromUnitVectors(J1,t);for(let r of[-1,1])Vr(i,0,r*2.86,0,e?16732973:1499135,4.19,.66);Ee(i,jM,e?YM:ZM,0,-3.61,0),a0.push({o:i,bad:e,v:t.clone().multiplyScalar(e?96:390+zr),life:e?6:1.9})}function Np(n,t){let e=Ee(gr,new Xs(.77,1,56),new Fe({color:t>8?16756071:10156799,transparent:!0,opacity:.76,side:hi,depthWrite:!1,blending:Pr}));e.position.copy(n),e.quaternion.copy(un.quaternion),_l.push({o:e,v:new Sn,life:.336,shock:t>8?54:21});for(let r=0;r<t;r++){let s=Ee(gr,pM,mM);s.position.copy(n),s.scale.setScalar(.3+ae()*1.19),_l.push({o:s,v:new Sn(ae()-.5,ae()-.5,ae()-.5).multiplyScalar(49),life:.17+ae()*.57})}let i=Vr(gr,...n.toArray(),16742938,t*1.66);_l.push({o:i,v:new Sn,life:.32})}function Z1(n){xr>.14||(Ru=0,bi=Je(0,bi-n),xr=.45,Oe(141,25,.39,.13,"triangle"),bi||As(!0))}function JM(n){xl+=n;let t=je((Se.KeyD||Se.ArrowRight||0)-(Se.KeyA||Se.ArrowLeft||0)+_r[0],-1,1),e=je((Se.KeyW||Se.ArrowUp||0)-(Se.KeyS||Se.ArrowDown||0)+_r[1],-1,1),i=Ge[2]?1.36:1,r=1-Math.exp(-n*(Ge[2]?8.1:5.92));if(Ki+=(t-Ki)*r,rs+=(e-rs)*r,yu=Ki*1.218*i,vu=rs*1.088*i,mn)if((t||e)&&(Ts=!1),Ts){let f=Math.exp(-n*6.4);pr*=f,ns*=f,Math.abs(pr)+Math.abs(ns)<.005&&(Ts=!1,pr=ns=Ki=rs=0)}else{let f=ss?.61:1.41;pr+=yu*n*f,ns=je(ns+vu*n*f,-1.47,1.47)}else o0+=yu*n,Wc=je(Wc+vu*n,-1.51,1.51);let s=(Se.KeyQ||0)-(Se.KeyE||0);mn&&(s=0),kc+=(s*.837-kc)*(1-Math.exp(-n*4.6)),os+=(kc-(mn?0:Ki*.536)-os)*(1-Math.exp(-n*6.2));let o=Se.ShiftLeft||Se.ShiftRight||Se.boost,a=o&&gl>.01;gl=je(gl+n*(a?-.37:o?0:[.176,.085,.341][Ge[4]]),0,1),Ru+=n,Ru>3.2&&bi>0&&(bi=ii(100,bi+n*[1.03,4.42,.29][Ge[4]])),W1=a?108:Se.KeyX?6:[17,32,56][Ge[3]],zr+=(W1-zr)*(1-Math.exp(-n*2.637)),Cg(),En.addScaledVector(is,zr*n),un.position.copy(En),un.quaternion.copy(Yo),un.rotateZ(os),xr=Je(0,xr-n),qo-=n,Jo=Je(0,Jo-n),vl=Je(0,vl-n),Ni=Je(0,Ni-n*6.1),mn&&$p();let c=mn?Kp:is,l=Se.Space||xi||We.state.fire,h=We.state.auto||Ge[5];if(ni=Je(0,ni-n*(pi?.49:l?.112:.402)*[.76,1,1.43][Gr.fans]),pi&&ni<.29&&(pi=!1,Oe(341,732,.087,.043)),!pi&&h&&l&&qo<=0&&!Zi&&(Zi=3),!pi&&qo<=0&&(l||Zi)){let f=.989,d=null;if(Ge[6])for(let g of Nr){let x=g.o.position.clone().sub(En).normalize().dot(c);x>f&&(d=g.o.position,f=x)}let u=d||En.clone().addScaledVector(c,250);_u++;for(let g of[-1,1]){let x=new Sn(g*(mn?1.87:4),(_u%2?1:-1)*(mn?.68:1.19),mn?-11.2:-13.8).applyQuaternion(mn?Bc:un.quaternion).add(En);Y1(x,u.clone().sub(x).normalize(),!1)}Ni=1,Zi>0&&Zi--,qo=h?Zi?.093:.436:.167,ni=ii(1,ni+(h?.083:.072)),ni>=1&&(pi=!0,Zi=0,Oe(211,88,.294,.067,"square")),Oe(_u%2?1238:998,80,.167,.067,"triangle"),Oe(224,43,.139,.063,"sawtooth")}for(let f of Nr){let d=En.clone().sub(f.o.position),u=d.length();if(u>510){f.o.position.copy(En).addScaledVector(is,307).addScaledVector(ws,(ae()-.5)*240);continue}f.o.lookAt(En),f.o.rotateZ(xl*1.35+f.phase),f.o.position.addScaledVector(d.normalize(),n*(u>137?9:-44)).addScaledVector(ws,n*6*ne(xl+f.phase)),f.wait-=n,f.wait<0&&u<310&&(Y1(f.o.position,d,!0),f.wait=Je(2.5,6-ea*.35)+ae()*3)}for(let f of[a0,_l])for(let d=f.length-1;d>=0;d--){let u=f[d],g=u.o.position.clone();if(u.o.position.addScaledVector(u.v,n),u.life-=n,u.shock)u.o.scale.setScalar(1+(.336-u.life)*u.shock),u.o.material.opacity=Je(0,u.life*1.9),u.life<=0&&(u.o.material.dispose(),u.o.geometry.dispose());else if(f===_l)u.o.scale.multiplyScalar(Math.exp(-n*3.1));else{let x=new Tc(g,u.o.position);if(u.bad)x.closestPointToPoint(En,!0,new Sn).distanceTo(En)<11&&(Z1(12),u.life=0);else for(let m=Nr.length-1;m>=0;m--){let p=Nr[m];if(x.closestPointToPoint(p.o.position,!0,new Sn).distanceTo(p.o.position)<7){u.life=0,p.life--,Jo=.206,Ni=Je(Ni,.12),Oe(245,660,.076,.042),p.life?Np(p.o.position,6):(vl=.56,Np(p.o.position,31),p.o.removeFromParent(),Nr.splice(m,1),Il++,Oe(119,22,.6,.17,"sawtooth"));break}}}u.life<=0&&(u.o.removeFromParent(),f.splice(d,1))}Nr.length||(ea++,bi=ii(100,bi+18),v0());for(let f of Rl){let d=f.position.distanceTo(En);d<f.scale.z+7&&(Z1(9),Np(f.position,14),d=999),d>485&&f.position.copy(En).addScaledVector(is,317).addScaledVector(ws,(ae()-.5)*588).addScaledVector($c,(ae()-.5)*325)}}function KM(){let n=Kc,t=en,e=Qe;n.clearRect(0,0,t,e),xr&&(n.strokeStyle="rgba(255,72,42,"+xr+")",n.lineWidth=38,n.strokeRect(0,0,t,e));function i(c){let l=c.clone().project(te);return[(1+l.x)*t/2,(1-l.y)*e/2,l.z>1]}let r=mn?Kp:is,[s,o]=i(En.clone().addScaledVector(r,250));if(mn){let c=41+Ni*9;n.save(),n.translate(s,o),n.strokeStyle=pi?"#ff7943":Jo?"#ffe2a4":"#ffd590",n.lineWidth=1.4;for(let l=0;l<4;l++)n.beginPath(),n.arc(0,0,c,.17,1.395),n.stroke(),n.rotate(Rt/2);n.font="bold 12px monospace",n.textAlign="center",n.fillStyle="#ffdea6",n.fillText((Al<0?"LOWER":"UPPER")+"  /  "+(ss?"2\xD7":"1\xD7")+"  /  "+(Ge[5]?"3X":"RPT"),0,-c-15),n.restore()}n.lineWidth=1.5,n.strokeStyle="#affcff",n.fillStyle="#c9ffff",n.beginPath(),n.arc(s,o,15,0,Ie),n.stroke(),n.fillRect(s-2,o-2,4,4);for(let c=0;c<4;c++){let l=c*Rt/2;n.beginPath(),n.moveTo(s+me(l)*10,o+ne(l)*10),n.lineTo(s+me(l)*24,o+ne(l)*24),n.stroke()}if(Ge[7]){n.save(),n.translate(s,o),n.rotate(mn?0:-os),n.lineWidth=1,n.strokeStyle="#8ac8dba3",n.fillStyle="#c1eff9bc",n.font="10px monospace";let c=ii(108,t*.145);for(let l of[-1,1])for(let h=-3;h<=3;h++){let f=(h-Wc*5%1)*18;n.beginPath(),n.moveTo(l*c,f),n.lineTo(l*(c+(h?6:13)),f),n.stroke()}n.restore(),n.beginPath(),n.strokeStyle=pi?"#ff7152":ni>.74?"#ffa360":"#80ddea",n.lineWidth=2.8,n.arc(s,o,31,Rt*.134,Rt*(.134+.73*ni)),n.stroke(),pi&&(n.fillStyle="#ffb58c",n.font="bold 13px sans-serif",n.textAlign="center",n.fillText("\u51B7\u5374\u4E2D",s,o+55))}if(Jo>0){n.save(),n.translate(s,o),n.strokeStyle=vl?"#ffbd57":"#f6fcff",n.lineWidth=2.5;for(let c of[-1,1])for(let l of[-1,1])n.beginPath(),n.moveTo(c*5,l*5),n.lineTo(c*12,l*12),n.stroke();n.restore()}vl>0&&(n.fillStyle="#ffcd70",n.textAlign="center",n.font="bold 14px sans-serif",n.fillText("\u51FB\u7834\u3000+1",s,o+(mn?77:-42)));let a=Nr.map(c=>{let l=c.o.position.clone().sub(En);return[l.dot(mn?tg:ws),l.dot(r)]});if(Ge[7]&&en>680){let c=[200,500,900][Ge[1]],l=40;n.save(),n.translate(t*.047+l,e*.172+l),n.fillStyle="#061522a8",n.beginPath(),n.arc(0,0,l,0,Ie),n.fill(),n.lineWidth=1,n.strokeStyle="#9cdae580";for(let h=1;h<=2;h++)n.beginPath(),n.arc(0,0,l*.5*h,0,Ie),n.stroke();n.beginPath(),n.moveTo(-l,0),n.lineTo(l,0),n.moveTo(0,-l),n.lineTo(0,l),n.stroke(),n.fillStyle="#b5efff",n.font="11px monospace",n.textAlign="center",n.fillText(c+" m",0,l+15),n.fillText("\u25B2",0,4),n.fillStyle="#ff9369";for(let[h,f]of a)Math.hypot(h,f)<c&&n.fillRect(l*h/c-2,-l*f/c-2,4,4);n.restore()}if(Ge[7])for(let c of Nr){let l=c.o.position,h=l.distanceTo(En),[f,d,u]=i(l),g=je(2400/h,13,52);if(n.strokeStyle="#ff8563",n.fillStyle="#ffb096",n.textAlign="center",n.font="12px monospace",mn){let x=Math.min(t*.445,e*.283),m=f-t/2,p=d-e/2;if(u||Math.hypot(m,p)+g+15>x){let _=Math.atan2(u?-p:p,u?-m:m);n.save(),n.translate(s+x*Math.cos(_),o+x*Math.sin(_)),n.rotate(_),n.beginPath(),n.moveTo(7,0),n.lineTo(-6,-5),n.lineTo(-6,5),n.fill(),n.restore();continue}}if(!mn&&(u||fn(f-t/2)>t*.47||fn(d-e/2)>e*.425||Nn&&d+g+15>e*(Us?.654:.622))){let x=Math.atan2((d-e/2)*(u?-1:1),(f-t/2)*(u?-1:1));n.save(),n.translate(t/2+t*.41*me(x),e/2+e*(Nn&&ne(x)>0?.114:.352)*ne(x)),n.rotate(x),n.beginPath(),n.moveTo(7,0),n.lineTo(-6,-5),n.lineTo(-6,5),n.fill(),n.restore()}else{Ge[6]&&l.clone().sub(En).normalize().dot(r)>.989&&(n.fillStyle=n.strokeStyle="#ffda78");for(let x of[-1,1])for(let m of[-1,1])n.beginPath(),n.moveTo(f+x*g*.45,d+m*g),n.lineTo(f+x*g,d+m*g),n.lineTo(f+x*g,d+m*g*.45),n.stroke();n.fillText(Math.round(h)+" m",f,d+g+15)}}it("temp").style.width=100*ni+"%",it("temp").style.background=pi?"#ff5838":"#f3b968",it("health").style.width=bi+"%",it("energy").style.width=gl*100+"%",it("speed").textContent=Math.round(zr),it("score").textContent="\u7B2C "+ea+" \u6CE2\u3000 /\u3000 \u51FB\u7834 "+Il}function Pg(){let n=en/Qe;te.view?.enabled&&te.clearViewOffset();let t=0,e=0;if(bn&&!de){let s=it("engineRoom").getBoundingClientRect();s.width>en*.56?e=Qe-s.top:t=en-s.left}te.near=oe==="model"?1:.08,te.far=oe==="model"?1400:1600;let r=We.state.auto&&Fi()?je((We.state.time-12.29)*2.4,0,1)*je((16.22-We.state.time)*1.32,0,1):Number(Fi()&&ss);if(te.fov=de?64-r*29.28:oe==="hold"?n<.9?85:71:39,te.updateProjectionMatrix(),yr.shadow.intensity=de?0:.83,un.visible=oe==="model"||de&&!Nn,we)te.position.set(0,0,0),te.rotation.set(0,0,0);else if(de)Nn?(te.position.copy(En),te.quaternion.copy(Fi()?Bc:un.quaternion)):(te.position.copy(En).addScaledVector(is,-Je(36,28/n)).addScaledVector($c,Je(15,11/n)),te.quaternion.copy(Yo),te.rotateX(-.108),te.rotateZ(os*.237),te.position.addScaledVector(ws,-Ki*2.23));else if(oe==="model"){let[,s,o,a,c]=Yc[so];te.fov=14.35,te.updateProjectionMatrix();let l=1.32*Oi*Je(c*Qe/(Qe-e),c*1.54*Qe/(en-t));s+=Zo*me(ji)-io*ne(ji)*ne(Di),o+=io*me(Di),a-=Zo*ne(ji)+io*me(ji)*ne(Di),te.position.set(s+ne(ji)*me(Di)*l,o+ne(Di)*l,a+me(ji)*me(Di)*l),te.lookAt(s,o,a)}else NM();if((t||e)&&te.setViewOffset(en,Qe,t/2,e/2,en,Qe),An.setRenderTarget(Bu),Mn&&pg.show(Mn,te),Uc.copy(te),Uc.position.set(0,0,0),An.clear(),oe==="hold"&&Re===4)An.render(ca,te);else if(oe==="hold"&&!we){X1(Nc);let s=Re?0:Be;for(let o of Rn.children)!o.isLight&&o!==Ai&&o!==co&&(o.visible=!s);if(zp[0].visible=s===1,zp[1].visible=s===-1,!s){let[o,a]=Rs(te.position.x,te.position.z);Jc.forEach((c,l)=>{c.visible=a<5.8||fn(o-l)<=4||fn(o-l)>=12}),Cl.visible=te.position.x>1&&te.position.z<-.3}lM(te.position.x,te.position.z);for(let o of pl)o.intensity*=[.59,1,1.52][Ge[0]],Ge[0]||o.color.setHex(13849134),Gr.alarm&&(o.color.setHex(16725532),o.intensity*=1.57+1.19*ne(dr*4));An.render(Ml,Uc),An.clearDepth(),An.render(Rn,te)}else if((de||we)&&(X1(Nc),An.render(Ml,Uc),An.clearDepth()),we||An.render(gr,te),we||de&&Nn){An.clearDepth();let s=Us&&!we,o=Fi(),a=o?hs.scene:ls;if(nn.yoke.parent!==a&&a.add(nn.yoke),vM(s),o){let c=hs.update({dt:Nc,time:xl,pan:pr,tilt:ns,trigger:Se.Space||xi,heat:ni,locked:pi,hits:Il,kick:Ni,mark:Jo,burst:We.state.auto?We.state.time>=13.676:Ge[5],assist:Ge[6],zoom:We.state.auto?We.state.time>=12.29:ss,align:Ts,power:Ge[0],bank:Al||1});for(let l=0;l<4;l++)it("gunKeys").children[l].textContent!==c[l]&&(it("gunKeys").children[l].textContent=c[l])}s?ur.position.set(0,.176,Je(1.25,1.018/n)):ur.position.set(0,we?-.72:-.091,we?0:.118+Je(0,.62/n-.865)),ur.rotation.set(0,0,0),ur.fov=we?2*Math.atan(Je(.64,1.086/n))*180/Rt:s?65:74,ur.updateProjectionMatrix(),o&&(Qi.update(dr,0,!1,We.state.time),We.draw(ur,{kick:Ni,pressed:Se.Space||xi,h:Ki,v:rs,dt:ln?0:Nc,aspect:n,values:[Ge[5],Ge[6],ss,Ts]})),An.render(a,ur)}kM(),de&&!we&&!Mn&&!bn&&(mn&&(We.state.auto||We.state.view<.99)?Kc.clearRect(0,0,en,Qe):KM()),Ue=!1}function po(n,t){Nn=n,Us=t,it("view").textContent=t?"\u9A7E\u9A76\u8231":Nn?"\u8FFD\u5C3E\u89C6\u89D2":"\u540E\u6392\u89C6\u89D2",jo=-1,Cn.style.cursor="",Ue=!0}function Lg(){if(mn){jc();return}po(!Nn||Us,!Nn)}function M0(){vr("model")}it("home").onclick=M0;it("exit").onclick=M0;it("view").onclick=Lg;it("fly").onclick=()=>{si(),Nn=!0,vr("fly")};it("room").onclick=()=>{si(),vr("hold")};it("pause").onclick=()=>{bi&&As()};it("resume").onclick=()=>bi?As():vr("fly");it("sound").onclick=()=>{si(),yl=!yl,it("sound").classList.toggle("off",!yl),Oe(460,640,.12)};it("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();document.fullscreenEnabled||(it("full").hidden=!0);it("help").onclick=()=>{de&&!ln&&As(),it("manual").showModal()};it("close").onclick=()=>it("manual").close();it("reset").onclick=()=>vr(oe);onkeydown=n=>{if(it("deckMap").open&&n.code==="KeyM"&&!n.repeat){it("deckMap").close();return}if(!(it("manual").open||it("deckMap").open)&&!Br){if(We.state.auto){if(n.preventDefault(),n.repeat)return;(n.code==="KeyP"||n.code==="Escape")&&As(),n.code==="KeyH"&&it("clean").click(),n.code==="Enter"&&it("takeOver").click();return}if(Mn){!n.repeat&&(n.code==="Escape"||n.code==="KeyP")&&bi&&As();return}if(!n.repeat&&n.code==="KeyG"&&!we){Tl(),n.preventDefault();return}if(bn){n.code==="Escape"&&Tl(!1),n.code==="KeyJ"&&de&&!n.repeat&&it("shortJump").click();return}if(!n.repeat&&de&&n.code==="KeyJ"){d0();return}if(we){if(n.repeat)return;n.code==="KeyB"||n.code==="Escape"||n.code==="KeyR"?ho(!1):/^Digit[1-8]$/.test(n.code)?Ll(Number(n.code.slice(-1))-1):n.code==="KeyF"&&!de&&it("launch").click(),n.preventDefault();return}if(!n.repeat&&n.code==="KeyL"&&!de){ug();return}if(!n.repeat&&n.code==="KeyT"){jc();return}if(Fi()&&!n.repeat&&["Digit1","Digit2","Digit3","Digit4"].includes(n.code)){Qp(Number(n.code.slice(-1))-1);return}if(!n.repeat&&n.code==="KeyB"&&(de||oe==="hold"&&eh())){ho(!0);return}if(!n.repeat&&n.code==="KeyV"&&oe==="hold"){it("pilot").click();return}if(!n.repeat&&n.code==="KeyR"&&oe==="hold"){p0();return}if(n.code==="KeyM"&&oe==="hold"&&!n.repeat){wg();return}if(oe==="model"&&!n.repeat){if(n.code==="Escape"||n.code==="Digit0"){oo(0);return}if(/^Digit[1-6]$/.test(n.code)){oo(Number(n.code.slice(-1)));return}}if(n.code==="KeyH"&&!n.repeat){it("clean").click();return}if(oe==="hold"&&Re){if(n.code==="Escape"||n.code==="KeyC"){Ds();return}!n.repeat&&n.code==="KeyF"&&Ds()}oe==="hold"&&!n.repeat&&(n.code==="KeyC"&&it("pov").click(),n.code==="KeyF"&&_0()),n.code==="Space"&&n.preventDefault(),n.repeat||(de?(n.code==="KeyC"&&Lg(),n.code==="KeyV"&&(mn?rg():po(!0,!Us)),(n.code==="Escape"||n.code==="KeyP")&&bi&&As()):n.code==="Enter"?it("fly").click():n.code==="Escape"&&M0()),Se[n.code]=1}};onkeyup=n=>Se[n.code]=0;onblur=()=>{ra=sa=0,nr(),Se={},_r=[0,0],xi=!1,de&&!ln&&!we&&!bn&&As()};var mi=new Map;function Dg(n){if(!de||!Nn||Us||ln||we||Mn||bn)return null;let t=n.clientX/en*2-1,e=1-n.clientY/Qe*2;if(Fi()){let r=We.pick(ur,t,e);if(r>=0)return r}let i=nn.gripAt(ur,t,e);if(i)return i;if(Fi()){let r=hs.pick(ur,t,e);if(r>=0)return r}return null}Cn.onpointerdown=n=>{if(Mn||bn||Br||We.state.auto)return;if(Re===5&&oe==="hold"&&n.button===0){let s=Qi.pick(te,n.clientX/en*2-1,1-n.clientY/Qe*2);if(s>=0){f0(s);return}}let t=Dg(n);if(typeof t=="number"){Qp(t);return}if(oe==="hold"&&Be&&!Re&&n.button===0&&(Pu.setFromCamera({x:n.clientX/en*2-1,y:1-n.clientY/Qe*2},te),Pu.intersectObject(sg[Be===1?0:1],!0).length)){jc();return}let e=n.button===0&&_g(n);if(e){xg(e);return}if(oe==="hold"&&n.button===0&&vg(n)){p0();return}let i=t?-1:Mg(n);if(i>=0&&n.button===0){Ll(i);return}if(we||ln)return;let r=de&&n.button===0&&(t==="cap"||!t&&n.pointerType==="mouse");Cn.setPointerCapture(n.pointerId),mi.set(n.pointerId,{x:n.clientX,y:n.clientY,sx:n.clientX,sy:n.clientY,shoot:r,grab:t}),t&&(Cn.style.cursor="grabbing"),r&&(xi=!0)};Cn.onpointermove=n=>{if(Mn||bn||Br||We.state.auto)return;if(oe==="hold"&&!we&&!mi.size&&(Cn.style.cursor=vg(n)||_g(n)?"pointer":""),we||de&&Nn&&!mi.size){let r=Dg(n),s=r!==null?-2:Mg(n);r!==null&&(Cn.style.cursor=r==="grip"?"grab":"pointer",jo=-2),s!==jo&&s!==-2&&(Cn.style.cursor=s>=0?"pointer":"",jo=s,we?m0(s>=0?s:Cu):s>=0&&Ls(nn.brief(s)))}if(we)return;let t=mi.get(n.pointerId);if(!t)return;let e=n.clientX-t.x,i=n.clientY-t.y;if(oe==="model"&&(n.buttons===2||n.shiftKey)){let r=Oi*Yc[so][4]*.333/ii(Qe,en/1.54);Zo=je(Zo-e*r,-24,24),io=je(io+i*r,-18,18),t.x=n.clientX,t.y=n.clientY,Ue=!0;return}if(de){let r=t.grab?je(Qe*.128,44,111):67;(t.grab!=="cap"||mi.size===1)&&(_r=[je((n.clientX-t.sx)/r,-1,1),je((t.sy-n.clientY)/r,-1,1)])}else if(oe==="hold"&&!Re)ri-=e*.005,ro=je(ro-i*.004,-.42,.64),nr();else if(mi.size===2){if(oe==="model"){let o=Oi*Yc[so][4]*.165/ii(Qe,en/1.54);Zo=je(Zo-e*o,-24,24),io=je(io+i*o,-18,18)}let r=[...mi.values()].find(o=>o!==t),s=Math.hypot(r.x-t.x,r.y-t.y);Oi=je(Oi*s/Je(1,Math.hypot(r.x-n.clientX,r.y-n.clientY)),oe==="model"&&!so?.24:.33,1.85)}else ji-=e*.007,Di=je(Di+i*.006,-1.565,1.565);t.x=n.clientX,t.y=n.clientY,Ue=!0};var oa=!1;Cn.onlostpointercapture=n=>{mi.delete(n.pointerId),[...mi.values()].some(t=>t.grab!=="cap")||(_r=[0,0]),xi=oa||[...mi.values()].some(t=>t.shoot),jo=-3,Cn.style.cursor=""};Cn.oncontextmenu=n=>n.preventDefault();Cn.ondblclick=()=>{oe==="model"&&oo(0)};Cn.onwheel=n=>{if(!(Mn||bn)){if(oe==="hold"&&!Re){Du=je(Du+n.deltaY*.004,1.57,3.94),Ue=!0;return}Oi=je(Oi*Math.exp(n.deltaY*.001),oe==="model"&&!so?.24:.33,1.85),Ue=!0}};for(let n of["fire","boost"]){let t=it(n);t.onpointerdown=e=>{t.setPointerCapture(e.pointerId),n==="fire"?oa=xi=!0:Se.boost=1},t.onlostpointercapture=()=>{n==="fire"?(oa=!1,xi=[...mi.values()].some(e=>e.shoot)):Se.boost=0}}it("go").onclick=()=>_0();it("pov").onclick=()=>{ia=!ia,Ue=!0};it("back").onclick=()=>_0(!0);it("desk").onclick=()=>{let n=Al;if(vr("hold"),n){x0(n);return}ee.set(Qo,.128,ta-17.1),ri=0,Ai.rotation.y=0};var fo=it("pad");function Ug(n){let t=fo.getBoundingClientRect(),e=2*(n.clientX-t.left)/t.width-1,i=2*(n.clientY-t.top)/t.height-1,r=Je(1,Math.hypot(e,i));ra=e/r,sa=-i/r,fo.firstChild.style.transform="translate("+ra*80+"%,"+-sa*80+"%)"}fo.onpointerdown=n=>{si(),fo.setPointerCapture(n.pointerId),Ug(n)};fo.onpointermove=n=>{fo.hasPointerCapture(n.pointerId)&&Ug(n)};fo.onlostpointercapture=()=>{ra=sa=0,fo.firstChild.style.transform=""};onresize=Ag;Ag();vr("model");Gc.position.set(.535,.256,-1).normalize().multiplyScalar(510).applyEuler(new Yn(-.55,2.49,0,"YXZ"));var Su=new URLSearchParams(window.location.search),Fp=["arc","track","host","cart"].indexOf(Su.get("crew"));if(Fp>=0){Qi.choose(Fp,!1);for(let[n,t]of[...it("friends").children].entries())t.setAttribute("aria-pressed",String(Fp===n))}Su.get("view")==="station"?ml(Su.get("deck")==="lower"?-1:1):Su.get("view")==="crew"&&(vr("hold"),Re=4,nh());Pg();it("loading").remove();var j1=performance.now();function $M(n){let t=We.state;if(Br){J3(n);return}if(!(!de||ln||we||bn)){if(Fi()){let e=t.auto;We.advance(n,j3),e&&(t.time<14.58&&(qo=Je(0,qo-n),ni=Je(0,ni-n*.403),Ni=Je(0,Ni-n*6),xr=Je(0,xr-n),ni<.29&&(pi=!1)),it("motionLabel").textContent=We.phase(),it("motionFill").style.transform="scaleX("+t.time/We.finish+")",t.auto||ig())}if(EM(n),!Mn){if(!t.auto||t.time>=14.58){let e=Math.ceil(n/.036);for(let i=0;i<e&&!ln;i++)JM(n/e)}Ue=!0}}}function Ng(n){let t=je((n-j1)/1e3,0,.155);j1=n,Nc=t,dr+=t,Dp+=t,qc>0&&(qc-=t)<=0&&(it("feedback").hidden=!0),Gp>0&&(Gp-=t,Ue=!0),wM(t),$M(t),!Br&&oe==="hold"&&!we&&!bn&&!it("manual").open&&!it("deckMap").open&&(Re||(Es>0&&(Es=Je(0,Es-t),y0(0),Ue=!0),UM(t)),Re!==4&&(Fr&&(Re===1||Math.hypot(ee.x-tr,ee.z-er)<7)||[3,8,13].includes(Rs(ee.x,ee.z)[0])&&Math.hypot(ee.x,ee.z)>8.18)&&Dp>.042&&(Dp=0,Ue=!0)),CM(),Ue&&Pg(),requestAnimationFrame(Ng)}requestAnimationFrame(Ng);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
