var Lm=0,rp=1,Dm=2;var sp=1,Df=2,ds=3,Wr=0,Zn=1,jn=2,Ns=0,Go=1,vi=2,op=3,ap=4,Um=5,io=100,Nm=101,Fm=102,Bm=103,Om=104,zm=200,km=201,Vm=202,Gm=203,ef=204,nf=205,Hm=206,Wm=207,Xm=208,qm=209,Ym=210,Zm=211,jm=212,Jm=213,Km=214,Uf=0,Nf=1,Ff=2,Ho=3,Bf=4,Of=5,zf=6,kf=7,lp=0,$m=1,Qm=2,Fs=0,t1=1,e1=2,n1=3,i1=4,r1=5,s1=6,o1=7;var cp=300,ta=301,ea=302,vl=303,Vf=304,Wc=306,Sr=1e3,no=1001,rf=1002,zi=1003,a1=1004;var Xc=1005;var Xr=1006,Gf=1007;var ho=1008;var nr=1009,hp=1010,fp=1011,Ml=1012,Hf=1013,fo=1014,Zr=1015,uo=1016,Wf=1017,Xf=1018,Sl=1020,up=35902,dp=35899,pp=1021,mp=1022,Er=1023,tl=1026,bl=1027,qf=1028,Yf=1029,gp=1030,Zf=1031;var jf=1033,qc=33776,Yc=33777,Zc=33778,jc=33779,Jf=35840,Kf=35841,$f=35842,Qf=35843,tu=36196,eu=37492,nu=37496,iu=37808,ru=37809,su=37810,ou=37811,au=37812,lu=37813,cu=37814,hu=37815,fu=37816,uu=37817,du=37818,pu=37819,mu=37820,gu=37821,xu=36492,_u=36494,yu=36495,vu=36283,Mu=36284,Su=36285,bu=36286;var gc=2300,sf=2301,Qh=2302,qd=2400,Yd=2401,Zd=2402;var l1=3200,c1=3201;var xp=0,h1=1,jr="",an="srgb",Wo="srgb-linear",xc="linear",tn="srgb";var ko=7680;var jd=519,f1=512,u1=513,d1=514,_p=515,p1=516,m1=517,g1=518,x1=519,of=35044;var yp="300 es",Hr=2e3,_c=2001;var Ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Z0=1234567,$a=Math.PI/180,el=180/Math.PI;function fs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xi[n&255]+xi[n>>8&255]+xi[n>>16&255]+xi[n>>24&255]+"-"+xi[t&255]+xi[t>>8&255]+"-"+xi[t>>16&15|64]+xi[t>>24&255]+"-"+xi[e&63|128]+xi[e>>8&255]+"-"+xi[e>>16&255]+xi[e>>24&255]+xi[i&255]+xi[i>>8&255]+xi[i>>16&255]+xi[i>>24&255]).toLowerCase()}function ve(n,t,e){return Math.max(t,Math.min(e,n))}function vp(n,t){return(n%t+t)%t}function xx(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function _x(n,t,e){return n!==t?(e-n)/(t-n):0}function dc(n,t,e){return(1-e)*n+e*t}function yx(n,t,e,i){return dc(n,t,1-Math.exp(-e*i))}function vx(n,t=1){return t-Math.abs(vp(n,t*2)-t)}function Mx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Sx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function bx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Tx(n,t){return n+Math.random()*(t-n)}function wx(n){return n*(.5-Math.random())}function Ex(n){n!==void 0&&(Z0=n);let t=Z0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ax(n){return n*$a}function Cx(n){return n*el}function Rx(n){return(n&n-1)===0&&n!==0}function Px(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ix(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Lx(n,t,e,i,r){let s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+i)/2),h=o((t+i)/2),f=s((t-i)/2),d=o((t-i)/2),u=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":n.set(a*h,c*f,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*u,a*l);break;case"YXY":n.set(c*u,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Gr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function $e(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Tl={DEG2RAD:$a,RAD2DEG:el,generateUUID:fs,clamp:ve,euclideanModulo:vp,mapLinear:xx,inverseLerp:_x,lerp:dc,damp:yx,pingpong:vx,smoothstep:Mx,smootherstep:Sx,randInt:bx,randFloat:Tx,randFloatSpread:wx,seededRandom:Ex,degToRad:Ax,radToDeg:Cx,isPowerOfTwo:Rx,ceilPowerOfTwo:Px,floorPowerOfTwo:Ix,setQuaternionFromProperEuler:Lx,normalize:$e,denormalize:Gr},Ft=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],f=i[r+3],d=s[o+0],u=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==d||l!==u||h!==g){let m=1-a,p=c*d+l*u+h*g+f*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let A=Math.sqrt(v),E=Math.atan2(A,p*y);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}let _=a*y;if(c=c*m+d*_,l=l*m+u*_,h=h*m+g*_,f=f*m+x*_,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=A,l*=A,h*=A,f*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],f=s[o],d=s[o+1],u=s[o+2],g=s[o+3];return t[e]=a*g+h*f+c*u-l*d,t[e+1]=c*g+h*d+l*f-a*u,t[e+2]=l*g+h*u+a*d-c*f,t[e+3]=h*g-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),f=a(s/2),d=c(i/2),u=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"YZX":this._x=d*h*f+l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f-d*u*g;break;case"XZY":this._x=d*h*f-l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(s-l)*u,this._z=(o-r)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(r+o)/u,this._z=(s+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(s-l)/u,this._x=(r+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-r)/u,this._x=(s+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*r+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(j0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(j0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),h=2*(a*e-s*r),f=2*(s*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-s*f,this.z=r+c*f+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return gd.copy(this).projectOnVector(t),this.sub(gd)}reflect(t){return this.sub(gd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gd=new F,j0=new Gn,Te=class n{constructor(t,e,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l)}set(t,e,i,r,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],u=i[5],g=i[8],x=r[0],m=r[3],p=r[6],y=r[1],v=r[4],_=r[7],A=r[2],E=r[5],w=r[8];return s[0]=o*x+a*y+c*A,s[3]=o*m+a*v+c*E,s[6]=o*p+a*_+c*w,s[1]=l*x+h*y+f*A,s[4]=l*m+h*v+f*E,s[7]=l*p+h*_+f*w,s[2]=d*x+u*y+g*A,s[5]=d*m+u*v+g*E,s[8]=d*p+u*_+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*s,u=l*s-o*c,g=e*f+i*d+r*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(r*l-h*i)*x,t[2]=(a*i-r*o)*x,t[3]=d*x,t[4]=(h*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=u*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(xd.makeScale(t,e)),this}rotate(t){return this.premultiply(xd.makeRotation(-t)),this}translate(t,e){return this.premultiply(xd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xd=new Te;function Mp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function nl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _1(){let n=nl("canvas");return n.style.display="block",n}var J0={};function il(n){n in J0||(J0[n]=!0,console.warn(n))}function y1(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var K0=new Te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$0=new Te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dx(){let n={enabled:!0,workingColorSpace:Wo,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===tn&&(r.r=Is(r.r),r.g=Is(r.g),r.b=Is(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tn&&(r.r=Qa(r.r),r.g=Qa(r.g),r.b=Qa(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===jr?xc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return il("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return il("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wo]:{primaries:t,whitePoint:i,transfer:xc,toXYZ:K0,fromXYZ:$0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:i,transfer:tn,toXYZ:K0,fromXYZ:$0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}var Xe=Dx();function Is(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var La,af=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{La===void 0&&(La=nl("canvas")),La.width=t.width,La.height=t.height;let r=La.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=La}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=nl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Is(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Is(e[i]/255)*255):e[i]=Is(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ux=0,rl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(_d(r[o].image)):s.push(_d(r[o]))}else s=_d(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function _d(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?af.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Nx=0,yd=new F,yi=class n extends Ls{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=no,r=no,s=Xr,o=ho,a=Er,c=nr,l=n.DEFAULT_ANISOTROPY,h=jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=fs(),this.name="",this.source=new rl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yd).x}get height(){return this.source.getSize(yd).y}get depth(){return this.source.getSize(yd).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sr:t.x=t.x-Math.floor(t.x);break;case no:t.x=t.x<0?0:1;break;case rf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sr:t.y=t.y-Math.floor(t.y);break;case no:t.y=t.y<0?0:1;break;case rf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yi.DEFAULT_IMAGE=null;yi.DEFAULT_MAPPING=cp;yi.DEFAULT_ANISOTROPY=1;var Qe=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,_=(u+1)/2,A=(p+1)/2,E=(h+d)/4,w=(f+x)/4,I=(g+m)/4;return v>_&&v>A?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=E/i,s=w/i):_>A?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=E/r,s=I/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=w/s,r=I/s),this.set(i,r,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lf=class extends Ls{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xr,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new yi(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Xr,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new rl(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},br=class extends lf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},yc=class extends yi{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=zi,this.minFilter=zi,this.wrapR=no,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cf=class extends yi{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=zi,this.minFilter=zi,this.wrapR=no,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tr=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zr):zr.fromBufferAttribute(s,o),zr.applyMatrix4(t.matrixWorld),this.expandByPoint(zr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vh.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vh.copy(i.boundingBox)),vh.applyMatrix4(t.matrixWorld),this.union(vh)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zr),zr.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ec),Mh.subVectors(this.max,ec),Da.subVectors(t.a,ec),Ua.subVectors(t.b,ec),Na.subVectors(t.c,ec),Js.subVectors(Ua,Da),Ks.subVectors(Na,Ua),Fo.subVectors(Da,Na);let e=[0,-Js.z,Js.y,0,-Ks.z,Ks.y,0,-Fo.z,Fo.y,Js.z,0,-Js.x,Ks.z,0,-Ks.x,Fo.z,0,-Fo.x,-Js.y,Js.x,0,-Ks.y,Ks.x,0,-Fo.y,Fo.x,0];return!vd(e,Da,Ua,Na,Mh)||(e=[1,0,0,0,1,0,0,0,1],!vd(e,Da,Ua,Na,Mh))?!1:(Sh.crossVectors(Js,Ks),e=[Sh.x,Sh.y,Sh.z],vd(e,Da,Ua,Na,Mh))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Es=[new F,new F,new F,new F,new F,new F,new F,new F],zr=new F,vh=new Tr,Da=new F,Ua=new F,Na=new F,Js=new F,Ks=new F,Fo=new F,ec=new F,Mh=new F,Sh=new F,Bo=new F;function vd(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Bo.fromArray(n,s);let a=r.x*Math.abs(Bo.x)+r.y*Math.abs(Bo.y)+r.z*Math.abs(Bo.z),c=t.dot(Bo),l=e.dot(Bo),h=i.dot(Bo);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Fx=new Tr,nc=new F,Md=new F,us=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Fx.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nc.subVectors(t,this.center);let e=nc.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(nc,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Md.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nc.copy(t.center).add(Md)),this.expandByPoint(nc.copy(t.center).sub(Md))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},As=new F,Sd=new F,bh=new F,$s=new F,bd=new F,Th=new F,Td=new F,Xo=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,As)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=As.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(As.copy(this.origin).addScaledVector(this.direction,e),As.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Sd.copy(t).add(e).multiplyScalar(.5),bh.copy(e).sub(t).normalize(),$s.copy(this.origin).sub(Sd);let s=t.distanceTo(e)*.5,o=-this.direction.dot(bh),a=$s.dot(this.direction),c=-$s.dot(bh),l=$s.lengthSq(),h=Math.abs(1-o*o),f,d,u,g;if(h>0)if(f=o*c-a,d=o*a-c,g=s*h,f>=0)if(d>=-g)if(d<=g){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-c),s),u=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-s,-c),s),u=d*(d+2*c)+l):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-c),s),u=-f*f+d*(d+2*c)+l);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Sd).addScaledVector(bh,d),u}intersectSphere(t,e){As.subVectors(t.center,this.origin);let i=As.dot(this.direction),r=As.dot(As)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,r=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,r=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,As)!==null}intersectTriangle(t,e,i,r,s){bd.subVectors(e,t),Th.subVectors(i,t),Td.crossVectors(bd,Th);let o=this.direction.dot(Td),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$s.subVectors(this.origin,t);let c=a*this.direction.dot(Th.crossVectors($s,Th));if(c<0)return null;let l=a*this.direction.dot(bd.cross($s));if(l<0||c+l>o)return null;let h=-a*$s.dot(Td);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class n{constructor(t,e,i,r,s,o,a,c,l,h,f,d,u,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l,h,f,d,u,g,x,m)}set(t,e,i,r,s,o,a,c,l,h,f,d,u,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/Fa.setFromMatrixColumn(t,0).length(),s=1/Fa.setFromMatrixColumn(t,1).length(),o=1/Fa.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=o*h,u=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,u=c*f,g=l*h,x=l*f;e[0]=d+x*a,e[4]=g*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,u=c*f,g=l*h,x=l*f;e[0]=d-x*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,u=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=g*l-u,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+g,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*c,u=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bx,t,Ox)}lookAt(t,e,i){let r=this.elements;return Ki.subVectors(t,e),Ki.lengthSq()===0&&(Ki.z=1),Ki.normalize(),Qs.crossVectors(i,Ki),Qs.lengthSq()===0&&(Math.abs(i.z)===1?Ki.x+=1e-4:Ki.z+=1e-4,Ki.normalize(),Qs.crossVectors(i,Ki)),Qs.normalize(),wh.crossVectors(Ki,Qs),r[0]=Qs.x,r[4]=wh.x,r[8]=Ki.x,r[1]=Qs.y,r[5]=wh.y,r[9]=Ki.y,r[2]=Qs.z,r[6]=wh.z,r[10]=Ki.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],u=i[13],g=i[2],x=i[6],m=i[10],p=i[14],y=i[3],v=i[7],_=i[11],A=i[15],E=r[0],w=r[4],I=r[8],S=r[12],b=r[1],L=r[5],K=r[9],st=r[13],ot=r[2],mt=r[6],$=r[10],ut=r[14],j=r[3],Ct=r[7],W=r[11],B=r[15];return s[0]=o*E+a*b+c*ot+l*j,s[4]=o*w+a*L+c*mt+l*Ct,s[8]=o*I+a*K+c*$+l*W,s[12]=o*S+a*st+c*ut+l*B,s[1]=h*E+f*b+d*ot+u*j,s[5]=h*w+f*L+d*mt+u*Ct,s[9]=h*I+f*K+d*$+u*W,s[13]=h*S+f*st+d*ut+u*B,s[2]=g*E+x*b+m*ot+p*j,s[6]=g*w+x*L+m*mt+p*Ct,s[10]=g*I+x*K+m*$+p*W,s[14]=g*S+x*st+m*ut+p*B,s[3]=y*E+v*b+_*ot+A*j,s[7]=y*w+v*L+_*mt+A*Ct,s[11]=y*I+v*K+_*$+A*W,s[15]=y*S+v*st+_*ut+A*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*c*f-r*l*f-s*a*d+i*l*d+r*a*u-i*c*u)+x*(+e*c*u-e*l*d+s*o*d-r*o*u+r*l*h-s*c*h)+m*(+e*l*f-e*a*u-s*o*f+i*o*u+s*a*h-i*l*h)+p*(-r*a*h-e*c*f+e*a*d+r*o*f-i*o*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=f*m*l-x*d*l+x*c*u-a*m*u-f*c*p+a*d*p,v=g*d*l-h*m*l-g*c*u+o*m*u+h*c*p-o*d*p,_=h*x*l-g*f*l+g*a*u-o*x*u-h*a*p+o*f*p,A=g*f*c-h*x*c-g*a*d+o*x*d+h*a*m-o*f*m,E=e*y+i*v+r*_+s*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return t[0]=y*w,t[1]=(x*d*s-f*m*s-x*r*u+i*m*u+f*r*p-i*d*p)*w,t[2]=(a*m*s-x*c*s+x*r*l-i*m*l-a*r*p+i*c*p)*w,t[3]=(f*c*s-a*d*s-f*r*l+i*d*l+a*r*u-i*c*u)*w,t[4]=v*w,t[5]=(h*m*s-g*d*s+g*r*u-e*m*u-h*r*p+e*d*p)*w,t[6]=(g*c*s-o*m*s-g*r*l+e*m*l+o*r*p-e*c*p)*w,t[7]=(o*d*s-h*c*s+h*r*l-e*d*l-o*r*u+e*c*u)*w,t[8]=_*w,t[9]=(g*f*s-h*x*s-g*i*u+e*x*u+h*i*p-e*f*p)*w,t[10]=(o*x*s-g*a*s+g*i*l-e*x*l-o*i*p+e*a*p)*w,t[11]=(h*a*s-o*f*s-h*i*l+e*f*l+o*i*u-e*a*u)*w,t[12]=A*w,t[13]=(h*x*r-g*f*r+g*i*d-e*x*d-h*i*m+e*f*m)*w,t[14]=(g*a*r-o*x*r-g*i*c+e*x*c+o*i*m-e*a*m)*w,t[15]=(o*f*r-h*a*r+h*i*c-e*f*c-o*i*d+e*a*d)*w,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,f=a+a,d=s*l,u=s*h,g=s*f,x=o*h,m=o*f,p=a*f,y=c*l,v=c*h,_=c*f,A=i.x,E=i.y,w=i.z;return r[0]=(1-(x+p))*A,r[1]=(u+_)*A,r[2]=(g-v)*A,r[3]=0,r[4]=(u-_)*E,r[5]=(1-(d+p))*E,r[6]=(m+y)*E,r[7]=0,r[8]=(g+v)*w,r[9]=(m-y)*w,r[10]=(1-(d+x))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=Fa.set(r[0],r[1],r[2]).length(),o=Fa.set(r[4],r[5],r[6]).length(),a=Fa.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],kr.copy(this);let l=1/s,h=1/o,f=1/a;return kr.elements[0]*=l,kr.elements[1]*=l,kr.elements[2]*=l,kr.elements[4]*=h,kr.elements[5]*=h,kr.elements[6]*=h,kr.elements[8]*=f,kr.elements[9]*=f,kr.elements[10]*=f,e.setFromRotationMatrix(kr),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=Hr,c=!1){let l=this.elements,h=2*s/(e-t),f=2*s/(i-r),d=(e+t)/(e-t),u=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===Hr)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===_c)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Hr,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-r),d=-(e+t)/(e-t),u=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===Hr)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===_c)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Fa=new F,kr=new Ie,Bx=new F(0,0,0),Ox=new F(1,1,1),Qs=new F,wh=new F,Ki=new F,Q0=new Ie,tm=new Gn,In=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],f=r[2],d=r[6],u=r[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ve(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Q0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Q0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tm.setFromEuler(this),this.setFromQuaternion(tm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var sl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zx=0,em=new F,Ba=new Gn,Cs=new Ie,Eh=new F,ic=new F,kx=new F,Vx=new Gn,nm=new F(1,0,0),im=new F(0,1,0),rm=new F(0,0,1),sm={type:"added"},Gx={type:"removed"},Oa={type:"childadded",child:null},wd={type:"childremoved",child:null},Yn=class n extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new In,i=new Gn,r=new F(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ie},normalMatrix:{value:new Te}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ba.setFromAxisAngle(t,e),this.quaternion.multiply(Ba),this}rotateOnWorldAxis(t,e){return Ba.setFromAxisAngle(t,e),this.quaternion.premultiply(Ba),this}rotateX(t){return this.rotateOnAxis(nm,t)}rotateY(t){return this.rotateOnAxis(im,t)}rotateZ(t){return this.rotateOnAxis(rm,t)}translateOnAxis(t,e){return em.copy(t).applyQuaternion(this.quaternion),this.position.add(em.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nm,t)}translateY(t){return this.translateOnAxis(im,t)}translateZ(t){return this.translateOnAxis(rm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Eh.copy(t):Eh.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ic.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cs.lookAt(ic,Eh,this.up):Cs.lookAt(Eh,ic,this.up),this.quaternion.setFromRotationMatrix(Cs),r&&(Cs.extractRotation(r.matrixWorld),Ba.setFromRotationMatrix(Cs),this.quaternion.premultiply(Ba.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sm),Oa.child=t,this.dispatchEvent(Oa),Oa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gx),wd.child=t,this.dispatchEvent(wd),wd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sm),Oa.child=t,this.dispatchEvent(Oa),Oa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ic,t,kx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ic,Vx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};Yn.DEFAULT_UP=new F(0,1,0);Yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vr=new F,Rs=new F,Ed=new F,Ps=new F,za=new F,ka=new F,om=new F,Ad=new F,Cd=new F,Rd=new F,Pd=new Qe,Id=new Qe,Ld=new Qe,hs=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Vr.subVectors(t,e),r.cross(Vr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Vr.subVectors(r,e),Rs.subVectors(i,e),Ed.subVectors(t,e);let o=Vr.dot(Vr),a=Vr.dot(Rs),c=Vr.dot(Ed),l=Rs.dot(Rs),h=Rs.dot(Ed),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,g=(o*h-a*c)*d;return s.set(1-u-g,g,u)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Ps)===null?!1:Ps.x>=0&&Ps.y>=0&&Ps.x+Ps.y<=1}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,Ps)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ps.x),c.addScaledVector(o,Ps.y),c.addScaledVector(a,Ps.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return Pd.setScalar(0),Id.setScalar(0),Ld.setScalar(0),Pd.fromBufferAttribute(t,e),Id.fromBufferAttribute(t,i),Ld.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Pd,s.x),o.addScaledVector(Id,s.y),o.addScaledVector(Ld,s.z),o}static isFrontFacing(t,e,i,r){return Vr.subVectors(i,e),Rs.subVectors(t,e),Vr.cross(Rs).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vr.subVectors(this.c,this.b),Rs.subVectors(this.a,this.b),Vr.cross(Rs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;za.subVectors(r,i),ka.subVectors(s,i),Ad.subVectors(t,i);let c=za.dot(Ad),l=ka.dot(Ad);if(c<=0&&l<=0)return e.copy(i);Cd.subVectors(t,r);let h=za.dot(Cd),f=ka.dot(Cd);if(h>=0&&f<=h)return e.copy(r);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(za,o);Rd.subVectors(t,s);let u=za.dot(Rd),g=ka.dot(Rd);if(g>=0&&u<=g)return e.copy(s);let x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(ka,a);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return om.subVectors(s,r),a=(f-h)/(f-h+(u-g)),e.copy(r).addScaledVector(om,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(za,o).addScaledVector(ka,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},v1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},to={h:0,s:0,l:0},Ah={h:0,s:0,l:0};function Dd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var me=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Xe.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Xe.workingColorSpace){if(t=vp(t,1),e=ve(e,0,1),i=ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Dd(o,s,t+1/3),this.g=Dd(o,s,t),this.b=Dd(o,s,t-1/3)}return Xe.colorSpaceToWorking(this,r),this}setStyle(t,e=an){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let i=v1[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}copyLinearToSRGB(t){return this.r=Qa(t.r),this.g=Qa(t.g),this.b=Qa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return Xe.workingToColorSpace(_i.copy(this),t),Math.round(ve(_i.r*255,0,255))*65536+Math.round(ve(_i.g*255,0,255))*256+Math.round(ve(_i.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xe.workingColorSpace){Xe.workingToColorSpace(_i.copy(this),e);let i=_i.r,r=_i.g,s=_i.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Xe.workingColorSpace){return Xe.workingToColorSpace(_i.copy(this),e),t.r=_i.r,t.g=_i.g,t.b=_i.b,t}getStyle(t=an){Xe.workingToColorSpace(_i.copy(this),t);let e=_i.r,i=_i.g,r=_i.b;return t!==an?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(to),this.setHSL(to.h+t,to.s+e,to.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(to),t.getHSL(Ah);let i=dc(to.h,Ah.h,e),r=dc(to.s,Ah.s,e),s=dc(to.l,Ah.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_i=new me;me.NAMES=v1;var Hx=0,qr=class extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=Go,this.side=Wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ef,this.blendDst=nf,this.blendEquation=io,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=Ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ko,this.stencilZFail=ko,this.stencilZPass=ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Go&&(i.blending=this.blending),this.side!==Wr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ef&&(i.blendSrc=this.blendSrc),this.blendDst!==nf&&(i.blendDst=this.blendDst),this.blendEquation!==io&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ho&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ko&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ko&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ko&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Le=class extends qr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=lp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Vn=new F,Ch=new Ft,Wx=0,On=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=of,this.updateRanges=[],this.gpuType=Zr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ch.fromBufferAttribute(this,e),Ch.applyMatrix3(t),this.setXY(e,Ch.x,Ch.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix3(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix4(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.applyNormalMatrix(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.transformDirection(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Gr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=$e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gr(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gr(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gr(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),r=$e(r,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==of&&(t.usage=this.usage),t}};var vc=class extends On{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Mc=class extends On{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var oe=class extends On{constructor(t,e,i){super(new Float32Array(t),e,i)}},Xx=0,Mr=new Ie,Ud=new Yn,Va=new F,$i=new Tr,rc=new Tr,ii=new F,Oe=class n extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mp(t)?Mc:vc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Te().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mr.makeRotationFromQuaternion(t),this.applyMatrix4(Mr),this}rotateX(t){return Mr.makeRotationX(t),this.applyMatrix4(Mr),this}rotateY(t){return Mr.makeRotationY(t),this.applyMatrix4(Mr),this}rotateZ(t){return Mr.makeRotationZ(t),this.applyMatrix4(Mr),this}translate(t,e,i){return Mr.makeTranslation(t,e,i),this.applyMatrix4(Mr),this}scale(t,e,i){return Mr.makeScale(t,e,i),this.applyMatrix4(Mr),this}lookAt(t){return Ud.lookAt(t),Ud.updateMatrix(),this.applyMatrix4(Ud.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Va).negate(),this.translate(Va.x,Va.y,Va.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];$i.setFromBufferAttribute(s),this.morphTargetsRelative?(ii.addVectors(this.boundingBox.min,$i.min),this.boundingBox.expandByPoint(ii),ii.addVectors(this.boundingBox.max,$i.max),this.boundingBox.expandByPoint(ii)):(this.boundingBox.expandByPoint($i.min),this.boundingBox.expandByPoint($i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if($i.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];rc.setFromBufferAttribute(a),this.morphTargetsRelative?(ii.addVectors($i.min,rc.min),$i.expandByPoint(ii),ii.addVectors($i.max,rc.max),$i.expandByPoint(ii)):($i.expandByPoint(rc.min),$i.expandByPoint(rc.max))}$i.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)ii.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(ii));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ii.fromBufferAttribute(a,l),c&&(Va.fromBufferAttribute(t,l),ii.add(Va)),r=Math.max(r,i.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new On(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new F,c[I]=new F;let l=new F,h=new F,f=new F,d=new Ft,u=new Ft,g=new Ft,x=new F,m=new F;function p(I,S,b){l.fromBufferAttribute(i,I),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,b),d.fromBufferAttribute(s,I),u.fromBufferAttribute(s,S),g.fromBufferAttribute(s,b),h.sub(l),f.sub(l),u.sub(d),g.sub(d);let L=1/(u.x*g.y-g.x*u.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(L),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(L),a[I].add(x),a[S].add(x),a[b].add(x),c[I].add(m),c[S].add(m),c[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,S=y.length;I<S;++I){let b=y[I],L=b.start,K=b.count;for(let st=L,ot=L+K;st<ot;st+=3)p(t.getX(st+0),t.getX(st+1),t.getX(st+2))}let v=new F,_=new F,A=new F,E=new F;function w(I){A.fromBufferAttribute(r,I),E.copy(A);let S=a[I];v.copy(S),v.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(E,S);let L=_.dot(c[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,L)}for(let I=0,S=y.length;I<S;++I){let b=y[I],L=b.start,K=b.count;for(let st=L,ot=L+K;st<ot;st+=3)w(t.getX(st+0)),w(t.getX(st+1)),w(t.getX(st+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new On(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let r=new F,s=new F,o=new F,a=new F,c=new F,l=new F,h=new F,f=new F;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[u++]}return new On(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,i);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=t(d,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],f=s[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},am=new Ie,Oo=new Xo,Rh=new us,lm=new F,Ph=new F,Ih=new F,Lh=new F,Nd=new F,Dh=new F,cm=new F,Uh=new F,yn=class extends Yn{constructor(t=new Oe,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Dh.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],f=s[c];h!==0&&(Nd.fromBufferAttribute(f,t),o?Dh.addScaledVector(Nd,h):Dh.addScaledVector(Nd.sub(e),h))}e.add(Dh)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rh.copy(i.boundingSphere),Rh.applyMatrix4(s),Oo.copy(t.ray).recast(t.near),!(Rh.containsPoint(Oo.origin)===!1&&(Oo.intersectSphere(Rh,lm)===null||Oo.origin.distanceToSquared(lm)>(t.far-t.near)**2))&&(am.copy(s).invert(),Oo.copy(t.ray).applyMatrix4(am),!(i.boundingBox!==null&&Oo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Oo)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,u.start),v=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let _=y,A=v;_<A;_+=3){let E=a.getX(_),w=a.getX(_+1),I=a.getX(_+2);r=Nh(this,p,t,i,l,h,f,E,w,I),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);r=Nh(this,o,t,i,l,h,f,y,v,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,u.start),v=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let _=y,A=v;_<A;_+=3){let E=_,w=_+1,I=_+2;r=Nh(this,p,t,i,l,h,f,E,w,I),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let y=m,v=m+1,_=m+2;r=Nh(this,o,t,i,l,h,f,y,v,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function qx(n,t,e,i,r,s,o,a){let c;if(t.side===Zn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===Wr,a),c===null)return null;Uh.copy(a),Uh.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Uh);return l<e.near||l>e.far?null:{distance:l,point:Uh.clone(),object:n}}function Nh(n,t,e,i,r,s,o,a,c,l){n.getVertexPosition(a,Ph),n.getVertexPosition(c,Ih),n.getVertexPosition(l,Lh);let h=qx(n,t,e,i,Ph,Ih,Lh,cm);if(h){let f=new F;hs.getBarycoord(cm,Ph,Ih,Lh,f),r&&(h.uv=hs.getInterpolatedAttribute(r,a,c,l,f,new Ft)),s&&(h.uv1=hs.getInterpolatedAttribute(s,a,c,l,f,new Ft)),o&&(h.normal=hs.getInterpolatedAttribute(o,a,c,l,f,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new F,materialIndex:0};hs.getNormal(Ph,Ih,Lh,d.normal),h.face=d,h.barycoord=f}return h}var zn=class n extends Oe{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(f,2));function g(x,m,p,y,v,_,A,E,w,I,S){let b=_/w,L=A/I,K=_/2,st=A/2,ot=E/2,mt=w+1,$=I+1,ut=0,j=0,Ct=new F;for(let W=0;W<$;W++){let B=W*L-st;for(let O=0;O<mt;O++){let z=O*b-K;Ct[x]=z*y,Ct[m]=B*v,Ct[p]=ot,l.push(Ct.x,Ct.y,Ct.z),Ct[x]=0,Ct[m]=0,Ct[p]=E>0?1:-1,h.push(Ct.x,Ct.y,Ct.z),f.push(O/w),f.push(1-W/I),ut+=1}}for(let W=0;W<I;W++)for(let B=0;B<w;B++){let O=d+B+mt*W,z=d+B+mt*(W+1),J=d+(B+1)+mt*(W+1),pt=d+(B+1)+mt*W;c.push(O,z,pt),c.push(z,J,pt),j+=6}a.addGroup(u,j,S),u+=j,d+=ut}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function na(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function Mi(n){let t={};for(let e=0;e<n.length;e++){let i=na(n[e]);for(let r in i)t[r]=i[r]}return t}function Yx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Sp(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xe.workingColorSpace}var M1={clone:na,merge:Mi},Zx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends qr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zx,this.fragmentShader=jx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=na(t.uniforms),this.uniformsGroups=Yx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Sc=class extends Yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Hr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},eo=new F,hm=new Ft,fm=new Ft,li=class extends Sc{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=el*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($a*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return el*2*Math.atan(Math.tan($a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){eo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(eo.x,eo.y).multiplyScalar(-t/eo.z),eo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(eo.x,eo.y).multiplyScalar(-t/eo.z)}getViewSize(t,e){return this.getViewBounds(t,hm,fm),e.subVectors(fm,hm)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($a*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ga=-90,Ha=1,hf=class extends Yn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new li(Ga,Ha,t,e);r.layers=this.layers,this.add(r);let s=new li(Ga,Ha,t,e);s.layers=this.layers,this.add(s);let o=new li(Ga,Ha,t,e);o.layers=this.layers,this.add(o);let a=new li(Ga,Ha,t,e);a.layers=this.layers,this.add(a);let c=new li(Ga,Ha,t,e);c.layers=this.layers,this.add(c);let l=new li(Ga,Ha,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===Hr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_c)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},bc=class extends yi{constructor(t=[],e=ta,i,r,s,o,a,c,l,h){super(t,e,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ff=class extends br{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new bc(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zn(5,5,5),s=new Sn({name:"CubemapFromEquirect",uniforms:na(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zn,blending:Ns});s.uniforms.tEquirect.value=e;let o=new yn(r,s),a=e.minFilter;return e.minFilter===ho&&(e.minFilter=Xr),new hf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},Bn=class extends Yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jx={type:"move"},ol=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jx)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Bn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Yr=class extends Yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Tc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=of,this.updateRanges=[],this.version=0,this.uuid=fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ri=new F,al=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ri.fromBufferAttribute(this,e),Ri.applyMatrix4(t),this.setXYZ(e,Ri.x,Ri.y,Ri.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ri.fromBufferAttribute(this,e),Ri.applyNormalMatrix(t),this.setXYZ(e,Ri.x,Ri.y,Ri.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ri.fromBufferAttribute(this,e),Ri.transformDirection(t),this.setXYZ(e,Ri.x,Ri.y,Ri.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Gr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=$e(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Gr(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Gr(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Gr(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Gr(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),r=$e(r,this.array),s=$e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new On(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ro=class extends qr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wa,sc=new F,Xa=new F,qa=new F,Ya=new Ft,oc=new Ft,S1=new Ie,Fh=new F,ac=new F,Bh=new F,um=new Ft,Fd=new Ft,dm=new Ft,qo=class extends Yn{constructor(t=new ro){if(super(),this.isSprite=!0,this.type="Sprite",Wa===void 0){Wa=new Oe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Tc(e,5);Wa.setIndex([0,1,2,0,2,3]),Wa.setAttribute("position",new al(i,3,0,!1)),Wa.setAttribute("uv",new al(i,2,3,!1))}this.geometry=Wa,this.material=t,this.center=new Ft(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xa.setFromMatrixScale(this.matrixWorld),S1.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qa.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xa.multiplyScalar(-qa.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Oh(Fh.set(-.5,-.5,0),qa,o,Xa,r,s),Oh(ac.set(.5,-.5,0),qa,o,Xa,r,s),Oh(Bh.set(.5,.5,0),qa,o,Xa,r,s),um.set(0,0),Fd.set(1,0),dm.set(1,1);let a=t.ray.intersectTriangle(Fh,ac,Bh,!1,sc);if(a===null&&(Oh(ac.set(-.5,.5,0),qa,o,Xa,r,s),Fd.set(0,1),a=t.ray.intersectTriangle(Fh,Bh,ac,!1,sc),a===null))return;let c=t.ray.origin.distanceTo(sc);c<t.near||c>t.far||e.push({distance:c,point:sc.clone(),uv:hs.getInterpolation(sc,Fh,ac,Bh,um,Fd,dm,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Oh(n,t,e,i,r,s){Ya.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(oc.x=s*Ya.x-r*Ya.y,oc.y=r*Ya.x+s*Ya.y):oc.copy(Ya),n.copy(t),n.x+=oc.x,n.y+=oc.y,n.applyMatrix4(S1)}var uf=class extends yi{constructor(t=null,e=1,i=1,r,s,o,a,c,l=zi,h=zi,f,d){super(null,o,a,c,l,h,r,s,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ll=class extends On{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Za=new Ie,pm=new Ie,zh=[],mm=new Tr,Kx=new Ie,lc=new yn,cc=new us,Yo=class extends yn{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ll(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Kx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Za),mm.copy(t.boundingBox).applyMatrix4(Za),this.boundingBox.union(mm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Za),cc.copy(t.boundingSphere).applyMatrix4(Za),this.boundingSphere.union(cc)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(lc.geometry=this.geometry,lc.material=this.material,lc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cc.copy(this.boundingSphere),cc.applyMatrix4(i),t.ray.intersectsSphere(cc)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Za),pm.multiplyMatrices(i,Za),lc.matrixWorld=pm,lc.raycast(t,zh);for(let o=0,a=zh.length;o<a;o++){let c=zh[o];c.instanceId=s,c.object=this,e.push(c)}zh.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ll(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new uf(new Float32Array(r*this.count),r,this.count,qf,Zr));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bd=new F,$x=new F,Qx=new Te,cs=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Bd.subVectors(i,e).cross($x.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Bd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Qx.getNormalMatrix(t),r=this.coplanarPoint(Bd).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zo=new us,t2=new Ft(.5,.5),kh=new F,cl=class{constructor(t=new cs,e=new cs,i=new cs,r=new cs,s=new cs,o=new cs){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hr,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],f=s[5],d=s[6],u=s[7],g=s[8],x=s[9],m=s[10],p=s[11],y=s[12],v=s[13],_=s[14],A=s[15];if(r[0].setComponents(l-o,u-h,p-g,A-y).normalize(),r[1].setComponents(l+o,u+h,p+g,A+y).normalize(),r[2].setComponents(l+a,u+f,p+x,A+v).normalize(),r[3].setComponents(l-a,u-f,p-x,A-v).normalize(),i)r[4].setComponents(c,d,m,_).normalize(),r[5].setComponents(l-c,u-d,p-m,A-_).normalize();else if(r[4].setComponents(l-c,u-d,p-m,A-_).normalize(),e===Hr)r[5].setComponents(l+c,u+d,p+m,A+_).normalize();else if(e===_c)r[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zo)}intersectsSprite(t){zo.center.set(0,0,0);let e=t2.distanceTo(t.center);return zo.radius=.7071067811865476+e,zo.applyMatrix4(t.matrixWorld),this.intersectsSphere(zo)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(kh.x=r.normal.x>0?t.max.x:t.min.x,kh.y=r.normal.y>0?t.max.y:t.min.y,kh.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(kh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zo=class extends qr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},df=new F,pf=new F,gm=new Ie,hc=new Xo,Vh=new us,Od=new F,xm=new F,hl=class extends Yn{constructor(t=new Oe,e=new Zo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)df.fromBufferAttribute(e,r-1),pf.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=df.distanceTo(pf);t.setAttribute("lineDistance",new oe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vh.copy(i.boundingSphere),Vh.applyMatrix4(r),Vh.radius+=s,t.ray.intersectsSphere(Vh)===!1)return;gm.copy(r).invert(),hc.copy(t.ray).applyMatrix4(gm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=u,m=g-1;x<m;x+=l){let p=h.getX(x),y=h.getX(x+1),v=Gh(this,t,hc,c,p,y,x);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(u),p=Gh(this,t,hc,c,x,m,g-1);p&&e.push(p)}}else{let u=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=u,m=g-1;x<m;x+=l){let p=Gh(this,t,hc,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Gh(this,t,hc,c,g-1,u,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Gh(n,t,e,i,r,s,o){let a=n.geometry.attributes.position;if(df.fromBufferAttribute(a,r),pf.fromBufferAttribute(a,s),e.distanceSqToSegment(df,pf,Od,xm)>i)return;Od.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Od);if(!(l<t.near||l>t.far))return{distance:l,point:xm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var _m=new F,ym=new F,jo=class extends hl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)_m.fromBufferAttribute(e,r),ym.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+_m.distanceTo(ym);t.setAttribute("lineDistance",new oe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fl=class extends qr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vm=new Ie,Jd=new Xo,Hh=new us,Wh=new F,Ds=class extends Yn{constructor(t=new Oe,e=new fl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hh.copy(i.boundingSphere),Hh.applyMatrix4(r),Hh.radius+=s,t.ray.intersectsSphere(Hh)===!1)return;vm.copy(r).invert(),Jd.copy(t.ray).applyMatrix4(vm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let g=d,x=u;g<x;g++){let m=l.getX(g);Wh.fromBufferAttribute(f,m),Mm(Wh,m,c,r,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let g=d,x=u;g<x;g++)Wh.fromBufferAttribute(f,g),Mm(Wh,g,c,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Mm(n,t,e,i,r,s,o){let a=Jd.distanceSqToPoint(n);if(a<e){let c=new F;Jd.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ri=class extends yi{constructor(t,e,i,r,s,o,a,c,l){super(t,e,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jo=class extends yi{constructor(t,e,i=fo,r,s,o,a=zi,c=zi,l,h=tl,f=1){if(h!==tl&&h!==bl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},wc=class extends yi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ec=class n extends Oe{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],c=[],l=new F,h=new Ft;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=i+f/e*r;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},kn=class n extends Oe{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],d=[],u=[],g=0,x=[],m=i/2,p=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(u,2));function y(){let _=new F,A=new F,E=0,w=(e-t)/i;for(let I=0;I<=s;I++){let S=[],b=I/s,L=b*(e-t)+t;for(let K=0;K<=r;K++){let st=K/r,ot=st*c+a,mt=Math.sin(ot),$=Math.cos(ot);A.x=L*mt,A.y=-b*i+m,A.z=L*$,f.push(A.x,A.y,A.z),_.set(mt,w,$).normalize(),d.push(_.x,_.y,_.z),u.push(st,1-b),S.push(g++)}x.push(S)}for(let I=0;I<r;I++)for(let S=0;S<s;S++){let b=x[S][I],L=x[S+1][I],K=x[S+1][I+1],st=x[S][I+1];(t>0||S!==0)&&(h.push(b,L,st),E+=3),(e>0||S!==s-1)&&(h.push(L,K,st),E+=3)}l.addGroup(p,E,0),p+=E}function v(_){let A=g,E=new Ft,w=new F,I=0,S=_===!0?t:e,b=_===!0?1:-1;for(let K=1;K<=r;K++)f.push(0,m*b,0),d.push(0,b,0),u.push(.5,.5),g++;let L=g;for(let K=0;K<=r;K++){let ot=K/r*c+a,mt=Math.cos(ot),$=Math.sin(ot);w.x=S*$,w.y=m*b,w.z=S*mt,f.push(w.x,w.y,w.z),d.push(0,b,0),E.x=mt*.5+.5,E.y=$*.5*b+.5,u.push(E.x,E.y),g++}for(let K=0;K<r;K++){let st=A+K,ot=L+K;_===!0?h.push(ot,ot+1,st):h.push(ot+1,ot,st),I+=3}l.addGroup(p,I,_===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ac=class n extends Oe{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new oe(s,3)),this.setAttribute("normal",new oe(s.slice(),3)),this.setAttribute("uv",new oe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new F,_=new F,A=new F;for(let E=0;E<e.length;E+=3)u(e[E+0],v),u(e[E+1],_),u(e[E+2],A),c(v,_,A,y)}function c(y,v,_,A){let E=A+1,w=[];for(let I=0;I<=E;I++){w[I]=[];let S=y.clone().lerp(_,I/E),b=v.clone().lerp(_,I/E),L=E-I;for(let K=0;K<=L;K++)K===0&&I===E?w[I][K]=S:w[I][K]=S.clone().lerp(b,K/L)}for(let I=0;I<E;I++)for(let S=0;S<2*(E-I)-1;S++){let b=Math.floor(S/2);S%2===0?(d(w[I][b+1]),d(w[I+1][b]),d(w[I][b])):(d(w[I][b+1]),d(w[I+1][b+1]),d(w[I+1][b]))}}function l(y){let v=new F;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(y),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function h(){let y=new F;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];let _=m(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;o.push(_,1-A)}g(),f()}function f(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],A=o[y+4],E=Math.max(v,_,A),w=Math.min(v,_,A);E>.9&&w<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function u(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){let y=new F,v=new F,_=new F,A=new F,E=new Ft,w=new Ft,I=new Ft;for(let S=0,b=0;S<s.length;S+=9,b+=6){y.set(s[S+0],s[S+1],s[S+2]),v.set(s[S+3],s[S+4],s[S+5]),_.set(s[S+6],s[S+7],s[S+8]),E.set(o[b+0],o[b+1]),w.set(o[b+2],o[b+3]),I.set(o[b+4],o[b+5]),A.copy(y).add(v).add(_).divideScalar(3);let L=m(A);x(E,b+0,y,L),x(w,b+2,v,L),x(I,b+4,_,L)}}function x(y,v,_,A){A<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Xh=new F,qh=new F,zd=new F,Yh=new hs,Cc=class extends Oe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos($a*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],f=new Array(3),d={},u=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:m,c:p}=Yh;if(x.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Yh.getNormal(zd),f[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,f[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,f[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let y=0;y<3;y++){let v=(y+1)%3,_=f[y],A=f[v],E=Yh[h[y]],w=Yh[h[v]],I=`${_}_${A}`,S=`${A}_${_}`;S in d&&d[S]?(zd.dot(d[S].normal)<=s&&(u.push(E.x,E.y,E.z),u.push(w.x,w.y,w.z)),d[S]=null):I in d||(d[I]={index0:l[y],index1:l[v],normal:zd.clone()})}}for(let g in d)if(d[g]){let{index0:x,index1:m}=d[g];Xh.fromBufferAttribute(a,x),qh.fromBufferAttribute(a,m),u.push(Xh.x,Xh.y,Xh.z),u.push(qh.x,qh.y,qh.z)}this.setAttribute("position",new oe(u,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Qi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],d=i[r+1]-h,u=(o-h)/d;return(r+u)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new Ft:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,r=[],s=[],o=[],a=new F,c=new Ie;for(let u=0;u<=t;u++){let g=u/t;r[u]=this.getTangentAt(g,new F)}s[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(r[u-1],r[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ve(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(r[u],s[u])}if(e===!0){let u=Math.acos(ve(s[0].dot(s[t]),-1,1));u/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(u=-u);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],u*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ul=class extends Qi{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ft){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mf=class extends ul{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bp(){let n=0,t=0,e=0,i=0;function r(s,o,a,c){n=s,t=a,e=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,f){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,r(o,a,d,u)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var Zh=new F,kd=new bp,Vd=new bp,Gd=new bp,Us=class extends Qi{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new F){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Zh.subVectors(r[0],r[1]).add(r[0]),l=Zh);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Zh.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Zh),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),kd.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,x,m),Vd.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,x,m),Gd.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(kd.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Vd.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Gd.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(kd.calc(c),Vd.calc(c),Gd.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new F().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Sm(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,c=n*a;return(2*e-2*i+s+o)*c+(-3*e+3*i-2*s-o)*a+s*n+e}function e2(n,t){let e=1-n;return e*e*t}function n2(n,t){return 2*(1-n)*n*t}function i2(n,t){return n*n*t}function pc(n,t,e,i){return e2(n,t)+n2(n,e)+i2(n,i)}function r2(n,t){let e=1-n;return e*e*e*t}function s2(n,t){let e=1-n;return 3*e*e*n*t}function o2(n,t){return 3*(1-n)*n*n*t}function a2(n,t){return n*n*n*t}function mc(n,t,e,i,r){return r2(n,t)+s2(n,e)+o2(n,i)+a2(n,r)}var Rc=class extends Qi{constructor(t=new Ft,e=new Ft,i=new Ft,r=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Ft){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(mc(t,r.x,s.x,o.x,a.x),mc(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gf=class extends Qi{constructor(t=new F,e=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new F){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(mc(t,r.x,s.x,o.x,a.x),mc(t,r.y,s.y,o.y,a.y),mc(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pc=class extends Qi{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xf=class extends Qi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ic=class extends Qi{constructor(t=new Ft,e=new Ft,i=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ft){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(pc(t,r.x,s.x,o.x),pc(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lc=class extends Qi{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(pc(t,r.x,s.x,o.x),pc(t,r.y,s.y,o.y),pc(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dc=class extends Qi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(Sm(a,c.x,l.x,h.x,f.x),Sm(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new Ft().fromArray(r))}return this}},_f=Object.freeze({__proto__:null,ArcCurve:mf,CatmullRomCurve3:Us,CubicBezierCurve:Rc,CubicBezierCurve3:gf,EllipseCurve:ul,LineCurve:Pc,LineCurve3:xf,QuadraticBezierCurve:Ic,QuadraticBezierCurve3:Lc,SplineCurve:Dc}),yf=class extends Qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _f[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new _f[r.type]().fromJSON(r))}return this}},Uc=class extends yf{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Pc(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new Ic(this.currentPoint.clone(),new Ft(t,e),new Ft(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){let a=new Rc(this.currentPoint.clone(),new Ft(t,e),new Ft(i,r),new Ft(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Dc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,r,s,o,a,c),this}absellipse(t,e,i,r,s,o,a,c){let l=new ul(t,e,i,r,s,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},dl=class extends Uc{constructor(t){super(t),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new Uc().fromJSON(r))}return this}};function l2(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=b1(n,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=d2(n,t,s,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let d=e;d<r;d+=e){let u=n[d],g=n[d+1];u<a&&(a=u),g<c&&(c=g),u>h&&(h=u),g>f&&(f=g)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return Nc(s,o,e,a,c,l,0),o}function b1(n,t,e,i,r){let s;if(r===T2(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=bm(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=bm(o/i|0,n[o],n[o+1],s);return s&&pl(s,s.next)&&(Bc(s),s=s.next),s}function Ko(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(pl(e,e.next)||Pn(e.prev,e,e.next)===0)){if(Bc(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Nc(n,t,e,i,r,s,o){if(!n)return;!o&&s&&_2(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?h2(n,i,r,s):c2(n)){t.push(c.i,n.i,l.i),Bc(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=f2(Ko(n),t),Nc(n,t,e,i,r,s,2)):o===2&&u2(n,t,e,i,r,s):Nc(Ko(n),t,e,i,r,s,1);break}}}function c2(n){let t=n.prev,e=n,i=n.next;if(Pn(t,e,i)>=0)return!1;let r=t.x,s=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(r,s,o),f=Math.min(a,c,l),d=Math.max(r,s,o),u=Math.max(a,c,l),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&uc(r,a,s,c,o,l,g.x,g.y)&&Pn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function h2(n,t,e,i){let r=n.prev,s=n,o=n.next;if(Pn(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,f=s.y,d=o.y,u=Math.min(a,c,l),g=Math.min(h,f,d),x=Math.max(a,c,l),m=Math.max(h,f,d),p=Kd(u,g,t,e,i),y=Kd(x,m,t,e,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=u&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&uc(a,h,c,f,l,d,v.x,v.y)&&Pn(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=u&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&uc(a,h,c,f,l,d,_.x,_.y)&&Pn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=u&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&uc(a,h,c,f,l,d,v.x,v.y)&&Pn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=u&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&uc(a,h,c,f,l,d,_.x,_.y)&&Pn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function f2(n,t){let e=n;do{let i=e.prev,r=e.next.next;!pl(i,r)&&w1(i,e,e.next,r)&&Fc(i,r)&&Fc(r,i)&&(t.push(i.i,e.i,r.i),Bc(e),Bc(e.next),e=n=r),e=e.next}while(e!==n);return Ko(e)}function u2(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&M2(o,a)){let c=E1(o,a);o=Ko(o,o.next),c=Ko(c,c.next),Nc(o,t,e,i,r,s,0),Nc(c,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function d2(n,t,e,i){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*i,c=s<o-1?t[s+1]*i:n.length,l=b1(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(v2(l))}r.sort(p2);for(let s=0;s<r.length;s++)e=m2(r[s],e);return e}function p2(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function m2(n,t){let e=g2(n,t);if(!e)return t;let i=E1(e,n);return Ko(i,i.next),Ko(e,e.next)}function g2(n,t){let e=t,i=n.x,r=n.y,s=-1/0,o;if(pl(n,e))return e;do{if(pl(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>s&&(s=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&T1(r<l?i:s,r,c,l,r<l?s:i,r,e.x,e.y)){let f=Math.abs(r-e.y)/(i-e.x);Fc(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&x2(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function x2(n,t){return Pn(n.prev,n,t.prev)<0&&Pn(t.next,n,n.next)<0}function _2(n,t,e,i){let r=n;do r.z===0&&(r.z=Kd(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,y2(r)}function y2(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function Kd(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function v2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function T1(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function uc(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&T1(n,t,e,i,r,s,o,a)}function M2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!S2(n,t)&&(Fc(n,t)&&Fc(t,n)&&b2(n,t)&&(Pn(n.prev,n,t.prev)||Pn(n,t.prev,t))||pl(n,t)&&Pn(n.prev,n,n.next)>0&&Pn(t.prev,t,t.next)>0)}function Pn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function pl(n,t){return n.x===t.x&&n.y===t.y}function w1(n,t,e,i){let r=Jh(Pn(n,t,e)),s=Jh(Pn(n,t,i)),o=Jh(Pn(e,i,n)),a=Jh(Pn(e,i,t));return!!(r!==s&&o!==a||r===0&&jh(n,e,t)||s===0&&jh(n,i,t)||o===0&&jh(e,n,i)||a===0&&jh(e,t,i))}function jh(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Jh(n){return n>0?1:n<0?-1:0}function S2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&w1(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Fc(n,t){return Pn(n.prev,n,n.next)<0?Pn(n,t,n.next)>=0&&Pn(n,n.prev,t)>=0:Pn(n,t,n.prev)<0||Pn(n,n.next,t)<0}function b2(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function E1(n,t){let e=$d(n.i,n.x,n.y),i=$d(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function bm(n,t,e,i){let r=$d(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Bc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function $d(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function T2(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Qd=class{static triangulate(t,e,i=2){return l2(t,e,i)}},Vo=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];Tm(t),wm(i,t);let o=t.length;e.forEach(Tm);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,wm(i,e[c]);let a=Qd.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Tm(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function wm(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Oc=class n extends Oe{constructor(t=new dl([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new oe(r,3)),this.setAttribute("uv",new oe(s,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:w2,v,_=!1,A,E,w,I;p&&(v=p.getSpacedPoints(h),_=!0,d=!1,A=p.computeFrenetFrames(h,!1),E=new F,w=new F,I=new F),d||(m=0,u=0,g=0,x=0);let S=a.extractPoints(l),b=S.shape,L=S.holes;if(!Vo.isClockWise(b)){b=b.reverse();for(let wt=0,_t=L.length;wt<_t;wt++){let D=L[wt];Vo.isClockWise(D)&&(L[wt]=D.reverse())}}function st(wt){let D=10000000000000001e-36,H=wt[0];for(let k=1;k<=wt.length;k++){let nt=k%wt.length,ht=wt[nt],Bt=ht.x-H.x,zt=ht.y-H.y,R=Bt*Bt+zt*zt,M=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs(H.x),Math.abs(H.y)),G=D*M*M;if(R<=G){wt.splice(nt,1),k--;continue}H=ht}}st(b),L.forEach(st);let ot=L.length,mt=b;for(let wt=0;wt<ot;wt++){let _t=L[wt];b=b.concat(_t)}function $(wt,_t,D){return _t||console.error("THREE.ExtrudeGeometry: vec does not exist"),wt.clone().addScaledVector(_t,D)}let ut=b.length;function j(wt,_t,D){let H,k,nt,ht=wt.x-_t.x,Bt=wt.y-_t.y,zt=D.x-wt.x,R=D.y-wt.y,M=ht*ht+Bt*Bt,G=ht*R-Bt*zt;if(Math.abs(G)>Number.EPSILON){let V=Math.sqrt(M),at=Math.sqrt(zt*zt+R*R),ft=_t.x-Bt/V,Dt=_t.y+ht/V,Rt=D.x-R/at,Ot=D.y+zt/at,Mt=((Rt-ft)*R-(Ot-Dt)*zt)/(ht*R-Bt*zt);H=ft+ht*Mt-wt.x,k=Dt+Bt*Mt-wt.y;let T=H*H+k*k;if(T<=2)return new Ft(H,k);nt=Math.sqrt(T/2)}else{let V=!1;ht>Number.EPSILON?zt>Number.EPSILON&&(V=!0):ht<-Number.EPSILON?zt<-Number.EPSILON&&(V=!0):Math.sign(Bt)===Math.sign(R)&&(V=!0),V?(H=-Bt,k=ht,nt=Math.sqrt(M)):(H=ht,k=Bt,nt=Math.sqrt(M/2))}return new Ft(H/nt,k/nt)}let Ct=[];for(let wt=0,_t=mt.length,D=_t-1,H=wt+1;wt<_t;wt++,D++,H++)D===_t&&(D=0),H===_t&&(H=0),Ct[wt]=j(mt[wt],mt[D],mt[H]);let W=[],B,O=Ct.concat();for(let wt=0,_t=ot;wt<_t;wt++){let D=L[wt];B=[];for(let H=0,k=D.length,nt=k-1,ht=H+1;H<k;H++,nt++,ht++)nt===k&&(nt=0),ht===k&&(ht=0),B[H]=j(D[H],D[nt],D[ht]);W.push(B),O=O.concat(B)}let z;if(m===0)z=Vo.triangulateShape(mt,L);else{let wt=[],_t=[];for(let D=0;D<m;D++){let H=D/m,k=u*Math.cos(H*Math.PI/2),nt=g*Math.sin(H*Math.PI/2)+x;for(let ht=0,Bt=mt.length;ht<Bt;ht++){let zt=$(mt[ht],Ct[ht],nt);Tt(zt.x,zt.y,-k),H===0&&wt.push(zt)}for(let ht=0,Bt=ot;ht<Bt;ht++){let zt=L[ht];B=W[ht];let R=[];for(let M=0,G=zt.length;M<G;M++){let V=$(zt[M],B[M],nt);Tt(V.x,V.y,-k),H===0&&R.push(V)}H===0&&_t.push(R)}}z=Vo.triangulateShape(wt,_t)}let J=z.length,pt=g+x;for(let wt=0;wt<ut;wt++){let _t=d?$(b[wt],O[wt],pt):b[wt];_?(w.copy(A.normals[0]).multiplyScalar(_t.x),E.copy(A.binormals[0]).multiplyScalar(_t.y),I.copy(v[0]).add(w).add(E),Tt(I.x,I.y,I.z)):Tt(_t.x,_t.y,0)}for(let wt=1;wt<=h;wt++)for(let _t=0;_t<ut;_t++){let D=d?$(b[_t],O[_t],pt):b[_t];_?(w.copy(A.normals[wt]).multiplyScalar(D.x),E.copy(A.binormals[wt]).multiplyScalar(D.y),I.copy(v[wt]).add(w).add(E),Tt(I.x,I.y,I.z)):Tt(D.x,D.y,f/h*wt)}for(let wt=m-1;wt>=0;wt--){let _t=wt/m,D=u*Math.cos(_t*Math.PI/2),H=g*Math.sin(_t*Math.PI/2)+x;for(let k=0,nt=mt.length;k<nt;k++){let ht=$(mt[k],Ct[k],H);Tt(ht.x,ht.y,f+D)}for(let k=0,nt=L.length;k<nt;k++){let ht=L[k];B=W[k];for(let Bt=0,zt=ht.length;Bt<zt;Bt++){let R=$(ht[Bt],B[Bt],H);_?Tt(R.x,R.y+v[h-1].y,v[h-1].x+D):Tt(R.x,R.y,f+D)}}}X(),tt();function X(){let wt=r.length/3;if(d){let _t=0,D=ut*_t;for(let H=0;H<J;H++){let k=z[H];vt(k[2]+D,k[1]+D,k[0]+D)}_t=h+m*2,D=ut*_t;for(let H=0;H<J;H++){let k=z[H];vt(k[0]+D,k[1]+D,k[2]+D)}}else{for(let _t=0;_t<J;_t++){let D=z[_t];vt(D[2],D[1],D[0])}for(let _t=0;_t<J;_t++){let D=z[_t];vt(D[0]+ut*h,D[1]+ut*h,D[2]+ut*h)}}i.addGroup(wt,r.length/3-wt,0)}function tt(){let wt=r.length/3,_t=0;At(mt,_t),_t+=mt.length;for(let D=0,H=L.length;D<H;D++){let k=L[D];At(k,_t),_t+=k.length}i.addGroup(wt,r.length/3-wt,1)}function At(wt,_t){let D=wt.length;for(;--D>=0;){let H=D,k=D-1;k<0&&(k=wt.length-1);for(let nt=0,ht=h+m*2;nt<ht;nt++){let Bt=ut*nt,zt=ut*(nt+1),R=_t+H+Bt,M=_t+k+Bt,G=_t+k+zt,V=_t+H+zt;Vt(R,M,G,V)}}}function Tt(wt,_t,D){c.push(wt),c.push(_t),c.push(D)}function vt(wt,_t,D){Qt(wt),Qt(_t),Qt(D);let H=r.length/3,k=y.generateTopUV(i,r,H-3,H-2,H-1);U(k[0]),U(k[1]),U(k[2])}function Vt(wt,_t,D,H){Qt(wt),Qt(_t),Qt(H),Qt(_t),Qt(D),Qt(H);let k=r.length/3,nt=y.generateSideWallUV(i,r,k-6,k-3,k-2,k-1);U(nt[0]),U(nt[1]),U(nt[3]),U(nt[1]),U(nt[2]),U(nt[3])}function Qt(wt){r.push(c[wt*3+0]),r.push(c[wt*3+1]),r.push(c[wt*3+2])}function U(wt){s.push(wt.x),s.push(wt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return E2(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new _f[r.type]().fromJSON(r)),new n(i,t.options)}},w2={generateTopUV:function(n,t,e,i,r){let s=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[r*3],h=t[r*3+1];return[new Ft(s,o),new Ft(a,c),new Ft(l,h)]},generateSideWallUV:function(n,t,e,i,r,s){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[r*3],u=t[r*3+1],g=t[r*3+2],x=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ft(o,1-c),new Ft(l,1-f),new Ft(d,1-g),new Ft(x,1-p)]:[new Ft(a,1-c),new Ft(h,1-f),new Ft(u,1-g),new Ft(m,1-p)]}};function E2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ml=class n extends Ac{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},zc=class n extends Oe{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=ve(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/e,f=new F,d=new Ft,u=new F,g=new F,x=new F,m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-m,u.z=p*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(g)}for(let y=0;y<=e;y++){let v=i+y*h*r,_=Math.sin(v),A=Math.cos(v);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*_,f.y=t[E].y,f.z=t[E].x*A,o.push(f.x,f.y,f.z),d.x=y/e,d.y=E/(t.length-1),a.push(d.x,d.y);let w=c[3*E+0]*_,I=c[3*E+1],S=c[3*E+0]*A;l.push(w,I,S)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let _=v+y*t.length,A=_,E=_+t.length,w=_+t.length+1,I=_+1;s.push(A,E,I),s.push(w,I,E)}this.setIndex(s),this.setAttribute("position",new oe(o,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},kc=class n extends Ac{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},bn=class n extends Oe{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,f=t/a,d=e/c,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*d-o;for(let v=0;v<l;v++){let _=v*f-s;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let v=y+l*p,_=y+l*(p+1),A=y+1+l*(p+1),E=y+1+l*p;u.push(v,_,E),u.push(_,A,E)}this.setIndex(u),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},so=class n extends Oe{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],h=[],f=t,d=(e-t)/r,u=new F,g=new Ft;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let p=s+m/i*o;u.x=f*Math.cos(p),u.y=f*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}f+=d}for(let x=0;x<r;x++){let m=x*(i+1);for(let p=0;p<i;p++){let y=p+m,v=y,_=y+i+1,A=y+i+2,E=y+1;a.push(v,_,E),a.push(_,A,E)}}this.setIndex(a),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var tr=class n extends Oe{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new F,d=new F,u=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let y=[],v=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let E=A/e;f.x=-t*Math.cos(r+E*s)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(r+E*s)*Math.sin(o+v*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(E+_,1-v),y.push(l++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let v=h[p][y+1],_=h[p][y],A=h[p+1][y],E=h[p+1][y+1];(p!==0||o>0)&&u.push(v,_,E),(p!==i-1||c<Math.PI)&&u.push(_,A,E)}this.setIndex(u),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var wr=class n extends Oe{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new F,f=new F,d=new F;for(let u=0;u<=i;u++)for(let g=0;g<=r;g++){let x=g/r*s,m=u/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=r;g++){let x=(r+1)*u+g-1,m=(r+1)*(u-1)+g-1,p=(r+1)*(u-1)+g,y=(r+1)*u+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var oo=class n extends Oe{constructor(t=new Lc(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,c=new F,l=new Ft,h=new F,f=[],d=[],u=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(u,2));function x(){for(let v=0;v<e;v++)m(v);m(s===!1?e:0),y(),p()}function m(v){h=t.getPointAt(v/e,h);let _=o.normals[v],A=o.binormals[v];for(let E=0;E<=r;E++){let w=E/r*Math.PI*2,I=Math.sin(w),S=-Math.cos(w);c.x=S*_.x+I*A.x,c.y=S*_.y+I*A.y,c.z=S*_.z+I*A.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let _=1;_<=r;_++){let A=(r+1)*(v-1)+(_-1),E=(r+1)*v+(_-1),w=(r+1)*v+_,I=(r+1)*(v-1)+_;g.push(A,E,I),g.push(E,w,I)}}function y(){for(let v=0;v<=e;v++)for(let _=0;_<=r;_++)l.x=v/e,l.y=_/r,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new _f[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ln=class extends qr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xp,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},gl=class extends ln{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var vf=class extends qr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Mf=class extends qr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Kh(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function A2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var $o=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sf=class extends $o{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qd,endingEnd:qd}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yd:s=t,a=2*e-i;break;case Zd:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Yd:o=t,c=2*i-e;break;case Zd:o=1,c=i+r[1]-r[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(i-e)/(r-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-u)*m+(1.5+u)*x+.5*g,_=u*m-u*x;for(let A=0;A!==a;++A)s[A]=p*o[h+A]+y*o[l+A]+v*o[c+A]+_*o[f+A];return s}},bf=class extends $o{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(r-e),f=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*f+o[c+d]*h;return s}},Tf=class extends $o{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},er=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kh(e,this.TimeBufferType),this.values=Kh(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Kh(t.times,Array),values:Kh(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Tf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case gc:e=this.InterpolantFactoryMethodDiscrete;break;case sf:e=this.InterpolantFactoryMethodLinear;break;case Qh:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gc;case this.InterpolantFactoryMethodLinear:return sf;case this.InterpolantFactoryMethodSmooth:return Qh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&A2(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Qh,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(r)c=!0;else{let f=a*i,d=f-i,u=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[d+g]||x!==e[u+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};er.prototype.ValueTypeName="";er.prototype.TimeBufferType=Float32Array;er.prototype.ValueBufferType=Float32Array;er.prototype.DefaultInterpolation=sf;var ao=class extends er{constructor(t,e,i){super(t,e,i)}};ao.prototype.ValueTypeName="bool";ao.prototype.ValueBufferType=Array;ao.prototype.DefaultInterpolation=gc;ao.prototype.InterpolantFactoryMethodLinear=void 0;ao.prototype.InterpolantFactoryMethodSmooth=void 0;var wf=class extends er{constructor(t,e,i,r){super(t,e,i,r)}};wf.prototype.ValueTypeName="color";var Ef=class extends er{constructor(t,e,i,r){super(t,e,i,r)}};Ef.prototype.ValueTypeName="number";var Af=class extends $o{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(r-e),l=t*a;for(let h=l+a;l!==h;l+=4)Gn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Vc=class extends er{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Af(this.times,this.values,this.getValueSize(),t)}};Vc.prototype.ValueTypeName="quaternion";Vc.prototype.InterpolantFactoryMethodSmooth=void 0;var lo=class extends er{constructor(t,e,i){super(t,e,i)}};lo.prototype.ValueTypeName="string";lo.prototype.ValueBufferType=Array;lo.prototype.DefaultInterpolation=gc;lo.prototype.InterpolantFactoryMethodLinear=void 0;lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Cf=class extends er{constructor(t,e,i,r){super(t,e,i,r)}};Cf.prototype.ValueTypeName="vector";var tf={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Rf=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},A1=new Rf,xl=class{constructor(t){this.manager=t!==void 0?t:A1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ja=new WeakMap,Pf=class extends xl{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=tf.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let f=ja.get(o);f===void 0&&(f=[],ja.set(o,f)),f.push({onLoad:e,onError:r})}return o}let a=nl("img");function c(){h(),e&&e(this);let f=ja.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}ja.delete(this),s.manager.itemEnd(t)}function l(f){h(),r&&r(f),tf.remove(`image:${t}`);let d=ja.get(this)||[];for(let u=0;u<d.length;u++){let g=d[u];g.onError&&g.onError(f)}ja.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),tf.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}};var Gc=class extends xl{constructor(t){super(t)}load(t,e,i,r){let s=new yi,o=new Pf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,r),s}},_l=class extends Yn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new me(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},co=class extends _l{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Hd=new Ie,Em=new F,Am=new F,If=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=nr,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cl,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Em.setFromMatrixPosition(t.matrixWorld),e.position.copy(Em),Am.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Am),e.updateMatrixWorld(),Hd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hd,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Hd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Cm=new Ie,fc=new F,Wd=new F,tp=class extends If{constructor(){super(new li(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ft(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),fc.setFromMatrixPosition(t.matrixWorld),i.position.copy(fc),Wd.copy(i.position),Wd.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Wd),i.updateMatrixWorld(),r.makeTranslation(-fc.x,-fc.y,-fc.z),Cm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cm,i.coordinateSystem,i.reversedDepth)}},Hn=class extends _l{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new tp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Qo=class extends Sc{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ep=class extends If{constructor(){super(new Qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yl=class extends _l{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yn.DEFAULT_UP),this.updateMatrix(),this.target=new Yn,this.shadow=new ep}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Lf=class extends li{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Tp="\\[\\]\\.:\\/",C2=new RegExp("["+Tp+"]","g"),wp="[^"+Tp+"]",R2="[^"+Tp.replace("\\.","")+"]",P2=/((?:WC+[\/:])*)/.source.replace("WC",wp),I2=/(WCOD+)?/.source.replace("WCOD",R2),L2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wp),D2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wp),U2=new RegExp("^"+P2+I2+L2+D2+"$"),N2=["material","materials","bones","map"],np=class{constructor(t,e,i){let r=i||_n.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_n=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(C2,"")}static parseTrackName(t){let e=U2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);N2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_n.Composite=np;_n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_n.prototype.GetterByBindingType=[_n.prototype._getValue_direct,_n.prototype._getValue_array,_n.prototype._getValue_arrayElement,_n.prototype._getValue_toArray];_n.prototype.SetterByBindingTypeAndVersioning=[[_n.prototype._setValue_direct,_n.prototype._setValue_direct_setNeedsUpdate,_n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_array,_n.prototype._setValue_array_setNeedsUpdate,_n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_arrayElement,_n.prototype._setValue_arrayElement_setNeedsUpdate,_n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_fromArray,_n.prototype._setValue_fromArray_setNeedsUpdate,_n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var NS=new Float32Array(1);var Rm=new Ie,Pi=class{constructor(t,e,i=0,r=1/0){this.ray=new Xo(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new sl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rm),this}intersectObject(t,e=!0,i=[]){return ip(t,this,i,e),i.sort(Pm),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)ip(t[r],this,i,e);return i.sort(Pm),i}};function Pm(n,t){return n.distance-t.distance}function ip(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)ip(s[o],t,e,!0)}}var Im=new F,$h=new F,Ja=new F,Ka=new F,Xd=new F,F2=new F,B2=new F,Hc=class{constructor(t=new F,e=new F){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Im.subVectors(t,this.start),$h.subVectors(this.end,this.start);let i=$h.dot($h),s=$h.dot(Im)/i;return e&&(s=ve(s,0,1)),s}closestPointToPoint(t,e,i){let r=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(r).add(this.start)}distanceSqToLine3(t,e=F2,i=B2){let r=10000000000000001e-32,s,o,a=this.start,c=t.start,l=this.end,h=t.end;Ja.subVectors(l,a),Ka.subVectors(h,c),Xd.subVectors(a,c);let f=Ja.dot(Ja),d=Ka.dot(Ka),u=Ka.dot(Xd);if(f<=r&&d<=r)return e.copy(a),i.copy(c),e.sub(i),e.dot(e);if(f<=r)s=0,o=u/d,o=ve(o,0,1);else{let g=Ja.dot(Xd);if(d<=r)o=0,s=ve(-g/f,0,1);else{let x=Ja.dot(Ka),m=f*d-x*x;m!==0?s=ve((x*u-g*d)/m,0,1):s=0,o=(x*s+u)/d,o<0?(o=0,s=ve(-g/f,0,1)):o>1&&(o=1,s=ve((x-g)/f,0,1))}}return e.copy(a).add(Ja.multiplyScalar(s)),i.copy(c).add(Ka.multiplyScalar(o)),e.sub(i),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Ep(n,t,e,i){let r=O2(i);switch(e){case pp:return n*t;case qf:return n*t/r.components*r.byteLength;case Yf:return n*t/r.components*r.byteLength;case gp:return n*t*2/r.components*r.byteLength;case Zf:return n*t*2/r.components*r.byteLength;case mp:return n*t*3/r.components*r.byteLength;case Er:return n*t*4/r.components*r.byteLength;case jf:return n*t*4/r.components*r.byteLength;case qc:case Yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zc:case jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kf:case Qf:return Math.max(n,16)*Math.max(t,8)/4;case Jf:case $f:return Math.max(n,8)*Math.max(t,8)/2;case tu:case eu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case nu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case iu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ru:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case su:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ou:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case au:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case lu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case cu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case hu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case fu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case uu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case du:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case pu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case mu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case gu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case xu:case _u:case yu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case vu:case Mu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Su:case bu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function O2(n){switch(n){case nr:case hp:return{byteLength:1,components:1};case Ml:case fp:case uo:return{byteLength:2,components:1};case Wf:case Xf:return{byteLength:2,components:4};case fo:case Hf:case Zr:return{byteLength:4,components:1};case up:case dp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function K1(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function H2(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){let g=f[d],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var W2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X2=`#ifdef USE_ALPHAHASH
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
#endif`,q2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,j2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,J2=`#ifdef USE_AOMAP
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
#endif`,K2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$2=`#ifdef USE_BATCHING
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
#endif`,Q2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,i_=`#ifdef USE_IRIDESCENCE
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
#endif`,r_=`#ifdef USE_BUMPMAP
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
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,h_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,u_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,d_=`#define PI 3.141592653589793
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
} // validated`,p_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,m_=`vec3 transformedNormal = objectNormal;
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
#endif`,g_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,__=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v_="gl_FragColor = linearToOutputTexel( gl_FragColor );",M_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S_=`#ifdef USE_ENVMAP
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
#endif`,b_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,T_=`#ifdef USE_ENVMAP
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
#endif`,w_=`#ifdef USE_ENVMAP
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
#endif`,A_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I_=`#ifdef USE_GRADIENTMAP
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
}`,L_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N_=`uniform bool receiveShadow;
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
#endif`,F_=`#ifdef USE_ENVMAP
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
#endif`,B_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O_=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,k_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V_=`PhysicalMaterial material;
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
#endif`,G_=`struct PhysicalMaterial {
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
#endif`,W_=`#if defined( RE_IndirectDiffuse )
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
#endif`,X_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q_=`#if defined( USE_POINTS_UV )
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
#endif`,ty=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ey=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ny=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ry=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sy=`#ifdef USE_MORPHTARGETS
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
#endif`,oy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ay=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ly=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,uy=`#ifdef USE_NORMALMAP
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
#endif`,dy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,py=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,my=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_y=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,My=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,by=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ay=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cy=`float getShadowMask() {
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
}`,Ry=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Py=`#ifdef USE_SKINNING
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
#endif`,Iy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ly=`#ifdef USE_SKINNING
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
#endif`,Dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ny=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,By=`#ifdef USE_TRANSMISSION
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
#endif`,Oy=`#ifdef USE_TRANSMISSION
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
#endif`,zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wy=`uniform sampler2D t2D;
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
}`,Xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jy=`#include <common>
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
}`,Jy=`#if DEPTH_PACKING == 3200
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
}`,Ky=`#define DISTANCE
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
}`,$y=`#define DISTANCE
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`uniform float scale;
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,rv=`uniform vec3 diffuse;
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
}`,sv=`#define LAMBERT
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
}`,ov=`#define LAMBERT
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
}`,av=`#define MATCAP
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
}`,lv=`#define MATCAP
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
}`,cv=`#define NORMAL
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
}`,hv=`#define NORMAL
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
}`,fv=`#define PHONG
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
}`,uv=`#define PHONG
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
}`,dv=`#define STANDARD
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
}`,pv=`#define STANDARD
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
}`,mv=`#define TOON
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
}`,gv=`#define TOON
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
}`,xv=`uniform float size;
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
}`,_v=`uniform vec3 diffuse;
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
}`,yv=`#include <common>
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
}`,vv=`uniform vec3 color;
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
}`,Mv=`uniform float rotation;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,Ce={alphahash_fragment:W2,alphahash_pars_fragment:X2,alphamap_fragment:q2,alphamap_pars_fragment:Y2,alphatest_fragment:Z2,alphatest_pars_fragment:j2,aomap_fragment:J2,aomap_pars_fragment:K2,batching_pars_vertex:$2,batching_vertex:Q2,begin_vertex:t_,beginnormal_vertex:e_,bsdfs:n_,iridescence_fragment:i_,bumpmap_pars_fragment:r_,clipping_planes_fragment:s_,clipping_planes_pars_fragment:o_,clipping_planes_pars_vertex:a_,clipping_planes_vertex:l_,color_fragment:c_,color_pars_fragment:h_,color_pars_vertex:f_,color_vertex:u_,common:d_,cube_uv_reflection_fragment:p_,defaultnormal_vertex:m_,displacementmap_pars_vertex:g_,displacementmap_vertex:x_,emissivemap_fragment:__,emissivemap_pars_fragment:y_,colorspace_fragment:v_,colorspace_pars_fragment:M_,envmap_fragment:S_,envmap_common_pars_fragment:b_,envmap_pars_fragment:T_,envmap_pars_vertex:w_,envmap_physical_pars_fragment:F_,envmap_vertex:E_,fog_vertex:A_,fog_pars_vertex:C_,fog_fragment:R_,fog_pars_fragment:P_,gradientmap_pars_fragment:I_,lightmap_pars_fragment:L_,lights_lambert_fragment:D_,lights_lambert_pars_fragment:U_,lights_pars_begin:N_,lights_toon_fragment:B_,lights_toon_pars_fragment:O_,lights_phong_fragment:z_,lights_phong_pars_fragment:k_,lights_physical_fragment:V_,lights_physical_pars_fragment:G_,lights_fragment_begin:H_,lights_fragment_maps:W_,lights_fragment_end:X_,logdepthbuf_fragment:q_,logdepthbuf_pars_fragment:Y_,logdepthbuf_pars_vertex:Z_,logdepthbuf_vertex:j_,map_fragment:J_,map_pars_fragment:K_,map_particle_fragment:$_,map_particle_pars_fragment:Q_,metalnessmap_fragment:ty,metalnessmap_pars_fragment:ey,morphinstance_vertex:ny,morphcolor_vertex:iy,morphnormal_vertex:ry,morphtarget_pars_vertex:sy,morphtarget_vertex:oy,normal_fragment_begin:ay,normal_fragment_maps:ly,normal_pars_fragment:cy,normal_pars_vertex:hy,normal_vertex:fy,normalmap_pars_fragment:uy,clearcoat_normal_fragment_begin:dy,clearcoat_normal_fragment_maps:py,clearcoat_pars_fragment:my,iridescence_pars_fragment:gy,opaque_fragment:xy,packing:_y,premultiplied_alpha_fragment:yy,project_vertex:vy,dithering_fragment:My,dithering_pars_fragment:Sy,roughnessmap_fragment:by,roughnessmap_pars_fragment:Ty,shadowmap_pars_fragment:wy,shadowmap_pars_vertex:Ey,shadowmap_vertex:Ay,shadowmask_pars_fragment:Cy,skinbase_vertex:Ry,skinning_pars_vertex:Py,skinning_vertex:Iy,skinnormal_vertex:Ly,specularmap_fragment:Dy,specularmap_pars_fragment:Uy,tonemapping_fragment:Ny,tonemapping_pars_fragment:Fy,transmission_fragment:By,transmission_pars_fragment:Oy,uv_pars_fragment:zy,uv_pars_vertex:ky,uv_vertex:Vy,worldpos_vertex:Gy,background_vert:Hy,background_frag:Wy,backgroundCube_vert:Xy,backgroundCube_frag:qy,cube_vert:Yy,cube_frag:Zy,depth_vert:jy,depth_frag:Jy,distanceRGBA_vert:Ky,distanceRGBA_frag:$y,equirect_vert:Qy,equirect_frag:tv,linedashed_vert:ev,linedashed_frag:nv,meshbasic_vert:iv,meshbasic_frag:rv,meshlambert_vert:sv,meshlambert_frag:ov,meshmatcap_vert:av,meshmatcap_frag:lv,meshnormal_vert:cv,meshnormal_frag:hv,meshphong_vert:fv,meshphong_frag:uv,meshphysical_vert:dv,meshphysical_frag:pv,meshtoon_vert:mv,meshtoon_frag:gv,points_vert:xv,points_frag:_v,shadow_vert:yv,shadow_frag:vv,sprite_vert:Mv,sprite_frag:Sv},Yt={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Te}},envmap:{envMap:{value:null},envMapRotation:{value:new Te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Te},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0},uvTransform:{value:new Te}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}}},ps={basic:{uniforms:Mi([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:Mi([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new me(0)}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:Mi([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:Mi([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:Mi([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new me(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:Mi([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:Mi([Yt.points,Yt.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:Mi([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:Mi([Yt.common,Yt.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:Mi([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:Mi([Yt.sprite,Yt.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Te}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distanceRGBA:{uniforms:Mi([Yt.common,Yt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distanceRGBA_vert,fragmentShader:Ce.distanceRGBA_frag},shadow:{uniforms:Mi([Yt.lights,Yt.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};ps.physical={uniforms:Mi([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Te},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Te},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Te},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Te},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Te},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Te}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};var Tu={r:0,b:0,g:0},ia=new In,bv=new Ie;function Tv(n,t,e,i,r,s,o){let a=new me(0),c=s===!0?0:1,l,h,f=null,d=0,u=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,A=g(v);A===null?p(a,c):A&&A.isColor&&(p(A,1),_=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,_){let A=g(_);A&&(A.isCubeTexture||A.mapping===Wc)?(h===void 0&&(h=new yn(new zn(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:na(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),ia.copy(_.backgroundRotation),ia.x*=-1,ia.y*=-1,ia.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ia.y*=-1,ia.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bv.makeRotationFromEuler(ia)),h.material.toneMapped=Xe.getTransfer(A.colorSpace)!==tn,(f!==A||d!==A.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=A,d=A.version,u=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new yn(new bn(2,2),new Sn({name:"BackgroundMaterial",uniforms:na(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:Wr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(A.colorSpace)!==tn,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||d!==A.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=A,d=A.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(Tu,Sp(n)),i.buffers.color.setClear(Tu.r,Tu.g,Tu.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m,dispose:y}}function wv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(b,L,K,st,ot){let mt=!1,$=f(st,K,L);s!==$&&(s=$,l(s.object)),mt=u(b,st,K,ot),mt&&g(b,st,K,ot),ot!==null&&t.update(ot,n.ELEMENT_ARRAY_BUFFER),(mt||o)&&(o=!1,_(b,L,K,st),ot!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(ot).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function f(b,L,K){let st=K.wireframe===!0,ot=i[b.id];ot===void 0&&(ot={},i[b.id]=ot);let mt=ot[L.id];mt===void 0&&(mt={},ot[L.id]=mt);let $=mt[st];return $===void 0&&($=d(c()),mt[st]=$),$}function d(b){let L=[],K=[],st=[];for(let ot=0;ot<e;ot++)L[ot]=0,K[ot]=0,st[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:K,attributeDivisors:st,object:b,attributes:{},index:null}}function u(b,L,K,st){let ot=s.attributes,mt=L.attributes,$=0,ut=K.getAttributes();for(let j in ut)if(ut[j].location>=0){let W=ot[j],B=mt[j];if(B===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(B=b.instanceColor)),W===void 0||W.attribute!==B||B&&W.data!==B.data)return!0;$++}return s.attributesNum!==$||s.index!==st}function g(b,L,K,st){let ot={},mt=L.attributes,$=0,ut=K.getAttributes();for(let j in ut)if(ut[j].location>=0){let W=mt[j];W===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(W=b.instanceColor));let B={};B.attribute=W,W&&W.data&&(B.data=W.data),ot[j]=B,$++}s.attributes=ot,s.attributesNum=$,s.index=st}function x(){let b=s.newAttributes;for(let L=0,K=b.length;L<K;L++)b[L]=0}function m(b){p(b,0)}function p(b,L){let K=s.newAttributes,st=s.enabledAttributes,ot=s.attributeDivisors;K[b]=1,st[b]===0&&(n.enableVertexAttribArray(b),st[b]=1),ot[b]!==L&&(n.vertexAttribDivisor(b,L),ot[b]=L)}function y(){let b=s.newAttributes,L=s.enabledAttributes;for(let K=0,st=L.length;K<st;K++)L[K]!==b[K]&&(n.disableVertexAttribArray(K),L[K]=0)}function v(b,L,K,st,ot,mt,$){$===!0?n.vertexAttribIPointer(b,L,K,ot,mt):n.vertexAttribPointer(b,L,K,st,ot,mt)}function _(b,L,K,st){x();let ot=st.attributes,mt=K.getAttributes(),$=L.defaultAttributeValues;for(let ut in mt){let j=mt[ut];if(j.location>=0){let Ct=ot[ut];if(Ct===void 0&&(ut==="instanceMatrix"&&b.instanceMatrix&&(Ct=b.instanceMatrix),ut==="instanceColor"&&b.instanceColor&&(Ct=b.instanceColor)),Ct!==void 0){let W=Ct.normalized,B=Ct.itemSize,O=t.get(Ct);if(O===void 0)continue;let z=O.buffer,J=O.type,pt=O.bytesPerElement,X=J===n.INT||J===n.UNSIGNED_INT||Ct.gpuType===Hf;if(Ct.isInterleavedBufferAttribute){let tt=Ct.data,At=tt.stride,Tt=Ct.offset;if(tt.isInstancedInterleavedBuffer){for(let vt=0;vt<j.locationSize;vt++)p(j.location+vt,tt.meshPerAttribute);b.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let vt=0;vt<j.locationSize;vt++)m(j.location+vt);n.bindBuffer(n.ARRAY_BUFFER,z);for(let vt=0;vt<j.locationSize;vt++)v(j.location+vt,B/j.locationSize,J,W,At*pt,(Tt+B/j.locationSize*vt)*pt,X)}else{if(Ct.isInstancedBufferAttribute){for(let tt=0;tt<j.locationSize;tt++)p(j.location+tt,Ct.meshPerAttribute);b.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let tt=0;tt<j.locationSize;tt++)m(j.location+tt);n.bindBuffer(n.ARRAY_BUFFER,z);for(let tt=0;tt<j.locationSize;tt++)v(j.location+tt,B/j.locationSize,J,W,B*pt,B/j.locationSize*tt*pt,X)}}else if($!==void 0){let W=$[ut];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(j.location,W);break;case 3:n.vertexAttrib3fv(j.location,W);break;case 4:n.vertexAttrib4fv(j.location,W);break;default:n.vertexAttrib1fv(j.location,W)}}}}y()}function A(){I();for(let b in i){let L=i[b];for(let K in L){let st=L[K];for(let ot in st)h(st[ot].object),delete st[ot];delete L[K]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;let L=i[b.id];for(let K in L){let st=L[K];for(let ot in st)h(st[ot].object),delete st[ot];delete L[K]}delete i[b.id]}function w(b){for(let L in i){let K=i[L];if(K[b.id]===void 0)continue;let st=K[b.id];for(let ot in st)h(st[ot].object),delete st[ot];delete K[b.id]}}function I(){S(),o=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Ev(n,t,e){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,i,1)}function c(l,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Av(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==Er&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let I=w===uo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==nr&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Zr&&!I)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:A,maxSamples:E}}function Cv(n){let t=this,e=null,i=0,r=!1,s=!1,o=new cs,a=new Te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||r;return r=d,i=f.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let y=s?0:i,v=y*4,_=p.clippingState||null;c.value=_,_=h(g,d,v,u);for(let A=0;A!==v;++A)_[A]=e[A];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=u+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=u;v!==x;++v,_+=4)o.copy(f[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Rv(n){let t=new WeakMap;function e(o,a){return a===vl?o.mapping=ta:a===Vf&&(o.mapping=ea),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===vl||a===Vf)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ff(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var El=4,C1=[.125,.215,.35,.446,.526,.582],oa=20,Ap=new Qo,R1=new me,Cp=null,Rp=0,Pp=0,Ip=!1,sa=(1+Math.sqrt(5))/2,wl=1/sa,P1=[new F(-sa,wl,0),new F(sa,wl,0),new F(-wl,0,sa),new F(wl,0,sa),new F(0,sa,-wl),new F(0,sa,wl),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Pv=new F,Au=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=Pv}=s;Cp=this._renderer.getRenderTarget(),Rp=this._renderer.getActiveCubeFace(),Pp=this._renderer.getActiveMipmapLevel(),Ip=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=D1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=L1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cp,Rp,Pp),this._renderer.xr.enabled=Ip,t.scissorTest=!1,wu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ta||t.mapping===ea?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cp=this._renderer.getRenderTarget(),Rp=this._renderer.getActiveCubeFace(),Pp=this._renderer.getActiveMipmapLevel(),Ip=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Xr,minFilter:Xr,generateMipmaps:!1,type:uo,format:Er,colorSpace:Wo,depthBuffer:!1},r=I1(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=I1(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Iv(s)),this._blurMaterial=Lv(s,t,e)}return r}_compileMaterial(t){let e=new yn(this._lodPlanes[0],t);this._renderer.compile(e,Ap)}_sceneToCubeUV(t,e,i,r,s){let c=new li(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(R1),f.toneMapping=Fs,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new Le({name:"PMREM.Background",side:Zn,depthWrite:!1,depthTest:!1}),m=new yn(new zn,x),p=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(R1),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[v],s.y,s.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[v],s.z)):(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[v]));let A=this._cubeSize;wu(r,_*A,v>2?A:0,A,A),f.setRenderTarget(r),p&&f.render(m,c),f.render(t,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===ta||t.mapping===ea;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=D1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=L1());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new yn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;wu(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Ap)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=P1[(r-s-1)%P1.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new yn(this._lodPlanes[r],l),d=l.uniforms,u=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*oa-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):oa;m>oa&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${oa}`);let p=[],y=0;for(let w=0;w<oa;++w){let I=w/x,S=Math.exp(-I*I/2);p.push(S),w===0?y+=S:w<m&&(y+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let _=this._sizeLods[r],A=3*_*(r>v-El?r-v+El:0),E=4*(this._cubeSize-_);wu(e,A,E,3*_,2*_),c.setRenderTarget(e),c.render(f,Ap)}};function Iv(n){let t=[],e=[],i=[],r=n,s=n-El+1+C1.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>n-El?c=C1[o-n+El-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*u),v=new Float32Array(m*g*u),_=new Float32Array(p*g*u);for(let E=0;E<u;E++){let w=E%3*2/3-1,I=E>2?0:-1,S=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];y.set(S,x*g*E),v.set(d,m*g*E);let b=[E,E,E,E,E,E];_.set(b,p*g*E)}let A=new Oe;A.setAttribute("position",new On(y,x)),A.setAttribute("uv",new On(v,m)),A.setAttribute("faceIndex",new On(_,p)),t.push(A),r>El&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function I1(n,t,e){let i=new br(n,t,e);return i.texture.mapping=Wc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wu(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function Lv(n,t,e){let i=new Float32Array(oa),r=new F(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:oa,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Vp(),fragmentShader:`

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
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function L1(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vp(),fragmentShader:`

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
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function D1(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function Vp(){return`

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
	`}function Dv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===vl||c===Vf,h=c===ta||c===ea;if(l||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Au(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&r(u)?(e===null&&(e=new Au(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Uv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&il("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Nv(n,t,e,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let u=s.get(d);u&&(t.remove(u),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let u in d)t.update(d[u],n.ARRAY_BUFFER)}function l(f){let d=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let y=u.array;x=u.version;for(let v=0,_=y.length;v<_;v+=3){let A=y[v+0],E=y[v+1],w=y[v+2];d.push(A,E,E,w,w,A)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let A=v+0,E=v+1,w=v+2;d.push(A,E,E,w,w,A)}}else return;let m=new(Mp(d)?Mc:vc)(d,1);m.version=x;let p=s.get(f);p&&t.remove(p),s.set(f,m)}function h(f){let d=s.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Fv(n,t,e){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,u){n.drawElements(i,u,s,d*o),e.update(u,i,1)}function l(d,u,g){g!==0&&(n.drawElementsInstanced(i,u,s,d*o,g),e.update(u,i,g))}function h(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,i,1)}function f(d,u,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,u[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,s,d,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=u[y]*x[y];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Bv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Ov(n,t,e){let i=new WeakMap,r=new Qe;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let S=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;u===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*A*4*f),w=new yc(E,_,A,f);w.type=Zr,w.needsUpdate=!0;let I=v*4;for(let b=0;b<f;b++){let L=m[b],K=p[b],st=y[b],ot=_*A*4*b;for(let mt=0;mt<L.count;mt++){let $=mt*I;u===!0&&(r.fromBufferAttribute(L,mt),E[ot+$+0]=r.x,E[ot+$+1]=r.y,E[ot+$+2]=r.z,E[ot+$+3]=0),g===!0&&(r.fromBufferAttribute(K,mt),E[ot+$+4]=r.x,E[ot+$+5]=r.y,E[ot+$+6]=r.z,E[ot+$+7]=0),x===!0&&(r.fromBufferAttribute(st,mt),E[ot+$+8]=r.x,E[ot+$+9]=r.y,E[ot+$+10]=r.z,E[ot+$+11]=st.itemSize===4?r.w:1)}}d={count:f,texture:w,size:new Ft(_,A)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let g=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function zv(n,t,e,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var $1=new yi,U1=new Jo(1,1),Q1=new yc,tg=new cf,eg=new bc,N1=[],F1=[],B1=new Float32Array(16),O1=new Float32Array(9),z1=new Float32Array(4);function Cl(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=N1[r];if(s===void 0&&(s=new Float32Array(r),N1[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Jn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Kn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ru(n,t){let e=F1[t];e===void 0&&(e=new Int32Array(t),F1[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function kv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Jn(e,t))return;n.uniform2fv(this.addr,t),Kn(e,t)}}function Gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Jn(e,t))return;n.uniform3fv(this.addr,t),Kn(e,t)}}function Hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Jn(e,t))return;n.uniform4fv(this.addr,t),Kn(e,t)}}function Wv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Jn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Kn(e,t)}else{if(Jn(e,i))return;z1.set(i),n.uniformMatrix2fv(this.addr,!1,z1),Kn(e,i)}}function Xv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Jn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Kn(e,t)}else{if(Jn(e,i))return;O1.set(i),n.uniformMatrix3fv(this.addr,!1,O1),Kn(e,i)}}function qv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Jn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Kn(e,t)}else{if(Jn(e,i))return;B1.set(i),n.uniformMatrix4fv(this.addr,!1,B1),Kn(e,i)}}function Yv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Jn(e,t))return;n.uniform2iv(this.addr,t),Kn(e,t)}}function jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Jn(e,t))return;n.uniform3iv(this.addr,t),Kn(e,t)}}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Jn(e,t))return;n.uniform4iv(this.addr,t),Kn(e,t)}}function Kv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function $v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Jn(e,t))return;n.uniform2uiv(this.addr,t),Kn(e,t)}}function Qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Jn(e,t))return;n.uniform3uiv(this.addr,t),Kn(e,t)}}function t3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Jn(e,t))return;n.uniform4uiv(this.addr,t),Kn(e,t)}}function e3(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(U1.compareFunction=_p,s=U1):s=$1,e.setTexture2D(t||s,r)}function n3(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||tg,r)}function i3(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||eg,r)}function r3(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Q1,r)}function s3(n){switch(n){case 5126:return kv;case 35664:return Vv;case 35665:return Gv;case 35666:return Hv;case 35674:return Wv;case 35675:return Xv;case 35676:return qv;case 5124:case 35670:return Yv;case 35667:case 35671:return Zv;case 35668:case 35672:return jv;case 35669:case 35673:return Jv;case 5125:return Kv;case 36294:return $v;case 36295:return Qv;case 36296:return t3;case 35678:case 36198:case 36298:case 36306:case 35682:return e3;case 35679:case 36299:case 36307:return n3;case 35680:case 36300:case 36308:case 36293:return i3;case 36289:case 36303:case 36311:case 36292:return r3}}function o3(n,t){n.uniform1fv(this.addr,t)}function a3(n,t){let e=Cl(t,this.size,2);n.uniform2fv(this.addr,e)}function l3(n,t){let e=Cl(t,this.size,3);n.uniform3fv(this.addr,e)}function c3(n,t){let e=Cl(t,this.size,4);n.uniform4fv(this.addr,e)}function h3(n,t){let e=Cl(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function f3(n,t){let e=Cl(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function u3(n,t){let e=Cl(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function d3(n,t){n.uniform1iv(this.addr,t)}function p3(n,t){n.uniform2iv(this.addr,t)}function m3(n,t){n.uniform3iv(this.addr,t)}function g3(n,t){n.uniform4iv(this.addr,t)}function x3(n,t){n.uniform1uiv(this.addr,t)}function _3(n,t){n.uniform2uiv(this.addr,t)}function y3(n,t){n.uniform3uiv(this.addr,t)}function v3(n,t){n.uniform4uiv(this.addr,t)}function M3(n,t,e){let i=this.cache,r=t.length,s=Ru(e,r);Jn(i,s)||(n.uniform1iv(this.addr,s),Kn(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||$1,s[o])}function S3(n,t,e){let i=this.cache,r=t.length,s=Ru(e,r);Jn(i,s)||(n.uniform1iv(this.addr,s),Kn(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||tg,s[o])}function b3(n,t,e){let i=this.cache,r=t.length,s=Ru(e,r);Jn(i,s)||(n.uniform1iv(this.addr,s),Kn(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||eg,s[o])}function T3(n,t,e){let i=this.cache,r=t.length,s=Ru(e,r);Jn(i,s)||(n.uniform1iv(this.addr,s),Kn(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Q1,s[o])}function w3(n){switch(n){case 5126:return o3;case 35664:return a3;case 35665:return l3;case 35666:return c3;case 35674:return h3;case 35675:return f3;case 35676:return u3;case 5124:case 35670:return d3;case 35667:case 35671:return p3;case 35668:case 35672:return m3;case 35669:case 35673:return g3;case 5125:return x3;case 36294:return _3;case 36295:return y3;case 36296:return v3;case 35678:case 36198:case 36298:case 36306:case 35682:return M3;case 35679:case 36299:case 36307:return S3;case 35680:case 36300:case 36308:case 36293:return b3;case 36289:case 36303:case 36311:case 36292:return T3}}var Dp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=s3(e.type)}},Up=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w3(e.type)}},Np=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},Lp=/(\w+)(\])?(\[|\.)?/g;function k1(n,t){n.seq.push(t),n.map[t.id]=t}function E3(n,t,e){let i=n.name,r=i.length;for(Lp.lastIndex=0;;){let s=Lp.exec(i),o=Lp.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){k1(e,l===void 0?new Dp(a,n,t):new Up(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Np(a),k1(e,f)),e=f}}}var Al=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);E3(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function V1(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var A3=37297,C3=0;function R3(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var G1=new Te;function P3(n){Xe._getMatrix(G1,Xe.workingColorSpace,n);let t=`mat3( ${G1.elements.map(e=>e.toFixed(4))} )`;switch(Xe.getTransfer(n)){case xc:return[t,"LinearTransferOETF"];case tn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function H1(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+R3(n.getShaderSource(t),a)}else return s}function I3(n,t){let e=P3(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function L3(n,t){let e;switch(t){case t1:e="Linear";break;case e1:e="Reinhard";break;case n1:e="Cineon";break;case i1:e="ACESFilmic";break;case s1:e="AgX";break;case o1:e="Neutral";break;case r1:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Eu=new F;function D3(){Xe.getLuminanceCoefficients(Eu);let n=Eu.x.toFixed(4),t=Eu.y.toFixed(4),e=Eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jc).join(`
`)}function N3(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function F3(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Jc(n){return n!==""}function W1(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function X1(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var B3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fp(n){return n.replace(B3,z3)}var O3=new Map;function z3(n,t){let e=Ce[t];if(e===void 0){let i=O3.get(t);if(i!==void 0)e=Ce[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Fp(e)}var k3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function q1(n){return n.replace(k3,V3)}function V3(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Y1(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function G3(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===sp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Df?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ds&&(t="SHADOWMAP_TYPE_VSM"),t}function H3(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ta:case ea:t="ENVMAP_TYPE_CUBE";break;case Wc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function W3(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ea&&(t="ENVMAP_MODE_REFRACTION"),t}function X3(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case lp:t="ENVMAP_BLENDING_MULTIPLY";break;case $m:t="ENVMAP_BLENDING_MIX";break;case Qm:t="ENVMAP_BLENDING_ADD";break}return t}function q3(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Y3(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=G3(e),l=H3(e),h=W3(e),f=X3(e),d=q3(e),u=U3(e),g=N3(s),x=r.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Jc).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Jc).join(`
`),p.length>0&&(p+=`
`)):(m=[Y1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jc).join(`
`),p=[Y1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fs?"#define TONE_MAPPING":"",e.toneMapping!==Fs?Ce.tonemapping_pars_fragment:"",e.toneMapping!==Fs?L3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,I3("linearToOutputTexel",e.outputColorSpace),D3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jc).join(`
`)),o=Fp(o),o=W1(o,e),o=X1(o,e),a=Fp(a),a=W1(a,e),a=X1(a,e),o=q1(o),a=q1(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===yp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+o,_=y+p+a,A=V1(r,r.VERTEX_SHADER,v),E=V1(r,r.FRAGMENT_SHADER,_);r.attachShader(x,A),r.attachShader(x,E),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function w(L){if(n.debug.checkShaderErrors){let K=r.getProgramInfoLog(x)||"",st=r.getShaderInfoLog(A)||"",ot=r.getShaderInfoLog(E)||"",mt=K.trim(),$=st.trim(),ut=ot.trim(),j=!0,Ct=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,A,E);else{let W=H1(r,A,"vertex"),B=H1(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+mt+`
`+W+`
`+B)}else mt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",mt):($===""||ut==="")&&(Ct=!1);Ct&&(L.diagnostics={runnable:j,programLog:mt,vertexShader:{log:$,prefix:m},fragmentShader:{log:ut,prefix:p}})}r.deleteShader(A),r.deleteShader(E),I=new Al(r,x),S=F3(r,x)}let I;this.getUniforms=function(){return I===void 0&&w(this),I};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,A3)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C3++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=E,this}var Z3=0,Bp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Op(t),e.set(t,i)),i}},Op=class{constructor(t){this.id=Z3++,this.code=t,this.usedTimes=0}};function j3(n,t,e,i,r,s,o){let a=new sl,c=new Bp,l=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,u=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,L,K,st){let ot=K.fog,mt=st.geometry,$=S.isMeshStandardMaterial?K.environment:null,ut=(S.isMeshStandardMaterial?e:t).get(S.envMap||$),j=ut&&ut.mapping===Wc?ut.image.height:null,Ct=g[S.type];S.precision!==null&&(u=r.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let W=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,B=W!==void 0?W.length:0,O=0;mt.morphAttributes.position!==void 0&&(O=1),mt.morphAttributes.normal!==void 0&&(O=2),mt.morphAttributes.color!==void 0&&(O=3);let z,J,pt,X;if(Ct){let se=ps[Ct];z=se.vertexShader,J=se.fragmentShader}else z=S.vertexShader,J=S.fragmentShader,c.update(S),pt=c.getVertexShaderID(S),X=c.getFragmentShaderID(S);let tt=n.getRenderTarget(),At=n.state.buffers.depth.getReversed(),Tt=st.isInstancedMesh===!0,vt=st.isBatchedMesh===!0,Vt=!!S.map,Qt=!!S.matcap,U=!!ut,wt=!!S.aoMap,_t=!!S.lightMap,D=!!S.bumpMap,H=!!S.normalMap,k=!!S.displacementMap,nt=!!S.emissiveMap,ht=!!S.metalnessMap,Bt=!!S.roughnessMap,zt=S.anisotropy>0,R=S.clearcoat>0,M=S.dispersion>0,G=S.iridescence>0,V=S.sheen>0,at=S.transmission>0,ft=zt&&!!S.anisotropyMap,Dt=R&&!!S.clearcoatMap,Rt=R&&!!S.clearcoatNormalMap,Ot=R&&!!S.clearcoatRoughnessMap,Mt=G&&!!S.iridescenceMap,T=G&&!!S.iridescenceThicknessMap,q=V&&!!S.sheenColorMap,et=V&&!!S.sheenRoughnessMap,it=!!S.specularMap,rt=!!S.specularColorMap,Pt=!!S.specularIntensityMap,N=at&&!!S.transmissionMap,Y=at&&!!S.thicknessMap,St=!!S.gradientMap,Lt=!!S.alphaMap,Et=S.alphaTest>0,yt=!!S.alphaHash,bt=!!S.extensions,It=Fs;S.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(It=n.toneMapping);let Xt={shaderID:Ct,shaderType:S.type,shaderName:S.name,vertexShader:z,fragmentShader:J,defines:S.defines,customVertexShaderID:pt,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:vt,batchingColor:vt&&st._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&st.instanceColor!==null,instancingMorph:Tt&&st.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Wo,alphaToCoverage:!!S.alphaToCoverage,map:Vt,matcap:Qt,envMap:U,envMapMode:U&&ut.mapping,envMapCubeUVHeight:j,aoMap:wt,lightMap:_t,bumpMap:D,normalMap:H,displacementMap:d&&k,emissiveMap:nt,normalMapObjectSpace:H&&S.normalMapType===h1,normalMapTangentSpace:H&&S.normalMapType===xp,metalnessMap:ht,roughnessMap:Bt,anisotropy:zt,anisotropyMap:ft,clearcoat:R,clearcoatMap:Dt,clearcoatNormalMap:Rt,clearcoatRoughnessMap:Ot,dispersion:M,iridescence:G,iridescenceMap:Mt,iridescenceThicknessMap:T,sheen:V,sheenColorMap:q,sheenRoughnessMap:et,specularMap:it,specularColorMap:rt,specularIntensityMap:Pt,transmission:at,transmissionMap:N,thicknessMap:Y,gradientMap:St,opaque:S.transparent===!1&&S.blending===Go&&S.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Et,alphaHash:yt,combine:S.combine,mapUv:Vt&&x(S.map.channel),aoMapUv:wt&&x(S.aoMap.channel),lightMapUv:_t&&x(S.lightMap.channel),bumpMapUv:D&&x(S.bumpMap.channel),normalMapUv:H&&x(S.normalMap.channel),displacementMapUv:k&&x(S.displacementMap.channel),emissiveMapUv:nt&&x(S.emissiveMap.channel),metalnessMapUv:ht&&x(S.metalnessMap.channel),roughnessMapUv:Bt&&x(S.roughnessMap.channel),anisotropyMapUv:ft&&x(S.anisotropyMap.channel),clearcoatMapUv:Dt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Rt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:T&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:q&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:et&&x(S.sheenRoughnessMap.channel),specularMapUv:it&&x(S.specularMap.channel),specularColorMapUv:rt&&x(S.specularColorMap.channel),specularIntensityMapUv:Pt&&x(S.specularIntensityMap.channel),transmissionMapUv:N&&x(S.transmissionMap.channel),thicknessMapUv:Y&&x(S.thicknessMap.channel),alphaMapUv:Lt&&x(S.alphaMap.channel),vertexTangents:!!mt.attributes.tangent&&(H||zt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!mt.attributes.uv&&(Vt||Lt),fog:!!ot,useFog:S.fog===!0,fogExp2:!!ot&&ot.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:At,skinning:st.isSkinnedMesh===!0,morphTargets:mt.morphAttributes.position!==void 0,morphNormals:mt.morphAttributes.normal!==void 0,morphColors:mt.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:O,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:It,decodeVideoTexture:Vt&&S.map.isVideoTexture===!0&&Xe.getTransfer(S.map.colorSpace)===tn,decodeVideoTextureEmissive:nt&&S.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(S.emissiveMap.colorSpace)===tn,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===jn,flipSided:S.side===Zn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:bt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&S.extensions.multiDraw===!0||vt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)b.push(L),b.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(y(b,S),v(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function v(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let b=g[S.type],L;if(b){let K=ps[b];L=M1.clone(K.uniforms)}else L=S.uniforms;return L}function A(S,b){let L;for(let K=0,st=h.length;K<st;K++){let ot=h[K];if(ot.cacheKey===b){L=ot,++L.usedTimes;break}}return L===void 0&&(L=new Y3(n,b,S,s),h.push(L)),L}function E(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function w(S){c.remove(S)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:E,releaseShaderCache:w,programs:h,dispose:I}}function J3(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function K3(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Z1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function j1(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(f,d,u,g,x,m){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function a(f,d,u,g,x,m){let p=o(f,d,u,g,x,m);u.transmission>0?i.push(p):u.transparent===!0?r.push(p):e.push(p)}function c(f,d,u,g,x,m){let p=o(f,d,u,g,x,m);u.transmission>0?i.unshift(p):u.transparent===!0?r.unshift(p):e.unshift(p)}function l(f,d){e.length>1&&e.sort(f||K3),i.length>1&&i.sort(d||Z1),r.length>1&&r.sort(d||Z1)}function h(){for(let f=t,d=n.length;f<d;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function $3(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new j1,n.set(i,[o])):r>=s.length?(o=new j1,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Q3(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new me};break;case"SpotLight":e={position:new F,direction:new F,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function tM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var eM=0;function nM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function iM(n){let t=new Q3,e=tM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);let r=new F,s=new Ie,o=new Ie;function a(l){let h=0,f=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,A=0,E=0,w=0;l.sort(nM);for(let S=0,b=l.length;S<b;S++){let L=l[S],K=L.color,st=L.intensity,ot=L.distance,mt=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=K.r*st,f+=K.g*st,d+=K.b*st;else if(L.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(L.sh.coefficients[$],st);w++}else if(L.isDirectionalLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ut=L.shadow,j=e.get(L);j.shadowIntensity=ut.intensity,j.shadowBias=ut.bias,j.shadowNormalBias=ut.normalBias,j.shadowRadius=ut.radius,j.shadowMapSize=ut.mapSize,i.directionalShadow[u]=j,i.directionalShadowMap[u]=mt,i.directionalShadowMatrix[u]=L.shadow.matrix,y++}i.directional[u]=$,u++}else if(L.isSpotLight){let $=t.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(K).multiplyScalar(st),$.distance=ot,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,i.spot[x]=$;let ut=L.shadow;if(L.map&&(i.spotLightMap[A]=L.map,A++,ut.updateMatrices(L),L.castShadow&&E++),i.spotLightMatrix[x]=ut.matrix,L.castShadow){let j=e.get(L);j.shadowIntensity=ut.intensity,j.shadowBias=ut.bias,j.shadowNormalBias=ut.normalBias,j.shadowRadius=ut.radius,j.shadowMapSize=ut.mapSize,i.spotShadow[x]=j,i.spotShadowMap[x]=mt,_++}x++}else if(L.isRectAreaLight){let $=t.get(L);$.color.copy(K).multiplyScalar(st),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=$,m++}else if(L.isPointLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let ut=L.shadow,j=e.get(L);j.shadowIntensity=ut.intensity,j.shadowBias=ut.bias,j.shadowNormalBias=ut.normalBias,j.shadowRadius=ut.radius,j.shadowMapSize=ut.mapSize,j.shadowCameraNear=ut.camera.near,j.shadowCameraFar=ut.camera.far,i.pointShadow[g]=j,i.pointShadowMap[g]=mt,i.pointShadowMatrix[g]=L.shadow.matrix,v++}i.point[g]=$,g++}else if(L.isHemisphereLight){let $=t.get(L);$.skyColor.copy(L.color).multiplyScalar(st),$.groundColor.copy(L.groundColor).multiplyScalar(st),i.hemi[p]=$,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Yt.LTC_FLOAT_1,i.rectAreaLTC2=Yt.LTC_FLOAT_2):(i.rectAreaLTC1=Yt.LTC_HALF_1,i.rectAreaLTC2=Yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let I=i.hash;(I.directionalLength!==u||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==v||I.numSpotShadows!==_||I.numSpotMaps!==A||I.numLightProbes!==w)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+A-E,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=w,I.directionalLength=u,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=v,I.numSpotShadows=_,I.numSpotMaps=A,I.numLightProbes=w,i.version=eM++)}function c(l,h){let f=0,d=0,u=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let v=l[p];if(v.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(v.isSpotLight){let _=i.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(v.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function J1(n){let t=new iM(n),e=[],i=[];function r(h){l.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function rM(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new J1(n),t.set(r,[a])):s>=o.length?(a=new J1(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var sM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oM=`uniform sampler2D shadow_pass;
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
}`;function aM(n,t,e){let i=new cl,r=new Ft,s=new Ft,o=new Qe,a=new vf({depthPacking:c1}),c=new Mf,l={},h=e.maxTextureSize,f={[Wr]:Zn,[Zn]:Wr,[jn]:jn},d=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:sM,fragmentShader:oM}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new Oe;g.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new yn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sp;let p=this.type;this.render=function(E,w,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=n.getRenderTarget(),b=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),K=n.state;K.setBlending(Ns),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let st=p!==ds&&this.type===ds,ot=p===ds&&this.type!==ds;for(let mt=0,$=E.length;mt<$;mt++){let ut=E[mt],j=ut.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);let Ct=j.getFrameExtents();if(r.multiply(Ct),s.copy(j.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Ct.x),r.x=s.x*Ct.x,j.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Ct.y),r.y=s.y*Ct.y,j.mapSize.y=s.y)),j.map===null||st===!0||ot===!0){let B=this.type!==ds?{minFilter:zi,magFilter:zi}:{};j.map!==null&&j.map.dispose(),j.map=new br(r.x,r.y,B),j.map.texture.name=ut.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let W=j.getViewportCount();for(let B=0;B<W;B++){let O=j.getViewport(B);o.set(s.x*O.x,s.y*O.y,s.x*O.z,s.y*O.w),K.viewport(o),j.updateMatrices(ut,B),i=j.getFrustum(),_(w,I,j.camera,ut,this.type)}j.isPointLightShadow!==!0&&this.type===ds&&y(j,I),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,b,L)};function y(E,w){let I=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new br(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(w,null,I,d,x,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(w,null,I,u,x,null)}function v(E,w,I,S){let b=null,L=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)b=L;else if(b=I.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let K=b.uuid,st=w.uuid,ot=l[K];ot===void 0&&(ot={},l[K]=ot);let mt=ot[st];mt===void 0&&(mt=b.clone(),ot[st]=mt,w.addEventListener("dispose",A)),b=mt}if(b.visible=w.visible,b.wireframe=w.wireframe,S===ds?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:f[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let K=n.properties.get(b);K.light=I}return b}function _(E,w,I,S,b){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===ds)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let st=t.update(E),ot=E.material;if(Array.isArray(ot)){let mt=st.groups;for(let $=0,ut=mt.length;$<ut;$++){let j=mt[$],Ct=ot[j.materialIndex];if(Ct&&Ct.visible){let W=v(E,Ct,S,b);E.onBeforeShadow(n,E,w,I,st,W,j),n.renderBufferDirect(I,null,st,W,E,j),E.onAfterShadow(n,E,w,I,st,W,j)}}}else if(ot.visible){let mt=v(E,ot,S,b);E.onBeforeShadow(n,E,w,I,st,mt,null),n.renderBufferDirect(I,null,st,mt,E,null),E.onAfterShadow(n,E,w,I,st,mt,null)}}let K=E.children;for(let st=0,ot=K.length;st<ot;st++)_(K[st],w,I,S,b)}function A(E){E.target.removeEventListener("dispose",A);for(let I in l){let S=l[I],b=E.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var lM={[Uf]:Nf,[Ff]:zf,[Bf]:kf,[Ho]:Of,[Nf]:Uf,[zf]:Ff,[kf]:Bf,[Of]:Ho};function cM(n,t){function e(){let N=!1,Y=new Qe,St=null,Lt=new Qe(0,0,0,0);return{setMask:function(Et){St!==Et&&!N&&(n.colorMask(Et,Et,Et,Et),St=Et)},setLocked:function(Et){N=Et},setClear:function(Et,yt,bt,It,Xt){Xt===!0&&(Et*=It,yt*=It,bt*=It),Y.set(Et,yt,bt,It),Lt.equals(Y)===!1&&(n.clearColor(Et,yt,bt,It),Lt.copy(Y))},reset:function(){N=!1,St=null,Lt.set(-1,0,0,0)}}}function i(){let N=!1,Y=!1,St=null,Lt=null,Et=null;return{setReversed:function(yt){if(Y!==yt){let bt=t.get("EXT_clip_control");yt?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),Y=yt;let It=Et;Et=null,this.setClear(It)}},getReversed:function(){return Y},setTest:function(yt){yt?tt(n.DEPTH_TEST):At(n.DEPTH_TEST)},setMask:function(yt){St!==yt&&!N&&(n.depthMask(yt),St=yt)},setFunc:function(yt){if(Y&&(yt=lM[yt]),Lt!==yt){switch(yt){case Uf:n.depthFunc(n.NEVER);break;case Nf:n.depthFunc(n.ALWAYS);break;case Ff:n.depthFunc(n.LESS);break;case Ho:n.depthFunc(n.LEQUAL);break;case Bf:n.depthFunc(n.EQUAL);break;case Of:n.depthFunc(n.GEQUAL);break;case zf:n.depthFunc(n.GREATER);break;case kf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Lt=yt}},setLocked:function(yt){N=yt},setClear:function(yt){Et!==yt&&(Y&&(yt=1-yt),n.clearDepth(yt),Et=yt)},reset:function(){N=!1,St=null,Lt=null,Et=null,Y=!1}}}function r(){let N=!1,Y=null,St=null,Lt=null,Et=null,yt=null,bt=null,It=null,Xt=null;return{setTest:function(se){N||(se?tt(n.STENCIL_TEST):At(n.STENCIL_TEST))},setMask:function(se){Y!==se&&!N&&(n.stencilMask(se),Y=se)},setFunc:function(se,be,Je){(St!==se||Lt!==be||Et!==Je)&&(n.stencilFunc(se,be,Je),St=se,Lt=be,Et=Je)},setOp:function(se,be,Je){(yt!==se||bt!==be||It!==Je)&&(n.stencilOp(se,be,Je),yt=se,bt=be,It=Je)},setLocked:function(se){N=se},setClear:function(se){Xt!==se&&(n.clearStencil(se),Xt=se)},reset:function(){N=!1,Y=null,St=null,Lt=null,Et=null,yt=null,bt=null,It=null,Xt=null}}}let s=new e,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,A=null,E=null,w=new me(0,0,0),I=0,S=!1,b=null,L=null,K=null,st=null,ot=null,mt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ut=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(j)[1]),$=ut>=1):j.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),$=ut>=2);let Ct=null,W={},B=n.getParameter(n.SCISSOR_BOX),O=n.getParameter(n.VIEWPORT),z=new Qe().fromArray(B),J=new Qe().fromArray(O);function pt(N,Y,St,Lt){let Et=new Uint8Array(4),yt=n.createTexture();n.bindTexture(N,yt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let bt=0;bt<St;bt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,Lt,0,n.RGBA,n.UNSIGNED_BYTE,Et):n.texImage2D(Y+bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Et);return yt}let X={};X[n.TEXTURE_2D]=pt(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=pt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=pt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=pt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(Ho),D(!1),H(rp),tt(n.CULL_FACE),wt(Ns);function tt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function At(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Tt(N,Y){return f[N]!==Y?(n.bindFramebuffer(N,Y),f[N]=Y,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Y),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Y),!0):!1}function vt(N,Y){let St=u,Lt=!1;if(N){St=d.get(Y),St===void 0&&(St=[],d.set(Y,St));let Et=N.textures;if(St.length!==Et.length||St[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,bt=Et.length;yt<bt;yt++)St[yt]=n.COLOR_ATTACHMENT0+yt;St.length=Et.length,Lt=!0}}else St[0]!==n.BACK&&(St[0]=n.BACK,Lt=!0);Lt&&n.drawBuffers(St)}function Vt(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let Qt={[io]:n.FUNC_ADD,[Nm]:n.FUNC_SUBTRACT,[Fm]:n.FUNC_REVERSE_SUBTRACT};Qt[Bm]=n.MIN,Qt[Om]=n.MAX;let U={[zm]:n.ZERO,[km]:n.ONE,[Vm]:n.SRC_COLOR,[ef]:n.SRC_ALPHA,[Ym]:n.SRC_ALPHA_SATURATE,[Xm]:n.DST_COLOR,[Hm]:n.DST_ALPHA,[Gm]:n.ONE_MINUS_SRC_COLOR,[nf]:n.ONE_MINUS_SRC_ALPHA,[qm]:n.ONE_MINUS_DST_COLOR,[Wm]:n.ONE_MINUS_DST_ALPHA,[Zm]:n.CONSTANT_COLOR,[jm]:n.ONE_MINUS_CONSTANT_COLOR,[Jm]:n.CONSTANT_ALPHA,[Km]:n.ONE_MINUS_CONSTANT_ALPHA};function wt(N,Y,St,Lt,Et,yt,bt,It,Xt,se){if(N===Ns){x===!0&&(At(n.BLEND),x=!1);return}if(x===!1&&(tt(n.BLEND),x=!0),N!==Um){if(N!==m||se!==S){if((p!==io||_!==io)&&(n.blendEquation(n.FUNC_ADD),p=io,_=io),se)switch(N){case Go:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vi:n.blendFunc(n.ONE,n.ONE);break;case op:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ap:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Go:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case op:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ap:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,v=null,A=null,E=null,w.set(0,0,0),I=0,m=N,S=se}return}Et=Et||Y,yt=yt||St,bt=bt||Lt,(Y!==p||Et!==_)&&(n.blendEquationSeparate(Qt[Y],Qt[Et]),p=Y,_=Et),(St!==y||Lt!==v||yt!==A||bt!==E)&&(n.blendFuncSeparate(U[St],U[Lt],U[yt],U[bt]),y=St,v=Lt,A=yt,E=bt),(It.equals(w)===!1||Xt!==I)&&(n.blendColor(It.r,It.g,It.b,Xt),w.copy(It),I=Xt),m=N,S=!1}function _t(N,Y){N.side===jn?At(n.CULL_FACE):tt(n.CULL_FACE);let St=N.side===Zn;Y&&(St=!St),D(St),N.blending===Go&&N.transparent===!1?wt(Ns):wt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let Lt=N.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),nt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):At(n.SAMPLE_ALPHA_TO_COVERAGE)}function D(N){b!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),b=N)}function H(N){N!==Lm?(tt(n.CULL_FACE),N!==L&&(N===rp?n.cullFace(n.BACK):N===Dm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):At(n.CULL_FACE),L=N}function k(N){N!==K&&($&&n.lineWidth(N),K=N)}function nt(N,Y,St){N?(tt(n.POLYGON_OFFSET_FILL),(st!==Y||ot!==St)&&(n.polygonOffset(Y,St),st=Y,ot=St)):At(n.POLYGON_OFFSET_FILL)}function ht(N){N?tt(n.SCISSOR_TEST):At(n.SCISSOR_TEST)}function Bt(N){N===void 0&&(N=n.TEXTURE0+mt-1),Ct!==N&&(n.activeTexture(N),Ct=N)}function zt(N,Y,St){St===void 0&&(Ct===null?St=n.TEXTURE0+mt-1:St=Ct);let Lt=W[St];Lt===void 0&&(Lt={type:void 0,texture:void 0},W[St]=Lt),(Lt.type!==N||Lt.texture!==Y)&&(Ct!==St&&(n.activeTexture(St),Ct=St),n.bindTexture(N,Y||X[N]),Lt.type=N,Lt.texture=Y)}function R(){let N=W[Ct];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ot(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function T(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(N){z.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),z.copy(N))}function et(N){J.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),J.copy(N))}function it(N,Y){let St=l.get(Y);St===void 0&&(St=new WeakMap,l.set(Y,St));let Lt=St.get(N);Lt===void 0&&(Lt=n.getUniformBlockIndex(Y,N.name),St.set(N,Lt))}function rt(N,Y){let Lt=l.get(Y).get(N);c.get(Y)!==Lt&&(n.uniformBlockBinding(Y,Lt,N.__bindingPointIndex),c.set(Y,Lt))}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Ct=null,W={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,A=null,E=null,w=new me(0,0,0),I=0,S=!1,b=null,L=null,K=null,st=null,ot=null,z.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:tt,disable:At,bindFramebuffer:Tt,drawBuffers:vt,useProgram:Vt,setBlending:wt,setMaterial:_t,setFlipSided:D,setCullFace:H,setLineWidth:k,setPolygonOffset:nt,setScissorTest:ht,activeTexture:Bt,bindTexture:zt,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:G,texImage2D:Mt,texImage3D:T,updateUBOMapping:it,uniformBlockBinding:rt,texStorage2D:Rt,texStorage3D:Ot,texSubImage2D:V,texSubImage3D:at,compressedTexSubImage2D:ft,compressedTexSubImage3D:Dt,scissor:q,viewport:et,reset:Pt}}function hM(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return u?new OffscreenCanvas(R,M):nl("canvas")}function x(R,M,G){let V=1,at=zt(R);if((at.width>G||at.height>G)&&(V=G/Math.max(at.width,at.height)),V<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ft=Math.floor(V*at.width),Dt=Math.floor(V*at.height);f===void 0&&(f=g(ft,Dt));let Rt=M?g(ft,Dt):f;return Rt.width=ft,Rt.height=Dt,Rt.getContext("2d").drawImage(R,0,0,ft,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+ft+"x"+Dt+")."),Rt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(R,M,G,V,at=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ft=M;if(M===n.RED&&(G===n.FLOAT&&(ft=n.R32F),G===n.HALF_FLOAT&&(ft=n.R16F),G===n.UNSIGNED_BYTE&&(ft=n.R8)),M===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(ft=n.R8UI),G===n.UNSIGNED_SHORT&&(ft=n.R16UI),G===n.UNSIGNED_INT&&(ft=n.R32UI),G===n.BYTE&&(ft=n.R8I),G===n.SHORT&&(ft=n.R16I),G===n.INT&&(ft=n.R32I)),M===n.RG&&(G===n.FLOAT&&(ft=n.RG32F),G===n.HALF_FLOAT&&(ft=n.RG16F),G===n.UNSIGNED_BYTE&&(ft=n.RG8)),M===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(ft=n.RG8UI),G===n.UNSIGNED_SHORT&&(ft=n.RG16UI),G===n.UNSIGNED_INT&&(ft=n.RG32UI),G===n.BYTE&&(ft=n.RG8I),G===n.SHORT&&(ft=n.RG16I),G===n.INT&&(ft=n.RG32I)),M===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(ft=n.RGB8UI),G===n.UNSIGNED_SHORT&&(ft=n.RGB16UI),G===n.UNSIGNED_INT&&(ft=n.RGB32UI),G===n.BYTE&&(ft=n.RGB8I),G===n.SHORT&&(ft=n.RGB16I),G===n.INT&&(ft=n.RGB32I)),M===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(ft=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(ft=n.RGBA16UI),G===n.UNSIGNED_INT&&(ft=n.RGBA32UI),G===n.BYTE&&(ft=n.RGBA8I),G===n.SHORT&&(ft=n.RGBA16I),G===n.INT&&(ft=n.RGBA32I)),M===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(ft=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(ft=n.R11F_G11F_B10F)),M===n.RGBA){let Dt=at?xc:Xe.getTransfer(V);G===n.FLOAT&&(ft=n.RGBA32F),G===n.HALF_FLOAT&&(ft=n.RGBA16F),G===n.UNSIGNED_BYTE&&(ft=Dt===tn?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(ft=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(ft=n.RGB5_A1)}return(ft===n.R16F||ft===n.R32F||ft===n.RG16F||ft===n.RG32F||ft===n.RGBA16F||ft===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function _(R,M){let G;return R?M===null||M===fo||M===Sl?G=n.DEPTH24_STENCIL8:M===Zr?G=n.DEPTH32F_STENCIL8:M===Ml&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===fo||M===Sl?G=n.DEPTH_COMPONENT24:M===Zr?G=n.DEPTH_COMPONENT32F:M===Ml&&(G=n.DEPTH_COMPONENT16),G}function A(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==zi&&R.minFilter!==Xr?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function E(R){let M=R.target;M.removeEventListener("dispose",E),I(M),M.isVideoTexture&&h.delete(M)}function w(R){let M=R.target;M.removeEventListener("dispose",w),b(M)}function I(R){let M=i.get(R);if(M.__webglInit===void 0)return;let G=R.source,V=d.get(G);if(V){let at=V[M.__cacheKey];at.usedTimes--,at.usedTimes===0&&S(R),Object.keys(V).length===0&&d.delete(G)}i.remove(R)}function S(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let G=R.source,V=d.get(G);delete V[M.__cacheKey],o.memory.textures--}function b(R){let M=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(M.__webglFramebuffer[V]))for(let at=0;at<M.__webglFramebuffer[V].length;at++)n.deleteFramebuffer(M.__webglFramebuffer[V][at]);else n.deleteFramebuffer(M.__webglFramebuffer[V]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[V])}else{if(Array.isArray(M.__webglFramebuffer))for(let V=0;V<M.__webglFramebuffer.length;V++)n.deleteFramebuffer(M.__webglFramebuffer[V]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let V=0;V<M.__webglColorRenderbuffer.length;V++)M.__webglColorRenderbuffer[V]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[V]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let G=R.textures;for(let V=0,at=G.length;V<at;V++){let ft=i.get(G[V]);ft.__webglTexture&&(n.deleteTexture(ft.__webglTexture),o.memory.textures--),i.remove(G[V])}i.remove(R)}let L=0;function K(){L=0}function st(){let R=L;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),L+=1,R}function ot(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function mt(R,M){let G=i.get(R);if(R.isVideoTexture&&ht(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let V=R.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,R,M);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+M)}function $(R,M){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){X(G,R,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+M)}function ut(R,M){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){X(G,R,M);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+M)}function j(R,M){let G=i.get(R);if(R.version>0&&G.__version!==R.version){tt(G,R,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+M)}let Ct={[Sr]:n.REPEAT,[no]:n.CLAMP_TO_EDGE,[rf]:n.MIRRORED_REPEAT},W={[zi]:n.NEAREST,[a1]:n.NEAREST_MIPMAP_NEAREST,[Xc]:n.NEAREST_MIPMAP_LINEAR,[Xr]:n.LINEAR,[Gf]:n.LINEAR_MIPMAP_NEAREST,[ho]:n.LINEAR_MIPMAP_LINEAR},B={[f1]:n.NEVER,[x1]:n.ALWAYS,[u1]:n.LESS,[_p]:n.LEQUAL,[d1]:n.EQUAL,[g1]:n.GEQUAL,[p1]:n.GREATER,[m1]:n.NOTEQUAL};function O(R,M){if(M.type===Zr&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Xr||M.magFilter===Gf||M.magFilter===Xc||M.magFilter===ho||M.minFilter===Xr||M.minFilter===Gf||M.minFilter===Xc||M.minFilter===ho)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Ct[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ct[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ct[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,W[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,W[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,B[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===zi||M.minFilter!==Xc&&M.minFilter!==ho||M.type===Zr&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function z(R,M){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",E));let V=M.source,at=d.get(V);at===void 0&&(at={},d.set(V,at));let ft=ot(M);if(ft!==R.__cacheKey){at[ft]===void 0&&(at[ft]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),at[ft].usedTimes++;let Dt=at[R.__cacheKey];Dt!==void 0&&(at[R.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(M)),R.__cacheKey=ft,R.__webglTexture=at[ft].texture}return G}function J(R,M,G){return Math.floor(Math.floor(R/G)/M)}function pt(R,M,G,V){let ft=R.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,G,V,M.data);else{ft.sort((T,q)=>T.start-q.start);let Dt=0;for(let T=1;T<ft.length;T++){let q=ft[Dt],et=ft[T],it=q.start+q.count,rt=J(et.start,M.width,4),Pt=J(q.start,M.width,4);et.start<=it+1&&rt===Pt&&J(et.start+et.count-1,M.width,4)===rt?q.count=Math.max(q.count,et.start+et.count-q.start):(++Dt,ft[Dt]=et)}ft.length=Dt+1;let Rt=n.getParameter(n.UNPACK_ROW_LENGTH),Ot=n.getParameter(n.UNPACK_SKIP_PIXELS),Mt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let T=0,q=ft.length;T<q;T++){let et=ft[T],it=Math.floor(et.start/4),rt=Math.ceil(et.count/4),Pt=it%M.width,N=Math.floor(it/M.width),Y=rt,St=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pt),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,Pt,N,Y,St,G,V,M.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Rt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ot),n.pixelStorei(n.UNPACK_SKIP_ROWS,Mt)}}function X(R,M,G){let V=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(V=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(V=n.TEXTURE_3D);let at=z(R,M),ft=M.source;e.bindTexture(V,R.__webglTexture,n.TEXTURE0+G);let Dt=i.get(ft);if(ft.version!==Dt.__version||at===!0){e.activeTexture(n.TEXTURE0+G);let Rt=Xe.getPrimaries(Xe.workingColorSpace),Ot=M.colorSpace===jr?null:Xe.getPrimaries(M.colorSpace),Mt=M.colorSpace===jr||Rt===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let T=x(M.image,!1,r.maxTextureSize);T=Bt(M,T);let q=s.convert(M.format,M.colorSpace),et=s.convert(M.type),it=v(M.internalFormat,q,et,M.colorSpace,M.isVideoTexture);O(V,M);let rt,Pt=M.mipmaps,N=M.isVideoTexture!==!0,Y=Dt.__version===void 0||at===!0,St=ft.dataReady,Lt=A(M,T);if(M.isDepthTexture)it=_(M.format===bl,M.type),Y&&(N?e.texStorage2D(n.TEXTURE_2D,1,it,T.width,T.height):e.texImage2D(n.TEXTURE_2D,0,it,T.width,T.height,0,q,et,null));else if(M.isDataTexture)if(Pt.length>0){N&&Y&&e.texStorage2D(n.TEXTURE_2D,Lt,it,Pt[0].width,Pt[0].height);for(let Et=0,yt=Pt.length;Et<yt;Et++)rt=Pt[Et],N?St&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,rt.width,rt.height,q,et,rt.data):e.texImage2D(n.TEXTURE_2D,Et,it,rt.width,rt.height,0,q,et,rt.data);M.generateMipmaps=!1}else N?(Y&&e.texStorage2D(n.TEXTURE_2D,Lt,it,T.width,T.height),St&&pt(M,T,q,et)):e.texImage2D(n.TEXTURE_2D,0,it,T.width,T.height,0,q,et,T.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){N&&Y&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,it,Pt[0].width,Pt[0].height,T.depth);for(let Et=0,yt=Pt.length;Et<yt;Et++)if(rt=Pt[Et],M.format!==Er)if(q!==null)if(N){if(St)if(M.layerUpdates.size>0){let bt=Ep(rt.width,rt.height,M.format,M.type);for(let It of M.layerUpdates){let Xt=rt.data.subarray(It*bt/rt.data.BYTES_PER_ELEMENT,(It+1)*bt/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,It,rt.width,rt.height,1,q,Xt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,0,rt.width,rt.height,T.depth,q,rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Et,it,rt.width,rt.height,T.depth,0,rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?St&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,0,rt.width,rt.height,T.depth,q,et,rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Et,it,rt.width,rt.height,T.depth,0,q,et,rt.data)}else{N&&Y&&e.texStorage2D(n.TEXTURE_2D,Lt,it,Pt[0].width,Pt[0].height);for(let Et=0,yt=Pt.length;Et<yt;Et++)rt=Pt[Et],M.format!==Er?q!==null?N?St&&e.compressedTexSubImage2D(n.TEXTURE_2D,Et,0,0,rt.width,rt.height,q,rt.data):e.compressedTexImage2D(n.TEXTURE_2D,Et,it,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?St&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,rt.width,rt.height,q,et,rt.data):e.texImage2D(n.TEXTURE_2D,Et,it,rt.width,rt.height,0,q,et,rt.data)}else if(M.isDataArrayTexture)if(N){if(Y&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,it,T.width,T.height,T.depth),St)if(M.layerUpdates.size>0){let Et=Ep(T.width,T.height,M.format,M.type);for(let yt of M.layerUpdates){let bt=T.data.subarray(yt*Et/T.data.BYTES_PER_ELEMENT,(yt+1)*Et/T.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,yt,T.width,T.height,1,q,et,bt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,T.width,T.height,T.depth,q,et,T.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,it,T.width,T.height,T.depth,0,q,et,T.data);else if(M.isData3DTexture)N?(Y&&e.texStorage3D(n.TEXTURE_3D,Lt,it,T.width,T.height,T.depth),St&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,T.width,T.height,T.depth,q,et,T.data)):e.texImage3D(n.TEXTURE_3D,0,it,T.width,T.height,T.depth,0,q,et,T.data);else if(M.isFramebufferTexture){if(Y)if(N)e.texStorage2D(n.TEXTURE_2D,Lt,it,T.width,T.height);else{let Et=T.width,yt=T.height;for(let bt=0;bt<Lt;bt++)e.texImage2D(n.TEXTURE_2D,bt,it,Et,yt,0,q,et,null),Et>>=1,yt>>=1}}else if(Pt.length>0){if(N&&Y){let Et=zt(Pt[0]);e.texStorage2D(n.TEXTURE_2D,Lt,it,Et.width,Et.height)}for(let Et=0,yt=Pt.length;Et<yt;Et++)rt=Pt[Et],N?St&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,q,et,rt):e.texImage2D(n.TEXTURE_2D,Et,it,q,et,rt);M.generateMipmaps=!1}else if(N){if(Y){let Et=zt(T);e.texStorage2D(n.TEXTURE_2D,Lt,it,Et.width,Et.height)}St&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,q,et,T)}else e.texImage2D(n.TEXTURE_2D,0,it,q,et,T);m(M)&&p(V),Dt.__version=ft.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function tt(R,M,G){if(M.image.length!==6)return;let V=z(R,M),at=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);let ft=i.get(at);if(at.version!==ft.__version||V===!0){e.activeTexture(n.TEXTURE0+G);let Dt=Xe.getPrimaries(Xe.workingColorSpace),Rt=M.colorSpace===jr?null:Xe.getPrimaries(M.colorSpace),Ot=M.colorSpace===jr||Dt===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let Mt=M.isCompressedTexture||M.image[0].isCompressedTexture,T=M.image[0]&&M.image[0].isDataTexture,q=[];for(let yt=0;yt<6;yt++)!Mt&&!T?q[yt]=x(M.image[yt],!0,r.maxCubemapSize):q[yt]=T?M.image[yt].image:M.image[yt],q[yt]=Bt(M,q[yt]);let et=q[0],it=s.convert(M.format,M.colorSpace),rt=s.convert(M.type),Pt=v(M.internalFormat,it,rt,M.colorSpace),N=M.isVideoTexture!==!0,Y=ft.__version===void 0||V===!0,St=at.dataReady,Lt=A(M,et);O(n.TEXTURE_CUBE_MAP,M);let Et;if(Mt){N&&Y&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,Pt,et.width,et.height);for(let yt=0;yt<6;yt++){Et=q[yt].mipmaps;for(let bt=0;bt<Et.length;bt++){let It=Et[bt];M.format!==Er?it!==null?N?St&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,bt,0,0,It.width,It.height,it,It.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,bt,Pt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,bt,0,0,It.width,It.height,it,rt,It.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,bt,Pt,It.width,It.height,0,it,rt,It.data)}}}else{if(Et=M.mipmaps,N&&Y){Et.length>0&&Lt++;let yt=zt(q[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,Pt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(T){N?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,q[yt].width,q[yt].height,it,rt,q[yt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Pt,q[yt].width,q[yt].height,0,it,rt,q[yt].data);for(let bt=0;bt<Et.length;bt++){let Xt=Et[bt].image[yt].image;N?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,bt+1,0,0,Xt.width,Xt.height,it,rt,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,bt+1,Pt,Xt.width,Xt.height,0,it,rt,Xt.data)}}else{N?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,it,rt,q[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Pt,it,rt,q[yt]);for(let bt=0;bt<Et.length;bt++){let It=Et[bt];N?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,bt+1,0,0,it,rt,It.image[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,bt+1,Pt,it,rt,It.image[yt])}}}m(M)&&p(n.TEXTURE_CUBE_MAP),ft.__version=at.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function At(R,M,G,V,at,ft){let Dt=s.convert(G.format,G.colorSpace),Rt=s.convert(G.type),Ot=v(G.internalFormat,Dt,Rt,G.colorSpace),Mt=i.get(M),T=i.get(G);if(T.__renderTarget=M,!Mt.__hasExternalTextures){let q=Math.max(1,M.width>>ft),et=Math.max(1,M.height>>ft);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,ft,Ot,q,et,M.depth,0,Dt,Rt,null):e.texImage2D(at,ft,Ot,q,et,0,Dt,Rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),nt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,at,T.__webglTexture,0,k(M)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,V,at,T.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(R,M,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let V=M.depthTexture,at=V&&V.isDepthTexture?V.type:null,ft=_(M.stencilBuffer,at),Dt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=k(M);nt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt,ft,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,ft,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ft,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,R)}else{let V=M.textures;for(let at=0;at<V.length;at++){let ft=V[at],Dt=s.convert(ft.format,ft.colorSpace),Rt=s.convert(ft.type),Ot=v(ft.internalFormat,Dt,Rt,ft.colorSpace),Mt=k(M);G&&nt(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,Ot,M.width,M.height):nt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,Ot,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Ot,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function vt(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=i.get(M.depthTexture);V.__renderTarget=M,(!V.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),mt(M.depthTexture,0);let at=V.__webglTexture,ft=k(M);if(M.depthTexture.format===tl)nt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,ft):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(M.depthTexture.format===bl)nt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,ft):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Vt(R){let M=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let V=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),V){let at=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,V.removeEventListener("dispose",at)};V.addEventListener("dispose",at),M.__depthDisposeCallback=at}M.__boundDepthTexture=V}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let V=R.texture.mipmaps;V&&V.length>0?vt(M.__webglFramebuffer[0],R):vt(M.__webglFramebuffer,R)}else if(G){M.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[V]),M.__webglDepthbuffer[V]===void 0)M.__webglDepthbuffer[V]=n.createRenderbuffer(),Tt(M.__webglDepthbuffer[V],R,!1);else{let at=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=M.__webglDepthbuffer[V];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,ft)}}else{let V=R.texture.mipmaps;if(V&&V.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Tt(M.__webglDepthbuffer,R,!1);else{let at=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,ft)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(R,M,G){let V=i.get(R);M!==void 0&&At(V.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Vt(R)}function U(R){let M=R.texture,G=i.get(R),V=i.get(M);R.addEventListener("dispose",w);let at=R.textures,ft=R.isWebGLCubeRenderTarget===!0,Dt=at.length>1;if(Dt||(V.__webglTexture===void 0&&(V.__webglTexture=n.createTexture()),V.__version=M.version,o.memory.textures++),ft){G.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[Rt]=[];for(let Ot=0;Ot<M.mipmaps.length;Ot++)G.__webglFramebuffer[Rt][Ot]=n.createFramebuffer()}else G.__webglFramebuffer[Rt]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let Rt=0;Rt<M.mipmaps.length;Rt++)G.__webglFramebuffer[Rt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let Rt=0,Ot=at.length;Rt<Ot;Rt++){let Mt=i.get(at[Rt]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&nt(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Rt=0;Rt<at.length;Rt++){let Ot=at[Rt];G.__webglColorRenderbuffer[Rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Rt]);let Mt=s.convert(Ot.format,Ot.colorSpace),T=s.convert(Ot.type),q=v(Ot.internalFormat,Mt,T,Ot.colorSpace,R.isXRRenderTarget===!0),et=k(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,q,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,G.__webglColorRenderbuffer[Rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Tt(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture),O(n.TEXTURE_CUBE_MAP,M);for(let Rt=0;Rt<6;Rt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ot=0;Ot<M.mipmaps.length;Ot++)At(G.__webglFramebuffer[Rt][Ot],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ot);else At(G.__webglFramebuffer[Rt],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);m(M)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let Rt=0,Ot=at.length;Rt<Ot;Rt++){let Mt=at[Rt],T=i.get(Mt),q=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(q=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(q,T.__webglTexture),O(q,Mt),At(G.__webglFramebuffer,R,Mt,n.COLOR_ATTACHMENT0+Rt,q,0),m(Mt)&&p(q)}e.unbindTexture()}else{let Rt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Rt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Rt,V.__webglTexture),O(Rt,M),M.mipmaps&&M.mipmaps.length>0)for(let Ot=0;Ot<M.mipmaps.length;Ot++)At(G.__webglFramebuffer[Ot],R,M,n.COLOR_ATTACHMENT0,Rt,Ot);else At(G.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,Rt,0);m(M)&&p(Rt),e.unbindTexture()}R.depthBuffer&&Vt(R)}function wt(R){let M=R.textures;for(let G=0,V=M.length;G<V;G++){let at=M[G];if(m(at)){let ft=y(R),Dt=i.get(at).__webglTexture;e.bindTexture(ft,Dt),p(ft),e.unbindTexture()}}}let _t=[],D=[];function H(R){if(R.samples>0){if(nt(R)===!1){let M=R.textures,G=R.width,V=R.height,at=n.COLOR_BUFFER_BIT,ft=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(R),Rt=M.length>1;if(Rt)for(let Mt=0;Mt<M.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let Ot=R.texture.mipmaps;Ot&&Ot.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Mt=0;Mt<M.length;Mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),Rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Mt]);let T=i.get(M[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,T,0)}n.blitFramebuffer(0,0,G,V,0,0,G,V,at,n.NEAREST),c===!0&&(_t.length=0,D.length=0,_t.push(n.COLOR_ATTACHMENT0+Mt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(_t.push(ft),D.push(ft),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Rt)for(let Mt=0;Mt<M.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Mt]);let T=i.get(M[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,T,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function k(R){return Math.min(r.maxSamples,R.samples)}function nt(R){let M=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ht(R){let M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Bt(R,M){let G=R.colorSpace,V=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Wo&&G!==jr&&(Xe.getTransfer(G)===tn?(V!==Er||at!==nr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),M}function zt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=st,this.resetTextureUnits=K,this.setTexture2D=mt,this.setTexture2DArray=$,this.setTexture3D=ut,this.setTextureCube=j,this.rebindTextures=Qt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=nt}function fM(n,t){function e(i,r=jr){let s,o=Xe.getTransfer(r);if(i===nr)return n.UNSIGNED_BYTE;if(i===Wf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===up)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===dp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===hp)return n.BYTE;if(i===fp)return n.SHORT;if(i===Ml)return n.UNSIGNED_SHORT;if(i===Hf)return n.INT;if(i===fo)return n.UNSIGNED_INT;if(i===Zr)return n.FLOAT;if(i===uo)return n.HALF_FLOAT;if(i===pp)return n.ALPHA;if(i===mp)return n.RGB;if(i===Er)return n.RGBA;if(i===tl)return n.DEPTH_COMPONENT;if(i===bl)return n.DEPTH_STENCIL;if(i===qf)return n.RED;if(i===Yf)return n.RED_INTEGER;if(i===gp)return n.RG;if(i===Zf)return n.RG_INTEGER;if(i===jf)return n.RGBA_INTEGER;if(i===qc||i===Yc||i===Zc||i===jc)if(o===tn)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===qc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===qc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jf||i===Kf||i===$f||i===Qf)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Jf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$f)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tu||i===eu||i===nu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===tu||i===eu)return o===tn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===nu)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===iu||i===ru||i===su||i===ou||i===au||i===lu||i===cu||i===hu||i===fu||i===uu||i===du||i===pu||i===mu||i===gu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===iu)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ru)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===su)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ou)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===au)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lu)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cu)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hu)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fu)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uu)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===du)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pu)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mu)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gu)return o===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xu||i===_u||i===yu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===xu)return o===tn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_u)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vu||i===Mu||i===Su||i===bu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===vu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Mu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Su)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sl?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var uM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dM=`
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

}`,zp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new wc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Sn({vertexShader:uM,fragmentShader:dM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new yn(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kp=class extends Ls{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new zp,p={},y=e.getContextAttributes(),v=null,_=null,A=[],E=[],w=new Ft,I=null,S=new li;S.viewport=new Qe;let b=new li;b.viewport=new Qe;let L=[S,b],K=new Lf,st=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=A[X];return tt===void 0&&(tt=new ol,A[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=A[X];return tt===void 0&&(tt=new ol,A[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=A[X];return tt===void 0&&(tt=new ol,A[X]=tt),tt.getHandSpace()};function mt(X){let tt=E.indexOf(X.inputSource);if(tt===-1)return;let At=A[tt];At!==void 0&&(At.update(X.inputSource,X.frame,l||o),At.dispatchEvent({type:X.type,data:X.inputSource}))}function $(){r.removeEventListener("select",mt),r.removeEventListener("selectstart",mt),r.removeEventListener("selectend",mt),r.removeEventListener("squeeze",mt),r.removeEventListener("squeezestart",mt),r.removeEventListener("squeezeend",mt),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",ut);for(let X=0;X<A.length;X++){let tt=E[X];tt!==null&&(E[X]=null,A[X].disconnect(tt))}st=null,ot=null,m.reset();for(let X in p)delete p[X];t.setRenderTarget(v),u=null,d=null,f=null,r=null,_=null,pt.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(v=t.getRenderTarget(),r.addEventListener("select",mt),r.addEventListener("selectstart",mt),r.addEventListener("selectend",mt),r.addEventListener("squeeze",mt),r.addEventListener("squeezestart",mt),r.addEventListener("squeezeend",mt),r.addEventListener("end",$),r.addEventListener("inputsourceschange",ut),y.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Tt=null,vt=null;y.depth&&(vt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=y.stencil?bl:tl,Tt=y.stencil?Sl:fo);let Vt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Vt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new br(d.textureWidth,d.textureHeight,{format:Er,type:nr,depthTexture:new Jo(d.textureWidth,d.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let At={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,e,At),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new br(u.framebufferWidth,u.framebufferHeight,{format:Er,type:nr,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),pt.setContext(r),pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ut(X){for(let tt=0;tt<X.removed.length;tt++){let At=X.removed[tt],Tt=E.indexOf(At);Tt>=0&&(E[Tt]=null,A[Tt].disconnect(At))}for(let tt=0;tt<X.added.length;tt++){let At=X.added[tt],Tt=E.indexOf(At);if(Tt===-1){for(let Vt=0;Vt<A.length;Vt++)if(Vt>=E.length){E.push(At),Tt=Vt;break}else if(E[Vt]===null){E[Vt]=At,Tt=Vt;break}if(Tt===-1)break}let vt=A[Tt];vt&&vt.connect(At)}}let j=new F,Ct=new F;function W(X,tt,At){j.setFromMatrixPosition(tt.matrixWorld),Ct.setFromMatrixPosition(At.matrixWorld);let Tt=j.distanceTo(Ct),vt=tt.projectionMatrix.elements,Vt=At.projectionMatrix.elements,Qt=vt[14]/(vt[10]-1),U=vt[14]/(vt[10]+1),wt=(vt[9]+1)/vt[5],_t=(vt[9]-1)/vt[5],D=(vt[8]-1)/vt[0],H=(Vt[8]+1)/Vt[0],k=Qt*D,nt=Qt*H,ht=Tt/(-D+H),Bt=ht*-D;if(tt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Bt),X.translateZ(ht),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),vt[10]===-1)X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let zt=Qt+ht,R=U+ht,M=k-Bt,G=nt+(Tt-Bt),V=wt*U/R*zt,at=_t*U/R*zt;X.projectionMatrix.makePerspective(M,G,V,at,zt,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function B(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let tt=X.near,At=X.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),K.near=b.near=S.near=tt,K.far=b.far=S.far=At,(st!==K.near||ot!==K.far)&&(r.updateRenderState({depthNear:K.near,depthFar:K.far}),st=K.near,ot=K.far),K.layers.mask=X.layers.mask|6,S.layers.mask=K.layers.mask&3,b.layers.mask=K.layers.mask&5;let Tt=X.parent,vt=K.cameras;B(K,Tt);for(let Vt=0;Vt<vt.length;Vt++)B(vt[Vt],Tt);vt.length===2?W(K,S,b):K.projectionMatrix.copy(S.projectionMatrix),O(X,K,Tt)};function O(X,tt,At){At===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(At.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=el*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(K)},this.getCameraTexture=function(X){return p[X]};let z=null;function J(X,tt){if(h=tt.getViewerPose(l||o),g=tt,h!==null){let At=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let Tt=!1;At.length!==K.cameras.length&&(K.cameras.length=0,Tt=!0);for(let U=0;U<At.length;U++){let wt=At[U],_t=null;if(u!==null)_t=u.getViewport(wt);else{let H=f.getViewSubImage(d,wt);_t=H.viewport,U===0&&(t.setRenderTargetTextures(_,H.colorTexture,H.depthStencilTexture),t.setRenderTarget(_))}let D=L[U];D===void 0&&(D=new li,D.layers.enable(U),D.viewport=new Qe,L[U]=D),D.matrix.fromArray(wt.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(wt.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(_t.x,_t.y,_t.width,_t.height),U===0&&(K.matrix.copy(D.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),Tt===!0&&K.cameras.push(D)}let vt=r.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let U=f.getDepthInformation(At[0]);U&&U.isValid&&U.texture&&m.init(U,r.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let U=0;U<At.length;U++){let wt=At[U].camera;if(wt){let _t=p[wt];_t||(_t=new wc,p[wt]=_t);let D=f.getCameraImage(wt);_t.sourceTexture=D}}}}for(let At=0;At<A.length;At++){let Tt=E[At],vt=A[At];Tt!==null&&vt!==void 0&&vt.update(Tt,tt,l||o)}z&&z(X,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}let pt=new K1;pt.setAnimationLoop(J),this.setAnimationLoop=function(X){z=X},this.dispose=function(){}}},ra=new In,pM=new Ie;function mM(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Sp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Zn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Zn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,ra.copy(_),ra.x*=-1,ra.y*=-1,ra.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ra.y*=-1,ra.z*=-1),m.envMapRotation.value.setFromMatrix4(pM.makeRotationFromEuler(ra)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function gM(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function l(y,v){let _=r[y.id];_===void 0&&(g(y),_=h(y),r[y.id]=_,y.addEventListener("dispose",m));let A=v.program;i.updateUBOMapping(y,A);let E=t.render.frame;s[y.id]!==E&&(d(y),s[y.id]=E)}function h(y){let v=f();y.__bindingPointIndex=v;let _=n.createBuffer(),A=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,A,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=r[y.id],_=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let E=0,w=_.length;E<w;E++){let I=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,b=I.length;S<b;S++){let L=I[S];if(u(L,E,S,A)===!0){let K=L.__offset,st=Array.isArray(L.value)?L.value:[L.value],ot=0;for(let mt=0;mt<st.length;mt++){let $=st[mt],ut=x($);typeof $=="number"||typeof $=="boolean"?(L.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,K+ot,L.__data)):$.isMatrix3?(L.__data[0]=$.elements[0],L.__data[1]=$.elements[1],L.__data[2]=$.elements[2],L.__data[3]=0,L.__data[4]=$.elements[3],L.__data[5]=$.elements[4],L.__data[6]=$.elements[5],L.__data[7]=0,L.__data[8]=$.elements[6],L.__data[9]=$.elements[7],L.__data[10]=$.elements[8],L.__data[11]=0):($.toArray(L.__data,ot),ot+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,K,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,v,_,A){let E=y.value,w=v+"_"+_;if(A[w]===void 0)return typeof E=="number"||typeof E=="boolean"?A[w]=E:A[w]=E.clone(),!0;{let I=A[w];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return A[w]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(y){let v=y.uniforms,_=0,A=16;for(let w=0,I=v.length;w<I;w++){let S=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,L=S.length;b<L;b++){let K=S[b],st=Array.isArray(K.value)?K.value:[K.value];for(let ot=0,mt=st.length;ot<mt;ot++){let $=st[ot],ut=x($),j=_%A,Ct=j%ut.boundary,W=j+Ct;_+=Ct,W!==0&&A-W<ut.storage&&(_+=A-W),K.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=_,_+=ut.storage}}}let E=_%A;return E>0&&(_+=A-E),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function p(){for(let y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Cu=class{constructor(t={}){let{canvas:e=_1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1;this._outputColorSpace=an;let E=0,w=0,I=null,S=-1,b=null,L=new Qe,K=new Qe,st=null,ot=new me(0),mt=0,$=e.width,ut=e.height,j=1,Ct=null,W=null,B=new Qe(0,0,$,ut),O=new Qe(0,0,$,ut),z=!1,J=new cl,pt=!1,X=!1,tt=new Ie,At=new F,Tt=new Qe,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function Qt(){return I===null?j:1}let U=i;function wt(C,Z){return e.getContext(C,Z)}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),U===null){let Z="webgl2";if(U=wt(Z,C),U===null)throw wt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let _t,D,H,k,nt,ht,Bt,zt,R,M,G,V,at,ft,Dt,Rt,Ot,Mt,T,q,et,it,rt,Pt;function N(){_t=new Uv(U),_t.init(),it=new fM(U,_t),D=new Av(U,_t,t,it),H=new cM(U,_t),D.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),k=new Bv(U),nt=new J3,ht=new hM(U,_t,H,nt,D,it,k),Bt=new Rv(_),zt=new Dv(_),R=new H2(U),rt=new wv(U,R),M=new Nv(U,R,k,rt),G=new zv(U,M,R,k),T=new Ov(U,D,ht),Rt=new Cv(nt),V=new j3(_,Bt,zt,_t,D,rt,Rt),at=new mM(_,nt),ft=new $3,Dt=new rM(_t),Mt=new Tv(_,Bt,zt,H,G,u,c),Ot=new aM(_,G,D),Pt=new gM(U,k,D,H),q=new Ev(U,_t,k),et=new Fv(U,_t,k),k.programs=V.programs,_.capabilities=D,_.extensions=_t,_.properties=nt,_.renderLists=ft,_.shadowMap=Ot,_.state=H,_.info=k}N();let Y=new kp(_,U);this.xr=Y,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=_t.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=_t.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(C){C!==void 0&&(j=C,this.setSize($,ut,!1))},this.getSize=function(C){return C.set($,ut)},this.setSize=function(C,Z,lt=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=C,ut=Z,e.width=Math.floor(C*j),e.height=Math.floor(Z*j),lt===!0&&(e.style.width=C+"px",e.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set($*j,ut*j).floor()},this.setDrawingBufferSize=function(C,Z,lt){$=C,ut=Z,j=lt,e.width=Math.floor(C*lt),e.height=Math.floor(Z*lt),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(B)},this.setViewport=function(C,Z,lt,gt){C.isVector4?B.set(C.x,C.y,C.z,C.w):B.set(C,Z,lt,gt),H.viewport(L.copy(B).multiplyScalar(j).round())},this.getScissor=function(C){return C.copy(O)},this.setScissor=function(C,Z,lt,gt){C.isVector4?O.set(C.x,C.y,C.z,C.w):O.set(C,Z,lt,gt),H.scissor(K.copy(O).multiplyScalar(j).round())},this.getScissorTest=function(){return z},this.setScissorTest=function(C){H.setScissorTest(z=C)},this.setOpaqueSort=function(C){Ct=C},this.setTransparentSort=function(C){W=C},this.getClearColor=function(C){return C.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,lt=!0){let gt=0;if(C){let Q=!1;if(I!==null){let Nt=I.texture.format;Q=Nt===jf||Nt===Zf||Nt===Yf}if(Q){let Nt=I.texture.type,Zt=Nt===nr||Nt===fo||Nt===Ml||Nt===Sl||Nt===Wf||Nt===Xf,jt=Mt.getClearColor(),te=Mt.getClearAlpha(),pe=jt.r,ye=jt.g,ue=jt.b;Zt?(g[0]=pe,g[1]=ye,g[2]=ue,g[3]=te,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=pe,x[1]=ye,x[2]=ue,x[3]=te,U.clearBufferiv(U.COLOR,0,x))}else gt|=U.COLOR_BUFFER_BIT}Z&&(gt|=U.DEPTH_BUFFER_BIT),lt&&(gt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Mt.dispose(),ft.dispose(),Dt.dispose(),nt.dispose(),Bt.dispose(),zt.dispose(),G.dispose(),rt.dispose(),Pt.dispose(),V.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Je),Y.removeEventListener("sessionend",_r),Or.stop()};function St(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let C=k.autoReset,Z=Ot.enabled,lt=Ot.autoUpdate,gt=Ot.needsUpdate,Q=Ot.type;N(),k.autoReset=C,Ot.enabled=Z,Ot.autoUpdate=lt,Ot.needsUpdate=gt,Ot.type=Q}function Et(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function yt(C){let Z=C.target;Z.removeEventListener("dispose",yt),bt(Z)}function bt(C){It(C),nt.remove(C)}function It(C){let Z=nt.get(C).programs;Z!==void 0&&(Z.forEach(function(lt){V.releaseProgram(lt)}),C.isShaderMaterial&&V.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,lt,gt,Q,Nt){Z===null&&(Z=vt);let Zt=Q.isMesh&&Q.matrixWorld.determinant()<0,jt=We(C,Z,lt,gt,Q);H.setMaterial(gt,Zt);let te=lt.index,pe=1;if(gt.wireframe===!0){if(te=M.getWireframeAttribute(lt),te===void 0)return;pe=2}let ye=lt.drawRange,ue=lt.attributes.position,Be=ye.start*pe,on=(ye.start+ye.count)*pe;Nt!==null&&(Be=Math.max(Be,Nt.start*pe),on=Math.min(on,(Nt.start+Nt.count)*pe)),te!==null?(Be=Math.max(Be,0),on=Math.min(on,te.count)):ue!=null&&(Be=Math.max(Be,0),on=Math.min(on,ue.count));let Nn=on-Be;if(Nn<0||Nn===1/0)return;rt.setup(Q,gt,jt,lt,te);let xn,dn=q;if(te!==null&&(xn=R.get(te),dn=et,dn.setIndex(xn)),Q.isMesh)gt.wireframe===!0?(H.setLineWidth(gt.wireframeLinewidth*Qt()),dn.setMode(U.LINES)):dn.setMode(U.TRIANGLES);else if(Q.isLine){let de=gt.linewidth;de===void 0&&(de=1),H.setLineWidth(de*Qt()),Q.isLineSegments?dn.setMode(U.LINES):Q.isLineLoop?dn.setMode(U.LINE_LOOP):dn.setMode(U.LINE_STRIP)}else Q.isPoints?dn.setMode(U.POINTS):Q.isSprite&&dn.setMode(U.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)il("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dn.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(_t.get("WEBGL_multi_draw"))dn.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let de=Q._multiDrawStarts,Cn=Q._multiDrawCounts,Ye=Q._multiDrawCount,ji=te?R.get(te).bytesPerElement:1,Ia=nt.get(gt).currentProgram.getUniforms();for(let Ji=0;Ji<Ye;Ji++)Ia.setValue(U,"_gl_DrawID",Ji),dn.render(de[Ji]/ji,Cn[Ji])}else if(Q.isInstancedMesh)dn.renderInstances(Be,Nn,Q.count);else if(lt.isInstancedBufferGeometry){let de=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Cn=Math.min(lt.instanceCount,de);dn.renderInstances(Be,Nn,Cn)}else dn.render(Be,Nn)};function Xt(C,Z,lt){C.transparent===!0&&C.side===jn&&C.forceSinglePass===!1?(C.side=Zn,C.needsUpdate=!0,ee(C,Z,lt),C.side=Wr,C.needsUpdate=!0,ee(C,Z,lt),C.side=jn):ee(C,Z,lt)}this.compile=function(C,Z,lt=null){lt===null&&(lt=C),p=Dt.get(lt),p.init(Z),v.push(p),lt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),C!==lt&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),p.setupLights();let gt=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Nt=Q.material;if(Nt)if(Array.isArray(Nt))for(let Zt=0;Zt<Nt.length;Zt++){let jt=Nt[Zt];Xt(jt,lt,Q),gt.add(jt)}else Xt(Nt,lt,Q),gt.add(Nt)}),p=v.pop(),gt},this.compileAsync=function(C,Z,lt=null){let gt=this.compile(C,Z,lt);return new Promise(Q=>{function Nt(){if(gt.forEach(function(Zt){nt.get(Zt).currentProgram.isReady()&&gt.delete(Zt)}),gt.size===0){Q(C);return}setTimeout(Nt,10)}_t.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let se=null;function be(C){se&&se(C)}function Je(){Or.stop()}function _r(){Or.start()}let Or=new K1;Or.setAnimationLoop(be),typeof self<"u"&&Or.setContext(self),this.setAnimationLoop=function(C){se=C,Y.setAnimationLoop(C),C===null?Or.stop():Or.start()},Y.addEventListener("sessionstart",Je),Y.addEventListener("sessionend",_r),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(Z),Z=Y.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,Z,I),p=Dt.get(C,v.length),p.init(Z),v.push(p),tt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),J.setFromProjectionMatrix(tt,Hr,Z.reversedDepth),X=this.localClippingEnabled,pt=Rt.init(this.clippingPlanes,X),m=ft.get(C,y.length),m.init(),y.push(m),Y.enabled===!0&&Y.isPresenting===!0){let Nt=_.xr.getDepthSensingMesh();Nt!==null&&ls(Nt,Z,-1/0,_.sortObjects)}ls(C,Z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Ct,W),Vt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Vt&&Mt.addToRenderList(m,C),this.info.render.frame++,pt===!0&&Rt.beginShadows();let lt=p.state.shadowsArray;Ot.render(lt,C,Z),pt===!0&&Rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let gt=m.opaque,Q=m.transmissive;if(p.setupLights(),Z.isArrayCamera){let Nt=Z.cameras;if(Q.length>0)for(let Zt=0,jt=Nt.length;Zt<jt;Zt++){let te=Nt[Zt];xt(gt,Q,C,te)}Vt&&Mt.render(C);for(let Zt=0,jt=Nt.length;Zt<jt;Zt++){let te=Nt[Zt];Uo(m,C,te,te.viewport)}}else Q.length>0&&xt(gt,Q,C,Z),Vt&&Mt.render(C),Uo(m,C,Z);I!==null&&w===0&&(ht.updateMultisampleRenderTarget(I),ht.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(_,C,Z),rt.resetDefaultState(),S=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],pt===!0&&Rt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ls(C,Z,lt,gt){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)lt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||J.intersectsSprite(C)){gt&&Tt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(tt);let Zt=G.update(C),jt=C.material;jt.visible&&m.push(C,Zt,jt,lt,Tt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||J.intersectsObject(C))){let Zt=G.update(C),jt=C.material;if(gt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Tt.copy(C.boundingSphere.center)):(Zt.boundingSphere===null&&Zt.computeBoundingSphere(),Tt.copy(Zt.boundingSphere.center)),Tt.applyMatrix4(C.matrixWorld).applyMatrix4(tt)),Array.isArray(jt)){let te=Zt.groups;for(let pe=0,ye=te.length;pe<ye;pe++){let ue=te[pe],Be=jt[ue.materialIndex];Be&&Be.visible&&m.push(C,Zt,Be,lt,Tt.z,ue)}}else jt.visible&&m.push(C,Zt,jt,lt,Tt.z,null)}}let Nt=C.children;for(let Zt=0,jt=Nt.length;Zt<jt;Zt++)ls(Nt[Zt],Z,lt,gt)}function Uo(C,Z,lt,gt){let Q=C.opaque,Nt=C.transmissive,Zt=C.transparent;p.setupLightsView(lt),pt===!0&&Rt.setGlobalState(_.clippingPlanes,lt),gt&&H.viewport(L.copy(gt)),Q.length>0&&kt(Q,Z,lt),Nt.length>0&&kt(Nt,Z,lt),Zt.length>0&&kt(Zt,Z,lt),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function xt(C,Z,lt,gt){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[gt.id]===void 0&&(p.state.transmissionRenderTarget[gt.id]=new br(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float")?uo:nr,minFilter:ho,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));let Nt=p.state.transmissionRenderTarget[gt.id],Zt=gt.viewport||L;Nt.setSize(Zt.z*_.transmissionResolutionScale,Zt.w*_.transmissionResolutionScale);let jt=_.getRenderTarget(),te=_.getActiveCubeFace(),pe=_.getActiveMipmapLevel();_.setRenderTarget(Nt),_.getClearColor(ot),mt=_.getClearAlpha(),mt<1&&_.setClearColor(16777215,.5),_.clear(),Vt&&Mt.render(lt);let ye=_.toneMapping;_.toneMapping=Fs;let ue=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),p.setupLightsView(gt),pt===!0&&Rt.setGlobalState(_.clippingPlanes,gt),kt(C,lt,gt),ht.updateMultisampleRenderTarget(Nt),ht.updateRenderTargetMipmap(Nt),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let on=0,Nn=Z.length;on<Nn;on++){let xn=Z[on],dn=xn.object,de=xn.geometry,Cn=xn.material,Ye=xn.group;if(Cn.side===jn&&dn.layers.test(gt.layers)){let ji=Cn.side;Cn.side=Zn,Cn.needsUpdate=!0,Jt(dn,lt,gt,de,Cn,Ye),Cn.side=ji,Cn.needsUpdate=!0,Be=!0}}Be===!0&&(ht.updateMultisampleRenderTarget(Nt),ht.updateRenderTargetMipmap(Nt))}_.setRenderTarget(jt,te,pe),_.setClearColor(ot,mt),ue!==void 0&&(gt.viewport=ue),_.toneMapping=ye}function kt(C,Z,lt){let gt=Z.isScene===!0?Z.overrideMaterial:null;for(let Q=0,Nt=C.length;Q<Nt;Q++){let Zt=C[Q],jt=Zt.object,te=Zt.geometry,pe=Zt.group,ye=Zt.material;ye.allowOverride===!0&&gt!==null&&(ye=gt),jt.layers.test(lt.layers)&&Jt(jt,Z,lt,te,ye,pe)}}function Jt(C,Z,lt,gt,Q,Nt){C.onBeforeRender(_,Z,lt,gt,Q,Nt),C.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(_,Z,lt,gt,C,Nt),Q.transparent===!0&&Q.side===jn&&Q.forceSinglePass===!1?(Q.side=Zn,Q.needsUpdate=!0,_.renderBufferDirect(lt,Z,gt,Q,C,Nt),Q.side=Wr,Q.needsUpdate=!0,_.renderBufferDirect(lt,Z,gt,Q,C,Nt),Q.side=jn):_.renderBufferDirect(lt,Z,gt,Q,C,Nt),C.onAfterRender(_,Z,lt,gt,Q,Nt)}function ee(C,Z,lt){Z.isScene!==!0&&(Z=vt);let gt=nt.get(C),Q=p.state.lights,Nt=p.state.shadowsArray,Zt=Q.state.version,jt=V.getParameters(C,Q.state,Nt,Z,lt),te=V.getProgramCacheKey(jt),pe=gt.programs;gt.environment=C.isMeshStandardMaterial?Z.environment:null,gt.fog=Z.fog,gt.envMap=(C.isMeshStandardMaterial?zt:Bt).get(C.envMap||gt.environment),gt.envMapRotation=gt.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,pe===void 0&&(C.addEventListener("dispose",yt),pe=new Map,gt.programs=pe);let ye=pe.get(te);if(ye!==void 0){if(gt.currentProgram===ye&&gt.lightsStateVersion===Zt)return ge(C,jt),ye}else jt.uniforms=V.getUniforms(C),C.onBeforeCompile(jt,_),ye=V.acquireProgram(jt,te),pe.set(te,ye),gt.uniforms=jt.uniforms;let ue=gt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ue.clippingPlanes=Rt.uniform),ge(C,jt),gt.needsLights=Ae(C),gt.lightsStateVersion=Zt,gt.needsLights&&(ue.ambientLightColor.value=Q.state.ambient,ue.lightProbe.value=Q.state.probe,ue.directionalLights.value=Q.state.directional,ue.directionalLightShadows.value=Q.state.directionalShadow,ue.spotLights.value=Q.state.spot,ue.spotLightShadows.value=Q.state.spotShadow,ue.rectAreaLights.value=Q.state.rectArea,ue.ltc_1.value=Q.state.rectAreaLTC1,ue.ltc_2.value=Q.state.rectAreaLTC2,ue.pointLights.value=Q.state.point,ue.pointLightShadows.value=Q.state.pointShadow,ue.hemisphereLights.value=Q.state.hemi,ue.directionalShadowMap.value=Q.state.directionalShadowMap,ue.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ue.spotShadowMap.value=Q.state.spotShadowMap,ue.spotLightMatrix.value=Q.state.spotLightMatrix,ue.spotLightMap.value=Q.state.spotLightMap,ue.pointShadowMap.value=Q.state.pointShadowMap,ue.pointShadowMatrix.value=Q.state.pointShadowMatrix),gt.currentProgram=ye,gt.uniformsList=null,ye}function le(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=Al.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function ge(C,Z){let lt=nt.get(C);lt.outputColorSpace=Z.outputColorSpace,lt.batching=Z.batching,lt.batchingColor=Z.batchingColor,lt.instancing=Z.instancing,lt.instancingColor=Z.instancingColor,lt.instancingMorph=Z.instancingMorph,lt.skinning=Z.skinning,lt.morphTargets=Z.morphTargets,lt.morphNormals=Z.morphNormals,lt.morphColors=Z.morphColors,lt.morphTargetsCount=Z.morphTargetsCount,lt.numClippingPlanes=Z.numClippingPlanes,lt.numIntersection=Z.numClipIntersection,lt.vertexAlphas=Z.vertexAlphas,lt.vertexTangents=Z.vertexTangents,lt.toneMapping=Z.toneMapping}function We(C,Z,lt,gt,Q){Z.isScene!==!0&&(Z=vt),ht.resetTextureUnits();let Nt=Z.fog,Zt=gt.isMeshStandardMaterial?Z.environment:null,jt=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Wo,te=(gt.isMeshStandardMaterial?zt:Bt).get(gt.envMap||Zt),pe=gt.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ye=!!lt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),ue=!!lt.morphAttributes.position,Be=!!lt.morphAttributes.normal,on=!!lt.morphAttributes.color,Nn=Fs;gt.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Nn=_.toneMapping);let xn=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,dn=xn!==void 0?xn.length:0,de=nt.get(gt),Cn=p.state.lights;if(pt===!0&&(X===!0||C!==b)){let Ci=C===b&&gt.id===S;Rt.setState(gt,C,Ci)}let Ye=!1;gt.version===de.__version?(de.needsLights&&de.lightsStateVersion!==Cn.state.version||de.outputColorSpace!==jt||Q.isBatchedMesh&&de.batching===!1||!Q.isBatchedMesh&&de.batching===!0||Q.isBatchedMesh&&de.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&de.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&de.instancing===!1||!Q.isInstancedMesh&&de.instancing===!0||Q.isSkinnedMesh&&de.skinning===!1||!Q.isSkinnedMesh&&de.skinning===!0||Q.isInstancedMesh&&de.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&de.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&de.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&de.instancingMorph===!1&&Q.morphTexture!==null||de.envMap!==te||gt.fog===!0&&de.fog!==Nt||de.numClippingPlanes!==void 0&&(de.numClippingPlanes!==Rt.numPlanes||de.numIntersection!==Rt.numIntersection)||de.vertexAlphas!==pe||de.vertexTangents!==ye||de.morphTargets!==ue||de.morphNormals!==Be||de.morphColors!==on||de.toneMapping!==Nn||de.morphTargetsCount!==dn)&&(Ye=!0):(Ye=!0,de.__version=gt.version);let ji=de.currentProgram;Ye===!0&&(ji=ee(gt,Z,Q));let Ia=!1,Ji=!1,tc=!1,Rn=ji.getUniforms(),yr=de.uniforms;if(H.useProgram(ji.program)&&(Ia=!0,Ji=!0,tc=!0),gt.id!==S&&(S=gt.id,Ji=!0),Ia||b!==C){H.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Rn.setValue(U,"projectionMatrix",C.projectionMatrix),Rn.setValue(U,"viewMatrix",C.matrixWorldInverse);let Oi=Rn.map.cameraPosition;Oi!==void 0&&Oi.setValue(U,At.setFromMatrixPosition(C.matrixWorld)),D.logarithmicDepthBuffer&&Rn.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&Rn.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Ji=!0,tc=!0)}if(Q.isSkinnedMesh){Rn.setOptional(U,Q,"bindMatrix"),Rn.setOptional(U,Q,"bindMatrixInverse");let Ci=Q.skeleton;Ci&&(Ci.boneTexture===null&&Ci.computeBoneTexture(),Rn.setValue(U,"boneTexture",Ci.boneTexture,ht))}Q.isBatchedMesh&&(Rn.setOptional(U,Q,"batchingTexture"),Rn.setValue(U,"batchingTexture",Q._matricesTexture,ht),Rn.setOptional(U,Q,"batchingIdTexture"),Rn.setValue(U,"batchingIdTexture",Q._indirectTexture,ht),Rn.setOptional(U,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Rn.setValue(U,"batchingColorTexture",Q._colorsTexture,ht));let vr=lt.morphAttributes;if((vr.position!==void 0||vr.normal!==void 0||vr.color!==void 0)&&T.update(Q,lt,ji),(Ji||de.receiveShadow!==Q.receiveShadow)&&(de.receiveShadow=Q.receiveShadow,Rn.setValue(U,"receiveShadow",Q.receiveShadow)),gt.isMeshGouraudMaterial&&gt.envMap!==null&&(yr.envMap.value=te,yr.flipEnvMap.value=te.isCubeTexture&&te.isRenderTargetTexture===!1?-1:1),gt.isMeshStandardMaterial&&gt.envMap===null&&Z.environment!==null&&(yr.envMapIntensity.value=Z.environmentIntensity),Ji&&(Rn.setValue(U,"toneMappingExposure",_.toneMappingExposure),de.needsLights&&Ht(yr,tc),Nt&&gt.fog===!0&&at.refreshFogUniforms(yr,Nt),at.refreshMaterialUniforms(yr,gt,j,ut,p.state.transmissionRenderTarget[C.id]),Al.upload(U,le(de),yr,ht)),gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(Al.upload(U,le(de),yr,ht),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&Rn.setValue(U,"center",Q.center),Rn.setValue(U,"modelViewMatrix",Q.modelViewMatrix),Rn.setValue(U,"normalMatrix",Q.normalMatrix),Rn.setValue(U,"modelMatrix",Q.matrixWorld),gt.isShaderMaterial||gt.isRawShaderMaterial){let Ci=gt.uniformsGroups;for(let Oi=0,md=Ci.length;Oi<md;Oi++){let No=Ci[Oi];Pt.update(No,ji),Pt.bind(No,ji)}}return ji}function Ht(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Ae(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,Z,lt){let gt=nt.get(C);gt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,gt.__autoAllocateDepthBuffer===!1&&(gt.__useRenderToTexture=!1),nt.get(C.texture).__webglTexture=Z,nt.get(C.depthTexture).__webglTexture=gt.__autoAllocateDepthBuffer?void 0:lt,gt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){let lt=nt.get(C);lt.__webglFramebuffer=Z,lt.__useDefaultFramebuffer=Z===void 0};let Ke=U.createFramebuffer();this.setRenderTarget=function(C,Z=0,lt=0){I=C,E=Z,w=lt;let gt=!0,Q=null,Nt=!1,Zt=!1;if(C){let te=nt.get(C);if(te.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(U.FRAMEBUFFER,null),gt=!1;else if(te.__webglFramebuffer===void 0)ht.setupRenderTarget(C);else if(te.__hasExternalTextures)ht.rebindTextures(C,nt.get(C.texture).__webglTexture,nt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ue=C.depthTexture;if(te.__boundDepthTexture!==ue){if(ue!==null&&nt.has(ue)&&(C.width!==ue.image.width||C.height!==ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(C)}}let pe=C.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(Zt=!0);let ye=nt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ye[Z])?Q=ye[Z][lt]:Q=ye[Z],Nt=!0):C.samples>0&&ht.useMultisampledRTT(C)===!1?Q=nt.get(C).__webglMultisampledFramebuffer:Array.isArray(ye)?Q=ye[lt]:Q=ye,L.copy(C.viewport),K.copy(C.scissor),st=C.scissorTest}else L.copy(B).multiplyScalar(j).floor(),K.copy(O).multiplyScalar(j).floor(),st=z;if(lt!==0&&(Q=Ke),H.bindFramebuffer(U.FRAMEBUFFER,Q)&&gt&&H.drawBuffers(C,Q),H.viewport(L),H.scissor(K),H.setScissorTest(st),Nt){let te=nt.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Z,te.__webglTexture,lt)}else if(Zt){let te=Z;for(let pe=0;pe<C.textures.length;pe++){let ye=nt.get(C.textures[pe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+pe,ye.__webglTexture,lt,te)}}else if(C!==null&&lt!==0){let te=nt.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,te.__webglTexture,lt)}S=-1},this.readRenderTargetPixels=function(C,Z,lt,gt,Q,Nt,Zt,jt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let te=nt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Zt!==void 0&&(te=te[Zt]),te){H.bindFramebuffer(U.FRAMEBUFFER,te);try{let pe=C.textures[jt],ye=pe.format,ue=pe.type;if(!D.textureFormatReadable(ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!D.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-gt&&lt>=0&&lt<=C.height-Q&&(C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+jt),U.readPixels(Z,lt,gt,Q,it.convert(ye),it.convert(ue),Nt))}finally{let pe=I!==null?nt.get(I).__webglFramebuffer:null;H.bindFramebuffer(U.FRAMEBUFFER,pe)}}},this.readRenderTargetPixelsAsync=async function(C,Z,lt,gt,Q,Nt,Zt,jt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let te=nt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Zt!==void 0&&(te=te[Zt]),te)if(Z>=0&&Z<=C.width-gt&&lt>=0&&lt<=C.height-Q){H.bindFramebuffer(U.FRAMEBUFFER,te);let pe=C.textures[jt],ye=pe.format,ue=pe.type;if(!D.textureFormatReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!D.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Be),U.bufferData(U.PIXEL_PACK_BUFFER,Nt.byteLength,U.STREAM_READ),C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+jt),U.readPixels(Z,lt,gt,Q,it.convert(ye),it.convert(ue),0);let on=I!==null?nt.get(I).__webglFramebuffer:null;H.bindFramebuffer(U.FRAMEBUFFER,on);let Nn=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await y1(U,Nn,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Be),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Nt),U.deleteBuffer(Be),U.deleteSync(Nn),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,lt=0){let gt=Math.pow(2,-lt),Q=Math.floor(C.image.width*gt),Nt=Math.floor(C.image.height*gt),Zt=Z!==null?Z.x:0,jt=Z!==null?Z.y:0;ht.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,lt,0,0,Zt,jt,Q,Nt),H.unbindTexture()};let Pe=U.createFramebuffer(),Bi=U.createFramebuffer();this.copyTextureToTexture=function(C,Z,lt=null,gt=null,Q=0,Nt=null){Nt===null&&(Q!==0?(il("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Nt=Q,Q=0):Nt=0);let Zt,jt,te,pe,ye,ue,Be,on,Nn,xn=C.isCompressedTexture?C.mipmaps[Nt]:C.image;if(lt!==null)Zt=lt.max.x-lt.min.x,jt=lt.max.y-lt.min.y,te=lt.isBox3?lt.max.z-lt.min.z:1,pe=lt.min.x,ye=lt.min.y,ue=lt.isBox3?lt.min.z:0;else{let vr=Math.pow(2,-Q);Zt=Math.floor(xn.width*vr),jt=Math.floor(xn.height*vr),C.isDataArrayTexture?te=xn.depth:C.isData3DTexture?te=Math.floor(xn.depth*vr):te=1,pe=0,ye=0,ue=0}gt!==null?(Be=gt.x,on=gt.y,Nn=gt.z):(Be=0,on=0,Nn=0);let dn=it.convert(Z.format),de=it.convert(Z.type),Cn;Z.isData3DTexture?(ht.setTexture3D(Z,0),Cn=U.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(ht.setTexture2DArray(Z,0),Cn=U.TEXTURE_2D_ARRAY):(ht.setTexture2D(Z,0),Cn=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,Z.unpackAlignment);let Ye=U.getParameter(U.UNPACK_ROW_LENGTH),ji=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ia=U.getParameter(U.UNPACK_SKIP_PIXELS),Ji=U.getParameter(U.UNPACK_SKIP_ROWS),tc=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,xn.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xn.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,pe),U.pixelStorei(U.UNPACK_SKIP_ROWS,ye),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ue);let Rn=C.isDataArrayTexture||C.isData3DTexture,yr=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){let vr=nt.get(C),Ci=nt.get(Z),Oi=nt.get(vr.__renderTarget),md=nt.get(Ci.__renderTarget);H.bindFramebuffer(U.READ_FRAMEBUFFER,Oi.__webglFramebuffer),H.bindFramebuffer(U.DRAW_FRAMEBUFFER,md.__webglFramebuffer);for(let No=0;No<te;No++)Rn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,nt.get(C).__webglTexture,Q,ue+No),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,nt.get(Z).__webglTexture,Nt,Nn+No)),U.blitFramebuffer(pe,ye,Zt,jt,Be,on,Zt,jt,U.DEPTH_BUFFER_BIT,U.NEAREST);H.bindFramebuffer(U.READ_FRAMEBUFFER,null),H.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Q!==0||C.isRenderTargetTexture||nt.has(C)){let vr=nt.get(C),Ci=nt.get(Z);H.bindFramebuffer(U.READ_FRAMEBUFFER,Pe),H.bindFramebuffer(U.DRAW_FRAMEBUFFER,Bi);for(let Oi=0;Oi<te;Oi++)Rn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,vr.__webglTexture,Q,ue+Oi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,vr.__webglTexture,Q),yr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ci.__webglTexture,Nt,Nn+Oi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ci.__webglTexture,Nt),Q!==0?U.blitFramebuffer(pe,ye,Zt,jt,Be,on,Zt,jt,U.COLOR_BUFFER_BIT,U.NEAREST):yr?U.copyTexSubImage3D(Cn,Nt,Be,on,Nn+Oi,pe,ye,Zt,jt):U.copyTexSubImage2D(Cn,Nt,Be,on,pe,ye,Zt,jt);H.bindFramebuffer(U.READ_FRAMEBUFFER,null),H.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else yr?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Cn,Nt,Be,on,Nn,Zt,jt,te,dn,de,xn.data):Z.isCompressedArrayTexture?U.compressedTexSubImage3D(Cn,Nt,Be,on,Nn,Zt,jt,te,dn,xn.data):U.texSubImage3D(Cn,Nt,Be,on,Nn,Zt,jt,te,dn,de,xn):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Nt,Be,on,Zt,jt,dn,de,xn.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Nt,Be,on,xn.width,xn.height,dn,xn.data):U.texSubImage2D(U.TEXTURE_2D,Nt,Be,on,Zt,jt,dn,de,xn);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ye),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ji),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ia),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ji),U.pixelStorei(U.UNPACK_SKIP_IMAGES,tc),Nt===0&&Z.generateMipmaps&&U.generateMipmap(Cn),H.unbindTexture()},this.initRenderTarget=function(C){nt.get(C).__webglFramebuffer===void 0&&ht.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ht.setTextureCube(C,0):C.isData3DTexture?ht.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ht.setTexture2DArray(C,0):ht.setTexture2D(C,0),H.unbindTexture()},this.resetState=function(){E=0,w=0,I=null,H.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xe._getUnpackColorSpace()}};function ng(){let n=(...W)=>new F(...W),t=Math.PI,{sin:e,cos:i}=Math,r=143,s=()=>(r=r*16807%2147483647)/2147483647;function o(W,B){let O=document.createElement("canvas");O.width=O.height=W,B(O.getContext("2d"),W);let z=new ri(O);return z.colorSpace=an,z.wrapS=z.wrapT=Sr,z.anisotropy=4,z}let a=o(1024,(W,B)=>{W.fillStyle="#202432",W.fillRect(0,0,B,B);for(let O=0;O<B;){let z=(1+Math.floor(s()*5))*16;for(let J=0;J<B;){let pt=(1+Math.floor(s()*9))*32,X=110+s()*85;if(W.fillStyle="rgb("+X+","+(X+4)+","+(X+10)+")",W.fillRect(J,O,pt-2,z-2),W.fillStyle="#ffffff55",W.fillRect(J,O,pt,1),W.fillStyle="#22293677",s()<.34)for(let tt=0;tt<6;tt++)W.fillRect(J+6+tt*4,O+5,2,z*.36);s()<.23&&W.fillRect(J+pt-12,O+4,6,z-10),s()<.1&&(W.fillStyle="#fee4ab",W.fillRect(J+3,O+3,pt*.3,2)),J+=pt}O+=z}for(let O=0;O<65e3;O++)W.fillStyle=s()<.5?"#ffffff18":"#00000022",W.fillRect(s()*B,s()*B,s()*4,1)}),c=new ln({map:a,metalness:.43,roughness:.42,vertexColors:!0,side:jn}),l=new Le({vertexColors:!0,side:jn}),h,f,d,u=8688552,g=2568e3,x=13095385,m=1054243,p=16767644,y=11134719;function v(W){h=new Bn,h.name=W,f=[[],[]],d=[]}function _(W,B,O,z,J,pt=!1){let X=n(...B),tt=n(...O).sub(X).cross(n(...z).sub(X)).normalize(),At=new me(W),Tt=Math.abs(tt.x),vt=Math.abs(tt.y),Vt=Math.abs(tt.z);for(let Qt of J?[B,O,z,B,z,J]:[B,O,z]){let[U,wt,_t]=Qt;f[+pt].push(U,wt,_t,tt.x,tt.y,tt.z,...At.toArray(),(Tt>vt&&Tt>Vt?wt:U)*.127,(Vt>Tt&&Vt>vt?wt:_t)*.127)}}function A(){for(let W=0;W<2;W++){let B=new Oe,O=f[W];for(let[J,pt,X]of[["position",0,3],["normal",3,3],["color",6,3],["uv",9,2]]){let tt=new Float32Array(O.length/11*X);for(let At=0;At<O.length/11;At++)for(let Tt=0;Tt<X;Tt++)tt[At*X+Tt]=O[At*11+pt+Tt];B.setAttribute(J,new On(tt,X))}let z=new yn(B,W?l:c);z.name=W?"Windows":"Armor",h.add(z)}return h.userData.engines=d,h}function E(W,B,O,z,J,pt,X,tt=!1){let At=Array.from({length:8},(Tt,vt)=>[B+(vt&1?.5:-.5)*J,O+(vt&2?.5:-.5)*pt,z+(vt&4?.5:-.5)*X]);for(let Tt of[[0,2,3,1],[4,5,7,6],[0,4,6,2],[1,3,7,5],[2,6,7,3],[0,1,5,4]])_(W,...Tt.map(vt=>At[vt]),tt)}function w(W,B=!1,O=u){let z;for(let[J,pt,X,tt,At]of W){let Tt=[[-1,-.33],[-.67,-1],[.67,-1],[1,-.33],[1,.33],[.67,1],[-.67,1],[-1,.33]].map(([vt,Vt])=>B?[J,X+Vt*At,pt+vt*tt]:[pt+vt*tt,X+Vt*At,J]);if(z)for(let vt=0;vt<8;vt++){let Vt=(vt+1)%8;_([3,7].includes(vt)?g:[0,4].includes(vt)?x:O,z[vt],z[Vt],Tt[Vt],Tt[vt])}if(!z||J===W.at(-1)[0])for(let vt=1;vt<7;vt++)_(g,Tt[0],Tt[vt],Tt[vt+1]);z=Tt}}function I(W,B,O,z){d.push([W,B,O,z]);function J(pt,X,tt){return[W+z*X*i(t*pt/12),B+z*X*e(t*pt/12),O+z*tt]}for(let pt=0;pt<24;pt++){let X=pt+1,tt=pt+.72;for(let[At,Tt,vt,Vt,Qt]of[[1.16,-2.08,1.071,-.76,g],[1.071,-.76,1.09,-.69,u],[1.09,-.69,1.09,-.63,pt%3===0?p:x],[1.07,-.46,.97,.09,u],[.97,.09,.85,.12,g],[.85,.12,.81,.12,pt%2?y:x]])_(Qt,J(pt,At,Tt),J(tt,At,Tt),J(tt,vt,Vt),J(pt,vt,Vt),Qt===p||Qt===y);for(let[At,Tt,vt,Vt,Qt]of[[1.12,-3,1,-.6,u],[1,-.6,1.05,-.53,x],[1.05,-.53,.94,.06,g],[.94,.06,.8,.06,pt%3?x:g],[.8,.06,.72,-.28,y],[.72,-.28,.61,.04,g],[.61,.04,.01,.04,16777215]])_(Qt,J(pt,At,Tt),J(X,At,Tt),J(X,vt,Vt),J(pt,vt,Vt),Qt===y||Qt===16777215)}}function S(W,B,O,z,J,pt,X=0){for(let tt=W;tt<B;tt+=J){if(s()<.34)continue;let At=J*(.16+s()*.75),Tt=s()<.17?y:s()<.48?p:16774111;X?_(Tt,[z,O,tt],[z,O+pt,tt],[z,O+pt,tt+At],[z,O,tt+At],!0):_(Tt,[tt,O,z],[tt+At,O,z],[tt+At,O+pt,z],[tt,O+pt,z],!0)}}v("Horizon"),w([[-13,0,0,.16,.18],[-9,0,.08,2,.91],[-3,0,.18,4.1,1.83],[4,0,.2,4.8,2.1],[8,0,.5,3.8,1.44],[9,0,.6,2,.96]]);for(let W of[-1,1]){let B=[[0,-12,8,0,2],[4,-8,7,.12,1.58],[8,-4,5,.18,1.16],[13,.4,5.2,.36,.7],[18,3.1,6.6,.98,.48],[22,5.4,8,1.68,.31],[24,7.1,8.6,2.16,.1]];for(let O=1;O<B.length;O++){let z=B[O-1],J=B[O],pt=(X,tt,At)=>{let[Tt,vt,Vt,Qt,U]=z.map((wt,_t)=>wt+(J[_t]-wt)*X);return[Tt*W,Qt+At*U,vt+(Vt-vt)*tt]};for(let X of[-1,1]){for(let[tt,At,Tt,vt,Vt]of[[0,.1,.08,.55,x],[.1,.45,.55,1,u],[.45,.82,1,.76,u],[.82,.97,.76,.38,x],[.97,1,.38,.24,g]]){_(Vt,pt(0,tt,X*Tt),pt(1,tt,X*Tt),pt(1,At,X*vt),pt(0,At,X*vt));for(let Qt=0;Qt<4;Qt++){let U=Qt*.25+.007,wt=U+.231;_(s()<.5?6714758:10332847,pt(U,tt,X*(Tt+.035)),pt(wt,tt,X*(Tt+.035)),pt(wt,At,X*(vt+.035)),pt(U,At,X*(vt+.035)))}}_(u,pt(0,.965,X*.41),pt(1,.965,X*.41),pt(1,1.04,X*.26),pt(0,1.04,X*.26))}_(m,pt(0,1,-.24),pt(1,1,-.24),pt(1,1,.24),pt(0,1,.24)),_(u,pt(0,0,-.08),pt(1,0,-.08),pt(1,0,.08),pt(0,0,.08));for(let X=0;X<36;X++){let tt=X/36,At=tt+.022;X%4===0&&_(u,pt(tt,1.01,-.24),pt(tt+.009,1.01,-.24),pt(tt+.009,1.01,.24),pt(tt,1.01,.24));for(let Tt of[-.14,0,.13])s()<.66&&_(s()<.73?p:16775150,pt(tt,1.002,Tt),pt(At,1.002,Tt),pt(At,1.002,Tt+.065),pt(tt,1.002,Tt+.065),!0)}}for(let O=0;O<5;O++){let z=(.77+O*1.52)*W,J=10.3-O*.97,pt=.62-O*.12,X=.81-O*.064;w([[J-9,z*.72,pt,.2,.34],[J-4,z,pt,X*1.32,X*1.38],[J-.67,z,pt,X,X]],!1,g),I(z,pt,J,X)}for(let O=0;O<260;O++){let z=s()*6+.26,J=s()*9-4,pt=2.14-z*.16+.16*i(J*.49);E(s()<.38?g:u,z*W,pt,J,.08+s()*.29,s()*.34,.16+s()*.94),s()<.29&&E(p,z*W,pt+.18,J,.07,.04,.15,!0)}for(let O=0;O<3;O++){let z=1.85-O*.44;E(g,W*z*.5,2.5+O*.32,1,z,.34,3-O*.42),S(W<0?-z:0,W<0?0:z,2.52+O*.32,2.502-O*.21,.13,.062)}for(let O=0;O<8;O++)E(u,W*(.18+s()*.8),3.4,.5+s(),.029,s()*1.85,.03)}for(let W of[-1,1]){for(let B=0;B<16;B++){let O=W*(8.3+B*.243),z=1.335-.023*B,J=1.48+B*.094;E(g,O,z,J,.184,.12,.98),E(u,O,z+.05,J,.145,.06,.79),E(B%4===0?p:g,O,z+.06,J+.52,.12,.055,.044,B%4===0)}for(let B=0;B<6;B++)E(g,W*(.79+B*.39),2.29,4.84,.24,.18,1.62),E(x,W*(.79+B*.39),2.38,4.86,.15,.025,1.37)}let b=A();v("Vesper"),w([[-9,0,0,.07,.08],[-5,0,0,1.16,.89],[-1,0,0,1.65,1.44],[5,0,0,1.8,1.7],[6,0,0,1.4,1.4]]);for(let W of[-1,1]){for(let B of[-1,1])w([[-8,0,.15*B,.21,.08],[-2,0,.83*B,1.72,.47],[4,0,1.1*B,1.94,.67],[5.6,0,1.16*B,1.33,.45]]),w([[-2,W*.64,B*1,.1,.16],[3,W*1.3,B*1.8,.27,.92],[7,W*2.6,B*3,.09,.25],[8,W*2.89,B*3.36,.03,.05]],!1,u);for(let B=0;B<24;B++){let O=-5+B*.43,z=(1.23+Math.min(B*.048,.61))*W;E(m,z,0,O,.18,1,.44),E(x,z*1.064,0,O,.09,1,.062);for(let J=-2;J<=2;J++)s()<.75&&E(s()<.34?16774889:p,z+W*.104,J*.16,O+.19,.02,.076,.29,!0)}for(let B=-1;B<=1;B++)I(W*.82,B*.99,6.55-Math.abs(B)*.28,.52)}I(0,0,6.88,.44);for(let W of[-1,1]){for(let B=0;B<22;B++){let O=-1+B*.26;E(B%5?g:x,W*.718,1.39+B*.023,O,.51,.082,.15),E(B%4?u:g,W*1.694,.638,O,.14,.13,.19)}for(let B=0;B<7;B++)E(p,W*.18,1.761,2.15+B*.19,.08,.078,.11,!0)}let L=A();v("Kestrel"),w([[-5,0,0,.04,.04],[-2,0,0,.49,.43],[1.7,0,0,.77,.66],[3.1,0,0,.53,.52]],!1,x),w([[-2.71,0,.34,.06,.1],[-1,0,.56,.35,.36],[.43,0,.56,.45,.26],[1.1,0,.51,.23,.07]],!1,m);for(let W of[-1,1]){w([[0,.12,0,2.45,.3],[2*W,1.25,0,1.36,.17],[5*W,3.84,-.72,.57,.095],[5.42*W,4.78,-.93,.03,.025]],!0,x),w([[0,1.8,-.23,.72,.13],[W*1.24,2.68,-.99,.32,.07],[W*2.9,4.26,-2.47,.04,.021]],!0,u),E(y,W*4.94,-.65,4.32,.25,.062,.07,!0);for(let B=0;B<7;B++)E(g,.64*W,.16,.3+B*.21,.29,.27,.089)}w([[.5,0,.53,.15,.1],[1.82,0,1.22,.12,.91],[3.14,0,1.67,.075,.69],[3.44,0,2.34,.03,.04]],!1,g),I(0,0,3.54,.69);for(let W of[-1,1]){for(let B=0;B<11;B++){let O=B*.13;E(B%4?u:x,W*.36,.49,1.15+O,.085,.086,.082)}E(u,W*.26,.78,-.85,.046,.04,.65),E(p,W*.49,.395,-.61,.035,.035,.36,!0);for(let B=0;B<4;B++){let O=2.35+B*.17,z=.169-.275*(O-2);_(B===1?14517831:g,[W*O,z,O*.87-1.44],[W*(O+.1),z-.027,O*.87-1.33],[W*(O+.1),z-.027,O*.87+.31],[W*O,z,O*.87+.24])}}for(let W of[-1,1]){for(let B=0;B<8;B++){let O=-1.74+B*.22;E(B%2?g:x,.457*W,.238,O,.078,.078,.13)}for(let[B,O,z,J,pt,X]of[[-2.71,-1,.44,.92,.045,.28],[-1,.43,.92,.82,.28,.34],[.43,1.1,.82,.58,.34,.21]])_(x,[W*pt,z+.014,B],[W*(pt-.048),z+.014,B],[W*(X-.048),J+.014,O],[W*X,J+.014,O]);for(let B=0;B<8;B++){let O=.64+B*.14,z=.12+O*.565,J=.31-.065*O;_(g,[O*W,J,z-.34],[(O+.086)*W,J-.005,z-.29],[(O+.086)*W,J-.005,z+.68],[O*W,J,z+.62])}}for(let W of[-1,.43])E(u,0,W<0?.918:.82,W,W<0?.56:.69,.047,.063);let K=A();for(let W=0;W<6400*3;W++)s();let st=[];function ot(W,B,O,z,J,pt,X,tt=1){let At=n(10*B,10*(O-2),10*(z-55)),Tt=10*J,vt=new Gn().setFromEuler(new In(.035,pt,X)),Vt=new Ie().compose(At,vt,n(Tt,Tt,Tt)),Qt=W===b?n(23,2.45,11.3):W===L?n(2.4,2.1,8):n(4,.88,4.2);Qt.multiplyScalar(Tt).addScalar(12),st.push({type:W,position:At,matrix:Vt,bright:tt,scale:Tt,inv:vt.invert(),radii:Qt,reach:Math.max(...Qt.toArray())})}ot(b,0,0,0,1,-.16,-.08),ot(L,-14,-7,15,.73,.22,.13),ot(L,19,-8,3,.81,-.79,-.24),ot(K,10,-6,21,.56,-.2,.29),ot(K,-19,5,4,.33,.22,-.4),ot(b,-48,-8,-59,.7,.52,.07),ot(b,24,10,-55,.52,.15,.08);for(let W=0;W<47;W++){let B=(s()-.5)*128,O=(s()-.62)*52,z=-18-s()*78;Math.abs(B)<19&&Math.abs(O)<9&&(O-=17),ot(W%3?K:L,B,O,z,.14+s()*.45,s()*1.52-.83,s()*.89-.46,1.6)}let mt=new Bn,$=[],ut=[];for(let W of[b,L,K]){let B=st.filter(O=>O.type===W);for(let O of W.children){let z=new Yo(O.geometry,O.material,B.length);z.name=W.name+" / "+O.name,B.forEach((J,pt)=>z.setMatrixAt(pt,J.matrix)),mt.add(z)}for(let O of B)for(let[z,J,pt,X]of W.userData.engines)$.push(...n(z,J,pt+X*.27).applyMatrix4(O.matrix).toArray()),ut.push(7.6*O.scale*X)}let j=new Oe;j.setAttribute("position",new oe($,3)),j.setAttribute("diameter",new oe(ut,1));let Ct={value:900};return mt.add(new Ds(j,new Sn({uniforms:{height:Ct},transparent:!0,blending:vi,depthWrite:!1,vertexShader:`attribute float diameter;uniform float height;
   void main(){vec4 c=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*c;
    gl_PointSize=clamp(diameter*height*.5*projectionMatrix[1][1]/max(.1,-c.z),2.,230.);}`,fragmentShader:`void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;
    vec3 blue=vec3(.15,.39,1.)*pow(1.-d,3.)+vec3(.8,.95,1.)*exp(-d*d*14.);
    gl_FragColor=vec4(blue,1.);}`}))),{group:mt,ships:st,height:Ct}}var ms=(...n)=>new F(...n),ig=[[0,2,35],[0,2,20],[0,7,2],[-5,8,-19],[-19,5,-39],[-36,4,-47],[-48,1,-26],[-38,3,-3],[-25,5,19],[-12,3,41]],rg=ms(0,2,55);function sg(n,t,e,i,r,s){let o=new Bn,a=new Bn;n.add(o),t.add(a);let c=new yn(new tr(318,180,112),new Sn({uniforms:{cloud:{value:e.clouds},land:{value:e.earth}},vertexShader:"varying vec2 v;varying vec3 n,p;void main(){v=uv;n=normalMatrix*normal;p=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(p,1.);}",fragmentShader:`varying vec2 v;varying vec3 n,p;uniform sampler2D cloud,land;
void main(){
vec3 N=normalize(n);float f=max(0.,dot(N,normalize(-p)));vec2 t=v*vec2(1.,1.)+vec2(.1,0.);
float c=texture2D(cloud,t).r*.64+texture2D(cloud,fract(t*4.)).r*.42+texture2D(cloud,fract(t*17.)).r*.28+texture2D(cloud,fract(t*37.)).r*.16;
float g=texture2D(land,v).g;
vec3 col=mix(vec3(.026,.075,.18),vec3(.14,.23,.34),g*.74);
col=mix(col,vec3(.54,.68,.84),min(1.,c));
float s=dot(N,normalize(vec3(-.56,.85,-.48)));
col*=.18+.69*smoothstep(-.15,.86,s);
col+=vec3(.085,.24,.52)*exp(-f*7.)+vec3(.29,.63,.98)*exp(-f*27.);
col+=vec3(.95,.52,.28)*pow(max(0.,dot(N,normalize(vec3(-.23,.9,.37)))),29.)*(.15+c)*.48;
gl_FragColor=vec4(col,1.);}`}));c.position.set(0,-350,-294),c.rotation.set(1.63,-1.03,.21),c.material.uniforms.cloud.value.wrapS=Sr;let l=new yn(new tr(332,128,96),new Sn({transparent:!0,depthWrite:!1,side:Zn,blending:vi,vertexShader:"varying vec3 origin;varying vec3 v; void main(){origin=modelViewMatrix[3].xyz;v=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(v,1.);}",fragmentShader:"varying vec3 origin;varying vec3 v;void main(){float d=length(cross(normalize(v),origin))-318.;gl_FragColor=vec4(.15,.49,1.,exp(-abs(d)*.32)*.68);}"}));l.position.copy(c.position),a.add(l),a.add(c);let h=new Oe,f=[],d=45371;for(let $=0;$<4200*3;$++)d=d*16807%2147483647,f.push((d/2147483647-.5)*230);h.setAttribute("position",new oe(f,3));let u=new Ds(h,new Sn({transparent:!0,depthWrite:!1,blending:vi,vertexShader:`varying float a;
   void main(){
    vec3 d=mod(position-cameraPosition+115.,230.)-115.;
    float r=length(d);
    a=.52*smoothstep(3.,20.,r)*(1.-smoothstep(55.,110.,r));
    gl_Position=projectionMatrix*viewMatrix*vec4(d+cameraPosition,1.);
    gl_PointSize=clamp(58./max(1.,r),1.,2.3);
   }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.48,.68,1.,a);}"}));u.frustumCulled=!1,o.add(u);let g=new wr(37,.55,6,21,.437),x=ig.map(($,ut)=>{let j=new Bn;j.position.copy(ms(...$).sub(rg).multiplyScalar(10)),j.lookAt(ut?ms(...ig[ut-1]).sub(rg).multiplyScalar(10):ms());let Ct=new Le({color:8580607});for(let W=0;W<12;W++){let B=new yn(g,Ct);B.rotation.z=W*Math.PI/6,j.add(B)}return o.add(j),{g:j,mat:Ct,n:ms(0,0,1).applyQuaternion(j.quaternion)}}),m,p=0,y=0,v=!1,_=ms(),A=ms(),E=ms(),w=new Gn,I=ms();function S(){x.forEach(({g:$,mat:ut},j)=>{$.visible=j===p||j===(p+1)%x.length,ut.color.setHex(j===p?7533311:2651276)})}function b($,ut=0){v=$,$&&!m&&(m=ng(),o.add(m.group)),o.visible=$,a.visible=$&&ut===0,i.visible=!a.visible}function L($,ut){o.position.copy($),o.quaternion.copy(ut),w.copy(ut).invert(),a.quaternion.copy(ut),p=0,y=0,S()}function K($,ut,j){if(!v)return $.addScaledVector(ut,j),!1;A.copy($).sub(o.position).applyQuaternion(w),E.copy(A).addScaledVector(_.copy(ut).applyQuaternion(w),j);for(let J of m.ships)if(_.copy(E).sub(J.position),!(_.lengthSq()>J.reach*J.reach)&&I.copy(_).applyQuaternion(J.inv).divide(J.radii).lengthSq()<1)return $.addScaledVector(_.normalize().applyQuaternion(o.quaternion),1.6),ut.setScalar(0),r("\u63A5\u8FD1\u8230\u4F53 \xB7 \u81EA\u52A8\u5236\u52A8","Proximity brake \xB7 Fleet vessel"),!0;$.copy(E).applyQuaternion(o.quaternion).add(o.position);let{n:Ct,g:W}=x[p],B=W.position,O=Ct.dot(_.copy(A).sub(B)),z=Ct.dot(_.copy(E).sub(B));return O*z<=0&&O!==z&&_.copy(A).lerp(E,O/(O-z)).distanceTo(B)<37&&(p=(p+1)%x.length,p||y++,S(),p===2?r("\u901A\u8FC7 2 / 10 \xB7 \u62AC\u9AD8\u673A\u5934","2 / 10 \xB7 Pitch up"):r(p?"\u901A\u8FC7\u5BFC\u822A\u73AF "+p+" / 10":"\u5B8C\u6210\u7B2C "+y+" \u5708",p?"Gate cleared \xB7 "+p+" / 10":"Lap "+y+" complete"),s(458,p?990:1480,.26,.067)),!1}let st=ms();function ot(){return st.copy(x[p].g.position).applyQuaternion(o.quaternion).add(o.position)}function mt($,ut,j,Ct){if(!v)return;let W=ot(),B=_.copy(W).project(ut),O=B.z>1,z=B.x*(O?-1:1),J=-B.y*(O?-1:1);if(O||Math.abs(z)>.76||Math.abs(J)>.5){let pt=Math.atan2(J*Ct,z*j||1);$.save(),$.translate(j*(.5+.365*Math.cos(pt)),Ct*(.5+.218*Math.sin(pt))),$.rotate(pt),$.fillStyle="#76f6ff",$.beginPath(),$.moveTo(12,0),$.lineTo(-8,-8),$.lineTo(-4,0),$.lineTo(-8,8),$.fill(),$.restore()}}return b(!1),{reset:L,move:K,display:b,next:ot,hud:mt,get stage(){return p},get laps(){return y},get active(){return v},updateHeight($){m&&(m.height.value=$)}}}function og(n,t,e){let i=x=>Math.min(1,Math.max(-1,x)),r=(x,m=.07)=>Math.abs(x)<m?0:i(Math.sign(x)*(Math.abs(x)-m)/(1-m)),s=new Map,o=["helm","aim","pitch"].map(x=>({el:n(x+"Pad"),id:x,x:0,y:0}));function a(x,m,p,y){let v=x.el.dataset.active;x.x===m&&x.y===p&&v===String(y)||(x.x=m,x.y=p,x.el.dataset.active=String(y),x.el.style.setProperty("--x",m),x.el.style.setProperty("--y",p))}function c(x){let m=s.get(x.pointerId);if(!m)return!1;let p=m.p.id==="pitch"?0:(x.clientX-m.x)/m.size,y=(m.y-x.clientY)/m.size,v=Math.max(1,Math.hypot(p,y));return a(m.p,r(p/v),r(y/v),!0),!0}function l(x){let m=s.get(x.pointerId);return m?(s.delete(x.pointerId),m.p.held=!1,a(m.p,0,0,!1),!0):!1}function h(x,m,p){let y=o[x];if(!t()||y.held)return;e(),m.preventDefault();let v=p||y.el,_=y.el.getBoundingClientRect(),A=p?m.clientX:_.left+_.width/2,E=p?m.clientY:_.top+_.height/2;v.setPointerCapture(m.pointerId),y.held=!0,s.set(m.pointerId,{p:y,x:A,y:E,size:p?Math.max(44,Math.min(106,innerHeight*.114)):_.height*.365}),c(m)}o.forEach(({el:x},m)=>{x.onpointerdown=p=>h(m,p),x.onpointermove=c,x.onpointerup=x.onpointercancel=x.onlostpointercapture=l,x.oncontextmenu=p=>p.preventDefault()});let f=!1,d={yaw:0,thrust:0,pitch:0,x:0,y:0,fire:!1,boost:!1,brake:!1};function u(){let[x,m,p]=o,y=null;try{y=Array.from(navigator.getGamepads?.()||[]).find(b=>b&&b.mapping==="standard")}catch{}let v=r(y?.axes[0]??0,.15),_=-r(y?.axes[1]??0,.15),A=r(y?.axes[2]??0,.15),E=-r(y?.axes[3]??0,.15),w=!!y?.buttons[7]?.pressed,I=!!y?.buttons[6]?.pressed,S=!!y?.buttons[5]?.pressed;if(y||f){let b=(L,K,st,ot)=>{L.held||a(L,K,st,!!(ot||K||st))};b(x,v,_,!1),b(m,A,E,w),b(p,0,+!!y?.buttons[12]?.pressed-+!!y?.buttons[13]?.pressed,!1),f=!!y}return Object.assign(d,{yaw:x.x,thrust:x.y,pitch:p.y,x:m.x,y:m.y,fire:w||m.held,boost:S,brake:I}),d}function g(){s.clear();for(let x of o)x.held=!1,a(x,0,0,!1);Object.assign(d,{yaw:0,thrust:0,pitch:0,x:0,y:0,fire:!1,boost:!1,brake:!1})}return g(),{sample:u,start:h,drag:c,release:l,reset:g,state:d}}var Gp={"\u8BF7\u5728\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u4E2D\u5F00\u542F\u786C\u4EF6\u52A0\u901F":"Enable hardware acceleration in a browser that supports WebGL 2.",\u6574\u8239:"Full ship",\u524D\u90E8\u8D27\u53C9:"Mandibles",\u9A7E\u9A76\u8231\u5916\u58F3:"Cockpit hull",\u88C5\u7532\u4E0E\u96F7\u8FBE:"Armor & dish",\u6563\u70ED\u9635\u5217:"Heat vents",\u79BB\u5B50\u5F15\u64CE:"Ion engines",\u8D77\u843D\u67B6:"Landing gear",\u89D2\u8272\u8DDF\u968F:"Follow",\u5168\u606F\u68CB\u684C:"Holo table",\u4F19\u4F34\u4E0E\u85CF\u54C1:"Crew & relics",\u98DE\u884C\u5458:"Pilot","\u4F19\u4F34\u4E0E\u85CF\u54C1\u3000L":"Crew & relics  L","\u8FD4\u56DE\u6B65\u884C\u3000L":"Back to deck  L","\u67E5\u770B\u98DE\u884C\u5458\u3000V":"Pilot view  V","\u8FD4\u56DE\u89D2\u8272\u3000V":"Back to crew  V",\u5F27\u5149:"Arc",\u94C6\u9489:"Rivet",\u53F8\u4EEA:"Herald",\u673A\u52A1\u8F66:"Droid",\u7184\u706D\u5149\u5251:"Sabers off",\u70B9\u4EAE\u5149\u5251:"Sabers on",\u524D\u90E8\u8D27\u68AF:"Freight lift",\u4E8C\u53F7\u524D\u8D27\u8231:"Cargo bay 02",\u9A7E\u9A76\u8231:"Cockpit",\u751F\u547D\u7EF4\u6301\u8231:"Life support",\u53F3\u8237\u6C14\u95F8:"Starboard airlock",\u767B\u8239\u5761\u9053:"Boarding ramp",\u4E09\u53F7\u540E\u8D27\u8231:"Cargo bay 03",\u5DE5\u7A0B\u63A7\u5236\u5BA4:"Engineering",\u8D85\u7A7A\u95F4\u5F15\u64CE\u8231:"Hyperdrive",\u9003\u751F\u8231:"Escape pod",\u8239\u5458\u8231\u4E0E\u53A8\u623F:"Crew & galley",\u76E5\u6D17\u4E0E\u6C34\u5FAA\u73AF:"Water systems",\u5DE6\u8237\u6C14\u95F8:"Port airlock",\u52A8\u529B\u6838\u5FC3\u8231:"Power core",\u901A\u8BAF\u4E0E\u7535\u8DEF\u8231:"Communications",\u4E00\u53F7\u524D\u8D27\u8231:"Cargo bay 01",\u4E3B\u7532\u677F:"Main deck",\u4E3B\u4F11\u606F\u8231:"Main lounge",\u4E2D\u592E\u7AD6\u4E95:"Central shaft",\u4E0A\u5C42\u89C2\u5BDF\u4F4D:"Upper station",\u4E0B\u5C42\u89C2\u5BDF\u4F4D:"Lower station",\u73AF\u5ECA\u5DE1\u6E38:"Tour the ring",\u73AF\u5F62\u8D70\u5ECA:"Ring corridor",\u9A7E\u9A76\u8231\u901A\u9053:"Cockpit access","\u25B2   BOW   /   \u8230\u9996":"\u25B2   BOW",\u8BF7\u79FB\u52A8\u4E00\u6B65\u540E\u91CD\u8BD5:"Move a step and try again",\u505C\u6B62\u884C\u8D70:"Stop",\u8FD4\u56DE\u4E3B\u7532\u677F:"Main deck","\u5165\u5EA7\u9A7E\u9A76  F":"Take seat  F",\u524D\u5F80\u9A7E\u9A76\u8231:"To cockpit",\u7B2C\u4E09\u4EBA\u79F0:"Third person",\u7B2C\u4E00\u4EBA\u79F0:"First person",\u9A7E\u9A76\u53F0:"Console",\u8C03\u8282\u89C2\u5BDF\u8231\u7167\u660E:"Station lights",\u5173\u95ED\u5168\u606F\u56FE:"Hide hologram",\u542F\u52A8\u5168\u606F\u56FE:"Show hologram",\u964D\u4E0B\u8D27\u68AF:"Lower lift",\u5347\u8D77\u8D27\u68AF:"Raise lift",\u5207\u6362\u5761\u9053\u5F15\u5BFC\u706F:"Ramp lights",\u5408\u4E0A\u8D27\u7BB1:"Close crate",\u6253\u5F00\u8D27\u7BB1:"Open crate",\u6C14\u5BC6\u81EA\u68C0:"Seal test",\u6062\u590D\u611F\u5E94:"Auto doors",\u4FDD\u6301\u8231\u95E8\u5F00\u542F:"Hold door open",\u5168\u606F\u8239\u4F53\u5DF2\u542F\u52A8:"Hologram on",\u5168\u606F\u8239\u4F53\u5DF2\u5173\u95ED:"Hologram off",\u8D27\u7BB1\u5DF2\u89E3\u9501:"Crate unlocked",\u8D27\u7BB1\u5DF2\u5408\u62E2:"Crate closed",\u6C14\u5BC6\u81EA\u68C0\u8FDB\u884C\u4E2D:"Testing seal",\u4FDD\u6301\u5F00\u542F:"Held open",\u5168\u8239\u5E38\u5F00\u4E2D:"All doors open",\u6C14\u5BC6\u6B63\u5E38:"Seal intact",\u8D27\u68AF\u4E0A\u884C:"Lift rising",\u8D27\u68AF\u4E0B\u884C:"Lift descending",\u767B\u8239\u5F15\u5BFC\u5DF2\u5173\u95ED:"Ramp lights off","\u767B\u8239\u65B9\u5411 \xB7 \u8DDF\u968F\u84DD\u706F":"Boarding \xB7 Follow blue lights","\u79BB\u8239\u65B9\u5411 \xB7 \u8DDF\u968F\u7425\u73C0\u706F":"Exit \xB7 Follow amber lights",\u673A\u52A1\u8F66\u5F00\u59CB\u5DE1\u903B:"Droid on patrol",\u673A\u52A1\u8F66\u6B63\u5728\u8DDF\u968F:"Droid following",\u673A\u52A1\u8F66\u539F\u5730\u5F85\u547D:"Droid standing by","\u7784\u51C6\u955C \xB7 2 \u500D":"Optics \xB7 2\xD7","\u7784\u51C6\u955C \xB7 \u6807\u51C6":"Optics \xB7 1\xD7","\u5C04\u51FB\u53F0 \xB7 \u8FD4\u56DE\u6B63\u524D\u65B9":"Gunner \xB7 Centering","\u9A7E\u9A76\u4F4D T":"Pilot  T","\u5C04\u51FB\u53F0 T":"Gunner  T","\u80A9\u540E\u89C6\u89D2 V":"Shoulder  V","\u7B2C\u4E00\u4EBA\u79F0 V":"First person  V","\u5C04\u51FB\u53F0\u5DF2\u63A5\u7BA1\u3000\xB7\u3000V \u67E5\u770B\u89D2\u8272\u3000\xB7\u30001 \u2013 4 \u62E8\u6746":"In control \xB7 V for view \xB7 1\u20134 for switches",\u5DF2\u8FD4\u56DE\u9A7E\u9A76\u4F4D:"Back in the cockpit",\u8FDB\u5165\u7AD6\u4E95:"Entering the shaft",\u6CBF\u68AF\u4E0B\u964D:"Climbing down",\u6CBF\u68AF\u6500\u5347:"Climbing up",\u8E0F\u4E0A\u5E73\u53F0:"Onto the platform",\u5165\u5EA7:"Taking a seat",\u63E1\u6746:"Taking the controls",\u62E8\u52A8\u5F00\u5173:"Flipping switches",\u8BAD\u7EC3\u5C04\u51FB:"Practice burst",\u63A5\u7BA1\u5C04\u51FB\u53F0:"Taking over",\u4E09\u8FDE\u53D1:"Burst",\u8FDE\u53D1:"Auto",\u8F85\u52A9:"Assist",\u624B\u52A8:"Manual",\u8FD8\u539F:"Zoom out",\u653E\u5927:"Zoom in",\u5F52\u4F4D\u4E2D:"Centering",\u56DE\u4E2D:"Center","\u9A7E\u9A76\u53F0\u3000/\u3000\u98DE\u884C\u5DF2\u6682\u505C":"Console  /  Paused","\u9A7E\u9A76\u53F0\u3000/\u3000\u505C\u9760":"Console  /  Docked","\u7EE7\u7EED\u98DE\u884C\u3000B":"Resume  B","\u79BB\u5F00\u63A7\u5236\u53F0\u3000B":"Back  B",\u62A4\u76FE\u8017\u5C3D:"Shields down",\u98DE\u884C\u6682\u505C:"Paused",\u91CD\u65B0\u51FA\u53D1:"Restart",\u7EE7\u7EED\u98DE\u884C:"Resume",\u51B7\u5374\u4E2D:"Cooling","\u51FB\u7834\u3000+1":"Hit  +1",\u8FFD\u5C3E\u89C6\u89D2:"Chase",\u540E\u6392\u89C6\u89D2:"Rear seat",\u73AF\u661F\u6E2F:"Orbital Port",\u7425\u73C0\u661F\u5E26:"Amber Belt",\u9752\u84DD\u53CC\u661F:"Azure Twins",\u5317\u5195\u661F\u4E91:"Corona Nebula",\u8DC3\u8FC1\u5F15\u64CE\u51B7\u5374\u4E2D:"Hyperdrive cooling down",\u8DC3\u8FC1\u5F15\u64CE\u5145\u80FD:"Charging hyperdrive",\u5DF2\u62B5\u8FBE:"Arrived",\u8DC3\u8FC1:"Jump",\u542F\u52A8\u4E0B\u4E00\u6BB5\u77ED\u7A0B\u8DC3\u8FC1:"Jump to the next sector",\u5165\u5EA7\u9A7E\u9A76\u540E\u53EF\u7528:"Take the pilot seat first",\u6CCA\u4F4D:"Docked",\u7532\u677F:"On deck",\u8231\u5185\u7167\u660E:"Lighting",\u591C\u822A:"Night",\u6807\u51C6:"Normal",\u68C0\u4FEE:"Service","\u8C03\u8282\u8231\u5185\u5DE5\u4F5C\u706F\uFF0C\u5F71\u54CD\u9A7E\u9A76\u8231\u4E0E\u6B65\u884C\u7532\u677F":"Set the brightness in the cockpit and on deck.",\u96F7\u8FBE\u91CF\u7A0B:"Radar range",\u6539\u53D8\u4E2D\u592E\u5706\u5F62\u96F7\u8FBE\u7684\u663E\u793A\u8303\u56F4:"Set the range of the center radar.",\u8F6C\u5411\u54CD\u5E94:"Steering",\u5E73\u7A33:"Smooth",\u7075\u654F:"Quick",\u6539\u53D8\u8F6C\u5411\u901F\u5EA6\u4E0E\u81EA\u52A8\u56DE\u6B63\u7684\u529B\u5EA6:"Adjust turning speed and how fast the controls return to center.",\u5DE1\u822A\u63A8\u529B:"Thrust",\u4F4E\u901F:"Low",\u5DE1\u822A:"Cruise",\u9AD8\u901F:"High",\u8BBE\u5B9A\u677E\u5F00\u52A0\u901F\u952E\u540E\u7684\u5DE1\u822A\u901F\u5EA6:"Set cruising speed after you release boost.",\u80FD\u6E90\u5206\u914D:"Power",\u5747\u8861:"Balanced",\u62A4\u76FE:"Shields",\u63A8\u8FDB:"Boost",\u9009\u62E9\u62A4\u76FE\u6062\u590D\u6216\u63A8\u8FDB\u50A8\u80FD\u4F18\u5148:"Prioritize shield recovery or boost recharge.",\u8109\u51B2\u6A21\u5F0F:"Fire mode",\u77ED\u70B9\u5C04:"Burst",\u5207\u6362\u865A\u6784\u5149\u675F\u7684\u8FDE\u53D1\u6216\u4E09\u6B21\u8109\u51B2:"Choose continuous fire or a three-pulse burst.",\u7784\u51C6\u8F85\u52A9:"Aim assist",\u5207\u6362\u8BAD\u7EC3\u65E0\u4EBA\u673A\u7684\u65B9\u5411\u8F85\u52A9:"Toggle tracking assistance for training drones.",\u98DE\u884C\u663E\u793A:"Display",\u7CBE\u7B80:"Minimal",\u5B8C\u6574:"Full",\u5207\u6362\u98DE\u884C\u6807\u8BB0\u4E0E\u8FB9\u7F18\u65B9\u5411\u63D0\u793A:"Toggle flight markers and offscreen indicators.",\u6307\u793A\u706F\u81EA\u68C0:"Lamp test","\u53F3\u4FA7 05 \u2013 08":"Right 05\u201308","\u5DE6\u4FA7 01 \u2013 04":"Left 01\u201304",\u6062\u590D\u9ED8\u8BA4:"Reset defaults",\u9884\u8BBE:"Preset","\u70B9\u51FB\u4EEA\u8868\u63A7\u4EF6\u3000\xB7\u30001 \u2013 8 \u4E3B\u63A7\u3000\xB7\u3000\u5E95\u6392\u4E3A\u5168\u8239\u7CFB\u7EDF":"Select a control \xB7 1\u20138 for main controls \xB7 Ship systems on the bottom row","\u6307\u793A\u706F\u81EA\u68C0\u3000\xB7\u3000\u77ED\u6682\u70B9\u4EAE\u6307\u793A\u706F\uFF0C\u4FDD\u6301\u6240\u6709\u8BBE\u7F6E":"Lamp test \xB7 Lights all indicators briefly and keeps your settings.",\u98CE\u673A:"FANS",\u5BFC\u706F:"PATH",\u8231\u95E8:"DOOR",\u8B66\u62A5:"ALRM",\u5C0F\u8F66:"BOT",\u6295\u5F71:"HOLO",\u7535\u53F0:"COM",\u7167\u660E:"LITE",\u5929\u7EBF:"DISH",\u822A\u706F:"NAV",\u8D27\u7BB1:"BAY",\u706F\u68C0:"TEST",\u5FAA\u73AF\u98CE\u673A:"Fans",\u5F3A\u51B7:"Max",\u8C03\u6574\u4E09\u5904\u98CE\u673A\u548C\u5EA7\u8231\u6563\u70ED\u901F\u5EA6:"Adjust the three fans and cockpit cooling.",\u73AF\u5ECA\u5F15\u5BFC:"Path lights",\u5173\u95ED:"Off",\u6D41\u52A8:"Chase",\u5E38\u4EAE:"Steady",\u67E5\u770B\u8D70\u5ECA\u5730\u677F\u4E24\u4FA7\u7684\u5F15\u5BFC\u706F:"Set the guide lights along the corridor floor.",\u611F\u5E94\u8231\u95E8:"Doors",\u81EA\u52A8:"Auto",\u5168\u5F00:"All open","\u7EDF\u4E00\u63A7\u5236 16 \u6247\u5185\u8231\u95E8\u5E76\u6E05\u9664\u5355\u95E8\u5E38\u5F00":"Set all 16 doors and clear individual overrides.",\u8B66\u62A5\u6F14\u7EC3:"Alarm",\u89E3\u9664:"Clear",\u6F14\u7EC3\u4E2D:"Drill",\u5207\u6362\u7EA2\u8272\u8231\u706F\u4E0E\u95F4\u6B47\u63D0\u793A\u97F3:"Toggle red lighting and the audible alert.",\u5DE1\u903B:"Patrol",\u8DDF\u968F:"Follow",\u5F85\u547D:"Stay","\u53EC\u56DE\u968F\u884C\u4F19\u4F34\uFF0C\u6216\u8BA9\u5B83\u505C\u7559\u3001\u7EE7\u7EED\u5DE1\u903B":"Call your droid, tell it to stay or send it on patrol.",\u6295\u5F71\u4E2D:"On",\u5728\u4E3B\u4F11\u606F\u8231\u6295\u5C04\u65CB\u8F6C\u7684\u8239\u4F53\u6A21\u578B:"Project a rotating ship model in the lounge.",\u8231\u5185\u7535\u53F0:"Radio",\u9759\u9ED8:"Mute",\u661F\u6E2F:"Starport",\u6DF1\u7A7A:"Space",\u5207\u6362\u4E24\u5957\u5408\u6210\u97F3\u4E50\u9891\u9053:"Choose between two onboard music channels.","\u4E0E\u9A7E\u9A76\u53F0 01 \u53F7\u65CB\u94AE\u8054\u52A8":"Linked to knob 01 in the cockpit.",\u5929\u7EBF\u4F3A\u670D:"Dish",\u5F52\u4F4D:"Parked",\u626B\u63CF:"Scan",\u8F6C\u52A8\u8239\u4F53\u4E0A\u65B9\u7684\u5706\u789F\u5929\u7EBF:"Rotate the dish on top of the hull.",\u822A\u884C\u706F:"Nav lights",\u5F00\u542F:"On",\u5207\u6362\u5916\u58F3\u4E24\u8237\u7684\u8109\u51B2\u706F:"Toggle the pulsing lights on both sides of the hull.",\u8D27\u7BB1\u9501\u6263:"Crates",\u95ED\u5408:"Shut",\u90E8\u5206\u5F00\u542F:"Mixed","\u8054\u52A8\u4E00\u3001\u4E8C\u3001\u4E09\u53F7\u8D27\u8231\u7684\u5DE5\u5177\u7BB1\u76D6":"Control lids in cargo bays 01, 02 and 03.",\u6536\u8D77:"Up",\u653E\u4E0B:"Down","\u5728\u8239\u4F53\u5C55\u793A\u65F6\u6536\u653E\uFF0C\u8D77\u98DE\u65F6\u81EA\u52A8\u6536\u8D77":"Adjust on the hull view. The gear retracts on takeoff.","\u5DE1\u68C0\u5B8C\u6210\u3000/\u300012 \u8DEF\u54CD\u5E94":"Check complete  /  12 online"},ag="falcon.language",Hp=new URLSearchParams(location.search).get("lang"),Wp=n=>n==="en"||n==="zh",Xp;try{Xp=localStorage.getItem(ag)}catch{}var Pu=Wp(Hp)?Hp:Wp(Xp)?Xp:"en",Iu=new Map,lg=[],cg=n=>lg.push(n),po=()=>Pu==="en";function Ar(n){return Object.hasOwn(Gp,n)?Gp[n]:n.split(/(　| · )/).map(t=>t==="\u3000"?"  ":Gp[t]??t).join("")}var $n=n=>po()?Ar(n):n;function hg(n,t,{zh:e,en:i}){let r=po()?i:e;t==="text"?n.textContent!==r&&(n.textContent=r):n.getAttribute(t)!==r&&n.setAttribute(t,r)}function fg(n,t,e,i){let r=Iu.get(n);r||(r=new Map,Iu.set(n,r));let s=r.get(t);if(s&&s.zh===e&&s.override===i)return;let o={zh:e,en:i??Ar(e),override:i};r.set(t,o),hg(n,t,o)}var xe=(n,t,e)=>fg(n,"text",t,e),aa=(n,t,e,i)=>fg(n,t,e,i);function ug(){document.documentElement.lang=po()?"en":"zh-CN";for(let n of document.querySelectorAll(".locale"))n.lang=po()?"zh-CN":"en",n.title=po()?"Switch to Chinese":"\u5207\u6362\u4E3A\u82F1\u6587",n.setAttribute("aria-label",po()?"Switch to Chinese \xB7 \u4E2D\u6587":"\u5207\u6362\u4E3A\u82F1\u6587 \xB7 English"),n.querySelector("span").textContent=po()?"\u4E2D\u6587":"EN"}function xM(){Pu=po()?"zh":"en";try{localStorage.setItem(ag,Pu)}catch{}if(Wp(Hp))try{let n=new URL(location.href);n.searchParams.set("lang",Pu),history.replaceState(history.state,"",n)}catch{}ug();for(let[n,t]of Iu){if(!n.isConnected){Iu.delete(n);continue}for(let[e,i]of t)hg(n,e,i)}for(let n of lg)n()}function dg(){for(let n of document.querySelectorAll("[data-zh]"))xe(n,n.dataset.zh,n.textContent);for(let n of["title","aria-label","content"])for(let t of document.querySelectorAll("[data-zh-"+n+"]"))aa(t,n,t.getAttribute("data-zh-"+n),t.getAttribute(n));for(let n of document.querySelectorAll(".locale"))n.onclick=t=>{xM(),t.detail&&n.blur()};ug()}function pg({hold:n,group:t,mesh:e,box:i,disc:r,ring:s,line:o,add:a,ball:c,local:l,bake:h,cushion:f,label:d,flare:u,contact:g,machinery:x,gunDeck:m,tone:p}){let{PI:y,sin:v,cos:_,min:A,max:E}=Math,w=1383714,I=4541262,S=14273201,b=13471829,L=10791076,K=2584432,st=11166273,ot=16758098,mt=9369599,$=9015900,ut=(V,...at)=>i(V,...at,0,0,0,!0),j=[-1,1],Ct=["\u5F27\u5149","\u94C6\u9489","\u53F8\u4EEA","\u673A\u52A1\u8F66"],W=["OR-5","MT-4","VE-9","K-07"];function B(V){let at=new Bn,ft=t(at),Dt=t(at),Rt=[];if(at.name=W[V],V===0){Dt.position.y=.284,a(c,2503476,0,0,0,.269,.269,.269);for(let Mt=0;Mt<16;Mt++)l(0,0,0,0,()=>{for(let T of j)a(f,Mt%4===0?b:K,.068*T,.261,0,.12,.028,.088,0,0,-T*.218),i(I,.029*T,.277,0,.02,.007,.034),r(L,.094*T,.269,0,.008,.007);i(w,0,.268,0,.014,.024,.07)},y*Mt/8);for(let Mt of j){s(Mt*.159,0,0,.223,.013,L,0,y/2),r(I,.228*Mt,0,0,.147,.071,0,0,y/2),r(K,.266*Mt,0,0,.113,.027,0,0,y/2);for(let T=0;T<6;T++)l(.285*Mt,0,0,0,()=>i(b,0,.076,0,.012,.034,.018),T*y/3)}h(Dt);for(let Mt of j)r(w,Mt*.281,.284,0,.077,.048,0,0,y/2),r(b,Mt*.312,.284,0,.041,.017,0,0,y/2),o(L,[Mt*.29,.284,0],[Mt*.254,.562,0],.027),o(K,[Mt*.254,.562,0],[Mt*.118,.642,0],.027),o(3097665,[Mt*.282,.331,0],[Mt*.208,.57,.072],.012);h(at),ft.position.set(0,.653,.022),a(f,K,0,0,0,.44,.158,.227),a(f,w,0,0,.107,.407,.128,.062);for(let Mt of j){i(b,.219*Mt,0,0,.031,.111,.17);for(let T=0;T<4;T++)ut(mt,Mt*(.064+T*.026),.006,.145,.018,.048-T*.006,.009);o(L,[Mt*.149,.068,-.05],[Mt*.221,.169,-.112],.009),ut(ot,Mt*.221,.17,-.113,.026,.018,.023)}h(ft)}else if(V===1){for(let T of j){let q=t(at,T*.229,.151,0);a(f,w,0,0,0,.157,.262,.51);for(let et of[-.138,.138])r(I,0,0,et,.137,.162,0,0,y/2),r(L,T*.081,0,et,.092,.011,0,0,y/2),r(w,T*.093,0,et,.064,.017,0,0,y/2),r(st,T*.101,0,et,.032,.01,0,0,y/2);for(let et=-5;et<=5;et++)for(let it of j)i(I,0,it*.129,et*.041,.164,.031,.021);h(q);for(let et=0;et<2;et++){let it=t(q,T*.103,0,et?.138:-.138);for(let rt=0;rt<3;rt++)i(b,0,0,0,.011,.092,.015,y*rt/3);h(it),Rt.push(it)}}a(f,$,0,.382,0,.469,.429,.403);for(let T of j){a(f,I,T*.222,.472,0,.079,.442,.331);for(let q=0;q<7;q++)i(L,T*.269,.327+.039*q,0,.021,.02,.184)}i(w,0,.414,.204,.321,.235,.02);for(let T=0;T<4;T++)i(L,-.058,.353+.041*T,.221,.167,.021,.016);for(let T=0;T<3;T++)ut(T===2?ot:mt,.087,.349+.06*T,.224,.051,.029,.023);r(I,0,.616,0,.135,.134),h(at),ft.position.set(0,.724,.02),a(f,S,0,0,0,.42,.249,.313),i(w,0,.005,.148,.367,.19,.039);for(let T=-1;T<=1;T++)r(b,T*.106,.015,.179,.048,.045,y/2),r(w,T*.106,.015,.205,.039,.018,y/2),r(T===0?ot:7847595,T*.106,.015,.218,.026,.012,y/2,0,0,!0);i($,0,.135,0,.44,.036,.325);for(let T=-2;T<=2;T++)i(I,T*.067,.156,0,.032,.013,.256);h(ft);let Mt=t(at,-.255,.488,0);o(L,[0,0,0],[-.085,.265,.043],.031),o($,[-.085,.265,.043],[-.019,.327,.185],.031);for(let T of j)o(b,[-.019,.327,.185],[T*.041-.019,.344,.252],.014);r(w,-.089,.267,.043,.063,.048,0,0,y/2),h(Mt),Rt.push(Mt)}else{let Mt=t(at,0,.761,0);a(f,w,0,.133,0,.257,.316,.197),a(f,st,0,.312,0,.426,.327,.24),a(f,13140817,0,.275,.122,.29,.236,.076),i(w,0,.287,.166,.223,.086,.018);for(let T=0;T<8;T++)ut(T%3?ot:mt,-.085+.024*T,.289,.178,.013,.043,.011);for(let T=0;T<4;T++)r(T%2?w:b,0,.043+T*.032,0,.155,.026);for(let T of j){for(let q=0;q<4;q++)o(q%2?b:I,[T*.15,.349,.12],[T*(.109-.021*q),.462,.128],.012);r(w,T*.236,.368,0,.074,.094,0,0,y/2)}r(I,0,.513,0,.076,.102),h(Mt);for(let T of j){let q=t(at,T*.108,.796,0),et=t(q,0,-.341,0);a(f,st,0,-.144,0,.146,.289,.161);for(let Pt of j)o(L,[Pt*.052,-.15,.064],[Pt*.052,-.314,.052],.013);h(q),r(w,0,0,0,.073,.171,0,0,y/2),a(f,b,0,-.194,0,.119,.284,.124),a(f,w,0,-.392,.045,.166,.109,.249),i(st,0,-.35,.092,.151,.066,.158),h(et);let it=t(Mt,T*.273,.365,0),rt=t(it,0,-.285,0);a(f,b,0,-.118,0,.114,.276,.125),r(I,0,-.263,0,.044,.136,0,0,y/2),h(it),a(f,st,0,-.119,0,.097,.186,.104),r(L,0,-.231,0,.038,.078),a(f,b,0,-.274,.008,.094,.087,.055);for(let Pt=-1;Pt<=1;Pt++)i(I,Pt*.031,-.343,.014,.021,.091,.027,-.216);h(rt),Rt.push({s:T,leg:q,knee:et,arm:it,elbow:rt})}ft.position.set(0,1.408,0),a(f,st,0,0,0,.339,.268,.252),a(f,b,0,.086,.031,.422,.075,.261),a(f,w,0,.006,.111,.368,.122,.069);for(let T=-5;T<=5;T++)ut(T%3?6808019:16767637,T*.026,.009,.149,.015,.023+.031*Math.abs(_(T)),.008);for(let T of j)r(I,T*.183,-.027,0,.075,.041,0,0,y/2),r(b,T*.214,-.027,0,.048,.028,0,0,y/2);for(let T=-3;T<=3;T++)i(w,T*.024,-.095,.134,.011,.044,.009);h(ft)}function Ot(Mt,T=0,q=0,et=0){if(ft.rotation.set(.063*v(Mt*2.14)+.198*et,.337*v(Mt*.94),.052*v(1.39*Mt)),V||(Dt.rotation.x=T/.287+.033*v(Mt*2)),V===1&&(Rt.slice(0,4).forEach(it=>it.rotation.x=T/.111),Rt[4].rotation.x=.362*v(Mt*1.39)+.329*et),V===2)for(let{s:it,leg:rt,knee:Pt,arm:N,elbow:Y}of Rt){let St=it===1?E(0,v(.86*Mt)+.19)*.814:0,Lt=q*v(T*6)*it;rt.rotation.x=.511*Lt,Pt.rotation.x=.716*E(0,-Lt),N.rotation.x=-.29+.396*Lt-.756*St,N.rotation.z=it*(.167+.595*St),Y.rotation.x=-.49-1.635*St,Y.rotation.z=it*.233*v(6*Mt)*St}}return{root:at,animate:Ot}}let O=1.142,z=t(n,4.318*v(O),.137,-4.318*_(O));z.rotation.y=-O;for(let V=-1;V<=1;V++){i(I,V*.913,1.226,-.286,.897,2.411,.155),i(w,V*.913,1.222,-.19,.835,2.264,.064);for(let at=0;at<13;at++)i(3290938,V*.913,.19+at*.164,-.143,.779,.013,.02);ut(16768934,V*.913,2.28,.042,.656,.03,.03),i(I,V*.913,2.336,.044,.899,.098,.575)}for(let V=0;V<3;V++){let at=(V-1)*.832;r(w,at,.131,.078,.362,.225),r(L,at,.242,.078,.371,.029),s(at,.26,.078,.358,.009,b),d(z,W[V],at,.14,.452,.387,.081)}h(z);let J=t(z,-.53,1.733,.116);a(c,9039359,0,0,0,.111,.111,.111,0,0,0,!0);for(let V=0;V<3;V++){let at=.209+V*.092;a(new wr(at,.003,6,72),8832721,0,0,0,1,1,1,.46*V,.61*V,0,!0),a(c,V%2?ot:mt,at,0,0,.026,.026,.026,0,0,0,!0)}h(J);let pt=t(z,.139,1.481,.028);a(c,12167059,0,0,0,.118,.118,.118);for(let V=0;V<6;V++)l(0,0,0,V*y/3,()=>{r(w,0,0,.115,.032,.019,y/2),r(16739654,0,0,.128,.016,.013,y/2,0,0,!0)});h(pt);let X=[];for(let V of j){let at=V*1.289,ft=V>0?10643450:6414079;i(I,at,1.148,.069,.108,2.15,.131),r(L,at,.694,.18,.036,.285);for(let Mt=0;Mt<7;Mt++)r(w,at,.57+.032*Mt,.18,.041,.018);let Dt=e(z,new kn(.016,.017,1.263,18),new Le({color:15663103}),at,1.459,.18),Rt=e(z,new kn(.026,.026,1.262,18),new Le({color:ft,transparent:!0,opacity:.64,depthWrite:!1}),at,1.459,.18),Ot=[];for(let Mt=0;Mt<17;Mt++)Ot.push(u(z,at,.84+.078*Mt,.186,ft,.229,.29));X.push({core:Dt,veil:Rt,dots:Ot})}h(z);let tt=new Hn(16769210,3.45,3.55);tt.position.set(0,2.265,1.162),z.add(tt);let At=[0,1,2].map(V=>{let at=B(V);return at.root.position.set((V-1)*.832,.264,.075),z.add(at.root),at}),Tt=x.rover,vt=t(Tt);for(let V of[...Tt.children])V!==vt&&vt.add(V);let Vt=t(Tt);Vt.rotation.y=y;let Qt=[0,1,2].map(B),U=t(m.scene,-.879,-1.23,.715);U.rotation.y=1.833;let wt=Tt.position.clone(),_t=0,D=0,H=!0,k=1,nt=0;function ht(V,at=!0){_t=V,vt.visible=V===3,V===3?Tt.add(vt):vt.removeFromParent(),Vt.clear(),U.clear(),V!==3&&Vt.add(Qt[V].root);let ft=V===3?vt.clone():Qt[V].root.clone();U.add(ft),U.scale.setScalar(V===2?.81:1.06),at&&(x.change("cart",1),p([635,256,412,360][V],[1120,479,701,614][V],.197,.04),p([958,365,579,510][V],[814,264,443,451][V],.292,.014,"triangle"))}ht(0,!1);function Bt(){H=!H,p(H?110:811,H?932:105,.489,.04)}function zt(V,at,ft,Dt){let Rt=Tt.position.distanceTo(wt);if(D+=Rt,wt.copy(Tt.position),nt+=((Rt>1e-4?1:0)-nt)*A(1,at*8),_t!==3&&Qt[_t].animate(V,D,nt,0),ft){At.forEach((Ot,Mt)=>Ot.animate(V,0,0,Mt===_t?.3:0)),J.rotation.y=V*.639,pt.rotation.y=-V*1.2,pt.position.y=1.553+.061*v(V*1.815),k+=((H?1:0)-k)*A(1,at*8);for(let{core:Ot,veil:Mt,dots:T}of X){for(let q of[Ot,Mt])q.scale.y=E(1e-4,k),q.position.y=.83+.63*k;T.forEach((q,et)=>q.visible=et<k*17)}}if(Dt!=null){let Ot=A(1,E(0,(Dt-5.632)/2.644));if(U.position.z=1.956-2.314*Ot,U.rotation.y=2.525-1.404*Ot+.152*v(Dt*2),U.rotation.z=.052*v(Dt*4),_t!==3){let Mt=Qt[_t];Mt.animate(Dt,1.23*Ot,+(Ot>0&&Ot<1),v(Dt*3));let T=[],q=[];Mt.root.traverse(et=>{et.isGroup&&T.push(et)}),U.children[0].traverse(et=>{et.isGroup&&q.push(et)}),q.forEach((et,it)=>et.quaternion.copy(T[it].quaternion))}}}function R(V,at,ft,Dt,Rt){let Ot=2.588*A(1.2,Rt);V.position.copy(z.localToWorld(new F(v(ft)*.872,1.39+Dt*.461,Ot))),V.lookAt(z.localToWorld(new F(0,1.18,0))),V.fov=A(111,E(63,Math.atan(.67/at)*360/y))*A(1,Rt),V.updateProjectionMatrix()}let M=new Pi;function G(V,at,ft){return M.setFromCamera({x:at,y:ft},V),At.findIndex(Dt=>M.intersectObject(Dt.root,!0).length)}return{choose:ht,update:zt,aim:R,exhibit:z,pick:G,lights:Bt,names:Ct,ids:W,get chosen(){return _t},get on(){return H}}}var{sin:ci,cos:mg,PI:Ln,min:la,max:Rl}=Math,Si=F,Pl=n=>la(1,Rl(0,n)),qp=n=>(n=Pl(n),n*n*(3-2*n)),Tn=(n,t,e)=>qp((n-t)/(e-t)),gs=(n,t,e)=>n+(t-n)*e,gg=new Si(0,-1,0),S4=new Si(0,1,0),Os=[-1,1];var fi=-1.25,Jr=.29,ca=10,mo=fi-Jr*ca,Ii=3290425,Cr=9802640,hi=1382686;var Lu=11565118;function xg({gunDeck:n,rig:t,suit:e,group:i,mesh:r,box:s,disc:o,ring:a,line:c,add:l,ball:h,local:f,bake:d,cushion:u,tex:g,tone:x}){let m=n.scene,p=i(m),y=i(m),v=i(m),_=i(m),A=i(m),E=i(m),w=e.clone();m.add(w);let I=D=>w.getObjectByName(D),S=I("Torso"),b=I("Helmet"),L=(D,H,k,nt,ht,Bt,zt)=>s(D,H,k,nt,ht,Bt,zt,0,0,0,!0),K=new ln({map:g.grating,color:8028294,roughness:.57,metalness:.43});function st(D,H,k,nt,ht){let Bt=new bn(k,nt),zt=Bt.attributes.uv;for(let R=0;R<4;R++)zt.setXY(R,zt.getX(R)*k*.8,zt.getY(R)*nt*.8);r(_,Bt,K,D,ht,H).rotation.x=-Ln/2,s(Ii,D,ht-.075,H,k,.135,nt)}st(0,-.55,5.3,2.19,fi),st(-1.18,1.72,2.93,2.36,fi),st(.64,1.3,4.42,3.24,mo),d(_);for(let D=-4;D<=3;D++){let H=mo+1.1+D*.416;s(D%2?3750200:4868162,.7,H,-.188,4.1,.414,.18);for(let k of Os){s(hi,.7+.72*k,H,-.056,.56,.346,.103),l(u,6511948,.7+.72*k,H,.008,.505,.306,.086),s(Ii,.7+k*1.213,H,.013,.298,.376,.121);for(let nt=-2;nt<=2;nt++)s(hi,.7+k*1.213,H+.054*nt,.078,.221,.028,.021)}}for(let D of Os){let H=.7+D*.303;c(Cr,[H,mo,.62],[H,fi+.24,.62],.043);for(let k=0;k<4;k++)c([hi,Lu,hi,Cr][k],[.7+D*(.428+k*.046),mo,.154],[.7+D*(.428+k*.046),fi,.154],.019);for(let k=0;k<6;k++){let nt=mo+k*.58;s(Ii,H,nt,.334,.086,.091,.562),o(k===5?Lu:Ii,H,nt,.62,.055,.124),o(Cr,H,nt,.679,.019,.021,Ln/2),s(Ii,.7+.852*D,nt+.288,.09,.094,.562,.085),L(k===4?16761724:9555689,.7+.852*D,nt+.288,.14,.041,.424,.023),k<5&&s(D>0?12092225:Ii,.7+D*1.489,nt+.305,.573,.13,.578,1.294)}}for(let D=0;D<=ca;D++){let H=mo+Jr*D;c(Cr,[.4,H,.62],[1,H,.62],.028);for(let k=-6;k<=6;k++)o(k%5===0?Lu:5592920,.7+k*.042,H,.62,.032,.025,0,0,Ln/2)}d(A);for(let D of Os)c(Cr,[.7+D*.303,fi,.62],[.7+D*.303,fi+1.58,.62],.042);for(let D=1;D<=5;D++)c(Ii,[.4,fi+Jr*D,.62],[1,fi+Jr*D,.62],.029);d(v);for(let D=-5;D<=5;D++){let H=.42*D;s(hi,H,1.323,.4,.417,.151,4.14);for(let k=0;k<6;k++)l(u,6446424,H,1.234,-1.183+k*.641,.406,.129,.61);D%2===0&&L(16765586,H,1.147,.277,.076,.012,1.56)}d(y);for(let D=-5;D<=5;D++){let H=D*.438;s(Ii,H,2.966,-1.1,.446,3.662,.185),s(4604736,-1.651,2.866,H,.16,3.816,.458),s(4341048,H,2.963,2.599,.45,3.862,.163),s(Ii,H,4.371,.78,.458,.126,3.721);for(let k=0;k<5;k++)l(u,5392961,H,1.416+.654*k,-.963,.382,.601,.136),l(u,6641997,-1.515,1.416+.654*k,H,.123,.619,.385);D%2===0&&(L(10217727,-1.444,2.49,H,.033,1.581,.038),L(16762760,H,2.49,-.882,.041,1.568,.025))}d(p);for(let D of Os){for(let H=0;H<10;H++){let k=-1.395+.4*H;l(u,6314832,D*2.35,.09,k,.265,2.76,.393);for(let nt of[-.82,.624]){s(Ii,D*2.186,nt,k,.094,.362,.38);for(let ht=-2;ht<=2;ht++)s(hi,D*2.132,nt+.052*ht,k,.024,.031,.288)}H%3===0&&L(16303482,D*2.147,.023,k,.064,.509,.133)}for(let H of[.1,.313])s(hi,D*H,fi+.012,-.113,.068,.026,1.966),s(Cr,D*H,fi+.029,-.113,.029,.017,1.954)}for(let D=-5;D<=5;D++){let H=D*.43+.41;s(2895923,-1.512,-2.673,H,.124,3.158,.459);for(let k=0;k<5;k++)l(u,6181957,-1.419,-3.957+k*.62,H,.086,.6,.407);D%3===0&&L(16764548,-1.358,-2.62,H,.036,1.78,.06),s(2764852,.29+D*.423,-2.747,-.355,.43,3.287,.172)}for(let D=-5;D<6;D++){s(4473152,D*.451,-1.67,2.603,.442,6.56,.095);for(let H=-6;H<=2;H++)l(u,5525315,D*.451,H*.522,2.534,.395,.485,.127),D%3===0&&L(16766360,D*.451,H*.522,2.461,.043,.302,.023)}for(let D=0;D<12;D++)s(D%2?hi:Lu,.35+D*.081,fi+.005,.489,.046,.011,.102,0,.438);d(_),o(hi,0,-.995,0,.153,.336),o(Cr,0,-1.064,0,.16,.094);for(let D=0;D<7;D++)o(D%2?Ii:hi,0,-1.119+.034*D,0,.172,.021);s(Ii,0,-1.174,0,.642,.092,.369),l(u,hi,0,-.85,0,.589,.159,.502),l(u,8539442,0,-.775,-.021,.523,.098,.493),f(0,-.44,.263,0,()=>{l(u,hi,0,0,0,.573,.74,.114);for(let D=-2;D<3;D++)l(u,7685415,0,D*.131,-.083,.523,.128,.114);s(Ii,0,0,.072,.46,.53,.039);for(let D=-3;D<=3;D++)s(hi,0,.04*D,.096,.324,.018,.021);for(let D of Os)c(Cr,[D*.265,-.361,.058],[D*.265,.302,.058],.019),l(u,6766635,D*.237,0,-.103,.092,.648,.132),o(Cr,D*.294,-.315,0,.077,.063,0,0,Ln/2),o(hi,D*.294,-.315,0,.049,.077,0,0,Ln/2)},.195),d(E);let ot=new Hn(16766116,2.8,3.9),mt=new Hn(11328767,1.62,3.78);m.add(ot,mt);let $=[],ut=[];for(let D of Os){let H=D*.456;s(Ii,H,-.363,-.666,.227,.207,.099),s(Cr,H,-.363,-.612,.215,.192,.012),s(2368552,H,-.363,-.603,.205,.178,.012),c(hi,[D*.541,-.439,-.689],[D*.751,-.53,-.783],.034);for(let k=0;k<2;k++){let nt=H+D*(k-.5)*.092;s(hi,nt,-.367,-.587,.061,.126,.022),o(Cr,nt,-.363,-.565,.031,.034,Ln/2);for(let ht of Os)o(8552055,nt+.038*ht,-.403,-.574,.006,.055);L(13615268,nt,-.427,-.562,.032,.006,.006)}}d(_);for(let D of Os)for(let H=0;H<2;H++){let k=i(m,D*(.456+(H-.5)*.092),-.363,-.542);o(Ii,0,0,0,.019,.062,0,0,Ln/2),o(Cr,0,0,.038,.011,.071,Ln/2),l(u,H?15916462:14574126,0,0,.078,.048,.037,.056),d(k);let nt=r(m,new zn(.042,.014,.011),new Le,k.position.x,-.293,-.587);$.push({root:k,indicator:nt,initial:H?1:0});let ht=r(k,new zn(.079,.101,.116),new Le({visible:!1}),0,0,.034);ut.push(ht)}let j=Os.map(D=>{let H=I("Arm "+D),k=I("Forearm "+D),nt=I("Thigh "+D),ht=I("Calf "+D);for(let G of[...k.children])G.position.y<-.257&&G.removeFromParent();let Bt=i(ht,0,-.397,0);for(let G of[...ht.children])G!==Bt&&G.position.y<-.378&&(Bt.add(G),G.position.y+=.397);let zt=i(m),R=[];l(h,3879210,D*.033,0,.027,.042,.065,.046),l(u,6771780,D*.05,0,.048,.047,.094,.039);for(let G=-1;G<2;G++)s(2170138,D*(.05+.011*G),0,.068,.004,.068,.003);d(zt);for(let G=0;G<4;G++){let V=i(zt,D*.049,.038-G*.024,.006);l(u,5523e3,0,0,-.019,.026,.022,.051),s(hi,D*.013,0,-.013,.004,.02,.01),d(V);let at=i(V,0,0,-.037);l(h,3222310,0,0,-.023,.014,.012,.031),d(at),R.push([V,at])}let M=i(zt,D*.019,.028,.054);return l(h,5851709,-D*.007,.029,-.013,.02,.042,.02,-.421),l(h,3223082,-D*.015,.061,-.039,.016,.016,.032,-.331),d(M),{s:D,upper:H,fore:k,leg:nt,calf:ht,ankle:Bt,glove:zt,digits:R,thumb:M}});function Ct(D,H,k,nt,ht,Bt){let zt=k.clone().sub(D.position),R=la(zt.length(),ht+Bt-1e-4);zt.normalize();let M=(ht*ht-Bt*Bt+R*R)/(2*Rl(.001,R)),G=nt.addScaledVector(zt,-nt.dot(zt)).normalize().multiplyScalar(Math.sqrt(Rl(0,ht*ht-M*M))).addScaledVector(zt,M),V=zt.multiplyScalar(R).sub(G).normalize();D.quaternion.setFromUnitVectors(gg,G.normalize()),H.quaternion.setFromUnitVectors(gg,V.applyQuaternion(D.quaternion.clone().invert()))}function W(D,H){let k=Pl((D-.84)/5.4)*10,nt=0,ht=0;for(let Bt=H;Bt<=10;Bt+=2){let zt=Tn(k,Bt-1,Bt);nt=gs(nt,Bt,zt),ht+=ci(Ln*zt)}return{n:nt,air:ht}}function B(D,H,k,nt,ht,Bt,zt,R,M){let G=H<0,V=G?fi+ca*Jr:mo,at=G?-1:1,ft=Pl((D-.84)/5.4),Dt=Tn(D,6.1,7.23),Rt=Tn(D,7,8.2),Ot=Tn(D,8.17,9.46),Mt=Tn(D,9.56,10.74),T=Tn(D,10.33,11.29),q=ci(Ot*Ln),et=Tn(D,.06,.84),it=k?.amt||0,rt=k?k.id<2?-1:1:0,Pt=ci(R*2.5)*.008,N=Tn(D,5.83,7.078);A.position.y=G?ca*Jr+N*2.97:0,y.visible=!G,p.visible=v.visible=G,v.position.y=A.position.y,E.position.z=.535-.693*Mt;let Y=V+at*(ft*Jr*ca)+.01,St=et*(1-Dt),Lt=ft*10*Ln,Et=1.103-.062*et+.02*mg(Lt)*St;w.position.set(.7*(1-Rt)+.029*ci(Lt)*St,Y-.128*St-.018*mg(Lt*2)*St-.31*Ot+.009*ci(Rt*Ln*2)**2,gs(Et,.252,Dt)+.283*Ot-.693*Mt),S.rotation.set(-.12*St-.314*q-.139*Mt-.22*it+.046*nt+Pt,-.187*rt*it-.108*Bt*T,.046*ci(Lt)*St-.083*rt*it),b.rotation.set(.39*at*St-.23*Dt*(1-T)-it*.27+zt*.194+.025*ci(R*1.8),.378*ci(Dt*Ln)-rt*.57*it-.18*Bt,.068*rt*it),w.updateMatrixWorld(!0);let yt=[];for(let It=0;It<2;It++){let{s:Xt,leg:se,calf:be,ankle:Je,upper:_r,fore:Or,glove:ls,digits:Uo,thumb:xt}=j[It],kt=W(D,It+1),Jt=W(D,2-It),ee=Tn(D,6.05+.43*It,6.78+.43*It),le=Tn(D,6.97+.54*It,7.7+.54*It),ge=Math.sin(Ln*ee)*.158+ci(Ln*le)*.09,We=fi,Ht=new Si(.7+Xt*.105,gs(V+.116+at*Jr*kt.n+kt.air*.069,We+.086,ee),gs(gs(1.1,.746,et)+kt.air*.164,.265,ee));Ht.x-=.7*le,Ht.y+=ge,Ht.z+=-.305*Ot-.485*Mt,Ht.x+=Xt*(.07*Ot),Ct(se,be,w.worldToLocal(Ht),new Si(Xt*.41,.01,-1),.403,.397),Je.quaternion.copy(be.quaternion).invert().multiply(se.quaternion.clone().invert()),Je.rotateX(.265*kt.air+.103*ci(ee*Ln));let Ae=new Si(.7+Xt*.174,V+Jr*(at*Jt.n+5),.62+.163*Jt.air);if(!G){let jt=Tn(D,3.23,4.147);Ae.x=gs(Ae.x,.7+Xt*.294,jt),Ae.y=la(fi+.203,Ae.y),Ae.z+=.082*jt}let Ke=Tn(D,.09+.28*It,.588+.27*It),Pe=G?Tn(D,4.97+It*.31,5.59+.25*It):Tn(D,3.83+It*.35,4.716+.36*It),Bi=new Si(w.position.x+Xt*.306,w.position.y+.76+.176*Ot,w.position.z-.07-.248*Ot),C=Ke*(1-Pe),Z=Bi.lerp(Ae,C);if(!G){let jt=Tn(D,3.64,4.47)*(1-Tn(D,6.193,7.18));Z.lerp(new Si(.7+Xt*.296,gs(w.position.y+1.35,fi+.2,Tn(D,3.931,4.62)),.651),jt)}Z.x+=Xt*.071*ci(Ln*Pe),Z.y+=.139*ci(Ln*Ot);let lt=Tn(D,10.25+.227*It,11.084+.221*It),gt=t.yoke.localToWorld(new Si(Xt*.209,.061,.046));Z.lerp(gt,lt),Z.y+=.132*ci(lt*Ln);let Q=k&&rt===Xt?it:0;if(Q){let jt=$[k.id].root.localToWorld(new Si(0,0,.08));Z.lerp(jt,Q),Z.y+=ci(Ln*Q)*.137,Z.z+=ci(Ln*Q)*.096}ls.position.copy(Z),ls.rotation.set(-1.15*(1-lt)*(1-C),0,Xt*C*Ln/2),ls.quaternion.slerp(t.yoke.quaternion,lt*(1-Q));let Nt=Pl(.12+C*(1-Jt.air)+lt*(1-.72*ci(Q*Ln))-.38*Q);for(let jt=0;jt<4;jt++)Uo[jt][0].rotation.y=Xt*(.149+.86*Nt),Uo[jt][1].rotation.y=Xt*(.225+.92*Nt);xt.rotation.x=.238-.239*(ht?1:0)-nt*.154,xt.rotation.z=Xt*(.168-.252*(ht?1:0));let Zt=ls.localToWorld(new Si(.021*Xt,-.014,.059));Ct(_r,Or,S.worldToLocal(Zt.clone()),new Si(.583*Xt,-1,.129),.282,.279),yt.push(Z)}let bt=M>.618;E.visible=!bt;for(let It of S.children)It.visible=!bt||It.name.startsWith("Arm ");for(let It of j)for(let Xt of It.upper.children)Xt!==It.fore&&(Xt.visible=!bt);return w.visible=!0,ot.position.set(-.49,w.position.y+1.93,1.12),mt.position.set(1.808,w.position.y+1.307,1.69),mt.intensity=1.61+.33*St,yt}function O(D,H){let k=0;for(;k<H.length-2&&H[k+1][0]<=D;)k++;let nt=H[Rl(0,k-1)],ht=H[k],Bt=H[k+1],zt=H[la(H.length-1,k+2)],R=Pl((D-ht[0])/(Bt[0]-ht[0]));return ht.slice(1).map((M,G)=>{let V=G+1,at=Bt[0]-ht[0];return gs(M,Bt[V],qp(R))+R*(1-R)*at*((1-R)*(Bt[V]-nt[V])/(Bt[0]-nt[0])-R*(zt[V]-ht[V])/(zt[0]-ht[0]))})}let z=[[0,1.56,1.111,2.362,.697,.954,1.02,72],[1.6,1.85,1.218,2.206,.689,.974,.821,67],[3.65,2.005,.973,1.461,.702,.941,.849,72],[5.74,1.818,1.513,1.929,.7,1.01,.737,65],[7.18,1.98,.178,1.537,.645,-.274,.353,61],[8.17,1.934,-.023,.079,.05,-.306,.335,56],[9.46,1.751,-.304,-.482,0,-.457,.391,54],[10.52,1.271,.074,-.39,.053,-.306,-.15,57],[11.34,1.035,.17,.07,.038,-.298,-.46,52],[12.48,.795,.058,.214,.266,-.301,-.521,47],[13.85,1.173,.216,.452,.115,-.299,-.407,51],[15.26,.76,.196,.807,.106,-.2,-.644,56],[16.86,.624,.143,.756,.107,-.174,-.782,62]],J={time:0,elapsed:0,active:!1,auto:!1,side:1,view:0,desired:1,press:null,queued:-1,fire:!1},pt=new Pi;function X(D,H,k){return pt.setFromCamera({x:H,y:k},D),ut.findIndex(nt=>pt.intersectObject(nt,!1).length)}let tt=[0,1,0,0],At=17.06;function Tt(D=1){Object.assign(J,{time:0,elapsed:0,active:!0,auto:!0,side:D,view:0,desired:1,press:null,queued:-1,fire:!1}),tt.fill(0),x(62,134,.528,.061,"triangle")}function vt(D){if(!(J.auto||!J.active)){if(J.press){J.queued=D;return}J.press={id:D,t:0}}}function Vt(D){tt[D]=1-tt[D],x(624,141,.079,.087,"triangle"),x(1476,911,.062,.031)}function Qt(D,H){if(J.elapsed+=D,J.auto){let k=J.time,nt=J.time=la(At,k+D);for(let ht=0;ht<11;ht++){let Bt=.72+ht*.54;k<Bt&&nt>=Bt&&(x(ht%2?164:198,66,.134,.047,"triangle"),x(903,287,.062,.019))}for(let ht of[7.54,8.11,9.296,10.698,11.04,11.295])k<ht&&nt>=ht&&x(144,51,.139,.057);J.side<0&&k<5.83&&nt>=5.83&&x(170,32,1.14,.05,"triangle"),k<9.51&&nt>=9.51&&x(56,206,1.18,.043,"triangle");for(let[ht,Bt]of[[2,12.29],[0,13.676]])k<Bt&&nt>=Bt&&Vt(ht);J.fire=nt>=14.58&&nt<14.903,J.view=Tn(nt,15.65,At),nt>=At&&(J.auto=!1,J.fire=!1)}else{J.view+=Math.sign(J.desired-J.view)*la(D*1.14,Math.abs(J.desired-J.view));let k=J.press;if(k){let nt=k.t;if(k.t+=D,nt<.34&&k.t>=.34&&(Vt(k.id),H(k.id)),k.t>=.773&&(J.press=null,J.queued!==-1)){let ht=J.queued;J.queued=-1,vt(ht)}}}}function U(D,{kick:H,pressed:k,h:nt,v:ht,dt:Bt,aspect:zt,values:R}){let{time:M,elapsed:G,side:V,auto:at}=J,ft=qp(J.view),Dt=O(M,z),Rt=null;for(let[N,Y]of[[2,12.29],[0,13.676]])M>Y-.49&&M<Y+.61&&(Rt={id:N,amt:Tn(M,Y-.49,Y-.03)*(1-Tn(M,Y+.151,Y+.61))});if(!at&&J.press){let{id:N,t:Y}=J.press;Rt={id:N,amt:Tn(Y,0,.32)*(1-Tn(Y,.431,.773))}}for(let N=0;N<4;N++){let Y=$[N],St=at?tt[N]:R[N];Y.root.rotation.x=gs(Y.root.rotation.x,St?-.637:.637,1-Math.exp(-Bt*31)),Y.indicator.material.color.setHex(St?9699311:11361063)}let Ot=B(M,V,Rt,H,k||J.fire,nt,ht,G,ft);t.gloves.visible=!1;let T=((V<0?fi+ca*Jr:mo)+(V<0?-1:1)*Jr*ca*Pl((M-.84)/5.4))*(1-Tn(M,5.74,7.18)),q=new Si(Dt[0],Dt[1]+T,Dt[2]),et=new Si(Dt[3],Dt[4]+T,Dt[5]);q.y+=ci(G*3)*.007*(1-ft);let it=new Si(0,-.091,.118+Rl(0,.62/zt-.865)),rt=O(ft,[[0,q.x,q.y,q.z],[.24,.526,.178,.316],[.51,.319,.106,-.286],[.63,.164,.048,-.386],[.79,.031,-.037,-.287],[1,it.x,it.y,it.z]]),Pt=new Si(...rt);return D.position.copy(Pt),D.lookAt(et.lerp(new Si(0,-.091,-1.124),ft)),D.fov=gs(Dt[6]+la(28,Rl(0,1.17-zt)*39),74,ft),D.updateProjectionMatrix(),Ot}let wt=[[.78,"\u8FDB\u5165\u7AD6\u4E95"],[6.32,"\u6500\u722C"],[8.204,"\u8E0F\u4E0A\u5E73\u53F0"],[10.24,"\u5165\u5EA7"],[11.71,"\u63E1\u6746"],[14.52,"\u62E8\u52A8\u5F00\u5173"],[15.68,"\u8BAD\u7EC3\u5C04\u51FB"],[At,"\u63A5\u7BA1\u5C04\u51FB\u53F0"]];function _t(){let D=wt.find(([H])=>J.time<H)?.[1]||"";return D==="\u6500\u722C"?J.side<0?"\u6CBF\u68AF\u4E0B\u964D":"\u6CBF\u68AF\u6500\u5347":D}return{state:J,draw:U,advance:Qt,start:Tt,phase:_t,change:vt,pick:X,actor:w,seat:E,limbs:j,toggles:$,finish:At,toggle(){J.desired=1-J.desired},stop(){J.active=J.auto=J.fire=!1,J.press=null},skip(){J.auto=!1,J.time=At,J.fire=!1,J.view=1,J.desired=1}}}function _g({group:n,mesh:t,box:e,disc:i,local:r,bake:s,ring:o,line:a,add:c,cushion:l,tex:h}){let f=new Yr,d=n(f),u=n(f),g=Math.PI*2,x=[-1,1],m=1316377,p=3422010,y=7566713,v=13156273,_=11895111,A=new Hn(16769993,2.7,3.1),E=new Hn(10084351,1.75,3.2),w=new Hn(16732710,0,3);A.position.set(-.62,.41,.005),E.position.set(.81,.31,-.44),w.position.set(0,.18,-1.26),f.add(A,E,w,new co(13548452,7370626,.87));function I(B,O,z,J){o(0,0,z,B,O,J,0)}function S(B,O,z,J,pt,X){let tt=new wr(B,O,7,32,pt-J);c(tt,X,0,0,z,1,1,1,0,0,J)}let b=new ln({color:2565154,map:h.lining,roughness:.78});t(d,new so(.828,4,64),b,0,0,-1.615);for(let[B,O,z,J]of[[.826,.036,-1.597,m],[.872,.057,-1.55,y],[.905,.028,-1.472,p],[.94,.015,-1.41,v],[1.048,.047,-1.39,m],[1.176,.061,-1.39,y],[1.287,.043,-1.32,m],[.361,.014,-1.679,p],[.344,.005,-1.663,y]])I(B,O,z,J);for(let B=0;B<40;B++){let O=g*B/40;r(0,0,0,0,()=>{c(l,B%5===1?5590597:4736322,0,1.509,-1.385,.226,.622,.182),e(m,0,1.207,-1.295,.176,.084,.036),e(B%2?p:y,0,1.078,-1.38,.149,.115,.143),e(m,0,1.078,-1.304,.112,.09,.008);for(let z=-2;z<3;z++)e(y,.019*z,1.078,-1.295,.009,.083,.014);if(i(m,0,.872,-1.488,.025,.033,Math.PI/2),i(v,0,.872,-1.471,.014,.013,Math.PI/2),e(p,0,.872,-1.463,.019,.004,.002,0,0,B*1.53),!(B%5)){e(p,0,.589,-1.657,.031,.47,.042),e(y,.012,.589,-1.633,.005,.466,.011),e(m,0,.759,-1.619,.059,.13,.049),e(_,0,.746,-1.592,.057,.008,.011);for(let z of x)i(y,0,.746+z*.033,-1.588,.007,.014,Math.PI/2)}},0,O)}for(let B of x){for(let O=0;O<4;O++)S(1.244+O*.032,.013,-1.225,B<0?1.87:.069,B<0?3.104:1.27,[7820088,m,y,p][O]);for(let O=0;O<7;O++)e(m,B*(1.074+O*.04),.22,-1.143,.028,.746,.271),e(O%3?p:y,B*(1.074+O*.04),.23,-.999,.022,.688,.021);for(let O=0;O<4;O++){let z=new Us([[.59,.754,-1.264],[.804,.623,-1.133],[.912,.419,-1.077],[1.04,.261,-.996],[1.068,-.204,-.957],[.895,-.502,-.864]].map(([J,pt,X])=>new F(B*(J+O*.031),pt,X+O*.014)));c(new oo(z,34,.013,8,!1),[7819579,2434601,y,3548968][O],0,0,0)}for(let O=0;O<4;O++){let z=.242-O*.129;e(p,B*1.102,z,-.867,.173,.031,.05);for(let J of x)i(y,B*(1.102+J*.061),z,-.84,.011,.016,Math.PI/2)}for(let O=0;O<5;O++){let z=.951+O*.064;e(m,B*z,-.404,-.861,.058,.247,.082);for(let J=0;J<6;J++)e(J===2?_:y,B*z,-.313-J*.034,-.815,.049,.016,.021)}a(m,[B*.264,-.57,-.84],[B*.898,-.526,-.871],.103),a(y,[B*.264,-.57,-.748],[B*.898,-.526,-.779],.018),a(m,[B*.882,-.47,-.912],[B*.926,.567,-1.18],.055),e(3749170,B*.574,-.491,-.883,.407,.137,.084);for(let O=0;O<15;O++)e(O%2?y:m,B*(.409+O*.024),-.49,-.831,.013,.119,.024)}s(d);for(let B=0;B<144;B++)r(0,0,0,0,()=>{e(B%12?y:16439434,0,.982,-1.414,B%12?.008:.019,B%6?.028:.058,.016,0,0,0,B%6===0)},0,B*g/144);s(u);let L=[],K=[],st=[],ot=[];function mt(B,O,z,J,pt,X,tt,At){let Tt=document.createElement("canvas");Tt.width=tt,Tt.height=At;let vt=new ri(Tt);vt.colorSpace=an,vt.anisotropy=4;let Vt=t(B,new bn(pt,X),new Le({map:vt}),O,z,J);return{c:Tt.getContext("2d"),map:vt,face:Vt}}function $(B,O){if(B.title===O)return;B.title=O;let{c:z,map:J}=B.surface;z.fillStyle="#12181a",z.fillRect(0,0,320,120),z.font="bold 67px sans-serif",z.fillStyle=B.color,z.textAlign="center",z.fillText(O,160,84,308),J.needsUpdate=!0}for(let B of x){let O=n(f,.746*B,-.078,-1.094);O.rotation.y=-B*.42,ot.push(O),c(l,m,0,.017,-.056,.408,.931,.176),c(l,y,0,.022,.013,.386,.872,.046),e(p,0,.022,.032,.37,.842,.029);for(let z of x)for(let J of x)i(m,z*.164,J*.396+.024,.054,.012,.017,Math.PI/2),e(y,z*.164,J*.396+.024,.064,.016,.004,.003,0,0,z*.563);e(m,0,.18,.06,.319,.313,.055),e(8813935,0,.18,.089,.293,.284,.013),e(m,0,.18,.097,.279,.274,.019),L.push(mt(O,0,.18,.109,.253,.248,384,384));for(let z=0;z<11;z++)e(m,(z-5)*.026,.371,.051,.023,.052,.031),e(z===3||z===4?16760164:z%4?11070207:p,(z-5)*.026,.371,.067,.017,.033,.007,0,0,0,z%4!==0);for(let z=0;z<10;z++){let J=(z-4.5)*.028;e(m,J,-.012,.076,.027,.044,.031);let pt=t(O,new zn(.019,.032,.009),new Le,J,-.012,.096);st.push(pt)}for(let z of[0,1]){let J=-.123-.156*z;e(m,0,J,.064,.298,.146,.059);let pt=n(O,0,J,.092),X=z?"#b2e6ec":"#ffd698";K.push({key:pt,color:X,t:0,surface:mt(pt,0,0,.036,.21,.078,320,120)});for(let tt of x)i(y,tt*.127,J,.098,.007,.014,Math.PI/2)}s(O);for(let z of K.slice(-2))c(l,7828324,0,0,.014,.239,.116,.039),e(m,0,0,.031,.224,.102,.007),s(z.key)}let ut=new Pi;function j(B,O,z){return ut.setFromCamera({x:O,y:z},B),K.findIndex(J=>ut.intersectObject(J.surface.face,!1).length)}function Ct({dt:B,time:O,pan:z,tilt:J,trigger:pt,heat:X,locked:tt,hits:At,kick:Tt,mark:vt,burst:Vt,assist:Qt,zoom:U,align:wt,power:_t,bank:D}){u.rotation.z=z,w.intensity=Tt*Tt*2.62+(tt?.41+.33*Math.sin(O*13):0),A.intensity=[1.34,2.7,4.67][_t];for(let k=0;k<st.length;k++){let nt=k>=10,ht=k%10,Bt=nt?X*10>ht:pt&&Tt*10>ht;st[k].material.color.setHex(tt?16725266:Bt?nt?16754259:10352383:2700343)}let H=[Vt?"\u4E09\u8FDE\u53D1":"\u8FDE\u53D1",Qt?"\u8F85\u52A9":"\u624B\u52A8",U?"\u8FD8\u539F":"\u653E\u5927",wt?"\u5F52\u4F4D\u4E2D":"\u56DE\u4E2D"];return K.forEach((k,nt)=>{k.source=H[nt],$(k,$n(H[nt])),k.t=Math.max(0,k.t-B),k.key.position.z=.092-.024*Math.min(1,k.t*18)}),L.forEach(({c:k,map:nt},ht)=>{let Bt=ht?"#f8bf73":"#90ebeb",zt=192;k.fillStyle="#051317",k.fillRect(0,0,384,384),k.fillStyle=Bt,k.textAlign="left",k.font="bold 35px monospace",k.fillText(ht?"THERMAL":"AZ / EL",19,45),k.textAlign="right",k.fillText(ht?tt?"HOLD":vt?"HIT":"RDY":D>0?"UP":"DN",364,45),k.strokeStyle=Bt,k.lineWidth=3;for(let M=-13;M<=13;M++){let G=M*.103;k.beginPath(),k.moveTo(zt+Math.sin(G)*122,226-Math.cos(G)*122),k.lineTo(zt+Math.sin(G)*(M%3?130:143),226-Math.cos(G)*(M%3?130:143)),k.stroke()}let R=ht?X*2.68-1.34:Math.atan2(Math.sin(z),Math.cos(z))*.425;k.lineWidth=8,k.strokeStyle=ht&&X>.7?"#fa583b":Bt,k.beginPath(),k.moveTo(zt,226),k.lineTo(zt+Math.sin(R)*116,226-Math.cos(R)*116),k.stroke(),k.textAlign="center",k.font="bold 48px monospace",k.fillText(ht?Math.round(X*100)+" %":Math.round(180*Math.atan2(Math.sin(z),Math.cos(z))/Math.PI)+"\xB0",zt,288),k.font="bold 33px monospace",k.fillText(ht?"HITS   "+String(At).padStart(3,"0"):"EL   "+Math.round(J*180/Math.PI)+"\xB0",zt,357),k.fillStyle="#080a122e";for(let M=0;M<384;M+=5)k.fillRect(0,M,384,2);nt.needsUpdate=!0}),H}function W(){for(let B of K)B.source&&$(B,$n(B.source))}return{scene:f,banks:ot,buttons:K,pick:j,update:Ct,relabel:W}}var Rr=[["fans","\u5FAA\u73AF\u98CE\u673A",["\u4F4E\u901F","\u6807\u51C6","\u5F3A\u51B7"],"\u8C03\u6574\u4E09\u5904\u98CE\u673A\u548C\u5EA7\u8231\u6563\u70ED\u901F\u5EA6"],["foot","\u73AF\u5ECA\u5F15\u5BFC",["\u5173\u95ED","\u6D41\u52A8","\u5E38\u4EAE"],"\u67E5\u770B\u8D70\u5ECA\u5730\u677F\u4E24\u4FA7\u7684\u5F15\u5BFC\u706F"],["doors","\u611F\u5E94\u8231\u95E8",["\u81EA\u52A8","\u5168\u5F00"],"\u7EDF\u4E00\u63A7\u5236 16 \u6247\u5185\u8231\u95E8\u5E76\u6E05\u9664\u5355\u95E8\u5E38\u5F00"],["alarm","\u8B66\u62A5\u6F14\u7EC3",["\u89E3\u9664","\u6F14\u7EC3\u4E2D"],"\u5207\u6362\u7EA2\u8272\u8231\u706F\u4E0E\u95F4\u6B47\u63D0\u793A\u97F3"],["cart","\u673A\u52A1\u8F66",["\u5DE1\u903B","\u8DDF\u968F","\u5F85\u547D"],"\u53EC\u56DE\u968F\u884C\u4F19\u4F34\uFF0C\u6216\u8BA9\u5B83\u505C\u7559\u3001\u7EE7\u7EED\u5DE1\u903B"],["holo","\u5168\u606F\u68CB\u684C",["\u5173\u95ED","\u6295\u5F71\u4E2D"],"\u5728\u4E3B\u4F11\u606F\u8231\u6295\u5C04\u65CB\u8F6C\u7684\u8239\u4F53\u6A21\u578B"],["radio","\u8231\u5185\u7535\u53F0",["\u9759\u9ED8","\u661F\u6E2F","\u6DF1\u7A7A"],"\u5207\u6362\u4E24\u5957\u5408\u6210\u97F3\u4E50\u9891\u9053"],["light","\u8231\u5185\u7167\u660E",["\u591C\u822A","\u6807\u51C6","\u68C0\u4FEE"],"\u4E0E\u9A7E\u9A76\u53F0 01 \u53F7\u65CB\u94AE\u8054\u52A8"],["dish","\u5929\u7EBF\u4F3A\u670D",["\u5F52\u4F4D","\u626B\u63CF"],"\u8F6C\u52A8\u8239\u4F53\u4E0A\u65B9\u7684\u5706\u789F\u5929\u7EBF"],["beacons","\u822A\u884C\u706F",["\u5173\u95ED","\u5F00\u542F"],"\u5207\u6362\u5916\u58F3\u4E24\u8237\u7684\u8109\u51B2\u706F"],["lockers","\u8D27\u7BB1\u9501\u6263",["\u95ED\u5408","\u5168\u5F00","\u90E8\u5206\u5F00\u542F"],"\u8054\u52A8\u4E00\u3001\u4E8C\u3001\u4E09\u53F7\u8D27\u8231\u7684\u5DE5\u5177\u7BB1\u76D6"],["gear","\u8D77\u843D\u67B6",["\u6536\u8D77","\u653E\u4E0B"],"\u5728\u8239\u4F53\u5C55\u793A\u65F6\u6536\u653E\uFF0C\u8D77\u98DE\u65F6\u81EA\u52A8\u6536\u8D77"]];function yg({$:n,state:t,change:e,command:i}){let r=n("circuits"),s=[],o=n("waveform"),a=o.getContext("2d"),c=n("telemetry"),l=n("systemNote"),h=0,f=-1,d=-1,u=-1;for(let[_,[A,E,w,I]]of Rr.entries()){let S=document.createElement("button");S.type="button",S.dataset.key=A,S.innerHTML="<i></i><strong></strong><span></span>",xe(S.querySelector("strong"),E,E==="\u8D77\u843D\u67B6"?"Gear":Ar(E)),aa(S,"title",I);let b=()=>{f<0&&(xe(l,I),h=performance.now()+3500)};S.onmouseenter=b,S.onfocus=b,S.onclick=()=>{e(A,(t[A]+1)%(A==="lockers"?2:w.length)),g(),x(E+"\u3000/\u3000"+w[t[A]])},r.append(S),s.push(S)}function g(){Rr.forEach(([_,A,E],w)=>{let I=s[w],S=t[_];I.dataset.lit=S?"on":"off",xe(I.lastElementChild,E[S]),aa(I,"aria-label",A+" "+E[S],Ar(A)+" "+Ar(E[S]))})}function x(_){xe(c,_),h=performance.now()+3200}function m(_,A){let E=o.width,w=o.height;a.fillStyle="#051615",a.fillRect(0,0,E,w),a.strokeStyle="#173933",a.lineWidth=1,a.beginPath();for(let I=0;I<E;I+=21)a.moveTo(I,0),a.lineTo(I,w);for(let I=0;I<w;I+=21)a.moveTo(0,I),a.lineTo(E,I);a.stroke(),a.beginPath();for(let I=0;I<E;I++){let S=I*.023-_*3.941,b=w*.5+(Math.sin(S)*.32+Math.sin(S*2.489)*.167+Math.sin(S*6.72)*.103)*A;a.lineTo(I,b)}a.strokeStyle=t.alarm?"#ff9d71":"#8affca",a.lineWidth=2.5,a.shadowColor=a.strokeStyle,a.shadowBlur=7,a.stroke(),a.shadowBlur=0}function p(){f=0,d=-1,i("test")}function y(_,A){if(f>=0){f+=_;let w=Math.floor(f*3.6);if(d!==w)if(d>=0&&s[d].classList.remove("probe"),d=w,w>=Rr.length)f=-1,d=-1,x("\u5DE1\u68C0\u5B8C\u6210\u3000/\u300012 \u8DEF\u54CD\u5E94"),xe(l,"\u8231\u95E8\u5E38\u5F00 "+A.pinned+"\u3000\xB7\u3000\u8D27\u7BB1\u5F00\u542F "+A.cases+"\u3000\xB7\u3000\u673A\u52A1\u8F66 "+A.location,"Held doors "+A.pinned+" \xB7 Open crates "+A.cases+" \xB7 Droid in "+Ar(A.location)),i("done");else{let[I,S,b]=Rr[w];s[w].classList.add("probe"),i("read");let L=String(w+1).padStart(2,"0");xe(c,"\u5DE1\u68C0 "+L+"\u3000"+S+"\u3000"+b[t[I]],"Check "+L+"  "+Ar(S)+"  "+Ar(b[t[I]])),xe(l,Rr[w][3])}}if(A.now-u<.072&&u>0)return;u=A.now;let E=17+t.fans*6+t.dish*5+t.foot*2+t.alarm*4+t.light*3+t.holo*6+t.radio*2+t.beacons*2+A.doorMotion*1.2+A.thrust*.22+1.43*Math.sin(A.now*2.2);if(m(A.now,E),n("busLoad").textContent=Math.round(E)+"%",n("airSpeed").textContent=Math.round([341,944,2738][t.fans]+Math.sin(A.now*2.98)*9),f<0&&performance.now()>=h){xe(c,A.unit+"\u3000"+Rr[4][2][t.cart]+"\u3000/\u3000"+A.location);let w=Math.round(A.angle*57.296)+"\xB0";xe(l,"\u5185\u8231\u95E8 "+A.open+"/16\u3000\xB7\u3000\u8D27\u7BB1 "+A.cases+"/3\u3000\xB7\u3000\u5929\u7EBF "+w,"Doors "+A.open+"/16 \xB7 Crates "+A.cases+"/3 \xB7 Dish "+w)}}n("selfCheck").onclick=p,n("shortJump").onclick=()=>i("jump");function v(_){g(),h=0,u=-1,s[11].disabled=_!=="model",n("shortJump").disabled=_!=="fly",aa(n("shortJump"),"title",_==="fly"?"\u542F\u52A8\u4E0B\u4E00\u6BB5\u77ED\u7A0B\u8DC3\u8FC1":"\u5165\u5EA7\u9A7E\u9A76\u540E\u53EF\u7528"),xe(n("consoleSector"),_==="model"?"\u6CCA\u4F4D":_==="hold"?"\u7532\u677F":"\u98DE\u884C\u6682\u505C")}return{active:v,update:g,log:x,refresh:y,get testing(){return f>=0}}}function vg(n){let t=n.createGain();t.gain.value=0,t.connect(n.destination);let e=n.createBuffer(1,n.sampleRate*3,n.sampleRate),i=e.getChannelData(0);for(let g=0;g<i.length;g++)i[g]=Math.random()*2-1;let r=n.createBufferSource(),s=n.createBiquadFilter(),o=n.createGain();r.buffer=e,r.loop=!0,r.connect(s).connect(o).connect(t),r.start(),s.type="lowpass",s.Q.value=2.6;let a=[46.3,47.03,132.68,219.27].map((g,x)=>{let m=n.createOscillator(),p=n.createGain();return m.type=x===1?"triangle":"sine",m.frequency.value=g,p.gain.value=.0078/(x+1),m.connect(p).connect(t),m.start(),{o:m,gain:p,v:g}}),c=0,l=0,h=0,f=null;function d(g,x,m){let p=n.createOscillator(),y=n.createGain(),v=n.currentTime;p.frequency.value=g,p.type="sine",y.gain.value=1e-5,y.gain.exponentialRampToValueAtTime(m,v+.06),y.gain.exponentialRampToValueAtTime(1e-5,v+x),p.connect(y).connect(t),p.start(),p.stop(v+x)}function u(g,x,m,p,y){let v=n.currentTime,_=[x,m,p,g.fans,y].join("/");if(f!==_&&(f=_,t.gain.setTargetAtTime(x?1:0,v,x?.2:.024),s.frequency.setTargetAtTime(y?1530:240+g.fans*136,v,.32),o.gain.setTargetAtTime(y?.172:(.016+.013*g.fans)*(m?1.9:1),v,.18),a.forEach(({o:A,gain:E,v:w},I)=>{A.frequency.setTargetAtTime(w*(y?1.87:I===2?.57+.42*g.fans:1),v,.31),E.gain.setTargetAtTime(I===3?p?.005:1e-5:.015/(I+1)*(m?1.94:1),v,.12)})),!!x){if(g.radio&&v>=c){let A=g.radio===1?[0,7,12,15,10,7,3,12,5,12,15,19,17,15,12,7]:[0,12,10,5,7,3,10,12,-2,5,12,14,5,12,10,7],E=g.radio===1?164.81:130.81;l%4===0&&d(E*.5*Math.pow(2,A[l%16]/12),2.1,.021),d(E*Math.pow(2,A[l%16]/12),1.54,.012),l++,c=v+(g.radio===1?.303:.549)}g.alarm&&v>=h&&(d(554,.36,.029),d(830,.32,.011),h=v+1.566)}}return u}function Mg(n){let t=new Bn,e=[],i=[],r=79991;function s(){return r=r*16807%2147483647,r/2147483647}for(let h=0;h<3100;h++){let f=s()*Math.PI*2,d=.015+s()**1.54*.973,u=s(),g=s();for(let x of[0,1])e.push(Math.cos(f)*d,Math.sin(f)*d,u),i.push(g,x)}let o=new Oe;o.setAttribute("position",new oe(e,3)),o.setAttribute("trail",new oe(i,2));let a={phase:{value:0},strength:{value:0}},c=new jo(o,new Sn({uniforms:a,transparent:!0,depthWrite:!1,blending:vi,vertexShader:`
  attribute vec2 trail;uniform float phase,strength;varying vec4 tint;
  void main(){
   float index=trail.x;
   float d=1.-fract(position.z+phase*(.7+index*.86));
   float span=.01+strength*(.12+.34*index);
   float z=.031+d+span*trail.y;
   float alpha=strength*(.35+index*.75)*(1.-.88*trail.y)*smoothstep(.0,.04,d)*smoothstep(.0,.15,1.-d);
   tint=vec4(mix(vec3(.06,.35,.95),vec3(.87,1.,1.),index),alpha);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(230.*position.xy,-z*284.,1.);
  }`,fragmentShader:"varying vec4 tint;void main(){gl_FragColor=tint;}"}));c.frustumCulled=!1,t.add(c);let l=new yn(new bn(1900,1320),new Sn({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=position.xy/434.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float phase,strength;varying vec2 st;
   void main(){
    float dist=length(st),angle=atan(st.y,st.x);
    float r=dist+.027*sin(9.*angle+phase)+.019*sin(13.*angle-2.*phase);
    float ring=exp(-abs(r-.432)*5.);
    float light=ring*(.54+.36*cos(angle*33.+r*5.+phase)+.1*cos(angle*80.-phase));
    gl_FragColor=vec4(vec3(.002,.009,.036)+vec3(.012,.12,.32)*light,strength*.975);
   }`}));return l.position.z=-563,l.renderOrder=8,c.renderOrder=9,t.add(l),n.add(t),t.visible=!1,{cloud:t,show(h,f){t.visible=h>0,t.quaternion.copy(f.quaternion),a.strength.value=Tl.smoothstep(h,.12,1.53)*(1-Tl.smoothstep(h,3.43,4.51)),a.phase.value=.095*h+Math.max(0,h-1.06)*.783}}}function Sg({hold:n,ship:t,cabinGroups:e,cabins:i,gear:r,dish:s,group:o,mesh:a,disc:c,box:l,add:h,local:f,bake:d,line:u,ring:g,ball:x,cushion:m,label:p,contact:y,coords:v,glowTex:_,walkable:A,navigate:E,tone:w,allowed:I}){let{sin:S,cos:b,PI:L,abs:K,min:st,max:ot,hypot:mt}=Math,$=L/8,ut=3554368,j=1382943,Ct=11974318,W=13276228,B=14142389,O=12872237,z={fans:1,foot:1,doors:0,alarm:0,cart:0,holo:0,radio:0,light:1,dish:0,beacons:1,lockers:0,gear:0},J=[],pt=[],X=[],tt=[],At=[],Tt=[],vt=xt=>new Le({color:xt}),Vt=(xt,kt,Jt,ee,le,ge,We,Ht)=>{let Ae=a(xt,m,kt,Jt,ee,le);return Ae.scale.set(ge,We,Ht),Ae},Qt=(xt,kt,Jt)=>xt+Math.max(-Jt,Math.min(kt-xt,Jt)),U=new Pi;function wt(xt,kt,Jt,ee,le,ge,We=.45){let Ht=new qo(new ro({map:_,color:le,transparent:!0,depthWrite:!1,blending:vi,opacity:We}));return Ht.scale.setScalar(ge),Ht.position.set(kt,Jt,ee),xt.add(Ht),Ht}let _t=(xt,kt,Jt,ee,le)=>{let ge=o(xt,kt,Jt,ee);return ge.name=le,ge};for(let xt=0;xt<16;xt++){let kt=e[xt],ee=_t(kt,0,0,-8.14,"Bay door "+(xt+1)),le=[],ge=vt(14718277);for(let Ht of[-1,1]){let Ae=_t(ee,Ht*.471,0,0,"Slide");l(ut,0,1.345,0,.946,2.462,.084);for(let Ke of[-1,1])f(0,0,0,Ke===1?0:L,()=>{l(9472638,0,1.354,.043,.914,2.35,.023);for(let Pe of[.576,1.584,2.136]){l(j,0,Pe,.056,.768,.534,.009),l(Pe===1.584?6776419:10656653,0,Pe,.063,.718,.478,.013);for(let Bi of[-1,1])for(let C of[-1,1])c(Ct,.319*Bi,Pe+.203*C,.072,.015,.006,L/2)}l(2434598,0,1.074,.056,.91,.28,.014);for(let Pe=-4;Pe<=4;Pe++)l(Pe%2?7565155:W,Pe*.096,1.074,.067,.045,.245,.012,0,0,-Ht*Ke*.384);l(j,-Ht*Ke*.434,1.273,.061,.058,2.253,.013);for(let Pe=-2;Pe<=2;Pe++)l(ut,0,.609+Pe*.056,.071,.424,.024,.009)});d(Ae),le.push(Ae);for(let Ke of[-1,1]){let Pe=_t(ee,Ht*1.108,1.295,Ke*.176,"Intercom");Pe.rotation.y=Ke>0?0:L,l(3290678,0,0,0,.195,.342,.074),l(Ct,0,0,.043,.162,.297,.018),l(j,0,.008,.061,.138,.26,.023);for(let Bi=-1;Bi<=1;Bi++)l(5593434,Bi*.037,.02,.073,.019,.071,.012);Vt(Pe,ge,0,.093,.078,.104,.035,.023),Vt(Pe,ge,0,-.076,.084,.083,.068,.031),d(Pe),X.push({key:Pe,i:xt,action:"door"})}}for(let Ht of[-1,1]){let Ae=Ht*.468;p(le[Ht===1?1:0],"BAY  "+String(xt+1).padStart(2,"0"),0,1.61,.08,.624,.152),Vt(ee,ge,Ae,2.493,.192,.498,.022,.026)}J.push({i:xt,leaf:le,pilot:ge,t:0,pin:!1,open:!1});let We=vt(7854571);for(let Ht of[-1,1])for(let Ae=-3;Ae<=3;Ae++)Vt(kt,We,Ae*.323,.148,-6.84+Ht*.789,.225,.009,.042);Tt.push(We)}for(let xt of[1,6,15]){let kt=_t(e[xt],-.28,.93,-i[xt][3]+.667,"Equipment locker");l(ut,0,.049,0,1.235,.105,1.004);for(let le of[-1,1])l(8746074,le*.582,.312,0,.067,.557,1.01),l(9271133,0,.312,le*.475,1.168,.557,.074),l(j,le*.388,.309,.523,.116,.574,.043),l(Ct,le*.388,.477,.556,.152,.088,.07),l(ut,le*.388,.477,.603,.052,.038,.015);p(kt,"FREIGHT  /  "+(xt===15?"01":xt===1?"02":"03"),0,.326,.524,.551,.113);for(let le=-3;le<=3;le++){let ge=le*.146;c(le%2?8161156:7230273,ge,.398,0,.067,.597,L/2);for(let We of[-1,1])c(W,ge,.398,.297*We,.071,.063,L/2);c(8046821,ge,.398,.337,.047,.012,L/2,0,0,!0)}d(kt);let Jt=_t(kt,0,.59,-.473,"Hinged cover");l(6705980,0,.047,.47,1.26,.13,1.029);for(let le of[-1,1])l(j,le*.391,.055,.468,.116,.16,1.048),l(Ct,le*.391,.05,.987,.141,.125,.075),c(ut,le*.389,0,0,.059,.307,0,0,L/2);l(2303785,0,-.024,.478,1.105,.028,.851);for(let le=-5;le<=5;le++)l(4802365,le*.09,-.044,.47,.04,.032,.751);l(16768416,0,-.059,.798,.844,.023,.044,0,0,0,!0),d(Jt);let ee=vt(16757845);Vt(kt,ee,0,.48,.55,.145,.046,.046),pt.push({i:xt,lid:Jt,light:ee,t:0,open:!1}),X.push({key:kt,i:xt,action:"case"})}for(let xt of[4,12,9]){let kt=-i[xt][3]+.596,Jt=_t(e[xt],0,1.47,kt,"Pressure check"),ee=_t(Jt,0,0,0,"Index collar"),le=[];g(0,0,0,.856,.046,ut,0);for(let ge=0;ge<12;ge++)f(0,0,0,0,()=>{l(ge%3?Ct:W,0,.856,.033,.133,.065,.045)},0,ge*L/6);d(ee);for(let ge=0;ge<12;ge++){let We=ge*L/6,Ht=vt(7559731);Vt(Jt,Ht,.997*S(We),.997*b(We),.047,.103,.057,.042).rotation.z=-We,le.push(Ht)}At.push({i:xt,hub:ee,lights:le,time:-1}),X.push({key:Jt,i:xt,action:"seal"})}let D=_t(e[0],-1.236,0,-10.472,"Freight hoist");for(let xt of[-1,1])l(j,-.274,1.577,.37*xt,.116,2.924,.101),c(Ct,-.189,1.574,.371*xt,.039,2.934),u(W,[-.107,.3,xt*.37],[-.107,2.926,xt*.37],.016);l(ut,-.23,2.97,0,.329,.22,.995),d(D);let H=_t(D,0,.16,0,"Lift pallet");l(9271133,0,.38,0,.593,.62,.847),l(ut,0,.055,0,.764,.103,1.021);for(let xt of[-1,1])l(j,0,.421,xt*.349,.637,.666,.114),l(Ct,.331,.506,xt*.349,.037,.104,.131),u(ut,[-.242,.075,xt*.454],[-.242,1.002,xt*.454],.052),l(W,.374,.08,xt*.294,.038,.081,.236);p(H,"CARGO  /  LIFT",.304,.365,0,.534,.114,L/2),d(H);let k=vt(7532236);Vt(H,k,.327,.56,0,.028,.032,.171);let nt=_t(e[0],0,1.54,-11.98,"Hoist call");l(j,0,0,0,.735,.456,.156),l(7499107,0,0,.092,.68,.406,.046),l(ut,0,-.064,.124,.475,.127,.038);for(let xt=-3;xt<=3;xt++)l(xt%2?W:j,xt*.052,-.063,.144,.035,.089,.022,0,0,-.32);p(nt,"LIFT   /   01",0,.117,.13,.584,.102),Vt(nt,k,0,-.058,.173,.147,.073,.02),d(nt),X.push({key:nt,i:0,action:"lift"},{key:H,i:0,action:"lift"});let ht={high:!1,height:0},Bt=[],zt=vt(15315293),R={mode:0},M=_t(e[5],0,1.377,-i[5][3]+.422,"Ramp call");l(j,0,0,0,.799,.475,.132),l(6972249,0,0,.08,.726,.432,.056),p(M,"RAMP   /   06",0,.108,.111,.575,.113);for(let xt=-1;xt<=1;xt++)Vt(M,zt,xt*.157,-.072,.14,.123,.084,.052);d(M),X.push({key:M,i:5,action:"ramp"});for(let xt=0;xt<13;xt++){let kt=vt(7445431);for(let Jt of[-1,1])Vt(e[5],kt,Jt*.744,.165,-8.875-xt*.211,.071,.017,.157);Bt.push(kt)}let G=_t(n,-1.85,.141,2.08,"K-7 Service crawler"),V=o(G),at=vt(8845055),ft=[];h(m,ut,0,.181,0,.347,.24,.398),h(m,O,0,.265,0,.388,.13,.434),h(m,B,0,.328,0,.323,.076,.405);for(let xt of[-1,1]){l(j,0,.195,xt*.216,.283,.112,.039);for(let kt=-3;kt<=3;kt++)l(Ct,kt*.033,.184,xt*.244,.012,.068,.024);l(j,xt*.173,.342,.037,.044,.032,.261),l(ut,xt*.151,.295,.22,.019,.077,.031),c(j,xt*.134,.402,-.124,.029,.176),c(Ct,xt*.134,.47,-.124,.017,.166),c(W,xt*.134,.544,-.124,.031,.028),u(ut,[xt*.133,.356,.13],[xt*.133,.469,-.131],.021);for(let kt=-3;kt<=3;kt++)l(j,xt*.2,.267,kt*.042,.02,.082,.013);for(let kt of[-1,1]){let Jt=o(G,xt*.188,.109,kt*.131);ft.push(Jt)}}c(j,0,.413,-.035,.092,.115);for(let xt=-2;xt<=2;xt++)c(Ct,0,.411+.022*xt,-.035,.097,.007);c(ut,-.133,.498,.148,.022,.322),c(O,-.133,.688,.148,.019,.061),d(V);for(let xt of ft){c(j,0,0,0,.102,.119,0,0,L/2);for(let kt=0;kt<13;kt++)f(0,0,0,0,()=>l(ut,0,.099,0,.13,.019,.023),kt*L/6.5);c(Ct,0,0,0,.067,.132,0,0,L/2),c(10114857,0,0,0,.041,.145,0,0,L/2),l(ut,0,0,0,.154,.017,.051),d(xt)}let Dt=_t(V,0,.555,-.062,"Optic");h(m,B,0,0,0,.408,.193,.269),h(m,j,0,.004,-.103,.387,.159,.102);for(let xt of[-1,1])c(ut,xt*.19,0,0,.075,.055,0,0,L/2),c(O,xt*.221,0,0,.051,.026,0,0,L/2),c(Ct,xt*.092,0,-.157,.059,.031,L/2),c(j,xt*.092,0,-.175,.049,.013,L/2),Vt(Dt,at,xt*.092,0,-.191,.075,.036,.016),wt(Dt,xt*.092,0,-.207,4450047,.201,.34),l(j,xt*.145,.101,.002,.054,.017,.111);for(let xt=-2;xt<=2;xt++)l(ut,xt*.043,.098,0,.02,.012,.131);d(Dt),p(V,"K  07",0,.273,.226,.24,.059),p(V,"K  07",0,.273,-.226,.24,.059,L),y(G,0,0,.726,.75,.009);let Rt=wt(V,-.133,.714,.148,16749885,.19,.7),Ot=[[-2.37,2.917],[.23,4.04],...Array.from({length:17},(xt,kt)=>v(kt+8,6.84)),[0,3.41],[-1.85,2.08]],Mt=0,T=[],q=5.8,et=0,it=0,rt=!1,Pt=[100,100];function N(xt){if(z.cart=xt,T=[],et=0,it=.65,q=0,Pt=[100,100],!xt){let kt=1/0;Ot.forEach(([Jt,ee],le)=>{let ge=mt(Jt-G.position.x,ee-G.position.z);ge<kt&&(Mt=le,kt=ge)})}w(576,953,.113,.042),w(1120,725,.22,.022)}function Y(xt,kt,Jt){q=ot(0,q-xt),et-=xt,it=ot(0,it-xt);let ee=G.position,le=[ee.x,ee.z],ge=mt(Jt.x-ee.x,Jt.z-ee.z);if(z.cart===0&&q<=0&&!T.length){let Ae=Ot[Mt];T=E(le,Ae),Mt=(Mt+1)%Ot.length,T.length||(q=.85)}if(z.cart===1&&et<=0&&(ge<1.1&&A(le,[Jt.x,Jt.z],0)?T=[]:(!T.length||mt(Jt.x-Pt[0],Jt.z-Pt[1])>.87)&&(Pt=[Jt.x,Jt.z],T=E(le,Pt)),et=.46),T.length){let[Ae,Ke]=T[0],Pe=mt(Ae-ee.x,Ke-ee.z),C=Math.atan2(ee.x-Ae,ee.z-Ke)-G.rotation.y,Z=Math.atan2(S(C),b(C));G.rotation.y+=Math.max(-xt*5,st(xt*5,Z));let lt=st(Pe,xt*(z.cart===1?2.653:1.163)*ot(.1,b(Z)));if(z.cart===1&&T.length===1&&(lt=st(lt,ot(0,ge-.978))),lt>0){let gt=ee.x+(Ae-ee.x)*lt/Pe,Q=ee.z+(Ke-ee.z)*lt/Pe;if(I(gt,Q)){ee.x=gt,ee.z=Q;for(let Nt of ft)Nt.rotation.x-=lt/.11}else T=[]}(Pe<.008||Pe<=lt+1e-4)&&(T.shift(),!T.length&&z.cart===0&&(q=Mt===0?5:Mt%4===0?1.46:.18))}let We=ge<2.54;We&&!rt&&(it=.7,w(462,613,.126,.016)),rt=We;let Ht=Math.atan2(ee.x-Jt.x,ee.z-Jt.z)-G.rotation.y;Dt.rotation.y=Qt(Dt.rotation.y,We?Math.atan2(S(Ht),b(Ht)):.39*S(kt*1.219),xt*4.71),Dt.rotation.x=.071*S(kt*1.518)+(We?.325:0)+.168*S(it*13),Dt.rotation.z=We?.084*S(kt*1.69):0,V.position.y=.005*S(kt*(T.length?18:2)),at.color.setHex(z.cart===1?7405502:z.cart===2?16754256:8845055),Rt.material.opacity=.86*(.57+.43*b(kt*6))}let St=o(t);St.name="Running lights";for(let xt of[-1,1])for(let[kt,Jt,ee]of[[4.49,1.067,-19.52],[12.408,.882,3.4],[8.575,1.072,9.598]]){let le=xt<0?16202523:5373922,ge=a(St,x,vt(le),kt*xt,Jt,ee);ge.scale.set(.085,.081,.081);let We=wt(St,kt*xt,Jt+.13,ee,le,1.056);tt.push({jewel:ge,glowLight:We,s:xt}),c(ut,kt*xt,Jt-.079,ee,.137,.098)}d(St);let Lt=0,Et=0,yt=0,bt=0;function It(xt,kt,Jt){let ee=yt;yt=Qt(yt,Jt==="model"&&z.gear?1:0,xt*.857),r.scale.y=.074+.926*yt*yt*(3-2*yt),r.position.y=-1.743*(1-r.scale.y),r.visible=Jt==="model"&&yt>.01;let le=Lt;z.dish&&(Et+=xt*.686),Lt=Qt(Lt,z.dish?S(Et)*1.208:0,xt*.92),s.rotation.y=-.48+Lt;for(let{jewel:ge,glowLight:We,s:Ht}of tt){ge.visible=We.visible=!!z.beacons;let Ae=Math.pow(.5+.5*S(kt*3.25+Ht*.39),8);We.material.opacity=.125+Ae*.798,ge.material.color.setHex(z.alarm?16010270:Ht<0?16202523:5373922),We.material.color.copy(ge.material.color)}return{motion:le!==Lt||ee!==yt,lamps:!!z.beacons}}function Xt(xt,kt){let Jt=pt.find(ee=>ee.i===xt);return Jt.open=kt??!Jt.open,z.lockers=pt.every(ee=>ee.open)?1:pt.some(ee=>ee.open)?2:0,Jt.open?"\u8D27\u7BB1\u5DF2\u89E3\u9501":"\u8D27\u7BB1\u5DF2\u5408\u62E2"}function se(xt){let kt=At.find(Jt=>Jt.i===xt);return kt.time=0,w(272,856,.326,.043),"\u6C14\u5BC6\u81EA\u68C0\u8FDB\u884C\u4E2D"}function be(xt){let kt=J[xt];return kt.pin=!kt.pin,w(337,736,.091,.034),i[xt][0]+(kt.pin?" \xB7 \u4FDD\u6301\u5F00\u542F":z.doors?" \xB7 \u5168\u8239\u5E38\u5F00\u4E2D":" \xB7 \u6062\u590D\u611F\u5E94")}function Je(xt,kt){if(xt==="door")return be(kt);if(xt==="case")return Xt(kt);if(xt==="seal")return se(kt);if(xt==="lift")return ht.high=!ht.high,w(ht.high?63:172,ht.high?172:63,1.875,.032,"triangle"),ht.high?"\u8D27\u68AF\u4E0A\u884C":"\u8D27\u68AF\u4E0B\u884C";if(xt==="ramp")return R.mode=(R.mode+1)%3,["\u767B\u8239\u5F15\u5BFC\u5DF2\u5173\u95ED","\u767B\u8239\u65B9\u5411 \xB7 \u8DDF\u968F\u84DD\u706F","\u79BB\u8239\u65B9\u5411 \xB7 \u8DDF\u968F\u7425\u73C0\u706F"][R.mode];if(xt==="cart")return N((z.cart+1)%3),["\u673A\u52A1\u8F66\u5F00\u59CB\u5DE1\u903B","\u673A\u52A1\u8F66\u6B63\u5728\u8DDF\u968F","\u673A\u52A1\u8F66\u539F\u5730\u5F85\u547D"][z.cart]}function _r(xt,kt,Jt,ee){U.setFromCamera({x:kt,y:Jt},xt);let[le,ge]=Or(ee.x,ee.z),We=null,Ht=6;function Ae(Ke,Pe,Bi){let C=U.intersectObject(Ke,!0)[0];C&&C.distance<Ht&&(Ht=C.distance,We=[Pe,Bi])}if(ge>5.08)for(let Ke of X)Ke.i===le&&(Ke.action==="door"||ge>8.14)&&Ae(Ke.key,Ke.action,le);return ee.distanceTo(G.position)<3.5&&A([ee.x,ee.z],[G.position.x,G.position.z],0)&&Ae(G,"cart",0),We}function Or(xt,kt){let Jt=(Math.round(Math.atan2(xt,-kt)/$)+16)%16;return[Jt,xt*S(Jt*$)-kt*b(Jt*$)]}function ls(xt,kt,Jt,ee,le,ge){le||Y(xt,kt,Jt);let We=ht.height;ht.height=Qt(ht.height,Number(ht.high),xt*.551),H.position.y=.16+1.787*ht.height**2*(3-2*ht.height),k.color.setHex(We!==ht.height?16756298:7532236),zt.color.setHex([6912119,8770815,16758354][R.mode]),Bt.forEach((Ht,Ae)=>{Ht.color.copy(zt.color).multiplyScalar(R.mode===0?.211:.16+.96*Math.pow(.5+.5*b(kt*5.43+Ae*(R.mode===1?1:-1)*.788),3))}),bt+=xt*[.36,1,2.9][z.fans];for(let Ht of J){let Ke=function(Z,lt,gt){let Q=Z.x*S(Ae)-Z.z*b(Ae),Nt=Z.x*b(Ae)+Z.z*S(Ae);return K(Q-8.14)<lt&&K(Nt)<gt},Ae=Ht.i*$,Pe=!!z.doors||Ht.pin||!le&&(Ke(Jt,1.826,1.128)||Ke(G.position,1.649,.86)||Ke(ee,1.072,1.09));Ht.open!==Pe&&(!le&&Ke(Jt,2.45,2.19)&&w(Pe?121:274,Pe?372:107,.38,.025,"triangle"),Ht.open=Pe);let Bi=Ht.t;if(Ht.t=Qt(Ht.t,Pe?1:0,xt*(Pe?2.985:1.722)),Ht.t!==Bi){let Z=Ht.t*Ht.t*(3-2*Ht.t);for(let lt=0;lt<2;lt++)Ht.leaf[lt].position.x=(2*lt-1)*(.471+.823*Z),Ht.leaf[lt].scale.x=1-.425*Z,Ht.leaf[lt].visible=Z<.999;!Ht.t&&Ke(Jt,3.5,1.412)&&w(148,51,.13,.028)}Ht.pilot.color.setHex(Ht.pin?10344703:Ht.t===1?7990954:Ht.t===0?14719051:16763488);let C=z.foot===0?0:z.foot===2?.87:.129+.9*Math.pow(.5+.5*b(kt*3.497-Ht.i*L*.375),4);Tt[Ht.i].color.setHex(z.alarm?16735282:7858431).multiplyScalar(z.alarm?.6+.39*S(kt*4):C)}for(let Ht of pt)Ht.t=Qt(Ht.t,Number(Ht.open),xt*1.08),Ht.lid.rotation.x=-1.741*Ht.t*Ht.t*(3-2*Ht.t),Ht.light.color.setHex(Ht.t===1?8515046:Ht.t?16739377:16757845);for(let Ht of At)Ht.time>=0&&Ht.time<3&&(Ht.time=st(3,Ht.time+xt),Ht.hub.rotation.z=Ht.time*L/1.5,Ht.lights.forEach((Ae,Ke)=>Ae.color.setHex(Ht.time*4>Ke?7600333:4341307)),Ht.time===3&&(ge(i[Ht.i][0]+" \xB7 \u6C14\u5BC6\u6B63\u5E38"),w(519,889,.227,.046)))}function Uo(xt,kt){if(xt==="cart"&&N(kt),xt==="doors")for(let Jt of J)Jt.pin=!1;if(xt==="lockers")for(let Jt of pt)Xt(Jt.i,!!kt);z[xt]=kt}return{state:z,change:Uo,cycle:Je,deck:ls,outside:It,hit:_r,rover:G,cases:pt,bayDoors:J,hatches:At,lift:ht,ramp:R,get spin(){return bt},get angle(){return Lt},get legs(){return yt}}}function bg({cabin:n,group:t,mesh:e,box:i,disc:r,local:s,bake:o,ring:a,line:c,add:l,cushion:h,ball:f,tex:d}){let u=Math.PI,g=[-1,1],x=16772561,m=2435115,p=9605772,y=1053720,v=5658977,_=12236203,A=[],E=[],w=t(n);w.name="Flight control console";let I=[["CABIN","\u8231\u5185\u7167\u660E",["\u591C\u822A","\u6807\u51C6","\u68C0\u4FEE"],"\u8C03\u8282\u8231\u5185\u5DE5\u4F5C\u706F\uFF0C\u5F71\u54CD\u9A7E\u9A76\u8231\u4E0E\u6B65\u884C\u7532\u677F",1],["SCOPE","\u96F7\u8FBE\u91CF\u7A0B",["200 m","500 m","900 m"],"\u6539\u53D8\u4E2D\u592E\u5706\u5F62\u96F7\u8FBE\u7684\u663E\u793A\u8303\u56F4",1],["TRIM","\u8F6C\u5411\u54CD\u5E94",["\u5E73\u7A33","\u7075\u654F"],"\u6539\u53D8\u8F6C\u5411\u901F\u5EA6\u4E0E\u81EA\u52A8\u56DE\u6B63\u7684\u529B\u5EA6",0],["DRIVE","\u5DE1\u822A\u63A8\u529B",["\u4F4E\u901F","\u5DE1\u822A","\u9AD8\u901F"],"\u8BBE\u5B9A\u677E\u5F00\u52A0\u901F\u952E\u540E\u7684\u5DE1\u822A\u901F\u5EA6",1],["GRID","\u80FD\u6E90\u5206\u914D",["\u5747\u8861","\u62A4\u76FE","\u63A8\u8FDB"],"\u9009\u62E9\u62A4\u76FE\u6062\u590D\u6216\u63A8\u8FDB\u50A8\u80FD\u4F18\u5148",0],["PULSE","\u8109\u51B2\u6A21\u5F0F",["\u8FDE\u53D1","\u77ED\u70B9\u5C04"],"\u5207\u6362\u865A\u6784\u5149\u675F\u7684\u8FDE\u53D1\u6216\u4E09\u6B21\u8109\u51B2",0],["TRACK","\u7784\u51C6\u8F85\u52A9",["\u624B\u52A8","\u8F85\u52A9"],"\u5207\u6362\u8BAD\u7EC3\u65E0\u4EBA\u673A\u7684\u65B9\u5411\u8F85\u52A9",1],["HUD","\u98DE\u884C\u663E\u793A",["\u7CBE\u7B80","\u5B8C\u6574"],"\u5207\u6362\u98DE\u884C\u6807\u8BB0\u4E0E\u8FB9\u7F18\u65B9\u5411\u63D0\u793A",1]],S=I.map(T=>T[4]),b=[[0,0,"NIT"],[0,1,"STD"],[0,2,"INS"],[1,0,"200"],[1,1,"500"],[1,2,"900"],[2,0,"LO"],[2,1,"HI"],[-1,0,"RST"],[-1,1,"RST"],[3,0,"17"],[3,1,"32"],[3,2,"56"],[4,0,"BAL"],[4,1,"DEF"],[4,2,"AUX"],[5,0,"RPT"],[5,1,"3X"]],L=[],K=[];function st(T,q,et,it,rt,Pt){let N=t(w,it,rt,Pt);N.userData={control:T,w:q,h:et},E.push(N)}function ot(T){if(T===37)return"\u6307\u793A\u706F\u81EA\u68C0";if(T>=26){let[it,rt,Pt]=Rr[T-26];return rt+" \xB7 "+Pt[J(T-26)]}if(T<8){let it=I[T];return it[1]+" \xB7 "+it[2][S[T]]}let[q,et]=b[T-8];return q===-1?(et?"\u53F3\u4FA7 05 \u2013 08":"\u5DE6\u4FA7 01 \u2013 04")+" \xB7 \u6062\u590D\u9ED8\u8BA4":I[q][1]+" \xB7 "+I[q][2][et]}function mt(T){return T<0?"\u70B9\u51FB\u4EEA\u8868\u63A7\u4EF6\u3000\xB7\u30001 \u2013 8 \u4E3B\u63A7\u3000\xB7\u3000\u5E95\u6392\u4E3A\u5168\u8239\u7CFB\u7EDF":T===37?"\u6307\u793A\u706F\u81EA\u68C0\u3000\xB7\u3000\u77ED\u6682\u70B9\u4EAE\u6307\u793A\u706F\uFF0C\u4FDD\u6301\u6240\u6709\u8BBE\u7F6E":T>=26?ot(T)+"\u3000"+Rr[T-26][3]:T<8?ot(T)+"\u3000"+I[T][3]:"\u9884\u8BBE\u3000/\u3000"+ot(T)}function $(T,q,et,it,rt,Pt,N=512,Y=256){let St=document.createElement("canvas");St.width=N,St.height=Y;let Lt=new ri(St);Lt.colorSpace=an,Lt.anisotropy=4;let Et=e(T,new bn(q,et),new Le({map:Lt}),it,rt,Pt);return{ctx:St.getContext("2d"),texture:Lt,face:Et}}let ut=new Hn(16768956,1,3.5);ut.position.set(-.578,.287,.055),n.add(ut);let j=new Hn(11656703,1.56,2.88);j.position.set(.859,.036,-.535),n.add(j);let Ct=new Hn(16739120,0,3.51);Ct.position.set(0,.56,-1.725),n.add(Ct);let W=[],B=[];i(3158838,0,-1.509,-1.647,3.78,1.098,.147),i(m,0,-1.572,-1.448,2.47,.642,.175);for(let T=-5;T<=5;T++){let q=T*.211;i(y,q,-1.477,-1.336,.199,.35,.05);for(let et=0;et<8;et++)i(et%3?v:m,q,-1.357-et*.03,-1.303,.16,.013,.018);for(let et of g)r(p,q+.079*et,-1.626,-1.302,.009,.027,u/2)}for(let T of g){i(p,T*1.237,-1.246,-1.348,.059,.648,.149),i(m,T*.681,-1.282,-1.345,.891,.028,.145);for(let q=0;q<8;q++)i(m,T*(1.372+q*.056),-1.278,-1.43,.04,.754,.241)}i(y,0,-.744,-1.361,1.991,.598,.383),i(m,0,-.726,-1.165,1.913,.573,.032);for(let T of g){i(7632758,T*.506,-.43,-1.338,.959,.033,.351),i(9737099,T*.506,-.412,-1.213,.919,.011,.061),i(y,T*.506,-.411,-1.36,.836,.013,.161);for(let q=0;q<37;q++)i(6316897,T*(.114+q*.022),-.401,-1.36,.006,.009,.148);for(let q=0;q<8;q++)r(m,T*(.109+q*.119),-.405,-1.214,.008,.006);for(let q=0;q<4;q++)i(q%2?13872745:y,T*(.898+q*.019),-.443,-1.126,.015,.013,.007,0,0,-.417)}for(let T of g){i(p,0,-.732+T*.292,-1.154,1.943,.016,.036),i(v,T*.948,-.742,-1.153,.028,.583,.044);for(let et=0;et<16;et++)i(m,T*(.248+et*.042),-.449,-1.237,.029,.052,.117);for(let et=0;et<9;et++){let it=T*(.242+et*.081);i(y,it,-.888,-1.127,.072,.12,.067);let rt=T<0?8-et:et+9,[Pt,N,Y]=b[rt],St=t(w,it,-.912,-1.088);St.name="Preset "+rt,L[rt]={key:St,time:0};let Lt=Pt<0?10301981:[5328715,3097165,5586993,3228495,6310971,4797226][Pt];e(St,h,new ln({map:d.metal,roughness:.5,color:Lt})).scale.set(.061,.066,.044);let Et=$(St,.051,.035,0,0,.023,126,80);Et.ctx.fillStyle=Pt<0?"#642415":"#171b1d",Et.ctx.fillRect(0,0,126,80),Et.ctx.font="bold 61px monospace",Et.ctx.textAlign="center",Et.ctx.fillStyle="#fff2d8",Et.ctx.fillText(Y,63,62,114),K[rt]=e(w,new zn(.038,.012,.014),new Le,it,-.858,-1.087),st(rt+8,.078,.129,it,-.904,-1.057),r(y,it,-.99,-1.108,.027,.062,u/2),r(p,it,-.99,-1.067,.021,.025,u/2)}let q=t(w,T*1.141,-.712,-1.273);q.rotation.y=-T*.347,s(T*1.141,-.712,-1.273,-T*.347,()=>{i(m,0,0,0,.409,.534,.316),i(y,0,0,.169,.373,.497,.036);for(let et=0;et<2;et++){let it=(et-.5)*.17,rt=t(q,it,.141,.225);rt.name="Needle "+B.length,B.push(rt),e(rt,new zn(.004,.054,.003),new Le({color:et?10480639:16758629}),0,.018,0),r(p,it,.141,.227,.008,.016,u/2),a(it,.141,.206,.071,.011,p,0),r(y,it,.141,.205,.064,.019,u/2);for(let Pt=-5;Pt<=5;Pt++)s(it,.141,0,0,()=>i(x,0,.049,.221,.003,.009,.003,0,0,0,!0),0,Pt*.407);for(let Pt=0;Pt<3;Pt++)r(p,it,-.103-Pt*.045,.209,.016,.044,u/2),i(Pt===1?16737342:7576765,it+.05,-.103-Pt*.045,.204,.019,.026,.016,0,0,0,!0)}for(let et=0;et<7;et++)i(3683630,(et-3)*.041,.007,.199,.036,.045,.034),i(et%3?x:5548266,(et-3)*.041,.007,.219,.026,.036,.011,0,0,0,!0)});for(let et=0;et<4;et++){let it=T<0?3-et:4+et,rt=T*(.309+et*.178),Pt=-.637,N=[0,1,3,4].includes(it),Y=it===5?15164724:it===3?13217401:12696753;i(y,rt,Pt,-1.136,.17,.349,.042),i(it%3?4210754:4605766,rt,Pt,-1.113,.155,.334,.019);for(let bt of g)for(let It of g)r(_,rt+bt*.064,Pt+It*.152,-1.096,.008,.013,u/2),i(m,rt+bt*.064,Pt+It*.152,-1.089,.011,.002,.002,0,0,bt*.66);let St=$(w,.145,.088,rt,-.538,-1.095,304,180);W[it]=St;let Lt=t(w,rt,-.676,-1.085);Lt.name="Control "+it;let Et;if(N){r(m,rt,-.676,-1.101,.066,.02,u/2);for(let bt=-5;bt<=5;bt++)s(rt,-.676,0,0,()=>i(x,0,.058,-1.084,.002,.009,.003),0,bt*.426);Et=()=>{r(p,0,0,.029,.048,.058,u/2),r(y,0,0,.057,.039,.017,u/2);for(let bt=0;bt<18;bt++)s(0,0,0,0,()=>i(v,0,.047,.032,.009,.007,.047),0,bt*u/9);i(Y,0,.019,.067,.008,.036,.003,0,0,0,!0)}}else{i(y,rt,-.676,-1.093,.077,.14,.028),r(p,rt,-.676,-1.075,.034,.031,u/2);for(let bt of g)c(p,[rt+bt*.056,-.738,-1.097],[rt+bt*.056,-.72,-1.037],.006),c(p,[rt+bt*.056,-.72,-1.037],[rt+bt*.056,-.634,-1.037],.006),c(p,[rt+bt*.056,-.634,-1.037],[rt+bt*.056,-.615,-1.097],.006);Et=()=>{r(p,0,0,.048,.013,.1,u/2),l(h,Y,0,0,.093,.061,.029,.052),i(y,0,0,.12,.026,.006,.003)}}let yt=e(w,new zn(.076,.012,.014),new Le,rt,-.776,-1.092);A[it]={build:Et,pivot:Lt,indicator:yt,rotary:N,from:0,to:0,age:1},st(it,.174,.352,rt,-.637,-1.033)}}let O=[],z=["\u98CE\u673A","\u5BFC\u706F","\u8231\u95E8","\u8B66\u62A5","\u5C0F\u8F66","\u6295\u5F71","\u7535\u53F0","\u7167\u660E","\u5929\u7EBF","\u822A\u706F","\u8D27\u7BB1","\u706F\u68C0"],J=()=>0,pt=()=>{},X=0;i(v,0,-1.129,-1.163,1.977,.204,.135),i(y,0,-1.126,-1.087,1.924,.172,.028);for(let T of g)for(let q of g)r(p,T*.974,-1.128+q*.083,-1.087,.009,.015,u/2);for(let T=0;T<12;T++){let q=(T-5.5)*.157;i(4672844,q,-1.128,-1.061,.147,.149,.032),i(y,q,-1.147,-1.037,.136,.094,.029);let et=t(w,q,-1.147,-1.022);et.name="Utility "+T,e(et,h,new ln({color:T===3?16541499:9013890,map:d.metal,roughness:.369})).scale.set(.12,.087,.05);let rt=$(et,.104,.068,0,0,.026,220,136),Pt=()=>{let Y=rt.ctx;Y.fillStyle=T===3?"#872e13":T===11?"#724c1e":"#1e262b",Y.fillRect(0,0,220,136),Y.textAlign="center",Y.fillStyle="#fff2ce",Y.font="bold 74px sans-serif",Y.fillText($n(z[T]),110,97,210),rt.texture.needsUpdate=!0};Pt();let N=e(w,new zn(.075,.015,.012),new Le,q,-1.074,-1.04);st(26+T,.152,.154,q,-1.129,-.992),O.push({pivot:et,led:N,t:0,refresh:Pt})}function tt(T,q){J=T,pt=q;for(let[et,it]of O.entries())At(et,it)}function At(T,q){let et=J(T);q.led.material.color.setHex(X>0?16772531:q.t>0?16777215:et?T===3?16731169:et===2?16757833:6610943:3358785)}i(m,0,-.64,-1.108,.427,.397,.127),i(y,0,-.64,-1.039,.402,.358,.021);for(let T of g)for(let q of g)r(p,T*.191,-.639+.164*q,-1.019,.006,.016,u/2);let Tt=$(w,.369,.31,0,-.634,-1.021,512,430),vt=$(w,.375,.112,0,-.932,-1.118,564,168);o(w);function Vt(T,q=!1){let et=S[T],it=A[T];it.from=it.pivot.rotation[it.rotary?"z":"x"],it.to=it.rotary?(1-et)*1.27:et?-.66:.66,it.age=q?1:0;let rt=et?"#a2ebff":"#ffc16c";it.indicator.material.color.set(rt),Qt(T,rt)}function Qt(T,q=S[T]?"#a2ebff":"#ffc16c"){let[et,it,rt]=I[T],Pt=S[T],{ctx:N,texture:Y}=W[T];N.fillStyle="#111516",N.fillRect(0,0,304,180),N.textAlign="center",N.font="bold 33px monospace",N.fillStyle="#b6aca0",N.fillText("0"+(T+1)+"  "+et,152,37),N.fillStyle="#fff3d9",N.font="bold 45px sans-serif",N.fillText($n(it),152,96,277),N.fillStyle=q,N.font="bold 48px sans-serif",N.fillText($n(rt[Pt]),152,157,277),Y.needsUpdate=!0}for(let T=0;T<8;T++)Vt(T,!0),A[T].build(),o(A[T].pivot);let U=t(n,0,-.46,-.694),wt=[],_t=t(U),D=t(U),H=[],k=[],nt=[],ht=t(U);for(let T=0;T<8;T++)r(T%2?m:v,0,0,-.109-T*.023,.064+T*.001,.016,u/2);for(let T of g){for(let q=0;q<3;q++)c(q===2?9655603:y,[T*.052,-.018+q*.012,.016],[T*.189,.019+q*.012,.062],.004);for(let q=0;q<4;q++){let et=.078+q*.031,it=(et-.042)*.224;s(T*et,it,.27*(et-.042),0,()=>{r(q===1?11568200:p,0,0,0,.026,.008,0,0,1.57),r(y,0,0,0,.027,.003,0,0,1.57)},0,T*.215)}i(p,.159*T,.031,.039,.021,.066,.044,0,0,T*.208),r(m,.159*T,.031,.062,.011,.016,u/2),r(_,.159*T,.031,.073,.007,.006,u/2),i(y,.159*T,.031,.0765,.01,.002,.001,0,0,T*.69)}s(0,.004,.049,0,()=>{l(h,3750716,0,0,0,.163,.106,.039),i(9867130,0,0,.02,.147,.087,.006),i(y,0,0,.025,.141,.081,.007);for(let T of g)for(let q of g)r(p,T*.065,q*.034,.029,.0046,.005,u/2),i(m,T*.065,q*.034,.032,.006,.001,.001,0,0,T*q*.67)},-.383),o(ht);let Bt=$(U,.118,.064,0,.016,.078,352,190);Bt.face.rotation.x=-.383;let zt=0;function R(T,q,et,it,rt,Pt){let N=Bt.ctx;N.fillStyle="#061316",N.fillRect(0,0,352,190),N.fillStyle=it?"#f34d2a":rt>.22?"#ffb674":"#91e9ee",N.font="bold 38px monospace",N.fillText(it?"COOL":Pt?"GNR":"NAV",14,54),N.font="bold 34px monospace",N.fillStyle="#eed3a3",N.fillText(S[5]?"3X":"RPT",254,54),N.strokeStyle="#63827e",N.lineWidth=3;for(let Y of[25,60])N.beginPath(),N.arc(176,80,Y,0,6.29),N.stroke();N.strokeRect(112,79,128,2),N.strokeRect(175,14,2,130),N.fillStyle="#a4ffff",N.fillRect(168+T*41,72-q*41,16,16);for(let Y=0;Y<18;Y++)N.fillStyle=it?"#ff4c2e":et*18>Y?Y>13?"#ff6945":"#ecb56a":"#284043",N.fillRect(16+Y*18,157,14,19);Bt.texture.needsUpdate=!0}i(m,0,-.026,-.065,.141,.12,.207),r(m,0,0,-.237,.053,.449,u/2),r(p,0,0,-.031,.062,.053,u/2),r(2697771,0,0,.009,.049,.043,u/2);for(let T=-2;T<=2;T++)i(T?p:14723925,0,T*.009,.034,.059-.004*T*T,.003,.003);for(let T of g){c(v,[.042*T,0,0],[.214*T,.039,.047],.022),c(m,[.042*T,-.027,0],[.216*T,.016,.049],.017);let q=T*.208;o(_t);let et=t(U),it=t(D);k.push(et),nt.push(it);let rt=t(et,q,.062,.048);rt.rotation.set(-.141,0,T*.093,"YXZ"),wt.push(e(rt,new kn(.022,.022,.016,32),new ln({color:15024155,roughness:.33}),0,.1,0)),s(q,.062,.048,0,()=>{r(y,0,0,0,.026,.173);for(let Y=-5;Y<=5;Y++)r(Y%2?m:1578265,0,.013*Y,0,.028,.006);r(p,0,.089,0,.028,.017),r(m,0,.095,0,.024,.006);for(let Y=0;Y<16;Y++){let St=Y*u/8;i(6315355,.028*Math.sin(St),.088,.028*Math.cos(St),.002,.011,.002)}o(et),l(f,3419948,T*.024,-.022,.036,.052,.076,.041),l(h,5720899,T*.032,-.029,.064,.063,.082,.026);for(let Y=0;Y<4;Y++){let St=.027-Y*.024,Lt=.0125-Y*63e-5;l(f,4800312,-T*.015,St,.024,.039,Lt,.018),l(f,2696225,-T*.036,St,.004,.017,Lt,.027),i(9667188,-T*.004,St+.007,.039,.026,.002,.004)}for(let Y=0;Y<4;Y++)l(h,Y===1?7627351:6904138,T*.038,.022-Y*.023,.062,.034,.019,.024,0,-T*.21,T*.066),i(2826783,T*.039,.021-Y*.023,.075,.021,.002,.002);for(let Y=0;Y<12;Y++)i(12823172,T*.05,-.059+Y*.007,.078,.0016,.003,.001);l(f,5588283,T*.004,.027,.047,.03,.033,.021);for(let Y=0;Y<3;Y++)i(2762534,T*(.019+Y*.014),-.026,.078,.003,.049,.002);s(T*.049,-.094,.065,0,()=>{r(2170656,0,0,0,.061,.078);for(let Y of[-.031,.032])r(p,0,Y,0,.062,.008);for(let Y=0;Y<16;Y++)s(0,0,0,Y*u/8,()=>{i(7496535,0,0,.061,.017,.043,.006),r(10785914,0,.011,.066,.003,.004,u/2)});for(let Y=0;Y<2;Y++)r(3551796,0,-.017-Y*.009,0,.064,.003);r(10898724,0,-.146,0,.081,.227);for(let Y=0;Y<6;Y++)r(Y===2?13022363:8993819,0,-.049-Y*.019,0,.084,.009)},-.61,T*.484),o(it)},-.141,T*.093);let Pt=t(it,q+T*.015,.062,.048);Pt.rotation.copy(rt.rotation);let N=t(Pt,-T*.007,.027,.045);H.push(N),l(f,5258804,-T*.006,.028,-.002,.022,.044,.02,-.205,0,T*.16),l(f,6706247,-T*.011,.067,-.018,.02,.033,.019,-.642,0,-T*.1),l(f,3616299,-T*.004,.091,-.041,.019,.016,.023,-.34,0,-T*.24),l(h,8482909,-T*.013,.072,-.001,.024,.029,.009,-.51);for(let Y=0;Y<3;Y++)i(2629144,-T*.012,.042+Y*.005,.013-Y*.001,.027,.002,.004,-.231);o(N)}let M=new Pi,G=new Ie;function V(T,q,et){M.setFromCamera({x:q,y:et},T);let{origin:it,direction:rt}=M.ray.applyMatrix4(G.copy(w.matrixWorld).invert());for(let{position:Pt,userData:N}of E){let Y=(Pt.z-it.z)/rt.z;if(Y>0&&Math.abs(it.x+Y*rt.x-Pt.x)<=N.w/2&&Math.abs(it.y+Y*rt.y-Pt.y)<=N.h/2)return N.control}return-1}function at(T,q,et,it){if(!U.visible)return null;let rt=new F,Pt=(Y,St,Lt)=>rt.set(Y,St,Lt).applyMatrix4(U.matrixWorld).project(T).clone(),N=Y=>Math.hypot((q-Y.x)*T.aspect,et-Y.y);for(let Y=0;Y<2;Y++){let St=g[Y],Lt=k[Y].matrixWorld,Et=rt.set(.203*St,.17,.043).applyMatrix4(Lt).project(T).clone(),yt=rt.set(.214*St,.052,.072).applyMatrix4(Lt).project(T).clone(),bt=Math.hypot((Et.x-yt.x)*T.aspect,Et.y-yt.y),It=N(Et)<Math.max(.056,bt*.45);if(it&&It)return"cap";if(It||N(yt)<Math.max(.09,bt*.96))return it?"grip":Y===0?"left":"right"}return N(Pt(0,0,.06))<.161?"grip":null}function ft(T){if(T>=26)return O[T-26].t=.22,T===37?X=1.45:pt(T-26),ot(T);if(T<8)S[T]=(S[T]+1)%I[T][2].length,Vt(T);else{let[q,et]=b[T-8];if(L[T-8].time=.226,q<0)for(let it=et*4;it<et*4+4;it++)S[it]=I[it][4],Vt(it);else S[q]=et,Vt(q)}return ot(T)}function Dt(T,q,et,it,rt,Pt,N,Y,St,Lt,Et,yt){for(let It=0;It<2;It++){let Xt=k[It],se=nt[It],be=Et||!yt?0:It?yt.x:yt.yaw,Je=Et||!yt?0:It?yt.y:yt.thrust,_r=new Gn().setFromEuler(new In(-.15*Je,g[It]*Je*.228,-.14*be));Xt.quaternion.slerp(_r,Et?1:1-Math.exp(-T*18)),Xt.position.x=Et?0:Xt.position.x+(.021*be-Xt.position.x)*(1-Math.exp(-T*18)),se.position.copy(Xt.position),se.quaternion.copy(Xt.quaternion)}ut.intensity=[.36,2.43,4.37][S[0]],j.intensity=[.26,1.37,2.56][S[0]],ut.color.setHex(S[0]?16769468:16738373),Ct.intensity=Pt*8+rt*1.46,zt+=(+!!Y-zt)*(1-Math.exp(-T*(Y?45:18)));let bt=Math.max(zt,rt*.93);H.forEach((It,Xt)=>{let se=Et||Xt===1?bt:0;It.rotation.x=-.194*se+.1-rt*.031,It.rotation.z=g[Xt]*(.23*se-.157);let be=wt[Xt];be.position.y=.106-se*.009,!Et&&Xt===0?(be.material.color.setHex(4560583),be.material.emissive.setRGB(.01,.14,.2+.56*Math.abs(yt?.thrust??0))):(be.material.color.setHex(15024155),be.material.emissive.setRGB(.149+rt*.885,.014+rt*.084,.003+rt*.011))}),U.visible=!N,N||R(q,et,St,Lt,rt,Et),U.rotation.z=-q*(Et?.31:.43)+it*.094,U.rotation.y=-q*(Et?.144:.051),U.rotation.x=et*.239+rt*.036,U.position.y=-.46+et*.039+rt*.007,U.position.z=-.694+et*.065+rt*.016,X=Math.max(0,X-T),O.forEach((It,Xt)=>{It.pivot.position.z=-1.022-.019*Math.min(1,It.t*12),At(Xt,It),It.t=Math.max(0,It.t-T)}),L.forEach((It,Xt)=>{let[se,be]=b[Xt];It.key.position.z=-1.088-.024*Math.min(1,It.time*12),K[Xt].material.color.setHex(X>0?16772531:It.time>0?16774351:se<0?16540212:S[se]===be?se%2?16299356:6414847:4081479),It.time=Math.max(0,It.time-T)});for(let[It,Xt]of A.entries()){Xt.indicator.material.color.setHex(X>0?16772531:S[It]?10677247:16761196),Xt.age=Math.min(1,Xt.age+T*7.4);let se=Xt.age*(2-Xt.age);Xt.pivot.rotation[Xt.rotary?"z":"x"]=Xt.from+(Xt.to-Xt.from)*se}}function Rt({contacts:T,speed:q,hp:et,boost:it,heat:rt,wave:Pt,kills:N,clock:Y,roll:St,offline:Lt,locked:Et}){let yt=[Math.min(1,Math.abs(q)/120),it,et/100,rt];B.forEach((be,Je)=>be.rotation.z=1.919-3.838*yt[Je]);let{ctx:bt}=Tt,It=[200,500,900][S[1]];bt.fillStyle="#030f12",bt.fillRect(0,0,512,430),bt.lineWidth=2,bt.strokeStyle="#25635e",bt.font="bold 20px monospace";for(let be of[40,80,120,160])bt.beginPath(),bt.arc(182,215,be,0,u*2),bt.stroke();for(let be=0;be<12;be++){let Je=be*u/6;bt.beginPath(),bt.moveTo(182,215),bt.lineTo(182+160*Math.cos(Je),215+160*Math.sin(Je)),bt.stroke()}bt.strokeStyle="#61cdb2",bt.lineWidth=3,bt.beginPath(),bt.moveTo(182,215),bt.lineTo(182+159*Math.cos(Y*1.7),215+159*Math.sin(Y*1.7)),bt.stroke(),bt.fillStyle="#a9fff1",bt.beginPath(),bt.moveTo(182,202),bt.lineTo(190,225),bt.lineTo(174,225),bt.fill();for(let[be,Je]of T)Math.hypot(be,Je)<It&&(bt.fillStyle="#ff8253",bt.fillRect(175+be*160/It,208-Je*160/It,14,14));bt.fillStyle="#aefce5",bt.font="bold 26px monospace",bt.fillText(Lt?"DOCKED":"SCAN   "+It+" M",22,34),[["VEL",Math.round(q)],["DEF",Math.round(et)],["AUX",Math.round(it*100)],["TMP",Math.round(rt*100)]].forEach(([be,Je],_r)=>{bt.fillStyle="#91baae",bt.fillText(be,363,59+89*_r),bt.fillStyle=_r===3&&Je>79?"#ff7743":"#b7fff4",bt.font="bold 37px monospace",bt.fillText(Je,363,101+_r*89),bt.font="bold 26px monospace"}),bt.fillStyle="#80dabc",bt.fillText("WAVE "+String(Pt).padStart(2,"0")+"    /    HITS "+N,20,410),Tt.texture.needsUpdate=!0;let se=vt.ctx;se.fillStyle="#0a1019",se.fillRect(0,0,564,168),se.font="bold 33px monospace",se.fillStyle="#b1e6ff",se.fillText("BANK "+Math.round(-St*180/u)+"\xB0",13,40);for(let be=0;be<28;be++)se.fillStyle=rt*28>be?be>20?"#ff7354":"#fac371":"#373536",se.fillRect(16+be*19,66,14,32);se.fillStyle="#ffdc9a",se.fillText(Et?"THERMAL HOLD":q<-.5?"REVERSE":Math.abs(q)<.5?"STOP":"DRIVE  "+Math.round(q)+" M/S",13,145),vt.texture.needsUpdate=!0}function Ot(T,q,et,it){let rt=t(T,q,et,it);for(let Pt of U.children)Pt!==D&&rt.add(Pt.clone());return rt}function Mt(){for(let T=0;T<8;T++)Qt(T);for(let T of O)T.refresh()}return{relabel:Mt,handles:k,state:S,connect:tt,controlData:I,brief:ot,legend:mt,cycle:ft,pick:V,screens:Rt,animate:Dt,yoke:U,gloves:D,deck:w,targets:E,gripAt:at,caps:wt,thumbs:H,idleHelm:Ot}}var Kc=new F;function Pr(n,t,e,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Kc.copy(t),Kc[i]=0,Kc.normalize();let l=.5*o/(o+a),h=1-Kc.angleTo(n)/c;return Math.sign(Kc[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Du=class n extends zn{constructor(t=1,e=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new F,l=new F,h=new F(t,e,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,x=new F,m=.5/o;for(let p=0,y=0;p<f.length;p+=3,y+=2)switch(c.fromArray(f,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[p+0]=h.x*Math.sign(c.x)+l.x*s,f[p+1]=h.y*Math.sign(c.y)+l.y*s,f[p+2]=h.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),u[y+0]=Pr(x,l,"z","y",s,i),u[y+1]=1-Pr(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),u[y+0]=1-Pr(x,l,"z","y",s,i),u[y+1]=1-Pr(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),u[y+0]=1-Pr(x,l,"x","z",s,t),u[y+1]=Pr(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),u[y+0]=1-Pr(x,l,"x","z",s,t),u[y+1]=1-Pr(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),u[y+0]=1-Pr(x,l,"x","y",s,t),u[y+1]=1-Pr(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),u[y+0]=Pr(x,l,"x","y",s,t),u[y+1]=1-Pr(x,l,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function Yp(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new Oe,l=0;for(let h=0;h<n.length;++h){let f=n[h],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(f.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!r.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=n[d].attributes.position.count}c.setIndex(f)}for(let h in s){let f=Tg(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<o[h].length;++x)u.push(o[h][x][d]);let g=Tg(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Tg(n){let t,e,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new On(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let d=0,u=h.count;d<u;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+f,g,x)}}else o.set(h.array,c);c+=h.count*e}return r!==void 0&&(a.gpuType=r),a}var ct=n=>document.getElementById(n),pn=F,Ut=Math.PI,Ue=Ut*2,{sin:re,cos:_e,abs:je,min:ti,max:en}=Math,Ge=Tl.clamp;dg();var Zp=444;function fe(){return Zp=16807*Zp%2147483647,Zp/2147483647}function _M(){try{return new Cu({antialias:!0,alpha:!1})}catch(n){throw xe(ct("loading"),"\u8BF7\u5728\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u4E2D\u5F00\u542F\u786C\u4EF6\u52A0\u901F"),n}}var Dn=_M(),En=Dn.domElement;document.body.prepend(En);Dn.autoClear=!1;var fr=new Yr,_a=new Yr,Ss=new Yr,Fn=new Yr,ne=new li(41,1,.08,1600),Qc=ne.clone(),Lr=ne.clone(),yM=new Gc,Xn={};await Promise.all(["sky","metal","world","earth","clouds","armor","patina","grating","alloy","lining"].map(async n=>{let t=Xn[n]=await yM.loadAsync(globalThis.files?.[n]||n+".jpg");t.colorSpace=["patina","earth","clouds"].includes(n)?jr:an,t.anisotropy=Math.min(8,Dn.capabilities.getMaxAnisotropy()),t.wrapS=t.wrapT=Sr}));function Re(n,t,e,i=0,r=0,s=0){let o=new yn(t,e);return n.add(o),o.position.set(i,r,s),o}function rn(n,t=0,e=0,i=0){let r=new Bn;return n.add(r),r.position.set(t,e,i),r}var Hl=n=>new Le({color:n}),Zl=new tr(1,32,20),m0=new zn,g0=new kn(1,1,1,28),Ug=new pn(0,1,0);function x0(n,t=1){n.add(new co(12901375,7695494,1.14*t));for(let[e,i,r,s,o]of[[-7,8,-3,16769727,3.25],[5,1,2,8966143,1.36],[1,-4,-6,11979775,.48]]){let a=new yl(s,o*t);a.position.set(e,i,r),n.add(a)}}x0(fr);x0(Ss,.55);x0(Fn,.29);var zu=document.createElement("canvas");zu.width=zu.height=128;var _0=zu.getContext("2d"),Ng=_0.createRadialGradient(64,64,0,64,64,64);for(let[n,t]of[[0,"#ffffffff"],[.12,"#ffffffb5"],[.4,"#ffffff39"],[1,"#ffffff00"]])Ng.addColorStop(n,t);_0.fillStyle=Ng;_0.fillRect(0,0,128,128);var jl=new ri(zu),jp=new Map;function rs(n,t,e,i,r,s,o=1){let a=r+":"+o;jp.has(a)||jp.set(a,new ro({map:jl,color:r,depthWrite:!1,transparent:!0,opacity:o,blending:vi}));let c=new qo(jp.get(a));return n.add(c),c.position.set(t,e,i),c.scale.setScalar(s),c}var vM=Re(_a,new tr(1050,64,32),new Le({side:Zn,map:Xn.sky}));for(let n=0;n<3;n++){let t=[];for(let i=0;i<[15500,3e3,550][n];i++){let r=fe()*Ue,s=Math.acos(fe()*2-1);t.push(740*re(r)*re(s),740*_e(s),740*_e(r)*re(s))}let e=new Oe;e.setAttribute("position",new oe(t,3)),_a.add(new Ds(e,new fl({size:[1,1.45,2.5][n],sizeAttenuation:!1,transparent:!0,opacity:[.48,.82,1][n],color:[11915262,16772566,16777215][n]})))}var Wl=rn(_a),MM=Re(Wl,new tr(108,96,64),new Sn({uniforms:{map:{value:Xn.world},tint:{value:new me(16777215)}},vertexShader:"varying vec3 N;varying vec2 U;void main(){N=normalMatrix*normal;U=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 N;varying vec2 U;uniform sampler2D map;uniform vec3 tint;
 void main(){vec3 n=normalize(N);float l=dot(n,normalize(vec3(-.86,.48,-.24)));
 vec3 c=texture2D(map,U).rgb*(.042+max(0.,l)*1.55)+vec3(.002,.006,.019);
 c+=pow(1.-max(0.,dot(n,normalize(vec3(-.34,-.15,1.)))),3.)*vec3(.18,.59,1.)*smoothstep(-.33,.7,l);
 gl_FragColor=vec4(c*tint,1.);
 #include <colorspace_fragment>
 }`}));rs(Wl,0,0,0,4355838,346,.49);var gn=new Du(1,1,1,1,.118),fn=rn(fr),Un=15065555,bs=10701109,dt=9409427,Wt=3817540,Kt=1448737,$t=11842732,oi=12949842,Xl=[],Nu=new Ie;function qt(n,t,e,i,r,s=0,o=0){let a=Nu;Nu=a.clone().multiply(new Ie().makeRotationFromEuler(new In(s,i,o,"YXZ")).setPosition(n,t,e)),r(),Nu=a}function ze(n,t,e,i,r,s=1,o=1,a=1,c=0,l=0,h=0,f=!1){let d=new Ie().makeRotationFromEuler(new In(c,l,h,"YXZ")).scale(new pn(s,o,a)).setPosition(e,i,r);Xl.push({g:n,c:t,mat:d.premultiply(Nu),light:f})}var P=(...n)=>ze(m0,...n),Gt=(n,t,e,i,r,s,...o)=>ze(g0,n,t,e,i,r,s,r,...o);function Me(n,t,e,i){let r=new pn(...t),s=new pn(...e),o=r.clone().lerp(s,.5),a=new In().setFromQuaternion(new Gn().setFromUnitVectors(Ug,s.clone().sub(r).normalize()),"YXZ");Gt(n,...o.toArray(),i,r.distanceTo(s),a.x,a.y,a.z)}function qn(n){for(let t of[!1,!0]){let e=Xl.filter(a=>a.light===t),i=new Map,r=t?new Le:n===Fn?new ln({map:Xn.metal,roughness:.67,metalness:.142,side:jn}):new ln({map:Xn.metal,metalness:.25,roughness:.56,side:jn}),s=[],o=[];for(let a of e)if(a.g===m0||a.g===g0||a.g===Zl||a.g===gn)i.has(a.g)||i.set(a.g,[]),i.get(a.g).push(a);else{let c=a.g.index?a.g.toNonIndexed():a.g.clone();c.applyMatrix4(a.mat);let l=c.attributes.position.count,h=new me(a.c),f=new Float32Array(l*3);for(let d=0;d<l;d++)h.toArray(f,d*3);c.setAttribute("color",new On(f,3)),(a.g.armor&&n===fn?o:s).push(c)}if(o.length){let a=r.clone();a.map=Xn.armor,a.bumpMap=Xn.armor,a.bumpScale=.024,a.roughness=.69,a.vertexColors=!0,Re(n,Yp(o),a)}if(s.length){let a=r.clone();a.vertexColors=!0,Re(n,Yp(s),a)}for(let[a,c]of i){let l=new Yo(a,r,c.length);c.forEach((h,f)=>{l.setMatrixAt(f,h.mat),l.setColorAt(f,new me(h.c))}),n.add(l)}}Xl=[]}var SM=0;function Fu(n,t,e){let i=new Oe,r=[],s=[];function o(c,l,h){for(let f of[c,l,h])r.push(...f),s.push((f[0]+f[1])*.19,f[2]*.19)}let a=n.map(([c,l,h])=>[c,l-t,h]);for(let c=1;c<n.length-1;c++)o(n[0],n[c],n[c+1]);for(let c=1;c<n.length-1;c++)o(a[0],a[c+1],a[c]);if(n.forEach((c,l)=>{let h=(l+1)%n.length;o(c,a[l],a[h]),o(c,a[h],n[h])}),n.length===4&&t>.09){let c=SM++*37%64,l=[0,1,2,0,2,3],h=[];for(let f of l)h.push((c%8+([1,2].includes(f)?.998:.002))/8,(Math.floor(c/8)+(f>1?.998:.002))/8);for(let f=0;f<12;f++)s[f]=h[f];for(let f=12;f<s.length;f++)s[f]*=.17;i.armor=!0}i.setAttribute("position",new oe(r,3)),i.setAttribute("uv",new oe(s,2)),i.computeVertexNormals(),ze(i,e,0,0,0)}function eh(){let n=fe();return n<.033?10112317:n<.048?13149551:n<.1?9867658:n<.3?12368562:[Un,14013644,15854556,13223872][Math.floor(fe()*4)]}function Ee(n,t,e,i,r,s,o=Ut/2,a=0){ze(new wr(i,r,6,36),s,n,t,e,1,1,1,o,a)}function bM(n,t,e,i,r,s){for(let o=0;o<s;o++)P([dt,Wt,$t,Kt,Un][o%5],n+i*(fe()-.5),t+.068,e+r*(fe()-.5),.065+fe()*.21,.07+fe()*.22,.11+fe()*.47)}Gt(Wt,0,0,0,12.24,1.38);for(let n of[0,Ut])qt(0,0,0,0,()=>{ze(new kn(2.15,12.56,1.43,96),5264467,0,1.36,0);let t=e=>2.5-.143*e;for(let e=0;e<52;e++){let i=e*Ue/52,r=(e+1)*Ue/52,s=2.22;for(let o=0;o<5;o++){let a=o===4?12.76:4.3+o*2.02+fe()*.94,c=fe()*.088,l=(h,f)=>[re(h)*f,t(f)+c,_e(h)*f];Fu([l(i+.0015,s),l(i+.0015,a),l(r-.0015,a),l(r-.0015,s)],.16,eh()),s=a+.034}qt(0,0,0,(i+r)/2,()=>{for(let o=0;o<10;o++){let a=3.1+fe()*9.36,c=(fe()-.5)*a*.086;P(o%3?$t:Wt,c,t(a)+.1,a,.08+fe()*.18,.046,.075+fe()*.34,.142)}e%4===0&&(P(Kt,0,1.32,8.6,.83,.12,2.26,.14),bM(0,1.47,8.42,.71,1.72,16))})}Gt(dt,0,2.15,0,2.52,.41),Gt(Un,0,2.41,0,2.23,.23),Ee(0,2.55,0,1.84,.11,Wt),Gt($t,0,2.59,0,1.66,.22),Gt(Kt,0,2.72,0,.9,.12),Ee(0,2.78,0,.94,.074,Un);for(let e=0;e<8;e++)P(dt,0,2.8,0,1.81,.07,.056,0,e*Ut/8);for(let e of[-1,1]){P(dt,e*.44,2.99,-.55,.48,.5,1.5);for(let i of[2.89,3.15])Me(Wt,[e*.44,i,-1],[e*.44,i,-4.16],.083),Me($t,[e*.44,i,-1],[e*.44,i,-2.52],.139)}},0,n);var Fg=[];for(let n=0;n<144;n++)qt(0,0,0,n*Ue/144,()=>{P(Wt,0,0,12.26,.53,1.24,.33);for(let t=0;t<5;t++)P(t%3?dt:$t,fe()*.38-.19,fe()*.92-.46,12.47,.19+fe()*.27,.08+fe()*.21,.22+fe()*.32);(n<19||n>125)&&(P(Kt,0,0,12.78,.59,1.28,.22),P(4833279,0,0,12.92,.557,.94,.1,0,0,0,!0),P(14680063,0,0,12.99,.53,.59,.08,0,0,0,!0),n%2===0&&Fg.push(rs(fn,re(n*Ue/144)*13.14,0,_e(n*Ue/144)*13.14,2665471,4.9,.73)))});for(let n of[-1,1]){qt(n*10.56,0,0,n*Ut/2,()=>{P(dt,0,0,-2.9,4.15,2.44,10);for(let e=0;e<10;e++)P(eh(),0,1.75-.057*e,-6.8+e*.96,3.95,.26,.924,.05);Gt($t,0,0,2.2,1.53,1.33,Ut/2),Gt(Wt,0,0,2.95,1.22,.22,Ut/2),Ee(0,0,3.1,1.26,.15,Un,0),Gt(dt,0,0,3.11,.94,.13,Ut/2);for(let e=0;e<8;e++)P(Wt,0,0,3.2,1.79,.1,.09,0,0,e*Ut/8)});let t=(e,i,r)=>[n*(1.46+(1.49+(22-e)*.473)*i),r,-e];Fu([t(6,0,.59),t(6,1,.59),t(22,1,.59),t(22,0,.59)],1.28,Wt);for(let e=0;e<9;e++)for(let i=0;i<3;i++){let r=6+e*1.78,s=ti(22,r+1.735),o=i/3+.007,a=(i+1)/3-.007,c=1.62-(r-6)*.056;Fu([t(r,o,c),t(r,a,c),t(s,a,c-.1),t(s,o,c-.1)],c-.49,eh()),Fu([t(r,o,-.65),t(r,a,-.65),t(s,a,-.65),t(s,o,-.65)],.42,eh())}for(let e=0;e<35;e++)P(e%3?dt:$t,n*1.46,fe()*.66-.33,-8-e*.393,.31,.21,.33),P(Wt,n*(3+(14-e*.393)*.473),0,-8-e*.393,.19,.74,.31,0,n*.43);for(let e of[11.94,16.92]){let i=n*(e>14?3.14:4.21),r=1.7-(e-6)*.056;Gt(Kt,i,r,-e,1.03,.088);for(let s=0;s<115;s++)fe()}P(Kt,n*2.17,.07,-22,.86,.49,.14),P(16771786,n*2.17,.07,-22.09,.54,.21,.13,0,0,0,!0),rs(fn,n*2.17,.07,-22.25,16768424,1.72)}P(Wt,0,0,-9.34,2.82,2.65,7.67);for(let n=0;n<9;n++)P(eh(),0,1.91-n*.051,-5.71-n*.83,2.68,.32,.79,-.06);for(let n of[-1,1])Me(dt,[n,1.82,-5],[n,1.48,-13],.09);for(let n=0;n<6;n++){let t=(n%3-1)*3.33,e=(n<3?5.91:9.12)-je(t)*.14,i=2.71-.143*Math.hypot(e,t);qt(t,i,e,0,()=>{Gt(Wt,0,0,0,1.62,.14),Gt(Kt,0,.1,0,1.31,.18),Ee(0,.19,0,1.36,.12,dt),Ee(0,.19,0,1.19,.046,$t);for(let r=-7;r<=7;r++)P(5593953,r*.145,.214,0,.048,.042,2*Math.sqrt(1.33-(r*.145)**2));for(let r=-2;r<=2;r++)P(Wt,0,.234,r*.41,2*Math.sqrt(1.35-(r*.41)**2),.06,.081)},.14)}Me($t,[5.6,0,-4.23],[11.06,0,-8.67],1.68);qt(11.05,0,-9.48,0,()=>{Gt(Un,0,0,0,1.84,5.2,Ut/2);for(let n=0;n<8;n++)Ee(0,0,2.53-n*.719,1.833,n%3?.04:.105,n%3?dt:$t,0);for(let n=0;n<10;n++){let t=n*Ue/10;Me(dt,[1.8*re(t),1.8*_e(t),-2.56],[1.154*re(t),1.154*_e(t),-5.238],.079)}for(let n=0;n<3;n++)Ee(0,0,-2.61-1.31*n,1.77-.33*n,.102,Un,0);for(let n=0;n<3;n++)P(dt,0,0,-5.25,2.24,.085,.07,0,0,n*Ut/3);Gt(Kt,0,0,-5.29,.42,.066,Ut/2)});Gt(Wt,-6.45,1.77,-4.8,1.44,.45);Gt(Un,-6.45,2.04,-4.8,1.18,.22);P(dt,-6.45,2.76,-4.8,.64,1.53,.77);var td=rn(fn,-6.45,3.92,-4.8);td.name="Rotating sensor dish";td.rotation.y=-.48;var TM=Xl;Xl=[];qt(0,0,0,0,()=>{ze(new tr(3.74,42,12,0,Ue,0,.72),Un,0,-3.74,0),Ee(0,-.918,0,2.46,.071,dt);for(let n=0;n<12;n++)Me($t,[0,0,0],[2.46*re(n*Ut/6),-.918,2.46*_e(n*Ut/6)],.04);Me(Wt,[0,0,0],[0,-1.48,0],.092),Gt($t,0,-1.46,0,.26,.27);for(let n=1;n<4;n++){let t=n*.175;Ee(0,3.74*_e(t)-3.74,0,3.74*re(t),.028,dt)}for(let n=0;n<4;n++){let t=Ut*.5*n;Me(dt,[1.16*re(t),-.19,1.16*_e(t)],[0,-1.52,0],.037)}},2.19);qn(td);Xl=TM;for(let n of[-1,1]){for(let t=0;t<4;t++){let e=n*(2.87+t*.2);Me(t%2?$t:dt,[e,1.41,-12.88],[e,1.24,-14.92],.051),Me(t%2?$t:dt,[e,1.24,-14.92],[e-n*.58,1.15,-15.68],.051)}for(let t=0;t<12;t++){let e=9+t;P(t%4?$t:Wt,n*1.69,1.75-(e-6)*.056,-e,.14,.05,.34)}}function wM(n,t,e,i,r){qt(n,t,e,0,()=>{P(Kt,0,0,0,i,.14,r);for(let s of[-1,1])P(dt,s*i*.51,.084,0,.056,.147,r+.14),P($t,0,.093,s*r*.51,i+.08,.105,.066);for(let s=0;s<3;s++){let o=i*(s-1)*.24;Me(s===1?7561290:dt,[o,.114,-r*.45],[o,.114,r*.415],.053);for(let a of[-.34,.11,.39])P(Wt,o,.124,r*a,.142,.137,.054)}for(let s=0;s<5;s++){let o=(s%2?-.29:.29)*i,a=(s-2)*r*.17;P(dt,o,.15,a,.22,.15,.22),P(Wt,o,.239,a,.14,.03,.13)}})}for(let n=0;n<52;n++)qt(0,0,0,(n+.5)*Ue/52,()=>{qt(0,1.36,8.6,0,()=>{if([7,10,17,21,31,35,40,43,46].includes(n)&&wM(0,.08,.61,.79,2.03),n%3!==0){for(let t of[-1,1])P(n%4?dt:$t,t*.055,.128,1.56,.059,.057,2.58);for(let t=0;t<3;t++)P($t,0,.148,.38+t*.97,.217,.059,.083)}for(let t=0;t<3;t++)P(n%3?Wt:$t,(t-1)*.22,.123,3.85,.17,.082,.36)},.141)});for(let n of[-1,1]){for(let t=0;t<4;t++){let e=n*(5.52+t*.17);Me(t%2?dt:Wt,[e,1.84,1.74],[e,1.56,5.96],.062),Me(dt,[e,1.56,5.96],[e+n*1.36,1.22,7.6],.062)}for(let t=0;t<11;t++){let e=-9.25-t*1.07,i=n*(2.73+(22+e)*.467),r=1.7+(e+6)*.056;P(Wt,i,r,e,.285,.107,.57,0,n*.432),P($t,i,r+.06,e,.171,.046,.38,0,n*.432);for(let s=0;s<3;s++){let o=n*(1.7+s*.1);P(t%4===1?dt:$t,o,r-.023,e,.058,.08,1.056,-.056)}}for(let t=0;t<3;t++)Me(t===1?$t:dt,[n*1.285,t*.19-.22,-13.32],[n*1.285,t*.19-.22,-21.84],.038);for(let t=0;t<12;t++){let e=t*Ut/6;P(dt,n*13.53,1.073*re(e),1.073*_e(e),.17,.143,.16,-e)}qt(n*9,1.64,0,n*Ut/2,()=>{for(let t of[-1,1]){P(Wt,t*1.51,0,0,.37,.12,6,.054);for(let e=0;e<22;e++)P($t,t*1.51,.117-(e-11)*.014,(e-11)*.26,.29,.075,.094)}},.049)}for(let n=0;n<22;n++){let t=Ue*n/22;qt(11.05,0,-9.48,0,()=>{P(n%5?$t:bs,0,1.835,1.18,.431,.078,1.13),P(n%3?dt:$t,0,1.836,-1.4,.446,.083,1.53);for(let e of[-2.3,-1.52,.42,1.84])P(Wt,0,1.89,e,.137,.033,.071)},0,t)}for(let n=0;n<6;n++){let t=(n%3-1)*3.33,e=(n<3?5.91:9.12)-je(t)*.14,i=2.71-.143*Math.hypot(e,t);qt(t,i,e,0,()=>{for(let r=-13;r<=13;r++)P(5528417,0,.251,r*.081,2*Math.sqrt(1.34-(r*.081)**2),.024,.017);for(let r=0;r<16;r++){let s=r*Ue/16;P($t,1.36*re(s),.315,1.36*_e(s),.089,.085,.091,0,s)}},.14)}for(let n=0;n<132;n++){let t=n*2.4,e=3.6+fe()*8.45;qt(0,0,0,t,()=>qt(0,2.635-.143*e,e,0,()=>{P(dt,0,0,0,.32,.066,.46),P($t,0,.041,0,.263,.034,.382);for(let i=0;i<4;i++)P(Wt,0,.062,(i-1.5)*.071,.171,.021,.031)},.142))}function EM(n,t,e){qt(n,t,e,0,()=>{Gt(2104862,0,0,0,.972,.129);for(let[i,r,s,o]of[[1.01,.073,.048,dt],[.94,.093,.024,$t],[.875,.08,.025,Kt]])Ee(0,r,0,i,s,o);for(let i=0;i<24;i++)qt(0,0,0,i*Ue/24,()=>{P(i%3?dt:Wt,0,.101,.895,.093,.057,.087),i%2===0&&Gt($t,0,.144,.895,.019,.033)});for(let i=0;i<4;i++){let r=(i-1.5)*.231;Gt(i%2?7496532:dt,r,.15,0,.087,1.25,Ut/2);for(let s of[-.52,-.17,.43])Gt(ed,r,.15,s,.113,.049,Ut/2);Ts(i===1?10843982:4540233,[[r,.215,-.606],[r-.08,.277,-.375],[r+.12,.278,.12],[r+.066,.225,.58]],.026)}for(let i of[-1,1]){P(dt,i*.607,.14,0,.257,.16,.782);for(let r=0;r<6;r++)P(Wt,i*.607,.239,r*.103-.282,.19,.035,.05);for(let r of[-1,1]){let s=i*.456,o=r*.568;Gt(dt,s,.145,o,.151,.142),Gt(Kt,s,.228,o,.099,.041),Gt($t,s,.262,o,.056,.057)}}},-.056)}var ed=4868934;for(let n of[-1,1]){for(let t of[11.94,16.92])EM(n*(t>14?3.14:4.21),1.715-(t-6)*.056,-t);for(let t=0;t<13;t++){let e=9+t*.97,i=n*(2.993+(22-e)*.473);qt(i,0,-e,n*.442,()=>{P(2105893,0,-.052,0,.134,1.176,1.092);for(let r=0;r<3;r++){P(r%2?dt:ed,n*.078,.246-r*.275,0,.09,.09,.966);for(let s of[-1,1])P(10459276,n*.145,.246-r*.275,s*.341,.104,.145,.066)}P(dt,n*.157,.058,-.074,.131,.472,.313);for(let r=0;r<4;r++)P(Wt,n*.224,.205-.102*r,-.073,.037,.057,.244)})}for(let t=0;t<8;t++){let e=-6.043-t*.929;qt(n*.808,2.06-t*.057,e,0,()=>{P(dt,0,0,0,.706,.111,.772),P($t,0,.067,0,.64,.066,.699);for(let i of[-1,1])for(let r of[-1,1])Gt(Wt,r*.261,.104,i*.29,.029,.017);if(t%2===0)for(let i=0;i<7;i++)P(Wt,0,.111,i*.079-.237,.432,.027,.047)},-.056)}for(let t of[-1,1]){let e=n*(1.83+.045*t);Ts(dt,[[e,1.28,-13.42],[e,1.167,-15.09],[e+n*.22,.997,-18.388],[e+n*.54,.883,-19.02]],.034)}for(let t=0;t<6;t++){let e=n*(5.313+t*.159);Ts(t%3?dt:7431254,[[e,1.904,2.33],[e,1.72,4.38],[e+.37*n,1.525,5.56],[e+.51*n,1.386,6.05]],.044)}}for(let n=0;n<6;n++){let t=(n%3-1)*3.33,e=(n<3?5.91:9.12)-je(t)*.14,i=2.71-.143*Math.hypot(e,t);qt(t,i,e,0,()=>{Ee(0,.161,0,1.542,.045,11840667);for(let r=0;r<14;r++)qt(0,0,0,r*Ue/14,()=>{P(3750455,0,.138,1.456,.151,.057,.076),P(dt,0,.167,1.465,.084,.043,.082)})},.14)}for(let n=0;n<13;n++)qt(0,0,0,(n-6)*.099,()=>{for(let t=0;t<3;t++)P(t===2?6379600:8748401,(t-1)*.343,1.016,11.796,.323,.144,1.392,.145);for(let t=0;t<9;t++)P(3421235,(t-4)*.098,1.109,11.704,.051,.031,.94,.145)});qt(11.05,0,-9.48,0,()=>{for(let n=0;n<12;n++)qt(0,0,0,0,()=>{P(3552822,0,1.44,-2.678,.648,.092,.24);for(let t=-2;t<3;t++)P(t%2?8498399:16760948,t*.107,1.386,-2.71,.057,.029,.063,0,0,0,t%3!==0);P(3750974,0,1.824,-2.417,.85,.136,.161);for(let t=-2;t<=2;t++)P(dt,t*.143,1.894,-2.419,.09,.054,.076)},0,n*Ue/12);for(let n=0;n<10;n++)qt(0,0,0,0,()=>{P(11315870,0,1.503,-3.906,.134,.098,2.81,-.255),P(5723988,0,1.556,-3.905,.043,.017,2.468,-.255);for(let t=0;t<6;t++)P($t,0,1.881-t*.122,-2.701-t*.485,.081,.057,.076,-.255)},0,n*Ue/10);P(Kt,0,-.583,-4.137,1.94,.58,1.092);for(let n=-6;n<=6;n++){P(4475728,n*.13,-.263,-4.18,.105,.056,.517);for(let t=0;t<3;t++)P(t===0?16767922:9159915,n*.13,-.219,-4.035-t*.087,.06,.022,.033,0,0,0,(n+t)%3!==0)}for(let n of[-1,1])ze(gn,6508597,n*.592,-.021,-3.156,.519,.994,.257),ze(gn,8811088,n*.592,.478,-3.156,.485,.243,.286);for(let n=0;n<3;n++)Ee(0,0,-2.648-1.293*n,1.815-.318*n,.058,dt,0)});var AM=new gl({color:1517112,metalness:.36,roughness:.18,transparent:!0,opacity:.56,depthWrite:!1,side:Wr}),Bg=Re(fn,new kn(1.772,1.099,2.656,30),AM,11.05,0,-13.39);Bg.rotation.x=Ut/2;for(let n of[-1,1]){qt(n*7.64,-1.486,-.816,n*.14,()=>{P(dt,0,0,0,2.93,.276,5.47);for(let t=0;t<8;t++){P(t===4?9735296:$t,0,-.178,t*.638-2.216,2.71,.129,.597);for(let e of[-1,1])P(Wt,e*1.21,-.256,t*.638-2.216,.084,.051,.22)}for(let t of[-1,1]){Gt(dt,1.463*t,-.164,0,.127,4.88,Ut/2);for(let e=0;e<6;e++)Gt(Wt,1.463*t,-.164,e*.817-2,.143,.133,Ut/2)}});for(let t=0;t<3;t++){let e=n*(3.28+t*.259);Ts(t===0?dt:ed,[[e,-1.89,3.31],[e,-1.8,4.65],[e+n*.723,-1.59,5.69],[e+n*1.02,-1.542,6.94]],.078)}}var Og=[[0,-8],[-5.75,4.72],[5.75,4.72]];for(let[n,t]of Og)qt(n,-1.54,t,0,()=>{Gt(5328456,0,0,0,1.91,.42),Ee(0,-.237,0,1.831,.069,dt),Gt(2434851,0,-.235,0,1.49,.147);for(let e=0;e<12;e++)qt(0,0,0,e*Ut/6,()=>{P($t,0,-.29,1.636,.524,.116,.262),P(Wt,0,-.357,1.636,.212,.034,.128)})});for(let n of[-1,1])qt(n*10.56,0,0,n*Ut/2,()=>{for(let[t,e,i,r]of[[3.165,1.12,.035,dt],[3.24,.947,.062,$t],[3.262,.736,.037,dt],[3.256,.276,.072,Wt]])Ee(0,0,t,e,i,r,0);Gt(dt,0,0,3.277,.228,.072,Ut/2),Gt(Kt,0,0,3.315,.129,.028,Ut/2);for(let t=0;t<24;t++)qt(0,0,0,0,()=>{P(t%3?6578267:$t,0,1.075,3.193,.142,.163,.073),Gt(Wt,0,1.075,3.247,.034,.032,Ut/2),t%3===0&&(P(dt,0,.534,3.273,.07,.437,.051),P($t,0,.649,3.323,.112,.096,.059)),t%2===0&&P(t===0||t===12?bs:Un,0,1.534,2.307,.707,.054,1.014)},0,t*Ue/24);for(let t=0;t<9;t++){let e=1.921-.057*t,i=-6.8+t*.96;P(dt,0,e,i+.406,2.457,.032,.046,.05);for(let r of[-1,1])P(Wt,r*1.097,e,i-.064,.179,.056,.267,.05),P($t,r*1.097,e+.032,i-.055,.111,.041,.153,.05);if(t===2||t===6)for(let r=0;r<9;r++)P(4407100,(r-4)*.138,e+.026,i,.077,.073,.411,.05)}});qt(8.33,0,-6.45,Math.atan2(5.46,-4.44),()=>{for(let n=0;n<5;n++)Ee(0,0,(n-2)*1.047,1.695,n%2?.037:.061,n%2?dt:Wt,0);for(let n=0;n<20;n++)qt(0,0,0,0,()=>{for(let t=0;t<4;t++){let e=(t-1.5)*1.047;if(P([12894126,11446687,13223097,14604489][(n*3+t)%4],0,1.671,e,.481,.054,.993),P(dt,0,1.709,e+.339,.131,.032,.095),(n+t)%4===0)for(let i=-1;i<=1;i++)P(Wt,i*.077,1.707,e-.084,.042,.036,.282)}},0,n*Ue/20)});for(let[n,t]of[[1.63,dt],[1.266,$t],[.883,Wt],[.78,Un]])Ee(11.05,0,-6.839,n,.044,t,0);for(let n=0;n<16;n++)qt(11.05,0,-6.811,0,()=>{P(n%5?dt:$t,0,1.436,0,.267,.242,.107),P(Wt,0,1.428,.059,.124,.093,.041),P(dt,0,.992,0,.062,.316,.115)},0,n*Ut/8);Gt(4737353,11.05,0,-6.826,.712,.118,Ut/2);for(let n=-4;n<=4;n++)P(Wt,11.05,.124*n,-6.745,2*Math.sqrt(.423-(n*.124)**2),.057,.055);for(let n=-18;n<=18;n++)qt(0,0,0,n*Ue/144,()=>{for(let t of[-1,1])P(dt,0,.532*t,12.905,.592,.106,.192),P(n%4?$t:dt,0,.665*t,12.752,.556,.154,.467),P(Wt,0,.655*t,12.987,.29,.074,.059);P(6188402,0,0,12.998,.025,.961,.064),n%3===0&&P($t,0,.001,12.994,.054,.962,.066)});qn(fn);var hh=rn(fn);hh.name="Landing gear";for(let[n,t]of Og)qt(n,0,t,0,()=>{Gt(Wt,0,-2.01,0,1.061,.56);for(let e=0;e<7;e++)Gt(e%2?dt:5591884,0,-2.3-e*.097,0,.836-e*.054,.096);Gt(12303802,0,-3.506,0,.393,1.52);for(let e of[-1,1]){P($t,e*.898,-2.52,0,.123,1.466,1.947,0,0,-e*.435);for(let i=0;i<5;i++)P(Wt,e*(.613+.122*i),-1.994-i*.247,0,.18,.093,1.957,0,0,-e*.435);Me(Wt,[e*.661,-2.146,0],[e*.867,-3.41,.499],.153),Me(dt,[e*.867,-3.41,.499],[e*.406,-4.204,0],.129);for(let i of[-1,1])Me(9667184,[e*.649,-2.358,i*.488],[e*.683,-4.294,i*.921],.097),Gt(dt,e*.726,-4.312,i*.923,.26,.291,0,0,Ut/2)}P(Wt,0,-4.356,0,1.77,.48,2.214),P(dt,0,-4.683,0,2.242,.199,2.637);for(let e=-4;e<=4;e++)P(ed,0,-4.83,e*.291,2.139,.096,.232);for(let e of[-1,1])P($t,0,-4.551,e*1.518,2.242,.176,.582,e*.486)});qn(hh);hh.visible=!1;var o0=new Tr;for(let n of fn.children)n.isMesh&&o0.expandByObject(n);var CM=34.52/(o0.max.z-o0.min.z);fn.scale.setScalar(CM);fn.updateMatrixWorld(!0);var Br=fr.children.find(n=>n.isDirectionalLight);Dn.shadowMap.enabled=!0;Dn.shadowMap.type=Df;Br.position.set(-38,29,-20);Br.intensity=3.89;Br.castShadow=!0;Object.assign(Br.shadow.camera,{near:4,far:95,left:-21,right:21,top:21,bottom:-21});Br.shadow.mapSize.set(2048,2048);Br.shadow.bias=-14e-5;Br.shadow.normalBias=.017;Br.shadow.autoUpdate=!1;Br.shadow.needsUpdate=!0;fn.traverse(n=>{n.isMesh&&n!==Bg&&!n.material.isMeshBasicMaterial&&(n.castShadow=!0,n.receiveShadow=!0)});var Ea=16755776,Lo=8183551;function Ws(n,t,e,i,r){qt(n,t,e,0,()=>{P(2369577,0,0,0,i,r,.113);let s=i>.87?4:3;for(let o=0;o<s;o++){let a=i/s,c=(o-(s-1)*.5)*a;P(1316633,c,0,.06,a-.012,r*.94,.049);for(let h of[-1,1])P(9803673,c+h*(a*.5-.019),r*.412,.089,.009,.009,.013);let l=Math.floor(fe()*4);for(let h=0;h<5;h++)for(let f=0;f<3;f++){let d=c+(f-1)*a*.27,u=r*(h-2)*.154,g=[16774089,16759609,16727078,3642111][Math.floor(fe()*4)];if(l===0&&h<3||l===1&&f===0)P(5001298,d,u,.095,a*.139,r*.105,.019),P(fe()<.5?11184029:3289911,d,u+.007,.118,.009,r*.049,.048,.313);else if(l===2&&h%2)Gt(7039585,d,u,.109,ti(a*.093,.019),.036,Ut/2);else{let x=fe()>.52;P(x?g:3684666,d,u,.099,a*(l===3?.181:.116),r*(l===3?.069:.032),.01,0,0,0,x)}}}})}for(let n=0;n<12;n++)qt(0,0,0,0,()=>{P(Wt,0,2.45,-1.08,1.377,.19,2.42),P(dt,0,2.321,-1.29,1.24,.079,1.89),P(16772558,0,2.242,-1.92,1.08,.071,.087,0,0,0,!0),Me(Kt,[0,2.46,-2.15],[0,1.85,-3.74],.095),Me(dt,[0,2.44,-2.15],[0,1.84,-3.74],.055),qt(0,2.242,-1.18,0,()=>Ws(0,0,0,1.1,1.15),Ut/2)},0,(n+.5)*Ut/6);Ee(0,0,-2.16,2.42,.156,Wt,0);Ee(0,0,-3.74,1.85,.104,Kt,0);Ee(0,0,-3.72,1.78,.029,dt,0);for(let n=-3;n<=3;n++)qt(n*.63,-1.03+.033*je(n),-1.94+.065*n*n,-n*.174,()=>{if(P(Wt,0,0,0,.67,.76,.46),Ws(0,.09,.213,.575,.43),n%2===0){P(2639189,0,.195,.327,.4,.145,.017,0,0,0,!0);for(let t=0;t<8;t++)P(Lo,(t-3.5)*.043,.18,.34,.025,fe()*.1,.02,0,0,0,!0)}},-.3);var RM=[];function y0(n,t,e,i,r,s,o=0){let a=document.createElement("canvas");a.width=768,a.height=320;let c=a.getContext("2d");c.fillStyle="#192126",c.fillRect(0,0,768,320),c.font="bold 14px monospace",c.textAlign="center";for(let h=0;h<6;h++){let f=127*h+6;c.fillStyle="#05080c",c.fillRect(f,5,122,310),c.fillStyle="#293139",c.fillRect(f+3,8,116,304),c.fillStyle="#adb3ac",c.fillText(["NAV","THRUST","DRIVE","TEMP","AUX","POWER"][h],f+61,29);for(let d=0;d<4;d++)for(let u=0;u<4;u++){let g=f+15+d*24,x=42+u*21;c.fillStyle="black",c.fillRect(g,x,21,17),c.fillStyle=fe()>.53?["#ff9850","#ff4435","#96ebff","#fff2bc"][u]:"#484a4a",c.fillRect(g+3,x+3,15,11)}c.fillStyle="#050a0e",c.fillRect(f+9,136,104,94),c.strokeStyle=h%2?"#67c9f7":"#efac61",c.lineWidth=2,c.beginPath(),c.arc(f+61,184,36,Ut*.76,Ut*2.24),c.stroke();for(let d=0;d<17;d++){let u=Ut*(.76+d*.0925);c.beginPath(),c.moveTo(f+61+27*_e(u),184+27*re(u)),c.lineTo(f+61+33*_e(u),184+33*re(u)),c.stroke()}c.strokeStyle="white",c.beginPath(),c.moveTo(f+61,184),c.lineTo(f+34+fe()*57,164),c.stroke(),c.fillStyle="#bdeaff",c.fillText((fe()*100).toFixed(2),f+61,210);for(let d=0;d<4;d++){let u=f+16+24*d;c.fillStyle="#101316",c.fillRect(u,243,18,51),c.fillStyle="#8c9190",c.fillRect(u+2,245+fe()*27,14,18)}}let l=new ri(a);l.colorSpace=an,l.anisotropy=8,RM.push(l),Re(n,new bn(r,s),new Le({map:l}),t,e,i).rotation.y=o}for(let n of[-1,1]){y0(Ss,n*.71,-.868,-1.477,.75,.323,-n*.176);for(let t=0;t<9;t++){let e=n*(.27+t*.134);P(t%2?dt:Kt,e,-.718,-1.635,.118,.063,.133),Me($t,[e,-.7,-1.625],[e,-.624,-1.58],.012),P(t%3?Un:bs,e,-.621,-1.58,.052,.033,.046)}for(let t=0;t<5;t++){let e=(t-2)*.44;Me(t%2?Wt:dt,[n*(1.76+t*.036),-.371,-2.11],[n*(1.53+t*.036),-.476,-3.2],.026)}}for(let n=0;n<32;n++){let t=Ue*n/32;P(dt,1.825*re(t),1.825*_e(t),-3.62,.074,.072,.058,0,0,-t)}for(let n of[-1,1]){for(let t=0;t<4;t++){let e=n*(.095+t*.052);Me(dt,[e,-1.07,-1.448],[e,-.741,-1.306],.011),Gt(t===0?bs:1315861,e,-.737,-1.302,.032,.046,0,0,Ut/2)}for(let t=0;t<6;t++)P(6382436,n*(.4+.093*t),-.698,-1.529,.074,.036,.059),P(t===0?bs:1184790,n*(.4+.093*t),-.668,-1.522,.037,.054,.04)}for(let n=0;n<12;n++)qt(0,0,0,0,()=>{P(dt,0,2.187,-2.106,1.1,.035,.058);for(let t of[-1,1]){P(Kt,t*.47,2.146,-1.56,.021,.044,1.12);for(let e=0;e<8;e++)P(9342596,t*.448,2.117,-1-e*.143,.019,.034,.022)}},0,(n+.5)*Ut/6);for(let n of[-1,1]){qt(n*.829,-1.05,-1.13,0,()=>{Me(dt,[0,-.28,-.253],[0,.022,.064],.042);for(let t of[-1,1])Me(Wt,[0,0,0],[t*.159,.057,0],.036),Me(Kt,[t*.159,.057,0],[t*.185,.251,-.032],.039),Gt(dt,t*.185,.244,-.03,.043,.021),Gt(bs,t*.185,.26,-.03,.026,.012)});for(let t=0;t<5;t++){let e=n*(.23+t*.188);P(4473407,e,-1.167,-1.42,.175,.284,.142,-.53);for(let i=0;i<3;i++){let r=e+(i-1)*.042;Gt(dt,r,-1.095,-1.368,.017,.043,Ut/2),Me(12170921,[r,-1.09,-1.349],[r,-1.071,-1.294],.009),P(i===0?7184590:16766360,r,-1.161,-1.286,.019,.013,.018,0,0,0,i===1)}}}qn(Ss);var PM=Ss.children.filter(n=>n.isLight).map(n=>[n,n.intensity]),un=bg({cabin:Ss,group:rn,mesh:Re,box:P,disc:Gt,local:qt,bake:qn,ring:Ee,line:Me,add:ze,cushion:gn,ball:Zl,tex:Xn}),ss=_g({group:rn,mesh:Re,box:P,disc:Gt,local:qt,bake:qn,ring:Ee,line:Me,add:ze,cushion:gn,tex:Xn}),nh=new Gn,v0=new pn,zg=new pn,cn=!1,cr=0,$r=0,vs=!1,ks=!1,Jl=0,kg=[!0,!1],Wi=()=>cn&&!Se&&!vn;function nd(){nh.setFromEuler(new In($r,-cr,0,"YXZ")).premultiply(fn.quaternion),v0.set(0,0,-1).applyQuaternion(nh),zg.set(1,0,0).applyQuaternion(nh)}function M0(n){!Wi()||sn||Mn||qe.change(n)}function IM(n){if(!(!Wi()||sn||Mn)){if(ss.buttons[n].t=.16,n<2){Ql(5+n);return}n===2?(vs=!vs,as(vs?"\u7784\u51C6\u955C \xB7 2 \u500D":"\u7784\u51C6\u955C \xB7 \u6807\u51C6")):(ks=!0,cr=Math.atan2(re(cr),_e(cr)),as("\u5C04\u51FB\u53F0 \xB7 \u8FD4\u56DE\u6B63\u524D\u65B9")),Ve(n===2?370:140,722,.12,.031)}}function fh(){Pa(),_o=da=0,Ai=!1,Yi=[0,0],we={},wi.clear(),sr=0,lr=Qr=0,En.style.cursor=""}var ur=null;function ha(n){ur||(ur={t:0,start:n},ct("iris").hidden=!1,document.body.classList.add("crossing"),Ve(215,56,.317,.026,"triangle"))}function LM(n){if(!ur)return;let t=ur;if(t.t+=n,t.t>=.395&&t.start){let i=t.start;t.start=null,i(),Ve(53,166,.312,.038,"triangle")}let e=Ge(ti(t.t/.32,(.864-t.t)/.364),0,1);ct("iris").style.setProperty("--travel",100*(1-e*e*(3-2*e))+"%"),t.t>=.864&&(ur=null,ct("iris").hidden=!0,document.body.classList.remove("crossing")),Ne=!0}function Fl(n){fh(),Po=!1,ce||(An=!0,xr("fly")),kg=[An,ws],Jl=n,Do(!0,!1),cr=$r=0,ks=vs=!1,cn=!0,nd(),document.body.classList.add("gunnery"),xe(ct("gun"),"\u9A7E\u9A76\u4F4D T"),Vg()}function Vg(){fh(),Po=!1,cr=$r=0,ks=!1,nd(),qe.start(Jl||1),document.body.classList.add("boarding"),document.body.classList.remove("clean"),ct("motion").hidden=!1,xe(ct("crewCam"),"\u80A9\u540E\u89C6\u89D2 V"),ct("feedback").hidden=!0,ph.clearRect(0,0,hn,nn),Ne=!0}function Gg(){document.body.classList.remove("boarding"),ct("motion").hidden=!0,fh(),Po=!1,as("\u5C04\u51FB\u53F0\u5DF2\u63A5\u7BA1\u3000\xB7\u3000V \u67E5\u770B\u89D2\u8272\u3000\xB7\u30001 \u2013 4 \u62E8\u6746"),Ne=!0}function Hg(){!Wi()||sn||qe.state.auto||(qe.toggle(),xe(ct("crewCam"),qe.state.desired?"\u80A9\u540E\u89C6\u89D2 V":"\u7B2C\u4E00\u4EBA\u79F0 V"))}function uh(){if(!(sn||Se||Mn||vn||ur||qe.state.auto)){if(ai(),he==="hold"&&!He){dd(17),ei.length?fd=()=>ha(()=>Fl(1)):Math.hypot(ie.x,ie.z)<1.22&&ha(()=>Fl(1));return}if(cn)ha(()=>{fh(),qe.stop(),cn=!1,Do(...kg),document.body.classList.remove("gunnery"),xe(ct("gun"),"\u5C04\u51FB\u53F0 T"),as("\u5DF2\u8FD4\u56DE\u9A7E\u9A76\u4F4D")});else{let n=he==="hold"?He:0;ha(()=>Fl(n))}}}ct("demo").onclick=ct("demoWalk").onclick=uh;ct("crewCam").onclick=Hg;ct("again").onclick=()=>{!sn&&Wi()&&ha(Vg)};ct("takeOver").onclick=()=>{sn||(qe.skip(),Gg())};ct("motionPause").onclick=()=>{sn||Hs()};ct("gun").onclick=ct("sitGun").onclick=uh;for(let[n,t]of[...ct("gunKeys").children].entries())t.onclick=()=>M0(n);un.animate(0,0,0,0,0,0,!1);un.screens({contacts:[],speed:0,hp:100,boost:1,heat:0,wave:0,kills:0,clock:0,roll:0,offline:!0});var ya=7688513,ni=2369319,Xi=7566194;function Ts(n,t,e,i=24){let r=new Us(t.map(s=>new pn(...s)));ze(new oo(r,i,e,8,!1),n,0,0,0)}function Uu(n){let t=new dl,e=n[n.length-1];t.moveTo((e[0]+n[0][0])/2,(e[1]+n[0][1])/2);for(let i=0;i<n.length;i++){let r=n[i],s=n[(i+1)%n.length];t.quadraticCurveTo(r[0],r[1],(r[0]+s[0])/2,(r[1]+s[1])/2)}return new Oc(t,{depth:.026,curveSegments:4,bevelThickness:.021,bevelSize:.01,bevelSegments:4})}var DM=[Uu([[-.172,.93],[-.152,.65],[-.081,.63],[-.024,.607],[.138,.636],[.17,.76],[.147,.934]]),Uu([[-.14,.552],[.047,.599],[.158,.55],[.151,.429],[-.021,.411],[-.15,.452]]),Uu([[-.16,.023],[-.14,.31],[-.103,.407],[-.047,.315],[-.014,.027]]),Uu([[-.053,.386],[.144,.384],[.158,.033],[.018,.017],[.005,.246]])],dr=-2.45,pr=.62;qt(dr,.108,pr,Ut/2,()=>{for(let t=-6;t<=6;t++)qt(0,0,0,t*.236,()=>{let e=t%3===0?12299928:13681578;P(ni,0,.301,-1.416,.374,.41,.618),P(4932150,0,.514,-1.41,.37,.104,.638),ze(gn,e,0,.569,-1.425,.335,.143,.686),P(4603444,0,1.055,-1.739,.422,1.121,.208,-.104),qt(0,.56,-1.578,0,()=>{for(let i=0;i<4;i++)ze(DM[i],e,0,0,0,1,1,1);ze(gn,Wt,.141,.817,.066,.042,.109,.02);for(let i=0;i<3;i++)P(Xi,.141,.785+i*.032,.079,.029,.012,.006)},-.104),P(Kt,0,1.642,-1.831,.452,.212,.261,-.33),qt(0,1.656,-1.675,0,()=>{for(let i=0;i<4;i++){let r=(i-1.5)*.086;P(ni,r,0,0,.074,.083,.028),(t+6+i)%3===0?Gt(dt,r,0,.036,.025,.052,Ut/2):P([2397439,12119551,16467490,16756277][(t+6+i)%4],r,.014,.02,.039,.021,.018,0,0,0,fe()>.28)}},-.32),je(t)===6&&ze(gn,4406841,Math.sign(t)*-.16,.856,-1.44,.146,.777,.706)});let n=new zc([[.39,.02],[.4,.05],[.377,.087],[.205,.13],[.198,.77],[.25,.806],[.49,.815],[.598,.87],[.611,.92],[.588,.957],[.512,.997],[.466,1.007]].map(t=>new Ft(...t)),96);ze(n,9142643,0,0,0);for(let t of[.064,.131,.754,.799])Ee(0,t,0,t<.11?.375:.211,.016,ni);Gt(Kt,0,1,0,.485,.019);for(let t=0;t<12;t++)for(let e=0;e<2;e++){let i=t*Ut/6,r=i+Ut/6,s=e?.244:.047,o=e?.463:.242;ze(new so(s,o,10,1,i,r-i),(t+e)%2===0?15657173:1184788,0,1.012,0,1,1,1,-Ut/2)}Gt(dt,0,1.014,0,.047,.006);for(let t=0;t<36;t++)qt(0,0,0,t*Ut/18,()=>{if(!(t%9>=6)){P(Kt,0,.98,.543,.081,.026,.047,.542);for(let e=-1;e<=1;e++)P(t%18<9?5291263:16465955,e*.019,.995,.551,.012,.009,.021,.542,0,0,!0)}});for(let t=0;t<4;t++)Ee(0,.853+.012*t,0,.584+t*.006,.006,ni)});for(let n=-2;n<=2;n++){let t=n*.555;qt(dr,0,pr,Ut/2+t,()=>{P(4538427,0,2.484,-2.45,1.49,1.34,.261),P(2105115,0,2.588,-2.282,1.161,.932,.121);for(let e=-2;e<=2;e++){let i=e*.219;P(e%2?Xi:5850421,i,2.555,-2.17,.18,.744,.16);for(let r=0;r<6;r++)P(r%2?Wt:dt,i,2.25+r*.094,-2.064,.145,.048,.082)}for(let e of[-1,1])Ts(e===1?Wt:ya,[[e*.457,2.11,-1.98],[e*.612,2.56,-2.03],[e*.544,3.07,-2.04],[e*.344,3.32,-1.885],[e*.27,3.55,-1.31]],.046);P(Kt,0,1.995,-2.183,1.37,.184,.312),n%2===0&&P(16773071,0,2.013,-1.997,.788,.121,.087,0,0,0,!0)})}for(let n=2;n<=26;n++)qt(0,0,0,n*Ue/28,()=>{if(![7,14,24.5].some(t=>je(n-t)<1.48)){P(3749685,0,2.19,-5.33,1.28,3.93,.264);for(let t of[-1,1])P(6643282,t*.553,2.084,-5.097,.127,3.921,.281);if(n%5===0||n===14)for(let t=0;t<5;t++)P(8484454,0,.538+t*.49,-4.944,.957,.457,.415),P(2631973,0,.592+t*.49,-4.705,.443,.096,.061),P(dt,0,.59+t*.49,-4.666,.382,.045,.047);else if(n%3===0){qt(0,1.4,-4.75,0,()=>Ws(0,0,0,.927,1.314)),P(Kt,0,.84,-4.62,1.042,.382,.684);for(let t=0;t<4;t++)P(dt,0,.726+t*.072,-4.259,.755,.029,.081)}else{for(let t=0;t<3;t++)ze(gn,t%2?9735551:8419435,0,.764+t*.751,-4.973,1.01,.71,.284);for(let t=0;t<6;t++)P(Kt,0,2.753+t*.05,-4.891,.874,.023,.227)}if(n%4===0)for(let t=0;t<3;t++){let e=-.424+t*.093;Ts(t===1?9003078:ni,[[e,.2,-4.52],[e,.94,-4.648],[e+.204,1.59,-4.505],[e,2.708,-4.585],[e,3.221,-4.235],[e,3.58,-2.401]],.045)}P(Kt,0,3.208,-4.801,1.21,.338,.335),n%3===1&&P(16772556,0,3.17,-4.615,.763,.14,.056,0,0,0,!0),P(4275511,0,3.814,-4.462,1.251,.196,1.556,.57),P(4341560,0,4.043,-2.653,.216,.354,4.186)}});for(let n=0;n<5;n++)Ee(0,3.383+n*.111,0,4.371-n*.139,.062,n===2?ya:ni);for(let n of[.24,1.042,2.4,3.58,4.75,5.44])qt(0,0,0,n,()=>{for(let t=-2;t<=2;t++)Ts(t===1?ya:3748910,[[t*.121,3.797,-1.46],[t*.127,3.682,-2.85],[t*.159,3.427,-3.542],[t*.168,2.637,-4.521]],.057);for(let t=0;t<6;t++)P(dt,0,3.72-t*.041,-1.764-t*.284,.711,.117,.052)});Gt(3355957,0,0,0,5.51,.18);Gt(7236710,0,4.48,0,6,.34);qn(Fn);var Ui=Ue/16,bi=Math.tan(Ui/2),yo=5.54,Ur=8.14,ih=6.84,ku=[0,4,8,14],va=9.45,Ma=3.62,Ni=[["\u524D\u90E8\u8D27\u68AF","FREIGHT LIFT",16762470,12.38],["\u4E8C\u53F7\u524D\u8D27\u8231","CARGO 02",16755796,13.22],["\u9A7E\u9A76\u8231","FLIGHT DECK",7723263,13.24],["\u751F\u547D\u7EF4\u6301\u8231","LIFE SUPPORT",7924681,12.22],["\u53F3\u8237\u6C14\u95F8","STBD AIRLOCK",16757601,12.65],["\u767B\u8239\u5761\u9053","BOARDING",16757601,12.27],["\u4E09\u53F7\u540E\u8D27\u8231","CARGO 03",16756051,12.22],["\u5DE5\u7A0B\u63A7\u5236\u5BA4","ENGINEERING",6607359,12.22],["\u8D85\u7A7A\u95F4\u5F15\u64CE\u8231","HYPERDRIVE",6667007,12.31],["\u9003\u751F\u8231","ESCAPE POD",16740680,12.18],["\u8239\u5458\u8231\u4E0E\u53A8\u623F","CREW / GALLEY",16764047,12.25],["\u76E5\u6D17\u4E0E\u6C34\u5FAA\u73AF","WATER SYSTEMS",8314858,12.16],["\u5DE6\u8237\u6C14\u95F8","PORT AIRLOCK",16759926,12.65],["\u52A8\u529B\u6838\u5FC3\u8231","POWER CORE",16745807,12.24],["\u901A\u8BAF\u4E0E\u7535\u8DEF\u8231","COMMS / RELAY",6604543,12.2],["\u4E00\u53F7\u524D\u8D27\u8231","CARGO 01",16757606,13.22]],rr=(n,t,e=0)=>[re(Ui*n)*t+_e(Ui*n)*e,-_e(Ui*n)*t+re(Ui*n)*e];function Xs(n,t){let e=(Math.round(Math.atan2(n,-t)/Ui)+16)%16,i=Ui*e;return[e,n*re(i)-t*_e(i),n*_e(i)+t*re(i)]}var dh=[];var Jp=new Map,es=6972505,id=3949638,S0=(n,t)=>{let e=n+t;if(!Jp.has(e)){let i=Xn[n];Jp.set(e,new ln({map:i,bumpMap:i,bumpScale:.024,roughness:n==="lining"?.85:.61,metalness:n==="lining"?.035:.38,color:t,side:jn}))}return Jp.get(e)};function oh(n,t,e,i,r,s,o,a=0,c=0,l=16777215,h=1,f=1){let d=new bn(s,o),u=d.attributes.uv;for(let x=0;x<4;x++)u.setXY(x,u.getX(x)*h,u.getY(x)*f);let g=Re(n,d,S0(t,l),e,i,r);return g.rotation.set(c,a,0,"YXZ"),g}function Ei(n,t,e,i,r,s,o,a=0,c="#f9e3bc"){let l=document.createElement("canvas");l.width=640,l.height=104;let h=l.getContext("2d");h.fillStyle="#141b20",h.fillRect(0,0,640,104),h.fillStyle=c,h.fillRect(8,10,9,84),h.fillRect(622,10,9,84),h.font="bold 54px monospace",h.textAlign="center",h.fillText(t,320,72,571);let f=new ri(l);f.colorSpace=an,f.anisotropy=4,Re(n,new bn(s,o),new Le({map:f}),e,i,r).rotation.y=a}function Vu(n,t,e,i,r,s=16777215){let o=new Oe,a=[],c=[];for(let[l,h]of[[t,-1],[t,1],[e,1],[e,-1]])a.push(l*bi*h,i,-l),c.push(l*bi*h/2.1,(l-t)/2.1);o.setAttribute("position",new oe(a,3)),o.setAttribute("uv",new oe(c,2)),o.setIndex([0,1,2,2,3,0]),o.computeVertexNormals(),Re(n,o,S0(r,s))}function UM(n,t,e,i,r){P(Kt,n,t,e,i+.087,.107,.074),P(r,n,t,e+.048,i,.056,.044,0,0,0,!0)}function wg(n,t,e,i,r,s,o=!1){let c=i?1.045:0;for(let l of[-1,1]){let h=e/2-c;if(P(ni,l*(c+h/2),3.42*.5,-t,h+.04,3.42,.146),h>.15)for(let f of[1,-1])oh(n,"lining",l*(c+h/2),1.48,-t+f*.078,h,2.67,f>0?0:Ut,0,12039085,.52,1)}if(i){P(5591892,0,2.986,-t,2.13,.873,.18);for(let l of[-1,1]){P(Wt,l*1.005,1.122,-t,.147,2.15,.283),P(Xi,l*.956,1.15,-t,.072,2.049,.307);for(let h of[-1,1]){P(r,l*.989,1.713,-t+h*.164,.036,.571,.029,0,0,0,!0);for(let f=0;f<4;f++)P(f%2?oi:wo,l*1.029,.344+f*.114,-t+h*.171,.115,.078,.017,0,0,.35)}P(es,l*.821,2.332,-t,.566,.16,.289,0,0,-l*.805)}P(dt,0,2.532,-t,1.427,.121,.285),P(wo,0,2.803,-t,1.87,.396,.253),Ei(n,s,0,2.8,-t+(o?-.146:.146),1.78,.278,o?Ut:0,"#"+r.toString(16).padStart(6,"0")),Ei(n,o?"RING   /   01":"MAIN RING",0,2.8,-t+(o?.146:-.146),1.78,.278,o?0:Ut)}}var wo=1382944;function Eg(n,t,e,i,r,s,o){P(o,n,t+r*.5,e,i,r,s);for(let a of[-1,1]){P(wo,n,t+r*.5,e+a*s*.509,i*.85,r*.77,.027),P(o,n,t+r*.5,e+a*s*.534,i*.78,r*.69,.043);for(let c of[-1,1])P(id,n+c*i*.321,t+r*.5,e,i*.07,r+.061,s+.129),P(dt,n+c*i*.321,t+r*.148,e+a*(s*.5+.077),i*.12,.08,.034);P(wo,n,t+r*.72,e+a*(s*.5+.074),i*.36,.071,.027),P(oi,n-i*.068,t+r*.35,e+a*(s*.5+.074),i*.218,.117,.022)}}function NM(n,t,e){let i=[7569017,10314304,7628377,10263173,6845310];for(let r of[-1,1]){for(let s=0;s<3;s++){let o=1+(s+t+(r===1?1:0))%3;for(let a=0;a<o;a++)Eg(r*(1.217+s*.14),.151+a*.716,-9.316-s*1.04,.882,.653,.891,i[(s+a+t)%5])}for(let s of[.36,1.59,2.51])P(dt,r*1.772,s,-10.38,.067,.082,3.81,0,-r*.183)}Eg(-.28,.142,-e+.667,1.25,.736,1.009,11570260);for(let r=0;r<3;r++){Gt(6510665,.81+r*.38,.614,-e+.511,.172,.945);for(let s of[.26,.848])Gt(Xi,.81+r*.38,s,-e+.511,.18,.055)}Ei(n,"CARGO  /  "+(t===15?"01":t===1?"02":"03"),0,2.29,-e+.12,1.96,.33)}function a0(n,t,e,i,r){Gt(i,n,.157+e*.5,t,.312,e);for(let s of[.226,e*.48,e+.069])Gt(ni,n,s,t,.342,.087);for(let s of[.321,e-.115])Gt(r,n,s,t,.324,.069);Gt(dt,n,e+.19,t,.158,.13),Me(Xi,[n,e+.19,t],[n,2.994,t],.053)}function FM(n,t,e,i){Gt(wo,0,1.47,t,1.376,.13,Ut/2);for(let r=0;r<3;r++)Ee(0,1.47,t+.079+r*.066,1.336-r*.172,.089,r===1?es:dt,0);for(let r=-5;r<=5;r++)P(r%2?8551019:6841437,r*.168,1.47,t+.116,.159,2*Math.sqrt(.974-r*r*.028),.087);for(let r of[-1,1])P(ni,r*.103,1.47,t+.186,.12,1.857,.096),UM(r*.623,1.46,t+.224,.316,e);Ee(0,1.47,t+.31,.309,.036,oi,0);for(let r=0;r<3;r++)P(dt,0,1.47,t+.294,.553,.042,.051,0,0,r*Ut/3);Ei(n,i,0,2.928,t+.12,1.99,.271)}function BM(n,t,e,i){let r=t===8?.836:.632;for(let o of[-1,1])for(let a=0;a<3;a++){let c=-9.44-a*.83,l=o*(1.291+a*.131);if(t===13||t===8){Ts(a===1?ya:dt,[[l,.14,c],[l,1.33,c],[l*.9,2.33,c],[l*.53,2.79,c-.16],[.14*o,2.926,c-.36]],.089);for(let h=0;h<6;h++)Gt(Wt,l,.53+.192*h,c,.118,.054)}else a0(l,c,1.67+.16*a,a%2?es:Xi,i)}let s=-e+1.08;for(let o=0;o<10;o++)qt(0,0,s,o*Ue/10,()=>{let a=r+.172;for(let c of[.385,2.283]){P(dt,0,c,a,.185,.245,.129),P(wo,0,c,a+.073,.135,.144,.039);for(let l of[-1,1])P(l===1?i:Ea,l*.03,c,a+.098,.022,.086,.022,0,0,0,!0)}Me(8743497,[0,.46,a],[0,2.209,a],.025)});for(let o of[.64,2.14])rs(n,0,o,s+r+.18,i,1.6,.235);for(let o=0;o<18;o++){let a=.265+o*.143;Gt(o%4===0?dt:ni,0,a,s,r*(o%4===0?1.13:1),.11),Gt(i,0,a+.075,s,r*.983,.037,0,0,0,!0)}for(let o=0;o<8;o++)qt(0,0,s,o*Ue/8,()=>{P(4671816,0,1.496,r+.03,.093,2.543,.136);for(let a of[.521,1.565,2.411])P($t,0,a,r+.109,.184,.134,.075)});for(let o of[-1,1])qt(o*1.21,1.466,-9.646,-o*1.34,()=>Ws(0,0,0,1.026,.54));Ei(n,Ni[t][1],0,2.886,s+.31,2,.254)}function OM(n){for(let t=0;t<2;t++){let e=.451+t*1.108;P(4868162,-1.373,e,-10.62,1.075,.134,2.48),ze(gn,14735041,-1.37,e+.154,-10.62,.937,.184,2.26),ze(gn,12497822,-1.37,e+.315,-11.404,.83,.167,.451),ze(gn,6509891,-1.35,e+.284,-10.242,.92,.132,1.413),Me(dt,[-.827,e+.354,-9.442],[-.827,e+.354,-10.802],.029),P(16769970,-1.579,e+.855,-10.63,.067,.045,1.484,0,0,0,!0)}for(let t of[-1,1])Me(dt,[-.782,.16,-9.86+t*.215],[-.782,2.19,-9.86+t*.215],.025);for(let t=0;t<7;t++)P(dt,-.781,.334+t*.261,-9.86,.06,.037,.46);P(8682858,1.343,.607,-10.374,.843,.932,2.35),P(dt,1.296,1.096,-10.37,.998,.076,2.416);for(let t=0;t<4;t++)P(wo,.91,.59,-9.57-t*.536,.053,.67,.484),P($t,.866,.753,-9.57-t*.536,.053,.061,.274),Gt(t%2?Un:dt,1.11,1.244,-9.67-t*.271,.094,.216),Gt(Kt,1.11,1.354,-9.67-t*.271,.075,.012);Gt(Kt,1.239,1.14,-11.061,.302,.026),Ts(dt,[[1.54,1.15,-11.141],[1.54,1.46,-11.141],[1.33,1.45,-11.141],[1.33,1.391,-11.141]],.025);for(let t=-2;t<=2;t++){P(es,t*.669,1.383,-11.932,.642,2.445,.35),P(wo,t*.669,1.75,-11.741,.396,.127,.031),P(dt,t*.669,1.75,-11.712,.226,.061,.047),P(t===1?Ea:Lo,t*.669+.153,1.75,-11.714,.038,.068,.034,0,0,0,!0),Me(dt,[t*.669+.196,1.106,-11.676],[t*.669+.196,1.406,-11.676],.023);for(let e of[1.112,1.401])P(Wt,t*.669+.196,e,-11.711,.077,.06,.084);Ei(n,"LKR  0"+(t+3),t*.669,2.192,-11.74,.397,.097);for(let e=0;e<5;e++)P(Wt,t*.669,.462+e*.062,-11.736,.445,.028,.034)}Ei(n,"MESS   /   CREW",0,2.744,-11.69,2,.299)}function zM(n,t,e){for(let i of[-1,1])qt(i*1.387,1.571,-10.12,-i*1.361,()=>{P(Wt,0,0,-.15,2.541,2.712,.302);for(let r of[-.626,.626])Ws(r,.166,0,1.16,.791);P(dt,0,-.447,.136,2.5,.089,.328);for(let r=0;r<12;r++)P($t,(r-5.5)*.186,.962,.034,.133,.208,.123)});P(ni,0,.721,-e+.818,2.628,1.128,1.24),P(dt,0,1.316,-e+.818,2.777,.089,1.318);for(let i of[-1,1])y0(n,i*.616,1.828,-e+.606,1.152,.695);Ei(n,t===14?"RELAY  /  14":"ENGINEERING",0,2.498,-e+.661,2.39,.351);for(let i=0;i<6;i++){let r=(i-2.5)*.328;P(Kt,r,1.372,-e+1.15,.269,.053,.338);for(let s=0;s<3;s++)P(s===0?Lo:Ea,r+(s-1)*.065,1.41,-e+1.14,.037,.021,.078,0,0,0,!0)}}function kM(n,t,e,i){if(t===0){for(let r=0;r<9;r++)P(10385745,0,.143,-9.58-r*.254,2.526,.053,.224);for(let r of[-1,1]){for(let s=0;s<4;s++)P(s%2?Kt:oi,r*1.228,.168,-9.71-s*.54,.163,.022,.49);P(dt,r*1.56,1.58,-10.581,.161,2.961,.215);for(let s=0;s<10;s++)P(Kt,r*1.56,.423+s*.242,-10.581,.186,.083,.234)}Ei(n,"FREIGHT   /   01",0,2.44,-e+.207,2.334,.369);for(let r=0;r<11;r++)P(r%2?Xi:es,0,.33+r*.178,-e+.198,3.238,.172,.16)}else if(t===11){for(let r=0;r<3;r++)a0(-1.381,-9.74-r*.915,1.938,9151916,i);P($t,1.46,.625,-10.19,.789,.976,1.832),P(dt,1.428,1.127,-10.19,.909,.092,1.939),Gt(Kt,1.376,1.189,-10.162,.311,.016),Ts(Xi,[[1.621,1.173,-10.142],[1.61,1.525,-10.13],[1.357,1.49,-10.11],[1.355,1.412,-10.11]],.031),P(5862275,1.752,1.914,-10.275,.052,.948,1.253),P(15399679,1.694,2.45,-10.29,.059,.083,1.275,0,0,0,!0),ze(gn,Un,0,.445,-11.594,.81,.59,.734),Gt(3290164,0,.754,-11.55,.313,.03),Ee(0,.807,-11.55,.281,.053,$t),Ei(n,"WATER RECOVERY",0,2.16,-e+.23,2,.253)}else if(t===5){for(let r=0;r<17;r++)P(id,0,.125,-8.55-r*.2,1.969,.045,.178);for(let r of[-1,1]){Me(dt,[r*1.185,.97,-8.78],[r*1.185,.97,-11.976],.044);for(let s=0;s<4;s++)Me(Xi,[r*1.185,.12,-8.885-s*.95],[r*1.185,.97,-8.885-s*.95],.033);P(Ea,r*.934,.163,-10.304,.053,.025,3.336,0,0,0,!0)}P(ni,0,1.427,-e+.16,3.447,2.651,.21);for(let r of[-1,1]){P(es,r*.761,1.476,-e+.311,1.469,2.257,.137);for(let s=0;s<7;s++)P(s%2?Kt:oi,r*.627,.81+s*.186,-e+.398,.399,.154,.023,0,0,-.31*r)}Ei(n,"RAMP  /  SEALED",0,2.807,-e+.394,2.342,.286)}else{FM(n,-e+.215,i,t===9?"POD   /  09":t===4?"STBD   /   04":"PORT   /   12");for(let r of[-1,1])if(t===9)for(let s=0;s<2;s++){let o=-9.746-s*.946;ze(gn,es,r*1.347,.66,o,.779,.341,.873),ze(gn,ya,r*1.633,1.32,o,.233,1.16,.825);for(let a of[-1,1])P(Kt,r*1.468,1.35,o+a*.194,.091,1.106,.079)}else a0(r*1.416,-10.931,1.816,Xi,oi),qt(r*1.33,1.632,-9.463,-r*1.35,()=>Ws(0,0,0,.722,.778))}}function VM(n,t){let[e,i,r,s]=Ni[t],o=s-Ur;Vu(n,Ur-.03,s,.121,"grating"),Vu(n,Ur,s,3.26,"alloy",11117464);for(let a of[-1,1]){let c=-(s+Ur)/2;qt(-a*c*bi,0,c,-a*Ui/2,()=>{P(es,0,1.708,0,.105,3.369,o*1.052),P(Xi,-a*.093,2.835,0,.168,.198,o);for(let l=0;l<3;l++)Gt(l===1?7955284:Wt,-a*(.229+l*.103),2.888,0,.053,o,Ut/2)}),oh(n,"alloy",-a*c*bi-a*.074,1.428,c,o,2.631,-a*(Ut/2+Ui/2),0,14274235,1.84,1),P(Kt,a*.713,3.112,c,.297,.169,o*.746),P(r,a*.713,3.007,c,.154,.039,o*.653,0,0,0,!0)}P(id,0,1.612,-s,s*bi*2+.07,3.42,.143),oh(n,"alloy",0,1.582,-s+.077,s*bi*2,2.905,0,0,12959413,2,1),[1,6,15].includes(t)?NM(n,t,s):t===10?OM(n):[8,13,3].includes(t)?BM(n,t,s,r):t===7||t===14?zM(n,t,s):kM(n,t,s,r)}function GM(n){for(let[t,e]of[[.119,"grating"],[3.26,"lining"]]){let i=new Oe,r=[],s=[];for(let[o,a]of[[-1.51,8.1],[1.51,8.1],[1.51,13.95],[.5,14.96],[-1.51,12.95]])r.push(o,t,-a),s.push(o/2,a/2);i.setAttribute("position",new oe(r,3)),i.setAttribute("uv",new oe(s,2)),i.setIndex([0,1,2,0,2,3,0,3,4]),i.computeVertexNormals(),Re(n,i,S0(e,12761781))}for(let t of[-1,1]){let i=(t===-1?12.94:14)-8.049,r=-8.05-i/2;P(Wt,t*1.508,1.575,r,.172,3.467,i),oh(n,"lining",t*1.415,1.526,r,i,2.912,-t*Ut/2,0,11577753,i*.5,1);for(let s of[.386,2.578])P(dt,t*1.332,s,r,.146,.116,i)}qt(1.01,0,-14.45,Ut/4,()=>{P(dt,0,1.61,0,.174,3.41,1.54);for(let t=0;t<8;t++)P(t%2?Wt:oi,-.108,.58+.133*t,0,.062,.086,1.19,.24);P(Kt,-.128,1.94,0,.111,.54,1.301)}),Ei(n,"\u25C0 FLIGHT DECK",.855,1.942,-14.31,1.206,.244,-Ut/4);for(let t of[-8.797,-9.85,-10.91,-12.01,-13.11])P(Kt,0,3.066,t,2.921,.191,.338),P(16771270,0,2.955,t,1.768,.048,.157,0,0,0,!0)}var HM=new Le({map:jl,color:197897,transparent:!0,opacity:.91,depthWrite:!1});function fa(n,t,e,i,r,s=.131){Re(n,new bn(i,r),HM,t,s,e).rotation.x=-Ut/2}var b0=[];for(let n=0;n<16;n++){let t=rn(Fn),e=n*Ui,[i,r,s,o]=Ni[n],a=ku.includes(n);if(t.name=i,t.rotation.y=-e,dh.push(t),Vu(t,yo-.1,Ur+.003,.115,"grating",16447474),Vu(t,yo,Ur,3.246,"lining",11643291),wg(t,yo,yo*2*bi,a,16767894,"MAIN HOLD",!0),wg(t,Ur,Ur*2*bi,!0,s,String(n+1).padStart(2,"0")+" "+r),a){oh(t,"grating",0,.111,-4.919,2.186,1.394,0,-Ut/2);for(let d of[-1,1])P(dt,d*1.127,1.813,-5.045,.134,3.56,1.096)}for(let d of[-1,1]){let u=ih+d*.951;P(Kt,0,.122,-u,2*u*bi,.019,.137);for(let g=-3;g<=3;g++)P(g===0?s:Xi,g*u*bi/3.5,.136,-u,.222,.017,.048,0,0,0,g===0);P(es,0,2.989,-u,.41+2*u*bi,.415,.526,-d*.637),P(Kt,0,2.918,-u+d*.246,2*u*bi,.133,.108),P(n%4===0?16769198:15727615,0,2.859,-u+d*.29,1.02,.074,.116,0,0,0,!0);for(let g=0;g<3;g++)Gt(g===1?ya:ni,0,3.047,-ih+d*(.23+g*.122),.052,2*u*bi,0,0,Ut/2)}for(let d of[-1,1]){let u=d*1.383;P(ni,u,1.67,-7.912,.211,2.99,.211),P(dt,u,1.823,-7.775,.152,.788,.106);for(let g=0;g<4;g++)P(s,u,1.529+g*.102,-7.702,.069,.062,.029,0,0,0,!0)}if(qt(0,0,0,Ui/2,()=>{for(let d=-5;d<=5;d++){let u=d*.291;P(d%2?8943975:6774354,0,1.505+1.497*_e(u),-6.967+1.178*re(u),.265,.134,.433,u)}P(dt,0,1.031,-5.823,.266,1.186,.123),P(dt,0,1.031,-8.114,.266,1.186,.123)}),!a){for(let d=0;d<3;d++){let u=.344+d*.106;Gt([ni,ya,dt][d],0,u,-5.731,.045,2.218,0,0,Ut/2);for(let g of[-.86,-.36,.36,.86])Gt(g<0?Xi:Wt,g,u,-5.731,.06,.066,0,0,Ut/2)}for(let d of[-1,1])P(Kt,d*.61,.775,-5.662,.59,.133,.085),P(16766368,d*.61,.779,-5.72,.443,.054,.037,0,0,0,!0),rs(t,d*.61,.774,-5.81,16760433,.69,.19)}for(let d of[-1,1])fa(t,d*1.076,-9.872,2.86,5.49),fa(t,d*1.291,-7.86,1.09,1.141),rs(t,d*.937,1.976,-7.938,s,.664,.143);n!==2&&fa(t,0,-o+.34,4.82,3.54),[8,13,3].includes(n)&&fa(t,0,-o+1.08,3.826,3.826),n===2?GM(t):VM(t,n);let[c,l]=rr(n,ih),[h,f]=rr(n,10.284);b0.push([c,2.49,l,n%4===0?16764567:12444415,5.22],[h,2.682,f,s,10.92]),qn(t)}var T0=rn(Fn);T0.name="Central access";for(let n=0;n<14;n++){let t=n*Ui+1.5*Ui;qt(0,0,0,t,()=>{P(id,0,1.781,1.004,.421,3.441,.136);for(let e of[.435,1.45,2.678])P(es,0,e,1.085,.328,.713,.083);P(9758207,0,2.917,1.132,.218,.049,.02,0,0,0,!0)})}for(let n of[-1,1])Me(dt,[n*.304,.126,-.41],[n*.304,3.482,-.41],.048),P(oi,n*.566,1.48,.869,.069,2.715,.112);for(let n=0;n<12;n++)P(dt,0,.267+.275*n,-.421,.61,.042,.069);Gt(ni,0,.116,0,.948,.052);Ee(0,.159,0,.87,.027,oi);Ei(T0,"01   /   LIFT",0,2.987,1.144,1.07,.187);qn(T0);var l0=[],Wg=[];ss.update({dt:0,time:0,pan:0,tilt:0,heat:0,hits:0,kick:0,assist:1,power:1,bank:1});for(let n of[1,-1]){let t=rn(Fn,0,n*4.52,0);t.name=n>0?"Upper station":"Lower station",l0.push(t);let e=rn(t,0,1.627,-.307);e.scale.setScalar(.806);for(let i of ss.banks)e.add(i.clone());un.idleHelm(e,0,-.413,-.696),Wg.push(e);for(let i of[-1,1])Me(Kt,[i*.604,.805,-1.375],[i*.604,1.592,-1.375],.058),Me(dt,[0,1.235,-1.186],[i*.604,1.235,-1.375],.035);P(Kt,0,.882,-1.18,.342,.823,.179);for(let i=0;i<6;i++)P(dt,0,.738+.08*i,-1.078,.248,.034,.041);Gt(ni,0,.043,0,1.872,.16),Gt(dt,0,2.88,0,1.86,.21);for(let i=0;i<16;i++)qt(0,0,0,i*Ui,()=>{P(es,0,1.473,-1.808,.098,2.741,.114),P(ni,0,.466,-1.746,.752,.78,.176),P(dt,0,2.635,-1.753,.728,.39,.164),P(i%2?Lo:Ea,0,2.43,-1.63,.352,.033,.041,0,0,0,!0),i%4===0&&Ws(0,1.009,-1.493,.662,.354)});for(let i of[.87,2.407])Ee(0,i,0,1.735,.075,dt);Ee(0,.154,0,.912,.028,oi),Ei(t,n===1?"UPPER DECK":"LOWER DECK",0,2.645,-1.615,1.17,.157),qn(t)}var Nl=Array.from({length:3},()=>{let n=new Hn(16768423,0,5.22);return Fn.add(n),n});b0.push([0,2.4,0,16768424,5.3],[9.45,2.73,-10.45,16764821,6.6],[9.45,2.9,-13.79,Lo,7.3]);function WM(n,t){let e=b0.map(i=>[i,(n-i[0])**2+(t-i[2])**2]).sort((i,r)=>i[1]-r[1]);Nl.forEach((i,r)=>{let[[s,o,a,c,l],h]=e[r];i.position.set(s,o,a),i.color.setHex(c),i.intensity=He?0:l*Ge(1-h/19,0,1)*Ge((e[3][1]-h)/2.35,0,1)}),He&&(Nl[0].position.set(.2,4.52*He+2.39,0),Nl[0].color.setHex(11722495),Nl[0].intensity=6)}var Kl=rn(Fn,va,0,Ma);Kl.name="Cockpit";for(let n of[-13.82]){Ee(0,1.52,n,1.59,.235,Wt,0),Ee(0,1.52,n+.21,1.56,.104,$t,0),Ee(0,1.52,n-.21,1.56,.104,$t,0);for(let t=0;t<20;t++){let e=Ue*t/20;qt(0,1.52,n,0,()=>{P(t%5?Un:oi,0,1.528,0,.426,.224,.55),P(Wt,0,1.421,0,.298,.043,.18)},0,e)}P(dt,0,3.78,n,4.62,1.07,.33);for(let t of[-1,1]){P(dt,t*2.15,1.65,n,1.49,3.42,.352);for(let e=0;e<9;e++)P(e%2?oi:Kt,t*1.469,1.1+e*.132,n+.23,.15,.083,.073,0,0,.38)}}P(Wt,0,.01,-17.38,5,.191,6.94);for(let n=0;n<32;n++)P(n%5?dt:$t,0,.111,-14.1-n*.209,4.88,.028,.198);for(let n=0;n<12;n++)qt(0,1.81,-15.52,0,()=>{P(dt,0,2.478,0,1.39,.21,3.76),P(Wt,0,2.341,0,1.17,.177,3.43);for(let t=0;t<6;t++)P(5921106,0,2.229,t*.52-1.39,1.123,.084,.46);(n===1||n===11||n===0)&&P(16773596,0,2.163,0,.126,.068,3.29,0,0,0,!0)},0,n*Ue/12);for(let n of[-1,1]){for(let t=0;t<3;t++){let e=-14.95-t*1.22;qt(n*2.152,1.68,e,-n*Ut/2,()=>{P(Kt,0,0,0,1.23,1.94,.264),Ws(0,.38,.141,1.077,.68),Ws(0,-.397,.141,1.077,.64)}),y0(Kl,n*1.89,1.257,e,1.06,.451,-n*Ut/2)}for(let t=0;t<2;t++){let e=n*(t?.959:1.219),i=t?-17.93:-15.68,r=t?9661770:5332319;Gt(Kt,e,.261,i,.376,.291),Gt(dt,e,.47,i,.165,.31),P(2500651,e,.59,i,.808,.166,.866);for(let s of[-1,1]){Me(Wt,[e+s*.369,.52,i+.478],[e+s*.369,1.59,i+.565],.03);for(let o=0;o<4;o++)P($t,e+s*.282,.969+o*.15,i+.567,.032,.034,.034)}for(let s=0;s<5;s++)P(Kt,e-.18+.09*s,1.072,i+.544,.043,.154,.057);ze(gn,r,e,.733,i,.762,.186,.797),P(Wt,e,1.158,i+.353,.859,1.072,.201,.122);for(let s=0;s<5;s++)ze(gn,r,e,.9+.162*s,i+.228+s*.021,.721,.147,.242,.122);ze(gn,r,e,1.73,i+.418,.651,.333,.31);for(let s of[-1,1])P(Kt,e+s*.413,.886,i,.085,.374,.558),P(r,e+s*.413,1.081,i,.124,.091,.693);for(let s=0;s<3;s++)P(dt,e,1.46-s*.094,i+.536,.496,.039,.04);P(dt,e,1.072,i+.49,.55,.29,.082)}}var w0=rn(Kl,0,1.81,-18.74);for(let n of Ss.children)!n.isLight&&n!==un.yoke&&w0.add(n.clone());for(let n of[-1,1])un.idleHelm(w0,n*.652,-.479,-.722);ze(new kn(2.86,2.86,6.6,48,1,!0),Kt,0,1.81,-17.27,1,1,1,Ut/2);P(Kt,0,.463,-20.57,4.23,1.376,.32);P(dt,0,.642,-20.29,3.74,.571,.067);for(let n of[-1,1]){P(Kt,n*2.333,1.81,-13.921,1.89,5.47,.21);for(let t=0;t<3;t++)Me(t%2?dt:Wt,[n*(1.44+.08*t),2.995,-14],[n*(1.44+.08*t),2.995,-17.98],.059)}for(let n=0;n<12;n++)qt(0,1.81,-17.44,0,()=>{P(Wt,0,2.23,0,1.18,.119,.24),P($t,0,2.164,0,.72,.034,.062)},0,n*Ue/12);qn(Kl);Gt(Kt,0,3.98,0,1.51,.341);Gt(dt,0,3.751,0,1.32,.127);Gt(16769983,0,3.665,0,1.147,.067,0,0,0,!0);for(let n=0;n<4;n++)Ee(0,3.625,0,.31+n*.238,.016,Wt);for(let n=0;n<14;n++)qt(0,0,0,Ue*n/14,()=>{Me(dt,[0,3.612,0],[0,3.612,1.21],.018),P(Wt,0,4.06,-2.55,.271,.156,1.97);for(let t=-1;t<2;t++)Me(t===0?$t:Wt,[t*.091,3.947,-1.49],[t*.091,3.947,-3.48],.046)});function XM(){let n=document.createElement("canvas");n.width=n.height=1024;let t=n.getContext("2d");t.fillStyle="#15191e",t.fillRect(0,0,1024,1024);for(let s=0;s<4;s++)for(let o=0;o<3;o++){let a=s*256,c=o*342;t.fillStyle="#70747a",t.fillRect(a+3,c+3,250,336),t.fillStyle=["#45494e","#494c52","#4a5058"][(s+o)%3],t.fillRect(a+8,c+8,242,326);for(let l=0;l<11;l++)for(let h=0;h<3;h++){let f=a+21+h*74,d=c+24+l*27;t.fillStyle="#747579",t.fillRect(f,d,62,13),t.fillStyle="#252b31",t.fillRect(f,d,62,10)}for(let l of[15,241])for(let h of[16,324])t.fillStyle="#1d2227",t.beginPath(),t.arc(a+l,c+h,5,0,Ue),t.fill(),t.fillStyle="#878380",t.fillRect(a+l-2,c+h-2,4,4)}for(let s=0;s<13e4;s++)t.fillStyle=fe()<.5?"#fff1":"#0002",t.fillRect(fe()*1024,fe()*1024,2,2);let e=new ri(n);e.colorSpace=an,e.wrapS=e.wrapT=Sr,e.repeat.set(3,3),e.anisotropy=4;let i=new ln({map:e,roughness:.74,metalness:.26}),r=Re(Fn,new Ec(5.17,70),i,0,.112,0);r.rotation.x=-Ut/2;for(let s=0;s<3;s++)Ee(0,.115,0,2.21+s*1.057,.022,dt)}XM();for(let n=0;n<4;n++){let t=new Le({map:jl,transparent:!0,color:527119,depthWrite:!1,opacity:.88}),e=Re(Kl,new bn(2.96,2.96),t,n<2?-1.1:1.1,.139,n%2?-15.68:-17.93);e.rotation.x=-Ut/2}Re(Fn,new bn(5.9,5.9),new Le({map:jl,color:0,transparent:!0,depthWrite:!1}),dr,.143,pr).rotation.x=-Ut/2;qn(Fn);rs(Fn,dr,1.145,pr+.541,3579391,.36,.51);var rd=new Hn(7719167,.64,1.9);rd.position.set(dr+.5,1.32,pr+.52);Fn.add(rd);for(let n of[-2,2]){let t=new Hn(n<0?16760179:10078970,n<0?14:8,8);t.position.set(n,2.98,.33),Fn.add(t)}var Aa=[],E0=new ml(1,2),Kp=E0.attributes.position;for(let n=0;n<Kp.count;n++){let t=new pn().fromBufferAttribute(Kp,n),e=.95+.16*re(t.x*7+t.z)*re(t.y*6)+.083*re(t.z*31+t.x*12);t.multiplyScalar(e),Kp.setXYZ(n,t.x,t.y,t.z)}E0.computeVertexNormals();var qM=new ln({color:6906724,map:Xn.metal,flatShading:!0});for(let n=0;n<99;n++){let t=n*2.4,e=85+fe()*370,i=1.1+fe()**3*13,r=Re(fr,E0,qM,_e(t)*e,(fe()-.5)*247,re(t)*e);r.scale.set(i*1.21,i*.78,i),r.rotation.set(fe()*4,fe()*5,fe()*6),Aa.push(r)}var A0=Aa.map(n=>{let t=n.position.clone();return t.z<0&&Math.hypot(t.x,t.y)<n.scale.x*1.3-t.z*.067&&(t.x+=(t.x<0?-1:1)*(.17*-t.z+n.scale.x)),t}),C0=new Bn;ze(new ml(3.6,2),Wt,0,0,0);Ee(0,0,2.42,2.63,.39,dt,0);Ee(0,0,2.95,2.13,.18,oi,0);for(let n=0;n<12;n++)qt(0,0,0,0,()=>{P($t,0,2.651,2.628,.317,.58,.45),P(n%2?Lo:Ea,0,2.655,2.888,.195,.284,.093,0,0,0,!0)},0,Ue*n/12);for(let n=0;n<3;n++)qt(0,0,0,0,()=>{P(dt,0,4.06,0,1.26,3.81,1.89),P(bs,0,5.63,0,3.21,1.39,3.89),P(16728884,0,6.28,0,2.73,.28,3.08,0,0,0,!0)},0,n*Ue/3);Gt(16730406,0,0,3.08,1.82,1.22,Ut/2,0,0,!0);Gt(16764828,0,0,3.719,.83,.152,Ut/2,0,0,!0);qn(C0);rs(C0,0,0,3.7,16721920,12);var c0=ct("hud"),ph=c0.getContext("2d"),he="model",or=2.55,Vi=.55,qi=1,Ne=!0,hn,nn,sn=!1,An=!1,Nr=0,di=100,Eo=0,qs=1,ua=0,Fr=0,sd=0,ql=0,ns=0,go=1,Bl=0,we={},Ai=!1,Yi=[0,0],Kr=[],R0=[],Ol=[],zl=!0,Li=null,ce=!1,Ze=new pn,Zi=new pn,Vs=new pn,mh=new pn,mi=new Gn,YM=new kn(.123,.103,11.9,16),ZM=Hl(9825791),jM=Hl(16740399),JM=new kc(1),KM=Hl(16759890);function Ve(n,t,e,i=.055,r="sine"){if(!zl||!Li)return;let s=Li.createOscillator(),o=Li.createGain(),a=Li.currentTime;s.type=r,s.frequency.setValueAtTime(n,a),s.frequency.exponentialRampToValueAtTime(t,a+e),o.gain.setValueAtTime(i,a),o.gain.exponentialRampToValueAtTime(1e-4,a+e),s.connect(o).connect(Li.destination),s.start(a),s.stop(a+e)}function ai(){!Li&&window.AudioContext&&(Li=new AudioContext),Li?.resume()}var Fi=rn(Fn),Ao=rn(Fi),ae=rn(Ao,0,.86,0),ar=13523230,hr=2170396,Ms=3754321,rh=new Map;function od(n,t,e,i,r,s,o,a,c){rh.has(e)||rh.set(e,new ln({color:e,roughness:.63,metalness:.083}));let l=Re(n,t,rh.get(e),i,r,s);return l.scale.set(o,a,c),l}var Gi=(n,...t)=>od(n,Zl,...t),mn=(n,...t)=>od(n,m0,...t),Wn=(n,...t)=>od(n,g0,...t);Gi(ae,ar,0,.27,0,.233,.359,.164);Gi(ae,ar,0,.415,0,.269,.143,.175);Gi(ae,Ms,0,.024,0,.194,.129,.15);Wn(ae,hr,0,.088,0,.213,.074,.171);Wn(ae,dt,0,.545,0,.165,.091,.148);Wn(ae,Kt,0,.59,0,.15,.053,.154);var wn=rn(ae,0,.741,0);Gi(wn,Un,0,0,0,.197,.203,.195);Gi(wn,Kt,0,-.006,-.061,.195,.144,.177);mn(wn,Wt,0,-.089,-.197,.174,.098,.089);for(let n of[-1,1]){Wn(wn,dt,n*.188,-.026,0,.069,.031,.068).rotation.z=Ut/2,Wn(wn,ar,n*.206,-.026,0,.049,.02,.049).rotation.z=Ut/2;for(let t=-3;t<11;t++){let e=t*.178;mn(wn,ar,n*.041,.189*re(e),.189*_e(e),.036,.039,.012).rotation.x=-e}mn(ae,Un,n*.132,.337,.135,.069,.414,.064).rotation.z=-n*.084,mn(ae,$t,n*.142,.33,-.137,.064,.343,.067).rotation.z=-n*.115,mn(ae,Ms,n*.193,.071,.016,.084,.134,.159)}mn(ae,Kt,0,.324,.179,.29,.354,.113);mn(ae,$t,0,.317,.244,.265,.318,.045);mn(ae,3555401,0,.347,.272,.207,.196,.021);for(let n=0;n<4;n++)mn(ae,n===3?Ea:dt,0,.289+n*.036,.29,.164,.013,.012);for(let n=0;n<3;n++)mn(ae,[bs,Un,Lo][n],(n-1)*.052,.207,.269,.036,.034,.02);mn(ae,Ms,0,.319,-.165,.244,.243,.091);for(let n=0;n<5;n++)mn(ae,n%2?dt:Un,(n-2)*.041,.33,-.219,.025,.094,.03);var gh=[];for(let n of[-1,1]){let t=rn(Ao,n*.099,.888,0),e=rn(t,0,-.403,0),i=rn(ae,n*.233,.425,0),r=rn(i,0,-.282,0);Gi(t,ar,0,-.179,0,.104,.259,.117),Wn(t,Ms,0,-.237,0,.108,.058,.111),mn(t,ar,n*.085,-.172,.018,.069,.168,.139),Gi(e,ar,0,-.093,0,.086,.179,.093),mn(e,Ms,0,-.02,-.076,.145,.148,.064),Wn(e,hr,0,-.292,0,.087,.277,.086),Wn(e,Ms,0,-.179,0,.097,.074,.097),Gi(e,hr,0,-.423,-.041,.093,.068,.152),mn(e,Kt,0,-.461,-.045,.155,.036,.24),Gi(i,ar,n*.025,-.12,0,.089,.197,.09),Wn(i,Un,n*.025,-.077,0,.107,.043,.112),Gi(r,ar,n*.03,-.068,0,.074,.158,.078),Wn(r,hr,n*.03,-.199,0,.073,.12,.074),Gi(r,hr,n*.03,-.276,0,.067,.101,.068),t.name="Thigh "+n,e.name="Calf "+n,i.name="Arm "+n,r.name="Forearm "+n,gh.push({leg:t,shin:e,arm:i,hand:r,s:n})}var h0=new ln({color:3422005,roughness:.65,metalness:.21});function is(n,t,e,i=h0){Re(n,new oo(new Us(t.map(r=>new pn(...r))),19,e,7,!1),i)}for(let n of[-1,1]){is(ae,[[n*.135,.31,.177],[n*.167,.49,.119],[n*.155,.538,0],[n*.148,.457,-.123],[n*.121,.306,-.162]],.026,new ln({color:15590608})),mn(ae,hr,n*.126,.408,.237,.035,.162,.026),mn(ae,dt,n*.127,.447,.26,.021,.021,.021),mn(ae,dt,n*.127,.37,.26,.021,.021,.021),mn(ae,hr,n*.109,.091,.173,.077,.111,.054),mn(ae,dt,n*.111,.091,.203,.06,.039,.012),Wn(wn,Kt,n*.221,-.026,0,.035,.016,.035).rotation.z=Ut/2,Wn(wn,dt,n*.231,-.026,0,.018,.014,.018).rotation.z=Ut/2;for(let t=0;t<4;t++){let e=.624+.106*t;mn(wn,Wt,n*.151*re(e),-.061,.173*_e(e),.011,.032,.021).rotation.y=n*e}}is(ae,[[.15,.7,.028],[.214,.59,.071],[.234,.432,.188],[.183,.27,.231],[.133,.241,.212]],.016);is(ae,[[-.144,.288,-.155],[-.216,.113,-.168],[-.187,-.022,-.099],[-.186,.066,.04]],.024);for(let n=0;n<5;n++)mn(ae,n%2?oi:hr,-.072+n*.032,.445,.285,.018,.011,.009);for(let n=0;n<3;n++)mn(ae,Kt,0,.236+n*.016,.292,.064,.006,.009);for(let{leg:n,arm:t,hand:e,s:i}of gh){for(let r=0;r<4;r++)Wn(n,r%2?10109212:ar,0,-.331-r*.018,0,.082,.021,.094).rotation.z=i*(r%2?-.051:.053),Wn(e,r%2?9912605:ar,i*.029,-.036-r*.024,0,.076,.027,.076).rotation.x=r*.075;mn(t,Ms,i*.071,-.155,.061,.079,.091,.028),mn(t,$t,i*.071,-.146,.08,.054,.044,.013),mn(t,bs,i*.071,-.152,.09,.049,.016,.012)}var Gu=document.createElement("canvas");Gu.width=Gu.height=256;var Hu=Gu.getContext("2d");Hu.fillStyle="#eeeeee";Hu.fillRect(0,0,256,256);for(let n=0;n<256;n+=4)for(let t=0;t<256;t+=4)Hu.fillStyle=(t+n)%8?"#c5c3c2":"#ffffff",Hu.fillRect(t,n,2,3);var Sa=new ri(Gu);Sa.wrapS=Sa.wrapT=Sr;Sa.repeat.set(2,2);Sa.anisotropy=4;Sa.colorSpace=an;for(let[n,t]of rh)[ar,Ms,hr].includes(n)&&(t.map=Sa,t.bumpMap=Sa,t.bumpScale=.0014,t.roughness=.78),[Un,$t,dt].includes(n)&&(t.map=Xn.metal,t.roughness=.42,t.metalness=.363);var $M=new ln({color:8008218,roughness:.93}),QM=new ln({color:16759939,roughness:.77}),ah=new ln({color:1580065,roughness:.41,metalness:.38});function De(n,t,e,i,r,s,o,a){return od(n,gn,t,e,i,r,s,o,a)}for(let{leg:n,shin:t,arm:e,hand:i,s:r}of gh){for(let s=0;s<4;s++)Wn(t,s%2?8007705:10305563,0,-.013-.016*s,0,.09,.014,.091).rotation.z=r*.065,De(t,1250841,0,-.491,.058-s*.052,.157,.023,.037),De(t,5328201,0,-.263-s*.026,-.081,.099,.01,.012);De(t,3223345,0,-.06,-.089,.116,.113,.049),De(t,6842211,0,-.061,-.118,.084,.068,.019);for(let s=0;s<3;s++)De(t,Kt,0,-.075+.016*s,-.13,.061,.006,.008);for(let s of[-1,1])is(n,[[r*.088,-.023,s*.04],[r*.116,-.163,s*.04],[r*.103,-.251,s*.04],[r*.071,-.382,s*.036]],.004,$M),is(e,[[r*.07,.003,s*.059],[r*.097,-.108,s*.058],[r*.074,-.207,s*.053]],.004,QM);De(n,8600093,r*.103,-.208,0,.054,.151,.138),De(n,11620390,r*.135,-.171,0,.027,.051,.138),Wn(n,Ms,0,-.272,0,.108,.024,.111),De(e,4795941,r*.112,-.125,0,.027,.109,.105),De(e,Un,r*.131,-.114,0,.016,.029,.081),De(e,13735500,r*.131,-.145,0,.016,.019,.081);for(let s=0;s<4;s++){let o=(s-1.5)*.022;Gi(i,2434600,r*.034,-.332+.006*je(s-2),o,.029,.046-.003*je(s-2),.016),De(i,1579548,r*.046,-.322,o,.028,.01,.024)}Gi(i,2369066,-r*.009,-.292,-.046,.025,.047,.023).rotation.x=.48,Wn(i,$t,r*.03,-.203,0,.083,.022,.082),De(i,3158586,r*.093,-.148,0,.049,.093,.09),De(i,r>0?oi:8239804,r*.123,-.151,0,.012,.051,.062)}var xh=new gl({color:8471330,roughness:.148,metalness:.47,clearcoat:1,clearcoatRoughness:.12}),tS=Re(wn,new tr(.207,48,20,Ut*1.14,Ut*.72,1.13,.846),xh,0,.004,-.033);tS.scale.y=.991;for(let n of[-1,1]){let t=[];for(let i=0;i<=20;i++){let r=(i/20-.5)*2.37;t.push([.19*re(r),n*.085+.004*_e(r),-.036-.193*_e(r)])}is(wn,t,.011,ah);let e=[];for(let i=0;i<=12;i++){let r=-.263+i*.212;e.push([n*.106,.173*re(r),.171*_e(r)])}is(wn,e,.008,ah);for(let i=0;i<5;i++)De(wn,i%2?Ms:dt,n*.126,-.083,.139-i*.018,.044,.012,.021).rotation.y=n*.708;De(wn,dt,n*.064,-.112,-.171,.058,.067,.063).rotation.z=-n*.19,Wn(wn,Kt,n*.233,-.026,.001,.031,.015,.032).rotation.z=Ut/2,De(wn,Un,n*.242,-.026,.001,.015,.013,.049)}De(wn,3487803,0,-.124,-.214,.117,.081,.066);for(let n=0;n<4;n++)De(wn,9012861,0,-.15+n*.015,-.251,.08,.007,.008);is(ae,[[.021,.612,-.17],[.146,.488,-.191],[.234,.288,-.174],[.215,.157,-.111],[.128,.129,-.145]],.026,ah);for(let n=0;n<5;n++)Wn(ae,n%2?dt:hr,.232,.327-n*.023,-.169,.029,.015,.03).rotation.z=.078;for(let n of[-1,1]){De(ae,1382684,n*.152,.271,-.142,.056,.241,.038),De(ae,$t,n*.153,.218,-.17,.06,.056,.033);for(let t=0;t<4;t++)De(ae,hr,n*.151,.202+.011*t,-.19,.037,.003,.012);De(ae,5256996,n*.202,.116,.026,.075,.114,.096),De(ae,oi,n*.219,.138,.075,.068,.026,.017);for(let t=0;t<3;t++)De(ae,t===1?bs:$t,n*.171,.413+t*.021,.165,.028,.014,.034)}De(ae,1778213,0,.302,-.202,.236,.212,.068);De(ae,9342083,0,.305,-.242,.204,.178,.022);De(ae,1516073,0,.322,-.259,.183,.112,.021);for(let n=0;n<5;n++){De(ae,n%2?9671822:11619372,(n-2)*.036,.248,-.264,.03,.023,.018);for(let t=0;t<3;t++)De(ae,[7584725,10197905,14981432][t],(n-2)*.032,.291+t*.031,-.274,.022,.014,.01)}var ad=document.createElement("canvas");ad.width=384;ad.height=128;var Ca=ad.getContext("2d");Ca.fillStyle="#161b1e";Ca.fillRect(0,0,384,128);Ca.textAlign="center";Ca.font="bold 69px monospace";Ca.fillStyle="#cbc3ac";Ca.fillText("YT / 07",192,77);for(let n=0;n<60;n++)Ca.fillRect(13+n*6,93,1+n*3%5,18);var Xg=new ri(ad);Xg.colorSpace=an;Re(ae,new bn(.137,.046),new ln({map:Xg}),0,.361,.3);function $p(n,t,e,i,r,s){let o=new kn(1,1,1,40,31,!0),a=o.attributes.position;for(let c=0;c<a.count;c++){let l=.5-a.getY(c),h=Math.atan2(a.getX(c),a.getZ(c)),f=l*26+.72*re(h*3+l*3.4)+re(h+l*7)*.787,d=.039*re(f)+.018*re(1.82*f)+.039*_e(h*6+.74*_e(l*5)),u=.82+.23*re(l*Ut)+d-.09*l;a.setXYZ(c,a.getX(c)*r*u,a.getY(c)*i,a.getZ(c)*s*u)}o.computeVertexNormals(),Re(n,o,rh.get(ar),t,e,0)}for(let{leg:n,shin:t,arm:e,hand:i,s:r}of gh){$p(n,0,-.197,.389,.112,.128),$p(e,r*.023,-.139,.291,.1,.101),$p(i,r*.024,-.068,.227,.081,.092),n.position.x=r*.109,n.rotation.z=r*.039,e.rotation.z=r*.115,i.rotation.x=.214,Wn(n,4469802,0,-.244,0,.119,.057,.125).rotation.z=-r*.072,De(n,dt,r*.056,-.251,-.111,.058,.046,.02),De(n,hr,r*.056,-.251,-.123,.035,.026,.01);for(let o of[-1,1]){is(t,[[o*.068,-.377,.032],[o*.078,-.394,-.07],[o*.056,-.403,-.152],[o*.01,-.416,-.189]],.003,h0);for(let a=0;a<4;a++)De(t,4800313,o*.053,-.263-.023*a,-.074,.019,.017,.021),is(t,[[o*.053,-.261-.023*a,-.087],[.011,-.272-.023*a,-.101],[-o*.053,-.282-.023*a,-.087]],.004,ah)}let s=[[r*.134,.463,-.136],[r*.177,.277,-.111],[r*.169,.127,-.093],[r*.105,.066,-.155],[r*.039,.054,-.161]];for(let o=-3;o<=3;o++)is(ae,s.map(([a,c,l])=>[a+o*.007,c+o*.004,l-.016]),.006,o===0?h0:ah);De(ae,hr,r*.14,.085,-.15,.092,.107,.072),De(ae,8413767,r*.14,.102,-.192,.088,.043,.018),De(ae,oi,r*.14,.099,-.203,.02,.017,.007)}Gi(ae,9845529,0,.013,0,.203,.134,.161);De(ae,$t,0,.068,-.182,.108,.072,.028);De(ae,Kt,0,.068,-.2,.073,.043,.014);De(ae,dt,0,.068,-.21,.028,.019,.009);var ld=document.createElement("canvas");ld.width=1024;ld.height=512;var xs=ld.getContext("2d");xs.fillStyle="#0e1115";xs.fillRect(0,0,1024,512);for(let n=0;n<16;n++){xs.fillStyle=n%3?"#51463d":"#8ba5b9",xs.fillRect(n*64+2,162,60,118),xs.fillStyle="#ffc781",xs.fillRect(n*64+2,294,61,6),xs.fillStyle="#effcff",xs.fillRect(n*64+3,143,57,13);for(let t=0;t<11;t++)xs.fillStyle=["#ffaa56","#fff3da","#3ab7ea","#ff3404"][t%4],xs.fillRect(n*64+4+t*5,307+(n+t*5)%4*6,3,5)}var P0=new ri(ld);P0.colorSpace=an;P0.mapping=vl;xh.envMap=P0;xh.envMapIntensity=1.4;xh.metalness=.765;xh.roughness=.102;wn.scale.set(.766,.775,.792);wn.position.y=.72;Ao.scale.set(.865,1,.936);var Ra=new Yr;Ra.background=new me(659477);Ra.add(new co(11852031,7096891,1.47));for(let[n,t,e,i,r]of[[-3,4,-3,16772047,3.37],[2,1,2,9098751,3.14],[1,1,-2,16759687,.836]]){let s=new yl(i,r);s.position.set(n,t,e),Ra.add(s)}ae.name="Torso";wn.name="Helmet";var I0=Ao.clone();I0.name="Flight crew";Ra.add(I0);I0.children.filter(n=>n.isGroup&&n.position.y>.88).forEach(n=>{n.rotation.z=n.position.x*.382,n.rotation.y=-n.position.x*1.17,n.rotation.x=n.position.x*.498});Re(Ra,new kn(.563,.56,.078,64),new ln({color:3159352,metalness:.52,roughness:.51}),0,-.03,0);Re(Ra,new wr(.527,.006,5,64),Hl(13015638),0,.013,0).rotation.x=Ut/2;var L0=rn(Ss),vo=Ao.clone();L0.add(vo);vo.position.set(-.551,-1.718,-.137);var Qp=vo.getObjectByName("Torso"),eS=vo.getObjectByName("Helmet"),qg=[];for(let n of[-1,1]){let t=vo.getObjectByName("Thigh "+n);t.rotation.x=1.508,vo.getObjectByName("Calf "+n).rotation.x=-1.37,qg.push([n,vo.getObjectByName("Arm "+n),vo.getObjectByName("Forearm "+n)]),qt(n*.551,-.955,-.095,0,()=>{Gt(Wt,0,-.336,0,.136,.64),P(Kt,0,-.101,0,.722,.113,.682),ze(gn,8934962,0,-.015,0,.667,.141,.624),qt(0,.263,.347,0,()=>{ze(gn,Kt,0,0,0,.714,.707,.136);for(let e=-2;e<=2;e++)ze(gn,8671538,0,e*.125,-.087,.63,.12,.139);for(let e of[-1,1]){Me(dt,[e*.308,-.319,.052],[e*.308,.287,.057],.021);for(let i of[-.19,.18])P($t,e*.305,i,.066,.053,.073,.027);P(Kt,e*.305,.31,.013,.084,.167,.131)}P(5854805,0,0,.079,.464,.492,.041),P(3814706,0,0,.106,.412,.445,.014);for(let e=0;e<7;e++)P(Kt,0,.112-e*.034,.116,.337,.017,.014)},.174);for(let e of[-1,1])P(Wt,e*.324,.104,-.019,.039,.263,.102),ze(gn,3747368,e*.324,.242,-.058,.092,.067,.476)})}qn(L0);var Ag=new pn(0,-1,0);function nS(n){if(L0.visible=n,un.gloves.visible=!n,un.yoke.position.x=n?-.551:0,!!n){Qp.rotation.set(-.078+Hi*.026,-lr*.084,ns*.073),eS.rotation.set(Qr*.22,-lr*.299,-ns*.17),un.yoke.updateWorldMatrix(!0,!1),Qp.updateWorldMatrix(!0,!1);for(let[t,e,i]of qg){let r=new pn(t*.213,.059,.054).applyMatrix4(un.handles[t<0?0:1].matrixWorld),s=Qp.worldToLocal(r).sub(e.position),o=s.clone().normalize(),a=Ge(s.length(),.04,.553),c=.282,l=.281,h=(c*c-l*l+a*a)/(2*a),f=new pn(.27*t,-1,.131);f.addScaledVector(o,-o.dot(f)).normalize();let d=f.multiplyScalar(Math.sqrt(en(0,c*c-h*h))).addScaledVector(o,h),u=s.sub(d).normalize();e.quaternion.setFromUnitVectors(Ag,d.normalize()),i.quaternion.setFromUnitVectors(Ag,u.applyQuaternion(e.quaternion.clone().invert()))}}}var qe=xg({gunDeck:ss,rig:un,suit:Ao,group:rn,mesh:Re,box:P,disc:Gt,ring:Ee,line:Me,add:ze,ball:Zl,local:qt,bake:qn,cushion:gn,tex:Xn,tone:Ve}),ke=un.state,Yg=[];un.deck.traverse(n=>{(n.name.startsWith("Control ")||n.name.startsWith("Needle ")||n.name.startsWith("Preset ")||n.name.startsWith("Utility "))&&Yg.push([n,w0.getObjectByName(n.name)])});var ws=!1,Se=!1,ma=-1,Wu=-1,f0=0,ga=0,kl=0,Hi=0,pi=0,Ti=!1,sr=0,Bu=0,ki=0,Vl=0,Xu=0,lr=0,Qr=0,lh=0,ts=!1,Gs=0,Co=rn(Fn,dr,1.177,pr);Co.name="Holotable";var iS=new Zo({color:8972543,transparent:!0,opacity:.78,depthWrite:!1});for(let n=0;n<4;n++){let t=new Oe().setFromPoints(Array.from({length:81},(e,i)=>new pn(.295*_e(i*Ut/40),n*.024,.295*re(i*Ut/40))));Co.add(new hl(t,iS))}var Zg=rn(Co,0,.377,0);Zg.rotation.x=.777;var Ys=rn(Zg);Ys.scale.setScalar(.021);var $l=new Sn({transparent:!0,depthWrite:!1,side:jn,vertexShader:`varying vec3 N;
 void main(){N=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 N;
 void main(){
 vec3 n=normalize(N);
 float facing=abs(n.z);
 float stripe=.77+.23*cos(gl_FragCoord.y*2.32);
 float r=.26+.26*abs(n.y)+.45*(1.-facing);
 gl_FragColor=vec4(vec3(.053,.66,1.)*stripe*r,.54);
 }`});for(let n of fn.children)n.isMesh&&!n.isInstancedMesh&&n.material.map===Xn.armor&&(Re(Ys,n.geometry,$l),Ys.add(new jo(new Cc(n.geometry,25),new Zo({color:12382207,transparent:!0,opacity:.526}))));var rS=Re(Ys,new kn(1.76,1.76,5.8,16),$l,11,0,-9.46);rS.rotation.x=Ut/2;Re(Ys,new kn(1.79,1.01,2.84,16),$l,11,0,-13.53).rotation.x=Ut/2;Re(Ys,new kn(1.55,1.55,7,16),$l,8.21,0,-6.41).rotation.set(Ut/2,-.906,0,"YXZ");Re(Ys,new tr(3.8,24,8,0,Ue,0,.7),$l,-5.28,1.94,-2.25).rotation.x=2.316;for(let n=0;n<6;n++)Re(Ys,new kn(1.32,1.38,.38,20),$l,(n%3-1)*3.33,1.986-.816*(n>2),n<3?5.91:9.12);for(let n=0;n<24;n++)qt(0,0,0,n*Ue/24,()=>P(Lo,0,.095,.346,.006,n%3?.024:.05,.041,0,0,0,!0));qn(Co);var jg=[];for(let n of[3,8,13]){let t=dh[n],e=Ni[n][3]-1.08,i=rn(t,0,1.43,-e+(n===8?1.105:.919));i.name="Coolant rotor",Gt(2304304,0,0,0,.305,.049,Ut/2),Ee(0,0,.052,.296,.026,dt,0),Ee(0,0,.073,.251,.012,oi,0);for(let r=0;r<9;r++)qt(0,0,.079,0,()=>P(r%3?dt:$t,0,.155,0,.063,.178,.036,0,0,.229),0,r*Ue/9);Gt(Kt,0,0,.091,.108,.109,Ut/2),Gt(dt,0,0,.144,.071,.04,Ut/2),qn(i),jg.push([n,i])}var Qn=Sg({hold:Fn,ship:fn,cabinGroups:dh,cabins:Ni,gear:hh,dish:td,group:rn,mesh:Re,disc:Gt,box:P,add:ze,local:qt,bake:qn,line:Me,ring:Ee,ball:Zl,cushion:gn,label:Ei,contact:fa,coords:rr,glowTex:jl,walkable:Dl,navigate:lx,tone:Ve,allowed:xa}),os=Qn.state,Di=pg({hold:Fn,group:rn,mesh:Re,box:P,disc:Gt,ring:Ee,line:Me,add:ze,ball:Zl,local:qt,bake:qn,cushion:gn,label:Ei,flare:rs,contact:fa,machinery:Qn,gunDeck:ss,tone:Ve});function D0(n){ai(),Di.choose(n),Zs.update();for(let[t,e]of[...ct("friends").children].entries())e.setAttribute("aria-pressed",String(n===t));xe(ct("who"),Di.ids[n]+"\u3000"+Di.names[n]+"\u5DF2\u52A0\u5165\u968F\u884C",Di.ids[n]+" \xB7 "+Ar(Di.names[n])+" is following you"),Ne=!0}for(let[n,t]of[...ct("friends").children].entries())t.onclick=()=>D0(n);function Jg(){he==="model"&&(xr("hold"),ai()),!(he!=="hold"||Se)&&(Fe===5?js():(Fe=4,yh()))}ct("companion").onclick=ct("museum").onclick=Jg;ct("glowProps").onclick=()=>{ai(),Di.lights(),xe(ct("glowProps"),Di.on?"\u7184\u706D\u5149\u5251":"\u70B9\u4EAE\u5149\u5251"),Ne=!0};ct("crewDemo").onclick=()=>ha(()=>Fl(1));ct("roam").onclick=()=>{js(),D0(Di.chosen)};var u0=new Map([[3,0],[7,4],[8,3],[10,0],[11,0],[13,4],[14,1]]),cd=new Map;for(let[n,t]of u0){let h=function(){let[f,d,u]=un.controlData[t],g=ke[t];l.position.x=(g-1)*.193,o.fillStyle="#071016",o.fillRect(0,0,666,232),o.fillStyle="#a7b6be",o.font="bold 35px monospace",o.fillText("0"+(t+1)+"   /   "+f,21,43),o.fillStyle="#ffb84e",o.fillText("R",601,43),o.font="bold 60px sans-serif",o.fillStyle="#e4eceb",o.fillText($n(d),22,126,298),o.fillStyle="#83d8f9",o.fillText($n(u[g]),346,126,296);for(let x=0;x<3;x++)o.fillStyle=x===g?"#90e8cf":"#354652",o.fillRect(22+211*x,160,191,52),o.fillStyle=x===g?"#062030":"#adc4d6",o.font="bold 33px sans-serif",o.fillText($n(u[x]),58+211*x,198,134);a.needsUpdate=!0},e=[3,8,13].includes(n),i=[7,14].includes(n),r=rn(dh[n]);r.name="Remote \xB7 "+Ni[n][1],e?(r.position.set(.975,1.562,-9.572),r.rotation.y=-1.293):i?r.position.set(0,1.592,-Ni[n][3]+1.18):r.position.set(n===10?.628:.88,1.668,n===10?-11.543:-11.794),P(Wt,0,0,-.062,.756,.453,.146),P(dt,0,0,.016,.73,.413,.023),P(Kt,0,0,.033,.698,.381,.023);for(let f of[-1,1])for(let d of[-1,1])Gt(Xi,f*.326,d*.163,.052,.013,.014,Ut/2),P(Kt,f*.326,d*.163,.061,.017,.003,.005,0,0,-f*.382);for(let f=0;f<3;f++){let d=(f-1)*.193;P(5526867,d,-.123,.071,.173,.072,.053),P(ni,d,-.115,.099,.141,.048,.018);for(let u=-3;u<=3;u++)P(dt,d+u*.016,-.115,.109,.004,.044,.006)}qn(r);let s=document.createElement("canvas");s.width=666,s.height=232;let o=s.getContext("2d"),a=new ri(s);a.colorSpace=an,a.anisotropy=4;let c=Re(r,new bn(.591,.199),Hl(16777215),0,.064,.053);c.material.map=a;let l=Re(r,new zn(.123,.009,.008),Hl(Ni[n][2]),0,-.076,.088);h(),cd.set(n,{face:c,update:h,id:t})}var Mn=!1,t0=null,e0=0,vn=0,Ir=0,_s=0,Kg,Ou=0,$g=Mg(_a),mr=og(ct,()=>ce&&!sn&&!Mn&&!Se&&!ur&&!vn&&!qe.state.auto,ai),si=sg(fr,_a,Xn,Wl,as,Ve),xo=new pn,Gl=new pn(0,0,-1),Cg=new pn,ir=32,_o=0,da=0,U0=new pn,N0=new Gn;function Pa(){mr.reset(),Po=!1}function Qg(){if(!ce||sn||Se||vn||ur||Mn||qe.state.auto)return;fh(),q0(),Ze.copy(U0),mi.copy(N0);let n=new In().setFromQuaternion(mi,"YXZ");sd=-n.y,ql=n.x,Vl=ns=_o=da=cr=$r=0,fn.position.copy(Ze),fn.quaternion.copy(mi),X0(),nd(),ir=Nr=ki=0,xo.setScalar(0),Gl.copy(Zi),si.reset(Ze,mi);for(let[t,e]of Aa.entries())e.position.copy(A0[t]).applyQuaternion(mi).add(Ze);pd(),as("\u5DF2\u56DE\u5230\u8D77\u70B9\u3000\xB7\u3000\u4E0A\u63A8\u5DE6\u6746\u52A0\u901F","At start \xB7 Push left stick up to fly"),Ne=!0}ct("courseReadout").onclick=Qg;var qu=["\u73AF\u661F\u6E2F","\u7425\u73C0\u661F\u5E26","\u9752\u84DD\u53CC\u661F","\u5317\u5195\u661F\u4E91"],sS=[16777215,16756592,8776447,12689663],Zs=yg({$:ct,state:os,change:ex,command:oS});un.connect(n=>os[Rr[n][0]],n=>{let[t,,e]=Rr[n];ex(t,(os[t]+1)%(t==="lockers"?2:e.length))});function tx(){Ve(286,84,.063,.036,"triangle"),Ve(885,445,.046,.009)}function ex(n,t){ai(),tx(),n==="light"&&Ql(0),n==="holo"&&(ts=!!t,Ve(281,t?827:120,.23)),n==="gear"&&he==="model"&&(t?To(6):bo===6&&To(0)),n==="dish"&&he==="model"&&t&&To(3),n==="alarm"&&t&&Ve(682,335,.21,.029),Qn.change(n,t),Ne=!0}function oS(n){if(ai(),n==="jump"){Yl(!1),F0();return}n==="test"&&Ve(201,594,.17),n==="done"&&Ve(513,1062,.17,.034),n==="read"&&Ve(632,736,.067,.011)}function Yl(n=!Mn){n&&(Se||sn||vn||ct("manual").open||ct("deckMap").open)||(ai(),Mn=n,n&&(he==="hold"&&ei.length&&gr(),document.body.classList.remove("clean"),Zs.active(he),Ir>0&&(ct("shortJump").disabled=!0,aa(ct("shortJump"),"title","\u8DC3\u8FC1\u5F15\u64CE\u51B7\u5374\u4E2D"))),ct("systems").setAttribute("aria-expanded",String(n)),document.body.classList.toggle("systemsOpen",n),ct("engineRoom").hidden=!n,Pa(),we={},wi.clear(),Ta=wa=0,Yi=[0,0],Ai=!1,sr=0,Ve(n?274:440,n?522:198,.092,.031),En.style.cursor="",Ne=!0)}ct("systems").onclick=()=>Yl();ct("systemsBack").onclick=()=>Yl(!1);function nx([n,t]){ai(),tx(),Gs=.6;let e=Qn.cycle(n,t);Zs.update(),as(e),Ne=!0}function ix(n){if(!(Fe||He||Se||he!=="hold"||Mn||ei.length))return Qn.hit(ne,2*n.clientX/hn-1,1-2*n.clientY/nn,ie)}function aS(n){let{motion:t,lamps:e}=Qn.outside(n,Dr,he),i=he==="hold"&&!Se&&!He&&Fe!==4;if(sn||Qn.deck(n,Dr,ie,ne.position,!i,as),Di.update(Dr,n,i,null),i&&!Fe&&!d0&&(ae.position.y=.86+.0051*re(Dr*2.51),Gs===0&&(wn.rotation.y=.092*re(Dr*.828))),t&&he==="model"&&(Br.shadow.needsUpdate=!0),e0+=n,!document.hidden&&e0>=(i?.072:t?.058:.136)&&((he==="model"&&(t||e)||i||Se||Mn)&&(Ne=!0),e0=0),Mn||Zs.testing){let r=Qn.rover.position;Zs.refresh(n,{now:Dr,unit:Di.ids[Di.chosen],location:He?"\u4E3B\u7532\u677F":Ku(r.x,r.z),angle:Qn.angle,open:Qn.bayDoors.filter(s=>s.t>.78).length,pinned:Qn.bayDoors.filter(s=>s.pin).length,doorMotion:Qn.bayDoors.filter(s=>s.t>0&&s.t<1).length,cases:Qn.cases.filter(s=>s.open).length,thrust:ce?je(Nr):0})}if(Li){t0||(t0=vg(Li));let[r,s]=Xs(ie.x,ie.z);t0(os,zl&&!document.hidden&&!sn&&(he!=="model"||Mn),i&&s>8.24&&[3,8,13].includes(r),i&&ie.distanceTo(Qn.rover.position)<3,!!vn)}}function sh(n){ct("radioLog").hidden=!n,xe(ct("radioLog"),n)}function F0(){!ce||sn||vn||Ir>0||Se||Mn||(ai(),Pa(),si.display(!1),Kg=[An,ws],Do(!0,!0),q0(),Aa.forEach(n=>n.visible=!1),Ai=!1,Yi=[0,0],we={},wi.clear(),Hi=Fr=sr=0,vn=.001,document.body.classList.add("inTransit"),sh("\u8DC3\u8FC1\u5F15\u64CE\u5145\u80FD\u3000 /\u3000"+qu[(_s+1)%qu.length]),Ve(42,422,1.364,.128,"triangle"),Ve(78,911,1.759,.044),Ne=!0)}function rx(){vn=0,document.body.classList.remove("inTransit"),$g.cloud.visible=!1,ct("jump").disabled=!1,xe(ct("jumpLabel"),"\u8DC3\u8FC1"),Ou=Ir=0,sh("")}function lS(n){if(!vn){Ou>0&&(Ou-=n)<=0&&sh(""),Ir>0&&(Ir=en(0,Ir-n),ct("jump").disabled=Ir>0,xe(ct("jumpLabel"),Ir>0?"\u51B7\u5374 "+Math.ceil(Ir)+"s":"\u8DC3\u8FC1",Ir>0?"Cool "+Math.ceil(Ir)+"s":"Jump"));return}let t=vn;if(vn+=n,t<1.415&&vn>=1.415&&(sh(""),Ve(255,37,1.67,.178,"triangle"),_s=(_s+1)%qu.length,Wl.position.copy(Zi).addScaledVector(Vs,_s%2?-.329:.372).addScaledVector(mh,.136).normalize().multiplyScalar(486),vM.rotation.y=_s*1.408,Wl.scale.setScalar(1.24+.2*_s),MM.material.uniforms.tint.value.setHex(sS[_s])),t<3.708&&vn>=3.708&&Ve(372,79,.85,.095,"triangle"),vn>=4.56){rx(),Ir=8,ct("jump").disabled=!0,Ou=2.6,Do(...Kg);for(let[e,i]of Aa.entries())i.position.copy(A0[e]).applyQuaternion(mi).add(Ze),i.visible=!0;pi=0,Ti=!1,lr=Qr=Vl=0,Yi=[0,0],Ai=!1,we={},U0.copy(Ze),N0.copy(mi),si.reset(Ze,mi),si.display(!0,_s),xo.copy(Zi).multiplyScalar(Nr),pd(),sh("\u5DF2\u62B5\u8FBE\u3000 /\u3000"+qu[_s]),Ve(460,844,.155,.031)}Ne=!0}ct("jump").onclick=F0;var Yu=new Pi;function sx(n){let t=cd.get(Xs(ie.x,ie.z)[0]);return!t||Fe||Se||Zu()?.[1]!==t.id?!1:(Yu.setFromCamera({x:n.clientX/hn*2-1,y:1-n.clientY/nn*2},ne),Yu.intersectObject(t.face.parent,!0).length>0)}function Zu(){if(he==="hold"&&!Se&&!Fe&&!ei.length&&He)return["\u8C03\u8282\u89C2\u5BDF\u8231\u7167\u660E",0];if(he==="hold"&&!Se&&Fe===1)return[ts?"\u5173\u95ED\u5168\u606F\u56FE":"\u542F\u52A8\u5168\u606F\u56FE",-1];if(!He&&he==="hold"&&!ei.length&&!Fe&&!Se){let[n,t]=Xs(ie.x,ie.z);if(_h())return["\u9A7E\u9A76\u53F0",-2];if(Math.hypot(ie.x-dr,ie.z-pr)<3.27)return[ts?"\u5173\u95ED\u5168\u606F\u56FE":"\u542F\u52A8\u5168\u606F\u56FE",-1];if(t>8.78&&n===0)return[Qn.lift.high?"\u964D\u4E0B\u8D27\u68AF":"\u5347\u8D77\u8D27\u68AF",-3,"lift",n];if(t>8.78&&n===5)return["\u5207\u6362\u5761\u9053\u5F15\u5BFC\u706F",-3,"ramp",n];if(t>8.78&&[1,6,15].includes(n))return[Qn.cases.find(e=>e.i===n).open?"\u5408\u4E0A\u8D27\u7BB1":"\u6253\u5F00\u8D27\u7BB1",-3,"case",n];if(t>8.78&&[4,9,12].includes(n))return["\u6C14\u5BC6\u81EA\u68C0",-3,"seal",n];if(t>6.482&&t<8.76&&je(Xs(ie.x,ie.z)[2])<1.11)return[Qn.bayDoors[n].pin?"\u6062\u590D\u611F\u5E94":"\u4FDD\u6301\u8231\u95E8\u5F00\u542F",-3,"door",n];if(t>=8.87&&u0.has(n)){let e=u0.get(n);return[un.controlData[e][1],e]}}return null}function as(n,t){lh=2.1,xe(ct("feedback"),n,t),ct("feedback").hidden=!1}function B0(){let n=Zu();if(!n)return;ai(),Gs=.6;let t=n[1];if(t===-3){nx(n.slice(2));return}if(t===-2){Gs=0,Ro(!0);return}t===-1?(ts=!ts,os.holo=Number(ts),Zs.update(),Co.rotation.y=0,Ve(310,ts?780:120,.22),as(ts?"\u5168\u606F\u8239\u4F53\u5DF2\u542F\u52A8":"\u5168\u606F\u8239\u4F53\u5DF2\u5173\u95ED")):Ql(t),Ne=!0}function O0(n){xe(ct("panelReadout"),un.legend(n))}function Ql(n){ai(),Wu=n;let t=ke[3],e=ke[5],i=un.cycle(n);(ke[3]!==t||n===3||[16,18,19,20].includes(n))&&(ir=[17,32,56][ke[3]]),Wu=n,z0.forEach(r=>r()),f0=n===37?1.58:.28,Ve(427,126,.042,.048,"triangle"),Ve(667+n*46,698+n*49,.095,.019),os.light=ke[0],Zs.update(),ke[5]!==e&&(sr=0);for(let r of cd.values())r.update();Se?O0(n):as(i),Ne=!0}function Ro(n){n&&(sn||!(ce||he==="hold"&&_h()))||(Se=n,n&&(gr(),js(),ce&&!An&&Do(!0,!1),document.body.classList.remove("clean"),xe(ct("panelTitle"),ce?"\u9A7E\u9A76\u53F0\u3000/\u3000\u98DE\u884C\u5DF2\u6682\u505C":"\u9A7E\u9A76\u53F0\u3000/\u3000\u505C\u9760"),xe(ct("closePanel"),ce?"\u7EE7\u7EED\u98DE\u884C\u3000B":"\u79BB\u5F00\u63A7\u5236\u53F0\u3000B"),ct("launch").hidden=ce,O0(-1)),ma=-1,Wu=-1,En.style.cursor="",Pa(),wi.clear(),we={},Ai=!1,Yi=[0,0],sr=0,ct("feedback").hidden=!0,lh=0,document.body.classList.toggle("console",n),ct("controls").hidden=!n,ph.clearRect(0,0,hn,nn),Ne=!0,Ve(n?220:470,n?470:220,.104,.028))}function ox(n){return Wi()||Mn||vn||!Se&&(!ce||!An||ws||sn)?-1:un.pick(Lr,n.clientX/hn*2-1,1-n.clientY/nn*2)}function Rg(n){un.animate(n,lr,Qr,ce?ns:0,Hi,os.alarm?.39+.36*re(Dr*4):Fr,Se,we.Space||Ai||mr.state.fire,pi,Ti,Wi(),ce?mr.state:null);for(let[e,i]of PM)e.intensity=i*[.28,1,1.62][ke[0]];if(he==="hold"){for(let[e,i]of cS)e.intensity=i*[.34,1,1.53][ke[0]];for(let[e,i]of jg)i.rotation.z=Qn.spin*(e===8?1+ke[3]*.62:e===13?.7+.54*ke[4]:.595);Co.visible=ts&&(Fe===1||!He)&&Math.hypot(ne.position.x-dr,ne.position.z-pr)<8,Co.rotation.y=Math.atan2(ne.position.x-dr,ne.position.z-pr),Ys.rotation.y=Dr*.463,rd.intensity=ts?2.46:.64}let t=ce?Kr.map(e=>{let i=e.o.position.clone().sub(Ze);return[i.dot(Vs),i.dot(Zi)]}):[];if(un.screens({contacts:t,clock:ce?Bl:Dr,speed:ce?Nr:0,hp:ce?di:100,boost:ce?go:1,heat:ce?pi:0,roll:ce?ns:0,locked:Ti,wave:ce?qs:0,kills:ce?Eo:0,offline:!ce}),!ce)for(let[e,i]of Yg)i.rotation.copy(e.rotation),i.position.copy(e.position)}var cS=Fn.children.filter(n=>n.isLight&&!Nl.includes(n)&&n!==rd).map(n=>[n,n.intensity]),Dr=0,n0=0,th=0;ct("focus").onclick=()=>Ro(!0);ct("device").onclick=B0;ct("closePanel").onclick=()=>Ro(!1);ct("launch").onclick=()=>{Ro(!1),An=!0,xr("fly")};var zs;function hS(){if(!Li||!zs&&!ce)return;if(!zs){let e=Li.createGain();e.gain.value=0,e.connect(Li.destination);let i=[1,1.021,2.994].map(()=>{let r=Li.createOscillator();return r.type="triangle",r.connect(e),r.start(),r});zs={gain:e,oscs:i}}let n=Li.currentTime,t=zl&&ce&&!sn&&!Se&&!Mn;t===zs.active&&(!t||je(Nr-zs.speed)<.05)||(zs.active=t,zs.speed=Nr,zs.gain.gain.setTargetAtTime(t?.027:0,n,.08),zs.oscs.forEach((e,i)=>e.frequency.setTargetAtTime((42+Nr*.35)*[1,1.021,2.994][i],n,.104)))}var z0=un.controlData.map(([n,t,e],i)=>{let r=document.createElement("button");return ct("switchList").append(r),r.onclick=()=>Ql(i),()=>{r.innerHTML=$n(t)+"<small>"+$n(e[ke[i]])+"</small>"}});z0.forEach(n=>n());var ax=Re(Fi,new bn(1.31,1.24),new Le({map:jl,color:0,transparent:!0,depthWrite:!1}));ax.rotation.x=-Ut/2;ax.position.y=.026;var gi=0,So=.2,ei=[],d0=!1,ys=0,Pg=0,ba=!1,ju=2.97,Ta=0,wa=0;fa(Fi,0,0,1.355,1.769,.017);var ie=Fi.position,He=0,hd=null,fd=null,Ju=null,i0=[0,.39],fS=[-.32,1.48],uS=[va,Ma-17.31];function k0(n,t){return t<-10.03&&je(n-va)<2.11}function xa(n,t,e=!1,i=0){let r=(e?.046:.221)+i;if(He)return Math.hypot(n,t)<1.41-r&&(t>-.773+r||je(n)>.783+r);let[s,o,a]=Xs(n,t),c=je(a);if(k0(n,t)){let l=je(n-va),h=t-Ma;if(h<-18.97+r||l>1.895-r)return!1;if(h>-14.4)return l<1.19-r;for(let[f,d]of[[1.219,-15.68],[.959,-17.93]])if(je(l-f)<.486+r&&je(h-d)<.553+r)return!1;return!0}return o<yo-.43?Math.hypot(n,t)<1.149+r&&!(je(n)<.47-r&&t>-.08)||Math.hypot(n-dr,t-pr)<.664+r||n<dr+.27+r&&je(t-pr)<1.92+r?!1:o<4.08-r?!0:ku.includes(s)&&c<.953-r:o<yo+.31?ku.includes(s)&&c<.897-r:o<Ur-.339?o>=yo+.323+r*.54&&o<Ur-.296-r*.56||c<.826-r:o<Ur+.49?c<.869-r:s===2?c<1.336-r&&n<10.73-r&&t>-10.18:o>Ni[s][3]-.252-r||c>o*bi-.182-r?!1:[1,6,15].includes(s)?c<.742-r+en(0,o-9.62)*.111&&o<Ni[s][3]-1.376-r:[3,8,13].includes(s)?c<.927-r&&o<Ni[s][3]-1.13-(s===8?.91:.712)-r:s===10?a>-.699+r&&a<.75-r&&o<11.672-r:s===11?c<.962-r&&o<11.112-r:s===7||s===14?c<.914-r&&o<10.648-r:s===0?c<1.38-r&&o<11.627-r&&(a>-.841+r||je(o-10.472)>.532+r):c<(s===9?.851:1.065)-r&&o<Ni[s][3]-.632-r}function Ku(n,t){if(He)return He===1?"\u4E0A\u5C42\u89C2\u5BDF\u4F4D":"\u4E0B\u5C42\u89C2\u5BDF\u4F4D";if(k0(n,t))return"\u9A7E\u9A76\u8231";if(Math.hypot(n,t)<1.29)return"\u4E2D\u592E\u7AD6\u4E95";let[e,i]=Xs(n,t);return i<yo?"\u4E3B\u4F11\u606F\u8231":i<Ur?"\u73AF\u5F62\u8D70\u5ECA":e===2?"\u9A7E\u9A76\u8231\u901A\u9053":Ni[e][0]}function _h(){return He===0&&k0(ie.x,ie.z)&&ie.z<Ma-15.91}var ud=Ni.map((n,t)=>[n[0],t===2?uS:rr(t,t===8?9.55:t===0?10.68:10.03),t===2?0:t*Ui]);ud.push(["\u4E3B\u4F11\u606F\u8231",fS,-1.073],["\u4E2D\u592E\u7AD6\u4E95",i0,0],["\u4E0A\u5C42\u89C2\u5BDF\u4F4D",i0,0],["\u4E0B\u5C42\u89C2\u5BDF\u4F4D",i0,0],["\u73AF\u5ECA\u5DE1\u6E38",rr(0,ih),Ut/2]);function gr(){ei=[],hd=null,fd=null,Ju=null,Ne=!0}function V0(n){He=n,He&&ss.update({dt:.2,time:0,pan:0,tilt:0,heat:0,hits:0,kick:0,burst:ke[5],assist:ke[6],power:ke[0],bank:He}),ie.set(0,.152+He*4.52,.39),gi=0,So=.154,Fi.rotation.y=0,He?ba=!0:ba=!1,ct("deckFlash").animate([{opacity:.92},{opacity:0}],{duration:510}),Ve(90,442,.39),Ne=!0}function Dl(n,t,e=.044){let i=Math.ceil(Math.hypot(n[0]-t[0],n[1]-t[1])/.021);for(let r=1;r<=i;r++)if(!xa(n[0]+(t[0]-n[0])*r/i,n[1]+(t[1]-n[1])*r/i,!1,e))return!1;return!0}var ui=207,$u=.16,dS=(n,t)=>Math.round(n/$u+98)+ui*Math.round(t/$u+109),Il=n=>[(n%ui-98)*$u,(Math.floor(n/ui)-109)*$u],Ll;function lx(n,t){if(Dl(n,t))return[t];Ll||(Ll=Uint8Array.from({length:ui*ui},(h,f)=>xa(...Il(f),!1,.072)?1:0));function e(h){let f=dS(...h),d=null,u=1e3;for(let g=-3;g<=3;g++)for(let x=-3;x<=3;x++){let m=f+g+x*ui;if(!Ll[m])continue;let p=Il(m),y=Math.hypot(p[0]-h[0],p[1]-h[1]);y<u&&Dl(h,p,0)&&(u=y,d=m)}return d}let i=e(n),r=e(t);if(i==null||r==null)return[];let s=new Int32Array(ui*ui).fill(-1),o=[i];s[i]=i;for(let h=0;h<o.length&&s[r]<0;h++){let f=o[h];for(let d of[-1,1,ui,-ui,ui-1,ui+1,1-ui,-1-ui]){let u=f+d;if(!(!Ll[u]||s[u]>=0)){if(je(d)!==1&&je(d)!==ui){let g=d===ui-1||d===-ui-1?-1:1;if(!Ll[f+g]||!Ll[u-g])continue}Dl(Il(f),Il(u))&&(s[u]=f,o.push(u))}}}if(s[r]<0)return[];let a=[t];for(let h=r;h!==i;h=s[h])a.push(Il(h));a.push(Il(i));let c=[],l=n;for(;a.length;){let h=a.findIndex(f=>Dl(l,f));if(h<0&&(h=a.findIndex(f=>Dl(l,f,0))),h<0)return[];l=a[h],c.push(l),a.length=h}return c}function dd(n){js(),gr(),He&&V0(0);let[t,e,i]=ud[n],r=lx([ie.x,ie.z],e);if(!r.length){xe(ct("place"),"\u8BF7\u79FB\u52A8\u4E00\u6B65\u540E\u91CD\u8BD5");return}if(n===20)for(let s=1;s<=64;s++)r.push(rr(s/4,ih));(n===18||n===19)&&(fd=()=>ha(()=>Fl(n===18?1:-1))),hd=n,Ju=i,ei=r,So=.166,Ne=!0}function pS(){Ju!==null&&(gi=Ju,Fi.rotation.y=-gi);let n=fd;gr(),n&&n()}function G0(n=!1){if(ai(),ei.length){gr();return}if(He){V0(0);return}if(!n&&_h()){An=!0,xr("fly");return}dd(n?16:2)}function H0(){if(he!=="hold")return;js(),gr();let n=ct("deckChart"),t=n.getContext("2d"),e=(l,h)=>[360+l*21,421+h*21];t.clearRect(0,0,720,720),t.strokeStyle="#57779740",t.lineWidth=1;for(let l=-16;l<=16;l++)t.beginPath(),t.moveTo(360+21*l,0),t.lineTo(360+21*l,720),t.stroke(),t.beginPath(),t.moveTo(0,421+21*l),t.lineTo(720,421+21*l),t.stroke();let i=(l,h,f)=>{t.beginPath(),l.forEach((d,u)=>u?t.lineTo(...e(...d)):t.moveTo(...e(...d))),t.closePath(),t.fillStyle=h,t.fill(),t.strokeStyle=f,t.lineWidth=2,t.stroke()},r=(l,h,f,d,u)=>{t.beginPath(),t.arc(...e(l,h),f*21,0,Ue),t.fillStyle=d,t.fill(),t.strokeStyle=u,t.stroke()},s=Ku(ie.x,ie.z);r(0,0,8.31,"#203a48","#79bbd8"),r(0,0,5.62,"#112536","#6796a9"),n.points=[];for(let[l,[h,f,d,u]]of Ni.entries()){let g="#"+d.toString(16).padStart(6,"0");i([rr(l,8.2,-1.57),rr(l,8.2,1.57),rr(l,u,u*bi-.05),rr(l,u,.05-u*bi)],s===h?"#886335":g+"23",g),l===2&&i([[7.27,-10.2],[7.27,-15.7],[8.49,-17.87],[10.58,-17.87],[11.62,-15.7],[11.62,-10.2]],"#274456",g);let x=l===2?[9.45,-14.6]:rr(l,10.29),m=e(...x);n.points.push(m),t.fillStyle=g,t.font="bold 25px monospace",t.textAlign="center",t.fillText(String(l+1).padStart(2,"0"),m[0],m[1]+9)}for(let l of ku)t.lineWidth=16,t.strokeStyle="#284456",t.beginPath(),t.moveTo(...e(...rr(l,4.5))),t.lineTo(...e(...rr(l,6.56))),t.stroke();t.lineWidth=2,r(0,0,1.17,"#283443","#96ccdf"),t.font="23px sans-serif",t.fillStyle="#dfecff",t.fillText($n("\u4E3B\u4F11\u606F\u8231"),360,493),t.fillStyle="#8ad7eb",t.font="18px monospace",t.fillText($n("\u25B2   BOW   /   \u8230\u9996"),360,37);let o=Qn.rover.position;r(o.x,o.z,.329,"#70fdcd","#d3fff7");let[a,c]=e(ie.x,ie.z);t.save(),t.translate(a,c),t.rotate(gi),t.fillStyle="#ffca65",t.shadowBlur=13,t.shadowColor="#ffaa33",t.beginPath(),t.moveTo(0,-19),t.lineTo(12,12),t.lineTo(0,7),t.lineTo(-12,12),t.fill(),t.restore(),xe(ct("here"),s+"\u3000\xB7\u3000\u7EFF\u70B9\u4E3A\u968F\u884C\u4F19\u4F34",Ar(s)+" \xB7 Green dot = companion"),ct("places").replaceChildren(),ud.forEach(([l],h)=>{let f=document.createElement("button");f.innerHTML="<small>"+(h<16?String(h+1).padStart(2,"0"):["H","\u2195","\u2191","\u2193","\u27F3"][h-16])+"</small>"+$n(l),l===s&&(f.className="here"),f.onclick=()=>{ai(),ct("deckMap").close(),dd(h)},ct("places").append(f)}),ct("deckMap").open||ct("deckMap").showModal()}ct("deckOpen").onclick=H0;ct("deckClose").onclick=()=>ct("deckMap").close();ct("deckChart").onclick=n=>{let t=n.target.getBoundingClientRect(),e=(n.clientX-t.left)*720/t.width,i=(n.clientY-t.top)*720/t.height,r=n.target.points.findIndex(([s,o])=>Math.hypot(s-e,o-i)<44);r<0&&Math.hypot(e-360,i-421)<109&&(r=16),r>=0&&(ct("deckMap").close(),dd(r))};function mS(){He=0,gr(),ae.position.y=.86,ie.set(-.32,.128,1.48),gi=-1.073,So=.216,ei=[],ys=0,ba=!1,ju=3.14,Fi.rotation.y=-gi,W0(0),Ta=wa=0}function W0(n){let t=re(Ut*Gs/.6);for(let{leg:e,shin:i,arm:r,hand:s,s:o}of gh){let a=re(ys)*o*n,c=en(0,_e(ys)*o)*n;e.rotation.x=a*.487+c*.31,i.rotation.x=-.755*c;let l=o>0?t:0;r.rotation.x=-.41*a+l*1.15,r.rotation.z=o*(.109+.046*c+l*.11),s.rotation.x=.225+.137*c+.396*l}Ao.position.y=-.056*re(ys)**2*n,Ao.position.x=.025*_e(ys)*n,ae.rotation.x=-.068*n-.054*t,ae.rotation.y=re(ys)*.098*n+.13*t,ae.rotation.z=_e(ys)*.035*n,wn.rotation.y=Ge(p0(-gi-Fi.rotation.y),-.432,.432)*.63-.12*t,wn.rotation.x=.038*n-.164*t}var p0=n=>Math.atan2(re(n),_e(n));function gS(n){let t=(we.KeyW||we.ArrowUp||0)-(we.KeyS||we.ArrowDown||0)+wa,e=(we.KeyD||0)-(we.KeyA||0)+Ta,i=(we.ArrowRight||we.KeyE||0)-(we.ArrowLeft||we.KeyQ||0);(t||e||i)&&gr(),gi+=i*n*1.89;let r=gi+Math.atan2(e,t),s=ti(1,Math.hypot(t,e))*n*(we.ShiftLeft?3.8:2.31);if(ei.length){let[c,l]=ei[0],h=Math.hypot(c-ie.x,l-ie.z);r=Math.atan2(c-ie.x,ie.z-l),s=ti(n*2.41,h),gi+=p0(r-gi)*ti(1,n*5.5),Ne=!0,h<=s+1e-5&&ei.shift()}let o=ie.clone();if(s){let c=Math.ceil(s/.016);for(let l=0;l<c;l++){let h=ie.x+re(r)*s/c,f=ie.z-_e(r)*s/c;if(xa(h,f)){ie.x=h,ie.z=f;continue}xa(h,ie.z)&&(ie.x=h),xa(ie.x,f)&&(ie.z=f)}Fi.rotation.y+=p0(-r-Fi.rotation.y)*ti(1,n*15)}let a=ie.distanceTo(o);ei.length&&a<1e-5&&s>.01&&gr(),(d0||a||s)&&(ys+=a*4.57,W0(ti(1,a/en(1e-4,n*1.68))),Ne=!0,Math.floor(ys/Ut)!==Pg&&(Pg=Math.floor(ys/Ut),Ve(129,50,.097,.028,"triangle"))),d0=a>1e-4,!ei.length&&hd!==null&&pS()}function xS(){if(Fe){let o=Zu();ct("device").hidden=!o,o&&xe(ct("device"),o[0]+"\u3000R"),CS();return}let n=0,t=-re(gi),e=_e(gi);for(let o=.05;o<=ju;o+=.05){let a=ie.x+t*o,c=ie.z+e*o;if(!xa(a,c,!0))break;n=o}Fi.visible=!ba&&n>1.44,Fi.visible?(ne.position.set(ie.x+t*n,He*4.52+ti(2.37,1.368+n*Math.tan(So)),ie.z+e*n),ne.rotation.set(-So,-gi,0,"YXZ")):(ne.position.set(ie.x,1.739+He*4.52,ie.z),ne.rotation.set(.18-So,-gi,0,"YXZ"));let i=Zu();ct("device").hidden=!i,i&&xe(ct("device"),i[0]+"\u3000R");let r=Ku(ie.x,ie.z);xe(ct("place"),r);let s=He?(He>0?"UPPER":"LOWER")+"\u3000/\u3000OBS":r==="\u73AF\u5F62\u8D70\u5ECA"?"RING\u3000/\u3000"+String(Xs(ie.x,ie.z)[0]+1).padStart(2,"0"):"DECK\u3000/\u300001";if(ei.length){let o=ie.x,a=ie.z,c=0;for(let[l,h]of ei)c+=Math.hypot(o-l,a-h),o=l,a=h;s="\u25B8 "+$n(ud[hd][0])+"\u3000"+Math.ceil(c)+" m"}ct("routeInfo").textContent=s,ct("sitGun").hidden=!He||!!ei.length,xe(ct("go"),ei.length?"\u505C\u6B62\u884C\u8D70":He?"\u8FD4\u56DE\u4E3B\u7532\u677F":_h()?"\u5165\u5EA7\u9A7E\u9A76  F":"\u524D\u5F80\u9A7E\u9A76\u8231"),ct("back").hidden=He!==0||Ku(ie.x,ie.z)==="\u4E3B\u4F11\u606F\u8231"||ei.length>0,xe(ct("pov"),ba?"\u7B2C\u4E09\u4EBA\u79F0":"\u7B2C\u4E00\u4EBA\u79F0")}var _S=Dn.extensions.has("EXT_color_buffer_float")&&Dn.extensions.has("OES_texture_float_linear"),Qu=new br(1,1,{type:_S?uo:nr,depthTexture:new Jo(1,1),samples:4}),yS=new Qo(-1,1,1,-1,0,1),vS=new bn(2,2);function MS(n,t){return new yn(vS,new Sn({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:n}))}var $c=MS(`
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
}`,{frame:{value:Qu.texture},zbuf:{value:Qu.depthTexture},px:{value:new Ft},isRoom:{value:0},isModel:{value:0},viewScale:{value:120}});function SS(){let n=En.width,t=En.height;$c.material.uniforms.px.value.set(1/n,1/t),$c.material.uniforms.isModel.value=he==="model"?1:0,$c.material.uniforms.viewScale.value=t*(he==="model"?1.58:he==="hold"?.065:.58),$c.material.uniforms.isRoom.value=he==="hold"?1:0,Dn.setRenderTarget(null),Dn.render($c,yS)}function bS(n){!n.isMeshStandardMaterial||n.userData.weathered||(n.userData.weathered=!0,n.onBeforeCompile=t=>{t.uniforms.patina={value:Xn.patina},t.vertexShader=`varying vec3 localPoint;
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
  `)},n.customProgramCacheKey=()=>"hull-patina-01")}for(let n of[fn,Fn,ss.scene])n.traverse(t=>{t.isMesh&&[Xn.armor,Xn.metal,Xn.alloy,Xn.grating].includes(t.material.map)&&bS(t.material)});var bo=0,pa=0,Mo=0,TS=new me(526344),cx=fr.children.filter(n=>n.isLight),wS=cx.map(n=>[n.color.clone(),n.intensity,n.position.clone()]),ES=[[16775921,1.06,0,1,0],[16776693,3.91,-16,37,-20],[14738431,1.48,21,11,7],[16770503,.86,9,-4,14]];function AS(n){fr.background=n?TS:null,cx.forEach((t,e)=>{if(n){let[i,r,s,o,a]=ES[e];t.color.setHex(i),t.intensity=r,t.position.set(s,o,a)}else{let[i,r,s]=wS[e];t.color.copy(i),t.intensity=r,t.position.copy(s)}});for(let t of fn.children)t.isSprite&&(t.visible=!n)}var ch=[["\u6574\u8239",-.56,-.55,-3.392,75.9,.959,.609],["\u524D\u90E8\u8D27\u53C9",3.6,1,-14.8,29,2.46,.71],["\u9A7E\u9A76\u8231\u5916\u58F3",10.88,.15,-11.1,24,2.41,.31],["\u88C5\u7532\u4E0E\u96F7\u8FBE",-6.45,3.31,-4.8,24,2.97,.64],["\u6563\u70ED\u9635\u5217",0,1.52,7.52,32,.32,.89],["\u79BB\u5B50\u5F15\u64CE",0,0,7.2,56,-.41,.23],["\u8D77\u843D\u67B6",0,-.97,-2.74,78,2.55,-.548]];function To(n){document.body.classList.toggle("detail",n>0),bo=n,qi=1,pa=Mo=0,n===6&&(os.gear=1,Zs.update()),Br.shadow.needsUpdate=!ce;let t=ch[n];or=t[5],Vi=t[6],xe(ct("lensName"),t[0]),ct("lens").hidden=he==="fly",Ne=!0}var Fe=0;function yh(){Fe=(Fe+1)%6,Ne=!0,gr(),qi=1,xe(ct("closeName"),["\u89D2\u8272\u8DDF\u968F","\u5168\u606F\u68CB\u684C","\u73AF\u5F62\u8D70\u5ECA","\u9A7E\u9A76\u8231","\u98DE\u884C\u5458","\u4F19\u4F34\u4E0E\u85CF\u54C1"][Fe]),or=0,Vi=0,document.body.classList.toggle("macro",!!Fe),document.body.classList.toggle("projector",Fe===1),document.body.classList.toggle("collection",Fe===5),xe(ct("companion"),Fe===5?"\u8FD4\u56DE\u6B65\u884C\u3000L":"\u4F19\u4F34\u4E0E\u85CF\u54C1\u3000L"),xe(ct("pilot"),Fe===4?"\u8FD4\u56DE\u89D2\u8272\u3000V":"\u67E5\u770B\u98DE\u884C\u5458\u3000V")}function js(){Fe&&(Fe=5,yh())}function CS(){if(Fi.visible=!1,Fe===5){Di.aim(ne,hn/nn,or,Vi,qi);return}if(Fe===4){let o=3.62*en(1,.62*nn/hn)*qi,a=or+.514,c=Ge(Vi+.065,-1.49,1.49),l=.876+en(0,1-qi)*.868;ne.fov=36,ne.position.set(re(a)*_e(c)*o,l+re(c)*o,-_e(a)*_e(c)*o),ne.lookAt(0,l,0),ne.updateProjectionMatrix();return}let[n,t,e,i,r,s]=[[0,0,0,0,0,0],[-.35,1.69,1.356,dr,1.234,pr],[.05,1.61,-6.84,3.8,1.57,-6.14],[va,1.778,-16.67+Ma,va,1.65,-20.8+Ma]][Fe];ne.position.set(n,t,e),ne.lookAt(i,r,s),ne.rotation.reorder("YXZ"),ne.rotation.y+=or,ne.rotation.x=Ge(ne.rotation.x-Vi,-1.54,1.54),ne.fov=Ge((hn<nn?72:52)*qi,21,95),ne.updateProjectionMatrix()}ct("pilot").onclick=()=>{Fe===4?js():(Fe=3,yh())};ct("lens").onclick=()=>he==="hold"?yh():To((bo+1)%ch.length);ct("clean").onclick=()=>document.body.classList.toggle("clean");ct("showUI").onclick=()=>document.body.classList.remove("clean");function hx(){hn=innerWidth,nn=innerHeight,Dn.setPixelRatio(ti(devicePixelRatio,2)),Dn.setSize(hn,nn,!1),Qu.setSize(En.width,En.height),c0.width=hn,c0.height=nn;for(let n of[ne,Lr,Qc])n.aspect=hn/nn,n.updateProjectionMatrix();Ne=!0}function X0(){mi.setFromEuler(new In(ql,-sd,0,"YXZ")),Zi.set(0,0,-1).applyQuaternion(mi),Vs.set(1,0,0).applyQuaternion(mi),mh.set(0,1,0).applyQuaternion(mi)}function pd(){for(let n=0;n<ti(qs+3,9);n++){let t=C0.clone();fr.add(t),t.position.copy(Ze).addScaledVector(Zi,180+fe()*170).addScaledVector(Vs,n?re(n*2.4)*(62+fe()*102):0).addScaledVector(mh,n?_e(n*2.4)*82:0),Kr.push({o:t,life:2,wait:3+fe()*6,phase:n})}}function q0(){for(let n of[Kr,R0,Ol]){for(let t of n)t.o.removeFromParent(),t.shock&&(t.o.geometry.dispose(),t.o.material.dispose());n.length=0}}function xr(n){Pa(),si.display(n==="fly",_s),qe.stop(),ct("motion").hidden=!0,document.body.classList.remove("boarding"),cn=vs=ks=!1,cr=$r=Jl=0,document.body.classList.remove("gunnery"),xe(ct("gun"),"\u5C04\u51FB\u53F0 T"),ct("sitGun").hidden=!0,un.yoke.parent!==Ss&&Ss.add(un.yoke),Mn&&Yl(!1),rx(),n==="fly"&&(os.gear=0,hh.visible=!1,Zs.update()),Se&&Ro(!1),ct("feedback").hidden=!0,lh=0,ma=-1,En.style.cursor="",Gs=Fr=Hi=pi=Bu=ga=kl=Xu=sr=lr=Qr=Vl=0,Ti=!1,he=n,AS(n==="model"),document.body.dataset.mode=n,Ne=!0,ce=n==="fly",sn=!1,He=0,gr(),ct("overlay").hidden=!0,ph.clearRect(0,0,hn,nn),q0(),fn.position.set(0,0,0),fn.rotation.set(0,0,0),Ze.set(0,0,0),or=2.55,Vi=.55,qi=1,Yi=[0,0],Ai=!1,we={},js(),To(0),document.body.classList.remove("clean"),n==="hold"&&mS();for(let[t,e]of Aa.entries())e.position.copy(A0[t]),e.visible=ce;ce&&(sd=ql=ns=Bl=Eo=ua=Fr=0,Nr=23,di=100,qs=1,go=1,X0(),ir=ki=[17,32,56][ke[3]],_o=da=0,xo.copy(Zi).multiplyScalar(Nr),Gl.copy(Zi),U0.copy(Ze),N0.copy(mi),si.reset(Ze,mi),pd(),Ve(65,310,.94),Do(An,!1),ct("pause").dataset.hold="false")}function Hs(n=!1){Se&&Ro(!1),document.body.classList.remove("clean"),ce&&(sn=!sn,ct("overlay").hidden=!sn,xe(ct("result"),n?"\u62A4\u76FE\u8017\u5C3D":"\u98DE\u884C\u6682\u505C"),xe(ct("report"),"\u7B2C "+qs+" \u6CE2\u3000 /\u3000 \u51FB\u7834 "+Eo+" \u67B6","Wave "+qs+"  /  Hits "+Eo),xe(ct("resume"),n?"\u91CD\u65B0\u51FA\u53D1":"\u7EE7\u7EED\u98DE\u884C"),ct("pause").dataset.hold=String(sn),Pa(),Ai=Po=!1,Yi=[0,0],wi.clear(),we={},Ne=!0)}var fx=n=>new Le({color:n,transparent:!0,opacity:.61,depthWrite:!1,blending:vi}),RS=fx(16337952),PS=fx(2538239),IS=new kn(.095,.014,12.65,20,1,!0);function Ig(n,t,e){let i=Re(fr,YM,e?jM:ZM);i.position.copy(n),i.quaternion.setFromUnitVectors(Ug,t);for(let r of[-1,1])rs(i,0,r*2.86,0,e?16732973:1499135,4.19,.66);Re(i,IS,e?RS:PS,0,-3.61,0),R0.push({o:i,bad:e,v:t.clone().multiplyScalar(e?96:390+Nr),life:e?6:1.9})}function r0(n,t){let e=Re(fr,new so(.77,1,56),new Le({color:t>8?16756071:10156799,transparent:!0,opacity:.76,side:jn,depthWrite:!1,blending:vi}));e.position.copy(n),e.quaternion.copy(fn.quaternion),Ol.push({o:e,v:new pn,life:.336,shock:t>8?54:21});for(let r=0;r<t;r++){let s=Re(fr,JM,KM);s.position.copy(n),s.scale.setScalar(.3+fe()*1.19),Ol.push({o:s,v:new pn(fe()-.5,fe()-.5,fe()-.5).multiplyScalar(49),life:.17+fe()*.57})}let i=rs(fr,...n.toArray(),16742938,t*1.66);Ol.push({o:i,v:new pn,life:.32})}function Lg(n){Fr>.14||(Xu=0,di=en(0,di-n),Fr=.45,Ve(141,25,.39,.13,"triangle"),di||Hs(!0))}function LS(n){Bl+=n;let t=qe.state.auto?mr.state:mr.sample(),e=ke[2]?1.36:1,i=1-Math.exp(-n*(ke[2]?8.1:5.92)),r=(we.ArrowRight||0)-(we.ArrowLeft||0),s=(we.ArrowUp||0)-(we.ArrowDown||0),o=(we.KeyD||0)-(we.KeyA||0),a=(we.KeyW||0)-(we.KeyS||0),c=Ge(t.yaw+(cn?0:o+r+Yi[0]),-1,1),l=Ge(t.pitch+(cn?0:s+Yi[1]),-1,1);if(_o+=(c-_o)*i,da+=(l-da)*i,sd+=_o*1.218*n*e,ql=Ge(ql+da*1.088*n*e,-1.51,1.51),cn){let A=Ge(o+r+Yi[0]+t.x,-1,1),E=Ge(a+s+Yi[1]+t.y,-1,1);if(lr+=(A-lr)*i,Qr+=(E-Qr)*i,(A||E)&&(ks=!1),ks){let w=Math.exp(-n*6.4);cr*=w,$r*=w,je(cr)+je($r)<.005&&(ks=!1,cr=$r=lr=Qr=0)}else{let w=(vs?.61:1.41)*e;cr+=lr*1.218*n*w,$r=Ge($r+Qr*1.088*n*w,-1.47,1.47)}}else lr=_o,Qr=da;let h=(we.KeyQ||0)-(we.KeyE||0);Vl+=(h*.837-Vl)*(1-Math.exp(-n*4.6)),ns+=(Vl-_o*.536-ns)*(1-Math.exp(-n*6.2));let f=Ge(t.thrust+(cn?0:a),-1,1),d=we.KeyX||we.brake||t.brake,u=!d&&(we.ShiftLeft||we.ShiftRight||we.boost||t.boost),g=u&&go>.01;go=Ge(go+n*(g?-.37:u?0:[.176,.085,.341][ke[4]]),0,1),ir=d?0:Ge(ir+f*n*(f*ir<0?109:72),-42,91),!f&&je(ir)<1.5&&(ir=0),Xu+=n,Xu>3.2&&di>0&&(di=ti(100,di+n*[1.03,4.42,.29][ke[4]])),ki=d?0:g?ir<0?-60:126:ir,X0(),Cg.copy(Zi).multiplyScalar(ki),xo.lerp(Cg,1-Math.exp(-n*(d?8.4:2.65))),!ki&&xo.lengthSq()<.09&&xo.setScalar(0);let x=si.stage;if(si.move(Ze,xo,n)&&(ir=ki=0),x!==si.stage&&(go=ti(1,go+.22),si.stage===0&&(di=ti(100,di+30))),Nr=xo.dot(Zi),fn.position.copy(Ze),fn.quaternion.copy(mi),fn.rotateZ(ns),Fr=en(0,Fr-n),ua-=n,ga=en(0,ga-n),kl=en(0,kl-n),Hi=en(0,Hi-n*6.1),cn&&nd(),!An){let A=Ge(Math.max(0,ki)/100,0,1.26);for(let E of Fg)E.scale.set(3.8+A*2.2,2.1+A*5.8,1)}let m=Math.tan(32*Ut/180),p=t.y*(t.y<0&&An?ws?.295:.225:.6);Gl.set(t.x*m*Math.min(1.45,hn/nn)*.76,p*m,-1),Gl.applyQuaternion(An?fn.quaternion:mi).normalize();let y=cn?v0:Gl,v=we.Space||Ai||t.fire||qe.state.fire,_=qe.state.auto||ke[5];if(pi=en(0,pi-n*(Ti?.49:v?.112:.402)*[.76,1,1.43][os.fans]),Ti&&pi<.29&&(Ti=!1,Ve(341,732,.087,.043)),!Ti&&_&&v&&ua<=0&&!sr&&(sr=3),!Ti&&ua<=0&&(v||sr)){let A=.989,E=null;if(ke[6])for(let I of Kr){let S=I.o.position.clone().sub(Ze).normalize().dot(y);S>A&&(E=I.o.position,A=S)}let w=E||Ze.clone().addScaledVector(y,250);Bu++;for(let I of[-1,1]){let S=new pn(I*(cn?1.87:4),(Bu%2?1:-1)*(cn?.68:1.19),cn?-11.2:-13.8).applyQuaternion(cn?nh:fn.quaternion).add(Ze);Ig(S,w.clone().sub(S).normalize(),!1)}Hi=1,sr>0&&sr--,ua=_?sr?.093:.436:.167,pi=ti(1,pi+(_?.083:.072)),pi>=1&&(Ti=!0,sr=0,Ve(211,88,.294,.067,"square")),Ve(Bu%2?1238:998,80,.167,.067,"triangle"),Ve(224,43,.139,.063,"sawtooth")}for(let A of Kr){let E=Ze.clone().sub(A.o.position),w=E.length();if(w>510){A.o.position.copy(Ze).addScaledVector(Zi,307).addScaledVector(Vs,(fe()-.5)*240);continue}A.o.lookAt(Ze),A.o.rotateZ(Bl*1.35+A.phase),A.o.position.addScaledVector(E.normalize(),n*(w>137?9:-44)).addScaledVector(Vs,n*6*re(Bl+A.phase)),A.wait-=n,A.wait<0&&w<310&&(Ig(A.o.position,E,!0),A.wait=en(2.5,6-qs*.35)+fe()*3)}for(let A of[R0,Ol])for(let E=A.length-1;E>=0;E--){let w=A[E],I=w.o.position.clone();if(w.o.position.addScaledVector(w.v,n),w.life-=n,w.shock)w.o.scale.setScalar(1+(.336-w.life)*w.shock),w.o.material.opacity=en(0,w.life*1.9),w.life<=0&&(w.o.material.dispose(),w.o.geometry.dispose());else if(A===Ol)w.o.scale.multiplyScalar(Math.exp(-n*3.1));else{let S=new Hc(I,w.o.position);if(w.bad)S.closestPointToPoint(Ze,!0,new pn).distanceTo(Ze)<11&&(Lg(12),w.life=0);else for(let b=Kr.length-1;b>=0;b--){let L=Kr[b];if(S.closestPointToPoint(L.o.position,!0,new pn).distanceTo(L.o.position)<7){w.life=0,L.life--,ga=.206,Hi=en(Hi,.12),Ve(245,660,.076,.042),L.life?r0(L.o.position,6):(kl=.56,r0(L.o.position,31),L.o.removeFromParent(),Kr.splice(b,1),Eo++,Ve(119,22,.6,.17,"sawtooth"));break}}}w.life<=0&&(w.o.removeFromParent(),A.splice(E,1))}Kr.length||(qs++,di=ti(100,di+18),pd());for(let A of Aa){let E=A.position.distanceTo(Ze);E<A.scale.z+7&&(Lg(9),r0(A.position,14),E=999),E>485&&A.position.copy(Ze).addScaledVector(Zi,317).addScaledVector(Vs,(fe()-.5)*588).addScaledVector(mh,(fe()-.5)*325)}}function DS(){let n=ph,t=hn,e=nn;n.clearRect(0,0,t,e),Fr&&(n.strokeStyle="rgba(255,72,42,"+Fr+")",n.lineWidth=38,n.strokeRect(0,0,t,e));function i(u){let g=u.clone().project(ne);return[(1+g.x)*t/2,(1-g.y)*e/2,g.z>1]}let r=cn?v0:Gl,[s,o]=i(Ze.clone().addScaledVector(r,250));if(!cn&&(mr.state.x||mr.state.y)){let[u,g]=i(Ze.clone().addScaledVector(Zi,250));n.save(),n.strokeStyle="#ffffff99",n.lineWidth=1.4,n.beginPath(),n.arc(u,g,5,0,Ue),n.stroke(),n.setLineDash([2,7]),n.beginPath(),n.moveTo(u,g),n.lineTo(s,o),n.stroke(),n.restore()}if(cn){let u=41+Hi*9;n.save(),n.translate(s,o),n.strokeStyle=Ti?"#ff7943":ga?"#ffe2a4":"#ffd590",n.lineWidth=1.4;for(let g=0;g<4;g++)n.beginPath(),n.arc(0,0,u,.17,1.395),n.stroke(),n.rotate(Ut/2);n.font="bold 12px monospace",n.textAlign="center",n.fillStyle="#ffdea6",n.fillText((Jl<0?"LOWER":"UPPER")+"  /  "+(vs?"2\xD7":"1\xD7")+"  /  "+(ke[5]?"3X":"RPT"),0,-u-15),n.restore()}n.lineWidth=1.5,n.strokeStyle="#affcff",n.fillStyle="#c9ffff",n.beginPath(),n.arc(s,o,15,0,Ue),n.stroke(),n.fillRect(s-2,o-2,4,4);for(let u=0;u<4;u++){let g=u*Ut/2;n.beginPath(),n.moveTo(s+_e(g)*10,o+re(g)*10),n.lineTo(s+_e(g)*24,o+re(g)*24),n.stroke()}if(ke[7]){n.save(),n.translate(s,o),n.rotate(cn?0:-ns),n.lineWidth=1,n.strokeStyle="#8ac8dba3",n.fillStyle="#c1eff9bc",n.font="10px monospace";let u=ti(108,t*.145);for(let g of[-1,1])for(let x=-3;x<=3;x++){let m=(x-ql*5%1)*18;n.beginPath(),n.moveTo(g*u,m),n.lineTo(g*(u+(x?6:13)),m),n.stroke()}n.restore(),n.beginPath(),n.strokeStyle=Ti?"#ff7152":pi>.74?"#ffa360":"#80ddea",n.lineWidth=2.8,n.arc(s,o,31,Ut*.134,Ut*(.134+.73*pi)),n.stroke(),Ti&&(n.fillStyle="#ffb58c",n.font="bold 13px sans-serif",n.textAlign="center",n.fillText($n("\u51B7\u5374\u4E2D"),s,o+55))}if(ga>0){n.save(),n.translate(s,o),n.strokeStyle=kl?"#ffbd57":"#f6fcff",n.lineWidth=2.5;for(let u of[-1,1])for(let g of[-1,1])n.beginPath(),n.moveTo(u*5,g*5),n.lineTo(u*12,g*12),n.stroke();n.restore()}kl>0&&(n.fillStyle="#ffcd70",n.textAlign="center",n.font="bold 14px sans-serif",n.fillText($n("\u51FB\u7834\u3000+1"),s,o+(cn?77:-42)));let a=Kr.map(u=>{let g=u.o.position.clone().sub(Ze);return[g.dot(cn?zg:Vs),g.dot(r)]});if(ke[7]&&hn>680){let u=[200,500,900][ke[1]],g=40;n.save(),n.translate(t*.047+g,e*.172+g),n.fillStyle="#061522a8",n.beginPath(),n.arc(0,0,g,0,Ue),n.fill(),n.lineWidth=1,n.strokeStyle="#9cdae580";for(let x=1;x<=2;x++)n.beginPath(),n.arc(0,0,g*.5*x,0,Ue),n.stroke();n.beginPath(),n.moveTo(-g,0),n.lineTo(g,0),n.moveTo(0,-g),n.lineTo(0,g),n.stroke(),n.fillStyle="#b5efff",n.font="11px monospace",n.textAlign="center",n.fillText(u+" m",0,g+15),n.fillText("\u25B2",0,4),n.fillStyle="#ff9369";for(let[x,m]of a)Math.hypot(x,m)<u&&n.fillRect(g*x/u-2,-g*m/u-2,4,4);n.restore()}if(ke[7])for(let u of Kr){let g=u.o.position,x=g.distanceTo(Ze),[m,p,y]=i(g),v=Ge(2400/x,13,52);if(n.strokeStyle="#ff8563",n.fillStyle="#ffb096",n.textAlign="center",n.font="12px monospace",cn){let _=Math.min(t*.445,e*.283),A=m-t/2,E=p-e/2;if(y||Math.hypot(A,E)+v+15>_){let w=Math.atan2(y?-E:E,y?-A:A);n.save(),n.translate(s+_*Math.cos(w),o+_*Math.sin(w)),n.rotate(w),n.beginPath(),n.moveTo(7,0),n.lineTo(-6,-5),n.lineTo(-6,5),n.fill(),n.restore();continue}}if(!cn&&(y||je(m-t/2)>t*.47||je(p-e/2)>e*.425||An&&p+v+15>e*(ws?.654:.622))){let _=Math.atan2((p-e/2)*(y?-1:1),(m-t/2)*(y?-1:1));n.save(),n.translate(t/2+t*.41*_e(_),e/2+e*(An&&re(_)>0?.114:.352)*re(_)),n.rotate(_),n.beginPath(),n.moveTo(7,0),n.lineTo(-6,-5),n.lineTo(-6,5),n.fill(),n.restore()}else{ke[6]&&g.clone().sub(Ze).normalize().dot(r)>.989&&(n.fillStyle=n.strokeStyle="#ffda78");for(let _ of[-1,1])for(let A of[-1,1])n.beginPath(),n.moveTo(m+_*v*.45,p+A*v),n.lineTo(m+_*v,p+A*v),n.lineTo(m+_*v,p+A*v*.45),n.stroke();n.fillText(Math.round(x)+" m",m,p+v+15)}}si.hud(n,ne,t,e),xe(ct("courseName"),si.laps?"\u7B2C "+(si.laps+1)+" \u5708":"\u661F\u8F68\u8230\u961F",si.laps?"Lap "+(si.laps+1):"Orbital Fleet");let c=String(si.stage+1).padStart(2,"0")+"/10  "+Math.round(si.next().distanceTo(Ze))+" m";ct("gateInfo").textContent!==c&&(ct("gateInfo").textContent=c);let l=Math.round(100*je(ki)/(ki<0?42:91)),h=Math.min(l,100)+"%",f=ki<0?["\u5012\u98DE","REV"]:ki>91?["\u52A0\u529B","BOOST"]:ki>0?["\u524D\u8FDB","FWD"]:["\u5239\u505C","STOP"],d=ct("driveReadout");d.dataset.negative!==String(ki<0)&&(d.dataset.negative=String(ki<0)),xe(d,f[0]+" "+h,f[1]+" "+h),ct("temp").style.width=100*pi+"%",ct("temp").style.background=Ti?"#ff5838":"#f3b968",ct("health").style.width=di+"%",ct("energy").style.width=go*100+"%",ct("speed").textContent=Math.round(Nr),xe(ct("score"),"\u7B2C "+qs+" \u6CE2\u3000 /\u3000 \u51FB\u7834 "+Eo,"Wave "+qs+"  /  Hits "+Eo)}function ux(){si.updateHeight(Dn.domElement.height);let n=hn/nn;ne.view?.enabled&&ne.clearViewOffset();let t=0,e=0;if(Mn&&!ce){let s=ct("engineRoom").getBoundingClientRect();s.width>hn*.56?e=nn-s.top:t=hn-s.left}ne.near=he==="model"?1:.08,ne.far=he==="model"?1400:1600;let r=qe.state.auto&&Wi()?Ge((qe.state.time-12.29)*2.4,0,1)*Ge((16.22-qe.state.time)*1.32,0,1):Number(Wi()&&vs);if(ne.fov=ce?64-r*29.28:he==="hold"?n<.9?85:71:39,ne.updateProjectionMatrix(),Br.shadow.intensity=ce?0:.83,fn.visible=he==="model"||ce&&!An,Se)ne.position.set(0,0,0),ne.rotation.set(0,0,0);else if(ce)An?(ne.position.copy(Ze),ne.quaternion.copy(Wi()?nh:fn.quaternion)):(ne.position.copy(Ze).addScaledVector(Zi,-en(36,28/n)).addScaledVector(mh,en(15,11/n)),ne.quaternion.copy(mi),ne.rotateX(-.108),ne.rotateZ(ns*.237),ne.position.addScaledVector(Vs,-lr*2.23));else if(he==="model"){let[,s,o,a,c]=ch[bo];ne.fov=14.35,ne.updateProjectionMatrix();let l=1.32*qi*en(c*nn/(nn-e),c*1.54*nn/(hn-t));s+=pa*_e(or)-Mo*re(or)*re(Vi),o+=Mo*_e(Vi),a-=pa*re(or)+Mo*_e(or)*re(Vi),ne.position.set(s+re(or)*_e(Vi)*l,o+re(Vi)*l,a+_e(or)*_e(Vi)*l),ne.lookAt(s,o,a)}else xS();if((t||e)&&ne.setViewOffset(hn,nn,t/2,e/2,hn,nn),Dn.setRenderTarget(Qu),vn&&$g.show(vn,ne),Qc.copy(ne),Qc.position.set(0,0,0),Dn.clear(),he==="hold"&&Fe===4)Dn.render(Ra,ne);else if(he==="hold"&&!Se){Rg(th);let s=Fe?0:He;for(let o of Fn.children)!o.isLight&&o!==Fi&&o!==Co&&(o.visible=!s);if(l0[0].visible=s===1,l0[1].visible=s===-1,!s){let[o,a]=Xs(ne.position.x,ne.position.z);dh.forEach((c,l)=>{c.visible=a<5.8||je(o-l)<=4||je(o-l)>=12}),Kl.visible=ne.position.x>1&&ne.position.z<-.3}WM(ne.position.x,ne.position.z);for(let o of Nl)o.intensity*=[.59,1,1.52][ke[0]],ke[0]||o.color.setHex(13849134),os.alarm&&(o.color.setHex(16725532),o.intensity*=1.57+1.19*re(Dr*4));Dn.render(_a,Qc),Dn.clearDepth(),Dn.render(Fn,ne)}else if((ce||Se)&&(Rg(th),Dn.render(_a,Qc),Dn.clearDepth()),Se||Dn.render(fr,ne),Se||ce&&An){Dn.clearDepth();let s=ws&&!Se,o=Wi(),a=o?ss.scene:Ss;if(un.yoke.parent!==a&&a.add(un.yoke),nS(s),o){let c=ss.update({dt:th,time:Bl,pan:cr,tilt:$r,trigger:we.Space||Ai||mr.state.fire,heat:pi,locked:Ti,hits:Eo,kick:Hi,mark:ga,burst:qe.state.auto?qe.state.time>=13.676:ke[5],assist:ke[6],zoom:qe.state.auto?qe.state.time>=12.29:vs,align:ks,power:ke[0],bank:Jl||1});for(let l=0;l<4;l++)xe(ct("gunKeys").children[l],c[l])}s?Lr.position.set(0,.176,en(1.25,1.018/n)):Lr.position.set(0,Se?-.72:-.091,Se?0:.118+en(0,.62/n-.865)),Lr.rotation.set(0,0,0),Lr.fov=Se?2*Math.atan(en(.64,1.086/n))*180/Ut:s?65:74,Lr.updateProjectionMatrix(),o&&(Di.update(Dr,0,!1,qe.state.time),qe.draw(Lr,{kick:Hi,pressed:we.Space||Ai||mr.state.fire,h:lr,v:Qr,dt:sn?0:th,aspect:n,values:[ke[5],ke[6],vs,ks]})),Dn.render(a,Lr)}SS(),ce&&!Se&&!vn&&!Mn&&(cn&&(qe.state.auto||qe.state.view<.99)?ph.clearRect(0,0,hn,nn):DS()),Ne=!1}function Do(n,t){An=n,ws=t,xe(ct("view"),t?"\u9A7E\u9A76\u8231":An?"\u8FFD\u5C3E\u89C6\u89D2":"\u540E\u6392\u89C6\u89D2"),ma=-1,En.style.cursor="",Ne=!0}function dx(){if(cn){uh();return}Do(!An||ws,!An)}function Y0(){xr("model")}ct("home").onclick=Y0;ct("exit").onclick=Y0;ct("view").onclick=dx;ct("fly").onclick=()=>{ai(),An=!0,xr("fly")};ct("room").onclick=()=>{ai(),xr("hold")};ct("pause").onclick=()=>{di&&Hs()};ct("resume").onclick=()=>di?Hs():xr("fly");ct("sound").onclick=()=>{ai(),zl=!zl,ct("sound").classList.toggle("off",!zl),Ve(460,640,.12)};ct("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();document.fullscreenEnabled||(ct("full").hidden=!0);ct("help").onclick=()=>{ce&&!sn&&Hs(),ct("manual").showModal()};ct("close").onclick=()=>ct("manual").close();ct("reset").onclick=()=>xr(he);onkeydown=n=>{if(!(n.target?.closest?.(".locale")&&(n.code==="Space"||n.code==="Enter"))){if(ct("deckMap").open&&n.code==="KeyM"&&!n.repeat){ct("deckMap").close();return}if(!(ct("manual").open||ct("deckMap").open)&&!ur){if(qe.state.auto){if(n.preventDefault(),n.repeat)return;(n.code==="KeyP"||n.code==="Escape")&&Hs(),n.code==="KeyH"&&ct("clean").click(),n.code==="Enter"&&ct("takeOver").click();return}if(vn){!n.repeat&&(n.code==="Escape"||n.code==="KeyP")&&di&&Hs();return}if(!n.repeat&&n.code==="KeyG"&&!Se){Yl(),n.preventDefault();return}if(Mn){n.code==="Escape"&&Yl(!1),n.code==="KeyJ"&&ce&&!n.repeat&&ct("shortJump").click();return}if(!n.repeat&&ce&&n.code==="KeyR"&&!Se){Qg();return}if(ce&&!sn&&!Se&&n.code==="KeyX"&&(ir=0),!n.repeat&&ce&&n.code==="KeyJ"){F0();return}if(Se){if(n.repeat)return;n.code==="KeyB"||n.code==="Escape"||n.code==="KeyR"?Ro(!1):/^Digit[1-8]$/.test(n.code)?Ql(Number(n.code.slice(-1))-1):n.code==="KeyF"&&!ce&&ct("launch").click(),n.preventDefault();return}if(!n.repeat&&n.code==="KeyL"&&!ce){Jg();return}if(!n.repeat&&n.code==="KeyT"){uh();return}if(Wi()&&!n.repeat&&["Digit1","Digit2","Digit3","Digit4"].includes(n.code)){M0(Number(n.code.slice(-1))-1);return}if(!n.repeat&&n.code==="KeyB"&&(ce||he==="hold"&&_h())){Ro(!0);return}if(!n.repeat&&n.code==="KeyV"&&he==="hold"){ct("pilot").click();return}if(!n.repeat&&n.code==="KeyR"&&he==="hold"){B0();return}if(n.code==="KeyM"&&he==="hold"&&!n.repeat){H0();return}if(he==="model"&&!n.repeat){if(n.code==="Escape"||n.code==="Digit0"){To(0);return}if(/^Digit[1-6]$/.test(n.code)){To(Number(n.code.slice(-1)));return}}if(n.code==="KeyH"&&!n.repeat){ct("clean").click();return}if(he==="hold"&&Fe){if(n.code==="Escape"||n.code==="KeyC"){js();return}!n.repeat&&n.code==="KeyF"&&js()}he==="hold"&&!n.repeat&&(n.code==="KeyC"&&ct("pov").click(),n.code==="KeyF"&&G0()),n.code==="Space"&&n.preventDefault(),n.repeat||(ce?(n.code==="KeyC"&&dx(),n.code==="KeyV"&&(cn?Hg():Do(!0,!ws)),(n.code==="Escape"||n.code==="KeyP")&&di&&Hs()):n.code==="Enter"?ct("fly").click():n.code==="Escape"&&Y0()),we[n.code]=1}}};onkeyup=n=>we[n.code]=0;onblur=()=>{Pa(),Ta=wa=0,gr(),we={},Yi=[0,0],Ai=!1,ce&&!sn&&!Se&&!Mn&&Hs()};var wi=new Map;function px(n){if(!ce||!An||ws||sn||Se||vn||Mn)return null;let t=n.clientX/hn*2-1,e=1-n.clientY/nn*2;if(Wi()){let r=qe.pick(Lr,t,e);if(r>=0)return r}let i=un.gripAt(Lr,t,e,cn);if(i)return i;if(Wi()){let r=ss.pick(Lr,t,e);if(r>=0)return r}return null}En.onpointerdown=n=>{if(vn||Mn||ur||qe.state.auto)return;if(Fe===5&&he==="hold"&&n.button===0){let s=Di.pick(ne,n.clientX/hn*2-1,1-n.clientY/nn*2);if(s>=0){D0(s);return}}if(ce&&!cn&&!Se&&n.button===2){mr.start(1,n,En);return}let t=px(n);if(t==="left"||t==="right"){mr.start(t==="left"?0:1,n,En);return}if(typeof t=="number"){M0(t);return}if(he==="hold"&&He&&!Fe&&n.button===0&&(Yu.setFromCamera({x:n.clientX/hn*2-1,y:1-n.clientY/nn*2},ne),Yu.intersectObject(Wg[He===1?0:1],!0).length)){uh();return}let e=n.button===0&&ix(n);if(e){nx(e);return}if(he==="hold"&&n.button===0&&sx(n)){B0();return}let i=t?-1:ox(n);if(i>=0&&n.button===0){Ql(i);return}if(Se||sn)return;let r=ce&&n.button===0&&(t==="cap"||!t&&n.pointerType==="mouse");En.setPointerCapture(n.pointerId),wi.set(n.pointerId,{x:n.clientX,y:n.clientY,sx:n.clientX,sy:n.clientY,shoot:r,grab:t}),t&&(En.style.cursor="grabbing"),r&&(Ai=!0)};En.onpointermove=n=>{if(mr.drag(n)||vn||Mn||ur||qe.state.auto)return;if(he==="hold"&&!Se&&!wi.size&&(En.style.cursor=sx(n)||ix(n)?"pointer":""),Se||ce&&An&&!wi.size){let r=px(n),s=r!==null?-2:ox(n);r!==null&&(En.style.cursor=["grip","left","right"].includes(r)?"grab":"pointer",ma=-2),s!==ma&&s!==-2&&(En.style.cursor=s>=0?"pointer":"",ma=s,Se?O0(s>=0?s:Wu):s>=0&&as(un.brief(s)))}if(Se)return;let t=wi.get(n.pointerId);if(!t)return;let e=n.clientX-t.x,i=n.clientY-t.y;if(he==="model"&&(n.buttons===2||n.shiftKey)){let r=qi*ch[bo][4]*.333/ti(nn,hn/1.54);pa=Ge(pa-e*r,-24,24),Mo=Ge(Mo+i*r,-18,18),t.x=n.clientX,t.y=n.clientY,Ne=!0;return}if(ce){let r=t.grab?Ge(nn*.128,44,111):67;(t.grab!=="cap"||wi.size===1)&&(Yi=[Ge((n.clientX-t.sx)/r,-1,1),Ge((t.sy-n.clientY)/r,-1,1)])}else if(he==="hold"&&!Fe)gi-=e*.005,So=Ge(So-i*.004,-.42,.64),gr();else if(wi.size===2){if(he==="model"){let o=qi*ch[bo][4]*.165/ti(nn,hn/1.54);pa=Ge(pa-e*o,-24,24),Mo=Ge(Mo+i*o,-18,18)}let r=[...wi.values()].find(o=>o!==t),s=Math.hypot(r.x-t.x,r.y-t.y);qi=Ge(qi*s/en(1,Math.hypot(r.x-n.clientX,r.y-n.clientY)),he==="model"&&!bo?.24:.33,1.85)}else or-=e*.007,Vi=Ge(Vi+i*.006,-1.565,1.565);t.x=n.clientX,t.y=n.clientY,Ne=!0};var Po=!1;En.onlostpointercapture=n=>{mr.release(n)||(wi.delete(n.pointerId),[...wi.values()].some(t=>t.grab!=="cap")||(Yi=[0,0]),Ai=Po||[...wi.values()].some(t=>t.shoot),ma=-3,En.style.cursor="")};En.oncontextmenu=n=>n.preventDefault();En.ondblclick=()=>{he==="model"&&To(0)};En.onwheel=n=>{if(!(vn||Mn)){if(he==="hold"&&!Fe){ju=Ge(ju+n.deltaY*.004,1.57,3.94),Ne=!0;return}qi=Ge(qi*Math.exp(n.deltaY*.001),he==="model"&&!bo?.24:.33,1.85),Ne=!0}};for(let n of["fire","boost","brake"]){let t=ct(n);t.onpointerdown=e=>{t.setPointerCapture(e.pointerId),n==="fire"?Po=Ai=!0:(we[n]=1,n==="brake"&&(ir=0))},t.onlostpointercapture=()=>{n==="fire"?(Po=!1,Ai=[...wi.values()].some(e=>e.shoot)):we[n]=0}}ct("go").onclick=()=>G0();ct("pov").onclick=()=>{ba=!ba,Ne=!0};ct("back").onclick=()=>G0(!0);ct("desk").onclick=()=>{let n=Jl;if(xr("hold"),n){V0(n);return}ie.set(va,.128,Ma-17.1),gi=0,Fi.rotation.y=0};var Io=ct("pad");function mx(n){let t=Io.getBoundingClientRect(),e=2*(n.clientX-t.left)/t.width-1,i=2*(n.clientY-t.top)/t.height-1,r=en(1,Math.hypot(e,i));Ta=e/r,wa=-i/r,Io.firstChild.style.transform="translate("+Ta*80+"%,"+-wa*80+"%)"}Io.onpointerdown=n=>{ai(),Io.setPointerCapture(n.pointerId),mx(n)};Io.onpointermove=n=>{Io.hasPointerCapture(n.pointerId)&&mx(n)};Io.onlostpointercapture=()=>{Ta=wa=0,Io.firstChild.style.transform=""};onresize=hx;hx();xr("model");Wl.position.set(.535,.256,-1).normalize().multiplyScalar(510).applyEuler(new In(-.55,2.49,0,"YXZ"));var Ul=new URLSearchParams(window.location.search),s0=["arc","track","host","cart"].indexOf(Ul.get("crew"));if(s0>=0){Di.choose(s0,!1);for(let[n,t]of[...ct("friends").children].entries())t.setAttribute("aria-pressed",String(s0===n))}Ul.get("view")==="flight"?(An=Ul.get("camera")!=="chase",xr("fly")):Ul.get("view")==="station"?Fl(Ul.get("deck")==="lower"?-1:1):Ul.get("view")==="crew"&&(xr("hold"),Fe=4,yh());cg(()=>{un.relabel(),ss.relabel();for(let n of cd.values())n.update();z0.forEach(n=>n()),ct("deckMap").open&&H0(),Ne=!0});ux();ct("loading").remove();var Dg=performance.now();function US(n){let t=qe.state;if(ur){LM(n);return}if(!(!ce||sn||Se||Mn)){if(Wi()){let e=t.auto;qe.advance(n,IM),e&&(t.time<14.58&&(ua=en(0,ua-n),pi=en(0,pi-n*.403),Hi=en(0,Hi-n*6),Fr=en(0,Fr-n),pi<.29&&(Ti=!1)),xe(ct("motionLabel"),qe.phase()),ct("motionFill").style.transform="scaleX("+t.time/qe.finish+")",t.auto||Gg())}if(lS(n),!vn){if(!t.auto||t.time>=14.58){let e=Math.ceil(n/.036);for(let i=0;i<e&&!sn;i++)LS(n/e)}Ne=!0}}}function gx(n){let t=Ge((n-Dg)/1e3,0,.155);Dg=n,th=t,Dr+=t,n0+=t,lh>0&&(lh-=t)<=0&&(ct("feedback").hidden=!0),f0>0&&(f0-=t,Ne=!0),aS(t),US(t),!ur&&he==="hold"&&!Se&&!Mn&&!ct("manual").open&&!ct("deckMap").open&&(Fe||(Gs>0&&(Gs=en(0,Gs-t),W0(0),Ne=!0),gS(t)),Fe!==4&&(ts&&(Fe===1||Math.hypot(ie.x-dr,ie.z-pr)<7)||[3,8,13].includes(Xs(ie.x,ie.z)[0])&&Math.hypot(ie.x,ie.z)>8.18)&&n0>.042&&(n0=0,Ne=!0)),hS(),Ne&&ux(),requestAnimationFrame(gx)}requestAnimationFrame(gx);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
